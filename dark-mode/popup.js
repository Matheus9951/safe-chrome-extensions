// activeTab gives this popup the URL of the current tab only while it is open.
// "Always" mode asks Chrome for access to that one site, and only that site.
const CSS_FILE = "dark.css";
const $ = (id) => document.getElementById(id);

let tab = null;
let origin = null;

function scriptId(o) {
  return "dark:" + o;
}

async function isRegistered(o) {
  const list = await chrome.scripting.getRegisteredContentScripts({ ids: [scriptId(o)] });
  return list.length > 0;
}

async function showState() {
  if (!origin) {
    $("site").textContent = "Esta página não pode ser alterada.";
    ["now", "always", "forget", "light"].forEach((id) => ($(id).disabled = true));
    return;
  }
  $("site").textContent = origin;
  const always = await isRegistered(origin);
  $("status").textContent = always ? "Sempre escuro neste site" : "Site no modo normal";
  $("always").classList.toggle("hidden", always);
  $("forget").classList.toggle("hidden", !always);
}

async function darkenNow() {
  await chrome.scripting.insertCSS({ target: { tabId: tab.id }, files: [CSS_FILE] });
}

$("now").addEventListener("click", async () => {
  await darkenNow();
  $("status").textContent = "Escuro só nesta aba, até recarregar";
});

$("always").addEventListener("click", () => {
  // permissions.request must run straight from the click, before any other await.
  chrome.permissions.request({ origins: [origin + "/*"] }, async (granted) => {
    if (!granted) {
      $("status").textContent = "Permissão negada. Nada mudou.";
      return;
    }
    await chrome.scripting.registerContentScripts([{
      id: scriptId(origin),
      matches: [origin + "/*"],
      css: [CSS_FILE],
      runAt: "document_start",
      persistAcrossSessions: true
    }]);
    await darkenNow();
    await showState();
  });
});

$("forget").addEventListener("click", async () => {
  await chrome.scripting.unregisterContentScripts({ ids: [scriptId(origin)] });
  await chrome.permissions.remove({ origins: [origin + "/*"] });
  await chrome.scripting.removeCSS({ target: { tabId: tab.id }, files: [CSS_FILE] }).catch(() => {});
  await showState();
});

$("light").addEventListener("click", async () => {
  await chrome.scripting.removeCSS({ target: { tabId: tab.id }, files: [CSS_FILE] }).catch(() => {});
  $("status").textContent = "Clareado até recarregar";
});

(async () => {
  [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try {
    const url = new URL(tab.url);
    if (url.protocol === "http:" || url.protocol === "https:") origin = url.origin;
  } catch {
    origin = null;
  }
  await showState();
})();
