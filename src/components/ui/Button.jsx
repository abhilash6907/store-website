const variants = {
  primary:
    'bg-charcoal text-white hover:bg-midnight border border-charcoal/80 shadow-soft',
  outline:
    'border border-charcoal/30 text-charcoal hover:border-charcoal hover:text-charcoal',
  ghost:
    'text-charcoal/80 hover:text-charcoal border border-transparent hover:border-charcoal/20',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm md:text-base',
  lg: 'px-8 py-4 text-base',
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-300 ${
    variants[variant]
  } ${sizes[size]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        data-cursor="hover"
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={classes}
      data-cursor="hover"
      {...props}
    >
      {children}
    </button>
  )
}
