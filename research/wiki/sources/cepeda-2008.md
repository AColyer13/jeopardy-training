# Spacing Effects in Learning (Cepeda, Vul, Rohrer, Wixted, and Pashler 2008)

- URL of the file opened: https://www.yorku.ca/ncepeda/publications/CVRWP2008.pdf
- Opened: 2026-12-04. Eight pages. The file is the published article, with the journal running head and page numbers 1095–1102. Not deposited in `raw/`.
- Nicholas J. Cepeda, Edward Vul, Doug Rohrer, John T. Wixted, and Harold Pashler. Psychological Science, Volume 19, Number 11, pp. 1095–1102. The last page prints "(RECEIVED 10/3/07; REVISION ACCEPTED 3/28/08)." [[dunlosky-2013]] cites the same article as Psychological Science, 19, 1095–1102. The opened PDF does not print a DOI.
- An earlier file of the same study was also opened: https://files.eric.ed.gov/fulltext/ED505660.pdf, ERIC ED505660, 14 pages, no journal page numbers. Its abstract says the optimum gap was "about 20% of the test delay for delays of a few weeks, falling to about 5% when delay was one year." It does not contain the cubic-spline sentence. The published abstract replaces that wording. The live numbers below are the published article.

## What the article says

KEEP. Abstract, p. 1095: more than 1,350 individuals learned facts, reviewed them after a gap of up to 3.5 months, and took a final test after a further delay of up to 1 year. At any given test delay, a longer interstudy gap first raised and then reduced final performance. "The optimal gap declined from about 20 to 40% of a 1-week test delay to about 5 to 10% of a 1-year test delay."

KEEP. Current Study and Method, pp. 1096–1097: 1,354 new subjects, 26 gap-by-retention-interval conditions, one condition per subject. Session 1 taught 32 obscure facts to one correct recall of each. Session 2 tested each fact twice and then showed the answer. The final session gave a recall test and then a five-alternative recognition test, with no feedback. Mean age of completers was 34 years (SD = 11, range = 18–72), and 72% were female. Facts answered correctly on the first presentation were dropped from that subject's later analyses. Subjects answered between 61 and 96 questions in session 1 before reaching criterion. A nominal zero-day gap was about 3 min, or 0.00256 days. In session 2 the correct answer was displayed for 4 s.

KEEP. Table 1, p. 1097, completers in each cell:

| Retention interval (days) | Gap (days) | Subjects |
| ---: | ---: | ---: |
| 7 | 0 | 60 |
| 7 | 1 | 66 |
| 7 | 2 | 79 |
| 7 | 7 | 77 |
| 7 | 21 | 70 |
| 7 | 105 | 45 |
| 35 | 0 | 72 |
| 35 | 1 | 69 |
| 35 | 4 | 75 |
| 35 | 7 | 66 |
| 35 | 11 | 41 |
| 35 | 21 | 61 |
| 35 | 105 | 23 |
| 70 | 0 | 55 |
| 70 | 1 | 67 |
| 70 | 7 | 59 |
| 70 | 14 | 51 |
| 70 | 21 | 49 |
| 70 | 105 | 27 |
| 350 | 0 | 45 |
| 350 | 1 | 34 |
| 350 | 7 | 43 |
| 350 | 21 | 25 |
| 350 | 35 | 41 |
| 350 | 70 | 26 |
| 350 | 105 | 28 |

The 26 cells add to 1,354, the same count as the "1,354 new subjects" sentence. Six gaps at the 7-day and 70-day delays, seven at the 35-day and 350-day delays.

KEEP. Results, p. 1099. Compared with a zero-day gap, the optimal gap gave a 64% increase in final recall, d = 1.1, and a 26% increase in final recognition, d = 1.5. The paper says those d values are the zero-day versus optimal-gap comparison.

The best gap among the gaps that were run, for retention intervals of 7, 35, 70, and 350 days: recall 1, 11, 21, and 21 days; recognition 1, 7, 7, and 21 days.

Cubic splines fit to Figure 3, with fixed points at gaps of 0 and 105 days, put the recall peaks at approximately 3, 8, 12, and 27 days (43%, 23%, 17%, and 8% of those four retention intervals). The recognition peaks were approximately 1.6, 7, 10, and 25 days (24%, 19%, 14%, and 7%).

