/* ==========================================================================
   Inline PDF Preview Modal
   Supports local repo PDFs (`note.file`) and Google Drive links (`note.externalUrl`).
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
          <a class="btn btn-secondary btn-sm" id="pdfModalDownload" target="_blank" rel="noopener noreferrer">
            Download
          </a>
          <button class="btn btn-ghost btn-sm" id="pdfModalClose" type="button">Close</button>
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

function toDriveEmbedUrl(url) {
  const m = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  return m ? `https://drive.google.com/file/d/${m[1]}/preview` : url;
}

export function toDriveDownloadUrl(url) {
  const m = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  return m ? `https://drive.usercontent.google.com/download?id=${m[1]}&export=download` : url;
}

function toYouTubeEmbedUrl(url) {
  const m =
    url.match(/[?&]v=([^&#]+)/) ||
    url.match(/youtu\.be\/([^?&#]+)/) ||
    url.match(/youtube(?:-nocookie)?\.com\/embed\/([^?&#]+)/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` : url;
}

export function openPdfModal(note, courseCode) {
  const modal = ensureModal();
  const titleEl = modal.querySelector('#pdfModalTitle');
  const subEl = modal.querySelector('#pdfModalSub');
  const bodyEl = modal.querySelector('#pdfModalBody');
  const dlEl = modal.querySelector('#pdfModalDownload');

  titleEl.textContent = note.title;
  subEl.textContent = `${courseCode} · ${note.category}${note.size ? ` · ${note.size}` : ''}`;

  if (note.ready && note.youtubeUrl) {
    dlEl.href = note.youtubeUrl;
    dlEl.removeAttribute('download');
    dlEl.textContent = 'Open on YouTube';
    dlEl.style.display = 'inline-flex';
    bodyEl.innerHTML = `<iframe class="pdf-frame" src="${toYouTubeEmbedUrl(note.youtubeUrl)}" title="${note.title}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  } else if (note.ready && (note.externalUrl || note.file)) {
    const src = note.externalUrl ? toDriveEmbedUrl(note.externalUrl) : `${note.file}#toolbar=1`;
    dlEl.href = note.externalUrl ? toDriveDownloadUrl(note.externalUrl) : note.file;
    if (note.externalUrl) {
      dlEl.removeAttribute('download');
    } else {
      dlEl.setAttribute('download', '');
    }
    dlEl.textContent = `Download${note.size ? ` (${note.size})` : ''}`;
    dlEl.style.display = 'inline-flex';
    bodyEl.innerHTML = `<iframe class="pdf-frame" src="${src}" title="${note.title}"></iframe>`;
  } else {
    dlEl.style.display = 'none';
    bodyEl.innerHTML = `
      <div class="pdf-placeholder">
        <h3>Not uploaded yet</h3>
        <p>Add this PDF to the folder below (or link a Google Drive URL for files over 10&nbsp;MB).</p>
        <div class="code-path">${note.file || ''}</div>
        <div>
          <button class="btn btn-primary btn-sm" type="button" id="pdfPlaceholderDone">Close</button>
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
