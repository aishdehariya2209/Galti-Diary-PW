# Galti Diary

**Snap your wrong answers. AI finds why you got them wrong, and re-tests you until you stop.**

Galti Diary is an AI mistake notebook for JEE and NEET aspirants, designed around the Physics Wallah (PW) ecosystem. It turns every wrong answer into a diagnosed mistake, finds the patterns behind lost marks, and closes the loop with spaced-repetition re-tests and mock-test post-mortems.

| | |
| --- | --- |
| **Author** | Aishwarya Dehariya |
| **Roll number** | 23MF10001 |
| **Built for** | PhysicsWallah · Associate Product Manager · Builder Screening |
| **Live product** | https://galtidiarypw2.vercel.app |
| **Demo video** | _add your YouTube / Drive link here_ |
| **Status** | Working prototype (concept, not an official PW product) |

> **For reviewers:** on the welcome screen, click **Explore with sample data** to open the diary of a demo NEET student, Riya, with 82 logged mistakes, two mock tests and an active 7-day plan. Your data stays in your browser, so on later visits the app opens straight to the dashboard. Use an Incognito window, or **Account → Delete all data**, to see the welcome screen again.

---

## 1. The problem

**Who it's for:** JEE/NEET aspirants, especially droppers preparing for a second attempt, who take weekly mocks on platforms like PW.

**The problem:** they lose marks to the **same avoidable mistakes** mock after mock: calculation slips, misread "NOT / EXCEPT" questions, forgotten formulas and blind guesses. After a test they check the answer key, watch the solution and move on, so the same errors come back next week. Toppers keep handwritten mistake notebooks, but those are slow to write, rarely revised, and record *what* went wrong, not *why*.

**Why it matters:** with +4/−1 marking, every avoidable error is a 5-mark swing. Avoidable marks are the cheapest marks to win back: no new chapter to learn, just a habit to fix.

## 2. The solution

1. **Capture:** log a wrong question from a photo, a screenshot or typed text in about 20 seconds.
2. **Diagnose:** AI solves the question, checks it against the answer key, and tags the root cause from 8 mistake types.
3. **Spot patterns:** see which *chapter × mistake type* combinations cost the most marks.
4. **Fix:** fresh re-tests on a spaced-repetition schedule until each mistake is closed.
5. **Post-mortem:** upload or paste a full mock result to get a report and a 7-day fix plan.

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
- **What should I do next?** Today's re-test queue and the top 3 patterns to fix, each with a *Fix now* button.
- **Am I improving?** Mock score trend and weekly repeat-mistake rate.

### Log a galti
- Photo / screenshot upload with an image-quality check (dark, blurry, too small)
- Type or paste the question, with optional options A–D
- Optional rough-work photo for step-level diagnosis
- Single-correct, multi-correct and numerical answers, or "left it blank"
- One-tap "What happened?" self-report
- Diagnosis card with confidence, a one-line reason in Hinglish or English, how to fix it, and a one-tap "change tag"
- Edge cases handled: answer key disagrees with AI, AI unsure, student was actually right, duplicate question, non-question image, AI failure (entry saved and diagnosed later)

### My Mistakes
- Table view with quick filters: Due today, Repeat offenders, Open, Improving, Closed, Starred
- Search plus filters by subject, chapter, mistake type, status and source
- Sort by importance, date or chapter
- Side panel with full details, solution, re-test history, notes, edit, star, archive and delete
- Bulk select, re-tag, archive and export (CSV or printable revision sheet)

### Re-tests (spaced repetition)

| Event | Next re-test |
| --- | --- |
| Mistake logged | Next day (same question, answer hidden) |
| Correct (1st time) | +3 days (fresh question on the same pattern) |
| Correct again on a different day | Closed, with one check after 21 days |
| Wrong at any point | Back to tomorrow |

