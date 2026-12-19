# Category frequency

Two units, both from [[clue-dataset-v42]]:

- A clue is one row in `combined_season1-42.tsv`.
- An appearance is one board use: a unique air date, round, and normalized category. A five-clue category is one appearance. Missing rows, including the media clues the README says were removed, make some appearances shorter than five.

The name is normalized by stripping, collapsing whitespace, and casefolding. For every category cited on [[category-frequency-seasons-1-42]], the file had one raw uppercase form.

A subject count is not a hidden classifier. It is either an exact category name or a prefix stated on that page. A title that merely contains `capital` or `opera` is a different and wider set, and it picks up CAPITAL PUNISHMENT and SOAP OPERAS.

The file includes tournament, kids, and teen rows. It excludes `extra_matches.tsv`. It is not a regular-play-only count.
