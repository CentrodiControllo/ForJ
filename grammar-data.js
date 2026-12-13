/* Schede grammaticali iniziali A2-C1, espandibili. */
const grammarTopics=[
  {
    "id": "present",
    "category": "verbs",
    "level": "A2",
    "title": [
      "Presente indicativo",
      "Present indicative"
    ],
    "rule": [
      "Si usa per abitudini, fatti e azioni presenti. I verbi regolari in -are, -ere, -ire cambiano desinenza secondo la persona.",
      "Use it for habits, facts and present actions. Regular -are, -ere and -ire verbs change endings according to person."
    ],
    "forms": "io parlo, tu parli, lui parla, noi parliamo, voi parlate, loro parlano; io prendo, tu prendi, lui prende, noi prendiamo, voi prendete, loro prendono; io dormo, tu dormi, lui dorme, noi dormiamo, voi dormite, loro dormono.",
    "examples": [
      [
        "Oliver arriva a Napoli.",
        "Oliver arrives in Naples."
      ],
      [
        "I ragazzi prendono un caffè.",
        "The boys have a coffee."
      ],
      [
        "Ogni mattina dormiamo fino alle sette.",
        "Every morning we sleep until seven."
      ]
    ],
    "error": "Oliver arrivano → Oliver arriva.",
    "why": "Oliver is singular, so use arriva.",
    "question": "Elena ___ vicino al mare.",
    "options": [
      "abito",
      "abita",
      "abitano"
    ],
    "answer": 1
  },
  {
    "id": "past",
    "category": "verbs",
    "level": "A2",
    "title": [
      "Passato prossimo",
      "Present perfect / completed past"
    ],
    "rule": [
      "Si forma con il presente di avere o essere e il participio passato. Con essere il participio concorda normalmente con il soggetto. La scelta dell'ausiliare dipende dal verbo e dal suo uso.",
      "Use present-tense avere or essere plus a past participle. With essere, the participle normally agrees with the subject. Auxiliary choice depends on the verb and its use."
    ],
    "forms": "parlare → parlato; ricevere → ricevuto; dormire → dormito; andare → sono andato/a.",
    "examples": [
      [
        "Ho comprato un biglietto.",
        "I bought a ticket."
      ],
      [
        "Elena è arrivata ieri.",
        "Elena arrived yesterday."
      ],
      [
        "Siamo partiti presto stamattina.",
        "We left early this morning."
      ]
    ],
    "error": "Elena ha arrivato → Elena è arrivata.",
    "why": "Arrivare takes essere.",
    "question": "Ieri Marco ___ un libro.",
    "options": [
      "ha comprato",
      "è comprato",
      "ha compra"
    ],
    "answer": 0
  },
  {
    "id": "imperfect",
    "category": "verbs",
    "level": "B1",
    "title": [
      "Imperfetto",
      "Imperfect tense"
    ],
    "rule": [
      "Descrive abitudini passate, situazioni e azioni in corso nel passato. Il passato prossimo indica spesso un evento concluso che interrompe o modifica la situazione.",
      "It describes past habits, background situations and ongoing past actions. The passato prossimo often expresses a completed event that interrupts or changes the background."
    ],
    "forms": "parlavo, parlavi, parlava, parlavamo, parlavate, parlavano.",
    "examples": [
      [
        "Da piccolo ascoltavo molte storie.",
        "As a child I used to listen to many stories."
      ],
      [
        "Pioveva quando siamo usciti.",
        "It was raining when we went out."
      ],
      [
        "Mentre leggevo, qualcuno ha bussato alla porta.",
        "While I was reading, someone knocked at the door."
      ]
    ],
    "error": "Da piccolo, ogni domenica ho andato al mare → andavo al mare.",
    "why": "Use andavo for a repeated past habit.",
    "question": "Da piccolo ogni estate ___ al mare.",
    "options": [
      "andrò",
      "andavo",
      "vado"
    ],
    "answer": 1
  },
  {
    "id": "subjunctive",
    "category": "verbs",
    "level": "B2",
    "title": [
      "Congiuntivo presente",
      "Present subjunctive"
    ],
    "rule": [
      "Si usa spesso nelle subordinate dopo espressioni di dubbio, desiderio, opinione o necessità. Non tutte le subordinate con che richiedono il congiuntivo.",
      "It often appears in subordinate clauses after expressions of doubt, wishes, opinions or necessity. Not every che-clause requires it."
    ],
    "forms": "parli, parli, parli, parliamo, parliate, parlino; essere: sia, sia, sia, siamo, siate, siano.",
    "examples": [
      [
        "Spero che tu stia bene.",
        "I hope you are well."
      ],
      [
        "È importante che loro arrivino in tempo.",
        "It is important that they arrive on time."
      ],
      [
        "Dubito che Marco conosca la strada.",
        "I doubt Marco knows the way."
      ]
    ],
    "error": "Spero che lui è pronto → Spero che lui sia pronto.",
    "why": "Sperare che normally takes the subjunctive in standard Italian.",
    "question": "È necessario che tu ___ qui.",
    "options": [
      "sei",
      "sia",
      "sarai"
    ],
    "answer": 1
  },
  {
    "id": "conditional-past",
    "category": "verbs",
    "level": "C1",
    "title": [
      "Condizionale passato",
      "Past conditional"
    ],
    "rule": [
      "Esprime, fra gli altri usi, un'azione non realizzata o il futuro visto da un momento passato. Si forma con il condizionale di essere o avere e il participio.",
      "Among its uses, it expresses an unrealised action or a future event viewed from the past. Form it with conditional essere or avere plus the past participle."
    ],
    "forms": "avrei parlato; sarei partito/a; avrebbero saputo.",
    "examples": [
      [
        "Mi aveva detto che sarebbe arrivato tardi.",
        "He had told me he would arrive late."
      ],
      [
        "Avrei voluto aiutarti.",
        "I would have liked to help you."
      ],
      [
        "Senza il tuo aiuto non ce l'avrei fatta.",
        "Without your help, I would not have managed."
      ]
    ],
    "error": "Disse che arriverà il giorno dopo → Disse che sarebbe arrivato il giorno dopo (nel racconto al passato).",
    "why": "In a past narrative, the past conditional expresses future-in-the-past.",
    "question": "Mi promise che mi ___ il giorno seguente.",
    "options": [
      "chiamava",
      "avrebbe chiamato",
      "chiamerà"
    ],
    "answer": 1
  },
  {
    "id": "adverbs",
    "category": "adverbs",
    "level": "A2",
    "title": [
      "Avverbi di tempo e modo",
      "Adverbs of time and manner"
    ],
    "rule": [
      "Gli avverbi precisano quando, dove o come avviene un'azione. In genere non cambiano per genere o numero. Molti avverbi di modo terminano in -mente.",
      "Adverbs specify when, where or how an action happens. They generally do not change for gender or number. Many manner adverbs end in -mente."
    ],
    "forms": "oggi, ieri, domani, spesso, lentamente, bene.",
    "examples": [
      [
        "Oliver legge lentamente.",
        "Oliver reads slowly."
      ],
      [
        "Domani parto.",
        "I leave tomorrow."
      ],
      [
        "Elena arriva sempre in orario.",
        "Elena always arrives on time."
      ]
    ],
    "error": "Le ragazze parlano lentamente, non lentamente pluralizzato.",
    "why": "Adverbs are generally invariable.",
    "question": "Le ragazze camminano ___.",
    "options": [
      "lenti",
      "lente",
      "lentamente"
    ],
    "answer": 2
  },
  {
    "id": "direct",
    "category": "pronouns",
    "level": "A2",
    "title": [
      "Pronomi diretti",
      "Direct object pronouns"
    ],
    "rule": [
      "Sostituiscono il complemento oggetto: mi, ti, lo, la, ci, vi, li, le. Con un verbo coniugato normalmente precedono il verbo.",
      "They replace a direct object: mi, ti, lo, la, ci, vi, li, le. With a finite verb they normally precede it."
    ],
    "forms": "Vedo il libro → Lo vedo. Vedo le foto → Le vedo.",
    "examples": [
      [
        "La conosco.",
        "I know her."
      ],
      [
        "Li aspetto.",
        "I am waiting for them."
      ],
      [
        "Leggi questo giornale? Sì, lo leggo ogni mattina.",
        "Do you read this newspaper? Yes, I read it every morning."
      ]
    ],
    "error": "Vedo le foto → Li vedo (errato) → Le vedo.",
    "why": "Le replaces feminine plural le foto.",
    "question": "Compro i biglietti: ___ compro.",
    "options": [
      "Le",
      "Li",
      "Gli"
    ],
    "answer": 1
  },
  {
    "id": "indirect",
    "category": "pronouns",
    "level": "B1",
    "title": [
      "Pronomi indiretti",
      "Indirect object pronouns"
    ],
    "rule": [
      "Indicano spesso a chi è diretta l'azione: mi, ti, gli, le, ci, vi; a loro si può usare gli nel parlato e in molti contesti contemporanei, oppure loro.",
      "They often indicate to whom an action is directed: mi, ti, gli, le, ci, vi. For a loro, gli is common in speech and many contemporary contexts; loro is also possible."
    ],
    "forms": "Do il libro a Marco → Gli do il libro. Scrivo a Elena → Le scrivo.",
    "examples": [
      [
        "Le telefono domani.",
        "I will phone her tomorrow."
      ],
      [
        "Gli mostro il biglietto.",
        "I show him the ticket."
      ],
      [
        "Ci racconta una storia.",
        "He or she tells us a story."
      ]
    ],
    "error": "Telefono a Elena → La telefono (errato) → Le telefono.",
    "why": "Telefonare a takes an indirect object.",
    "question": "Scrivo a Marco: ___ scrivo.",
    "options": [
      "Lo",
      "Gli",
      "La"
    ],
    "answer": 1
  },
  {
    "id": "combined",
    "category": "pronouns",
    "level": "B2",
    "title": [
      "Pronomi combinati",
      "Combined pronouns"
    ],
    "rule": [
      "Quando un pronome indiretto precede uno diretto, mi, ti, ci, vi diventano me, te, ce, ve. Gli e le formano glie- unito al pronome seguente.",
      "When an indirect pronoun comes before a direct one, mi, ti, ci, vi become me, te, ce, ve. Gli and le form glie- joined to the following pronoun."
    ],
    "forms": "me lo, te la, ce li, ve le, glielo, gliela, glieli, gliele.",
    "examples": [
      [
        "Me lo dai?",
        "Will you give it to me?"
      ],
      [
        "Gliela porto domani.",
        "I will bring it to him/her tomorrow."
      ],
      [
        "Ti servono le chiavi? Te le porto subito.",
        "Do you need the keys? I'll bring them to you right away."
      ]
    ],
    "error": "Mi lo dai? → Me lo dai?",
    "why": "Mi changes to me before lo.",
    "question": "Dai il libro a me: ___ dai?",
    "options": [
      "mi lo",
      "me lo",
      "lo mi"
    ],
    "answer": 1
  },
  {
    "id": "prepositions",
    "category": "prepositions",
    "level": "A2",
    "title": [
      "Preposizioni semplici e articolate",
      "Simple and contracted prepositions"
    ],
    "rule": [
      "Le preposizioni collegano parole e indicano relazioni. Di, a, da, in, su si uniscono agli articoli determinativi quando questi sono richiesti; per, tra e fra restano separati. La scelta dipende dal significato e dall'espressione.",
      "Prepositions link words and express relationships. Di, a, da, in, su combine with definite articles when required; per, tra and fra remain separate. Choice depends on meaning and expression."
    ],
    "forms": "a + il = al; di + lo = dello; da + la = dalla; in + i = nei; su + le = sulle.",
    "examples": [
      [
        "Abito vicino al mare.",
        "I live near the sea."
      ],
      [
        "Vado a Napoli, in Italia.",
        "I go to Naples, in Italy."
      ],
      [
        "Le chiavi sono nello zaino.",
        "The keys are in the backpack."
      ]
    ],
    "error": "Vicino a il mare → Vicino al mare.",
    "why": "A and il combine to al.",
    "question": "Il libro è ___ tavolo.",
    "options": [
      "su il",
      "sul",
      "sui"
    ],
    "answer": 1
  },
  {
    "id": "articles",
    "category": "articles",
    "level": "A2",
    "title": [
      "Articoli determinativi e indeterminativi",
      "Definite and indefinite articles"
    ],
    "rule": [
      "Gli articoli concordano con il nome. Il, lo, la, l', i, gli, le indicano qualcosa di identificabile. Un, uno, una, un' introducono spesso qualcosa di non ancora identificato. Un' si usa al femminile davanti a vocale.",
      "Articles agree with nouns. Il, lo, la, l', i, gli, le usually identify something definite. Un, uno, una, un' often introduce something not yet identified. Un' is feminine before a vowel."
    ],
    "forms": "il libro / un libro; lo zaino / uno zaino; l'amica / un'amica; l'amico / un amico.",
    "examples": [
      [
        "Ordino un cappuccino.",
        "I order a cappuccino."
      ],
      [
        "Apro il quaderno.",
        "I open the notebook."
      ],
      [
        "Ho comprato uno zaino e un'amaca.",
        "I bought a backpack and a hammock."
      ]
    ],
    "error": "Una cappuccino → Un cappuccino.",
    "why": "Cappuccino is masculine.",
    "question": "Ho ___ zaino.",
    "options": [
      "un",
      "una",
      "uno"
    ],
    "answer": 2
  },
  {
    "id": "partitive",
    "category": "articles",
    "level": "B1",
    "title": [
      "Articoli partitivi",
      "Partitive articles"
    ],
    "rule": [
      "Del, dello, della, dell', dei, degli, delle possono indicare una quantità non precisata. In molti contesti il plurale equivale a alcuni o alcune.",
      "Del, dello, della, dell', dei, degli, delle can indicate an unspecified amount. In many contexts plural forms correspond to some."
    ],
    "forms": "del pane, dell'acqua, dei libri, delle mele.",
    "examples": [
      [
        "Vorrei dell'acqua.",
        "I would like some water."
      ],
      [
        "Ho comprato delle mele.",
        "I bought some apples."
      ],
      [
        "Ci sono degli studenti in biblioteca.",
        "There are some students in the library."
      ]
    ],
    "error": "Vorrei della pane → Vorrei del pane.",
    "why": "Pane is masculine.",
    "question": "Ho comprato ___ fragole.",
    "options": [
      "dei",
      "delle",
      "del"
    ],
    "answer": 1
  },
  {
    "id": "nouns",
    "category": "nouns",
    "level": "A2",
    "title": [
      "Genere e plurale dei nomi",
      "Noun gender and plurals"
    ],
    "rule": [
      "Molti nomi in -o sono maschili e fanno il plurale in -i; molti nomi in -a sono femminili e fanno il plurale in -e; i nomi in -e spesso fanno il plurale in -i. Esistono eccezioni.",
      "Many -o nouns are masculine and pluralise in -i; many -a nouns are feminine and pluralise in -e; -e nouns often pluralise in -i. There are exceptions."
    ],
    "forms": "libro/libri; casa/case; parete/pareti; mano/mani (femminile).",
    "examples": [
      [
        "La parete è bianca.",
        "The wall is white."
      ],
      [
        "Le pareti sono bianche.",
        "The walls are white."
      ],
      [
        "Mi lavo le mani prima di mangiare.",
        "I wash my hands before eating."
      ]
    ],
    "error": "Una pareti → Una parete.",
    "why": "Parete is singular; pareti is plural.",
    "question": "Due ___ (libro).",
    "options": [
      "libro",
      "libre",
      "libri"
    ],
    "answer": 2
  },
  {
    "id": "adjectives",
    "category": "adjectives",
    "level": "A2",
    "title": [
      "Concordanza degli aggettivi",
      "Adjective agreement"
    ],
    "rule": [
      "Gli aggettivi concordano in genere e numero con il nome. Gli aggettivi in -o hanno spesso quattro forme; quelli in -e ne hanno normalmente due.",
      "Adjectives agree with their noun in gender and number. Adjectives ending in -o often have four forms; those in -e normally have two."
    ],
    "forms": "rosso, rossa, rossi, rosse; grande, grandi.",
    "examples": [
      [
        "Una valigia rossa.",
        "A red suitcase."
      ],
      [
        "Due valigie rosse.",
        "Two red suitcases."
      ],
      [
        "Due libri interessanti.",
        "Two interesting books."
      ]
    ],
    "error": "Le case bianco → Le case bianche.",
    "why": "Use feminine plural bianche.",
    "question": "Due ragazze ___.",
    "options": [
      "italiano",
      "italiane",
      "italiani"
    ],
    "answer": 1
  },
  {
    "id": "comparatives",
    "category": "adjectives",
    "level": "B1",
    "title": [
      "Comparativi e superlativi",
      "Comparatives and superlatives"
    ],
    "rule": [
      "Il comparativo esprime confronto con più, meno o come; il superlativo relativo indica il massimo o minimo in un gruppo. Di e che hanno distribuzioni diverse. Il superlativo assoluto può usare -issimo.",
      "Comparatives express comparison using più, meno or come; relative superlatives identify the highest or lowest within a group. Di and che have different distributions. Absolute superlatives can use -issimo."
    ],
    "forms": "più alto di Marco; più utile che costoso; il più alto della classe; altissimo.",
    "examples": [
      [
        "Elena è più alta di Oliver.",
        "Elena is taller than Oliver."
      ],
      [
        "È il libro più interessante.",
        "It is the most interesting book."
      ],
      [
        "Questo caffè è buonissimo.",
        "This coffee is really good."
      ]
    ],
    "error": "Più migliore → Migliore.",
    "why": "Migliore is already a comparative.",
    "question": "Marco è ___ alto di Luca.",
    "options": [
      "più",
      "il più",
      "molto il"
    ],
    "answer": 0
  },
  {
    "id": "conjunctions",
    "category": "conjunctions",
    "level": "B1",
    "title": [
      "Congiunzioni e contrasti",
      "Conjunctions and contrasts"
    ],
    "rule": [
      "Le congiunzioni uniscono frasi o elementi. Ma esprime contrasto, perché una causa o uno scopo a seconda del contesto, anche se una concessione; se introduce spesso una condizione.",
      "Conjunctions connect clauses or elements. Ma expresses contrast, perché a cause or purpose depending on context, anche se a concession; se often introduces a condition."
    ],
    "forms": "e, ma, perché, anche se, se, quindi.",
    "examples": [
      [
        "Sono stanco, ma esco.",
        "I am tired, but I am going out."
      ],
      [
        "Anche se piove, andiamo.",
        "Even though it is raining, we are going."
      ],
      [
        "Resto a casa perché sono malato.",
        "I'm staying home because I'm ill."
      ]
    ],
    "error": "Sono stanco, perché esco (se si intende un contrasto) → Sono stanco, ma esco.",
    "why": "Use ma to express the intended contrast.",
    "question": "___ piove, usciamo lo stesso.",
    "options": [
      "Perché",
      "Anche se",
      "Quindi"
    ],
    "answer": 1
  },
  {
    "id": "syntax",
    "category": "syntax",
    "level": "A2",
    "title": [
      "Ordine delle parole e negazione",
      "Word order and negation"
    ],
    "rule": [
      "L'ordine neutro è spesso soggetto-verbo-oggetto, ma il soggetto può essere omesso e l'ordine varia per enfasi. Non normalmente precede il verbo coniugato.",
      "Neutral order is often subject–verb–object, but the subject may be omitted and order varies for emphasis. Non normally precedes the finite verb."
    ],
    "forms": "Io leggo il libro → Leggo il libro → Non leggo il libro.",
    "examples": [
      [
        "Non capisco.",
        "I do not understand."
      ],
      [
        "Elena compra il pane.",
        "Elena buys bread."
      ],
      [
        "Domani non lavoro.",
        "I'm not working tomorrow."
      ]
    ],
    "error": "Capisco non → Non capisco.",
    "why": "Non normally comes before the verb.",
    "question": "___ parlo inglese.",
    "options": [
      "Non",
      "Parlo non",
      "Nessun"
    ],
    "answer": 0
  },
  {
    "id": "hypothetical",
    "category": "syntax",
    "level": "C1",
    "title": [
      "Periodo ipotetico irreale",
      "Unreal conditional sentences"
    ],
    "rule": [
      "Per una condizione irreale nel passato si usa normalmente se + congiuntivo trapassato; la conseguenza può avere il condizionale passato o presente, secondo il tempo del risultato.",
      "For an unreal past condition, normally use se + pluperfect subjunctive; the result can take past or present conditional, depending on when it applies."
    ],
    "forms": "Se avessi saputo, sarei venuto. Se avessi studiato, ora saprei rispondere.",
    "examples": [
      [
        "Se fossi partito prima, avrei preso il treno.",
        "If I had left earlier, I would have caught the train."
      ],
      [
        "Se avessi dormito, ora sarei meno stanco.",
        "If I had slept, I would be less tired now."
      ],
      [
        "Se mi avessi chiamato, ti avrei accompagnato.",
        "If you had called me, I would have gone with you."
      ]
    ],
    "error": "Se avrei saputo → Se avessi saputo (nell'ipotetica irreale).",
    "why": "Use the pluperfect subjunctive in the unreal past condition.",
    "question": "Se ___ tempo, avrei partecipato.",
    "options": [
      "avrei avuto",
      "avessi avuto",
      "avrò"
    ],
    "answer": 1
  },
  {
    "id": "expressions",
    "category": "expressions",
    "level": "B1",
    "title": [
      "Cavarsela e altre espressioni",
      "Getting by and other expressions"
    ],
    "rule": [
      "Alcune espressioni hanno un significato che non si ricava letteralmente dalle singole parole. Imparale in contesto. Cavarsela significa riuscire a gestire una situazione.",
      "Some expressions have a meaning that cannot be derived literally from individual words. Learn them in context. Cavarsela means to manage or get by."
    ],
    "forms": "me la cavo; avere voglia di; non vedere l'ora di.",
    "examples": [
      [
        "Me la cavo in italiano.",
        "I get by in Italian."
      ],
      [
        "Non vedo l'ora di partire.",
        "I can't wait to leave."
      ],
      [
        "Ho voglia di fare una passeggiata.",
        "I feel like going for a walk."
      ]
    ],
    "error": "Mi cavo bene in italiano → Me la cavo bene in italiano.",
    "why": "The expression is cavarsela, with both pronouns.",
    "question": "Come va con l'italiano? ___ abbastanza bene.",
    "options": [
      "Me la cavo",
      "Mi cavo",
      "Mi la cavo"
    ],
    "answer": 0
  }
];

