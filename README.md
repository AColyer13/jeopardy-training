# Train for Jeopardy!

An evidence-based plan to get on and win Jeopardy!. The site is a skeleton: a home page, a layout, and nothing else. The research lives in [`research/`](research/) and is not served by the app.

## Run locally

```bash
npm install
npm run dev -- --hostname 0.0.0.0 --port 43123
```

Open [http://127.0.0.1:43123](http://127.0.0.1:43123).

## Build

```bash
npm run build
```

## Research

Start with [`research/research-brief.md`](research/research-brief.md) and [`research/AGENTS.md`](research/AGENTS.md). The wiki is compiled knowledge. `research/raw/` is where a human deposits primary sources. `research/program.md` is `DRAFT` / `BLOCKED`. The scripts in `research/lab/` are unconfigured and are not part of the app.
