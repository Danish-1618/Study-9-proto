import { MATHS_SCIENCE_SUBJECTS } from './data/subjects-maths-science.js';
import { SST_ENGLISH_SUBJECTS, SAMPLE_PAPERS } from './data/subjects-sst-english.js';

const SUBJECTS = { ...MATHS_SCIENCE_SUBJECTS, ...SST_ENGLISH_SUBJECTS };
const SUBJECT_ORDER = ['maths', 'science', 'sst', 'english'];
const STORAGE_KEY = 'study9_progress_v1';

const DEFAULT_STATE = {
  completedChapters: [],
  bookmarks: [],
  quizAttempts: [],
  theme: 'light',
  lastChapterId: 'maths-ch1'
};

let progress = loadProgress();
let currentView = 'home';
let activeSubjectId = 'maths';
let activeChapterId = progress.lastChapterId || 'maths-ch1';
let activeReaderTab = 'notes';
let activeQuizFilter = 'all';
let activePaperMode = 'sample-papers';

// Active timed quiz state
let quizSession = null;
let quizInterval = null;

// Pomodoro state
let pomoSeconds = 25 * 60;
let pomoInterval = null;

// ---------- Helpers ----------
function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    return { ...DEFAULT_STATE, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

function getAllChapters() {
  const list = [];
  for (const sid of SUBJECT_ORDER) {
    for (const ch of SUBJECTS[sid].chapters) {
      list.push({ ...ch, subjectId: sid, subjectName: SUBJECTS[sid].name, subjectColor: SUBJECTS[sid].color });
    }
  }
  return list;
}

function findChapter(chapterId) {
  for (const sid of SUBJECT_ORDER) {
    const ch = SUBJECTS[sid].chapters.find((c) => c.id === chapterId);
    if (ch) return { subject: SUBJECTS[sid], chapter: ch };
  }
  return { subject: SUBJECTS.maths, chapter: SUBJECTS.maths.chapters[0] };
}

function getWeakAreas() {
  // Latest accuracy per chapterId; if < 75%, flag as weak area
  const latestByChapter = new Map();
  for (const attempt of progress.quizAttempts) {
    if (attempt.chapterId) {
      latestByChapter.set(attempt.chapterId, attempt);
    }
  }
  const weak = [];
  for (const [chapterId, attempt] of latestByChapter.entries()) {
    if (attempt.accuracy < 75) {
      const { subject, chapter } = findChapter(chapterId);
      weak.push({
        chapterId,
        title: chapter.title,
        number: chapter.number,
        subjectId: subject.id,
        subjectName: subject.name,
        accuracy: attempt.accuracy
      });
    }
  }
  return weak;
}

function getOverallAccuracy() {
  if (!progress.quizAttempts.length) return null;
  const totalCorrect = progress.quizAttempts.reduce((acc, a) => acc + a.score, 0);
  const totalQ = progress.quizAttempts.reduce((acc, a) => acc + a.total, 0);
  return totalQ ? Math.round((totalCorrect / totalQ) * 100) : 0;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.hidden = true;
  }, 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ---------- Navigation & Views ----------
function switchView(viewName) {
  currentView = viewName;
  document.querySelectorAll('.view').forEach((el) => el.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  // Close mobile sidebar if open
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'instant' });

  if (viewName === 'home') renderHome();
  if (viewName === 'chapters') renderChaptersWorkspace();
  if (viewName === 'quizzes') renderQuizLobby();
  if (viewName === 'papers') renderPapersView();
  if (viewName === 'progress') renderProgressView();
}

function openChapter(chapterId, tab = 'notes') {
  const { subject, chapter } = findChapter(chapterId);
  activeSubjectId = subject.id;
  activeChapterId = chapter.id;
  activeReaderTab = tab;
  progress.lastChapterId = chapter.id;
  saveProgress();
  switchView('chapters');
}

