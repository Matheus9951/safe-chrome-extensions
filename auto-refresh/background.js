// Each active tab has one alarm named "reload:<tabId>".
// Alarms survive service worker restarts, so no other storage is needed.
const PREFIX = "reload:";
const BADGE_COLOR = "#2e7d32";

let ticker = null;

function tabIdFromAlarm(name) {
  if (!name.startsWith(PREFIX)) return null;
  const id = Number(name.slice(PREFIX.length));
  return Number.isInteger(id) ? id : null;
}

// The badge holds about 4 characters: "45s", "4:59", "12m".
function badgeText(msLeft) {
  const s = Math.max(0, Math.ceil(msLeft / 1000));
  if (s < 60) return `${s}s`;
  if (s < 600) return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return `${Math.round(s / 60)}m`;
}

async function setBadge(tabId, text) {
  try {
    await chrome.action.setBadgeText({ tabId, text });
    if (text) await chrome.action.setBadgeBackgroundColor({ tabId, color: BADGE_COLOR });
  } catch {
    // The tab may be gone already.
  }
}

// Update every tab badge once. Stop the loop when no timer is left.
async function tick() {
  const alarms = (await chrome.alarms.getAll()).filter((a) => a.name.startsWith(PREFIX));
  const now = Date.now();
  for (const alarm of alarms) {
    const tabId = tabIdFromAlarm(alarm.name);
    if (tabId !== null) await setBadge(tabId, badgeText(alarm.scheduledTime - now));
  }
  if (alarms.length === 0) stopTicker();
}

function startTicker() {
  if (ticker === null) ticker = setInterval(tick, 1000);
  tick();
}

function stopTicker() {
  if (ticker !== null) clearInterval(ticker);
  ticker = null;
}

chrome.alarms.onAlarm.addListener(async (alarm) => {
  const tabId = tabIdFromAlarm(alarm.name);
  if (tabId === null) return;
  try {
    await chrome.tabs.reload(tabId);
  } catch {
    // The tab was closed: stop its timer.
    await chrome.alarms.clear(alarm.name);
  }
  startTicker();
});

// A reload clears the per-tab badge, so draw it again right away.
chrome.tabs.onUpdated.addListener((tabId, info) => {
  if (info.status === "loading" || info.status === "complete") startTicker();
});

chrome.tabs.onRemoved.addListener((tabId) => {
  chrome.alarms.clear(PREFIX + tabId);
});

// The popup sends this after it starts or stops a timer.
chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  if (msg && msg.type === "tick") {
    startTicker();
    reply({ ok: true });
  }
});

// The service worker may have slept: resume the countdown when it wakes.
startTicker();
