/**
 * DreamZ centralized RSVP receiver.
 * Deploy this single project once as a web app. The server proxy supplies a
 * signed designId and, in live mode, a signed eventId. Server-side event
 * properties select isolated tabs; clients never choose a spreadsheet tab.
 */
const SPREADSHEET_ID = "1e0vA7TKsnaSTS7raOC6jN5r4Hv2zt180TR2Qy7USlaA";
const SHEET_MAP = {
  "pearl-reverie": "Pearl Reverie",
  "azure-heritage": "Azure Heritage",
  "midnight-elegance": "Midnight Elegant",
  "timeless-ivory": "Timess Ivory",
  "burgundy-romance": "Burgundy Romance",
  "sage-garden": "Sage Green and Gold",
};
const RSVP_SCHEMAS = {
  "pearl-reverie": {
    maxGuests: 1, maxNameLength: 160, maxMessageLength: 2000,
    headers: ["Timestamp", "Full Name", "Attendance", "Submission ID", "Message", "Guest Count"],
  },
  "azure-heritage": {
    maxGuests: 1, maxNameLength: 160, maxMessageLength: 2000,
    headers: ["Timestamp", "Full Name", "Attendance", "Submission ID", "Message", "Guest Count"],
  },
  "midnight-elegance": {
    maxGuests: 10,
    maxNameLength: 160,
    maxMessageLength: 2000,
    headers: ["Timestamp", "Full Name", "Attendance", "Submission ID", "Message"],
  },
  "timeless-ivory": {
    maxGuests: 1,
    maxNameLength: 160,
    maxMessageLength: 2000,
    headers: ["Timestamp", "Full Name", "Attendance", "Submission ID", "Message", "Guest Count"],
  },
  "burgundy-romance": {
    maxGuests: 1,
    maxNameLength: 160,
    maxMessageLength: 2000,
    headers: ["Timestamp", "Full Name", "Attendance", "Submission ID", "Message", "Guest Count"],
  },
  "sage-garden": {
    maxGuests: 5,
    maxNameLength: 100,
    maxMessageLength: 500,
    headers: ["Timestamp", "Full Name", "Attendance", "Submission ID", "Message"],
  },
};
const RATE_LIMIT_COUNT = 20;
const RATE_LIMIT_SECONDS = 60 * 60;
const TIME_ZONE = "Asia/Manila";

/** Run once from the Apps Script editor to authorize access to all mapped tabs. */
function authorizeSpreadsheetAccess() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const eventMap = getEventMap_();
  const names = Object.keys(SHEET_MAP).map(function (designId) { return SHEET_MAP[designId]; })
    .concat(Object.keys(eventMap).map(function (eventId) { return eventMap[eventId].sheetName; }));
  names.forEach(function (sheetName) {
    if (!spreadsheet.getSheetByName(sheetName)) {
      throw requestError_("CONFIGURATION", "A configured RSVP tab was not found.");
    }
  });
}

