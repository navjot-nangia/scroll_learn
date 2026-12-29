# Scroll Learn

A public GitHub Pages pilot for practical human-behavior microlearning. The app includes 60 interactive whiteboard lessons across six topics with local progress and no analytics, accounts, or runtime AI services.

## Run and test

```sh
python3 build-content.py
python3 -m http.server 8123
```

Open http://localhost:8123 in a browser. Install from the browser menu or iOS Safari Share → Add to Home Screen. After the first successful online load, the service worker caches the app; source links require Internet.

Browser testing: install Node and Playwright (`npm install --no-save playwright && npx playwright install chromium`), run the server above, and `node test.cjs`. The test exercises feed navigation, quiz answers, save/restore, learning progress, due reviews, and offline reload. Test small screens and iOS Safari manually before calling the design final. The test browser is not installed in the initial development environment, so interactive test results remain pending. Syntax and data-validation checks were run locally.

## Edit and expand lessons

1. Research one claim from a textbook, scientific review, original research, or educational practice page. Record its exact title, link, author/organization, and license in `sources.json`. Use a source that supports the exact claim; never paste book text, images or practice instructions.
2. Write an original roughly 40-second lesson with one concept, scenario, practical takeaway, and one recall question with three options (correct answer first; the app rotates options). Use a qualifier for context-dependent findings, and note debate where relevant. Check the scenario does not assume motives or diagnose someone.
3. Add a row to `content.tsv` (pipe-delimited): category | format | headline | scene | explanation | takeaway | visual label(s) | source key | question | correct | distractor | distractor. For comics/diagrams separate the two labels with ` / `. Append within each category rather than reordering existing rows to preserve IDs and progress.
4. Run `python3 build-content.py`. Review the lesson and artwork in-browser; test the interaction, source, answer and screen fit. Increment the version in sw.js when changing app assets.
5. Pilot feedback first, then expand to 200. This is general education, not psychotherapy or a diagnostic tool. The sources were checked for relevant concepts, but the pilot has not had an independent expert review. All characters are fictional and not modeled on family members.

## Source and art attribution

`sources.json` holds the reference register. Source links are displayed per lesson. The locally authored lesson text and CSS art are original and no external art or excerpts are distributed. Noba source pages use CC BY-NC-SA 4.0; the current OpenStax web edition states CC BY-NC-SA 4.0 (the older downloaded edition may differ). Berkeley practice pages and scholarly articles are linked as references only; no permission to reuse their text or art is implied. The Touro archive links to an older OpenStax edition, not an independent body of research. No Openverse or Wikimedia assets were needed. All reference contents are owned by their respective rights holders; original content is prepared for this private noncommercial pilot only. Any expansion involving source adaptations requires license review.

## GitHub Pages and privacy

The public pilot runs at https://navjot-nangia.github.io/scroll_learn/. Progress is stored on the current device. Keep family details out of the content. Discuss authenticated access before any family production rollout.

## Whiteboard stories

Tap Play story to start narration. Pick a response when the story stops. The listening pilot uses separate audio branches. Other decisions change which drawings appear during the explanation. Both routes cover the same evidence and takeaway. Mute keeps captions running. Use the source link at the right of each lesson for further reading. Full lesson text remains available in Saved. The service worker installs about 25 MB including audio. Allow installation to finish online before using offline.

The original AI-assisted marker drawings use recurring fictional characters. No third-party artwork was imported. Narration uses a generated Sound voice. Caption timing is approximate. The listening pilot lives under sketch. The remaining tracks use the scene, explanation, and takeaway from content.tsv in that order. Each recording is cut at quiet gaps and encoded in mono MP3 at 24 kHz, 56 kbps.

For edits preserve the category order in app.js and current lesson IDs. Index tracks by ten times the category index plus the zero-based lesson number. The extended pilot occupies index 10. The standalone sketch retains the original cut. Board choices are pipe-delimited prompt, suggested reply and alternate reply. Update the decisions array in timeline.js with changes to board/choices.txt. Timings are choice, takeaway, end and explanation start in seconds. The scenes array in timeline.js holds the new narrative passages. For the pilot, the first timing is the start of the breakfast epilogue. The panels array selects four drawings by sheet letter and zero-based cell in a 4×4 sheet. Each WebP has 320 px cells with matching JSON paths encoded as 512*y+x on a 512 px tracing grid. For more than ten lessons per category migrate to an explicit ID map and update the worker media list. Run node board-test.cjs with @napi-rs/canvas installed to check both routes and the offline asset manifest. Bump the worker cache version for each release.

Interface polish follows [Unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky (CC BY 4.0), adapted to the existing whiteboard player.
