import { useMemo, useState } from 'react'
import { useStore } from '../store'
import { CATEGORIES } from '../data'
import { TaskCard } from '../components'

export default function Feed() {
  const { state } = useStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const openTasks = state.tasks.filter((t) => t.status === 'open')
  const companiesById = useMemo(
    () => Object.fromEntries(state.companies.map((c) => [c.id, c])),
    [state.companies],
  )

  const filtered = openTasks.filter((t) => {
    if (category !== 'All' && t.category !== category) return false
    if (!query.trim()) return true
    const q = query.toLowerCase()
    return (
      t.title.toLowerCase().includes(q) ||
      (companiesById[t.companyId]?.name || '').toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q)
    )
  })

  return (
    <div>
      <section className="hero">
        <p className="hero-kicker">Student task marketplace</p>
        <h1>Real tasks. Real companies. Real experience.</h1>
        <p className="hero-sub">
          Pick up paid, short-term projects that fit your course and your schedule — and leave with feedback you can
          show.
        </p>
        <input
          className="hero-search"
          type="search"
          placeholder="Search tasks, companies, skills…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search tasks"
        />
        <div className="hero-meta">
          <span>{openTasks.length} open tasks</span>
          <span>·</span>
          <span>{state.companies.length} verified companies</span>
          <span>·</span>
          <span>Feedback guaranteed or auto-completed</span>
        </div>
      </section>

      <div className="chips" role="group" aria-label="Filter by category">
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`chip ${category === cat ? 'is-active' : ''}`}
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="result-count">
        {filtered.length} task{filtered.length === 1 ? '' : 's'} {category !== 'All' ? `in ${category}` : 'open for applications'}
      </p>

      {filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-mark">◇</div>
          <h3>No tasks match that search</h3>
          <p>Try a different category, or clear the search box.</p>
        </div>
      ) : (
        <div className="grid-cards">
          {filtered.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              company={companiesById[task.companyId]}
              applied={task.applicants.some((a) => a.studentId === state.me)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