// ---------- Sidebar & Global Stats ----------
function updateSidebarStats() {
  for (const sid of SUBJECT_ORDER) {
    const subj = SUBJECTS[sid];
    const done = subj.chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
    const pct = Math.round((done / subj.chapters.length) * 100);
    const el = document.getElementById(`nav-prog-${sid}`);
    if (el) el.textContent = `${pct}%`;
  }

  const weakCount = getWeakAreas().length;
  const badge = document.getElementById('weak-count-badge');
  if (weakCount > 0) {
    badge.textContent = weakCount;
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
}

// ---------- Home View ----------
function renderHome() {
  const all = getAllChapters();
  const doneCount = all.filter((c) => progress.completedChapters.includes(c.id)).length;
  const acc = getOverallAccuracy();
  const weakAreas = getWeakAreas();

  document.getElementById('hero-chapters-done').textContent = `${doneCount} / ${all.length}`;
  document.getElementById('hero-quiz-accuracy').textContent = acc === null ? '—' : `${acc}%`;
  document.getElementById('hero-weak-topics').textContent = weakAreas.length;
  document.getElementById('hero-bookmarks').textContent = progress.bookmarks.length;

  // Revision nudge
  const nudge = document.getElementById('revision-nudge');
  if (weakAreas.length > 0) {
    const first = weakAreas[0];
    document.getElementById('revision-nudge-text').textContent =
      `You scored ${first.accuracy}% in ${first.subjectName} — ${first.title}. A quick 5-minute revision will boost your score!`;
    document.getElementById('revision-nudge-btn').onclick = () => openChapter(first.chapterId, 'notes');
    nudge.hidden = false;
  } else {
    nudge.hidden = true;
  }

  // Subjects grid
  const grid = document.getElementById('home-subjects-grid');
  grid.innerHTML = SUBJECT_ORDER.map((sid) => {
    const s = SUBJECTS[sid];
    const done = s.chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
    const pct = Math.round((done / s.chapters.length) * 100);
    return `
      <div class="subject-card" data-open-subject="${s.id}" tabindex="0" role="button">
        <div class="subject-card-top">
          <div class="subject-icon-box" style="background:${s.softBg}; color:${s.color}">${s.icon}</div>
          <span class="marks-badge">${done}/${s.chapters.length} Done</span>
        </div>
        <div>
          <h3>${s.name}</h3>
          <p>${s.description}</p>
        </div>
        <div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill" style="width:${pct}%; background:${s.color}"></div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-subject]').forEach((card) => {
    card.addEventListener('click', () => {
      activeSubjectId = card.dataset.openSubject;
      activeChapterId = SUBJECTS[activeSubjectId].chapters[0].id;
      activeReaderTab = 'notes';
      switchView('chapters');
    });
  });

  // Recommended chapters
  const recList = document.getElementById('recommended-chapters-list');
  const nextChapters = all.filter((c) => !progress.completedChapters.includes(c.id)).slice(0, 4);
  const displayRec = nextChapters.length ? nextChapters : all.slice(0, 4);
  recList.innerHTML = displayRec.map((c) => `
    <div class="quick-item">
      <div>
        <strong>${c.number}: ${escapeHtml(c.title)}</strong>
        <div class="quick-item-meta">${c.subjectName} • ${c.readTime} read</div>
      </div>
      <button class="btn btn-sm btn-secondary" data-jump-chapter="${c.id}">Study →</button>
    </div>
  `).join('');

  // Bookmarked chapters
  const bmList = document.getElementById('bookmarked-chapters-list');
  if (!progress.bookmarks.length) {
    bmList.innerHTML = `<p class="panel-hint">No chapters bookmarked yet. Click "☆ Bookmark" inside any chapter to save it here for quick exam revision.</p>`;
  } else {
    bmList.innerHTML = progress.bookmarks.map((cid) => {
      const { subject, chapter } = findChapter(cid);
      return `
        <div class="quick-item">
          <div>
            <strong>${chapter.number}: ${escapeHtml(chapter.title)}</strong>
            <div class="quick-item-meta">${subject.name}</div>
          </div>
          <button class="btn btn-sm btn-ghost" data-jump-chapter="${chapter.id}">Open</button>
        </div>
      `;
    }).join('');
  }

  document.querySelectorAll('[data-jump-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => openChapter(btn.dataset.jumpChapter));
  });

  updateSidebarStats();
}

// ---------- Chapters & Reader View ----------
function renderChapterListPanel() {
  const subject = SUBJECTS[activeSubjectId];
  document.getElementById('active-subject-title').textContent = `${subject.icon} ${subject.name}`;
  const doneInSubj = subject.chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
  document.getElementById('active-subject-count').textContent = `${doneInSubj}/${subject.chapters.length} completed`;

  const listEl = document.getElementById('chapter-items');
  listEl.innerHTML = subject.chapters.map((ch) => {
    const isDone = progress.completedChapters.includes(ch.id);
    const isActive = ch.id === activeChapterId;
    const solLabel = `${ch.solutions.length} ${ch.solutions.length === 1 ? 'Solution' : 'Solutions'}`;
    const mcqLabel = `${ch.quiz.length} ${ch.quiz.length === 1 ? 'MCQ' : 'MCQs'}`;
    return `
      <button class="chapter-item-btn ${isActive ? 'active' : ''}" data-select-chapter="${ch.id}">
        <div>
          <span class="chapter-item-title">${ch.number}: ${escapeHtml(ch.title)}</span>
          <span class="chapter-item-sub">${ch.readTime} • ${solLabel} • ${mcqLabel}</span>
        </div>
        ${isDone ? '<span class="chapter-done-check" title="Completed">✓</span>' : ''}
      </button>
    `;
  }).join('');

  listEl.querySelectorAll('[data-select-chapter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeChapterId = btn.dataset.selectChapter;
      progress.lastChapterId = activeChapterId;
      saveProgress();
      renderChaptersWorkspace();
    });
  });
}

function updateChapterCompletionUI() {
  const isCompleted = progress.completedChapters.includes(activeChapterId);
  const completeBtn = document.getElementById('complete-chapter-btn');
  completeBtn.textContent = isCompleted ? '✓ Completed' : '✓ Mark Completed';
  completeBtn.classList.toggle('completed', isCompleted);
  renderChapterListPanel();
  updateSidebarStats();
}

function renderChaptersWorkspace() {
  document.querySelectorAll('#chapter-subject-tabs .tab-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.subject === activeSubjectId);
  });

  const subject = SUBJECTS[activeSubjectId];
  if (!subject.chapters.some((c) => c.id === activeChapterId)) {
    activeChapterId = subject.chapters[0].id;
  }

  renderChapterListPanel();
  renderChapterReader();
  updateSidebarStats();
}

function renderChapterReader() {
  const { subject, chapter } = findChapter(activeChapterId);
  document.getElementById('reader-meta').textContent = `${subject.name} • ${chapter.number} • ${chapter.readTime} read`;
  document.getElementById('reader-title').textContent = chapter.title;

  const isCompleted = progress.completedChapters.includes(chapter.id);
  const completeBtn = document.getElementById('complete-chapter-btn');
  completeBtn.textContent = isCompleted ? '✓ Completed' : '✓ Mark Completed';
  completeBtn.classList.toggle('completed', isCompleted);

  const isBookmarked = progress.bookmarks.includes(chapter.id);
  const bmBtn = document.getElementById('bookmark-chapter-btn');
  bmBtn.textContent = isBookmarked ? '★ Bookmarked' : '☆ Bookmark';

  document.querySelectorAll('.reader-tab').forEach((t) => {
    t.classList.toggle('active', t.dataset.tab === activeReaderTab);
  });

  const body = document.getElementById('reader-body');

  if (activeReaderTab === 'notes') {
    body.innerHTML = `
      <p style="color:var(--text-muted); margin-bottom:1.1rem;">${escapeHtml(chapter.summary)}</p>
      ${chapter.notes.map((sec) => `
        <div class="note-section">
          <h3>${escapeHtml(sec.heading)}</h3>
          <ul class="note-list">
            ${sec.points.map((pt) => `<li>${pt}</li>`).join('')}
          </ul>
          ${sec.formula ? `<div class="formula-box"><strong>Key Formulas / Facts:</strong><br>${escapeHtml(sec.formula).replace(/\n/g, '<br>')}</div>` : ''}
          ${sec.tip ? `<div class="callout-tip"><strong>💡 Smart Exam Tip:</strong> ${escapeHtml(sec.tip)}</div>` : ''}
          ${sec.mistake ? `<div class="callout-warn"><strong>⚠️ Common Mistake to Avoid:</strong> ${escapeHtml(sec.mistake)}</div>` : ''}
        </div>
      `).join('')}
      <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-top:1rem;">
        <button class="btn btn-secondary" id="goto-solutions-inline">View NCERT Solutions →</button>
        <button class="btn btn-primary" id="launch-chapter-quiz-inline">Test Yourself: Chapter Quiz ⚡</button>
      </div>
    `;
    document.getElementById('goto-solutions-inline').onclick = () => {
      activeReaderTab = 'solutions';
      renderChapterReader();
    };
    document.getElementById('launch-chapter-quiz-inline').onclick = () => startChapterQuiz(chapter.id);
  } else if (activeReaderTab === 'solutions') {
    body.innerHTML = `
      <p class="panel-hint" style="margin-bottom:1rem;">Try solving each NCERT question yourself first — use <strong>Show Hint</strong> or reveal step-by-step solutions when stuck.</p>
      ${chapter.solutions.map((sol, idx) => `
        <div class="solution-card" data-sol-idx="${idx}">
          <div class="solution-q-header">
            <div>
              <span class="ex-tag">${escapeHtml(sol.exercise)}</span>
              <div><strong>Q:</strong> ${escapeHtml(sol.question)}</div>
            </div>
          </div>
          <div class="callout-tip" id="sol-hint-${idx}" hidden><strong>Hint:</strong> ${escapeHtml(sol.hint)}</div>
          <div class="solution-steps" id="sol-steps-${idx}"></div>
          <div class="solution-controls">
            <button class="btn btn-xs btn-ghost" data-action="hint" data-idx="${idx}">💡 Show Hint</button>
            <button class="btn btn-xs btn-secondary" data-action="next-step" data-idx="${idx}">Reveal Next Step (0/${sol.steps.length})</button>
            <button class="btn btn-xs btn-primary" data-action="show-all" data-idx="${idx}">Show Full Solution</button>
          </div>
        </div>
      `).join('')}
    `;

    const revealedCount = chapter.solutions.map(() => 0);

    const renderSteps = (idx) => {
      const sol = chapter.solutions[idx];
      const count = revealedCount[idx];
      const container = document.getElementById(`sol-steps-${idx}`);
      let html = sol.steps.slice(0, count).map((st, i) => `
        <div class="step-box"><strong>Step ${i + 1}:</strong> ${escapeHtml(st)}</div>
      `).join('');
      if (count >= sol.steps.length) {
        html += `<div class="step-box final-answer">✅ Final Answer: ${escapeHtml(sol.answer)}</div>`;
      }
      container.innerHTML = html;
      const nextBtn = body.querySelector(`[data-action="next-step"][data-idx="${idx}"]`);
      if (nextBtn) {
        nextBtn.textContent = count >= sol.steps.length
          ? 'All Steps Shown ✓'
          : `Reveal Next Step (${count}/${sol.steps.length})`;
      }
    };

    body.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const action = btn.dataset.action;
        if (action === 'hint') {
          const h = document.getElementById(`sol-hint-${idx}`);
          h.hidden = !h.hidden;
        } else if (action === 'next-step') {
          if (revealedCount[idx] < chapter.solutions[idx].steps.length) {
            revealedCount[idx]++;
            renderSteps(idx);
          }
        } else if (action === 'show-all') {
          revealedCount[idx] = chapter.solutions[idx].steps.length;
          renderSteps(idx);
        }
      });
    });
  } else if (activeReaderTab === 'chapter-quiz') {
    const prevAttempts = progress.quizAttempts.filter((a) => a.chapterId === chapter.id);
    const lastAttempt = prevAttempts[prevAttempts.length - 1];
    body.innerHTML = `
      <div class="panel" style="background:var(--surface-alt); box-shadow:none;">
        <h3>⚡ ${escapeHtml(chapter.title)} — Timed Practice Quiz</h3>
        <p>${chapter.quiz.length} NCERT-aligned MCQs • Timed Mode • Instant Score &amp; Detailed Explanations</p>
        ${lastAttempt ? `<p><strong>Last Attempt:</strong> ${lastAttempt.score}/${lastAttempt.total} (${lastAttempt.accuracy}%) on ${lastAttempt.date}</p>` : '<p class="panel-hint">You have not attempted this chapter quiz yet.</p>'}
        <button class="btn btn-primary" id="start-this-chapter-quiz">Start Chapter Quiz Now →</button>
      </div>
    `;
    document.getElementById('start-this-chapter-quiz').onclick = () => startChapterQuiz(chapter.id);
  } else if (activeReaderTab === 'important-qs') {
    body.innerHTML = `
      <p class="panel-hint" style="margin-bottom:1rem;">High-weightage CBSE exam questions for ${escapeHtml(chapter.title)}.</p>
      ${chapter.importantQuestions.map((iq, idx) => `
        <div class="paper-card" style="box-shadow:none;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.4rem;">
            <span class="marks-badge">${iq.marks} Marks</span>
            <button class="btn btn-xs btn-ghost" data-toggle-iq="${idx}">Show Model Answer</button>
          </div>
          <div><strong>Q${idx + 1}.</strong> ${escapeHtml(iq.q)}</div>
          <div class="paper-answer-box" id="iq-ans-${idx}" hidden>
            <strong>CBSE Marking Answer:</strong> ${escapeHtml(iq.a)}
          </div>
        </div>
      `).join('')}
    `;
    body.querySelectorAll('[data-toggle-iq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ans = document.getElementById(`iq-ans-${btn.dataset.toggleIq}`);
        ans.hidden = !ans.hidden;
        btn.textContent = ans.hidden ? 'Show Model Answer' : 'Hide Answer';
      });
    });
  }
}

// ---------- Quizzes View & Timed Quiz Runner ----------
function renderQuizLobby() {
  if (quizSession) {
    document.getElementById('quiz-lobby').hidden = true;
    document.getElementById('quiz-runner').hidden = false;
    document.getElementById('quiz-results').hidden = true;
    return;
  }

  document.getElementById('quiz-lobby').hidden = false;
  document.getElementById('quiz-runner').hidden = true;
  document.getElementById('quiz-results').hidden = true;

  document.querySelectorAll('[data-quiz-filter]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.quizFilter === activeQuizFilter);
  });

  const chapters = getAllChapters().filter((c) => activeQuizFilter === 'all' || c.subjectId === activeQuizFilter);
  const grid = document.getElementById('quiz-cards-grid');
  grid.innerHTML = chapters.map((ch) => {
    const attempts = progress.quizAttempts.filter((a) => a.chapterId === ch.id);
    const best = attempts.length ? Math.max(...attempts.map((a) => a.accuracy)) : null;
    return `
      <div class="quiz-lobby-card">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="marks-badge" style="color:${ch.subjectColor}">${ch.subjectName} • ${ch.number}</span>
          ${best !== null ? `<span style="font-size:0.8rem; font-weight:700; color:${best < 75 ? 'var(--warning)' : 'var(--success)'}">Best: ${best}%</span>` : ''}
        </div>
        <h3>${escapeHtml(ch.title)}</h3>
        <p style="font-size:0.85rem; color:var(--text-muted); margin:0;">${ch.quiz.length} ${ch.quiz.length === 1 ? 'MCQ' : 'MCQs'} • ${Math.max(3, ch.quiz.length)} Mins • Detailed Explanations</p>
        <button class="btn btn-sm btn-primary" style="margin-top:auto;" data-start-quiz="${ch.id}">Start Timed Quiz ⚡</button>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-start-quiz]').forEach((btn) => {
    btn.addEventListener('click', () => startChapterQuiz(btn.dataset.startQuiz));
  });
}

