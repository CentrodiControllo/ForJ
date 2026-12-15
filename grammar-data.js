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
    "why": ["Oliver è singolare e richiede arriva.","Oliver is singular, so use arriva."],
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
    "why": ["Arrivare vuole essere.","Arrivare takes essere."],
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
    "why": ["Andavo indica un’abitudine passata.","Use andavo for a repeated past habit."],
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
    "why": ["Nell’italiano standard sperare che regge normalmente il congiuntivo.","Sperare che normally takes the subjunctive in standard Italian."],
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
    "why": ["Il condizionale passato indica il futuro visto dal passato.","In a past narrative, the past conditional expresses future-in-the-past."],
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
    "why": ["Gli avverbi sono generalmente invariabili.","Adverbs are generally invariable."],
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
    "why": ["Le sostituisce le foto, femminile plurale.","Le replaces feminine plural le foto."],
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
    "why": ["Telefonare a richiede un complemento indiretto.","Telefonare a takes an indirect object."],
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
    "why": ["Mi diventa me davanti a lo.","Mi changes to me before lo."],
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
    "why": ["A e il si uniscono in al.","A and il combine to al."],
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
    "why": ["Cappuccino è maschile.","Cappuccino is masculine."],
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
    "why": ["Pane è maschile.","Pane is masculine."],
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
    "why": ["Parete è singolare, pareti è plurale.","Parete is singular; pareti is plural."],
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
    "why": ["Bianche concorda al femminile plurale.","Use feminine plural bianche."],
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
    "why": ["Migliore è già un comparativo.","Migliore is already a comparative."],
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
    "why": ["Ma introduce il contrasto richiesto.","Use ma to express the intended contrast."],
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
    "why": ["Non precede normalmente il verbo.","Non normally comes before the verb."],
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
    "why": ["La condizione irreale passata richiede il congiuntivo trapassato.","Use the pluperfect subjunctive in the unreal past condition."],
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
    "why": ["Cavarsela richiede entrambe le particelle.","The expression is cavarsela, with both pronouns."],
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
    "why": ["Con essere il participio concorda con Nora.","With essere the participle agrees with Nora."],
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
    "why": ["Qui la condizione richiede il congiuntivo imperfetto e il risultato il condizionale.","Use the imperfect subjunctive for this condition and the conditional for its result."],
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
    "why": ["Ci diventa ce davanti a ne.","Ci changes to ce before ne."],
    "question": "Di lettere Nora ___ ha trovate molte.",
    "options": [
      "ne",
      "le",
      "gli"
    ],
    "answer": 0
  }
]);

