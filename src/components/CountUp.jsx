import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import gsap from 'gsap'
import { prefersReducedMotion } from '../lib/smoothScroll'

gsap.registerPlugin(ScrollTrigger)

/**
 * Counts up from 0 to `end` when scrolled into view.
 */
export default function CountUp({ end, suffix = '', prefix = '', duration = 1.4 }) {
  const [val, setVal] = useState(prefersReducedMotion() ? end : 0)
  const ref = useRef(null)

  useEffect(() => {
    if (prefersReducedMotion()) {
      setVal(end)
      return
    }
    const obj = { current: 0 }
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          current: end,
          duration,
          ease: 'power3.out',
          onUpdate: () => setVal(Math.round(obj.current)),
        })
      },
    })
    return () => trigger.kill()
  }, [end, duration])

  return (
    <span ref={ref}>
      {prefix}
      {val.toLocaleString()}
      {suffix}
    </span>
  )
}
