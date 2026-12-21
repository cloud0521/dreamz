import assert from "node:assert/strict";
import { createHmac, createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";
import { handleRsvp } from "../api/rsvp.js";
import { resolveRsvpSubmissionMode, RSVP_DESIGNS, validateLiveEvent, validateRsvpPayload } from "../server/rsvpProxy.js";

const SECRET = "test-only-secret-never-used-for-production";
const REQUEST_ID = "f7c292ea-bef4-4f07-8a29-532bc68d2202";
const EVENT_ONE = "11111111-1111-4111-8111-111111111111";
const EVENT_TWO = "22222222-2222-4222-8222-222222222222";
const SAGE_EVENT = "33333333-3333-4333-8333-333333333333";
const EVENT_MAP = {
  [EVENT_ONE]: { designId: "burgundy-romance", sheetName: "Burgundy Client One", maxGuests: 1 },
  [EVENT_TWO]: { designId: "burgundy-romance", sheetName: "Burgundy Client Two", maxGuests: 1 },
  [SAGE_EVENT]: { designId: "sage-garden", sheetName: "Sage Client", maxGuests: 3 },
};
const DESIGN_IDS = Object.keys(RSVP_DESIGNS);

function baseRequest(designId, extra = {}) {
  return {
    designId,
    requestId: REQUEST_ID,
    guestNames: ["Test Guest"],
    guestCount: 1,
    attendance: "accept",
    message: "Looking forward to celebrating.",
    website: "",
    ...extra,
  };
}

function signature(payload) {
  const signed = {
    designId: payload.designId,
    ...(payload.eventId ? { eventId: payload.eventId } : {}),
    requestId: payload.requestId,
    guestNames: payload.guestNames,
    guestCount: payload.guestCount,
    attendance: payload.attendance,
    message: payload.message,
    website: payload.website,
    sourceIp: payload.sourceIp,
  };
  return createHmac("sha256", SECRET).update(JSON.stringify(signed), "utf8").digest("hex");
}

function makeSheet(name) {
  const cells = [];
  const sheet = {
    name,
    getLastRow: () => cells.length,
    getLastColumn: () => Math.max(0, ...cells.map((row) => row.length)),
    getRange(row, column, rowCount = 1, columnCount = 1) {
      return {
        setValues(values) {
          for (let rowOffset = 0; rowOffset < rowCount; rowOffset += 1) {
            const target = cells[row - 1 + rowOffset] ?? (cells[row - 1 + rowOffset] = []);
            for (let columnOffset = 0; columnOffset < columnCount; columnOffset += 1) {
              target[column - 1 + columnOffset] = values[rowOffset][columnOffset];
            }
          }
        },
        getDisplayValues() {
          return Array.from({ length: rowCount }, (_, rowOffset) =>
            Array.from({ length: columnCount }, (_, columnOffset) =>
              String(cells[row - 1 + rowOffset]?.[column - 1 + columnOffset] ?? ""),
            ),
          );
        },
      };
    },
    rows: cells,
  };
  return sheet;
}

function makeAppsScriptHarness() {
  const sheetNames = [
    ...Object.values(RSVP_DESIGNS).map(({ tab }) => tab),
    ...Object.values(EVENT_MAP).map(({ sheetName }) => sheetName),
  ];
  const sheets = Object.fromEntries([...new Set(sheetNames)].map((name) => [name, makeSheet(name)]));
  const cache = new Map();
  const context = {
    console,
    Date,
    JSON,
    Math,
    Number,
    String,
    Object,
    Array,
    Set,
    Utilities: {
      Charset: { UTF_8: "utf8" },
      DigestAlgorithm: { SHA_256: "sha256" },
      computeHmacSha256Signature(value, secret) {
        return [...createHmac("sha256", secret).update(value, "utf8").digest()];
      },
      computeDigest(_algorithm, value) {
        return [...createHash("sha256").update(value, "utf8").digest()];
      },
      formatDate(date, _zone, _pattern) { return date.toISOString(); },
    },
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: (key) => key === "RSVP_PROXY_SECRET" ? SECRET : key === "RSVP_EVENT_MAP_JSON" ? JSON.stringify(EVENT_MAP) : null }),
    },
    SpreadsheetApp: {
      openById: () => ({ getSheetByName: (name) => sheets[name] || null }),
      flush() {},
    },
    LockService: {
      getScriptLock: () => ({ tryLock: () => true, releaseLock() {} }),
    },
    CacheService: {
      getScriptCache: () => ({
        get: (key) => cache.get(key),
        put: (key, value) => cache.set(key, value),
      }),
    },
    ContentService: {
      MimeType: { JSON: "application/json" },
      createTextOutput(text) {
        return { text, setMimeType() { return this; } };
      },
    },
  };
  vm.createContext(context);
  return readFile(new URL("../google-apps-script/Code.gs", import.meta.url), "utf8")
    .then((source) => {
      vm.runInContext(source, context);
      return { context, sheets };
    });
}

