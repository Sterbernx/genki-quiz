/* ==========================================================================
   Genki Studio — Japanese Conjugation Engine (jconj-style)
   Covers Genki L1–L3 verbs & i-adjectives + optional Genki L4–L5 pack (incl. na-adj)
   ========================================================================== */
(function () {
  'use strict';

  // Expanded JLPT N5–N4 conjugation pack (83 verbs & i/na adjectives -> 100 total with Genki L1–L3)
  const EXTRA_CONJ_WORDS = [
    // --- U-verbs (N5–N4, covering all endings: う・つ・る・む・ぶ・ぬ・く・ぐ・す) ---
    { id: 'ext-01', lessons: [4], type: 'u_verb', kana: 'ある', kanji: null, romaji: 'aru', pl: 'być; istnieć (rzeczy)', en: 'there is ...', isAru: true },
    { id: 'ext-02', lessons: [4], type: 'u_verb', kana: 'かう', kanji: '買う', romaji: 'kau', pl: 'kupować', en: 'to buy' },
    { id: 'ext-03', lessons: [4], type: 'u_verb', kana: 'あう', kanji: '会う', romaji: 'au', pl: 'spotykać się', en: 'to meet' },
    { id: 'ext-04', lessons: [4], type: 'u_verb', kana: 'つかう', kanji: '使う', romaji: 'tsukau', pl: 'używać', en: 'to use' },
    { id: 'ext-05', lessons: [4], type: 'u_verb', kana: 'あらう', kanji: '洗う', romaji: 'arau', pl: 'myć', en: 'to wash' },
    { id: 'ext-06', lessons: [4], type: 'u_verb', kana: 'うたう', kanji: '歌う', romaji: 'utau', pl: 'śpiewać', en: 'to sing' },
    { id: 'ext-07', lessons: [4], type: 'u_verb', kana: 'ならう', kanji: '習う', romaji: 'narau', pl: 'uczyć się (od kogoś)', en: 'to learn' },
    { id: 'ext-08', lessons: [4], type: 'u_verb', kana: 'てつだう', kanji: '手伝う', romaji: 'tetsudau', pl: 'pomagać', en: 'to help' },
    { id: 'ext-09', lessons: [4], type: 'u_verb', kana: 'まつ', kanji: '待つ', romaji: 'matsu', pl: 'czekać', en: 'to wait' },
    { id: 'ext-10', lessons: [4], type: 'u_verb', kana: 'もつ', kanji: '持つ', romaji: 'motsu', pl: 'trzymać; mieć przy sobie', en: 'to hold; to carry' },
    { id: 'ext-11', lessons: [4], type: 'u_verb', kana: 'たつ', kanji: '立つ', romaji: 'tatsu', pl: 'stać; wstawać', en: 'to stand up' },
    { id: 'ext-12', lessons: [4], type: 'u_verb', kana: 'とる', kanji: '撮る', romaji: 'toru', pl: 'robić (zdjęcie)', en: 'to take (a picture)' },
    { id: 'ext-13', lessons: [4], type: 'u_verb', kana: 'わかる', kanji: '分かる', romaji: 'wakaru', pl: 'rozumieć', en: 'to understand' },
    { id: 'ext-14', lessons: [4], type: 'u_verb', kana: 'つくる', kanji: '作る', romaji: 'tsukuru', pl: 'robić; gotować; tworzyć', en: 'to make' },
    { id: 'ext-15', lessons: [4], type: 'u_verb', kana: 'のる', kanji: '乗る', romaji: 'noru', pl: 'wsiadać (do pojazdu)', en: 'to ride; to board' },
    { id: 'ext-16', lessons: [4], type: 'u_verb', kana: 'すわる', kanji: '座る', romaji: 'suwaru', pl: 'siadać', en: 'to sit down' },
    { id: 'ext-17', lessons: [4], type: 'u_verb', kana: 'はいる', kanji: '入る', romaji: 'hairu', pl: 'wchodzić (UWAGA: U-verb!)', en: 'to enter' },
    { id: 'ext-18', lessons: [4], type: 'u_verb', kana: 'はしる', kanji: '走る', romaji: 'hashiru', pl: 'biegać (UWAGA: U-verb!)', en: 'to run' },
    { id: 'ext-19', lessons: [4], type: 'u_verb', kana: 'きる', kanji: '切る', romaji: 'kiru', pl: 'ciąć; kroić (UWAGA: U-verb!)', en: 'to cut' },
    { id: 'ext-20', lessons: [4], type: 'u_verb', kana: 'しる', kanji: '知る', romaji: 'shiru', pl: 'wiedzieć; znać (U-verb!)', en: 'to know' },
    { id: 'ext-21', lessons: [4], type: 'u_verb', kana: 'うる', kanji: '売る', romaji: 'uru', pl: 'sprzedawać', en: 'to sell' },
    { id: 'ext-22', lessons: [4], type: 'u_verb', kana: 'ふる', kanji: '降る', romaji: 'furu', pl: 'padać (deszcz/śnieg)', en: 'to fall (rain/snow)' },
    { id: 'ext-23', lessons: [4], type: 'u_verb', kana: 'おわる', kanji: '終わる', romaji: 'owaru', pl: 'kończyć się', en: 'to end' },
    { id: 'ext-24', lessons: [4], type: 'u_verb', kana: 'やすむ', kanji: '休む', romaji: 'yasumu', pl: 'odpoczywać; mieć wolne', en: 'to rest; to be absent' },
    { id: 'ext-25', lessons: [4], type: 'u_verb', kana: 'すむ', kanji: '住む', romaji: 'sumu', pl: 'mieszkać', en: 'to live' },
    { id: 'ext-26', lessons: [4], type: 'u_verb', kana: 'たのむ', kanji: '頼む', romaji: 'tanomu', pl: 'prosić; zamawiać', en: 'to ask a favor; to order' },
    { id: 'ext-27', lessons: [5], type: 'u_verb', kana: 'あそぶ', kanji: '遊ぶ', romaji: 'asobu', pl: 'bawić się; spędzać czas', en: 'to play; to hang out' },
    { id: 'ext-28', lessons: [5], type: 'u_verb', kana: 'よぶ', kanji: '呼ぶ', romaji: 'yobu', pl: 'wołać; zapraszać', en: 'to call; to invite' },
    { id: 'ext-29', lessons: [5], type: 'u_verb', kana: 'えらぶ', kanji: '選ぶ', romaji: 'erabu', pl: 'wybierać', en: 'to choose' },
    { id: 'ext-30', lessons: [5], type: 'u_verb', kana: 'はこぶ', kanji: '運ぶ', romaji: 'hakobu', pl: 'nosić; transportować', en: 'to carry; to transport' },
    { id: 'ext-31', lessons: [5], type: 'u_verb', kana: 'しぬ', kanji: '死ぬ', romaji: 'shinu', pl: 'umierać', en: 'to die' },
    { id: 'ext-32', lessons: [4], type: 'u_verb', kana: 'かく', kanji: '書く', romaji: 'kaku', pl: 'pisać', en: 'to write' },
    { id: 'ext-33', lessons: [4], type: 'u_verb', kana: 'あるく', kanji: '歩く', romaji: 'aruku', pl: 'chodzić pieszo', en: 'to walk' },
    { id: 'ext-34', lessons: [4], type: 'u_verb', kana: 'はたらく', kanji: '働く', romaji: 'hataraku', pl: 'pracować', en: 'to work' },
    { id: 'ext-35', lessons: [4], type: 'u_verb', kana: 'おく', kanji: '置く', romaji: 'oku', pl: 'kłaść; stawiać', en: 'to put; to place' },
    { id: 'ext-36', lessons: [5], type: 'u_verb', kana: 'およぐ', kanji: '泳ぐ', romaji: 'oyogu', pl: 'pływać', en: 'to swim' },
    { id: 'ext-37', lessons: [5], type: 'u_verb', kana: 'いそぐ', kanji: '急ぐ', romaji: 'isogu', pl: 'spieszyć się', en: 'to hurry' },
    { id: 'ext-38', lessons: [5], type: 'u_verb', kana: 'ぬぐ', kanji: '脱ぐ', romaji: 'nugu', pl: 'zdejmować (ubranie/buty)', en: 'to take off (clothes/shoes)' },
    { id: 'ext-39', lessons: [4], type: 'u_verb', kana: 'だす', kanji: '出す', romaji: 'dasu', pl: 'wyjmować; wysyłać; oddawać', en: 'to take out; to submit' },
    { id: 'ext-40', lessons: [4], type: 'u_verb', kana: 'かえす', kanji: '返す', romaji: 'kaesu', pl: 'oddawać; zwracać', en: 'to return (an item)' },
    { id: 'ext-41', lessons: [4], type: 'u_verb', kana: 'けす', kanji: '消す', romaji: 'kesu', pl: 'gasić; wyłączać; wymazywać', en: 'to turn off; to erase' },
    { id: 'ext-42', lessons: [5], type: 'u_verb', kana: 'かす', kanji: '貸す', romaji: 'kasu', pl: 'pożyczać (komuś)', en: 'to lend' },
    { id: 'ext-43', lessons: [5], type: 'u_verb', kana: 'さがす', kanji: '探す', romaji: 'sagasu', pl: 'szukać', en: 'to look for' },

    // --- Ru-verbs (N5–N4) ---
    { id: 'ext-44', lessons: [4], type: 'ru_verb', kana: 'いる', kanji: null, romaji: 'iru', pl: 'być; przebywać (osoby/zwierzęta)', en: 'to be (animate)' },
    { id: 'ext-45', lessons: [5], type: 'ru_verb', kana: 'でかける', kanji: '出かける', romaji: 'dekakeru', pl: 'wychodzić (z domu)', en: 'to go out' },
    { id: 'ext-46', lessons: [4], type: 'ru_verb', kana: 'あける', kanji: '開ける', romaji: 'akeru', pl: 'otwierać', en: 'to open' },
    { id: 'ext-47', lessons: [4], type: 'ru_verb', kana: 'しめる', kanji: '閉める', romaji: 'shimeru', pl: 'zamykać', en: 'to close' },
    { id: 'ext-48', lessons: [4], type: 'ru_verb', kana: 'おしえる', kanji: '教える', romaji: 'oshieru', pl: 'uczyć (kogoś); informować', en: 'to teach; to tell' },
    { id: 'ext-49', lessons: [4], type: 'ru_verb', kana: 'おぼえる', kanji: '覚える', romaji: 'oboeru', pl: 'zapamiętywać', en: 'to memorize' },
    { id: 'ext-50', lessons: [4], type: 'ru_verb', kana: 'わすれる', kanji: '忘れる', romaji: 'wasureru', pl: 'zapominać', en: 'to forget' },
    { id: 'ext-51', lessons: [4], type: 'ru_verb', kana: 'かりる', kanji: '借りる', romaji: 'kariru', pl: 'pożyczać (od kogoś)', en: 'to borrow' },
    { id: 'ext-52', lessons: [4], type: 'ru_verb', kana: 'おりる', kanji: '降りる', romaji: 'oriru', pl: 'wysiadać (z pojazdu)', en: 'to get off' },
    { id: 'ext-53', lessons: [4], type: 'ru_verb', kana: 'きる', kanji: '着る', romaji: 'kiru', pl: 'zakładać (na tułów)', en: 'to wear (upper body)' },
    { id: 'ext-54', lessons: [5], type: 'ru_verb', kana: 'はじめる', kanji: '始める', romaji: 'hajimeru', pl: 'zaczynać (coś)', en: 'to begin' },
    { id: 'ext-55', lessons: [5], type: 'ru_verb', kana: 'つづける', kanji: '続ける', romaji: 'tsuzukeru', pl: 'kontynuować', en: 'to continue' },
    { id: 'ext-56', lessons: [5], type: 'ru_verb', kana: 'しらべる', kanji: '調べる', romaji: 'shiraberu', pl: 'sprawdzać; badać', en: 'to look up; to check' },
    { id: 'ext-57', lessons: [5], type: 'ru_verb', kana: 'かんがえる', kanji: '考える', romaji: 'kangaeru', pl: 'myśleć; rozważać', en: 'to think; to consider' },
    { id: 'ext-58', lessons: [5], type: 'ru_verb', kana: 'みせる', kanji: '見せる', romaji: 'miseru', pl: 'pokazywać', en: 'to show' },
    { id: 'ext-59', lessons: [5], type: 'ru_verb', kana: 'とめる', kanji: '止める', romaji: 'tomeru', pl: 'zatrzymywać; parkować', en: 'to stop; to park' },

    // --- Irregular ～する verbs (N5–N4) ---
    { id: 'ext-60', lessons: [4], type: 'irr_verb', kana: 'れんしゅうする', kanji: '練習する', romaji: 'renshuu suru', pl: 'ćwiczyć; trenować', en: 'to practice' },
    { id: 'ext-61', lessons: [4], type: 'irr_verb', kana: 'そうじする', kanji: '掃除する', romaji: 'souji suru', pl: 'sprzątać', en: 'to clean' },
    { id: 'ext-62', lessons: [4], type: 'irr_verb', kana: 'りょこうする', kanji: '旅行する', romaji: 'ryokou suru', pl: 'podróżować', en: 'to travel' },
    { id: 'ext-63', lessons: [5], type: 'irr_verb', kana: 'よやくする', kanji: '予約する', romaji: 'yoyaku suru', pl: 'rezerwować', en: 'to reserve' },
    { id: 'ext-64', lessons: [5], type: 'irr_verb', kana: 'うんてんする', kanji: '運転する', romaji: 'unten suru', pl: 'prowadzić (samochód)', en: 'to drive' },

    // --- い-Adjectives (N5–N4) ---
    { id: 'ext-65', lessons: [5], type: 'i_adj', kana: 'おおきい', kanji: '大きい', romaji: 'ookii', pl: 'duży', en: 'big' },
    { id: 'ext-66', lessons: [5], type: 'i_adj', kana: 'ちいさい', kanji: '小さい', romaji: 'chiisai', pl: 'mały', en: 'small' },
    { id: 'ext-67', lessons: [5], type: 'i_adj', kana: 'あたらしい', kanji: '新しい', romaji: 'atarashii', pl: 'nowy', en: 'new' },
    { id: 'ext-68', lessons: [5], type: 'i_adj', kana: 'ふるい', kanji: '古い', romaji: 'furui', pl: 'stary (o rzeczy)', en: 'old (thing)' },
    { id: 'ext-69', lessons: [5], type: 'i_adj', kana: 'さむい', kanji: '寒い', romaji: 'samui', pl: 'zimny (pogoda)', en: 'cold (weather)' },
    { id: 'ext-70', lessons: [5], type: 'i_adj', kana: 'あつい', kanji: '暑い', romaji: 'atsui', pl: 'gorący (pogoda)', en: 'hot (weather)' },
    { id: 'ext-71', lessons: [5], type: 'i_adj', kana: 'いそがしい', kanji: '忙しい', romaji: 'isogashii', pl: 'zajęty; zapracowany', en: 'busy' },
    { id: 'ext-72', lessons: [5], type: 'i_adj', kana: 'おもしろい', kanji: '面白い', romaji: 'omoshiroi', pl: 'ciekawy; zabawny', en: 'interesting; funny' },
    { id: 'ext-73', lessons: [5], type: 'i_adj', kana: 'たのしい', kanji: '楽しい', romaji: 'tanoshii', pl: 'przyjemny; wesoły', en: 'fun; enjoyable' },
    { id: 'ext-74', lessons: [5], type: 'i_adj', kana: 'むずかしい', kanji: '難しい', romaji: 'muzukashii', pl: 'trudny', en: 'difficult' },
    { id: 'ext-75', lessons: [5], type: 'i_adj', kana: 'やすい', kanji: '安い', romaji: 'yasui', pl: 'tani', en: 'cheap' },
    { id: 'ext-76', lessons: [5], type: 'i_adj', kana: 'つめたい', kanji: '冷たい', romaji: 'tsumetai', pl: 'zimny (w dotyku/napój)', en: 'cold (to the touch)' },
    { id: 'ext-77', lessons: [5], type: 'i_adj', kana: 'あぶない', kanji: '危ない', romaji: 'abunai', pl: 'niebezpieczny', en: 'dangerous' },
    { id: 'ext-78', lessons: [5], type: 'i_adj', kana: 'せまい', kanji: '狭い', romaji: 'semai', pl: 'wąski; ciasny', en: 'narrow; cramped' },
    { id: 'ext-79', lessons: [5], type: 'i_adj', kana: 'ひろい', kanji: '広い', romaji: 'hiroi', pl: 'szeroki; przestronny', en: 'wide; spacious' },
    { id: 'ext-80', lessons: [5], type: 'i_adj', kana: 'うれしい', kanji: null, romaji: 'ureshii', pl: 'szczęśliwy; radosny', en: 'happy; glad' },

    // --- な-Adjectives (N5–N4, including tricky い-ending ones!) ---
    { id: 'ext-81', lessons: [5], type: 'na_adj', kana: 'げんき', kanji: '元気', romaji: 'genki', pl: 'zdrowy; pełen energii', en: 'healthy; energetic' },
    { id: 'ext-82', lessons: [5], type: 'na_adj', kana: 'しずか', kanji: '静か', romaji: 'shizuka', pl: 'cichy; spokojny', en: 'quiet' },
    { id: 'ext-83', lessons: [5], type: 'na_adj', kana: 'ひま', kanji: '暇', romaji: 'hima', pl: 'wolny (niezajęty)', en: 'not busy; free' },
    { id: 'ext-84', lessons: [5], type: 'na_adj', kana: 'すき', kanji: '好き', romaji: 'suki', pl: 'lubiany; ulubiony', en: 'fond of; to like' },
    { id: 'ext-85', lessons: [5], type: 'na_adj', kana: 'きれい', kanji: null, romaji: 'kirei', pl: 'ładny; czysty (UWAGA: な-adj!)', en: 'beautiful; clean (na-adj)' },
    { id: 'ext-86', lessons: [5], type: 'na_adj', kana: 'ゆうめい', kanji: '有名', romaji: 'yuumei', pl: 'sławny; znany (UWAGA: な-adj!)', en: 'famous (na-adj)' },
    { id: 'ext-87', lessons: [5], type: 'na_adj', kana: 'きらい', kanji: '嫌い', romaji: 'kirai', pl: 'nielubiany (UWAGA: な-adj!)', en: 'disliked (na-adj)' },
    { id: 'ext-88', lessons: [5], type: 'na_adj', kana: 'べんり', kanji: '便利', romaji: 'benri', pl: 'wygodny; praktyczny', en: 'convenient' },
    { id: 'ext-89', lessons: [5], type: 'na_adj', kana: 'ふべん', kanji: '不便', romaji: 'fuben', pl: 'niewygodny', en: 'inconvenient' },
    { id: 'ext-90', lessons: [5], type: 'na_adj', kana: 'しんせつ', kanji: '親切', romaji: 'shinsetsu', pl: 'uprzejmy; życzliwy', en: 'kind' },
    { id: 'ext-91', lessons: [5], type: 'na_adj', kana: 'たいせつ', kanji: '大切', romaji: 'taisetsu', pl: 'ważny; cenny', en: 'important; precious' },
    { id: 'ext-92', lessons: [5], type: 'na_adj', kana: 'かんたん', kanji: '簡単', romaji: 'kantan', pl: 'prosty; łatwy', en: 'simple; easy' },
    { id: 'ext-93', lessons: [5], type: 'na_adj', kana: 'にぎやか', kanji: null, romaji: 'nigiyaka', pl: 'tętniący życiem; gwarny', en: 'lively; bustling' },
    { id: 'ext-94', lessons: [5], type: 'na_adj', kana: 'じょうず', kanji: '上手', romaji: 'jouzu', pl: 'zdolny; dobry w czymś', en: 'skillful; good at' }
  ];

  // Build base conjugation pool from GENKI_VOCAB (L1-L3)
  function getBaseGenkiConjWords() {
    const vocab = window.GENKI_VOCAB || [];
    const list = [];
    vocab.forEach((w) => {
      let type = null;
      if (w.category === 'u_verbs') type = 'u_verb';
      else if (w.category === 'ru_verbs') type = 'ru_verb';
      else if (w.category === 'irr_verbs') type = 'irr_verb';
      else if (w.category === 'adjectives' || w.id === 'l2-14' || w.id === 'l2-42') type = 'i_adj';
      if (type) {
        list.push({
          id: w.id,
          lessons: w.lessons,
          type: type,
          kana: w.kana,
          kanji: w.kanji,
          romaji: w.romaji,
          pl: w.pl,
          en: w.en
        });
      }
    });
    return list;
  }

  // U-verb ending transition table: [i-stem, a-stem, te, ta]
  const U_TABLE = {
    'う': ['い', 'わ', 'って', 'った'],
    'つ': ['ち', 'た', 'って', 'った'],
    'る': ['り', 'ら', 'って', 'った'],
    'む': ['み', 'ま', 'んで', 'んだ'],
    'ぶ': ['び', 'ば', 'んで', 'んだ'],
    'ぬ': ['に', 'な', 'んで', 'んだ'],
    'く': ['き', 'か', 'いて', 'いた'],
    'ぐ': ['ぎ', 'が', 'いで', 'いだ'],
    'す': ['し', 'さ', 'して', 'した']
  };

  // Hiragana -> Hepburn romaji for display/matching of conjugated forms
  const HIRA_TO_ROMA = {
    'きゃ': 'kya', 'きゅ': 'kyu', 'きょ': 'kyo',
    'しゃ': 'sha', 'しゅ': 'shu', 'しょ': 'sho',
    'ちゃ': 'cha', 'ちゅ': 'chu', 'ちょ': 'cho',
    'にゃ': 'nya', 'にゅ': 'nyu', 'にょ': 'nyo',
    'ひゃ': 'hya', 'ひゅ': 'hyu', 'ひょ': 'hyo',
    'みゃ': 'mya', 'みゅ': 'myu', 'みょ': 'myo',
    'りゃ': 'rya', 'りゅ': 'ryu', 'りょ': 'ryo',
    'ぎゃ': 'gya', 'ぎゅ': 'gyu', 'ぎょ': 'gyo',
    'じゃ': 'ja',  'じゅ': 'ju',  'じょ': 'jo',
    'びゃ': 'bya', 'びゅ': 'byu', 'びょ': 'byo',
    'ぴゃ': 'pya', 'ぴゅ': 'pyu', 'ぴょ': 'pyo',
    'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
    'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
    'さ': 'sa', 'し': 'shi', 'す': 'su', 'せ': 'se', 'そ': 'so',
    'た': 'ta', 'ち': 'chi', 'つ': 'tsu', 'て': 'te', 'と': 'to',
    'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
    'は': 'ha', 'ひ': 'hi', 'ふ': 'fu', 'へ': 'he', 'ほ': 'ho',
    'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
    'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
    'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
    'わ': 'wa', 'を': 'o', 'ん': 'n',
    'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
    'ざ': 'za', 'じ': 'ji', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
    'だ': 'da', 'ぢ': 'ji', 'づ': 'zu', 'で': 'de', 'ど': 'do',
    'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
    'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po'
  };

  function kanaToRomaji(kana) {
    let out = '';
    for (let i = 0; i < kana.length; i++) {
      if (kana[i] === 'っ') {
        const nextPair = HIRA_TO_ROMA[kana.slice(i + 1, i + 3)];
        const nextSingle = HIRA_TO_ROMA[kana[i + 1]];
        const nextRoma = nextPair || nextSingle || '';
        if (nextRoma) out += nextRoma[0];
        continue;
      }
      const pair = HIRA_TO_ROMA[kana.slice(i, i + 2)];
      if (pair) {
        out += pair;
        i++;
        continue;
      }
      out += HIRA_TO_ROMA[kana[i]] || kana[i];
    }
    return out;
  }

  // Live Romaji -> Hiragana converter (jconj / WaniKani style)
  const ROMA_TO_HIRA = {
    // 3-char
    kya: 'きゃ', kyu: 'きゅ', kyo: 'きょ',
    sha: 'しゃ', shi: 'し',   shu: 'しゅ', sho: 'しょ',
    sya: 'しゃ', syu: 'しゅ', syo: 'しょ',
    cha: 'ちゃ', chi: 'ち',   chu: 'ちゅ', cho: 'ちょ',
    tya: 'ちゃ', tyu: 'ちゅ', tyo: 'ちょ',
    tsu: 'つ',
    nya: 'にゃ', nyu: 'にゅ', nyo: 'にょ',
    hya: 'ひゃ', hyu: 'ひゅ', hyo: 'ひょ',
    mya: 'みゃ', myu: 'みゅ', myo: 'みょ',
    rya: 'りゃ', ryu: 'りゅ', ryo: 'りょ',
    gya: 'ぎゃ', gyu: 'ぎゅ', gyo: 'ぎょ',
    jya: 'じゃ', jyu: 'じゅ', jyo: 'じょ',
    zya: 'じゃ', zyu: 'じゅ', zyo: 'じょ',
    bya: 'びゃ', byu: 'びゅ', byo: 'びょ',
    pya: 'ぴゃ', pyu: 'ぴゅ', pyo: 'ぴょ',
    // 2-char
    ka: 'か', ki: 'き', ku: 'く', ke: 'け', ko: 'こ',
    sa: 'さ', si: 'し', su: 'す', se: 'せ', so: 'そ',
    ta: 'た', ti: 'ち', tu: 'つ', te: 'て', to: 'と',
    na: 'な', ni: 'に', nu: 'ぬ', ne: 'ね', no: 'の',
    ha: 'は', hi: 'ひ', hu: 'ふ', fu: 'ふ', he: 'へ', ho: 'ほ',
    ma: 'ま', mi: 'み', mu: 'む', me: 'め', mo: 'も',
    ya: 'や', yu: 'ゆ', yo: 'よ',
    ra: 'ら', ri: 'り', ru: 'る', re: 'れ', ro: 'ろ',
    wa: 'わ', wo: 'を', nn: 'ん', "n'": 'ん',
    ga: 'が', gi: 'ぎ', gu: 'ぐ', ge: 'げ', go: 'ご',
    za: 'ざ', zi: 'じ', ji: 'じ', zu: 'ず', ze: 'ぜ', zo: 'ぞ',
    da: 'だ', di: 'ぢ', du: 'づ', de: 'で', do: 'ど',
    ba: 'ば', bi: 'び', bu: 'ぶ', be: 'べ', bo: 'ぼ',
    pa: 'ぱ', pi: 'ぴ', pu: 'ぷ', pe: 'ぺ', po: 'ぽ',
    ja: 'じゃ', ju: 'じゅ', jo: 'じょ',
    // 1-char vowels
    a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お'
  };

  const DOUBLE_CONSONANTS = new Set(['k', 's', 't', 'p', 'c', 'b', 'g', 'd', 'z', 'j', 'r', 'm', 'h', 'f', 'w']);
  const VOWELS_OR_NY = new Set(['a', 'i', 'u', 'e', 'o', 'y', 'n', "'"]);

  function convertRomajiToHiragana(input, finalizeTrailingN) {
    const str = String(input || '');
    let out = '';
    let i = 0;
    while (i < str.length) {
      const ch = str[i];
      // Leave non-ASCII characters (already kana/kanji) untouched
      if (!/[a-zA-Z']/.test(ch)) {
        out += ch;
        i++;
        continue;
      }

      const rem = str.slice(i).toLowerCase();

      // Double consonant -> っ (e.g. tte -> って, kka -> っか)
      if (rem.length >= 2 && rem[0] === rem[1] && DOUBLE_CONSONANTS.has(rem[0])) {
        out += 'っ';
        i++;
        continue;
      }

      // Check 3-char, 2-char, 1-char matches
      if (rem.length >= 3 && ROMA_TO_HIRA[rem.slice(0, 3)]) {
        out += ROMA_TO_HIRA[rem.slice(0, 3)];
        i += 3;
        continue;
      }
      if (rem.length >= 2 && ROMA_TO_HIRA[rem.slice(0, 2)]) {
        out += ROMA_TO_HIRA[rem.slice(0, 2)];
        i += 2;
        continue;
      }

      // Single 'n' before non-vowel/non-y consonant (e.g. benkyou -> べんきょう, nonde -> のんで)
      if (rem[0] === 'n') {
        if (rem.length >= 2 && /[a-z]/.test(rem[1]) && !VOWELS_OR_NY.has(rem[1])) {
          out += 'ん';
          i++;
          continue;
        }
        if (finalizeTrailingN && rem.length === 1) {
          out += 'ん';
          i++;
          continue;
        }
      }

      if (ROMA_TO_HIRA[rem[0]]) {
        out += ROMA_TO_HIRA[rem[0]];
        i++;
        continue;
      }

      // Keep unfinished Latin prefix intact so user can finish typing e.g. 'sh' -> 'shi'
      out += ch;
      i++;
    }
    return out;
  }

  // ---------- Core Conjugation Generator ----------
  // formKey: 'present' | 'negative' | 'past' | 'past_neg' | 'te'
  // politeness: 'polite' | 'plain' (te-form ignores politeness)
  function conjugate(word, formKey, politeness) {
    const kana = word.kana;
    const kanji = word.kanji;
    const isPolite = politeness === 'polite';

    let ansKana = '';
    let ansKanji = null;
    let altsKana = [];
    let altsKanji = [];
    let rule = '';

    function withKanjiSuffix(dropLen, kanaSuffix, kanjiSuffix) {
      const kStem = kana.slice(0, kana.length - dropLen);
      ansKana = kStem + kanaSuffix;
      if (kanji) {
        const jStem = kanji.slice(0, kanji.length - dropLen);
        ansKanji = jStem + (kanjiSuffix !== undefined ? kanjiSuffix : kanaSuffix);
      }
    }

    if (word.type === 'u_verb') {
      const last = kana.slice(-1);
      const [iEnd, aEnd, teEnd, taEnd] = U_TABLE[last];
      const isIku = kana === 'いく';
      const isAru = Boolean(word.isAru) || kana === 'ある';

      if (formKey === 'te') {
        const end = isIku ? 'って' : teEnd;
        withKanjiSuffix(1, end);
        rule = isIku
          ? 'Wyjątek (行く): w formie て słowo いく przechodzi w いって (nie いいて).'
          : 'Czasownik U (końcówka ' + last + '): zamieniasz ' + last + ' na ' + end + '.';
      } else if (isPolite) {
        const suffixMap = {
          present: 'ます',
          negative: 'ません',
          past: 'ました',
          past_neg: 'ませんでした'
        };
        const suf = suffixMap[formKey];
        withKanjiSuffix(1, iEnd + suf);
        rule = 'Czasownik U: zamieniasz końcowe ' + last + ' na rząd „i” (' + iEnd + ') + ' + suf + '.';
      } else {
        if (formKey === 'present') {
          ansKana = kana;
          ansKanji = kanji;
          rule = 'Forma potoczna teraźniejsza to zwykła forma słownikowa.';
        } else if (formKey === 'negative') {
          if (isAru) {
            ansKana = 'ない';
            ansKanji = null;
            rule = 'Wyjątek (ある): potoczne przeczenie to samo ない (nie あらない).';
          } else {
            withKanjiSuffix(1, aEnd + 'ない');
            rule = last === 'う'
              ? 'Czasownik U kończący się na う: zamieniasz う na わ (nie あ!) + ない.'
              : 'Czasownik U: zamieniasz końcowe ' + last + ' na rząd „a” (' + aEnd + ') + ない.';
          }
        } else if (formKey === 'past') {
          const end = isIku ? 'った' : taEnd;
          withKanjiSuffix(1, end);
          rule = isIku
            ? 'Wyjątek (行く): w czasie przeszłym いく → いった (nie いいた).'
            : 'Czasownik U (końcówka ' + last + '): zamieniasz ' + last + ' na ' + end + '.';
        } else if (formKey === 'past_neg') {
          if (isAru) {
            ansKana = 'なかった';
            ansKanji = null;
            rule = 'Wyjątek (ある): potoczny przeszły przeczący to なかった.';
          } else {
            withKanjiSuffix(1, aEnd + 'なかった');
            rule = 'Od formy przeczącej (' + kana.slice(0, -1) + aEnd + 'ない) zamieniasz ない na なかった.';
          }
        }
      }
    } else if (word.type === 'ru_verb') {
      if (formKey === 'te') {
        withKanjiSuffix(1, 'て');
        rule = 'Czasownik Ru: ucinasz końcowe る i dodajesz て.';
      } else if (isPolite) {
        const suffixMap = {
          present: 'ます',
          negative: 'ません',
          past: 'ました',
          past_neg: 'ませんでした'
        };
        const suf = suffixMap[formKey];
        withKanjiSuffix(1, suf);
        rule = 'Czasownik Ru: ucinasz końcowe る i dodajesz ' + suf + '.';
      } else {
        const suffixMap = {
          present: 'る',
          negative: 'ない',
          past: 'た',
          past_neg: 'なかった'
        };
        const suf = suffixMap[formKey];
        withKanjiSuffix(1, suf);
        rule = formKey === 'present'
          ? 'Forma potoczna teraźniejsza to zwykła forma słownikowa.'
          : 'Czasownik Ru: ucinasz końcowe る i dodajesz ' + suf + '.';
      }
    } else if (word.type === 'irr_verb') {
      if (kana === 'くる') {
        const mapPolite = {
          present: ['きます', '来ます'],
          negative: ['きません', '来ません'],
          past: ['きました', '来ました'],
          past_neg: ['きませんでした', '来ませんでした']
        };
        const mapPlain = {
          present: ['くる', '来る'],
          negative: ['こない', '来ない'],
          past: ['きた', '来た'],
          past_neg: ['こなかった', '来なかった']
        };
        if (formKey === 'te') {
          ansKana = 'きて';
          ansKanji = '来て';
          rule = 'Nieregularny くる (来る): forma て to きて.';
        } else if (isPolite) {
          [ansKana, ansKanji] = mapPolite[formKey];
          rule = 'Nieregularny くる (来る): rdzeń uprzejmy to き + końcówka ます.';
        } else {
          [ansKana, ansKanji] = mapPlain[formKey];
          rule = (formKey === 'negative' || formKey === 'past_neg')
            ? 'Nieregularny くる (来る): w przeczeniu potocznym czytanie zmienia się na こ (こない / こなかった)!'
            : 'Nieregularny くる (来る): zapamiętaj formy くる / きた / こない.';
        }
      } else {
        // する or ～する (np. べんきょうする)
        const baseKana = kana.slice(0, -2);
        const baseKanji = kanji ? kanji.slice(0, -2) : null;
        const suffixPolite = {
          present: 'します',
          negative: 'しません',
          past: 'しました',
          past_neg: 'しませんでした'
        };
        const suffixPlain = {
          present: 'する',
          negative: 'しない',
          past: 'した',
          past_neg: 'しなかった'
        };
        const suf = formKey === 'te' ? 'して' : (isPolite ? suffixPolite[formKey] : suffixPlain[formKey]);
        ansKana = baseKana + suf;
        ansKanji = baseKanji ? baseKanji + suf : null;
        rule = 'Nieregularny する: odmienia się jak します / しません / して / しない / した.';
      }
    } else if (word.type === 'i_adj') {
      const isIi = kana === 'いい';
      const stemKana = isIi ? 'よ' : kana.slice(0, -1);
      const stemKanji = kanji ? kanji.slice(0, -1) : null;

      if (formKey === 'te') {
        ansKana = stemKana + 'くて';
        ansKanji = stemKanji ? stemKanji + 'くて' : null;
        rule = isIi
          ? 'Wyjątek (いい): odmienia się od rdzenia よい → よくて.'
          : 'Przymiotnik -い: zamieniasz końcowe い na くて.';
      } else if (isPolite) {
        if (formKey === 'present') {
          ansKana = kana + 'です';
          ansKanji = kanji ? kanji + 'です' : null;
          if (isIi) altsKana.push('よいです');
          rule = 'Przymiotnik -い (uprzejmy teraźniejszy): dodajesz です.';
        } else if (formKey === 'negative') {
          ansKana = stemKana + 'くないです';
          ansKanji = stemKanji ? stemKanji + 'くないです' : null;
          altsKana.push(stemKana + 'くありません');
          if (stemKanji) altsKanji.push(stemKanji + 'くありません');
          rule = isIi
            ? 'Wyjątek (いい): od rdzenia よい → よくないです (lub よくありません).'
            : 'Przymiotnik -い (przeczenie): ucinasz い i dodajesz くないです (lub くありません).';
        } else if (formKey === 'past') {
          ansKana = stemKana + 'かったです';
          ansKanji = stemKanji ? stemKanji + 'かったです' : null;
          rule = isIi
            ? 'Wyjątek (いい): od rdzenia よい → よかったです.'
            : 'Przymiotnik -い (przeszły): ucinasz い i dodajesz かったです.';
        } else if (formKey === 'past_neg') {
          ansKana = stemKana + 'くなかったです';
          ansKanji = stemKanji ? stemKanji + 'くなかったです' : null;
          altsKana.push(stemKana + 'くありませんでした');
          if (stemKanji) altsKanji.push(stemKanji + 'くありませんでした');
          rule = isIi
            ? 'Wyjątek (いい): od rdzenia よい → よくなかったです (lub よくありませんでした).'
            : 'Przymiotnik -い (przeszły przeczący): ucinasz い i dodajesz くなかったです (lub くありませんでした).';
        }
      } else {
        if (formKey === 'present') {
          ansKana = kana;
          ansKanji = kanji;
          if (isIi) altsKana.push('よい');
          rule = 'Przymiotnik -い (potoczny teraźniejszy): sama forma słownikowa (bez だ!).';
        } else if (formKey === 'negative') {
          ansKana = stemKana + 'くない';
          ansKanji = stemKanji ? stemKanji + 'くない' : null;
          rule = isIi
            ? 'Wyjątek (いい): od rdzenia よい → よくない.'
            : 'Przymiotnik -い (potoczne przeczenie): ucinasz い i dodajesz くない.';
        } else if (formKey === 'past') {
          ansKana = stemKana + 'かった';
          ansKanji = stemKanji ? stemKanji + 'かった' : null;
          rule = isIi
            ? 'Wyjątek (いい): od rdzenia よい → よかった.'
            : 'Przymiotnik -い (potoczny przeszły): ucinasz い i dodajesz かった.';
        } else if (formKey === 'past_neg') {
          ansKana = stemKana + 'くなかった';
          ansKanji = stemKanji ? stemKanji + 'くなかった' : null;
          rule = isIi
            ? 'Wyjątek (いい): od rdzenia よい → よくなかった.'
            : 'Przymiotnik -い (potoczny przeszły przeczący): ucinasz い i dodajesz くなかった.';
        }
      }
    } else if (word.type === 'na_adj') {
      if (formKey === 'te') {
        ansKana = kana + 'で';
        ansKanji = kanji ? kanji + 'で' : null;
        rule = 'Przymiotnik -な: do tematu dodajesz で (np. しずかで, きれいで).';
      } else if (isPolite) {
        if (formKey === 'present') {
          ansKana = kana + 'です';
          ansKanji = kanji ? kanji + 'です' : null;
          rule = 'Przymiotnik -な (uprzejmy): temat + です.';
        } else if (formKey === 'negative') {
          ansKana = kana + 'じゃないです';
          ansKanji = kanji ? kanji + 'じゃないです' : null;
          altsKana.push(kana + 'じゃありません', kana + 'ではありません');
          if (kanji) altsKanji.push(kanji + 'じゃありません', kanji + 'ではありません');
          rule = 'Przymiotnik -な (przeczenie): temat + じゃないです (lub じゃありません / ではありません).';
        } else if (formKey === 'past') {
          ansKana = kana + 'でした';
          ansKanji = kanji ? kanji + 'でした' : null;
          rule = 'Przymiotnik -な (przeszły): temat + でした.';
        } else if (formKey === 'past_neg') {
          ansKana = kana + 'じゃなかったです';
          ansKanji = kanji ? kanji + 'じゃなかったです' : null;
          altsKana.push(kana + 'じゃありませんでした', kana + 'ではありませんでした');
          if (kanji) altsKanji.push(kanji + 'じゃありませんでした', kanji + 'ではありませんでした');
          rule = 'Przymiotnik -な (przeszły przeczący): temat + じゃなかったです (lub ではありませんでした).';
        }
      } else {
        if (formKey === 'present') {
          ansKana = kana + 'だ';
          ansKanji = kanji ? kanji + 'だ' : null;
          rule = 'Przymiotnik -な (potoczny teraźniejszy): temat + だ.';
        } else if (formKey === 'negative') {
          ansKana = kana + 'じゃない';
          ansKanji = kanji ? kanji + 'じゃない' : null;
          altsKana.push(kana + 'ではない');
          if (kanji) altsKanji.push(kanji + 'ではない');
          rule = 'Przymiotnik -な (potoczne przeczenie): temat + じゃない (lub ではない).';
        } else if (formKey === 'past') {
          ansKana = kana + 'だった';
          ansKanji = kanji ? kanji + 'だった' : null;
          rule = 'Przymiotnik -な (potoczny przeszły): temat + だった.';
        } else if (formKey === 'past_neg') {
          ansKana = kana + 'じゃなかった';
          ansKanji = kanji ? kanji + 'じゃなかった' : null;
          altsKana.push(kana + 'ではなかった');
          if (kanji) altsKanji.push(kanji + 'ではなかった');
          rule = 'Przymiotnik -な (potoczny przeszły przeczący): temat + じゃなかった (lub ではなかった).';
        }
      }
    }

    const acceptedKana = [ansKana, ...altsKana];
    const acceptedKanji = [ansKanji, ...altsKanji].filter(Boolean);
    const romaji = kanaToRomaji(ansKana);
    const acceptedRomaji = acceptedKana.map(kanaToRomaji);

    return {
      kana: ansKana,
      kanji: ansKanji,
      romaji: romaji,
      acceptedKana: acceptedKana,
      acceptedKanji: acceptedKanji,
      acceptedRomaji: acceptedRomaji,
      rule: rule
    };
  }

  window.GENKI_CONJ = {
    getBaseWords: getBaseGenkiConjWords,
    extraWords: EXTRA_CONJ_WORDS,
    conjugate: conjugate,
    convertRomajiToHiragana: convertRomajiToHiragana,
    kanaToRomaji: kanaToRomaji,
    TYPE_LABELS: {
      u_verb: 'U-czasownik',
      ru_verb: 'Ru-czasownik',
      irr_verb: 'Nieregularny',
      i_adj: 'Przymiotnik -い',
      na_adj: 'Przymiotnik -な'
    },
    FORM_BADGES: {
      present: { label: 'Teraźniejszy / przyszły', hint: '～ます / słownikowa' },
      negative: { label: 'Przeczenie', hint: '～ません / ～ない' },
      past: { label: 'Czas przeszły', hint: '～ました / ～た' },
      past_neg: { label: 'Przeszły przeczący', hint: '～ませんでした / ～なかった' },
      te: { label: 'Forma て', hint: '～て / ～で' }
    },
    POLITENESS_LABELS: {
      polite: 'Uprzejma (～ます / です)',
      plain: 'Potoczna (Plain)'
    }
  };
})();
