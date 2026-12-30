/**
 * Pulse — web-app backend (SKELETON)
 * ------------------------------------------------------------------
 * Shows the structure and patterns of the production backend.
 * Business rules, data sources and the real implementation are private.
 * This file is not meant to run as-is.
 */

const CACHE_MIN = 10;                       // role + data cache (minutes)

/** Entry point: serve the single-page app. */
function doGet() {
  return HtmlService.createTemplateFromFile('Index').evaluate()
    .setTitle('Pulse')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Who is signed in, and what may they see?  (allow-list in a control sheet) */
function user_() {
  const email = Session.getActiveUser().getEmail().toLowerCase();
  const u = rolesMap_()[email];             // { name, role, zones[], regions[], raw }
  if (!u || !u.active) throw new Error('ACCESS_REQUEST');   // UI shows "Request access"
  return u;
}

function rolesMap_() {
  // cached read of the Roles sheet -> { email: {...} }
  // ... private implementation
}

/** First call of the app: everything the home page needs, already filtered. */
function getBoot() {
  const u = user_();
  log_(u, 'open', '');
  return {
    me: { name: u.name, role: u.role },
    cards: cardsFor_(u),                    // which pages this role gets
    vitals: vitalsFor_(u),                  // health score + smart actions
    index: searchIndexFor_(u)               // search / Ask index (only allowed rows)
  };
}

/** Pattern used by every data endpoint: read hub JSON -> filter by role -> log -> return. */
function getReport(key) {
  const u = user_();
  const data = hubJson_('hub_' + key + '.json');
  const out = seesAll_(u) ? data : filterRows_(data, u);    // server-side row filter
  log_(u, 'report', key);
  return out;
}

/** Cached JSON read from the data-hub folder. */
function hubJson_(name) {
  // CacheService (chunked) -> Drive file -> JSON.parse
  // ... private implementation
}

function seesAll_(u) { return ['Admin', 'Leadership'].indexOf(u.role) >= 0; }

function filterRows_(data, u) {
  // keep only rows whose zone / region belongs to the user
  // ... private implementation
}

/** Mail a snapshot of the current page (organisation domain only, max 15). */
function mailSnapshot(pngDataUrl, title, to, note) {
  // validate recipients -> build PNG blob -> MailApp.sendEmail -> log
  // ... private implementation
}

/** Every action is logged for audit and usage insights. */
function log_(u, action, detail) {
  // append [time, email, role, action, detail] to Usage_Log
  // ... private implementation
}