// Manuale v0.19
grammarTopics.push(...[
  {
    "id": "reflexive",
    "level": "A2",
    "category": "verbs",
    "title": [
      "Verbi riflessivi",
      "Reflexive verbs"
    ],
    "rule": [
      "Quando il soggetto agisce su di sé, usa un pronome che cambia con la persona. Nei tempi composti scegli essere e accorda il participio con il soggetto.",
      "When people act on themselves, match the reflexive pronoun to the subject. In compound tenses use essere and make the participle agree with the subject."
    ],
    "forms": "mi lavo · ti lavi · si lava · ci laviamo · vi lavate · si lavano",
    "examples": [
      [
        "Mi alzo alle sette.",
        "I get up at seven."
      ],
      [
        "Ti sei svegliata presto?",
        "Did you wake up early?"
      ],
      [
        "Ci siamo vestiti in fretta.",
        "We got dressed quickly."
      ]
    ],
    "error": "Ho svegliato me → Mi sono svegliato.",
    "why": [
      "Per dire che il sonno è finito si usa svegliarsi.",
      "Use svegliarsi to say you woke up."
    ],
    "question": "Elena si ___ alzata presto.",
    "options": [
      "ha",
      "è",
      "sono"
    ],
    "answer": 1
  },
  {
    "id": "possessive",
    "level": "A2",
    "category": "adjectives",
    "title": [
      "Possessivi e famiglia",
      "Possessives and family"
    ],
    "rule": [
      "Il possessivo concorda con la cosa posseduta. Con i nomi di parentela al singolare senza altre precisazioni di solito manca l’articolo. Con loro invece resta.",
      "Possessives agree with what is owned. An unmodified singular family term usually drops the article. Keep it with loro."
    ],
    "forms": "mio padre · mia sorella · i miei fratelli · la loro madre",
    "examples": [
      [
        "Nora cerca sua madre.",
        "Nora is looking for her mother."
      ],
      [
        "Ho visto i tuoi zii.",
        "I saw your uncles."
      ],
      [
        "Dov’è la loro figlia?",
        "Where is their daughter?"
      ]
    ],
    "error": "Loro padre → Il loro padre",
    "why": [
      "Loro è invariabile e richiede qui l’articolo.",
      "Loro is invariable and takes the article here."
    ],
    "question": "Parto con ___ sorelle.",
    "options": [
      "le mie",
      "mia",
      "i miei"
    ],
    "answer": 0
  },
  {
    "id": "modals",
    "level": "A2",
    "category": "verbs",
    "title": [
      "Potere, dovere e volere",
      "Can, must and want"
    ],
    "rule": [
      "Coniuga il verbo modale e lascia il secondo verbo all’infinito. Per un’abilità acquisita usa spesso sapere.",
      "Conjugate the modal and leave the next verb in the infinitive. For a learned skill Italian often uses sapere."
    ],
    "forms": "posso uscire · devo partire · voglio restare · so nuotare",
    "examples": [
      [
        "Possiamo entrare?",
        "Can we come in?"
      ],
      [
        "Devi cambiare treno.",
        "You have to change trains."
      ],
      [
        "Voglio imparare a cucinare.",
        "I want to learn to cook."
      ]
    ],
    "error": "Voglio di partire → Voglio partire",
    "why": [
      "Volere regge direttamente l’infinito.",
      "Volere takes a bare infinitive."
    ],
    "question": "Oliver vuole ___ un biglietto.",
    "options": [
      "compra",
      "comprato",
      "comprare"
    ],
    "answer": 2
  },
  {
    "id": "frequency",
    "level": "A2",
    "category": "adverbs",
    "title": [
      "Frequenza e quantità",
      "Frequency and quantity"
    ],
    "rule": [
      "Spesso e sempre indicano frequenza. Molto resta invariato con verbi e aggettivi, ma concorda quando indica la quantità di un nome.",
      "Spesso and sempre indicate frequency. Molto stays fixed with verbs and adjectives but agrees when it quantifies a noun."
    ],
    "forms": "leggo molto · molte pagine · molto belle · non leggo mai",
    "examples": [
      [
        "Vengo spesso qui.",
        "I often come here."
      ],
      [
        "Non viaggio mai da solo.",
        "I never travel alone."
      ],
      [
        "Le lettere sono molto lunghe.",
        "The letters are very long."
      ]
    ],
    "error": "Sono molte stanche → Sono molto stanche",
    "why": [
      "Davanti a stanche, molto è un avverbio.",
      "Before stanche, molto is an adverb."
    ],
    "question": "Le camere sono ___ piccole.",
    "options": [
      "molte",
      "molto",
      "molti"
    ],
    "answer": 1
  },
  {
    "id": "places",
    "level": "A2",
    "category": "prepositions",
    "title": [
      "Luoghi e destinazioni",
      "Places and destinations"
    ],
    "rule": [
      "In genere usa a con le città, in con paesi e regioni, da con persone. Per i luoghi comuni impara la combinazione completa.",
      "Usually use a with cities, in with countries and regions, and da with people. Learn everyday place expressions as a whole."
    ],
    "forms": "a Napoli · in Italia · da Elena · al mare · in stazione",
    "examples": [
      [
        "Abito a Sydney.",
        "I live in Sydney."
      ],
      [
        "Vado da un amico.",
        "I’m going to a friend’s place."
      ],
      [
        "Restiamo in Sicilia.",
        "We’re staying in Sicily."
      ]
    ],
    "error": "Vivo in Roma → Vivo a Roma",
    "why": [
      "Roma è una città.",
      "Rome is a city."
    ],
    "question": "Domani arriviamo ___ Napoli.",
    "options": [
      "a",
      "nello",
      "da un"
    ],
    "answer": 0
  },
  {
    "id": "future",
    "level": "B1",
    "category": "verbs",
    "title": [
      "Futuro semplice",
      "Simple future"
    ],
    "rule": [
      "Usa il futuro per una previsione o una supposizione sul presente. In una frase con se che esprime una possibilità reale puoi usare il futuro anche nella condizione.",
      "Use the future for predictions or guesses about the present. In real conditions Italian permits the future even in the if clause."
    ],
    "forms": "parlerò · prenderai · partirà · saremo · avrete · andranno",
    "examples": [
      [
        "Ti scriverò domani.",
        "I’ll write to you tomorrow."
      ],
      [
        "Saranno le otto.",
        "It must be about eight."
      ],
      [
        "Se pioverà, resteremo qui.",
        "If it rains, we’ll stay here."
      ]
    ],
    "error": "Anderò → Andrò",
    "why": [
      "Il futuro di andare usa la base andr-.",
      "The future stem of andare is andr-."
    ],
    "question": "Domani noi ___ a teatro.",
    "options": [
      "andrà",
      "andrò",
      "andremo"
    ],
    "answer": 2
  },
  {
    "id": "imperative",
    "level": "B1",
    "category": "verbs",
    "title": [
      "Imperativo e pronomi",
      "Commands and pronouns"
    ],
    "rule": [
      "Con tu e voi affermativi unisci il pronome alla fine. Per vietare qualcosa a tu usa non e infinito. Con Lei il pronome precede il verbo.",
      "Attach pronouns to positive tu and voi commands. Negative tu commands use non and the infinitive. With polite Lei the pronoun comes first."
    ],
    "forms": "guardalo · guardatelo · non guardarlo · lo guardi",
    "examples": [
      [
        "Apri la finestra.",
        "Open the window."
      ],
      [
        "Non ti muovere!",
        "Don’t move!"
      ],
      [
        "Mi dica il suo nome.",
        "Tell me your name, please."
      ]
    ],
    "error": "Non apri! → Non aprire!",
    "why": [
      "Per un divieto rivolto a tu serve l’infinito.",
      "Use the infinitive for a negative tu command."
    ],
    "question": "Ragazzi, ___ la foto!",
    "options": [
      "mostratemi",
      "mostrarmi",
      "mostrarmi di"
    ],
    "answer": 0
  },
  {
    "id": "relatives",
    "level": "B1",
    "category": "pronouns",
    "title": [
      "Relativi che e cui",
      "Relative pronouns che and cui"
    ],
    "rule": [
      "Che sostituisce un soggetto o un oggetto diretto. Se il verbo richiede una preposizione, conservala davanti a cui. Puoi usare anche il quale, accordandolo con il nome.",
      "Che replaces a subject or direct object. Keep a required preposition before cui. Alternatively use il quale with gender and number agreement."
    ],
    "forms": "la persona che vedo · la persona a cui scrivo · la persona alla quale scrivo",
    "examples": [
      [
        "È il libro che cercavo.",
        "It’s the book I was looking for."
      ],
      [
        "Ecco la casa in cui vivo.",
        "Here’s the house I live in."
      ],
      [
        "È la donna di cui parlavo.",
        "She’s the woman I was talking about."
      ]
    ],
    "error": "La penna che scrivo con → La penna con cui scrivo",
    "why": [
      "La preposizione precede il relativo.",
      "Put the preposition before the relative."
    ],
    "question": "La ragazza con ___ viaggio è di Napoli.",
    "options": [
      "che",
      "cui",
      "chi"
    ],
    "answer": 1
  },
  {
    "id": "progressive",
    "level": "B1",
    "category": "verbs",
    "title": [
      "Stare e gerundio",
      "Actions in progress"
    ],
    "rule": [
      "Per un’azione in corso coniuga stare e aggiungi il gerundio invariabile. Per le abitudini basta il presente semplice.",
      "For an ongoing action use a form of stare followed by an invariable gerund. Use the simple present for habits."
    ],
    "forms": "sto parlando · stavi leggendo · stanno dormendo · sto facendo",
    "examples": [
      [
        "Sto aspettando Elena.",
        "I’m waiting for Elena."
      ],
      [
        "Stavamo uscendo quando ha chiamato.",
        "We were leaving when he called."
      ],
      [
        "Che cosa state facendo?",
        "What are you doing?"
      ]
    ],
    "error": "Sono leggendo → Sto leggendo",
    "why": [
      "La costruzione progressiva usa stare.",
      "The progressive construction takes stare."
    ],
    "question": "Quando sei arrivato, io ___ cucinando.",
    "options": [
      "ero",
      "stavi",
      "stavo"
    ],
    "answer": 2
  },
  {
    "id": "irregular-plurals",
    "level": "B1",
    "category": "nouns",
    "title": [
      "Plurali irregolari e invariabili",
      "Irregular and unchanged plurals"
    ],
    "rule": [
      "Alcuni maschili in -o passano al femminile plurale in -a. I nomi con vocale finale accentata restano invariati. L’articolo aiuta a capire il numero.",
      "Some masculine nouns ending in -o have feminine plurals in -a. Nouns ending in a stressed vowel stay unchanged. Look at the article for number."
    ],
    "forms": "il braccio → le braccia · l’uovo → le uova · il caffè → i caffè",
    "examples": [
      [
        "Ho le mani fredde.",
        "My hands are cold."
      ],
      [
        "Mi fanno male le braccia.",
        "My arms hurt."
      ],
      [
        "Visitiamo due città.",
        "We’re visiting two cities."
      ]
    ],
    "error": "Due uovi → Due uova",
    "why": [
      "Il plurale di uovo è femminile.",
      "The plural of uovo is feminine."
    ],
    "question": "Per la frittata servono ___ fresche.",
    "options": [
      "due uova",
      "due uovi",
      "due uovo"
    ],
    "answer": 0
  },
  {
    "id": "subj-imperfect",
    "level": "B2",
    "category": "verbs",
    "title": [
      "Congiuntivo imperfetto",
      "Imperfect subjunctive"
    ],
    "rule": [
      "Dopo una reggente al passato che esprime desiderio o dubbio, usa il congiuntivo imperfetto per un fatto contemporaneo o successivo. Si usa anche dopo vorrei che.",
      "After a past wish or doubt, use the imperfect subjunctive for simultaneous or later events. It also follows vorrei che."
    ],
    "forms": "fossi · fossi · fosse · fossimo · foste · fossero / avessi · avesse · avessero",
    "examples": [
      [
        "Temevo che fosse tardi.",
        "I feared it was late."
      ],
      [
        "Vorrei che tu venissi.",
        "I’d like you to come."
      ],
      [
        "Voleva che leggessimo tutto.",
        "She wanted us to read everything."
      ]
    ],
    "error": "Vorrei che vieni → Vorrei che venissi",
    "why": [
      "Il desiderio con vorrei che richiede qui venissi.",
      "The wish introduced by vorrei che calls for venissi here."
    ],
    "question": "Speravo che i ragazzi ___ ancora lì.",
    "options": [
      "fosse",
      "fossero",
      "sareste"
    ],
    "answer": 1
  },
  {
    "id": "subj-perfect",
    "level": "B2",
    "category": "verbs",
    "title": [
      "Congiuntivo passato",
      "Perfect subjunctive"
    ],
    "rule": [
      "Per esprimere un dubbio presente su un fatto già avvenuto, combina il congiuntivo presente di avere o essere con il participio.",
      "For present doubt about an earlier event, combine the present subjunctive of avere or essere with a past participle."
    ],
    "forms": "abbia visto · abbiano scritto · sia partita · siano arrivati",
    "examples": [
      [
        "Credo che sia uscita.",
        "I think she went out."
      ],
      [
        "Temo che abbiano perso il treno.",
        "I’m afraid they missed the train."
      ],
      [
        "Dubito che sia già finito.",
        "I doubt it’s over yet."
      ]
    ],
    "error": "Credo che lei sia uscito → Credo che lei sia uscita",
    "why": [
      "Con essere il participio concorda con il soggetto.",
      "With essere the participle agrees with the subject."
    ],
    "question": "Dubito che le lettere ___ arrivate.",
    "options": [
      "abbiano",
      "sia",
      "siano"
    ],
    "answer": 2
  },
  {
    "id": "passive",
    "level": "B2",
    "category": "verbs",
    "title": [
      "Forma passiva",
      "Passive voice"
    ],
    "rule": [
      "Porta in primo piano chi riceve l’azione. Usa essere e participio concordato. Nei tempi semplici puoi usare venire per evidenziare l’azione. Da introduce l’agente.",
      "Focus on the receiver of the action. Use essere with an agreeing participle. In simple tenses venire can emphasise the action. Da marks the agent."
    ],
    "forms": "Lidia apre la porta → La porta viene aperta da Lidia.",
    "examples": [
      [
        "La lettera è stata trovata ieri.",
        "The letter was found yesterday."
      ],
      [
        "I biglietti vengono controllati.",
        "Tickets are checked."
      ],
      [
        "La sala sarà chiusa alle sei.",
        "The room will be closed at six."
      ]
    ],
    "error": "La tela è stata restaurato → La tela è stata restaurata",
    "why": [
      "Entrambi i participi concordano con tela.",
      "Both participles agree with tela."
    ],
    "question": "Le foto sono state ___ da Gemma.",
    "options": [
      "scattate",
      "scattati",
      "scattato"
    ],
    "answer": 0
  },
  {
    "id": "possible",
    "level": "B2",
    "category": "syntax",
    "title": [
      "Periodo ipotetico della possibilità",
      "Hypothetical situations"
    ],
    "rule": [
      "Per immaginare una condizione presente o futura usa se con il congiuntivo imperfetto. Esprimi il risultato con il condizionale presente.",
      "For an imagined present or future condition use se with the imperfect subjunctive. Give the result in the present conditional."
    ],
    "forms": "se avessi tempo + partirei / partirei + se avessi tempo",
    "examples": [
      [
        "Se fossi libero, verrei.",
        "If I were free, I’d come."
      ],
      [
        "Cosa faresti se piovesse?",
        "What would you do if it rained?"
      ],
      [
        "Se potessimo, resteremmo.",
        "We’d stay if we could."
      ]
    ],
    "error": "Se avrei tempo → Se avessi tempo",
    "why": [
      "La condizione ipotetica qui richiede il congiuntivo.",
      "The imagined condition takes the subjunctive here."
    ],
    "question": "Se avessi la chiave, ___ la porta.",
    "options": [
      "aprissi",
      "aprirei",
      "aprire"
    ],
    "answer": 1
  },
  {
    "id": "concession",
    "level": "B2",
    "category": "conjunctions",
    "title": [
      "Anche se, benché e nonostante",
      "Although and despite"
    ],
    "rule": [
      "Per un fatto reale usa anche se con l’indicativo oppure benché con il congiuntivo. Nonostante introduce anche un nome. Per un’ipotesi è possibile anche se con il congiuntivo.",
      "For a fact use anche se with the indicative or benché with the subjunctive. Nonostante can also take a noun. Hypothetical even if can take the subjunctive."
    ],
    "forms": "anche se piove · benché piova · nonostante la pioggia",
    "examples": [
      [
        "Benché sia tardi, resto.",
        "Although it’s late, I’m staying."
      ],
      [
        "Esco anche se piove.",
        "I’m going out although it’s raining."
      ],
      [
        "Anche se piovesse, uscirei.",
        "Even if it rained, I’d go out."
      ]
    ],
    "error": "Benché è tardi → Benché sia tardi",
    "why": [
      "Benché introduce una concessiva con il congiuntivo.",
      "Benché introduces a concessive clause in the subjunctive."
    ],
    "question": "Benché ___ stanchi, continuano.",
    "options": [
      "sono",
      "sarebbero",
      "siano"
    ],
    "answer": 2
  },
  {
    "id": "subj-pluperfect",
    "level": "C1",
    "category": "verbs",
    "title": [
      "Congiuntivo trapassato",
      "Pluperfect subjunctive"
    ],
    "rule": [
      "Dopo un dubbio al passato segnala un fatto anteriore. Nelle ipotesi passate esprime una condizione mancata. Usa il congiuntivo imperfetto dell’ausiliare e il participio.",
      "After a past doubt, mark an earlier event. In past hypotheticals express an unrealised condition. Use an imperfect subjunctive auxiliary and a past participle."
    ],
    "forms": "avessi visto · avessero capito · fosse partita · fossero tornati",
    "examples": [
      [
        "Temevo che fosse partito.",
        "I feared he had left."
      ],
      [
        "Se avessi saputo, avrei chiamato.",
        "Had I known, I would have called."
      ],
      [
        "Pareva che avessero litigato.",
        "They seemed to have argued."
      ]
    ],
    "error": "Se avrei saputo → Se avessi saputo",
    "why": [
      "La condizione passata non realizzata richiede avessi saputo.",
      "An unrealised past condition calls for avessi saputo."
    ],
    "question": "Se loro ___ avvertito Jacopo, sarebbe venuto.",
    "options": [
      "avessero",
      "avrebbero",
      "avesse"
    ],
    "answer": 0
  },
  {
    "id": "possessive-cui",
    "level": "C1",
    "category": "pronouns",
    "title": [
      "Il cui, la cui, i cui, le cui",
      "Whose in relative clauses"
    ],
    "rule": [
      "Per esprimere possesso metti cui fra articolo e nome. L’articolo concorda con la cosa posseduta e si unisce a un’eventuale preposizione.",
      "To express possession put cui between article and noun. The article agrees with the thing possessed and combines with a preceding preposition."
    ],
    "forms": "la donna il cui figlio · il ragazzo le cui scarpe · il libro sulla cui copertina",
    "examples": [
      [
        "Conosco la donna il cui figlio vive qui.",
        "I know the woman whose son lives here."
      ],
      [
        "È un film la cui trama sorprende.",
        "It’s a film whose plot surprises you."
      ],
      [
        "Vidi la scatola sul cui fondo c’era una data.",
        "I saw the box with a date on its bottom."
      ]
    ],
    "error": "Il pittore il cui opere → Il pittore le cui opere",
    "why": [
      "Opere richiede il femminile plurale.",
      "Opere requires a feminine plural article."
    ],
    "question": "Il museo ___ sale sono chiuse riaprirà presto.",
    "options": [
      "il cui",
      "le cui",
      "la cui"
    ],
    "answer": 1
  },
  {
    "id": "reported",
    "level": "C1",
    "category": "syntax",
    "title": [
      "Discorso indiretto",
      "Reported speech"
    ],
    "rule": [
      "Per riferire parole dette in passato adatta pronomi e riferimenti temporali al punto di vista. Per un evento allora futuro usa di norma il condizionale passato.",
      "When reporting earlier speech, adjust pronouns and time references to the viewpoint. For an event that was still in the future, normally use the past conditional."
    ],
    "forms": "«Partirò domani» → Disse che sarebbe partito il giorno dopo.",
    "examples": [
      [
        "Disse che era stanco.",
        "He said he was tired."
      ],
      [
        "Mi chiese se avessi letto la lettera.",
        "She asked me if I had read the letter."
      ],
      [
        "Promise che sarebbe tornata.",
        "She promised she would return."
      ]
    ],
    "error": "Disse ieri che verrebbe oggi → Disse ieri che sarebbe venuto oggi",
    "why": [
      "Il ritorno era futuro rispetto alla promessa.",
      "The return was in the future relative to the promise."
    ],
    "question": "Ieri Nora promise che oggi ___ il film.",
    "options": [
      "finire",
      "avessi finito",
      "avrebbe finito"
    ],
    "answer": 2
  },
  {
    "id": "remote",
    "level": "C1",
    "category": "verbs",
    "title": [
      "Passato remoto nella narrazione",
      "Narrative past historic"
    ],
    "rule": [
      "Il passato remoto presenta eventi conclusi e fa avanzare il racconto. L’imperfetto descrive spesso lo sfondo. Nell’uso parlato la scelta fra remoto e prossimo varia anche per regione.",
      "The past historic presents completed events and moves a story forward. The imperfect often sets the scene. Spoken usage varies by region."
    ],
    "forms": "entrai · entrasti · entrò · entrammo · entraste · entrarono / vidi · vide · videro",
    "examples": [
      [
        "Pioveva quando Jacopo entrò.",
        "It was raining when Jacopo came in."
      ],
      [
        "Pietro vide il carro.",
        "Pietro saw the cart."
      ],
      [
        "Lessero i nomi in silenzio.",
        "They read the names in silence."
      ]
    ],
    "error": "Loro vide → Loro videro",
    "why": [
      "Vedere ha una terza persona plurale irregolare.",
      "Vedere has an irregular third person plural."
    ],
    "question": "I due ragazzi ___ la finestra.",
    "options": [
      "aprirono",
      "aprì",
      "apristi"
    ],
    "answer": 0
  },
  {
    "id": "implicit",
    "level": "C1",
    "category": "syntax",
    "title": [
      "Subordinate implicite e gerundio composto",
      "Reduced clauses and perfect gerunds"
    ],
    "rule": [
      "Nelle subordinate implicite il soggetto sottinteso coincide di norma con quello della principale. Per segnalare anteriorità usa dopo con infinito passato o gerundio composto.",
      "In reduced clauses the implied subject normally matches the main subject. Mark an earlier action with dopo and a perfect infinitive or with a perfect gerund."
    ],
    "forms": "prima di uscire · dopo aver letto · avendo letto · essendo partita",
    "examples": [
      [
        "Prima di uscire, chiuse la porta.",
        "Before leaving, he shut the door."
      ],
      [
        "Dopo aver letto, Nora telefonò.",
        "After reading, Nora phoned."
      ],
      [
        "Essendo arrivata presto, trovò posto.",
        "Having arrived early, she found a seat."
      ]
    ],
    "error": "Dopo avere partita → Dopo essere partita",
    "why": [
      "Partire forma i tempi composti con essere.",
      "Partire uses essere in compound tenses."
    ],
    "question": "Dopo ___ la foto, Lidia chiamò Mimmo.",
    "options": [
      "avendo visto",
      "aver visto",
      "vedeva"
    ],
    "answer": 1
  }
]);