/** Receives one signed RSVP request and writes it to its mapped tab. */
function doPost(event) {
  try {
    const rawBody = event && event.postData && event.postData.contents;
    if (!rawBody || rawBody.length > 16000) {
      return jsonResponse_({ ok: false, code: "INVALID_REQUEST", message: "The RSVP request is empty or too large." });
    }

    let payload;
    try {
      payload = JSON.parse(rawBody);
    } catch (error) {
      return jsonResponse_({ ok: false, code: "INVALID_REQUEST", message: "The RSVP request could not be read." });
    }

    const secret = PropertiesService.getScriptProperties().getProperty("RSVP_PROXY_SECRET");
    if (!secret || !isValidProxySignature_(payload, secret)) {
      return jsonResponse_({ ok: false, code: "UNAUTHORIZED", message: "This RSVP request could not be verified." });
    }

    const designId = payload.designId || "midnight-elegance";
    if (typeof payload.website === "string" && payload.website.trim()) {
      return jsonResponse_({ ok: false, code: "INVALID_REQUEST", message: "The RSVP request could not be processed." });
    }

    const request = validateRsvp_(payload, designId);
    const submissionId = createSubmissionId_(request.designId, request.eventId, request.requestId, secret, request.legacy);
    const lock = LockService.getScriptLock();
    if (!lock.tryLock(10000)) {
      return jsonResponse_({ ok: false, code: "BUSY", message: "The RSVP service is busy. Please try again shortly." });
    }

    try {
      const sheet = getTargetSheet_(request.designId, request.eventId);
      const columns = ensureHeaders_(sheet, request.designId);

      if (submissionExists_(sheet, columns.submissionId, submissionId)) {
        return jsonResponse_({
          ok: true,
          duplicate: true,
          designId: request.designId,
          eventId: request.eventId || undefined,
          submissionId: submissionId,
          guestCount: request.guestCount,
          message: "Your RSVP has already been received.",
        });
      }

      enforceRateLimit_(request.sourceIp);
      const timestamp = Utilities.formatDate(new Date(), TIME_ZONE, "MM/dd/yyyy HH:mm");
      const attendance = request.attendance === "accept" ? "Attending" : "Declined";
      const columnCount = Math.max(sheet.getLastColumn(), RSVP_SCHEMAS[request.designId].headers.length);
      const rows = request.guestNames.map(function (name) {
        const row = new Array(columnCount).fill("");
        row[columns.timestamp - 1] = timestamp;
        row[columns.fullName - 1] = safeCellText_(name);
        row[columns.attendance - 1] = attendance;
        row[columns.submissionId - 1] = submissionId;
        if (columns.message) row[columns.message - 1] = safeCellText_(request.message);
        if (columns.guestCount) row[columns.guestCount - 1] = request.guestCount;
        return row;
      });

      sheet.getRange(sheet.getLastRow() + 1, 1, rows.length, columnCount).setValues(rows);
      SpreadsheetApp.flush();
      return jsonResponse_({
        ok: true,
        designId: request.designId,
        eventId: request.eventId || undefined,
        submissionId: submissionId,
        guestCount: request.guestCount,
        message: "Your RSVP has been received.",
      });
    } finally {
      lock.releaseLock();
    }
  } catch (error) {
    const knownCodes = ["INVALID_REQUEST", "RATE_LIMITED", "CONFIGURATION"];
    const code = knownCodes.indexOf(error.code) >= 0 ? error.code : "SERVICE_ERROR";
    return jsonResponse_({
      ok: false,
      code: code,
      message: code === "SERVICE_ERROR" ? "We could not save your RSVP. Please try again later." : error.message,
    });
  }
}

