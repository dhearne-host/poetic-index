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