function postToScript(context, payload) {
  const result = context.doPost({ postData: { contents: JSON.stringify(payload) } });
  return JSON.parse(result.text);
}

function makeApiResponse() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    end(text) { this.text = text; },
    get json() { return JSON.parse(this.text); },
  };
}

function apiRequest(body, overrides = {}) {
  return {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://www.dreamzinvites.asia",
      host: "www.dreamzinvites.asia",
      "x-forwarded-for": "203.0.113.4",
    },
    body,
    ...overrides,
  };
}

test("each design validates with its own guest and message limits", () => {
  for (const designId of DESIGN_IDS) {
    assert.equal(validateRsvpPayload(baseRequest(designId)).designId, designId);
  }
  assert.equal(validateRsvpPayload(baseRequest("midnight-elegance", {
    guestNames: ["One", "Two", "Three"], guestCount: 3,
  })).guestCount, 3);
  assert.throws(() => validateRsvpPayload(baseRequest("sage-garden", {
    guestNames: Array(6).fill("Guest"), guestCount: 6,
  })), /Choose between 1 and 5/);
  assert.throws(() => validateRsvpPayload(baseRequest("sage-garden", { message: "x".repeat(501) })), /500 characters/);
});

test("the centralized Apps Script routes each design only to its mapped tab", async () => {
  const { context, sheets } = await makeAppsScriptHarness();
  for (const designId of DESIGN_IDS) {
    const payload = { ...baseRequest(designId), sourceIp: "203.0.113.4" };
    payload.signature = signature(payload);
    const result = postToScript(context, payload);
    assert.equal(result.ok, true, designId);
    assert.equal(result.designId, designId);
    const target = sheets[RSVP_DESIGNS[designId].tab];
    assert.equal(target.rows.length, 2, designId);
    assert.equal(target.rows[1][1], "Test Guest", designId);
    assert.equal(target.rows[1][2], "Attending", designId);
  }
  assert.equal(sheets["Midnight Elegant"].rows.length, 2);
  assert.equal(sheets["Sage Green and Gold"].rows.length, 2);
  assert.equal(sheets["Burgundy Romance"].rows[0].length, 6);
  assert.equal(sheets["Timess Ivory"].rows[0].length, 6);
});

test("the centralized Apps Script rejects unknown designs and bad signatures without writing", async () => {
  const { context, sheets } = await makeAppsScriptHarness();
  const unknown = { ...baseRequest("other-design"), sourceIp: "203.0.113.4" };
  unknown.signature = signature(unknown);
  assert.equal(postToScript(context, unknown).code, "INVALID_REQUEST");

  const unauthorized = { ...baseRequest("midnight-elegance"), sourceIp: "203.0.113.4", signature: "0".repeat(64) };
  assert.equal(postToScript(context, unauthorized).code, "UNAUTHORIZED");
  assert.ok(Object.values(sheets).every((sheet) => sheet.rows.length === 0));
});

test("duplicate submissions are idempotent and formula-like names are stored as text", async () => {
  const { context, sheets } = await makeAppsScriptHarness();
  const payload = { ...baseRequest("timeless-ivory", { guestNames: ["=HYPERLINK(\"https://bad.example\")"] }), sourceIp: "203.0.113.4" };
  payload.signature = signature(payload);
  const first = postToScript(context, payload);
  const second = postToScript(context, payload);
  assert.equal(first.ok, true);
  assert.equal(second.duplicate, true);
  const rows = sheets["Timess Ivory"].rows;
  assert.equal(rows.length, 2);
  assert.equal(rows[1][1], "'=HYPERLINK(\"https://bad.example\")");
  assert.equal(rows[1][5], 1);
});

test("event identifiers isolate two customers using the same invitation design", async () => {
  const { context, sheets } = await makeAppsScriptHarness();
  const first = { ...baseRequest("burgundy-romance", { eventId: EVENT_ONE, guestNames: ["Guest One"] }), sourceIp: "203.0.113.4" };
  const second = { ...baseRequest("burgundy-romance", { eventId: EVENT_TWO, guestNames: ["Guest Two"] }), sourceIp: "203.0.113.4" };
  first.signature = signature(first);
  second.signature = signature(second);
  assert.equal(postToScript(context, first).ok, true);
  assert.equal(postToScript(context, second).ok, true);
  assert.equal(sheets["Burgundy Client One"].rows[1][1], "Guest One");
  assert.equal(sheets["Burgundy Client Two"].rows[1][1], "Guest Two");
  assert.equal(sheets["Burgundy Romance"].rows.length, 0);
});