function validateRsvp_(payload, designId) {
  const schema = RSVP_SCHEMAS[designId];
  if (!schema || SHEET_MAP[designId] === undefined) {
    throw requestError_("INVALID_REQUEST", "This invitation design is not supported.");
  }
  const legacy = !payload.designId && designId === "midnight-elegance";
  if (payload.designId && payload.designId !== designId) {
    throw requestError_("INVALID_REQUEST", "This invitation design is not supported.");
  }
  let event = null;
  if (payload.eventId !== undefined) {
    if (typeof payload.eventId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(payload.eventId)) {
      throw requestError_("INVALID_REQUEST", "The invitation event is invalid.");
    }
    event = getEventMap_()[payload.eventId];
    if (!event || event.designId !== designId) {
      throw requestError_("INVALID_REQUEST", "This invitation is not authorized for RSVP submissions.");
    }
  }
  if (typeof payload.requestId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(payload.requestId)) {
    throw requestError_("INVALID_REQUEST", "Please refresh the page and try again.");
  }
  if (!Array.isArray(payload.guestNames) || payload.guestNames.length < 1 || payload.guestNames.length > schema.maxGuests) {
    throw requestError_("INVALID_REQUEST", "The RSVP has an invalid guest list.");
  }
  if (["accept", "decline"].indexOf(payload.attendance) < 0) {
    throw requestError_("INVALID_REQUEST", "Choose an attendance response.");
  }
  if (typeof payload.sourceIp !== "string" || payload.sourceIp.length < 1 || payload.sourceIp.length > 128) {
    throw requestError_("INVALID_REQUEST", "The RSVP request could not be verified.");
  }
  const guestNames = payload.guestNames.map(function (name) {
    if (typeof name !== "string") throw requestError_("INVALID_REQUEST", "Enter a full name for each guest.");
    const normalized = name.trim().replace(/\s+/g, " ");
    if (!normalized || normalized.length > schema.maxNameLength) {
      throw requestError_("INVALID_REQUEST", "A guest name is outside the allowed length.");
    }
    return normalized;
  });
  if (new Set(guestNames.map(function (name) { return name.toLocaleLowerCase(); })).size !== guestNames.length) {
    throw requestError_("INVALID_REQUEST", "Please remove duplicate guest names.");
  }
  const guestCount = legacy ? guestNames.length : payload.guestCount;
  const maxGuests = event ? event.maxGuests : schema.maxGuests;
  if (!Number.isInteger(guestCount) || guestCount < guestNames.length || guestCount > maxGuests) {
    throw requestError_("INVALID_REQUEST", "The reserved guest count is invalid.");
  }
  if (typeof payload.message !== "string" || payload.message.length > schema.maxMessageLength) {
    throw requestError_("INVALID_REQUEST", "The RSVP message is too long.");
  }
  return {
    designId: designId,
    eventId: payload.eventId || "",
    sheetName: event ? event.sheetName : SHEET_MAP[designId],
    requestId: payload.requestId,
    guestNames: guestNames,
    guestCount: guestCount,
    attendance: payload.attendance,
    message: payload.message.trim(),
    sourceIp: payload.sourceIp,
    legacy: legacy,
  };
}

function isValidProxySignature_(payload, secret) {
  if (!payload || typeof payload.signature !== "string") return false;
  let canonicalPayload;
  if (!payload.designId) {
    // Keep the old live Midnight deployment compatible while it is migrated.
    canonicalPayload = JSON.stringify({
      requestId: payload.requestId,
      guestNames: payload.guestNames,
      attendance: payload.attendance,
      message: payload.message,
      website: payload.website,
      sourceIp: payload.sourceIp,
    });
  } else {
    canonicalPayload = JSON.stringify({
      designId: payload.designId,
      eventId: payload.eventId,
      requestId: payload.requestId,
      guestNames: payload.guestNames,
      guestCount: payload.guestCount,
      attendance: payload.attendance,
      message: payload.message,
      website: payload.website,
      sourceIp: payload.sourceIp,
    });
  }
  const expected = bytesToHex_(Utilities.computeHmacSha256Signature(canonicalPayload, secret, Utilities.Charset.UTF_8));
  if (expected.length !== payload.signature.length) return false;
  let difference = 0;
  for (let index = 0; index < expected.length; index += 1) {
    difference |= expected.charCodeAt(index) ^ payload.signature.charCodeAt(index);
  }
  return difference === 0;
}

function createSubmissionId_(designId, eventId, requestId, secret, legacy) {
  const token = bytesToHex_(Utilities.computeHmacSha256Signature(
    legacy ? "submission:" + requestId : "submission:" + designId + ":" + (eventId || "") + ":" + requestId,
    secret,
    Utilities.Charset.UTF_8,
  ));
  return "RSVP-" + token.substring(0, 32).toUpperCase();
}

function getTargetSheet_(designId, eventId) {
  const event = eventId ? getEventMap_()[eventId] : null;
  if (eventId && (!event || event.designId !== designId)) {
    throw requestError_("INVALID_REQUEST", "This invitation is not authorized for RSVP submissions.");
  }
  const sheetName = event ? event.sheetName : SHEET_MAP[designId];
  if (!sheetName) throw requestError_("CONFIGURATION", "The RSVP response tab was not found.");
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(sheetName);
  if (!sheet) throw requestError_("CONFIGURATION", "The RSVP response tab was not found.");
  return sheet;
}

