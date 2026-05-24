import { useEffect, useRef, useState } from 'react'

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t))

export default function StatCounter({ value, suffix = '', label }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    let rafId
    let started = false

    const animate = () => {
      const start = performance.now()
      const duration = 1800

      const step = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = easeOutExpo(progress)
        const next = Math.floor(eased * value)
        setCount(next)
        if (progress < 1) {
          rafId = requestAnimationFrame(step)
        } else {
          setCount(value)
        }
      }

      rafId = requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true
          animate()
          observer.disconnect()
        }
      },
      { threshold: 0.5 },
    )

    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(rafId)
    }
  }, [value])

  return (
    <div ref={ref} className="space-y-2">
      <div className="text-3xl md:text-4xl font-semibold text-charcoal tabular-nums">
        {count.toLocaleString()}
        {suffix ? ` ${suffix}` : ''}
      </div>
      <p className="text-sm uppercase tracking-[0.2em] text-stone">
        {label}
      </p>
    </div>
  )
}
