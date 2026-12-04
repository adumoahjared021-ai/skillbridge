export const HOUR = 60 * 60 * 1000
export const DAY = 24 * HOUR

export function fmtDate(ts) {
  if (!ts) return '—'
  return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
}

export function fmtDateTime(ts) {
  if (!ts) return '—'
  return new Date(ts).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
}

export function timeLeft(ms) {
  if (ms <= 0) return { text: 'Deadline passed', ms: 0 }
  const d = Math.floor(ms / DAY)
  const h = Math.floor((ms % DAY) / HOUR)
  const m = Math.floor((ms % HOUR) / 60000)
  const s = Math.floor((ms % 60000) / 1000)
  if (d > 0) return { text: `${d}d ${h}h left`, ms }
  if (h > 0) return { text: `${h}h ${m}m left`, ms }
  return { text: `${m}m ${s}s left`, ms }
}

export function initials(name) {
  return String(name || '?')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()
}

export function avgRatings(ratings) {
  if (!ratings) return 0
  const values = Object.values(ratings)
  if (!values.length) return 0
  return values.reduce((a, b) => a + b, 0) / values.length
}

export function levelFor(xp) {
  if (xp >= 700) return { name: 'Pro', min: 700, next: null }
  if (xp >= 300) return { name: 'Rising Talent', min: 300, next: 700 }
  return { name: 'Beginner', min: 0, next: 300 }
}

export function ghs(n) {
  return `GHS ${Number(n || 0).toLocaleString('en-US')}`
}

export function pct(part, whole) {
  if (!whole) return 0
  return Math.max(0, Math.min(100, Math.round((part / whole) * 100)))
}
