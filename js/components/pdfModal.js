/* ==========================================================================
   Inline PDF Preview Modal
   Previews real PDFs via iframe when `note.ready === true` and displays a
   clean, informative drop-in guide when a PDF slot is waiting to be uploaded.
   ========================================================================== */

let modalEl = null;

function ensureModal() {
  if (modalEl) return modalEl;

  modalEl = document.createElement('div');
  modalEl.className = 'modal-backdrop';
  modalEl.id = 'pdfModal';
  modalEl.setAttribute('role', 'dialog');
  modalEl.setAttribute('aria-modal', 'true');
  modalEl.setAttribute('aria-labelledby', 'pdfModalTitle');
  modalEl.innerHTML = `
    <div class="modal-dialog">
      <div class="modal-header">
        <div>
          <div class="modal-title" id="pdfModalTitle"></div>
          <div class="modal-subtitle" id="pdfModalSub"></div>
        </div>
        <div class="modal-actions">
          <a class="btn btn-secondary btn-sm" id="pdfModalDownload" download>
            Download PDF
          </a>
          <button class="btn btn-ghost btn-sm" id="pdfModalClose" type="button" aria-label="Close preview">
            Close
          </button>
        </div>
      </div>
      <div class="modal-body" id="pdfModalBody"></div>
    </div>
  `;

  document.body.appendChild(modalEl);

  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closePdfModal();
  });

  modalEl.querySelector('#pdfModalClose').addEventListener('click', closePdfModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalEl.classList.contains('is-open')) {
      closePdfModal();
    }
  });

  return modalEl;
}

export function openPdfModal(note, courseCode) {
  const modal = ensureModal();
  const titleEl = modal.querySelector('#pdfModalTitle');
  const subEl = modal.querySelector('#pdfModalSub');
  const bodyEl = modal.querySelector('#pdfModalBody');
  const dlEl = modal.querySelector('#pdfModalDownload');

  titleEl.textContent = note.title;
  subEl.textContent = `${courseCode} · ${note.category} · ${note.type}`;

  if (note.ready && note.file) {
    dlEl.href = note.file;
    dlEl.style.display = 'inline-flex';
    bodyEl.innerHTML = `
      <iframe
        class="pdf-frame"
        src="${note.file}#toolbar=1"
        title="${note.title}"
      ></iframe>
    `;
  } else {
    dlEl.style.display = 'none';
    bodyEl.innerHTML = `
      <div class="pdf-placeholder">
        <div class="pdf-placeholder-icon" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14 2 14 8 20 8"/>
            <line x1="12" y1="18" x2="12" y2="12"/>
            <polyline points="9 15 12 12 15 15"/>
          </svg>
        </div>
        <h3>Ready for your PDF</h3>
        <p>
          This note slot is wired up and waiting for your file. Once you drop your exported PDF at the path below and set <code>ready: true</code> in <code>js/data/courses.js</code>, students can preview and download it right inside this window.
        </p>
        <div class="code-path">${note.file}</div>
        <div>
          <button class="btn btn-primary btn-sm" type="button" id="pdfPlaceholderDone">Got it</button>
        </div>
      </div>
    `;
    bodyEl.querySelector('#pdfPlaceholderDone').addEventListener('click', closePdfModal);
  }

  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

export function closePdfModal() {
  if (!modalEl) return;
  modalEl.classList.remove('is-open');
  document.body.style.overflow = '';
}
