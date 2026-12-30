# Oh! Sushi 37

Landing page tiếng Đức, HTML/CSS/JS thuần. Giao diện đen–trắng theo yêu cầu ngày 24/10/2026, lấy cảm hứng từ cách CODA dùng nền tối, ảnh lớn, bố cục thoáng và navigation tiết chế. Typography Bodoni Moda + Manrope, các sắc xám trung tính và đường kẻ mảnh; màu gốc được giữ ở logo và ảnh món ăn/đồ uống của khách. Menu HTML có 107 món ăn và 89 đồ uống, cùng form đặt bàn và giỏ hàng đặt món. Đặt món mang về đã được bật lại theo yêu cầu ngày 26/10/2026. Palette khai báo trong `:root` của `styles.css`.

## GitHub Pages

`index.html` nằm trực tiếp ở root project/repository. Asset và PDF dùng URL tương đối, hỗ trợ GitHub Pages dưới đường dẫn project. Có `.nojekyll` để phục vụ file tĩnh trực tiếp; không cần build bằng Node hoặc dịch vụ hosting khác. Trong GitHub Pages chọn branch đang triển khai và thư mục `/ (root)`. Đã kiểm tra trang dưới prefix `/Oh-Sushi-37/`.

## Chạy local

Từ thư mục project:

```sh
python3 -m http.server 4173
```

Mở http://localhost:4173/. Không cần npm hoặc framework. Website cũng có thể mở trực tiếp bằng `index.html`.

## Chỉnh nội dung

- `index.html`: nội dung giới thiệu, thông tin quán, metadata, Restaurant schema.
- `data/menu.json`: 107 món / 21 nhóm, giá, 39 lựa chọn, allergen và phụ gia.
- `data/menu-groups.json`: 7 nhóm điều hướng theo yêu cầu khách, liên kết tới 31 category gốc; không đổi tên category/món trong PDF.
- `data/drinks.json`: 89 đồ uống / 10 nhóm, dung tích, 48 lựa chọn dung tích/giá và ký hiệu đúng PDF mới.
- Hai PDF hiện hành có link tải riêng trên website; nguồn đồ uống mới là `NEW-2026-Oh-Sushi-37-A4-Vordruck.pdf`. Bản cũ được giữ làm lịch sử.
- `styles.css`: typography, palette, bố cục và responsive.
- `app.js`: navigation mobile, lọc menu, tìm kiếm và liên kết đến nhóm món.
- `orders.js`: chọn món/biến thể, giỏ hàng, số lượng, tổng tiền và yêu cầu đặt món qua WhatsApp.
- `calendar.js`: đọc lịch có ngày hiệu lực từ Restaurant JSON-LD, chuyển giờ theo Europe/Berlin và tự ẩn thông báo ưu đãi khi hết hạn.
- `holiday-notice.js` / `holiday.css`: popup lịch lễ Giáng sinh và năm mới, tự hiện một lần mỗi phiên; có link xem lại trên hero và trong phần giờ mở cửa.
- `reservations.js`: form đặt bàn, kiểm tra ngày/giờ theo lịch có hiệu lực cho ngày khách chọn và soạn email yêu cầu.
- `dialogs.js` / `contact.js`: quản lý dialog, focus bàn phím và email đặt bàn, WhatsApp đặt món và sao chép yêu cầu.
- `assets/`: logo, ảnh WebP và font local có giấy phép OFL.

Sau khi chỉnh menu, chạy:

```sh
python3 scripts/build.py
```

Script cập nhật HTML menu/preview/legend, nút chọn món, catalog đặt hàng và dữ liệu nhóm menu trong `index.html`. Không cần tải JSON trong trình duyệt. Khi tắt JavaScript, toàn bộ menu vẫn hiện và navigation dùng anchor; giỏ hàng tương tác cần JavaScript.

Đặt bàn: nút Reservieren/Tisch anfragen mở form ngày, giờ, số khách, tên và điện thoại. Form dùng lịch trong Restaurant JSON-LD; chặn ngày nghỉ theo từng giai đoạn (thứ Ba đến hết 07/11, thứ Hai từ 08/11 đến 31/12/2026, thứ Tư từ 01/01/2027), ngày/giờ đã qua và giờ ngoài lịch mở cửa. Nút E-Mail-Anfrage öffnen tạo email nháp đến địa chỉ thật của quán; khách gửi và chờ phản hồi xác nhận. Có sao chép yêu cầu và gọi điện dự phòng. Thông tin cá nhân không được lưu. Map mở Google Maps sau khi người dùng bấm; không dùng iframe, analytics hay third-party tracking trên trang.

