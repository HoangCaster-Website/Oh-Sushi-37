(() => {
  'use strict';
  const restaurant = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
  const schedule = restaurant.openingHoursSpecification;
  const specialHours = restaurant.specialOpeningHoursSpecification || [];
  const localClock = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const weekday = new Intl.DateTimeFormat('en-US', {weekday: 'long', timeZone: 'Europe/Berlin'});
  function now() {
    const parts = Object.fromEntries(localClock.formatToParts(new Date()).map(part => [part.type, part.value]));
    return {...parts, date: `${parts.year}-${parts.month}-${parts.day}`};
  }
  function validOn(entry, date) {
    return (!entry.validFrom || date >= entry.validFrom) && (!entry.validThrough || date <= entry.validThrough);
  }
  function forDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const date = new Date(`${value}T12:00:00Z`);
    if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) return null;
    const special = specialHours.filter(entry => validOn(entry, value));
    if (special.length) return special;
    const day = weekday.format(date);
    return schedule.filter(entry => validOn(entry, value) && [].concat(entry.dayOfWeek).some(item => item.split('/').pop() === day));
  }
  const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5));

  function pickupSlots(date, minutesNow, prep = 30, step = 30, buffer = 15) {
    const slots = [];
    let earliest = null;
    for (const period of forDate(date) || []) {
      const closes = minutes(period.closes) - buffer;
      const ready = Math.max(minutesNow, minutes(period.opens)) + prep;
      if (ready > closes) continue;
      if (earliest === null) earliest = ready;
      for (let time = Math.ceil(ready / step) * step; time <= closes; time += step) slots.push(time);
    }
    return {earliest, slots};
  }
  window.RestaurantCalendar = {now, forDate, pickupSlots};

  const periods = [...document.querySelectorAll('[data-hours-period]')];
  const promotion = document.querySelector('#promotion-notice');
  let lastDate;
  let timer;
  function refresh() {
    const {date} = now();
    periods.forEach(period => {
      period.hidden = !!period.dataset.validThrough && date > period.dataset.validThrough;
    });
    const active = periods.find(period => validOn({validFrom: period.dataset.validFrom, validThrough: period.dataset.validThrough}, date));
    if (active) document.querySelector('#hero-hours').textContent = active.dataset.shortHours;
    if (promotion) {
      const {validFrom, validThrough} = promotion.dataset;
      promotion.hidden = !validOn({validFrom, validThrough}, date);
    }
    if (lastDate && date !== lastDate) document.dispatchEvent(new Event('restaurant-calendar-change'));
    lastDate = date;
    // Berlin midnight aligns with a UTC minute. Refresh at the next minute boundary,
    // plus immediately when a background tab or a cached page becomes visible again.
    clearTimeout(timer);
    timer = setTimeout(refresh, 60000 - (Date.now() % 60000) + 10);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
  window.addEventListener('pageshow', refresh);
  refresh();
})();
