# Galti Diary

**Snap your wrong answers. AI finds why you got them wrong, and re-tests you until you stop.**

Galti Diary is a personal mistake-tracking and learning web app for JEE and NEET aspirants, designed around the Physics Wallah (PW) ecosystem. It turns every wrong answer into a diagnosed mistake, finds the patterns behind lost marks, and closes the loop with spaced-repetition re-tests and mock-test post-mortems.

| | |
| --- | --- |
| **Author** | Aishwarya Dehariya |
| **Roll number** | 23MF10001 |
| **Built for** | PhysicsWallah · Associate Product Manager · Builder Screening |
| **Live product** | https://claude.ai/artifact/47PwuP7FCF8aqX7NaRDSDT |
| **Status** | Working prototype (concept, not an official PW product) |

> Tip for reviewers: on the welcome screen, click **Explore with sample data** to open the diary of a demo NEET student (Riya) with 82 logged mistakes, two mock tests and an active 7-day plan.

---

## 1. The problem

JEE/NEET aspirants, especially droppers whose mock scores have stalled, lose marks every test to the **same avoidable mistakes**: calculation slips, misreading "NOT/EXCEPT" questions, and bad guesses. Today they check the answer key, watch the solution and move on, so the errors repeat in the next test.

Toppers fix this with a handwritten mistake notebook, but it is slow to write, rarely revised, and records *what* went wrong, not *why*.

With +4/−1 marking, every avoidable error costs 5 marks of swing. Fixing ten of them per test can decide a college seat.

## 2. The solution

Galti Diary automates the mistake notebook and adds the missing parts:

1. **Capture**: log a wrong question from a photo, a screenshot or typed text in under 20 seconds.
2. **Diagnose**: AI solves the question, checks it against the answer key, and tags the root cause from 8 mistake types.
3. **Spot patterns**: see which *chapter × mistake type* combinations cost the most marks.
4. **Fix**: fresh re-tests on a spaced-repetition schedule until each mistake is closed.
5. **Post-mortem**: upload or paste a full mock result to get a report and a 7-day fix plan.

### Mistake types

| Type | Meaning | Fix |
| --- | --- | --- |
| Calculation slip | Right method and formula, arithmetic or algebra error | Re-check signs, units and the last two steps |
| Concept gap | Did not understand the idea | Rewatch the lecture, then 3 basic questions |
| Misread question | Answered a different question (NOT / EXCEPT / units) | Underline what is asked |
| Formula recall | Right approach, wrong or forgotten formula | Add to formula sheet, recall daily |
| Time pressure | Rushed or ran out of time | Skip and return; time budget per question |
| Guesswork | Guessed without a basis | Guess only after removing 2 options |
| Silly mistake | Careless slip on an easy step | Personal silly-mistake checklist |
| Partial (multi-correct) | Some options right, some missed or added | Judge each option on its own |

---

## 3. Features

### Dashboard
Answers three questions at a glance:
- **Where am I losing marks?** Biggest takeaway, donut by mistake type, chapter bars split into avoidable vs knowledge marks.
- **What should I focus on next?** Today's re-test progress and queue, plus the top 3 recommended patterns to fix.
- **Am I improving?** Mock score trend and weekly repeat-mistake rate.

### Log a galti
- Photo / screenshot upload with an image-quality check (dark, blurry, too small)
- Type or paste the question, with optional options A–D
- Optional rough-work photo for step-level diagnosis
- Single-correct, multi-correct and numerical answers, or "left it blank"
- One-tap "What happened?" self-report
- AI diagnosis card with confidence, reason in Hinglish or English, and a "change tag" option
- Handles edge cases: answer key disagrees with AI, AI unsure, student was actually right, duplicate question, non-question image, AI failure (entry saved and diagnosed later)

### My Mistakes
- Dense table view with quick filters: Due today, Repeat offenders, Open, Improving, Closed, Starred
- Search plus filters by subject, chapter, mistake type, status and source
- Sort by importance, date or chapter
- Side panel with full details, solution, re-test history, notes, edit, star, archive, bonus-question flag and delete
- Bulk select, re-tag, archive and export (CSV or printable revision sheet)

### Re-Tests (spaced repetition)
| Event | Next re-test |
| --- | --- |
| Mistake logged | Next day (same question, answer hidden) |
| Correct (1st time) | +3 days (fresh question on the same pattern) |
| Correct again on a different day | Closed, with one check after 21 days |
| Wrong at any point | Back to tomorrow |

