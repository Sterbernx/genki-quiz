/* Genki I — Lekcje 1, 2 i 3 (pełna lista 170 słówek z 7 stron podręcznika) */
window.GENKI_META = {
  lessons: [
    { id: 1, label: 'Lekcja 1', jp: '第一課', title: 'Nowi znajomi (str. 38–40)' },
    { id: 2, label: 'Lekcja 2', jp: '第二課', title: 'Zakupy i wskazania (str. 58–59)' },
    { id: 3, label: 'Lekcja 3', jp: '第三課', title: 'Randka i czasowniki (str. 86–87)' }
  ],
  categories: {
    school: 'Szkoła i studia',
    person: 'Osoby',
    time: 'Czas',
    others: 'Podstawowe i inne',
    expressions: 'Wyrażenia',
    countries: 'Kraje',
    majors: 'Kierunki studiów',
    occupations: 'Zawody',
    family: 'Rodzina',
    pointing: 'Zaimki wskazujące',
    food: 'Jedzenie i napoje',
    things: 'Rzeczy codziennie',
    places: 'Miejsca',
    money: 'Pieniądze i zakupy',
    entertainment: 'Rozrywka i sport',
    u_verbs: 'Czasowniki U',
    ru_verbs: 'Czasowniki Ru',
    irr_verbs: 'Czasowniki nieregularne',
    adjectives: 'Przymiotniki',
    adverbs: 'Przysłówki'
  }
};

