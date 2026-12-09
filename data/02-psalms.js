/* Psalms — 17 passages.
   One record per passage (see README-data.md for the schema). */
window.registerPoeticPassages("cat-psalms", [
  {
    key: "Psalm 2:1-12",
    title: "The Royal Messianic Psalm",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "לָמָּה רָגְשׁוּ גוֹיִם וּלְאֻמִּים יֶהְגּוּ־רִיק",
      translit: "Lamah ragshu goyim ul'umim yehgu-riq",
      meter: "Dramatic royal psalm moving from muttering nations and defiant kings to enthroned laughter, decree, and homage."
    },
    poetics: {
      title: "The Royal Messianic Psalm — Psalm 2:1–12",
      tags: [
        "chiasm",
        "sound-device",
        "irony"
      ],
      devices: [
        "<strong>Root &amp; Sound Echo (<em>ragshu / yehgu</em>):</strong> <em>ragshu</em> (tumult/thronging) and <em>yehgu</em> ('mutter/murmur/meditate,' used ironically here for empty scheming) pair with <em>riq</em> ('emptiness/vanity').",
        "<strong>Scoffing vs. Wrathful Speech:</strong> Contrasts the kings' boast (<em>n'natqa</em> / <em>nashlikha</em>) with the enthroned One laughing (<em>yiskhaq</em>) and speaking in wrath (<em>y'daber b'apo</em>)."
      ],
      translationLoss: "<em>Yehgu</em> is the same verb used in Psalm 1:2 for meditating on Torah, turned here into futile plotting—an ironic contrast that English 'plot/imagine' obscures."
    },
    chiasm: {
      title: "Chiastic Movement — Royal Messianic Psalm (Psalm 2:1–12)",
      pivot: "<strong>Center &amp; Pivot (C):</strong> The divine decree ('You are My Son; today I have begotten You') sits at the center, turning earthly rebellion (A/B) into invited submission and refuge (B'/A').",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' moves from 'nations/peoples' plotting in vain to 'blessed are all who take refuge in Him'; B/B' shifts from divine derision and wrath to warning kings and rulers to serve with fear.",
      lines: [
        "<strong>A:</strong> Nations (<em>goyim</em>) rage and peoples (<em>l'umim</em>) mutter emptiness against LORD and Anointed (vv. 1–3)",
        "<strong>B:</strong> Enthroned One laughs and speaks in wrath (vv. 4–6)",
        "<strong>C (Pivot):</strong> Decree of sonship ('You are My Son') and inheritance of the nations (vv. 7–9)",
        "<strong>B':</strong> Kings and rulers warned to be wise, serve with fear, and tremble (vv. 10–11)",
        "<strong>A':</strong> Homage/kiss to the Son; blessed ('ashrei) are all who take refuge in Him (v. 12)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 110:1-7",
        note: "Companion royal psalm exploring divine appointment, rule over nations, and sovereign authority."
      },
      {
        ref: "Acts 4:25-28",
        note: "Quotes Psalm 2:1–2 in a communal prayer interpreting opposition against God's anointed servant."
      }
    ],
    allusions: [
      {
        ref: "Acts 4:25-26",
        note: "Acts 4:25–26 quotes Psalm 2:1–2 in framing opposition to Jesus as fulfilled scriptural pattern."
      },
      {
        ref: "2 Samuel 7:12-16",
        note: "Draws on the Nathan oracle's royal sonship and everlasting house promise to David."
      }
    ],
    studyNote: "Overview & Literary Form — A dramatic royal psalm staging tension between rebellious nations/kings, enthroned divine laughter, and the decree of sonship. Key Terms & Motifs — Centers on 'You are My Son; today I have begotten You' and calls rulers to wise homage and refuge. Prose & Canonical Context — Reads alongside the Davidic covenant oracle in 2 Samuel 7:12–16 (Sefaria; BibleHub) and early Christian prayer in Acts 4:25–28."
  },
  {
    key: "Psalm 8:1-9",
    title: "Majesty of God and Human Dignity",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "יְהוָה אֲדֹנֵינוּ מָה־אַדִּיר שִׁמְךָ בְּכָל־הָאָרֶץ",
      translit: "Yhvh 'adoneinu mah-'addir shimkha bkhol-ha-'aretz",
      meter: "Hymn of praise enclosed by an identical opening-and-closing refrain and pairing ''enosh' with 'ben-'adam'."
    },
    poetics: {
      title: "Majesty of God and Human Dignity — Psalm 8:1–9",
      tags: [
        "inclusio",
        "parallelism"
      ],
      devices: [
        "<strong>Envelope Inclusio:</strong> Opens and closes with 'O LORD, our Lord, how majestic is Your name in all the earth!'",
        "<strong>Humanity Pair:</strong> Couples <em>'enosh</em> (frail mortal) with <em>ben-'adam</em> (child of humanity)."
      ],
      translationLoss: "Traditional English 'man / son of man' can obscure the contrast between mortal frailty (<em>'enosh</em>) and human lineage (<em>ben-'adam</em>)."
    },
    parallels: [
      {
        ref: "Psalm 19:1-14",
        note: "Pairs with Psalm 19 in celebrating divine glory revealed across creation."
      },
      {
        ref: "Hebrews 2:6-8",
        note: "Quotes Psalm 8:4–6 at length to explore humanity's crown of glory/honor and subjection of all things."
      }
    ],
    allusions: [
      {
        ref: "Hebrews 2:6-8",
        note: "Hebrews 2:6–8 quotes Psalm 8:4–6 in exploring humanity's destiny and Christ's exaltation."
      },
      {
        ref: "Genesis 1:26-28",
        note: "Echoes the Genesis 1 creation mandate over birds of the air, fish of the sea, and creatures of the field."
      }
    ],
    studyNote: "Overview & Literary Form — A hymn of praise framed by an envelope inclusio, admiring God's majesty in the heavens and humanity's crowned place in creation. Key Terms & Motifs — Asks 'What is a human being that You are mindful of him?' and pairs crowned glory/honor with care for creation. Prose & Canonical Context — Pairs lyric praise with Genesis 1:26–28 (Sefaria; BibleHub) and is quoted extensively in Hebrews 2:6–9."
  },
  {
    key: "Psalm 19:1-14",
    title: "The Heavens Declare & Praise of Torah",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "הַשָּׁמַיִם מְסַפְּרִים כְּבוֹד־אֵל · אֵין־אֹמֶר וְאֵין דְּבָרִים בְּלִי נִשְׁמָע קוֹלָם",
      translit: "Ha-shamayim m'saprim k'vod-el · 'ein-'omer ve-'ein dvarim bli nishma' qolam",
      meter: "Bipartite poem pivoting from wordless cosmic witness and solar similes to six synonyms for Torah."
    },
    poetics: {
      title: "The Heavens Declare &amp; Praise of Torah — Psalm 19:1–14",
      tags: [
        "chiasm",
        "paradox"
      ],
      devices: [
        "<strong>Silent Speech Paradox:</strong> Combines 'no speech (<em>'omer</em>), no words (<em>dvarim</em>)' with 'their voice (<em>qolam</em>) is heard'.",
        "<strong>Cosmic-to-Torah Pivot:</strong> Moves from solar imagery to six terms for divine instruction and statutes."
      ],
      translationLoss: "The contrast between unvoiced cosmic witness in vv. 1–6 and articulate Torah instruction in vv. 7–14 anchors the poem's unity."
    },
    chiasm: {
      title: "Chiastic Bipartite Structure — Psalm 19:1–14",
      pivot: "<strong>Center &amp; Pivot (C):</strong> The sixfold praise of Torah, statutes, precepts, commandments, fear, and ordinances (vv. 7–11) bridges silent cosmic revelation (vv. 1–6) and inward heart/mouth devotion (vv. 12–14).",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' frames speech and glory—from heavens declaring God's glory to 'words of my mouth and meditation of my heart' before God as 'my Rock and my Redeemer' (<em>Tzuri v'Go'ali</em>); B/B' pairs solar all-seeing heat with hidden/presumptuous faults.",
      lines: [
        "<strong>A:</strong> Heavens declare glory of God; firmament proclaims handiwork without speech or words (vv. 1–4a)",
        "<strong>B:</strong> Sun's circuit from one end of heaven to the other, nothing hidden from its heat (vv. 4b–6)",
        "<strong>C (Pivot):</strong> Sixfold praise of Torah, testimony, statutes, commandment, fear, and rules—sweeter than honey (vv. 7–11)",
        "<strong>B':</strong> Plea for discernment and cleansing from hidden faults and presumptuous sins (vv. 12–13)",
        "<strong>A':</strong> Words of mouth and meditation of heart acceptable before LORD, my Rock and Redeemer (v. 14)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 8:1-9",
        note: "Shares cosmic majesty themes with Psalm 8 before turning to Torah."
      },
      {
        ref: "Psalm 119:1-176",
        note: "Expands Psalm 19's second half into a massive acrostic celebration of God's word, testimonies, statutes, and precepts."
      }
    ],
    allusions: [
      {
        ref: "Deuteronomy 4:5-8",
        note: "Echoes Deuteronomy's praise of righteous statutes and ordinances that give wisdom and discernment."
      }
    ],
    studyNote: "Overview & Literary Form — A bipartite psalm moving from wordless cosmic witness and the sun's course to six terms celebrating Torah's reviving wisdom. Key Terms & Motifs — Bridges creation's silent glory with inward prayer for cleansing and acceptance before God as Rock and Redeemer. Prose & Canonical Context — Bridges creation witness and Torah devotion (Psalm 19 on Sefaria; BibleHub), resonating with Deuteronomy's view of righteous statutes (Deut 4:5–8)."
  },
  {
    key: "Psalm 22:1-31",
    title: "Cry of Abandonment to Trust",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "אֵלִי אֵלִי לָמָה עֲזַבְתָּנִי · וְאַתָּה קָדוֹשׁ",
      translit: "'Eli 'eli lamah 'azavtani · ve-'attah qadosh",
      meter: "Individual lament turning sharply from raw abandonment to confession of divine holiness and global praise."
    },
    poetics: {
      title: "Cry of Abandonment to Trust — Psalm 22:1–31",
      tags: [
        "antithesis",
        "metaphor"
      ],
      devices: [
        "<strong>Lament Pivot (<em>va-'attah qadosh</em>):</strong> Shifts from raw complaint ('far from my salvation') to confession of God's holiness enthroned on Israel's praises (<em>yoshev t'hilot yisrael</em>).",
        "<strong>Simile of Utter Helplessness:</strong> Compares poured-out strength to water (<em>ka-mayim nishpakhti</em>) and parched throat to a potsherd (<em>kheres</em>)."
      ],
      translationLoss: "The structural turn at verse 3 ('Yet You are holy...') marks a classic lament-to-trust hinge that can get lost if read as a single unbroken complaint."
    },
    parallels: [
      {
        ref: "Psalm 130:1-8",
        note: "Shares the movement from deep distress and crying out toward trust and redemption."
      },
      {
        ref: "Matthew 27:39-46",
        note: "Narrative account echoing Psalm 22's opening cry ('My God, my God, why have You forsaken me?') and mocking taunts."
      }
    ],
    allusions: [
      {
        ref: "Matthew 27:46",
        note: "Matthew 27:46 preserves the opening Aramaic/Hebrew cry of Psalm 22:1 on the cross."
      },
      {
        ref: "John 19:23-24",
        note: "Explicitly cites Psalm 22:18 regarding dividing garments and casting lots for clothing."
      }
    ],
    studyNote: "Overview & Literary Form — An individual lament moving from agonizing abandonment and surrounding adversaries to confident trust and assembly-wide praise. Key Terms & Motifs — Opens with 'My God, my God, why have You forsaken me?' and pivots on God's holiness to vows of global praise. Prose & Canonical Context — Stands as a landmark individual lament (Psalm 22 on Sefaria; BibleHub) whose imagery of mockery, thirst, and garments echoes prominently in Passion narratives such as Matthew 27:39–46."
  },
  {
    key: "Psalm 23:1-6",
    title: "The LORD Is My Shepherd",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "יְהוָה רֹעִי לֹא אֶחְסָר",
      translit: "Yhvh ro'i lo 'ehsar",
      meter: "Confessional psalm shifting smoothly from shepherd-and-pasture metaphors to festal table hospitality."
    },
    poetics: {
      title: "The LORD Is My Shepherd — Psalm 23:1–6",
      tags: [
        "metaphor",
        "inclusio",
        "antithesis"
      ],
      devices: [
        "<strong>Pasture-to-Banquet Metaphor Shift:</strong> Moves smoothly from shepherd, green pastures (<em>n'ot deshe</em>), still waters, and valley of deep shadow/gloom (<em>gei tzalmavet</em>) to host, anointing oil, overflowing cup, and dwelling in the house of the LORD.",
        "<strong>Goodness &amp; Steadfast Love Pursuit:</strong> Pairs <em>tov</em> ('goodness') and <em>khesed</em> ('steadfast love/mercy') pursuing the speaker all the days of life (<em>kol-ymei khayyay</em>)."
      ],
      translationLoss: "<em>Gei tzalmavet</em> ('valley of deep gloom/shadow of death') is a compound/poetic word for dense darkness and mortal dread that English 'shadow of death' renders as a specific death-metaphor."
    },
    parallels: [
      {
        ref: "Psalm 121:1-8",
        note: "Complements Psalm 23's shepherding imagery with Psalm 121's assurance of constant guarding and protection."
      },
      {
        ref: "John 10:11-16",
        note: "Develops shepherd care, leading out, and knowing/guiding the flock in extended discourse."
      }
    ],
    allusions: [
      {
        ref: "John 10:11",
        note: "John 10 draws on Old Testament shepherd imagery in portraying Jesus as the good shepherd."
      },
      {
        ref: "Ezekiel 34:11-16",
        note: "Echoes shepherd-and-pasture imagery where God personally seeks, gathers, and feeds the flock."
      }
    ],
    studyNote: "Overview & Literary Form — A tender confessional psalm blending pastoral shepherding imagery with festal table hospitality in God's house. Key Terms & Motifs — Moves from green pastures, still waters, and dark valleys to anointing oil, overflowing cup, goodness, and khesed. Prose & Canonical Context — Pairs pastoral refuge with table hospitality (Psalm 23 on Sefaria; BibleHub), resonating with prophetic shepherd promises in Ezekiel 34:11–16."
  },
  {
    key: "Psalm 24:1-10",
    title: "Earth's Foundation & King of Glory",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "לַיהוָה הָאָרֶץ וּמְלוֹאָהּ תֵּבֵל וְיֹשְׁבֵי בָהּ · שְׂאוּ שְׁעָרִים רָאשֵׁיכֶם",
      translit: "L'yhvh ha-'aretz um'lo'ah tevel v'yoshvei vah · s'u sh'arim rasheikhem",
      meter: "Processional temple-gate liturgy moving from earth-ownership and clean hands to antiphonal 'King of Glory' acclamations."
    },
    poetics: {
      title: "Earth's Foundation &amp; King of Glory — Psalm 24:1–10",
      tags: [
        "chiasm",
        "antiphony",
        "parallelism"
      ],
      devices: [
        "<strong>Antiphonal Gate Dialogue:</strong> Shifts from cosmic ownership (vv. 1–2) and ethical ascent ('clean hands and pure heart,' vv. 3–6) to a dramatic gate exchange ('Lift up your heads, O gates... Who is this King of glory?', vv. 7–10).",
        "<strong>Divine Title Expansion:</strong> Moves from 'the LORD strong and mighty, the LORD mighty in battle' to 'the LORD of hosts, He is the King of glory'."
      ],
      translationLoss: "Without marking the speaker shifts, the liturgical call-and-response between temple approachers and gatekeepers can read as a single monologue."
    },
    chiasm: {
      title: "Chiastic Movement — Earth, Ascent &amp; King of Glory (Psalm 24:1–10)",
      pivot: "<strong>Center &amp; Pivot (C):</strong> 'This is the generation of those who seek Him, who seek Your face, O God of Jacob' (v. 6) links inner integrity (vv. 3–5) with the entry of the King of Glory (vv. 7–10).",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' opens with 'the earth and its fullness' belonging to the LORD and closes with 'the LORD of hosts, He is the King of glory'; B/B' moves from who may ascend the holy hill to commanding ancient gates to lift up their heads.",
      lines: [
        "<strong>A:</strong> To the LORD belongs the earth and its fullness, the world and those who dwell therein (vv. 1–2)",
        "<strong>B:</strong> Who shall ascend the hill of the LORD? Clean hands, pure heart, no lifted soul to vanity (vv. 3–5)",
        "<strong>C (Pivot):</strong> Such is the generation of those who seek Him, who seek Your face, O Jacob (v. 6)",
        "<strong>B':</strong> Lift up your heads, O gates, and be lifted up, O ancient doors, that the King of glory may enter (vv. 7, 9)",
        "<strong>A':</strong> Who is this King of glory? The LORD strong and mighty / The LORD of hosts, He is the King of glory (vv. 8, 10)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 46:1-11",
        note: "Connects with Psalm 46 around divine sovereignty, sacred space, and kingship."
      },
      {
        ref: "2 Samuel 6:12-19",
        note: "Narrative procession bringing the ark into the City of David with shouting, horns, and sacrifice."
      }
    ],
    allusions: [
      {
        ref: "Deuteronomy 10:14",
        note: "Shares the confession that the earth and all that is in it belong to YHWH."
      }
    ],
    studyNote: "Overview & Literary Form — A temple-ascent and gate-procession psalm moving from earth's ownership and clean hands to antiphonal cries for the King of Glory. Key Terms & Motifs — Links integrity of heart/hands with seeking God's face and opening ancient gates to the LORD of hosts. Prose & Canonical Context — Often associated with sanctuary/ark procession liturgies (Psalm 24 on Sefaria; BibleHub), comparable to the ark procession in 2 Samuel 6:12–19."
  },
  {
    key: "Psalm 42-43:1-5",
    title: "As a Deer Pants for Flowing Streams (Twin Maskil Lament)",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "כְּאַיָּל תַּעֲרֹג עַל־אֲפִיקֵי־מָיִם כֵּן נַפְשִׁי תַּעֲרֹג אֵלֶיךָ אֱלֹהִים · לָמָה תִּשְׁתּוֹחֲחִי נַפְשִׁי וּמָה־תֶּהֱמִי עָלָי",
      translit: "K'ayyal ta'arog 'al-'afiqei-mayim ken nafshi ta'arog 'eleikha 'elohim · lamah tishtokhakhi nafshi u-mah-tehemi 'alay",
      meter: "Three-stanza lament across Psalms 42–43 unified by a recurring refrain ('Lamah tishtokhakhi nafshi...', 'Why are you cast down, O my soul...') and framed by thirst/water imagery."
    },
    poetics: {
      title: "As a Deer Pants for Flowing Streams — Psalm 42–43:1–5",
      tags: [
        "chiasm",
        "refrain",
        "metaphor"
      ],
      devices: [
        "<strong>Thirst &amp; Wadi-Bed Yearning (<em>'Arog</em>):</strong> <em>K'ayyal ta'arog 'al-'afiqei-mayim</em> ('As a deer pants/yearns over water-channels') links arid thirst with longing for God's presence.",
        "<strong>Three-Stanza Refrain:</strong> <em>Lamah tishtokhakhi nafshi...</em> ('Why are you cast down, O my soul...') recurs across 42:5, 42:11, and 43:5 as an internal check-in."
      ],
      translationLoss: "<em>'Arog</em> conveys intense, thirsty longing at dry stream-beds that 'longs' or 'pants' alone can flatten if detached from the wadi imagery."
    },
    chiasm: {
      title: "Chiastic Arc — Twin Maskil Lament (Psalm 42–43:1–5)",
      pivot: "<strong>Center &amp; Pivot (C / C'):</strong> The recurring refrain—'Why are you cast down, O my soul... Hope in God' (42:5, 11; 43:5)—serves as the structural hinge between sanctuary memory/surge and restored ascent.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' frames thirsting for God in exile from the sanctuary (42:1–3) with pleading for light and truth to bring the speaker to God's holy hill and altar (43:1–5); B/B' balances joyful festive procession (42:4) with deep calling to deep and sweeping waves (42:6–10).",
      lines: [
        "<strong>A:</strong> Thirsting for God in exile from the sanctuary, weeping day and night (42:1–3)",
        "<strong>B:</strong> Memory of leading the festive throng to the house of God (42:4)",
        "<strong>C (Pivot):</strong> Refrain — 'Why are you cast down, O my soul... Hope in God, for I shall again praise Him' (42:5)",
        "<strong>B':</strong> Deep calling to deep, waves and breakers sweeping over amid Jordan/Hermon/Mizar (42:6–10)",
        "<strong>C' (Pivot):</strong> Refrain — 'Why are you cast down, O my soul... Hope in God' (42:11)",
        "<strong>A':</strong> Plea for vindication and sending out light and truth to bring the speaker to God's holy hill and altar, culminating in the final refrain (43:1–5)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 22:1-31",
        note: "Resonates with Psalm 22 in sustaining hope and praise amid intense sorrow and alienation."
      },
      {
        ref: "Psalm 43:1-5",
        note: "Completes the three-stanza lament and culminates in the third occurrence of the refrain ('Why are you cast down, O my soul...')."
      }
    ],
    allusions: [
      {
        ref: "1 Samuel 1:10-16",
        note: "Resonates with deep-sorrow prayer and weeping in distress before the sanctuary."
      }
    ],
    studyNote: "Overview & Literary Form — A three-stanza lament split across Psalms 42 and 43 in Masoretic numbering, held together by a recurring refrain of hope in God. Key Terms & Motifs — Pairs thirsty longing and sweeping waters with memories of festive procession and prayer for light and truth to lead to God's altar. Prose & Canonical Context — Reading Psalm 42 and Psalm 43 together on Sefaria (BibleHub) restores the unified three-stanza structure broken across two chapter numbers."
  },
  {
    key: "Psalm 46:1-11",
    title: "God Is Our Refuge and Stronghold",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "אֱלֹהִים לָנוּ מַחֲסֶה וָעֹז · הַרְפוּ וּדְעוּ כִּי־אָנֹכִי אֱלֹהִים",
      translit: "'Elohim lanu makhsseh va-oz · harfu ude'u ki-'anokhi 'elohim",
      meter: "Zion/refuge hymn punctuated by refrains and 'Selah', turning toward the imperative 'harfu' ('desist/stand down')."
    },
    poetics: {
      title: "God Is Our Refuge and Stronghold — Psalm 46:1–11",
      tags: [
        "chiasm",
        "refrain"
      ],
      devices: [
        "<strong>Refrain &amp; <em>Selah</em> Pauses:</strong> 'The LORD of hosts is with us...' punctuates the stanzas.",
        "<strong>Authoritative Imperative (<em>Harfu</em>):</strong> <em>Harfu ude'u</em> calls warring nations to desist/stand down rather than merely sit quietly."
      ],
      translationLoss: "Translating <em>harfu</em> simply as 'Be still' can soften a firm command to cease hostile striving amid shattered weapons."
    },
    chiasm: {
      title: "Chiastic Stanzas — God Is Our Refuge (Psalm 46:1–11)",
      pivot: "<strong>Center &amp; Pivot (C):</strong> 'The LORD of hosts is with us; the God of Jacob is our fortress' (v. 7) anchors the center as roaring waters and tottering kingdoms give way to God's voice.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' pairs unshakeable refuge amid cosmic upheaval with the imperative 'Desist (<em>Harfu</em>) and know that I am God' and the closing refrain; B/B' balances the quiet river gladdening God's city with God making wars cease to the ends of the earth.",
      lines: [
        "<strong>A:</strong> God is our refuge and strength; though earth changes and waters roar, we will not fear (vv. 1–3)",
        "<strong>B:</strong> A river whose streams make glad the city of God; God in the midst of her (vv. 4–5)",
        "<strong>C (Pivot):</strong> Nations uproar, kingdoms totter; God utters His voice, earth melts; LORD of hosts is with us (vv. 6–7)",
        "<strong>B':</strong> Come see desolations; God makes wars cease to ends of earth; bows broken, spears snapped, shields burned (vv. 8–9)",
        "<strong>A':</strong> 'Desist (<em>Harfu</em>) and know that I am God; exalted among nations and earth'; LORD of hosts is with us (vv. 10–11)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 24:1-10",
        note: "Pairs with Psalm 24 in celebrating God's presence and royal authority."
      },
      {
        ref: "2 Kings 19:32-35",
        note: "Narrative counterpart depicting God defending Zion/Jerusalem from besieging forces without human battle."
      }
    ],
    allusions: [
      {
        ref: "Ezekiel 47:1-12",
        note: "Echoes the motif of a gladdening river associated with God's dwelling/sanctuary."
      }
    ],
    studyNote: "Overview & Literary Form — A Zion refuge hymn structured in stanzas marked by Selah and a refrain declaring that the LORD of hosts is with us. Key Terms & Motifs — Contrasts shaking mountains and roaring waters with a gladdening river, shattered weapons, and the call to desist/know God. Prose & Canonical Context — Celebrates Zion refuge amid cosmic turmoil (Psalm 46 on Sefaria; BibleHub), echoing deliverance narratives like 2 Kings 19:32–35."
  },
  {
    key: "Psalm 51:1-19",
    title: "Create in Me a Clean Heart",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "לֵב טָהוֹר בְּרָא־לִי אֱלֹהִים וְרוּחַ נָכוֹן חַדֵּשׁ בְּקִרְבִּי",
      translit: "Lev tahor b'ra-li 'elohim v'ruakh nakhon khadesh b'qirbi",
      meter: "Penitential prayer using creation vocabulary (bara') for inner renewal and contrasting contrition with external sacrifice."
    },
    poetics: {
      title: "Create in Me a Clean Heart — Psalm 51:1–19",
      tags: [
        "metaphor",
        "antithesis"
      ],
      devices: [
        "<strong>Creation Verb (<em>bara'</em>):</strong> Uses <em>bara'</em> ('create,' used in Genesis 1 for divine creation) for inner renewal of heart and spirit.",
        "<strong>Broken Spirit &amp; Broken Heart (<em>ruakh nishbarah / lev-nishbar v'nidkeh</em>):</strong> Pairs contrition with the claim that God will not despise (<em>lo tivzeh</em>) a humbled spirit."
      ],
      translationLoss: "Using <em>bara'</em> ('create') rather than merely 'make' or 'cleanse' signals that inner renewal is an act of re-creation."
    },
    parallels: [
      {
        ref: "Psalm 130:1-8",
        note: "Shares penitential depth, awareness of iniquity, and reliance on divine mercy and forgiveness."
      },
      {
        ref: "2 Samuel 12:13-14",
        note: "Prose narrative context traditionally paired with Psalm 51's confession of sin against God and plea for blotting out iniquity."
      }
    ],
    allusions: [
      {
        ref: "Genesis 1:1",
        note: "Psalm 51:10 uses bara' ('create'), echoing Genesis 1's verb for divine creation."
      },
      {
        ref: "Genesis 1:1",
        note: "Uses the creation verb bara' to ask for an inward new creation rather than surface mending."
      }
    ],
    studyNote: "Overview & Literary Form — A deeply inward penitential prayer pleading for blotting out transgression, inner renewal, and restoration of joy. Key Terms & Motifs — Uses the creation verb bara' for a clean heart and contrasts outward sacrifices with a broken and contrite spirit. Prose & Canonical Context — Traditionally linked with David's penitence after Nathan's rebuke (2 Samuel 11–12 on Sefaria; BibleHub), moving from inner re-creation to true contrition."
  },
  {
    key: "Psalm 90:1-17",
    title: "A Prayer of Moses, the Man of God",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "לִמְנוֹת יָמֵינוּ כֵּן הוֹדַע וְנָבִא לְבַב חָכְמָה",
      translit: "Limnot yameinu ken hoda' vnav' l'vav khokhmah",
      meter: "Lament and petition contrasting eternal divine endurance with ephemeral human days and numbering time wisely."
    },
    poetics: {
      title: "A Prayer of Moses, the Man of God — Psalm 90:1–17",
      tags: [
        "chiasm",
        "antithesis"
      ],
      devices: [
        "<strong>Eternity vs. Brevity:</strong> Contrasts <em>me'olam 'ad-'olam</em> ('from everlasting to everlasting') with fleeting grass and brief days.",
        "<strong>Numbering Days for Wisdom:</strong> <em>Limnot yameinu</em> links finite time with cultivating a wise heart (<em>l'vav khokhmah</em>)."
      ],
      translationLoss: "The Hebrew idiom for bringing in a heart of wisdom ties wisdom directly to finite mortal time."
    },
    chiasm: {
      title: "Chiastic Arc — Prayer of Moses (Psalm 90:1–17)",
      pivot: "<strong>Center &amp; Pivot (C):</strong> Human mortality under divine anger—seventy or eighty years swiftly passing away (vv. 7–11)—marks the turning point from lament to petition for wisdom and <em>khesed</em>.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' frames eternal divine dwelling ('from everlasting to everlasting') with establishing 'the work of our hands' (<em>ma'aseh yadeinu</em>); B/B' contrasts returning mortals to dust/grass with numbering days for a heart of wisdom and returning to compassion.",
      lines: [
        "<strong>A:</strong> Lord, You have been our dwelling place; from everlasting to everlasting You are God (vv. 1–2)",
        "<strong>B:</strong> You turn mortals back to dust; a thousand years like yesterday or a watch in the night; swept away like grass (vv. 3–6)",
        "<strong>C (Pivot):</strong> Consumed by anger; hidden iniquities in light of Your face; seventy or eighty years, soon gone and we fly away (vv. 7–11)",
        "<strong>B':</strong> Teach us to number our days that we may get a heart of wisdom; return, O LORD! How long? (vv. 12–13)",
        "<strong>A':</strong> Satisfy us in the morning with steadfast love (<em>khesed</em>); establish the work of our hands upon us (vv. 14–17)"
      ]
    },
    parallels: [
      {
        ref: "Ecclesiastes 12:1-7",
        note: "Parallels Ecclesiastes 12 in reflecting on human transience, mortality, and wisdom before God."
      },
      {
        ref: "Psalm 102:24-27",
        note: "Shares meditation on God's enduring years across generations against fleeting human days."
      }
    ],
    allusions: [
      {
        ref: "2 Peter 3:8",
        note: "2 Peter 3:8 echoes Psalm 90:4's comparison between a thousand years and a single day before the Lord."
      },
      {
        ref: "Genesis 3:19",
        note: "Echoes human return to dust and mortal transience."
      }
    ],
    studyNote: "Overview & Literary Form — A wisdom-inflected communal lament and prayer contrasting God's eternal dwelling with human transience and brief years. Key Terms & Motifs — Prays to number days for a heart of wisdom and asks for morning satisfaction in khesed and established work. Prose & Canonical Context — Attributed to Moses (Psalm 90 on Sefaria; BibleHub), turning awareness of brief mortal days into a prayer for wisdom and steadfast love."
  },
  {
    key: "Psalm 103:1-22",
    title: "Bless the LORD, O My Soul",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "בָּרֲכִי נַפְשִׁי אֶת־יְהוָה וְכָל־קְרָבַי אֶת־שֵׁם קָדְשׁוֹ",
      translit: "Barkhi nafshi 'et-yhvh v'khol-q'ravay 'et-shem qodsho",
      meter: "Hymn of praise framed by an inclusio ('Bless the LORD, O my soul') and expansive spatial similes of khesed and forgiveness."
    },
    poetics: {
      title: "Bless the LORD, O My Soul — Psalm 103:1–22",
      tags: [
        "inclusio",
        "metaphor"
      ],
      devices: [
        "<strong>Inclusio Framing the Psalm:</strong> Opens and closes with <em>Barkhi nafshi 'et-yhvh</em> ('Bless the LORD, O my soul'), enclosing forgiveness, healing, redemption, and covenant compassion (<em>rakhamim</em>).",
        "<strong>Vastness &amp; Distance Metaphors:</strong> Measures covenant steadfastness (<em>khesed</em>) as 'high as the heavens above the earth' and removes transgressions 'as far as east is from west' (<em>k'rokhoq mizrakh mi-ma'arav</em>)."
      ],
      translationLoss: "<em>Rakhamim</em> ('compassion/mercy') shares its root with <em>rekhem</em> ('womb'), giving divine tenderness a visceral maternal resonance that 'mercy' alone doesn't show."
    },
    parallels: [
      {
        ref: "Psalm 139:1-24",
        note: "Pairs with Psalm 139 in celebrating God's intimate knowledge of human frailty and steadfast love."
      },
      {
        ref: "Exodus 34:6-7",
        note: "Draws directly on the Sinai revelation of YHWH as compassionate, gracious, slow to anger, and abounding in steadfast love (khesed)."
      }
    ],
    allusions: [
      {
        ref: "Genesis 2:7",
        note: "Recalls human frailty ('He knows our frame; He remembers that we are dust') alongside tender parental compassion."
      }
    ],
    studyNote: "Overview & Literary Form — An expansive hymn of praise framed by an inclusio ('Bless the LORD, O my soul'), cataloguing forgiveness, healing, and covenant mercy. Key Terms & Motifs — Evokes fatherly/maternal compassion (rakhamim), far-removed transgression, and heavens-high steadfast love (khesed). Prose & Canonical Context — Expanse of praise (Psalm 103 on Sefaria; BibleHub) rooted in the covenantal self-revelation of Exodus 34:6–7."
  },
  {
    key: "Psalm 110:1-7",
    title: "Right-Hand Enthronement & Melchizedek",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "נְאֻם יְהוָה לַאדֹנִי שֵׁב לִימִינִי · אַתָּה כֹהֵן לְעוֹלָם עַל־דִּבְרָתִי מַלְכִּי־צֶדֶק",
      translit: "N'um yhvh la'doni shev limini · 'attah khohen l'olam 'al-divrati malki-tzedeq",
      meter: "Dual-oracle royal psalm pairing right-hand enthronement with eternal Melchizedek-order priesthood."
    },
    poetics: {
      title: "Right-Hand Enthronement &amp; Melchizedek — Psalm 110:1–7",
      tags: [
        "parallelism",
        "metaphor"
      ],
      devices: [
        "<strong>Bipartite Divine Oracles (<em>N'um</em>):</strong> Anchored by two solemn oracle declarations—'Sit at My right hand' (v. 1) and 'You are a priest forever after the order of Melchizedek' (v. 4).",
        "<strong>Dew of Dawn &amp; Brook Imagery:</strong> Blends royal war imagery with poetic metaphors of youth's dew (<em>tal yaldutekha</em>) and drinking from the brook by the way (<em>min-ha-nakhal ba-derekh</em>)."
      ],
      translationLoss: "<em>'Al-divrati malki-tzedeq</em> ('according to the manner/word of Melchizedek') carries an ancient Jerusalemite kingship-priesthood resonance that English paraphrases simplify."
    },
    parallels: [
      {
        ref: "Psalm 2:1-12",
        note: "Companion royal psalm examining divine appointment and rule."
      },
      {
        ref: "Hebrews 7:15-21",
        note: "Develops Psalm 110:4 ('a priest forever according to the order of Melchizedek') in argument for an enduring priesthood."
      }
    ],
    allusions: [
      {
        ref: "Mark 12:36",
        note: "Mark 12:36 cites Psalm 110:1 ('The Lord said to my Lord, Sit at My right hand') in temple debate."
      },
      {
        ref: "Hebrews 7:17",
        note: "Hebrews 7:17 quotes Psalm 110:4 in arguing for an enduring priesthood after the order of Melchizedek."
      },
      {
        ref: "Genesis 14:18-20",
        note: "Refers to the ancient figure of Melchizedek appearing in Abraham's narrative in Genesis 14."
      },
      {
        ref: "Mark 12:35-37",
        note: "Cites Psalm 110:1 in temple debate on David's son and Lord."
      }
    ],
    studyNote: "Overview & Literary Form — A compact royal psalm containing two solemn divine oracles—one of right-hand rule and one of eternal priesthood after Melchizedek. Key Terms & Motifs — Combines 'Sit at My right hand,' subjugation of foes, and perpetual priesthood 'after the order of Melchizedek'. Prose & Canonical Context — Links royal enthronement and Melchizedek priesthood (Psalm 110 on Sefaria; BibleHub), echoing Genesis 14:18–20 and echoed across New Testament texts like Hebrews 7:15–21."
  },
  {
    key: "Psalm 121:1-8",
    title: "I Lift Up My Eyes to the Hills",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "אֶשָּׂא עֵינַי אֶל־הֶהָרִים מֵאַיִן יָבֹא עֶזְרִי · יְהוָה יִשְׁמָר־צֵאתְךָ וּבוֹאֶךָ",
      translit: "'Essa 'einay 'el-heharim me-'ayin yavo 'ezri · yhvh yishmar-tzetkha uvo'ekha",
      meter: "Song of Ascents built on interlocking concatenation ('shamar' / 'guard/keep') and antithetic sun-and-shade protection."
    },
    poetics: {
      title: "I Lift Up My Eyes to the Hills — Psalm 121:1–8",
      tags: [
        "chiasm",
        "concatenation",
        "antithesis"
      ],
      devices: [
        "<strong>Concatenation / Staircase Catchwords (<em>Shamar</em>):</strong> Repeats <em>shamar</em> ('guard/keep/watch over') six times across vv. 3–8, chaining each line to the next like links in a watchman's chain.",
        "<strong>Sun-and-Moon Merism:</strong> Contrasts 'the sun shall not strike you by day, nor the moon by night' to express round-the-clock protection."
      ],
      translationLoss: "<em>Shamar</em> ('guard/keep/preserve') is the linchpin verb of the entire psalm; translating it with varied English synonyms ('keep,' 'watch,' 'protect') can hide its deliberate chain-link repetition."
    },
    chiasm: {
      title: "Chiastic Watchman Structure — Psalm 121:1–8",
      pivot: "<strong>Center &amp; Pivot (C):</strong> 'Behold, He who keeps Israel will neither slumber nor sleep' (v. 4) stands at the heart of the poem, answering the opening question of where help comes from.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' opens with 'my help (<em>'ezri</em>) comes from the LORD, who made heaven and earth' and closes with 'the LORD will keep your going out and your coming in from this time forth and forevermore'; B/B' pairs 'He will not let your foot be moved / He who keeps you will not slumber' with 'the LORD is your keeper / your shade on your right hand' and sun/moon protection.",
      lines: [
        "<strong>A:</strong> I lift up my eyes to the hills—from where does my help come? My help comes from the LORD, Maker of heaven and earth (vv. 1–2)",
        "<strong>B:</strong> He will not let your foot be moved; He who keeps you (<em>shomrekha</em>) will not slumber (v. 3)",
        "<strong>C (Pivot):</strong> Behold, He who keeps Israel (<em>shomer yisrael</em>) will neither slumber nor sleep (v. 4)",
        "<strong>B':</strong> The LORD is your keeper (<em>shomrekha</em>); the LORD is your shade on your right hand; no harm by sun or moon (vv. 5–6)",
        "<strong>A':</strong> The LORD will keep you (<em>yishmorkha</em>) from all evil; He will keep your life; going out and coming in now and forever (vv. 7–8)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 23:1-6",
        note: "Complements Psalm 121's watchful keeper with Psalm 23's guiding shepherd."
      },
      {
        ref: "Psalm 91:1-16",
        note: "Shares assurance of refuge, shelter, and watchful protection against harm."
      }
    ],
    allusions: [
      {
        ref: "Deuteronomy 28:6",
        note: "Echoes covenantal 'going out and coming in' protection across daily movement."
      }
    ],
    studyNote: "Overview & Literary Form — A Song of Ascents built as a reassuring dialogue/meditation chaining lines together through repeated use of shamar ('keep/guard'). Key Terms & Motifs — Affirms help from the Maker of heaven and earth, a keeper who neither slumbers nor sleeps, and protection in going out and coming in. Prose & Canonical Context — A Song of Ascents (Psalm 121 on Sefaria; BibleHub) resonating with covenantal movement blessings such as Deuteronomy 28:6."
  },
  {
    key: "Psalm 130:1-8",
    title: "Out of the Depths (De Profundis)",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "מִמַּעֲמַקִּים קְרָאתִיךָ יְהוָה · כִּי־עִמְּךָ הַסְּלִיחָה לְמַעַן תִּוָּרֵא",
      translit: "Mima'amaqim q'ratikha yhvh · ki-'immkha ha-slikhah l'ma'an tivvare'",
      meter: "De Profundis lament moving from abyssal cries and watchman-for-morning similes to covenantal redemption."
    },
    poetics: {
      title: "Out of the Depths (<em>De Profundis</em>) — Psalm 130:1–8",
      tags: [
        "chiasm",
        "metaphor",
        "antithesis"
      ],
      devices: [
        "<strong>Abyssal Cry to Morning Watch:</strong> Opens from <em>mima'amaqim</em> ('out of the depths') and pivots to 'with You is forgiveness (<em>ha-slikhah</em>) so that You may be revered (<em>tivvare'</em>)'.",
        "<strong>Watchman Simile:</strong> Compares waiting for the Lord to watchmen waiting for the morning (<em>shomrim la-boqer</em>)."
      ],
      translationLoss: "Linking forgiveness (<em>slikhah</em>) with reverence/awe (<em>tivvare'</em>) challenges modern assumptions that forgiveness dissolves reverence rather than grounding it."
    },
    chiasm: {
      title: "Chiastic Ascent From the Depths — Psalm 130:1–8",
      pivot: "<strong>Center &amp; Pivot (C):</strong> 'But with You is forgiveness (<em>ha-slikhah</em>), that You may be feared/revered' (v. 4) pivots the psalm from penitent longing to confident waiting on the LORD's word and <em>khesed</em>.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' moves from crying out of the depths to 'He will redeem Israel from all his iniquities'; B/B' pairs pleading for an attentive ear with waiting more eagerly than watchmen for the morning.",
      lines: [
        "<strong>A:</strong> Out of the depths (<em>mima'amaqim</em>) I cry to You, O LORD; Lord, hear my voice! (vv. 1–2)",
        "<strong>B:</strong> If You, O LORD, should mark iniquities, Lord, who could stand? (v. 3)",
        "<strong>C (Pivot):</strong> But with You is forgiveness (<em>ha-slikhah</em>), that You may be revered (v. 4)",
        "<strong>B':</strong> I wait for the LORD, my soul waits, and in His word I hope; more than watchmen for the morning (vv. 5–6)",
        "<strong>A':</strong> O Israel, hope in the LORD! For with the LORD is steadfast love (<em>khesed</em>) and plentiful redemption, and He will redeem Israel from all iniquities (vv. 7–8)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 51:1-19",
        note: "Pairs with Psalm 51 in looking to divine forgiveness and redemption rather than human merit."
      },
      {
        ref: "Psalm 69:1-3, 14-18",
        note: "Shares deep-waters/mire distress and earnest plea for steadfast love and rescue."
      }
    ],
    allusions: [
      {
        ref: "Exodus 34:6-7",
        note: "Rests on the covenantal character of God who forgives iniquity rather than marking every fault."
      }
    ],
    studyNote: "Overview & Literary Form — A penitential Song of Ascents moving from abyssal cries and awareness of sin to patient waiting for morning and redemption. Key Terms & Motifs — Links forgiveness (slikhah) with reverence, compares waiting to watchmen for morning, and grounds hope in khesed and redemption. Prose & Canonical Context — Penitential Song of Ascents (Psalm 130 on Sefaria; BibleHub) grounded in covenant forgiveness (Exod 34:6–7)."
  },
  {
    key: "Psalm 139:1-24",
    title: "The Great Searcher",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "יְהוָה חֲקַרְתַּנִי וַתֵּדָע",
      translit: "Yhvh khaqartani va-teda'",
      meter: "Meditation on divine searching, omnipresence, and prenatal knitting ('sakakh') concluding in a prayer of self-examination."
    },
    poetics: {
      title: "The Great Searcher — Psalm 139:1–24",
      tags: [
        "chiasm",
        "merism",
        "metaphor"
      ],
      devices: [
        "<strong>Omnipresence Polarities:</strong> Pairs sitting and rising (<em>shivti v'qumi</em>), going out and lying down, ascending to heaven and making bed in Sheol, wings of dawn and uttermost sea.",
        "<strong>Woven in the Womb (<em>t'sakkeni</em>):</strong> <em>Sakakh</em> ('weave/knit together') depicts intricate bodily formation in secret (<em>b'soter</em>) and the depths of the earth."
      ],
      translationLoss: "Polar merisms ('heaven' and 'Sheol,' 'dawn' and 'sea') work together as a poetic way of saying 'everywhere,' rather than literal travel itineraries."
    },
    chiasm: {
      title: "Chiastic Meditations — The Great Searcher (Psalm 139:1–24)",
      pivot: "<strong>Center &amp; Pivot (C):</strong> God's intricate weaving and forming of the speaker in the womb and secret depths of the earth (vv. 13–16) anchors divine nearness between cosmic presence and righteous/search-me prayer.",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' pairs knowing thoughts/ways and searching/knowing heart with 'Search me, O God, and know my heart... lead me in the way everlasting'; B/B' balances inescapable presence from heaven to Sheol and wings of dawn to sea with hating enemies of God.",
      lines: [
        "<strong>A:</strong> O LORD, You have searched me and known me; You discern my thoughts from afar (vv. 1–6)",
        "<strong>B:</strong> Where shall I go from Your Spirit? Heaven, Sheol, wings of dawn, uttermost sea, darkness as light (vv. 7–12)",
        "<strong>C (Pivot):</strong> For You formed my inward parts and wove (<em>t'sakkeni</em>) me in my mother's womb; unformed substance seen in Your book (vv. 13–16)",
        "<strong>B':</strong> How precious are Your thoughts; if counted, more than sand; 'O that You would slay the wicked, O God!' (vv. 17–22)",
        "<strong>A':</strong> 'Search me, O God, and know my heart; try me and know my thoughts... lead me in the way everlasting' (vv. 23–24)"
      ]
    },
    parallels: [
      {
        ref: "Psalm 103:1-22",
        note: "Complements Psalm 139's inward knowledge with Psalm 103's covenantal compassion."
      },
      {
        ref: "Jeremiah 23:23-24",
        note: "Echoes the question of whether anyone can hide from God's presence filling heaven and earth."
      }
    ],
    allusions: [
      {
        ref: "Genesis 2:7",
        note: "Draws on creation-forming intimacy as God knits inward parts in secret."
      }
    ],
    studyNote: "Overview & Literary Form — A profound meditation on divine omniscience, inescapable presence, prenatal formation, and self-examination. Key Terms & Motifs — Spans heaven to Sheol and dawn to sea, celebrates being woven in secret in the womb, and ends with 'Search me, O God'. Prose & Canonical Context — Meditates on divine knowledge, presence, and prenatal craft (Psalm 139 on Sefaria; BibleHub), alongside prophetic reflections on inescapable presence in Jeremiah 23:23–24."
  },
  {
    key: "Psalm 114:1-8",
    title: "When Israel Went Out From Egypt (Exodus Hallel)",
    corpus: "hb",
    verseNotes: {
      dir: "rtl",
      script: "בְּצֵאת יִשְׂרָאֵל מִמִּצְרָיִם בֵּית יַעֲקֹב מֵעַם לֹעֵז · הַיָּם רָאָה וַיָּנֹס הַיַּרְדֵּן יִסֹּב לְאָחוֹר",
      translit: "B'tzet yisrael mi-mitzrayim beit ya'aqov me-'am lo'ez · ha-yam ra'ah va-yanos ha-yarden yisov l'akhor",
      meter: "Four-stanza Exodus poem built on personified nature (sea fleeing, Jordan turning back, mountains skipping like rams) and rhetorical interrogation."
    },
    poetics: {
      title: "When Israel Went Out From Egypt — Psalm 114:1–8",
      tags: [
        "chiasm",
        "personification",
        "rhetorical-question"
      ],
      devices: [
        "<strong>Personified Landscape &amp; Zoomorphic Similes:</strong> Sea flees, Jordan turns back, mountains skip like rams (<em>k'eilim</em>), and hills like lambs (<em>kivnei-tzon</em>).",
        "<strong>Rhetorical Interrogation &amp; Theophanic Answer:</strong> Asks 'What ails you, O sea, that you flee?' (vv. 5–6) before commanding the earth to tremble at the presence of the God of Jacob who turns rock into a pool of water."
      ],
      translationLoss: "<em>'Am lo'ez</em> ('a people of foreign/unintelligible speech') contrasts Israel's covenant identity with Egyptian speech right at the opening."
    },
    chiasm: {
      title: "Chiastic Exodus Poem — Psalm 114:1–8",
      pivot: "<strong>Center &amp; Pivot (C):</strong> The poet's direct rhetorical interrogation of Sea, Jordan, mountains, and hills (vv. 5–6) turns narrated flight (vv. 3–4) into awe-struck trembling before the God of Jacob (vv. 7–8).",
      symmetry: "<strong>Structural Symmetry &amp; Echoes:</strong> A/A' frames Judah/Israel as God's sanctuary and dominion with the God of Jacob turning flint into springs of water; B/B' mirrors the fleeing waters and skipping mountains with the poet's direct questions to them.",
      lines: [
        "<strong>A:</strong> Israel leaves Egypt; Judah becomes His sanctuary, Israel His dominion (vv. 1–2)",
        "<strong>B:</strong> Sea looks and flees; Jordan turns back; mountains skip like rams, hills like lambs (vv. 3–4)",
        "<strong>C (Pivot):</strong> Rhetorical interrogation—'What ails you, O sea, that you flee? O Jordan, that you turn back?' (vv. 5–6)",
        "<strong>B':</strong> Imperative summons—'Tremble, O earth, at the presence of the Lord, at the presence of the God of Jacob' (v. 7)",
        "<strong>A':</strong> Transformation of hard rock into a pool of water and flint into a spring of water (v. 8)"
      ]
    },
    parallels: [
      {
        ref: "Exodus 14:21-22 & 15:8, 15-16",
        note: "Sea parting, waters standing upright, and nations/trembling before God's redemption"
      },
      {
        ref: "Joshua 3:13-17",
        note: "Jordan waters standing back as the ark of the covenant crosses into the land"
      },
      {
        ref: "Psalm 29:5-6 & 68:8",
        note: "Cedars/Lebanon skipping like a calf and earth/mountains quaking before the Lord"
      }
    ],
    allusions: [
      {
        ref: "Exodus 17:1-7 & Numbers 20:2-13",
        note: "Wilderness rock-water tradition ('tzur' / 'chalamish') re-envisioned as a pool and spring in v. 8"
      }
    ],
    studyNote: "Compresses the Exodus and wilderness journey into an eight-verse Hallel poem where creation itself reacts to God's presence: waters retreat and mountains leap like rams before the God of Jacob who turns flint into living water."
  },
  {
    key: "Psalm 118:1-29",
    title: "Hallel Thanksgiving, Distress-to-Deliverance & Rejected Cornerstone",
    corpus: "hb",
    verseNotes: {
      script: "הוֹדוּ לַיהוָה כִּי טוֹב כִּי לְעוֹלָם חַסְדּוֹ",
      dir: "rtl",
      translit: "Hodu la-YHWH ki tov, ki l'olam chasdo.",
      meter: "Antiphonal Hallel thanksgiving hymn; framed by the opening and closing refrain (vv. 1, 29) and punctuated by 'ki l'olam chasdo' ('for his steadfast love endures forever') across vv. 2–4."
    },
    poetics: {
      title: "Psalm 118:1-29 — Hallel Refrain, Distress-to-Space Wordplay & Cornerstone Idiom",
      tags: [
        "hallel",
        "chesed",
        "inclusio",
        "wordplay",
        "liturgical-refrain"
      ],
      devices: [
        "Liturgical Inclusio & Anaphora: Opens and closes with 'Hodu la-YHWH ki tov / ki l'olam chasdo' (vv. 1, 29) and repeats 'ki l'olam chasdo' across Israel, the house of Aaron, and those who fear YHWH (vv. 2–4).",
        "Narrow Strait vs. Broad Place ('Metzar' / 'Merchav', v. 5): Contrasts 'min ha-metzar' ('from the narrow strait/distress') with 'ba-merchav' ('into a wide/open place'), turning spatial constriction into freedom.",
        "Surrounded & Extinguished ('Kittaruni' / 'Do'achu', vv. 10–12): Bees ('kidd'vorim') swarming and thorns ('qotzim') crackling/blazing ('do'achu') convey overwhelming encirclement before being extinguished in YHWH's name.",
        "Cornerstone & Festive Procession (vv. 22–27): The stone rejected by builders ('ma'asu ha-bonim') becoming 'rosh pinnah' ('head of the corner'), followed by 'min YHWH hayetah zot' ('this was from YHWH') and 'hayom asah YHWH' ('this is the day YHWH has made')."
      ],
      translationLoss: "Flattens the compact rhythmic cadence of 'min ha-metzar ... ba-merchav' (v. 5), the staccato repetition of 'b'shem YHWH' ('in the name of YHWH', vv. 10–12), and the exact architectural/structural ambiguity of 'rosh pinnah' ('cornerstone' / 'capstone' / 'head angle', v. 22)."
    },
    chiasm: {
      title: "Psalm 118:1-29 — Thanksgiving Inclusio & Cornerstone Pivot",
      pivot: "Center / Hinge (vv. 21–24): Personal confession of answered deliverance ('Od'kha ki anitani', v. 21) and the rejected-stone reversal (v. 22) pivot directly into the communal acclamation 'Hayom asah YHWH' ('This is the day YHWH has made', v. 24).",
      lines: [
        "A (v. 1): Opening call to give thanks to YHWH because he is good and his 'chesed' is forever.",
        "B (vv. 2–4): Threefold corporate response — Israel, house of Aaron, and God-fearers.",
        "C (vv. 5–9): Cry from 'ha-metzar' ('narrow strait'), answered with 'merchav' ('broad place') and 'YHWH li' ('YHWH is for me') over human fear.",
        "D (vv. 10–18): Encirclement by nations ('kittaruni') and push toward falling ('dachoh d'chitani'), met by YHWH's right hand ('y'min YHWH') and 'lo amut ki echyeh' ('I shall not die, but live').",
        "C' (vv. 19–20): Call to open the gates of righteousness ('sha'arei tzedeq') where the righteous enter.",
        "B' (vv. 21–27): Thanksgiving for rescue, the rejected builder's stone turned 'rosh pinnah' (v. 22), 'Hayom asah YHWH' (v. 24), salvation prayer ('hoshi'ah na', v. 25), and festive blessing.",
        "A' (vv. 28–29): Personal praise ('Eli attah v'odeka') returning to the closing 'Hodu la-YHWH ki tov / ki l'olam chasdo' refrain."
      ],
      symmetry: "Wraps a personal rescue narrative and temple-gate ascent inside matching 'Hodu la-YHWH' bookends (vv. 1, 29), anchoring the poem's turning point in vv. 21–24."
    },
    parallels: [
      {
        ref: "Psalm 136:1-26",
        note: "Antiphonal litany repeating 'Hodu la-YHWH ki tov / ki l'olam chasdo' ('for his steadfast love endures forever') after every line"
      },
      {
        ref: "Psalm 18:19 & 31:8",
        note: "Deliverance from tight distress ('tzar') into a broad, open place ('merchav')"
      },
      {
        ref: "Isaiah 28:16",
        note: "Precious, tested cornerstone ('even bochan pinnat yiqrat') laid in Zion as a sure foundation"
      }
    ],
    allusions: [
      {
        ref: "Matthew 21:42, Mark 12:10-11 & Luke 20:17",
        note: "Jesus cites vv. 22–23 ('The stone the builders rejected has become the cornerstone') at the climax of the Wicked Tenants parable"
      },
      {
        ref: "Matthew 21:9, Mark 11:9, Luke 19:38 & John 12:13",
        note: "Triumphal Entry acclamation echoing vv. 25–26 ('Hosanna! Blessed is he who comes in the name of the Lord')"
      },
      {
        ref: "Acts 4:11 & 1 Peter 2:4, 7",
        note: "Apostolic preaching applying the rejected builder's stone to the crucified and risen Christ"
      }
    ],
    studyNote: "Moves from corporate antiphonal thanksgiving ('ki l'olam chasdo') through personal distress ('min ha-metzar') and rescue into a temple-gate liturgy centered on the rejected builder's stone turned 'rosh pinnah' ('head of the corner')."
  }
]);
