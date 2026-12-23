type Attempt = { current: { fingerprint: string; requestId: string } | null }
type Form = { name: string; attendance: string; guests: string; message: string }

export async function sendRsvp(attempt: Attempt, form: Form, website: string, designId: string, eventId: string) {
  const payload = {
    designId, ...(eventId ? { eventId } : {}),
    guestNames: [form.name.trim()], guestCount: Number(form.guests),
    attendance: form.attendance === 'yes' ? 'accept' : 'decline',
    message: form.message.trim(), website,
  }
  const fingerprint = JSON.stringify(payload)
  if (attempt.current?.fingerprint !== fingerprint) {
    attempt.current = { fingerprint, requestId: crypto.randomUUID() }
  }
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 12000)
  try {
    const response = await fetch('/api/rsvp', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      signal: controller.signal, body: JSON.stringify({ ...payload, requestId: attempt.current.requestId }),
    })
    const result = await response.json().catch(() => null)
    if (!response.ok || result?.ok !== true) throw new Error(result?.message || 'Unable to save your response. Please try again.')
  } finally {
    window.clearTimeout(timeout)
  }
}
