/* ==========================================================================
   Science Study Hub — Minimal Router & Views
   One clean click per class. Short, direct copy everywhere.
   ========================================================================== */

import { COURSES, COURSE_MAP } from './data/courses.js';
import { CHEM352_DECKS, CHEM352_CARDS } from './data/chem352-cards.js';
import { CHEM106_TOPICS, CHEM106_QUESTIONS } from './data/chem106-quiz.js';
import { BIO180_TOPICS, BIO180_QUESTIONS } from './data/bio180-quiz.js';
import { mountNotesVault } from './components/notesVault.js';
import { mountFlashcards } from './components/flashcards.js';
import { mountQuiz } from './components/quizEngine.js';

const appEl = document.getElementById('app');
const headerRightEl = document.getElementById('headerRight');
const toastEl = document.getElementById('toast');

let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2400);
}

function getCourseMeta(course) {
  if (course.id === 'chem-352') return `${CHEM352_CARDS.length} cards`;
  if (course.id === 'chem-106') return `${CHEM106_QUESTIONS.length} questions`;
  if (course.id === 'bio-180') return `${BIO180_QUESTIONS.length} questions`;
  const readyCount = course.notes.filter((n) => n.ready).length;
  return readyCount ? `${readyCount} PDFs live` : `${course.notes.length} PDFs`;
}

function renderHome() {
  document.title = 'Science Study Hub';
  headerRightEl.innerHTML = '';

  appEl.innerHTML = `
    <div class="view-enter home-wrap">
      <div class="container">
        <section class="home-intro">
          <h1>Study tools for your classes.</h1>
          <p>Pick a course below for free notes, flashcards, and practice questions.</p>
        </section>

        <nav class="course-directory" aria-label="Courses">
          ${COURSES.map(
            (c) => `
            <a href="#${c.id}" class="dir-row" data-accent="${c.accent}">
              <span class="dir-code">
                <span class="subject-dot" aria-hidden="true"></span>
                ${c.code}
              </span>
              <span class="dir-main">
                <div class="dir-title">${c.title}</div>
                <div class="dir-sub">${c.summary}</div>
              </span>
              <span class="dir-meta">${getCourseMeta(c)}</span>
              <span class="dir-arrow" aria-hidden="true">&rarr;</span>
            </a>
          `
          ).join('')}
        </nav>
      </div>
    </div>
  `;
}

function renderCourse(course, requestedTab) {
  document.title = `${course.code} — Science Study Hub`;
  headerRightEl.innerHTML = `<a href="#home" class="header-back">&larr; All courses</a>`;

  const validTabs = course.tabs.map((t) => t.id);
  const activeTab = validTabs.includes(requestedTab) ? requestedTab : course.defaultTab;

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
          <div class="course-code-row">
            <span class="subject-dot" aria-hidden="true"></span>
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
        <div class="container" id="courseTabMount"></div>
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
    mountFlashcards(mountEl, CHEM352_DECKS, CHEM352_CARDS, showToast);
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
  } else if (activeTab === 'quiz' && course.id === 'bio-180') {
    mountQuiz(mountEl, {
      title: 'Practice Questions',
      subtitle: 'Pick topics to drill exam-style reasoning.',
      calloutHtml: '',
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
    renderCourse(COURSE_MAP[courseId], tabId);
  } else {
    renderHome();
  }
  window.scrollTo({ top: 0, behavior: 'instant' });
}

window.addEventListener('hashchange', handleRoute);
handleRoute();
