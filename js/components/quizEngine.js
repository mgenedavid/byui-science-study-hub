/* ==========================================================================
   Practice Quiz Engine
   Powers both CHEM 106 (ACS-Style Practice) and BIO 180 (TA-Style Practice).
   Modes: Study Mode (instant feedback) or Timed Sprint.
   Includes weak-topic score breakdown & missed-question retry.
   ========================================================================== */

export function mountQuiz(container, config) {
  const {
    title,
    subtitle,
    calloutHtml,
    topics,
    questions,
    secondsPerQuestion = 90,
  } = config;

  let phase = 'setup'; // 'setup' | 'active' | 'results'
  let mode = 'study';  // 'study' | 'timed'
  let selectedTopics = new Set(topics);

  let sessionQs = [];
  let qIndex = 0;
  let answers = {}; // questionId -> selected option index
  let checked = {}; // questionId -> boolean (used in study mode)
  let remainingSec = 0;
  let timerId = null;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startSession(customQuestions = null) {
    stopTimer();
    const pool = customQuestions || questions.filter((q) => selectedTopics.has(q.topic));
    if (!pool.length) return;
    sessionQs = shuffle(pool);
    qIndex = 0;
    answers = {};
    checked = {};
    phase = 'active';

    if (mode === 'timed') {
      remainingSec = sessionQs.length * secondsPerQuestion;
      timerId = setInterval(() => {
        if (!document.body.contains(container)) {
          stopTimer();
          return;
        }
        remainingSec -= 1;
        const timerEl = container.querySelector('#quizTimer');
        if (timerEl) {
          timerEl.textContent = formatTime(Math.max(0, remainingSec));
          timerEl.classList.toggle('is-low', remainingSec <= 60);
        }
        if (remainingSec <= 0) {
          stopTimer();
          phase = 'results';
          render();
        }
      }, 1000);
    }

    render();
  }

  function finishSession() {
    stopTimer();
    phase = 'results';
    render();
  }

  function render() {
    if (phase === 'setup') {
      const available = questions.filter((q) => selectedTopics.has(q.topic));
      container.innerHTML = `
        <div class="quiz-shell">
          ${calloutHtml ? `<div class="callout">${calloutHtml}</div>` : ''}
          <div class="quiz-setup">
            <h3>${title}</h3>
            <p class="quiz-setup-desc">${subtitle}</p>

            <div class="quiz-config-grid">
              <div class="config-group">
                <label>Practice Mode</label>
                <div class="segmented" role="group" aria-label="Practice mode">
                  <button type="button" class="${mode === 'study' ? 'is-active' : ''}" data-mode="study">
                    Study Mode
                  </button>
                  <button type="button" class="${mode === 'timed' ? 'is-active' : ''}" data-mode="timed">
                    Timed (${Math.round(secondsPerQuestion / 60 * 10) / 10}m/q)
                  </button>
                </div>
              </div>

              <div class="config-group">
                <label>Quick Filter</label>
                <div class="segmented" role="group" aria-label="Quick topic selection">
                  <button type="button" id="quizSelectAll">All Topics</button>
                  <button type="button" id="quizClearTopics">Clear</button>
                </div>
              </div>
            </div>

            <div class="config-group" style="margin-bottom:24px;">
              <label>Topics Included (${selectedTopics.size} of ${topics.length})</label>
              <div class="topic-chips">
                ${topics
                  .map((t) => {
                    const count = questions.filter((q) => q.topic === t).length;
                    return `
                      <button
                        type="button"
                        class="topic-chip ${selectedTopics.has(t) ? 'is-active' : ''}"
                        data-topic="${t}"
                      >${t} (${count})</button>
                    `;
                  })
                  .join('')}
              </div>
            </div>

            <div class="quiz-start-row">
              <div class="quiz-start-meta">
                <strong>${available.length}</strong> ${available.length === 1 ? 'question' : 'questions'} ready
                ${mode === 'timed' && available.length ? ` · ${formatTime(available.length * secondsPerQuestion)} timer` : ''}
              </div>
              <button
                type="button"
                class="btn btn-accent"
                id="quizStart"
                ${available.length === 0 ? 'disabled' : ''}
              >Start Practice Session</button>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-mode]').forEach((btn) => {
        btn.addEventListener('click', () => {
          mode = btn.getAttribute('data-mode');
          render();
        });
      });

      container.querySelectorAll('[data-topic]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const t = btn.getAttribute('data-topic');
          if (selectedTopics.has(t)) selectedTopics.delete(t);
          else selectedTopics.add(t);
          render();
        });
      });

      container.querySelector('#quizSelectAll').addEventListener('click', () => {
        selectedTopics = new Set(topics);
        render();
      });

      container.querySelector('#quizClearTopics').addEventListener('click', () => {
        selectedTopics.clear();
        render();
      });

      container.querySelector('#quizStart').addEventListener('click', () => startSession());
      return;
    }

    if (phase === 'active') {
      const q = sessionQs[qIndex];
      const chosen = answers[q.id];
      const isChecked = mode === 'study' && Boolean(checked[q.id]);
      const pct = Math.round(((qIndex + 1) / sessionQs.length) * 100);
      const letters = ['A', 'B', 'C', 'D'];

      container.innerHTML = `
        <div class="quiz-shell">
          <div class="quiz-topbar">
            <div style="display:flex;align-items:center;gap:12px;flex:1;">
              <span style="font-size:var(--text-sm);color:var(--muted);white-space:nowrap;">
                Question <strong>${qIndex + 1}</strong> / ${sessionQs.length}
              </span>
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              ${mode === 'timed' ? `<span class="quiz-timer ${remainingSec <= 60 ? 'is-low' : ''}" id="quizTimer">${formatTime(remainingSec)}</span>` : ''}
              <button type="button" class="btn btn-ghost btn-sm" id="quizQuit">Exit</button>
            </div>
          </div>

          <div class="quiz-card">
            <div class="quiz-q-meta">
              <span class="tag tag-accent">${q.topic}</span>
              <span class="tag">${q.difficulty}</span>
            </div>

            <div class="quiz-q-text">${q.question}</div>

            <div class="quiz-options">
              ${q.options
                .map((opt, i) => {
                  let cls = 'quiz-opt';
                  if (isChecked) {
                    if (i === q.answer) cls += ' is-correct';
                    else if (i === chosen) cls += ' is-wrong';
                  } else if (i === chosen) {
                    cls += ' is-selected';
                  }
                  return `
                    <button
                      type="button"
                      class="${cls}"
                      data-opt="${i}"
                      ${isChecked ? 'disabled' : ''}
                    >
                      <span class="quiz-opt-letter">${letters[i]}</span>
                      <span>${opt}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            ${
              isChecked
                ? `
              <div class="quiz-explanation">
                <div class="quiz-explanation-title">
                  ${chosen === q.answer ? 'Correct!' : `Not quite — Correct answer is ${letters[q.answer]}`}
                </div>
                <div>${q.explanation}</div>
              </div>
            `
                : ''
            }

            <div class="quiz-footer">
              <button type="button" class="btn btn-secondary btn-sm" id="quizPrev" ${qIndex === 0 ? 'disabled' : ''}>
                &larr; Previous
              </button>
              <div style="display:flex;gap:8px;">
                ${
                  qIndex < sessionQs.length - 1
                    ? `<button type="button" class="btn btn-accent btn-sm" id="quizNext">Next Question &rarr;</button>`
                    : `<button type="button" class="btn btn-accent btn-sm" id="quizFinish">View Results</button>`
                }
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-opt'));
          answers[q.id] = idx;
          if (mode === 'study') checked[q.id] = true;
          render();
        });
      });

      container.querySelector('#quizQuit').addEventListener('click', () => {
        stopTimer();
        phase = 'setup';
        render();
      });

      container.querySelector('#quizPrev')?.addEventListener('click', () => {
        qIndex -= 1;
        render();
        window.scrollTo({ top: Math.max(0, container.offsetTop - 88), behavior: 'smooth' });
      });

      container.querySelector('#quizNext')?.addEventListener('click', () => {
        qIndex += 1;
        render();
        window.scrollTo({ top: Math.max(0, container.offsetTop - 88), behavior: 'smooth' });
      });

      container.querySelector('#quizFinish')?.addEventListener('click', () => {
        finishSession();
        window.scrollTo({ top: Math.max(0, container.offsetTop - 88), behavior: 'smooth' });
      });
      return;
    }

    // Results view
    const total = sessionQs.length;
    const correctCount = sessionQs.filter((q) => answers[q.id] === q.answer).length;
    const pct = total ? Math.round((correctCount / total) * 100) : 0;
    const missedQs = sessionQs.filter((q) => answers[q.id] !== q.answer);

    // Group by topic
    const topicStats = new Map();
    for (const q of sessionQs) {
      if (!topicStats.has(q.topic)) topicStats.set(q.topic, { right: 0, total: 0 });
      const st = topicStats.get(q.topic);
      st.total += 1;
      if (answers[q.id] === q.answer) st.right += 1;
    }
    const sortedTopics = Array.from(topicStats.entries()).sort(
      (a, b) => a[1].right / a[1].total - b[1].right / b[1].total
    );

    const letters = ['A', 'B', 'C', 'D'];

    container.innerHTML = `
      <div class="quiz-shell">
        <div class="results-card">
          <div class="results-hero">
            <div>
              <span class="tag tag-accent" style="margin-bottom:8px;">Session Summary</span>
              <h3 style="font-size:var(--text-2xl);margin-bottom:6px;">
                ${pct >= 85 ? 'Exam-Ready Momentum' : pct >= 65 ? 'Solid Progress' : 'Great Diagnostic Pass'}
              </h3>
              <p style="color:var(--ink-soft);font-size:var(--text-sm);">
                You answered <strong>${correctCount} of ${total}</strong> correctly. Topics below are sorted weakest-first so you know exactly where to review next.
              </p>
            </div>
            <div class="score-ring">
              <div class="score-ring-pct">${pct}%</div>
              <div class="score-ring-sub">${correctCount}/${total}</div>
            </div>
          </div>

          <h4 style="font-family:var(--font-sans);font-size:0.8rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--muted);margin-bottom:14px;">
            Topic Breakdown
          </h4>
          <div class="breakdown-list">
            ${sortedTopics
              .map(([topic, st]) => {
                const tp = Math.round((st.right / st.total) * 100);
                const color =
                  tp >= 80 ? 'var(--green-700)' : tp >= 50 ? 'var(--amber-800)' : 'var(--red-700)';
                return `
                  <div class="breakdown-row">
                    <strong>${topic}</strong>
                    <div class="breakdown-bar">
                      <div class="breakdown-fill" style="width:${tp}%;background:${color};"></div>
                    </div>
                    <span style="text-align:right;font-weight:600;color:${color};">${st.right}/${st.total} (${tp}%)</span>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;padding-bottom:20px;border-bottom:1px solid var(--line-soft);">
            ${missedQs.length ? `<button type="button" class="btn btn-accent" id="quizRetryMissed">Retry Missed (${missedQs.length})</button>` : ''}
            <button type="button" class="btn btn-secondary" id="quizNewSession">Configure New Session</button>
          </div>

          <div class="review-list">
            ${sessionQs
              .map((q, idx) => {
                const isRight = answers[q.id] === q.answer;
                const userAns = answers[q.id];
                return `
                  <div class="review-item ${isRight ? 'is-right' : 'is-wrong'}">
                    <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;flex-wrap:wrap;">
                      <strong>Q${idx + 1}. ${q.topic}</strong>
                      <span class="tag ${isRight ? 'tag-green' : 'tag-amber'}">
                        ${isRight ? 'Correct' : userAns === undefined ? 'Unanswered' : `You picked ${letters[userAns]} · Answer: ${letters[q.answer]}`}
                      </span>
                    </div>
                    <div style="color:var(--navy-900);margin-bottom:6px;">${q.question}</div>
                    <div style="color:var(--ink-soft);font-size:0.84rem;">${q.explanation}</div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#quizRetryMissed')?.addEventListener('click', () => {
      mode = 'study';
      startSession(missedQs);
    });

    container.querySelector('#quizNewSession').addEventListener('click', () => {
      phase = 'setup';
      render();
    });
  }

  render();
}
