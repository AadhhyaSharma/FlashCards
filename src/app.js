(function () {
  'use strict';
  let activeDeckId = null;
  let studyCards = [];
  let studyIdx = 0;
  let flipped = false;
  let sessionStats = {correct:0, wrong:0};

  function showView(id) {
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('hidden', v.id !== id));
  }

  function renderDeckList() {
    const list = document.getElementById('deck-list');
    const decks = DeckManager.getDecks();
    list.innerHTML = decks.map(d => {
      const total = d.cards.length;
      const mastered = d.cards.filter(c => c.stats && c.stats.streak >= 3).length;
      return `<div class="deck-card" data-id="${d.id}">
        <div class="deck-info">
          <span class="deck-name">${esc(d.name)}</span>
          <span class="deck-count">${total} cards · ${mastered} mastered</span>
        </div>
        <div class="deck-actions">
          <button class="btn-study" data-id="${d.id}">Study</button>
          <button class="btn-edit-deck" data-id="${d.id}">Edit</button>
          <button class="btn-del-deck" data-id="${d.id}">🗑</button>
        </div>
      </div>`;
    }).join('') || '<div class="empty">No decks yet — create one!</div>';
    list.querySelectorAll('.btn-study').forEach(b => b.addEventListener('click', () => startStudy(parseInt(b.dataset.id))));
    list.querySelectorAll('.btn-del-deck').forEach(b => b.addEventListener('click', () => { if(confirm('Delete deck?')){ DeckManager.deleteDeck(parseInt(b.dataset.id)); renderDeckList(); } }));
    list.querySelectorAll('.btn-edit-deck').forEach(b => b.addEventListener('click', () => openEdit(parseInt(b.dataset.id))));
  }

  function openEdit(deckId) {
    activeDeckId = deckId;
    const d = DeckManager.getDeck(deckId);
    document.getElementById('edit-deck-title').textContent = d.name;
    renderCardList(d);
    showView('edit-view');
  }

  function renderCardList(deck) {
    const list = document.getElementById('card-list');
    list.innerHTML = deck.cards.map(c =>
      `<div class="card-row"><span class="card-front">${esc(c.front)}</span><span class="card-back">${esc(c.back)}</span><button class="btn-del-card" data-id="${c.id}">✕</button></div>`
    ).join('') || '<div class="empty">No cards yet</div>';
    list.querySelectorAll('.btn-del-card').forEach(b => b.addEventListener('click', () => {
      DeckManager.deleteCard(activeDeckId, parseInt(b.dataset.id));
      renderCardList(DeckManager.getDeck(activeDeckId));
    }));
  }

  function startStudy(deckId) {
    activeDeckId = deckId;
    const d = DeckManager.getDeck(deckId);
    studyCards = shuffle([...d.cards]);
    studyIdx = 0; flipped = false;
    sessionStats = {correct:0, wrong:0};
    showView('study-view');
    renderStudyCard();
  }

  function renderStudyCard() {
    if (studyIdx >= studyCards.length) { showResults(); return; }
    const card = studyCards[studyIdx];
    const cardEl = document.getElementById('flashcard');
    document.getElementById('card-front').textContent = card.front;
    document.getElementById('card-back').textContent = card.back;
    cardEl.classList.remove('flipped');
    flipped = false;
    document.getElementById('study-progress').textContent = `${studyIdx + 1} / ${studyCards.length}`;
    document.getElementById('answer-btns').classList.add('hidden');
    document.getElementById('study-streak').textContent = card.stats ? `🔥 ${card.stats.streak}` : '';
  }

  function showResults() {
    const total = sessionStats.correct + sessionStats.wrong;
    const pct = total ? Math.round(sessionStats.correct / total * 100) : 0;
    document.getElementById('result-score').textContent = `${sessionStats.correct}/${total} correct (${pct}%)`;
    showView('results-view');
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i+1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function esc(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function init() {
    document.getElementById('btn-new-deck').addEventListener('click', () => {
      const name = prompt('Deck name:');
      if (name) { DeckManager.createDeck(name); renderDeckList(); }
    });
    document.getElementById('flashcard').addEventListener('click', () => {
      if (!flipped) { document.getElementById('flashcard').classList.add('flipped'); flipped = true; document.getElementById('answer-btns').classList.remove('hidden'); }
    });
    document.getElementById('btn-correct').addEventListener('click', () => {
      DeckManager.recordResult(activeDeckId, studyCards[studyIdx].id, true);
      sessionStats.correct++; studyIdx++; renderStudyCard();
    });
    document.getElementById('btn-wrong').addEventListener('click', () => {
      DeckManager.recordResult(activeDeckId, studyCards[studyIdx].id, false);
      sessionStats.wrong++; studyIdx++; renderStudyCard();
    });
    document.getElementById('btn-exit-study').addEventListener('click', () => { showView('deck-view'); renderDeckList(); });
    document.getElementById('btn-study-again').addEventListener('click', () => startStudy(activeDeckId));
    document.getElementById('btn-back-decks').addEventListener('click', () => { showView('deck-view'); renderDeckList(); });
    document.getElementById('btn-back-edit').addEventListener('click', () => { showView('deck-view'); renderDeckList(); });
    document.getElementById('btn-add-card').addEventListener('click', () => {
      const front = document.getElementById('new-front').value.trim();
      const back = document.getElementById('new-back').value.trim();
      if (front && back) {
        DeckManager.addCard(activeDeckId, front, back);
        document.getElementById('new-front').value = '';
        document.getElementById('new-back').value = '';
        renderCardList(DeckManager.getDeck(activeDeckId));
      }
    });
    document.addEventListener('keydown', e => {
      if (document.getElementById('study-view').classList.contains('hidden')) return;
      if (e.code === 'Space') document.getElementById('flashcard').click();
      if (e.code === 'ArrowRight') document.getElementById('btn-correct').click();
      if (e.code === 'ArrowLeft') document.getElementById('btn-wrong').click();
    });
    renderDeckList();
  }
  document.addEventListener('DOMContentLoaded', init);
})();
