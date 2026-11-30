/* Leeftijd 12: indeling en navigatie. Nog geen artikelen en geen antwoorden.
   Bron van de indeling: referentieprofiel 12 jaar (12.json) en ouderprofiel. Korte zinnen op de kaarten
   volgen het profiel en moeten nog worden goedgekeurd. Bronnen per onderwerp volgen bij het schrijven. */
window.KW_AGES.profiles[12] = {
  status: "in-ontwikkeling",
  lead: "",
  changes: [
    { topic: "identiteitsbewijs", ill: "id", title: "Zelf een ID-kaart aanvragen?", hook: "Dat kan nu zonder toestemming van je ouders." },
    { topic: "medische-rechten", ill: "doctor", title: "Meebeslissen bij de dokter", hook: "Bij een behandeling beslis je samen met je ouders." },
    { topic: "trein-kaartje", ill: "ticket", title: "Een ander treinkaartje", hook: "Kids Vrij en Railrunner gelden tot en met 11 jaar." },
    { topic: "privacy", ill: "privacy", title: "Wie mag jouw gegevens bekijken?", hook: "Je kunt zelf je privacyrechten gebruiken." },
    { topic: "strafrecht-jongeren", ill: "shield", title: "Ook voor jou gelden strafregels", hook: "Voor een strafbaar feit kun je worden vervolgd." },
    { topic: "leerplicht", ill: "bag", title: "Zelf verantwoordelijk voor je lessen", hook: "Jij hoort ook zelf naar les te gaan." },
    { topic: "jeugdhulp-dossier", ill: "care", title: "Jij beslist mee over hulp", hook: "Bij vrijwillige jeugdhulp is ook jouw toestemming nodig." },
    { topic: "donorregister", ill: "care", title: "Een keuze in het Donorregister", hook: "Je mag een keuze registreren. Je hoeft dat niet." },
    { topic: "erkenning-achternaam", ill: "id", title: "Erkenning en je achternaam", hook: "In sommige gevallen moet jij instemmen." },
    { topic: "euthanasie-verzoek", ill: "care", title: "Een eigen verzoek bij ernstige ziekte", hook: "Alleen bij een heel specifieke medische situatie." }
  ],
  themes: {
    school: ["leerplicht", "naar-voortgezet-onderwijs", "onderwijsroutes", "schoolkosten", "schoolreis-weinig-geld", "ondersteuning-school", "veilig-op-school-pesten"],
    geld: ["sparen", "betalen", "bankrekening", "kopen-aankopen", "telefoonabonnement", "schade-schulden-boetes", "belastingen", "geldzorgen-hulp", "hobby-lidmaatschap"],
    werk: ["mag-ik-al-werken", "optreden-kidfluencers", "ondernemen-12", "stage", "eerste-bijbaan", "minimumjeugdloon", "werken-vanaf-13"],
    zorg: ["medische-rechten", "prik-toestemming", "zorgverzekering", "eigen-risico", "jeugdhulp-dossier", "donorregister", "euthanasie-verzoek"],
    overheid: ["identiteitsbewijs", "digid", "privacy", "strafrecht-jongeren", "alcohol-tabak-gokken", "seksuele-veiligheid"],
    verkeer: ["e-bike-fiets", "trein-kaartje", "buitenland-reizen"],
    thuis: ["gezin-gezag-wonen", "kindgesprek", "erkenning-achternaam", "veilig-thuis"],
    online: ["accounts-leeftijdsgrenzen", "online-veiligheid", "oplichting", "privacy"]
  },
  situations: [
    { title: "Ik wil iets kopen in een game", row: "Iets kopen in een game", main: 2, ill: "game", links: [{ topic: "kopen-aankopen", label: "Wat mag ik zelf kopen?" }] },
    { title: "Ik ga naar de middelbare school", featured: true, question: "Wat moet ik regelen en wat kost het?", ill: "bag", links: [{ topic: "naar-voortgezet-onderwijs", label: "De overstap" }, { topic: "schoolkosten", label: "Wat kost het?" }, { topic: "onderwijsroutes", label: "Soorten onderwijs" }] },
    { title: "Ik wil mijn eigen geld verdienen", ill: "coins", links: [{ topic: "mag-ik-al-werken", label: "Mag ik al werken?" }, { topic: "werken-vanaf-13", label: "Vanaf 13 jaar" }] },
    { title: "Ik ga voor het eerst alleen met de trein", row: "Voor het eerst alleen met de trein", main: 1, ill: "ticket", links: [{ topic: "trein-kaartje", label: "Welk kaartje?" }, { topic: "betalen", label: "Betalen" }] },
    { title: "Mijn ouders gaan scheiden", row: "Mijn ouders gaan scheiden", main: 3, ill: "people", links: [{ topic: "gezin-gezag-wonen", label: "Wie beslist wat?" }, { topic: "kindgesprek", label: "Het kindgesprek" }] },
    { title: "Ik maak me zorgen om geld", row: "Ik maak me zorgen om geld", main: 4, ill: "coins", links: [{ topic: "geldzorgen-hulp", label: "Hulp vragen" }, { topic: "sparen", label: "Sparen en overzicht" }] },
    { title: "Ik wil zelf een ID-kaart regelen", ill: "id", links: [{ topic: "identiteitsbewijs", label: "ID-kaart aanvragen" }] },
    { title: "De dokter wil iets doen, maar ik twijfel", ill: "doctor", links: [{ topic: "medische-rechten", label: "Mijn rechten" }, { topic: "prik-toestemming", label: "Een prik" }] },
    { title: "Ik wil mee op schoolreis, maar het kost geld", ill: "bag", links: [{ topic: "schoolreis-weinig-geld", label: "Meedoen bij weinig geld" }, { topic: "schoolkosten", label: "Schoolkosten" }] },
    { title: "Ik fiets op een e-bike naar school", ill: "route", links: [{ topic: "e-bike-fiets", label: "Regels voor de e-bike" }, { topic: "schade-schulden-boetes", label: "Schade" }] },
    { title: "Iemand vraagt of ik in een reclame wil meedoen", ill: "work", links: [{ topic: "optreden-kidfluencers", label: "Optreden en reclame" }, { topic: "mag-ik-al-werken", label: "Mag ik al werken?" }] },
    { title: "Iemand is online of op school vervelend tegen me", ill: "chat", links: [{ topic: "veilig-op-school-pesten", label: "Pesten" }, { topic: "seksuele-veiligheid", label: "Grenzen" }, { topic: "online-veiligheid", label: "Online veilig" }] },
    { title: "Ik wil weten welke gegevens een bedrijf van mij heeft", ill: "privacy", links: [{ topic: "privacy", label: "Mijn privacyrechten" }] },
    { title: "Thuis voelt het niet veilig", ill: "home", links: [{ topic: "veilig-thuis", label: "Hulp vinden" }] }
  ],
  // Oefening 'Probeer het zelf!': maandbegroting met verzonnen bedragen (herbruikbaar per leeftijd).
  budget: {
    label: "Probeer het zelf!",
    title: "Maak jouw maandbudget.",
    text: "Je krijgt € 50 deze maand. Waar geef jij het aan uit? Maak keuzes, bekijk jouw overzicht en ontdek hoe je slimme keuzes maakt. Alle bedragen zijn verzonnen.",
    cta: "Start met jouw budget",
    income: { label: "Zakgeld per maand", amount: 50 },
    items: [
      { id: "sparen", label: "Sparen", amount: 10, kind: "Eigen keuze", icon: "piggy", checked: true },
      { id: "vrienden", label: "Afspreken met vrienden", amount: 12, kind: "Per maand", icon: "people", checked: true },
      { id: "abonnement", label: "Abonnement", amount: 8, kind: "Elke maand terug", icon: "play", recurring: true, checked: true },
      { id: "kleding", label: "Kleding", amount: 15, kind: "Eenmalig", icon: "shirt" },
      { id: "reizen", label: "Reizen", amount: 5, kind: "Per maand", icon: "train" }
    ],
    over: "Je geeft meer uit dan je hebt. Haal een uitgave weg of kies iets anders.",
    left: "Je houdt over:",
    recurring: "Terugkerende kosten: {amount} per maand. Die komen elke maand terug."
  },
  faq: [
    { q: "Mag ik al een bijbaan?", topic: "mag-ik-al-werken" },
    { q: "Mag ik op een fatbike rijden?", topic: "e-bike-fiets" },
    { q: "Moet ik kiezen bij wie ik woon?", topic: "gezin-gezag-wonen" },
    { q: "Mag ik mee op schoolreis als mijn ouders niet betalen?", topic: "schoolreis-weinig-geld" },
    { q: "Kan ik zelf een ID-kaart aanvragen?", topic: "identiteitsbewijs" },
    { q: "Mag de dokter iets doen als ik nee zeg?", topic: "medische-rechten" },
    { q: "Welk treinkaartje heb ik nu nodig?", topic: "trein-kaartje" },
    { q: "Wat mogen mijn ouders in mijn dossier zien?", topic: "medische-rechten" },
    { q: "Kan ik een aankoop terugdraaien?", topic: "kopen-aankopen" },
    { q: "Mag ik dit werk al doen of moet ik wachten tot 13?", topic: "werken-vanaf-13" },
    { q: "Is optreden in een reclame anders dan gewoon werken?", topic: "optreden-kidfluencers" },
    { q: "Wie let op mijn rust en veiligheid als ik meewerk aan een productie?", topic: "optreden-kidfluencers" },
    { q: "Mag een online samenwerking als hobby worden behandeld als er geld mee wordt verdiend?", topic: "optreden-kidfluencers" },
    { q: "Waar kan ik terecht als ik online of op school word lastiggevallen?", topic: "veilig-op-school-pesten" }
  ],
  prepare: [
    { topic: "werken-vanaf-13", hook: "Vanaf 13 zijn bepaalde klusjes en licht werk toegestaan, onder voorwaarden." },
    { topic: "accounts-leeftijdsgrenzen", hook: "Een aanbieder kan 13 als minimumleeftijd hebben. Het overheidsadvies voor sociale media is 15." },
    { topic: "naar-voortgezet-onderwijs", hook: "Schoolkeuze, route, materialen en ondersteuning voorbereiden als de overstap dichtbij komt." }
  ],
  parents: ["ouders-zorg-toestemming", "ouders-id-reizen", "ouders-school", "ouders-geld-aankopen", "ouders-kinderbijslag", "ouders-kinderopvangtoeslag", "ouders-media-privacy", "ouders-werk-optreden", "ouders-scheiding-gezin", "ouders-rollen-gezag", "ouders-weinig-geld-school"]
};
