import MemoryGame from '../components/games/MemoryGame.jsx'
import TimingGame from '../components/games/TimingGame.jsx'
import './Play.css'

export default function Play() {
  return (
    <section className="page container play">
      <header className="page-head" data-reveal>
        <p className="eyebrow" data-stagger>
          Break time
        </p>
        <h1 data-stagger>Play something</h1>
        <p data-stagger>
          Two tiny games for the curious. No sign-up, no leaderboard — just a moment to reset.
        </p>
      </header>

      <div className="play__games">
        <article className="game-card" data-reveal style={{ '--delay': 0 }}>
          <div className="game-card__head">
            <span className="eyebrow">01 / Memory</span>
            <h2>Match the stack</h2>
            <p>Flip two cards at a time and pair up eight familiar technologies.</p>
          </div>
          <MemoryGame />
        </article>

        <article className="game-card" data-reveal style={{ '--delay': 1 }}>
          <div className="game-card__head">
            <span className="eyebrow">02 / Timing</span>
            <h2>Find the middle</h2>
            <p>Stop the marker as it crosses the centre. Five rounds, each one a little faster.</p>
          </div>
          <TimingGame />
        </article>
      </div>
    </section>
  )
}
