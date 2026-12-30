import { normalisePhone } from '../lib/validation.js'

/*
 * ============================================================================
 *  BACKEND / CRM INTEGRATION REQUIRED
 *  Set VITE_REGISTRATION_ENDPOINT (see .env.example), then rebuild.
 *
 *  Request:  POST, application/json   { name, phone, email }
 *  Success:  any 2xx status. A JSON body of { "success": false } counts as failure.
 *  CORS:     the endpoint must allow this page's origin.
 *
 *  Until it is set, every submission fails with a visible message. The page
 *  never shows a confirmation that a server did not give.
 * ============================================================================
 */
const ENDPOINT = import.meta.env.VITE_REGISTRATION_ENDPOINT?.trim()
const TIMEOUT_MS = 15000

export const isRegistrationConnected = Boolean(ENDPOINT)

export class RegistrationError extends Error {}

export async function submitRegistration({ name, phone, email }) {
  if (!ENDPOINT) {
    throw new RegistrationError(
      'Registration is not connected yet, so your details were not sent.',
    )
  }

  let response
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: name.trim(),
        phone: normalisePhone(phone),
        email: email.trim(),
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
  } catch (error) {
    // After a timeout the server may still have saved the entry, so don't claim otherwise.
    throw new RegistrationError(
      error.name === 'TimeoutError'
        ? 'The server took too long to reply, so we can’t confirm your registration. Please try again.'
        : 'We couldn’t reach the registration server. Check your connection and try again.',
    )
  }

  const body = await response.json().catch(() => null)
  if (!response.ok || body?.success === false) {
    throw new RegistrationError('Your registration didn’t go through. Please try again.')
  }
}
