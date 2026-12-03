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
    var cur = root.getAttribute("data-theme") || "dark";
    var next = cur === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---- publications ---- */
  var TYPE_LABEL = { journal: "Journal", conference: "", poster: "Poster", preprint: "Preprint", thesis: "Thesis", book: "Book" };

  /* Text with `code` spans. */
  function rich(tag, cls, text) {
    var n = el(tag, cls ? { "class": cls } : null);
    String(text).split("`").forEach(function (part, i) {
      if (part) n.appendChild(i % 2 ? el("code", { text: part }) : document.createTextNode(part));
    });
    return n;
  }
  function pubIntro(p) {
    var box = el("div", { "class": "pub-intro" });
    (p.intro || []).forEach(function (t) { box.appendChild(rich("p", null, t)); });
    if (p.highlights) {
      box.appendChild(el("ul", { "class": "highlights" }, p.highlights.map(function (h) {
        return el("li", null, [rich("strong", null, h[0]), rich("span", null, h[1])]);
      })));
    }
    if (p.outro) box.appendChild(rich("p", "outro", p.outro));
    if (p.tags) box.appendChild(el("ul", { "class": "tags" }, p.tags.map(function (t) { return el("li", { text: t }); })));
    return box;
  }

  function pubItem(p, full) {
    var links = el("div", { "class": "pub-links" });
    var label = TYPE_LABEL[p.type];
    if (label) links.appendChild(el("span", { "class": "badge", text: label }));
    if (p.pdf) links.appendChild(link("PDF", p.pdf));
    if (p.page) links.appendChild(link("Story", p.page));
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
    if (full && (p.intro || p.highlights)) item.appendChild(pubIntro(p));
    else if (full && p.tags) item.appendChild(el("ul", { "class": "tags" }, p.tags.map(function (t) { return el("li", { text: t }); })));
    if (p.image) {
      item.appendChild(el("figure", { "class": "pub-figure" }, [el("img", { src: p.image, alt: p.imageAlt || "", loading: "lazy" })]));
    }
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
    featured.forEach(function (p) { fl.appendChild(pubItem(p, true)); });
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
    var body = [
      el("h3", { text: p.name }),
      el("p", { "class": "tagline", text: p.tagline }),
      el("p", { "class": "text", text: p.text }),
      tags,
      (p.links || []).length ? links : null
    ];
    var img = p.image ? el("a", { "class": "card-image", href: (p.links && p.links[0] && p.links[0].url) || p.image, rel: "noopener" },
      [el("img", { src: p.image, alt: p.imageAlt || "", loading: "lazy" })]) : null;
    if (lead && img) return el("article", { "class": "card lead has-image" }, [el("div", { "class": "body" }, body), img]);
    return el("article", { "class": "card" + (lead ? " lead" : "") }, img ? [img].concat(body) : body);
  }
  var active = document.getElementById("project-list");
  var archive = document.getElementById("archive-list");
  var first = true;
  var np = document.getElementById("n-projects");
  if (np) np.textContent = PROJECTS.filter(function (p) { return p.status !== "archive"; }).length;
  PROJECTS.forEach(function (p) {
    if (p.status === "archive") archive.appendChild(projectCard(p, false));
    else { active.appendChild(projectCard(p, first)); first = false; }
  });
})();
