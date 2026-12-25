/* ==========================================================================
   CHEM 352 Interactive Flashcard Trainer
   Supports: deck filtering, reverse mode (Reagents → Product vs.
   Product → Reagents), shuffle, Got It / Still Learning queue,
   keyboard shortcuts (Space, ←, →), and full reference list toggle.
   ========================================================================== */

import { openPdfModal, toDriveDownloadUrl } from './pdfModal.js';

export function mountFlashcards(container, decks, allCards, showToast, options = {}) {
  const { anki = null, units = [] } = options;
  let activeDeck = 'All Units';
  let mode = 'predict-product'; // 'predict-product' | 'predict-reagent'
  let showList = false;

  let queue = [];
  let index = 0;
  let flipped = false;
  let mastered = new Set();
  let reviewCount = 0;
  let keyHandler = null;

  function buildQueue(cardsSource) {
    queue = [...cardsSource];
    index = 0;
    flipped = false;
  }

  function filteredCards() {
    return activeDeck === 'All Units'
      ? allCards
      : allCards.filter((c) => c.deck === activeDeck);
  }

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function resetDeck() {
    mastered = new Set();
    reviewCount = 0;
    buildQueue(filteredCards());
    render();
  }

  function markMastered() {
    const card = queue[index];
    if (!card) return;
    mastered.add(card.id);
    flipped = false;
    queue.splice(index, 1);
    if (index >= queue.length) index = 0;
    render();
  }

  function markStillLearning() {
    const card = queue[index];
    if (!card) return;
    reviewCount += 1;
    flipped = false;
    // Move card back to the end of the active queue so student sees it again
    queue.splice(index, 1);
    queue.push(card);
    if (index >= queue.length) index = 0;
    if (showToast) showToast('Moved to the back of your queue for another pass.');
    render();
  }

  function moveCard(delta) {
    if (queue.length <= 1) return;
    flipped = false;
    index = (index + delta + queue.length) % queue.length;
    render();
  }

  function toggleFlip() {
    if (!queue.length) return;
    flipped = !flipped;
    const cardEl = container.querySelector('#fcCard');
    if (cardEl) cardEl.classList.toggle('is-flipped', flipped);
  }

  function bindKeys() {
    if (keyHandler) document.removeEventListener('keydown', keyHandler);
    keyHandler = (e) => {
      if (!document.body.contains(container)) {
        document.removeEventListener('keydown', keyHandler);
        return;
      }
      if (showList || e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        toggleFlip();
      } else if (e.code === 'ArrowRight') {
        if (queue.length) moveCard(1);
      } else if (e.code === 'ArrowLeft') {
        if (queue.length) moveCard(-1);
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  function renderAnkiBanner() {
    if (!anki) return '';
    const href = anki.externalUrl ? toDriveDownloadUrl(anki.externalUrl) : anki.file;
    const sizeLabel = anki.size ? ` (${anki.size})` : '';
    return `
      <div class="anki-banner">
        <div class="anki-banner-left">
          <div class="anki-badge" aria-hidden="true">ANKI</div>
          <div>
            <div class="anki-title">${anki.title}</div>
            <div class="anki-meta">${anki.meta}${anki.size ? ` · ${anki.size}` : ''}</div>
          </div>
        </div>
        ${
          anki.ready
            ? `<a class="btn btn-accent btn-sm" href="${href}" ${anki.externalUrl ? 'target="_blank" rel="noopener noreferrer"' : 'download'}>Download Anki Deck${sizeLabel}</a>`
            : `<button type="button" class="btn btn-secondary btn-sm" id="fcAnkiPending">Download Anki Deck &middot; Soon</button>`
        }
      </div>
    `;
  }

  function renderUnitStrip() {
    if (!units.length) return '';
    return `
      <div class="unit-strip" aria-label="CHEM 352 units">
        ${units
          .map((u) => {
            const count = allCards.filter((c) => c.deck === u.deck).length;
            const isSelected = activeDeck === u.deck;
            const href = u.externalUrl ? toDriveDownloadUrl(u.externalUrl) : u.file;
            const sizeLabel = u.size ? ` (${u.size})` : '';
            return `
              <article class="unit-card ${isSelected ? 'is-active' : ''}">
                <div>
                  <div class="unit-card-head">
                    <div class="unit-card-title">${u.title}</div>
                    <span class="unit-card-count">${count} cards</span>
                  </div>
                </div>
                <div class="unit-card-sub">${u.subtitle}</div>
                <div class="unit-card-actions">
                  <button
                    type="button"
                    class="btn ${isSelected ? 'btn-accent' : 'btn-primary'} btn-sm"
                    data-practice-unit="${u.deck}"
                  >${isSelected ? 'Practicing Now' : `Practice ${u.title}`}</button>
                  ${
                    u.ready
                      ? `<div style="display:flex;gap:6px;">
                          <button type="button" class="btn btn-secondary btn-sm" data-view-unit="${u.id}">View</button>
                          <a class="btn btn-secondary btn-sm unit-print-btn" href="${href}" ${u.externalUrl ? 'target="_blank" rel="noopener noreferrer"' : 'download'}>Print PDF${sizeLabel}</a>
                        </div>`
                      : `<button type="button" class="btn btn-secondary btn-sm unit-print-btn" data-print-pending="${u.title}">
                          Printable PDF &middot; Soon
                        </button>`
                  }
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function render() {
    const totalInDeck = filteredCards().length;
    const doneCount = mastered.size;
    const pct = totalInDeck ? Math.round((doneCount / totalInDeck) * 100) : 0;
    const current = queue[index];

    container.innerHTML = `
      <div class="fc-shell">
        ${renderAnkiBanner()}
        ${renderUnitStrip()}

        <div class="fc-controls-top" id="fcTrainerTop">
          <div class="fc-deck-select" role="group" aria-label="Filter flashcard deck">
            ${decks
              .map(
                (deck) => `
              <button
                type="button"
                class="filter-pill ${deck === activeDeck ? 'is-active' : ''}"
                data-deck="${deck}"
              >${deck}</button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="fc-controls-top">
          <div class="fc-options">
            <button type="button" class="btn btn-secondary btn-sm" id="fcToggleMode">
              Mode: ${mode === 'predict-product' ? 'Predict Product' : 'Name the Reagents'}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="fcShuffle">
              Shuffle
            </button>
            <button type="button" class="btn btn-ghost btn-sm" id="fcToggleList">
              ${showList ? 'Back to Cards' : `Browse All (${totalInDeck})`}
            </button>
          </div>
        </div>

        ${
          showList
            ? `
          <div class="fc-table-wrap">
            <div class="fc-list-row fc-list-head">
              <div>Deck</div>
              <div>Reaction &amp; Reagents</div>
              <div>Product &amp; Key Note</div>
            </div>
            ${filteredCards()
              .map(
                (c) => `
              <div class="fc-list-row">
                <div><span class="tag tag-accent">${c.deck}</span></div>
                <div>
                  <strong>${c.title}</strong><br />
                  <span style="color:var(--muted);font-family:var(--font-mono);font-size:0.8rem;">
                    ${c.substrate} &rarr; ${c.reagents}
                  </span>
                </div>
                <div>
                  <strong>${c.product}</strong><br />
                  <span style="color:var(--ink-soft);font-size:0.82rem;">${c.mechanismNote}</span>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : `
          <div class="fc-progress-bar-wrap">
            <span><strong>${doneCount}</strong> of <strong>${totalInDeck}</strong> mastered</span>
            <div class="progress-track" aria-label="Mastery progress">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
            <span>${queue.length} left${reviewCount ? ` · ${reviewCount} re-queued` : ''}</span>
          </div>

          ${
            !current
              ? `
            <div class="fc-complete">
              <div class="tag tag-green" style="margin-bottom:12px;">Deck Complete</div>
              <h3>You cleared ${activeDeck}!</h3>
              <p>You marked all ${totalInDeck} cards as mastered${reviewCount ? ` after re-queueing ${reviewCount} tricky ones` : ''}.</p>
              <button type="button" class="btn btn-accent" id="fcRestart">Study Deck Again</button>
            </div>
          `
              : `
            <div class="fc-stage">
              <div
                class="fc-card ${flipped ? 'is-flipped' : ''}"
                id="fcCard"
                role="button"
                tabindex="0"
                aria-label="Flashcard. Click or press Space to flip."
              >
                <div class="fc-face fc-face-front">
                  <div class="fc-face-header">
                    <span class="fc-side-label">${mode === 'predict-product' ? 'Predict the Product' : 'Recall the Reagents'}</span>
                    <span class="tag tag-accent">${current.deck}</span>
                  </div>
                  <div class="fc-face-body">
                    <div class="fc-prompt">${current.title}</div>
                    <div class="fc-reaction-box">
                      <span>${current.substrate}</span>
                      <span class="fc-arrow">&rarr;</span>
                      ${
                        mode === 'predict-product'
                          ? `<span>${current.reagents}</span><span class="fc-arrow">&rarr;</span><strong>?</strong>`
                          : `<strong>[ ? ]</strong><span class="fc-arrow">&rarr;</span><span>${current.product}</span>`
                      }
                    </div>
                  </div>
                  <div class="fc-face-footer">
                    <span>Card ${index + 1} of ${queue.length}</span>
                    <span class="fc-hint">Click or press <kbd>Space</kbd> to reveal</span>
                  </div>
                </div>

                <div class="fc-face fc-face-back">
                  <div class="fc-face-header">
                    <span class="fc-side-label">Answer</span>
                    <span class="tag tag-accent">${current.deck}</span>
                  </div>
                  <div class="fc-face-body">
                    <div class="fc-answer">
                      ${mode === 'predict-product' ? current.product : current.reagents}
                    </div>
                    <div class="fc-reaction-box">
                      <span>${current.substrate}</span>
                      <span class="fc-arrow">&rarr;</span>
                      <span>${current.reagents}</span>
                      <span class="fc-arrow">&rarr;</span>
                      <strong>${current.product}</strong>
                    </div>
                    <div class="fc-note">${current.mechanismNote}</div>
                  </div>
                  <div class="fc-face-footer">
                    <span>Mark your recall below</span>
                    <span class="fc-hint">Press <kbd>Space</kbd> to flip back</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="fc-actions">
              <div class="fc-grade-group">
                <button type="button" class="btn btn-secondary btn-sm" id="fcPrev">&larr; Prev</button>
                <button type="button" class="btn btn-secondary btn-sm" id="fcNext">Next &rarr;</button>
              </div>
              <div class="fc-grade-group">
                <button type="button" class="btn btn-still" id="fcStill">Still Learning</button>
                <button type="button" class="btn btn-got" id="fcGot">Got It &#10003;</button>
              </div>
            </div>

            <div class="fc-legend">
              <span><kbd>Space</kbd> Flip card</span>
              <span><kbd>&larr;</kbd> / <kbd>&rarr;</kbd> Previous / Next</span>
              <span>Click &ldquo;Still Learning&rdquo; to cycle a card back into the queue</span>
            </div>
          `
          }
        `
        }
      </div>
    `;

    // Events
    container.querySelector('#fcAnkiPending')?.addEventListener('click', () => {
      if (showToast) showToast('Anki deck (.apkg) coming soon — upload it to enable download.');
    });

    container.querySelectorAll('[data-practice-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDeck = btn.getAttribute('data-practice-unit');
        showList = false;
        resetDeck();
        const top = container.querySelector('#fcTrainerTop');
        if (top) window.scrollTo({ top: Math.max(0, top.offsetTop - 80), behavior: 'smooth' });
      });
    });

    container.querySelectorAll('[data-view-unit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const unit = units.find((u) => u.id === btn.getAttribute('data-view-unit'));
        if (unit) {
          openPdfModal(
            {
              title: unit.printTitle || `${unit.title} — Printable Flashcards`,
              category: unit.title,
              size: unit.size,
              file: unit.file,
              externalUrl: unit.externalUrl,
              ready: unit.ready,
            },
            'CHEM 352'
          );
        }
      });
    });

    container.querySelectorAll('[data-print-pending]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const unitName = btn.getAttribute('data-print-pending');
        if (showToast) showToast(`${unitName} printable PDF coming soon.`);
      });
    });

    container.querySelectorAll('[data-deck]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDeck = btn.getAttribute('data-deck');
        resetDeck();
      });
    });

    container.querySelector('#fcToggleMode').addEventListener('click', () => {
      mode = mode === 'predict-product' ? 'predict-reagent' : 'predict-product';
      flipped = false;
      render();
    });

    container.querySelector('#fcShuffle').addEventListener('click', () => {
      queue = shuffle(queue);
      index = 0;
      flipped = false;
      if (showToast) showToast('Deck shuffled.');
      render();
    });

    container.querySelector('#fcToggleList').addEventListener('click', () => {
      showList = !showList;
      render();
    });

    const cardEl = container.querySelector('#fcCard');
    if (cardEl) {
      cardEl.addEventListener('click', toggleFlip);
      cardEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          toggleFlip();
        }
      });
    }

    container.querySelector('#fcPrev')?.addEventListener('click', () => moveCard(-1));
    container.querySelector('#fcNext')?.addEventListener('click', () => moveCard(1));
    container.querySelector('#fcStill')?.addEventListener('click', markStillLearning);
    container.querySelector('#fcGot')?.addEventListener('click', markMastered);
    container.querySelector('#fcRestart')?.addEventListener('click', resetDeck);

    bindKeys();
  }

  buildQueue(filteredCards());
  render();
}
