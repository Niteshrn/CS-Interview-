import { QUESTIONS_PART1 } from './questions-part1.js';
import { QUESTIONS_PART2 } from './questions-part2.js';
import { QUESTIONS_PART3 } from './questions-part3.js';
import { QUESTIONS_PART4 } from './questions-part4.js';
import { QUESTIONS_PART5 } from './questions-part5.js';
import { QUESTIONS_PART6 } from './questions-part6.js';
import { QUESTIONS_PART7 } from './questions-part7.js';
import { QUESTIONS_PART8 } from './questions-part8.js';
import { QUESTIONS_PART9 } from './questions-part9.js';
import { QUESTIONS_PART10 } from './questions-part10.js';
import { FREE_SOURCES, CHEAT_SHEETS } from './cheatsheets.js';
import { buildQuestionsPdfBytes } from './pdf-generator.js';

const ALL_QUESTIONS = [
  ...QUESTIONS_PART1,
  ...QUESTIONS_PART2,
  ...QUESTIONS_PART3,
  ...QUESTIONS_PART4,
  ...QUESTIONS_PART5,
  ...QUESTIONS_PART6,
  ...QUESTIONS_PART7,
  ...QUESTIONS_PART8,
  ...QUESTIONS_PART9,
  ...QUESTIONS_PART10
];

const STORAGE_KEY = 'cs_chamber_state_v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ratings: parsed.ratings || {},
        bookmarks: parsed.bookmarks || {},
        notes: parsed.notes || {},
        dark: Boolean(parsed.dark)
      };
    }
  } catch {
    // ignore storage errors
  }
  return { ratings: {}, bookmarks: {}, notes: {}, dark: false };
}

let state = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

// --- DOM References ---
const readinessText = document.getElementById('readinessText');
const themeToggleBtn = document.getElementById('themeToggleBtn');
const toastEl = document.getElementById('toast');

// Interview DOM
const interviewSetupCard = document.getElementById('interviewSetupCard');
const interviewStage = document.getElementById('interviewStage');
const simLevel = document.getElementById('simLevel');
const simRound = document.getElementById('simRound');
const simCategory = document.getElementById('simCategory');
const simTimerSetting = document.getElementById('simTimerSetting');
const startInterviewBtn = document.getElementById('startInterviewBtn');
const weakOnlyBtn = document.getElementById('weakOnlyBtn');
const endSessionBtn = document.getElementById('endSessionBtn');

const stageChips = document.getElementById('stageChips');
const timerDisplay = document.getElementById('timerDisplay');
const interviewerPersona = document.getElementById('interviewerPersona');
const questionProgressText = document.getElementById('questionProgressText');
const stagePrompt = document.getElementById('stagePrompt');
const speakQuestionBtn = document.getElementById('speakQuestionBtn');
const stopSpeakBtn = document.getElementById('stopSpeakBtn');
const userDraftInput = document.getElementById('userDraftInput');
const micDictateBtn = document.getElementById('micDictateBtn');
const revealFollowupBtn = document.getElementById('revealFollowupBtn');
const revealAnswerBtn = document.getElementById('revealAnswerBtn');
const followupBox = document.getElementById('followupBox');
const followupList = document.getElementById('followupList');
const stageAnswerBox = document.getElementById('stageAnswerBox');
const prevQuestionBtn = document.getElementById('prevQuestionBtn');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');

// Library DOM
const librarySearch = document.getElementById('librarySearch');
const libCategory = document.getElementById('libCategory');
const libLevel = document.getElementById('libLevel');
const libStatus = document.getElementById('libStatus');
const libraryCount = document.getElementById('libraryCount');
const libraryList = document.getElementById('libraryList');
const exportFilteredPdfBtn = document.getElementById('exportFilteredPdfBtn');

// Resources DOM
const cheatSheetsContainer = document.getElementById('cheatSheetsContainer');
const freeSourcesList = document.getElementById('freeSourcesList');

// Session State
let sessionQueue = [];
let sessionIdx = 0;
let timerInterval = null;
let timerRemaining = 0;
let recognition = null;
let isDictating = false;

// --- Helpers ---
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toastEl.classList.add('hidden'), 2600);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateReadinessUI() {
  const masteredCount = ALL_QUESTIONS.filter((q) => state.ratings[q.id] === 'mastered').length;
  readinessText.textContent = `${masteredCount} / ${ALL_QUESTIONS.length} Mastered`;
}

