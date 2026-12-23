/* ==========================================================================
   Notes Vault Component — Searchable, Filterable PDF Library
   ========================================================================== */

import { openPdfModal } from './pdfModal.js';

export function mountNotesVault(container, course, showToast) {
  let query = '';
  let activeCategory = 'All';

  const uploadedCount = course.notes.filter((n) => n.ready).length;

  function render() {
    const q = query.trim().toLowerCase();
    const filtered = course.notes.filter((note) => {
      const catMatch = activeCategory === 'All' || note.category === activeCategory;
      const textMatch =
        !q ||
        note.title.toLowerCase().includes(q) ||
        note.description.toLowerCase().includes(q) ||
        note.tags.some((t) => t.toLowerCase().includes(q)) ||
        note.category.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    const groups = new Map();
    for (const note of filtered) {
      if (!groups.has(note.category)) groups.set(note.category, []);
      groups.get(note.category).push(note);
    }

    container.innerHTML = `
      ${
        uploadedCount === 0
          ? `
        <div class="callout callout-amber">
          <svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <div>
            <strong>PDF Slots Ready:</strong> Drop your ${course.code} PDF files into <code>assets/notes/${course.id}/</code> and flip <code>ready: true</code> in <code>js/data/courses.js</code> to activate instant inline preview and downloads.
          </div>
        </div>
      `
          : ''
      }

      <div class="notes-toolbar">
        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="search"
            class="search-input"
            id="notesSearch-${course.id}"
            placeholder="Search ${course.code} notes, topics, or tags..."
            value="${escapeAttr(query)}"
            aria-label="Search ${course.code} notes"
          />
        </div>

        <div class="filter-pills" role="group" aria-label="Filter notes by category">
          ${course.categories
            .map(
              (cat) => `
            <button
              type="button"
              class="filter-pill ${cat === activeCategory ? 'is-active' : ''}"
              data-cat="${escapeAttr(cat)}"
            >${escapeHtml(cat)}</button>
          `
            )
            .join('')}
        </div>
      </div>

      ${
        filtered.length === 0
          ? `
        <div class="empty-state">
          <p>No notes match your search. Try clearing the filter.</p>
        </div>
      `
          : Array.from(groups.entries())
              .map(
                ([cat, items]) => `
        <section class="notes-group">
          <div class="notes-group-header">
            <h3>${escapeHtml(cat)}</h3>
            <span class="notes-group-count">${items.length} ${items.length === 1 ? 'file' : 'files'}</span>
          </div>
          <div class="notes-list">
            ${items
              .map(
                (note) => `
              <article class="note-row">
                <div class="note-row-main">
                  <div class="pdf-badge" aria-hidden="true">PDF</div>
                  <div class="note-info">
                    <div class="note-title">${escapeHtml(note.title)}</div>
                    <div class="note-desc">${escapeHtml(note.description)}</div>
                    <div class="note-meta">
                      <span class="tag tag-accent">${escapeHtml(note.type)}</span>
                      ${note.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('')}
                      <span>${note.ready ? `Updated ${escapeHtml(note.updated)}` : 'Slot ready'}</span>
                    </div>
                  </div>
                </div>
                <div class="note-actions">
                  <button type="button" class="btn btn-secondary btn-sm" data-preview="${escapeAttr(note.id)}">
                    Preview
                  </button>
                  ${
                    note.ready
                      ? `<a class="btn btn-accent btn-sm" href="${escapeAttr(note.file)}" download>Download</a>`
                      : `<button type="button" class="btn btn-ghost btn-sm" data-pending="${escapeAttr(note.id)}">How to add</button>`
                  }
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        </section>
      `
              )
              .join('')
      }
    `;

    // Bind search preserving cursor focus
    const searchEl = container.querySelector(`#notesSearch-${course.id}`);
    if (searchEl) {
      searchEl.addEventListener('input', (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nextInput = container.querySelector(`#notesSearch-${course.id}`);
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(pos, pos);
        }
      });
    }

    container.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        render();
      });
    });

    container.querySelectorAll('[data-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const note = course.notes.find((n) => n.id === btn.getAttribute('data-preview'));
        if (note) openPdfModal(note, course.code);
      });
    });

    container.querySelectorAll('[data-pending]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const note = course.notes.find((n) => n.id === btn.getAttribute('data-pending'));
        if (note) {
          openPdfModal(note, course.code);
          if (showToast) showToast('Drop your PDF at the path shown to enable download.');
        }
      });
    });
  }

  render();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[m]);
}

function escapeAttr(str) {
  return escapeHtml(str);
}
