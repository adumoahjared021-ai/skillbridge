import { useMemo } from 'react'
import { useStore } from '../store'
import { Avatar, Card, Empty, Stars } from '../components'
import { fmtDate, fmtDateTime, avgRatings, levelFor, pct } from '../utils'

export default function StudentProfile() {
  const { state } = useStore()
  const me = state.students.find((s) => s.id === state.me)

  const portfolio = useMemo(
    () =>
      state.tasks
        .map((task) => ({ task, app: task.applicants.find((a) => a.studentId === state.me) }))
        .filter((x) => x.app?.status === 'completed' && x.app.feedback)
        .sort((a, b) => b.app.feedback.at - a.app.feedback.at),
    [state],
  )

  const submissions = state.tasks
    .map((task) => task.applicants.find((a) => a.studentId === state.me))
    .filter((a) => a && a.submittedAt)
  const onTime = submissions.length ? submissions.filter((a) => !a.late).length : 0
  const onTimeRate = submissions.length ? pct(onTime, submissions.length) : 100
  const ratingSum = portfolio.reduce((sum, x) => sum + avgRatings(x.app.feedback.ratings), 0)
  const avg = portfolio.length ? ratingSum / portfolio.length : 0
  const level = levelFor(me.xp)
  const xpProgress = level.next ? pct(me.xp - level.min, level.next - level.min) : 100
  const wouldAgain = portfolio.filter((x) => x.app.feedback.wouldAgain).length

  return (
    <div>
      <section className="profile-hero">
        <Avatar name={me.name} color={me.color} size="xl" />
        <div className="profile-id">
          <div className="row row--tight">
            <h1>{me.name}</h1>
            {me.verified && <span className="verified">✓ Verified student</span>}
          </div>
          <p className="muted">
            {me.programme} · {me.level} · {me.university}
          </p>
          <div className="skills">
            {me.skills.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
          <p className="muted small">
            Available {me.availability} hrs/week · {me.email} · Member since Sept 2025
          </p>
        </div>
        <div className="profile-stats">
          <div className="stat">
            <strong>{avg ? avg.toFixed(1) : '—'}</strong>
            <span>Avg rating</span>
          </div>
          <div className="stat">
            <strong>{portfolio.length}</strong>
            <span>Tasks completed</span>
          </div>
          <div className="stat">
            <strong>{onTimeRate}%</strong>
            <span>On time</span>
          </div>
          <div className="stat">
            <strong>{me.streak}</strong>
            <span>Task streak</span>
          </div>
        </div>
      </section>

      <div className="profile-grid">
        <div className="stack">
          <Card title="Experience points">
            <div className="xp-head">
              <span className="pill pill--teal">{level.name}</span>
              <strong>{me.xp} XP</strong>
            </div>
            <div className="xp">
              <span style={{ width: `${xpProgress}%` }} />
            </div>
            <p className="muted small">
              {level.next
                ? `${level.next - me.xp} XP to the next level. Each completed task earns 40 XP.`
                : 'Top level reached — higher-paying tasks are unlocked.'}
            </p>
          </Card>

          <Card title="Badges earned">
            <div className="chips">
              {me.badges.length === 0 && <p className="muted small">Badges appear when a company awards one.</p>}
              {me.badges.map((b) => (
                <span key={b} className="badge-chip">
                  {b}
                </span>
              ))}
            </div>
          </Card>

          <h2 className="section-title">Portfolio — work and feedback</h2>
          {portfolio.length === 0 ? (
            <Empty title="No completed tasks yet">
              <a className="btn" href="#/feed">
                Find your first task
              </a>
            </Empty>
          ) : (
            portfolio.map(({ task, app }) => {
              const company = state.companies.find((c) => c.id === task.companyId)
              const f = app.feedback
              return (
                <Card key={task.id} className="portfolio-card">
                  <div className="row row--between">
                    <div>
                      <a className="work-title" href={`#/task/${task.id}`}>
                        {task.title}
                      </a>
                      <div className="muted small">
                        {company?.name} · completed {fmtDate(f.at)}
                      </div>
                    </div>
                    <Stars value={avgRatings(f.ratings)} />
                  </div>
                  <div className="review">
                    <p>
                      <strong>Did well:</strong> {f.well}
                    </p>
                    <p>
                      <strong>Growth tip:</strong> {f.improve}
                    </p>
                    {f.comment && <p className="muted">{f.comment}</p>}
                  </div>
                  <div className="tags">
                    {f.badges.map((b) => (
                      <span key={b} className="badge-chip">
                        {b}
                      </span>
                    ))}
                    {f.wouldAgain && <span className="badge-chip badge-chip--gold">Would work again</span>}
                  </div>
                </Card>
              )
            })
          )}
        </div>

        <aside className="detail-aside">
          <Card className="aside-card">
            <h2 className="card-title">Why companies can trust this profile</h2>
            <ul className="trust-list">
              <li>
                <strong>School email verified</strong>
                <span className="muted small"> {me.email}</span>
              </li>
              <li>
                <strong>Every rating comes from a completed task</strong>
                <span className="muted small"> — no anonymous reviews.</span>
              </li>
              <li>
                <strong>{wouldAgain} of {portfolio.length} companies</strong>
                <span className="muted small"> said they would work with {me.name.split(' ')[0]} again.</span>
              </li>
              <li>
                <strong>On-time record: {onTimeRate}%</strong>
                <span className="muted small"> ({onTime} of {submissions.length} submissions)</span>
              </li>
            </ul>
          </Card>
          <Card className="aside-card">
            <h2 className="card-title">Certificates</h2>
            {portfolio.length === 0 ? (
              <p className="muted small">Certificates are generated after each completed task.</p>
            ) : (
              <ul className="cert-list">
                {portfolio.map(({ task, app }) => (
                  <li key={task.id}>
                    <span>Certificate — {task.title}</span>
                    <span className="muted small">{fmtDateTime(app.feedback.at)}</span>
                  </li>
                ))}
              </ul>
            )}
            <p className="hint">Shareable to LinkedIn with the company name attached.</p>
          </Card>
        </aside>
      </div>
    </div>
  )
}