- Daily cap (5 / 10 / 15) and a pile-up cap after missed days
- Concept gaps wait until the student marks "I've revised this"
- Soft timer, hard 2-minute timer for time-pressure patterns
- Report a bad question; streak with one free freeze per week

### Test Post-Mortem
- Paste responses and answer key (`1B 2C 3- …`) or upload result screenshots / PDF (Live AI)
- Supports NEET, JEE Main, JEE Advanced and custom patterns with editable marking schemes
- Confirmation table with score-mismatch warning against the official score
- Bulk tagging of wrong and skipped questions
- Report: score, accuracy, attempted, wrong, marks lost, **avoidable marks lost**, marks lost by chapter and cause, mistake-type distribution, subject accuracy, repeated patterns, comparison with the previous test, guess quality, top 3 actions
- Editable 7-day fix plan whose daily tasks appear on the dashboard

### Patterns
- Ranked table of recurring patterns with marks at stake, repeat rate and 6-week trend
- Weakness heatmap (chapter × mistake type) with a single-hue scale, legend and totals; tap a cell to filter mistakes
- AI insights, personal silly-mistake checklist and formula sheet

### Pre-test pack
Top patterns to watch, highest-risk open mistakes as a re-test set, checklist, formula sheet and "Kal ke liye 3 rules".

### Account
Profile, exam and target year, academic status, explanation language, daily re-test size, reminder time, next test date, AI mode, export (CSV / JSON backup / revision sheet), restore from backup, reset and delete.

---

## 4. How the AI works

```
Capture → Read question → Solve twice → Answers agree? ─no→ Mark unverified, ask for key
                                              │ yes
                                              ↓
                          Diagnose cause → Student confirms tag → Schedule re-test
```

- **Live AI** runs on one of two providers, picked automatically:
  - **Google Gemini** on the deployed Vercel site, through the server function `api/ai.js` (the API key stays on the server)
  - **Claude** when the app is opened as a Claude artifact
- With Live AI, a vision model reads the photo, solves the question twice, checks it against the key, diagnoses the mistake type and writes fresh re-test questions that are independently re-solved before use.
- **Demo AI** (when no AI is connected): rule-based diagnosis using the student's self-report, built-in sample questions with full solutions and a question bank for re-tests. Every feature still works; typed questions need the answer key.
- An unverified answer is always labelled; the app never claims to be an official answer key.

---

## 5. Design

- Physics Wallah-inspired visual language: black navigation, #FFCC00 yellow for primary actions and emphasis, white and light-grey workspace, Inter typography
- One consistent design system: type scale, spacing, cards, buttons, inputs, badges, modals, side panel, toasts and chart styles
- Analytics charts with clear legends and tooltips; yellow highlights the item that matters
- Responsive: desktop, laptop, tablet (820 px) and mobile (360–390 px), with a bottom tab bar on phones
- Keyboard shortcuts: `/` to search, `N` to log a galti, `Esc` to close dialogs
- Light and dark mode; reduced-motion support

---

## 6. Tech stack

| Layer | Choice |
| --- | --- |
| Front end | Vanilla JavaScript and CSS in a single self-contained HTML file (no framework) |
| Hosting | Claude artifact (shareable link) |
| Storage | Browser `localStorage`, with an in-memory fallback if storage is blocked |
| AI | Google Gemini API via a Vercel Function (deployed site) or Claude (artifact), rule-based fallback (Demo AI) |
| Server | One Vercel Function (`api/ai.js`), Node.js 18+, no dependencies |
| PDF reading | pdf.js (loaded only when a PDF is uploaded) |
| Fonts | Inter (Google Fonts) |

### Source structure

```
src/
  head.html   design system (CSS tokens and components)
  data.js     chapters, exams, mistake types, question bank, demo student
  logic.js    storage, scheduler, streaks, analytics, rule-based diagnosis, 7-day plan
  ai.js       Live AI calls (read, solve, diagnose, variants, extraction) and fallbacks
  views1.js   shell, navigation, charts, dashboard, Log a galti, My Mistakes
  views2.js   re-tests, post-mortem, patterns, pre-test pack, account, onboarding
  main.js     routing, state, event handling and actions
build.py      concatenates src/ into dist/index.html

vercel/               deployable project
  public/index.html   the built app
  api/ai.js           Gemini proxy: keeps the key secret, daily limit per visitor, model fallback
  vercel.json         function timeout (60 s)
  package.json
  .env.example        environment variables to set
```

### Run locally

```bash
python3 build.py          # writes dist/index.html
open dist/index.html      # or double-click it; no server needed
```

