import { useState } from 'react'
import { useStore } from './store'
import { navigate, useHashRoute, useNow } from './hooks'
import { Avatar } from './components'
import { DAY, HOUR } from './utils'
import Feed from './screens/Feed'
import TaskDetail from './screens/TaskDetail'
import MyTasks from './screens/MyTasks'
import PostTask from './screens/PostTask'
import Feedback from './screens/Feedback'
import StudentProfile from './screens/StudentProfile'
import CompanyProfile from './screens/CompanyProfile'
import Postings from './screens/Postings'

function buildReminders(state, now) {
  const out = []
  for (const t of state.tasks) {
    const app = t.applicants.find((a) => a.studentId === state.me)
    if (!app) continue
    if (app.status === 'in_progress' && app.deadline) {
      const total = app.deadline - app.acceptedAt
      const elapsed = now - app.acceptedAt
      if (elapsed / total >= 0.5 && now < app.deadline) {
        out.push({ id: `h-${t.id}`, tone: 'info', text: `${t.title}: halfway point reached` })
      }
      const remaining = app.deadline - now
      if (remaining <= 0) {
        out.push({ id: `o-${t.id}`, tone: 'danger', text: `${t.title}: deadline passed` })
      } else if (remaining <= 2 * HOUR) {
        out.push({ id: `2-${t.id}`, tone: 'danger', text: `${t.title}: under 2 hours left` })
      } else if (remaining <= 24 * HOUR) {
        out.push({ id: `24-${t.id}`, tone: 'warn', text: `${t.title}: 24-hour reminder` })
      }
      if (app.extension?.status === 'pending') {
        out.push({ id: `e-${t.id}`, tone: 'info', text: `${t.title}: extension request awaiting approval` })
      }
    }
    if (app.status === 'submitted' && app.submittedAt) {
      const due = app.submittedAt + 5 * DAY
      if (now > due) {
        out.push({ id: `r-${t.id}`, tone: 'warn', text: `${t.title}: company feedback overdue — auto-completes soon` })
      }
    }
    if (app.status === 'applied') {
      out.push({ id: `a-${t.id}`, tone: 'info', text: `${t.title}: application waiting for the company` })
    }
  }
  return out
}

export default function App() {
  const { state, dispatch, toast, toasts } = useStore()
  const path = useHashRoute()
  const now = useNow(30000)
  const seg = path.split('/').filter(Boolean)
  const root = seg[0] || 'feed'
  const me = state.students.find((s) => s.id === state.me)
  const company = state.companies.find((c) => c.id === state.companyId)
  const [bellOpen, setBellOpen] = useState(false)

  const reminders = state.role === 'student' ? buildReminders(state, now) : []

  const switchRole = (role) => {
    dispatch({ type: 'role', role })
    setBellOpen(false)
    if (role === 'company' && ['feed', 'my-tasks', 'profile'].includes(root)) navigate('/postings')
    if (role === 'student' && ['postings', 'post'].includes(root)) navigate('/feed')
  }

  const resetDemo = () => {
    if (!window.confirm('Reset the demo? All changes you made in this browser will be lost.')) return
    dispatch({ type: 'reset' })
    navigate('/feed')
    toast('Demo reset to the original story')
  }

  const isStudent = state.role === 'student'
  const links = isStudent
    ? [
        ['Feed', '/feed'],
        ['My Tasks', '/my-tasks'],
        ['My Profile', '/profile'],
      ]
    : [
        ['My postings', '/postings'],
        ['Post a task', '/post'],
        ['Company profile', `/company/${state.companyId}`],
      ]

  let page = null
  switch (root) {
    case 'feed':
      page = <Feed />
      break
    case 'task':
      page = <TaskDetail id={seg[1]} />
      break
    case 'my-tasks':
      page = <MyTasks />
      break
    case 'post':
      page = <PostTask />
      break
    case 'feedback':
      page = <Feedback taskId={seg[1]} applicantId={seg[2]} />
      break
    case 'profile':
      page = <StudentProfile />
      break
    case 'company':
      page = <CompanyProfile id={seg[1]} />
      break
    case 'postings':
      page = <Postings />
      break
    default:
      page = (
        <div className="empty">
          <div className="empty-mark">◇</div>
          <h3>Page not found</h3>
          <a className="btn" href="#/feed">
            Go to the task feed
          </a>
        </div>
      )
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner container">
          <a href={isStudent ? '#/feed' : '#/postings'} className="brand">
            <span className="brand-mark">SB</span>
            SkillBridge
          </a>

          <nav className="nav" aria-label="Main">
            {links.map(([label, href]) => (
              <a key={href} href={`#${href}`} className={path === href ? 'is-active' : ''}>
                {label}
              </a>
            ))}
          </nav>

          <div className="topbar-right">
            {isStudent && (
              <div className="bell">
                <button
                  type="button"
                  className="bell-btn"
                  onClick={() => setBellOpen((o) => !o)}
                  aria-label={`Reminders (${reminders.length})`}
                  aria-expanded={bellOpen}
                >
                  ◔
                  {reminders.length > 0 && <span className="bell-count">{reminders.length}</span>}
                </button>
                {bellOpen && (
                  <div className="bell-panel">
                    <div className="bell-panel-head">Reminders &amp; nudges</div>
                    {reminders.length === 0 && <p className="muted small bell-empty">You are all caught up.</p>}
                    {reminders.map((r) => (
                      <a key={r.id} className={`bell-item bell-item--${r.tone}`} href="#/my-tasks" onClick={() => setBellOpen(false)}>
                        {r.text}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="role-switch" role="group" aria-label="View as">
              <button
                type="button"
                className={isStudent ? 'is-active' : ''}
                onClick={() => switchRole('student')}
                aria-pressed={isStudent}
              >
                Student
              </button>
              <button
                type="button"
                className={!isStudent ? 'is-active' : ''}
                onClick={() => switchRole('company')}
                aria-pressed={!isStudent}
              >
                Company
              </button>
            </div>

            <a className="avatar-btn" href={isStudent ? '#/profile' : `#/company/${state.companyId}`} aria-label="Your profile">
              {isStudent ? <Avatar name={me.name} color={me.color} size="sm" /> : <Avatar name={company.name} color={company.color} size="sm" />}
            </a>
          </div>
        </div>
      </header>

      <main className="container page">{page}</main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>SkillBridge prototype · your changes are saved in this browser only</span>
          <button type="button" className="link-btn" onClick={resetDemo}>
            Reset demo
          </button>
        </div>
      </footer>

      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            {t.text}
          </div>
        ))}
      </div>
    </div>
  )
}