function startChapterQuiz(chapterId) {
  const { subject, chapter } = findChapter(chapterId);
  const durationSec = Math.max(3, chapter.quiz.length) * 60;
  launchQuizSession({
    title: `${chapter.number}: ${chapter.title}`,
    subjectId: subject.id,
    subjectName: subject.name,
    chapterId: chapter.id,
    questions: chapter.quiz.map((q) => ({ ...q, topic: chapter.title })),
    durationSec
  });
}

function startMixedChallenge() {
  const all = getAllChapters();
  const pool = [];
  for (const ch of all) {
    for (const q of ch.quiz) {
      pool.push({ ...q, topic: `${ch.subjectName}: ${ch.title}` });
    }
  }
  // Shuffle deterministically-enough with Fisher-Yates
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const selected = pool.slice(0, 12);
  launchQuizSession({
    title: 'Class 9 All-Subject Challenge',
    subjectId: 'mixed',
    subjectName: 'All Subjects',
    chapterId: null,
    questions: selected,
    durationSec: 10 * 60
  });
}

function launchQuizSession(config) {
  clearInterval(quizInterval);
  quizSession = {
    ...config,
    currentIdx: 0,
    answers: new Array(config.questions.length).fill(null),
    remainingSec: config.durationSec,
    totalDurationSec: config.durationSec
  };

  switchView('quizzes');
  document.getElementById('quiz-lobby').hidden = true;
  document.getElementById('quiz-results').hidden = true;
  document.getElementById('quiz-runner').hidden = false;

  document.getElementById('quiz-subject-badge').textContent = quizSession.subjectName;
  document.getElementById('quiz-active-title').textContent = quizSession.title;

  updateQuizTimerUI();
  quizInterval = setInterval(() => {
    if (!quizSession) return;
    quizSession.remainingSec--;
    updateQuizTimerUI();
    if (quizSession.remainingSec <= 0) {
      clearInterval(quizInterval);
      showToast('Time is up! Submitting your quiz...');
      submitQuiz();
    }
  }, 1000);

  renderQuizQuestion();
}

