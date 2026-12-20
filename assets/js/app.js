(function () {
  "use strict";

  var state = {
    catalog: null,
    pagesBySlug: {},
    theme: "dark",
  };

  var TYPE_LABELS = {
    synthesis: "Syntheses",
    source: "Sources",
    entity: "Entities",
    concept: "Concepts",
    brief: "Brief",
    index: "Index",
  };

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseHash() {
    var raw = (location.hash || "#/").replace(/^#/, "");
    if (!raw || raw === "/") return { path: "/", params: new URLSearchParams() };
    var parts = raw.split("?");
    var path = parts[0] || "/";
    if (path.charAt(0) !== "/") path = "/" + path;
    return { path: path, params: new URLSearchParams(parts[1] || "") };
  }

  function setTheme(theme) {
    state.theme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    var btn = $("theme-toggle");
    btn.textContent = state.theme === "dark" ? "Light mode" : "Dark mode";
    btn.setAttribute("aria-pressed", state.theme === "light" ? "true" : "false");
    try {
      localStorage.setItem("jeopardy-theme", state.theme);
    } catch (err) {}
  }

  function initTheme() {
    var stored = null;
    try {
      stored = localStorage.getItem("jeopardy-theme");
    } catch (err) {}
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      return;
    }
    var prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    setTheme(prefersLight ? "light" : "dark");
  }

  function pageHref(slug) {
    if (slug === "research-brief") return "#/brief";
    if (slug === "wiki-index") return "#/index";
    return "#/wiki/" + encodeURIComponent(slug);
  }

  function statusBadge(status) {
    if (!status) return "";
    return '<span class="status status-' + escapeHtml(status.toLowerCase()) + '">' + escapeHtml(status) + "</span>";
  }

  function renderModuleNav() {
    var nav = $("module-nav");
    nav.innerHTML = state.catalog.modules
      .map(function (mod) {
        return (
          '<a href="#/wiki/' +
          encodeURIComponent(mod.slug) +
          '" data-module="' +
          escapeHtml(mod.slug) +
          '">' +
          escapeHtml(mod.number + " " + mod.title) +
          "</a>"
        );
      })
      .join("");
  }

  function highlightNav(route) {
    var path = route.path;
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      var key = link.getAttribute("data-nav");
      var active =
        (key === "home" && path === "/") ||
        (key === "modules" && path === "/modules") ||
        (key === "library" && (path === "/library" || path === "/search")) ||
        (key === "calculator" && path === "/calculator") ||
        (key === "checklist" && path === "/checklist") ||
        (key === "brief" && path === "/brief") ||
        (key === "index" && path === "/index");
      link.classList.toggle("active", active);
    });
    var currentSlug = path.indexOf("/wiki/") === 0 ? decodeURIComponent(path.slice(6)) : "";
    document.querySelectorAll("[data-module]").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-module") === currentSlug);
    });
  }

  function homeView() {
    var counts = state.catalog.counts;
    var modules = state.catalog.modules
      .map(function (mod) {
        var page = state.pagesBySlug[mod.slug];
        return (
          '<a class="module-card" href="#/wiki/' +
          encodeURIComponent(mod.slug) +
          '"><span class="num">' +
          escapeHtml(mod.number) +
          "</span><h3>" +
          escapeHtml(mod.title) +
          "</h3><p>" +
          escapeHtml(mod.brief) +
          "</p><p class=\"meta\">" +
          statusBadge(page && page.status) +
          "</p></a>"
        );
      })
      .join("");

    return (
      '<section class="hero">' +
      '<div class="hero-copy">' +
      '<p class="kicker">Study guide from the research wiki</p>' +
      "<h1>Train for Jeopardy!</h1>" +
      '<p class="lede">Eight training modules, forty-nine source notes, and the contestant, buzzer, wagering, and memory findings that survived the wiki’s evidence rules. Every figure on this site is taken from those pages.</p>' +
      '<p><a class="btn" href="#/modules">Open the eight modules</a> <a href="#/calculator">Final Jeopardy calculator</a> · <a href="#/checklist">Eight-week checklist</a></p>' +
      "</div>" +
      '<div class="panel"><p class="kicker">Compiled pages</p><div class="stat-grid">' +
      '<div class="stat"><strong>' + counts.syntheses + "</strong>Syntheses</div>" +
      '<div class="stat"><strong>' + counts.sources + "</strong>Sources</div>" +
      '<div class="stat"><strong>' + counts.entities + "</strong>Entities</div>" +
      '<div class="stat"><strong>' + counts.concepts + "</strong>Concepts</div>" +
      "</div>" +
      '<p class="note">The brief and wiki index are compiled too. KEEP and CONTESTED labels come from the wiki index.</p>' +
      "</div></section>" +
      '<section><p class="kicker">Core training modules</p><div class="module-grid">' +
      modules +
      "</div></section>"
    );
  }

  function modulesView() {
    return (
      '<section class="panel"><p class="kicker">Questions 1 through 8</p><h1>Training modules</h1>' +
      "<p>Each module is a synthesis page from the research wiki. Open a card to read the kept claims, contested points, and drops.</p></section>" +
      '<div class="module-grid" style="margin-top:1rem">' +
      state.catalog.modules
        .map(function (mod) {
          return (
            '<a class="module-card" href="#/wiki/' +
            encodeURIComponent(mod.slug) +
            '"><span class="num">' +
            escapeHtml(mod.number) +
            "</span><h3>" +
            escapeHtml(mod.title) +
            "</h3><p>" +
            escapeHtml(mod.brief) +
            "</p></a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function libraryView(route) {
    var type = route.params.get("type") || "all";
    var query = (route.params.get("q") || "").trim();
    var types = ["all", "synthesis", "source", "entity", "concept"];
    var chips = types
      .map(function (item) {
        var label = item === "all" ? "All" : TYPE_LABELS[item];
        var href = "#/library?type=" + encodeURIComponent(item) + (query ? "&q=" + encodeURIComponent(query) : "");
        return (
          '<a class="chip' +
          (type === item ? " active" : "") +
          '" href="' +
          href +
          '">' +
          escapeHtml(label) +
          "</a>"
        );
      })
      .join("");

    var pages = state.catalog.pages.filter(function (page) {
      if (page.type === "brief" || page.type === "index") return type === "all" && !query;
      if (type !== "all" && page.type !== type) return false;
      if (!query) return true;
      return matchesQuery(page, query);
    });

    if (query) {
      pages = pages
        .map(function (page) {
          return { page: page, score: scorePage(page, query) };
        })
        .sort(function (a, b) {
          return b.score - a.score || a.page.title.localeCompare(b.page.title);
        })
        .map(function (row) {
          return row.page;
        });
    } else {
      pages = pages.slice().sort(function (a, b) {
        return a.title.localeCompare(b.title);
      });
    }

    var cards = pages
      .map(function (page) {
        return (
          '<a class="card" href="' +
          pageHref(page.slug) +
          '"><p class="meta">' +
          escapeHtml(TYPE_LABELS[page.type] || page.type) +
          " " +
          statusBadge(page.status) +
          "</p><h3>" +
          escapeHtml(page.title) +
          "</h3><p>" +
          escapeHtml(page.excerpt || "") +
          "</p></a>"
        );
      })
      .join("");

    return (
      '<section class="panel"><p class="kicker">Research library</p><h1>' +
      (query ? "Search results" : "Browse the wiki") +
      "</h1><p>" +
      (query
        ? "Matches for “" + escapeHtml(query) + "” across titles and full page text."
        : "Filter by Syntheses, Sources, Entities, or Concepts.") +
      "</p></section>" +
      '<div class="toolbar">' +
      chips +
      "</div>" +
      (cards ? '<div class="card-grid">' + cards + "</div>" : '<p class="panel">No pages matched that filter.</p>')
    );
  }

  function matchesQuery(page, query) {
    return scorePage(page, query) > 0;
  }

  function scorePage(page, query) {
    var terms = query
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (!terms.length) return 0;
    var title = page.title.toLowerCase();
    var text = (page.text || "").toLowerCase();
    var slug = page.slug.toLowerCase();
    var score = 0;
    for (var i = 0; i < terms.length; i += 1) {
      var term = terms[i];
      if (title.indexOf(term) !== -1) score += 8;
      if (slug.indexOf(term) !== -1) score += 5;
      if (text.indexOf(term) !== -1) score += 2;
      else if (title.indexOf(term) === -1 && slug.indexOf(term) === -1) return 0;
    }
    return score;
  }

  function articleView(slug) {
    var page = state.pagesBySlug[slug];
    if (!page) {
      return '<section class="panel error"><h1>Page not found</h1><p>No compiled research page uses the slug <code>' + escapeHtml(slug) + "</code>.</p><p><a href=\"#/library\">Back to the library</a></p></section>";
    }
    var body = page.html.replace(/^<h1[^>]*>[\s\S]*?<\/h1>\s*/, "");
    var toc = "";
    var heads = (page.headings || []).filter(function (h) {
      return h.level === 2 || h.level === 3;
    });
    if (heads.length) {
      toc =
        '<nav class="toc" aria-label="On this page"><strong>On this page</strong><ol>' +
        heads
          .map(function (h) {
            return '<li><a href="#/wiki/' + encodeURIComponent(page.slug) + '" data-scroll="' + escapeHtml(h.id) + '">' + escapeHtml(h.text) + "</a></li>";
          })
          .join("") +
        "</ol></nav>";
    }
    return (
      '<article class="article">' +
      '<header class="article-head"><div><p class="kicker">' +
      escapeHtml(TYPE_LABELS[page.type] || page.type) +
      "</p><h1>" +
      escapeHtml(page.title) +
      "</h1><p class=\"meta\">" +
      "Compiled from " + escapeHtml(page.sourcePath) +
      " " +
      statusBadge(page.status) +
      "</p></div></header>" +
      toc +
      body +
      "</article>"
    );
  }

  function money(n) {
    var sign = n < 0 ? "-" : "";
    var abs = Math.abs(Math.trunc(n));
    return sign + "$" + abs.toLocaleString("en-US");
  }

  function clampWager(value, score) {
    if (!Number.isFinite(value)) return 0;
    return Math.max(0, Math.min(score, Math.trunc(value)));
  }

  function calculatorView() {
    return (
      '<section class="panel">' +
      '<p class="kicker">Final Jeopardy arithmetic</p>' +
      "<h1>Wagering calculator</h1>" +
      "<p>This calculator uses only the formulas kept on <a href=\"#/wiki/final-jeopardy-wagers\">Final Jeopardy wagers</a> and <a href=\"#/wiki/wagering-strategy\">Wagering strategy</a>. A is the leader, B is second, and C is third. The legal Final wager is from zero to the contestant’s current score. Players have 30 seconds after the clue.</p>" +
      '<form id="calc-form" class="calc-grid">' +
      '<label class="field">A, leader score<input name="a" type="number" min="0" step="1" value="10000"></label>' +
      '<label class="field">B, second score<input name="b" type="number" min="0" step="1" value="7000"></label>' +
      '<label class="field">C, third score<input name="c" type="number" min="0" step="1" value="4000"></label>' +
      "</form>" +
      '<p class="note">The default scores are the worked example on the opened Swedish manuscript: leader 10,000 and runner-up 7,000, smallest sole-victory bid 4,001. That example is a formula check, not a historical game. Third place is included so the score-lockout test can compare A with both opponents.</p>' +
      '<div id="calc-results"></div>' +
      "</section>"
    );
  }

  function renderCalculatorResults() {
    var form = $("calc-form");
    var box = $("calc-results");
    if (!form || !box) return;
    var A = Number(form.a.value);
    var B = Number(form.b.value);
    var C = Number(form.c.value);
    if (![A, B, C].every(function (n) { return Number.isFinite(n) && n >= 0 && Math.floor(n) === n; })) {
      box.innerHTML = '<p class="error">Enter whole-dollar scores of zero or more.</p>';
      return;
    }
    if (!(A >= B && B >= C)) {
      box.innerHTML = '<p class="error">Enter scores so that A is at least B, and B is at least C. The kept formulas name A as the leader and B as second.</p>';
      return;
    }

    var coverMin = 2 * B - A;
    var coverPlus = coverMin + 1;
    var lockout = A > 2 * B && A > 2 * C;
    var twoThirds = 3 * B >= 2 * A;
    var twoThirdsMax = 3 * B - 2 * A;
    var anti = 4 * B < 3 * A;
    var antiMax = 3 * A - 4 * B;
    var runaway = B > 0 && A >= 2 * B;

    var html = "";
    html += '<article class="result-card"><h3>Legal range</h3><p>Each contestant may wager from ' + money(0) + " to that contestant’s score. A may wager up to " + money(A) + ", B up to " + money(B) + ", and C up to " + money(C) + ". Source: Season 43 press kit, as compiled on the wager pages.</p></article>";

    html += '<article class="result-card"><h3>Score lockout</h3>';
    if (lockout) {
      html += "<p>A already has more than double both opponents. Tesauro et al. 2013 call this a lockout: the leader can bet zero and still win. This is a score state, not the quarter-second buzzer lockout.</p>";
    } else {
      html += "<p>A does not have more than double both opponents, so the score-lockout case does not apply.</p>";
    }
    html += "</article>";

    html += '<article class="result-card"><h3>Shut-out bet for A</h3>';
    html += "<p>The glossary formula is at least <span class=\"formula\">2B − A</span>, frequently <span class=\"formula\">2B − A + 1</span>.</p>";
    html += "<p>Here <span class=\"formula\">2B − A = " + coverMin + "</span> and <span class=\"formula\">2B − A + 1 = " + coverPlus + "</span>.</p>";
    if (coverPlus < 0) {
      html += "<p>Both values are below zero. A already covers B even with a zero wager if A is correct, which is the lockout or runaway side of the same arithmetic.</p>";
    } else if (coverPlus > A) {
      html += "<p>The plus-one cover is larger than A’s score, so A cannot make that wager. A correct response still would not put A at least twice B.</p>";
    } else {
      html += "<p>Clamped to the legal range, the cover wager is " + money(clampWager(Math.max(coverMin, 0), A)) + " and the frequent plus-one wager is " + money(clampWager(coverPlus, A)) + ".</p>";
      if (A === 10000 && B === 7000) {
        html += "<p>This matches the opened example: smallest sole-victory bid 4,001.</p>";
      }
    }
    html += "<p class=\"note\">A correct response after a cover of at least 2B − A leaves A with at least 2B. The plus-one form is the one that avoids a tie when B can also reach 2B.</p></article>";

    html += '<article class="result-card"><h3>Two-thirds bet for B</h3>';
    if (twoThirds) {
      html += "<p>B has at least two-thirds of A, because <span class=\"formula\">3B ≥ 2A</span>. If A is assumed to cover, B’s two-thirds wager is at most <span class=\"formula\">3B − 2A = " + twoThirdsMax + "</span>.</p>";
      html += "<p>Clamped to B’s legal range, that ceiling is " + money(clampWager(Math.max(twoThirdsMax, 0), B)) + ". With such a bet, B wins whenever A is wrong. A larger wager also requires B to be right.</p>";
    } else {
      html += "<p>B has less than two-thirds of A, so the two-thirds formula does not apply.</p>";
    }
    html += "</article>";

    html += '<article class="result-card"><h3>Anti-two-thirds reply for A</h3>';
    if (anti) {
      html += "<p>B is below three-fourths of A. If B makes the two-thirds bet, A can answer with a small wager of at most <span class=\"formula\">3A − 4B = " + antiMax + "</span>.</p>";
      html += "<p>Clamped to A’s legal range, that ceiling is " + money(clampWager(Math.max(antiMax, 0), A)) + ". The small wager loses if B instead bets large enough to pass A.</p>";
    } else {
      html += "<p>B is not below three-fourths of A, so the anti-two-thirds reply is not the case named in the glossary.</p>";
    }
    html += "</article>";

    html += '<article class="result-card"><h3>Runaway comparison</h3>';
    if (runaway && A > 2 * B) {
      html += "<p>A has more than double B. The Swedish manuscript’s runaway discussion uses that doubled-score threshold. This calculator does not add a separate runaway formula beyond the kept lockout and cover arithmetic.</p>";
    } else if (A === 2 * B) {
      html += "<p>A is exactly double B. A zero wager by A and a correct response would leave a possible tie if B also answers correctly and wagers everything. The plus-one cover is the usual way the glossary avoids that tie when a cover is still needed.</p>";
    } else {
      html += "<p>A does not have at least double B, so this is not a runaway or lockout lead over second place.</p>";
    }
    html += "</article>";

    box.innerHTML = html;
  }

  function checklistView() {
    var saved = {};
    try {
      saved = JSON.parse(localStorage.getItem("jeopardy-checklist") || "{}");
    } catch (err) {
      saved = {};
    }
    var items = state.catalog.trainingWeeks
      .map(function (week) {
        var checked = saved[String(week.week)] ? " checked" : "";
        var done = saved[String(week.week)] ? " done" : "";
        return (
          '<label class="check-item' +
          done +
          '"><input type="checkbox" data-week="' +
          week.week +
          '"' +
          checked +
          "><span><strong>Week " +
          week.week +
          ".</strong> " +
          escapeHtml(week.text) +
          "</span></label>"
        );
      })
      .join("");
    return (
      '<section class="panel"><p class="kicker">From the training-plan synthesis</p><h1>Eight-week study checklist</h1>' +
      "<p>Each line is the week text from <a href=\"#/wiki/training-plan\">Training plan</a>. The plan uses only kept findings from questions 2 through 7. It does not add a passing score, a daily hour quota, or a Holzhauer wager fraction.</p>" +
      '<p class="note">Checks stay in this browser only. GitHub Pages cannot store them on a server.</p></section>' +
      '<div class="check-list" id="check-list" style="margin-top:1rem">' +
      items +
      "</div>"
    );
  }

  function bindChecklist() {
    var list = $("check-list");
    if (!list) return;
    list.addEventListener("change", function (event) {
      var input = event.target;
      if (!input || !input.getAttribute("data-week")) return;
      var saved = {};
      try {
        saved = JSON.parse(localStorage.getItem("jeopardy-checklist") || "{}");
      } catch (err) {
        saved = {};
      }
      saved[input.getAttribute("data-week")] = input.checked;
      try {
        localStorage.setItem("jeopardy-checklist", JSON.stringify(saved));
      } catch (err) {}
      input.parentNode.classList.toggle("done", input.checked);
    });
  }

  function bindCalculator() {
    var form = $("calc-form");
    if (!form) return;
    form.addEventListener("input", renderCalculatorResults);
    renderCalculatorResults();
  }

  function bindToc() {
    document.querySelectorAll("[data-scroll]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        var target = document.getElementById(link.getAttribute("data-scroll"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function render() {
    if (!state.catalog) return;
    var route = parseHash();
    var main = $("main");
    var html = "";
    if (route.path === "/") html = homeView();
    else if (route.path === "/modules") html = modulesView();
    else if (route.path === "/library" || route.path === "/search") html = libraryView(route);
    else if (route.path === "/calculator") html = calculatorView();
    else if (route.path === "/checklist") html = checklistView();
    else if (route.path === "/brief") html = articleView("research-brief");
    else if (route.path === "/index") html = articleView("wiki-index");
    else if (route.path.indexOf("/wiki/") === 0) html = articleView(decodeURIComponent(route.path.slice(6)));
    else html = '<section class="panel error"><h1>Unknown route</h1><p><a href="#/">Return home</a></p></section>';

    main.innerHTML = html;
    highlightNav(route);
    bindCalculator();
    bindChecklist();
    bindToc();
    document.title = route.path === "/" ? "Train for Jeopardy!" : document.querySelector("h1") ? document.querySelector("h1").textContent + " · Train for Jeopardy!" : "Train for Jeopardy!";
    $("search-input").value = route.params.get("q") || "";
    $("site-nav").classList.remove("open");
    $("module-nav").classList.remove("open");
    $("nav-toggle").setAttribute("aria-expanded", "false");
  }

  function bindChrome() {
    $("theme-toggle").addEventListener("click", function () {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });
    $("nav-toggle").addEventListener("click", function () {
      var open = $("site-nav").classList.toggle("open");
      $("module-nav").classList.toggle("open", open);
      $("nav-toggle").setAttribute("aria-expanded", open ? "true" : "false");
    });
    $("search-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var q = $("search-input").value.trim();
      location.hash = q ? "#/search?q=" + encodeURIComponent(q) : "#/library";
    });
    window.addEventListener("hashchange", render);
  }

  function loadCatalog() {
    return fetch("./data/catalog.json").then(function (response) {
      if (!response.ok) throw new Error("Could not load ./data/catalog.json");
      return response.json();
    });
  }

  if (!location.pathname.endsWith("/") && !/\.[a-z0-9]+$/i.test(location.pathname)) {
    location.replace(location.pathname + "/" + location.search + location.hash);
    return;
  }

  initTheme();
  bindChrome();
  loadCatalog()
    .then(function (catalog) {
      state.catalog = catalog;
      catalog.pages.forEach(function (page) {
        state.pagesBySlug[page.slug] = page;
      });
      renderModuleNav();
      if (!location.hash) location.hash = "#/";
      render();
    })
    .catch(function (err) {
      $("main").innerHTML = '<section class="panel error"><h1>Build data missing</h1><p>' + escapeHtml(err.message) + "</p></section>";
    });
})();
