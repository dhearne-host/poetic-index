/* render.js — page state, header behaviour, jump navigation, diagnostics,
   filters and the main passage tables. */
let activeFilter = "all";
let activeTags = new Set();      // poetics tags; a passage must have ALL of them
let searchTerm = "";
let allNotesExpanded = false;
const expandedKeys = new Set();
let modalQueue = [];
let modalPtr = 0;
let lastModalTrigger = null;
let sectionObserver = null;
let currentHeaderOffset = 165;
let lastScrollY = 0;
let programmaticScrollLockUntil = 0;
let searchDebounceTimer = null;

function updateHeaderOffset() {
  const header = document.getElementById("siteHeader");
  if (!header) return;
  const h = header.offsetHeight || 64;
  currentHeaderOffset = Math.max(64, h + 12);
  document.documentElement.style.setProperty("--header-offset", `${currentHeaderOffset}px`);
  observeVisibleSections();
}

function showStickyHeader() {
  const header = document.getElementById("siteHeader");
  if (header) header.classList.remove("header-hidden");
  updateHeaderOffset();
}

function hideStickyHeader() {
  const header = document.getElementById("siteHeader");
  const searchInput = document.getElementById("searchInput");
  if (!header) return;
  if (document.activeElement === searchInput) return;
  header.classList.add("header-hidden");
  document.documentElement.style.setProperty("--header-offset", "16px");
}

function corpusMeta(corpus) {
  if (corpus === "hb") return { label: "HB", cls: "c-hb" };
  if (corpus === "dc") return { label: "DC", cls: "c-dc" };
  if (corpus === "pse") return { label: "PSE", cls: "c-pse" };
  if (corpus === "nta") return { label: "NTA", cls: "c-nta" };
  if (corpus === "bom") return { label: "LDS", cls: "c-bom" };
  return { label: "NT", cls: "c-nt" };
}

function hasParallelsOrAllusions(key, parallels, allusions) {
  const par = parallels[key];
  const allu = allusions[key];
  const hasPar = Array.isArray(par) && par.length > 0;
  const hasAllu = Array.isArray(allu) && allu.length > 0;
  return hasPar || hasAllu;
}

function hasStudyNote(key, studyNotes) {
  const sn = studyNotes[key];
  if (!sn) return false;
  if (typeof sn === "string") return sn.trim().length > 0;
  if (Array.isArray(sn)) return sn.length > 0;
  if (typeof sn === "object") {
    return Boolean(sn.title || sn.summary || (Array.isArray(sn.sections) && sn.sections.length > 0));
  }
  return false;
}

/* Catches silent data problems (e.g. a passage whose category doesn't exist
   would otherwise just vanish from the page). */
function collectRegistryWarnings() {
  const R = window.INDEX_REGISTRY;
  const warnings = [];
  const catIds = new Set(R.categories.map(c => c.id));
  const hidden = R.passages.filter(p => !catIds.has(p.categoryId));
  if (hidden.length) {
    const ids = [...new Set(hidden.map(p => p.categoryId))].join(", ");
    warnings.push(`${hidden.length} passage(s) use undefined category id(s) [${ids}] and are hidden.`);
  }
  (R.dataWarnings || []).forEach(w => warnings.push(w));
  if (Object.keys(R.tags).length) {
    const unknown = new Set();
    Object.values(R.poetics).forEach(p => (Array.isArray(p.tags) ? p.tags : []).forEach(t => { if (!R.tags[t]) unknown.add(t); }));
    if (unknown.size) warnings.push(`Tag(s) missing from data/tags.js: ${[...unknown].join(", ")}.`);
  }
  const keys = new Set(R.passages.map(p => p.key));
  ["verseNotes", "poetics", "chiasms", "parallels", "allusions", "studyNotes"].forEach(sec => {
    const orphans = Object.keys(R[sec] || {}).filter(k => !keys.has(k));
    if (orphans.length) warnings.push(`${sec} has ${orphans.length} entr${orphans.length === 1 ? "y" : "ies"} with no matching passage (${orphans.slice(0, 3).join("; ")}${orphans.length > 3 ? "…" : ""}).`);
  });
  return warnings;
}