function updateQuizTimerUI() {
  if (!quizSession) return;
  const m = String(Math.floor(quizSession.remainingSec / 60)).padStart(2, '0');
  const s = String(quizSession.remainingSec % 60).padStart(2, '0');
  const timerEl = document.getElementById('quiz-timer');
  timerEl.textContent = `${m}:${s}`;
  timerEl.classList.toggle('low', quizSession.remainingSec <= 30);
}

function renderQuizQuestion() {
  if (!quizSession) return;
  const { questions, currentIdx, answers } = quizSession;
  const qObj = questions[currentIdx];

  const answeredCount = answers.filter((a) => a !== null).length;
  document.getElementById('quiz-progress-fill').style.width = `${(answeredCount / questions.length) * 100}%`;

  const pillsEl = document.getElementById('quiz-question-pills');
  pillsEl.innerHTML = questions.map((_, i) => `
    <button class="q-pill ${i === currentIdx ? 'current' : ''} ${answers[i] !== null ? 'answered' : ''}" data-pill-idx="${i}">${i + 1}</button>
  `).join('');

  pillsEl.querySelectorAll('[data-pill-idx]').forEach((p) => {
    p.addEventListener('click', () => {
      quizSession.currentIdx = Number(p.dataset.pillIdx);
      renderQuizQuestion();
    });
  });

  const letters = ['A', 'B', 'C', 'D'];
  const qContainer = document.getElementById('quiz-question-container');
  qContainer.innerHTML = `
    <div style="font-size:0.8rem; color:var(--text-muted); margin-bottom:0.35rem;">
      Question ${currentIdx + 1} of ${questions.length} • ${escapeHtml(qObj.topic || '')}
    </div>
    <div class="quiz-question-text">${escapeHtml(qObj.q)}</div>
    <div class="quiz-options">
      ${qObj.options.map((opt, idx) => `
        <button class="quiz-option-btn ${answers[currentIdx] === idx ? 'selected' : ''}" data-opt-idx="${idx}">
          <span class="opt-letter">${letters[idx]}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `).join('')}
    </div>
  `;

  qContainer.querySelectorAll('[data-opt-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      quizSession.answers[currentIdx] = Number(btn.dataset.optIdx);
      renderQuizQuestion();
    });
  });

  document.getElementById('quiz-prev-btn').disabled = currentIdx === 0;
  document.getElementById('quiz-next-btn').disabled = currentIdx === questions.length - 1;
}

