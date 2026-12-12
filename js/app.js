/* app.js — event wiring and startup. Loaded last. */
/* Verse pop-out version switchers */
document.querySelectorAll("[data-bible-ver]").forEach(btn => {
  btn.addEventListener("click", () => {
    const nextVer = BIBLE_SOURCES[btn.dataset.bibleVer] && BIBLE_SOURCES[btn.dataset.bibleVer].preference ? btn.dataset.bibleVer : "kjv";
    activeBibleVersion = nextVer;
    if (bibleLoadState[nextVer] === "error") bibleLoadState[nextVer] = "idle"; // allow retry
    try { localStorage.setItem(BIBLE_VER_STORAGE_KEY, nextVer); } catch (_) {}
    renderVersePopoutCard();
  });
});

document.getElementById("closeVersePopoutBtn").addEventListener("click", closeVersePopout);

/* Start fetching the Bible text as soon as someone hovers/focuses a Read Verse
   control, so it's usually ready by the time they click. */
["pointerover", "focusin", "touchstart"].forEach(evt => {
  document.addEventListener(evt, e => {
    const btn = e.target && e.target.closest && e.target.closest(".verse-pop-btn");
    if (btn) preloadForRef(btn.dataset.openVerse);
  }, { passive: true });
});

/* ---- Event delegation: one listener each instead of one per row/button ---- */
document.getElementById("sectionsContainer").addEventListener("click", e => {
  const pill = e.target.closest("[data-modal-idx]");
  if (pill) { openModal(parseInt(pill.dataset.modalIdx, 10), pill); return; }

  const readBtn = e.target.closest("[data-open-verse]");
  if (readBtn) { openVersePopout(readBtn.dataset.openVerse, readBtn.dataset.openInterlinear ? "int" : undefined); return; }

  const toggleBtn = e.target.closest(".note-toggle-btn");
  if (toggleBtn) {
    const row = toggleBtn.closest("tr.passage-row");
    const detailTr = row && row.nextElementSibling;
    if (!detailTr || !detailTr.classList.contains("detail-row")) return;
    const nowOpen = detailTr.classList.toggle("open");
    if (nowOpen) expandedKeys.add(row.dataset.passageKey); else expandedKeys.delete(row.dataset.passageKey);
    toggleBtn.textContent = nowOpen ? "Hide Notes" : toggleBtn.dataset.label;
  }
});

document.getElementById("tagPanelToggle").addEventListener("click", () => {
  setTagPanelOpen(document.getElementById("tagPanelToggle").getAttribute("aria-expanded") !== "true");
});

document.getElementById("tagPanel").addEventListener("click", e => {
  const chip = e.target.closest("[data-tag]");
  if (chip) toggleTagFilter(chip.dataset.tag);
});

document.getElementById("modalContent").addEventListener("click", e => {
  const tagBtn = e.target.closest("[data-tag]");
  if (tagBtn) { applyTagFromModal(tagBtn.dataset.tag); return; }
  const jump = e.target.closest("[data-jump-ref]");
  if (jump) { jumpToPassageKey(jump.getAttribute("data-jump-ref")); return; }
  const verse = e.target.closest("[data-open-verse]");
  if (verse) { e.preventDefault(); openVersePopout(verse.getAttribute("data-open-verse")); }
});

/* Mobile collapsible filter/jump controls */
const mobileToggleBtn = document.getElementById("mobileFilterToggleBtn");
const headerCollapsible = document.getElementById("headerCollapsible");

/* Re-open the collapsed search/jump controls on small screens. */
function expandMobileHeaderControls() {
  if (!headerCollapsible || window.innerWidth > 768) return;
  headerCollapsible.classList.remove("mobile-collapsed");
  if (mobileToggleBtn) {
    mobileToggleBtn.setAttribute("aria-expanded", "true");
    mobileToggleBtn.textContent = "Hide Controls ▴";
  }
  updateHeaderOffset();
}
if (mobileToggleBtn && headerCollapsible) {
  mobileToggleBtn.addEventListener("click", () => {
    const isCollapsed = headerCollapsible.classList.toggle("mobile-collapsed");
    mobileToggleBtn.setAttribute("aria-expanded", String(!isCollapsed));
    mobileToggleBtn.textContent = isCollapsed ? "Search & Jump ▾" : "Hide Controls ▴";
    updateHeaderOffset();
  });
}

