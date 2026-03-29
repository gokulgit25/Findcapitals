// ─── Quiz State ───────────────────────────────────────────────────────────────
const state = {
  continent: null,
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  answered: false,
  timer: null,
  timeLeft: 15,
  totalTime: 15,
  history: [], // {correct, country, userAnswer, correctAnswer}
};

// ─── DOM References ────────────────────────────────────────────────────────────
const screens = {
  home: document.getElementById("screen-home"),
  quiz: document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result"),
};

// ─── Utility ──────────────────────────────────────────────────────────────────
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

// ─── Home Screen ──────────────────────────────────────────────────────────────
function initHome() {
  const grid = document.getElementById("continent-grid");
  grid.innerHTML = "";

  Object.entries(QUIZ_DATA).forEach(([key, data]) => {
    const card = document.createElement("button");
    card.className = "continent-card";
    card.dataset.continent = key;
    card.style.setProperty("--card-color", data.color);
    card.innerHTML = `
      <span class="cont-emoji">${data.emoji}</span>
      <span class="cont-label">${data.label}</span>
      <span class="cont-count">${data.questions.length} questions</span>
    `;
    card.addEventListener("click", () => startQuiz(key));
    grid.appendChild(card);
  });

  showScreen("home");
}

// ─── Quiz Setup ────────────────────────────────────────────────────────────────
function startQuiz(continentKey) {
  const data = QUIZ_DATA[continentKey];
  state.continent = continentKey;
  // Pick a balanced mix: prefer 4 easy, 4 medium, 4 hard (or all available)
  let easy = shuffle(data.questions.filter(q => q.difficulty === "easy"));
  let medium = shuffle(data.questions.filter(q => q.difficulty === "medium"));
  let hard = shuffle(data.questions.filter(q => q.difficulty === "hard"));

  if (continentKey === "all") {
    // For all: pick 5 easy, 5 medium, 5 hard
    state.questions = shuffle([...easy.slice(0, 5), ...medium.slice(0, 5), ...hard.slice(0, 5)]);
  } else {
    // Per continent: balanced up to 12
    const easyCount = Math.min(easy.length, 4);
    const medCount = Math.min(medium.length, 4);
    const hardCount = Math.min(hard.length, 4);
    state.questions = shuffle([
      ...easy.slice(0, easyCount),
      ...medium.slice(0, medCount),
      ...hard.slice(0, hardCount)
    ]);
  }

  state.currentIndex = 0;
  state.score = 0;
  state.streak = 0;
  state.maxStreak = 0;
  state.history = [];

  // Update continent badge
  document.getElementById("quiz-continent-badge").textContent =
    `${data.emoji} ${data.label}`;
  document.getElementById("quiz-continent-badge").style.setProperty("--badge-color", data.color);

  showScreen("quiz");
  renderQuestion();
}

// ─── Render Question ──────────────────────────────────────────────────────────
function renderQuestion() {
  const q = state.questions[state.currentIndex];
  state.answered = false;

  // Progress
  const total = state.questions.length;
  const current = state.currentIndex + 1;
  document.getElementById("progress-text").textContent = `${current} / ${total}`;
  document.getElementById("progress-bar-fill").style.width = `${((current - 1) / total) * 100}%`;

  // Score & streak
  document.getElementById("score-display").textContent = state.score;
  renderStreak();

  // Difficulty badge
  const diffEl = document.getElementById("difficulty-badge");
  diffEl.textContent = q.difficulty.toUpperCase();
  diffEl.className = `difficulty-badge diff-${q.difficulty}`;

  // Question
  document.getElementById("question-text").textContent = `What is the capital of ${q.country}?`;

  // Answer options (shuffled)
  const optionsEl = document.getElementById("options-grid");
  optionsEl.innerHTML = "";
  const shuffledOptions = shuffle(q.options);
  shuffledOptions.forEach((opt) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => selectAnswer(btn, opt, q.capital));
    optionsEl.appendChild(btn);
  });

  // Timer
  startTimer();

  // Animate in
  document.getElementById("question-card").classList.remove("slide-in");
  void document.getElementById("question-card").offsetWidth;
  document.getElementById("question-card").classList.add("slide-in");
}

// ─── Timer ────────────────────────────────────────────────────────────────────
function startTimer() {
  clearInterval(state.timer);
  state.timeLeft = state.totalTime;
  updateTimerUI();

  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerUI();
    if (state.timeLeft <= 0) {
      clearInterval(state.timer);
      if (!state.answered) timeUp();
    }
  }, 1000);
}

function updateTimerUI() {
  const el = document.getElementById("timer-text");
  const ring = document.getElementById("timer-ring-fill");
  el.textContent = state.timeLeft;

  const pct = state.timeLeft / state.totalTime;
  const circumference = 2 * Math.PI * 20;
  ring.style.strokeDashoffset = circumference * (1 - pct);

  el.style.color = state.timeLeft <= 5 ? "var(--danger)" : "var(--text-primary)";
  ring.style.stroke = state.timeLeft <= 5 ? "var(--danger)" :
    state.timeLeft <= 8 ? "var(--warning)" : "var(--accent)";
}

