const base =
  'inline-flex min-h-14 items-center justify-center rounded-xl bg-rose px-10 text-xl font-extrabold tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[#dc0672] active:bg-[#c00463]'

/** A link to the form by default; `as="submit"` makes it the form's submit button. */
export default function RegisterButton({ as = 'link', className = '', children = 'REGISTER', ...props }) {
  if (as === 'submit') {
    return (
      <button type="submit" className={`${base} focus-visible:outline-royal ${className}`} {...props}>
        {children}
      </button>
    )
  }
  return (
    <a href="#register" className={`${base} ${className}`} {...props}>
      {children}
    </a>
  )
}
