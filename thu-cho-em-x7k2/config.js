/* ==================================================================
   💌 TRANG TỎ TÌNH / CẦU HÔN BÍ MẬT — chỉ cần sửa file này
   Dùng {to} = tên cô dâu, {from} = tên chú rể trong mọi câu chữ.
   ================================================================== */
const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

window.PROPOSAL = {
  to: 'Phương Anh',
  from: 'Quang',

  /* 1. KHOÁ MẬT MÃ — 4 chữ số. Để '' nếu không muốn khoá. */
  passcode: '2712',
  passHint: 'Gợi ý: ngày cưới của tụi mình (ngày + tháng) 💍',

  /* Nhạc nền (đặt file vào thư mục music/ ở gốc). Để '' nếu không dùng. */
  music: '../music/nhac-nen.mp3',

  /* 2. TIN NHẮN — hiện lần lượt như đang nhắn tin */
  chat: [
    '{to} ơi 👋',
    'Em đang làm gì đó?',
    'Anh có chuyện này muốn nói với em…',
    'Mà nói trực tiếp thì anh run quá 😳',
    'Nên anh làm hẳn một trang web luôn nè 🙈',
  ],
  chatReplies: ['Anh nói đi 🙈', 'Gì vậy anh? 🤔'],
  chatAfter: 'Từ từ đã… em trả lời giúp anh vài câu hỏi trước nha 😝',

  /* 3. CÂU ĐỐ — answer là vị trí đáp án đúng (bắt đầu từ 0) */
  quiz: [
    {
      q: 'Lần đầu tiên mình gặp nhau là ở đâu?',
      options: ['Hiệu sách nhỏ', 'Quán cà phê', 'Trong giấc mơ của anh'],
      answer: 0,
      right: 'Chuẩn luôn! Hôm đó anh nhường em cuốn sách, nhưng trái tim thì anh giữ lại 📚',
      wrong: 'Sai rồi nha, là hiệu sách nhỏ đó! Nhưng thôi, anh vẫn yêu em 😝',
    },
    {
      q: 'Điều anh thích nhất ở em là gì?',
      options: ['Nụ cười', 'Đôi mắt', 'Tất cả'],
      answer: 2,
      right: 'Đúng rồi! Từ nụ cười đến lúc em giận dỗi, anh đều thương hết 🥰',
      wrong: 'Gần đúng thôi… vì đáp án là TẤT CẢ đó em 😌',
    },
    {
      q: 'Anh muốn ở bên em bao lâu?',
      options: ['1 năm', '10 năm', 'Cả đời'],
      answer: 2,
      right: 'Chính xác. Cả đời, và nếu có kiếp sau thì cũng là em 💞',
      wrong: 'Ít quá à! Anh muốn cả đời cơ 😤💞',
    },
  ],
  quizEnd: 'Em đúng {score}/{total} câu — nhưng với anh, em luôn là 10 điểm 💯',

  /* 4. KỶ NIỆM — thay bằng ảnh của hai bạn, ví dụ 'images/anh-1.jpg' */
  memories: [
    { img: IMG('1520854221256-17451cc331bf'), caption: 'Ngày đầu nắm tay' },
    { img: IMG('1522673607200-164d1b6ce486'), caption: 'Những buổi hẹn hò' },
    { img: IMG('1532712938310-34cb3982ef74'), caption: 'Những chuyến đi xa' },
    { img: IMG('1591604466107-ec97de577aff'), caption: 'Và mọi khoảnh khắc có em' },
  ],
  memoriesEnd: 'Anh muốn có thêm thật nhiều, thật nhiều kỷ niệm nữa — cùng em.',

  /* 5. CÀO THẺ */
  scratchTitle: 'Cào thử xem anh giấu gì nè ✨',
  scratchSecret: 'Lấy anh nhé? 💍',

  /* 6. CÂU HỎI CẦU HÔN */
  question: 'Em đồng ý làm vợ anh nhé?',
  yes: 'Đồng ý 💖',
  noTexts: ['Không', 'Em chắc chưa?', 'Nghĩ lại đi mà 🥺', 'Anh buồn đó nha', 'Bấm nút kia kìa 👉', 'Hông bấm được đâu 😝'],

  /* 7. ĂN MỪNG */
  yesTitle: '{to} đã đồng ý!',
  yesLetter: 'Cảm ơn em đã đến bên anh, đã kiên nhẫn với anh và đã chọn anh.\nAnh hứa sẽ nắm tay em thật chặt — qua những ngày nắng, cả những ngày mưa.\nYêu em, hôm nay và mãi mãi.',
  signature: '— {from} của em',
  /* Nút gửi câu trả lời: điền số điện thoại chú rể để mở tin nhắn SMS soạn sẵn.
     Để '' thì dùng nút chia sẻ của điện thoại (Zalo, Messenger…). */
  replyPhone: '',
  replyText: 'Em đồng ý 💍 Yêu anh!',
};
