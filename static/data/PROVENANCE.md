# VidNum website result provenance

This file accompanies `results.json` and documents the frozen camera-ready main-table data used by the website.

## Sources

- Paper: `vidnum_camera_ready_20261208/arxiv_source/main.tex`, table label `tab:vidnum-detailed-results`.
- Independent per-item source: `VidNum/submission_supplementary/VidNum_AAAI27_supplementary/results/item_correctness.csv`.
- Hashes of both source files are recorded in the JSON metadata.

## Validation

All 550 displayed model percentages (25 models × 11 paired columns × 2 prompts) were independently checked against the released per-item correctness and parsing flags. All 50 per-prompt denominators match. Rounded agreement tolerance is 0.00501 percentage points. No discrepancy was found and no published score was changed. Family counts are InternVL 14, Qwen 7, Gemini 2, LLaVA 1, GPT 1.

The 9 task/evidence cells, overall accuracies, and parse-failure percentages are transcribed from Table 2. Additional task-group aggregate accuracies are micro-averaged from per-item records and explicitly available in `tasks.<DDE|CSE|CQR>.nocot/cot`; they are not equal averages of the three evidence-type percentages.

## Evaluation populations

Main-table accuracy is **all-item accuracy** over recorded evaluation items. Unparsable model outputs count as incorrect; missing inference records are not fabricated or scored as model errors. Eleven checkpoints lack QID 505 and therefore have N=1,166 per prompt. The other fourteen checkpoints have N=1,167. `missing_ids` is explicit for each model.

This file describes only the original 48-frame Chinese main-table evaluation. It does not mix English validity checks, supplemental frame-budget runs, or replacement responses from other models into the leaderboard.

NoCoT and CoT are prompting conditions; they must not be presented as evidence that native thinking was disabled or enabled. Model names follow the current paper.

## Human reference

The human score is transcribed from Table 2 and its overall fraction is checked as 1,146/1,167 = 98.20%. Twenty raters independent of question construction saw replayable full clips, with one retained response per question. This is a favorable-condition reference, not an input-matched 48-frame baseline. It is displayed separately from model ranking. The 151-item, three-rater GT acceptance audit is a different evaluation and its agreement statistics are not human-baseline inter-rater reliability.

## Data schema

- `models`: 25 records with `model`, `id` (per-item source key), `family`, `ownership`, `n`, `nocot`, `cot`, `parse_fail_nocot`, `parse_fail_cot`, exact correct/failure counts, missing IDs, and `tasks`.
- `tasks.DDE.action` (and the other eight cells): `nocot`, `cot`, and `n`.
- `tasks.DDE.nocot/cot/n`: additional group aggregates from records.
- `human`: separately labelled human reference, protocol and per-cell scores.
- `metadata`: units, population definitions, benchmark size, model family counts, validation and source hashes.

All percentages are numeric on a 0–100 scale. Render scores with two decimal places.
