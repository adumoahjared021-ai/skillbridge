import { useStore } from '../store'
import { Avatar, Card, Empty, TaskCard } from '../components'
import { fmtDate } from '../utils'

export default function CompanyProfile({ id }) {
  const { state } = useStore()
  const company = state.companies.find((c) => c.id === id) || state.companies.find((c) => c.id === state.companyId)

  if (!company) {
    return (
      <Empty title="Company not found">
        <a className="btn" href="#/feed">
          Back to tasks
        </a>
      </Empty>
    )
  }

  const openTasks = state.tasks.filter((t) => t.companyId === company.id && t.status === 'open')
  const posted = state.tasks.filter((t) => t.companyId === company.id)
  const completed = posted.filter((t) => t.status === 'completed').length

  return (
    <div>
      <section className="profile-hero company-hero">
        <Avatar name={company.name} color={company.color} size="xl" />
        <div className="profile-id">
          <div className="row row--tight">
            <h1>{company.name}</h1>
            {company.verified && <span className="verified">✓ Verified company</span>}
          </div>
          <p className="muted">
            {company.industry} · {company.location}
          </p>
          <p className="prose">{company.description}</p>
        </div>
        <div className="profile-stats">
          <div className="stat">
            <strong>★ {company.rating}</strong>
            <span>{company.reviewCount} student ratings</span>
          </div>
          <div className="stat">
            <strong>{company.feedbackRate}%</strong>
            <span>Gives feedback</span>
          </div>
          <div className="stat">
            <strong>{company.paymentOnTime}%</strong>
            <span>Pays on time</span>
          </div>
          <div className="stat">
            <strong>{company.tasksPosted}</strong>
            <span>Tasks posted</span>
          </div>
        </div>
      </section>

      <div className="profile-grid">
        <div className="stack">
          <h2 className="section-title">Open tasks right now</h2>
          {openTasks.length === 0 ? (
            <p className="muted">No open tasks at the moment — follow the company to hear about the next one.</p>
          ) : (
            <div className="grid-cards">
              {openTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  company={company}
                  applied={task.applicants.some((a) => a.studentId === state.me)}
                />
              ))}
            </div>
          )}

          <h2 className="section-title">What students say</h2>
          <div className="stack">
            {company.reviews.map((r) => (
              <Card key={`${r.student}-${r.at}`}>
                <div className="row row--between">
                  <div>
                    <strong>{r.student}</strong>
                    <div className="muted small">
                      {r.university} · {fmtDate(r.at)}
                    </div>
                  </div>
                  <span className="rating-chip">★ {r.rating}.0</span>
                </div>
                <p className="prose">{r.text}</p>
              </Card>
            ))}
          </div>
        </div>

        <aside className="detail-aside">
          <Card className="aside-card">
            <h2 className="card-title">Trust and reliability</h2>
            <ul className="trust-list">
              <li>
                <strong>Gives feedback {company.feedbackRate}% of the time</strong>
                <span className="muted small">
                  {' '}
                  — shown publicly so companies are motivated to respond.
                </span>
              </li>
              <li>
                <strong>Pays on time {company.paymentOnTime}%</strong>
                <span className="muted small"> across all completed tasks.</span>
              </li>
              <li>
                <strong>{completed} task{completed === 1 ? '' : 's'} completed</strong>
                <span className="muted small"> on SkillBridge so far.</span>
              </li>
              <li>
                <strong>Verified business</strong>
                <span className="muted small"> — registration checked at sign-up.</span>
              </li>
            </ul>
          </Card>
          <Card className="aside-card">
            <h2 className="card-title">Hiring approach</h2>
            <p className="muted small">
              {company.name} accepts {openTasks.length > 0 ? 'applications with a short pitch' : 'applications when tasks open'}, reviews
              every submission against published criteria, and must give structured feedback before a task closes.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  )
}
