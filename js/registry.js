/* registry.js — the shared data registry and the functions data files call:
     registerPoeticCategories(list)           data/categories.js
     registerPoeticTags(map)                  data/tags.js
     registerPoeticPassages(categoryId, recs) data/NN-*.js  (one record per passage)
     registerPoeticTranche(obj)               legacy format, still supported
   Must load BEFORE any data file. */
// Unified Global Registry & Public-Domain Bible Version Store
window.BIBLE_VERSIONS = window.BIBLE_VERSIONS || {
  kjv: {},
  bsb: {}
};

window.INDEX_REGISTRY = {
  tranches: [],
  loadErrors: [],
  categories: [],          // filled by data/categories.js
  tags: {},                // filled by data/tags.js
  dataWarnings: [],        // problems found while loading data records
  passages: [],
  verseNotes: {},
  poetics: {},
  chiasms: {},
  parallels: {},
  allusions: {},
  studyNotes: {}
};

window.recordTrancheLoadError = function(src, reason) {
  const msg = reason ? `${src} (${reason})` : src;
  if (!window.INDEX_REGISTRY.loadErrors.includes(msg)) {
    window.INDEX_REGISTRY.loadErrors.push(msg);
  }
};

function mergePassageKeyMap(targetMap, incomingMap) {
  if (!incomingMap || typeof incomingMap !== "object") return;
  Object.keys(incomingMap).forEach(key => {
    const val = incomingMap[key];
    if (Array.isArray(val)) {
      if (!Array.isArray(targetMap[key])) targetMap[key] = [];
      val.forEach(entry => {
        const exists = targetMap[key].some(existing => JSON.stringify(existing) === JSON.stringify(entry));
        if (!exists) targetMap[key].push(entry);
      });
    } else if (val && typeof val === "object") {
      targetMap[key] = Object.assign({}, targetMap[key] || {}, val);
    } else {
      targetMap[key] = val;
    }
  });
}

window.registerPoeticTranche = function(tranche) {
  if (!tranche || typeof tranche !== "object") return;
  window.INDEX_REGISTRY.searchIndex = null;   // invalidate derived caches
  window.INDEX_REGISTRY.passageMap = null;
  if (tranche.name) window.INDEX_REGISTRY.tranches.push(String(tranche.name));

  if (Array.isArray(tranche.categories)) {
    tranche.categories.forEach(newCat => {
      if (newCat && newCat.id && !window.INDEX_REGISTRY.categories.some(c => c.id === newCat.id)) {
        window.INDEX_REGISTRY.categories.push(newCat);
      }
    });
  }

  if (Array.isArray(tranche.passages)) {
    tranche.passages.forEach(p => {
      if (!p || !p.key) return;
      const existingIdx = window.INDEX_REGISTRY.passages.findIndex(x => x.key === p.key);
      if (existingIdx >= 0) {
        window.INDEX_REGISTRY.passages[existingIdx] = Object.assign({}, window.INDEX_REGISTRY.passages[existingIdx], p);
      } else {
        window.INDEX_REGISTRY.passages.push(p);
      }
    });
  }

  if (tranche.verseNotes && typeof tranche.verseNotes === "object") {
    Object.assign(window.INDEX_REGISTRY.verseNotes, tranche.verseNotes);
  }
  if (tranche.poetics && typeof tranche.poetics === "object") {
    Object.assign(window.INDEX_REGISTRY.poetics, tranche.poetics);
  }
  if (tranche.chiasms && typeof tranche.chiasms === "object") {
    Object.assign(window.INDEX_REGISTRY.chiasms, tranche.chiasms);
  }
  mergePassageKeyMap(window.INDEX_REGISTRY.parallels, tranche.parallels);
  mergePassageKeyMap(window.INDEX_REGISTRY.allusions, tranche.allusions);
  mergePassageKeyMap(window.INDEX_REGISTRY.studyNotes, tranche.studyNotes);
};

/* ===========================================================================
   Current data format: one self-contained record per passage.
   =========================================================================== */
(function () {
  const R = window.INDEX_REGISTRY;

  const META_FIELDS = ["key", "title", "corpus", "categoryId", "primaryLabel", "primaryUrl",
                       "links", "interlinearUrl", "lxxUrl"];
  const SECTION_FIELDS = ["verseNotes", "poetics", "chiasm", "parallels", "allusions", "studyNote"];
  const KNOWN_FIELDS = new Set(META_FIELDS.concat(SECTION_FIELDS));

  function invalidateCaches() {
    R.searchIndex = null;
    R.passageMap = null;
  }

  window.registerPoeticCategories = function (list) {
    if (!Array.isArray(list)) return;
    invalidateCaches();
    list.forEach(cat => {
      if (cat && cat.id && !R.categories.some(c => c.id === cat.id)) R.categories.push(cat);
    });
  };

  window.registerPoeticTags = function (map) {
    if (!map || typeof map !== "object") return;
    Object.assign(R.tags, map);
  };

  window.registerPoeticPassages = function (categoryId, records) {
    if (!Array.isArray(records)) return;
    invalidateCaches();
    records.forEach(rec => {
      if (!rec || !rec.key) {
        R.dataWarnings.push("A record in category " + categoryId + " has no key and was skipped.");
        return;
      }
      if (R.passages.some(p => p.key === rec.key)) {
        R.dataWarnings.push("Duplicate passage key \"" + rec.key + "\" — later record ignored.");
        return;
      }
      Object.keys(rec).forEach(f => {
        if (!KNOWN_FIELDS.has(f)) R.dataWarnings.push("\"" + rec.key + "\": unknown field \"" + f + "\" (typo?).");
      });
      if (!rec.title) R.dataWarnings.push("\"" + rec.key + "\": missing title.");
      if (!rec.corpus) R.dataWarnings.push("\"" + rec.key + "\": missing corpus.");

      const meta = {};
      META_FIELDS.forEach(f => { if (rec[f] !== undefined) meta[f] = rec[f]; });
      meta.categoryId = rec.categoryId || categoryId;
      R.passages.push(meta);

      if (rec.verseNotes) R.verseNotes[rec.key] = rec.verseNotes;
      if (rec.poetics) R.poetics[rec.key] = rec.poetics;
      if (rec.chiasm) R.chiasms[rec.key] = rec.chiasm;
      if (Array.isArray(rec.parallels) && rec.parallels.length) R.parallels[rec.key] = rec.parallels.slice();
      if (Array.isArray(rec.allusions) && rec.allusions.length) R.allusions[rec.key] = rec.allusions.slice();
      if (rec.studyNote !== undefined && rec.studyNote !== "") R.studyNotes[rec.key] = rec.studyNote;
    });

    /* Keep the Psalms in Psalter order, however they were added. */
    if (categoryId === "cat-psalms") {
      const num = p => parseInt(p.key.replace(/^Psalm\s+/, ""), 10) || 0;
      const sorted = R.passages.filter(p => p.categoryId === categoryId).sort((a, b) => num(a) - num(b));
      let i = 0;
      R.passages.forEach((p, n) => { if (p.categoryId === categoryId) R.passages[n] = sorted[i++]; });
    }
  };
})();