function submitQuiz() {
  if (!quizSession) return;
  clearInterval(quizInterval);
  const session = quizSession;
  quizSession = null;

  let score = 0;
  session.questions.forEach((q, idx) => {
    if (session.answers[idx] === q.correct) score++;
  });
  const total = session.questions.length;
  const accuracy = Math.round((score / total) * 100);
  const timeTakenSec = session.totalDurationSec - session.remainingSec;

  const attempt = {
    id: `attempt-${Date.now()}`,
    title: session.title,
    subject: session.subjectName,
    chapterId: session.chapterId,
    score,
    total,
    accuracy,
    timeTakenSec,
    date: new Date().toLocaleDateString()
  };

  progress.quizAttempts.push(attempt);
  saveProgress();
  updateSidebarStats();

  document.getElementById('quiz-runner').hidden = true;
  const resultsEl = document.getElementById('quiz-results');
  resultsEl.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });

  const statusText = accuracy >= 80
    ? '🌟 Excellent Mastery! Keep it up.'
    : accuracy >= 75
      ? '👍 Good job! Review the missed explanations below.'
      : '⚠️ Needs Extra Revision — added to your Smart Progress Weak Areas.';

  resultsEl.innerHTML = `
    <div class="result-summary-card">
      <div>
        <span class="quiz-badge">${escapeHtml(session.subjectName)}</span>
        <h2>${escapeHtml(session.title)}</h2>
        <p style="margin:0; color:var(--text-muted);">${statusText}</p>
      </div>
      <div style="text-align:right;">
        <div style="font-size:2rem; font-weight:800; color:${accuracy >= 75 ? 'var(--success)' : 'var(--warning)'};">${score} / ${total} (${accuracy}%)</div>
        <div style="font-size:0.84rem; color:var(--text-muted);">Completed in ${Math.floor(timeTakenSec / 60)}m ${timeTakenSec % 60}s</div>
      </div>
    </div>

    <div style="display:flex; gap:0.65rem; flex-wrap:wrap; margin-bottom:1.25rem;">
      <button class="btn btn-primary" id="retake-last-quiz-btn">Retake Quiz ↻</button>
      ${session.chapterId ? `<button class="btn btn-secondary" id="revise-chapter-notes-btn">Revise Chapter Notes 📖</button>` : ''}
      <button class="btn btn-ghost" id="back-to-quizzes-btn">← All Quizzes</button>
    </div>

    <h3>Detailed Answer Review</h3>
    ${session.questions.map((q, idx) => {
      const userAns = session.answers[idx];
      const isCorrect = userAns === q.correct;
      return `
        <div class="review-card ${isCorrect ? 'correct' : 'wrong'}">
          <div><strong>Q${idx + 1}. ${escapeHtml(q.q)}</strong></div>
          <div style="font-size:0.9rem; margin-top:0.35rem;">
            Your Answer: <strong>${userAns === null ? 'Not answered' : escapeHtml(q.options[userAns])}</strong>
            ${isCorrect ? ' ✅' : ` ❌ &nbsp;|&nbsp; Correct Answer: <strong style="color:var(--success)">${escapeHtml(q.options[q.correct])}</strong>`}
          </div>
          <div class="review-exp"><strong>Explanation:</strong> ${escapeHtml(q.explanation)}</div>
        </div>
      `;
    }).join('')}
  `;

  document.getElementById('retake-last-quiz-btn').onclick = () => {
    if (session.chapterId) startChapterQuiz(session.chapterId);
    else startMixedChallenge();
  };
  if (session.chapterId) {
    document.getElementById('revise-chapter-notes-btn').onclick = () => openChapter(session.chapterId, 'notes');
  }
  document.getElementById('back-to-quizzes-btn').onclick = () => renderQuizLobby();
}

