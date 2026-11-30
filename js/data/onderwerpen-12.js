/* Onderwerpen die bij de leeftijdspagina van 12 jaar horen en nog niet in js/content.js staan.
   Alle onderwerpen hebben status 'dev' (les nog niet geschreven). Geen inhoud, alleen titel en zoektermen.
   audience: "ouders" = ouderinformatie. Wordt samengevoegd in content.js. */
window.KW_EXTRA_TOPICS = Object.assign(window.KW_EXTRA_TOPICS || {}, {
  /* School */
  "leerplicht": { age: 12, title: "Leerplicht en jouw rol", keywords: ["leerplicht", "verzuim", "ziekmelden", "leerplichtambtenaar", "spijbelen", "school"] },
  "naar-voortgezet-onderwijs": { age: 12, title: "Naar het voortgezet onderwijs", keywords: ["middelbare school", "schooladvies", "doorstroomtoets", "groep 8", "brugklas", "schoolkeuze"] },
  "schoolkosten": { age: 12, title: "Schoolkosten", keywords: ["schoolboeken", "laptop", "ouderbijdrage", "kosten school", "gymkleding"] },
  "schoolreis-weinig-geld": { age: 12, title: "Schoolreis bij weinig geld", keywords: ["schoolreis", "excursie", "ouderbijdrage", "meedoen", "weinig geld"] },
  "ondersteuning-school": { age: 12, title: "Ondersteuning op school", keywords: ["hulp op school", "ontwikkelingsperspectief", "extra ondersteuning", "mening geven"] },
  "veilig-op-school-pesten": { age: 12, title: "Veilig op school en pesten", keywords: ["pesten", "vertrouwenspersoon", "mentor", "klacht", "sociale veiligheid"] },
  /* Geld */
  "kopen-aankopen": { age: 12, title: "Kopen en abonnementen: wat mag je zelf?", keywords: ["kopen", "zakgeld", "game", "aankoop", "terugdraaien", "afschrijving", "abonnement", "toestemming ouders"] },
  "schade-schulden-boetes": { age: 12, title: "Schade, schulden en boetes", keywords: ["schade", "aansprakelijk", "boete", "schuld", "verzekering", "verkeersincident"] },
  "geldzorgen-hulp": { age: 12, title: "Geldzorgen en hulp vragen", keywords: ["geldzorgen", "weinig geld", "schulden gezin", "hulp"] },
  "hobby-lidmaatschap": { age: 12, title: "Lidmaatschap en kosten van een hobby", keywords: ["sport", "muziek", "hobby", "lidmaatschap", "contributie"] },
  /* Werk */
  "mag-ik-al-werken": { age: 12, title: "Mag ik al werken? Het verbod onder 13", keywords: ["kinderarbeid", "bijbaan", "klusje", "vrijwilligerswerk", "werken onder 13"] },
  "optreden-kidfluencers": { age: 12, title: "Optreden, reclame en kidfluencers", keywords: ["reclame", "toneel", "kidfluencer", "influencer", "ontheffing", "arbeidsinspectie", "vlog"] },
  "ondernemen-12": { age: 12, title: "Ondernemen als 12-jarige", keywords: ["ondernemen", "webshop", "bedrijf", "verkopen", "eigen merk"] },
  "werken-vanaf-13": { age: 12, title: "Werken vanaf 13: wat kan en wat niet", keywords: ["werken 13", "buurtklusjes", "uren", "krantenwijk", "kassa", "licht werk"] },
  /* Zorg */
  "prik-toestemming": { age: 12, title: "Een prik: toestemming", keywords: ["vaccinatie", "prik", "rijksvaccinatieprogramma", "toestemming", "gegevensdeling"] },
  "jeugdhulp-dossier": { age: 12, title: "Jeugdhulp en je eigen dossier", keywords: ["jeugdhulp", "dossier", "inzage", "hulpverlener"] },
  "donorregister": { age: 12, title: "Donorregister", keywords: ["donor", "orgaandonatie", "keuze registreren"] },
  "euthanasie-verzoek": { age: 12, title: "Euthanasieverzoek bij ernstige ziekte", keywords: ["euthanasie", "levenseinde", "ernstige ziekte"] },
  /* Overheid, rechten en regels */
  "strafrecht-jongeren": { age: 12, title: "Strafrecht voor jongeren en Halt", keywords: ["strafrecht", "halt", "politie", "straf", "jeugdstrafrecht"] },
  "alcohol-tabak-gokken": { age: 12, title: "Alcohol, tabak, vapes en gokken", keywords: ["alcohol", "roken", "vapen", "vape", "gokken", "kansspel", "loterij", "leeftijdsgrens"] },
  "seksuele-veiligheid": { age: 12, title: "Grenzen en seksuele veiligheid", keywords: ["grenzen", "ongewenst contact", "seksueel", "melden", "hulp"] },
  /* Verkeer */
  "e-bike-fiets": { age: 12, title: "Fietsen en de elektrische fiets", keywords: ["fiets", "e-bike", "elektrische fiets", "fatbike", "bromfiets", "helm"] },
  "trein-kaartje": { age: 12, title: "Een treinkaartje kiezen", keywords: ["trein", "ns", "kids vrij", "railrunner", "ov", "e-ticket", "legitimatie"] },
  "buitenland-reizen": { age: 12, title: "Op reis naar het buitenland", keywords: ["reizen", "buitenland", "toestemmingsformulier", "paspoort", "vakantie"] },
  /* Thuis en familie */
  "gezin-gezag-wonen": { age: 12, title: "Gezin, gezag en waar je woont", keywords: ["gezag", "ouders", "pleegouders", "scheiding", "wonen", "voogd"] },
  "kindgesprek": { age: 12, title: "Een kindgesprek bij de rechter", keywords: ["rechter", "kindgesprek", "scheiding", "mening geven", "omgang"] },
  "erkenning-achternaam": { age: 12, title: "Erkenning en achternaam", keywords: ["erkenning", "achternaam", "naamswijziging"] },
  "veilig-thuis": { age: 12, title: "Hulp bij onveiligheid thuis: Veilig Thuis", keywords: ["veilig thuis", "onveilig", "huiselijk geweld", "hulp", "melden"] },
  /* Online */
  "accounts-leeftijdsgrenzen": { age: 12, title: "Accounts en leeftijdsgrenzen", keywords: ["account", "sociale media", "tiktok", "snapchat", "leeftijdsgrens", "13 jaar", "eu kids act"] },
  /* Ouders */
  "ouders-zorg-toestemming": { age: 12, audience: "ouders", title: "Samen beslissen over zorg en jeugdhulp", keywords: ["ouders", "zorg", "toestemming", "dossier"] },
  "ouders-id-reizen": { age: 12, audience: "ouders", title: "ID-kaart, paspoort en reizen", keywords: ["ouders", "id-kaart", "paspoort", "reistoestemming"] },
  "ouders-school": { age: 12, audience: "ouders", title: "School: schoolgids, kosten en ondersteuning", keywords: ["ouders", "school", "ouderbijdrage", "pesten"] },
  "ouders-geld-aankopen": { age: 12, audience: "ouders", title: "Geld en aankopen van je kind", keywords: ["ouders", "aankopen", "toestemming", "abonnementen"] },
  "ouders-kinderbijslag": { age: 12, audience: "ouders", title: "Kinderbijslag en kindgebonden budget", keywords: ["ouders", "kinderbijslag", "kindgebonden budget", "svb"] },
  "ouders-kinderopvangtoeslag": { age: 12, audience: "ouders", title: "Kinderopvangtoeslag bij de overstap naar het voortgezet onderwijs", keywords: ["ouders", "kinderopvangtoeslag", "bso", "combinatiekorting"] },
  "ouders-media-privacy": { age: 12, audience: "ouders", title: "Media, privacy en accounts", keywords: ["ouders", "sociale media", "privacy", "accounts"] },
  "ouders-werk-optreden": { age: 12, audience: "ouders", title: "Werk en optreden", keywords: ["ouders", "werk", "optreden", "kinderarbeid"] },
  "ouders-scheiding-gezin": { age: 12, audience: "ouders", title: "Scheiding en gezin", keywords: ["ouders", "scheiding", "gezag", "informatie"] },
  "ouders-rollen-gezag": { age: 12, audience: "ouders", title: "Wie mag wat: gezag, voogd en verzorger", keywords: ["ouders", "gezag", "voogd", "verzorger"] },
  "ouders-weinig-geld-school": { age: 12, audience: "ouders", title: "Weinig geld voor school", keywords: ["ouders", "weinig geld", "school", "steun"] }
});
