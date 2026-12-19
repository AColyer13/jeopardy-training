# Clue dataset v42 (jwolle1)

- Release: https://github.com/jwolle1/jeopardy_clue_dataset/releases/tag/v42
- README opened: https://raw.githubusercontent.com/jwolle1/jeopardy_clue_dataset/main/README.md on 2026-11-11
- File opened: `jeopardy_dataset_seasons_1-42.zip`, then `combined_season1-42.tsv`, `extra_matches.tsv`, and `kids_teen_matches.tsv`
- Zip SHA-256: `a8de5147cbbb10b7e9407fce5885903301da2f15c44123e664b00b1c05d29655`, the same digest the GitHub release API returned for that asset
- Not deposited in `raw/`. Not an official Jeopardy Productions publication. The README says: "The data source prefers not to be credited."

## What the README and release say

KEEP. README: "This dataset contains Jeopardy! clues from Season 1 through Season 42 (July 2026)." "There are 554,131 clues in total." Most are in `combined_season1-42.tsv`. "`extra_matches.tsv` ... has 10,021 clues and they do not appear in the combined dataset." Kids and teen clues "are also in the combined dataset."

KEEP. README, on completeness: "Is this a complete dataset? No, some episodes are missing or incomplete." The release name on the opened API object is "Season 42 Release (Seasons 1–42 Complete)". Those two statements disagree. See [[category-frequency-seasons-1-42]].

KEEP. README columns: `round` is 1, 2, or 3 for Single, Double, and Final in the combined file. `category` is "The top row of the board." `answer` is "The prompt given to contestants." `question` is "The correct response." `air_date` is the first air date. The README also says clues that depend on images, video, or audio were filtered.

The release body says coverage "September 10, 1984 – July 24, 2026".

## What the opened files contain

Counted with Python's `csv.DictReader` on tab delimiters. A clue is one data row. An appearance is one unique triple of air date, round, and category after this normalization: strip, turn non-breaking spaces into spaces, collapse whitespace, and casefold. Every leader below had a single raw form, the uppercase name, and no backslash.

KEEP. `combined_season1-42.tsv`: 544,110 data rows, 0 rows with a missing field, 0 empty categories. Air dates: 9,354 distinct dates, from 1984-09-10 through 2026-07-24. Rounds: 268,688 in round 1, 266,144 in round 2, 9,278 in round 3. No other round codes. Round 3 is 76 dates short of the date count. Normalized categories: 57,995 distinct strings. Appearances: 120,955. Rows with a non-empty `notes` field: 94,318. The most common notes name tournament games (Teen Tournament, Tournament of Champions, College Championship, Senior Tournament).

KEEP. `extra_matches.tsv`: 10,021 data rows. 544,110 + 10,021 = 554,131, the README's total. Those rows were not included in the counts below. Its round labels are words (`single`, `double`, `triple`, `final`), and its dates run from 1983-09-18 to 2026-05-15.

KEEP. `kids_teen_matches.tsv`: 21,592 data rows, 371 dates, 1987-02-16 through 2019-06-28. All 21,592 keys of air date, round, normalized category, question, and answer were found in the combined file. Kids and teen clues are inside the counts.

KEEP. 34,414 combined rows, and 5,095 distinct category strings, contain a backslash. The frequent ones are quoted titles such as `CROSSWORD CLUES "M\"`. Punctuated titles can disagree with the archive spelling. See [[j-archive-show-1]] and [[j-archive-show-9615]].

KEEP. Air date 2011-02-14 has 30 rows in the combined file, all round 1. The J! Archive page for that date was not opened, so this is a fact about the file only.

SUPERSEDED, in part, 2026-11-17. [[j-archive-show-6086]] was opened. Its note says "Jeopardy! Round only," and the page has 30 Jeopardy clue nodes and no later round. The 30-row file count was not recounted. The "page was not opened" clause is replaced. The file count stands.

## Leaders by clue row

