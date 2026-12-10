# VidNum project website

Static website for **VidNum: Diagnosing VLM Failure Modes in Video-Grounded Numerical Reasoning**, accepted to the **AAAI 2027 Main Track**.

- Project: https://vidnumteam.github.io/
- Dataset: https://huggingface.co/datasets/JoeyCCC/VidNum
- Research repository: https://github.com/VidNumTeam/VidNum
- Canonical site entry: `index.html`

## Current version

The finalized benchmark contains **1,167 questions from 947 source videos**, organized by DDE / CSE / CQR and object / action / event evidence. The website reproduces the current paper's **25-model, Chinese, 48-frame** main results. Human results are shown separately because raters viewed replayable full clips.

`static/data/results.json` contains all nine task/evidence cells, aggregate scores, parse failure rates, and denominators. See `static/data/PROVENANCE.md` for the independent validation against the per-item release. English and Chinese finalized annotations are in `static/downloads/`.

The homepage puts the full leaderboard first. The primary ranking uses the shared final-answer prompt (called NoCoT in the paper) and displays Accuracy (%). The paper’s explicit-CoT results and paired display remain available under “Paper prompt ablation.” Readers can sort by overall or task accuracy and parse failure, filter by model family/access, and expand the nine task/evidence cells. Task aggregates are micro-averaged; filtering preserves ranks across all 25 checkpoints, and ties share a rank. The static HTML also contains all 25 final-answer results for readers without JavaScript.

## Local preview and editing

```sh
python3 scripts/build_site.py
python3 -m http.server 8778 --bind 127.0.0.1
```

Open http://127.0.0.1:8778/. The generator uses only Python's standard library. It generates all three pages and the legacy-route redirects. Edit page content in `scripts/build_site.py`, the shared leaderboard in `scripts/leaderboard.py`, styles in `static/css/site.css`, and interactions in `static/js/site.js` and `static/js/leaderboard.js`. Rerun the generator after content changes. No build step is required for GitHub Pages after the generated HTML is committed.

`main.html` and the three previous discussion URLs redirect to their current sections. The old 1,379-item download, old manuscript, and superseded figures are not part of the current public assets. A hash-verified pre-refresh backup is retained outside the website repository.

## Design and assets

The visual system follows Shaoyang Cui's personal homepage: black/amber palette, Newsreader headings, Inter body text, thin borders, and spacious layouts. Fonts are self-hosted with their OFL licenses in `static/fonts/`. Two existing demo clips illustrate released QIDs 1306 and 505. The CSE example links to its source instead of relabelling the old dog-counting example.

## Reproduction scope

Main-table accuracy is all-item accuracy; unparsable model outputs are scored incorrect and missing runs are excluded. `NoCoT` and `CoT` are prompting conditions, not declarations of native-thinking settings. Frame-budget and adjusted analyses have their own documented populations. Dataset links and timestamps do not themselves embed or re-license source videos.

## Attribution

This repository originally used the Academic Project Page Template by Eliahu Horwitz, with elements adopted from Nerfies. The previous template was distributed under CC BY-SA 4.0. The updated website retains this attribution and is offered under CC BY-SA 4.0; third-party fonts and videos retain their own licenses and rights. Dataset and research-code licenses are documented separately by their respective releases.

The fixed Chinese final-answer template is downloadable as `static/downloads/final_answer_prompt_zh.txt`. Historical settings and output-format adapters remain part of the paper result provenance; LLaVA’s answer-letter wrapper is separately retained. Future native reasoning settings must be recorded separately from the task prompt.
