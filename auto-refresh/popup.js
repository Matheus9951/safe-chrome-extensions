const PREFIX = "reload:";
const MIN_MINUTES = 0.5; // Chrome does not fire alarms more often than every 30 seconds.

const $ = (id) => document.getElementById(id);

let tabId = null;
let countdown = null;

async function currentTabId() {
  // Without the "tabs" permission this returns only the id, never the URL or title.
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab ? tab.id : null;
}

function formatMinutes(min) {
  return min < 1 ? `${Math.round(min * 60)} segundos` : `${min} minuto(s)`;
}

function formatLeft(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(s % 60).padStart(2, "0");
  return h > 0 ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}

async function draw() {
  const alarm = await chrome.alarms.get(PREFIX + tabId);
  if (alarm) {
    $("status").textContent = `Ligado: a cada ${formatMinutes(alarm.periodInMinutes)}`;
    $("countdown").textContent = formatLeft(alarm.scheduledTime - Date.now());
    $("countdown").classList.remove("hidden");
  } else {
    $("status").textContent = "Desligado nesta aba";
    $("countdown").classList.add("hidden");
  }
}

function startCountdown() {
  if (countdown === null) countdown = setInterval(draw, 250);
  draw();
}

function wakeBackground() {
  // The background updates the icon badge; this wakes it if it was asleep.
  chrome.runtime.sendMessage({ type: "tick" }).catch(() => {});
}

function chosenMinutes() {
  const value = $("interval").value === "custom" ? $("custom").value : $("interval").value;
  const min = Number(String(value).replace(",", "."));
  return Number.isFinite(min) && min >= MIN_MINUTES ? min : null;
}

$("interval").addEventListener("change", () => {
  $("custom").classList.toggle("hidden", $("interval").value !== "custom");
});

$("start").addEventListener("click", async () => {
  const min = chosenMinutes();
  if (tabId === null) return;
  if (min === null) {
    $("status").textContent = "Use no mínimo 0,5 minuto.";
    return;
  }
  await chrome.alarms.create(PREFIX + tabId, { delayInMinutes: min, periodInMinutes: min });
  wakeBackground();
  draw();
});

$("stop").addEventListener("click", async () => {
  if (tabId === null) return;
  await chrome.alarms.clear(PREFIX + tabId);
  await chrome.action.setBadgeText({ tabId, text: "" });
  wakeBackground();
  draw();
});

currentTabId().then((id) => {
  tabId = id;
  if (tabId !== null) startCountdown();
});
