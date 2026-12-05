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
    father: 'Bùi Văn Thịnh',
    mother: 'Đỗ Thị Nhạt',
    address: 'Xóm Chùa, Thôn Đình Tổ, Xã Quốc Oai, Hà Nội',
  },

  /* ---------- CÔ DÂU ---------- */
  bride: {
    name: 'Phương Anh',
    fullName: 'Phương Anh',            // Họ tên đầy đủ, ví dụ 'Trần Phương Anh'
    // order: 'Thứ nữ',
    father: 'Nguyễn Hữu Dũng',
    mother: 'Nguyễn Thị Mến',
    address: 'Xóm 6, Thôn Yên Nội, Xã Hưng Đạo, Hà Nội',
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
  heroSmall: A(7493).thumb,            // ảnh in nhỏ phía sau (ảnh vẫy tay chào)

  /* ---------- NHẠC NỀN ----------
     Đặt file nhạc vào thư mục music/ rồi ghi đường dẫn tại đây.
     Để trống '' nếu không muốn dùng nhạc. */
  music: 'music/nhac-nen.m4a',

  /* ---------- HAI LỄ HIỆN TRÊN THIỆP ----------
     ceremony: true → lễ ở trang 2 "Thông tin lễ cưới"
     main: true     → tiệc ở trang 4 "Thông tin tiệc cưới" */
  events: [
    {
      title: 'Lễ Thành Hôn',
      ceremony: true,
      start: '2026-12-27T11:00',        // trang 2 giữ nguyên giờ chính
    },
    {
      title: 'Tiệc Cưới',
      main: true,
      start: '2026-12-26T16:30',        // trang 4: Thứ Bảy 26/12, khai tiệc 16:30
    },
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
    // Bộ 1: rèm kem, hoa trắng (vest đen, váy cưới)
    A(7508, '55% 50%'),      // chú rể đứng đợi, cô dâu ôm hoa
    A(7633),                 // chân dung cô dâu
    A(7752),                 // chân dung chú rể
    A(7611),                 // chú rể cười, cô dâu ngoảnh lại
    // Bộ 2: phông trắng, hoa hồng đỏ
    A(7725),                 // vén voan
    A(7686),                 // chỉ tay khoe nhẫn
    A(7699),                 // cùng vẫy tay
    // Bộ 3: vách gỗ (vest trắng)
    A(7947),                 // đứng bên vách gỗ
    A(7934, '45% 50%'),      // ôm nhau bên vách gỗ
    // Bộ 4: rèm đỏ rượu vang
    A(7819),                 // tạo dáng bên rèm đỏ
    A(7810),                 // xoay vòng khiêu vũ
    // Bộ 5: áo dài xanh, hoa sen
    A(8016),                 // chú rể bước qua, cô dâu đứng đợi
    A(8023),                 // nắm tay nhìn nhau
    A(8102, '58% 50%'),      // nắm tay, cô dâu cầm sen
    A(8050, '52% 50%'),      // cười tít mắt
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
