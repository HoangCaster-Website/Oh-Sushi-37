// Run with node scripts/test-calendar.cjs. No browser or dependencies required.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const schema = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
const context = {
  Intl,
  Date,
  window: {addEventListener() {}},
  document: {
    querySelector: selector => (selector.includes('ld+json') ? {textContent: schema} : null),
    querySelectorAll: () => [],
    addEventListener() {},
  },
  setTimeout() {},
  clearTimeout() {},
};
vm.runInNewContext(fs.readFileSync(path.join(root, 'calendar.js'), 'utf8'), context);
const calendar = context.window.RestaurantCalendar;
for (const day of ['2026-12-24', '2026-12-25', '2027-01-01']) {
  const hours = calendar.forDate(day);
  assert.equal(hours?.opens, hours?.closes, `${day}: restaurant must be closed for the holiday`);
}
const reopening = calendar.forDate('2026-12-26');
assert.equal(reopening.opens, '17:00', '26 December: reopen at 17:00');
assert.equal(reopening.closes, '22:30', '26 December: keep the regular Saturday closing time');
for (const [day, opens, closes] of [
  ['2026-12-23', '11:30', '22:00'],
  ['2026-12-27', '11:30', '22:30'],
  ['2026-12-28', '00:00', '00:00'],
  ['2027-01-02', '11:30', '22:30'],
  ['2026-11-02', '08:00', '22:00'],
  ['2026-11-03', '00:00', '00:00'],
]) {
  const hours = calendar.forDate(day);
  assert.equal(hours.opens, opens, `${day}: correct opening`);
  assert.equal(hours.closes, closes, `${day}: correct closing`);
}
assert.equal(calendar.forDate('2026-02-30'), null);
const min = (h, m) => h * 60 + m;
const fmt = list => list.map(t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`).join(' ');
let pickup = calendar.pickupSlots('2026-12-23', min(16, 36));
assert.equal(pickup.earliest, min(17, 6), 'pickup: now + 30 min');
assert.equal(pickup.slots[0], min(17, 30), 'pickup: first slot on the half hour after earliest');
assert.equal(pickup.slots.at(-1), min(21, 30), 'pickup: last slot at least 15 min before closing (22:00)');
assert.equal(calendar.pickupSlots('2026-12-27', min(16, 0)).slots.at(-1), min(22, 0), 'pickup: Sunday closes 22:30, last slot 22:00');
assert.equal(calendar.pickupSlots('2026-12-23', min(21, 10)).earliest, min(21, 40), 'pickup: earliest still ok up to closing - 15 min');
assert.equal(calendar.pickupSlots('2026-12-23', min(21, 20)).earliest, null, 'pickup: earliest 21:50 is too close to closing');
assert.equal(calendar.pickupSlots('2026-12-23', min(9, 0)).earliest, min(12, 0), 'pickup: opening + 30 min, never at opening');
assert.equal(fmt(calendar.pickupSlots('2026-12-23', min(11, 0)).slots.slice(0, 2)), '12:00 12:30', 'pickup: first slot after opening + 30 min');
assert.equal(calendar.pickupSlots('2026-12-26', min(10, 0)).slots[0], min(17, 30), 'pickup: holiday opening 17:00 + 30 min');
assert.equal(JSON.stringify(calendar.pickupSlots('2026-12-23', min(21, 40))), '{"earliest":null,"slots":[]}', 'pickup: too late today');
assert.equal(JSON.stringify(calendar.pickupSlots('2026-12-25', min(12, 0))), '{"earliest":null,"slots":[]}', 'pickup: closed day');
console.log('Calendar: holiday exceptions, reopening and regular schedules passed.');
