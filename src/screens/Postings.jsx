import { useStore } from '../store'
import { Empty, StatusPill } from '../components'
import { fmtDate } from '../utils'
import { rewardText } from '../data'

export default function Postings() {
  const { state, dispatch, toast } = useStore()
  const company = state.companies.find((c) => c.id === state.companyId)

  const tasks = state.tasks
    .filter((t) => t.companyId === state.companyId)
    .map((t) => ({
      task: t,
      newApplicants: t.applicants.filter((a) => a.status === 'applied').length,
      pendingFeedback: t.applicants.filter((a) => a.status === 'submitted').length,
      extensions: t.applicants.filter((a) => a.extension?.status === 'pending').length,
    }))
    .sort((a, b) => b.newApplicants + b.pendingFeedback + b.extensions - (a.newApplicants + a.pendingFeedback + a.extensions))

  const totals = tasks.reduce(
    (acc, x) => ({
      newApplicants: acc.newApplicants + x.newApplicants,
      pendingFeedback: acc.pendingFeedback + x.pendingFeedback,
      extensions: acc.extensions + x.extensions,
    }),
    { newApplicants: 0, pendingFeedback: 0, extensions: 0 },
  )
  const openCount = tasks.filter((x) => x.task.status === 'open').length
  const inProgressCount = tasks.filter((x) => x.task.status === 'in_progress').length

  return (
    <div>
      <header className="page-head">
        <div>
          <h1>My postings</h1>
          <p className="muted">
            {company?.name} · {company?.location} · Feedback rate {company?.feedbackRate}%
          </p>
        </div>
        <div className="page-head-actions">
          <label className="inline-field">
            <span className="muted small">Acting as</span>
            <select
              className="input input--compact"
              value={state.companyId}
              onChange={(e) => {
                dispatch({ type: 'company', companyId: e.target.value })
                toast('Switched company view')
              }}
            >
              {state.companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <a className="btn" href="#/post">
            Post a task
          </a>
        </div>
      </header>

      <div className="stat-row">
        <div className="stat-card">
          <strong>{openCount}</strong>
          <span>Open for applications</span>
        </div>
        <div className="stat-card">
          <strong>{inProgressCount}</strong>
          <span>In progress</span>
        </div>
        <div className="stat-card stat-card--action">
          <strong>{totals.newApplicants}</strong>
          <span>New applicants to review</span>
        </div>
        <div className="stat-card stat-card--action">
          <strong>{totals.pendingFeedback}</strong>
          <span>Submissions awaiting feedback</span>
        </div>
        <div className="stat-card stat-card--action">
          <strong>{totals.extensions}</strong>
          <span>Extension requests</span>
        </div>
      </div>

      <div className="reminder reminder--info fairness">
        Fairness rule: every student who submits gets individual feedback. Miss the 5-day window and the task
        auto-completes with a neutral rating — and your public feedback rate drops.
      </div>

      <h2 className="section-title">Posted tasks</h2>
      {tasks.length === 0 ? (
        <Empty title="No tasks posted yet">
          <a className="btn" href="#/post">
            Post your first task
          </a>
        </Empty>
      ) : (
        <div className="stack">
          {tasks.map(({ task, newApplicants, pendingFeedback, extensions }) => (
            <section className="card listing" key={task.id}>
              <div className="listing-main">
                <div className="row row--tight">
                  <a className="work-title" href={`#/task/${task.id}`}>
                    {task.title}
                  </a>
                  <StatusPill status={task.status} />
                </div>
                <div className="muted small">
                  {task.category} · {task.level} · {rewardText(task.reward)} · {task.applicants.length} applicant
                  {task.applicants.length === 1 ? '' : 's'} · closes {fmtDate(task.applyBy)}
                </div>
                <div className="action-chips">
                  {newApplicants > 0 && (
                    <span className="action-chip action-chip--blue">{newApplicants} new applicant{newApplicants === 1 ? '' : 's'}</span>
                  )}
                  {pendingFeedback > 0 && (
                    <span className="action-chip action-chip--violet">{pendingFeedback} awaiting feedback</span>
                  )}
                  {extensions > 0 && (
                    <span className="action-chip action-chip--amber">{extensions} extension request{extensions === 1 ? '' : 's'}</span>
                  )}
                  {newApplicants + pendingFeedback + extensions === 0 && (
                    <span className="action-chip action-chip--grey">Nothing needs you right now</span>
                  )}
                </div>
              </div>
              <a className="btn btn-ghost btn-sm" href={`#/task/${task.id}`}>
                Open
              </a>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
