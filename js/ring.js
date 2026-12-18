;(() => {
  const modal = $('.js-present')
  if (!modal) return

  const card = modal.querySelector('.js-card')
  const bag = modal.querySelector('.js-bag')
  const compact = modal.querySelector('.js-compact')
  const action = modal.querySelector('.js-action')
  const caption = modal.querySelector('.js-caption')
  const photo = modal.querySelector('.js-photo')
  const replay = $('.js-replay')
  const config = CONFIG.ring
  const labels = {
    bag: 'Mở túi quà',
    closed: 'Khắc tên hai đứa',
    engraving: 'Đang khắc tên…',
    engraved: 'Mở gương xem lời nhắn',
    open: 'Xem lại dòng khắc'
  }
  let timer
  let closing = false

  modal.querySelector('.js-title').textContent = config.title
  modal.querySelector('.js-note').textContent = config.mirrorText
  modal.querySelector('.js-names').textContent = config.names
  caption.textContent = config.caption
  if (config.photo) photo.src = config.photo

  function showStep (step) {
    const inBag = step === 'bag'
    const opened = step === 'open'
    const finished = opened || step === 'engraved'
    card.dataset.step = step
    bag.hidden = !inBag
    compact.hidden = inBag
    compact.setAttribute('aria-expanded', String(opened))
    compact.setAttribute('aria-label', [labels[step], finished && config.names, opened && config.mirrorText].filter(Boolean).join('. '))
    caption.hidden = !finished
    photo.hidden = !finished || !config.photo
    action.textContent = labels[step]
    action.setAttribute('aria-disabled', String(step === 'engraving'))
    if (finished) replay.hidden = false
  }

  function openPresent () {
    if (!Lock.isOpen() || !modal.hidden) return
    showStep('bag')
    setBackgroundInert(true)
    modal.hidden = false
    document.body.style.overflow = 'hidden'
    card.scrollTop = 0
    modal.focus({ preventScroll: true })
    modal.classList.add('show')
  }

  function closePresent () {
    if (modal.hidden || closing) return
    closing = true
    clearTimeout(timer)
    modal.classList.remove('show')
    timer = setTimeout(() => {
      modal.hidden = true
      closing = false
      document.body.style.overflow = ''
      setBackgroundInert(false)
      const target = replay.hidden ? envelope : replay
      target.focus({ preventScroll: true })
    }, reduceMotion ? 0 : 400)
  }

  function advancePresent (event) {
    const step = card.dataset.step
    if (closing || step === 'engraving') return
    if (step === 'bag') {
      const bounds = bag.getBoundingClientRect()
      burst(bounds.left + bounds.width / 2, bounds.top + bounds.height / 3, 14, 'sparkle', 125)
      showStep('closed')
      if (event.detail === 0) compact.focus({ preventScroll: true })
      else modal.focus({ preventScroll: true })
    } else if (step === 'closed') {
      showStep('engraving')
      // Keep long inscriptions inside the polished section of the rim.
      const script = modal.querySelector('.js-script')
      script.style.fontSize = '32px'
      const width = script.getComputedTextLength()
      if (width > 195) script.style.fontSize = `${32 * 195 / width}px`
      timer = setTimeout(() => showStep('engraved'), reduceMotion ? 0 : 2000)
    } else {
      showStep(step === 'open' ? 'engraved' : 'open')
    }
  }

  window.openRing = openPresent
  bag.addEventListener('click', advancePresent)
  compact.addEventListener('click', advancePresent)
  action.addEventListener('click', advancePresent)
  modal.querySelector('.js-close')?.addEventListener('click', closePresent)
  modal.querySelector('.js-dismiss')?.addEventListener('click', closePresent)
  modal.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closePresent()
  })
})()