Đặt món mang về đã bật: thêm món từ menu, chọn biến thể/beilage hoặc dung tích theo nguồn, kiểm tra số lượng/tổng tiền, điền tên và điện thoại. Nút “Bestellung per WhatsApp” mở tin nhắn soạn sẵn đến **+49 152 53112666** (`https://wa.me/4915253112666`); khách cần bấm Gửi trong WhatsApp và chờ quán xác nhận. Có link mở lại WhatsApp sau khi gửi yêu cầu, đề phòng trình duyệt không mở tab mới. Có sao chép đơn/copy thủ công và gọi điện dự phòng. Chỉ lưu lựa chọn món trong localStorage, không lưu tên/điện thoại/ghi chú. Chưa tích hợp gửi email tự động, PDF hóa đơn hoặc thanh toán. Form đặt bàn vẫn hoạt động độc lập.

## Giờ mở cửa và QR

Lịch 24/10 được giữ đến hết 07/11/2026. Từ 08/11 đến 31/12/2026: thứ Hai nghỉ; thứ Ba–Năm 11:30–22:00; thứ Sáu–Chủ nhật 11:30–22:30. Từ 01/01/2027: thứ Hai, Ba và Năm mở 11:30–15:00 và 17:00–22:00; thứ Tư nghỉ; thứ Sáu đến Chủ nhật mở 11:30–22:00. Có ghi chú giờ ngày lễ có thể thay đổi. Restaurant JSON-LD có validThrough/validFrom; form chọn lịch theo ngày đặt bàn, cả trước khi lịch mới có hiệu lực. Bảng giờ cũ tự ẩn từ 08/11 theo Europe/Berlin.

Thông báo giảm 20% cho tất cả món ăn, trừ đồ uống, hiển thị từ 11/12/2026 đến hết 31/12/2026 theo giờ Đức. Từ 01/01/2027, thứ Hai giảm 20% món ăn cả tại quán và mang về; các ngày mở cửa khác giảm 10% đơn mang về. Giá trong thực đơn và giỏ hàng là giá niêm yết. Tab đang mở cập nhật tại ranh giới phút và khi trở lại từ nền. Khi JavaScript tắt, hai lịch vẫn có ngày hiệu lực rõ ràng và thông báo ưu đãi mặc định ẩn.

QR SVG ở footer tiếp tục mở Google Maps theo địa chỉ đang có. Xem `docs/client-updates.md`.

Lịch lễ theo ảnh khách gửi ngày 25/11/2026: nghỉ 24–25/12/2026; riêng ngày 01/01/2027 quán đã xác nhận mở 11:30–22:00; ngày 26/12/2026 mở từ 17:00, giữ giờ đóng cửa thứ Bảy 22:30. `specialOpeningHoursSpecification` trong JSON-LD được ưu tiên hơn lịch tuần khi kiểm tra đặt bàn. Lịch lễ có bản HTML trong phần liên hệ kể cả khi JavaScript tắt. Popup và link xem lại tự ngừng từ 02/01/2027 theo Europe/Berlin. Chạy `node scripts/test-calendar.cjs` để kiểm tra ngày nghỉ, ngày mở lại và lịch tuần.

Muốn đổi đích QR, cập nhật link/text ở footer trong `index.html`, rồi chạy `python3 scripts/generate_qr.py` với package build-only `qrcode` đã cài. Website không tải dịch vụ QR bên ngoài.

## Tài liệu bàn giao

- `docs/design-research.md`: nguồn yêu cầu, research các website chính thức, quyết định thiết kế và các điểm dữ liệu nguồn.
- `docs/menu-transcription.md`: bản chép menu món ăn có số trang nguồn.
- `docs/drinks-transcription.md`: bản chép đồ uống, giá từng dung tích và các điểm cần giữ nguyên theo nguồn.
- `docs/image-assets.md`: ảnh minh họa, prompt và hướng dẫn thay ảnh thật.
- `docs/quality-check.md`: kiểm tra responsive, nội dung, interaction và accessibility.
- `docs/ordering.md`: luồng đặt món hiện tại và lịch sử tắt/bật chức năng.

Tài liệu chưa cung cấp domain, booking URL hoặc nội dung pháp lý đầy đủ. Website dùng ảnh từ các PDF bản chuẩn khách gửi, có ghi nguồn trên giao diện. Không bịa các dữ liệu còn thiếu.
