import { useCallback, useEffect, useRef, useState } from 'react'
import './TimingGame.css'

const ROUNDS = 5

export default function TimingGame() {
  const [round, setRound] = useState(0)
  const [score, setScore] = useState(0)
  const [position, setPosition] = useState(0.5)
  const [feedback, setFeedback] = useState('')
  const [status, setStatus] = useState('idle')
  const startRef = useRef(0)
  const speedRef = useRef(0.55)
  const positionRef = useRef(0.5)

  useEffect(() => {
    if (status !== 'playing') return undefined

    const interval = setInterval(() => {
      const elapsed = (performance.now() - startRef.current) / 1000
      const cycle = (elapsed * speedRef.current) % 1
      const next = cycle < 0.5 ? cycle * 2 : (1 - cycle) * 2

      positionRef.current = next
      setPosition(next)
    }, 16)

    return () => clearInterval(interval)
  }, [status])

  const start = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    speedRef.current = reduced ? 0.3 : 0.55
    startRef.current = performance.now()
    positionRef.current = 0.5
    setPosition(0.5)
    setRound(1)
    setScore(0)
    setFeedback('')
    setStatus('playing')
  }

  const stop = useCallback(() => {
    if (status !== 'playing') return

    const accuracy = Math.max(0, 1 - Math.abs(positionRef.current - 0.5) * 2)
    const points = Math.round(accuracy * 100)
    const label = accuracy > 0.92 ? 'Bullseye' : accuracy > 0.7 ? 'Nice' : accuracy > 0.4 ? 'Close' : 'Miss'

    setScore((value) => value + points)
    setFeedback(`${label} · +${points}`)

    if (round >= ROUNDS) {
      setStatus('done')
      return
    }

    setRound((value) => value + 1)
    speedRef.current += 0.12
    startRef.current = performance.now()
  }, [round, status])

  useEffect(() => {
    const onKey = (event) => {
      if (event.code !== 'Space' || status !== 'playing') return
      event.preventDefault()
      stop()
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [status, stop])

  return (
    <div className="timing">
      <div className="timing__bar">
        <span>
          Round <strong>{status === 'idle' ? '—' : `${round}/${ROUNDS}`}</strong>
        </span>
        <span>
          Score <strong>{String(score).padStart(3, '0')}</strong>
        </span>
      </div>

      <div className="timing__track" aria-hidden="true">
        <span className="timing__target" />
        <span className="timing__marker" style={{ left: `${position * 100}%` }} />
      </div>

      <p className="timing__feedback" aria-live="polite">
        {feedback || 'Stop the marker inside the middle zone.'}
      </p>

      <button
        type="button"
        className="btn btn--primary timing__button"
        onClick={status === 'playing' ? stop : start}
      >
        {status === 'playing' ? (
          <>
            Stop <span className="timing__key">Space</span>
          </>
        ) : status === 'done' ? (
          `Play again · ${score}`
        ) : (
          'Start'
        )}
      </button>
    </div>
  )
}
