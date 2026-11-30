import { useEffect, useRef, useState } from 'react'
import './MemoryGame.css'

const LABELS = ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'PHP', 'Laravel', 'MySQL']

function shuffledDeck() {
  const cards = LABELS.flatMap((label, pair) => [
    { key: `${label}-a`, label, pair },
    { key: `${label}-b`, label, pair },
  ])

  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[cards[i], cards[j]] = [cards[j], cards[i]]
  }

  return cards
}

export default function MemoryGame() {
  const [deck, setDeck] = useState(shuffledDeck)
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves, setMoves] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [started, setStarted] = useState(false)
  const timeoutRef = useRef(null)

  const won = matched.length === deck.length

  useEffect(() => {
    if (!started || won) return undefined
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => clearInterval(timer)
  }, [started, won])

  useEffect(() => () => clearTimeout(timeoutRef.current), [])

  const reset = () => {
    clearTimeout(timeoutRef.current)
    setDeck(shuffledDeck())
    setFlipped([])
    setMatched([])
    setMoves(0)
    setSeconds(0)
    setStarted(false)
  }

  const onFlip = (index) => {
    if (won || flipped.length >= 2) return

    const card = deck[index]
    if (flipped.includes(index) || matched.includes(card.pair)) return
    if (!started) setStarted(true)

    if (flipped.length === 0) {
      setFlipped([index])
      return
    }

    setMoves((value) => value + 1)

    if (deck[flipped[0]].pair === card.pair) {
      setMatched((current) => [...current, card.pair])
      setFlipped([])
    } else {
      setFlipped([flipped[0], index])
      timeoutRef.current = setTimeout(() => setFlipped([]), 700)
    }
  }

  return (
    <div className="memory">
      <div className="memory__bar">
        <span>
          Moves <strong>{moves}</strong>
        </span>
        <span>
          Time <strong>{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</strong>
        </span>
        <button type="button" className="memory__reset" onClick={reset}>
          {won ? 'Play again' : 'Reset'}
        </button>
      </div>

      <div className="memory__grid" aria-label="Memory game">
        {deck.map((card, index) => {
          const revealed = flipped.includes(index) || matched.includes(card.pair)
          const isMatched = matched.includes(card.pair)

          return (
            <button
              key={card.key}
              type="button"
              className={`memory__card ${revealed ? 'is-flipped' : ''} ${isMatched ? 'is-matched' : ''}`}
              onClick={() => onFlip(index)}
              aria-label={revealed ? card.label : 'Hidden card'}
              aria-pressed={revealed}
              disabled={isMatched}
            >
              <span className="memory__card-inner">
                <span className="memory__face memory__face--back" aria-hidden="true">
                  ?
                </span>
                <span className="memory__face memory__face--front">{card.label}</span>
              </span>
            </button>
          )
        })}
      </div>

      <p className="memory__note" aria-live="polite">
        {won ? `Cleared in ${moves} moves and ${seconds}s.` : 'Find all eight matching pairs.'}
      </p>
    </div>
  )
}
