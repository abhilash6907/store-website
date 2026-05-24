export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  tone = 'light',
}) {
  const alignClasses = align === 'center' ? 'text-center items-center' : ''
  const headingTone = tone === 'dark' ? 'text-white' : 'text-charcoal'
  const subtitleTone = tone === 'dark' ? 'text-white/70' : 'text-charcoal/70'
  const eyebrowTone = tone === 'dark' ? 'text-gold' : 'text-stone'

  return (
    <div className={`flex flex-col gap-3 ${alignClasses}`} data-reveal>
      {eyebrow ? (
        <span className={`text-xs uppercase tracking-[0.3em] ${eyebrowTone}`}>
          {eyebrow}
        </span>
      ) : null}
      <h2 className={`text-3xl md:text-4xl font-semibold ${headingTone}`}>
        {title}
      </h2>
      {subtitle ? (
        <p className={`max-w-2xl text-sm md:text-base ${subtitleTone}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
