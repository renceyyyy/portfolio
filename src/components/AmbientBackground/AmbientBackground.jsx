import { useEffect, useRef } from 'react'
import './AmbientBackground.css'

export default function AmbientBackground() {
  const pointerRef = useRef(null)
  const layerRef = useRef(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    const narrow = window.matchMedia('(max-width: 720px)').matches

    // Mobile gets a static backdrop: no per-frame style writes or blur churn.
    if (reduced || coarse || narrow) return undefined

    let frame = 0
    let x = window.innerWidth * 0.5
    let y = window.innerHeight * 0.35
    let scrollY = window.scrollY

    const apply = () => {
      frame = 0
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      }
      if (layerRef.current) {
        const shift = Math.min(scrollY, 1600) * -0.035
        layerRef.current.style.transform = `translate3d(0, ${shift}px, 0)`
      }
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(apply)
    }

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch') return
      x = event.clientX
      y = event.clientY
      schedule()
    }

    const onScroll = () => {
      scrollY = window.scrollY
      schedule()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div className="ambient" aria-hidden="true">
      <span className="ambient__layer" ref={layerRef}>
        <span className="ambient__glow ambient__glow--one" />
        <span className="ambient__glow ambient__glow--two" />
        <span className="ambient__glow ambient__glow--three" />
      </span>
      <span className="ambient__grid" />
      <span className="ambient__pointer" ref={pointerRef} />
      <span className="ambient__veil" />
    </div>
  )
}
