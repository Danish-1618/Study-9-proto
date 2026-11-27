# Study 9 — Features, Architecture & Content Authoring Guide

This guide explains how Study 9 works under the hood so you can easily understand, customize, or expand the syllabus content.

---

## 1. Architecture Overview

Study 9 is a **client-side Single-Page Application (SPA)** built with native browser technologies:

- **No bundler or framework:** Pure HTML5, CSS3 custom properties, and Vanilla JavaScript ES Modules (`import` / `export`).
- **Why this matters:**
  - Zero `node_modules` or build failures.
  - Instant page loads and easy hosting on any static web server.
  - Easy to edit any chapter directly in `data/*.js` and refresh the browser.

### Data Flow

```text
data/subjects-maths-science.js ──┐
                                 ├──► app.js (SUBJECTS + SAMPLE_PAPERS)
data/subjects-sst-english.js ────┘         │
                                           ├──► Renders 5 SPA views into index.html
localStorage ('study9_progress_v1') ◄──────┘    (Home, Chapters, Quizzes, Papers, Progress)
```

---

## 2. View Structure in `index.html` & `app.js`

Only one `<section class="view">` has the `.active` class at any moment. Navigation is controlled by `switchView(viewName)`:

| View ID | Sidebar Button | Render Function in `app.js` | Purpose |
| :--- | :--- | :--- | :--- |
| `#view-home` | `Home & Overview` | `renderHome()` | Hero stats, revision nudge, subject cards, recommended & bookmarked chapters |
| `#view-chapters` | `Chapters & Notes` | `renderChaptersWorkspace()` + `renderChapterReader()` | Subject tabs, chapter list sidebar, 4 reader sub-tabs (`notes`, `solutions`, `chapter-quiz`, `important-qs`) |
| `#view-quizzes` | `Quizzes & MCQs` | `renderQuizLobby()`, `launchQuizSession()`, `submitQuiz()` | Subject filter, Mixed Challenge, live timed MCQ runner, instant explanation review |
| `#view-papers` | `Important Qs & Papers` | `renderPapersView()` | Toggles between `sample-papers` and `important-bank` with subject filter |
| `#view-progress` | `Smart Progress` | `renderProgressView()` | KPIs, subject mastery bars, weak areas list, quiz history table |

---

## 3. How Key Algorithms & Interactive Systems Work

### A. Smart Weak-Area Detection (`getWeakAreas()`)
1. Every time a chapter quiz is submitted, `submitQuiz()` records an entry in `progress.quizAttempts`.
2. `getWeakAreas()` iterates through `progress.quizAttempts` in order and keeps the **latest** attempt for each `chapterId` (so retaking a quiz and scoring higher clears the weak-area warning).
3. Any chapter whose latest `accuracy < 75` is flagged as a weak area:
   - Increments the sidebar warning badge (`#weak-count-badge`).
   - Triggers the **Recommended Revision** banner on the Home view.
   - Appears in **Smart Progress → Weak Areas & Revision Queue** with **Revise Notes** and **Retake Quiz** buttons.

> **Tip:** To change the mastery threshold from `75%` to `80%`, update `attempt.accuracy < 75` inside `getWeakAreas()` in `app.js`.

### B. Progressive NCERT Solution Step Revealer
Inside `renderChapterReader()` (`activeReaderTab === 'solutions'`):
- Each question maintains its own `revealedCount[idx]` counter in memory.
- **Show Hint** toggles `#sol-hint-${idx}`.
- **Reveal Next Step** increments `revealedCount[idx]` and renders steps `1..count`. Once all steps are revealed, it appends the green `Final Answer` box.
- **Mark Completed** uses `updateChapterCompletionUI()`, which updates only the button, chapter list checkmarks, and sidebar percentages — **preserving** any hints or solution steps you currently have open.

### C. Timed Quiz Engine
- Chapter quizzes allocate `Math.max(3, chapter.quiz.length)` minutes (minimum 3 minutes).
- The **Class 9 All-Subject Challenge** (`startMixedChallenge()`) pools all MCQs across all 22 chapters, shuffles them with Fisher-Yates, selects 12 questions, and sets a 10-minute (`600s`) timer.
- `quizInterval` ticks once per second; at `<= 30` seconds the timer turns red (`.timer-value.low`), and at `0` it automatically calls `submitQuiz()`.

