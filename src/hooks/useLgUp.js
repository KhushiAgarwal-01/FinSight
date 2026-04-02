import { useEffect, useState } from 'react'

const QUERY = '(min-width: 1024px)'

export function useLgUp() {
  const [lg, setLg] = useState(() => (typeof window !== 'undefined' ? window.matchMedia(QUERY).matches : false))

  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const onChange = () => setLg(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return lg
}
