/* RegelRoute — router, weergaven, zoeken en Levenskompas.
   Alle inhoud komt uit js/content.js (window.KW_CONTENT). */
(function () {
  "use strict";

  var C = window.KW_CONTENT;
  var topics = C.topics;
  var themes = C.themes;
  var situations = C.situations;
  var phases = C.phases;
  var parentPhases = C.parentPhases;
  var sources = C.sources;

  var themeById = indexBy(themes, "id");
  var situationById = indexBy(situations, "id");
  var phaseByKey = indexBy(phases, "key");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var hasObserver = "IntersectionObserver" in window;
  if (reduceMotion.matches || !hasObserver) document.documentElement.classList.add("no-reveal");

  /* ---------- Hulpfuncties ---------- */

  function indexBy(list, key) {
    var map = {};
    list.forEach(function (item) { map[item[key]] = item; });
    return map;
  }

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[ch];
    });
  }

  function icon(name) {
    return '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  }

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  // Beeld uit de data, of een zwart vlak zolang er nog geen beeld is.
  function media(src, alt) {
    return src
      ? '<img src="' + src + '" alt="' + esc(alt || "") + '" loading="lazy">'
      : '<span class="media-placeholder" aria-hidden="true"></span>';
  }

  function statusBadge(topic) {
    return topic.status === "demo"
      ? '<span class="status status-demo">Demo beschikbaar</span>'
      : '<span class="status status-dev">In ontwikkeling</span>';
  }

  function topicCountLabel(ids) {
    var demos = ids.filter(function (id) { return topics[id].status === "demo"; }).length;
    var label = ids.length + " onderwerpen";
    if (demos) label += " · " + demos + (demos === 1 ? " oefening" : " oefeningen") + " te bekijken";
    return label;
  }

  function themeIndex(theme) { return themes.indexOf(theme); }

  // Situaties die onderwerpen met dit thema delen.
  function situationsForTheme(theme) {
    return situations.filter(function (s) {
      return s.topics.some(function (id) { return theme.topics.indexOf(id) > -1; });
    });
  }

  // Thema's waar de onderwerpen van een situatie onder vallen, in vaste volgorde.
  function themesForTopics(ids) {
    return themes.filter(function (t) {
      return ids.some(function (id) { return t.topics.indexOf(id) > -1; });
    });
  }

  function chip(href, label) {
    return '<a class="chip" href="' + href + '">' + esc(label) + "</a>";
  }

  function topicRows(ids) {
    return ids.map(function (id) {
      var topic = topics[id];
      return '<a class="topic-row" href="#/onderwerpen/' + id + '">' +
        '<span class="topic-row-title">' + esc(topic.title) + "</span>" +
        statusBadge(topic) +
        '<svg class="topic-row-arrow" aria-hidden="true"><use href="#i-chevron"/></svg>' +
        "</a>";
    }).join("");
  }

  function breadcrumb(items) {
    var html = items.map(function (item, i) {
      var last = i === items.length - 1;
      return (i ? '<span aria-hidden="true">/</span>' : "") +
        (last ? '<span aria-current="page">' + esc(item[0]) + "</span>" : '<a href="' + item[1] + '">' + esc(item[0]) + "</a>");
    }).join("");
    return '<nav class="breadcrumb" aria-label="Kruimelpad">' + html + "</nav>";
  }

  /* ---------- Homepage: thema's vanuit de data ---------- */

  // "Een bankrekening" → "bankrekening"; eigennamen als DigiD en BSN blijven staan.
  function inSentence(title) {
    var t = title.replace(/^(Een|Je|De) /, "");
    return /^(DigiD|DUO|BSN)/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);
  }

  function renderHome() {
    document.getElementById("themeGrid").innerHTML = themes.map(function (theme, i) {
      var preview = theme.topics.slice(0, 3).map(function (id) { return inSentence(topics[id].title); }).join(", ");
      preview = preview.charAt(0).toUpperCase() + preview.slice(1);
      return '<a class="theme-card reveal" href="#/themas/' + theme.id + '">' +
        '<span class="theme-figure">' + media(theme.image, theme.imageAlt) + "</span>" +
        '<span class="theme-meta"><span class="theme-num" aria-hidden="true">' + pad(i + 1) + '</span><h3 class="theme-title">' + esc(theme.title) + "</h3></span>" +
        '<span class="theme-lead">' + esc(theme.lead) + "</span>" +
        '<span class="theme-topics"><strong>' + theme.topics.length + " onderwerpen</strong> · " + esc(preview) + " en meer</span>" +
        '<span class="theme-go">Ontdek dit thema ' + icon("arrow") + "</span>" +
        "</a>";
    }).join("");

    renderSources();

    document.getElementById("eduThemes").innerHTML = themes.map(function (t) {
      return chip("#/themas/" + t.id, t.title);
    }).join("");
  }

  /* ---------- Informatiebronnen ---------- */

  var sourceById = indexBy(sources, "id");
  var NEW_TAB = '<span class="visually-hidden"> (opent in een nieuw tabblad)</span>';

  function externalLink(href, label, cls) {
    return '<a class="' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' +
      esc(label) + NEW_TAB + '<svg aria-hidden="true"><use href="#i-external"/></svg></a>';
  }

  // Prikbord: elk papiertje is één gewone tekstlink (onderwerp → bron), geen beeldmerk.
  function renderSources() {
    var KIND = { overheid: "Overheid", onafhankelijk: "Onafhankelijk · geen overheid" };
    document.getElementById("sourcesList").innerHTML = sources.map(function (s) {
      return '<li class="note note-' + s.kind + '">' +
        '<span class="note-tape" aria-hidden="true"></span>' +
        '<a class="note-paper" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="note-kind">' + esc(KIND[s.kind]) + '<span class="visually-hidden">: </span></span>' +
          '<span class="note-topic">' + esc(s.topic) + '<span class="visually-hidden">. </span></span>' +
          '<span class="note-source"><span class="note-via">Lees verder bij<span class="visually-hidden"> </span></span>' +
            '<span class="note-name">' + esc(s.name) + '<svg aria-hidden="true"><use href="#i-external"/></svg></span></span>' +
          '<span class="visually-hidden">, </span><span class="note-domain">' + esc(s.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]) + "</span>" +
          NEW_TAB +
        "</a></li>";
    }).join("");
  }

  var REVIEW_LABELS = {
    "niet-gecontroleerd": "Nog niet gecontroleerd",
    "gecontroleerd": "Gecontroleerd",
    "opnieuw-controleren": "Opnieuw te controleren"
  };

  // Bronnen van één les; verschijnt alleen als er in content.js bronnen zijn ingevuld.
  function lessonSources(topic) {
    if (!topic.sources.length) return "";
    return '<div class="lesson-sources"><h2>Bronnen van deze les</h2><ul>' +
      topic.sources.map(function (ref) {
        var source = sourceById[ref.source];
        return "<li>" + externalLink(ref.url || source.url, source.name, "text-link") +
          '<span class="lesson-source-meta">' + esc(REVIEW_LABELS[ref.review]) +
          (ref.checkedOn ? " op " + esc(ref.checkedOn) : "") + "</span>" +
          (ref.conditions ? '<p>' + esc(ref.conditions) + "</p>" : "") +
          "</li>";
      }).join("") +
      '</ul><p class="lesson-sources-note">Dit zijn informatiebronnen, geen samenwerkingspartners.</p></div>';
  }

  /* ---------- Subpagina's ---------- */

  var pageView = document.getElementById("view-page");
  var lessonStore = document.getElementById("lessonStore");
  var lessonLoonstrook = document.getElementById("lessonLoonstrook");

  function pageHead(opts) {
    return '<section class="page-head on-navy"><div class="wrap">' + opts.crumbs +
      '<div class="page-head-grid"><div>' +
        '<p class="kicker">' + esc(opts.kicker) + "</p>" +
        '<h1 class="display" tabindex="-1">' + esc(opts.title) + "</h1>" +
        (opts.lead ? '<p class="lead">' + esc(opts.lead) + "</p>" : "") +
        (opts.meta ? '<div class="meta">' + opts.meta + "</div>" : "") +
      "</div>" +
      (opts.figure ? '<figure class="page-figure' + (opts.photo ? " is-photo" : "") + '">' + media(opts.image, opts.imageAlt) + "</figure>" : "") +
      "</div></div></section>";
  }

  function pager(prev, next) {
    return '<nav class="pager" aria-label="Meer ontdekken">' +
      '<a href="' + prev.href + '"><small>&larr; Vorige</small><strong>' + esc(prev.title) + "</strong></a>" +
      '<a href="' + next.href + '"><small>Volgende &rarr;</small><strong>' + esc(next.title) + "</strong></a>" +
      "</nav>";
  }

  function renderTheme(theme) {
    var i = themeIndex(theme);
    var prev = themes[(i + themes.length - 1) % themes.length];
    var next = themes[(i + 1) % themes.length];
    var related = situationsForTheme(theme);

    return pageHead({
      crumbs: breadcrumb([["RegelRoute", "#/"], ["Thema's", "#/themas"], [theme.title]]),
      kicker: "Thema " + pad(i + 1),
      title: theme.title,
      lead: theme.intro,
      meta: "<span>" + theme.topics.length + " onderwerpen</span><span>Voor iedereen van 12 t/m 25 jaar</span>",
      figure: true,
      image: theme.image,
      imageAlt: theme.imageAlt
    }) +
    '<section class="page-body torn-top"><div class="wrap">' +
      '<div class="page-columns">' +
        '<div class="page-section"><h2>Onderwerpen</h2>' +
          '<p class="sub">Kies een onderwerp. Bij lessen die nog niet klaar zijn, zie je het label ‘In ontwikkeling’.</p>' +
          '<div class="topic-list">' + topicRows(theme.topics) + "</div>" +
        "</div>" +
        "<aside>" +
          (related.length ? '<div class="aside-block"><h2>Speelt dit bij jou?</h2><div class="chips">' +
            related.map(function (s) { return chip("#/situaties/" + s.id, s.title); }).join("") + "</div></div>" : "") +
          '<div class="aside-block"><h2>Liever per levensfase?</h2><p>Blader door het Levenskompas en zie welke onderwerpen vaak in jouw fase spelen.</p>' +
            '<a class="text-link" href="#/levenskompas">Open het Levenskompas ' + icon("arrow") + "</a></div>" +
        "</aside>" +
      "</div>" +
      pager({ href: "#/themas/" + prev.id, title: prev.title }, { href: "#/themas/" + next.id, title: next.title }) +
    "</div></section>";
  }

  function renderSituation(s) {
    var i = situations.indexOf(s);
    var prev = situations[(i + situations.length - 1) % situations.length];
    var next = situations[(i + 1) % situations.length];
    var relatedThemes = themesForTopics(s.topics);

    return pageHead({
      crumbs: breadcrumb([["RegelRoute", "#/"], [s.title]]),
      kicker: "Situatie · " + s.when,
      title: s.title,
      lead: s.lead,
      meta: "<span>" + topicCountLabel(s.topics) + "</span>",
      figure: true,
      image: s.image,
      imageAlt: s.imageAlt,
      photo: true
    }) +
    '<section class="page-body torn-top"><div class="wrap">' +
      '<div class="page-columns">' +
        '<div class="page-section"><h2>Waar begin je?</h2>' +
          '<p class="sub">Deze onderwerpen komen vaak op je af in deze situatie. Begin waar jij vragen over hebt.</p>' +
          '<div class="topic-list">' + topicRows(s.topics) + "</div>" +
        "</div>" +
        "<aside>" +
          '<div class="aside-block"><h2>Hoort bij de thema’s</h2><div class="chips">' +
            relatedThemes.map(function (t) { return chip("#/themas/" + t.id, t.title); }).join("") + "</div></div>" +
          '<div class="aside-block"><h2>In het Levenskompas</h2><div class="chips">' +
            s.phases.map(function (key) { return chip("#/levenskompas/" + key, phaseByKey[key].age); }).join("") + "</div></div>" +
        "</aside>" +
      "</div>" +
      pager({ href: "#/situaties/" + prev.id, title: prev.title }, { href: "#/situaties/" + next.id, title: next.title }) +
    "</div></section>";
  }

  function renderTopic(topic) {
    var primary = themeById[topic.themes[0]];
    var crumbs = primary
      ? [["RegelRoute", "#/"], [primary.title, "#/themas/" + primary.id], [topic.title]]
      : topic.situations.length
        ? [["RegelRoute", "#/"], [situationById[topic.situations[0]].title, "#/situaties/" + topic.situations[0]], [topic.title]]
        : topic.audience === "ouders"
          ? [["RegelRoute", "#/"], [topic.age + " jaar", "#/leeftijd/" + topic.age], ["Voor ouders", "#/leeftijd/" + topic.age + "/ouders"], [topic.title]]
          : [["RegelRoute", "#/"], [topic.age + " jaar", "#/leeftijd/" + topic.age], [topic.title]];
    var places = "";

    if (topic.themes.length) {
      places += '<div class="aside-block"><h2>Thema</h2><div class="chips">' +
        topic.themes.map(function (id) { return chip("#/themas/" + id, themeById[id].title); }).join("") + "</div></div>";
    }
    if (topic.situations.length) {
      places += '<div class="aside-block"><h2>Situaties</h2><div class="chips">' +
        topic.situations.map(function (id) { return chip("#/situaties/" + id, situationById[id].title); }).join("") + "</div></div>";
    }
    if (topic.age) {
      places += '<div class="aside-block"><h2>Leeftijd</h2><div class="chips">' + chip("#/leeftijd/" + topic.age, topic.age + " jaar") +
        (topic.audience === "ouders" ? chip("#/leeftijd/" + topic.age + "/ouders", "Voor ouders") : "") + "</div></div>";
    }
    if (topic.phases.length) {
      places += '<div class="aside-block"><h2>Levensfase</h2><p>Speelt vaak rond deze leeftijd, maar je mag het altijd bekijken.</p><div class="chips" style="margin-top:12px">' +
        topic.phases.map(function (key) { return chip("#/levenskompas/" + key, phaseByKey[key].age); }).join("") + "</div></div>";
    }

    var devText = topic.status === "demo"
      ? "<p>Hieronder kun je alvast een korte oefening proberen. De volledige les over dit onderwerp is nog in ontwikkeling.</p>"
      : "<p>We werken aan uitleg en oefeningen over dit onderwerp. Uitleg over regels en bedragen publiceren we pas als die is gecontroleerd met officiële bronnen. Zo weet je zeker dat wat je hier leest klopt.</p>";

    return pageHead({
      crumbs: breadcrumb(crumbs),
      kicker: primary ? primary.title : topic.audience === "ouders" ? "Voor ouders" : "Onderwerp",
      title: topic.title,
      meta: statusBadge(topic)
    }) +
    '<section class="page-body torn-top"><div class="wrap">' +
      '<div class="page-columns">' +
        '<div class="page-section">' +
          (topic.summary ? '<p class="topic-summary">' + esc(topic.summary) + "</p>" : "") +
          '<div class="dev-panel"><h2>' + (topic.status === "demo" ? "Probeer de oefening" : "Deze les is in ontwikkeling") + "</h2>" + devText + "</div>" +
          (topic.status === "demo" ? '<div id="lessonSlot" style="margin-top:28px"></div>' : "") +
          lessonSources(topic) +
        "</div>" +
        '<aside aria-label="Hier vind je dit onderwerp ook">' + places + "</aside>" +
      "</div>" +
    "</div></section>";
  }

  function renderPage(kind, item) {
    // Oefening eerst terugzetten, zodat innerHTML hem niet weggooit.
    lessonStore.appendChild(lessonLoonstrook);

    if (kind === "theme") pageView.innerHTML = renderTheme(item);
    if (kind === "situation") pageView.innerHTML = renderSituation(item);
    if (kind === "topic") {
      pageView.innerHTML = renderTopic(item);
      var slot = document.getElementById("lessonSlot");
      if (slot && item.id === "loonstrook") {
        slot.appendChild(lessonLoonstrook);
        resetExercise();
      }
    }
    pageView.setAttribute("data-title", item.title + " | RegelRoute");
  }

  /* ---------- Leeftijdspagina (één sjabloon voor 12 t/m 25) ---------- */

  var AGES = window.KW_AGES;
  var themeDefById = indexBy(AGES.themes, "id");
  // Illustratienaam in de data → lijnicoon.
  var ILL_IC = { id: "clip", doctor: "steth", ticket: "train", privacy: "lock", shield: "scales", bag: "cap", care: "heart", game: "game", coins: "coins", work: "brief", route: "train", home: "house", people: "people", chat: "phone" };

  function phaseForAge(age) {
    return phases.filter(function (p) { return p.ages.indexOf(age) > -1; })[0];
  }

  function ageProfile(age) { return AGES.profiles[age] || {}; }
  function ageLabel(age) { return age + " jaar"; }
  function ic(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#ic-' + name + '"/></svg>';
  }
  function money(n) {
    return "€ " + (n === Math.round(n) ? String(n) : n.toFixed(2).replace(".", ","));
  }

  // Alle onderwerpen die op een leeftijdspagina voorkomen (voor het zoekveld). Ouderonderwerpen horen er niet bij.
  function ageTopicIds(age) {
    var p = ageProfile(age), ids = {};
    Object.keys(p.themes || {}).forEach(function (k) { p.themes[k].forEach(function (id) { ids[id] = true; }); });
    (p.changes || []).concat(p.prepare || []).forEach(function (c) { ids[c.topic] = true; });
    return ids;
  }

  function label(text, extra) { return '<p class="age-label' + (extra ? " " + extra : "") + '">' + esc(text) + "</p>"; }

  function toggleButton(id, closed, cls) {
    return '<button type="button" class="' + cls + '" data-more="' + id + '" aria-expanded="false" aria-controls="' + id + '" data-closed="' + esc(closed) + '" data-open="Toon minder"><span>' + esc(closed) + "</span>" + icon("arrow") + "</button>";
  }

  function didYouKnowCard(c) {
    return '<a class="dyk-card" href="#/onderwerpen/' + c.topic + '">' + ic(ILL_IC[c.ill] || "clip", "dyk-ic") +
      '<span class="dyk-title">' + esc(c.title) + '</span><span class="dyk-go" aria-hidden="true">' + icon("arrow") + '</span><span class="visually-hidden"> ' + esc(c.hook) + "</span></a>";
  }

  function themeCard(def, age) {
    return '<a class="th-card" href="#/leeftijd/' + age + "/thema/" + def.id + '"><span class="th-top">' + ic(def.icon, "th-ic") +
      '<span class="th-title">' + esc(def.title) + '</span></span><span class="th-short">' + esc(def.short) +
      '</span><span class="th-go" aria-hidden="true">' + icon("arrow") + "</span></a>";
  }

  function situationLinks(s) {
    return s.links.map(function (l) { return '<a href="#/onderwerpen/' + l.topic + '">' + esc(l.label) + "</a>"; }).join("");
  }

  function schoolScene() {
    return '<svg class="sit-scene" viewBox="0 0 280 210" aria-hidden="true" focusable="false">' +
      '<path d="M18 120c0-60 50-100 120-100s126 36 126 96-48 84-126 84S18 176 18 120z" fill="var(--navy)" fill-opacity=".07"/>' +
      '<g transform="rotate(-6 60 170)"><rect x="34" y="150" width="86" height="16" rx="3" fill="#8C6A4F"/><rect x="38" y="134" width="80" height="16" rx="3" fill="var(--coral)"/><rect x="30" y="118" width="84" height="16" rx="3" fill="var(--navy)"/></g>' +
      '<path d="M110 70c0-26 54-26 54 0" fill="none" stroke="var(--navy)" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="92" y="62" width="106" height="120" rx="34" fill="var(--navy)"/><rect x="108" y="116" width="74" height="50" rx="14" fill="#24395F"/>' +
      '<path d="M110 90h70M145 116v24" stroke="var(--cream)" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/><rect x="139" y="128" width="12" height="10" rx="3" fill="var(--coral)"/>' +
      '<path d="M200 96c18 8 26 30 22 56" fill="none" stroke="var(--navy)" stroke-width="8" stroke-linecap="round" opacity=".55"/></svg>';
  }

  function heroCollage() {
    return '<svg viewBox="0 0 520 360" class="age-collage" focusable="false" aria-hidden="true">' +
      '<path d="M440 36l12-20M462 52l22-10M474 76l24 2" stroke="var(--coral)" stroke-width="5" stroke-linecap="round" fill="none"/>' +
      '<g transform="rotate(-9 120 245)"><rect x="30" y="178" width="270" height="132" rx="14" fill="#E8E1CF"/><rect x="30" y="170" width="270" height="132" rx="14" fill="var(--cream)"/>' +
        '<path d="M222 176v120" stroke="var(--navy)" stroke-opacity=".35" stroke-width="2.500" stroke-dasharray="6 6"/>' +
        '<use href="#ic-train" x="62" y="198" width="82" height="82" style="color:var(--navy)"/>' +
        '<path d="M160 214h46M160 236h38M160 258h44" stroke="var(--navy)" stroke-opacity=".28" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M244 206h34M244 226h34M244 246h34M244 266h34" stroke="var(--navy)" stroke-opacity=".55" stroke-width="4"/></g>' +
      '<g transform="rotate(-7 230 100)"><rect x="104" y="40" width="270" height="148" rx="14" fill="#E8E1CF"/><rect x="104" y="32" width="270" height="148" rx="14" fill="var(--cream)"/>' +
        '<rect x="126" y="58" width="76" height="96" rx="6" fill="#C9C3B2"/><circle cx="164" cy="92" r="17" fill="#8E897B"/><path d="M134 154c2-26 18-36 30-36s28 10 30 36z" fill="#8E897B"/>' +
        '<text x="226" y="82" font-family="var(--font-display)" font-size="19" letter-spacing="1" fill="var(--navy)">ID-KAART</text>' +
        '<path d="M226 104h108M226 126h88M226 148h98" stroke="var(--navy)" stroke-opacity=".28" stroke-width="8" stroke-linecap="round"/></g>' +
      '<g transform="translate(318 118)"><path d="M10 124V86a76 76 0 01152 0v38" fill="none" stroke="#24395F" stroke-width="22" stroke-linecap="round"/>' +
        '<path d="M10 124V86a76 76 0 01152 0v38" fill="none" stroke="var(--cream)" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" transform="translate(0 -10)"/>' +
        '<rect x="-14" y="104" width="46" height="96" rx="22" fill="#24395F" stroke="var(--cream)" stroke-opacity=".4" stroke-width="2"/><ellipse cx="22" cy="152" rx="9" ry="30" fill="var(--cream)"/>' +
        '<rect x="140" y="104" width="46" height="96" rx="22" fill="#24395F" stroke="var(--cream)" stroke-opacity=".4" stroke-width="2"/><ellipse cx="164" cy="152" rx="9" ry="30" fill="var(--cream)"/></g>' +
      '<g transform="translate(300 262)"><ellipse cx="50" cy="54" rx="46" ry="14" fill="#B9553B"/><rect x="4" y="38" width="92" height="16" fill="var(--coral)"/><ellipse cx="50" cy="38" rx="46" ry="14" fill="#F08A6E"/>' +
        '<ellipse cx="50" cy="26" rx="46" ry="14" fill="#B9553B"/><rect x="4" y="12" width="92" height="14" fill="var(--coral)"/><ellipse cx="50" cy="12" rx="46" ry="14" fill="#F08A6E"/>' +
        '<ellipse cx="50" cy="12" rx="32" ry="9" fill="none" stroke="var(--cream)" stroke-opacity=".6" stroke-width="2"/>' +
        '<g transform="translate(70 -10)"><circle cx="30" cy="30" r="30" fill="var(--coral)" stroke="var(--cream)" stroke-width="4"/><text x="30" y="42" text-anchor="middle" font-family="var(--font-display)" font-size="34" fill="var(--cream)">€</text></g></g>' +
    "</svg>";
  }

  function budgetCard(b) {
    var rows = b.items.map(function (it, i) {
      return '<label class="try-row"><span class="try-ico">' + ic(it.icon, "") + '</span><span class="try-name">' + esc(it.label) + "<small>" + esc(it.kind) + '</small></span><span class="try-amt">' + money(it.amount) +
        '</span><input type="checkbox" class="try-check" data-item="' + i + '"' + (it.checked ? " checked" : "") + '><span class="try-box" aria-hidden="true"></span></label>';
    }).join("");
    return '<div class="try-block"><div class="try-intro">' + label(b.label, "is-coral") +
      '<h2 id="age-h-try" tabindex="-1">' + esc(b.title) + "</h2><p>" + esc(b.text) + '</p><button type="button" class="btn btn-primary" data-try-start>' + esc(b.cta) + " " + icon("arrow") + "</button></div>" +
      '<div class="try-card" data-budget><div class="try-list" role="group" aria-label="Kies je uitgaven">' + rows + "</div>" +
      '<div class="try-sum"><h3>Jouw overzicht</h3><dl><div class="try-line"><dt>Gepland:</dt><dd data-planned></dd></div><div class="try-line try-left"><dt data-left-label></dt><dd data-left></dd></div></dl>' +
      '<p class="try-msg" role="status" aria-live="polite"></p><button type="button" class="try-reset">Opnieuw beginnen</button></div></div></div>';
  }

  function renderAge(age) {
    var phase = phaseForAge(age);
    var p = ageProfile(age);
    var next = age < AGES.max ? age + 1 : null;
    var done = p.status === "klaar";
    var options = "";
    for (var a = AGES.min; a <= AGES.max; a++) options += '<option value="' + a + '"' + (a === age ? " selected" : "") + ">" + a + " jaar</option>";

    var changes = (p.changes || []).map(didYouKnowCard);
    var sits = p.situations || [];
    var featured = sits.filter(function (s) { return s.featured; })[0];
    var mains = sits.filter(function (s) { return s.main; }).sort(function (x, y) { return x.main - y.main; });
    var rest = sits.filter(function (s) { return !s.featured && !s.main; });
    var faq = p.faq || [];
    var prep = p.prepare || [];

    var hero = '<section class="age-hero on-navy"><div class="wrap">' +
      '<div class="age-topbar">' + breadcrumb([["Levenskompas", "#/levenskompas/" + phase.key], [ageLabel(age)]]) +
        '<form class="age-pick" id="agePick"><label for="agePickSelect">Andere leeftijd?</label><select id="agePickSelect">' + options + '</select><button type="submit" class="age-pick-go">Bekijk</button></form></div>' +
      '<div class="age-hero-grid"><div class="age-hero-text">' + label("Levenskompas") +
      '<h1 class="age-title" tabindex="-1"><span class="l1">' + age + ' jaar.</span><span class="l2">Wat mag je nu allemaal<span class="q">?</span></span></h1>' +
      '<p class="age-intro">Zelf iets kopen, naar de middelbare school of alleen met de trein? Ontdek hoe het werkt.</p>' +
      '<form class="age-search" id="ageSearchForm" role="search"><label class="visually-hidden" for="ageSearchInput">Wat wil jij weten?</label>' +
        '<div class="age-search-field">' + icon("search") + '<input id="ageSearchInput" type="search" autocomplete="off" spellcheck="false" placeholder="Wat wil jij weten?" aria-controls="ageSearchResults">' +
        '<button type="submit" class="age-search-go" aria-label="Zoeken">' + icon("arrow") + "</button></div>" +
        '<div class="age-suggest"><span>Zoek bijvoorbeeld op:</span>' + ["Bijbaan", "Zakgeld", "School", "Sociale media"].map(function (w) { return '<button type="button" class="chip" data-suggest="' + w.toLowerCase() + '">' + w + "</button>"; }).join("") + "</div>" +
        '<p class="visually-hidden" id="ageSearchStatus" role="status" aria-live="polite"></p><div class="age-search-results" id="ageSearchResults"></div></form>' +
      (done ? "" : '<p class="age-notice">' + icon("open") + "<span>Deze pagina is in ontwikkeling. Onderwerpen zonder uitleg zijn nog niet af.</span></p>") +
      '</div><div class="age-hero-art">' + heroCollage() + "</div></div></div></section>";

    var dyk = '<section class="age-section age-dyk" aria-labelledby="age-h-dyk"><div class="wrap">' +
      '<div class="age-head"><div>' + label("Wist je dat?") + '<h2 id="age-h-dyk" tabindex="-1">Ontdek wat er verandert<br>als je ' + age + " wordt.</h2></div>" +
      (changes.length > 4 ? toggleButton("moreChanges", "Bekijk alle " + changes.length + " veranderingen", "age-pillbtn") : "") + "</div>" +
      (changes.length ? '<div class="dyk-grid">' + changes.slice(0, 4).join("") + "</div>" +
        (changes.length > 4 ? '<div class="dyk-grid age-more-list" id="moreChanges" hidden>' + changes.slice(4).join("") + "</div>" : "")
        : '<p class="age-empty">Wat er verandert op ' + age + " jaar, wordt nog uitgewerkt.</p>") +
    "</div></section>";

    var themes = '<section class="age-section age-themes" aria-labelledby="age-h-th"><div class="wrap">' +
      '<div class="age-head"><div>' + label("Thema’s") + '<h2 id="age-h-th" tabindex="-1">Wat wil jij ontdekken?</h2></div><p class="age-sub">Kies een thema en ontdek wat je wilt weten.</p></div>' +
      '<div class="th-grid">' + AGES.themes.map(function (d) { return themeCard(d, age); }).join("") + "</div></div></section>";

    var herken = '<section class="age-section age-herken" aria-labelledby="age-h-hk"><div class="wrap">' +
      '<div class="sit-top"><div class="sit-intro">' + label("Situaties") + '<h2 id="age-h-hk" tabindex="-1">Herken jij dit?</h2><p>Situaties die veel ' + age + "-jarigen tegenkomen.</p></div>" +
      (featured ? '<div class="sit-art">' + schoolScene() + '</div><div class="sit-featured"><div><h3>' + esc(featured.title) + ".</h3><p>" + esc(featured.question || "") + '</p><div class="sit-sub">' + situationLinks(featured) +
        '</div></div><a class="sit-round" href="#/onderwerpen/' + featured.links[0].topic + '" aria-label="' + esc(featured.title + ": " + featured.links[0].label) + '">' + icon("arrow") + "</a></div>" : "") + "</div>" +
      (mains.length ? '<ul class="sit-row">' + mains.map(function (s) {
        return '<li><a href="#/onderwerpen/' + s.links[0].topic + '">' + ic(ILL_IC[s.ill] || "clip", "sit-ic") + "<span>" + esc(s.row || s.title) + "</span>" + icon("arrow") + "</a></li>";
      }).join("") + "</ul>" : "") +
      (rest.length ? '<ul class="sit-more age-more-list" id="moreSituations" hidden>' + rest.map(function (s) {
        return "<li>" + ic(ILL_IC[s.ill] || "clip", "sit-ic") + '<div><strong>' + esc(s.title) + '</strong><div class="sit-sub">' + situationLinks(s) + "</div></div></li>";
      }).join("") + "</ul>" + toggleButton("moreSituations", "Bekijk alle situaties", "age-textbtn") : "") +
    "</div></section>";

    var tryIt = p.budget ? '<section class="age-section age-try" aria-labelledby="age-h-try"><div class="wrap">' + budgetCard(p.budget) + "</div></section>" : "";

    var bottom = '<section class="age-section age-bottom"><div class="wrap age-bottom-grid">' +
      '<div class="faq-col" aria-labelledby="age-h-faq"><h2 class="age-label faq-label" id="age-h-faq" tabindex="-1">Goede vraag!</h2>' +
        (faq.length ? '<ul class="faq-list">' + faq.slice(0, 4).map(faqRow).join("") + "</ul>" +
          (faq.length > 4 ? '<ul class="faq-list age-more-list" id="moreFaq" hidden>' + faq.slice(4).map(faqRow).join("") + "</ul>" + toggleButton("moreFaq", "Meer vragen", "age-textbtn") : "")
          : '<p class="age-empty">Vragen volgen.</p>') + "</div>" +
      '<div class="side-col">' +
        (next ? '<div class="bijna-card"><div class="bijna-step" aria-hidden="true"><span class="bijna-from">' + age + '</span><svg viewBox="0 0 40 20"><path d="M2 10h32M26 3l9 7-9 7" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="bijna-to">' + next + "</span></div>" +
          '<div class="bijna-text"><h2 id="age-h-bijna" tabindex="-1">Bijna ' + next + " jaar?</h2><p>Kijk alvast wat er straks verandert.</p>" +
          "</div>" +
          '<a class="sit-round" href="#/leeftijd/' + next + '" aria-label="Bekijk de pagina voor ' + next + ' jaar">' + icon("arrow") + "</a></div>" +
          (prep.length ? '<p class="bijna-links">Lees alvast: ' + prep.map(function (c) { return '<a href="#/onderwerpen/' + c.topic + '">' + esc(topics[c.topic].title) + "</a>"; }).join(" · ") + "</p>" : "") : "") +
        '<a class="ouders-card" href="#/leeftijd/' + age + '/ouders">' + ic("parents", "ouders-ic") + '<span><strong>Voor ouders en verzorgers</strong><small>Informatie, tips en handige uitleg.</small></span>' + icon("chevron") + "</a>" +
      "</div></div></section>";

    return hero + dyk + themes + herken + tryIt + bottom;
  }

  function faqRow(f) {
    return '<li><a href="#/onderwerpen/' + f.topic + '"><span>' + esc(f.q) + "</span>" + icon("chevron") + "</a></li>";
  }

  // Overzicht van alle onderwerpen in één thema, voor één leeftijd.
  function renderAgeTheme(age, def) {
    var ids = (ageProfile(age).themes || {})[def.id] || [];
    var tiles = ids.map(function (id) {
      return '<a class="tt-tile" href="#/onderwerpen/' + id + '"><span class="tt-title">' + esc(topics[id].title) + "</span>" + statusBadge(topics[id]) + icon("chevron") + "</a>";
    }).join("");
    var others = AGES.themes.filter(function (d) { return d.id !== def.id; }).map(function (d) {
      return '<a class="chip" href="#/leeftijd/' + age + "/thema/" + d.id + '">' + esc(d.title) + "</a>";
    }).join("");
    return '<section class="age-hero age-hero-small on-navy"><div class="wrap">' + breadcrumb([["Levenskompas", "#/levenskompas/" + phaseForAge(age).key], [ageLabel(age), "#/leeftijd/" + age], [def.title]]) +
      label(age + " jaar · Thema") + '<h1 class="age-title" tabindex="-1"><span class="l1">' + esc(def.title) + '</span></h1><p class="age-intro">' + esc(def.lead) + "</p></div></section>" +
    '<section class="age-section"><div class="wrap">' +
      '<div class="age-head"><div>' + label("Onderwerpen") + '<h2 id="age-h-tt" tabindex="-1">Alle onderwerpen bij ' + esc(def.title.toLowerCase()) + "</h2></div></div>" +
      (ids.length ? '<div class="tt-grid">' + tiles + "</div>" : '<p class="age-empty">De onderwerpen voor dit thema worden nog uitgewerkt.</p>') +
      '<p class="age-sub age-note">Onderwerpen met het label ‘In ontwikkeling’ hebben nog geen uitleg.</p>' +
      '<div class="tt-other"><h3>Andere thema’s</h3><div class="chips">' + others + "</div></div>" +
      '<a class="text-link age-back" href="#/leeftijd/' + age + '">' + icon("arrow-left") + " Terug naar " + age + " jaar</a>" +
    "</div></section>";
  }

  function renderAgeParents(age) {
    var items = (ageProfile(age).parents || []).map(function (id) {
      return '<a class="tt-tile" href="#/onderwerpen/' + id + '"><span class="tt-title">' + esc(topics[id].title) + "</span>" + statusBadge(topics[id]) + icon("chevron") + "</a>";
    });
    return '<section class="age-hero age-hero-small on-navy"><div class="wrap">' + breadcrumb([["Levenskompas", "#/levenskompas/" + phaseForAge(age).key], [ageLabel(age), "#/leeftijd/" + age], ["Voor ouders"]]) +
      label("Voor ouders en verzorgers") + '<h1 class="age-title" tabindex="-1"><span class="l1">Ouder van een ' + age + '-jarige</span></h1>' +
      '<p class="age-intro">Informatie voor ouders, voogden en verzorgers: wie mag wat beslissen en waar kun je je kind bij helpen? Leeftijdsgrenzen zijn een richtlijn.</p></div></section>' +
    '<section class="age-section"><div class="wrap">' +
      '<div class="age-head"><div>' + label("Onderwerpen") + '<h2 id="age-h-op" tabindex="-1">Onderwerpen voor ouders</h2></div></div>' +
      (items.length ? '<div class="tt-grid">' + items.join("") + "</div>" : '<p class="age-empty">De ouderinformatie voor ' + age + " jaar wordt nog uitgewerkt.</p>") +
      '<p class="age-sub age-note">Onderwerpen met het label ‘In ontwikkeling’ hebben nog geen uitleg.</p>' +
      '<a class="text-link age-back" href="#/leeftijd/' + age + '">' + icon("arrow-left") + " Terug naar de pagina voor jongeren van " + age + " jaar</a>" +
    "</div></section>";
  }

  // Knoppen, uitklaplijsten, zoekveld, leeftijdskeuze en maandbegroting van een leeftijdspagina.
  function bindAge(age) {
    var scope = ageView;
    scope.querySelectorAll("[data-more]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var list = document.getElementById(btn.getAttribute("data-more"));
        var open = list.hidden;
        list.hidden = !open;
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.firstChild.textContent = btn.getAttribute(open ? "data-open" : "data-closed");
        btn.classList.toggle("is-open", open);
      });
    });
    var pick = document.getElementById("agePick");
    if (pick) pick.addEventListener("submit", function (e) {
      e.preventDefault();
      location.hash = "#/leeftijd/" + document.getElementById("agePickSelect").value;
    });
    var input = document.getElementById("ageSearchInput");
    var results = document.getElementById("ageSearchResults");
    var status = document.getElementById("ageSearchStatus");
    if (input) {
      var allowed = ageTopicIds(age);
      var allow = function (entry) { return entry.kind === 0 && allowed[entry.topic.id]; };
      var run = function () { renderSearch(input.value, results, status, allow); };
      input.addEventListener("input", run);
      input.addEventListener("keydown", function (e) {
        var first = results.querySelector(".result");
        if (e.key === "ArrowDown" && first) { e.preventDefault(); first.focus(); }
        if (e.key === "Escape" && input.value) { e.preventDefault(); input.value = ""; run(); }
      });
      results.addEventListener("keydown", function (e) {
        var items = Array.prototype.slice.call(results.querySelectorAll(".result"));
        var i = items.indexOf(document.activeElement);
        if (i < 0) return;
        if (e.key === "ArrowDown" && items[i + 1]) { e.preventDefault(); items[i + 1].focus(); }
        if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || input).focus(); }
        if (e.key === "Escape") { e.preventDefault(); input.focus(); }
      });
      document.getElementById("ageSearchForm").addEventListener("submit", function (e) {
        e.preventDefault();
        var first = results.querySelector(".result");
        if (first) location.hash = first.getAttribute("href");
        else { run(); }
      });
      scope.querySelectorAll("[data-suggest]").forEach(function (b) {
        b.addEventListener("click", function () { input.value = b.getAttribute("data-suggest"); run(); input.focus(); });
      });
    }
    var b = ageProfile(age).budget;
    var card = scope.querySelector("[data-budget]");
    if (b && card) {
      var checks = card.querySelectorAll(".try-check");
      var planned = card.querySelector("[data-planned]");
      var left = card.querySelector("[data-left]");
      var leftLabel = card.querySelector("[data-left-label]");
      var msg = card.querySelector(".try-msg");
      var box = card.querySelector(".try-left");
      var update = function () {
        var sum = 0, rec = 0;
        checks.forEach(function (c, i) {
          if (c.checked) { sum += b.items[i].amount; if (b.items[i].recurring) rec += b.items[i].amount; }
        });
        var over = b.income.amount - sum;
        var short = over < -0.001;
        planned.textContent = money(Math.round(sum * 100) / 100);
        left.textContent = (short ? "− " : "") + money(Math.abs(Math.round(over * 100) / 100));
        leftLabel.textContent = short ? "Tekort:" : "Over:";
        box.classList.toggle("is-short", short);
        msg.textContent = short ? b.over : (rec ? b.recurring.replace("{amount}", money(rec)) : "");
      };
      checks.forEach(function (c) { c.addEventListener("change", update); });
      card.querySelector(".try-reset").addEventListener("click", function () {
        checks.forEach(function (c, i) { c.checked = !!b.items[i].checked; });
        update(); checks[0].focus();
      });
      var start = scope.querySelector("[data-try-start]");
      if (start) start.addEventListener("click", function () {
        card.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "center" });
        checks[0].focus({ preventScroll: true });
      });
      update();
    }
  }

  /* ---------- Voor ouders ---------- */

  var parentPhaseIndex = 0;

  function renderParents() {
    var phase = parentPhases[parentPhaseIndex];
    var tabs = parentPhases.map(function (item, i) {
      return '<button type="button" class="parent-phase-tab' + (i === parentPhaseIndex ? " is-active" : "") +
        '" data-parent-phase="' + i + '" aria-selected="' + (i === parentPhaseIndex ? "true" : "false") + '">' +
        esc(item.age) + "</button>";
    }).join("");

    return '<section class="page-head on-navy parents-head">' +
      '<div class="wrap">' +
        '<nav class="breadcrumb" aria-label="Kruimelpad"><a href="#/">RegelRoute</a><span aria-hidden="true">/</span><span aria-current="page">Voor ouders</span></nav>' +
        '<p class="kicker">Voor ouders en verzorgers</p>' +
        '<h1 class="display" tabindex="-1">Samen op weg naar zelfstandigheid.</h1>' +
        '<p class="lead">Je kind wordt steeds zelfstandiger. Maar wat moet je kind eigenlijk weten en regelen? RegelRoute helpt je overzicht te houden, belangrijke onderwerpen te begrijpen en je kind stap voor stap te begeleiden.</p>' +
        '<div class="meta"><span>Leeftijdsgrenzen zijn een richtlijn</span><span>Zonder accounts of persoonsgegevens</span></div>' +
      "</div>" +
    "</section>" +
    '<section class="page-body on-navy torn-top parents-body"><div class="wrap">' +
      '<div class="parents-intro"><p class="kicker">Samen kiezen</p><h2>In welke levensfase zit jouw kind?</h2><p class="sub">Elke jongere ontwikkelt zich in een eigen tempo. Kies de fase die nu het beste past, of kijk gerust vooruit.</p></div>' +
      '<div class="parent-phase-tabs" role="tablist" aria-label="Kies een levensfase">' + tabs + "</div>" +
      '<div class="parent-phase-panel" role="tabpanel" aria-live="polite">' +
        '<div class="parent-phase-heading"><span class="parent-phase-number">0' + (parentPhaseIndex + 1) + '</span><div><p class="parent-age">' + esc(phase.age) + '</p><h3>' + esc(phase.title) + "</h3></div></div>" +
        '<div class="parent-phase-grid">' +
          '<div><h4>Belangrijke onderwerpen</h4><div class="parent-topics">' + phase.topics.map(function (id) { return '<a href="#/onderwerpen/' + id + '" class="chip">' + esc(topics[id].title) + "</a>"; }).join("") + "</div></div>" +
          '<div><h4>Wat leert en regelt je kind?</h4><p>' + esc(phase.learning) + "</p></div>" +
          "<div><h4>Praktische tips</h4><ul class='parent-list'>" + phase.tips.map(function (tip) { return "<li>" + esc(tip) + "</li>"; }).join("") + "</ul></div>" +
          "<div><h4>Vragen voor een gesprek</h4><ul class='parent-list parent-questions'>" + phase.questions.map(function (question) { return "<li>" + esc(question) + "</li>"; }).join("") + "</ul></div>" +
        "</div>" +
      "</div>" +
      '<p class="parents-note"><svg aria-hidden="true"><use href="#i-open"/></svg> Zie leeftijden als een kompas, niet als vaste regels. Een onderwerp kan eerder of later relevant worden.</p>' +
    "</div></section>";
  }

  function bindParentPhaseTabs() {
    document.querySelectorAll(".parent-phase-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        parentPhaseIndex = Number(tab.getAttribute("data-parent-phase"));
        pageViewParents.innerHTML = renderParents();
        bindParentPhaseTabs();
      });
    });
  }

  /* ---------- Levenskompas ---------- */

  var activePhase = 0;
  var compassSwapTimer = null;
  var compassStage = document.getElementById("compassStage");
  var compassCollage = document.getElementById("compassCollage");
  var compassTabs = document.getElementById("compassTabs");

  compassTabs.innerHTML = phases.map(function (phase, i) {
    return '<button type="button" class="compass-tab" data-phase="' + i + '" data-number="' + pad(i + 1) + '" aria-pressed="false">' +
      '<span class="visually-hidden">Levensfase </span>' + phase.key.replace("-", "–") + '<span class="visually-hidden"> jaar</span></button>';
  }).join("");
  var tabButtons = compassTabs.querySelectorAll(".compass-tab");

  // Alle collages vooraf laden, zodat wisselen nooit op het netwerk wacht.
  phases.forEach(function (phase) {
    var img = new Image();
    img.src = phase.image;
    if (img.decode) img.decode().catch(function () {});
  });

  function fillCompass() {
    var phase = phases[activePhase];
    document.getElementById("compassAge").textContent = phase.age;
    document.getElementById("compassTitle").textContent = phase.title;
    document.getElementById("compassDescription").textContent = phase.description;
    compassCollage.src = phase.image;
    compassCollage.alt = phase.alt;
    document.getElementById("compassTopics").innerHTML = phase.topics.map(function (id) {
      var topic = topics[id];
      return '<a class="compass-topic" href="#/onderwerpen/' + id + '"><span>' + esc(topic.title) + "</span>" + statusBadge(topic) + "</a>";
    }).join("");
    document.getElementById("compassAges").innerHTML = '<p class="compass-list-title">Kies een leeftijd</p><div class="age-links">' +
      phase.ages.map(function (a) {
        return '<a class="age-link" href="#/leeftijd/' + a + '"><strong>' + a + ' jaar</strong><span>Bekijk de leeftijdspagina</span>' + icon("arrow") + "</a>";
      }).join("") + "</div>";
    document.getElementById("compassSituations").innerHTML = phase.situations.map(function (id) {
      return '<a class="chip" href="#/situaties/' + id + '">Situatie: ' + esc(situationById[id].title) + "</a>";
    }).join("");
    tabButtons.forEach(function (tab, i) {
      tab.classList.toggle("is-active", i === activePhase);
      tab.setAttribute("aria-pressed", i === activePhase ? "true" : "false");
    });
  }

  function showPhase(index, direction) {
    activePhase = (index + phases.length) % phases.length;
    history.replaceState(null, "", "#/levenskompas/" + phases[activePhase].key);

    if (!direction || reduceMotion.matches) {
      fillCompass();
      return;
    }

    window.clearTimeout(compassSwapTimer);
    compassCollage.style.setProperty("--slide-dir", direction);
    compassCollage.classList.remove("is-entering");
    compassStage.classList.add("is-changing");
    compassCollage.classList.add("is-changing");
    compassSwapTimer = window.setTimeout(function () {
      fillCompass();
      // Zonder transitie naar de andere kant springen, dan inschuiven.
      compassCollage.classList.remove("is-changing");
      compassCollage.classList.add("is-entering");
      void compassCollage.offsetWidth;
      compassCollage.classList.remove("is-entering");
      compassStage.classList.remove("is-changing");
    }, 150);
  }

  tabButtons.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var index = Number(tab.getAttribute("data-phase"));
      if (index !== activePhase) showPhase(index, index > activePhase ? 1 : -1);
    });
  });
  document.getElementById("compassPrevious").addEventListener("click", function () { showPhase(activePhase - 1, -1); });
  document.getElementById("compassNext").addEventListener("click", function () { showPhase(activePhase + 1, 1); });

  document.addEventListener("keydown", function (e) {
    if (currentView !== "view-compass" || e.altKey || e.metaKey || e.ctrlKey) return;
    var tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key === "ArrowLeft") { e.preventDefault(); showPhase(activePhase - 1, -1); }
    if (e.key === "ArrowRight") { e.preventDefault(); showPhase(activePhase + 1, 1); }
  });

  /* ---------- Router ---------- */

  var SECTIONS = ["ontdek", "zo-werkt-het", "themas", "bronnen", "voor-scholen"];

  // Oude adressen blijven werken.
  var ALIASES = [
    [/^top$/, ""],
    [/^leeftijd$/, "levenskompas"],
    // Oude levensfasen (12-14, 15-17, 18-20, 21-24) verwijzen naar de nieuwe groep met dezelfde beginleeftijd.
    [/^(?:levenskompas|leeftijd|situaties)\/12-14$/, "levenskompas/12-13"],
    [/^(?:levenskompas|leeftijd|situaties)\/15-17$/, "levenskompas/14-15"],
    [/^(?:levenskompas|leeftijd|situaties)\/18-20$/, "levenskompas/18-19"],
    [/^(?:levenskompas|leeftijd|situaties)\/21-24$/, "levenskompas/20-21"],
    [/^leeftijd\/(\d\d-\d\d)$/, "levenskompas/$1"],
    [/^situaties\/(\d\d-\d\d)$/, "levenskompas/$1"],
    [/^programma$/, ""],
    [/^programma\/bijbaan$/, "situaties/eerste-bijbaan"],
    [/^programma\/bijbaan\/loonstrook$/, "onderwerpen/loonstrook"],
    [/^programma\/bijbaan\/contract$/, "onderwerpen/arbeidscontract"],
    [/^programma\/bijbaan\/vragen$/, "onderwerpen/vragen-werkgever"],
    [/^programma\/achttien$/, "situaties/bijna-18"],
    [/^programma\/studeren$/, "situaties/studeren"],
    [/^programma\/opmezelf$/, "situaties/op-kamers"]
  ];

  var VIEW_IDS = ["view-home", "view-compass", "view-page", "view-age", "view-parents", "view-edu"];
  var currentView = null;
  var pageViewParents = document.getElementById("view-parents");
  var ageView = document.getElementById("view-age");

  function currentPath() {
    return decodeURIComponent(location.hash.replace(/^#\/?/, "")).replace(/\/+$/, "");
  }

  function resolveAlias(path) {
    for (var i = 0; i < ALIASES.length; i++) {
      if (ALIASES[i][0].test(path)) {
        var target = path.replace(ALIASES[i][0], ALIASES[i][1]);
        history.replaceState(null, "", "#/" + target);
        return target;
      }
    }
    return path;
  }

  function parseRoute(path) {
    var parts = path.split("/");
    if (path === "") return { view: "view-home" };
    if (SECTIONS.indexOf(path) > -1) return { view: "view-home", section: path };
    if (parts[0] === "levenskompas" && parts.length <= 2) return { view: "view-compass", phase: parts[1] };
    if (parts.length === 2 && parts[0] === "themas" && themeById[parts[1]]) return { view: "view-page", kind: "theme", item: themeById[parts[1]], nav: "themas" };
    if (parts.length === 2 && parts[0] === "situaties" && situationById[parts[1]]) return { view: "view-page", kind: "situation", item: situationById[parts[1]] };
    if (parts.length === 2 && parts[0] === "onderwerpen" && topics[parts[1]]) return { view: "view-page", kind: "topic", item: topics[parts[1]], nav: "themas" };
    if (parts[0] === "leeftijd" && /^\d\d$/.test(parts[1] || "") && Number(parts[1]) >= AGES.min && Number(parts[1]) <= AGES.max) {
      var ageNr = Number(parts[1]);
      if (parts.length === 2) return { view: "view-age", age: ageNr };
      if (parts.length === 3 && parts[2] === "ouders") return { view: "view-age", age: ageNr, parents: true };
      if (parts.length === 4 && parts[2] === "thema" && themeDefById[parts[3]]) return { view: "view-age", age: ageNr, theme: themeDefById[parts[3]] };
    }
    if (path === "voor-ouders") return { view: "view-parents", nav: "voor-ouders" };
    if (path === "onderwijs") return { view: "view-edu", nav: "voor-scholen" };
    return null;
  }

  function showView(id) {
    var changed = currentView !== id;
    VIEW_IDS.forEach(function (viewId) {
      document.getElementById(viewId).hidden = viewId !== id;
    });
    var el = document.getElementById(id);
    if (changed && currentView !== null && !reduceMotion.matches) {
      el.classList.remove("is-entering");
      void el.offsetWidth;
      el.classList.add("is-entering");
    }
    currentView = id;
    document.title = el.getAttribute("data-title") || "RegelRoute";
  }

  function focusHeading(el) {
    if (!el) return;
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }

  // CSS zet scroll-behavior op smooth; bij een directe sprong schakelen we dat even uit.
  function jump(fn) {
    var root = document.documentElement;
    root.style.scrollBehavior = "auto";
    fn();
    root.style.scrollBehavior = "";
  }

  function scrollToSection(id, smooth) {
    var section = document.getElementById(id);
    if (!section) return;
    if (smooth && !reduceMotion.matches) section.scrollIntoView({ behavior: "smooth", block: "start" });
    else jump(function () { section.scrollIntoView({ block: "start" }); });
  }

  function render(moveFocus, sameViewSmooth) {
    var path = resolveAlias(currentPath());
    var route = parseRoute(path);
    if (!route) {
      history.replaceState(null, "", "#/");
      route = { view: "view-home" };
    }
    var previousView = currentView;

    closeMenu();

    if (route.view === "view-page") renderPage(route.kind, route.item);
    if (route.view === "view-age") {
      ageView.innerHTML = route.parents ? renderAgeParents(route.age) : route.theme ? renderAgeTheme(route.age, route.theme) : renderAge(route.age);
      ageView.setAttribute("data-title", (route.parents ? "Ouders van een " + route.age + "-jarige" : route.theme ? route.theme.title + " op " + route.age + " jaar" : route.age + " jaar") + " | RegelRoute");
      bindAge(route.age);
    }
    if (route.view === "view-parents") {
      pageViewParents.innerHTML = renderParents();
      bindParentPhaseTabs();
    }
    if (route.view === "view-compass") {
      var key = route.phase && phaseByKey[route.phase] ? route.phase : null;
      activePhase = key ? phases.indexOf(phaseByKey[key]) : activePhase;
      if (!key) history.replaceState(null, "", "#/levenskompas/" + phases[activePhase].key);
      fillCompass();
    }

    showView(route.view);
    setNavCurrent(route.section || route.nav || null);

    if (route.view === "view-home") {
      var stayed = previousView === "view-home";
      if (route.section) {
        // Na een weergavewissel eerst laten opbouwen, dan pas scrollen.
        if (stayed) scrollToSection(route.section, true);
        else requestAnimationFrame(function () { scrollToSection(route.section, false); });
        if (moveFocus) focusHeading(document.querySelector("#" + route.section + " h2"));
      } else {
        if (stayed && sameViewSmooth && !reduceMotion.matches) window.scrollTo({ top: 0, behavior: "smooth" });
        else jump(function () { window.scrollTo(0, 0); });
        if (moveFocus && !stayed) focusHeading(document.getElementById("hero-title"));
      }
    } else {
      jump(function () { window.scrollTo(0, 0); });
      if (moveFocus) focusHeading(document.querySelector("#" + route.view + " h1"));
    }
  }

  window.addEventListener("hashchange", function () { render(true, true); });

  // Klik op een link naar de huidige hash: geen hashchange, dus zelf afhandelen.
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest('a[href^="#/"]');
    if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var target = link.getAttribute("href").replace(/^#\/?/, "");
    if (target === currentPath()) {
      e.preventDefault();
      render(true, true);
    }
  });

  /* ---------- Navigatie ---------- */

  var header = document.getElementById("siteHeader");
  var menuToggle = document.getElementById("menuToggle");
  var navList = document.getElementById("navList");
  var navLinks = navList.querySelectorAll(".nav-link");

  function setNavCurrent(section) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("data-section") === section) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  function closeMenu() {
    navList.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", function () {
    var open = !navList.classList.contains("is-open");
    navList.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) navLinks[0].focus();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navList.classList.contains("is-open")) {
      closeMenu();
      menuToggle.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (navList.classList.contains("is-open") && !header.contains(e.target)) closeMenu();
  });

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    });
  }, { passive: true });

  // Op de homepage het navigatie-item van de zichtbare sectie markeren.
  if (hasObserver) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      if (currentView !== "view-home") return;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setNavCurrent(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    SECTIONS.forEach(function (id) { sectionObserver.observe(document.getElementById(id)); });
    // Terug in de hero: geen navigatie-item actief.
    new IntersectionObserver(function (entries) {
      if (currentView === "view-home" && entries[0].isIntersecting) setNavCurrent(null);
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(document.querySelector(".hero"));
  }

  /* ---------- Zoeken ---------- */

  var searchInput = document.getElementById("searchInput");
  var searchClear = document.getElementById("searchClear");
  var searchStatus = document.getElementById("searchStatus");
  var searchResults = document.getElementById("searchResults");
  var SUGGESTIONS = ["Zorgtoeslag", "Loonstrook", "Huurcontract", "DigiD", "Studiefinanciering", "Pensioen"];

  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  }

  var searchIndex = []
    .concat(Object.keys(topics).map(function (id) {
      var t = topics[id];
      var where = t.themes.length ? themeById[t.themes[0]].title : t.situations.length ? situationById[t.situations[0]].title : t.age + " jaar";
      return { kind: 0, type: "Onderwerp · " + where, title: t.title, href: "#/onderwerpen/" + id, topic: t, terms: t.keywords.map(norm) };
    }))
    .concat(situations.map(function (s) {
      return { kind: 1, type: "Situatie", title: s.title, href: "#/situaties/" + s.id, terms: [norm(s.lead)] };
    }))
    .concat(themes.map(function (t) {
      return { kind: 2, type: "Thema", title: t.title, href: "#/themas/" + t.id, terms: [norm(t.lead)] };
    }))
    .concat(phases.reduce(function (list, p) { return list.concat(p.ages); }, []).map(function (a) {
      return { kind: 3, type: "Leeftijd", title: a + " jaar", href: "#/leeftijd/" + a, terms: [norm("leeftijd " + a)] };
    }));
  // Lidwoorden tellen niet mee: "huur" vindt ook "Een huurcontract" als eerste.
  searchIndex.forEach(function (entry) { entry.normTitle = norm(entry.title).replace(/^(een|je|de|het) /, ""); });

  function scoreEntry(entry, q, tokens) {
    var title = entry.normTitle;
    if (title === q) return 120;
    if (title.indexOf(q) === 0) return 100;
    if ((" " + title).indexOf(" " + q) > -1) return 85;
    if (title.indexOf(q) > -1) return 70;
    for (var i = 0; i < entry.terms.length; i++) {
      var term = entry.terms[i];
      if (term === q) return 65;
      if (entry.kind === 0 && term.indexOf(q) === 0) return 55;
      if (entry.kind === 0 && q.length > 3 && term.indexOf(q) > -1) return 40;
    }
    // Meerdere woorden: elk woord moet ergens voorkomen.
    if (tokens.length > 1) {
      var haystack = title + " " + entry.terms.join(" ");
      if (tokens.every(function (tok) { return haystack.indexOf(tok) > -1; })) return 30;
    }
    if (entry.kind > 0 && q.length > 3 && entry.terms[0].indexOf(q) > -1) return 15;
    return 0;
  }

  function highlight(title, raw) {
    var i = title.toLowerCase().indexOf(raw.toLowerCase().trim());
    if (!raw.trim() || i < 0) return esc(title);
    var len = raw.trim().length;
    return esc(title.slice(0, i)) + "<mark>" + esc(title.slice(i, i + len)) + "</mark>" + esc(title.slice(i + len));
  }

  function renderSearch(raw, resultsEl, statusEl, allow) {
    var q = norm(raw);

    if (q.length < 2) {
      resultsEl.innerHTML = "";
      if (statusEl) statusEl.textContent = q.length ? "Typ nog een letter…" : "";
      return;
    }

    var tokens = q.split(" ");
    var hits = searchIndex
      .map(function (entry) { return { entry: entry, score: scoreEntry(entry, q, tokens) }; })
      .filter(function (hit) { return hit.score > 0 && (!allow || allow(hit.entry)); })
      .sort(function (a, b) { return b.score - a.score || a.entry.kind - b.entry.kind; })
      .slice(0, 8);

    if (!hits.length) {
      resultsEl.innerHTML = "";
      if (statusEl) statusEl.textContent = "Geen resultaten voor “" + raw.trim() + "”.";
      return;
    }

    var devCount = hits.filter(function (h) { return h.entry.topic && h.entry.topic.status === "dev"; }).length;
    if (statusEl) statusEl.textContent = hits.length + (hits.length === 1 ? " resultaat." : " resultaten.") +
      (devCount ? " Onderwerpen met ‘In ontwikkeling’ kennen we al, maar de les is nog niet beschikbaar." : "");

    resultsEl.innerHTML = hits.map(function (hit) {
      var e = hit.entry;
      return '<a class="result" href="' + e.href + '">' +
        '<span class="result-type">' + esc(e.type) + "</span>" +
        '<span class="result-title">' + highlight(e.title, raw) + "</span>" +
        (e.topic ? statusBadge(e.topic) : "") +
        "</a>";
    }).join("");
  }

  function runSearch() {
    searchClear.hidden = !searchInput.value;
    renderSearch(searchInput.value, searchResults, searchStatus);
  }

  searchInput.addEventListener("input", runSearch);

  searchInput.addEventListener("keydown", function (e) {
    var first = searchResults.querySelector(".result");
    if (e.key === "Enter" && first) { e.preventDefault(); location.hash = first.getAttribute("href"); }
    if (e.key === "ArrowDown" && first) { e.preventDefault(); first.focus(); }
    if (e.key === "Escape" && searchInput.value) { e.preventDefault(); searchInput.value = ""; runSearch(); }
  });

  searchResults.addEventListener("keydown", function (e) {
    var items = Array.prototype.slice.call(searchResults.querySelectorAll(".result"));
    var i = items.indexOf(document.activeElement);
    if (i < 0) return;
    if (e.key === "ArrowDown" && items[i + 1]) { e.preventDefault(); items[i + 1].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); (items[i - 1] || searchInput).focus(); }
  });

  searchClear.addEventListener("click", function () {
    searchInput.value = "";
    runSearch();
    searchInput.focus();
  });

  var navSearchInput = document.getElementById("navSearchInput");
  var navSearchResults = document.getElementById("navSearchResults");
  var navSearchClear = document.getElementById("navSearchClear");
  var navSearchForm = document.getElementById("navSearchForm");

  function closeNavSearch() {
    navSearchResults.innerHTML = "";
    navSearchInput.setAttribute("aria-expanded", "false");
  }

  navSearchInput.addEventListener("input", function () {
    navSearchClear.hidden = !navSearchInput.value;
    renderSearch(navSearchInput.value, navSearchResults, null);
    navSearchInput.setAttribute("aria-expanded", navSearchResults.children.length ? "true" : "false");
  });

  navSearchInput.addEventListener("keydown", function (e) {
    var first = navSearchResults.querySelector(".result");
    if (e.key === "Enter" && first) {
      e.preventDefault();
      location.hash = first.getAttribute("href");
      closeNavSearch();
    }
    if (e.key === "Escape") {
      navSearchInput.value = "";
      navSearchClear.hidden = true;
      closeNavSearch();
    }
  });

  navSearchClear.addEventListener("click", function () {
    navSearchInput.value = "";
    navSearchClear.hidden = true;
    closeNavSearch();
    navSearchInput.focus();
  });

  navSearchForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var first = navSearchResults.querySelector(".result");
    if (first) location.hash = first.getAttribute("href");
  });

  var suggest = document.getElementById("searchSuggest");
  SUGGESTIONS.forEach(function (word) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = word;
    b.addEventListener("click", function () {
      searchInput.value = word;
      runSearch();
      searchInput.focus();
    });
    suggest.appendChild(b);
  });

  /* ---------- Oefening: loonstrook ---------- */

  var exerciseOptions = lessonLoonstrook.querySelectorAll(".exercise-option");
  var exerciseFeedback = document.getElementById("exerciseFeedback");
  var exerciseRetry = document.getElementById("exerciseRetry");

  function resetExercise() {
    exerciseOptions.forEach(function (opt) {
      opt.disabled = false;
      opt.classList.remove("is-correct", "is-incorrect");
    });
    exerciseFeedback.textContent = "";
    exerciseRetry.hidden = true;
  }

  exerciseOptions.forEach(function (opt) {
    opt.addEventListener("click", function () {
      exerciseOptions.forEach(function (o) { o.disabled = true; });
      var correct = opt.getAttribute("data-answer") === "netto";
      opt.classList.add(correct ? "is-correct" : "is-incorrect");
      if (!correct) lessonLoonstrook.querySelector('[data-answer="netto"]').classList.add("is-correct");
      exerciseFeedback.textContent = correct
        ? "Goed! “Netto loon” is het bedrag dat je daadwerkelijk ontvangt."
        : "Niet helemaal. Het gemarkeerde label is “Netto loon”.";
      exerciseRetry.hidden = false;
      exerciseRetry.focus();
    });
  });

  exerciseRetry.addEventListener("click", function () {
    resetExercise();
    exerciseOptions[0].focus();
  });

  /* ---------- Scroll-reveal ---------- */

  function setupReveal() {
    var items = document.querySelectorAll(".reveal");
    if (reduceMotion.matches || !hasObserver) {
      items.forEach(function (item) { item.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (item) { observer.observe(item); });
  }

  /* ---------- Start ---------- */

  renderHome();
  setupReveal();
  render(false, false);
})();