function renderDiagnostics() {
  const banner = document.getElementById("diagnosticBanner");
  const errors = window.INDEX_REGISTRY.loadErrors || [];
  if (!banner) return;
  const warnings = collectRegistryWarnings();
  if (!errors.length && !warnings.length) {
    banner.classList.remove("visible");
    banner.textContent = "";
    return;
  }
  const parts = [];
  if (errors.length) parts.push(`Could not load ${errors.join(", ")}. Other loaded modules remain active.`);
  warnings.forEach(w => parts.push(w));
  banner.textContent = `Data notice: ${parts.join(" ")}`;
  banner.classList.add("visible");
}

function updateHeaderStats() {
  const { passages, poetics, chiasms, parallels, allusions, studyNotes, tranches } = window.INDEX_REGISTRY;
  const hasBom = passages.some(p => p.corpus === "bom");
  const bomChip = document.getElementById("bomChip");
  if (bomChip) bomChip.style.display = hasBom ? "" : "none";

  const intertextCount = passages.filter(p => hasParallelsOrAllusions(p.key, parallels, allusions)).length;
  const studyCount = passages.filter(p => hasStudyNote(p.key, studyNotes)).length;

  const sub = document.getElementById("dynamicSubtitle");
  const trancheStr = tranches.length ? ` · Modules: ${tranches.join(", ")}` : "";
  const extraBits = [];
  if (intertextCount) extraBits.push(`${intertextCount} Parallels & Allusions`);
  if (studyCount) extraBits.push(`${studyCount} Study Notes`);
  const extraStr = extraBits.length ? ` · ${extraBits.join(" · ")}` : "";

  sub.textContent = `${passages.length} Passages · ${Object.keys(poetics).length} Wordplay & Sound Notes · ${Object.keys(chiasms).length} Chiasm Maps${extraStr}${trancheStr}`;
}

function setActiveJumpButton(targetId) {
  document.querySelectorAll(".jump-btn").forEach(btn => {
    btn.classList.toggle("active-jump", btn.dataset.target === targetId);
  });
}

function scrollToTargetElement(targetEl) {
  if (!targetEl) return;
  const rect = targetEl.getBoundingClientRect();
  const targetTop = rect.top + window.scrollY;
  const scrollingDown = targetTop > window.scrollY + 24;

  programmaticScrollLockUntil = Date.now() + 850;

  if (scrollingDown && window.scrollY > 40) {
    hideStickyHeader();
    window.scrollTo({ top: Math.max(0, targetTop - 16), behavior: "smooth" });
  } else {
    showStickyHeader();
    const offset = currentHeaderOffset;
    window.scrollTo({ top: Math.max(0, targetTop - offset), behavior: "smooth" });
  }
}

/* Category numbers are generated from display order (categories that have
   at least one passage), so data files never hard-code "Category N". */
function getCategoryNumbers() {
  const nums = new Map();
  let n = 0;
  window.INDEX_REGISTRY.categories.forEach(cat => {
    if (window.INDEX_REGISTRY.passages.some(p => p.categoryId === cat.id)) nums.set(cat.id, ++n);
  });
  return nums;
}
function stripCategoryPrefix(title) {
  return String(title || "").replace(/^\s*Category\s+\d+\s*[—–-]\s*/i, "");
}

