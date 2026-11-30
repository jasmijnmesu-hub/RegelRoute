/* RegelRoute — de zeven levensfasen van het Levenskompas (12 t/m 25 jaar).
   Elke fase bevat twee afzonderlijke leeftijden (ages). Onderwerpen verwijzen
   naar ID's uit js/content.js. De verdeling is een redactionele eerste
   indeling van bestaande onderwerpen; er staat geen nieuwe inhoud in.
   Wordt geladen vóór content.js. */
window.KW_PHASES = [
  {
    key: "12-13", ages: [12, 13], image: "assets/levensfases/12-14.webp",
    alt: "Collage van de levensfase 12 en 13 jaar met onderwerpen over een telefoon, geld, DigiD en online veiligheid.",
    title: "Mijn eerste stappen",
    description: "Je krijgt steeds meer eigen keuzes. Ontdek wat er op jouw leeftijd verandert, wat blijft gelden en waar je alvast over kunt nadenken. De uitleg per leeftijd wordt stap voor stap uitgewerkt.",
    topics: ["telefoonabonnement", "bankrekening", "betalen", "sparen", "digid", "online-veiligheid", "onderwijsroutes"],
    situations: []
  },
  {
    key: "14-15", ages: [14, 15], image: "assets/levensfases/15-17.webp",
    alt: "Collage van de levensfase 14 en 15 jaar met onderwerpen over een bijbaan, loonstrook, contracten en studiekeuze.",
    title: "Meer eigen verantwoordelijkheid",
    description: "Er komen nieuwe mogelijkheden en regels bij, bijvoorbeeld rond werken, identiteit en je toekomst. Kijk wat bij jouw leeftijd past of kijk alvast vooruit.",
    topics: ["eerste-bijbaan", "minimumjeugdloon", "identiteitsbewijs", "digid", "studiekeuze", "onderwijsroutes"],
    situations: ["eerste-bijbaan"]
  },
  {
    key: "16-17", ages: [16, 17], image: "assets/levensfases/15-17.webp",
    alt: "Collage van de levensfase 16 en 17 jaar met onderwerpen over een bijbaan, loonstrook, contracten en studiekeuze.",
    title: "Ik regel steeds meer",
    description: "Je eerste bijbaan, je eigen salaris en keuzes over je toekomst. Leer hoe je een loonstrook begrijpt en waar je op let bij een contract.",
    topics: ["eerste-bijbaan", "solliciteren", "loonstrook", "arbeidscontract", "bruto-netto", "studiekeuze", "onderwijsroutes"],
    situations: ["eerste-bijbaan", "bijna-18"]
  },
  {
    key: "18-19", ages: [18, 19], image: "assets/levensfases/18-20.webp",
    alt: "Collage van de levensfase 18 en 19 jaar met onderwerpen over zorgverzekering, DUO, studeren en geld.",
    title: "Er verandert veel",
    description: "Je wordt meerderjarig en ineens verandert er van alles. Van je zorgverzekering tot DUO. Ontdek wat voor jou speelt en hoe je zaken zelf kunt regelen.",
    topics: ["zorgverzekering", "eigen-risico", "zorgtoeslag", "studiefinanciering", "duo", "aanmelden-opleiding", "studentenreisproduct"],
    situations: ["bijna-18", "studeren"]
  },
  {
    key: "20-21", ages: [20, 21], image: "assets/levensfases/18-20.webp",
    alt: "Collage van de levensfase 20 en 21 jaar met onderwerpen over op kamers gaan, huurcontract en vaste lasten.",
    title: "Een eigen plek",
    description: "Misschien ga je op kamers of zelfstandig wonen. Ontdek wat er komt kijken bij huur, vaste lasten en je eigen budget.",
    topics: ["op-kamers", "huurcontract", "vaste-lasten", "energie-internet", "inschrijven-gemeente", "budgetteren", "huurrechten"],
    situations: ["op-kamers"]
  },
  {
    key: "22-23", ages: [22, 23], image: "assets/levensfases/21-24.webp",
    alt: "Collage van de levensfase 22 en 23 jaar met onderwerpen over werk, salaris, belastingen en vaste lasten.",
    title: "Van student naar werkende",
    description: "Misschien rond je je studie af of begin je aan een nieuwe baan. Je krijgt meer zaken rond werk, inkomen en je huishouden zelf te regelen.",
    topics: ["student-naar-werkende", "salaris", "arbeidsvoorwaarden", "belastingen", "vaste-lasten"],
    situations: []
  },
  {
    key: "24-25", ages: [24, 25], image: "assets/levensfases/21-24.webp",
    alt: "Collage van de levensfase 24 en 25 jaar met onderwerpen over werk, salaris, wonen, pensioen en vaste lasten.",
    title: "Op eigen benen",
    description: "Je bouwt verder aan je zelfstandigheid. Overzicht houden over werk, inkomen en wonen wordt steeds belangrijker, net als keuzes voor later.",
    topics: ["salaris", "arbeidsvoorwaarden", "pensioen", "belastingen", "huurcontract", "budgetteren"],
    situations: []
  }
];
