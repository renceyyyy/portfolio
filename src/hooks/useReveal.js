import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Fades elements marked with `data-reveal` into view as they enter the
 * viewport. Re-runs on navigation so each page animates in.
 */
export function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    )

    elements.forEach((el) => {
      // Reset in case the same node is reused between routes.
      el.classList.remove('is-revealed')
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])
}
