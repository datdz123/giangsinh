const Lock = (() => {
  const target = Date.parse(CONFIG.unlockAt)
  const start = Date.parse(CONFIG.lockStart)
  const timeZone = 'Asia/Ho_Chi_Minh'
  const time = new Intl.DateTimeFormat('vi-VN', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).format(target)
  const date = new Intl.DateTimeFormat('en-GB', {
    timeZone,
    day: '2-digit',
    month: '2-digit'
  }).format(target)
  const label = `${time} ngày ${date}`
  let pending = location.protocol.startsWith('http')
  let serverClock

  function now () {
    if (!serverClock) return Date.now()
    return serverClock.time + performance.now() - serverClock.receivedAt
  }

  function isOpen () {
    return !pending && now() >= target
  }

  function progress () {
    return Math.max(0, Math.min(1, (now() - start) / (target - start)))
  }

  if (pending) {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 4000)

    fetch(location.href, { method: 'HEAD', cache: 'no-store', signal: controller.signal })
      .then((response) => {
        const time = Date.parse(response.headers.get('date'))
        if (response.ok && Number.isFinite(time)) {
          serverClock = { time, receivedAt: performance.now() }
        }
      })
      .catch(() => {})
      .finally(() => {
        clearTimeout(timeout)
        pending = false
      })
  }

  return { target, label, now, isOpen, progress }
})()