function applyTheme() {
  document.body.classList.toggle('dark', state.dark);
}

themeToggleBtn.addEventListener('click', () => {
  state.dark = !state.dark;
  saveState();
  applyTheme();
});

// --- Navigation Tabs ---
function switchTab(tabName) {
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  document.getElementById(`tab-${tabName}`)?.classList.add('active');

  document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });

  if (tabName === 'library') {
    renderLibrary();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-btn, .mobile-nav-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

// --- Render Answer HTML ---
function buildAnswerHtml(q) {
  const sectionsText = q.answer.sectionsInvolved || q.answer.statutoryBasis;
  const stepsHtml =
    Array.isArray(q.answer.stepByStep) && q.answer.stepByStep.length > 0
      ? `<div class="ans-section ans-steps">
          <h4>Step-Wise Procedure</h4>
          <ol class="ans-steps-list">
            ${q.answer.stepByStep.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
          </ol>
        </div>`
      : '';

  const amendmentsHtml =
    Array.isArray(q.answer.amendments) && q.answer.amendments.length > 0
      ? `<div class="ans-section ans-amendment">
          <h4>Latest Amendments (Earlier vs. Now)</h4>
          ${q.answer.amendments
            .map(
              (a) => `<div class="amendment-item">
                <strong>${escapeHtml(a.topic)}:</strong>
                <span><strong>Earlier:</strong> ${escapeHtml(a.earlier)}</span> |
                <span><strong>Now:</strong> ${escapeHtml(a.now)}</span>
              </div>`
            )
            .join('')}
        </div>`
      : '';

  return `
    <div class="ans-section ans-sections">
      <h4>Sections, Rules, Regulations &amp; Forms Involved</h4>
      <p>${escapeHtml(sectionsText)}</p>
    </div>
    ${stepsHtml}
    ${amendmentsHtml}
    <div class="ans-section ans-summary">
      <h4>Executive Answer Summary (30-Sec Pitch)</h4>
      <p>${escapeHtml(q.answer.summary)}</p>
    </div>
    <div class="ans-section ans-junior">
      <h4>Junior CS Execution Perspective</h4>
      <p>${escapeHtml(q.answer.juniorAngle)}</p>
    </div>
    <div class="ans-section ans-senior">
      <h4>Senior CS / KMP Boardroom Strategy</h4>
      <p>${escapeHtml(q.answer.seniorAngle)}</p>
    </div>
    <div class="ans-section ans-redflag">
      <h4>Common Interview Traps &amp; Red Flags</h4>
      <p>${escapeHtml(q.answer.redFlags)}</p>
    </div>
    <div class="ans-source">Free Official Source: ${escapeHtml(q.freeSource)}</div>
  `;
}

// --- Interview Simulator Logic ---
function getPersonaForRound(round) {
  if (round.includes('Round 1')) return 'Round 1 Interviewer: Secretarial Manager / Technical Lead';
  if (round.includes('Round 2')) return 'Round 2 Interviewer: Regulatory & Compliance Director';
  if (round.includes('Round 3')) return 'Round 3 Interviewer: Big 4 Partner / MNC General Counsel';
  return 'Round 4 Interviewer: Managing Partner / Board Audit Chair';
}

function matchesLevel(q, selectedLevel) {
  if (selectedLevel === 'ALL') return true;
  if (q.level === 'Both (Multi-Level)') return true;
  return q.level === selectedLevel;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startInterviewSession({ weakOnly = false } = {}) {
  const levelVal = simLevel.value;
  const roundVal = simRound.value;
  const catVal = simCategory.value;

  let filtered = ALL_QUESTIONS.filter((q) => {
    if (!matchesLevel(q, levelVal)) return false;
    if (roundVal !== 'ALL' && q.round !== roundVal) return false;
    if (catVal !== 'ALL' && q.category !== catVal) return false;
    if (weakOnly) {
      const r = state.ratings[q.id];
      if (r === 'mastered') return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    showToast(weakOnly ? 'No unmastered questions match those filters!' : 'No questions match those filters.');
    return;
  }

  // Order by Round progression when ALL rounds selected, shuffled within each round
  if (roundVal === 'ALL') {
    const r1 = shuffleArray(filtered.filter((q) => q.round.includes('Round 1')));
    const r2 = shuffleArray(filtered.filter((q) => q.round.includes('Round 2')));
    const r3 = shuffleArray(filtered.filter((q) => q.round.includes('Round 3')));
    const r4 = shuffleArray(filtered.filter((q) => q.round.includes('Round 4')));
    sessionQueue = [...r1, ...r2, ...r3, ...r4];
  } else {
    sessionQueue = shuffleArray(filtered);
  }

  sessionIdx = 0;
  interviewSetupCard.classList.add('hidden');
  interviewStage.classList.remove('hidden');
  renderCurrentStageQuestion();
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function startTimer() {
  stopTimer();
  const secs = Number(simTimerSetting.value || 0);
  if (secs <= 0) {
    timerDisplay.textContent = 'Self-Paced';
    timerDisplay.classList.remove('urgent');
    return;
  }
  timerRemaining = secs;
  const updateDisp = () => {
    const m = Math.floor(timerRemaining / 60);
    const s = timerRemaining % 60;
    timerDisplay.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    timerDisplay.classList.toggle('urgent', timerRemaining <= 30);
  };
  updateDisp();
  timerInterval = setInterval(() => {
    if (timerRemaining > 0) {
      timerRemaining -= 1;
      updateDisp();
    } else {
      stopTimer();
      showToast('Time up! Wrap up your executive conclusion.');
    }
  }, 1000);
}

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  stopSpeakBtn.classList.add('hidden');
}

function renderCurrentStageQuestion() {
  stopSpeaking();
  const q = sessionQueue[sessionIdx];
  if (!q) return;

  const rating = state.ratings[q.id];
  const ratingBadge = rating
    ? `<span class="chip ${
        rating === 'mastered' ? 'chip-success' : rating === 'partial' ? 'chip-amber' : 'chip-danger'
      }">${rating.toUpperCase()}</span>`
    : '';

  stageChips.innerHTML = `
    <span class="chip chip-primary">${escapeHtml(q.id)}</span>
    <span class="chip">${escapeHtml(q.category)}</span>
    <span class="chip chip-purple">${escapeHtml(q.level)}</span>
    <span class="chip">${escapeHtml(q.round)}</span>
    ${ratingBadge}
  `;

  interviewerPersona.textContent = getPersonaForRound(q.round);
  questionProgressText.textContent = `Question ${sessionIdx + 1} of ${sessionQueue.length} • ${q.subtopic}`;
  stagePrompt.textContent = `"${q.interviewerPrompt}"`;

  // Load saved personal note if any
  userDraftInput.value = state.notes[q.id] || '';

  // Reset followups & answer visibility
  followupBox.classList.add('hidden');
  followupList.innerHTML = (q.followUps || [])
    .map((f) => `<li>${escapeHtml(f)}</li>`)
    .join('');

  stageAnswerBox.classList.add('hidden');
  stageAnswerBox.innerHTML = buildAnswerHtml(q);

  // Highlight selected rating
  document.querySelectorAll('[data-rate]').forEach((btn) => {
    btn.classList.toggle('selected', btn.dataset.rate === rating);
  });

  prevQuestionBtn.disabled = sessionIdx === 0;
  nextQuestionBtn.textContent = sessionIdx === sessionQueue.length - 1 ? 'Finish & Restart' : 'Next Question';

  startTimer();
}

startInterviewBtn.addEventListener('click', () => startInterviewSession({ weakOnly: false }));
weakOnlyBtn.addEventListener('click', () => startInterviewSession({ weakOnly: true }));

endSessionBtn.addEventListener('click', () => {
  stopTimer();
  stopSpeaking();
  interviewStage.classList.add('hidden');
  interviewSetupCard.classList.remove('hidden');
});

userDraftInput.addEventListener('input', () => {
  const q = sessionQueue[sessionIdx];
  if (!q) return;
  state.notes[q.id] = userDraftInput.value;
  saveState();
});

revealFollowupBtn.addEventListener('click', () => {
  followupBox.classList.toggle('hidden');
});

revealAnswerBtn.addEventListener('click', () => {
  stageAnswerBox.classList.toggle('hidden');
  if (!stageAnswerBox.classList.contains('hidden')) {
    stageAnswerBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

document.querySelectorAll('[data-rate]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const q = sessionQueue[sessionIdx];
    if (!q) return;
    state.ratings[q.id] = btn.dataset.rate;
    saveState();
    updateReadinessUI();
    document.querySelectorAll('[data-rate]').forEach((b) => {
      b.classList.toggle('selected', b === btn);
    });
    showToast(`Marked ${q.id} as ${btn.dataset.rate}`);
  });
});

prevQuestionBtn.addEventListener('click', () => {
  if (sessionIdx > 0) {
    sessionIdx -= 1;
    renderCurrentStageQuestion();
  }
});

nextQuestionBtn.addEventListener('click', () => {
  if (sessionIdx < sessionQueue.length - 1) {
    sessionIdx += 1;
    renderCurrentStageQuestion();
  } else {
    showToast('Round complete! Returning to setup.');
    stopTimer();
    stopSpeaking();
    interviewStage.classList.add('hidden');
    interviewSetupCard.classList.remove('hidden');
  }
});

// Free Web Speech API (TTS)
speakQuestionBtn.addEventListener('click', () => {
  const q = sessionQueue[sessionIdx];
  if (!q) return;
  if (!('speechSynthesis' in window)) {
    showToast('Voice read-aloud is not supported on this browser.');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(q.interviewerPrompt);
  utter.lang = 'en-IN';
  utter.rate = 0.96;
  utter.onend = () => stopSpeakBtn.classList.add('hidden');
  utter.onerror = () => stopSpeakBtn.classList.add('hidden');
  stopSpeakBtn.classList.remove('hidden');
  window.speechSynthesis.speak(utter);
});

stopSpeakBtn.addEventListener('click', stopSpeaking);

// Free Web Speech API (Microphone Dictation where browser supports it)
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRec) {
  micDictateBtn.classList.remove('hidden');
  micDictateBtn.addEventListener('click', () => {
    if (isDictating && recognition) {
      recognition.stop();
      return;
    }
    recognition = new SpeechRec();
    recognition.lang = 'en-IN';
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onstart = () => {
      isDictating = true;
      micDictateBtn.textContent = 'Stop Mic';
      showToast('Listening... speak your answer aloud');
    };
    recognition.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + ' ';
      }
      userDraftInput.value = (userDraftInput.value + ' ' + transcript).trim();
      const q = sessionQueue[sessionIdx];
      if (q) {
        state.notes[q.id] = userDraftInput.value;
        saveState();
      }
    };
    recognition.onend = () => {
      isDictating = false;
      micDictateBtn.textContent = 'Mic Dictate';
    };
    recognition.onerror = () => {
      isDictating = false;
      micDictateBtn.textContent = 'Mic Dictate';
      showToast('Microphone unavailable or permission denied.');
    };
    recognition.start();
  });
}

// --- Q&A Answer Bank Logic ---
function getFilteredLibrary() {
  const qText = librarySearch.value.trim().toLowerCase();
  const cat = libCategory.value;
  const lvl = libLevel.value;
  const st = libStatus.value;

  return ALL_QUESTIONS.filter((q) => {
    if (cat !== 'ALL' && q.category !== cat) return false;
    if (lvl !== 'ALL' && q.level !== lvl) return false;

    const rating = state.ratings[q.id];
    const isBookmarked = Boolean(state.bookmarks[q.id]);
    if (st === 'unseen' && rating) return false;
    if (st === 'review' && rating !== 'review') return false;
    if (st === 'partial' && rating !== 'partial') return false;
    if (st === 'mastered' && rating !== 'mastered') return false;
    if (st === 'bookmarked' && !isBookmarked) return false;

    if (qText) {
      const haystack = [
        q.id,
        q.category,
        q.subtopic,
        q.round,
        q.interviewerPrompt,
        q.answer.sectionsInvolved || '',
        (q.answer.stepByStep || []).join(' '),
        (q.answer.amendments || []).map((a) => `${a.topic} ${a.earlier} ${a.now}`).join(' '),
        q.answer.summary,
        q.answer.statutoryBasis,
        q.answer.juniorAngle,
        q.answer.seniorAngle,
        q.answer.redFlags
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(qText)) return false;
    }
    return true;
  });
}

function renderLibrary() {
  const list = getFilteredLibrary();
  libraryCount.textContent = `Showing ${list.length} of ${ALL_QUESTIONS.length} questions`;

  if (list.length === 0) {
    libraryList.innerHTML = `<div class="card"><p class="muted">No matching questions found. Try clearing filters or searching terms like "Sec 42", "Reg 30", "SDD", or "MGT-14".</p></div>`;
    return;
  }

  libraryList.innerHTML = list
    .map((q) => {
      const rating = state.ratings[q.id];
      const bookmarked = Boolean(state.bookmarks[q.id]);
      const statusChip = rating
        ? `<span class="chip ${
            rating === 'mastered' ? 'chip-success' : rating === 'partial' ? 'chip-amber' : 'chip-danger'
          }">${rating}</span>`
        : '';

      return `
      <article class="qa-card" data-qid="${escapeHtml(q.id)}">
        <div class="qa-card-top">
          <div class="chips">
            <span class="chip chip-primary">${escapeHtml(q.id)}</span>
            <span class="chip">${escapeHtml(q.subtopic)}</span>
            <span class="chip chip-purple">${escapeHtml(q.level)}</span>
            <span class="chip">${escapeHtml(q.round)}</span>
            ${statusChip}
          </div>
          <div class="qa-actions-mini">
            <button class="btn btn-xs btn-outline bookmark-btn" data-id="${escapeHtml(q.id)}" title="Bookmark">
              ${bookmarked ? 'Saved ★' : 'Save ☆'}
            </button>
            <button class="btn btn-xs btn-soft single-pdf-btn" data-id="${escapeHtml(q.id)}" title="Download PDF">
              PDF
            </button>
          </div>
        </div>
        <div class="qa-question-title">${escapeHtml(q.interviewerPrompt)}</div>
        <div class="qa-toggle-row">
          <button class="btn btn-sm btn-outline toggle-answer-btn">View Answer &amp; Follow-Ups</button>
        </div>
        <div class="qa-expanded hidden">
          ${
            q.followUps?.length
              ? `<div class="followup-box">
                  <h3>Follow-Up Cross-Questions</h3>
                  <ul>${q.followUps.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}</ul>
                </div>`
              : ''
          }
          <div class="answer-box">
            ${buildAnswerHtml(q)}
          </div>
        </div>
      </article>
    `;
    })
    .join('');

  // Attach listeners
  libraryList.querySelectorAll('.toggle-answer-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.qa-card');
      const exp = card.querySelector('.qa-expanded');
      const open = exp.classList.toggle('hidden');
      btn.textContent = open ? 'View Answer & Follow-Ups' : 'Hide Answer';
    });
  });

  libraryList.querySelectorAll('.bookmark-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      state.bookmarks[id] = !state.bookmarks[id];
      saveState();
      btn.textContent = state.bookmarks[id] ? 'Saved ★' : 'Save ☆';
      showToast(state.bookmarks[id] ? `Saved ${id} to revision bookmarks` : `Removed ${id} from bookmarks`);
    });
  });

  libraryList.querySelectorAll('.single-pdf-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = ALL_QUESTIONS.find((item) => item.id === btn.dataset.id);
      if (!q) return;
      downloadPdf({
        filename: `${q.id}-${q.subtopic.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}.pdf`,
        title: `CS Prep Sheet: ${q.id} - ${q.subtopic}`,
        subtitle: `${q.category} | ${q.level} | ${q.round}`,
        questions: [q],
        includeSources: false
      });
    });
  });
}

