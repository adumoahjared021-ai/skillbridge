import { useEffect, useRef } from 'react'
import { useNow } from './hooks'
import { ghs, initials, timeLeft } from './utils'

export function Avatar({ name, color, size = 'md' }) {
  return (
    <span className={`avatar avatar--${size}`} style={{ background: color || '#0d6b52' }} aria-hidden="true">
      {initials(name)}
    </span>
  )
}

const STATUS_MAP = {
  open: ['Open', 'green'],
  applied: ['Applied', 'blue'],
  in_progress: ['In progress', 'amber'],
  accepted: ['In progress', 'amber'],
  submitted: ['Under review', 'violet'],
  under_review: ['Under review', 'violet'],
  completed: ['Completed', 'teal'],
  expired: ['Expired', 'grey'],
  declined: ['Not selected', 'grey'],
}

export function StatusPill({ status }) {
  const [label, tone] = STATUS_MAP[status] || [status, 'grey']
  return <span className={`pill pill--${tone}`}>{label}</span>
}

export function Stars({ value, onChange, size = 'md' }) {
  return (
    <span className={`stars stars--${size}`} role={onChange ? 'group' : undefined} aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`star ${n <= Math.round(value) ? 'is-on' : ''} ${onChange ? 'is-clickable' : ''}`}
          onClick={onChange ? () => onChange(n) : undefined}
          tabIndex={onChange ? 0 : -1}
          aria-label={`${n} star${n === 1 ? '' : 's'}`}
          aria-pressed={onChange ? n <= Math.round(value) : undefined}
        >
          ★
        </button>
      ))}
    </span>
  )
}

export function Countdown({ to, large }) {
  const now = useNow(1000)
  const { text, ms } = timeLeft(to - now)
  const urgent = ms > 0 && ms <= 24 * 3600 * 1000
  return (
    <span className={`countdown ${urgent ? 'countdown--urgent' : ''} ${large ? 'countdown--large' : ''}`}>{text}</span>
  )
}

export function RewardLabel({ reward }) {
  if (!reward) return null
  const base =
    reward.type === 'Certificate'
      ? 'Certificate'
      : reward.type === 'Internship'
        ? 'Internship consideration'
        : ghs(reward.amount)
  return (
    <span>
      {base}
      {reward.note ? <span className="reward-note"> {reward.note}</span> : null}
    </span>
  )
}

export function Modal({ title, children, onClose, wide }) {
  const ref = useRef(null)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`modal ${wide ? 'modal--wide' : ''}`} role="dialog" aria-modal="true" aria-label={title} ref={ref}>
        <div className="modal-head">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Empty({ title, children }) {
  return (
    <div className="empty">
      <div className="empty-mark">◇</div>
      <h3>{title}</h3>
      {children}
    </div>
  )
}

export function Card({ title, action, children, className = '' }) {
  return (
    <section className={`card ${className}`}>
      {(title || action) && (
        <div className="card-head">
          {title && <h2 className="card-title">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function TaskCard({ task, company, applied }) {
  const now = useNow(1000)
  const { text } = timeLeft(task.applyBy - now)
  const accepted = task.applicants.filter((a) => !['applied', 'declined'].includes(a.status)).length
  const openSlots = Math.max(0, task.slots - accepted)
  return (
    <a className="card task-card" href={`#/task/${task.id}`}>
      <div className="task-card-top">
        <span className="company-mini">
          <span className="dot" style={{ background: company?.color }} />
          {company?.name || 'Company'}
        </span>
        <StatusPill status={task.status} />
      </div>
      <h3>{task.title}</h3>
      <div className="tags">
        <span className="tag">{task.category}</span>
        <span className="tag tag--level">{task.level}</span>
      </div>
      <div className="task-card-meta">
        <div>
          <span className="meta-label">Reward</span>
          <strong>
            <RewardLabel reward={task.reward} />
          </strong>
        </div>
        <div>
          <span className="meta-label">Slots left</span>
          <strong>
            {openSlots} of {task.slots}
          </strong>
        </div>
        <div>
          <span className="meta-label">{applied ? 'Your status' : 'Apply within'}</span>
          <strong className={applied ? 'is-applied' : ''}>{applied ? '✓ Applied' : text}</strong>
        </div>
      </div>
    </a>
  )
}