function buildJumpNav() {
  const nav = document.getElementById("jumpNav");
  nav.innerHTML = '<span class="jump-label">Jump to:</span>';
  const catNums = getCategoryNumbers();
  window.INDEX_REGISTRY.categories.forEach(cat => {
    if (!catNums.has(cat.id)) return;
    const visibleCatIdx = catNums.get(cat.id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "jump-btn" + (visibleCatIdx === 1 ? " active-jump" : "");
    btn.dataset.target = cat.id;
    btn.textContent = `${visibleCatIdx}. ${cat.label}`;
    btn.addEventListener("click", () => {
      setActiveJumpButton(cat.id);
      const targetEl = document.getElementById(cat.id);
      scrollToTargetElement(targetEl);
    });
    nav.appendChild(btn);
  });
}

function observeVisibleSections() {
  if (sectionObserver) {
    sectionObserver.disconnect();
    sectionObserver = null;
  }
  if (!("IntersectionObserver" in window)) return;
  const sections = Array.from(document.querySelectorAll("section.cat-section"));
  if (!sections.length) return;

  const topMargin = Math.min(currentHeaderOffset, 220);
  sectionObserver = new IntersectionObserver(entries => {
    const visible = entries
      .filter(e => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible.length) {
      setActiveJumpButton(visible[0].target.id);
    }
  }, { rootMargin: `-${topMargin}px 0px -65% 0px`, threshold: 0 });

  sections.forEach(sec => sectionObserver.observe(sec));
}

function hasActiveFilters() {
  return activeFilter !== "all" || activeTags.size > 0 || searchTerm.trim().length > 0;
}

function updateMatchCountBadge(matchedCount, totalCount) {
  const badge = document.getElementById("matchCountBadge");
  if (!badge) return;
  const isFiltered = hasActiveFilters();
  badge.classList.toggle("has-filter", isFiltered);
  badge.textContent = isFiltered
    ? `Showing ${matchedCount} of ${totalCount}`
    : `${totalCount} passages`;
}

function syncResetButtonState() {
  const resetBtn = document.getElementById("resetFiltersBtn");
  if (!resetBtn) return;
  const hasActiveFilter = hasActiveFilters();
  resetBtn.classList.toggle("active-jump", hasActiveFilter);
  resetBtn.setAttribute("aria-disabled", String(!hasActiveFilter));
}

/* ---- Tag filter ---------------------------------------------------------- */
const TAG_GROUPS = [
  ["device", "Poetic devices"],
  ["form", "Forms"],
  ["topic", "Themes"],
  ["source", "Sources"],
  ["other", "Other"]
];

function tagInfo(id) {
  const t = window.INDEX_REGISTRY.tags[id];
  return t
    ? { label: t.label || id, kind: t.kind || "other", desc: t.desc || "" }
    : { label: id, kind: "other", desc: "" };
}

function buildTagPanel() {
  const panel = document.getElementById("tagPanel");
  if (!panel) return;
  const counts = new Map();
  Object.values(window.INDEX_REGISTRY.poetics).forEach(p => {
    (Array.isArray(p.tags) ? p.tags : []).forEach(t => counts.set(t, (counts.get(t) || 0) + 1));
  });
  const groups = {};
  counts.forEach((n, id) => {
    const info = tagInfo(id);
    (groups[info.kind] = groups[info.kind] || []).push({ id, n, info });
  });
  const html = TAG_GROUPS.filter(([kind]) => groups[kind] && groups[kind].length).map(([kind, label]) => {
    const items = groups[kind].sort((a, b) => b.n - a.n || a.info.label.localeCompare(b.info.label));
    const chips = items.map(({ id, n, info }) =>
      `<button type="button" class="tag-chip" data-tag="${escapeAttr(id)}" aria-pressed="false" title="${escapeAttr(info.desc || info.label)}">${escapeAttr(info.label)} <span class="tag-count">${n}</span></button>`
    ).join("");
    return `<div class="tag-group"><span class="tag-group-label">${label}</span>${chips}</div>`;
  }).join("");
  panel.innerHTML = html || '<span class="subtitle">No tags in the data.</span>';
  syncTagUi();
}

function syncTagUi() {
  document.querySelectorAll("#tagPanel .tag-chip").forEach(b => {
    const on = activeTags.has(b.dataset.tag);
    b.classList.toggle("active", on);
    b.setAttribute("aria-pressed", String(on));
  });
  const btn = document.getElementById("tagPanelToggle");
  if (btn) {
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.textContent = `Tags${activeTags.size ? ` (${activeTags.size})` : ""} ${open ? "▴" : "▾"}`;
    btn.classList.toggle("active-jump", activeTags.size > 0);
  }
}

function setTagPanelOpen(open) {
  const btn = document.getElementById("tagPanelToggle");
  const panel = document.getElementById("tagPanel");
  if (!btn || !panel) return;
  btn.setAttribute("aria-expanded", String(open));
  panel.hidden = !open;
  syncTagUi();
  updateHeaderOffset();
}

function toggleTagFilter(tag) {
  if (activeTags.has(tag)) activeTags.delete(tag); else activeTags.add(tag);
  syncTagUi();
  renderTables();
}

/* Used by the tag buttons inside the poetics modal. */
function applyTagFromModal(tag) {
  activeTags.add(tag);
  closeModal();
  setTagPanelOpen(true);
  renderTables();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* Single place that changes the active chip + search text. */
function setFilterState(filter, term, opts) {
  clearTimeout(searchDebounceTimer);
  activeFilter = filter;
  searchTerm = term;
  if (!(opts && opts.keepTags)) activeTags.clear();
  syncTagUi();
  const input = document.getElementById("searchInput");
  if (input) input.value = term;
  document.querySelectorAll(".chip-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.filter === filter);
  });
}

function resetFilters() {
  setFilterState("all", "");
  renderTables();
  syncResetButtonState();
}

function jumpToPassageKey(targetKey) {
  if (!targetKey) return;
  const existsInIndex = getPassageMap().has(targetKey);
  if (!existsInIndex) return;

  closeModal();

  let rowEl = document.querySelector(`tr.passage-row[data-passage-key="${CSS.escape(targetKey)}"]`);
  if (!rowEl) {
    setFilterState("all", "");
    renderTables();
    syncResetButtonState();
    rowEl = document.querySelector(`tr.passage-row[data-passage-key="${CSS.escape(targetKey)}"]`);
  }

  if (rowEl) {
    document.querySelectorAll("tr.passage-row.highlighted-jump").forEach(el => {
      el.classList.remove("highlighted-jump");
    });
    rowEl.classList.add("highlighted-jump");
    showStickyHeader();
    programmaticScrollLockUntil = Date.now() + 850;
    rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => rowEl.classList.remove("highlighted-jump"), 2400);
  }
}

