/* ==========================================================================
   BYUI Science Study Hub — App Router & Views
   Pure client-side hash routing (works seamlessly on GitHub Pages & locally).
   ========================================================================== */

import { COURSES, COURSE_MAP } from './data/courses.js';
import { CHEM352_DECKS, CHEM352_CARDS } from './data/chem352-cards.js';
import { CHEM106_TOPICS, CHEM106_QUESTIONS } from './data/chem106-quiz.js';
import { BIO180_TOPICS, BIO180_QUESTIONS } from './data/bio180-quiz.js';
import { mountNotesVault } from './components/notesVault.js';
import { mountFlashcards } from './components/flashcards.js';
import { mountQuiz } from './components/quizEngine.js';

const appEl = document.getElementById('app');
const desktopNavEl = document.getElementById('desktopNav');
const mobileDrawerEl = document.getElementById('mobileDrawer');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2600);
}

function renderNav(activeRoute) {
  const navItems = [
    { hash: '#home', label: 'All Courses' },
    ...COURSES.map((c) => ({ hash: `#${c.id}`, label: c.shortCode })),
  ];

  const html = navItems
    .map(
      (item) => `
    <a href="${item.hash}" class="nav-link ${activeRoute === item.hash ? 'is-active' : ''}">
      ${item.label}
    </a>
  `
    )
    .join('');

  desktopNavEl.innerHTML = html;
  mobileDrawerEl.innerHTML = html;
  mobileDrawerEl.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => mobileDrawerEl.classList.remove('is-open'));
  });
}

function checkIcon() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  `;
}

function getCourseMetaCount(course) {
  if (course.id === 'chem-352') return `${CHEM352_CARDS.length} cards`;
  if (course.id === 'chem-106') return `${CHEM106_QUESTIONS.length} ACS-style Qs`;
  if (course.id === 'bio-180') return `${BIO180_QUESTIONS.length} TA-style Qs`;
  return `${course.notes.length} PDF slots`;
}

function renderHome() {
  document.title = 'BYUI Science Study Hub — Notes, Flashcards & Practice';
  const featured = COURSES.filter((c) => c.tier === 'featured');
  const core = COURSES.filter((c) => c.tier === 'core');

  appEl.innerHTML = `
    <div class="view-enter">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="hero-eyebrow">Open Student Study Hub &middot; BIO &amp; CHEM</div>
            <h1>Study notes and active recall built for the classes you&rsquo;re actually taking.</h1>
            <p class="hero-lead">
              Free, open-access resources for BYU-Idaho science students—ready-made <strong>CHEM 352</strong> flashcards, <strong>CHEM 106</strong> ACS-style practice quizzes, <strong>BIO 180</strong> exam-style questions, and clean downloadable PDF notes for every course.
            </p>
            <div class="hero-actions">
              <a href="#chem-352" class="btn btn-primary">Open CHEM 352 Flashcards</a>
              <a href="#chem-106" class="btn btn-secondary">Try CHEM 106 ACS Practice</a>
            </div>
          </div>

          <aside class="quick-index" aria-label="Course quick jump">
            <div class="quick-index-title">Jump straight to a class</div>
            <div class="quick-index-list">
              ${COURSES.map(
                (c) => `
                <a href="#${c.id}" class="quick-item" data-accent="${c.accent}">
                  <span class="quick-item-left">
                    <span class="quick-code">${c.shortCode}</span>
                    <span class="quick-name">${c.title}</span>
                  </span>
                  <span class="quick-meta">${getCourseMetaCount(c)}</span>
                </a>
              `
              ).join('')}
            </div>
          </aside>
        </div>
      </section>

      <section class="home-section">
        <div class="container">
          <div class="section-header">
            <div>
              <div class="section-kicker">Interactive Flagships</div>
              <h2>High-impact tools for O-Chem II &amp; Gen Chem II</h2>
            </div>
            <p class="section-sub">
              Where students spend the most prep time: ready-to-flip reaction cards for CHEM 352 and topic-tracked ACS-style quizzes for CHEM 106.
            </p>
          </div>

          <div class="course-grid-featured">
            ${featured.map((c) => renderCourseCard(c)).join('')}
          </div>

          <div class="section-header" style="margin-top:52px;">
            <div>
              <div class="section-kicker">Biology &amp; Anatomy</div>
              <h2>TA-style questions &amp; streamlined PDF notes</h2>
            </div>
            <p class="section-sub">
              BIO 180 pairs exam-style application questions with notes; BIO 181 and BIO 460 stay focused purely on fast, clutter-free PDF access.
            </p>
          </div>

          <div class="course-grid-core">
            ${core.map((c) => renderCourseCard(c)).join('')}
          </div>
        </div>
      </section>

      <section class="companion-strip">
        <div class="container">
          <div class="principles-grid">
            <div class="principle">
              <h3>Open to every student</h3>
              <p>No accounts, no paywalls, no login friction. Share the link with your study group or pull up flashcards on your phone between classes.</p>
            </div>
            <div class="principle">
              <h3>Original, ethical practice</h3>
              <p>All ACS-style and TA-style questions are 100% original study problems—designed to sharpen reasoning without hosting copyrighted exams.</p>
            </div>
            <div class="principle">
              <h3>Easy to keep updated</h3>
              <p>Drop exported PDFs into the course folders and add new flashcards or questions in a single data file—zero complex setup required.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderCourseCard(c) {
  return `
    <article class="course-card" data-accent="${c.accent}">
      <div class="course-card-top">
        <span class="course-code-pill">${c.code}</span>
        <span class="tag">${getCourseMetaCount(c)}</span>
      </div>
      <div>
        <h3>${c.title}</h3>
        <p class="course-card-desc">${c.tagline}</p>
      </div>
      <ul class="course-card-features">
        ${c.highlights.map((h) => `<li>${checkIcon()}<span>${h}</span></li>`).join('')}
      </ul>
      <div class="course-card-footer">
        <a href="#${c.id}" class="btn btn-accent btn-sm">${c.primaryToolLabel} &rarr;</a>
        ${
          c.tabs.length > 1
            ? `<a href="#${c.id}/notes" class="btn btn-ghost btn-sm">PDF Notes</a>`
            : `<span style="font-size:0.75rem;color:var(--muted);">Preview &amp; Download</span>`
        }
      </div>
    </article>
  `;
}

