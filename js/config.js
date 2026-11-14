/* ==================================================================
   ✿  CẤU HÌNH THIỆP CƯỚI  ✿
   Bạn chỉ cần sửa nội dung trong file này — toàn bộ trang sẽ tự cập nhật.
   - Ảnh: thay link Unsplash bằng ảnh của bạn, ví dụ "images/anh-cuoi-1.jpg"
   - Ngày giờ: định dạng "YYYY-MM-DDTHH:mm" (giờ Việt Nam)
   - Ngày âm lịch, thứ, lịch tháng, đếm ngược… đều được tính tự động
   ================================================================== */

// Hàm tiện ích tạo link ảnh mẫu (có thể xoá khi dùng ảnh riêng)
const U = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

window.WEDDING = {
  /* ---------- CHÚ RỂ ---------- */
  groom: {
    name: 'Văn Quang',                 // Tên gọi hiển thị lớn
    fullName: 'Văn Quang',             // Họ tên đầy đủ, ví dụ 'Nguyễn Văn Quang'
    order: 'Trưởng nam',               // Trưởng nam / Thứ nam / Út nam…
    photo: U('1550005809-91ad75fb315f', 900),
    photoPosition: '70% 30%',          // Căn vị trí khung ảnh (tuỳ chọn)
    bio: 'Chàng nhân viên y tế điềm đạm, quen với những ca trực dài và nhịp sống hối hả nơi bệnh viện — nhưng chỉ cần nghĩ đến nụ cười của cô ấy là bao mệt mỏi đều tan biến.',
    father: 'Trần Văn Hùng',
    mother: 'Nguyễn Thị Lan',
    address: 'Số 18 Phan Đình Phùng, Ba Đình, Hà Nội',
  },

  /* ---------- CÔ DÂU ---------- */
  bride: {
    name: 'Phương Anh',
    fullName: 'Phương Anh',            // Họ tên đầy đủ, ví dụ 'Trần Phương Anh'
    order: 'Thứ nữ',
    photo: U('1525258946800-98cfd641d0de', 900),
    photoPosition: '50% 40%',
    bio: 'Cô nhân viên y tế dịu dàng và tận tụy — cùng khoác chiếc áo blouse trắng như anh, dù mỗi người một nơi làm việc — người đã chọn cùng anh viết tiếp câu chuyện trăm năm.',
    father: 'Lê Minh Đức',
    mother: 'Phạm Thị Hoa',
    address: 'Số 7 Ngõ Huế, Hai Bà Trưng, Hà Nội',
  },

  /* ---------- NGÀY CHÍNH (dùng cho đếm ngược, thư mời, lịch) ---------- */
  date: '2026-12-27T11:00',

  hashtag: '#QuangAnhMãiBênNhau',

  /* Chữ lồng trên thanh menu */
  monogram: 'Q ♡ A',

  /* Lời ngỏ đầu thiệp */
  intro: 'Có những cuộc gặp gỡ tình cờ đã trở thành định mệnh. Sau bao mùa lá đổ, chúng mình quyết định nắm tay nhau về chung một nhà — và thật hạnh phúc nếu ngày vui ấy có bạn cùng chứng giám.',

  quote: {
    text: 'Tay nâng chén muối đĩa gừng,<br>Gừng cay muối mặn xin đừng quên nhau.',
    source: 'Ca dao Việt Nam',
  },

  /* ---------- ẢNH NỀN TRANG CHỦ (trình chiếu) ---------- */
  heroImages: [
    U('1532712938310-34cb3982ef74', 2000),
    U('1591604466107-ec97de577aff', 2000),
    U('1537633552985-df8429e8048b', 2000),
    U('1460978812857-470ed1c77af0', 2000),
  ],

  /* ---------- NHẠC NỀN ----------
     Đặt file nhạc vào thư mục music/ rồi ghi đường dẫn tại đây.
     Để trống '' nếu không muốn dùng nhạc. */
  music: 'music/nhac-nen.mp3',

  /* ---------- CHUYỆN TÌNH YÊU ---------- */
  story: [
    {
      date: 'Một tối lướt TikTok',
      title: 'Gặp nhau trên TikTok',
      text: 'Một tối sau ca trực, anh lướt TikTok và dừng lại ở một video của cô ấy. Thả một trái tim, để lại một bình luận vu vơ — đâu biết rằng đó là khởi đầu của cả một chuyện tình.',
      image: U('1520854221256-17451cc331bf', 800),
    },
    {
      date: 'Những ngày sau đó',
      title: 'Những tin nhắn đầu tiên',
      text: 'Từ bình luận chuyển sang tin nhắn. Cùng ngành y, cùng hiểu những ca trực dài và những bữa cơm vội — nên chuyện gì kể ra cũng thấy đồng điệu, nhắn đến khuya vẫn chưa muốn ngủ.',
      image: U('1522673607200-164d1b6ce486', 800),
    },
    {
      date: 'Lần đầu gặp mặt',
      title: 'Ngoài đời còn đáng yêu hơn',
      text: 'Gặp nhau ngoài đời mới biết: người thật còn dễ thương hơn trên màn hình. Buổi hẹn đầu tiên trôi qua nhanh đến mức cả hai đều tiếc vì phải về.',
      image: U('1532712938310-34cb3982ef74', 800),
    },
    {
      date: 'Những ngày bên nhau',
      title: 'Hai chiếc áo blouse trắng',
      text: 'Mỗi người một nơi làm việc, lịch trực lệch nhau, có khi cả tuần chỉ gặp được vài giờ. Nhưng chính những lần chờ nhau sau ca trực lại khiến tình yêu thêm bền chặt.',
      image: U('1515934751635-c81c6bc9a2d8', 800),
    },
    {
      date: '27 . 12 . 2026',
      title: 'Về chung một nhà',
      text: 'Từ một cái "thả tim" trên TikTok, chúng mình đã chọn nhau cho tất cả những ngày còn lại. Một chương mới bắt đầu — mong bạn sẽ đến để cùng chứng kiến.',
      image: U('1606800052052-a08af7148866', 800),
    },
  ],

  /* ---------- CÁC NGHI LỄ ----------
     side: 'Nhà trai' | 'Nhà gái' | 'Hai họ'
     icon: 'tray' (tráp) | 'lantern' (đèn lồng) | 'incense' (bàn thờ) | 'rings' | 'cheers'
     main: true → địa điểm dùng trong thư mời chính */
  events: [
    {
      title: 'Lễ Ăn Hỏi',
      side: 'Nhà gái',
      icon: 'tray',
      start: '2026-12-26T09:00',
      end: '2026-12-26T11:00',
      place: 'Tư gia nhà gái',
      address: 'Số 7 Ngõ Huế, Hai Bà Trưng, Hà Nội',
      desc: 'Nhà trai mang tráp sính lễ sang thưa chuyện, xin rước dâu — hai họ chính thức kết tình thông gia.',
    },
    {
      title: 'Lễ Vu Quy',
      side: 'Nhà gái',
      icon: 'lantern',
      start: '2026-12-27T08:00',
      end: '2026-12-27T09:00',
      place: 'Tư gia nhà gái',
      address: 'Số 7 Ngõ Huế, Hai Bà Trưng, Hà Nội',
      desc: 'Cô dâu thắp hương bái biệt gia tiên, cảm tạ công ơn sinh thành trước khi theo chồng về dinh.',
    },
    {
      title: 'Lễ Thành Hôn',
      side: 'Nhà trai',
      icon: 'incense',
      start: '2026-12-27T09:30',
      end: '2026-12-27T10:30',
      place: 'Tư gia nhà trai',
      address: 'Số 18 Phan Đình Phùng, Ba Đình, Hà Nội',
      desc: 'Lễ rước dâu về nhà trai — cô dâu chú rể làm lễ gia tiên, chính thức nên duyên vợ chồng.',
    },
    {
      title: 'Tiệc Cưới',
      side: 'Hai họ',
      icon: 'cheers',
      main: true,
      start: '2026-12-27T11:00',
      end: '2026-12-27T14:00',
      place: 'Trung tâm Tiệc cưới Hoa Sen — Sảnh Ngọc Lan',
      address: '99 Đường Láng, Đống Đa, Hà Nội',
      desc: 'Bữa tiệc chung vui cùng gia đình, bạn bè — đón khách từ 10:30, khai tiệc lúc 11:00.',
    },
  ],

  /* ---------- TRANG PHỤC GỢI Ý ---------- */
  dressCode: {
    note: 'Sẽ thật tuyệt nếu bạn chọn những gam màu nhẹ nhàng, ấm áp để cùng tạo nên bức tranh ngày cưới.',
    colors: ['#F4ECE1', '#EBC9C3', '#D8B98A', '#A9746E', '#7E1C22'],
  },

  /* ---------- ALBUM ẢNH ----------
     size: 'tall' (dọc) | 'wide' (ngang) | 'big' (lớn) | bỏ trống (vuông) */
  gallery: [
    { src: U('1537633552985-df8429e8048b', 1400), size: 'big' },
    { src: U('1465495976277-4387d4b0b4c6') },
    { src: U('1460978812857-470ed1c77af0'), size: 'tall' },
    { src: U('1494955870715-979ca4f13bf0') },
    { src: U('1532712938310-34cb3982ef74', 1400), size: 'wide' },
    { src: U('1591604466107-ec97de577aff'), size: 'tall' },
    { src: U('1515934751635-c81c6bc9a2d8') },
    { src: U('1546032996-6dfacbacbf3f') },
    { src: U('1583939003579-730e3918a45a', 1400), size: 'wide' },
    { src: U('1529636798458-92182e662485'), size: 'tall' },
    { src: U('1520854221256-17451cc331bf') },
    { src: U('1519741497674-611481863552') },
    { src: U('1469371670807-013ccf25f16a', 1400), size: 'wide' },
  ],

  /* Video YouTube (chỉ ghi ID, ví dụ 'dQw4w9WgXcQ'). Để trống nếu không có. */
  video: '',

  /* ---------- LỜI CHÚC & DANH SÁCH NGƯỜI MỪNG CƯỚI ----------
     Dán link Google Apps Script (xem README.md) để lưu vào Google Sheets.
     Để trống thì dữ liệu chỉ lưu trên trình duyệt của khách. */
  endpoint: 'https://script.google.com/macros/s/AKfycbxXb-PeLQUPv741-KwBjvcbVLsdg-Hc39CsEpIQHT6TnadThIWQxA5PF_gPA7Kkznt1/exec',

  /* ---------- MỪNG CƯỚI ----------
     bankId theo chuẩn VietQR: VCB, TCB, MB, ACB, BIDV, VPB, TPB, ICB (VietinBank), VBA (Agribank)…
     Hoặc dùng ảnh QR riêng: qr: 'images/qr-chu-re.jpg' */
  gifts: [
    {
      owner: 'Chú rể',
      name: 'VAN QUANG',            // Ghi đúng tên chủ tài khoản, không dấu
      bank: 'Vietcombank',
      bankId: 'VCB',
      accountNo: '0123456789',
    },
    {
      owner: 'Cô dâu',
      name: 'PHUONG ANH',
      bank: 'Techcombank',
      bankId: 'TCB',
      accountNo: '19034567891011',
    },
  ],

  /* Một vài lời chúc mẫu hiển thị sẵn */
  wishesSeed: [
    { name: 'Gia đình bác Tâm', message: 'Chúc hai con trăm năm hạnh phúc, đầu bạc răng long, sớm có tin vui nhé!' },
    { name: 'Hội bạn đại học', message: 'Cuối cùng thì Quang cũng rước được nàng về dinh rồi! Chúc hai bạn mãi yêu nhau như ngày đầu 💕' },
    { name: 'Ngọc Hân', message: 'Phương Anh ơi, nhìn bạn hạnh phúc mình vui lắm. Chúc vợ chồng bạn thuận buồm xuôi gió, tay trong tay đến cuối con đường.' },
    { name: 'Anh Tuấn – Công ty', message: 'Chúc mừng hạnh phúc hai em! Chúc gia đình nhỏ luôn ngập tràn tiếng cười.' },
  ],

  /* Ảnh nền phần cảm ơn cuối trang */
  footerImage: U('1519741497674-611481863552', 2000),
};