/* Adds a pill that opens the modal; clicks are handled by delegation. */
function addModalPill(parent, cls, label, type, key) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "trigger-pill " + cls;
  btn.textContent = label;
  btn.dataset.modalIdx = String(modalQueue.length);
  modalQueue.push({ type, key });
  parent.appendChild(btn);
}

function renderTables() {
  const container = document.getElementById("sectionsContainer");
  container.innerHTML = "";
  modalQueue = [];
  const { categories, passages, verseNotes, poetics, chiasms, parallels, allusions, studyNotes } = window.INDEX_REGISTRY;
  const catNums = getCategoryNumbers();
  const q = normalizeSearchText(searchTerm);
  let totalVisible = 0;

  categories.forEach(cat => {
    const catRows = passages.filter(p => p.categoryId === cat.id);
    const matchedRows = catRows.filter(r => rowMatches(r, q));
    const jumpBtn = document.querySelector(`.jump-btn[data-target="${cat.id}"]`);
    if (matchedRows.length === 0) {
      if (jumpBtn) jumpBtn.style.display = "none";
      return;
    }
    if (jumpBtn) jumpBtn.style.display = "";
    totalVisible += matchedRows.length;

    const sec = document.createElement("section");
    sec.className = "cat-section";
    sec.id = cat.id;

    const head = document.createElement("div");
    head.className = "cat-head";
    const h2 = document.createElement("h2");
    h2.textContent = `Category ${catNums.get(cat.id)} — ${stripCategoryPrefix(cat.title)}`;
    const cnt = document.createElement("span");
    cnt.className = "cat-count";
    cnt.textContent = `${matchedRows.length} ${matchedRows.length === 1 ? "passage" : "passages"}`;
    head.appendChild(h2);
    head.appendChild(cnt);
    sec.appendChild(head);

    const desc = document.createElement("p");
    desc.className = "cat-desc";
    desc.textContent = cat.desc;
    sec.appendChild(desc);

    const scrollWrap = document.createElement("div");
    scrollWrap.className = "table-scroll";

    const table = document.createElement("table");
    table.className = "ref-table";
    table.innerHTML = `
      <colgroup><col class="col-passage"><col class="col-notes"><col class="col-script"><col class="col-links"></colgroup>
      <thead>
        <tr>
          <th>Passage &amp; Title</th>
          <th>Corpus &amp; Notes</th>
          <th>Script &amp; Meter</th>
          <th>Study &amp; Interlinear</th>
        </tr>
      </thead>
    `;

    const tbody = document.createElement("tbody");

    matchedRows.forEach(row => {
      const tr = document.createElement("tr");
      tr.className = "passage-row";
      tr.dataset.passageKey = row.key;

      const td1 = document.createElement("td");
      td1.innerHTML = `<span class="passage-key-text">${richText(row.key)}</span><span class="passage-title-text">${richText(row.title || "")}</span>`;
      tr.appendChild(td1);

      const td2 = document.createElement("td");
      const pills = document.createElement("div");
      pills.className = "pill-group";
      const cm = corpusMeta(row.corpus);
      const cSpan = document.createElement("span");
      cSpan.className = `corpus-pill ${cm.cls}`;
      cSpan.textContent = cm.label;
      pills.appendChild(cSpan);

      if (poetics[row.key]) addModalPill(pills, "t-poetics", "Wordplay & Sound", "poetics", row.key);
      if (chiasms[row.key]) addModalPill(pills, "t-chiasm", "Chiasm", "chiasm", row.key);
      if (hasParallelsOrAllusions(row.key, parallels, allusions)) addModalPill(pills, "t-intertext", "Parallels & Allusions", "intertext", row.key);
      if (hasStudyNote(row.key, studyNotes)) addModalPill(pills, "t-studynote", "Study Note", "studyNote", row.key);

      td2.appendChild(pills);
      tr.appendChild(td2);

      const td3 = document.createElement("td");
      const vn = verseNotes[row.key];
      let detailTr = null;
      if (vn) {
        const isRowOpen = allNotesExpanded || expandedKeys.has(row.key);
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "note-toggle-btn";
        const btnLabel = vn.script ? "Script & Meter" : "Literary & Meter";
        toggleBtn.textContent = isRowOpen ? "Hide Notes" : btnLabel;

        detailTr = document.createElement("tr");
        detailTr.className = "detail-row" + (isRowOpen ? " open" : "");
        const detailTd = document.createElement("td");
        detailTd.colSpan = 4;
        const scriptHtml = vn.script ? `<div class="script-line" dir="${vn.dir || "ltr"}">${richText(vn.script)}</div>` : "";
        const translitHtml = vn.translit ? `<div><strong>Transliteration:</strong> <em>${richText(vn.translit)}</em></div>` : "";
        const meterHtml = vn.meter ? `<div><strong>Form &amp; Prosody:</strong> ${richText(vn.meter)}</div>` : "";
        detailTd.innerHTML = `<div class="detail-box">${scriptHtml}${translitHtml}${meterHtml}</div>`;
        detailTr.appendChild(detailTd);

        toggleBtn.dataset.label = btnLabel;   // click handled by delegation (see app.js)
        td3.appendChild(toggleBtn);
      } else {
        td3.innerHTML = `<span class="subtitle">—</span>`;
      }
      tr.appendChild(td3);

      const td4 = document.createElement("td");
      const linkBox = document.createElement("div");
      linkBox.className = "links-cell";

      if (parseScriptureReference(row.key)) {
        const readBtn = document.createElement("button");
        readBtn.type = "button";
        readBtn.className = "verse-pop-btn";
        readBtn.textContent = "Read Verse";
        readBtn.title = `Read ${row.key} in Verse Pop-Out (KJV / BSB)`;
        readBtn.dataset.openVerse = row.key;   // click handled by delegation (see app.js)
        linkBox.appendChild(readBtn);
      }

      const resolved = resolveLinks(row);
      resolved.forEach(l => {
        if (l.action === "interlinear") {                       // opens the verse reader on the interlinear
          const ib = document.createElement("button");
          ib.type = "button";
          ib.className = "verse-pop-btn";
          ib.textContent = l.label;
          ib.title = `Read ${l.ref} as an interlinear (original text, transliteration, English)`;
          ib.dataset.openVerse = l.ref;
          ib.dataset.openInterlinear = "1";
          linkBox.appendChild(ib);
          return;
        }
        const a = document.createElement("a");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = l.label;
        linkBox.appendChild(a);
      });

      if (!linkBox.children.length) {
        linkBox.innerHTML = `<span class="subtitle">—</span>`;
      }
      td4.appendChild(linkBox);
      tr.appendChild(td4);

      tbody.appendChild(tr);
      if (detailTr) tbody.appendChild(detailTr);
    });

    table.appendChild(tbody);
    scrollWrap.appendChild(table);
    sec.appendChild(scrollWrap);
    container.appendChild(sec);
  });

  if (totalVisible === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div>No passages match the current filter or search term.</div>
        <button class="ctrl-btn" id="clearEmptyBtn" type="button">Reset Filters</button>
      </div>
    `;
    const clearBtn = document.getElementById("clearEmptyBtn");
    if (clearBtn) clearBtn.addEventListener("click", resetFilters);
  }

  updateMatchCountBadge(totalVisible, passages.length);
  updateHeaderOffset();
  syncResetButtonState();
}
