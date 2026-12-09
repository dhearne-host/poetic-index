/* core.js — version, saved preferences, theme, text/HTML helpers. */
const APP_VERSION = "1.13.1";
/* Storage keys carry no version number so preferences survive upgrades.
   Legacy versioned keys are read once as a fallback. */
const THEME_STORAGE_KEY = "upi_dark_mode";
const BIBLE_VER_STORAGE_KEY = "upi_bible_version";
const LEGACY_THEME_KEYS = ["upi_dark_mode_v1_4"];
const LEGACY_BIBLE_VER_KEYS = ["upi_bible_version_v1_4_4"];
function readStoredPref(key, legacyKeys) {
  try {
    let v = localStorage.getItem(key);
    if (v === null) {
      for (const lk of legacyKeys) {
        v = localStorage.getItem(lk);
        if (v !== null) break;
      }
    }
    return v;
  } catch (_) { return null; }
}
document.title = `Unified Poetic Index (v${APP_VERSION})`;
(function setVersionLabel() {
  const el = document.getElementById("versionLabel");
  if (el) el.textContent = `(v${APP_VERSION} — Modular Data Engine)`;
})();

function initTheme() {
  let useDark = false;
  try {
    const saved = readStoredPref(THEME_STORAGE_KEY, LEGACY_THEME_KEYS);
    if (saved === "true" || saved === "false") {
      useDark = saved === "true";
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      useDark = true;
    }
  } catch (_) {}
  document.body.classList.toggle("dark-mode", useDark);
  const btn = document.getElementById("darkModeBtn");
  if (btn) btn.setAttribute("aria-pressed", String(useDark));
}

function normalizeSearchText(raw) {
  if (!raw || typeof raw !== "string") return "";
  const withoutTags = raw.replace(/<[^>]*>/g, " ");
  const decodedEntities = withoutTags
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
  const strippedMarks = typeof decodedEntities.normalize === "function"
    ? decodedEntities.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    : decodedEntities;
  return strippedMarks.replace(/\s+/g, " ").trim().toLowerCase();
}

function escapeAttr(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* Lookup of passages by key (cached; invalidated when a tranche registers). */
function getPassageMap() {
  const R = window.INDEX_REGISTRY;
  if (!R.passageMap) R.passageMap = new Map(R.passages.map(p => [p.key, p]));
  return R.passageMap;
}

/* Data fields may contain <strong> and <em> (and &amp; entities). Anything else
   that looks like a tag is neutralized, so one policy applies everywhere data
   is placed into the page. */
function richText(value) {
  return String(value == null ? "" : value).replace(/<(?!\/?(?:strong|em)>)/gi, "&lt;");
}
