const DeckManager = (() => {
  'use strict';
  let decks = JSON.parse(localStorage.getItem('flashcard_decks') || '[]');
  if (!decks.length) {
    decks = [{id:1,name:'Spanish Basics',cards:[
      {id:1,front:'Hello',back:'Hola',tags:['greetings']},
      {id:2,front:'Goodbye',back:'Adiós',tags:['greetings']},
      {id:3,front:'Thank you',back:'Gracias',tags:['phrases']},
      {id:4,front:'Please',back:'Por favor',tags:['phrases']},
      {id:5,front:'Water',back:'Agua',tags:['nouns']},
      {id:6,front:'House',back:'Casa',tags:['nouns']},
    ]}];
    save();
  }

  function save() { localStorage.setItem('flashcard_decks', JSON.stringify(decks)); }
  function getDecks() { return decks; }
  function getDeck(id) { return decks.find(d => d.id === id); }
  function createDeck(name) { const d = {id:Date.now(),name,cards:[]}; decks.push(d); save(); return d; }
  function deleteDeck(id) { decks = decks.filter(d => d.id !== id); save(); }
  function addCard(deckId, front, back, tags=[]) {
    const d = getDeck(deckId);
    if (!d) return;
    d.cards.push({id:Date.now(),front,back,tags,stats:{seen:0,correct:0,streak:0}});
    save();
  }
  function deleteCard(deckId, cardId) {
    const d = getDeck(deckId);
    if (!d) return;
    d.cards = d.cards.filter(c => c.id !== cardId);
    save();
  }
  function recordResult(deckId, cardId, correct) {
    const d = getDeck(deckId);
    if (!d) return;
    const c = d.cards.find(c => c.id === cardId);
    if (!c) return;
    if (!c.stats) c.stats = {seen:0,correct:0,streak:0};
    c.stats.seen++;
    if (correct) { c.stats.correct++; c.stats.streak++; }
    else c.stats.streak = 0;
    save();
  }
  return { getDecks, getDeck, createDeck, deleteDeck, addCard, deleteCard, recordResult };
})();
