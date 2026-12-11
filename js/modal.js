/* modal.js — verse auto-linking, parallels/allusions/study-note rendering,
   and the detail modal. Clicks inside the modal are handled by delegation
   in app.js. */
/* Turn standalone verse references inside modal text into clickable Verse Pop-Out triggers */
function linkifyVersesInElement(containerEl) {
  if (!containerEl) return;

  const verseRegex = VERSE_LINK_REGEX;   // built from BOOKS (books.js); lastIndex is reset below

  const walker = document.createTreeWalker(containerEl, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest("button, a, .ref-badge-text, .verse-pop-btn")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const textNodes = [];
  let cur;
  while ((cur = walker.nextNode())) {
    textNodes.push(cur);
  }

  textNodes.forEach(node => {
    const str = node.nodeValue;
    verseRegex.lastIndex = 0;
    if (!verseRegex.test(str)) return;
    verseRegex.lastIndex = 0;

    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let match;

    while ((match = verseRegex.exec(str)) !== null) {
      const matchedText = match[0];
      const start = match.index;
      // Leave references we cannot read (e.g. "4 Ezra 11") as plain text instead of a dead button.
      if (!parseScriptureReference(matchedText)) continue;
      if (start > lastIdx) {
        frag.appendChild(document.createTextNode(str.slice(lastIdx, start)));
      }
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "verse-pop-btn verse-only";
      btn.setAttribute("data-open-verse", matchedText);
      btn.title = `Open ${matchedText} in the verse pop-out`;
      btn.textContent = matchedText;
      frag.appendChild(btn);

      lastIdx = start + matchedText.length;
    }

    if (lastIdx < str.length) {
      frag.appendChild(document.createTextNode(str.slice(lastIdx)));
    }

    node.parentNode.replaceChild(frag, node);
  });
}

function normalizeIntertextEntry(entry, defaultTypeLabel) {
  if (!entry) return null;
  if (typeof entry === "object") {
    return Object.assign({ label: defaultTypeLabel }, entry);
  }

  const str = String(entry).trim();
  const colonIdx = str.indexOf(":");
  if (colonIdx > 0) {
    const prefix = str.slice(0, colonIdx).trim();
    const afterColon = str.slice(colonIdx + 1).trim();
    const refEndMatch = prefix.match(/^(.*?\d)(?:\s*[-–—]\s*\d+)?$/);
    if (refEndMatch) {
      const verseAfterColonMatch = afterColon.match(/^(\d+(?:\s*[-–—]\s*\d+)?)\s*[:\-–—]?\s*(.*)$/);
      if (verseAfterColonMatch && /^\d+$/.test(prefix.split(/\s+/).pop())) {
        return {
          ref: `${prefix}:${verseAfterColonMatch[1]}`,
          label: defaultTypeLabel,
          note: verseAfterColonMatch[2].trim()
        };
      }
      return {
        ref: prefix,
        label: defaultTypeLabel,
        note: afterColon
      };
    }
  }

  return { ref: str, label: defaultTypeLabel, note: "" };
}

/* Splits "Psalm 29:5-6 & 68:8" style strings into individually readable refs.
   Separators: ; / & "and", and a comma that is followed by another book name.
   A part with no book inherits the previous one ("68:8" -> "Psalm 68:8"); a bare
   number is taken as a verse in the previous chapter ("Daniel 7:9-14 & 27"). */
/* Book names that contain the separators "&" or "and" (D&C, Doctrine and Covenants,
   Bel and the Dragon) must survive splitting. Built from the BOOKS table. */
const PROTECTED_BOOK_RE = new RegExp(
  "\\b(?:D\\s*&\\s*C|" +
  BOOKS.map(b => b.n).filter(n => / and /.test(n)).map(n => n.replace(/ /g, "\\s+")).join("|") +
  ")\\b", "gi");

function splitScriptureRefs(refText) {
  if (!refText || typeof refText !== "string") return [];
  const guarded = refText.replace(PROTECTED_BOOK_RE, name => name.replace(/ (and) /gi, "_$1_").replace(/&/g, "\u0002"));
  const raw = guarded
    .split(/\s*(?:;|\/|\band\b|&|,\s+(?=[1-4]?\s?[A-Za-z]))\s*/i)
    .map(part => part.trim().replace(/_(and)_/gi, " $1 ").replace(/\u0002/g, "&"))
    .filter(Boolean);

  let lastBook = null;
  let lastChapter = null;
  let lastWasChapterLevel = false;   // previous part named chapters only ("1 Enoch 45-57")
  return raw.map(part => {
    const withBook = part.match(/^((?:[1-4]\s)?[A-Za-z][A-Za-z .'’—–&-]*?)\s+(\d+)(?::\d+)?/);
    if (withBook) {
      lastBook = withBook[1];
      lastChapter = /^\S.*?\s\d+:\d+/.test(part) ? withBook[2] : null;
      lastWasChapterLevel = lastChapter === null;
      return part;
    }
    if (lastBook && /^\d+:\d+/.test(part)) {
      lastChapter = part.match(/^(\d+):/)[1];
      return `${lastBook} ${part}`;
    }
    if (lastBook && lastChapter && /^\d+(?:\s*[-–—]\s*\d+)?$/.test(part)) {
      return `${lastBook} ${lastChapter}:${part}`;
    }
    if (lastBook && lastWasChapterLevel && /^\d+(?:\s*[-–—]\s*\d+)?$/.test(part)) {
      return `${lastBook} ${part}`;          // "1 Enoch 45-57 & 69-71"
    }
    return part;
  });
}

function renderRefControl(entry, indexedKeysSet) {
  const refText = typeof entry === "string" ? entry : (entry && entry.ref);
  if (!refText) return "";

  const controls = [];

  if (indexedKeysSet.has(refText)) {
    controls.push(
      `<button type="button" class="ref-link-btn" data-jump-ref="${escapeAttr(refText)}" title="Jump to ${escapeAttr(refText)} in index">${escapeAttr(refText)}</button>`
    );
  }

  const parts = splitScriptureRefs(refText);
  const parsedParts = parts.filter(part => Boolean(parseScriptureReference(part)));

  if (!indexedKeysSet.has(refText)) {
    controls.push(`<span class="ref-badge-text">${escapeAttr(refText)}</span>`);
  }

  if (parsedParts.length === 1) {
    const singleRef = parsedParts[0];
    controls.push(
      `<button type="button" class="verse-pop-btn" data-open-verse="${escapeAttr(singleRef)}" title="Read ${escapeAttr(singleRef)} in Verse Pop-Out">Read Verse</button>`
    );
  } else if (parsedParts.length > 1) {
    parsedParts.forEach(part => {
      controls.push(
        `<button type="button" class="verse-pop-btn verse-only" data-open-verse="${escapeAttr(part)}" title="Read ${escapeAttr(part)} in Verse Pop-Out">${escapeAttr(part)}</button>`
      );
    });
  }

  if (entry && typeof entry === "object" && entry.url) {
    const sourceLabel = entry.sourceName || "Read";
    controls.push(
      `<a class="ext-source-link" href="${escapeAttr(entry.url)}" target="_blank" rel="noopener noreferrer">${escapeAttr(sourceLabel)} ↗</a>`
    );
  }

  return controls.join(" ");
}

function renderIntertextHtml(passageKey, parallels, allusions, indexedKeysSet, passageTitle) {
  const parList = Array.isArray(parallels[passageKey]) ? parallels[passageKey] : [];
  const alluList = Array.isArray(allusions[passageKey]) ? allusions[passageKey] : [];
  const parts = [];

  if (parList.length) {
    const itemsHtml = parList.map(raw => {
      const p = normalizeIntertextEntry(raw, "Parallel");
      if (!p) return "";
      const typeLabel = p.label || (p.type ? String(p.type).replace(/-/g, " ") : "Parallel");
      const refHtml = renderRefControl(p, indexedKeysSet);
      const noteHtml = p.note ? `<div>${richText(p.note)}</div>` : "";
      return `<li>${refHtml} <span class="meta-kicker">${escapeAttr(typeLabel)}</span>${noteHtml}</li>`;
    }).join("");
    parts.push(`
      <div class="modal-section">
        <div><strong>Parallel Passages:</strong></div>
        <ul>${itemsHtml}</ul>
      </div>
    `);
  }

  if (alluList.length) {
    const itemsHtml = alluList.map(raw => {
      const a = normalizeIntertextEntry(raw, "Allusion");
      if (!a) return "";
      const dirLabel = a.direction ? String(a.direction).replace(/-/g, " ") : "Allusion";
      const refHtml = renderRefControl(a, indexedKeysSet);
      const motifHtml = a.motif ? `<div><strong>Motif / Link:</strong> ${richText(a.motif)}</div>` : "";
      const noteHtml = a.note ? `<div>${richText(a.note)}</div>` : "";
      return `<li>${refHtml} <span class="meta-kicker">${escapeAttr(dirLabel)}</span>${motifHtml}${noteHtml}</li>`;
    }).join("");
    parts.push(`
      <div class="modal-section">
        <div><strong>Allusions &amp; Intertextual Echoes:</strong></div>
        <ul>${itemsHtml}</ul>
      </div>
    `);
  }

  if (!parts.length) {
    return `<p style="margin:0;">No parallels or allusions recorded for ${escapeAttr(passageTitle || passageKey)}.</p>`;
  }
  return parts.join("");
}

const STUDY_HEADING_RE = /(Overview &(?:amp;)? Literary Form|Key Terms &(?:amp;)? Motifs|Prose &(?:amp;)? Canonical Context)\s+—\s+/;

function renderStudyNoteHtml(passageKey, studyNotes, passageTitle) {
  const sn = studyNotes[passageKey];
  if (!sn) {
    return `<p style="margin:0;">No study note recorded for ${escapeAttr(passageTitle || passageKey)}.</p>`;
  }

  if (typeof sn === "string") {
    /* "Heading — text Heading — text": give each of the standard headings its own block. */
    const parts = sn.split(STUDY_HEADING_RE);
    if (parts.length < 3) return `<p style="margin:0;">${richText(sn)}</p>`;
    let html = parts[0].trim() ? `<p style="margin:0;">${richText(parts[0].trim())}</p>` : "";
    for (let i = 1; i < parts.length; i += 2) {
      html += `<div class="study-block"><div class="study-block-heading">${richText(parts[i])}</div><div>${richText(parts[i + 1].trim())}</div></div>`;
    }
    return html;
  }

  const list = Array.isArray(sn) ? sn : [sn];
  return list.map(entry => {
    if (typeof entry === "string") {
      return `<div class="modal-section"><p style="margin:0;">${richText(entry)}</p></div>`;
    }
    const summaryHtml = entry.summary ? `<p style="margin:0 0 0.6rem;">${richText(entry.summary)}</p>` : "";
    const sections = Array.isArray(entry.sections) ? entry.sections : [];
    const sectionsHtml = sections.map(sec => `
      <div class="study-block">
        ${sec.heading ? `<div class="study-block-heading">${richText(sec.heading)}</div>` : ""}
        <div>${richText(sec.body || "")}</div>
      </div>
    `).join("");
    return `
      <div class="modal-section">
        ${entry.title ? `<div style="margin-bottom:0.45rem;"><strong>${richText(entry.title)}</strong></div>` : ""}
        ${summaryHtml}
        ${sectionsHtml}
      </div>
    `;
  }).join("");
}

function normalizeModalLinks(containerEl) {
  if (!containerEl) return;
  containerEl.querySelectorAll("a[href]").forEach(anchor => {
    const href = anchor.getAttribute("href") || "";
    if (/^https?:\/\//i.test(href)) {
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
    }
  });
}

function openModal(idx, triggerEl = null) {
  if (!modalQueue.length) return;
  if (triggerEl) lastModalTrigger = triggerEl;
  modalPtr = (idx + modalQueue.length) % modalQueue.length;
  const item = modalQueue[modalPtr];
  const heading = document.getElementById("modalHeading");
  const content = document.getElementById("modalContent");
  const pos = document.getElementById("modalPos");
  const { poetics, chiasms, parallels, allusions, studyNotes } = window.INDEX_REGISTRY;

  const indexedKeysSet = getPassageMap();          // only .has() is used
  const passageObj = indexedKeysSet.get(item.key) || {};

  if (item.type === "poetics") {
    const p = poetics[item.key] || {};
    const tags = Array.isArray(p.tags) ? p.tags : [];
    const devices = Array.isArray(p.devices) ? p.devices : [];
    heading.innerHTML = richText(p.title || item.key);
    const tagHtml = tags.length
      ? `<div class="tag-strip">${tags.map(t => `<button type="button" class="tag-item" data-tag="${escapeAttr(t)}" title="${escapeAttr((tagInfo(t).desc ? tagInfo(t).desc + " — " : "") + "click to filter by this tag")}">#${escapeAttr(t)}</button>`).join("")}</div>`
      : "";
    content.innerHTML = `
      ${tagHtml}
      <div><strong>Wordplay, Sound &amp; Poetic Devices:</strong></div>
      <ul>${devices.map(d => `<li>${richText(d)}</li>`).join("")}</ul>
      <div><strong>Translation Nuance / What Is Flattened:</strong></div>
      <p style="margin:0.35rem 0 0;">${richText(p.translationLoss || "No translation note recorded.")}</p>
    `;
  } else if (item.type === "chiasm") {
    const c = chiasms[item.key] || {};
    const lines = Array.isArray(c.lines) ? c.lines : [];
    heading.innerHTML = richText(c.title || item.key);
    const pivotHtml = c.pivot ? `<p style="margin:0 0 0.6rem;">${richText(c.pivot)}</p>` : "";
    const symHtml = c.symmetry ? `<p style="margin:0.65rem 0 0;">${richText(c.symmetry)}</p>` : "";
    content.innerHTML = `
      ${pivotHtml}
      <div><strong>Structural Outline:</strong></div>
      <ul>${lines.map(l => `<li>${richText(l)}</li>`).join("")}</ul>
      ${symHtml}
    `;
  } else if (item.type === "intertext") {
    const labelTitle = passageObj.title ? `${item.key} — ${passageObj.title}` : item.key;
    heading.innerHTML = `Parallels &amp; Allusions — ${escapeAttr(labelTitle)}`;
    content.innerHTML = renderIntertextHtml(item.key, parallels, allusions, indexedKeysSet, labelTitle);
  } else if (item.type === "studyNote") {
    const snObj = studyNotes[item.key];
    const snTitle = snObj && typeof snObj === "object" && !Array.isArray(snObj) && snObj.title
      ? `${item.key} — ${snObj.title}`
      : (passageObj.title ? `Study Note — ${item.key} (${passageObj.title})` : `Study Note — ${item.key}`);
    heading.innerHTML = escapeAttr(snTitle);
    content.innerHTML = renderStudyNoteHtml(item.key, studyNotes, passageObj.title || item.key);
  }

  linkifyVersesInElement(content);
  normalizeModalLinks(content);

  const modalReadBtn = document.getElementById("modalReadVerseBtn");
  if (modalReadBtn) {
    if (parseScriptureReference(item.key)) {
      modalReadBtn.style.display = "";
      modalReadBtn.title = `Read ${item.key} in Verse Pop-Out (KJV / BSB)`;
      modalReadBtn.onclick = () => openVersePopout(item.key);
    } else {
      modalReadBtn.style.display = "none";
      modalReadBtn.onclick = null;
    }
  }

  pos.textContent = `${modalPtr + 1} of ${modalQueue.length}`;
  document.getElementById("detailModal").classList.add("open");
  document.getElementById("closeModalBtn").focus();
}

function closeModal() {
  document.getElementById("detailModal").classList.remove("open");
  if (lastModalTrigger && typeof lastModalTrigger.focus === "function") {
    lastModalTrigger.focus();
    lastModalTrigger = null;
  }
}
