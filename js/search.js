/* search.js — corpus/chiasm filters and free-text search.
   Each passage's searchable text is built once (lazily) and cached in
   INDEX_REGISTRY.searchIndex, so typing only does substring checks. */
function formatStudyNoteText(sn) {
  if (!sn) return "";
  if (typeof sn === "string") return sn;
  if (Array.isArray(sn)) {
    return sn.map(item => typeof item === "string"
      ? item
      : `${item.heading || item.title || ""} ${item.summary || ""} ${item.body || ""}`
    ).join(" ");
  }
  const secText = Array.isArray(sn.sections)
    ? sn.sections.map(s => `${s.heading || ""} ${s.body || ""}`).join(" ")
    : "";
  return `${sn.title || ""} ${sn.summary || ""} ${secText}`;
}

function intertextSearchText(list) {
  if (!Array.isArray(list)) return "";
  return list.map(raw => {
    const e = normalizeIntertextEntry(raw, "");
    return e ? `${e.ref || ""} ${e.type || ""} ${e.label || ""} ${e.direction || ""} ${e.motif || ""} ${e.note || ""}` : "";
  }).join(" ");
}

function buildSearchBlob(row) {
  const { verseNotes, poetics, chiasms, parallels, allusions, studyNotes } = window.INDEX_REGISTRY;
  const vn = verseNotes[row.key];
  const po = poetics[row.key];
  const ch = chiasms[row.key];
  return normalizeSearchText([
    row.key || "",
    row.title || "",
    row.corpus || "",
    vn ? `${vn.script || ""} ${vn.translit || ""} ${vn.meter || ""}` : "",
    po ? `${po.title || ""} ${(Array.isArray(po.tags) ? po.tags : []).join(" ")} ${(Array.isArray(po.devices) ? po.devices : []).join(" ")} ${po.translationLoss || ""}` : "",
    ch ? `${ch.title || ""} ${ch.pivot || ""} ${ch.symmetry || ""} ${(Array.isArray(ch.lines) ? ch.lines : []).join(" ")}` : "",
    intertextSearchText(parallels[row.key]),
    intertextSearchText(allusions[row.key]),
    formatStudyNoteText(studyNotes[row.key])
  ].join(" "));
}

function getSearchBlob(row) {
  const R = window.INDEX_REGISTRY;
  if (!R.searchIndex) R.searchIndex = new Map();
  let blob = R.searchIndex.get(row.key);
  if (blob === undefined) {
    blob = buildSearchBlob(row);
    R.searchIndex.set(row.key, blob);
  }
  return blob;
}

/* q: already-normalized query (computed once per render, not once per row) */
function rowMatches(row, q) {
  const { chiasms, poetics } = window.INDEX_REGISTRY;
  if (["hb", "dc", "pse", "nta", "nt", "bom"].includes(activeFilter)) {
    if (row.corpus !== activeFilter) return false;
  } else if (activeFilter === "chiasm") {
    if (!chiasms[row.key]) return false;
  }
  if (activeTags.size) {
    const tags = (poetics[row.key] && poetics[row.key].tags) || [];
    for (const t of activeTags) if (!tags.includes(t)) return false;
  }
  if (q === undefined) q = normalizeSearchText(searchTerm);
  return !q || getSearchBlob(row).includes(q);
}
