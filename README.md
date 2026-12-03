# skoranne.github.io

Research site of Sandeep Koranne. Plain HTML, CSS and JavaScript served by GitHub Pages; no build step.

| File | Content |
|---|---|
| `index.html` | page text: introduction, research background, positions, contact |
| `data/publications.js` | papers, theses and books, one object each |
| `data/projects.js` | projects, one object each |
| `papers/` | PDFs linked from the publication list |
| `assets/img/` | pictures for papers and project cards (`image:` in the data files) |
| `css/site.css`, `js/site.js` | style and the list rendering; colors follow juliaxls.ai, dark by default, light by the toggle |

## Add a paper

1. Put the PDF in `papers/`, e.g. `papers/2026-floorplan-recall.pdf` (optional).
2. In `data/publications.js` add an object to `window.PUBLICATIONS` (order does not matter, the page sorts by year):

```js
{
  title:    "Title of the paper",
  authors:  "S. Koranne, A. Coauthor",
  venue:    "Conference or journal, volume, pages",
  year:     2026,
  type:     "preprint",                       // journal | conference | poster | preprint | thesis
  topics:   ["eda"],                          // keys of TOPICS at the top of the file
  pdf:      "papers/2026-floorplan-recall.pdf",
  link:     "https://arxiv.org/abs/....",     // DOI, arXiv or publisher page
  code:     "https://github.com/skoranne/...",
  abstract: "One paragraph.",
  featured: true                              // also shown in the "New papers" box at the top
},
```

A featured entry may also carry an introduction for the "New papers" box: `intro: ["Paragraph.", ...]`,
`highlights: [["Heading", "Text."], ...]`, `outro: "Closing sentence."`, `tags: [...]` (text in backticks is set
in monospace), and any entry an `image: "assets/img/name.png"` with `imageAlt`.

Only `title`, `authors`, `venue` and `year` are required. Remove `featured` when the paper is no longer new;
the "New papers" box disappears when no entry has it. A new topic is one more line in `window.TOPICS`.

Projects work the same way in `data/projects.js` (`status: "archive"` puts one under "Earlier software").

## Preview

```bash
python3 -m http.server 8000
```

then open http://localhost:8000/. Opening `index.html` from the file system works too.