Opened as a plain file, the app runs in Demo AI mode. To test Gemini locally, use `vercel dev` (below).

---

## 6a. Deploy to Vercel with Gemini

1. **Get a Gemini API key.** Go to Google AI Studio (https://aistudio.google.com), sign in and create an API key.
2. **Put the `vercel/` folder on GitHub** (or deploy straight from your computer with the Vercel CLI: `npx vercel` inside `vercel/`).
3. **Import it in Vercel.** New Project → import the repo → Framework preset: **Other**. No build command is needed: `public/` is served as the website and `api/ai.js` becomes the endpoint `/api/ai`.
4. **Add environment variables** in Project → Settings → Environment Variables:

   | Name | Required | Value |
   | --- | --- | --- |
   | `GEMINI_API_KEY` | Yes | Your key from Google AI Studio |
   | `GEMINI_MODEL` | No | Defaults to `gemini-3.7-flash`; set any model listed in the Gemini API docs |
   | `DAILY_LIMIT` | No | AI calls per visitor per day (default 300) |
   | `ALLOWED_ORIGIN` | No | Your site URL, e.g. `https://galti-diary.vercel.app`, to block other sites from using your key |

5. **Deploy** (or redeploy after adding variables, since they apply to new deployments only).
6. **Check it works:**
   - Open `https://<your-site>/api/ai` in the browser: it should show `{"ok":true,"provider":"gemini",...}`
   - Open the site: the header pill shows **Live AI**; clicking it shows "Powered by Google Gemini"
   - Log a question photo: the text should be read from the photo and diagnosed

**Local testing:** copy `.env.example` to `.env.local`, add your key, then run `npx vercel dev` inside `vercel/`.

**Updating the app:** run `python3 build.py` and copy `dist/index.html` to `vercel/public/index.html`, then push.

**Troubleshooting**

| What you see | Cause and fix |
| --- | --- |
| Pill says **Demo AI** on the deployed site | `GEMINI_API_KEY` missing, or you didn't redeploy after adding it |
| "Saved, diagnosis pending" | Gemini quota reached or the daily limit hit; entries are diagnosed automatically later |
| `model_not_found` from `/api/ai` | The model name changed; set `GEMINI_MODEL` to a current model |
| Uploads of long PDFs fail | Vercel limits request bodies to about 4.5 MB; upload fewer or clearer pages |

**Cost:** each logged mistake makes about 4–6 Gemini calls. Keep `DAILY_LIMIT` low on a public link.

---

## 7. Testing

Automated end-to-end tests run in headless Chrome (Playwright):

- **39 flow checks**: onboarding, logging (sample, typed, photo, follow-up, duplicates, "was right"), diary actions and filters, export fallback, post-mortem (validation, mismatch warning, report, plan, duplicate test), re-test sessions, pre-test pack, heatmap navigation, account and delete-all
- **12 Live AI checks** (Claude mode) against a simulated AI: photo reading, double solve, key disagreement, AI unsure, failure recovery, AI re-test questions and upload extraction
- **13 Gemini checks**: the real `api/ai.js` function running locally with simulated Gemini replies, covering photo reading, diagnosis, re-test questions, post-mortem uploads, quota errors, and confirming the API key never reaches the browser
- **7 server-function checks**: missing key, daily limit per visitor, bad image rejection, wrong-method rejection and fallback when a model name doesn't exist
- Responsive and overflow checks at desktop, tablet and phone widths; no page errors

---

## 8. Data and privacy

- All data stays in the student's own browser on that device; nothing is stored on a server
- Only questions sent for diagnosis go to the AI
- Export, restore and permanent delete are available in Account
- Users are mostly under 18: no ads, no public profiles, no sharing without the student's action

---

## 9. Limitations and next steps

- Data does not sync across devices (no accounts yet)
- Reminders show inside the app only; push or WhatsApp reminders would come with a PW app integration
- The daily limit is kept in server memory, so it resets when Vercel starts a new instance; a shared store (e.g. Upstash Redis) would make it exact
- Next: PW test-series integration (no uploads needed), mentor view of batch-level patterns, PYQ bank matching for re-tests, validation with 10–15 aspirants

---

## 10. Acknowledgements

- Built by Aishwarya Dehariya (23MF10001)
- AI assistance: Claude (Anthropic) was used for the product spec, code and testing
- In-product AI: Google Gemini API (deployed site) and Claude (artifact version)
- Concept prototype for the PhysicsWallah APM builder screening. Not affiliated with or endorsed by Physics Wallah.
