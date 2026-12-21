import {
  forwardRsvp,
  isAllowedRsvpOrigin,
  readJsonBody,
  resolveRsvpSubmissionMode,
  sendJson,
  validateLiveEvent,
  validateRsvpPayload,
} from "../server/rsvpProxy.js";

export default function handler(request, response) {
  return handleRsvp(request, response, process.env);
}

export async function handleRsvp(request, response, environment = process.env, fetchImpl) {
  const submissionMode = resolveRsvpSubmissionMode(environment);
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    sendJson(response, 405, {
      ok: false,
      code: "METHOD_NOT_ALLOWED",
      message: "Use POST to send an RSVP.",
    });
    return;
  }

  if (!(request.headers["content-type"] || "").toLowerCase().startsWith("application/json")) {
    sendJson(response, 415, {
      ok: false,
      code: "UNSUPPORTED_MEDIA_TYPE",
      message: "The RSVP request must be sent as JSON.",
    });
    return;
  }
  if (submissionMode === "demo") {
    sendJson(response, 403, {
      ok: false,
      code: "SUBMISSIONS_DISABLED",
      message: "RSVP submissions are disabled for this demonstration.",
    });
    return;
  }
  if (!isAllowedRsvpOrigin(request, submissionMode)) {
    sendJson(response, 403, {
      ok: false,
      code: "ORIGIN_NOT_ALLOWED",
      message: "This RSVP request did not come from the invitation website.",
    });
    return;
  }

  try {
    const payload = validateRsvpPayload(await readJsonBody(request));
    if (submissionMode === "live") validateLiveEvent(payload, environment);
    if (payload.honeypot) {
      sendJson(response, 400, { ok: false, code: "INVALID_REQUEST", message: "The RSVP request could not be processed." });
      return;
    }
    const result = await forwardRsvp(request, payload, environment, fetchImpl);
    sendJson(response, result.statusCode, result.payload);
  } catch (error) {
    sendJson(response, error.statusCode || 400, {
      ok: false,
      code: error.code || "INVALID_REQUEST",
      message: error.message || "The RSVP request could not be processed.",
    });
  }
}
