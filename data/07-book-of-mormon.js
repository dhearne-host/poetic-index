/* Book of Mormon — 4 passages.
   One record per passage (see README-data.md for the schema). */
window.registerPoeticPassages("cat-book-of-mormon", [
  {
    key: "2 Nephi 4:15-35",
    title: "The Psalm of Nephi",
    corpus: "bom",
    primaryLabel: "ChurchofJesusChrist.org",
    primaryUrl: "https://www.churchofjesuschrist.org/study/scriptures/bofm/2-ne/4?lang=eng&id=p15-p35#p15",
    verseNotes: {
      meter: "Classical individual lament psalm modeled on biblical thanksgiving and penitential psalms: opens with delight in the things of the Lord (vv. 15–16), pivots into an exclamatory lament ('O wretched man that I am!', vv. 17–25), and resolves into self-exhortation ('Awake, my soul!', vv. 28–35)."
    },
    poetics: {
      title: "The Psalm of Nephi — 2 Nephi 4:15–35",
      tags: [
        "parallelism",
        "antithesis",
        "anaphora"
      ],
      devices: [
        "<strong>Synonymous &amp; Antithetic Parallelism:</strong> Pairs 'my soul delighteth in the scriptures / my heart pondereth them' (v. 15) and contrasts 'my heart sorroweth because of my flesh / my soul grieveth because of mine iniquities' (v. 17).",
        "<strong>Anaphoric Self-Questioning &amp; Imperatives:</strong> Builds emotional momentum through repeated 'Why should I...' questions (vv. 26–27) before shifting to 'Awake, my soul! No longer droop in sin' (v. 28)."
      ],
      translationLoss: "Reading 2 Nephi 4 as continuous narrative prose obscures its strophic psalm architecture—delight, lament, memory of past deliverance, self-exhortation, and closing trust."
    },
    parallels: [
      {
        ref: "Psalm 42:5-11 & 43:5",
        note: "Soul downcast and disquieted within, paired with self-exhortation ('Why art thou cast down, O my soul?... Hope thou in God')"
      },
      {
        ref: "Psalm 6:1-10 & 38:1-22",
        note: "Penitential individual lament expressing sorrow over sin and physical/emotional distress before turning toward divine mercy"
      }
    ],
    allusions: [
      {
        ref: "Romans 7:24",
        note: "<em>('O wretched man that I am!')</em> Echoes the anguished cry of internal division between spiritual desire and fleshly weakness"
      }
    ],
    studyNote: "Pairs joyful delight in scripture and past covenant deliverance with candid personal lament over human frailty and sin, moving through rhetorical self-questioning ('Why should I...') to an awakening call to trust in God's strength."
  },
  {
    key: "Alma 36:1-30",
    title: "Alma's Conversion Chiasm to Helaman",
    corpus: "bom",
    primaryLabel: "ChurchofJesusChrist.org",
    primaryUrl: "https://www.churchofjesuschrist.org/study/scriptures/bofm/alma/36?lang=eng",
    verseNotes: {
      meter: "Extended thirty-verse concentric chiasm framed by keeping the commandments and prospering in the land (vv. 1, 30), turning at its exact midpoint on remembering Jesus Christ and crying for mercy (vv. 17–18)."
    },
    poetics: {
      title: "Alma's Conversion Chiasm — Alma 36:1–30",
      tags: [
        "chiasm",
        "antithesis",
        "repetition"
      ],
      devices: [
        "<strong>Concentric Mirroring &amp; Midpoint Pivot:</strong> Mirrors key motifs symmetrically around vv. 17–18—from keeping commandments and prospering in the land (vv. 1, 30) inward through three days and nights of torment vs. joy to the central cry for mercy to Jesus Christ.",
        "<strong>Bitter-to-Sweet Antithesis:</strong> Contrasts 'pains of a damned soul' and wishing to become extinct with joy 'as exquisite as was my pain bitter' (v. 21) and vision of God surrounded by 'numberless concourses of angels' (v. 22)."
      ],
      translationLoss: "Reading Alma 36 solely as linear autobiography can obscure how its symmetrical parallel clauses (A through G and G' through A') frame the turning point at the center."
    },
    chiasm: {
      title: "Alma's Conversion Chiasm — Alma 36:1–30",
      pivot: "<strong>Center &amp; Pivot (H / H'):</strong> Caught in harrowed torment, Alma remembers his father's prophecy of Jesus Christ coming to atone for the sins of the world and cries within his heart, 'O Jesus, thou Son of God, have mercy on me' (vv. 17–18)—instantly reversing despair into exquisite joy.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' frames the entire chapter with 'inasmuch as ye shall keep the commandments of God ye shall prosper in the land'; D/D' contrasts three days and nights of racking torment with three days and nights of exquisite joy; G/G' mirrors the desire to be banished/extinct in soul and body with longing to stand in God's presence.",
      lines: [
        "<strong>A:</strong> My son, give ear to my words; keep the commandments and prosper in the land (v. 1)",
        "<strong>B:</strong> Do as I have done in remembering the captivity of our fathers (v. 2)",
        "<strong>C:</strong> Whosoever shall put their trust in God shall be supported in trials and lifted up at the last day (v. 3)",
        "<strong>D:</strong> Knowledge not of myself, but born of God (vv. 4–5)",
        "<strong>E:</strong> Going about seeking to destroy the church; angel speaks and Alma falls to the earth (vv. 6–11)",
        "<strong>F:</strong> Racked with eternal torment and harrowed up by the memory of many sins (vv. 12–13)",
        "<strong>G:</strong> Pains of a damned soul; wishing to become extinct both soul and body (vv. 14–16)",
        "<strong>H (Pivot):</strong> Remembering Alma the Elder's prophecy of Jesus Christ; crying 'O Jesus, thou Son of God, have mercy on me' (vv. 17–18)",
        "<strong>G':</strong> Harrowed up by memory of sins no more; filled with joy as exquisite as the pain was bitter (vv. 19–21)",
        "<strong>F':</strong> Vision of God surrounded by numberless concourses of angels; soul longs to be there (v. 22)",
        "<strong>E':</strong> Limbs receive strength again; laboring without ceasing to bring souls to repentance (vv. 23–24)",
        "<strong>D':</strong> Joy in the fruit of labors; supported under trials and troubles, born of God (vv. 25–27)",
        "<strong>C':</strong> God has delivered fathers from bondage and will raise up at the last day (vv. 28–29)",
        "<strong>A':</strong> Know that inasmuch as ye shall keep the commandments of God ye shall prosper in the land (v. 30)"
      ]
    },
    parallels: [
      {
        ref: "Acts 9:1-19 & 22:3-16",
        note: "Sudden dramatic confrontation, falling to the earth, loss of strength, and transformation from persecutor to witness"
      },
      {
        ref: "Psalm 116:1-19",
        note: "Thanksgiving after distress ('pains of hell' / deep affliction) followed by vows of ongoing service and testimony"
      }
    ],
    allusions: [
      {
        ref: "Isaiah 6:1-5",
        note: "Vision of divine glory and heavenly hosts evoking awe, unworthiness, and cleansing/redemptive deliverance"
      }
    ],
    studyNote: "Frames Alma's account to Helaman as a tightly structured concentric chiasm that mirrors outer covenant prosperity and inner spiritual torment around the central pivot of remembering Jesus Christ and crying for mercy (vv. 17–18)."
  },
  {
    key: "Mosiah 5:10-12",
    title: "King Benjamin's Inverted Covenant Parallelism",
    corpus: "bom",
    primaryLabel: "ChurchofJesusChrist.org",
    primaryUrl: "https://www.churchofjesuschrist.org/study/scriptures/bofm/mosiah/5?lang=eng&id=p10-p12#p10",
    verseNotes: {
      meter: "Compact six-part chiastic covenant warning contrasting taking upon oneself the name of Christ (found at the right hand of God) with failing to take the name (blotted out and driven away)."
    },
    poetics: {
      title: "Inverted Covenant Parallelism — Mosiah 5:10–12",
      tags: [
        "chiasm",
        "antithesis",
        "repetition"
      ],
      devices: [
        "<strong>Name-Retention &amp; Covenant Polarity:</strong> Contrasts taking upon oneself 'the name of Christ' and having it 'written always in your hearts' with not taking the name and being 'blotted out' or 'driven away' at God's left hand.",
        "<strong>Right-Hand vs. Left-Hand Contrast:</strong> Pairs standing 'at the right hand of God' in covenant belonging with being found 'on the left hand of God' or 'cast out' as a stranger."
      ],
      translationLoss: "In ancient covenant and name-theology idioms, 'having a name written in your heart' and 'being called by that name' express binding allegiance and identity rather than a mere label."
    },
    chiasm: {
      title: "Inverted Covenant Parallelism — Mosiah 5:10–12",
      pivot: "<strong>Center &amp; Pivot (C / C'):</strong> Taking upon oneself the name of Christ (v. 11) vs. not taking the name of Christ (v. 12) forms the hinge between being called by Christ's name at God's right hand and being called by another name on the left hand.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' contrasts 'whosoever shall not take upon him the name of Christ' with 'therefore, I would that ye should take upon you the name of Christ'; B/B' balances 'found on the left hand of God' with 'found on the right hand of God'.",
      lines: [
        "<strong>A:</strong> Whosoever shall not take upon him the name of Christ must be called by some other name (v. 10a)",
        "<strong>B:</strong> Therefore, he findeth himself on the left hand of God (v. 10b)",
        "<strong>C:</strong> Retain the name written always in your hearts, that ye be not found on the left hand of God, but hear and know the voice by which ye shall be called (vv. 11–12a)",
        "<strong>C' (Pivot):</strong> And also, the name by which He shall call you (v. 12b)",
        "<strong>B':</strong> For how knoweth a man the master whom he has not served, who is a stranger unto him? (v. 13)",
        "<strong>A':</strong> Remember to retain the name written always in your hearts, that ye may be found at the right hand of God (vv. 12–15)"
      ]
    },
    parallels: [
      {
        ref: "Deuteronomy 28:9-10",
        note: "Being established as a holy people to the Lord and called by the name of the Lord"
      },
      {
        ref: "Revelation 3:12 & 14:1",
        note: "Having a name written or inscribed as a mark of covenant belonging and redemption"
      }
    ],
    allusions: [
      {
        ref: "Matthew 25:31-46",
        note: "Judgment scene contrasting sheep on the right hand with goats on the left hand and belonging to the King"
      }
    ],
    studyNote: "Uses inverted covenant parallelism and name-retention imagery to show how taking upon oneself the name of Christ and keeping it written in the heart shapes standing before God at the final judgment."
  },
  {
    key: "Helaman 12:1-26",
    title: "Mormon's Psalm on Human Nothingness & Divine Power",
    corpus: "bom",
    primaryLabel: "ChurchofJesusChrist.org",
    primaryUrl: "https://www.churchofjesuschrist.org/study/scriptures/bofm/hel/12?lang=eng",
    verseNotes: {
      meter: "Sapiential hymnic reflection contrasting human fickleness ('how quick to do iniquity, and how slow to remember the Lord') with cosmic obedience of earth, hills, sun, and waters to God's command."
    },
    poetics: {
      title: "Mormon's Psalm on Human Nothingness — Helaman 12:1–26",
      tags: [
        "anaphora",
        "antithesis",
        "parallelism"
      ],
      devices: [
        "<strong>Anaphoric Exclamation ('O how...'):</strong> Repeats 'O how foolish, and how vain, and how evil...' (v. 4) and 'how quick... and how slow...' (v. 5) to dramatize human instability.",
        "<strong>Cosmic Obedience Contrast:</strong> Sets human stubbornness against creation's instant compliance—if God says to the earth 'Move,' it is moved; to the sun 'Stand still,' it is done."
      ],
      translationLoss: "The rhythmic pairing of rapid moral reversals ('how quick / how slow') mirrors Hebrew wisdom-psalm contrasts between dust-bound frailty and Creator sovereignty."
    },
    parallels: [
      {
        ref: "Job 38:1-15 & Psalm 104:5-9",
        note: "Creation's boundaries, waters, and elements ordered by the Creator's word and command"
      },
      {
        ref: "Psalm 8:3-4 & 144:3-4",
        note: "Sapiential wonder at human frailty ('what is man...') set against divine majesty and sovereign power"
      }
    ],
    allusions: [
      {
        ref: "Joshua 10:12-14",
        note: "Sun-standing-still motif illustrating creation answering a divine word of power"
      }
    ],
    studyNote: "Combines wisdom-psalm reflection and anaphoric exclamation ('O how...') to contrast human forgetfulness and pride with the immediate obedience of the natural creation to God's word."
  }
]);