// ---------- Important Questions & Sample Papers View ----------
function renderPapersView() {
  const filterSubj = document.getElementById('paper-subject-filter').value;
  document.querySelectorAll('[data-paper-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.paperMode === activePaperMode);
  });

  const container = document.getElementById('papers-container');

  if (activePaperMode === 'sample-papers') {
    const filtered = SAMPLE_PAPERS.filter((p) => filterSubj === 'all' || p.subject === filterSubj);
    container.innerHTML = filtered.map((paper) => `
      <div class="paper-card">
        <div class="paper-header">
          <div>
            <span class="marks-badge">${SUBJECTS[paper.subject].name} • ${escapeHtml(paper.yearTag)}</span>
            <h3 style="margin-top:0.35rem;">${escapeHtml(paper.title)}</h3>
            <p style="margin:0; font-size:0.86rem; color:var(--text-muted);">${escapeHtml(paper.pattern)}</p>
          </div>
          <button class="btn btn-sm btn-ghost" onclick="window.print()">🖨️ Print Paper</button>
        </div>
        ${paper.questions.map((item, idx) => `
          <div class="paper-q-item">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; margin-bottom:0.3rem;">
              <span style="font-size:0.8rem; font-weight:700; color:var(--text-muted);">${escapeHtml(item.section)}</span>
              <button class="btn btn-xs btn-secondary" data-toggle-paper-ans="${paper.id}-${idx}">Show Marking Answer</button>
            </div>
            <div><strong>Q${idx + 1}.</strong> ${escapeHtml(item.q)}</div>
            <div class="paper-answer-box" id="paper-ans-${paper.id}-${idx}" hidden>
              <strong>Marking Scheme Answer:</strong> ${escapeHtml(item.answer)}
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');

    container.querySelectorAll('[data-toggle-paper-ans]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(`paper-ans-${btn.dataset.togglePaperAns}`);
        box.hidden = !box.hidden;
        btn.textContent = box.hidden ? 'Show Marking Answer' : 'Hide Answer';
      });
    });
  } else {
    const chapters = getAllChapters().filter((c) => filterSubj === 'all' || c.subjectId === filterSubj);
    container.innerHTML = chapters.map((ch) => `
      <div class="paper-card">
        <div class="paper-header">
          <div>
            <span class="marks-badge">${ch.subjectName} • ${ch.number}</span>
            <h3 style="margin-top:0.3rem;">${escapeHtml(ch.title)}</h3>
          </div>
          <button class="btn btn-xs btn-ghost" data-open-from-bank="${ch.id}">Open Chapter →</button>
        </div>
        ${ch.importantQuestions.map((iq, i) => `
          <div class="paper-q-item">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.3rem;">
              <span class="marks-badge">${iq.marks} Marks</span>
              <button class="btn btn-xs btn-secondary" data-toggle-bank-ans="${ch.id}-${i}">Show Answer</button>
            </div>
            <div><strong>Q${i + 1}.</strong> ${escapeHtml(iq.q)}</div>
            <div class="paper-answer-box" id="bank-ans-${ch.id}-${i}" hidden>
              <strong>Model Answer:</strong> ${escapeHtml(iq.a)}
            </div>
          </div>
        `).join('')}
      </div>
    `).join('');

    container.querySelectorAll('[data-toggle-bank-ans]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = document.getElementById(`bank-ans-${btn.dataset.toggleBankAns}`);
        box.hidden = !box.hidden;
        btn.textContent = box.hidden ? 'Show Answer' : 'Hide Answer';
      });
    });
    container.querySelectorAll('[data-open-from-bank]').forEach((btn) => {
      btn.addEventListener('click', () => openChapter(btn.dataset.openFromBank, 'notes'));
    });
  }
}

