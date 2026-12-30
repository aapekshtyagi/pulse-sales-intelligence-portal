/**
 * Pulse — offline-first pattern (SIMPLIFIED EXAMPLE)
 * Every server read goes through call(); successful answers are saved to
 * IndexedDB when offline mode is on, and served from there when the network fails.
 */
const OFF = { on: localStorage.getItem('pulse_off') === '1' };

function db() {
  return new Promise((ok, bad) => {
    const r = indexedDB.open('pulse_offline', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('c');
    r.onsuccess = () => ok(r.result);
    r.onerror = () => bad(r.error);
  });
}
async function put(key, val) {
  const t = (await db()).transaction('c', 'readwrite');
  t.objectStore('c').put({ val, at: Date.now() }, key);
}
async function get(key) {
  const t = (await db()).transaction('c');
  return new Promise(ok => { const r = t.objectStore('c').get(key); r.onsuccess = () => ok(r.result); });
}

/** One wrapper for every backend function. */
async function call(fn, ...args) {
  const key = fn + JSON.stringify(args);
  try {
    const val = await rawCall(fn, ...args);          // google.script.run, promisified
    if (OFF.on) put(key, val);
    return val;
  } catch (e) {
    const saved = OFF.on && await get(key);
    if (saved) { showOfflineBar(saved.at); return saved.val; }
    throw e;
  }
}
