import { useState } from 'react'
import { useStore } from '../store'
import { navigate } from '../hooks'
import { CATEGORIES, SKILL_LEVELS } from '../data'
import { DAY } from '../utils'

const INITIAL = {
  title: '',
  category: CATEGORIES[0],
  level: 'Beginner',
  description: '',
  deliverables: '',
  criteria: '',
  slots: 1,
  rewardType: 'Pay',
  amount: '',
  rewardNote: '',
  applyWindow: 5,
  workDays: 7,
}

export default function PostTask() {
  const { state, dispatch, toast } = useStore()
  const [form, setForm] = useState(INITIAL)
  const company = state.companies.find((c) => c.id === state.companyId)
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) {
      toast('Give the task a clear title')
      return
    }
    if (form.description.trim().length < 30) {
      toast('Describe the task in at least a sentence or two')
      return
    }
    if (form.rewardType === 'Pay' && !Number(form.amount)) {
      toast('Add the pay amount, or switch the reward type')
      return
    }
    const task = {
      id: `t-${Date.now().toString(36)}`,
      title: form.title.trim(),
      companyId: state.companyId,
      category: form.category,
      level: form.level,
      description: form.description.trim(),
      deliverables: form.deliverables
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      criteria: form.criteria
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      slots: Math.max(1, Number(form.slots) || 1),
      reward:
        form.rewardType === 'Pay'
          ? { type: 'Pay', amount: Number(form.amount) || 0, note: form.rewardNote.trim() }
          : { type: form.rewardType, amount: 0, note: form.rewardNote.trim() },
      applyBy: Date.now() + (Math.max(1, Number(form.applyWindow) || 5)) * DAY,
      workDays: Math.max(1, Number(form.workDays) || 7),
      createdAt: Date.now(),
      status: 'open',
      applicants: [],
      chat: [],
      milestones: [],
    }
    dispatch({ type: 'post', task })
    toast('Task published — it is now in the student feed')
    setForm(INITIAL)
    navigate(`/task/${task.id}`)
  }

  return (
    <div>
      <header className="page-head">
        <div>
          <h1>Post a task</h1>
          <p className="muted">
            Posting as {company?.name}. Students see everything below before they apply — including how they will be
            judged.
          </p>
        </div>
      </header>

      <form onSubmit={submit} className="form-layout">
        <div className="stack">
          <section className="card">
            <h2 className="card-title">1 · What needs doing</h2>
            <div className="field">
              <label className="label" htmlFor="title">
                Task title
              </label>
              <input
                id="title"
                className="input"
                value={form.title}
                onChange={set('title')}
                placeholder="e.g. Design three Instagram posts for our campus launch"
              />
            </div>
            <div className="form-row">
              <div className="field">
                <label className="label" htmlFor="category">
                  Course category
                </label>
                <select id="category" className="input" value={form.category} onChange={set('category')}>
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label className="label" htmlFor="level">
                  Skill level
                </label>
                <select id="level" className="input" value={form.level} onChange={set('level')}>
                  {SKILL_LEVELS.map((l) => (
                    <option key={l}>{l}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="field">
              <label className="label" htmlFor="description">
                Description
              </label>
              <textarea
                id="description"
                className="input"
                rows={4}
                value={form.description}
                onChange={set('description')}
                placeholder="What needs to be done, for whom, and why it matters."
              />
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">2 · Deliverables and evaluation</h2>
            <div className="field">
              <label className="label" htmlFor="deliverables">
                Exactly what to submit — one per line
              </label>
              <textarea
                id="deliverables"
                className="input"
                rows={4}
                value={form.deliverables}
                onChange={set('deliverables')}
                placeholder={'3 post graphics (editable file)\nCaption sheet\n1-page rationale'}
              />
            </div>
            <div className="field">
              <label className="label" htmlFor="criteria">
                Evaluation criteria — one per line, shown upfront
              </label>
              <textarea
                id="criteria"
                className="input"
                rows={4}
                value={form.criteria}
                onChange={set('criteria')}
                placeholder={'Follows brand colours\nCaptions match the brand tone\nRationale explains choices'}
              />
            </div>
          </section>

          <section className="card">
            <h2 className="card-title">3 · Timing, slots and reward</h2>
            <div className="form-row">
              <div className="field">
                <label className="label" htmlFor="applyWindow">
                  Application window (days)
                </label>
                <input
                  id="applyWindow"
                  type="number"
                  min="1"
                  className="input"
                  value={form.applyWindow}
                  onChange={set('applyWindow')}
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="workDays">
                  Work duration (days)
                </label>
                <input
                  id="workDays"
                  type="number"
                  min="1"
                  className="input"
                  value={form.workDays}
                  onChange={set('workDays')}
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="slots">
                  Slots
                </label>
                <input id="slots" type="number" min="1" className="input" value={form.slots} onChange={set('slots')} />
              </div>
            </div>
            <div className="form-row">
              <div className="field">
                <label className="label" htmlFor="rewardType">
                  Reward type
                </label>
                <select id="rewardType" className="input" value={form.rewardType} onChange={set('rewardType')}>
                  <option>Pay</option>
                  <option>Certificate</option>
                  <option>Internship</option>
                </select>
              </div>
              <div className="field">
                <label className="label" htmlFor="amount">
                  Amount (GHS)
                </label>
                <input
                  id="amount"
                  type="number"
                  min="0"
                  className="input"
                  value={form.amount}
                  onChange={set('amount')}
                  disabled={form.rewardType !== 'Pay'}
                  placeholder="800"
                />
              </div>
              <div className="field">
                <label className="label" htmlFor="rewardNote">
                  Bonus note (optional)
                </label>
                <input
                  id="rewardNote"
                  className="input"
                  value={form.rewardNote}
                  onChange={set('rewardNote')}
                  placeholder="+ certificate"
                />
              </div>
            </div>
          </section>

          <div className="form-actions">
            <a className="btn btn-ghost" href="#/postings">
              Cancel
            </a>
            <button className="btn" type="submit">
              Publish task
            </button>
          </div>
        </div>

        <aside className="detail-aside">
          <section className="card preview-card">
            <h2 className="card-title">What students will see</h2>
            <div className="tags">
              <span className="tag">{form.category}</span>
              <span className="tag tag--level">{form.level}</span>
            </div>
            <h3 className="preview-title">{form.title || 'Your task title appears here'}</h3>
            <p className="muted small">
              {form.description || 'The description you write here is the brief students apply to.'}
            </p>
            <div className="preview-rows">
              <div>
                <span className="meta-label">Applications open</span>
                <strong>{form.applyWindow || 5} days</strong>
              </div>
              <div>
                <span className="meta-label">Work window</span>
                <strong>{form.workDays || 7} days from acceptance</strong>
              </div>
              <div>
                <span className="meta-label">Slots</span>
                <strong>{form.slots || 1}</strong>
              </div>
              <div>
                <span className="meta-label">Reward</span>
                <strong>
                  {form.rewardType === 'Pay' ? `GHS ${Number(form.amount || 0).toLocaleString('en-US')}` : form.rewardType}
                  {form.rewardNote ? ` ${form.rewardNote}` : ''}
                </strong>
              </div>
            </div>
            <p className="hint">
              Students can request an extension and ask questions in a task chat. Every applicant who submits must
              receive feedback.
            </p>
          </section>
        </aside>
      </form>
    </div>
  )
}
