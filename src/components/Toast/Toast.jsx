import { useEffect, useState } from 'react'
import './Toast.css'

function ToastItem({ toast, onDismiss }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setLeaving(true), 4200)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!leaving) return undefined
    const timer = setTimeout(() => onDismiss(toast.id), 200)
    return () => clearTimeout(timer)
  }, [leaving, onDismiss, toast.id])

  return (
    <div className={`toast toast--${toast.tone} ${leaving ? 'toast--leaving' : ''}`}>
      <span className="toast__icon" aria-hidden="true">
        {toast.tone === 'error' ? '!' : '✓'}
      </span>
      <span className="toast__message">{toast.message}</span>
      <button
        type="button"
        className="toast__close"
        onClick={() => setLeaving(true)}
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  )
}

export default function Toast({ toasts, onDismiss }) {
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  )
}