### D. Global Search (`handleGlobalSearch()`)
- Bound to `#global-search` and keyboard shortcut `Ctrl+K` (or `Cmd+K` on macOS).
- Searches across each chapter's `title`, `subjectName`, `summary`, note `heading`s, note `points`, `formula` strings, and NCERT `solutions` questions, displaying up to 8 instant clickable results.

### E. Offline Export & Backup (`exportOfflineRevisionPack()` / `exportProgressJson()`)
- **Full Revision Pack (`.html`):** Dynamically builds a standalone, self-styled HTML document from all chapters and downloads it as `Study9-Class9-Revision-Pack.html` using `Blob` + `URL.createObjectURL()`.
- **Backup / Restore (`.json`):** Exports `progress` as `study9-progress-backup.json` and lets users restore it via `<input type="file" id="import-progress-input">`.

---

## 4. Theme & Print Customization (`styles.css`)

- **Color Tokens:** Defined under `:root` (Light Mode) and `[data-theme="dark"]` (Dark Mode) at the top of `styles.css`.
- **Subject Accent Variables:** `--maths`, `--science`, `--sst`, `--english` (plus `*-bg` soft backgrounds).
- **Focus Mode:** Clicking `🎯 Focus Mode` adds `.focus-mode` to `#app-shell`, hiding `.sidebar` and `.topbar` and centering `.main-content` at `max-width: 960px`.
- **Print / Save as PDF:** `@media print` automatically hides navigation, buttons, and sidebars so `Print Notes` and `Print Paper` produce clean printable pages.

---

## 5. How to Add More Chapters or Sample Papers

All syllabus data lives in `data/subjects-maths-science.js` and `data/subjects-sst-english.js`. You can add a new chapter to any subject's `chapters` array using this exact structure:

```js
{
  id: 'maths-ch3', // Must be unique across all subjects
  number: 'Ch 3',
  title: 'Coordinate Geometry',
  readTime: '5 min',
  summary: 'Cartesian plane, x-axis, y-axis, quadrants, and plotting points (x, y).',
  notes: [
    {
      heading: '1. The Cartesian Plane',
      points: [
        '<strong>Abscissa:</strong> x-coordinate (distance from y-axis).',
        '<strong>Ordinate:</strong> y-coordinate (distance from x-axis).'
      ],
      formula: 'Origin = (0, 0)  |  Quadrants: I (+,+), II (-,+), III (-,-), IV (+,-)',
      tip: 'A point on the x-axis always has y = 0: (x, 0).',
      mistake: 'Do not swap (x, y) — (2, 5) is different from (5, 2).'
    }
  ],
  solutions: [
    {
      exercise: 'NCERT Ex 3.1 • Q1',
      question: 'In which quadrant does the point (−2, 4) lie?',
      hint: 'Check the signs: x is negative, y is positive.',
      steps: [
        'x-coordinate = −2 (negative), y-coordinate = 4 (positive).',
        'Points of the form (−, +) lie in Quadrant II.'
      ],
      answer: 'Quadrant II'
    }
  ],
  quiz: [
    {
      q: 'What are the coordinates of the origin?',
      options: ['(1, 1)', '(0, 1)', '(1, 0)', '(0, 0)'],
      correct: 3, // 0-based index of the correct option
      explanation: 'The x-axis and y-axis intersect at (0, 0).'
    }
  ],
  importantQuestions: [
    {
      marks: 2,
      q: 'Write the coordinates of a point lying on the y-axis at a distance of 5 units below the origin.',
      a: '(0, −5)'
    }
  ]
}
```

Once saved, refresh the browser — Study 9 automatically includes the new chapter in:
- Home progress counts and subject cards
- Chapter list & reader
- Quizzes & MCQs lobby + Mixed All-Subject Challenge
- Exam Important Question Bank
- Global Search & Offline Revision Pack export
