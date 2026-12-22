import './Button.css'

export default function Button({
  href,
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const classes = ['button', `button--${variant}`, className].filter(Boolean).join(' ')

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  )
}
