/* translit.js — reading-aid transliteration of Hebrew/Aramaic and Greek words, worked out in the browser.
   Nothing is stored: the interlinear shows the result under each original word.
   Hebrew: pointed text -> Latin letters (ʾ ʿ ḥ ṭ ṣ q; sh/s; kh; v for bet and vav; f for pe; doubled letters for
     dagesh forte; YHWH for the divine name). Greek: breathings give h/rh, γ before γ κ ξ χ gives n, ῳ gives ōi.
   It is an automatic aid, not a scholarly scheme: vocal and silent shva and qamets qatan are judged by simple
   rules, so a few words will differ from a printed grammar. */
(function () {
  const HC = { א: "ʾ", ב: "v", ג: "g", ד: "d", ה: "h", ו: "v", ז: "z", ח: "ḥ", ט: "ṭ", י: "y", כ: "kh", ך: "kh", ל: "l", מ: "m", ם: "m", נ: "n", ן: "n", ס: "s", ע: "ʿ", פ: "f", ף: "f", צ: "ṣ", ץ: "ṣ", ק: "q", ר: "r", ש: "sh", ת: "t" };
  const HARD = { ב: "b", כ: "k", ך: "k", פ: "p", ף: "p" };
  const BGD = "בגדכךפףת";
  const VOW = { "\u05B1": "e", "\u05B2": "a", "\u05B3": "o", "\u05B4": "i", "\u05B5": "e", "\u05B6": "e", "\u05B7": "a", "\u05B8": "a", "\u05B9": "o", "\u05BA": "o", "\u05BB": "u", "\u05C7": "o" };
  const SHVA = "\u05B0", HOLAM = "\u05B9", LONG = "\u05B8\u05B5\u05B9\u05BA";

  function clusters(w) {
    const cl = [];
    for (const c of w.normalize("NFD")) {
      if (c >= "\u05D0" && c <= "\u05EA") cl.push({ l: c, v: [], dag: false, sin: null });
      else if (cl.length) {
        const k = cl[cl.length - 1];
        if (c === "\u05BC") k.dag = true;
        else if (c === "\u05C1") k.sin = "sh";
        else if (c === "\u05C2") k.sin = "s";
        else if ((c >= "\u05B0" && c <= "\u05BB") || c === "\u05C7") k.v.push(c);
      }
    }
    return cl;
  }

  function hebCore(cl) {
    let out = "";
    for (let i = 0; i < cl.length; i++) {
      const k = cl[i], nx = cl[i + 1], pv = cl[i - 1], last = i === cl.length - 1;
      const vow = k.v.filter(x => x !== SHVA), hasShva = k.v.includes(SHVA);
      const pvVowel = pv && pv.v.some(x => x !== SHVA);
      if (k.l === "ו" && k.dag && !vow.length && !hasShva && i > 0) { out += "u"; continue; }                          // shureq
      if (k.l === "ו" && vow.length === 1 && vow[0] === HOLAM && pv && !pv.v.length && i > 0) { out += "o"; continue; }   // holam male
      if (k.l === "ו" && !vow.length && !hasShva && !k.dag && pv && pv.v.includes(HOLAM)) continue;                       // vav after holam
      if (last && k.l === "ה" && !k.dag && !vow.length && !hasShva && pv && pv.v.some(x => "\u05B8\u05B5\u05B6\u05B9".includes(x))) continue; // silent final he
      if (k.l === "א" && !vow.length && !hasShva && i > 0 && pvVowel) continue;                                         // silent alef after a vowel
      if (k.l === "י" && !vow.length && !hasShva && !k.dag && pv && pv.v.some(x => "\u05B4\u05B5\u05B6".includes(x))) continue; // yod as vowel letter
      let c;
      if (k.l === "ש") c = k.sin || "sh";
      else if (k.dag && BGD.includes(k.l)) { c = HARD[k.l] || k.l.replace("ג", "g").replace("ד", "d").replace("ת", "t"); if (pvVowel && i > 0) c += c; }
      else if (k.dag && i > 0 && !"אהחער".includes(k.l)) c = HC[k.l] + HC[k.l];
      else c = HC[k.l] || "";
      if (last && "חעה".includes(k.l) && vow.length === 1 && vow[0] === "\u05B7") { out += "a" + c; continue; }           // furtive patah
      out += c;
      if (vow.length) out += VOW[vow[0]] || "";
      else if (hasShva && !last) {
        const vocal = i === 0 || (nx && nx.l === k.l) || (pv && pv.v.includes(SHVA)) || k.dag ||
          (pv && pv.v.some(x => LONG.includes(x)));
        if (vocal) out += "e";
      }
    }
    return out;
  }

  function hebWord(w) {
    const cl = clusters(w), cons = cl.map(k => k.l).join(""), at = cons.indexOf("יהוה");
    if (at >= 0) return hebCore(cl.slice(0, at)) + "YHWH" + hebCore(cl.slice(at + 4));
    return hebCore(cl);
  }

  function hebrew(word) {
    const w = word.replace(/[\u0591-\u05AF\u05BD\u05BF\u05C0\u05C3-\u05C6\u200d\u034f]/g, "");
    return w.split("\u05BE").map(hebWord).join("-");
  }

  const GK = { α: "a", β: "b", γ: "g", δ: "d", ε: "e", ζ: "z", η: "ē", θ: "th", ι: "i", κ: "k", λ: "l", μ: "m", ν: "n", ξ: "x", ο: "o", π: "p", ρ: "r", σ: "s", ς: "s", τ: "t", υ: "y", φ: "ph", χ: "ch", ψ: "ps", ω: "ō" };
  function greek(word) {
    const L = [];
    for (const c of word.normalize("NFD")) {
      if (/[\u0300-\u036f]/.test(c)) {
        const m = L[L.length - 1]; if (!m) continue;
        if (c === "\u0314") m.rough = true; else if (c === "\u0345") m.sub = true; else if (c === "\u0308") m.dia = true;
      } else L.push({ c: c.toLowerCase(), rough: false, sub: false, dia: false });
    }
    let out = "";
    for (let i = 0; i < L.length; i++) {
      const { c, rough, sub, dia } = L[i], n = L[i + 1] && L[i + 1].c, p = L[i - 1] && L[i - 1].c;
      let t;
      if (c === "γ" && n && "γκξχ".includes(n)) t = "n";
      else if (c === "υ" && !dia && p && "αεηο".includes(p) && !L[i - 1].sub) t = "u";
      else t = GK[c] || c;
      if (rough) {
        if (c === "ρ") t = "rh";
        else if (p && !dia && ((c === "ι" && "αεου".includes(p)) || (c === "υ" && "αεο".includes(p)))) out = out.slice(0, out.length - (GK[p] || p).length) + "h" + (GK[p] || p);
        else t = "h" + t;
      }
      out += t + (sub ? "i" : "");
    }
    const first = word.normalize("NFD").charAt(0);                 // a capital Greek letter starts a name: keep the capital
    return first && first !== first.toLowerCase() ? out.charAt(0).toUpperCase() + out.slice(1) : out;
  }

  const cache = new Map();
  /* One original-language token (may hold several words) -> Latin letters. */
  window.transliterateOriginal = function (orig) {
    if (!orig) return "";
    let r = cache.get(orig);
    if (r === undefined) {
      r = orig.replace(/׃[פס]$/, "").replace(/\u203f/g, "").split(/[\s\u00a6]+/).filter(Boolean).map(w => /[\u0590-\u05FF]/.test(w) ? hebrew(w) : greek(w)).join(" ");
      cache.set(orig, r);
    }
    return r;
  };
  if (typeof module !== "undefined") module.exports = { hebrew, greek };
})();
