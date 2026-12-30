const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/

/**
 * Returns the number in international form, or null if it is not valid.
 * Accepts Indian mobiles (with or without +91 / 0), and other countries when typed with a leading +.
 */
export function normalisePhone(input) {
  const value = input.trim()
  if (!/^\+?[\d\s().-]+$/.test(value)) return null
  const digits = value.replace(/\D/g, '')

  if (value.startsWith('+') && !digits.startsWith('91')) {
    return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null
  }
  const mobile = digits.match(/^(?:91|0)?([6-9]\d{9})$/)
  return mobile ? `+91${mobile[1]}` : null
}

/** Each returns an error message, or an empty string when the value is valid. */
export const validators = {
  name: (value) => {
    if (!value.trim()) return 'Enter your full name.'
    if (!/\p{L}.*\p{L}/u.test(value)) return 'Enter your name using letters.'
    return ''
  },
  phone: (value) => {
    if (!value.trim()) return 'Enter your mobile number.'
    if (!normalisePhone(value))
      return 'Enter a 10-digit mobile number, or start with + and your country code.'
    return ''
  },
  email: (value) => {
    if (!value.trim()) return 'Enter your email address.'
    if (!EMAIL.test(value.trim())) return 'Enter an email address like name@example.com.'
    return ''
  },
}
