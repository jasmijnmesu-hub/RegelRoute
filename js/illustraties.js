/* RegelRoute — lijniconen voor de leeftijdspagina's, als SVG-symbolen (#ic-naam).
   Eén lijnstijl in marineblauw (currentColor) met een koraal accent. Wordt één keer in de pagina gezet. */
(function () {
  "use strict";
  var C = 'stroke="var(--coral)"';
  function sym(id, body) {
    return '<symbol id="ic-' + id + '" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + body + "</g></symbol>";
  }
  var list = [
    sym("clip", '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M12 9v6M9 12h6" ' + C + "/>"),
    sym("steth", '<path d="M6 3v5a4 4 0 008 0V3M5 3h2M13 3h2"/><path d="M10 12v3a5 5 0 0010 0v-1.5"/><circle cx="20" cy="11.5" r="2" ' + C + "/>"),
    sym("train", '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/><circle cx="9" cy="14" r=".9" ' + C + '/><circle cx="15" cy="14" r=".9" ' + C + "/>"),
    sym("lock", '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/><circle cx="12" cy="16" r="1.4" ' + C + "/>"),
    sym("cap", '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/><path d="M22 9v6" ' + C + "/>"),
    sym("coins", '<ellipse cx="10" cy="6.5" rx="6" ry="2.5"/><path d="M4 6.5v4c0 1.400 2.700 2.500 6 2.500M4 10.500v4c0 1.400 2.700 2.500 6 2.500"/><circle cx="17" cy="16" r="4" ' + C + "/>"),
    sym("brief", '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/><rect x="11" y="12" width="2" height="3" ' + C + "/>"),
    sym("heart", '<path d="M12 20s-7.500-4.500-7.500-10A4.300 4.300 0 0112 7.500 4.300 4.300 0 0119.500 10C19.500 15.500 12 20 12 20z"/><path d="M7 11h3l1.500-3 2 6 1.500-3H17" ' + C + "/>"),
    sym("scales", '<path d="M12 4v16M6 20h12M4 7h16"/><path d="M4 7l-2 6a3 3 0 006 0zM20 7l-2 6a3 3 0 006 0z"/><circle cx="12" cy="4" r="1" ' + C + "/>"),
    sym("house", '<path d="M3 11l9-8 9 8M5 10v10h14V10"/><path d="M10 20v-6h4v6" ' + C + "/>"),
    sym("phone", '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2" ' + C + "/>"),
    sym("game", '<rect x="2" y="8" width="20" height="10" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="15" cy="12" r=".9" ' + C + '/><circle cx="18" cy="14" r=".9" ' + C + "/>"),
    sym("people", '<circle cx="9" cy="8" r="3"/><path d="M3 20c.5-4 3-6 6-6s5.500 2 6 6"/><circle cx="17" cy="9" r="2.500" ' + C + '/><path d="M15.500 14c3 0 4.500 1.500 5.500 5" ' + C + "/>"),
    sym("piggy", '<ellipse cx="12" cy="13" rx="8" ry="6"/><path d="M17 7.500l2-2.500M8 18v2.500M16 18v2.500"/><path d="M10 8.500h4" ' + C + '/><circle cx="16" cy="12" r=".6"/>'),
    sym("play", '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" ' + C + "/>"),
    sym("shirt", '<path d="M8 3L3 7l3 3 2-1v11h8V9l2 1 3-3-5-4a4 4 0 01-8 0z"/>'),
    sym("parents", '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="10" r="2.200" ' + C + '/><path d="M2.500 19c.5-3.200 2.700-5 5.500-5s5 1.800 5.500 5"/><path d="M14.500 15.200c.7-.3 1.400-.4 2-.4 2 0 3.600 1.200 4 4" ' + C + "/>")
  ];
  var el = document.createElement("div");
  el.innerHTML = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">' + list.join("") + "</svg>";
  document.body.insertBefore(el.firstChild, document.body.firstChild);
})();