function timeUp() {
  state.answered = true;
  const q = state.questions[state.currentIndex];
  state.streak = 0;
  state.history.push({ correct: false, country: q.country, userAnswer: "⏱ Time's up!", correctAnswer: q.capital });

  // Highlight correct
  document.querySelectorAll(".option-btn").forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === q.capital) btn.classList.add("correct");
  });

  showFeedback(false, "⏱ Time's up!");
  setTimeout(nextQuestion, 2000);
}

// ─── Answer Selection ─────────────────────────────────────────────────────────
function selectAnswer(btn, selected, correct) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timer);

  const isCorrect = selected === correct;

  // Disable all buttons and show result
  document.querySelectorAll(".option-btn").forEach(b => {
    b.disabled = true;
    if (b.textContent === correct) b.classList.add("correct");
  });

  if (isCorrect) {
    btn.classList.add("correct");
    const bonus = state.timeLeft >= 10 ? 3 : state.timeLeft >= 5 ? 2 : 1;
    state.score += bonus;
    state.streak++;
    state.maxStreak = Math.max(state.streak, state.maxStreak);
    state.history.push({ correct: true, country: state.questions[state.currentIndex].country, userAnswer: selected, correctAnswer: correct });
    showFeedback(true, `+${bonus} pts${bonus === 3 ? " ⚡ Fast!" : ""}`);
  } else {
    btn.classList.add("wrong");
    state.streak = 0;
    state.history.push({ correct: false, country: state.questions[state.currentIndex].country, userAnswer: selected, correctAnswer: correct });
    showFeedback(false, `Correct: ${correct}`);
  }

  renderStreak();
  setTimeout(nextQuestion, 1800);
}

// ─── Feedback Toast ───────────────────────────────────────────────────────────
function showFeedback(correct, msg) {
  const el = document.getElementById("feedback-toast");
  el.textContent = correct ? `✓ ${msg}` : `✗ ${msg}`;
  el.className = `feedback-toast ${correct ? "correct" : "wrong"} show`;
  setTimeout(() => el.classList.remove("show"), 1600);
}

// ─── Streak Display ───────────────────────────────────────────────────────────
function renderStreak() {
  const el = document.getElementById("streak-display");
  if (state.streak >= 3) {
    el.textContent = `🔥 ${state.streak}`;
    el.classList.add("hot");
  } else {
    el.textContent = state.streak > 0 ? `⚡ ${state.streak}` : "";
    el.classList.remove("hot");
  }
}

// ─── Next Question / End ──────────────────────────────────────────────────────
function nextQuestion() {
  state.currentIndex++;
  if (state.currentIndex >= state.questions.length) {
    endQuiz();
  } else {
    renderQuestion();
  }
}

// ─── Results Screen ───────────────────────────────────────────────────────────
function endQuiz() {
  clearInterval(state.timer);
  const total = state.questions.length;
  const correct = state.history.filter(h => h.correct).length;
  const pct = Math.round((correct / total) * 100);

  document.getElementById("result-score").textContent = state.score;
  document.getElementById("result-correct").textContent = `${correct} / ${total} correct`;
  document.getElementById("result-pct").textContent = `${pct}%`;
  document.getElementById("result-streak").textContent = `Best streak: ${state.maxStreak} 🔥`;

  // Grade
  const grade = pct >= 90 ? { emoji: "🏆", text: "World Expert!", cls: "grade-gold" }
    : pct >= 70 ? { emoji: "🌟", text: "Geography Pro!", cls: "grade-silver" }
    : pct >= 50 ? { emoji: "📚", text: "Keep Learning!", cls: "grade-bronze" }
    : { emoji: "🗺️", text: "Explorer in Training", cls: "grade-basic" };

  document.getElementById("result-grade-emoji").textContent = grade.emoji;
  document.getElementById("result-grade-text").textContent = grade.text;
  document.getElementById("result-grade").className = `result-grade ${grade.cls}`;

  // Review list
  const reviewEl = document.getElementById("review-list");
  reviewEl.innerHTML = "";
  state.history.forEach(h => {
    const row = document.createElement("div");
    row.className = `review-row ${h.correct ? "rev-correct" : "rev-wrong"}`;
    row.innerHTML = `
      <span class="rev-icon">${h.correct ? "✓" : "✗"}</span>
      <span class="rev-country">${h.country}</span>
      <span class="rev-answer">${h.correct ? h.correctAnswer : `<s>${h.userAnswer}</s> → ${h.correctAnswer}`}</span>
    `;
    reviewEl.appendChild(row);
  });

  showScreen("result");
}

// ─── Bind Buttons ─────────────────────────────────────────────────────────────
document.getElementById("btn-play-again").addEventListener("click", () => {
  startQuiz(state.continent);
});
document.getElementById("btn-change-continent").addEventListener("click", initHome);
document.getElementById("btn-home-from-quiz").addEventListener("click", () => {
  clearInterval(state.timer);
  initHome();
});

// ─── Init ─────────────────────────────────────────────────────────────────────
initHome();