function getEventMap_() {
  const raw = PropertiesService.getScriptProperties().getProperty("RSVP_EVENT_MAP_JSON");
  if (!raw) return {};
  let eventMap;
  try {
    eventMap = JSON.parse(raw);
  } catch (error) {
    throw requestError_("CONFIGURATION", "The live RSVP event map is not valid JSON.");
  }
  if (!eventMap || typeof eventMap !== "object" || Array.isArray(eventMap)) {
    throw requestError_("CONFIGURATION", "The live RSVP event map is invalid.");
  }
  const usedTabs = {};
  Object.keys(eventMap).forEach(function (eventId) {
    const event = eventMap[eventId];
    const schema = event && RSVP_SCHEMAS[event.designId];
    const sheetName = event && typeof event.sheetName === "string" ? event.sheetName.trim() : "";
    const normalizedTab = sheetName.toLocaleLowerCase();
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(eventId) ||
        !schema || !sheetName || sheetName.length > 100 ||
        !Number.isInteger(event.maxGuests) || event.maxGuests < 1 || event.maxGuests > schema.maxGuests ||
        usedTabs[normalizedTab]) {
      throw requestError_("CONFIGURATION", "The live RSVP event map contains an invalid or shared tab mapping.");
    }
    usedTabs[normalizedTab] = true;
  });
  return eventMap;
}

function ensureHeaders_(sheet, designId) {
  const headers = RSVP_SCHEMAS[designId].headers;
  const lastRow = sheet.getLastRow();
  const lastColumn = sheet.getLastColumn();
  if (lastRow === 0 && lastColumn === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  } else if (lastRow < 1 || lastColumn < 1) {
    throw requestError_("CONFIGURATION", "The RSVP tab has data but no usable header row. Existing entries were left untouched.");
  }

  const actualHeaders = lastRow === 0 && lastColumn === 0
    ? headers
    : sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), headers.length)).getDisplayValues()[0]
      .map(function (header) { return String(header).trim(); });
  const columnFor = function (header) { return actualHeaders.indexOf(header) + 1; };
  const columns = {
    timestamp: columnFor("Timestamp"),
    fullName: columnFor("Full Name"),
    attendance: columnFor("Attendance"),
    submissionId: columnFor("Submission ID"),
    message: columnFor("Message"),
    guestCount: columnFor("Guest Count"),
  };
  const required = RSVP_SCHEMAS[designId].headers;
  if (required.some(function (header) { return columnFor(header) === 0; })) {
    throw requestError_("CONFIGURATION", "The RSVP tab headers do not match its design schema. Existing entries were left untouched.");
  }
  return columns;
}

function submissionExists_(sheet, column, submissionId) {
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  return sheet.getRange(2, column, lastRow - 1, 1).getDisplayValues()
    .some(function (row) { return row[0] === submissionId; });
}

function enforceRateLimit_(sourceIp) {
  const digest = bytesToHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sourceIp, Utilities.Charset.UTF_8));
  const cache = CacheService.getScriptCache();
  const key = "rsvp-hour:" + digest;
  const count = Number(cache.get(key) || 0);
  if (count >= RATE_LIMIT_COUNT) {
    throw requestError_("RATE_LIMITED", "Too many RSVP attempts were made from this connection. Please try again later.");
  }
  cache.put(key, String(count + 1), RATE_LIMIT_SECONDS);
}

function safeCellText_(value) {
  return /^[\s]*[=+\-@]/.test(value) ? "'" + value : value;
}

function requestError_(code, message) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function bytesToHex_(bytes) {
  return bytes.map(function (byte) { return ("0" + (byte & 255).toString(16)).slice(-2); }).join("");
}

function jsonResponse_(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(ContentService.MimeType.JSON);
}

