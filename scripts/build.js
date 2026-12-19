#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const RESEARCH = path.join(ROOT, "research");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const SYNTHESES = [
  "contestant-path-today",
  "category-frequency-seasons-1-42",
  "buzzer-timing",
  "wagering-strategy",
  "jeopardy-studies",
  "study-canon",
  "memory-methods",
  "training-plan",
];

const SOURCES = [
  "anytime-test-jbuzz-2020",
  "anytime-test-page",
  "bahrick-1993",
  "bahrick-phelps-1987",
  "balota-2006",
  "buzzer-how-it-works-2017",
  "buzzer-season-2-rule-2020",
  "carpenter-delosh-2005",
  "cepeda-2006",
  "cepeda-2008",
  "cepeda-2009",
  "clue-dataset-v42",
  "contestant-faqs",
  "control-room-clue-lifecycle-2025",
  "cull-2000",
  "dunlosky-2013",
  "ferrucci-deepqa-2010",
  "holzhauer-profile-2019",
  "holzhauer-tracker",
  "inside-jeopardy-e3-transcript",
  "j-archive-season-1",
  "j-archive-season-1-missing",
  "j-archive-season-2",
  "j-archive-season-42",
  "j-archive-season-list",
  "j-archive-show-1",
  "j-archive-show-193",
  "j-archive-show-261",
  "j-archive-show-6086",
  "j-archive-show-6087",
  "j-archive-show-9615",
  "jeoparday-page",
  "jetter-walker-2016",
  "kang-2014",
  "karpicke-roediger-2007",
  "karpicke-roediger-2008",
  "karpicke-roediger-2008-som",
  "karpicke-roediger-2010",
  "landauer-bjork-1978",
  "logan-balota-2008",
  "metrick-1995-abstract",
  "pashler-2005",
  "roediger-karpicke-2006",
  "season-43-press-kit",
  "securing-victory-jeopardy-2011",
  "seven-things-on-the-set-2019",
  "storm-bjork-storm-2010",
  "tesauro-watson-strategies-2013",
  "this-is-jeopardy-ep17",
];

const ENTITIES = ["j-archive", "james-holzhauer", "jeopardy"];

const CONCEPTS = [
  "buzzer-lockout",
  "category-frequency",
  "contestant-path",
  "final-jeopardy-wagers",
  "practice-testing",
];

const MODULES = [
  {
    slug: "contestant-path-today",
    number: "01",
    title: "Contestant path today",
    brief: "Anytime Test, random audition invitation, two-part video audition, and a pool of up to 24 months.",
  },
  {
    slug: "category-frequency-seasons-1-42",
    number: "02",
    title: "Category frequency, seasons 1–42",
    brief: "Clue-row and board-appearance counts from the opened v42 file, air dates 1984-09-10 through 2026-07-24.",
  },
  {
    slug: "buzzer-timing",
    number: "03",
    title: "Buzzer timing",
    brief: "Ring in after the clue is read. An early press locks that contestant out for a quarter of a second.",
  },
  {
    slug: "wagering-strategy",
    number: "04",
    title: "Wagering strategy",
    brief: "Shut-out bet, two-thirds bet, Daily Double bounds, and the published contestant money totals.",
  },
  {
    slug: "jeopardy-studies",
    number: "05",
    title: "Jeopardy studies",
    brief: "Ferrucci et al. 2010, Jetter and Walker 2016, Tesauro et al. 2013, and the Metrick 1995 abstract.",
  },
  {
    slug: "study-canon",
    number: "06",
    title: "Study canon",
    brief: "High-yield subjects from exact-title counts, with Final Jeopardy called out separately.",
  },
  {
    slug: "memory-methods",
    number: "07",
    title: "Memory methods",
    brief: "Practice testing and distributed practice, with the opened experiments that agree or disagree.",
  },
  {
    slug: "training-plan",
    number: "08",
    title: "Training plan",
    brief: "Eight weeks from the kept findings in questions 2 through 7. No invented hour quota or passing score.",
  },
];

function wikiPath(kind, slug) {
  return path.join(RESEARCH, "wiki", kind, slug + ".md");
}

