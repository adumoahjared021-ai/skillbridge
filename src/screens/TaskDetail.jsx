import { useState } from 'react'
import { useStore } from '../store'
import { useNow, navigate } from '../hooks'
import { Avatar, Card, Countdown, RewardLabel, StatusPill, Stars, Empty } from '../components'
import { avgRatings, fmtDate, fmtDateTime } from '../utils'
import { rewardText } from '../data'

export default function TaskDetail({ id }) {
  const { state, dispatch, toast } = useStore()
  const now = useNow(1000)
  const task = state.tasks.find((t) => t.id === id)
  const company = task && state.companies.find((c) => c.id === task.companyId)
  const [pitch, setPitch] = useState('')
  const [message, setMessage] = useState('')

  if (!task) {
    return (
      <Empty title="Task not found">
        <a className="btn" href="#/feed">
          Back to tasks
        </a>
      </Empty>
    )
  }

  const me = state.students.find((s) => s.id === state.me)
  const meApp = task.applicants.find((a) => a.studentId === state.me)
  const isStudent = state.role === 'student'
  const isOwner = state.role === 'company' && state.companyId === task.companyId
  const canChat = Boolean(meApp) || isOwner
  const acceptedCount = task.applicants.filter((a) => a.status !== 'declined' && a.status !== 'applied').length

  const apply = (e) => {
    e.preventDefault()
    if (pitch.trim().length < 20) {
      toast('Add a short pitch (at least 20 characters) so the company can decide')
      return
    }
    dispatch({
      type: 'apply',
      taskId: task.id,
      studentId: me.id,
      name: me.name,
      university: me.university,
      pitch: pitch.trim(),
    })
    toast('Application sent — the company reviews it next')
    setPitch('')
  }

  const sendMessage = (e) => {
    e.preventDefault()
    if (!message.trim()) return
    dispatch({ type: 'message', taskId: task.id, from: isOwner ? 'company' : 'student', text: message.trim() })
    setMessage('')
  }

  const accept = (applicantId) => {
    dispatch({ type: 'accept', taskId: task.id, applicantId })
    toast('Applicant accepted — their countdown starts now')
  }
  const decline = (applicantId) => {
    dispatch({ type: 'decline', taskId: task.id, applicantId })
    toast('Applicant declined')
  }
  const decideExtension = (applicantId, approve) => {
    dispatch({ type: 'extensionDecision', taskId: task.id, applicantId, approve })
    toast(approve ? 'Extension approved (+2 days)' : 'Extension declined')
  }

  return (
    <div>
      <a className="back" href={isOwner ? '#/postings' : '#/feed'}>
        ← {isOwner ? 'Back to my postings' : 'Back to tasks'}
      </a>

      <div className="detail-grid">
        <div className="detail-main">
          <div className="detail-head">
            <div className="detail-title-row">
              <h1>{task.title}</h1>
              <StatusPill status={task.status} />
            </div>
            <div className="detail-sub">
              <a href={`#/company/${company?.id}`} className="company-link">
                <Avatar name={company?.name} color={company?.color} size="sm" />
                <strong>{company?.name}</strong>
              </a>
              <span className="muted">
                {company?.industry} · {company?.location}
                {company?.verified ? ' · ✓ Verified' : ''}
              </span>
            </div>
            <div className="tags">
              <span className="tag">{task.category}</span>
              <span className="tag tag--level">{task.level}</span>
            </div>
          </div>

          <Card title="The brief">
            <p className="prose">{task.description}</p>
          </Card>

          <Card title="Deliverables">
            <ul className="checklist">
              {task.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Card>

          <Card title="How your work will be evaluated">
            <ol className="numbered">
              {task.criteria.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ol>
            <p className="hint">Shown upfront on purpose — you should know the bar before you apply.</p>
          </Card>

          {task.milestones.length > 0 && (
            <Card title="Milestones">
              <div className="milestones">
                {task.milestones.map((m, i) => {
                  const mine = isStudent && meApp
                  const toggle = () =>
                    mine && dispatch({ type: 'milestone', taskId: task.id, index: i })
                  return (
                    <label key={m.title} className={`milestone ${m.done ? 'is-done' : ''} ${mine ? 'is-toggle' : ''}`}>
                      <input type="checkbox" checked={m.done} onChange={toggle} disabled={!mine} />
                      <span className="milestone-title">{m.title}</span>
                      <span className="muted small">Due {fmtDate(m.due)}</span>
                    </label>
                  )
                })}
              </div>
            </Card>
          )}

          {isOwner && (
            <Card title={`Applicants (${task.applicants.length})`}>
              {task.applicants.length === 0 && <p className="muted">No applications yet.</p>}
              <div className="applicants">
                {task.applicants.map((a) => (
                  <div className="applicant" key={a.id}>
                    <div className="applicant-head">
                      <Avatar name={a.name} size="sm" color={state.students.find((s) => s.id === a.studentId)?.color} />
                      <div>
                        <strong>{a.name}</strong>
                        <div className="muted small">{a.university}</div>
                      </div>
                      <StatusPill status={a.status} />
                    </div>
                    <p className="pitch">“{a.pitch}”</p>
                    {a.extension?.status === 'pending' && (
                      <div className="extension">
                        <span>
                          Extension request: “{a.extension.reason}”
                        </span>
                        <span className="row">
                          <button className="btn btn-sm" type="button" onClick={() => decideExtension(a.id, true)}>
                            Approve +2 days
                          </button>
                          <button
                            className="btn btn-ghost btn-sm"
                            type="button"
                            onClick={() => decideExtension(a.id, false)}
                          >
                            Decline
                          </button>
                        </span>
                      </div>
                    )}
                    <div className="applicant-actions">
                      {a.status === 'applied' && (
                        <>
                          <button className="btn btn-sm" type="button" onClick={() => accept(a.id)}>
                            Accept
                          </button>
                          <button className="btn btn-ghost btn-sm" type="button" onClick={() => decline(a.id)}>
                            Decline
                          </button>
                        </>
                      )}
                      {a.status === 'in_progress' && (
                        <span className="muted small">Working — due {fmtDateTime(a.deadline)}</span>
                      )}
                      {a.status === 'submitted' && (
                        <>
                          <span className="muted small">Submitted {fmtDateTime(a.submittedAt)}</span>
                          <button
                            className="btn btn-sm"
                            type="button"
                            onClick={() => navigate(`/feedback/${task.id}/${a.id}`)}
                          >
                            Review &amp; give feedback
                          </button>
                        </>
                      )}
                      {a.status === 'completed' && (
                        <span className="muted small">
                          Feedback given · {avgRatings(a.feedback?.ratings).toFixed(1)}★
                        </span>
                      )}
                      {a.status === 'expired' && <span className="muted small">Deadline missed — no submission</span>}
                    </div>
                    {a.submissionNote && a.status !== 'completed' && (
                      <p className="submission-note">Submission note: {a.submissionNote}</p>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {canChat && (
            <Card title="Questions channel">
              <div className="chat">
                {task.chat.length === 0 && (
                  <p className="muted small">Ask a clarifying question before you start — it saves everyone time.</p>
                )}
                {task.chat.map((m, i) => (
                  <div key={i} className={`bubble bubble--${m.from}`}>
                    <span>{m.text}</span>
                    <time>{fmtDateTime(m.at)}</time>
                  </div>
                ))}
              </div>
              <form className="chat-form" onSubmit={sendMessage}>
                <input
                  className="input"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={isOwner ? 'Reply to the student…' : 'Ask the company a question…'}
                  aria-label="Message"
                />
                <button className="btn btn-sm" type="submit">
                  Send
                </button>
              </form>
            </Card>
          )}
        </div>

        <aside className="detail-aside">
          <Card className="aside-card">
            <div className="reward-big">
              <RewardLabel reward={task.reward} />
            </div>
            <p className="muted small">Reward on completion</p>
            <div className="aside-grid">
              <div>
                <span className="meta-label">Work window</span>
                <strong>{task.workDays} days after acceptance</strong>
              </div>
              <div>
                <span className="meta-label">Slots</span>
                <strong>
                  {Math.max(0, task.slots - acceptedCount)} of {task.slots} left
                </strong>
              </div>
              <div>
                <span className="meta-label">Applications</span>
                <strong>{task.applicants.length}</strong>
              </div>
            </div>
            <div className="apply-window">
              <span className="meta-label">{task.status === 'open' ? 'Applications close' : 'Applications closed'}</span>
              <strong>{fmtDateTime(task.applyBy)}</strong>
              {task.status === 'open' && <Countdown to={task.applyBy} />}
            </div>
          </Card>

          <Card className="aside-card">
            {isStudent && !meApp && task.status === 'open' && (
              <form onSubmit={apply}>
                <h2 className="card-title">Apply with a short pitch</h2>
                <p className="muted small">Tell the company how you would approach it. Two or three sentences is enough.</p>
                <textarea
                  className="input"
                  rows={4}
                  value={pitch}
                  onChange={(e) => setPitch(e.target.value)}
                  placeholder="I have done similar work because…"
                />
                <button className="btn btn-block" type="submit">
                  Send application
                </button>
              </form>
            )}
            {isStudent && !meApp && task.status !== 'open' && (
              <p className="muted">Applications for this task are closed.</p>
            )}
            {isStudent && meApp && (
              <div>
                <h2 className="card-title">Your application</h2>
                <div className="row row--between">
                  <StatusPill status={meApp.status} />
                  <span className="muted small">Applied {fmtDate(meApp.appliedAt)}</span>
                </div>
                {meApp.status === 'in_progress' && (
                  <>
                    <p className="muted small">Deadline</p>
                    <strong>{fmtDateTime(meApp.deadline)}</strong>
                    <Countdown to={meApp.deadline} large />
                    <a className="btn btn-block" href="#/my-tasks">
                      Go to My Tasks
                    </a>
                  </>
                )}
                {meApp.status === 'submitted' && (
                  <>
                    <p className="muted small" style={{ marginTop: 12 }}>
                      Submitted {fmtDateTime(meApp.submittedAt)}. The company is reviewing your work now.
                    </p>
                    <a className="btn btn-block" href="#/my-tasks">
                      View in My Tasks
                    </a>
                  </>
                )}
                {meApp.status === 'completed' && meApp.feedback && (
                  <>
                    <p className="muted small" style={{ marginTop: 12 }}>
                      Rated {avgRatings(meApp.feedback.ratings).toFixed(1)}★ · {meApp.feedback.badges.join(', ') || 'No badges'}
                    </p>
                    <Stars value={avgRatings(meApp.feedback.ratings)} />
                    <a className="btn btn-block" href="#/profile">
                      See it on your profile
                    </a>
                  </>
                )}
                {meApp.status === 'expired' && (
                  <p className="muted small" style={{ marginTop: 12 }}>
                    The deadline passed without a submission on {fmtDate(meApp.deadline)}.
                  </p>
                )}
                {meApp.status === 'declined' && (
                  <p className="muted small" style={{ marginTop: 12 }}>
                    The company chose other applicants this time.
                  </p>
                )}
              </div>
            )}
            {isOwner && (
              <div>
                <h2 className="card-title">Manage this posting</h2>
                <p className="muted small" style={{ marginBottom: 12 }}>
                  Applications, submissions and feedback for {company?.name}.
                </p>
                <a className="btn btn-block" href="#/postings">
                  Back to my postings
                </a>
              </div>
            )}
          </Card>

          <Card className="aside-card company-aside">
            <div className="row">
              <Avatar name={company?.name} color={company?.color} />
              <div>
                <strong>{company?.name}</strong>
                <div className="muted small">
                  ★ {company?.rating} ({company?.reviewCount} students)
                </div>
              </div>
            </div>
            <div className="trust-row">
              <span className="trust-chip">Feedback {company?.feedbackRate}%</span>
              <span className="trust-chip">Pays on time {company?.paymentOnTime}%</span>
            </div>
            <a className="btn btn-ghost btn-block" href={`#/company/${company?.id}`}>
              View company profile
            </a>
          </Card>
        </aside>
      </div>
    </div>
  )
}