/* Added v1.14 from the Word-document expansion (tools/import record). */
window.registerPoeticPassages("cat-book-of-mormon", [
 {
  "key": "Alma 5:26, 44-49",
  "title": "Song of Redeeming Love & Prophetic Testimony Stanza",
  "corpus": "bom",
  "verseNotes": {
   "script": "And now behold, I say unto you, my brethren, if ye have experienced a change of heart, and if ye have felt to sing the song of redeeming love, I would ask, can ye feel so now?",
   "dir": "ltr",
   "meter": "Covenant-renewal rhetorical inquiry ('Have ye experienced... Have ye felt to sing the song of redeeming love?') culminating in an emphatic first-person prophetic testimony stanza (vv. 44–49)."
  },
  "poetics": {
   "title": "Song of Redeeming Love & Prophetic Testimony Stanza — Alma 5:26, 44-49",
   "tags": [
    "hymn",
    "anaphora",
    "rhetorical-question",
    "repetition"
   ],
   "devices": [
    "<strong>Song of Redeeming Love Motif (v. 26):</strong> Frames inner spiritual transformation as singing 'the song of redeeming love' and presses immediacy through the pointed refrain 'can ye feel so now?'",
    "<strong>Anaphoric 'I Say Unto You / I Know' Stanza (vv. 44–49):</strong> Chains repeated prophetic declarations—'I say unto you that I know of myself... How do ye suppose that I know of their surety?'—grounding testimony in fasting, prayer, and the Spirit of God.",
    "<strong>Shepherd &amp; Redeemer Epithets (vv. 48–49):</strong> Builds rhythmic Christological titles—'Jesus Christ shall come... the Son, the Only Begotten of the Father, full of grace, and mercy, and truth.'"
   ],
   "translationLoss": "Reading Alma 5 solely as sermonic prose obscures the poetic shift from catechetical heart-examination (v. 26) to the formal, solemn oath-cadence of Alma's prophetic testimony stanza (vv. 44–49)."
  },
  "parallels": [
   {
    "ref": "Alma 36:1–30",
    "note": "Alma's conversion chiasm recounting exquisite joy and visionary deliverance after three days of torment."
   },
   {
    "ref": "2 Nephi 4:15–35",
    "note": "Delight in the things of the Lord and intimate first-person spiritual testimony."
   }
  ],
  "allusions": [
   {
    "ref": "John 1:14 & Psalm 98:1",
    "note": "Echoes 'Only Begotten of the Father, full of grace and truth' alongside singing a new song of redemption."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Pairs a piercing covenant-renewal question about singing the 'song of redeeming love' with a formal prophetic testimony declaration in Zarahemla. Key Terms &amp; Motifs — Centers on 'mighty change of heart', 'song of redeeming love', and prophetic certainty borne of fasting, prayer, and the Holy Spirit. Prose &amp; Canonical Context — Adds a distinctive hymnic and prophetic-testimony voice to data/07-book-of-mormon.js alongside Nephi's psalm and Mormon's wisdom reflection."
 },
 {
  "key": "2 Nephi 33:1-15",
  "title": "Nephi's Closing Testimony & Farewell Cadence",
  "corpus": "bom",
  "verseNotes": {
   "script": "And now I, Nephi, cannot write all the things which were taught among my people; neither am I mighty in writing, like unto speaking...",
   "dir": "ltr",
   "meter": "Valedictory farewell poem and testamentary seal closing Nephi's record, moving from weakness in writing vs. mighty speech by the Spirit to a solemn judgment-bar parting."
  },
  "poetics": {
   "title": "Nephi's Closing Testimony & Farewell Cadence — 2 Nephi 33:1-15",
   "tags": [
    "antithesis",
    "repetition",
    "inclusio",
    "judgment"
   ],
   "devices": [
    "<strong>Writing Weakness vs. Spirit Power Antithesis (vv. 1–4):</strong> Contrasts human inadequacy in engraving plates with the Holy Ghost carrying words 'unto the hearts of the children of men' and making weak things strong.",
    "<strong>Threefold Audience Address (vv. 10–14):</strong> Addresses three widening circles—'my beloved brethren', 'the Jew', and 'all ye ends of the earth'—with 'hearken unto these words and believe in Christ' and 'I bid you an everlasting farewell.'",
    "<strong>Judgment-Bar Seal (vv. 11, 14–15):</strong> Frames the written record as a legal witness before the judgment-bar of God ('you and I shall stand face to face before his bar'), concluding with 'for thus hath the Lord commanded me, and I must obey. Amen.'"
   ],
   "translationLoss": "Treating 2 Nephi 33 merely as a brief postscript hides its deliberate structural bookend with 2 Nephi 4 and its formal ancient Near Eastern covenant-witness farewell formula."
  },
  "chiasm": {
   "title": "Chiastic Valedictory Seal — Nephi's Farewell (2 Nephi 33:1–15)",
   "pivot": "<strong>Center &amp; Pivot:</strong> Call to hearken and believe in Christ—'if ye shall believe in Christ ye will believe in these words, for they are the words of Christ' (vv. 10–11)—anchors the chapter's testamentary claim.",
   "symmetry": "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' frames Nephi's personal voice, tears/prayers, and obedience to divine command (vv. 1–3, 14–15); B/B' pairs persuading readers to do good and be reconciled to God (vv. 4–9) with parting warnings to those who harden their hearts against the word (vv. 12–13).",
   "lines": [
    "<strong>A (vv. 1–3):</strong> Limitation of writing vs. power of the Holy Ghost; praying continually by day and watering pillow with tears by night.",
    "<strong>B (vv. 4–9):</strong> Things written in weakness made strong; persuading to do good, believe in Christ, and be reconciled to God.",
    "<strong>C (Pivot, vv. 10–11):</strong> Call to hearken and believe in Christ—recognizing these writings as the words of Christ before the judgment-bar.",
    "<strong>B' (vv. 12–13):</strong> Direct farewell to beloved brethren and the Jew; warning against hardening hearts against the Holy Spirit.",
    "<strong>A' (vv. 14–15):</strong> Everlasting farewell to the ends of the earth until meeting face to face before God's bar; obedience and 'Amen'."
   ]
  },
  "parallels": [
   {
    "ref": "Moroni 10:20–34",
    "note": "Closing farewell before the pleasing bar of Jehovah at the end of the Book of Mormon."
   },
   {
    "ref": "2 Nephi 4:15–35",
    "note": "Nephi's intimate personal voice, delight in scripture, and weeping over sin and frailty."
   }
  ],
  "allusions": [
   {
    "ref": "Deuteronomy 31:24–30 & 32:1–47",
    "note": "Moses's written witness placed beside the ark as a testimony and closing farewell song."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Serves as Nephi's solemn valedictory poem and legal witness sealing the Small Plates before passing the record to Jacob. Key Terms &amp; Motifs — Interweaves 'mighty in writing', 'words of Christ', 'judgment-bar of God', and 'everlasting farewell'. Prose &amp; Canonical Context — Bookends Nephi's writings in data/07-book-of-mormon.js by pairing his opening lament-psalm (2 Nephi 4) with his closing farewell seal (2 Nephi 33)."
 },
 {
  "key": "Moroni 10:20-34",
  "title": "Moroni's Closing Exhortation & Awakening Call",
  "corpus": "bom",
  "verseNotes": {
   "script": "And awake, and arise from the dust, O Jerusalem; yea, and put on thy beautiful garments, O daughter of Zion...",
   "dir": "ltr",
   "meter": "Valedictory exhortation and prophetic awakening oracle closing the Book of Mormon with the faith-hope-charity triad, an Isaiah-echoing lyric to Zion, and conditional grace clauses."
  },
  "poetics": {
   "title": "Moroni's Closing Exhortation & Awakening Call — Moroni 10:20-34",
   "tags": [
    "anaphora",
    "repetition",
    "theophany",
    "turning-point"
   ],
   "devices": [
    "<strong>Faith, Hope &amp; Charity Triad (vv. 20–21):</strong> Links faith, hope, and charity as inseparable virtues—without faith there can be no hope, and without charity none can be saved in the kingdom of God.",
    "<strong>Zion Awakening Apostrophe (v. 31):</strong> Shifts into direct prophetic lyricism: 'Awake, and arise from the dust, O Jerusalem; yea, and put on thy beautiful garments, O daughter of Zion; and strengthen thy stakes and enlarge thy borders forever.'",
    "<strong>Conditional Grace Climax &amp; Farewell (vv. 32–34):</strong> Chains 'Yea, come unto Christ, and be perfected in him...' leading to a serene parting 'until I shall meet you before the pleasing bar of the great Jehovah.'"
   ],
   "translationLoss": "Reading Moroni 10:20–34 as closing exhortatory prose can flatten the sudden poetic elevation of v. 31, where Moroni weaves Isaiah 52:1–2 and 54:2 into an eschatological Zion oracle."
  },
  "parallels": [
   {
    "ref": "2 Nephi 33:1–15",
    "note": "Valedictory farewell before the judgment-bar sealing a prophetic corpus."
   },
   {
    "ref": "2 Nephi 4:28",
    "note": "Shared imperative awakening motif ('Awake, my soul!' / 'Awake, and arise from the dust')."
   }
  ],
  "allusions": [
   {
    "ref": "Isaiah 52:1–2, 54:2 & 1 Corinthians 13:13",
    "note": "Awakening from dust, putting on beautiful garments, enlarging tent stakes, and faith-hope-charity."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Closes the entire Book of Mormon with a lyrical synthesis of Pauline virtues, Isaianic Zion restoration, and perfecting grace in Christ. Key Terms &amp; Motifs — Highlights 'faith, hope, and charity', 'daughter of Zion', 'perfected in him', and 'pleasing bar of the great Jehovah'. Prose &amp; Canonical Context — Provides a fitting eschatological finale in data/07-book-of-mormon.js that harmonizes Nephite parting testimony with Isaiah's restoration poetry."
 }
]);

/* Added v1.14 from the Word-document expansion (tools/import record). */
window.registerPoeticPassages("cat-doctrine-covenants", [
 {
  "key": "D&C 121:1-10",
  "title": "Liberty Jail Lament & Prayer: 'O God, Where Art Thou?'",
  "corpus": "bom",
  "verseNotes": {
   "script": "O God, where art thou? And where is the pavilion that covereth thy hiding place? How long shall thy hand be stayed, and thine eye, yea thy pure eye, behold from the eternal heavens the wrongs of thy people...?",
   "dir": "ltr",
   "meter": "Classical individual lament psalm turning into divine consolation oracle—opening with urgent 'Where...?' and 'How long...?' questions from prison before receiving the voice of peace ('My son, peace be unto thy soul')."
  },
  "poetics": {
   "title": "Liberty Jail Lament & Prayer: 'O God, Where Art Thou?' — D&C 121:1-10",
   "tags": [
    "lament",
    "anaphora",
    "rhetorical-question",
    "turning-point"
   ],
   "devices": [
    "<strong>'Where...?' &amp; 'How Long...?' Lament Anaphora (vv. 1–3):</strong> Echoes biblical lament cadence ('O God, where art thou? Where is the pavilion...? How long shall thy hand be stayed...?') as petition rises from Liberty Jail.",
    "<strong>Divine Consolation Pivot (vv. 7–8):</strong> Answers anguish with tender address and temporal proportion: 'My son, peace be unto thy soul; thine adversity and thine afflictions shall be but a small moment; and then, if thou endure it well, God shall exalt thee on high.'",
    "<strong>Job-Like Friends Contrast (vv. 9–10):</strong> Contrasts enemy triumph with covenant fidelity: 'Thy friends do stand by thee, and they shall hail thee again with warm hearts and friendly hands. Thou art not yet as Job.'"
   ],
   "translationLoss": "Reading D&amp;C 121 purely as historical correspondence obscures its unmistakable biblical lament architecture—moving from 'How long?' complaint (vv. 1–6) to immediate divine oracle response (vv. 7–10)."
  },
  "parallels": [
   {
    "ref": "Psalm 13:1–6 & Psalm 22:1–31",
    "note": "Classic 'How long, O Lord?' lament turning into divine assurance and exoneration."
   },
   {
    "ref": "2 Nephi 4:15–35",
    "note": "Anguished personal prayer answered by spiritual peace and renewed resolve."
   }
  ],
  "allusions": [
   {
    "ref": "Job 1–2, 38:1–41 & Psalm 18:11",
    "note": "Canopy/pavilion hiding place and explicit comparison to Job's trials and friends."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Captures the clearest biblical-style lament psalm and divine oracle response in the Doctrine and Covenants. Key Terms &amp; Motifs — Centers on 'pavilion that covereth thy hiding place', 'How long', 'peace be unto thy soul', and 'a small moment'. Prose &amp; Canonical Context — Anchors data/08-doctrine-and-covenants.js by demonstrating how Hebrew lament form resurfaces in nineteenth-century prison prayer."
 },
 {
  "key": "D&C 76:1-10, 19-24",
  "title": "The Vision — Prophetic Exordium & Christological Hymn",
  "corpus": "bom",
  "verseNotes": {
   "script": "Hear, O ye heavens, and give ear, O earth, and rejoice ye inhabitants thereof, for the Lord is God, and beside him there is no Savior. Great is his wisdom, marvelous are his ways...",
   "dir": "ltr",
   "meter": "Prophetic exordium ('Hear, O ye heavens, and give ear, O earth') paired with a rhythmic Christological confession/hymn ('That he lives! For we saw him, even on the right hand of God')."
  },
  "poetics": {
   "title": "The Vision — Prophetic Exordium & Christological Hymn — D&C 76:1-10, 19-24",
   "tags": [
    "hymn",
    "theophany",
    "anaphora",
    "creation"
   ],
   "devices": [
    "<strong>Deuteronomic Heaven-and-Earth Summons (vv. 1–3):</strong> Opens with 'Hear, O ye heavens, and give ear, O earth' (echoing Deut 32:1 and Isa 1:2) and celebratory praise of God's unsearchable ways and enduring mercy.",
    "<strong>Beatitude &amp; Wisdom Promise (vv. 5–10):</strong> Promises that the Lord is 'merciful and gracious unto those who fear me' (v. 5) and promises unfolding 'deep things of God' and 'wonders of eternity' by the Spirit.",
    "<strong>Christological Creation &amp; Sonship Stanza (vv. 22–24):</strong> Builds a high hymnic declaration: 'That he lives! For we saw him, even on the right hand of God... that by him, and through him, and of him, the worlds are and were created, and the inhabitants thereof are begotten sons and daughters unto God.'"
   ],
   "translationLoss": "The prepositional triad 'by him, and through him, and of him' (v. 24) mirrors New Testament Christological hymnody (Col 1:16; Rom 11:36), elevating visionary narrative into formal liturgical confession."
  },
  "parallels": [
   {
    "ref": "Colossians 1:15–20 & Hebrews 1:1–4",
    "note": "Exalted Christology of cosmic creation through the Son and session at the right hand of God."
   },
   {
    "ref": "Romans 11:33–36",
    "note": "Doxological wonder at the depth of God's wisdom, unsearchable ways, and prepositional causality."
   }
  ],
  "allusions": [
   {
    "ref": "Deuteronomy 32:1 & Isaiah 1:2",
    "note": "Prophetic invocation of heavens and earth as cosmic covenant witnesses."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Unites a classical prophetic heaven-and-earth exordium with a lofty Christological creation hymn. Key Terms &amp; Motifs — Features 'Hear, O ye heavens', 'wonders of eternity', 'That he lives!', and 'begotten sons and daughters unto God'. Prose &amp; Canonical Context — Adds prophetic call-to-worship and cosmic Christology to data/08-doctrine-and-covenants.js."
 },
 {
  "key": "D&C 109:1-80",
  "title": "Dedicatory Prayer of the Kirtland Temple",
  "corpus": "bom",
  "verseNotes": {
   "script": "Thanks be to thy name, O Lord God of Israel, who keepest covenant and showest mercy unto thy servants who walk uprightly before thee, with all their hearts...",
   "dir": "ltr",
   "meter": "Formal liturgical temple dedicatory prayer modeled on Solomon's temple dedication (1 Kings 8), structured around repeated 'We ask thee, Holy Father...' petitions and closing with a universal 'Hosanna' doxology."
  },
  "poetics": {
   "title": "Dedicatory Prayer of the Kirtland Temple — D&C 109:1-80",
   "tags": [
    "liturgical-refrain",
    "anaphora",
    "repetition",
    "theophany"
   ],
   "devices": [
    "<strong>Covenant-Keeping Invocation (v. 1):</strong> Echoes Solomon's prayer ('O Lord God of Israel, who keepest covenant and showest mercy') while presenting the house built to God's name.",
    "<strong>Anaphoric 'We Ask Thee, Holy Father' Petitions (vv. 10–28):</strong> Creates liturgical cadence through recurring 'We ask thee, Holy Father...' clauses asking for glory to rest upon the people, armor of righteousness, and power going forth from the house.",
    "<strong>Closing Universal Acclamation (vv. 78–80):</strong> Crescendos into mingled voices with the heavenly choir—'Hosanna to God and the Lamb! And let these, thine anointed ones, be clothed with salvation, and thy saints shout aloud for joy. Amen, and Amen.'"
   ],
   "translationLoss": "Reading D&amp;C 109 silently as prose misses its antiphonal, congregational rhythm—moving from Solomonic temple petitions to the shouted 'Hosanna to God and the Lamb!' acclamation."
  },
  "parallels": [
   {
    "ref": "1 Kings 8:22–53",
    "note": "Solomon's temple dedication prayer invoking the covenant-keeping God of Israel and petitioning for prayers toward the house."
   },
   {
    "ref": "Wisdom of Solomon 9:1–18",
    "note": "Solomonic liturgical prayer for divine wisdom and sanctuary presence."
   }
  ],
  "allusions": [
   {
    "ref": "Psalm 132:8–9, 16 & Revelation 5:12–13 / 7:10",
    "note": "Anointed ones clothed with salvation, saints shouting for joy, and Hosanna/blessing to God and the Lamb."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Provides a sustained liturgical temple dedication prayer bridging Old Testament sanctuary devotion with Revelation-style heavenly worship. Key Terms &amp; Motifs — Anchors on 'keepest covenant and showest mercy', 'We ask thee, Holy Father', 'clothed with salvation', and 'Hosanna to God and the Lamb'. Prose &amp; Canonical Context — Completes data/08-doctrine-and-covenants.js with the primary communal liturgical prayer of the Restoration."
 }
]);

/* Added v1.14 from the Word-document expansion (tools/import record). */
window.registerPoeticPassages("cat-pearl", [
 {
  "key": "Moses 7:28-41, 48-54",
  "title": "Enoch's Vision — The Weeping of God, Heaven & Mother Earth",
  "corpus": "bom",
  "verseNotes": {
   "script": "And it came to pass that the God of heaven looked upon the residue of the people, and he wept; and Enoch bore record of it, saying: How is it that the heavens weep, and shed forth their tears as the rain upon the mountains?",
   "dir": "ltr",
   "meter": "Visionary cosmic lament dialogue alternating between Enoch's astonished questions ('How is it that the heavens weep... and thou canst weep?'), God's tender lament over workmanship and rebellion, and Mother Earth's personified cry of pain."
  },
  "poetics": {
   "title": "Enoch's Vision — The Weeping of God, Heaven & Mother Earth — Moses 7:28-41, 48-54",
   "tags": [
    "lament",
    "rhetorical-question",
    "metaphor",
    "theophany"
   ],
   "devices": [
    "<strong>Cosmic Weeping &amp; 'How Is It...?' Questions (vv. 28–31):</strong> Contrasts God's eternity, holiness, and throne of mercy with tears falling 'as the rain upon the mountains,' prompting Enoch's repeated 'How is it that thou canst weep?'",
    "<strong>Divine Parental Grief &amp; Prison Image (vv. 32–39):</strong> Frames humanity as 'the workmanship of mine own hands' to whom God gave knowledge and agency—'they are without affection, and they hate their own blood'—and depicts heavens weeping over spirits in prison.",
    "<strong>Personified Mother Earth's Lament (vv. 48–49):</strong> Gives voice to the earth itself: 'Wo, wo is me, the mother of men; I am pained, I am weary, because of the wickedness of my children. When shall I rest, and be cleansed from the filthiness which is gone forth out of me?'"
   ],
   "translationLoss": "Reading Moses 7 purely as apocalyptic prose obscures its dramatic three-voice lament structure—Enoch's wondering questions, the Creator's parental grief, and Mother Earth's personified dirge."
  },
  "parallels": [
   {
    "ref": "Jeremiah 9:1 & 20:7–18",
    "note": "Prophetic weeping and cosmic grief over human ruin and covenant betrayal."
   },
   {
    "ref": "Romans 8:22",
    "note": "The whole creation groaning and travailing together in pain until redemption."
   }
  ],
  "allusions": [
   {
    "ref": "Psalm 85:10 & Genesis 6:5–6",
    "note": "Mercy and truth going before God's face, and the Lord grieved at heart over wickedness on the earth."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Unites divine pathos, prophetic empathy, and creation's personified lament into a dramatic cosmic dialogue. Key Terms &amp; Motifs — Centers on 'How is it that thou canst weep?', 'workmanship of mine own hands', 'mercy and truth shall go before thy face', and 'Wo, wo is me, the mother of men'. Prose &amp; Canonical Context — Anchors data/09-pearl-of-great-price.js with one of the most distinctive visionary laments in Latter-day Saint scripture."
 },
 {
  "key": "Abraham 3:1-19",
  "title": "Poetic Hierarchy of Intelligences, Stars & Kolob",
  "corpus": "bom",
  "verseNotes": {
   "script": "And the Lord said unto me, by the Urim and Thummim, that Kolob was after the manner of the Lord, according to its times and seasons in the revolutions thereof...",
   "dir": "ltr",
   "meter": "Sapiential cosmological gradation poem built on parallel comparative chains ('If there be two things, and one be above the other... there shall be greater things above them') linking heavenly bodies/times with eternal intelligences."
  },
  "poetics": {
   "title": "Poetic Hierarchy of Intelligences, Stars & Kolob — Abraham 3:1-19",
   "tags": [
    "wisdom",
    "creation",
    "parallelism",
    "repetition"
   ],
   "devices": [
    "<strong>Gradational 'Greater Than' Chain (vv. 5–9, 16–19):</strong> Builds a step-by-step comparative ladder—moon above earth, sun above moon, Kolob nearest the throne of God, and one intelligence more intelligent than another—until reaching the Lord God ('I am more intelligent than they all').",
    "<strong>Conditional Logical Parallelism ('If... Then...', vv. 16–19):</strong> Uses formal sapiential conditionals ('If two things exist, and there be one above the other, there shall be greater things above them') to bridge astronomy and spirit-ontology.",
    "<strong>Cosmic Time &amp; Throne Proximity (vv. 3–4, 9):</strong> Contrasts one revolution of Kolob ('a thousand years according to the time appointed unto that whereon thou standest') with earthly reckoning."
   ],
   "translationLoss": "Treating Abraham 3 merely as astronomical prose misses its formal sapiential escalation—using celestial gradation ('greater than') as an ontological ladder ascending to God."
  },
  "parallels": [
   {
    "ref": "Job 38:31–33 & Psalm 8:3–4",
    "note": "Celestial ordinances, stars, and human wonder before the heavens."
   },
   {
    "ref": "Wisdom of Solomon 7:17–21",
    "note": "Sapiential knowledge of circuits of years, positions of stars, and cosmic order."
   }
  ],
  "allusions": [
   {
    "ref": "Genesis 15:5 & Psalm 90:4",
    "note": "Abrahamic star-seed promise and a thousand years in divine reckoning."
   }
  ],
  "studyNote": "Overview &amp; Literary Form — Complements Moses 7 with a structured sapiential-cosmological poem that moves from astronomical order to eternal intelligences. Key Terms &amp; Motifs — Highlights 'Kolob', 'times and seasons', 'greater things above them', and 'I am more intelligent than they all'. Prose &amp; Canonical Context — Completes data/09-pearl-of-great-price.js by pairing Enoch's cosmic lament (Moses 7) with Abraham's sapiential cosmology (Abraham 3)."
 }
]);