function buildAllowlist() {
  const entries = [
    {
      id: "research-brief",
      slug: "research-brief",
      type: "brief",
      file: path.join(RESEARCH, "research-brief.md"),
      rel: "research/research-brief.md",
    },
    {
      id: "wiki-index",
      slug: "wiki-index",
      type: "index",
      file: path.join(RESEARCH, "wiki", "index.md"),
      rel: "research/wiki/index.md",
    },
  ];

  for (const slug of SYNTHESES) {
    entries.push({
      id: slug,
      slug,
      type: "synthesis",
      file: wikiPath("syntheses", slug),
      rel: "research/wiki/syntheses/" + slug + ".md",
    });
  }
  for (const slug of SOURCES) {
    entries.push({
      id: slug,
      slug,
      type: "source",
      file: wikiPath("sources", slug),
      rel: "research/wiki/sources/" + slug + ".md",
    });
  }
  for (const slug of ENTITIES) {
    entries.push({
      id: slug,
      slug,
      type: "entity",
      file: wikiPath("entities", slug),
      rel: "research/wiki/entities/" + slug + ".md",
    });
  }
  for (const slug of CONCEPTS) {
    entries.push({
      id: slug,
      slug,
      type: "concept",
      file: wikiPath("concepts", slug),
      rel: "research/wiki/concepts/" + slug + ".md",
    });
  }
  return entries;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugifyHeading(text) {
  return String(text)
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || "section";
}

function stripMarkdown(md) {
  return String(md)
    .replace(/\[\[([^\]]+)\]\]/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\|/g, " ")
    .replace(/[-:]{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function firstHeading(md) {
  const match = String(md).match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "";
}

function readableText(md, titles) {
  return stripMarkdown(
    String(md).replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
      return label || (titles && titles[slug.trim()]) || slug.trim();
    })
  );
}

function firstParagraph(md, titles) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const buf = [];
  let seenHeading = false;
  let skippingMeta = true;
  for (const line of lines) {
    if (!seenHeading) {
      if (/^#\s+/.test(line)) seenHeading = true;
      continue;
    }
    if (skippingMeta) {
      if (!line.trim() || /^\s*[-*+]\s+/.test(line) || /^#{2,6}\s+/.test(line)) {
        continue;
      }
      skippingMeta = false;
    }
    if (!line.trim()) {
      if (buf.length) break;
      continue;
    }
    if (/^#{1,6}\s+/.test(line) || /^\|/.test(line) || /^\s*[-*+]\s+/.test(line)) break;
    buf.push(line.trim());
  }
  return readableText(buf.join(" "), titles).slice(0, 280);
}

function parseIndexStatus(indexMd) {
  const status = {};
  const re = /\[\[([^\]]+)\]\]\.\s+(KEEP|CONTESTED|DROP|SUPERSEDED)\b/g;
  let match;
  while ((match = re.exec(indexMd))) {
    status[match[1]] = match[2];
  }
  return status;
}

function renderInline(text, ctx) {
  const placeholders = [];
  function hold(html) {
    const token = "@@HOLD" + placeholders.length + "@@";
    placeholders.push(html);
    return token;
  }

  let out = String(text);

  out = out.replace(/`([^`]+)`/g, (_, code) => hold("<code>" + escapeHtml(code) + "</code>"));

  out = out.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
    const clean = slug.trim();
    const title = (ctx.titles && ctx.titles[clean]) || label || clean;
    const known = ctx.slugs && ctx.slugs.has(clean);
    const cls = known ? "wiki-link" : "wiki-link missing";
    return hold(
      '<a class="' +
        cls +
        '" href="#/wiki/' +
        encodeURIComponent(clean) +
        '">' +
        escapeHtml(label || title) +
        "</a>"
    );
  });

  out = out.replace(/https?:\/\/[^\s)<>"']+/g, (url) => {
    const trimmed = url.replace(/[.,;:]+$/, "");
    const trailing = url.slice(trimmed.length);
    return (
      hold(
        '<a class="ext-link" href="' +
          escapeHtml(trimmed) +
          '" rel="noopener noreferrer">' +
          escapeHtml(trimmed) +
          "</a>"
      ) + trailing
    );
  });

  out = escapeHtml(out);
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[^\w])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");

  out = out.replace(/\b(KEEP|CONTESTED|DROP|SUPERSEDED)\b/g, (word) => {
    return '<span class="status status-' + word.toLowerCase() + '">' + word + "</span>";
  });

  out = out.replace(/@@HOLD(\d+)@@/g, (_, n) => placeholders[Number(n)]);
  return out;
}

function isTableSeparator(line) {
  return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
}

function splitTableRow(line) {
  let row = line.trim();
  if (row.startsWith("|")) row = row.slice(1);
  if (row.endsWith("|")) row = row.slice(0, -1);
  return row.split("|").map((cell) => cell.trim());
}

function tableAlignments(separator) {
  return splitTableRow(separator).map((cell) => {
    const left = cell.startsWith(":");
    const right = cell.endsWith(":");
    if (left && right) return "center";
    if (right) return "right";
    if (left) return "left";
    return "";
  });
}

function renderMarkdown(md, ctx) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const headings = [];
  let i = 0;

  function peek(offset) {
    return lines[i + (offset || 0)];
  }

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i += 1;
      continue;
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      const raw = heading[2].trim();
      const idBase = slugifyHeading(raw);
      let id = idBase;
      let n = 2;
      while (headings.some((h) => h.id === id)) {
        id = idBase + "-" + n;
        n += 1;
      }
      headings.push({ level, id, text: stripMarkdown(raw) });
      html.push(
        "<h" +
          level +
          ' id="' +
          id +
          '">' +
          renderInline(raw, ctx) +
          "</h" +
          level +
          ">"
      );
      i += 1;
      continue;
    }

    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) {
      html.push("<hr>");
      i += 1;
      continue;
    }

    if (line.trim().startsWith(">")) {
      const quote = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].replace(/^\s*>\s?/, ""));
        i += 1;
      }
      html.push("<blockquote><p>" + renderInline(quote.join(" "), ctx) + "</p></blockquote>");
      continue;
    }

    if (line.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1])) {
      const headers = splitTableRow(line);
      const aligns = tableAlignments(lines[i + 1]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) {
        rows.push(splitTableRow(lines[i]));
        i += 1;
      }
      let table = '<div class="table-wrap"><table><thead><tr>';
      headers.forEach((cell, idx) => {
        const align = aligns[idx] ? ' style="text-align:' + aligns[idx] + '"' : "";
        table += "<th" + align + ">" + renderInline(cell, ctx) + "</th>";
      });
      table += "</tr></thead><tbody>";
      for (const row of rows) {
        table += "<tr>";
        headers.forEach((_, idx) => {
          const align = aligns[idx] ? ' style="text-align:' + aligns[idx] + '"' : "";
          table += "<td" + align + ">" + renderInline(row[idx] || "", ctx) + "</td>";
        });
        table += "</tr>";
      }
      table += "</tbody></table></div>";
      html.push(table);
      continue;
    }

    const ul = /^\s*[-*+]\s+(.+)$/.exec(line);
    const ol = /^\s*\d+\.\s+(.+)$/.exec(line);
    if (ul || ol) {
      const ordered = Boolean(ol);
      const tag = ordered ? "ol" : "ul";
      const items = [];
      while (i < lines.length) {
        const current = lines[i];
        const item = ordered
          ? /^\s*\d+\.\s+(.+)$/.exec(current)
          : /^\s*[-*+]\s+(.+)$/.exec(current);
        if (!item) break;
        items.push("<li>" + renderInline(item[1], ctx) + "</li>");
        i += 1;
      }
      html.push("<" + tag + ">" + items.join("") + "</" + tag + ">");
      continue;
    }

    const para = [line.trim()];
    i += 1;
    while (i < lines.length && lines[i].trim()) {
      const next = lines[i];
      if (
        /^(#{1,6})\s+/.test(next) ||
        /^\s*[-*+]\s+/.test(next) ||
        /^\s*\d+\.\s+/.test(next) ||
        next.trim().startsWith(">") ||
        (next.includes("|") && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
      ) {
        break;
      }
      para.push(next.trim());
      i += 1;
    }
    html.push("<p>" + renderInline(para.join(" "), ctx) + "</p>");
  }

  return { html: html.join("\n"), headings };
}

function extractTrainingWeeks(md, titles) {
  const weeks = [];
  const re = /^Week\s+(\d+)\.\s+(.+)$/gm;
  let match;
  while ((match = re.exec(md))) {
    const text = match[2]
      .trim()
      .replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
        return label || (titles && titles[slug.trim()]) || slug.trim();
      })
      .replace(/`([^`]+)`/g, "$1");
    weeks.push({
      week: Number(match[1]),
      text,
    });
  }
  return weeks;
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function writeFile(dest, contents) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, contents);
}

