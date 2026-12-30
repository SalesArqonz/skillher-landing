import { useEffect, useRef, useState } from 'react'
import { campaign } from '../content.js'
import { validators } from '../lib/validation.js'
import { isRegistrationConnected, RegistrationError, submitRegistration } from '../services/registration.js'
import Field from './Field.jsx'
import { SpinnerIcon } from './Icons.jsx'
import RegisterButton from './RegisterButton.jsx'

const fields = [
  { id: 'name', label: 'Name', placeholder: 'Your full name', type: 'text', autoComplete: 'name', maxLength: 100 },
  { id: 'phone', label: 'Phone Number', placeholder: '10-digit mobile number', type: 'tel', autoComplete: 'tel', maxLength: 24 },
  { id: 'email', label: 'Email ID', placeholder: 'name@example.com', type: 'email', autoComplete: 'email', maxLength: 254 },
]

export default function RegistrationForm() {
  const [values, setValues] = useState({ name: '', phone: '', email: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [failure, setFailure] = useState('')
  const confirmation = useRef(null)
  const inFlight = useRef(false) // Blocks a second click before React re-renders.
  const submitting = status === 'submitting'

  useEffect(() => {
    if (status === 'success') confirmation.current?.focus()
  }, [status])

  function handleChange({ target: { name, value } }) {
    setValues((v) => ({ ...v, [name]: value }))
    // Once a field shows an error, re-check it as the visitor fixes it.
    if (errors[name]) setErrors((e) => ({ ...e, [name]: validators[name](value) }))
  }

  function handleBlur({ target: { name, value } }) {
    if (value.trim()) setErrors((e) => ({ ...e, [name]: validators[name](value) }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (inFlight.current) return

    const form = event.currentTarget
    const found = Object.fromEntries(fields.map(({ id }) => [id, validators[id](values[id])]))
    setErrors(found)
    const firstInvalid = fields.find(({ id }) => found[id])
    if (firstInvalid) {
      form.elements.namedItem(firstInvalid.id).focus()
      return
    }

    inFlight.current = true
    setStatus('submitting')
    try {
      await submitRegistration(values)
      setStatus('success')
    } catch (error) {
      setFailure(
        error instanceof RegistrationError ? error.message : 'Something went wrong. Please try again.',
      )
      setStatus('error')
    } finally {
      inFlight.current = false
    }
  }

  if (status === 'success') {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className="rounded-3xl bg-white p-7 text-ink outline-none sm:p-10">
        <h3 className="type-impact text-3xl">You’re registered</h3>
        <p className="mt-4 text-lg leading-relaxed">
          Thank you, {values.name.trim()}. We’ve received your registration for {campaign.name}, {campaign.dates}.
        </p>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} aria-labelledby="register-title" className="rounded-3xl bg-white p-6 text-ink sm:p-10">
      {import.meta.env.DEV && !isRegistrationConnected && (
        <p className="mb-6 rounded-xl border-2 border-dashed border-frame p-4 text-sm leading-relaxed">
          <strong>Developer note (not in the live build):</strong> backend or CRM integration is required. Set{' '}
          <code>VITE_REGISTRATION_ENDPOINT</code>; see <code>src/services/registration.js</code>.
        </p>
      )}
      <div className="space-y-5">
        {fields.map((field) => (
          <Field
            key={field.id}
            {...field}
            value={values[field.id]}
            error={errors[field.id]}
            readOnly={submitting}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        ))}
      </div>
      <div role="alert">
        {status === 'error' && (
          <p className="mt-6 rounded-xl bg-[#fde8ef] p-4 font-medium text-[#8f0032]">{failure}</p>
        )}
      </div>
      <RegisterButton
        as="submit"
        aria-disabled={submitting}
        className="mt-7 w-full gap-3 aria-disabled:cursor-progress aria-disabled:bg-[#c00463]"
      >
        {submitting ? (
          <>
            <SpinnerIcon /> REGISTERING…
          </>
        ) : (
          'REGISTER'
        )}
      </RegisterButton>
    </form>
  )
}
