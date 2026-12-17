/* =========================================================
   ✏️  CHỈNH NỘI DUNG Ở ĐÂY
   ========================================================= */
const CONFIG = {
  to: "Em yêu",                      // Tên người nhận
  from: "Anh",                       // Tên người gửi
  subtitle: "người anh thương nhất",
  date: "Đêm Giáng Sinh · 20.12.2026",
  closing: "Mãi thương em,",

  /* ---------- KHÓA GIỜ ---------- */
  // Thư chỉ mở được từ thời điểm này (giờ Việt Nam, +07:00).
  // TẠM MỞ ĐỂ KIỂM TRA — nhớ khóa lại trước khi gửi link cho em:
  unlockAt: "2020-01-01T00:00:00+07:00",
  // unlockAt: "2026-12-20T21:00:00+07:00",   // ← giờ thật, bỏ // ở dòng này và xóa dòng trên để khóa lại
  unlockLabel: "21:00 · 20.12.2026",          // chữ hiển thị trên trang
  lockStart: "2026-12-16T00:00:00+07:00",     // mốc bắt đầu tính thanh tiến trình "đóng dấu thư"
  // Mỗi lần chạm vào thư khi chưa tới giờ sẽ hiện lần lượt 1 câu ({time} = unlockLabel)
  lockedMessages: [
    "Chưa tới giờ đâu em ơi 🤭",
    "Ông già Noel đang đóng dấu lá thư rồi… 🎅",
    "Đừng lén xem sớm nha, chờ đến {time} nhé 💌",
    "Kiên nhẫn một chút, quà ngon thì phải chờ 🎁",
    "Anh biết em đang tò mò lắm đó 😚",
    "Sắp rồi, sắp rồi… {time} nha cục cưng ❤️"
  ],

  /* ---------- LÁ THƯ ---------- */
  letter: [
    "Giáng Sinh năm nay, anh không có tuyết trắng như trong phim, cũng chẳng có lò sưởi bập bùng. Nhưng anh có em — và với anh, như vậy là đủ cho một mùa đông thật ấm rồi.",
    "Cảm ơn em vì đã đến bên anh. Vì những lần em kiên nhẫn khi anh vụng về, vì những tin nhắn chúc ngủ ngon, và vì nụ cười mà anh có thể ngắm mãi không chán.",
    "Nếu ông già Noel hỏi anh muốn quà gì, anh sẽ chỉ xin một điều thôi: được nắm tay em đi qua thật nhiều mùa Giáng Sinh nữa — năm sau, năm sau nữa, và mãi về sau.",
    "Chúc em một mùa Noel an lành, ấm áp và luôn hạnh phúc. Anh thương em nhiều lắm, nhiều hơn cả số bông tuyết rơi đêm nay. ❄️"
  ],
  hugMessages: [
    "Ôm em thật chặt 🤍",
    "Thương em nhiều lắm 💕",
    "Merry Christmas, cục cưng 🎄",
    "Một cái ôm nữa nè 🤗",
    "Mãi bên nhau nhé ❤️"
  ],

  /* ---------- MÓN QUÀ THỨ HAI: HỘP PHẤN CUSHION KHẮC TÊN ---------- */
  ring: {
    title: "Dành riêng cho em",
    mirrorText: "Em xinh nhất hôm nay ♥",   // dòng chữ hiện trên chiếc gương khi mở nắp hộp phấn
    bagMark: "YSL",       // chữ trên túi quà (thay cho logo): chữ cái đầu tên hai người
    names: "Anh ♥ Em",        // 👈 ghi đúng dòng chữ đã khắc trên hộp phấn (ngắn thì nhìn đẹp hơn)
    caption: "Hai cái tên khắc cạnh nhau — để mỗi lần em dặm lại phấn, là một lần nhớ có anh bên cạnh.",
    photo: ""                 // (tuỳ chọn) đường dẫn ảnh hộp phấn thật, ví dụ "img/cushion.jpg"
  }
};