function rimraf(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function collectWikiLinks(md) {
  const links = [];
  const re = /\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g;
  let match;
  while ((match = re.exec(md))) {
    links.push(match[1].trim());
  }
  return links;
}

function verifyOutput(catalog) {
  assert(fs.existsSync(path.join(OUT, "index.html")), "_site/index.html is missing");
  assert(fs.existsSync(path.join(OUT, ".nojekyll")), "_site/.nojekyll is missing");
  assert(fs.existsSync(path.join(OUT, "assets", "css", "site.css")), "site.css is missing");
  assert(fs.existsSync(path.join(OUT, "assets", "js", "app.js")), "app.js is missing");
  assert(fs.existsSync(path.join(OUT, "data", "catalog.json")), "catalog.json is missing");

  const indexHtml = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
  assert(indexHtml.includes('href="./assets/css/site.css"'), "CSS path must be relative ./");
  assert(indexHtml.includes('src="./assets/js/app.js"'), "JS path must be relative ./");
  assert(!/href="\/assets/.test(indexHtml), "absolute /assets CSS path is not allowed");
  assert(!/src="\/assets/.test(indexHtml), "absolute /assets JS path is not allowed");

  const counts = catalog.counts;
  assert(counts.syntheses === 8, "expected 8 syntheses, got " + counts.syntheses);
  assert(counts.sources === 49, "expected 49 sources, got " + counts.sources);
  assert(counts.entities === 3, "expected 3 entities, got " + counts.entities);
  assert(counts.concepts === 5, "expected 5 concepts, got " + counts.concepts);
  assert(catalog.pages.length === 67, "expected 67 compiled pages, got " + catalog.pages.length);
  assert(catalog.trainingWeeks.length === 8, "expected 8 training weeks");

  const slugs = new Set(catalog.pages.map((p) => p.slug));
  for (const page of catalog.pages) {
    assert(page.html && page.html.length > 0, "empty HTML for " + page.slug);
    for (const link of page.links) {
      assert(slugs.has(link), "unresolved wiki link [[" + link + "]] on " + page.slug);
    }
  }
}

function main() {
  const allowlist = buildAllowlist();
  assert(SOURCES.length === 49, "source allowlist must contain 49 files");
  assert(SYNTHESES.length === 8, "synthesis allowlist must contain 8 files");
  assert(ENTITIES.length === 3, "entity allowlist must contain 3 files");
  assert(CONCEPTS.length === 5, "concept allowlist must contain 5 files");

  for (const entry of allowlist) {
    assert(fs.existsSync(entry.file), "allowlisted file missing: " + entry.rel);
  }

  const rawPages = allowlist.map((entry) => {
    const markdown = fs.readFileSync(entry.file, "utf8");
    return Object.assign({}, entry, { markdown });
  });

  const titles = {};
  const slugs = new Set();
  for (const page of rawPages) {
    titles[page.slug] = firstHeading(page.markdown) || page.slug;
    slugs.add(page.slug);
  }

  const indexPage = rawPages.find((p) => p.slug === "wiki-index");
  const statuses = parseIndexStatus(indexPage.markdown);
  const ctx = { titles, slugs };

  const pages = rawPages.map((page) => {
    const rendered = renderMarkdown(page.markdown, ctx);
    return {
      slug: page.slug,
      type: page.type,
      title: titles[page.slug],
      status: statuses[page.slug] || "",
      sourcePath: page.rel,
      excerpt: firstParagraph(page.markdown, titles),
      html: rendered.html,
      headings: rendered.headings,
      text: readableText(page.markdown, titles),
      links: collectWikiLinks(page.markdown),
    };
  });

  const trainingMd = rawPages.find((p) => p.slug === "training-plan").markdown;
  const wagerMd = rawPages.find((p) => p.slug === "final-jeopardy-wagers").markdown;
  const trainingWeeks = extractTrainingWeeks(trainingMd, titles);

  const catalog = {
    title: "Train for Jeopardy!",
    generatedFrom: "research/",
    counts: {
      syntheses: pages.filter((p) => p.type === "synthesis").length,
      sources: pages.filter((p) => p.type === "source").length,
      entities: pages.filter((p) => p.type === "entity").length,
      concepts: pages.filter((p) => p.type === "concept").length,
      brief: pages.filter((p) => p.type === "brief").length,
      index: pages.filter((p) => p.type === "index").length,
    },
    modules: MODULES,
    trainingWeeks,
    wagerNotes: {
      sourceSlug: "final-jeopardy-wagers",
      excerpt: firstParagraph(wagerMd),
    },
    pages,
  };

  rimraf(OUT);
  fs.mkdirSync(OUT, { recursive: true });
  writeFile(path.join(OUT, ".nojekyll"), "");

  copyFile(path.join(SITE_SRC, "index.html"), path.join(OUT, "index.html"));
  copyFile(path.join(SITE_SRC, "assets", "css", "site.css"), path.join(OUT, "assets", "css", "site.css"));
  copyFile(path.join(SITE_SRC, "assets", "js", "app.js"), path.join(OUT, "assets", "js", "app.js"));
  writeFile(path.join(OUT, "data", "catalog.json"), JSON.stringify(catalog));

  verifyOutput(catalog);

  const summary = [
    "Built _site/ from the research allowlist.",
    "Pages: " + pages.length,
    "Syntheses: " + catalog.counts.syntheses,
    "Sources: " + catalog.counts.sources,
    "Entities: " + catalog.counts.entities,
    "Concepts: " + catalog.counts.concepts,
    "Training weeks: " + trainingWeeks.length,
  ].join("\n");
  process.stdout.write(summary + "\n");
}

main();