// ---------- Smart Progress View ----------
function renderProgressView() {
  const all = getAllChapters();
  const doneCount = all.filter((c) => progress.completedChapters.includes(c.id)).length;
  const acc = getOverallAccuracy();
  const weakAreas = getWeakAreas();

  document.getElementById('progress-kpi-grid').innerHTML = `
    <div class="kpi-card">
      <div class="stat-label">Chapters Completed</div>
      <div class="stat-value">${doneCount} / ${all.length}</div>
      <div class="quick-item-meta">${Math.round((doneCount / all.length) * 100)}% syllabus covered</div>
    </div>
    <div class="kpi-card">
      <div class="stat-label">Overall Quiz Accuracy</div>
      <div class="stat-value">${acc === null ? '—' : `${acc}%`}</div>
      <div class="quick-item-meta">${progress.quizAttempts.length} ${progress.quizAttempts.length === 1 ? 'quiz attempt' : 'quiz attempts'} logged</div>
    </div>
    <div class="kpi-card">
      <div class="stat-label">Weak Areas Flagged</div>
      <div class="stat-value" style="color:${weakAreas.length ? 'var(--warning)' : 'var(--success)'}">${weakAreas.length}</div>
      <div class="quick-item-meta">Score &lt; 75% triggers revision</div>
    </div>
    <div class="kpi-card">
      <div class="stat-label">Saved Bookmarks</div>
      <div class="stat-value">${progress.bookmarks.length}</div>
      <div class="quick-item-meta">Quick-access revision chapters</div>
    </div>
  `;

  document.getElementById('subject-mastery-bars').innerHTML = SUBJECT_ORDER.map((sid) => {
    const s = SUBJECTS[sid];
    const done = s.chapters.filter((c) => progress.completedChapters.includes(c.id)).length;
    const pct = Math.round((done / s.chapters.length) * 100);
    return `
      <div class="mastery-row">
        <div class="mastery-row-head">
          <span>${s.icon} ${s.name}</span>
          <span>${done}/${s.chapters.length} chapters (${pct}%)</span>
        </div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width:${pct}%; background:${s.color}"></div>
        </div>
      </div>
    `;
  }).join('');

  const weakEl = document.getElementById('weak-areas-list');
  if (!weakAreas.length) {
    weakEl.innerHTML = `<div class="callout-tip" style="margin:0;">🎉 No weak areas right now! Take chapter quizzes to continuously test your mastery.</div>`;
  } else {
    weakEl.innerHTML = weakAreas.map((w) => `
      <div class="quick-item" style="margin-bottom:0.5rem;">
        <div>
          <strong>${w.subjectName}: ${escapeHtml(w.title)}</strong>
          <div class="quick-item-meta">Latest Quiz Accuracy: <strong style="color:var(--warning)">${w.accuracy}%</strong></div>
        </div>
        <div style="display:flex; gap:0.4rem;">
          <button class="btn btn-xs btn-secondary" data-revise-weak="${w.chapterId}">Revise Notes</button>
          <button class="btn btn-xs btn-primary" data-retake-weak="${w.chapterId}">Retake Quiz</button>
        </div>
      </div>
    `).join('');

    weakEl.querySelectorAll('[data-revise-weak]').forEach((b) => {
      b.onclick = () => openChapter(b.dataset.reviseWeak, 'notes');
    });
    weakEl.querySelectorAll('[data-retake-weak]').forEach((b) => {
      b.onclick = () => startChapterQuiz(b.dataset.retakeWeak);
    });
  }

  const historyEl = document.getElementById('quiz-history-table');
  if (!progress.quizAttempts.length) {
    historyEl.innerHTML = `<p class="panel-hint">No quizzes taken yet. Head to <strong>Quizzes &amp; MCQs</strong> to start!</p>`;
  } else {
    const recent = [...progress.quizAttempts].reverse().slice(0, 12);
    historyEl.innerHTML = `
      <table class="history-table">
        <thead>
          <tr><th>Quiz</th><th>Subject</th><th>Score</th><th>Accuracy</th><th>Date</th></tr>
        </thead>
        <tbody>
          ${recent.map((a) => `
            <tr>
              <td><strong>${escapeHtml(a.title)}</strong></td>
              <td>${escapeHtml(a.subject)}</td>
              <td>${a.score} / ${a.total}</td>
              <td style="font-weight:700; color:${a.accuracy >= 75 ? 'var(--success)' : 'var(--warning)'}">${a.accuracy}%</td>
              <td>${escapeHtml(a.date)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `;
  }

  updateSidebarStats();
}

// ---------- Global Search ----------
function handleGlobalSearch(query) {
  const resultsBox = document.getElementById('search-results');
  const q = query.trim().toLowerCase();
  if (!q) {
    resultsBox.hidden = true;
    return;
  }

  const matches = [];
  for (const ch of getAllChapters()) {
    const haystack = [
      ch.title,
      ch.subjectName,
      ch.summary,
      ...ch.notes.map((n) => `${n.heading} ${n.points.join(' ')} ${n.formula || ''}`),
      ...ch.solutions.map((s) => s.question)
    ].join(' ').toLowerCase();

    if (haystack.includes(q)) {
      matches.push(ch);
    }
  }

  if (!matches.length) {
    resultsBox.innerHTML = `<div class="search-result-item"><span>No matching chapters or formulas found for "${escapeHtml(query)}"</span></div>`;
  } else {
    resultsBox.innerHTML = matches.slice(0, 8).map((m) => `
      <button class="search-result-item" data-search-ch="${m.id}">
        <div>
          <strong>${m.number}: ${escapeHtml(m.title)}</strong>
          <div class="quick-item-meta">${escapeHtml(m.summary.slice(0, 75))}...</div>
        </div>
        <span class="marks-badge">${m.subjectName}</span>
      </button>
    `).join('');

    resultsBox.querySelectorAll('[data-search-ch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        resultsBox.hidden = true;
        document.getElementById('global-search').value = '';
        openChapter(btn.dataset.searchCh, 'notes');
      });
    });
  }
  resultsBox.hidden = false;
}

// ---------- Offline Export / Backup ----------
function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportOfflineRevisionPack() {
  const chapters = getAllChapters();
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Study 9 — Class 9 Offline Revision Pack</title>
  <style>body{font-family:system-ui,sans-serif;max-width:900px;margin:2rem auto;padding:0 1rem;color:#1e293b;line-height:1.6}
  h1{color:#4338ca}h2{border-bottom:2px solid #e2e8f0;padding-bottom:.3rem;margin-top:2rem}
  .formula{background:#eef2ff;padding:.6rem .9rem;border-left:4px solid #4338ca;margin:.5rem 0}
  .tip{background:#ecfdf5;padding:.6rem .9rem;border-left:4px solid #059669;margin:.5rem 0}</style></head><body>
  <h1>Study 9 — Class 9 Complete Revision Notes</h1>
  <p>Generated on ${new Date().toLocaleDateString()} • Aligned with NCERT/CBSE Class 9 Syllabus</p>
  ${chapters.map((ch) => `
    <h2>${ch.subjectName} — ${ch.number}: ${escapeHtml(ch.title)}</h2>
    <p><em>${escapeHtml(ch.summary)}</em></p>
    ${ch.notes.map((n) => `
      <h3>${escapeHtml(n.heading)}</h3>
      <ul>${n.points.map((p) => `<li>${p}</li>`).join('')}</ul>
      ${n.formula ? `<div class="formula"><strong>Formulas:</strong> ${escapeHtml(n.formula)}</div>` : ''}
      ${n.tip ? `<div class="tip"><strong>Exam Tip:</strong> ${escapeHtml(n.tip)}</div>` : ''}
    `).join('')}
  `).join('')}
  </body></html>`;
  downloadFile('Study9-Class9-Revision-Pack.html', html, 'text/html');
  showToast('Downloaded Study9-Class9-Revision-Pack.html!');
}

function exportProgressJson() {
  downloadFile('study9-progress-backup.json', JSON.stringify(progress, null, 2), 'application/json');
  showToast('Progress backup exported!');
}

// ---------- Pomodoro Timer ----------
function updatePomodoroDisplay() {
  const m = String(Math.floor(pomoSeconds / 60)).padStart(2, '0');
  const s = String(pomoSeconds % 60).padStart(2, '0');
  document.getElementById('pomodoro-display').textContent = `${m}:${s}`;
}

function togglePomodoro() {
  const btn = document.getElementById('pomodoro-toggle');
  if (pomoInterval) {
    clearInterval(pomoInterval);
    pomoInterval = null;
    btn.textContent = 'Start';
  } else {
    btn.textContent = 'Pause';
    pomoInterval = setInterval(() => {
      pomoSeconds--;
      updatePomodoroDisplay();
      if (pomoSeconds <= 0) {
        clearInterval(pomoInterval);
        pomoInterval = null;
        btn.textContent = 'Start';
        pomoSeconds = 25 * 60;
        updatePomodoroDisplay();
        showToast('25-minute study session complete! Take a 5-minute break.');
      }
    }, 1000);
  }
}

// ---------- Theme & Initialization ----------
function applyTheme(theme) {
  progress.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('theme-toggle-btn').textContent = theme === 'dark' ? '☀️' : '🌙';
  saveProgress();
}

function initEventListeners() {
  // Sidebar navigation
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('[data-goto-view]').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.gotoView));
  });

  document.querySelectorAll('#sidebar-subjects .subject-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubjectId = btn.dataset.subject;
      activeChapterId = SUBJECTS[activeSubjectId].chapters[0].id;
      activeReaderTab = 'notes';
      switchView('chapters');
    });
  });

  // Mobile sidebar drawer
  document.getElementById('open-sidebar-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.add('open');
  });
  document.getElementById('close-sidebar-btn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.remove('open');
  });

  // Learn more toggle on Home
  document.getElementById('learn-more-toggle').addEventListener('click', () => {
    const about = document.getElementById('about-study9');
    about.hidden = !about.hidden;
  });

  // Chapter workspace subject tabs & reader tabs
  document.querySelectorAll('#chapter-subject-tabs .tab-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSubjectId = btn.dataset.subject;
      activeChapterId = SUBJECTS[activeSubjectId].chapters[0].id;
      renderChaptersWorkspace();
    });
  });

  document.querySelectorAll('.reader-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeReaderTab = btn.dataset.tab;
      renderChapterReader();
    });
  });

  // Complete & Bookmark buttons
  document.getElementById('complete-chapter-btn').addEventListener('click', () => {
    const idx = progress.completedChapters.indexOf(activeChapterId);
    if (idx === -1) {
      progress.completedChapters.push(activeChapterId);
      showToast('Chapter marked as completed!');
    } else {
      progress.completedChapters.splice(idx, 1);
      showToast('Chapter unmarked.');
    }
    saveProgress();
    updateChapterCompletionUI();
  });

  document.getElementById('bookmark-chapter-btn').addEventListener('click', () => {
    const idx = progress.bookmarks.indexOf(activeChapterId);
    if (idx === -1) {
      progress.bookmarks.push(activeChapterId);
      showToast('Chapter bookmarked for quick revision!');
    } else {
      progress.bookmarks.splice(idx, 1);
      showToast('Bookmark removed.');
    }
    saveProgress();
    const isBookmarked = progress.bookmarks.includes(activeChapterId);
    document.getElementById('bookmark-chapter-btn').textContent = isBookmarked ? '★ Bookmarked' : '☆ Bookmark';
  });

  document.getElementById('print-chapter-btn').addEventListener('click', () => window.print());

  // Quiz filters & controls
  document.querySelectorAll('[data-quiz-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeQuizFilter = btn.dataset.quizFilter;
      renderQuizLobby();
    });
  });

  document.getElementById('start-mixed-quiz-btn').addEventListener('click', startMixedChallenge);

  document.getElementById('quiz-prev-btn').addEventListener('click', () => {
    if (quizSession && quizSession.currentIdx > 0) {
      quizSession.currentIdx--;
      renderQuizQuestion();
    }
  });
  document.getElementById('quiz-next-btn').addEventListener('click', () => {
    if (quizSession && quizSession.currentIdx < quizSession.questions.length - 1) {
      quizSession.currentIdx++;
      renderQuizQuestion();
    }
  });
  document.getElementById('quiz-submit-btn').addEventListener('click', submitQuiz);
  document.getElementById('quiz-quit-btn').addEventListener('click', () => {
    clearInterval(quizInterval);
    quizSession = null;
    renderQuizLobby();
  });

  // Papers & Important Qs
  document.querySelectorAll('[data-paper-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activePaperMode = btn.dataset.paperMode;
      renderPapersView();
    });
  });
  document.getElementById('paper-subject-filter').addEventListener('change', renderPapersView);

  // Progress Actions
  document.getElementById('export-progress-btn').addEventListener('click', exportProgressJson);
  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    progress = { ...DEFAULT_STATE, theme: progress.theme };
    saveProgress();
    renderProgressView();
    showToast('Study progress reset.');
  });

  // Theme & Focus Mode
  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    applyTheme(progress.theme === 'dark' ? 'light' : 'dark');
  });

  const shell = document.getElementById('app-shell');
  const focusExitBtn = document.getElementById('focus-exit-btn');
  document.getElementById('focus-mode-btn').addEventListener('click', () => {
    shell.classList.add('focus-mode');
    focusExitBtn.hidden = false;
    showToast('Distraction-Free Focus Mode enabled.');
  });
  focusExitBtn.addEventListener('click', () => {
    shell.classList.remove('focus-mode');
    focusExitBtn.hidden = true;
  });

  // Search
  const searchInput = document.getElementById('global-search');
  searchInput.addEventListener('input', (e) => handleGlobalSearch(e.target.value));
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) {
      document.getElementById('search-results').hidden = true;
    }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Pomodoro
  document.getElementById('pomodoro-toggle').addEventListener('click', togglePomodoro);
  document.getElementById('pomodoro-reset').addEventListener('click', () => {
    clearInterval(pomoInterval);
    pomoInterval = null;
    pomoSeconds = 25 * 60;
    document.getElementById('pomodoro-toggle').textContent = 'Start';
    updatePomodoroDisplay();
  });

  // Download / Offline modal
  const dlModal = document.getElementById('download-modal');
  document.getElementById('open-download-modal').addEventListener('click', () => { dlModal.hidden = false; });
  document.getElementById('close-download-modal').addEventListener('click', () => { dlModal.hidden = true; });
  dlModal.addEventListener('click', (e) => { if (e.target === dlModal) dlModal.hidden = true; });

  document.getElementById('export-notes-html-btn').addEventListener('click', exportOfflineRevisionPack);
  document.getElementById('export-progress-modal-btn').addEventListener('click', exportProgressJson);
  document.getElementById('import-progress-input').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        progress = { ...DEFAULT_STATE, ...imported };
        saveProgress();
        applyTheme(progress.theme);
        switchView(currentView);
        dlModal.hidden = true;
        showToast('Study progress restored!');
      } catch {
        showToast('Invalid backup file.');
      }
    };
    reader.readAsText(file);
  });
}

// Boot
applyTheme(progress.theme);
initEventListeners();
renderHome();
