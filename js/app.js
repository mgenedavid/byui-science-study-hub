/* ==========================================================================
   Science Study Hub — Minimal Router & Views
   One clean click per class. Short, direct copy everywhere.
   ========================================================================== */

import { COURSES, COURSE_MAP } from './data/courses.js?v=7';
import { CHEM352_ANKI, CHEM352_UNITS, CHEM352_DECKS, CHEM352_CARDS } from './data/chem352-cards.js';
import { CHEM106_TOPICS, CHEM106_QUESTIONS } from './data/chem106-quiz.js';
import { mountNotesVault } from './components/notesVault.js';
import { mountFlashcards } from './components/flashcards.js';
import { mountQuiz } from './components/quizEngine.js';

const appEl = document.getElementById('app');
const toastEl = document.getElementById('toast');
const themeToggleEl = document.getElementById('themeToggle');

function syncThemeButton() {
  if (!themeToggleEl) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  themeToggleEl.setAttribute('aria-pressed', String(isDark));
  themeToggleEl.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggleEl.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

themeToggleEl?.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (isDark) {
    document.documentElement.removeAttribute('data-theme');
    try { localStorage.setItem('margin-notes-theme', 'light'); } catch (e) {}
  } else {
    document.documentElement.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('margin-notes-theme', 'dark'); } catch (e) {}
  }
  syncThemeButton();
});

syncThemeButton();

let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

function renderStudyCard(c) {
  const art = c.image || `assets/cards/${c.id}.jpg`;
  return `
    <a href="#${c.id}" class="study-card">
      <span class="card-art" style="background-image:url('${art}')" aria-hidden="true"></span>
      <span class="card-scrim" aria-hidden="true"></span>
      <div class="card-top">
        <span class="card-code">${c.code}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${c.title}</div>
        <div class="card-sub">${c.summary}</div>
      </div>
      <div class="card-foot">
        <span class="card-arrow" aria-hidden="true">&rarr;</span>
      </div>
    </a>
  `;
}

function renderHome() {
  document.title = 'Margin Notes';

  const topCourses = COURSES.slice(0, 2);
  const bottomCourses = COURSES.slice(2);

  appEl.innerHTML = `
    <div class="view-enter home-wrap">
      <div class="container">
        <section class="home-intro">
          <h1>Margin Notes</h1>
          <p>Free notes, flashcards, and practice for BYU-Idaho BIO and CHEM classes.</p>
        </section>

        <nav aria-label="Courses">
          <div class="course-grid-top">
            ${topCourses.map((c) => renderStudyCard(c)).join('')}
          </div>
          <div class="course-grid-bottom">
            ${bottomCourses.map((c) => renderStudyCard(c)).join('')}
          </div>
        </nav>
      </div>
    </div>
  `;
}

function renderCourse(course, requestedTab) {
  document.title = `${course.code} — Margin Notes`;

  const validTabs = course.tabs.map((t) => t.id);
  const activeTab = validTabs.includes(requestedTab) ? requestedTab : course.defaultTab;

  function getTabCount(tabId) {
    if (tabId === 'notes') return course.notes.length;
    if (tabId === 'flashcards') return CHEM352_CARDS.length;
    if (tabId === 'quiz' && course.id === 'chem-106') return CHEM106_QUESTIONS.length;
    return '';
  }

  appEl.innerHTML = `
    <div class="view-enter" data-accent="${course.accent}">
      <section class="course-hero">
        <div class="container">
          <div class="course-code-row">
            <span>${course.code}</span>
          </div>
          <h1>${course.title}</h1>
          <p class="course-hero-desc">${course.description}</p>

          <div class="course-tabs" role="tablist" aria-label="${course.code} sections">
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
        <div class="container">
          ${
            course.studyTips
              ? `
            <aside class="course-tips" aria-label="${course.studyTips.title}">
              <h2 class="course-tips-title">${course.studyTips.title}</h2>
              <ul class="course-tips-list">
                ${course.studyTips.items
                  .map(
                    (item) => `<li><strong>${item.lead}</strong> ${item.text}</li>`
                  )
                  .join('')}
              </ul>
            </aside>
          `
              : ''
          }
          <div id="courseTabMount"></div>
        </div>
      </section>
    </div>
  `;

  appEl.querySelectorAll('[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.location.hash = `#${course.id}/${btn.getAttribute('data-tab')}`;
    });
  });

  const mountEl = appEl.querySelector('#courseTabMount');
  if (activeTab === 'notes') {
    mountNotesVault(mountEl, course);
  } else if (activeTab === 'flashcards' && course.id === 'chem-352') {
    mountFlashcards(mountEl, CHEM352_DECKS, CHEM352_CARDS, showToast, {
      anki: CHEM352_ANKI,
      units: CHEM352_UNITS,
    });
  } else if (activeTab === 'quiz' && course.id === 'chem-106') {
    mountQuiz(mountEl, {
      title: 'ACS-Style Practice',
      subtitle: 'Pick topics and choose instant feedback or a timed run.',
      calloutHtml: `
        <svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
        </svg>
        <div>Original practice questions — not official ACS items. Official guide at <a href="https://acsexamsinstitute.com/" target="_blank" rel="noopener noreferrer">acsexamsinstitute.com</a>.</div>
      `,
      topics: CHEM106_TOPICS,
      questions: CHEM106_QUESTIONS,
      secondsPerQuestion: 90,
    });
  }
}

function handleRoute() {
  const raw = window.location.hash.replace(/^#/, '') || 'home';
  const [courseId, tabId] = raw.split('/');

  if (COURSE_MAP[courseId]) {
    renderCourse(COURSE_MAP[courseId], tabId);
  } else {
    renderHome();
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', handleRoute);
handleRoute();
