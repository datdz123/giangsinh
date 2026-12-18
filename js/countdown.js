;(() => {
  const box = $('.js-countdown')
  const eyebrow = $('.js-eyebrow')
  const appointment = $('.js-appointment')
  if (!box || !eyebrow || !appointment) return

  const pad = (value) => String(Math.floor(value)).padStart(2, '0')
  const introLabel = $('.js-intro-label')
  appointment.dateTime = CONFIG.unlockAt
  appointment.textContent = `${Lock.label} · giờ Việt Nam`

  let previousOpen

  function updateCountdown () {
    const open = Lock.isOpen()
    if (open !== previousOpen) {
      box.hidden = open
      previousOpen = open
      eyebrow.textContent = open ? '✦ Giáng Sinh ✦' : '✦ Một lời hẹn Giáng Sinh ✦'
      if (introLabel) introLabel.textContent = open ? 'Mở thiệp' : 'Xem lời hẹn'
    }
    if (open) return

    const seconds = Math.max(0, Math.ceil((Lock.target - Lock.now()) / 1000))
    $('.js-cdD').textContent = pad(seconds / 86400)
    $('.js-cdH').textContent = pad(seconds / 3600 % 24)
    $('.js-cdM').textContent = pad(seconds / 60 % 60)
    $('.js-cdS').textContent = pad(seconds % 60)

    const percent = Math.round(Lock.progress() * 100)
    $('.js-cdBar').style.width = `${percent}%`
  }

  updateCountdown()
  setInterval(updateCountdown, 250)
})()
