/* ==========================================================================
   Notes Vault Component — Clean Grouped PDF List
   ========================================================================== */

import { openPdfModal, toDriveDownloadUrl } from './pdfModal.js';

export function mountNotesVault(container, course) {
  let activeCategory = 'All';

  function render() {
    const filtered = course.notes.filter(
      (note) => activeCategory === 'All' || note.category === activeCategory
    );

    const groups = new Map();
    for (const note of filtered) {
      if (!groups.has(note.category)) groups.set(note.category, []);
      groups.get(note.category).push(note);
    }

    container.innerHTML = `
      ${
        course.categories.length > 2
          ? `
        <div class="notes-toolbar">
          <div class="filter-pills" role="group" aria-label="Filter by unit">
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
      `
          : ''
      }

      ${Array.from(groups.entries())
        .map(
          ([cat, items]) => `
        <section class="notes-group">
          <div class="notes-group-header">
            <h3>${escapeHtml(cat)}</h3>
          </div>
          <div class="notes-list">
            ${items
              .map(
                (note) => `
              <article class="note-row">
                <div class="note-row-main">
                  <div class="pdf-badge ${note.ready ? '' : 'is-pending'}" aria-hidden="true">${note.youtubeUrl ? 'VID' : 'PDF'}</div>
                  <div class="note-info">
                    <div class="note-title">${escapeHtml(note.title)}</div>
                    <div class="note-sub">${escapeHtml(note.meta)}</div>
                  </div>
                </div>
                <div class="note-actions">
                  ${
                    note.ready
                      ? note.youtubeUrl
                        ? `
                          <button type="button" class="btn btn-secondary btn-sm" data-preview="${escapeAttr(note.id)}">Watch</button>
                          <a class="btn btn-accent btn-sm" href="${escapeAttr(note.youtubeUrl)}" target="_blank" rel="noopener noreferrer">YouTube</a>
                        `
                        : `
                          <button type="button" class="btn btn-secondary btn-sm" data-preview="${escapeAttr(note.id)}">View</button>
                          <a class="btn btn-accent btn-sm" href="${escapeAttr(note.externalUrl ? toDriveDownloadUrl(note.externalUrl) : note.file)}" ${note.externalUrl ? 'target="_blank" rel="noopener noreferrer"' : 'download'}>Download${note.size ? ` (${escapeHtml(note.size)})` : ''}</a>
                        `
                      : `<span class="tag">Soon</span>`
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
        .join('')}
    `;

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
