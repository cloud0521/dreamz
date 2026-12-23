import { createHmac } from "node:crypto";

export const RSVP_DESIGNS = Object.freeze({
  "pearl-reverie": Object.freeze({
    tab: "Pearl Reverie", maxGuests: 1, maxNameLength: 160, maxMessageLength: 2000, storesGuestCount: true,
  }),
  "azure-heritage": Object.freeze({
    tab: "Azure Heritage", maxGuests: 1, maxNameLength: 160, maxMessageLength: 2000, storesGuestCount: true,
  }),
  "midnight-elegance": Object.freeze({
    tab: "Midnight Elegant",
    maxGuests: 10,
    maxNameLength: 160,
    maxMessageLength: 2000,
    storesGuestCount: false,
  }),
  "timeless-ivory": Object.freeze({
    tab: "Timess Ivory",
    maxGuests: 1,
    maxNameLength: 160,
    maxMessageLength: 2000,
    storesGuestCount: true,
  }),
  "burgundy-romance": Object.freeze({
    tab: "Burgundy Romance",
    maxGuests: 1,
    maxNameLength: 160,
    maxMessageLength: 2000,
    storesGuestCount: true,
  }),
  "sage-garden": Object.freeze({
    tab: "Sage Green and Gold",
    maxGuests: 5,
    maxNameLength: 100,
    maxMessageLength: 500,
    storesGuestCount: false,
  }),
});

export const RSVP_SUBMISSION_MODES = Object.freeze(["demo", "integration", "live"]);

export function resolveRsvpSubmissionMode(environment = process.env) {
  const configured = environment.RSVP_SUBMISSION_MODE;
  if (RSVP_SUBMISSION_MODES.includes(configured)) return configured;
  return "demo";
}

const MAX_BODY_BYTES = 16_000;
const UUID_V4_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const PAYLOAD_KEYS = new Set([
  "designId",
  "requestId",
  "guestNames",
  "guestCount",
  "attendance",
  "message",
  "website",
  "eventId",
]);

export function validateRsvpPayload(payload) {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    throw requestError_("The RSVP request must be a JSON object.");
  }
  if (Object.keys(payload).some((key) => !PAYLOAD_KEYS.has(key))) {
    throw requestError_("The RSVP request contains an unexpected field.");
  }
  if (typeof payload.designId !== "string" || !RSVP_DESIGNS[payload.designId]) {
    throw requestError_("This invitation design is not supported.");
  }
  if (payload.eventId !== undefined && (typeof payload.eventId !== "string" || !UUID_V4_PATTERN.test(payload.eventId))) {
    throw requestError_("This invitation link is invalid.");
  }

  const design = RSVP_DESIGNS[payload.designId];
  if (typeof payload.website !== "string" || payload.website.length > 200) {
    throw requestError_("The RSVP request could not be verified.");
  }
  if (payload.website.trim()) return { designId: payload.designId, honeypot: true };

  if (typeof payload.requestId !== "string" || !UUID_V4_PATTERN.test(payload.requestId)) {
    throw requestError_("Please refresh the page and try again.");
  }
  if (
    !Array.isArray(payload.guestNames) ||
    payload.guestNames.length < 1 ||
    payload.guestNames.length > design.maxGuests
  ) {
    throw requestError_(`Choose between 1 and ${design.maxGuests} guests.`);
  }
  const guestNames = payload.guestNames.map((value) => {
    if (typeof value !== "string") throw requestError_("Enter a full name for each guest.");
    const name = value.trim().replace(/\s+/g, " ");
    if (!name || name.length > design.maxNameLength) {
      throw requestError_(`Each guest name must be 1 to ${design.maxNameLength} characters.`);
    }
    return name;
  });
  if (new Set(guestNames.map((name) => name.toLocaleLowerCase())).size !== guestNames.length) {
    throw requestError_("Please remove duplicate guest names.");
  }
  if (!Number.isInteger(payload.guestCount) || payload.guestCount < 1 || payload.guestCount > design.maxGuests) {
    throw requestError_(`Choose between 1 and ${design.maxGuests} guests.`);
  }
  if (payload.guestCount < guestNames.length) {
    throw requestError_("The reserved guest count cannot be smaller than the number of names provided.");
  }
  if (!["accept", "decline"].includes(payload.attendance)) {
    throw requestError_("Choose an attendance response.");
  }
  if (typeof payload.message !== "string" || payload.message.length > design.maxMessageLength) {
    throw requestError_(`The message must be ${design.maxMessageLength} characters or fewer.`);
  }

  return {
    designId: payload.designId,
    requestId: payload.requestId,
    guestNames,
    guestCount: payload.guestCount,
    attendance: payload.attendance,
    message: payload.message.trim(),
    website: "",
    ...(payload.eventId ? { eventId: payload.eventId } : {}),
  };
}

