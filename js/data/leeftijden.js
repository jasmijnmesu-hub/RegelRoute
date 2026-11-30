/* RegelRoute — leeftijdspagina's (12 t/m 25 jaar): gedeeld sjabloon en register.

   Eén sjabloon (renderAge in app.js) voor alle leeftijden. De inhoud staat per
   leeftijd in js/data/leeftijden/leeftijd-NN.js. Ontbreekt dat bestand, dan toont
   het sjabloon dezelfde indeling met 'nog niet uitgewerkt'.

   Vorm van een leeftijdsbestand (alle onderdelen optioneel):
     KW_AGES.profiles[12] = {
       status: "in-ontwikkeling",           // pas "klaar" na controle met bronnen
       lead: "",                            // korte intro (leeg = standaardtekst)
       changes: [ { topic, title, hook, ill } ], // 'Wist je dat?' (eerste = uitgelicht)
       themes:  { school: [topicId, ...] }, // sleutels = THEMES hieronder
       situations: [ { title, row, featured, question, main, ill, links: [ { topic, label } ] } ],
       faq: [ { q, topic } ],               // alleen vragen; antwoorden pas na goedkeuring
       budget: { label, title, text, cta, income, items, over, left, recurring }, // 'Probeer het zelf!'
       prepare: [ { topic, hook } ],        // 'Bijna N+1 jaar?'
       parents: [ topicId, ... ]            // ouderinformatie
     };
   Onderwerpen die alleen bij een leeftijd horen staan in js/data/onderwerpen-NN.js
   (veld age); onderwerpen voor alle leeftijden blijven in js/content.js. */
window.KW_AGES = {
  min: 12,
  max: 25,
  // Acht vaste themakaarten, voor elke leeftijd gelijk. tint = achtergrondkleur, ill = illustratie (js/illustraties.js).
  themes: [
    { id: "school", icon: "cap", ill: "bag", title: "School", short: "Leerplicht, de middelbare school, kosten en hulp.", lead: "Alles over school: leerplicht, de overstap naar de middelbare school, kosten en hulp als je die nodig hebt." },
    { id: "geld", icon: "coins", ill: "coins", title: "Geld", short: "Sparen, kopen, abonnementen en geldzorgen.", lead: "Zakgeld, sparen, kopen, abonnementen en wat je doet als er iets misgaat met geld." },
    { id: "werk", icon: "brief", ill: "work", title: "Werken", short: "Wat mag je al en wat komt eraan?", lead: "Mag je al werken? Wat kan er later wel? En hoe zit het met reclames en online filmpjes?" },
    { id: "zorg", icon: "heart", ill: "care", title: "Gezondheid", short: "Meebeslissen, prikken en hulp.", lead: "Dokter, prikken, verzekering en hulp. Waar mag jij over meebeslissen?" },
    { id: "overheid", icon: "scales", ill: "shield", title: "Jouw rechten", short: "ID-kaart, DigiD, privacy en regels.", lead: "Je ID-kaart, DigiD, je privacy en de regels die voor jongeren gelden." },
    { id: "verkeer", icon: "train", ill: "route", title: "Onderweg", short: "Fietsen, de trein en op reis.", lead: "Met de fiets, de trein of naar het buitenland. Wat moet je weten voordat je gaat?" },
    { id: "thuis", icon: "house", ill: "home", title: "Thuis", short: "Gezin, scheiding en veilig voelen.", lead: "Wie beslist waar? Wat als je ouders uit elkaar gaan? En waar vind je hulp als thuis niet veilig voelt?" },
    { id: "online", icon: "phone", ill: "chat", title: "Online", short: "Accounts, sociale media en veilig blijven.", lead: "Accounts, leeftijdsgrenzen op sociale media en wat je doet bij vervelend contact." }
  ],
  profiles: {}
};
