# 囍 Thiệp Cưới Online

Thiệp cưới online tông nâu ấm: nâu gỗ, be cát, giấy ngà, nhành lá, bông lau và dấu sáp.
Trang tĩnh thuần HTML/CSS/JS, không cần cài đặt hay build.

## Các phần trong thiệp

| # | Phần | Ghi chú |
|---|------|---------|
| 0 | Màn mở thiệp | Tên, ngày cưới, nút "Mở thiệp", lá rơi |
| 1 | Trang bìa | Ảnh in trình chiếu, hoa khô, dấu sáp, tên cô dâu chú rể, ngày dương và **âm lịch tự tính** |
| 2 | Thông tin lễ cưới | Hai gia đình, báo tin, giờ và nơi cử hành hôn lễ (lễ có `ceremony: true`) |
| 3 | Album | Vòng quay ảnh 3D (vuốt, bấm mũi tên), chạm ảnh giữa để xem lớn |
| 4 | Thông tin tiệc cưới | Giờ đón khách, khai tiệc, lịch tháng, đếm ngược, địa điểm |
| 5 | Cảm ơn + mã QR | Ảnh, lời cảm ơn, mã QR và số tài khoản của chú rể, cô dâu |

Thêm vào đó: lá rơi, nhạc nền, menu cố định, hiệu ứng hiện dần khi cuộn. Giao diện dùng tốt trên điện thoại.

## Sửa nội dung

**Mọi nội dung nằm trong một file: [`js/config.js`](js/config.js)**, gồm tên, cha mẹ, địa chỉ, ngày giờ hai lễ, album, tài khoản mừng cưới…

- **Ảnh:** chép ảnh vào thư mục `images/` rồi sửa đường dẫn, ví dụ `footerImage: 'images/cam-on.jpg'`. Ảnh đang dùng nằm trong `images/album/`.
  Nên nén ảnh trước khi đưa lên (rộng khoảng 1600px, dung lượng dưới 400KB) để trang tải nhanh.
- **Nhạc nền:** chép file vào `music/nhac-nen.mp3`. Nếu không có file, nút nhạc tự ẩn.
- **Ngày giờ:** ghi theo dạng `'2026-12-27T11:00'` (giờ Việt Nam). Thứ, ngày âm lịch, lịch tháng và đếm ngược đều tự tính.
- **Mừng cưới:** sửa `bankId` (VCB, TCB, MB, ACB, BIDV, VPB, ICB…) và `accountNo`, mã QR sẽ tự tạo.
  Muốn dùng ảnh QR riêng (ví dụ ảnh chụp mã QR từ app ngân hàng) thì thêm `qr: 'images/qr.jpg'`.

## Mừng cưới

Mỗi bên có một thẻ gồm mã QR, tên ngân hàng, chủ tài khoản và số tài khoản (kèm nút sao chép). Khách quét QR bằng app ngân hàng và tự nhập số tiền. Thiệp không hỏi và không hiển thị số tiền.
Muốn biết ai đã mừng, bạn xem lịch sử giao dịch trong app ngân hàng: tên người chuyển và nội dung khách ghi sẽ hiện ở đó.

## In mã QR lên thiệp giấy

Tất cả khách dùng chung một link. Sau khi đưa trang lên mạng (xem mục cuối), tạo mã QR từ link đó rồi in lên thiệp cứng. Khách quét mã là mở được thiệp online.

- Nên tạo QR ở dạng **SVG hoặc PNG độ phân giải cao**, và in với kích thước tối thiểu **2 × 2 cm**.
- Chọn link ngắn và cố định (ví dụ `quang-phuonganh.netlify.app`). Link đổi sau khi đã in thì QR sẽ hỏng.
- Trước khi in hàng loạt, in thử một bản rồi quét bằng cả iPhone lẫn Android, cả Camera lẫn Zalo.

## Xem thử trên máy

```bash
cd thiepcuoi
python3 -m http.server 8080
# mở http://localhost:8080
```

## Đưa lên mạng (miễn phí)

- **Netlify Drop:** vào https://app.netlify.com/drop rồi kéo thả cả thư mục `thiepcuoi`. Có link ngay.
- **GitHub Pages / Vercel / Cloudflare Pages:** đẩy thư mục lên và triển khai dưới dạng trang tĩnh.

## 💌 Trang tỏ tình / cầu hôn bí mật

Nằm ở thư mục [`thu-cho-em-x7k2/`](thu-cho-em-x7k2/). Sau khi đưa lên mạng, địa chỉ của trang là:

```
https://<tên-miền-của-bạn>/thu-cho-em-x7k2/
```

- Trang **không có liên kết từ thiệp cưới** và **không hiện trên Google** (`noindex`). Chỉ người có link mới vào được.
- **Sửa nội dung** trong [`thu-cho-em-x7k2/config.js`](thu-cho-em-x7k2/config.js): mật mã, tin nhắn, câu đố, ảnh kỷ niệm, câu cầu hôn, lá thư.
- **Mật mã** mặc định là `2712` (ngày cưới 27/12). Để `passcode: ''` thì bỏ khoá.
- Muốn đổi địa chỉ cho khó đoán hơn, đổi tên thư mục `thu-cho-em-x7k2`.
- **Các bước:** nhập mật mã → tin nhắn → câu đố → lật ảnh kỷ niệm → cào thẻ → hộp nhẫn và câu hỏi (nút "Không" sẽ chạy trốn) → pháo hoa và lá thư.