export function validateLiveEvent(payload, environment = process.env) {
  if (!payload.eventId) {
    throw requestError_("This invitation link is missing its event code.", 403, "EVENT_NOT_ALLOWED");
  }
  const rawMap = environment.RSVP_EVENT_MAP_JSON;
  if (typeof rawMap !== "string" || !rawMap.trim()) {
    throw requestError_("Live RSVP events are not configured yet.", 503, "EVENTS_NOT_CONFIGURED");
  }

  let eventMap;
  try {
    eventMap = JSON.parse(rawMap);
  } catch {
    throw requestError_("Live RSVP events are not configured correctly.", 503, "EVENTS_NOT_CONFIGURED");
  }
  if (!eventMap || typeof eventMap !== "object" || Array.isArray(eventMap)) {
    throw requestError_("Live RSVP events are not configured correctly.", 503, "EVENTS_NOT_CONFIGURED");
  }

  const usedTabs = new Set();
  for (const [eventId, event] of Object.entries(eventMap)) {
    const design = RSVP_DESIGNS[event?.designId];
    const tab = typeof event?.sheetName === "string" ? event.sheetName.trim() : "";
    if (
      !UUID_V4_PATTERN.test(eventId) ||
      !design ||
      !tab ||
      tab.length > 100 ||
      !Number.isInteger(event.maxGuests) ||
      event.maxGuests < 1 ||
      event.maxGuests > design.maxGuests ||
      usedTabs.has(tab.toLocaleLowerCase())
    ) {
      throw requestError_("Live RSVP events are not configured correctly.", 503, "EVENTS_NOT_CONFIGURED");
    }
    usedTabs.add(tab.toLocaleLowerCase());
  }

  const event = eventMap[payload.eventId];
  if (!event || event.designId !== payload.designId) {
    throw requestError_("This invitation link is not authorized for RSVP submissions.", 403, "EVENT_NOT_ALLOWED");
  }
  if (payload.guestCount > event.maxGuests || payload.guestNames.length > event.maxGuests) {
    throw requestError_("The RSVP exceeds the number of seats reserved for this invitation.");
  }
  return { eventId: payload.eventId, designId: event.designId, sheetName: event.sheetName.trim(), maxGuests: event.maxGuests };
}

export function isAllowedRsvpOrigin(request, mode = "integration") {
  const origin = request.headers?.origin;
  const requestHost = request.headers?.host?.toLowerCase();
  if (!origin || !requestHost || mode === "demo") return false;
  try {
    const url = new URL(origin);
    const local = ["localhost", "127.0.0.1"].includes(url.hostname);
    if (mode === "integration" && !local) return false;
    return (local || url.protocol === "https:") && url.host.toLowerCase() === requestHost;
  } catch {
    return false;
  }
}

export function sendJson(response, statusCode, payload) {
  response.statusCode = statusCode;
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "no-store, max-age=0");
  response.end(JSON.stringify(payload));
}

export async function readJsonBody(request) {
  if (request.body !== undefined) {
    const body = typeof request.body === "string" ? request.body : JSON.stringify(request.body);
    if (Buffer.byteLength(body || "", "utf8") > MAX_BODY_BYTES) {
      const error = requestError_("The RSVP request is too large.", 413);
      throw error;
    }
    try {
      return typeof request.body === "string" ? JSON.parse(request.body || "{}") : request.body;
    } catch {
      throw requestError_("The RSVP request could not be read.");
    }
  }

  let rawBody = "";
  for await (const chunk of request) {
    rawBody += chunk;
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      throw requestError_("The RSVP request is too large.", 413);
    }
  }
  try {
    return JSON.parse(rawBody || "{}");
  } catch {
    throw requestError_("The RSVP request could not be read.");
  }
}

