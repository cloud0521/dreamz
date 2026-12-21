export async function sendRsvp(attempt, form, website, designId = 'burgundy-romance', eventId = '') {
  const payload = {
    designId,
    ...(eventId ? { eventId } : {}),
    guestNames: [form.name.trim()],
    guestCount: Number(form.guests),
    attendance: form.attendance === 'yes' ? 'accept' : 'decline',
    message: form.message.trim(),
    website,
  };
  const fingerprint = JSON.stringify(payload);
  if (attempt.current?.fingerprint !== fingerprint) {
    attempt.current = { fingerprint, requestId: crypto.randomUUID() };
  }
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 12_000);
  let response;
  try {
    response = await fetch('/api/rsvp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({ ...payload, requestId: attempt.current.requestId }),
    });
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw new Error('The RSVP service took too long to respond. Please try again.');
    }
    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.ok !== true) {
    throw new Error(result?.message || 'We could not save your response. Please try again.');
  }
}