| Category | Clues | Appearances |
| --- | ---: | ---: |
| SCIENCE | 1,642 | 351 |
| HISTORY | 1,526 | 320 |
| AMERICAN HISTORY | 1,447 | 338 |
| LITERATURE | 1,430 | 315 |
| POTPOURRI | 1,358 | 282 |
| SPORTS | 1,308 | 296 |
| WORLD GEOGRAPHY | 1,227 | 292 |
| BUSINESS & INDUSTRY | 1,222 | 322 |
| WORLD HISTORY | 1,193 | 258 |
| WORD ORIGINS | 1,180 | 304 |
| RELIGION | 1,150 | 258 |
| TRANSPORTATION | 1,058 | 236 |
| ANIMALS | 1,034 | 232 |
| BOOKS & AUTHORS | 1,020 | 217 |
| ART | 958 | 218 |
| GEOGRAPHY | 945 | 211 |
| U.S. CITIES | 944 | 234 |
| BODIES OF WATER | 934 | 210 |
| LANGUAGES | 919 | 203 |
| COLLEGES & UNIVERSITIES | 918 | 207 |

By appearances, the first five are SCIENCE 351, AMERICAN HISTORY 338, BUSINESS & INDUSTRY 322, HISTORY 320, and LITERATURE 315.

## Subjects, by a stated rule

Exact category name, after the same normalization:

| Category | Clues | Appearances |
| --- | ---: | ---: |
| THE BIBLE | 892 | 212 |
| OPERA | 824 | 197 |
| WORLD CAPITALS | 823 | 209 |
| BEFORE & AFTER | 814 | 169 |
| STATE CAPITALS | 763 | 207 |
| SHAKESPEARE | 717 | 176 |
| RHYME TIME | 664 | 135 |
| COMMON BONDS | 600 | 122 |
| U.S. PRESIDENTS | 474 | 184 |
| HOMOPHONES | 440 | 91 |
| PRESIDENTS | 407 | 112 |
| STUPID ANSWERS | 395 | 80 |
| ANAGRAMS | 370 | 77 |
| LETTER PERFECT | 285 | 63 |
| DOUBLE TALK | 282 | 60 |
| HOMONYMS | 55 | 12 |
| WORD PLAY | 54 | 14 |
| WORDPLAY | 30 | 8 |

Prefix rule, separate from the exact names: category casefolds to a string starting with `crossword clues`. KEEP. 1,344 clues and 271 appearances. Many of those strings contain the backslash described above.

A "contains" rule overcounts lookalikes. Category contains `capital`: 3,477 clues and 826 appearances, and the appearances include CAPITAL PUNISHMENT. Category contains `opera`: 2,136 clues and 493 appearances, and the appearances include SOAP OPERAS. Those wider totals are not the capital-city count or the opera count. The exact rows are.

Category contains `president`: 4,176 clues and 1,100 appearances. The largest appearance names under that rule are U.S. PRESIDENTS 184, PRESIDENTS 112, and VICE PRESIDENTS 73. Category contains `shakespeare`: 2,608 clues and 601 appearances, of which the exact name SHAKESPEARE is 176 appearances. Category contains `bible` or `biblical`: 3,236 clues and 728 appearances, of which THE BIBLE is 212 appearances. These are title matches, not a count of every clue whose answer is a president, a play, or a verse.

The eleven exact puzzle titles BEFORE & AFTER, RHYME TIME, COMMON BONDS, HOMOPHONES, STUPID ANSWERS, ANAGRAMS, LETTER PERFECT, DOUBLE TALK, HOMONYMS, WORD PLAY, and WORDPLAY sum to 3,989 clues and 831 appearances. Adding the crossword-clues prefix makes 5,333 clues and 1,102 appearances. The sum double-counts nothing across those rules: none of the eleven names starts with `crossword clues`.

## Final Jeopardy only

Round 3, 9,278 clues. The leaders, which are also the appearance counts because each date has at most one of each name:

| Category | Finals |
| --- | ---: |
| U.S. PRESIDENTS | 110 |
| WORD ORIGINS | 81 |
| BUSINESS & INDUSTRY | 78 |
| FAMOUS NAMES | 70 |
| STATE CAPITALS | 65 |
| THE OSCARS | 64 |
| AUTHORS | 64 |
| AMERICAN HISTORY | 56 |
| WORLD GEOGRAPHY | 53 |
| U.S. CITIES | 53 |
| COUNTRIES OF THE WORLD | 53 |
| WORLD CAPITALS | 52 |
| WORLD LEADERS | 51 |

U.S. PRESIDENTS is the most common Final category in this file and is not in the overall top 20, because Finals are one clue per appearance.
