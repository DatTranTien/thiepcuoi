/* ==================================================================
   ✿  CẤU HÌNH THIỆP CƯỚI  ✿
   Bạn chỉ cần sửa nội dung trong file này — toàn bộ trang sẽ tự cập nhật.
   - Ảnh: ảnh cưới đã nén nằm trong images/album/
   - Ngày giờ: định dạng "YYYY-MM-DDTHH:mm" (giờ Việt Nam)
   - Ngày âm lịch, thứ, lịch tháng, đếm ngược… đều được tính tự động
   ================================================================== */

// Ảnh cưới đã nén: images/album/anh-XXXX.jpg (bản lớn) và images/album/nho/ (bản nhỏ cho vòng quay)
const A = (n, pos) => ({ src: `images/album/anh-${n}.jpg`, thumb: `images/album/nho/anh-${n}.jpg`, pos });

window.WEDDING = {
  /* ---------- CHÚ RỂ ---------- */
  groom: {
    name: 'Văn Quang',                 // Tên gọi hiển thị lớn
    fullName: 'Văn Quang',             // Họ tên đầy đủ, ví dụ 'Nguyễn Văn Quang'
    // order: 'Trưởng nam',               // Trưởng nam / Thứ nam / Út nam…
    father: 'Trần Văn Hùng',
    mother: 'Nguyễn Thị Lan',
    address: 'Số 18 Phan Đình Phùng, Ba Đình, Hà Nội',
  },

  /* ---------- CÔ DÂU ---------- */
  bride: {
    name: 'Phương Anh',
    fullName: 'Phương Anh',            // Họ tên đầy đủ, ví dụ 'Trần Phương Anh'
    // order: 'Thứ nữ',
    father: 'Lê Minh Đức',
    mother: 'Phạm Thị Hoa',
    address: 'Số 7 Ngõ Huế, Hai Bà Trưng, Hà Nội',
  },

  /* ---------- NGÀY CHÍNH (dùng cho đếm ngược, thư mời, lịch) ---------- */
  date: '2026-12-27T11:00',

  /* Chữ lồng trên thanh menu */
  monogram: 'Q ♡ A',

  /* ---------- ẢNH TRANG BÌA ----------
     Một ảnh thì đứng yên. Thêm ảnh vào danh sách thì tự chuyển qua lại. */
  heroImages: [
    A(7475).src,
  ],
  heroSmall: A(7725).thumb,            // ảnh in nhỏ phía sau

  /* ---------- NHẠC NỀN ----------
     Đặt file nhạc vào thư mục music/ rồi ghi đường dẫn tại đây.
     Để trống '' nếu không muốn dùng nhạc. */
  music: 'music/nhac-nen.mp3',

  /* ---------- HAI LỄ HIỆN TRÊN THIỆP ----------
     ceremony: true → lễ ở trang 2 "Thông tin lễ cưới"
     main: true     → tiệc ở trang 4 "Thông tin tiệc cưới" */
  events: [
    // {
    //   title: 'Lễ Thành Hôn',
    //   ceremony: true,
    //   start: '2026-12-27T09:30',
    //   end: '2026-12-27T10:30',
    //   place: 'Tư gia nhà trai',
    //   address: 'Số 18 Phan Đình Phùng, Ba Đình, Hà Nội',
    // },
    // {
    //   title: 'Tiệc Cưới',
    //   main: true,
    //   welcome: '2026-12-27T10:30',     // giờ đón khách (bỏ dòng này nếu không cần)
    //   start: '2026-12-27T11:00',
    //   end: '2026-12-27T14:00',
    //   place: 'Trung tâm Tiệc cưới Hoa Sen — Sảnh Ngọc Lan',
    //   address: '99 Đường Láng, Đống Đa, Hà Nội',
    // },
  ],

  /* ---------- ALBUM ẢNH (vòng quay) ----------
     Mỗi dòng một ảnh, theo thứ tự xuất hiện. A(số, 'căn khung') hoặc { src: 'đường/dẫn.jpg' } */
  gallery: [
    A(7475),
    A(7493),
    A(7508, '55% 50%'),
    A(7522),
    A(7611),
    A(7633),
    A(7725),
    A(7686),
    A(7699),
    A(7733),
    A(7752),
    A(7934, '45% 50%'),
    A(7947),
    A(7960, '50% 50%'),
    A(7970, '50% 50%'),
    A(7797, '58% 50%'),
    A(7810),
    A(7819),
    A(7981),
    A(8016),
    A(8023),
    A(8076),
    A(8044, '48% 50%'),
    A(8050, '52% 50%'),
    A(8102, '58% 50%'),
  ],

  /* Video YouTube (chỉ ghi ID, ví dụ 'dQw4w9WgXcQ'). Để trống nếu không có. */
  video: '',

  /* ---------- MỪNG CƯỚI ----------
     bankId theo chuẩn VietQR: VCB, TCB, MB, ACB, BIDV, VPB, TPB, ICB (VietinBank), VBA (Agribank)…
     Hoặc dùng ảnh QR riêng: qr: 'images/qr-chu-re.jpg' */
  gifts: [
    {
      owner: 'Chú rể',
      name: 'BUI VAN QUANG',            // Ghi đúng tên chủ tài khoản, không dấu
      bank: 'Vietcombank',
      bankId: 'VCB',
      accountNo: '9388212266',
      qr: 'images/qr-chu-re.png',
    },
    {
      owner: 'Cô dâu',
      name: 'NGUYEN THI PHUONG ANH',
      bank: 'MB Bank',
      bankId: 'MB',
      accountNo: '9950112122002',
      qr: 'images/qr-co-dau.png',
    },
  ],

  /* Ảnh trang cảm ơn */
  footerImage: A(7522).src,
};