- Daily cap (5 / 10 / 15) and a pile-up cap after missed days
- Concept gaps wait until the student marks "I've revised this"
- Soft timer, and a hard 2-minute timer for time-pressure patterns
- Report a bad question; daily streak with one free freeze per week

### Test Post-Mortem
- Paste responses and answer key (`1B 2C 3- …`) or upload result screenshots / PDF
- NEET, JEE Main, JEE Advanced and custom patterns with editable marking schemes
- Confirmation table with a warning if the score doesn't match the official one
- Bulk tagging of wrong and skipped questions
- Report: score, accuracy, attempted, wrong, marks lost, **avoidable marks lost**, marks lost by chapter and cause, mistake-type split, subject accuracy, repeated patterns, comparison with the previous test, guess quality and top 3 actions
- Editable 7-day fix plan whose daily tasks appear on the dashboard

### Patterns
- Ranked table of recurring patterns with marks at stake, repeat rate and 6-week trend
- Weakness heatmap (chapter × mistake type); click a cell to see exactly those mistakes
- Insights, a personal silly-mistake checklist and a formula sheet

### Pre-test pack
A 20-minute pack for the night before a test: top patterns to watch, highest-risk open mistakes as a re-test set, checklist, formula sheet and "Kal ke liye 3 rules".

### Account
Profile, exam and target year, explanation language, daily re-test size, next test date, export (CSV / JSON backup / revision sheet), restore from backup, reset and delete.

---

## 4. How the AI works

```
Capture → Read question → Solve twice → Answers agree? ─no→ Mark "unverified", ask for key
                                              │ yes
                                              ↓
                          Diagnose cause → Student confirms tag → Schedule re-test
```

- **Live AI (Google Gemini):** on the deployed site, the app calls a Vercel serverless function (`api/ai.js`), which calls the Gemini API. The API key stays on the server and never reaches the browser.
- With Live AI, Gemini reads the photo, solves the question twice, checks it against the key, diagnoses the mistake type and writes fresh re-test questions, which are independently re-solved before use.
- **Demo AI (fallback):** if Gemini isn't available, a rule-based engine diagnoses from the student's self-report, using built-in sample questions with solutions and a question bank for re-tests. Every feature still works; typed questions need the answer key.
- The header badge shows which mode is on: **Live AI** or **Demo AI**.
- An unverified answer is always labelled. The app never claims to be an official answer key.

---

## 5. Design

- PW-inspired look: black navigation, #FFCC00 yellow for primary actions and emphasis, white and light-grey workspace, Inter typography
- One design system across the app: type scale, spacing, cards, buttons, inputs, badges, modals, side panel, toasts and charts
- Charts with clear legends and tooltips; yellow highlights the item that matters
- Always renders in light mode, even when the browser or device prefers dark
- Responsive: desktop, tablet (820 px) and mobile (360–390 px), with a bottom tab bar on phones
- Keyboard shortcuts: `/` to search, `N` to log a galti, `Esc` to close dialogs

---

## 6. Tech stack

| Layer | Choice |
| --- | --- |
| Front end | Vanilla JavaScript and CSS in one self-contained HTML file (no framework) |
| Hosting | Vercel (static site + one serverless function), deployed from GitHub |
| Storage | Browser `localStorage`, with an in-memory fallback if storage is blocked |
| AI | Google Gemini API via `api/ai.js`; rule-based Demo AI fallback |
| Server | One Vercel Function, Node.js 18+, no dependencies |
| PDF reading | pdf.js (loaded only when a PDF is uploaded) |
| Fonts | Inter (Google Fonts) |

### Repository structure

```
public/index.html   the complete app (UI, logic, charts, demo data)
api/ai.js           Gemini proxy: keeps the key secret, checks inputs,
                    daily limit per visitor, falls back to another model if one is unavailable
vercel.json         function timeout (60 s)
package.json        marks the project as an ES module
README.md
```

---

## 7. Deploy your own copy

