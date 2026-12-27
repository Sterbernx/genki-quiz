/* ==========================================================================
   Genki Studio (単語帳) — Interactive Flashcards, Multi-Mode Quiz & Ledger
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'genki_studio_v1';
  const VOCAB = window.GENKI_VOCAB || [];
  const META = window.GENKI_META || { lessons: [], categories: {} };
  const CONJ = window.GENKI_CONJ || null;
  const SENTENCES = window.GENKI_SENTENCES || [];

  const LESSON_SPINE = { 1: '第一課', 2: '第二課', 3: '第三課' };

  const defaultStore = {
    theme: null, // 'light' | 'dark' | null (system)
    langMode: 'both', // 'pl' | 'both' | 'en'
    scriptMode: 'furigana', // 'kana' | 'furigana' | 'kanji'
    showRomaji: true,
    mastered: {}, // { [id]: true }
    review: {}, // { [id]: true }
    streak: 0,
    bestStreak: 0,
    conjBest: 0,
    conjPrefs: {
      types: { u_verb: true, ru_verb: true, irr_verb: true, i_adj: true },
      forms: { present: true, negative: true, past: true, past_neg: true, te: false },
      politeness: { polite: true, plain: false },
      includeExtra: true,
      autoKana: true,
      showWordType: false
    },
    sentMastered: {}, // { [id]: true }
    sentMissed: {}, // { [id]: true }
    sentBest: 0,
    sentMode: 'mc' // 'mc' | 'type'
  };

  let store = loadStore();

  const state = {
    view: 'flashcards', // 'flashcards' | 'quiz' | 'ledger'
    lesson: 'all', // 'all' | 1 | 2 | 3
    category: 'all',
    dialogueOnly: false,
    reviewOnly: false,

    // Flashcards
    fcDir: 'jp-to-mean',
    fcDeck: [],
    fcIndex: 0,
    fcFlipped: false,

    // Quiz
    quizType: 'mc', // 'mc' | 'type' | 'match'
    quizCount: 10, // 10 | 20 | 'all'
    quizDir: 'jp-to-mean',
    quizRunning: false,
    quizQueue: [],
    quizPos: 0,
    quizScore: 0,
    quizStreak: 0,
    quizAnswered: false,
    quizMissed: [],
    quizHintShown: false,

    // Match
    matchRound: 1,
    matchPairs: [],
    matchSelectedLeft: null,
    matchSelectedRight: null,
    matchSolved: 0,
    matchMistakes: 0,
    matchStartTime: 0,
    matchTimerId: null,

    // Ledger
    ledgerSearch: '',
    ledgerStatus: 'all',

    // Grammar / Conjugation (jconj-style)
    conjCurrent: null,
    conjAnswered: false,
    conjStreak: 0,
    conjRight: 0,
    conjTotal: 0,
    conjLastKey: '',

    // Sentences (JLPT N5-N4 Cloze)
    sentLevel: 'all', // 'all' | 'N5' | 'N4'
    sentPos: 'all', // 'all' | 'verb' | 'adj' | 'noun'
    sentReviewOnly: false,
    sentDeck: [],
    sentIndex: 0,
    sentChoices: [],
    sentAnswered: false,
    sentLastCorrect: false,
    sentStreak: 0
  };

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  // ---------- Storage ----------
  function loadStore() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultStore };
      const parsed = JSON.parse(raw);
      const migratedScript =
        parsed.scriptMode || (parsed.showKanji === false ? 'kana' : 'furigana');
      return {
        ...defaultStore,
        ...parsed,
        scriptMode: migratedScript,
        mastered: parsed.mastered || {},
        review: parsed.review || {},
        sentMastered: parsed.sentMastered || {},
        sentMissed: parsed.sentMissed || {},
        conjPrefs: {
          ...defaultStore.conjPrefs,
          ...(parsed.conjPrefs || {}),
          types: { ...defaultStore.conjPrefs.types, ...((parsed.conjPrefs && parsed.conjPrefs.types) || {}) },
          forms: { ...defaultStore.conjPrefs.forms, ...((parsed.conjPrefs && parsed.conjPrefs.forms) || {}) },
          politeness: { ...defaultStore.conjPrefs.politeness, ...((parsed.conjPrefs && parsed.conjPrefs.politeness) || {}) }
        }
      };
    } catch (_) {
      return { ...defaultStore };
    }
  }

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      // Ignore storage quota / private mode errors
    }
  }

  // ---------- Theme ----------
  function applyTheme() {
    let resolved = store.theme;
    if (!resolved) {
      resolved = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.setAttribute('data-theme', resolved);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    store.theme = current === 'dark' ? 'light' : 'dark';
    saveStore();
    applyTheme();
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  // ---------- Speech Synthesis (ja-JP) ----------
  function speakJapanese(item) {
    if (!item || !('speechSynthesis' in window)) {
      showToast('Twoja przeglądarka nie obsługuje syntezatora mowy.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(item.tts || item.kana);
      utter.lang = 'ja-JP';
      utter.rate = 0.92;
      const voices = window.speechSynthesis.getVoices();
      const jpVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
      if (jpVoice) utter.voice = jpVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      showToast('Nie udało się odtworzyć wymowy.');
    }
  }

  // ---------- Filtering & Formatting ----------
  function getFilteredPool() {
    return VOCAB.filter((item) => {
      if (state.lesson !== 'all' && !item.lessons.includes(Number(state.lesson))) return false;
      if (state.category !== 'all' && item.category !== state.category) return false;
      if (state.dialogueOnly && !item.inDialogue) return false;
      if (state.reviewOnly && !store.review[item.id]) return false;
      return true;
    });
  }

  function getMeaningPrimary(item) {
    return store.langMode === 'en' ? item.en : item.pl;
  }

  function getMeaningSecondary(item) {
    if (store.langMode === 'both') return item.en;
    return '';
  }

  function getDisplayJp(item) {
    if (store.scriptMode === 'kanji' && item.kanji) {
      return { main: item.kanji, furigana: '' };
    }
    if (store.scriptMode === 'furigana' && item.kanji) {
      return { main: item.kanji, furigana: item.kana };
    }
    return { main: item.kana, furigana: '' };
  }

  function getSpineLabel(item) {
    const first = item.lessons[0] || 1;
    return LESSON_SPINE[first] || '第一課';
  }

  function getCategoryLabel(catKey) {
    return META.categories[catKey] || catKey;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getScopeSummary() {
    const parts = [];
    if (state.lesson === 'all') parts.push('Lekcje 1–3');
    else parts.push('Lekcja ' + state.lesson);
    if (state.category !== 'all') parts.push(getCategoryLabel(state.category));
    if (state.dialogueOnly) parts.push('Dialogi ★');
    if (state.reviewOnly) parts.push('Do powtórki');
    return parts.join(' · ');
  }

  // ---------- Populate Categories ----------
  function populateCategories() {
    const select = $('#category-select');
    const current = state.category;
    const lessonPool = VOCAB.filter((item) =>
      state.lesson === 'all' ? true : item.lessons.includes(Number(state.lesson))
    );
    const catCounts = {};
    lessonPool.forEach((item) => {
      catCounts[item.category] = (catCounts[item.category] || 0) + 1;
    });

    const opts = ['<option value="all">Wszystkie kategorie (' + lessonPool.length + ')</option>'];
    Object.keys(META.categories).forEach((key) => {
      if (catCounts[key]) {
        opts.push(
          '<option value="' + key + '">' + escapeHtml(META.categories[key]) + ' (' + catCounts[key] + ')</option>'
        );
      }
    });
    select.innerHTML = opts.join('');
    if (current !== 'all' && catCounts[current]) {
      select.value = current;
    } else {
      state.category = 'all';
      select.value = 'all';
    }
  }

  // ---------- Rail & Global Stats ----------
  function updateRailStats() {
    const pool = getFilteredPool();
    const masteredInPool = pool.filter((w) => store.mastered[w.id]).length;
    const reviewTotal = VOCAB.filter((w) => store.review[w.id]).length;
    const pct = pool.length ? Math.round((masteredInPool / pool.length) * 100) : 0;

    $('#rail-mastery-count').textContent = masteredInPool + ' / ' + pool.length;
    $('#rail-progress-fill').style.width = pct + '%';
    $('#rail-progress-bar').setAttribute('aria-valuenow', String(pct));
    $('#rail-review-count').textContent = String(reviewTotal);
    $('#rail-streak-count').textContent = String(store.streak);
    $('#badge-flashcards').textContent = String(pool.length);
    $('#badge-ledger').textContent = String(pool.length);
    $('#mobile-scope-label').textContent = getScopeSummary() + ' · ' + pool.length;

    const poolNote = $('#quiz-pool-info');
    if (poolNote) {
      poolNote.textContent =
        pool.length === 0
          ? 'Brak słówek w aktualnym filtrze — zmień filtry w panelu bocznym.'
          : 'W aktualnym filtrze dostępnych jest ' + pool.length + ' słówek (' + getScopeSummary() + ').';
    }
    const startBtn = $('#quiz-start-btn');
    if (startBtn) startBtn.disabled = pool.length === 0;
  }

  function resetFilters() {
    state.lesson = 'all';
    state.category = 'all';
    state.dialogueOnly = false;
    state.reviewOnly = false;
    state.ledgerSearch = '';
    state.ledgerStatus = 'all';

    $$('#lesson-filter-group .pill-btn').forEach((b) =>
      b.setAttribute('aria-pressed', b.dataset.lesson === 'all' ? 'true' : 'false')
    );
    $('#filter-dialogue').checked = false;
    $('#filter-review-only').checked = false;
    $('#ledger-search').value = '';
    $$('#ledger-status-group .seg-btn').forEach((b) =>
      b.setAttribute('aria-pressed', b.dataset.status === 'all' ? 'true' : 'false')
    );

    populateCategories();
    onFiltersChanged();
  }

  function onFiltersChanged() {
    updateRailStats();
    rebuildFlashcardDeck(false);
    if (state.view === 'ledger') renderLedger();
    if (state.view === 'quiz' && !state.quizRunning) {
      $('#quiz-scope-desc').textContent = getScopeSummary();
    }
  }

  // ---------- View Switching ----------
  function switchView(viewName) {
    if (state.quizRunning && viewName !== 'quiz') {
      stopMatchTimer();
      state.quizRunning = false;
      showQuizScreen('setup');
    }
    state.view = viewName;
    $$('.mode-tab').forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.view === viewName ? 'true' : 'false');
    });
    $$('.view-panel').forEach((panel) => {
      panel.hidden = panel.id !== 'view-' + viewName;
    });

    if (viewName === 'flashcards') renderFlashcard();
    if (viewName === 'ledger') renderLedger();
    if (viewName === 'grammar') {
      if (!state.conjCurrent) nextConjugationPrompt();
      else renderConjugationCard();
    }
    if (viewName === 'sentences') {
      if (!state.sentDeck.length) rebuildSentenceDeck(true);
      else renderSentenceCard();
    }
    if (viewName === 'quiz') {
      $('#quiz-scope-desc').textContent = getScopeSummary();
      updateRailStats();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    closeMobileRail();
  }

  // ==========================================================================
  // VIEW 1: FLASHCARDS
  // ==========================================================================

  function rebuildFlashcardDeck(shouldShuffle) {
    const pool = getFilteredPool();
    state.fcDeck = shouldShuffle ? shuffleArray(pool) : pool;
    state.fcIndex = 0;
    state.fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    const deck = state.fcDeck;
    const emptyEl = $('#fc-empty');
    const stageEl = $('#fc-stage');

    $('#fc-scope-desc').textContent =
      getScopeSummary() + ' · kliknij kartę lub wciśnij Spację, aby odwrócić';

    if (!deck.length) {
      emptyEl.hidden = false;
      stageEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    stageEl.hidden = false;

    if (state.fcIndex >= deck.length) state.fcIndex = 0;
    if (state.fcIndex < 0) state.fcIndex = deck.length - 1;

    const item = deck[state.fcIndex];
    const cardEl = $('#flashcard');
    cardEl.classList.toggle('is-flipped', state.fcFlipped);

    // Counter & pills
    $('#fc-counter').textContent = (state.fcIndex + 1) + ' / ' + deck.length;
    const pills = [];
    pills.push(
      '<span class="tag-pill">' +
        item.lessons.map((l) => 'L' + l).join(' + ') +
        '</span>'
    );
    if (item.inDialogue) {
      pills.push('<span class="tag-pill is-dialogue">★ Z dialogu</span>');
    }
    if (store.mastered[item.id]) {
      pills.push('<span class="tag-pill is-mastered">Opanowane</span>');
    } else if (store.review[item.id]) {
      pills.push('<span class="tag-pill is-review">Do powtórki</span>');
    }
    $('#fc-badges').innerHTML = pills.join('');

    // Spine & Category & Stamps
    const spine = getSpineLabel(item);
    const cat = getCategoryLabel(item.category);
    $('#fc-spine-front').textContent = spine;
    $('#fc-spine-back').textContent = spine;
    $('#fc-cat-front').textContent = cat;
    $('#fc-cat-back').textContent = cat;

    const isMastered = Boolean(store.mastered[item.id]);
    $('#fc-stamp-front').classList.toggle('is-visible', isMastered);
    $('#fc-stamp-back').classList.toggle('is-visible', isMastered);

    const jp = getDisplayJp(item);
    const jpBlock =
      (jp.furigana ? '<div class="jp-furigana">' + escapeHtml(jp.furigana) + '</div>' : '') +
      '<div class="jp-primary">' + escapeHtml(jp.main) + '</div>' +
      (store.showRomaji ? '<div class="jp-romaji">' + escapeHtml(item.romaji) + '</div>' : '');

    const meanPrimary = getMeaningPrimary(item);
    const meanSecondary = getMeaningSecondary(item);
    const meanBlock =
      '<div class="meaning-primary">' + escapeHtml(meanPrimary) + '</div>' +
      (meanSecondary ? '<div class="meaning-secondary">' + escapeHtml(meanSecondary) + '</div>' : '');

    // Audio button on front only when JP is shown on front (so it doesn't spoil Meaning -> JP)
    $('#fc-audio-front').hidden = state.fcDir !== 'jp-to-mean';

    if (state.fcDir === 'jp-to-mean') {
      $('#fc-front-content').innerHTML = jpBlock;
      $('#fc-back-content').innerHTML =
        meanBlock +
        '<div class="jp-furigana" style="margin-top:8px;">' +
        escapeHtml(item.kana) +
        (item.kanji ? ' · ' + escapeHtml(item.kanji) : '') +
        '</div>' +
        '<div class="jp-romaji">' + escapeHtml(item.romaji) + '</div>';
    } else {
      $('#fc-front-content').innerHTML = meanBlock;
      const backReading =
        store.scriptMode === 'kanji' && item.kanji
          ? '<div class="jp-furigana">' + escapeHtml(item.kana) + '</div>'
          : '';
      $('#fc-back-content').innerHTML =
        (jp.furigana ? '<div class="jp-furigana">' + escapeHtml(jp.furigana) + '</div>' : '') +
        '<div class="jp-primary">' + escapeHtml(jp.main) + '</div>' +
        backReading +
        '<div class="jp-romaji">' + escapeHtml(item.romaji) + '</div>';
    }

    const noteEl = $('#fc-note-back');
    if (item.note) {
      noteEl.textContent = 'Wskazówka: ' + item.note;
      noteEl.hidden = false;
    } else {
      noteEl.hidden = true;
    }
  }

  function flipFlashcard() {
    if (!state.fcDeck.length) return;
    state.fcFlipped = !state.fcFlipped;
    $('#flashcard').classList.toggle('is-flipped', state.fcFlipped);
  }

  function stepFlashcard(delta) {
    if (!state.fcDeck.length) return;
    state.fcIndex = (state.fcIndex + delta + state.fcDeck.length) % state.fcDeck.length;
    state.fcFlipped = false;
    renderFlashcard();
  }

  function gradeFlashcard(known) {
    if (!state.fcDeck.length) return;
    const item = state.fcDeck[state.fcIndex];
    if (known) {
      store.mastered[item.id] = true;
      delete store.review[item.id];
      store.streak += 1;
      if (store.streak > store.bestStreak) store.bestStreak = store.streak;
    } else {
      delete store.mastered[item.id];
      store.review[item.id] = true;
      store.streak = 0;
    }
    saveStore();
    updateRailStats();

    // Show hanko stamp briefly before advancing
    renderFlashcard();
    setTimeout(() => {
      if (state.reviewOnly && known) {
        // Remove mastered word from review-only deck smoothly
        state.fcDeck = getFilteredPool();
        if (state.fcIndex >= state.fcDeck.length) state.fcIndex = 0;
        state.fcFlipped = false;
        renderFlashcard();
      } else {
        stepFlashcard(1);
      }
    }, known ? 260 : 180);
  }

  // ==========================================================================
  // VIEW 2: QUIZ (Multiple Choice, Typing, Matching Pairs)
  // ==========================================================================

  function showQuizScreen(name) {
    $('#quiz-setup').hidden = name !== 'setup';
    $('#quiz-active').hidden = name !== 'active';
    $('#quiz-match').hidden = name !== 'match';
    $('#quiz-summary').hidden = name !== 'summary';
    $('#quiz-live-stats').hidden = name === 'setup' || name === 'summary';
  }

  function updateQuizSetupVisibility() {
    const dirWrapper = $('#quiz-dir-wrapper');
    const countGroup = $('#quiz-count-group').closest('.field-group');
    // Typing always prompts with Meaning -> user types Japanese (kana/romaji)
    dirWrapper.hidden = state.quizType !== 'mc';
    // Match always runs in rounds of 6 pairs
    countGroup.hidden = state.quizType === 'match';
  }

  function startQuiz(customPool) {
    const pool = customPool && customPool.length ? customPool : getFilteredPool();
    if (!pool.length) {
      showToast('Brak słówek w wybranym filtrze.');
      return;
    }

    state.quizRunning = true;
    state.quizScore = 0;
    state.quizStreak = 0;
    state.quizMissed = [];

    if (state.quizType === 'match') {
      state.matchRound = 1;
      state.matchMistakes = 0;
      showQuizScreen('match');
      startMatchRound(pool);
      return;
    }

    const shuffled = shuffleArray(pool);
    const limit = state.quizCount === 'all' ? shuffled.length : Math.min(Number(state.quizCount), shuffled.length);
    state.quizQueue = shuffled.slice(0, limit);
    state.quizPos = 0;
    state.quizAnswered = false;

    showQuizScreen('active');
    updateQuizLiveStats();
    renderQuizQuestion();
  }

  function updateQuizLiveStats() {
    $('#q-score-live').textContent = state.quizScore + ' / ' + state.quizPos;
    $('#q-streak-live').textContent = String(state.quizStreak);
  }

  function pickDistractors(target, count) {
    const sameCat = VOCAB.filter((w) => w.id !== target.id && w.category === target.category);
    const sameLesson = VOCAB.filter(
      (w) => w.id !== target.id && w.category !== target.category && w.lessons.some((l) => target.lessons.includes(l))
    );
    const rest = VOCAB.filter((w) => w.id !== target.id && !sameCat.includes(w) && !sameLesson.includes(w));

    const candidates = [
      ...shuffleArray(sameCat),
      ...shuffleArray(sameLesson),
      ...shuffleArray(rest)
    ];

    const picked = [];
    const usedMeanings = new Set([getMeaningPrimary(target).toLowerCase()]);
    for (const cand of candidates) {
      const m = getMeaningPrimary(cand).toLowerCase();
      if (usedMeanings.has(m)) continue;
      usedMeanings.add(m);
      picked.push(cand);
      if (picked.length === count) break;
    }
    return picked;
  }

  function renderQuizQuestion() {
    const item = state.quizQueue[state.quizPos];
    const total = state.quizQueue.length;
    state.quizAnswered = false;
    state.quizHintShown = false;

    $('#q-progress-label').textContent = 'Pytanie ' + (state.quizPos + 1) + ' z ' + total;
    $('#q-category-label').textContent = getCategoryLabel(item.category);
    $('#q-progress-fill').style.width = Math.round((state.quizPos / total) * 100) + '%';
    $('#q-spine').textContent = getSpineLabel(item);

    const stamp = $('#q-verdict-stamp');
    stamp.classList.remove('is-visible', 'is-success');

    const feedback = $('#q-feedback');
    feedback.hidden = true;
    feedback.classList.remove('is-correct', 'is-wrong');

    const jp = getDisplayJp(item);
    const isMc = state.quizType === 'mc';
    const promptIsJp = isMc && state.quizDir === 'jp-to-mean';

    $('#q-audio-btn').hidden = !promptIsJp;

    if (promptIsJp) {
      $('#q-prompt').innerHTML =
        (jp.furigana ? '<div class="jp-furigana">' + escapeHtml(jp.furigana) + '</div>' : '') +
        '<div class="jp-primary">' + escapeHtml(jp.main) + '</div>' +
        (store.showRomaji ? '<div class="jp-romaji">' + escapeHtml(item.romaji) + '</div>' : '');
    } else {
      const sec = getMeaningSecondary(item);
      $('#q-prompt').innerHTML =
        '<div class="meaning-primary">' + escapeHtml(getMeaningPrimary(item)) + '</div>' +
        (sec ? '<div class="meaning-secondary">' + escapeHtml(sec) + '</div>' : '') +
        (item.note ? '<div class="card-note">' + escapeHtml(item.note) + '</div>' : '');
    }

    if (isMc) {
      $('#q-mc-options').hidden = false;
      $('#q-typing-form').hidden = true;
      const distractors = pickDistractors(item, 3);
      const options = shuffleArray([item, ...distractors]);
      const keys = ['1', '2', '3', '4'];

      $('#q-mc-options').innerHTML = options
        .map((opt, idx) => {
          const isJpOption = state.quizDir === 'mean-to-jp';
          let mainText = '';
          let subText = '';
          if (isJpOption) {
            const ojp = getDisplayJp(opt);
            mainText = ojp.main;
            const subs = [];
            if (ojp.furigana) subs.push(ojp.furigana);
            if (store.showRomaji) subs.push(opt.romaji);
            subText = subs.join(' · ');
          } else {
            mainText = getMeaningPrimary(opt);
            subText = getMeaningSecondary(opt);
          }

          return (
            '<button type="button" class="mc-option" data-id="' + opt.id + '" data-idx="' + idx + '">' +
              '<span class="mc-key">' + keys[idx] + '</span>' +
              '<span class="mc-label-stack">' +
                '<span class="mc-main' + (isJpOption ? ' is-jp' : '') + '">' + escapeHtml(mainText) + '</span>' +
                (subText ? '<span class="mc-sub">' + escapeHtml(subText) + '</span>' : '') +
              '</span>' +
            '</button>'
          );
        })
        .join('');
    } else {
      $('#q-mc-options').hidden = true;
      $('#q-typing-form').hidden = false;
      const input = $('#q-typing-input');
      input.value = '';
      input.disabled = false;
      $('#q-typing-submit').disabled = false;
      $('#q-hint-text').textContent = '';
      $('#q-hint-btn').disabled = false;
      setTimeout(() => input.focus(), 30);
    }
  }

  function handleMcChoice(btn) {
    if (state.quizAnswered) return;
    const item = state.quizQueue[state.quizPos];
    const chosenId = btn.dataset.id;
    const isCorrect = chosenId === item.id;

    $$('#q-mc-options .mc-option').forEach((optBtn) => {
      optBtn.disabled = true;
      if (optBtn.dataset.id === item.id) optBtn.classList.add('is-correct');
      else if (optBtn === btn && !isCorrect) optBtn.classList.add('is-wrong');
    });

    finishQuizQuestion(item, isCorrect);
  }

  // ---------- Romaji & Kana Normalizer ----------
  function normalizeAnswer(raw) {
    return String(raw || '')
      .toLowerCase()
      .trim()
      .replace(/[～~・()（）\[\]\.\,\!\?\'\"\/\s\-_]/g, '')
      .replace(/ā/g, 'aa')
      .replace(/ī/g, 'ii')
      .replace(/ū/g, 'uu')
      .replace(/ē/g, 'ee')
      .replace(/ō/g, 'oo');
  }

  function romajiCanonical(str) {
    return normalizeAnswer(str)
      .replace(/ou/g, 'oo')
      .replace(/ei/g, 'ee')
      .replace(/mb/g, 'nb')
      .replace(/mp/g, 'np');
  }

  function checkTypingMatch(userInput, item) {
    const norm = normalizeAnswer(userInput);
    if (!norm) return false;

    const accepted = [item.kana, item.tts, item.romaji];
    if (item.kanji) accepted.push(item.kanji);
    if (item.altRomaji) accepted.push(...item.altRomaji);
    // Split slash variants like なん／なに
    if (item.kana.includes('／')) accepted.push(...item.kana.split('／'));
    if (item.romaji.includes('/')) accepted.push(...item.romaji.split('/'));

    const userCanon = romajiCanonical(userInput);
    for (const target of accepted) {
      if (!target) continue;
      if (normalizeAnswer(target) === norm) return true;
      if (romajiCanonical(target) === userCanon) return true;
    }
    return false;
  }

  function handleTypingSubmit(e) {
    e.preventDefault();
    if (state.quizAnswered) {
      nextQuizQuestion();
      return;
    }
    const input = $('#q-typing-input');
    const val = input.value.trim();
    if (!val) {
      input.focus();
      return;
    }

    const item = state.quizQueue[state.quizPos];
    const isCorrect = checkTypingMatch(val, item);
    input.disabled = true;
    $('#q-typing-submit').disabled = true;
    $('#q-hint-btn').disabled = true;

    finishQuizQuestion(item, isCorrect, val);
  }

  function finishQuizQuestion(item, isCorrect, typedValue) {
    state.quizAnswered = true;
    const stamp = $('#q-verdict-stamp');
    const feedback = $('#q-feedback');

    if (isCorrect) {
      state.quizScore += 1;
      state.quizStreak += 1;
      store.streak += 1;
      if (store.streak > store.bestStreak) store.bestStreak = store.streak;
      stamp.textContent = '正';
      stamp.classList.add('is-success', 'is-visible');
      feedback.classList.add('is-correct');
      $('#q-feedback-text').innerHTML =
        '<strong>Dobrze!</strong>' +
        '<span>' + escapeHtml(item.kana) + (item.kanji ? ' (' + escapeHtml(item.kanji) + ')' : '') +
        ' · ' + escapeHtml(item.romaji) + ' — ' + escapeHtml(getMeaningPrimary(item)) + '</span>';
    } else {
      state.quizStreak = 0;
      store.streak = 0;
      store.review[item.id] = true;
      delete store.mastered[item.id];
      state.quizMissed.push(item);

      stamp.textContent = '誤';
      stamp.classList.remove('is-success');
      stamp.classList.add('is-visible');
      feedback.classList.add('is-wrong');
      const typedNote = typedValue ? ' (wpisano: „' + escapeHtml(typedValue) + '”)' : '';
      $('#q-feedback-text').innerHTML =
        '<strong>Nie tym razem' + typedNote + '</strong>' +
        '<span>Poprawnie: <strong>' + escapeHtml(item.kana) +
        (item.kanji ? ' (' + escapeHtml(item.kanji) + ')' : '') +
        '</strong> · ' + escapeHtml(item.romaji) + ' — ' + escapeHtml(getMeaningPrimary(item)) + '</span>';
    }

    saveStore();
    updateRailStats();
    $('#q-score-live').textContent = state.quizScore + ' / ' + (state.quizPos + 1);
    $('#q-streak-live').textContent = String(state.quizStreak);
    $('#q-audio-btn').hidden = false;

    feedback.hidden = false;
    $('#q-next-btn').textContent =
      state.quizPos + 1 >= state.quizQueue.length ? 'Zobacz wynik' : 'Dalej';
    $('#q-next-btn').focus();
  }

  function nextQuizQuestion() {
    if (!state.quizAnswered) return;
    state.quizPos += 1;
    if (state.quizPos >= state.quizQueue.length) {
      showQuizSummary();
    } else {
      updateQuizLiveStats();
      renderQuizQuestion();
    }
  }

  function showQuizSummary() {
    state.quizRunning = false;
    const total = state.quizQueue.length;
    const pct = total ? Math.round((state.quizScore / total) * 100) : 0;

    $('#summary-pct').textContent = pct + '%';
    $('#summary-fraction').textContent = state.quizScore + ' / ' + total;

    if (pct === 100) {
      $('#summary-title').textContent = 'Bezbłędnie! (完璧)';
      $('#summary-subtitle').textContent = 'Wszystkie słówka z tej rundy zaliczone bez ani jednej wpadki.';
    } else if (pct >= 75) {
      $('#summary-title').textContent = 'Świetny wynik!';
      $('#summary-subtitle').textContent = 'Większość siedzi już pewnie. Powtórz tylko kilka brakujących słówek poniżej.';
    } else {
      $('#summary-title').textContent = 'Dobra rozgrzewka!';
      $('#summary-subtitle').textContent = 'Błędne słówka trafiły automatycznie do filtra „Do powtórki”.';
    }

    const missed = state.quizMissed;
    const retryBtn = $('#summary-retry-wrong-btn');
    const missedSec = $('#summary-missed-section');

    if (missed.length) {
      retryBtn.hidden = false;
      retryBtn.textContent = 'Powtórz tylko błędy (' + missed.length + ')';
      missedSec.hidden = false;
      $('#summary-missed-list').innerHTML = missed
        .map(
          (w) =>
            '<li class="missed-item">' +
              '<div>' +
                '<span class="missed-jp">' + escapeHtml(w.kana) + (w.kanji ? ' · ' + escapeHtml(w.kanji) : '') + '</span>' +
                '<span class="missed-romaji">' + escapeHtml(w.romaji) + '</span>' +
              '</div>' +
              '<span class="missed-meaning">' + escapeHtml(getMeaningPrimary(w)) +
                (getMeaningSecondary(w) ? ' (' + escapeHtml(getMeaningSecondary(w)) + ')' : '') +
              '</span>' +
            '</li>'
        )
        .join('');
    } else {
      retryBtn.hidden = true;
      missedSec.hidden = true;
    }

    showQuizScreen('summary');
  }

  // ---------- Matching Pairs Sprint ----------
  function stopMatchTimer() {
    if (state.matchTimerId) {
      clearInterval(state.matchTimerId);
      state.matchTimerId = null;
    }
  }

  function startMatchRound(pool) {
    stopMatchTimer();
    const count = Math.min(6, pool.length);
    const picked = shuffleArray(pool).slice(0, count);
    state.matchPairs = picked;
    state.matchSelectedLeft = null;
    state.matchSelectedRight = null;
    state.matchSolved = 0;
    state.matchMistakes = 0;
    state.matchStartTime = Date.now();

    $('#match-round-done').hidden = true;
    $('#m-round-label').textContent = 'Runda ' + state.matchRound + ' · 0 / ' + count + ' par';
    $('#m-timer-label').textContent = '00:00';
    $('#q-score-live').textContent = '0 / ' + count;
    $('#q-streak-live').textContent = String(state.quizStreak);

    const leftItems = shuffleArray(picked);
    const rightItems = shuffleArray(picked);

    $('#match-left').innerHTML = leftItems
      .map((w) => {
        const jp = getDisplayJp(w);
        return (
          '<button type="button" class="match-item" data-side="left" data-id="' + w.id + '">' +
            '<span class="mc-main is-jp">' + escapeHtml(jp.main) + '</span>' +
            (jp.furigana || store.showRomaji
              ? '<span class="mc-sub">' +
                escapeHtml([jp.furigana, store.showRomaji ? w.romaji : ''].filter(Boolean).join(' · ')) +
                '</span>'
              : '') +
          '</button>'
        );
      })
      .join('');

    $('#match-right').innerHTML = rightItems
      .map((w) => {
        const sec = getMeaningSecondary(w);
        return (
          '<button type="button" class="match-item" data-side="right" data-id="' + w.id + '">' +
            '<span class="mc-main">' + escapeHtml(getMeaningPrimary(w)) + '</span>' +
            (sec ? '<span class="mc-sub">' + escapeHtml(sec) + '</span>' : '') +
          '</button>'
        );
      })
      .join('');

    state.matchTimerId = setInterval(() => {
      const secs = Math.floor((Date.now() - state.matchStartTime) / 1000);
      const mm = String(Math.floor(secs / 60)).padStart(2, '0');
      const ss = String(secs % 60).padStart(2, '0');
      $('#m-timer-label').textContent = mm + ':' + ss;
    }, 250);
  }

  function handleMatchClick(btn) {
    if (btn.classList.contains('is-matched')) return;
    const side = btn.dataset.side;

    if (side === 'left') {
      $$('#match-left .match-item.is-selected').forEach((b) => b.classList.remove('is-selected'));
      state.matchSelectedLeft = btn;
      btn.classList.add('is-selected');
    } else {
      $$('#match-right .match-item.is-selected').forEach((b) => b.classList.remove('is-selected'));
      state.matchSelectedRight = btn;
      btn.classList.add('is-selected');
    }

    if (state.matchSelectedLeft && state.matchSelectedRight) {
      const leftBtn = state.matchSelectedLeft;
      const rightBtn = state.matchSelectedRight;
      state.matchSelectedLeft = null;
      state.matchSelectedRight = null;

      if (leftBtn.dataset.id === rightBtn.dataset.id) {
        leftBtn.classList.remove('is-selected');
        rightBtn.classList.remove('is-selected');
        leftBtn.classList.add('is-matched');
        rightBtn.classList.add('is-matched');
        leftBtn.disabled = true;
        rightBtn.disabled = true;

        state.matchSolved += 1;
        state.quizStreak += 1;
        store.streak += 1;
        if (store.streak > store.bestStreak) store.bestStreak = store.streak;
        saveStore();
        updateRailStats();

        const total = state.matchPairs.length;
        $('#m-round-label').textContent = 'Runda ' + state.matchRound + ' · ' + state.matchSolved + ' / ' + total + ' par';
        $('#q-score-live').textContent = state.matchSolved + ' / ' + total;
        $('#q-streak-live').textContent = String(state.quizStreak);

        if (state.matchSolved === total) {
          stopMatchTimer();
          const elapsed = ((Date.now() - state.matchStartTime) / 1000).toFixed(1);
          $('#match-round-msg').innerHTML =
            '<strong>Runda ukończona w ' + elapsed + ' s!</strong>' +
            '<span>Pomyłki: ' + state.matchMistakes + '</span>';
          $('#match-round-done').hidden = false;
        }
      } else {
        state.matchMistakes += 1;
        state.quizStreak = 0;
        store.streak = 0;
        store.review[leftBtn.dataset.id] = true;
        saveStore();
        updateRailStats();
        $('#q-streak-live').textContent = '0';

        leftBtn.classList.remove('is-selected');
        rightBtn.classList.remove('is-selected');
        leftBtn.classList.add('is-shake');
        rightBtn.classList.add('is-shake');
        setTimeout(() => {
          leftBtn.classList.remove('is-shake');
          rightBtn.classList.remove('is-shake');
        }, 320);
      }
    }
  }

  // ==========================================================================
  // VIEW 3: GRAMMAR / CONJUGATION DRILL (jconj-style)
  // ==========================================================================

  function getConjWordPool() {
    if (!CONJ) return [];
    const prefs = store.conjPrefs;
    const base = CONJ.getBaseWords();
    const all = prefs.includeExtra ? base.concat(CONJ.extraWords) : base;
    return all.filter((w) => {
      if (w.type === 'na_adj') return prefs.includeExtra;
      return Boolean(prefs.types[w.type]);
    });
  }

  function getEnabledConjForms() {
    const f = store.conjPrefs.forms;
    return Object.keys(f).filter((k) => f[k]);
  }

  function getEnabledConjPoliteness() {
    const p = store.conjPrefs.politeness;
    return Object.keys(p).filter((k) => p[k]);
  }

  function updateConjPoolSummary() {
    const pool = getConjWordPool();
    const el = $('#conj-pool-summary');
    if (el) {
      el.textContent =
        'Pula: ' + pool.length + ' słów (' + (store.conjPrefs.includeExtra ? 'JLPT N5–N4' : 'Genki L1–L3') + ')';
    }
  }

  function updateConjStats() {
    $('#conj-streak').textContent = String(state.conjStreak);
    $('#conj-best').textContent = String(store.conjBest || 0);
    if (state.conjTotal === 0) {
      $('#conj-accuracy').textContent = '—';
    } else {
      const pct = Math.round((state.conjRight / state.conjTotal) * 100);
      $('#conj-accuracy').textContent = pct + '% (' + state.conjRight + '/' + state.conjTotal + ')';
    }
  }

  function syncConjImeUi() {
    const on = Boolean(store.conjPrefs.autoKana);
    const pill = $('#conj-ime-pill');
    const cb = $('#conj-auto-kana');
    if (pill) {
      pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      pill.textContent = on ? 'Auto-ひらがな: WŁ' : 'Auto-ひらがな: WYŁ';
    }
    if (cb) cb.checked = on;
    const input = $('#conj-input');
    if (input) {
      input.placeholder = on ? 'np. tabemasen → たべません' : 'np. tabemasen albo たべません';
    }
  }

  function nextConjugationPrompt() {
    if (!CONJ) return;
    const pool = getConjWordPool();
    const forms = getEnabledConjForms();
    const pols = getEnabledConjPoliteness();
    updateConjPoolSummary();

    if (!pool.length || !forms.length || !pols.length) {
      showToast('Wybierz przynajmniej jedną część mowy, formę i styl.');
      return;
    }

    let chosen = null;
    for (let tries = 0; tries < 10; tries++) {
      const word = pool[Math.floor(Math.random() * pool.length)];
      const formKey = forms[Math.floor(Math.random() * forms.length)];
      const politeness = pols[Math.floor(Math.random() * pols.length)];
      if (formKey === 'present' && politeness === 'plain' && word.type !== 'na_adj' && (forms.length > 1 || pols.length > 1)) {
        continue;
      }
      const key = word.id + '|' + formKey + '|' + (formKey === 'te' ? 'te' : politeness);
      if (key !== state.conjLastKey || tries === 9) {
        const result = CONJ.conjugate(word, formKey, politeness);
        chosen = { word, formKey, politeness, result, key };
        break;
      }
    }

    if (!chosen) {
      const word = pool[0];
      const formKey = forms[0];
      const politeness = pols[0];
      chosen = { word, formKey, politeness, result: CONJ.conjugate(word, formKey, politeness), key: word.id };
    }

    state.conjCurrent = chosen;
    state.conjLastKey = chosen.key;
    state.conjAnswered = false;
    renderConjugationCard();

    const input = $('#conj-input');
    if (input) {
      input.value = '';
      input.disabled = false;
      setTimeout(() => input.focus(), 20);
    }
  }

  function renderConjugationCard() {
    const cur = state.conjCurrent;
    if (!cur || !CONJ) return;
    const { word, formKey, politeness } = cur;

    const pills = [];
    if (store.conjPrefs.showWordType) {
      pills.push('<span class="tag-pill">' + escapeHtml(CONJ.TYPE_LABELS[word.type] || word.type) + '</span>');
    }
    pills.push('<span class="tag-pill">' + word.lessons.map((l) => 'L' + l).join(' + ') + '</span>');
    $('#conj-meta-pills').innerHTML = pills.join('');

    const jp = getDisplayJp(word);
    const meanPrimary = getMeaningPrimary(word);
    const meanSec = getMeaningSecondary(word);
    $('#conj-word-display').innerHTML =
      (jp.furigana ? '<div class="jp-furigana">' + escapeHtml(jp.furigana) + '</div>' : '') +
      '<div class="jp-primary">' + escapeHtml(jp.main) + '</div>' +
      (store.showRomaji ? '<div class="jp-romaji">' + escapeHtml(word.romaji) + '</div>' : '') +
      '<div class="conj-word-meaning">' + escapeHtml(meanPrimary) + (meanSec ? ' · ' + escapeHtml(meanSec) : '') + '</div>';

    const formMeta = CONJ.FORM_BADGES[formKey];
    const targetPills = [];
    if (formKey !== 'te') {
      targetPills.push(
        '<span class="conj-target-pill">' + escapeHtml(CONJ.POLITENESS_LABELS[politeness]) + '</span>'
      );
    }
    const isHighlight = formKey === 'negative' || formKey === 'past' || formKey === 'past_neg' || formKey === 'te';
    targetPills.push(
      '<span class="conj-target-pill' + (isHighlight ? ' is-accent' : '') + '">' +
        escapeHtml(formMeta.label) +
      '</span>'
    );
    $('#conj-target-pills').innerHTML = targetPills.join('');

    if (!state.conjAnswered) {
      const stamp = $('#conj-verdict-stamp');
      stamp.classList.remove('is-visible', 'is-success');
      const fb = $('#conj-feedback');
      fb.hidden = true;
      fb.classList.remove('is-correct', 'is-wrong');
      $('#conj-hint-text').textContent = '';
      $('#conj-submit-btn').disabled = false;
      $('#conj-hint-btn').disabled = false;
      $('#conj-skip-btn').disabled = false;
    }

    updateConjStats();
  }

  function handleConjInputLive(e) {
    if (!store.conjPrefs.autoKana || !CONJ) return;
    const input = e.target;
    const before = input.value;
    const converted = CONJ.convertRomajiToHiragana(before, false);
    if (converted !== before) {
      const pos = input.selectionStart || converted.length;
      const diff = before.length - converted.length;
      input.value = converted;
      const nextPos = Math.max(0, pos - diff);
      try {
        input.setSelectionRange(nextPos, nextPos);
      } catch (_) {}
    }
  }

  function handleConjSubmit(e) {
    e.preventDefault();
    if (!state.conjCurrent || !CONJ) return;

    if (state.conjAnswered) {
      nextConjugationPrompt();
      return;
    }

    const input = $('#conj-input');
    let rawVal = input.value.trim();
    if (!rawVal) {
      input.focus();
      return;
    }

    if (store.conjPrefs.autoKana) {
      rawVal = CONJ.convertRomajiToHiragana(rawVal, true);
      input.value = rawVal;
    }

    const res = state.conjCurrent.result;
    const normInput = normalizeAnswer(rawVal);
    const canonInput = romajiCanonical(rawVal);

    let isCorrect = false;
    for (const k of res.acceptedKana) {
      if (normalizeAnswer(k) === normInput) isCorrect = true;
    }
    for (const kj of res.acceptedKanji) {
      if (normalizeAnswer(kj) === normInput) isCorrect = true;
    }
    for (const r of res.acceptedRomaji) {
      if (normalizeAnswer(r) === normInput || romajiCanonical(r) === canonInput) isCorrect = true;
    }
    if (!isCorrect) {
      const asKana = normalizeAnswer(CONJ.convertRomajiToHiragana(rawVal, true));
      for (const k of res.acceptedKana) {
        if (normalizeAnswer(k) === asKana) isCorrect = true;
      }
    }

    state.conjAnswered = true;
    state.conjTotal += 1;
    input.disabled = true;
    $('#conj-submit-btn').disabled = true;
    $('#conj-hint-btn').disabled = true;
    $('#conj-skip-btn').disabled = true;

    const stamp = $('#conj-verdict-stamp');
    const fb = $('#conj-feedback');
    const answerFull =
      escapeHtml(res.kana) +
      (res.kanji ? ' (' + escapeHtml(res.kanji) + ')' : '') +
      ' · ' + escapeHtml(res.romaji);

    if (isCorrect) {
      state.conjRight += 1;
      state.conjStreak += 1;
      if (state.conjStreak > (store.conjBest || 0)) {
        store.conjBest = state.conjStreak;
      }
      stamp.textContent = '正';
      stamp.classList.add('is-success', 'is-visible');
      fb.classList.add('is-correct');
      $('#conj-feedback-text').innerHTML =
        '<strong>Dobrze!</strong>' +
        '<span>' + answerFull + '</span>';
    } else {
      state.conjStreak = 0;
      stamp.textContent = '誤';
      stamp.classList.remove('is-success');
      stamp.classList.add('is-visible');
      fb.classList.add('is-wrong');
      $('#conj-feedback-text').innerHTML =
        '<strong>Nie tym razem (wpisano: „' + escapeHtml(rawVal) + '”)</strong>' +
        '<span>Poprawnie: <strong>' + answerFull + '</strong></span>' +
        '<span class="conj-rule-line">Reguła: ' + escapeHtml(res.rule) + '</span>';
    }

    saveStore();
    updateConjStats();
    fb.hidden = false;
    $('#conj-next-btn').focus();
  }

  // ==========================================================================
  // VIEW 4: SENTENCES — JLPT N5-N4 GRAMMAR CLOZE
  // ==========================================================================

  const SENT_POS_LABELS = {
    verb: 'Czasownik',
    adj: 'Przymiotnik',
    noun: 'Rzeczownik'
  };

  function getFilteredSentences() {
    return SENTENCES.filter((s) => {
      if (state.sentLevel !== 'all' && s.level !== state.sentLevel) return false;
      if (state.sentPos !== 'all' && s.pos !== state.sentPos) return false;
      if (state.sentReviewOnly && !store.sentMissed[s.id]) return false;
      return true;
    });
  }

  function updateSentenceStats() {
    const masteredCount = SENTENCES.filter((s) => store.sentMastered[s.id]).length;
    const missedCount = SENTENCES.filter((s) => store.sentMissed[s.id]).length;
    $('#sent-mastered-stat').textContent = masteredCount + ' / ' + SENTENCES.length;
    $('#sent-streak').textContent = String(state.sentStreak);
    $('#sent-best').textContent = String(store.sentBest || 0);
    $('#sent-missed-count').textContent = String(missedCount);
  }

  function syncSentImeUi() {
    const on = Boolean(store.conjPrefs.autoKana);
    const pill = $('#sent-ime-pill');
    if (pill) {
      pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      pill.textContent = on ? 'Auto-ひらがな: WŁ' : 'Auto-ひらがな: WYŁ';
    }
    const input = $('#sent-input');
    if (input) {
      input.placeholder = on ? 'np. totte → とって' : 'np. totte albo とって';
    }
  }

  function rebuildSentenceDeck(shouldShuffle) {
    const pool = getFilteredSentences();
    state.sentDeck = shouldShuffle ? shuffleArray(pool) : pool;
    state.sentIndex = 0;
    state.sentAnswered = false;
    state.sentChoices = [];
    prepareCurrentSentence();
  }

  function prepareCurrentSentence() {
    state.sentAnswered = false;
    state.sentLastCorrect = false;
    const cur = state.sentDeck[state.sentIndex];
    state.sentChoices = cur ? shuffleArray(cur.choices.map((c) => ({ ...c }))) : [];
    renderSentenceCard();
    if (cur && store.sentMode === 'type') {
      const input = $('#sent-input');
      if (input) {
        input.value = '';
        input.disabled = false;
        setTimeout(() => input.focus(), 25);
      }
    }
  }

  function formatChoiceText(choice) {
    if (store.scriptMode === 'kana') {
      return { main: choice.kana, sub: store.showRomaji ? choice.romaji : '' };
    }
    if (store.scriptMode === 'kanji') {
      return { main: choice.kanji || choice.kana, sub: store.showRomaji ? choice.romaji : '' };
    }
    // furigana mode
    const subs = [];
    if (choice.kanji && choice.kanji !== choice.kana) subs.push(choice.kana);
    if (store.showRomaji) subs.push(choice.romaji);
    return { main: choice.kanji || choice.kana, sub: subs.join(' · ') };
  }

  function renderSentenceCard() {
    updateSentenceStats();
    const emptyEl = $('#sent-empty');
    const stageEl = $('#sent-stage');

    if (!state.sentDeck.length) {
      emptyEl.hidden = false;
      stageEl.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    stageEl.hidden = false;

    if (state.sentIndex >= state.sentDeck.length) state.sentIndex = 0;
    const item = state.sentDeck[state.sentIndex];

    $('#sent-counter').textContent = (state.sentIndex + 1) + ' / ' + state.sentDeck.length;

    const pills = [
      '<span class="tag-pill is-dialogue">' + escapeHtml(item.level) + '</span>',
      '<span class="tag-pill">' + escapeHtml(SENT_POS_LABELS[item.pos] || item.pos) + '</span>'
    ];
    if (store.sentMastered[item.id]) {
      pills.push('<span class="tag-pill is-mastered">Opanowane</span>');
    } else if (store.sentMissed[item.id]) {
      pills.push('<span class="tag-pill is-review">Do powtórki</span>');
    }
    $('#sent-meta-pills').innerHTML = pills.join('');

    // Pattern slot & audio button: hide audio before answering so it doesn't spoil the blank
    $('#sent-pattern-slot').textContent = state.sentAnswered
      ? 'Konstrukcja: ' + item.pattern
      : 'Uzupełnij lukę właściwą formą (' + item.level + ')';
    $('#sent-audio-btn').hidden = !state.sentAnswered;

    // Sentence text respecting scriptMode (Kana / Z furiganą / Samo Kanji)
    const useKanaOnly = store.scriptMode === 'kana';
    const beforeTxt = useKanaOnly ? item.beforeKana : item.beforeKanji;
    const afterTxt = useKanaOnly ? item.afterKana : item.afterKanji;
    const blankText = state.sentAnswered
      ? (useKanaOnly ? item.answerKana : item.answerKanji)
      : '　　　';
    const blankClass = state.sentAnswered
      ? (state.sentLastCorrect ? 'sent-blank is-correct' : 'sent-blank is-wrong')
      : 'sent-blank';

    $('#sent-jp-line').innerHTML =
      escapeHtml(beforeTxt) +
      '<span class="' + blankClass + '">' + escapeHtml(blankText) + '</span>' +
      escapeHtml(afterTxt);

    // Subtle kana reading line in furigana mode when kanji differs from kana
    const kanaSubEl = $('#sent-kana-sub');
    if (store.scriptMode === 'furigana' && (item.beforeKanji !== item.beforeKana || item.afterKanji !== item.afterKana)) {
      const subBlank = state.sentAnswered ? item.answerKana : '（　　）';
      kanaSubEl.textContent = item.beforeKana + subBlank + item.afterKana;
      kanaSubEl.hidden = false;
    } else {
      kanaSubEl.hidden = true;
    }

    // Base word cue (without revealing verb/adjective conjugation group)
    const cueMain = store.scriptMode === 'kana' ? item.baseKana : item.baseKanji;
    const cueParts = [];
    if (store.scriptMode === 'furigana' && item.baseKanji !== item.baseKana) cueParts.push(item.baseKana);
    if (store.showRomaji) cueParts.push(item.baseRomaji);

    $('#sent-cue-box').innerHTML =
      '<span>Słowo bazowe:</span>' +
      '<span class="sent-cue-jp">' + escapeHtml(cueMain) + '</span>' +
      (cueParts.length ? '<span class="sent-cue-meta">(' + escapeHtml(cueParts.join(' · ')) + ')</span>' : '');

    // Translation revealed ONLY after answering (respecting global PL / PL+EN / EN)
    const transEl = $('#sent-translation');
    if (state.sentAnswered) {
      const meanPrimary = store.langMode === 'en' ? item.en : item.pl;
      const meanSec = store.langMode === 'both' ? item.en : '';
      transEl.innerHTML =
        '<span>' + escapeHtml(meanPrimary) + '</span>' +
        (meanSec ? '<span class="sent-translation-en">' + escapeHtml(meanSec) + '</span>' : '');
      transEl.hidden = false;
    } else {
      transEl.innerHTML = '';
      transEl.hidden = true;
    }

    // Input mode visibility
    const isMc = store.sentMode === 'mc';
    $('#sent-mc-grid').hidden = !isMc;
    $('#sent-typing-form').hidden = isMc;

    if (isMc) {
      const keys = ['1', '2', '3', '4'];
      $('#sent-mc-grid').innerHTML = state.sentChoices
        .map((ch, idx) => {
          const fmt = formatChoiceText(ch);
          let extraCls = '';
          if (state.sentAnswered) {
            if (ch.kana === item.answerKana) extraCls = ' is-correct';
            else if (ch._chosenWrong) extraCls = ' is-wrong';
          }
          return (
            '<button type="button" class="mc-option' + extraCls + '" data-sidx="' + idx + '"' +
              (state.sentAnswered ? ' disabled' : '') + '>' +
              '<span class="mc-key">' + keys[idx] + '</span>' +
              '<span class="mc-label-stack">' +
                '<span class="mc-main is-jp">' + escapeHtml(fmt.main) + '</span>' +
                (fmt.sub ? '<span class="mc-sub">' + escapeHtml(fmt.sub) + '</span>' : '') +
              '</span>' +
            '</button>'
          );
        })
        .join('');
    }

    if (!state.sentAnswered) {
      const stamp = $('#sent-verdict-stamp');
      stamp.classList.remove('is-visible', 'is-success');
      const fb = $('#sent-feedback');
      fb.hidden = true;
      fb.classList.remove('is-correct', 'is-wrong');
      $('#sent-hint-text').textContent = '';
      $('#sent-hint-btn').disabled = false;
      $('#sent-skip-btn').disabled = false;
      $('#sent-submit-btn').disabled = false;
    }
  }

  function handleSentMcChoice(idx) {
    if (state.sentAnswered) return;
    const item = state.sentDeck[state.sentIndex];
    const choice = state.sentChoices[idx];
    if (!item || !choice) return;

    const isCorrect = choice.kana === item.answerKana;
    if (!isCorrect) choice._chosenWrong = true;
    finishSentenceQuestion(item, isCorrect, null);
  }

  function handleSentTypingSubmit(e) {
    e.preventDefault();
    if (state.sentAnswered) {
      stepNextSentence();
      return;
    }
    const item = state.sentDeck[state.sentIndex];
    const input = $('#sent-input');
    if (!item || !input) return;

    let rawVal = input.value.trim();
    if (!rawVal) {
      input.focus();
      return;
    }
    if (store.conjPrefs.autoKana && CONJ) {
      rawVal = CONJ.convertRomajiToHiragana(rawVal, true);
      input.value = rawVal;
    }

    const acceptedList = [item.answerKana, item.answerKanji, item.answerRomaji, ...(item.accepted || [])];
    const normIn = normalizeAnswer(rawVal);
    const canonIn = romajiCanonical(rawVal);
    const asKana = CONJ ? normalizeAnswer(CONJ.convertRomajiToHiragana(rawVal, true)) : normIn;

    let isCorrect = false;
    for (const acc of acceptedList) {
      if (!acc) continue;
      if (normalizeAnswer(acc) === normIn || normalizeAnswer(acc) === asKana || romajiCanonical(acc) === canonIn) {
        isCorrect = true;
        break;
      }
    }

    input.disabled = true;
    $('#sent-submit-btn').disabled = true;
    finishSentenceQuestion(item, isCorrect, rawVal);
  }

  function finishSentenceQuestion(item, isCorrect, typedVal) {
    state.sentAnswered = true;
    state.sentLastCorrect = isCorrect;
    $('#sent-hint-btn').disabled = true;
    $('#sent-skip-btn').disabled = true;

    if (isCorrect) {
      state.sentStreak += 1;
      if (state.sentStreak > (store.sentBest || 0)) store.sentBest = state.sentStreak;
      store.sentMastered[item.id] = true;
      delete store.sentMissed[item.id];
    } else {
      state.sentStreak = 0;
      store.sentMissed[item.id] = true;
      delete store.sentMastered[item.id];
    }
    saveStore();
    renderSentenceCard();

    const stamp = $('#sent-verdict-stamp');
    const fb = $('#sent-feedback');
    const ansFull =
      escapeHtml(item.answerKanji) +
      (item.answerKanji !== item.answerKana ? ' (' + escapeHtml(item.answerKana) + ')' : '') +
      ' · ' + escapeHtml(item.answerRomaji);

    if (isCorrect) {
      stamp.textContent = '正';
      stamp.classList.add('is-success', 'is-visible');
      fb.classList.add('is-correct');
      $('#sent-feedback-text').innerHTML =
        '<strong>Dobrze!</strong>' +
        '<span>' + ansFull + ' — ' + escapeHtml(item.pattern) + '</span>' +
        '<span class="conj-rule-line">' + escapeHtml(item.rule) + '</span>';
    } else {
      stamp.textContent = '誤';
      stamp.classList.remove('is-success');
      stamp.classList.add('is-visible');
      fb.classList.add('is-wrong');
      const typedNote = typedVal ? ' (wpisano: „' + escapeHtml(typedVal) + '”)' : '';
      $('#sent-feedback-text').innerHTML =
        '<strong>Nie tym razem' + typedNote + '</strong>' +
        '<span>Poprawnie: <strong>' + ansFull + '</strong> (' + escapeHtml(item.pattern) + ')</span>' +
        '<span class="conj-rule-line">Reguła: ' + escapeHtml(item.rule) + '</span>';
    }

    fb.hidden = false;
    $('#sent-next-btn').focus();
  }

  function stepNextSentence() {
    if (!state.sentDeck.length) return;
    if (state.sentReviewOnly && state.sentLastCorrect) {
      rebuildSentenceDeck(true);
      return;
    }
    state.sentIndex += 1;
    if (state.sentIndex >= state.sentDeck.length) {
      state.sentDeck = shuffleArray(getFilteredSentences());
      state.sentIndex = 0;
      showToast('Cała pula zdań przerobiona — tasuję ponownie!');
    }
    prepareCurrentSentence();
  }

  // ==========================================================================
  // VIEW 5: VOCABULARY LEDGER
  // ==========================================================================

  function renderLedger() {
    const query = state.ledgerSearch.trim().toLowerCase();
    const basePool = getFilteredPool();

    const filtered = basePool.filter((w) => {
      if (state.ledgerStatus === 'mastered' && !store.mastered[w.id]) return false;
      if (state.ledgerStatus === 'review' && !store.review[w.id]) return false;
      if (state.ledgerStatus === 'new' && (store.mastered[w.id] || store.review[w.id])) return false;

      if (query) {
        const hay = [w.kana, w.kanji || '', w.romaji, (w.altRomaji || []).join(' '), w.pl, w.en, getCategoryLabel(w.category)]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    const tbody = $('#ledger-tbody');
    const emptyEl = $('#ledger-empty');

    if (!filtered.length) {
      tbody.innerHTML = '';
      emptyEl.hidden = false;
      return;
    }

    emptyEl.hidden = true;
    tbody.innerHTML = filtered
      .map((w) => {
        const statusKey = store.mastered[w.id] ? 'mastered' : store.review[w.id] ? 'review' : 'new';
        const statusLabel = statusKey === 'mastered' ? 'Opanowane' : statusKey === 'review' ? 'Do powtórki' : 'Nowe';
        const sec = getMeaningSecondary(w);
        const lessonsLabel = w.lessons.map((l) => 'L' + l).join('·');

        const jp = getDisplayJp(w);
        return (
          '<tr>' +
            '<td>' +
              '<div class="ledger-jp-cell">' +
                '<button type="button" class="icon-btn ledger-audio-btn" data-speak="' + w.id + '" aria-label="Odsłuchaj ' + escapeHtml(w.kana) + '" title="Odsłuchaj">' +
                  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>' +
                '</button>' +
                '<div class="ledger-jp-stack">' +
                  '<span class="ledger-kana">' + escapeHtml(jp.main) + (w.inDialogue ? ' ★' : '') + '</span>' +
                  (jp.furigana ? '<span class="ledger-kanji">' + escapeHtml(jp.furigana) + '</span>' : '') +
                '</div>' +
              '</div>' +
            '</td>' +
            '<td class="ledger-romaji">' + escapeHtml(w.romaji) + '</td>' +
            '<td>' +
              '<span>' + escapeHtml(getMeaningPrimary(w)) + '</span>' +
              (sec ? '<span class="ledger-mean-en">' + escapeHtml(sec) + '</span>' : '') +
            '</td>' +
            '<td class="col-num"><span class="tag-pill">' + lessonsLabel + '</span></td>' +
            '<td class="col-num">' +
              '<button type="button" class="status-btn" data-cycle="' + w.id + '" data-state="' + statusKey + '" title="Kliknij, aby zmienić status">' +
                statusLabel +
              '</button>' +
            '</td>' +
          '</tr>'
        );
      })
      .join('');
  }

  function cycleWordStatus(id) {
    if (store.mastered[id]) {
      delete store.mastered[id];
      delete store.review[id];
    } else if (store.review[id]) {
      delete store.review[id];
      store.mastered[id] = true;
    } else {
      store.review[id] = true;
    }
    saveStore();
    updateRailStats();
    renderLedger();
  }

  // ---------- Mobile Drawer ----------
  function openMobileRail() {
    $('#study-rail').classList.add('is-open');
    $('#rail-backdrop').hidden = false;
    $('#mobile-drawer-btn').setAttribute('aria-expanded', 'true');
  }

  function closeMobileRail() {
    $('#study-rail').classList.remove('is-open');
    $('#rail-backdrop').hidden = true;
    $('#mobile-drawer-btn').setAttribute('aria-expanded', 'false');
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Theme
    $('#theme-toggle').addEventListener('click', toggleTheme);
    $('#mobile-theme-btn').addEventListener('click', toggleTheme);

    // Mobile Drawer
    $('#mobile-drawer-btn').addEventListener('click', openMobileRail);
    $('#rail-close-btn').addEventListener('click', closeMobileRail);
    $('#rail-backdrop').addEventListener('click', closeMobileRail);

    // Mode tabs
    $$('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    // Lesson filter
    $$('#lesson-filter-group .pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.lesson = btn.dataset.lesson === 'all' ? 'all' : Number(btn.dataset.lesson);
        $$('#lesson-filter-group .pill-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        populateCategories();
        onFiltersChanged();
      });
    });

    // Category filter
    $('#category-select').addEventListener('change', (e) => {
      state.category = e.target.value;
      onFiltersChanged();
    });

    // Dialogue & review-only filters
    $('#filter-dialogue').addEventListener('change', (e) => {
      state.dialogueOnly = e.target.checked;
      onFiltersChanged();
    });
    $('#filter-review-only').addEventListener('change', (e) => {
      state.reviewOnly = e.target.checked;
      onFiltersChanged();
    });

    // Language mode
    $$('#lang-mode-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.langMode = btn.dataset.lang;
        saveStore();
        $$('#lang-mode-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        renderFlashcard();
        if (state.view === 'ledger') renderLedger();
        if (state.view === 'grammar') renderConjugationCard();
        if (state.view === 'sentences') renderSentenceCard();
        if (state.view === 'quiz' && state.quizRunning && state.quizType !== 'match') {
          renderQuizQuestion();
        }
      });
    });

    // Script mode (Kana / Z furiganą / Samo Kanji) & Romaji toggle
    $$('#script-mode-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.scriptMode = btn.dataset.script;
        saveStore();
        $$('#script-mode-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        renderFlashcard();
        if (state.view === 'ledger') renderLedger();
        if (state.view === 'grammar') renderConjugationCard();
        if (state.view === 'sentences') renderSentenceCard();
        if (state.view === 'quiz' && state.quizRunning && state.quizType !== 'match') {
          renderQuizQuestion();
        }
      });
    });
    $('#toggle-romaji').addEventListener('change', (e) => {
      store.showRomaji = e.target.checked;
      saveStore();
      renderFlashcard();
      if (state.view === 'ledger') renderLedger();
      if (state.view === 'grammar') renderConjugationCard();
      if (state.view === 'sentences') renderSentenceCard();
      if (state.view === 'quiz' && state.quizRunning && state.quizType !== 'match') {
        renderQuizQuestion();
      }
    });

    // Reset filters buttons
    $$('[data-action="reset-filters"]').forEach((btn) => {
      btn.addEventListener('click', resetFilters);
    });

    // Reset progress
    $('#reset-progress-btn').addEventListener('click', () => {
      if (!window.confirm('Wyzerować wszystkie opanowane słówka, listę powtórek i serię?')) return;
      store.mastered = {};
      store.review = {};
      store.streak = 0;
      store.bestStreak = 0;
      store.conjBest = 0;
      store.sentMastered = {};
      store.sentMissed = {};
      store.sentBest = 0;
      state.conjStreak = 0;
      state.sentStreak = 0;
      saveStore();
      updateConjStats();
      updateSentenceStats();
      onFiltersChanged();
      if (state.view === 'sentences') rebuildSentenceDeck(true);
      showToast('Postępy zostały wyzerowane.');
    });

    // Flashcard interactions
    $('#flashcard').addEventListener('click', (e) => {
      if (e.target.closest('.audio-trigger')) return;
      flipFlashcard();
    });
    $('#fc-audio-front').addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.fcDeck[state.fcIndex]) speakJapanese(state.fcDeck[state.fcIndex]);
    });
    $('#fc-audio-back').addEventListener('click', (e) => {
      e.stopPropagation();
      if (state.fcDeck[state.fcIndex]) speakJapanese(state.fcDeck[state.fcIndex]);
    });
    $('#fc-prev-btn').addEventListener('click', () => stepFlashcard(-1));
    $('#fc-next-btn').addEventListener('click', () => stepFlashcard(1));
    $('#fc-know-btn').addEventListener('click', () => gradeFlashcard(true));
    $('#fc-review-btn').addEventListener('click', () => gradeFlashcard(false));
    $('#fc-shuffle-btn').addEventListener('click', () => {
      rebuildFlashcardDeck(true);
      showToast('Talia została potasowana.');
    });

    $$('#fc-direction-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.fcDir = btn.dataset.dir;
        state.fcFlipped = false;
        $$('#fc-direction-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        renderFlashcard();
      });
    });

    // Quiz Setup
    $$('#quiz-type-group .choice-tile').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizType = btn.dataset.qtype;
        $$('#quiz-type-group .choice-tile').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        updateQuizSetupVisibility();
      });
    });

    $$('#quiz-count-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizCount = btn.dataset.count === 'all' ? 'all' : Number(btn.dataset.count);
        $$('#quiz-count-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
      });
    });

    $$('#quiz-dir-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.quizDir = btn.dataset.qdir;
        $$('#quiz-dir-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
      });
    });

    $('#quiz-start-btn').addEventListener('click', () => startQuiz());
    $('#q-quit-btn').addEventListener('click', () => {
      stopMatchTimer();
      state.quizRunning = false;
      showQuizScreen('setup');
    });

    // Quiz Active
    $('#q-mc-options').addEventListener('click', (e) => {
      const btn = e.target.closest('.mc-option');
      if (btn) handleMcChoice(btn);
    });
    $('#q-typing-form').addEventListener('submit', handleTypingSubmit);
    $('#q-hint-btn').addEventListener('click', () => {
      const item = state.quizQueue[state.quizPos];
      if (!item) return;
      const clean = item.romaji.replace(/^\(\.\.\.\s*o\)\s*|\.\.\.\s*/i, '');
      const reveal = clean.slice(0, Math.min(3, Math.ceil(clean.length / 2)));
      $('#q-hint-text').textContent = 'Podpowiedź: ' + reveal + '… (' + item.kana.length + ' zn. kana)';
    });
    $('#q-next-btn').addEventListener('click', nextQuizQuestion);
    $('#q-audio-btn').addEventListener('click', () => {
      const item = state.quizQueue[state.quizPos];
      if (item) speakJapanese(item);
    });

    // Match interactions
    $('#quiz-match').addEventListener('click', (e) => {
      const btn = e.target.closest('.match-item');
      if (btn) handleMatchClick(btn);
    });
    $('#match-next-round-btn').addEventListener('click', () => {
      state.matchRound += 1;
      startMatchRound(getFilteredPool());
    });

    // Summary actions
    $('#summary-retry-wrong-btn').addEventListener('click', () => {
      const wrongCopy = state.quizMissed.slice();
      startQuiz(wrongCopy);
    });
    $('#summary-restart-btn').addEventListener('click', () => startQuiz());
    $('#summary-back-btn').addEventListener('click', () => showQuizScreen('setup'));

    // Grammar / Conjugation interactions
    $('#conj-options-toggle').addEventListener('click', () => {
      const panel = $('#conj-options-panel');
      const willShow = panel.hidden;
      panel.hidden = !willShow;
      $('#conj-options-toggle').setAttribute('aria-expanded', willShow ? 'true' : 'false');
    });
    $('#conj-options-done').addEventListener('click', () => {
      $('#conj-options-panel').hidden = true;
      $('#conj-options-toggle').setAttribute('aria-expanded', 'false');
      nextConjugationPrompt();
    });
    $('#conj-cheat-toggle').addEventListener('click', () => {
      const panel = $('#conj-cheatsheet');
      const willShow = panel.hidden;
      panel.hidden = !willShow;
      $('#conj-cheat-toggle').setAttribute('aria-expanded', willShow ? 'true' : 'false');
    });
    $('#conj-cheat-close').addEventListener('click', () => {
      $('#conj-cheatsheet').hidden = true;
      $('#conj-cheat-toggle').setAttribute('aria-expanded', 'false');
    });

    $$('[data-conj-type]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.conjType;
        store.conjPrefs.types[key] = cb.checked;
        if (!getConjWordPool().length) {
          store.conjPrefs.types[key] = true;
          cb.checked = true;
          showToast('Zostaw zaznaczoną przynajmniej jedną część mowy.');
          return;
        }
        saveStore();
        updateConjPoolSummary();
        nextConjugationPrompt();
      });
    });
    $('#conj-extra-pack').addEventListener('change', (e) => {
      store.conjPrefs.includeExtra = e.target.checked;
      saveStore();
      updateConjPoolSummary();
      nextConjugationPrompt();
    });
    $$('[data-conj-form]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.conjForm;
        store.conjPrefs.forms[key] = cb.checked;
        if (!getEnabledConjForms().length) {
          store.conjPrefs.forms[key] = true;
          cb.checked = true;
          showToast('Zostaw zaznaczoną przynajmniej jedną formę.');
          return;
        }
        saveStore();
        nextConjugationPrompt();
      });
    });
    $$('[data-conj-pol]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.dataset.conjPol;
        store.conjPrefs.politeness[key] = cb.checked;
        if (!getEnabledConjPoliteness().length) {
          store.conjPrefs.politeness[key] = true;
          cb.checked = true;
          showToast('Zostaw zaznaczony przynajmniej jeden styl.');
          return;
        }
        saveStore();
        nextConjugationPrompt();
      });
    });
    $('#conj-auto-kana').addEventListener('change', (e) => {
      store.conjPrefs.autoKana = e.target.checked;
      saveStore();
      syncConjImeUi();
      syncSentImeUi();
    });
    $('#conj-ime-pill').addEventListener('click', () => {
      store.conjPrefs.autoKana = !store.conjPrefs.autoKana;
      saveStore();
      syncConjImeUi();
      syncSentImeUi();
      $('#conj-input').focus();
    });
    $('#conj-show-type').addEventListener('change', (e) => {
      store.conjPrefs.showWordType = e.target.checked;
      saveStore();
      renderConjugationCard();
    });

    $('#conj-input').addEventListener('input', handleConjInputLive);
    $('#conj-form').addEventListener('submit', handleConjSubmit);
    $('#conj-next-btn').addEventListener('click', nextConjugationPrompt);
    $('#conj-skip-btn').addEventListener('click', () => {
      state.conjStreak = 0;
      updateConjStats();
      nextConjugationPrompt();
    });
    $('#conj-hint-btn').addEventListener('click', () => {
      if (!state.conjCurrent) return;
      const res = state.conjCurrent.result;
      $('#conj-hint-text').textContent = res.rule;
    });
    $('#conj-audio-btn').addEventListener('click', () => {
      if (!state.conjCurrent) return;
      const textToRead = state.conjAnswered ? state.conjCurrent.result.kana : state.conjCurrent.word.kana;
      speakJapanese({ tts: textToRead, kana: textToRead });
    });

    // Sentences (JLPT N5-N4 Cloze) interactions
    $$('#sent-level-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sentLevel = btn.dataset.level;
        $$('#sent-level-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        rebuildSentenceDeck(true);
      });
    });
    $$('#sent-pos-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sentPos = btn.dataset.pos;
        $$('#sent-pos-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        rebuildSentenceDeck(true);
      });
    });
    $$('#sent-mode-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.sentMode = btn.dataset.smode;
        saveStore();
        $$('#sent-mode-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        renderSentenceCard();
        if (store.sentMode === 'type' && !state.sentAnswered) {
          const inp = $('#sent-input');
          if (inp) {
            inp.value = '';
            inp.disabled = false;
            setTimeout(() => inp.focus(), 20);
          }
        }
      });
    });
    $('#sent-review-toggle').addEventListener('click', () => {
      state.sentReviewOnly = !state.sentReviewOnly;
      $('#sent-review-toggle').setAttribute('aria-pressed', state.sentReviewOnly ? 'true' : 'false');
      rebuildSentenceDeck(true);
    });
    $('#sent-reset-filter-btn').addEventListener('click', () => {
      state.sentLevel = 'all';
      state.sentPos = 'all';
      state.sentReviewOnly = false;
      $$('#sent-level-group .seg-btn').forEach((b) =>
        b.setAttribute('aria-pressed', b.dataset.level === 'all' ? 'true' : 'false')
      );
      $$('#sent-pos-group .seg-btn').forEach((b) =>
        b.setAttribute('aria-pressed', b.dataset.pos === 'all' ? 'true' : 'false')
      );
      $('#sent-review-toggle').setAttribute('aria-pressed', 'false');
      rebuildSentenceDeck(true);
    });
    $('#sent-mc-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('.mc-option');
      if (btn) handleSentMcChoice(Number(btn.dataset.sidx));
    });
    $('#sent-input').addEventListener('input', handleConjInputLive);
    $('#sent-typing-form').addEventListener('submit', handleSentTypingSubmit);
    $('#sent-ime-pill').addEventListener('click', () => {
      store.conjPrefs.autoKana = !store.conjPrefs.autoKana;
      saveStore();
      syncConjImeUi();
      syncSentImeUi();
      $('#sent-input').focus();
    });
    $('#sent-hint-btn').addEventListener('click', () => {
      const item = state.sentDeck[state.sentIndex];
      if (!item) return;
      $('#sent-hint-text').textContent = 'Konstrukcja: ' + item.pattern;
    });
    $('#sent-skip-btn').addEventListener('click', () => {
      state.sentStreak = 0;
      updateSentenceStats();
      stepNextSentence();
    });
    $('#sent-next-btn').addEventListener('click', stepNextSentence);
    $('#sent-audio-btn').addEventListener('click', () => {
      const item = state.sentDeck[state.sentIndex];
      if (!item) return;
      const fullKana = item.beforeKana + item.answerKana + item.afterKana;
      speakJapanese({ tts: fullKana, kana: fullKana });
    });

    // Ledger
    $('#ledger-search').addEventListener('input', (e) => {
      state.ledgerSearch = e.target.value;
      renderLedger();
    });
    $$('#ledger-status-group .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.ledgerStatus = btn.dataset.status;
        $$('#ledger-status-group .seg-btn').forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        renderLedger();
      });
    });
    $('#ledger-tbody').addEventListener('click', (e) => {
      const speakBtn = e.target.closest('[data-speak]');
      if (speakBtn) {
        const w = VOCAB.find((x) => x.id === speakBtn.dataset.speak);
        if (w) speakJapanese(w);
        return;
      }
      const cycleBtn = e.target.closest('[data-cycle]');
      if (cycleBtn) {
        cycleWordStatus(cycleBtn.dataset.cycle);
      }
    });

    // Global Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileRail();
        return;
      }

      const tag = document.activeElement && document.activeElement.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (state.view === 'flashcards' && !inInput) {
        if (e.code === 'Space') {
          e.preventDefault();
          flipFlashcard();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepFlashcard(1);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepFlashcard(-1);
        } else if (e.key === '1') {
          e.preventDefault();
          gradeFlashcard(false);
        } else if (e.key === '2') {
          e.preventDefault();
          gradeFlashcard(true);
        } else if (e.key.toLowerCase() === 'a') {
          const cur = state.fcDeck[state.fcIndex];
          if (cur) speakJapanese(cur);
        }
      } else if (state.view === 'grammar') {
        if (e.key === 'Enter' && state.conjAnswered) {
          e.preventDefault();
          nextConjugationPrompt();
        } else if (!inInput && e.key.toLowerCase() === 'a' && state.conjCurrent) {
          const textToRead = state.conjAnswered ? state.conjCurrent.result.kana : state.conjCurrent.word.kana;
          speakJapanese({ tts: textToRead, kana: textToRead });
        }
      } else if (state.view === 'sentences') {
        if (!inInput && store.sentMode === 'mc' && ['1', '2', '3', '4'].includes(e.key) && !state.sentAnswered) {
          handleSentMcChoice(Number(e.key) - 1);
        } else if (e.key === 'Enter' && state.sentAnswered) {
          e.preventDefault();
          stepNextSentence();
        } else if (!inInput && e.key.toLowerCase() === 'a' && state.sentDeck[state.sentIndex]) {
          const cur = state.sentDeck[state.sentIndex];
          const fullKana = cur.beforeKana + cur.answerKana + cur.afterKana;
          speakJapanese({ tts: fullKana, kana: fullKana });
        }
      } else if (state.view === 'quiz' && state.quizRunning && state.quizType !== 'match') {
        if (!inInput && state.quizType === 'mc' && ['1', '2', '3', '4'].includes(e.key) && !state.quizAnswered) {
          const btn = $('#q-mc-options .mc-option[data-idx="' + (Number(e.key) - 1) + '"]');
          if (btn) handleMcChoice(btn);
        } else if (e.key === 'Enter' && state.quizAnswered) {
          e.preventDefault();
          nextQuizQuestion();
        } else if (!inInput && e.key.toLowerCase() === 'a') {
          const cur = state.quizQueue[state.quizPos];
          if (cur) speakJapanese(cur);
        }
      }
    });
  }

  // ---------- Init ----------
  function init() {
    applyTheme();

    // Sync persisted UI toggles
    $$('#lang-mode-group .seg-btn').forEach((b) =>
      b.setAttribute('aria-pressed', b.dataset.lang === store.langMode ? 'true' : 'false')
    );
    $$('#script-mode-group .seg-btn').forEach((b) =>
      b.setAttribute('aria-pressed', b.dataset.script === store.scriptMode ? 'true' : 'false')
    );
    $('#toggle-romaji').checked = Boolean(store.showRomaji);

    // Sync conjugation prefs
    $$('[data-conj-type]').forEach((cb) => {
      cb.checked = Boolean(store.conjPrefs.types[cb.dataset.conjType]);
    });
    $$('[data-conj-form]').forEach((cb) => {
      cb.checked = Boolean(store.conjPrefs.forms[cb.dataset.conjForm]);
    });
    $$('[data-conj-pol]').forEach((cb) => {
      cb.checked = Boolean(store.conjPrefs.politeness[cb.dataset.conjPol]);
    });
    $('#conj-extra-pack').checked = Boolean(store.conjPrefs.includeExtra);
    $('#conj-show-type').checked = Boolean(store.conjPrefs.showWordType);
    syncConjImeUi();
    syncSentImeUi();
    $$('#sent-mode-group .seg-btn').forEach((b) =>
      b.setAttribute('aria-pressed', b.dataset.smode === store.sentMode ? 'true' : 'false')
    );
    updateConjPoolSummary();
    updateConjStats();
    updateSentenceStats();

    populateCategories();
    updateQuizSetupVisibility();
    bindEvents();
    onFiltersChanged();

    // Pre-warm speech synthesis voice list
    if ('speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }
  }

  init();
})();
