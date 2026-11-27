# Study 9 — Class 9 NCERT/CBSE Study Web App

**Welcome to Study 9 – Making Class 9 Simple, Smart, and Stress-Free.**

Study 9 is a lightweight, zero-build, distraction-free web application built for Class 9 students following the NCERT/CBSE syllabus. It brings **Chapter-Wise Notes**, **Step-by-Step NCERT Solutions**, **Timed Interactive Quizzes & MCQs**, **Important Questions & CBSE Sample Papers**, and a **Smart Progress Tracker** together in one place — with no login, backend server, or external dependencies required.

---

## Table of Contents

1. [Where Everything Lives (Project File Map)](#where-everything-lives-project-file-map)
2. [Every Feature Explained](#every-feature-explained)
3. [How Your Progress & Data Are Saved](#how-your-progress--data-are-saved)
4. [How to Run Locally](#how-to-run-locally)
5. [How to Publish (Deploy) to the Web](#how-to-publish-deploy-to-the-web)
6. [Further Guides](#further-guides)

---

## Where Everything Lives (Project File Map)

All project files are stored in:
`C:\Users\Lenovo\.gemini\antigravity\scratch\study-9\`

```text
study-9/
├── index.html                      # Main HTML page & layout for all 5 app views + Offline modal
├── styles.css                      # Light/Dark themes, Focus Mode, responsive layout, print rules
├── app.js                          # Core application logic, quiz timer, search, localStorage & exports
├── README.md                       # You are here — overview & quick start
├── data/
│   ├── subjects-maths-science.js   # Mathematics (7 chapters) & Science (7 chapters) NCERT content
│   └── subjects-sst-english.js     # Social Science (4 chapters), English (4 chapters) & Sample Papers
└── docs/
    ├── FEATURES-AND-ARCHITECTURE.md # Deep dive into state, UI architecture & adding new chapters
    └── DEPLOYMENT-GUIDE.md          # Step-by-step instructions to publish online for free
```

### What Each File Does

| File | Responsibility |
| :--- | :--- |
| `index.html` | Defines the sidebar navigation, top search bar, Focus Mode toggle, 5 main views (`Home`, `Chapters & Notes`, `Quizzes & MCQs`, `Important Qs & Papers`, `Smart Progress`), and the **Save & Use Study 9 Offline** modal. Loads `app.js` as an ES module (`<script type="module" src="app.js"></script>`). |
| `styles.css` | Defines the design tokens (`:root` and `[data-theme="dark"]`), subject accent colors (Mathematics, Science, Social Science, English), responsive breakpoints (`960px` and `780px`), Focus Mode rules (`.app-shell.focus-mode`), and `@media print` styling for clean note/paper printing. |
| `app.js` | Imports curriculum data from `data/`, manages navigation, search (`Ctrl+K`), progressive NCERT solution step revealing, live quiz countdowns, score calculation, weak-area detection, Pomodoro timer, and `.html` / `.json` file downloads. |
| `data/subjects-maths-science.js` | Exports `MATHS_SCIENCE_SUBJECTS` containing 7 Maths chapters (`Ch 1, 2, 4, 6, 7, 10, 11`) and 7 Science chapters (`Ch 1, 3, 5, 7, 8, 9, 10`). |
| `data/subjects-sst-english.js` | Exports `SST_ENGLISH_SUBJECTS` (History, Geography, Civics, Economics, Beehive, Moments, Grammar — 8 chapters total) and `SAMPLE_PAPERS` (4 CBSE-pattern papers). |

---

## Every Feature Explained

### 1. Home & Overview (`#view-home`)
- **Live Study Dashboard:** Shows real-time counters for **Chapters Done**, **Quiz Accuracy**, **Weak Topics**, and **Bookmarked** chapters.
- **Why Study 9? Toggle:** Expands a 6-card overview of all features inside the app.
- **Recommended Revision Nudge:** Automatically appears whenever your latest quiz score on a chapter is below **75%**, giving you a 1-click **Revise Now** button to open that chapter's notes.
- **Explore Subjects Grid:** 4 subject cards (`Mathematics`, `Science`, `Social Science`, `English`) showing completion progress bars.
- **Continue Studying & Saved Bookmarks:** Quick-jump lists for uncompleted chapters and starred chapters.

### 2. Chapter-Wise Notes (`#view-chapters` → `Chapter Notes` tab)
- Covers **22 Class 9 NCERT/CBSE chapters** across all 4 subjects.
- Each chapter includes:
  - Estimated reading time & concise chapter summary.
  - Structured bulleted concepts.
  - Highlighted **Key Formulas / Facts** boxes.
  - **Smart Exam Tip** and **Common Mistake to Avoid** callouts.
- Header actions let you **Bookmark** (`☆`/`★`), **Print Notes** (opens your browser's Print / Save as PDF dialog with sidebars hidden), or **Mark Completed** (`✓`).

### 3. Step-by-Step NCERT Solutions (`NCERT Solutions` tab inside any chapter)
- Designed so students think before seeing the final answer:
  - **Show Hint** toggles a conceptual clue without spoiling the solution.
  - **Reveal Next Step** unlocks one step at a time (`0/N` → `1/N` → ... → `Final Answer`).
  - **Show Full Solution** reveals every step and the highlighted final answer at once.

### 4. Interactive Timed Quizzes & MCQs (`#view-quizzes`)
- **22 Chapter Quizzes** (filterable by subject) + **Class 9 All-Subject Challenge** (12 randomized questions across all 4 subjects, 10-minute timer).
- **Live Countdown Timer:** Turns red when 30 seconds or fewer remain and auto-submits when the timer hits `00:00`.
- **Question Navigator Pills:** Jump freely between questions; answered questions highlight automatically.
- **Instant Results & Detailed Explanations:** Displays score, percentage accuracy, time taken, weak-area warning if `< 75%`, and a question-by-question breakdown showing your answer, the right answer, and the full explanation.

### 5. Important Questions & CBSE Sample Papers (`#view-papers`)
- **Sample Question Papers:** Previous years' CBSE-pattern previews (1-Mark MCQ/Assertion, 2M, 3M, 4M Case-Based, 5M/6M Long Answer) for Maths, Science, Social Science, and English, each with a toggleable **Marking Scheme Answer** and **Print Paper** button.
- **Exam Important Question Bank:** Aggregates curated high-weightage questions from every chapter, filterable by subject, with expandable model answers.

### 6. Smart Progress Tracker (`#view-progress`)
- Displays 4 KPI cards (**Chapters Completed**, **Overall Quiz Accuracy**, **Weak Areas Flagged**, **Saved Bookmarks**).
- **Subject-Wise Mastery:** Progress bars per subject.
- **Weak Areas & Revision Queue:** Automatically lists any chapter whose latest quiz attempt scored **below 75%**, with 1-click **Revise Notes** and **Retake Quiz** buttons.
- **Recent Quiz Attempts:** Logs your latest 12 quiz attempts with score, accuracy, and date.

### 7. Distraction-Free & Productivity Tools
- **Focus Mode (`🎯 Focus Mode`):** Hides the sidebar and top navigation bar so only the study material remains on screen, with a floating **✕ Exit Focus Mode** button.
- **Night Study / Dark Mode (`🌙` / `☀️`):** Switches the entire interface to a low-glare dark slate palette and remembers your preference.
- **Global Search (`Ctrl+K`):** Instantly searches across chapter titles, summaries, notes, formulas, and NCERT solution questions.
- **25-Minute Study Timer (Pomodoro):** Built into the bottom of the sidebar with `Start`, `Pause`, and `Reset` controls.
- **Save & Use Study 9 Offline (`⬇️ Save Study 9 Offline`):**
  - **Download Full Revision Pack (`.html`):** Generates a single standalone HTML file containing all 22 chapters' notes, formulas, and exam tips.
  - **Backup / Restore Study Progress (`.json`):** Export your completed chapters, bookmarks, and quiz history or restore them on another device/browser.

---

## How Your Progress & Data Are Saved

Study 9 stores all user state locally in your browser's `localStorage` under the key **`study9_progress_v1`**:

```json
{
  "completedChapters": ["sci-ch1"],
  "bookmarks": ["maths-ch2"],
  "quizAttempts": [
    {
      "id": "attempt-1732700000000",
      "title": "Ch 1: Number Systems",
      "subject": "Mathematics",
      "chapterId": "maths-ch1",
      "score": 3,
      "total": 4,
      "accuracy": 75,
      "timeTakenSec": 48,
      "date": "11/27/2026"
    }
  ],
  "theme": "light",
  "lastChapterId": "maths-ch1"
}
```

- Because data is stored in `localStorage`, it is private to your browser on your device. Use **Backup Study Progress (`.json`)** if you switch browsers or computers.

---

## How to Run Locally

> **Important:** Because `index.html` loads `app.js` using `<script type="module">`, opening `index.html` directly by double-clicking it (`file:///...`) will be blocked by browser CORS security for ES modules. Always serve the folder over `http://`.

### Option A: Using Python (Installed on this system)
Open PowerShell or Command Prompt and run:

```powershell
python -m http.server 8765 --bind 127.0.0.1 --directory "C:\Users\Lenovo\.gemini\antigravity\scratch\study-9"
```

Then open **`http://127.0.0.1:8765`** in any browser.

### Option B: Using VS Code
1. Open the `study-9` folder in VS Code.
2. Install the **Live Server** extension.
3. Click **Go Live** at the bottom-right corner.

---

## How to Publish (Deploy) to the Web

Because Study 9 uses **plain HTML, CSS, and standard ES Modules with zero build step** (`no npm install`, `no webpack/vite build`), deploying it to the public internet takes less than 2 minutes on any static host:

- **Netlify Drop (Fastest — No Git required):** Drag and drop the `study-9` folder onto [https://app.netlify.com/drop](https://app.netlify.com/drop) to get an instant live HTTPS URL.
- **GitHub Pages (Free forever):** Push the `study-9` folder contents to a GitHub repository and enable **Settings → Pages → Deploy from branch (`main` / `root`)**.
- **Vercel / Cloudflare Pages:** Connect your repository or upload the folder with **Build Command = empty** and **Output Directory = `.` (root)**.

See **[docs/DEPLOYMENT-GUIDE.md](docs/DEPLOYMENT-GUIDE.md)** for full click-by-click instructions.

---

## Further Guides

- **[Features & Architecture Guide](docs/FEATURES-AND-ARCHITECTURE.md)** — How the code works internally, how weak-area tracking is calculated, and templates for adding new chapters or sample papers.
- **[Web Publishing & Deployment Guide](docs/DEPLOYMENT-GUIDE.md)** — Detailed instructions for publishing Study 9 online with GitHub Pages, Netlify, Vercel, or Cloudflare Pages.