function requestError_(message, statusCode = 400, code = "INVALID_REQUEST") {
  const error = new Error(message);
  error.statusCode = statusCode;
  error.code = code;
  return error;
}

function getClientIp(request) {
  const forwarded = request.headers["x-forwarded-for"];
  const value = Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(",")[0];
  return (value || request.socket?.remoteAddress || "unknown").trim().slice(0, 128);
}

function statusForBackendCode(code) {
  if (code === "RATE_LIMITED") return 429;
  if (["CONFIGURATION", "BUSY"].includes(code)) return 503;
  if (code === "UNAUTHORIZED") return 401;
  if (code === "SERVICE_ERROR") return 500;
  return 400;
}

export function canonicalSignedPayload(payload, sourceIp) {
  const signed = {
    designId: payload.designId,
    requestId: payload.requestId,
    guestNames: payload.guestNames,
    guestCount: payload.guestCount,
    attendance: payload.attendance,
    message: payload.message,
    website: payload.website,
    sourceIp,
  };
  if (!payload.eventId) return signed;
  return {
    designId: signed.designId,
    eventId: payload.eventId,
    requestId: signed.requestId,
    guestNames: signed.guestNames,
    guestCount: signed.guestCount,
    attendance: signed.attendance,
    message: signed.message,
    website: signed.website,
    sourceIp: signed.sourceIp,
  };
}

export async function forwardRsvp(request, payload, environment, fetchImpl = fetch) {
  const endpoint = environment.RSVP_APPS_SCRIPT_URL;
  const secret = environment.RSVP_PROXY_SECRET;
  if (!endpoint || !secret) {
    return { statusCode: 503, payload: { ok: false, code: "BACKEND_NOT_CONFIGURED", message: "RSVP submissions are not connected yet. Please try again later." } };
  }

  let endpointUrl;
  try {
    endpointUrl = new URL(endpoint);
  } catch {
    return { statusCode: 503, payload: { ok: false, code: "BACKEND_CONFIGURATION", message: "The RSVP service is being configured. Please try again later." } };
  }
  if (endpointUrl.protocol !== "https:" || endpointUrl.hostname !== "script.google.com" || !/^\/macros\/s\/[^/]+\/exec\/?$/.test(endpointUrl.pathname)) {
    return { statusCode: 503, payload: { ok: false, code: "BACKEND_CONFIGURATION", message: "The RSVP service is being configured. Please try again later." } };
  }

  const signedPayload = canonicalSignedPayload(payload, getClientIp(request));
  const signature = createHmac("sha256", secret).update(JSON.stringify(signedPayload), "utf8").digest("hex");
  let backendResponse;
  try {
    backendResponse = await fetchImpl(endpointUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ ...signedPayload, signature }),
      redirect: "follow",
      signal: AbortSignal.timeout(8_000),
    });
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      return { statusCode: 504, payload: { ok: false, code: "UPSTREAM_TIMEOUT", message: "The RSVP service took too long to respond. Please try again." } };
    }
    return { statusCode: 502, payload: { ok: false, code: "UPSTREAM_UNAVAILABLE", message: "We could not reach the RSVP service. Please try again." } };
  }

  let backendPayload;
  try {
    backendPayload = await backendResponse.json();
  } catch {
    return { statusCode: 502, payload: { ok: false, code: "UPSTREAM_RESPONSE", message: "The RSVP service returned an unreadable response." } };
  }
  if (backendPayload?.ok === true) return { statusCode: 200, payload: backendPayload };
  return {
    statusCode: statusForBackendCode(backendPayload?.code),
    payload: { ok: false, code: backendPayload?.code || "SERVICE_ERROR", message: backendPayload?.message || "We could not save your RSVP. Please try again later." },
  };
}

