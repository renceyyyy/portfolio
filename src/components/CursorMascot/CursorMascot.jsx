import { useEffect, useRef } from 'react'

const SCRIPT_SRC = '/mascot/cursor-character.js'
const SPRITE_SRC = '/mascot/beru-directions.webp'
const REACTIONS_SRC = '/mascot/beru-reactions.webp'

/**
 * React wrapper for the vanilla cursor-character module in /public/mascot.
 * Keeping the behavior in the vanilla module means the same code also works
 * in a plain HTML page or a Laravel Blade template.
 */
export default function CursorMascot({
  deadZone = 110,
  size = 'clamp(96px, 12vw, 136px)',
  inline = false,
  className = '',
  sprite = SPRITE_SRC,
  reactions = REACTIONS_SRC,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    let cancelled = false
    let instance = null
    let loader = null

    const init = () => {
      if (cancelled || !window.CursorCharacter) return
      instance = window.CursorCharacter.init(el, { deadZone })
    }

    if (window.CursorCharacter) {
      init()
    } else {
      loader = document.querySelector(`script[src="${SCRIPT_SRC}"]`)

      if (!loader) {
        loader = document.createElement('script')
        loader.src = SCRIPT_SRC
        loader.defer = true
        loader.dataset.cursorCharacter = 'true'
        document.head.appendChild(loader)
      }

      loader.addEventListener('load', init)
    }

    return () => {
      cancelled = true
      if (loader) loader.removeEventListener('load', init)
      if (instance && window.CursorCharacter) {
        window.CursorCharacter.destroy(el)
      }
    }
  }, [deadZone, sprite, reactions])

  return (
    <div
      ref={ref}
      className={`char ${inline ? 'char--inline' : 'char--fixed'} ${className}`.trim()}
      data-sprite={sprite}
      data-reactions={reactions || undefined}
      data-dead-zone={deadZone}
      style={{ '--char-size': size, '--char-focus': 'var(--text)' }}
      role="img"
      tabIndex={0}
      aria-label="Beru, a chibi dark-purple mascot, who turns to follow your pointer. Press Enter or Space to boop him."
    />
  )
}