test("the legacy Midnight signature remains accepted during deployment migration", async () => {
  const { context, sheets } = await makeAppsScriptHarness();
  const payload = {
    requestId: REQUEST_ID,
    guestNames: ["Legacy Guest"],
    attendance: "accept",
    message: "",
    website: "",
    sourceIp: "203.0.113.4",
  };
  payload.signature = createHmac("sha256", SECRET).update(JSON.stringify(payload), "utf8").digest("hex");
  assert.equal(postToScript(context, payload).ok, true);
  assert.equal(sheets["Midnight Elegant"].rows.length, 2);
});

test("the shared API rejects invalid designs and origins before forwarding", async () => {
  let forwarded = false;
  const environment = { RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec", RSVP_PROXY_SECRET: SECRET, RSVP_SUBMISSION_MODE: "live" };
  const badDesignResponse = makeApiResponse();
  await handleRsvp(apiRequest(baseRequest("not-allowed")), badDesignResponse, environment, async () => { forwarded = true; });
  assert.equal(badDesignResponse.statusCode, 400);
  assert.equal(forwarded, false);

  const badOrigin = apiRequest(baseRequest("midnight-elegance"), {
    headers: { "content-type": "application/json", origin: "https://attacker.example", host: "www.dreamzinvites.asia" },
  });
  const badOriginResponse = makeApiResponse();
  await handleRsvp(badOrigin, badOriginResponse, environment, async () => { forwarded = true; });
  assert.equal(badOriginResponse.statusCode, 403);
  assert.equal(forwarded, false);
});

test("the shared API signs the design ID and returns upstream errors consistently", async () => {
  let forwardedPayload;
  const response = makeApiResponse();
  await handleRsvp(
    apiRequest(baseRequest("sage-garden", { eventId: SAGE_EVENT, guestNames: ["A", "B"], guestCount: 2 })),
    response,
    {
      RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec",
      RSVP_PROXY_SECRET: SECRET,
      RSVP_SUBMISSION_MODE: "live",
      RSVP_EVENT_MAP_JSON: JSON.stringify(EVENT_MAP),
    },
    async (_url, options) => {
      forwardedPayload = JSON.parse(options.body);
      return { json: async () => ({ ok: false, code: "RATE_LIMITED", message: "Please try later." }) };
    },
  );
  assert.equal(forwardedPayload.designId, "sage-garden");
  assert.equal(forwardedPayload.eventId, SAGE_EVENT);
  const signed = { ...forwardedPayload };
  const receivedSignature = signed.signature;
  delete signed.signature;
  assert.equal(signature(signed), receivedSignature);
  assert.equal(response.statusCode, 429);
  assert.deepEqual(response.json, { ok: false, code: "RATE_LIMITED", message: "Please try later." });
});

test("production demo mode rejects API writes server-side", async () => {
  let forwarded = false;
  const response = makeApiResponse();
  await handleRsvp(
    apiRequest(baseRequest("midnight-elegance")),
    response,
    { NODE_ENV: "production", RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec", RSVP_PROXY_SECRET: SECRET },
    async () => { forwarded = true; },
  );
  assert.equal(response.statusCode, 403);
  assert.equal(response.json.code, "SUBMISSIONS_DISABLED");
  assert.equal(forwarded, false);
});

test("integration mode accepts localhost-origin requests and forwards to the shared endpoint", async () => {
  let forwarded = false;
  const response = makeApiResponse();
  const request = apiRequest(baseRequest("burgundy-romance"), {
    headers: {
      "content-type": "application/json",
      origin: "http://localhost:5173",
      host: "localhost:5173",
    },
  });
  await handleRsvp(
    request,
    response,
    { RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec", RSVP_PROXY_SECRET: SECRET, RSVP_SUBMISSION_MODE: "integration" },
    async () => {
      forwarded = true;
      return { json: async () => ({ ok: true, designId: "burgundy-romance" }) };
    },
  );
  assert.equal(forwarded, true);
  assert.equal(response.statusCode, 200);
  assert.equal(response.json.designId, "burgundy-romance");
});

test("development fails closed to demo mode unless integration is explicitly enabled", async () => {
  assert.equal(resolveRsvpSubmissionMode({ NODE_ENV: "development" }), "demo");
  assert.equal(resolveRsvpSubmissionMode({}), "demo");
  assert.equal(resolveRsvpSubmissionMode({ RSVP_SUBMISSION_MODE: "integration" }), "integration");

  let forwarded = false;
  const response = makeApiResponse();
  await handleRsvp(apiRequest(baseRequest("burgundy-romance")), response, {
    RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec",
    RSVP_PROXY_SECRET: SECRET,
  }, async () => { forwarded = true; });
  assert.equal(response.statusCode, 403);
  assert.equal(response.json.code, "SUBMISSIONS_DISABLED");
  assert.equal(forwarded, false);
});

test("upstream timeouts return an explicit non-success response", async () => {
  const response = makeApiResponse();
  await handleRsvp(
    apiRequest(baseRequest("sage-garden", { eventId: SAGE_EVENT })),
    response,
    {
      RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec",
      RSVP_PROXY_SECRET: SECRET,
      RSVP_SUBMISSION_MODE: "live",
      RSVP_EVENT_MAP_JSON: JSON.stringify(EVENT_MAP),
    },
    async (_url, options) => {
      assert.ok(options.signal instanceof AbortSignal);
      const error = new Error("upstream timeout");
      error.name = "TimeoutError";
      throw error;
    },
  );
  assert.equal(response.statusCode, 504);
  assert.deepEqual(response.json, {
    ok: false,
    code: "UPSTREAM_TIMEOUT",
    message: "The RSVP service took too long to respond. Please try again.",
  });
});

test("live submissions require a server-authorized event and enforce event seat limits", async () => {
  assert.throws(() => validateLiveEvent(baseRequest("burgundy-romance"), { RSVP_EVENT_MAP_JSON: JSON.stringify(EVENT_MAP) }), /missing its event code/);
  assert.throws(() => validateLiveEvent(baseRequest("burgundy-romance", { eventId: SAGE_EVENT }), { RSVP_EVENT_MAP_JSON: JSON.stringify(EVENT_MAP) }), /not authorized/);
  assert.throws(() => validateLiveEvent(baseRequest("sage-garden", { eventId: SAGE_EVENT, guestCount: 4, guestNames: ["One", "Two", "Three", "Four"] }), { RSVP_EVENT_MAP_JSON: JSON.stringify(EVENT_MAP) }), /exceeds the number of seats/);
  assert.throws(() => validateLiveEvent(baseRequest("sage-garden", { eventId: SAGE_EVENT }), {}), /not configured yet/);
  const duplicateTabs = {
    [EVENT_ONE]: { ...EVENT_MAP[EVENT_ONE], sheetName: "Shared" },
    [EVENT_TWO]: { ...EVENT_MAP[EVENT_TWO], sheetName: " shared " },
  };
  assert.throws(() => validateLiveEvent(baseRequest("burgundy-romance", { eventId: EVENT_ONE }), { RSVP_EVENT_MAP_JSON: JSON.stringify(duplicateTabs) }), /not configured correctly/);
});

test("live API rejects public demo links and unknown event IDs before forwarding", async () => {
  for (const payload of [
    baseRequest("burgundy-romance"),
    baseRequest("burgundy-romance", { eventId: "44444444-4444-4444-8444-444444444444" }),
  ]) {
    let forwarded = false;
    const response = makeApiResponse();
    await handleRsvp(apiRequest(payload), response, {
      RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec",
      RSVP_PROXY_SECRET: SECRET,
      RSVP_SUBMISSION_MODE: "live",
      RSVP_EVENT_MAP_JSON: JSON.stringify(EVENT_MAP),
    }, async () => { forwarded = true; });
    assert.equal(response.statusCode, 403);
    assert.equal(response.json.ok, false);
    assert.equal(forwarded, false);
  }
});

test("honeypot requests never receive a false saved confirmation", async () => {
  let forwarded = false;
  const validLocalResponse = makeApiResponse();
  await handleRsvp(apiRequest(baseRequest("burgundy-romance", { website: "bot-filled-this" }), {
    headers: {
      "content-type": "application/json",
      origin: "http://localhost:5173",
      host: "localhost:5173",
    },
  }), validLocalResponse, {
    RSVP_APPS_SCRIPT_URL: "https://script.google.com/macros/s/demo/exec",
    RSVP_PROXY_SECRET: SECRET,
    RSVP_SUBMISSION_MODE: "integration",
  }, async () => { forwarded = true; });
  assert.equal(validLocalResponse.statusCode, 400);
  assert.equal(validLocalResponse.json.ok, false);
  assert.equal(forwarded, false);

  const { context, sheets } = await makeAppsScriptHarness();
  const payload = { ...baseRequest("midnight-elegance", { website: "bot-filled-this" }), sourceIp: "203.0.113.4" };
  payload.signature = signature(payload);
  assert.equal(postToScript(context, payload).ok, false);
  assert.ok(Object.values(sheets).every((sheet) => sheet.rows.length === 0));
});