window.GENKI_VOCAB = [
  // ===================== LEKCJA 1 (str. 38–40) =====================
  // School
  { id: 'l1-01', lessons: [1], category: 'school', inDialogue: true, kana: 'だいがく', kanji: '大学', romaji: 'daigaku', pl: 'uczelnia; uniwersytet', en: 'college; university', tts: 'だいがく' },
  { id: 'l1-02', lessons: [1], category: 'school', inDialogue: false, kana: 'こうこう', kanji: '高校', romaji: 'kookoo', altRomaji: ['koukou', 'koko'], pl: 'liceum', en: 'high school', tts: 'こうこう' },
  { id: 'l1-03', lessons: [1], category: 'school', inDialogue: true, kana: 'がくせい', kanji: '学生', romaji: 'gakusee', altRomaji: ['gakusei'], pl: 'student; uczeń', en: 'student', tts: 'がくせい' },
  { id: 'l1-04', lessons: [1], category: 'school', inDialogue: false, kana: 'だいがくせい', kanji: '大学生', romaji: 'daigakusee', altRomaji: ['daigakusei'], pl: 'student uczelni wyższej', en: 'college student', tts: 'だいがくせい' },
  { id: 'l1-05', lessons: [1], category: 'school', inDialogue: true, kana: 'りゅうがくせい', kanji: '留学生', romaji: 'ryuugakusee', altRomaji: ['ryuugakusei', 'ryugakusei'], pl: 'student z zagranicy', en: 'international student', tts: 'りゅうがくせい' },
  { id: 'l1-06', lessons: [1], category: 'school', inDialogue: false, kana: 'せんせい', kanji: '先生', romaji: 'sensee', altRomaji: ['sensei'], pl: 'nauczyciel; profesor', en: 'teacher; Professor ...', tts: 'せんせい' },
  { id: 'l1-07', lessons: [1], category: 'school', inDialogue: true, kana: '～ねんせい', kanji: '～年生', romaji: '... nensee', altRomaji: ['nensee', 'nensei'], pl: 'student ... roku', en: '... year student', tts: 'ねんせい' },
  { id: 'l1-08', lessons: [1], category: 'school', inDialogue: false, kana: 'いちねんせい', kanji: '一年生', romaji: 'ichinensee', altRomaji: ['ichinensei'], pl: 'student pierwszego roku', en: 'first-year student', tts: 'いちねんせい' },
  { id: 'l1-09', lessons: [1], category: 'school', inDialogue: true, kana: 'せんこう', kanji: '専攻', romaji: 'senkoo', altRomaji: ['senkou'], pl: 'kierunek studiów', en: 'major', tts: 'せんこう' },

  // Person
  { id: 'l1-10', lessons: [1], category: 'person', inDialogue: false, kana: 'わたし', kanji: '私', romaji: 'watashi', pl: 'ja', en: 'I', tts: 'わたし' },
  { id: 'l1-11', lessons: [1], category: 'person', inDialogue: false, kana: 'ともだち', kanji: '友達', romaji: 'tomodachi', pl: 'przyjaciel; znajomy', en: 'friend', tts: 'ともだち' },
  { id: 'l1-12', lessons: [1], category: 'person', inDialogue: false, kana: '～さん', kanji: null, romaji: '... san', altRomaji: ['san'], pl: 'pan / pani ... (zwrot grzecznościowy)', en: 'Mr./Ms. ...', tts: 'さん' },
  { id: 'l1-13', lessons: [1], category: 'person', inDialogue: true, kana: '～じん', kanji: '～人', romaji: '... jin', altRomaji: ['jin'], pl: 'obywatel / narodowość ...', en: '... people', tts: 'じん' },
  { id: 'l1-14', lessons: [1], category: 'person', inDialogue: false, kana: 'にほんじん', kanji: '日本人', romaji: 'nihonjin', pl: 'Japończyk / Japończycy', en: 'Japanese people', tts: 'にほんじん' },

  // Time (L1)
  { id: 'l1-15', lessons: [1], category: 'time', inDialogue: false, kana: 'いま', kanji: '今', romaji: 'ima', pl: 'teraz', en: 'now', tts: 'いま' },
  { id: 'l1-16', lessons: [1], category: 'time', inDialogue: false, kana: 'ごぜん', kanji: '午前', romaji: 'gozen', pl: 'przed południem (A.M.)', en: 'A.M.', tts: 'ごぜん' },
  { id: 'l1-17', lessons: [1], category: 'time', inDialogue: false, kana: 'ごご', kanji: '午後', romaji: 'gogo', pl: 'po południu (P.M.)', en: 'P.M.', tts: 'ごご' },
  { id: 'l1-18', lessons: [1], category: 'time', inDialogue: false, kana: '～じ', kanji: '～時', romaji: '... ji', altRomaji: ['ji'], pl: 'godzina ...', en: "o'clock", tts: 'じ' },
  { id: 'l1-19', lessons: [1], category: 'time', inDialogue: false, kana: 'いちじ', kanji: '一時', romaji: 'ichiji', pl: 'godzina pierwsza (1:00)', en: "one o'clock", tts: 'いちじ' },
  { id: 'l1-20', lessons: [1], category: 'time', inDialogue: false, kana: 'はん', kanji: '半', romaji: 'han', pl: 'pół / wpół do', en: 'half', tts: 'はん' },
  { id: 'l1-21', lessons: [1], category: 'time', inDialogue: false, kana: 'にじはん', kanji: '二時半', romaji: 'niji han', altRomaji: ['nijihan'], pl: 'wpół do trzeciej (2:30)', en: 'half past two', tts: 'にじはん' },

  // Others (L1)
  { id: 'l1-22', lessons: [1], category: 'others', inDialogue: true, kana: 'にほん', kanji: '日本', romaji: 'Nihon', altRomaji: ['nihon', 'nippon'], pl: 'Japonia', en: 'Japan', tts: 'にほん' },
  { id: 'l1-23', lessons: [1], category: 'others', inDialogue: false, kana: 'アメリカ', kanji: null, romaji: 'Amerika', pl: 'USA; Ameryka', en: 'U.S.A.', tts: 'アメリカ' },
  { id: 'l1-24', lessons: [1], category: 'others', inDialogue: true, kana: '～ご', kanji: '～語', romaji: '... go', altRomaji: ['go'], pl: 'język ...', en: '... language', tts: 'ご' },
  { id: 'l1-25', lessons: [1], category: 'others', inDialogue: false, kana: 'にほんご', kanji: '日本語', romaji: 'nihongo', pl: 'język japoński', en: 'Japanese language', tts: 'にほんご' },
  { id: 'l1-26', lessons: [1], category: 'others', inDialogue: true, kana: '～さい', kanji: '～歳', romaji: '... sai', altRomaji: ['sai'], pl: '... lat (wiek)', en: '... years old', tts: 'さい' },
  { id: 'l1-27', lessons: [1], category: 'others', inDialogue: false, kana: 'でんわ', kanji: '電話', romaji: 'denwa', pl: 'telefon', en: 'telephone', tts: 'でんわ' },
  { id: 'l1-28', lessons: [1], category: 'others', inDialogue: false, kana: '～ばん', kanji: '～番', romaji: '... ban', altRomaji: ['ban'], pl: 'numer ...', en: 'number ...', tts: 'ばん' },
  { id: 'l1-29', lessons: [1], category: 'others', inDialogue: false, kana: 'ばんごう', kanji: '番号', romaji: 'bangoo', altRomaji: ['bangou'], pl: 'numer (np. telefonu)', en: 'number', tts: 'ばんごう' },
  { id: 'l1-30', lessons: [1], category: 'others', inDialogue: false, kana: 'なまえ', kanji: '名前', romaji: 'namae', pl: 'imię; nazwisko', en: 'name', tts: 'なまえ' },
  { id: 'l1-31', lessons: [1], category: 'others', inDialogue: true, kana: 'なん／なに', kanji: '何', romaji: 'nan/nani', altRomaji: ['nan', 'nani', 'nan nani'], pl: 'co; jaki', en: 'what', tts: 'なに' },

  // Expressions (L1)
  { id: 'l1-32', lessons: [1], category: 'expressions', inDialogue: true, kana: 'あのう', kanji: null, romaji: 'anoo', altRomaji: ['anou', 'ano'], pl: 'yyy...; przepraszam...', en: 'um ...', tts: 'あのう' },
  { id: 'l1-33', lessons: [1], category: 'expressions', inDialogue: false, kana: 'はい', kanji: null, romaji: 'hai', pl: 'tak', en: 'yes', tts: 'はい' },
  { id: 'l1-34', lessons: [1], category: 'expressions', inDialogue: false, kana: 'そうです', kanji: null, romaji: 'soo desu', altRomaji: ['sou desu', 'soudesu', 'soodesu'], pl: 'Zgadza się.; Tak właśnie.', en: "That's right.", tts: 'そうです' },
  { id: 'l1-35', lessons: [1], category: 'expressions', inDialogue: true, kana: 'そうですか', kanji: null, romaji: 'soo desu ka', altRomaji: ['sou desu ka', 'soudesuka', 'soodesuka'], pl: 'Rozumiem.; Naprawdę?', en: 'I see.; Is that so?', tts: 'そうですか' },

  // Additional Vocabulary: Countries (L1 + overlap with L2)
  { id: 'l1-36', lessons: [1, 2], category: 'countries', inDialogue: false, kana: 'イギリス', kanji: null, romaji: 'Igirisu', pl: 'Wielka Brytania', en: 'Britain', tts: 'イギリス' },
  { id: 'l1-37', lessons: [1], category: 'countries', inDialogue: false, kana: 'オーストラリア', kanji: null, romaji: 'Oosutoraria', altRomaji: ['osutoraria'], pl: 'Australia', en: 'Australia', tts: 'オーストラリア' },
  { id: 'l1-38', lessons: [1, 2], category: 'countries', inDialogue: false, kana: 'かんこく', kanji: '韓国', romaji: 'Kankoku', pl: 'Korea', en: 'Korea', tts: 'かんこく' },
  { id: 'l1-39', lessons: [1], category: 'countries', inDialogue: false, kana: 'カナダ', kanji: null, romaji: 'Kanada', pl: 'Kanada', en: 'Canada', tts: 'カナダ' },
  { id: 'l1-40', lessons: [1, 2], category: 'countries', inDialogue: false, kana: 'ちゅうごく', kanji: '中国', romaji: 'Chuugoku', altRomaji: ['chugoku'], pl: 'Chiny', en: 'China', tts: 'ちゅうごく' },
  { id: 'l1-41', lessons: [1], category: 'countries', inDialogue: false, kana: 'インド', kanji: null, romaji: 'Indo', pl: 'Indie', en: 'India', tts: 'インド' },
  { id: 'l1-42', lessons: [1], category: 'countries', inDialogue: false, kana: 'エジプト', kanji: null, romaji: 'Ejiputo', pl: 'Egipt', en: 'Egypt', tts: 'エジプト' },
  { id: 'l1-43', lessons: [1], category: 'countries', inDialogue: false, kana: 'フィリピン', kanji: null, romaji: 'Firipin', pl: 'Filipiny', en: 'Philippines', tts: 'フィリピン' },

  // Additional Vocabulary: Majors (L1 + overlap with L2)
  { id: 'l1-44', lessons: [1], category: 'majors', inDialogue: false, kana: 'アジアけんきゅう', kanji: 'アジア研究', romaji: 'ajia kenkyuu', altRomaji: ['ajiakenkyuu', 'ajia kenkyu'], pl: 'azjanistyka; studia azjatyckie', en: 'Asian studies', tts: 'アジアけんきゅう' },
  { id: 'l1-45', lessons: [1, 2], category: 'majors', inDialogue: false, kana: 'けいざい', kanji: '経済', romaji: 'keezai', altRomaji: ['keizai'], pl: 'ekonomia', en: 'economics', tts: 'けいざい' },
  { id: 'l1-46', lessons: [1], category: 'majors', inDialogue: false, kana: 'こうがく', kanji: '工学', romaji: 'koogaku', altRomaji: ['kougaku'], pl: 'inżynieria', en: 'engineering', tts: 'こうがく' },
  { id: 'l1-47', lessons: [1], category: 'majors', inDialogue: false, kana: 'こくさいかんけい', kanji: '国際関係', romaji: 'kokusaikankee', altRomaji: ['kokusaikankei', 'kokusai kankei'], pl: 'stosunki międzynarodowe', en: 'international relations', tts: 'こくさいかんけい' },
  { id: 'l1-48', lessons: [1, 2], category: 'majors', inDialogue: false, kana: 'コンピューター', kanji: null, romaji: 'konpyuutaa', altRomaji: ['konpyuta', 'konpyuutaa'], pl: 'informatyka; komputer', en: 'computer', tts: 'コンピューター' },
  { id: 'l1-49', lessons: [1], category: 'majors', inDialogue: false, kana: 'せいじ', kanji: '政治', romaji: 'seeji', altRomaji: ['seiji'], pl: 'politologia; polityka', en: 'politics', tts: 'せいじ' },
  { id: 'l1-50', lessons: [1], category: 'majors', inDialogue: false, kana: 'せいぶつがく', kanji: '生物学', romaji: 'seebutsugaku', altRomaji: ['seibutsugaku'], pl: 'biologia', en: 'biology', tts: 'せいぶつがく' },
  { id: 'l1-51', lessons: [1, 2], category: 'majors', inDialogue: false, kana: 'ビジネス', kanji: null, romaji: 'bijinesu', pl: 'biznes', en: 'business', tts: 'ビジネス' },
  { id: 'l1-52', lessons: [1], category: 'majors', inDialogue: false, kana: 'ぶんがく', kanji: '文学', romaji: 'bungaku', pl: 'literatura', en: 'literature', tts: 'ぶんがく' },
  { id: 'l1-53', lessons: [1, 2], category: 'majors', inDialogue: false, kana: 'れきし', kanji: '歴史', romaji: 'rekishi', pl: 'historia', en: 'history', tts: 'れきし' },

  // Additional Vocabulary: Occupations (L1)
  { id: 'l1-54', lessons: [1], category: 'occupations', inDialogue: false, kana: 'いしゃ', kanji: '医者', romaji: 'isha', pl: 'lekarz', en: 'doctor', tts: 'いしゃ' },
  { id: 'l1-55', lessons: [1], category: 'occupations', inDialogue: false, kana: 'かいしゃいん', kanji: '会社員', romaji: 'kaishain', pl: 'pracownik firmy / biurowy', en: 'office worker', tts: 'かいしゃいん' },
  { id: 'l1-56', lessons: [1], category: 'occupations', inDialogue: false, kana: 'かんごし', kanji: '看護師', romaji: 'kangoshi', pl: 'pielęgniarka; pielęgniarz', en: 'nurse', tts: 'かんごし' },
  { id: 'l1-57', lessons: [1], category: 'occupations', inDialogue: false, kana: 'こうこうせい', kanji: '高校生', romaji: 'kookoosee', altRomaji: ['koukousei'], pl: 'licealista', en: 'high school student', tts: 'こうこうせい' },
  { id: 'l1-58', lessons: [1], category: 'occupations', inDialogue: false, kana: 'しゅふ', kanji: '主婦', romaji: 'shufu', pl: 'gospodyni domowa', en: 'housewife', tts: 'しゅふ' },
  { id: 'l1-59', lessons: [1], category: 'occupations', inDialogue: false, kana: 'だいがくいんせい', kanji: '大学院生', romaji: 'daigakuinsee', altRomaji: ['daigakuinsei'], pl: 'student studiów magisterskich / doktorant', en: 'graduate student', tts: 'だいがくいんせい' },
  { id: 'l1-60', lessons: [1], category: 'occupations', inDialogue: false, kana: 'べんごし', kanji: '弁護士', romaji: 'bengoshi', pl: 'prawnik', en: 'lawyer', tts: 'べんごし' },

  // Additional Vocabulary: Family (L1 + overlap with L2)
  { id: 'l1-61', lessons: [1, 2], category: 'family', inDialogue: false, kana: 'おかあさん', kanji: 'お母さん', romaji: 'okaasan', pl: 'mama; matka', en: 'mother', tts: 'おかあさん' },
  { id: 'l1-62', lessons: [1, 2], category: 'family', inDialogue: false, kana: 'おとうさん', kanji: 'お父さん', romaji: 'otoosan', altRomaji: ['otousan'], pl: 'tata; ojciec', en: 'father', tts: 'おとうさん' },
  { id: 'l1-63', lessons: [1], category: 'family', inDialogue: false, kana: 'おねえさん', kanji: 'お姉さん', romaji: 'oneesan', pl: 'starsza siostra', en: 'older sister', tts: 'おねえさん' },
  { id: 'l1-64', lessons: [1], category: 'family', inDialogue: false, kana: 'おにいさん', kanji: 'お兄さん', romaji: 'oniisan', pl: 'starszy brat', en: 'older brother', tts: 'おにいさん' },
  { id: 'l1-65', lessons: [1], category: 'family', inDialogue: false, kana: 'いもうと', kanji: '妹', romaji: 'imooto', altRomaji: ['imouto'], pl: 'młodsza siostra', en: 'younger sister', tts: 'いもうと' },
  { id: 'l1-66', lessons: [1], category: 'family', inDialogue: false, kana: 'おとうと', kanji: '弟', romaji: 'otooto', altRomaji: ['otouto'], pl: 'młodszy brat', en: 'younger brother', tts: 'おとうと' },

  // ===================== LEKCJA 2 (str. 58–59) =====================
  // Words That Point
  { id: 'l2-01', lessons: [2], category: 'pointing', inDialogue: true, kana: 'これ', kanji: null, romaji: 'kore', pl: 'to (blisko mówiącego)', en: 'this one', tts: 'これ' },
  { id: 'l2-02', lessons: [2], category: 'pointing', inDialogue: true, kana: 'それ', kanji: null, romaji: 'sore', pl: 'tamto (blisko słuchacza)', en: 'that one', tts: 'それ' },
  { id: 'l2-03', lessons: [2], category: 'pointing', inDialogue: true, kana: 'あれ', kanji: null, romaji: 'are', pl: 'tamto (daleko od obojga)', en: 'that one (over there)', tts: 'あれ' },
  { id: 'l2-04', lessons: [2], category: 'pointing', inDialogue: true, kana: 'どれ', kanji: null, romaji: 'dore', pl: 'które', en: 'which one', tts: 'どれ' },
  { id: 'l2-05', lessons: [2], category: 'pointing', inDialogue: false, kana: 'この', kanji: null, romaji: 'kono', pl: 'ten / ta / to ... (przed rzeczownikiem)', en: 'this ...', tts: 'この' },
  { id: 'l2-06', lessons: [2], category: 'pointing', inDialogue: true, kana: 'その', kanji: null, romaji: 'sono', pl: 'tamten / tamta ... (przy tobie)', en: 'that ...', tts: 'その' },
  { id: 'l2-07', lessons: [2], category: 'pointing', inDialogue: true, kana: 'あの', kanji: null, romaji: 'ano', pl: 'tamten ... (daleko)', en: 'that ... (over there)', tts: 'あの' },
  { id: 'l2-08', lessons: [2], category: 'pointing', inDialogue: false, kana: 'どの', kanji: null, romaji: 'dono', pl: 'który / która ... (przed rzeczownikiem)', en: 'which ...', tts: 'どの' },
  { id: 'l2-09', lessons: [2], category: 'pointing', inDialogue: false, kana: 'ここ', kanji: null, romaji: 'koko', pl: 'tutaj', en: 'here', tts: 'ここ' },
  { id: 'l2-10', lessons: [2], category: 'pointing', inDialogue: false, kana: 'そこ', kanji: null, romaji: 'soko', pl: 'tam (blisko ciebie)', en: 'there', tts: 'そこ' },
  { id: 'l2-11', lessons: [2], category: 'pointing', inDialogue: true, kana: 'あそこ', kanji: null, romaji: 'asoko', pl: 'tam daleko', en: 'over there', tts: 'あそこ' },
  { id: 'l2-12', lessons: [2], category: 'pointing', inDialogue: true, kana: 'どこ', kanji: null, romaji: 'doko', pl: 'gdzie', en: 'where', tts: 'どこ' },
  { id: 'l2-13', lessons: [2], category: 'pointing', inDialogue: true, kana: 'だれ', kanji: '誰', romaji: 'dare', pl: 'kto', en: 'who', tts: 'だれ' },

  // Food (L2)
  { id: 'l2-14', lessons: [2], category: 'food', inDialogue: true, kana: 'おいしい', kanji: null, romaji: 'oishii', pl: 'smaczny; pyszny', en: 'delicious', tts: 'おいしい' },
  { id: 'l2-15', lessons: [2], category: 'food', inDialogue: true, kana: 'さかな', kanji: '魚', romaji: 'sakana', pl: 'ryba', en: 'fish', tts: 'さかな' },
  { id: 'l2-16', lessons: [2], category: 'food', inDialogue: true, kana: 'とんかつ', kanji: null, romaji: 'tonkatsu', pl: 'kotlet wieprzowy w panierce (tonkatsu)', en: 'pork cutlet', tts: 'とんかつ' },
  { id: 'l2-17', lessons: [2], category: 'food', inDialogue: true, kana: 'にく', kanji: '肉', romaji: 'niku', pl: 'mięso', en: 'meat', tts: 'にく' },
  { id: 'l2-18', lessons: [2], category: 'food', inDialogue: true, kana: 'メニュー', kanji: null, romaji: 'menyuu', altRomaji: ['menyu'], pl: 'menu; karta dań', en: 'menu', tts: 'メニュー' },
  { id: 'l2-19', lessons: [2], category: 'food', inDialogue: false, kana: 'やさい', kanji: '野菜', romaji: 'yasai', pl: 'warzywo; warzywa', en: 'vegetable', tts: 'やさい' },

  // Things (L2)
  { id: 'l2-20', lessons: [2], category: 'things', inDialogue: false, kana: 'かさ', kanji: '傘', romaji: 'kasa', pl: 'parasol', en: 'umbrella', tts: 'かさ' },
  { id: 'l2-21', lessons: [2], category: 'things', inDialogue: false, kana: 'かばん', kanji: null, romaji: 'kaban', pl: 'torba; plecak', en: 'bag', tts: 'かばん' },
  { id: 'l2-22', lessons: [2], category: 'things', inDialogue: false, kana: 'くつ', kanji: '靴', romaji: 'kutsu', pl: 'buty', en: 'shoes', tts: 'くつ' },
  { id: 'l2-23', lessons: [2], category: 'things', inDialogue: true, kana: 'さいふ', kanji: '財布', romaji: 'saifu', pl: 'portfel', en: 'wallet', tts: 'さいふ' },
  { id: 'l2-24', lessons: [2], category: 'things', inDialogue: false, kana: 'ジーンズ', kanji: null, romaji: 'jiinzu', altRomaji: ['jinzu'], pl: 'dżinsy', en: 'jeans', tts: 'ジーンズ' },
  { id: 'l2-25', lessons: [2], category: 'things', inDialogue: false, kana: 'じてんしゃ', kanji: '自転車', romaji: 'jitensha', pl: 'rower', en: 'bicycle', tts: 'じてんしゃ' },
  { id: 'l2-26', lessons: [2], category: 'things', inDialogue: false, kana: 'しんぶん', kanji: '新聞', romaji: 'shinbun', altRomaji: ['shimbun'], pl: 'gazeta', en: 'newspaper', tts: 'しんぶん' },
  { id: 'l2-27', lessons: [2], category: 'things', inDialogue: false, kana: 'スマホ', kanji: null, romaji: 'sumaho', pl: 'smartfon; telefon komórkowy', en: 'smartphone; mobile', tts: 'スマホ' },
  { id: 'l2-28', lessons: [2], category: 'things', inDialogue: false, kana: 'Tシャツ', kanji: null, romaji: 'tiishatsu', altRomaji: ['tshatsu', 't-shatsu'], pl: 'koszulka; T-shirt', en: 'T-shirt', tts: 'ティーシャツ' },
  { id: 'l2-29', lessons: [2], category: 'things', inDialogue: true, kana: 'とけい', kanji: '時計', romaji: 'tokee', altRomaji: ['tokei'], pl: 'zegarek; zegar', en: 'watch; clock', tts: 'とけい' },
  { id: 'l2-30', lessons: [2], category: 'things', inDialogue: false, kana: 'ノート', kanji: null, romaji: 'nooto', altRomaji: ['noto'], pl: 'zeszyt; notatnik', en: 'notebook', tts: 'ノート' },
  { id: 'l2-31', lessons: [2], category: 'things', inDialogue: false, kana: 'ペン', kanji: null, romaji: 'pen', pl: 'długopis', en: 'pen', tts: 'ペン' },
  { id: 'l2-32', lessons: [2], category: 'things', inDialogue: false, kana: 'ぼうし', kanji: '帽子', romaji: 'booshi', altRomaji: ['boushi'], pl: 'czapka; kapelusz', en: 'hat; cap', tts: 'ぼうし' },
  { id: 'l2-33', lessons: [2], category: 'things', inDialogue: false, kana: 'ほん', kanji: '本', romaji: 'hon', pl: 'książka', en: 'book', tts: 'ほん' },

  // Places (L2)
  { id: 'l2-34', lessons: [2], category: 'places', inDialogue: false, kana: 'ぎんこう', kanji: '銀行', romaji: 'ginkoo', altRomaji: ['ginkou'], pl: 'bank', en: 'bank', tts: 'ぎんこう' },
  { id: 'l2-35', lessons: [2], category: 'places', inDialogue: false, kana: 'コンビニ', kanji: null, romaji: 'konbini', altRomaji: ['kombini'], pl: 'sklep całodobowy (konbini)', en: 'convenience store', tts: 'コンビニ' },
  { id: 'l2-36', lessons: [2], category: 'places', inDialogue: true, kana: 'トイレ', kanji: null, romaji: 'toire', pl: 'toaleta', en: 'toilet; restroom', tts: 'トイレ' },
  { id: 'l2-37', lessons: [2], category: 'places', inDialogue: false, kana: 'としょかん', kanji: '図書館', romaji: 'toshokan', pl: 'biblioteka', en: 'library', tts: 'としょかん' },
  { id: 'l2-38', lessons: [2], category: 'places', inDialogue: false, kana: 'ゆうびんきょく', kanji: '郵便局', romaji: 'yuubinkyoku', altRomaji: ['yubinkyoku'], pl: 'poczta', en: 'post office', tts: 'ゆうびんきょく' },

  // Majors (L2 new)
  { id: 'l2-39', lessons: [2], category: 'majors', inDialogue: false, kana: 'えいご', kanji: '英語', romaji: 'eego', altRomaji: ['eigo'], pl: 'język angielski', en: 'English (language)', tts: 'えいご' },

  // Money Matters (L2)
  { id: 'l2-40', lessons: [2], category: 'money', inDialogue: true, kana: 'いくら', kanji: null, romaji: 'ikura', pl: 'ile (kosztuje)', en: 'how much', tts: 'いくら' },
  { id: 'l2-41', lessons: [2], category: 'money', inDialogue: true, kana: '～えん', kanji: '～円', romaji: '... en', altRomaji: ['en', 'yen'], pl: '... jenów', en: '... yen', tts: 'えん' },
  { id: 'l2-42', lessons: [2], category: 'money', inDialogue: true, kana: 'たかい', kanji: '高い', romaji: 'takai', pl: 'drogi; wysoki', en: 'expensive; high', tts: 'たかい' },

  // Expressions (L2)
  { id: 'l2-43', lessons: [2], category: 'expressions', inDialogue: true, kana: 'いらっしゃいませ', kanji: null, romaji: 'irasshaimase', pl: 'Witamy (w naszym sklepie).', en: 'Welcome (to our store).', tts: 'いらっしゃいませ' },
  { id: 'l2-44', lessons: [2], category: 'expressions', inDialogue: true, kana: '（～を）おねがいします', kanji: '（～を）お願いします', romaji: '(... o) onegaishimasu', altRomaji: ['onegaishimasu', 'o onegaishimasu'], pl: 'Poproszę ...', en: '..., please.', note: 'z partykułą を', tts: 'おねがいします' },
  { id: 'l2-45', lessons: [2], category: 'expressions', inDialogue: true, kana: '（～を）ください', kanji: null, romaji: '(... o) kudasai', altRomaji: ['kudasai', 'o kudasai'], pl: 'Proszę mi dać / podać ...', en: 'Please give me ...', note: 'z partykułą を', tts: 'ください' },
  { id: 'l2-46', lessons: [2], category: 'expressions', inDialogue: true, kana: 'じゃあ', kanji: null, romaji: 'jaa', altRomaji: ['ja'], pl: 'w takim razie ...; no to ...', en: 'then ...; if that is the case, ...', tts: 'じゃあ' },
  { id: 'l2-47', lessons: [2], category: 'expressions', inDialogue: true, kana: 'どうぞ', kanji: null, romaji: 'doozo', altRomaji: ['douzo', 'dozo'], pl: 'Proszę (bardzo).; Oto ono.', en: 'Please.; Here it is.', tts: 'どうぞ' },
  { id: 'l2-48', lessons: [2], category: 'expressions', inDialogue: true, kana: 'どうも', kanji: null, romaji: 'doomo', altRomaji: ['doumo', 'domo'], pl: 'Dziękuję.; Dzięki.', en: 'Thank you.', tts: 'どうも' },

  // ===================== LEKCJA 3 (str. 86–87) =====================
  // Entertainment and Sports
  { id: 'l3-01', lessons: [3], category: 'entertainment', inDialogue: true, kana: 'えいが', kanji: '映画', romaji: 'eiga', altRomaji: ['eega'], pl: 'film', en: 'movie', tts: 'えいが' },
  { id: 'l3-02', lessons: [3], category: 'entertainment', inDialogue: false, kana: 'おんがく', kanji: '音楽', romaji: 'ongaku', pl: 'muzyka', en: 'music', tts: 'おんがく' },
  { id: 'l3-03', lessons: [3], category: 'entertainment', inDialogue: false, kana: 'ざっし', kanji: '雑誌', romaji: 'zasshi', pl: 'czasopismo; magazyn', en: 'magazine', tts: 'ざっし' },
  { id: 'l3-04', lessons: [3], category: 'entertainment', inDialogue: false, kana: 'スポーツ', kanji: null, romaji: 'supootsu', altRomaji: ['supotsu'], pl: 'sport', en: 'sports', tts: 'スポーツ' },
  { id: 'l3-05', lessons: [3], category: 'entertainment', inDialogue: false, kana: 'デート', kanji: null, romaji: 'deeto', altRomaji: ['deto'], pl: 'randka (romantyczna)', en: 'date (romantic, not calendar)', tts: 'デート' },
  { id: 'l3-06', lessons: [3], category: 'entertainment', inDialogue: false, kana: 'テニス', kanji: null, romaji: 'tenisu', pl: 'tenis', en: 'tennis', tts: 'テニス' },
  { id: 'l3-07', lessons: [3], category: 'entertainment', inDialogue: false, kana: 'テレビ', kanji: null, romaji: 'terebi', pl: 'telewizor; telewizja', en: 'TV', tts: 'テレビ' },

  // Foods and Drinks (L3)
  { id: 'l3-08', lessons: [3], category: 'food', inDialogue: false, kana: 'アイスクリーム', kanji: null, romaji: 'aisukuriimu', altRomaji: ['aisukurimu'], pl: 'lody', en: 'ice cream', tts: 'アイスクリーム' },
  { id: 'l3-09', lessons: [3], category: 'food', inDialogue: false, kana: 'ハンバーガー', kanji: null, romaji: 'hanbaagaa', altRomaji: ['hanbaga', 'hambaagaa'], pl: 'hamburger', en: 'hamburger', tts: 'ハンバーガー' },
  { id: 'l3-10', lessons: [3], category: 'food', inDialogue: false, kana: 'おさけ', kanji: 'お酒', romaji: 'osake', pl: 'sake; napój alkoholowy', en: 'sake; alcoholic drink', tts: 'おさけ' },
  { id: 'l3-11', lessons: [3], category: 'food', inDialogue: false, kana: 'おちゃ', kanji: 'お茶', romaji: 'ocha', pl: 'zielona herbata', en: 'green tea', tts: 'おちゃ' },
  { id: 'l3-12', lessons: [3], category: 'food', inDialogue: false, kana: 'コーヒー', kanji: null, romaji: 'koohii', altRomaji: ['kohi'], pl: 'kawa', en: 'coffee', tts: 'コーヒー' },
  { id: 'l3-13', lessons: [3], category: 'food', inDialogue: false, kana: 'みず', kanji: '水', romaji: 'mizu', pl: 'woda', en: 'water', tts: 'みず' },
  { id: 'l3-14', lessons: [3], category: 'food', inDialogue: false, kana: 'あさごはん', kanji: '朝ご飯', romaji: 'asagohan', pl: 'śniadanie', en: 'breakfast', tts: 'あさごはん' },
  { id: 'l3-15', lessons: [3], category: 'food', inDialogue: false, kana: 'ひるごはん', kanji: '昼ご飯', romaji: 'hirugohan', pl: 'obiad; lunch', en: 'lunch', tts: 'ひるごはん' },
  { id: 'l3-16', lessons: [3], category: 'food', inDialogue: true, kana: 'ばんごはん', kanji: '晩ご飯', romaji: 'bangohan', pl: 'kolacja', en: 'dinner', tts: 'ばんごはん' },

  // Places (L3)
  { id: 'l3-17', lessons: [3], category: 'places', inDialogue: false, kana: 'いえ', kanji: '家', romaji: 'ie', pl: 'dom; budynek domu', en: 'home; house', tts: 'いえ' },
  { id: 'l3-18', lessons: [3], category: 'places', inDialogue: true, kana: 'うち', kanji: null, romaji: 'uchi', pl: 'dom; u mnie', en: 'home; house; my place', tts: 'うち' },
  { id: 'l3-19', lessons: [3], category: 'places', inDialogue: false, kana: 'がっこう', kanji: '学校', romaji: 'gakkou', altRomaji: ['gakkoo'], pl: 'szkoła', en: 'school', tts: 'がっこう' },
  { id: 'l3-20', lessons: [3], category: 'places', inDialogue: false, kana: 'カフェ', kanji: null, romaji: 'kafe', pl: 'kawiarnia', en: 'cafe', tts: 'カフェ' },

  // Time (L3)
  { id: 'l3-21', lessons: [3], category: 'time', inDialogue: false, kana: 'あした', kanji: '明日', romaji: 'ashita', pl: 'jutro', en: 'tomorrow', tts: 'あした' },
  { id: 'l3-22', lessons: [3], category: 'time', inDialogue: true, kana: 'きょう', kanji: '今日', romaji: 'kyou', altRomaji: ['kyoo'], pl: 'dzisiaj', en: 'today', tts: 'きょう' },
  { id: 'l3-23', lessons: [3], category: 'time', inDialogue: false, kana: 'あさ', kanji: '朝', romaji: 'asa', pl: 'rano; poranek', en: 'morning', tts: 'あさ' },
  { id: 'l3-24', lessons: [3], category: 'time', inDialogue: false, kana: 'こんばん', kanji: '今晩', romaji: 'konban', altRomaji: ['komban'], pl: 'dziś wieczorem', en: 'tonight', tts: 'こんばん' },
  { id: 'l3-25', lessons: [3], category: 'time', inDialogue: false, kana: 'まいにち', kanji: '毎日', romaji: 'mainichi', pl: 'codziennie', en: 'every day', tts: 'まいにち' },
  { id: 'l3-26', lessons: [3], category: 'time', inDialogue: false, kana: 'まいばん', kanji: '毎晩', romaji: 'maiban', pl: 'co wieczór; każdej nocy', en: 'every night', tts: 'まいばん' },
  { id: 'l3-27', lessons: [3], category: 'time', inDialogue: true, kana: 'しゅうまつ', kanji: '週末', romaji: 'shuumatsu', altRomaji: ['shumatsu'], pl: 'weekend', en: 'weekend', tts: 'しゅうまつ' },
  { id: 'l3-28', lessons: [3], category: 'time', inDialogue: true, kana: 'どようび', kanji: '土曜日', romaji: 'doyoubi', altRomaji: ['doyoobi'], pl: 'sobota', en: 'Saturday', tts: 'どようび' },
  { id: 'l3-29', lessons: [3], category: 'time', inDialogue: true, kana: 'にちようび', kanji: '日曜日', romaji: 'nichiyoubi', altRomaji: ['nichiyoobi'], pl: 'niedziela', en: 'Sunday', tts: 'にちようび' },
  { id: 'l3-30', lessons: [3], category: 'time', inDialogue: false, kana: 'いつ', kanji: null, romaji: 'itsu', pl: 'kiedy', en: 'when', tts: 'いつ' },
  { id: 'l3-31', lessons: [3], category: 'time', inDialogue: true, kana: '～ごろ', kanji: null, romaji: '... goro', altRomaji: ['goro'], pl: 'około (godziny ...)', en: 'at about ...', tts: 'ごろ' },

  // U-verbs (L3)
  { id: 'l3-32', lessons: [3], category: 'u_verbs', inDialogue: true, kana: 'いく', kanji: '行く', romaji: 'iku', pl: 'iść; jechać', en: 'to go', note: 'U-verb · kierunek に/へ', tts: 'いく' },
  { id: 'l3-33', lessons: [3], category: 'u_verbs', inDialogue: true, kana: 'かえる', kanji: '帰る', romaji: 'kaeru', pl: 'wracać (do domu)', en: 'to go back; to return', note: 'U-verb · kierunek に/へ', tts: 'かえる' },
  { id: 'l3-34', lessons: [3], category: 'u_verbs', inDialogue: false, kana: 'きく', kanji: '聞く', romaji: 'kiku', pl: 'słuchać; słyszeć', en: 'to listen; to hear', note: 'U-verb · ～を', tts: 'きく' },
  { id: 'l3-35', lessons: [3], category: 'u_verbs', inDialogue: false, kana: 'のむ', kanji: '飲む', romaji: 'nomu', pl: 'pić', en: 'to drink', note: 'U-verb · ～を', tts: 'のむ' },
  { id: 'l3-36', lessons: [3], category: 'u_verbs', inDialogue: false, kana: 'はなす', kanji: '話す', romaji: 'hanasu', pl: 'mówić; rozmawiać', en: 'to speak; to talk', note: 'U-verb · język を/で', tts: 'はなす' },
  { id: 'l3-37', lessons: [3], category: 'u_verbs', inDialogue: false, kana: 'よむ', kanji: '読む', romaji: 'yomu', pl: 'czytać', en: 'to read', note: 'U-verb · ～を', tts: 'よむ' },

  // Ru-verbs (L3)
  { id: 'l3-38', lessons: [3], category: 'ru_verbs', inDialogue: false, kana: 'おきる', kanji: '起きる', romaji: 'okiru', pl: 'wstawać', en: 'to get up', note: 'Ru-verb', tts: 'おきる' },
  { id: 'l3-39', lessons: [3], category: 'ru_verbs', inDialogue: true, kana: 'たべる', kanji: '食べる', romaji: 'taberu', pl: 'jeść', en: 'to eat', note: 'Ru-verb · ～を', tts: 'たべる' },
  { id: 'l3-40', lessons: [3], category: 'ru_verbs', inDialogue: false, kana: 'ねる', kanji: '寝る', romaji: 'neru', pl: 'spać; kłaść się spać', en: 'to sleep; to go to sleep', note: 'Ru-verb', tts: 'ねる' },
  { id: 'l3-41', lessons: [3], category: 'ru_verbs', inDialogue: true, kana: 'みる', kanji: '見る', romaji: 'miru', pl: 'widzieć; patrzeć; oglądać', en: 'to see; to look at; to watch', note: 'Ru-verb · ～を', tts: 'みる' },

  // Irregular Verbs (L3)
  { id: 'l3-42', lessons: [3], category: 'irr_verbs', inDialogue: false, kana: 'くる', kanji: '来る', romaji: 'kuru', pl: 'przychodzić; przyjeżdżać', en: 'to come', note: 'Nieregularny · kierunek に/へ', tts: 'くる' },
  { id: 'l3-43', lessons: [3], category: 'irr_verbs', inDialogue: true, kana: 'する', kanji: null, romaji: 'suru', pl: 'robić', en: 'to do', note: 'Nieregularny · ～を', tts: 'する' },
  { id: 'l3-44', lessons: [3], category: 'irr_verbs', inDialogue: true, kana: 'べんきょうする', kanji: '勉強する', romaji: 'benkyou suru', altRomaji: ['benkyousuru', 'benkyoosuru', 'benkyoo suru'], pl: 'uczyć się; studiować', en: 'to study', note: 'Nieregularny · ～を', tts: 'べんきょうする' },

  // Adjectives (L3)
  { id: 'l3-45', lessons: [3], category: 'adjectives', inDialogue: true, kana: 'いい', kanji: null, romaji: 'ii', pl: 'dobry', en: 'good', tts: 'いい' },
  { id: 'l3-46', lessons: [3], category: 'adjectives', inDialogue: true, kana: 'はやい', kanji: '早い', romaji: 'hayai', pl: 'wczesny; wcześnie', en: 'early', tts: 'はやい' },

  // Adverbs (L3)
  { id: 'l3-47', lessons: [3], category: 'adverbs', inDialogue: false, kana: 'あまり', kanji: null, romaji: 'amari', pl: 'niezbyt; mało (z przeczeniem)', en: 'not much (+ negative)', note: 'z przeczeniem (+ negative)', tts: 'あまり' },
  { id: 'l3-48', lessons: [3], category: 'adverbs', inDialogue: false, kana: 'ぜんぜん', kanji: '全然', romaji: 'zenzen', pl: 'wcale; w ogóle nie (z przeczeniem)', en: 'not at all (+ negative)', note: 'z przeczeniem (+ negative)', tts: 'ぜんぜん' },
  { id: 'l3-49', lessons: [3], category: 'adverbs', inDialogue: true, kana: 'たいてい', kanji: null, romaji: 'taitei', altRomaji: ['taitee'], pl: 'zazwyczaj; zwykle', en: 'usually', tts: 'たいてい' },
  { id: 'l3-50', lessons: [3], category: 'adverbs', inDialogue: true, kana: 'ちょっと', kanji: null, romaji: 'chotto', pl: 'trochę', en: 'a little', tts: 'ちょっと' },
  { id: 'l3-51', lessons: [3], category: 'adverbs', inDialogue: true, kana: 'ときどき', kanji: '時々', romaji: 'tokidoki', pl: 'czasami; niekiedy', en: 'sometimes', tts: 'ときどき' },
  { id: 'l3-52', lessons: [3], category: 'adverbs', inDialogue: false, kana: 'よく', kanji: null, romaji: 'yoku', pl: 'często; dużo', en: 'often; much', tts: 'よく' },

  // Expressions (L3)
  { id: 'l3-53', lessons: [3], category: 'expressions', inDialogue: true, kana: 'そうですね', kanji: null, romaji: 'sou desu ne', altRomaji: ['soodesune', 'soudesune', 'soo desu ne'], pl: 'Zgadza się.; Zastanówmy się.', en: "That's right.; Let me see.", tts: 'そうですね' },
  { id: 'l3-54', lessons: [3], category: 'expressions', inDialogue: true, kana: 'でも', kanji: null, romaji: 'demo', pl: 'ale; jednak', en: 'but', tts: 'でも' },
  { id: 'l3-55', lessons: [3], category: 'expressions', inDialogue: true, kana: 'どうですか', kanji: null, romaji: 'dou desu ka', altRomaji: ['doodesuka', 'doudesuka', 'doo desu ka'], pl: 'Co powiesz na ...?; Jak tam ...?', en: 'How about ...?; How is ...?', tts: 'どうですか' },
  { id: 'l3-56', lessons: [3], category: 'expressions', inDialogue: true, kana: 'ええ', kanji: null, romaji: 'ee', pl: 'tak (swobodniej niż hai)', en: 'yes', tts: 'ええ' }
];