[librarySearch, libCategory, libLevel, libStatus].forEach((el) => {
  el.addEventListener('input', renderLibrary);
  el.addEventListener('change', renderLibrary);
});

// --- PDF Downloads ---
function downloadPdf({ filename, title, subtitle, questions, includeSources = true }) {
  if (!questions || questions.length === 0) {
    showToast('No questions available for this PDF.');
    return;
  }
  const bytes = buildQuestionsPdfBytes({
    title,
    subtitle,
    questions,
    freeSources: includeSources ? FREE_SOURCES : []
  });
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showToast(`Downloaded ${filename} (${questions.length} Q&As)`);
}

exportFilteredPdfBtn.addEventListener('click', () => {
  const list = getFilteredLibrary();
  downloadPdf({
    filename: 'CS-Filtered-QA-Booklet.pdf',
    title: 'CS Interview Chamber - Filtered Q&A Booklet',
    subtitle: `Filtered selection (${list.length} Questions) - Companies Act 2013 & SEBI`,
    questions: list
  });
});

document.querySelectorAll('[data-pdf-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const preset = btn.dataset.pdfPreset;
    if (preset === 'all') {
      downloadPdf({
        filename: 'CS-Master-Interview-Compendium.pdf',
        title: 'CS Master Interview Compendium (All Rounds)',
        subtitle: 'Companies Act 2013, MCA Rules, Secretarial Standards & SEBI Regulations',
        questions: ALL_QUESTIONS
      });
    } else if (preset === 'ca') {
      downloadPdf({
        filename: 'CS-Companies-Act-2013-QA.pdf',
        title: 'Companies Act 2013, MCA Rules & SS-1/SS-2 Q&A',
        subtitle: 'Big Firm & MNC Technical and Scenario Questions',
        questions: ALL_QUESTIONS.filter((q) => q.category === 'Companies Act & Rules')
      });
    } else if (preset === 'sebi') {
      downloadPdf({
        filename: 'CS-SEBI-Regulations-QA.pdf',
        title: 'SEBI Listed Entity Compliances Q&A Booklet',
        subtitle: 'LODR 2015, PIT 2015, SAST 2011, ICDR 2018, Buyback & Delisting',
        questions: ALL_QUESTIONS.filter((q) => q.category === 'SEBI Regulations')
      });
    } else if (preset === 'senior') {
      downloadPdf({
        filename: 'CS-Senior-Boardroom-MNC-QA.pdf',
        title: 'Senior CS, KMP & MNC Boardroom Scenarios',
        subtitle: 'Rounds 3 & 4: FEMA, IBC, Forensic/Fraud, RPTs & Partner Strategy',
        questions: ALL_QUESTIONS.filter(
          (q) => q.level === 'Senior CS' || q.level === 'Both (Multi-Level)'
        )
      });
    } else if (preset === 'junior') {
      downloadPdf({
        filename: 'CS-Junior-Filings-Foundations-QA.pdf',
        title: 'Junior CS Statutory Filings & Foundations',
        subtitle: 'Forms, Clear-Day Rules, Secretarial Standards & Routine LODR',
        questions: ALL_QUESTIONS.filter(
          (q) => q.level === 'Junior CS' || q.level === 'Both (Multi-Level)'
        )
      });
    } else if (preset === 'hr') {
      downloadPdf({
        filename: 'CS-HR-Situational-Interview-QA.pdf',
        title: 'CS HR, Ethics & Situation-Based Interview Pack',
        subtitle: 'Round 4 Behavioral, Career Pitch, Salary & Crisis Scenarios',
        questions: ALL_QUESTIONS.filter((q) => q.category === 'HR, Ethics & Situation Round')
      });
    } else if (preset === 'revision') {
      const rev = ALL_QUESTIONS.filter(
        (q) =>
          state.bookmarks[q.id] ||
          state.ratings[q.id] === 'review' ||
          state.ratings[q.id] === 'partial'
      );
      if (rev.length === 0) {
        showToast('Bookmark questions or mark Needs Review / Partial first!');
        return;
      }
      downloadPdf({
        filename: 'CS-My-Revision-Booklet.pdf',
        title: 'My Personal CS Interview Revision Booklet',
        subtitle: 'Bookmarked & Needs-Review Questions',
        questions: rev
      });
    }
  });
});

