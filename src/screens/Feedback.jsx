import { useState } from 'react'
import { useStore } from '../store'
import { navigate } from '../hooks'
import { Avatar, Card, Empty, Stars, StatusPill } from '../components'
import { BADGE_LIBRARY, CRITERIA_LABELS } from '../data'
import { avgRatings, fmtDateTime } from '../utils'

export default function Feedback({ taskId, applicantId }) {
  const { state, dispatch, toast } = useStore()
  const task = state.tasks.find((t) => t.id === taskId)
  const app = task?.applicants.find((a) => a.id === applicantId)
  const company = task ? state.companies.find((c) => c.id === task.companyId) : null

  const [ratings, setRatings] = useState({ quality: 4, timeliness: 4, communication: 4, creativity: 4 })
  const [well, setWell] = useState('')
  const [improve, setImprove] = useState('')
  const [comment, setComment] = useState('')
  const [badges, setBadges] = useState([])
  const [again, setAgain] = useState(true)

  const isOwner = state.role === 'company' && company && state.companyId === company.id

  if (!task || !app) {
    return (
      <Empty title="Submission not found">
        <a className="btn" href="#/postings">
          Back to my postings
        </a>
      </Empty>
    )
  }

  if (!isOwner) {
    return (
      <Empty title="Only the posting company can give feedback">
        <p>Switch to company view in the top bar to review submissions.</p>
        <a className="btn" href={`#/task/${task.id}`}>
          View the task
        </a>
      </Empty>
    )
  }

  if (app.status === 'completed' && app.feedback) {
    const f = app.feedback
    return (
      <div>
        <a className="back" href={`#/task/${task.id}`}>
          ← Back to task
        </a>
        <Card title="Feedback already given">
          <div className="row row--between">
            <strong>{app.name}</strong>
            <StatusPill status="completed" />
          </div>
          <Stars value={avgRatings(f.ratings)} />
          <div className="feedback-grid">
            {CRITERIA_LABELS.map(([key, label]) => (
              <div key={key} className="feedback-score">
                <span className="meta-label">{label}</span>
                <strong>{f.ratings[key]}/5</strong>
              </div>
            ))}
          </div>
          <div className="review">
            <p>
              <strong>Did well:</strong> {f.well}
            </p>
            <p>
              <strong>Grow:</strong> {f.improve}
            </p>
            {f.comment && <p>{f.comment}</p>}
            <div className="tags">
              {f.badges.map((b) => (
                <span key={b} className="badge-chip">
                  {b}
                </span>
              ))}
              {f.wouldAgain && <span className="badge-chip badge-chip--gold">Would work again</span>}
            </div>
          </div>
          <p className="muted small">Given {fmtDateTime(f.at)}</p>
        </Card>
      </div>
    )
  }

  const toggleBadge = (b) =>
    setBadges((list) => (list.includes(b) ? list.filter((x) => x !== b) : [...list, b]))

  const submit = (e) => {
    e.preventDefault()
    if (well.trim().length < 10) {
      toast('Write one specific thing they did well — it is required')
      return
    }
    if (improve.trim().length < 10) {
      toast('Add one growth tip, framed constructively')
      return
    }
    dispatch({
      type: 'feedback',
      taskId: task.id,
      applicantId: app.id,
      studentId: app.studentId,
      feedback: {
        ratings,
        well: well.trim(),
        improve: improve.trim(),
        comment: comment.trim(),
        badges,
        wouldAgain: again,
      },
    })
    toast('Feedback sent — it is now on the student’s profile')
    navigate(`/task/${task.id}`)
  }

  return (
    <div>
      <a className="back" href={`#/task/${task.id}`}>
        ← Back to task
      </a>

      <div className="detail-grid">
        <div className="detail-main">
          <header className="detail-head">
            <div className="detail-title-row">
              <h1>Give feedback</h1>
              <StatusPill status="submitted" />
            </div>
            <p className="muted">
              {task.title} · {app.name}, {app.university}
            </p>
          </header>

          <form onSubmit={submit} className="stack">
            <Card title="Rate each criterion (1–5)">
              <div className="rating-grid">
                {CRITERIA_LABELS.map(([key, label]) => (
                  <div key={key} className="rating-row">
                    <span>{label}</span>
                    <Stars
                      value={ratings[key]}
                      onChange={(n) => setRatings((r) => ({ ...r, [key]: n }))}
                      size="lg"
                    />
                  </div>
                ))}
              </div>
            </Card>

            <Card title="Written feedback">
              <div className="field">
                <label className="label" htmlFor="well">
                  What they did well (required)
                </label>
                <textarea
                  id="well"
                  className="input"
                  rows={3}
                  value={well}
                  onChange={(e) => setWell(e.target.value)}
                  placeholder="Be specific — name the thing you would show the next company."
                />
                <p className="hint">Every student hears something positive. No blank "good job".</p>
              </div>
              <div className="field">
                <label className="label" htmlFor="improve">
                  One growth tip (required)
                </label>
                <textarea
                  id="improve"
                  className="input"
                  rows={3}
                  value={improve}
                  onChange={(e) => setImprove(e.target.value)}
                  placeholder="One concrete thing to try next time."
                />
                <p className="hint">Framed as coaching, not criticism — this is the part students keep.</p>
              </div>
              <div className="field">
                <label className="label" htmlFor="comment">
                  Overall comment (optional)
                </label>
                <textarea
                  id="comment"
                  className="input"
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
            </Card>

            <Card title="Badges and rehire signal">
              <div className="chips">
                {BADGE_LIBRARY.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`chip ${badges.includes(b) ? 'is-active' : ''}`}
                    onClick={() => toggleBadge(b)}
                    aria-pressed={badges.includes(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <label className="switch-row">
                <input type="checkbox" checked={again} onChange={(e) => setAgain(e.target.checked)} />
                <span>
                  <strong>Would work with again</strong>
                  <span className="muted small"> Shown as a strong signal on the student’s profile.</span>
                </span>
              </label>
            </Card>

            <div className="form-actions">
              <a className="btn btn-ghost" href={`#/task/${task.id}`}>
                Cancel
              </a>
              <button className="btn" type="submit">
                Send feedback
              </button>
            </div>
          </form>
        </div>

        <aside className="detail-aside">
          <Card className="aside-card">
            <div className="row">
              <Avatar name={app.name} size="lg" color={state.students.find((s) => s.id === app.studentId)?.color} />
              <div>
                <strong>{app.name}</strong>
                <div className="muted small">{app.university}</div>
              </div>
            </div>
            <div className="aside-grid">
              <div>
                <span className="meta-label">Submitted</span>
                <strong>{fmtDateTime(app.submittedAt)}</strong>
              </div>
              <div>
                <span className="meta-label">Timing</span>
                <strong>{app.late ? 'Late (flagged)' : 'On time'}</strong>
              </div>
            </div>
            {app.submissionNote && (
              <>
                <span className="meta-label">Their note</span>
                <p className="review-note">{app.submissionNote}</p>
              </>
            )}
            <p className="hint">
              Fairness rule: if several applicants submitted, each one gets their own feedback. Companies that skip
              this lose their feedback-rate score.
            </p>
          </Card>
        </aside>
      </div>
    </div>
  )
}
