import { useEffect, useState } from 'react'

export function useNow(interval = 1000) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), interval)
    return () => clearInterval(id)
  }, [interval])
  return now
}

export function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash || '#/feed')
  useEffect(() => {
    const onChange = () => setHash(window.location.hash || '#/feed')
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return hash.slice(1)
}

export function navigate(path) {
  window.location.hash = path
}
