type Attempt = { current: { fingerprint: string; requestId: string } | null }

export async function sendPearlRsvp(attempt: Attempt, guestNames: string[], attendance: string, message: string, website: string, eventId: string) {
  const payload = {
    designId: 'pearl-reverie', ...(eventId ? { eventId } : {}),
    guestNames, guestCount: guestNames.length, attendance: attendance === 'yes' ? 'accept' : 'decline',
    message: message.trim(), website,
  }
  const fingerprint = JSON.stringify(payload)
  if (attempt.current?.fingerprint !== fingerprint) attempt.current = { fingerprint, requestId: crypto.randomUUID() }
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 12000)
  try {
    const response = await fetch('/api/rsvp', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
      body: JSON.stringify({ ...payload, requestId: attempt.current.requestId }),
    })
    const result = await response.json().catch(() => null)
    if (!response.ok || result?.ok !== true) throw new Error(result?.message || 'Unable to save your response. Please try again.')
  } finally { window.clearTimeout(timeout) }
}