/* Schede di supporto alle lezioni B2. */
grammarTopics.push(...[
  {
    "id": "pluperfect",
    "category": "verbs",
    "level": "B2",
    "title": [
      "Trapassato prossimo",
      "Past perfect"
    ],
    "rule": [
      "Per un fatto già concluso prima di un altro momento passato, usa l’imperfetto di essere o avere e il participio. Con lo stesso soggetto, dopo «di» o «dopo» si può usare l’infinito passato.",
      "For an event completed before another past point, use imperfect essere or avere and a past participle. With the same subject, di or dopo can take a perfect infinitive."
    ],
    "forms": "avevo letto, eri uscita, avevano scritto, aver capito, essere partiti",
    "examples": [
      [
        "Luca aveva già venduto il furgone.",
        "Luca had already sold the van."
      ],
      [
        "Quando sono arrivata, le ragazze erano uscite.",
        "When I arrived, the girls had left."
      ],
      [
        "Dopo aver letto, spense la luce.",
        "After reading, she turned off the light."
      ]
    ],
    "error": "Nora era partito → Nora era partita.",
    "why": "With essere the participle agrees with Nora.",
    "question": "Quando arrivai, loro ___ già uscite.",
    "options": [
      "avevano",
      "erano",
      "era"
    ],
    "answer": 1
  },
  {
    "id": "conditional-simple",
    "category": "verbs",
    "level": "B2",
    "title": [
      "Condizionale presente",
      "Present conditional"
    ],
    "rule": [
      "Usa il condizionale per una richiesta cortese, una preferenza o la conseguenza di una condizione ipotetica. Dopo un modale si può usare un infinito presente o passato.",
      "Use the conditional for polite requests, preferences or the result of a hypothetical condition. A modal may take a present or perfect infinitive."
    ],
    "forms": "vorrei, vorresti, vorrebbe, vorremmo, vorreste, vorrebbero",
    "examples": [
      [
        "Vorrei vedere il quaderno.",
        "I would like to see the notebook."
      ],
      [
        "Potrebbe aver frainteso.",
        "She might have misunderstood."
      ],
      [
        "Se potessi, resterei.",
        "If I could, I would stay."
      ]
    ],
    "error": "Se potrei, verrei → Se potessi, verrei.",
    "why": "Use the imperfect subjunctive for this condition and the conditional for its result.",
    "question": "Noi ___ restare, se possibile.",
    "options": [
      "vorrei",
      "vorreste",
      "vorremmo"
    ],
    "answer": 2
  },
  {
    "id": "ne-ci",
    "category": "pronouns",
    "level": "B2",
    "title": [
      "Le particelle ne e ci",
      "Ne and ci"
    ],
    "rule": [
      "Ne può sostituire espressioni introdotte da «di» e riprendere una quantità. Ci può indicare un luogo o far parte di verbi come volerci. Davanti a ne, ci diventa ce.",
      "Ne can replace a di phrase or refer to a quantity. Ci can indicate place or occur in verbs like volerci. Before ne, ci becomes ce."
    ],
    "forms": "ne parlo, ne ho due, ci vado, ce ne sono tre",
    "examples": [
      [
        "Di copie ne ho tre.",
        "I have three copies."
      ],
      [
        "A Milano ci torno spesso.",
        "I often go back to Milan."
      ],
      [
        "Quanti posti liberi? Ce ne sono due.",
        "How many seats are free? There are two."
      ]
    ],
    "error": "Ci ne sono tre → Ce ne sono tre.",
    "why": "Ci changes to ce before ne.",
    "question": "Di lettere Nora ___ ha trovate molte.",
    "options": [
      "ne",
      "le",
      "gli"
    ],
    "answer": 0
  }
]);
