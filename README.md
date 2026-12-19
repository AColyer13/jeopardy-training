# Train for Jeopardy!

An evidence-based plan to get on and win Jeopardy!. The published site is a zero-dependency static build of the research wiki in [`research/`](research/).

The live project URL is [https://acolyer13.github.io/jeopardy-training/](https://acolyer13.github.io/jeopardy-training/). Hash routes (`#/...`) and relative `./` asset paths keep the site working under that subdirectory.

## Build

Node.js is the only requirement. No npm packages are used.

```bash
node scripts/build.js
```

That command compiles the allowlisted research files into `_site/`, writes `_site/.nojekyll`, and fails if the expected pages or relative asset paths are missing.

Open `_site/index.html` through a local static server, for example:

```bash
python3 -m http.server 43123 --directory _site
```

Then visit [http://127.0.0.1:43123](http://127.0.0.1:43123).

## What the site includes

- Eight training modules: contestant path, category frequency for seasons 1–42, buzzer timing, wagering strategy, Jeopardy studies, study canon, memory methods, and the training plan
- 49 source notes, 3 entity pages, 5 concept pages, the research brief, and the wiki index
- Full-text search, type filters, dark and light mode, a Final Jeopardy wagering calculator, and an eight-week checklist
- Figures and formulas taken only from the compiled research pages

## Research

Start with [`research/research-brief.md`](research/research-brief.md) and [`research/AGENTS.md`](research/AGENTS.md). The wiki is compiled knowledge. `research/raw/` is where a human deposits primary sources. `research/program.md` is `DRAFT` / `BLOCKED`. The scripts in `research/lab/` are unconfigured and are not part of the site.
