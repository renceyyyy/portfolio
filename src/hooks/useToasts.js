import { useCallback, useRef, useState } from 'react'

/** Small Sonner-inspired toast stack with springy entrance and auto-dismiss. */
export function useToasts() {
  const [toasts, setToasts] = useState([])
  const nextId = useRef(0)

  const push = useCallback((message, tone = 'ok') => {
    const id = ++nextId.current
    setToasts((current) => [...current, { id, message, tone }])
    return id
  }, [])

  const dismiss = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  return { toasts, push, dismiss }
}
