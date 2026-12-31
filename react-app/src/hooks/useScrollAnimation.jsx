import { useEffect, useRef } from 'react'

export default function useScrollAnimation() {
  const ref = useRef(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.remove('waiting')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -6% 0px' })

    for (const section of ref.current.querySelectorAll('[data-reveal]')) {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.94) continue
      section.classList.add('waiting')
      observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])
  return ref
}
