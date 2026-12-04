import { useMemo, useState } from 'react'
import { myApplications, useStore } from '../store'
import { useNow } from '../hooks'
import { Avatar, Countdown, Empty, Modal, StatusPill, Stars } from '../components'
import { DAY, avgRatings, fmtDate, fmtDateTime, pct, timeLeft } from '../utils'

export default function MyTasks() {
  const { state, dispatch, toast } = useStore()
  const now = useNow(1000)
  const apps = useMemo(() => myApplications(state), [state])
  const companiesById = useMemo(
    () => Object.fromEntries(state.companies.map((c) => [c.id, c])),
    [state.companies],
  )
  const me = state.students.find((s) => s.id === state.me)

  const [modal, setModal] = useState(null)
  const [note, setNote] = useState('')
  const [checked, setChecked] = useState([])
  const [reason, setReason] = useState('')

  const active = apps.filter((x) => x.app.status === 'in_progress' || x.app.status === 'submitted')
  const applied = apps.filter((x) => x.app.status === 'applied')
  const history = apps.filter((x) => ['completed', 'expired', 'declined'].includes(x.app.status))

  const openSubmit = (task, app) => {
    setModal({ type: 'submit', task, app })
    setNote('')
    setChecked([])
  }
  const openExtend = (task, app) => {
    setModal({ type: 'extend', task, app })
    setReason('')
  }
  const close = () => setModal(null)

  const submitWork = (e) => {
    e.preventDefault()
    const { task, app } = modal
    if (note.trim().length < 10) {
      toast('Add a short note so the company knows what to look at')
      return
    }
    dispatch({ type: 'submit', taskId: task.id, applicantId: app.id, note: note.trim() })
    toast('Work submitted — the company has 5 days to respond')
    close()
  }

  const requestExtension = (e) => {
    e.preventDefault()
    const { task, app } = modal
    if (reason.trim().length < 10) {
      toast('Explain briefly why you need more time')
      return
    }
    dispatch({ type: 'requestExtension', taskId: task.id, applicantId: app.id, reason: reason.trim() })
    toast('Extension request sent to the company')
    close()
  }

  return (
    <div>
      <header className="page-head">
        <div>
          <h1>My Tasks</h1>
          <p className="muted">
            {me.name} · {me.university} · {me.availability} hrs/week available
          </p>
        </div>
        <div className="page-head-badges">
          <span className="pill pill--teal">{me.xp} XP</span>
          <span className="pill pill--amber">🔥 {me.streak}-task streak</span>
        </div>
      </header>

      <h2 className="section-title">Needs your attention</h2>
      {active.length === 0 ? (
        <Empty title="Nothing to work on right now">
          <a className="btn" href="#/feed">
            Browse open tasks
          </a>
        </Empty>
      ) : (
        <div className="stack">
          {active.map(({ task, app }) => {
            const company = companiesById[task.companyId]
            const inProgress = app.status === 'in_progress'
            const total = app.deadline && app.acceptedAt ? app.deadline - app.acceptedAt : 0
            const elapsed = app.deadline && app.acceptedAt ? now - app.acceptedAt : 0
            const reviewDue = app.submittedAt ? app.submittedAt + 5 * DAY : null
            return (
              <section className={`card work-card ${inProgress ? 'work-card--active' : ''}`} key={task.id}>
                <div className="work-card-main">
                  <div className="work-card-top">
                    <span className="company-mini">
                      <Avatar name={company?.name} color={company?.color} size="sm" />
                      {company?.name}
                    </span>
                    <StatusPill status={app.status} />
                  </div>
                  <a className="work-title" href={`#/task/${task.id}`}>
                    {task.title}
                  </a>
                  <div className="tags">
                    <span className="tag">{task.category}</span>
                    <span className="tag tag--level">{task.level}</span>
                  </div>

                  {inProgress && (
                    <>
                      <div className="timer-block">
                        <span className="meta-label">Time left to submit</span>
                        <Countdown to={app.deadline} large />
                        <div className="timer-bar">
                          <span style={{ width: `${pct(elapsed, total)}%` }} />
                        </div>
                        <span className="muted small">
                          Due {fmtDateTime(app.deadline)} · {task.milestones.filter((m) => m.done).length}/
                          {task.milestones.length || 0} milestones done
                        </span>
                      </div>
                      {app.deadline - now <= 24 * 3600 * 1000 && app.deadline - now > 0 && (
                        <p className="reminder reminder--warn">
                          {app.deadline - now <= 2 * 3600 * 1000
                            ? 'Under 2 hours left — submit what you have or request an extension.'
                            : '24-hour reminder: plan to finish and submit today.'}
                        </p>
                      )}
                      {app.extension?.status === 'pending' && (
                        <p className="reminder reminder--info">Extension request is with the company.</p>
                      )}
                      {app.extension?.status === 'approved' && (
                        <p className="reminder reminder--info">Extension approved — deadline moved to {fmtDateTime(app.deadline)}.</p>
                      )}
                      {app.extension?.status === 'declined' && (
                        <p className="reminder reminder--warn">Extension declined. The original deadline still applies.</p>
                      )}
                    </>
                  )}

                  {!inProgress && (
                    <div className="review-block">
                      <p className="prose">
                        Submitted {fmtDateTime(app.submittedAt)}
                        {app.late ? ' (late submission — flagged)' : ' — on time'}. The company is reviewing your work.
                      </p>
                      <p className="muted small">
                        Feedback expected by {fmtDate(reviewDue)}. If the company misses it, the task auto-completes
                        with a neutral rating so you are not left waiting.
                      </p>
                    </div>
                  )}
                </div>

                <div className="work-card-side">
                  {inProgress && (
                    <>
                      <div className="aside-mini">
                        <span className="meta-label">Milestones</span>
                        {task.milestones.length === 0 && <span className="muted small">No checkpoints</span>}
                        {task.milestones.map((m, i) => (
                          <label key={m.title} className="mini-check">
                            <input
                              type="checkbox"
                              checked={m.done}
                              onChange={() => dispatch({ type: 'milestone', taskId: task.id, index: i })}
                            />
                            <span>{m.title}</span>
                          </label>
                        ))}
                      </div>
                      <div className="side-actions">
                        <button className="btn" type="button" onClick={() => openSubmit(task, app)}>
                          Submit work
                        </button>
                        <button
                          className="btn btn-ghost"
                          type="button"
                          disabled={app.extension?.status === 'pending'}
                          onClick={() => openExtend(task, app)}
                        >
                          Request extension
                        </button>
                        <a className="btn btn-ghost" href={`#/task/${task.id}`}>
                          Open task &amp; chat
                        </a>
                      </div>
                    </>
                  )}
                  {!inProgress && (
                    <a className="btn btn-ghost" href={`#/task/${task.id}`}>
                      View task &amp; chat
                    </a>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      )}

      <h2 className="section-title">Waiting on the company</h2>
      {applied.length === 0 ? (
        <p className="muted">No pending applications.</p>
      ) : (
        <div className="stack">
          {applied.map(({ task, app }) => {
            const company = companiesById[task.companyId]
            const { text } = timeLeft(task.applyBy - now)
            return (
              <section className="card slim-card" key={task.id}>
                <div className="slim-main">
                  <span className="company-mini">
                    <Avatar name={company?.name} color={company?.color} size="sm" />
                    {company?.name}
                  </span>
                  <a className="work-title" href={`#/task/${task.id}`}>
                    {task.title}
                  </a>
                  <span className="muted small">
                    Applied {fmtDate(app.appliedAt)} · applications close in {text}
                  </span>
                </div>
                <StatusPill status={app.status} />
              </section>
            )
          })}
        </div>
      )}

      <h2 className="section-title">History</h2>
      {history.length === 0 ? (
        <p className="muted">Your completed and expired tasks will show here.</p>
      ) : (
        <div className="stack">
          {history.map(({ task, app }) => {
            const company = companiesById[task.companyId]
            const feedback = app.feedback
            return (
              <section className="card slim-card" key={task.id}>
                <div className="slim-main">
                  <span className="company-mini">
                    <Avatar name={company?.name} color={company?.color} size="sm" />
                    {company?.name}
                  </span>
                  <a className="work-title" href={`#/task/${task.id}`}>
                    {task.title}
                  </a>
                  {feedback ? (
                    <span className="row row--tight">
                      <Stars value={avgRatings(feedback.ratings)} size="sm" />
                      <span className="muted small">
                        {avgRatings(feedback.ratings).toFixed(1)} · {feedback.badges.join(', ') || 'No badges'}
                        {feedback.wouldAgain ? ' · Would work again' : ''}
                      </span>
                    </span>
                  ) : (
                    <span className="muted small">
                      Deadline {fmtDate(app.deadline)} passed without a submission.
                    </span>
                  )}
                </div>
                <StatusPill status={app.status} />
              </section>
            )
          })}
        </div>
      )}

      {modal?.type === 'submit' && (
        <Modal title="Submit your work" onClose={close}>
          <form onSubmit={submitWork}>
            <p className="muted small">
              {modal.task.title} · due {fmtDateTime(modal.app.deadline)}
            </p>
            {modal.app.deadline - Date.now() < 0 && (
              <p className="reminder reminder--warn">
                The deadline has passed. You can still submit, but it will be flagged as late.
              </p>
            )}
            <div className="field">
              <span className="label">Confirm deliverables</span>
              {modal.task.deliverables.map((d) => (
                <label key={d} className="mini-check">
                  <input
                    type="checkbox"
                    checked={checked.includes(d)}
                    onChange={() =>
                      setChecked((c) => (c.includes(d) ? c.filter((x) => x !== d) : [...c, d]))
                    }
                  />
                  <span>{d}</span>
                </label>
              ))}
            </div>
            <div className="field">
              <label className="label" htmlFor="submission-note">
                Note for the reviewer
              </label>
              <textarea
                id="submission-note"
                className="input"
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Where are the files, what should they check first, anything they should know…"
              />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={close}>
                Cancel
              </button>
              <button type="submit" className="btn">
                Submit for review
              </button>
            </div>
          </form>
        </Modal>
      )}

      {modal?.type === 'extend' && (
        <Modal title="Request more time" onClose={close}>
          <form onSubmit={requestExtension}>
            <p className="muted small">
              The company approves or declines. Approved requests add 2 days to your deadline.
            </p>
            <div className="field">
              <label className="label" htmlFor="extension-reason">
                Why do you need more time?
              </label>
              <textarea
                id="extension-reason"
                className="input"
                rows={4}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="For example: exams this week, waiting on files from the client…"
              />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-ghost" onClick={close}>
                Cancel
              </button>
              <button type="submit" className="btn">
                Send request
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  )
}