1. **Get a Gemini API key** at https://aistudio.google.com → *Get API key*.
2. **Import this repo in Vercel:** New Project → select the repo → Framework preset **Other**. No build command is needed: `public/` is served as the site and `api/ai.js` becomes `/api/ai`.
3. **Add environment variables** in *Project → Settings → Environment Variables*:

   | Name | Required | Value |
   | --- | --- | --- |
   | `GEMINI_API_KEY` | Yes | Your key from Google AI Studio (store it as a **Secret**) |
   | `GEMINI_MODEL` | No | Defaults to `gemini-3.7-flash`; any current Gemini model name |
   | `DAILY_LIMIT` | No | AI calls per visitor per day (default 300) |
   | `ALLOWED_ORIGIN` | No | Your site URL, to stop other sites using your key |

4. **Redeploy** after adding variables: *Deployments → ⋯ → Redeploy*. Variables only apply to new deployments.
5. **Check it works:** open `https://<your-site>/api/ai`. It should show `{"ok":true,"provider":"gemini",...}`, and the app's header badge should say **Live AI**.

**Never put the API key in `index.html` or commit it to GitHub.**

### Troubleshooting

| What you see | Cause and fix |
| --- | --- |
| Badge says **Demo AI** on the deployed site | `GEMINI_API_KEY` is missing from *this* project, or you didn't redeploy after adding it |
| Vercel error "pattern api/ai.js doesn't match any function" | `ai.js` isn't inside the `api/` folder (GitHub's web upload can flatten folders) |
| `/api/ai` shows 404 | Same as above: move `ai.js` into `api/` |
| "Saved, diagnosis pending" | Gemini quota or the daily limit was reached; entries are diagnosed automatically later |
| `model_not_found` | The model name changed; set `GEMINI_MODEL` to a current model |
| Long PDF uploads fail | Vercel limits request bodies to about 4.5 MB; upload fewer or clearer pages |

**Cost:** each logged mistake makes about 4–6 Gemini calls. Keep `DAILY_LIMIT` low on a public link.

---

## 8. Testing

Automated end-to-end tests in headless Chrome (Playwright):

- **39 flow checks:** onboarding, logging (sample, typed, photo, follow-up, duplicates, "I was right"), diary actions and filters, exports, post-mortem (validation, score-mismatch warning, report, plan, duplicate test), re-test sessions, pre-test pack, heatmap navigation, account and delete-all
- **12 Live AI checks** against a simulated AI: photo reading, double solve, key disagreement, AI unsure, failure recovery, AI re-test questions and upload extraction
- **13 Gemini checks:** the real `api/ai.js` running locally with simulated Gemini replies, covering photo reading, diagnosis, re-test questions, post-mortem uploads, quota errors, and confirming the key never reaches the browser
- **7 server-function checks:** missing key, daily limit, bad-image rejection, wrong-method rejection and model fallback
- Layout checks at desktop, tablet and phone widths with no overflow or page errors

---

## 9. Data and privacy

- All data stays in the student's own browser on that device; nothing is stored on a server
- Only questions sent for diagnosis go to the AI
- Export, restore and permanent delete are available in Account
- Most users are under 18: no ads, no public profiles, nothing shared without the student's action

---

## 10. Limitations and next steps

- No accounts yet, so data doesn't sync across devices
- Reminders show inside the app only; push or WhatsApp reminders would come with a PW app integration
- The daily AI limit is kept in server memory and resets when Vercel starts a new instance; a shared store (e.g. Upstash Redis) would make it exact
- **Next:** PW test-series integration so post-mortems need no upload, a mentor view of batch-level patterns, PYQ matching for re-tests, and validation with 10–15 aspirants

---

## 11. Acknowledgements

- Built by **Aishwarya Dehariya** (23MF10001)
- Built with the help of AI tools for drafting, coding and testing; in-product AI by the Google Gemini API
- Concept prototype for the PhysicsWallah APM builder screening. Not affiliated with or endorsed by Physics Wallah.
