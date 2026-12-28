# Scroll Learn

A private pilot for practical human-behavior microlearning. The app is static, installable, and has no API, analytics, accounts, or server-side personal data. It includes 60 original lessons (10 per topic), 12 five-lesson recall breaks when all interests are selected, recurring CSS-drawn characters, comics, visual guides, original stories, reveal prompts, and conversation choices.

## Run and test

```sh
python3 build-content.py
python3 -m http.server 8123
```

Open http://localhost:8123 in a browser. Install from the browser menu or iOS Safari Share → Add to Home Screen. After the first successful online load, the service worker caches the app; source links require Internet.

Browser testing: install Node and Playwright (`npm install --no-save playwright && npx playwright install chromium`), run the server above, and `node test.cjs`. The test exercises feed navigation, quiz answers, save/restore, learning progress, due reviews, and offline reload. Test small screens and iOS Safari manually before calling the design final. The test browser is not installed in the initial development environment, so interactive test results remain pending. Syntax and data-validation checks were run locally.

## Edit and expand lessons

1. Research one claim from a textbook, scientific review, original research, or educational practice page. Record its exact title, link, author/organization, and license in `sources.json`. Use a source that supports the exact claim; never paste book text, images or practice instructions.
2. Write an original 20–40-second lesson with one concept, scenario, practical takeaway, and one recall question with three options (correct answer first; the app rotates options). Use a qualifier for context-dependent findings, and note debate where relevant. Check the scenario does not assume motives or diagnose someone.
3. Add a row to `content.tsv` (pipe-delimited): category | format | headline | scene | explanation | takeaway | visual label(s) | source key | question | correct | distractor | distractor. For comics/diagrams separate the two labels with ` / `. Append within each category rather than reordering existing rows to preserve IDs and progress.
4. Run `python3 build-content.py`. Review the lesson and artwork in-browser; test the interaction, source, answer and screen fit. Increment the version in sw.js when changing app assets.
5. Pilot feedback first, then expand to 200. This is general education, not psychotherapy or a diagnostic tool. The sources were checked for relevant concepts, but the pilot has not had an independent expert review. All characters are fictional and not modeled on family members.

## Source and art attribution

`sources.json` holds the reference register. Source links are displayed per lesson. The locally authored lesson text and CSS art are original and no external art or excerpts are distributed. Noba source pages use CC BY-NC-SA 4.0; the current OpenStax web edition states CC BY-NC-SA 4.0 (the older downloaded edition may differ). Berkeley practice pages and scholarly articles are linked as references only; no permission to reuse their text or art is implied. The Touro archive links to an older OpenStax edition, not an independent body of research. No Openverse or Wikimedia assets were needed. All reference contents are owned by their respective rights holders; original content is prepared for this private noncommercial pilot only. Any expansion involving source adaptations requires license review.

## GitHub Pages and privacy

No production release is authorized. This repository is private; do not make it public without the owner's explicit approval. GitHub Pages may require an eligible plan to publish a private repository; personal Pages sites generally remain publicly accessible even when repository source is private. The Pages preview can be enabled in Settings → Pages → Deploy from a branch → main / (root) only after confirming the owner's visibility preference. The prospective URL is https://navjot-nangia.github.io/scroll_learn/ (not a live link until Pages has deployed). All progress is kept on the device. No family information is included. For family-only web access, discuss authenticated hosting separately; an obscure URL is not access control.
