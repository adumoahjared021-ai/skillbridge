import { createContext, useContext, useEffect, useReducer, useState } from 'react'
import { seedState } from './data'
import { DAY } from './utils'

const KEY = 'skillbridge-v1'
const Ctx = createContext(null)

function withTask(state, taskId, fn) {
  return { ...state, tasks: state.tasks.map((t) => (t.id === taskId ? fn(t) : t)) }
}

function withApplicant(task, applicantId, fn) {
  return { ...task, applicants: task.applicants.map((a) => (a.id === applicantId ? fn(a) : a)) }
}

function reducer(state, action) {
  switch (action.type) {
    case 'reset':
      return seedState()

    case 'role':
      return { ...state, role: action.role }

    case 'company':
      return { ...state, companyId: action.companyId }

    case 'apply':
      return withTask(state, action.taskId, (t) => {
        if (t.applicants.some((a) => a.studentId === action.studentId)) return t
        return {
          ...t,
          applicants: [
            ...t.applicants,
            {
              id: `ap-${action.taskId}-${action.studentId}-${Date.now().toString(36)}`,
              studentId: action.studentId,
              name: action.name,
              university: action.university,
              pitch: action.pitch,
              status: 'applied',
              appliedAt: Date.now(),
            },
          ],
        }
      })

    case 'accept':
    case 'decline': {
      const accept = action.type === 'accept'
      return withTask(state, action.taskId, (t) => {
        const updated = withApplicant(t, action.applicantId, (a) =>
          accept
            ? { ...a, status: 'in_progress', acceptedAt: Date.now(), deadline: Date.now() + t.workDays * DAY }
            : { ...a, status: 'declined' },
        )
        return accept ? { ...updated, status: 'in_progress' } : updated
      })
    }

    case 'submit':
      return withTask(state, action.taskId, (t) => ({
        ...withApplicant(t, action.applicantId, (a) => ({
          ...a,
          status: 'submitted',
          submittedAt: Date.now(),
          submissionNote: action.note,
          late: a.deadline ? Date.now() > a.deadline : false,
        })),
        status: 'under_review',
      }))

    case 'requestExtension':
      return withTask(state, action.taskId, (t) =>
        withApplicant(t, action.applicantId, (a) => ({
          ...a,
          extension: { reason: action.reason, status: 'pending', at: Date.now() },
        })),
      )

    case 'extensionDecision':
      return withTask(state, action.taskId, (t) =>
        withApplicant(t, action.applicantId, (a) =>
          a.extension
            ? {
                ...a,
                deadline: action.approve ? a.deadline + 2 * DAY : a.deadline,
                extension: { ...a.extension, status: action.approve ? 'approved' : 'declined' },
              }
            : a,
        ),
      )

    case 'message':
      return withTask(state, action.taskId, (t) => ({
        ...t,
        chat: [...t.chat, { from: action.from, text: action.text, at: Date.now() }],
      }))

    case 'milestone':
      return withTask(state, action.taskId, (t) => ({
        ...t,
        milestones: t.milestones.map((m, i) => (i === action.index ? { ...m, done: !m.done } : m)),
      }))

    case 'post':
      return { ...state, tasks: [action.task, ...state.tasks] }

    case 'feedback': {
      const feedback = { ...action.feedback, at: Date.now() }
      const next = withTask(state, action.taskId, (t) => ({
        ...withApplicant(t, action.applicantId, (a) => ({ ...a, status: 'completed', feedback })),
        status: 'completed',
      }))
      return {
        ...next,
        students: next.students.map((s) =>
          s.id === action.studentId
            ? { ...s, xp: s.xp + 40, badges: [...new Set([...s.badges, ...feedback.badges])] }
            : s,
        ),
      }
    }

    default:
      return state
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) return JSON.parse(raw)
    } catch {
      /* ignore corrupt storage */
    }
    return seedState()
  })
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      /* storage may be unavailable */
    }
  }, [state])

  const toast = (text) => {
    const id = Math.random().toString(36).slice(2)
    setToasts((list) => [...list, { id, text }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3400)
  }

  return <Ctx.Provider value={{ state, dispatch, toast, toasts }}>{children}</Ctx.Provider>
}

export function useStore() {
  return useContext(Ctx)
}

export function myApplications(state) {
  return state.tasks
    .map((task) => ({ task, app: task.applicants.find((a) => a.studentId === state.me) }))
    .filter((x) => x.app)
}
