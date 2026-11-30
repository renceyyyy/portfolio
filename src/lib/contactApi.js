// Contact submission.
//
// If VITE_CONTACT_ENDPOINT is set (Formspree, a serverless function, your own
// API, …), the form POSTs JSON to it. Otherwise there is no backend to talk to,
// so we hand the message to the visitor's mail client instead of pretending it
// was sent.

const ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()

export const CONTACT_EMAIL = 'laurence2314balon@gmail.com'

export function hasContactEndpoint() {
  return Boolean(ENDPOINT)
}

/**
 * @param {{ name: string, email: string, subject: string, message: string }} values
 * @returns {Promise<{ mode: 'api' | 'mailto' }>}
 */
export async function sendMessage(values) {
  if (!ENDPOINT) {
    const subject = values.subject || `Portfolio message from ${values.name}`
    const body = `${values.message}\n\n— ${values.name}\n${values.email}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`
    return { mode: 'mailto' }
  }

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 10000)

  try {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(values),
      signal: controller.signal,
    })

    if (!response.ok) {
      let detail = ''
      try {
        const data = await response.json()
        detail = data?.error || data?.message || ''
      } catch {
        /* non-JSON error body */
      }
      throw new Error(detail || `Request failed (${response.status})`)
    }

    return { mode: 'api' }
  } finally {
    window.clearTimeout(timeout)
  }
}