// --- Render Cheat Sheets & Free Sources ---
function renderResources() {
  cheatSheetsContainer.innerHTML = CHEAT_SHEETS.map(
    (sheet) => `
    <div class="cheat-block">
      <h3>${escapeHtml(sheet.title)}</h3>
      <div class="cheat-table-wrap">
        <table class="cheat-table">
          <thead>
            <tr>
              <th style="width: 34%;">Provision / Form</th>
              <th>Threshold / Timeline / Key Rule</th>
            </tr>
          </thead>
          <tbody>
            ${sheet.rows
              .map(
                (r) => `
              <tr>
                <td><strong>${escapeHtml(r.item)}</strong></td>
                <td>${escapeHtml(r.rule)}</td>
              </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>`
  ).join('');

  freeSourcesList.innerHTML = FREE_SOURCES.map(
    (s) => `
    <div class="source-card">
      <div class="chips">
        <span class="chip chip-success">${escapeHtml(s.cost)}</span>
      </div>
      <h3>${escapeHtml(s.name)}</h3>
      <div class="source-org">${escapeHtml(s.org)}</div>
      <p class="muted">${escapeHtml(s.bestFor)}</p>
      <a class="source-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.url)}</a>
    </div>`
  ).join('');
}

// --- Init ---
applyTheme();
updateReadinessUI();
renderResources();
renderLibrary();

// Register Service Worker for offline mobile PWA (always check latest sw.js & auto-refresh on update)
if ('serviceWorker' in navigator) {
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });

  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js', { updateViaCache: 'none' })
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {
        // ignore if opened via file://
      });
  });
}
