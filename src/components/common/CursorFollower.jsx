import { useEffect, useRef, useState } from 'react'

export default function CursorFollower() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const posRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)
  const [isHover, setIsHover] = useState(false)

  useEffect(() => {
    const onMove = (event) => {
      posRef.current = { x: event.clientX, y: event.clientY }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          const { x, y } = posRef.current
          if (dotRef.current) {
            dotRef.current.style.left = `${x}px`
            dotRef.current.style.top = `${y}px`
          }
          if (ringRef.current) {
            ringRef.current.style.left = `${x}px`
            ringRef.current.style.top = `${y}px`
          }
          rafRef.current = null
        })
      }
    }

    const targets = document.querySelectorAll('[data-cursor="hover"]')
    const onEnter = () => setIsHover(true)
    const onLeave = () => setIsHover(false)
    targets.forEach((target) => {
      target.addEventListener('mouseenter', onEnter)
      target.addEventListener('mouseleave', onLeave)
    })

    window.addEventListener('mousemove', onMove)

    return () => {
      window.removeEventListener('mousemove', onMove)
      targets.forEach((target) => {
        target.removeEventListener('mouseenter', onEnter)
        target.removeEventListener('mouseleave', onLeave)
      })
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div className="pointer-events-none hidden lg:block">
      <div ref={dotRef} className="cursor-dot" />
      <div
        ref={ringRef}
        className={`cursor-ring ${isHover ? 'is-hover' : ''}`}
      />
    </div>
  )
}