Recall improvement for the optimal gap versus the zero-day gap was 10, 59, 111, and 77% at the four retention intervals: t(124) = 6.5, p_rep = .99, d = 1.3; t(111) = 8.9, p_rep = .99, d = 0.6; t(102) = 8.6, p_rep = .99, d = 1.7; t(68) = 3.9, p_rep = .99, d = 0.9. Recognition improvement was 1, 10, 31, and 60%: t(124) = 2.3, p_rep = .99, d = 0.7; t(136) = 7.5, p_rep = .99, d = 1.5; t(112) = 8.7, p_rep = .99, d = 1.7; t(68) = 7.9, p_rep = .99, d = 2.1.

KEEP. Discussion, p. 1099. One fitted surface has R^2 = .98. On that surface the optimal gap at a 350-day retention interval is 23 days, "just 7% of the RI." The authors say the function is "merely a reasonable one," not a uniquely accurate surface. Parameter values printed for Figure 4: b = 0.011, p = 0.760, a = 0.017, c = 0.092, d = 3.453.

KEEP. Educational Implications, pp. 1100–1101. The optimal gap "depends dramatically on the RI." The sentence that follows is: if you want the optimal distribution of study time, you need to decide how long you wish to remember something. For retention over several years, "a delayed review of at least several months" seems likely to help, "potentially doubling the amount ultimately remembered" against a less distributed schedule, with study time equated. A gap longer than the optimum costs less than a gap that is too short, because accuracy "increases steeply and then declines much more gradually."

KEEP. Appendix, p. 1102. For roughly matched gap and retention-interval cells, average final-test performance was 41% in this Internet study and 45% in the laboratory benchmark. The share of subjects at 85% correct or better on the final test was 2.6% here and 2.1% in the comparable laboratory cells. The benchmark study itself was not opened. Those two pairs are this appendix's comparison, not a second paper's results.

The article does not mention Jeopardy!. It does not state a single gap that is best for every test delay.

## Adversarial check

The strongest new numbers are the spline peaks, 3, 8, 12, and 27 days, and the summary 64% recall gain, d = 1.1.

The spline is not a condition that was run. The best gap among the gaps in Table 1 was 1, 11, 21, and 21 days for recall. At a 7-day delay the tested peak is 1 day, and a 2-day gap was also run. The spline peak of about 3 days sits past that tested peak. At a 70-day delay the tested peak is 21 days and the spline peak is about 12 days, on the other side of the tested peak. At 350 days the tested peak is 21 days, the spline says about 27 days, and the fitted surface in Figure 4 says 23 days. The check keeps all three as separate sentences. It does not replace the tested peaks with the spline.

The 64% and d = 1.1 are the paper's summary of optimal versus zero-day. The same paragraph then prints four recall gains, 10, 59, 111, and 77%, with four d values, 1.3, 0.6, 1.7, and 0.9. The 7-day gain is 10%, not 64%. The check does not treat 64% as the gain at every delay. The 350-day recall test is t(68), and Table 1 puts 45 subjects at gap 0 and 25 at gap 21, which is the tested recall peak for that delay.

The abstract's "about 20 to 40%" of a 1-week delay and "about 5 to 10%" of a 1-year delay are the abstract's ranges. One week is the 7-day retention interval. One day is 1/7 of that interval. Three days is the spline figure the paper calls 43%. Neither the abstract nor the spline is rewritten into the other.

[[dunlosky-2013]], section 9.2, article page 37, says criterion performance was best at "approximately 10–20% of the desired retention interval," with examples of 12 to 24 hours for 1 week and 6 to 12 months for 5 years. Section 9.2d repeats the 10–20% band. Those three figures are not in this article. The longest retention interval here is 350 days. The check does not import the 5-year example.

[[cepeda-2006]], manuscript page 10, says that at a retention interval of six months or more an ISI of at least one month maximized retention in the studies that review tabled. This experiment's 350-day recall peak, among gaps that were run, is 21 days, and 35, 70, and 105 days were in the design. The check does not replace 21 days with one month. The comparison is on [[memory-methods]].
