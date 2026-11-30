import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Fades elements marked with `data-reveal` into view as they enter the
 * viewport. Children marked with `data-stagger` cascade after their parent.
 * A MutationObserver also catches pages that mount later via lazy loading.
 */
export function useReveal() {
  const { pathname } = useLocation()

  useEffect(() => {
    const seen = new WeakSet()
    let observer = null

    const setStaggerDelays = (root) => {
      root.querySelectorAll('[data-stagger]').forEach((el, index) => {
        el.style.setProperty('--delay', index)
      })
    }

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            setStaggerDelays(entry.target)
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          })
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
      )
    }

    const observe = (el) => {
      if (seen.has(el)) return
      seen.add(el)

      if (observer) {
        observer.observe(el)
      } else {
        setStaggerDelays(el)
        el.classList.add('is-revealed')
      }
    }

    document.querySelectorAll('[data-reveal]').forEach(observe)

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return
          if (node.matches?.('[data-reveal]')) observe(node)
          node.querySelectorAll?.('[data-reveal]').forEach(observe)
        })
      })
    })

    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      observer?.disconnect()
    }
  }, [pathname])
}
