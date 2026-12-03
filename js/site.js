/* Renders data/publications.js and data/projects.js into the page. No dependencies. */
(function () {
  "use strict";

  var TOPICS = window.TOPICS || {};
  var PUBS = (window.PUBLICATIONS || []).slice();
  var BOOKS = window.BOOKS || [];
  var PROJECTS = window.PROJECTS || [];

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (attrs[k] !== undefined && attrs[k] !== null) n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function link(label, url) {
    var a = el("a", { href: url, text: label });
    if (/^https?:/.test(url)) a.setAttribute("rel", "noopener");
    return a;
  }

  /* ---- theme ---- */
  var root = document.documentElement;
  document.getElementById("theme").addEventListener("click", function () {
    var cur = root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---- publications ---- */
  var TYPE_LABEL = { journal: "Journal", conference: "", poster: "Poster", preprint: "Preprint", thesis: "Thesis", book: "Book" };

  function pubItem(p) {
    var links = el("div", { "class": "pub-links" });
    var label = TYPE_LABEL[p.type];
    if (label) links.appendChild(el("span", { "class": "badge", text: label }));
    if (p.pdf) links.appendChild(link("PDF", p.pdf));
    if (p.link) links.appendChild(link(/arxiv/i.test(p.link) ? "arXiv" : /doi\.org/i.test(p.link) ? "DOI" : "Link", p.link));
    if (p.code) links.appendChild(link("Code", p.code));
    if (p.slides) links.appendChild(link("Slides", p.slides));

    var meta = el("div", { "class": "pub-meta" }, [
      document.createTextNode(p.authors + ". "),
      el("span", { "class": "venue", text: p.venue }),
      document.createTextNode(", " + p.year + ".")
    ]);
    var item = el("li", { "class": "pub" }, [
      el("div", { "class": "pub-title", text: p.title }),
      meta,
      links.childNodes.length ? links : null
    ]);
    if (p.abstract) {
      item.appendChild(el("details", null, [
        el("summary", { text: "Abstract" }),
        el("p", { text: p.abstract })
      ]));
    }
    return item;
  }

  PUBS.sort(function (a, b) { return b.year - a.year; });

  var featured = PUBS.filter(function (p) { return p.featured; });
  if (featured.length) {
    var fl = document.getElementById("featured-list");
    featured.forEach(function (p) { fl.appendChild(pubItem(p)); });
    document.getElementById("new-papers").hidden = false;
  }

  var bl = document.getElementById("book-list");
  BOOKS.forEach(function (b) { bl.appendChild(pubItem(b)); });

  var state = { topic: "", q: "" };
  var listEl = document.getElementById("pub-list");
  var countEl = document.getElementById("pub-count");

  function renderPubs() {
    var q = state.q.trim().toLowerCase();
    var shown = PUBS.filter(function (p) {
      if (state.topic && (p.topics || []).indexOf(state.topic) < 0) return false;
      if (!q) return true;
      return (p.title + " " + p.authors + " " + p.venue + " " + p.year).toLowerCase().indexOf(q) >= 0;
    });
    listEl.textContent = "";
    var group = null, year = null;
    shown.forEach(function (p) {
      if (p.year !== year) {
        year = p.year;
        group = el("ol", { "class": "pubs" });
        listEl.appendChild(el("div", { "class": "year-group" }, [el("h4", { text: String(year) }), group]));
      }
      group.appendChild(pubItem(p));
    });
    if (!shown.length) listEl.appendChild(el("p", { "class": "empty", text: "No publication matches." }));
    countEl.textContent = shown.length === PUBS.length
      ? PUBS.length + " entries"
      : shown.length + " of " + PUBS.length + " entries";
  }

  var chipsEl = document.getElementById("pub-topics");
  function chip(key, label) {
    var b = el("button", { type: "button", "class": "chip", "aria-pressed": key === state.topic ? "true" : "false", text: label });
    b.addEventListener("click", function () {
      state.topic = key;
      Array.prototype.forEach.call(chipsEl.children, function (c) { c.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      renderPubs();
    });
    return b;
  }
  chipsEl.appendChild(chip("", "All"));
  Object.keys(TOPICS).forEach(function (k) {
    if (PUBS.some(function (p) { return (p.topics || []).indexOf(k) >= 0; })) chipsEl.appendChild(chip(k, TOPICS[k]));
  });
  document.getElementById("pub-search").addEventListener("input", function (e) { state.q = e.target.value; renderPubs(); });
  renderPubs();

  /* ---- projects ---- */
  function projectCard(p, lead) {
    var tags = el("ul", { "class": "tags" }, (p.tags || []).map(function (t) { return el("li", { text: t }); }));
    var links = el("div", { "class": "card-links" }, (p.links || []).map(function (l) { return link(l.label, l.url); }));
    return el("article", { "class": "card" + (lead ? " lead" : "") }, [
      el("h3", { text: p.name }),
      el("p", { "class": "tagline", text: p.tagline }),
      el("p", { "class": "text", text: p.text }),
      tags,
      (p.links || []).length ? links : null
    ]);
  }
  var active = document.getElementById("project-list");
  var archive = document.getElementById("archive-list");
  var first = true;
  PROJECTS.forEach(function (p) {
    if (p.status === "archive") archive.appendChild(projectCard(p, false));
    else { active.appendChild(projectCard(p, first)); first = false; }
  });
})();
