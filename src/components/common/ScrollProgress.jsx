import useScrollProgress from '../../hooks/useScrollProgress'

export default function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <div className="fixed left-0 top-0 z-50 h-[3px] w-full bg-charcoal/5">
      <div
        className="scroll-progress-bar h-full origin-left bg-gradient-to-r from-gold via-goldSoft to-gold will-change-transform"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