function renderCourse(course, requestedTab) {
  document.title = `${course.code} — ${course.title} | BYUI Science Study Hub`;
  const validTabs = course.tabs.map((t) => t.id);
  const activeTab = validTabs.includes(requestedTab) ? requestedTab : course.defaultTab;

  const statsHtml = (() => {
    if (course.id === 'chem-352') {
      return `
        <div class="course-stat">
          <div class="course-stat-val">${CHEM352_CARDS.length}</div>
          <div class="course-stat-lbl">Flashcards</div>
        </div>
        <div class="course-stat">
          <div class="course-stat-val">${course.notes.length}</div>
          <div class="course-stat-lbl">PDF Slots</div>
        </div>
      `;
    }
    if (course.id === 'chem-106') {
      return `
        <div class="course-stat">
          <div class="course-stat-val">${CHEM106_QUESTIONS.length}</div>
          <div class="course-stat-lbl">ACS-Style Qs</div>
        </div>
        <div class="course-stat">
          <div class="course-stat-val">${CHEM106_TOPICS.length}</div>
          <div class="course-stat-lbl">Core Topics</div>
        </div>
      `;
    }
    if (course.id === 'bio-180') {
      return `
        <div class="course-stat">
          <div class="course-stat-val">${BIO180_QUESTIONS.length}</div>
          <div class="course-stat-lbl">Practice Qs</div>
        </div>
        <div class="course-stat">
          <div class="course-stat-val">${course.notes.length}</div>
          <div class="course-stat-lbl">PDF Slots</div>
        </div>
      `;
    }
    return `
      <div class="course-stat">
        <div class="course-stat-val">${course.notes.length}</div>
        <div class="course-stat-lbl">PDF Slots</div>
      </div>
      <div class="course-stat">
        <div class="course-stat-val">${course.categories.length - 1}</div>
        <div class="course-stat-lbl">Categories</div>
      </div>
    `;
  })();

  function getTabCount(tabId) {
    if (tabId === 'notes') return course.notes.length;
    if (tabId === 'flashcards') return CHEM352_CARDS.length;
    if (tabId === 'quiz' && course.id === 'chem-106') return CHEM106_QUESTIONS.length;
    if (tabId === 'quiz' && course.id === 'bio-180') return BIO180_QUESTIONS.length;
    return '';
  }

  appEl.innerHTML = `
    <div class="view-enter" data-accent="${course.accent}">
      <section class="course-hero">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#home">All Courses</a>
            <span aria-hidden="true">/</span>
            <span style="color:var(--navy-900);font-weight:600;">${course.code}</span>
          </nav>

          <div class="course-hero-grid">
            <div>
              <div class="course-code-row">
                <span class="course-code-pill">${course.code}</span>
                <span class="tag">Open Access</span>
              </div>
              <h1>${course.title}</h1>
              <p class="course-hero-desc">${course.description}</p>
            </div>
            <div class="course-stats">
              ${statsHtml}
            </div>
          </div>

          <div class="course-tabs" role="tablist" aria-label="${course.code} study tools">
            ${course.tabs
              .map(
                (t) => `
              <button
                type="button"
                role="tab"
                aria-selected="${t.id === activeTab}"
                class="course-tab ${t.id === activeTab ? 'is-active' : ''}"
                data-tab="${t.id}"
              >
                ${t.label}
                <span class="tab-count">${getTabCount(t.id)}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </section>

      <section class="course-body">
        <div class="container" id="courseTabMount"></div>
      </section>
    </div>
  `;

  appEl.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextTab = btn.getAttribute('data-tab');
      window.location.hash = `#${course.id}/${nextTab}`;
    });
  });

  const mountEl = appEl.querySelector('#courseTabMount');
  if (activeTab === 'notes') {
    mountNotesVault(mountEl, course, showToast);
  } else if (activeTab === 'flashcards' && course.id === 'chem-352') {
    mountFlashcards(mountEl, CHEM352_DECKS, CHEM352_CARDS, showToast);
  } else if (activeTab === 'quiz' && course.id === 'chem-106') {
    mountQuiz(mountEl, {
      title: 'Gen Chem II — ACS-Style Practice',
      subtitle: 'Pick the topics you want to drill and choose instant feedback or a timed sprint modeled on ACS pacing.',
      calloutHtml: `
        <svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
        </svg>
        <div>
          <strong>Original ACS-Style Practice:</strong> These questions are original study problems mapped to standard ACS Gen Chem II topics—not official ACS exam items. For the official study guide, visit the <a href="https://acsexamsinstitute.com/" target="_blank" rel="noopener noreferrer">ACS Exams Institute</a>.
        </div>
      `,
      topics: CHEM106_TOPICS,
      questions: CHEM106_QUESTIONS,
      secondsPerQuestion: 90,
    });
  } else if (activeTab === 'quiz' && course.id === 'bio-180') {
    mountQuiz(mountEl, {
      title: 'BIO 180 — TA-Style Practice Questions',
      subtitle: 'Application, experimental design, and classic misconception traps written from scratch to help you think like an exam writer.',
      calloutHtml: `
        <svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
        </svg>
        <div>
          <strong>Study Tip:</strong> On BIO 180 exams, wrong answers are usually true statements that don&rsquo;t answer the question or swap one key word. All items here are original practice questions—never past or active exam questions.
        </div>
      `,
      topics: BIO180_TOPICS,
      questions: BIO180_QUESTIONS,
      secondsPerQuestion: 75,
    });
  }
}

function handleRoute() {
  const raw = window.location.hash.replace(/^#/, '') || 'home';
  const [courseId, tabId] = raw.split('/');

  if (COURSE_MAP[courseId]) {
    renderNav(`#${courseId}`);
    renderCourse(COURSE_MAP[courseId], tabId);
  } else {
    renderNav('#home');
    renderHome();
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

mobileMenuBtn?.addEventListener('click', () => {
  mobileDrawerEl.classList.toggle('is-open');
});

window.addEventListener('hashchange', handleRoute);
handleRoute();
