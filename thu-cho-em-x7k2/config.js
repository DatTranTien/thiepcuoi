/* ==================================================================
   💌 TRANG TỎ TÌNH / CẦU HÔN BÍ MẬT — chỉ cần sửa file này
   Dùng {to} = tên cô dâu, {from} = tên chú rể trong mọi câu chữ.
   ================================================================== */
const IMG = (id, w = 900) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

window.PROPOSAL = {
  to: 'Phương Anh',
  from: 'iu',

  /* 1. KHOÁ MẬT MÃ — 4 chữ số. Để '' nếu không muốn khoá. */
  passcode: '1505',
  passHint: 'Gợi ý: ngày tỏ tình của tụi mình (ngày + tháng) 🌹',

  /* Nhạc nền (đặt file vào thư mục music/ ở gốc). Để '' nếu không dùng. */
  music: '../music/thanhtan.m4a',

  /* 2. TIN NHẮN — hiện lần lượt như đang nhắn tin */
  chat: [
    '{to} ơi 👋',
    'Anh có chuyện này muốn nói với em…',
  ],
  chatReplies: ['Anh nói đi 🙈', 'Gì vậy anh? 🤔'],
  chatAfter: 'Từ từ đã… em trả lời giúp anh vài câu hỏi trước nha 😝',

  /* 3. CÂU ĐỐ — answer là vị trí đáp án đúng (bắt đầu từ 0) */
  quiz: [
    {
      q: 'Lần đầu tiên mình gặp nhau là ở đâu?',
      options: ['Tealove ☕', 'Sân vận động 🏟️', 'Siêu thị lúc 10 giờ đêm 🛒'],
      answer: 0,
      right: 'Đúng rồi! Hôm đó em hẹn anh ở Tealove — và anh không biết rằng cái buổi tối đó lại thay đổi mọi thứ 🍵🥹',
      wrong: 'Sai rồi nha! Là Tealove đó — hôm đó chính em hẹn anh, chứ không phải tình cờ gì đâu 🍵💕',
    },
    {
      q: 'Em bắt đầu có cảm tình với anh từ lúc nào?',
      options: ['Lúc anh mang cơm cho em 🍱', 'Lúc đi xem phim 🎬', 'Lúc anh nhắn tin "em ăn chưa?" lúc 11 giờ đêm 🌙'],
      answer: 0,
      right: 'Chỉ là hộp cơm thôi — nhưng được thấy em cười là anh thấy đủ rồi 🍱🥹',
      wrong: 'Thật ra là lúc anh mang cơm cho em đó 🍱 — em quên rồi à? 🥺',
    },
    {
      q: 'Em muốn ở bên anh bao lâu?',
      options: ['Hết hạn gói dùng thử người yêu 😂', 'Hết hạn hợp đồng yêu tạm thời ⌛', 'Cả đời này và mãi mãi về sau ♾️💞'],
      answer: 2,
      right: 'Chính xác! Cả đời này và mãi mãi về sau nhé em ♾️💞',
      wrong: 'Ít quá à! Anh muốn cả đời này và mãi mãi cơ 😤💞',
    },
  ],
  quizEnd: 'Em đúng {score}/{total} câu — nhưng với anh, em luôn là 10 điểm 💯',
  quizPerfect: 'Em đúng hết! Anh biết mà — em thật sự tuyệt vời 🥹✨',

  /* 4. KỶ NIỆM — thay bằng ảnh của hai bạn, ví dụ 'images/anh-1.jpg' */
  memories: [
    { img: '../images/photo_6327799549862286690_y.jpg', caption: 'Anh đang ngắm nhìn cả thế giới ...' }, 
    { img: '../images/photo_6327799549862286691_y.jpg', caption: 'Nhìn đời bằng nửa con mắt ...' },
    { img: '../images/photo_6327799549862286692_y.jpg', caption: 'Người đã đánh cắp trái tym anh ...' },
    { img: '../images/photo_6327799549862286693_y.jpg', caption: 'Bắt được một bé thỏ xinh đẹp 🐰✨' },
    { img: '../images/photo_6327799549862286694_y.jpg', caption: 'Hôn đi chờ chi ...' },
    { img: '../images/photo_6327799549862286695_y.jpg', caption: 'Hạnh phúc giản đơn ...' },
    { img: '../images/photo_6327799549862286696_y.jpg', caption: 'Và mãi mãi về sau' },
    // { img: '../images/photo_6327799549862286697_y.jpg', caption: 'Và mãi mãi về sau' },
  ],
  memoriesEnd: 'Anh muốn có thêm thật nhiều, thật nhiều kỷ niệm nữa — cùng em.',

  /* 5. CÀO THẺ */
  scratchTitle: 'Có bất ngờ nho nhỏ cho em… cùng xem nha 🎁',
  scratchSecret: 'Lấy anh nhé? 💍',

  /* 6. CÂU HỎI CẦU HÔN */
  question: 'Em đồng ý làm vợ anh nhé?',
  yes: 'Đồng ý 💖',
  noTexts: ['Không', 'Em chắc chưa?', 'Nghĩ lại đi mà 🥺', 'Anh buồn đó nha', 'Bấm nút kia kìa 👉', 'Hông bấm được đâu 😝'],

  /* 7. ĂN MỪNG */
  yesTitle: 'Em bé đã đồng ý!',
  yesLetter: 'Cảm ơn em đã đến bên anh, đã kiên nhẫn với anh và đã chọn anh.\nAnh hứa sẽ nắm tay em thật chặt — qua những ngày nắng, cả những ngày mưa.\nVà dù cuộc đời có dài đến đâu, anh vẫn muốn kể hết phần còn lại — cùng em.',
  signature: 'Anh iu của bé 💖',
  /* Nút gửi câu trả lời: điền số điện thoại chú rể để mở tin nhắn SMS soạn sẵn.
     Để '' thì dùng nút chia sẻ của điện thoại (Zalo, Messenger…). */
  replyPhone: '',
  replyText: 'Em đồng ý 💍 Yêu anh!',
};
