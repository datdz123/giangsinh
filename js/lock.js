/* ---------- Khóa giờ: thư chỉ mở khi tới CONFIG.unlockAt ----------
   - Khi trang được host trên web, giờ được lấy từ máy chủ (header "Date")
     nên đổi giờ điện thoại cũng không mở sớm được.
   - Khi mở thẳng file từ máy tính (file://), dùng giờ của thiết bị. */
const Lock = (() => {
  const target = new Date(CONFIG.unlockAt).getTime();
  const start = new Date(CONFIG.lockStart).getTime();
  let offset = 0; // giờ máy chủ - giờ thiết bị

  const now = () => Date.now() + offset;
  const isOpen = () => now() >= target;
  const progress = () => Math.max(0, Math.min(1, (now() - start) / (target - start)));

  if (location.protocol.startsWith("http")) {
    fetch(location.href, { method: "HEAD", cache: "no-store" })
      .then((r) => {
        const d = r.headers.get("date");
        if (d) offset = new Date(d).getTime() - Date.now();
      })
      .catch(() => {});
  }
  return { target, now, isOpen, progress };
})();