window.addEventListener("scroll", () => {
  const currentY = window.scrollY || window.pageYOffset || 0;
  const header = document.getElementById("siteHeader");
  const floatingPill = document.getElementById("floatingNavPill");

  if (header) {
    header.classList.toggle("header-elevated", currentY > 12);
  }

  if (floatingPill) {
    floatingPill.classList.toggle("visible", currentY > 260);
  }

  if (Date.now() < programmaticScrollLockUntil) {
    lastScrollY = currentY;
    return;
  }

  const delta = currentY - lastScrollY;
  if (currentY <= 80) {
    showStickyHeader();
  } else if (delta > 14 && currentY > currentHeaderOffset + 40) {
    hideStickyHeader();
  } else if (delta < -10) {
    showStickyHeader();
  }

  lastScrollY = currentY;
}, { passive: true });

if ("ResizeObserver" in window) {
  const headerEl = document.getElementById("siteHeader");
  if (headerEl) {
    const ro = new ResizeObserver(() => {
      if (!headerEl.classList.contains("header-hidden")) {
        updateHeaderOffset();
      }
    });
    ro.observe(headerEl);
  }
}
window.addEventListener("resize", updateHeaderOffset, { passive: true });

document.getElementById("showHeaderBtn").addEventListener("click", () => {
  programmaticScrollLockUntil = Date.now() + 500;
  showStickyHeader();
  expandMobileHeaderControls();
});

document.getElementById("backToTopBtn").addEventListener("click", () => {
  programmaticScrollLockUntil = Date.now() + 850;
  showStickyHeader();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelectorAll(".chip-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setFilterState(btn.dataset.filter, document.getElementById("searchInput").value, { keepTags: true });
    renderTables();
  });
});

/* Debounced so fast typing renders once, not once per keystroke. */
document.getElementById("searchInput").addEventListener("input", e => {
  const value = e.target.value;
  clearTimeout(searchDebounceTimer);
  searchDebounceTimer = setTimeout(() => {
    searchTerm = value;
    renderTables();
  }, 140);
});

document.getElementById("resetFiltersBtn").addEventListener("click", resetFilters);

document.getElementById("expandAllBtn").addEventListener("click", function() {
  allNotesExpanded = !allNotesExpanded;
  if (!allNotesExpanded) expandedKeys.clear();
  this.textContent = allNotesExpanded ? "Collapse All Script Notes" : "Expand All Script Notes";
  renderTables();
});

document.getElementById("darkModeBtn").addEventListener("click", function() {
  const isDark = document.body.classList.toggle("dark-mode");
  this.setAttribute("aria-pressed", String(isDark));
  try { localStorage.setItem(THEME_STORAGE_KEY, String(isDark)); } catch (_) {}
});

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});

document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("prevModalBtn").addEventListener("click", () => openModal(modalPtr - 1));
document.getElementById("nextModalBtn").addEventListener("click", () => openModal(modalPtr + 1));

document.getElementById("detailModal").addEventListener("click", e => {
  if (e.target.id === "detailModal") closeModal();
});

document.addEventListener("keydown", e => {
  const modalOpen = document.getElementById("detailModal").classList.contains("open");
  const popoutOpen = document.getElementById("versePopoutCard").classList.contains("open");
  if (modalOpen) {
    if (e.key === "Escape") {
      if (popoutOpen) {
        closeVersePopout();
      } else {
        closeModal();
      }
    }
    if (e.key === "ArrowLeft") openModal(modalPtr - 1);
    if (e.key === "ArrowRight") openModal(modalPtr + 1);
    return;
  }

  if (popoutOpen && e.key === "Escape") {
    closeVersePopout();
    return;
  }

  const activeEl = document.activeElement;
  const searchInput = document.getElementById("searchInput");
  const isTypingInField = activeEl && (
    activeEl.tagName === "INPUT" ||
    activeEl.tagName === "TEXTAREA" ||
    activeEl.tagName === "SELECT" ||
    activeEl.isContentEditable
  );

  if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !isTypingInField) {
    e.preventDefault();
    showStickyHeader();
    expandMobileHeaderControls();
    if (searchInput) {
      searchInput.focus();
      searchInput.select();
    }
    return;
  }

  if (e.key === "Escape" && activeEl === searchInput) {
    if (searchInput.value) {
      clearTimeout(searchDebounceTimer);
      searchInput.value = "";
      searchTerm = "";
      renderTables();
    } else {
      searchInput.blur();
    }
  }
});

initTheme();
initBibleVersionPref();
renderDiagnostics();
updateHeaderStats();
buildJumpNav();
buildTagPanel();
renderTables();
updateHeaderOffset();
syncResetButtonState();
window.__upiBooted = true;
