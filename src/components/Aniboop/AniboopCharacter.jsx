import { useEffect, useRef, useState } from 'react'
import './AniboopCharacter.css'

export default function AniboopCharacter() {
  const [boops, setBoops] = useState(0)
  const [pressed, setPressed] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timeoutRef.current), [])

  const boop = () => {
    setBoops((count) => count + 1)
    setPressed(true)
    window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setPressed(false), 320)
  }

  return (
    <div className="aniboop">
      <button
        type="button"
        className={`aniboop__card${pressed ? ' is-pressed' : ''}`}
        onClick={boop}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onPointerLeave={() => setPressed(false)}
        aria-label="Boop Laurence's portrait"
      >
        <span className={`aniboop__portrait${pressed ? ' is-booped' : ''}`}>
          <img className="aniboop__photo" src="/picture.webp" alt="" />
        </span>
        <span className="aniboop__name">Laurence</span>
        <span className="aniboop__series">Personal mascot</span>
      </button>

      <div className="aniboop__controls">
        <p className="aniboop__feedback" aria-live="polite">
          {boops
            ? `Booped ${boops} ${boops === 1 ? 'time' : 'times'}!`
            : 'Give your portrait a little boop.'}
        </p>
        <button type="button" className="btn btn--primary aniboop__button" onClick={boop}>
          Boop!
        </button>
      </div>
    </div>
  )
}
