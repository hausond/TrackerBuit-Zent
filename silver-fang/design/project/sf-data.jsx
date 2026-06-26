// sf-data.jsx — Silver Fang Game Data (FINAL)

const C = {
  bg: '#1a1208', surface: '#2d1f0e', surfaceLight: '#3d2a14',
  bronze: '#8b6914', gold: '#f0c040', goldDim: '#a08020',
  text: '#e8d5b0', textMuted: '#9a8060', textDim: '#6a5840',
  success: '#27ae60', streak: '#e67e22',
};

const CHARS = {
  byut: {
    id: 'byut', name: 'Бьют', class: 'Разбойник', race: 'Демонит',
    color: '#c0392b', colorLight: '#e74c3c',
    bio: 'Ушла из прошлого. Вступила в Гильдию. Не терпит слабость и не принимает оправданий.',
    fullBio: 'Бьют долгое время работала в борделе — не по своей воле. Однажды ушла, вступила в Гильдию «Серебряный Клык» и начала новую жизнь. Она не любит говорить о прошлом.',
    program: 'Программа «Тень» · 1600 ккал/день',
    quotes: {
      greeting:       'Чё, решил наконец-то двигаться? Надолго тебя не хватит, спорим.',
      praise:         'Ладно. Неплохо. Я ожидала хуже.',
      missedWorkout:  'Серьёзно?! Снова ничего не сделал? Ты бы в борделе долго не проработал.',
      missedMeal:     'Ты вообще ешь? Или планируешь похудеть от безделья?',
      morning:        'Подъём, лентяй. Тренировка сама себя не сделает.',
      afternoon:      'Ты поел по плану? Или снова схитрил?',
      rest:           'Сегодня отдых. Не путай это с разрешением лениться.',
      dayComplete:    'Ладно. Сегодня ты не облажался. Завтра повтори.',
      dayIncomplete:  'Итоги дня — позор. Завтра без отмазок.',
      levelUp:        'Растёшь. Не останавливайся, иначе я разочаруюсь.',
    },
    dailyQuotes: [
      'Боль — это информация. Слабость — это выбор.',
      'Разбойник бьёт быстро. А ты всё ещё топчешься.',
      'Я не верю в оправдания. Только в результат.',
      'Ты пришёл сюда не чтобы быть удобным.',
      'Серебряный Клык не берёт слабаков. Докажи, что ты — исключение.',
      'Каждый пропущенный день — это шаг назад. Считай сам.',
      'Устал? Хорошо. Значит, работал.',
    ],
  },
  zent: {
    id: 'zent', name: 'Зент', class: 'Монах', race: 'Человек',
    color: '#2980b9', colorLight: '#3498db',
    bio: 'Потерял двадцать лет. Вернулся. Знает цену каждому слову и каждому прожитому дню.',
    fullBio: 'Зент — опытный монах, боец и мудрец. 25 лет назад потерял жену и ребёнка. Двадцать лет пил. Недавно решил вернуться — в гильдию, в жизнь, в себя.',
    program: 'Программа «Монастырь» · 2200 ккал/день',
    quotes: {
      greeting:       'Я потерял двадцать лет. Не теряй свои. Начнём.',
      praise:         'Хорошо. Ты сделал то, что обещал. Это редкость.',
      missedWorkout:  '...Я потерял двадцать лет на выпивку. А ты теряешь их на диване. Похожи.',
      missedMeal:     'Монах не пропускает приёмы пищи. Даже когда не хочет.',
      morning:        'Утро пришло. Я уже встал. Твоя очередь.',
      afternoon:      'Обед. Не пропускай — это не переговоры.',
      rest:           'Отдых — это не пустота. Это тишина, в которой тело учится.',
      dayComplete:    'День прожит. Завтра — ещё один. Так и живут.',
      dayIncomplete:  'Подведи итог. Я жду. И я разочарован.',
      levelUp:        'Ты растёшь. Медленно. Но это единственный способ, который работает.',
    },
    dailyQuotes: [
      'Двадцать лет ушло. Сегодняшний день — нет.',
      'Тело — это храм. Относись к нему как к святыне.',
      'Каждый шаг — это шаг, которого вчера не было.',
      'Монах не торопится. Монах не останавливается.',
      'Дисциплина — это форма любви к себе.',
      'Я не прошу тебя быть сильным. Я прошу тебя встать.',
      'Если не сегодня — то когда?',
    ],
  },
};

// ── WEEK_DAYS: JS getDay() → array index (0=Вс,1=Пн,...,6=Сб)
// Array index 0=Пн 1=Вт 2=Ср 3=Чт 4=Пт 5=Сб 6=Вс
const JS_DAY_TO_IDX = [6, 0, 1, 2, 3, 4, 5]; // Sun=6, Mon=0, ...

// ── 7-DAY PROGRAM: БЬЮТ (Программа «Тень»)
const WEEK_BYUT = [
  {
    idx: 0, id: 'mon', day: 'Пн', fullDay: 'Понедельник', rest: false,
    name: 'Рейд на рассвете', type: 'Кардио + ноги',
    exercises: [
      { id: 'mon_1', name: 'Прыжки на месте',       sets: 3, reps: '30 сек',    desc: 'Лёгкий темп, руки в стороны при прыжке' },
      { id: 'mon_2', name: 'Приседания',             sets: 3, reps: '15',        desc: 'Спина прямая, колени не выходят за носки' },
      { id: 'mon_3', name: 'Выпады поочерёдно',      sets: 3, reps: '10 × 2',   desc: 'Шаг вперёд, опустить колено до пола' },
      { id: 'mon_4', name: 'Ягодичный мост',         sets: 3, reps: '20',        desc: 'Лёжа на спине, поднять таз как можно выше' },
      { id: 'mon_5', name: 'Планка',                 sets: 3, reps: '20 сек',   desc: 'Тело прямое, не опускать бёдра вниз' },
    ],
  },
  {
    idx: 1, id: 'tue', day: 'Вт', fullDay: 'Вторник', rest: false,
    name: 'Удар из тени', type: 'Верх тела',
    exercises: [
      { id: 'tue_1', name: 'Отжимания с колен',          sets: 3, reps: '10',      desc: 'Грудь опускается до касания пола' },
      { id: 'tue_2', name: 'Обратные отжимания от стула', sets: 3, reps: '12',     desc: 'Руки на краю стула, локти уходят назад' },
      { id: 'tue_3', name: 'Подъёмы рук в стороны',      sets: 3, reps: '15',     desc: 'Без веса, с изометрическим напряжением' },
      { id: 'tue_4', name: 'Планка на локтях',            sets: 3, reps: '20 сек', desc: 'Локти строго под плечами' },
      { id: 'tue_5', name: 'Скручивания',                 sets: 3, reps: '15',     desc: 'Медленно, не тянуть себя за шею' },
    ],
  },
  {
    idx: 2, id: 'wed', day: 'Ср', fullDay: 'Среда', rest: true,
    name: 'Отдых', type: 'Восстановление',
    restTitle: 'День восстановления',
    restDesc: 'Мышцы растут не на тренировке, а после. Сегодня — сон, вода, ходьба.',
  },
  {
    idx: 3, id: 'thu', day: 'Чт', fullDay: 'Четверг', rest: false,
    name: 'Быстрый клинок', type: 'Кардио + пресс',
    exercises: [
      { id: 'thu_1', name: 'Бег на месте',        sets: 3, reps: '1 мин',   desc: 'Высоко поднимать колени' },
      { id: 'thu_2', name: 'Подъём колен стоя',   sets: 3, reps: '20',      desc: 'Держать пресс в напряжении' },
      { id: 'thu_3', name: 'Скручивания',          sets: 3, reps: '20',      desc: 'Лопатки отрываются от пола' },
      { id: 'thu_4', name: 'Велосипед',            sets: 3, reps: '15 × 2', desc: 'Медленно, с поворотом корпуса' },
      { id: 'thu_5', name: 'Планка',               sets: 3, reps: '25 сек', desc: 'Дышать ровно, не задерживать дыхание' },
    ],
  },
  {
    idx: 4, id: 'fri', day: 'Пт', fullDay: 'Пятница', rest: false,
    name: 'Полный рейд', type: 'Всё тело',
    exercises: [
      { id: 'fri_1', name: 'Приседания',           sets: 3, reps: '15',     desc: 'Контролируемое опускание вниз' },
      { id: 'fri_2', name: 'Отжимания с колен',    sets: 3, reps: '10',     desc: 'Держать корпус прямым' },
      { id: 'fri_3', name: 'Выпады',               sets: 3, reps: '10 × 2', desc: 'Поочерёдно, без потери баланса' },
      { id: 'fri_4', name: 'Ягодичный мост',       sets: 3, reps: '20',     desc: 'Удерживать наверху 1 секунду' },
      { id: 'fri_5', name: 'Скручивания',           sets: 3, reps: '15',     desc: 'Плавно вниз, не бросать корпус' },
      { id: 'fri_6', name: 'Планка',               sets: 3, reps: '25 сек', desc: 'Финальный аккорд. Держи.' },
    ],
  },
  {
    idx: 5, id: 'sat', day: 'Сб', fullDay: 'Суббота', rest: true,
    name: 'Отдых', type: 'Восстановление',
    restTitle: 'Выходной день',
    restDesc: 'Гуляй, растягивайся, готовь еду на неделю. Завтра снова в работу.',
  },
  {
    idx: 6, id: 'sun', day: 'Вс', fullDay: 'Воскресенье', rest: true,
    name: 'Отдых', type: 'Восстановление',
    restTitle: 'День тишины',
    restDesc: 'Последний день покоя. Визуализируй неделю вперёд. Контракт не ждёт.',
  },
];

// ── 7-DAY PROGRAM: ЗЕНТ (Программа «Монастырь»)
const WEEK_ZENT = [
  {
    idx: 0, id: 'mon', day: 'Пн', fullDay: 'Понедельник', rest: false,
    name: 'Путь в тысячу ли', type: 'Ноги (щадящий)',
    exercises: [
      { id: 'mon_1', name: 'Ходьба на месте',         sets: 1, reps: '5 мин',   desc: 'Разминка. Высоко поднимать колени, дышать ровно' },
      { id: 'mon_2', name: 'Приседания у стены',       sets: 3, reps: '12',      desc: 'Спина прижата к стене, медленное опускание' },
      { id: 'mon_3', name: 'Шаги в сторону',           sets: 3, reps: '15 × 2', desc: 'Ноги шире плеч, шаг в сторону без прыжка' },
      { id: 'mon_4', name: 'Подъёмы на носки',         sets: 3, reps: '20',      desc: 'Медленно, удерживать баланс в верхней точке' },
      { id: 'mon_5', name: 'Растяжка ног',             sets: 1, reps: '5 мин',   desc: 'Заминка. Без резких движений, дышать' },
    ],
  },
  {
    idx: 1, id: 'tue', day: 'Вт', fullDay: 'Вторник', rest: false,
    name: 'Кулак монаха', type: 'Верх + дыхание',
    exercises: [
      { id: 'tue_1', name: 'Отжимания от стены',        sets: 3, reps: '15',       desc: 'Стоя лицом к стене, ладони на уровне груди' },
      { id: 'tue_2', name: 'Разведение рук (изометрия)', sets: 3, reps: '20 сек', desc: 'Руки в стороны, держать напряжение мышц' },
      { id: 'tue_3', name: 'Повороты корпуса',           sets: 3, reps: '20 × 2', desc: 'Стоя, медленно, дышать при каждом повороте' },
      { id: 'tue_4', name: 'Диафрагмальное дыхание',    sets: 3, reps: '10 вдохов', desc: 'Глубокий вдох животом, медленный выдох' },
      { id: 'tue_5', name: 'Скручивания лёжа',           sets: 3, reps: '15',       desc: 'Медленно, с задержкой в верхней точке' },
    ],
  },
  {
    idx: 2, id: 'wed', day: 'Ср', fullDay: 'Среда', rest: false,
    name: 'Медитация в движении', type: 'Растяжка + баланс',
    exercises: [
      { id: 'wed_1', name: 'Поза дерева (баланс)',     sets: 2, reps: '30 сек × 2', desc: 'Стоя на одной ноге, руки над головой' },
      { id: 'wed_2', name: 'Наклоны вперёд стоя',      sets: 2, reps: '10',          desc: 'Медленно, тянуться к полу, не сгибая колени' },
      { id: 'wed_3', name: 'Кошка-корова',              sets: 2, reps: '15',          desc: 'На четвереньках: прогиб и скругление спины' },
      { id: 'wed_4', name: 'Поза ребёнка',              sets: 2, reps: '1 мин',       desc: 'Сесть на пятки, вытянуть руки вперёд, дышать' },
      { id: 'wed_5', name: 'Диафрагмальное дыхание',  sets: 1, reps: '5 мин',        desc: 'Финал. Лёжа, закрыть глаза. Выдох длиннее вдоха.' },
    ],
  },
  {
    idx: 3, id: 'thu', day: 'Чт', fullDay: 'Четверг', rest: false,
    name: 'Дорога монаха', type: 'Кардио + пресс',
    exercises: [
      { id: 'thu_1', name: 'Ходьба на месте',          sets: 1, reps: '3 мин',   desc: 'Разминка, постепенно ускоряться' },
      { id: 'thu_2', name: 'Шаги с подъёмом колен',    sets: 3, reps: '25',      desc: 'Высоко поднимать колено, держать спину прямо' },
      { id: 'thu_3', name: 'Скручивания',               sets: 3, reps: '15',      desc: 'Лопатки отрываются от пола, не тянуть шею' },
      { id: 'thu_4', name: 'Подъём ног лёжа',          sets: 3, reps: '12',      desc: 'Ноги прямые, поясница прижата к полу' },
      { id: 'thu_5', name: 'Планка на предплечьях',    sets: 3, reps: '25 сек', desc: 'Монах держит форму. Дышать.' },
    ],
  },
  {
    idx: 4, id: 'fri', day: 'Пт', fullDay: 'Пятница', rest: false,
    name: 'Полная практика', type: 'Всё тело',
    exercises: [
      { id: 'fri_1', name: 'Приседания у стены',        sets: 3, reps: '15',      desc: 'Медленно вниз, считай до трёх' },
      { id: 'fri_2', name: 'Отжимания от стены',        sets: 3, reps: '15',      desc: 'Грудь до стены, контролируй опускание' },
      { id: 'fri_3', name: 'Выпады на месте',            sets: 3, reps: '10 × 2', desc: 'Без шага, просто опускаться вниз поочерёдно' },
      { id: 'fri_4', name: 'Скручивания',                sets: 3, reps: '20',      desc: 'Плавно, не бросать корпус вниз' },
      { id: 'fri_5', name: 'Растяжка + дыхание',        sets: 1, reps: '5 мин',   desc: 'Заминка. Конец недели. Зент кивает.' },
    ],
  },
  {
    idx: 5, id: 'sat', day: 'Сб', fullDay: 'Суббота', rest: true,
    name: 'Отдых', type: 'Восстановление',
    restTitle: 'Выходной день',
    restDesc: 'Долгая прогулка — хорошо. Сон — хорошо. Суета — нет.',
  },
  {
    idx: 6, id: 'sun', day: 'Вс', fullDay: 'Воскресенье', rest: true,
    name: 'Отдых', type: 'Восстановление',
    restTitle: 'Молчание и покой',
    restDesc: 'Зент говорит: «Двадцать лет я считал, что отдых — слабость. Ошибался».',
  },
];

// ── NUTRITION
const NUTRITION_BYUT = {
  totalKcal: 1600,
  meals: [
    { id: 'breakfast', label: 'Завтрак', time: '08:00',
      dndName: 'Рассветная каша разбойника', realName: 'овсянка с бананом и мёдом',
      ingredients: ['Овсяные хлопья — 70 г', 'Молоко 1.5% — 200 мл', 'Банан — 100 г', 'Мёд — 10 г'],
      kcal: 380, protein: 12, fat: 7, carbs: 65 },
    { id: 'lunch', label: 'Обед', time: '13:00',
      dndName: 'Похлёбка Серебряного Клыка', realName: 'куриный суп с овощами',
      ingredients: ['Куриная грудка — 120 г', 'Картофель — 100 г', 'Морковь — 50 г', 'Лук — 30 г', 'Зелень — по вкусу'],
      kcal: 320, protein: 28, fat: 5, carbs: 38 },
    { id: 'snack', label: 'Перекус', time: '16:00',
      dndName: 'Паёк разведчика', realName: 'творог с фруктами',
      ingredients: ['Творог 5% — 150 г', 'Яблоко — 120 г'],
      kcal: 200, protein: 18, fat: 5, carbs: 22 },
    { id: 'dinner', label: 'Ужин', time: '19:30',
      dndName: 'Вечерний трофей', realName: 'гречка с куриной котлетой',
      ingredients: ['Гречка варёная — 150 г', 'Куриная котлета на пару — 120 г', 'Огурец свежий — 100 г'],
      kcal: 420, protein: 38, fat: 8, carbs: 48 },
  ],
};

const NUTRITION_ZENT = {
  totalKcal: 2200,
  meals: [
    { id: 'breakfast', label: 'Завтрак', time: '07:30',
      dndName: 'Монашеская чаша утра', realName: 'овсянка с яйцами',
      ingredients: ['Овсяные хлопья — 100 г', 'Молоко 2.5% — 250 мл', 'Яйца варёные — 2 шт', 'Банан — 120 г'],
      kcal: 560, protein: 28, fat: 14, carbs: 72 },
    { id: 'lunch', label: 'Обед', time: '13:00',
      dndName: 'Монашеский суп смирения', realName: 'гречка с курицей и овощами',
      ingredients: ['Гречка варёная — 180 г', 'Куриная грудка — 150 г', 'Брокколи — 100 г', 'Морковь тушёная — 80 г', 'Масло оливковое — 10 г'],
      kcal: 620, protein: 45, fat: 12, carbs: 72 },
    { id: 'snack', label: 'Перекус', time: '16:30',
      dndName: 'Дорожный припас монаха', realName: 'хлеб с творогом и помидором',
      ingredients: ['Хлеб цельнозерновой — 60 г', 'Творог 5% — 120 г', 'Помидор — 100 г'],
      kcal: 300, protein: 22, fat: 6, carbs: 35 },
    { id: 'dinner', label: 'Ужин', time: '19:00',
      dndName: 'Вечерний ритуал', realName: 'рис с рыбой и овощами',
      ingredients: ['Рис варёный — 180 г', 'Горбуша запечённая — 150 г', 'Огурец — 100 г', 'Зелень — по вкусу'],
      kcal: 500, protein: 38, fat: 10, carbs: 60 },
  ],
};

// ── ACHIEVEMENTS (unlock conditions defined in app)
const ACHIEVEMENTS = {
  byut: [
    { id: 'a1',  req: { workouts: 1  }, name: 'Первый контракт',  icon: '📜', lore: 'Ты подписал контракт с гильдией. Бьют смотрит скептически.' },
    { id: 'a3',  req: { workouts: 3  }, name: 'Лёгкая добыча',    icon: '🗡️', lore: 'Три вылазки. Не провалил ни одну. Бьют слегка кивает.' },
    { id: 'a5',  req: { streak: 5    }, name: 'Тень в переулке',  icon: '🌑', lore: 'Пять дней подряд без срыва. Разбойник должен быть последователен.' },
    { id: 'a7',  req: { workouts: 7  }, name: 'Серебряный Клык',  icon: '⚔️', lore: 'Гильдия признала твой прогресс. Теперь ты не просто новобранец.' },
    { id: 'a10', req: { workouts: 10 }, name: 'Яд и сталь',       icon: '💀', lore: 'Десять испытаний. Бьют впервые смотрит без иронии.' },
    { id: 'a14', req: { workouts: 14 }, name: 'Отречение',        icon: '🔓', lore: 'Две недели. Столько же понадобилось Бьют, чтобы уйти и не вернуться.' },
    { id: 's10', req: { streak: 10   }, name: 'Мастер теней',     icon: '🌘', lore: 'Десять дней подряд. Ты доказал, что не сломаешься.' },
    { id: 'a20', req: { workouts: 20 }, name: 'Гильдия признала', icon: '🛡️', lore: 'Мало кто доходит сюда. Ты — один из немногих.' },
    { id: 'a30', req: { workouts: 30 }, name: 'Легенда Клыка',    icon: '👑', lore: 'Твоё имя теперь в списках гильдии рядом с именем Бьют.' },
  ],
  zent: [
    { id: 'a1',  req: { workouts: 1  }, name: 'Первый трезвый день',  icon: '🌅', lore: 'Зент смотрит на тебя долго. «Начало — это уже много».' },
    { id: 'a3',  req: { workouts: 3  }, name: 'Пустая чаша',          icon: '🍵', lore: 'Три раза ты встал и сделал. Зент кивает. Без слов.' },
    { id: 'a5',  req: { streak: 5    }, name: 'Возвращение в зал',    icon: '🏛️', lore: 'Зент вернулся в гильдию после двадцати лет. Ты — после пяти дней.' },
    { id: 'a7',  req: { workouts: 7  }, name: 'Память о Лейре',       icon: '💙', lore: 'Зент редко говорит о жене. Но это достижение — для неё.' },
    { id: 'a10', req: { workouts: 10 }, name: 'Двадцать лет назад',   icon: '⏳', lore: 'Десять дней работы. Зент говорит: «Я бы хотел начать так же».' },
    { id: 'a14', req: { workouts: 14 }, name: 'Монастырь внутри',     icon: '🧘', lore: 'Дисциплина — не снаружи. Ты начал понимать.' },
    { id: 's10', req: { streak: 10   }, name: 'Кулак без гнева',      icon: '✊', lore: 'Монах управляет собой. Десять дней подряд. Зент доволен.' },
    { id: 'a20', req: { workouts: 20 }, name: 'Старый волк',          icon: '🐺', lore: 'Зент называет тебя так. Для него это высшая похвала.' },
    { id: 'a30', req: { workouts: 30 }, name: 'Легенда возвращается', icon: '✨', lore: 'Зент улыбается. Первый раз за много лет.' },
  ],
};

function getUnlockedAchievements(character, totalWorkouts, streak) {
  return new Set(
    (ACHIEVEMENTS[character] || [])
      .filter(a => {
        if (a.req.workouts && totalWorkouts < a.req.workouts) return false;
        if (a.req.streak   && streak       < a.req.streak)   return false;
        return true;
      })
      .map(a => a.id)
  );
}

// ── QUESTS (computed dynamically in app)
const QUEST_DEFS = [
  { id: 'q_week_workout', name: 'Семь клинков',   desc: '7 тренировок подряд без пропуска',      total: 7,  xp: 200, type: 'streak' },
  { id: 'q_week_meals',   name: 'Пустая тарелка', desc: 'Весь рацион выполнен 5 дней подряд',    total: 5,  xp: 150, type: 'mealStreak' },
  { id: 'q_10workouts',   name: 'Ветеран гильдии', desc: 'Выполнить 10 тренировок суммарно',     total: 10, xp: 300, type: 'totalWorkouts' },
  { id: 'q_3streak',      name: 'Три дня — начало', desc: '3 дня подряд',                        total: 3,  xp: 100, type: 'streak' },
  { id: 'q_first',        name: 'Первая кровь',   desc: 'Выполнить первую тренировку',           total: 1,  xp: 50,  type: 'totalWorkouts' },
  { id: 'q_5workouts',    name: 'Сквозь усталость', desc: 'Выполнить 5 тренировок суммарно',     total: 5,  xp: 150, type: 'totalWorkouts' },
  { id: 'q_20workouts',   name: 'Мастер дисциплины', desc: 'Выполнить 20 тренировок суммарно',   total: 20, xp: 500, type: 'totalWorkouts' },
  { id: 'q_s14',          name: 'Две недели без срыва', desc: '14 дней подряд',                  total: 14, xp: 400, type: 'streak' },
];

function computeQuests(totalWorkouts, streak, mealStreak) {
  return QUEST_DEFS.map(q => {
    let progress = 0;
    if (q.type === 'totalWorkouts') progress = Math.min(totalWorkouts, q.total);
    if (q.type === 'streak')        progress = Math.min(streak, q.total);
    if (q.type === 'mealStreak')    progress = Math.min(mealStreak, q.total);
    return { ...q, progress, done: progress >= q.total };
  });
}

// ── RANKS / LEVEL
const RANKS = [
  { name: 'Новобранец', icon: '🪶', minXP: 0,    maxXP: 1200  },
  { name: 'Авантюрист', icon: '⚔️', minXP: 1200, maxXP: 3500  },
  { name: 'Ветеран',    icon: '🛡',  minXP: 3500, maxXP: 7000  },
  { name: 'Легенда',    icon: '👑',  minXP: 7000, maxXP: 12000 },
];

function getRank(xp) {
  for (let i = RANKS.length - 1; i >= 0; i--) if (xp >= RANKS[i].minXP) return RANKS[i];
  return RANKS[0];
}
function getLevel(xp) {
  const ri = Math.max(0, RANKS.findLastIndex((r, i) => xp >= r.minXP && (i === RANKS.length - 1 || xp < RANKS[i+1].minXP)));
  const rank = RANKS[ri];
  const perLevel = (rank.maxXP - rank.minXP) / 5;
  const inRank = xp - rank.minXP;
  return Math.min(ri * 5 + Math.floor(inRank / perLevel) + 1, 20);
}
function getLevelProgress(xp) {
  const ri = Math.max(0, RANKS.findLastIndex((r, i) => xp >= r.minXP && (i === RANKS.length - 1 || xp < RANKS[i+1].minXP)));
  const rank = RANKS[ri];
  const perLevel = (rank.maxXP - rank.minXP) / 5;
  const inRank = xp - rank.minXP;
  return { current: Math.floor(inRank % perLevel), max: Math.floor(perLevel) };
}

// ── ISO week key for weekly reset
function getWeekKey(d = new Date()) {
  const dt = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = dt.getUTCDay() || 7;
  dt.setUTCDate(dt.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(dt.getUTCFullYear(), 0, 1));
  return `${dt.getUTCFullYear()}-W${Math.ceil((((dt - yearStart) / 86400000) + 1) / 7)}`;
}
function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
}
function getTodayDayIdx() {
  return JS_DAY_TO_IDX[new Date().getDay()];
}

Object.assign(window, {
  C, CHARS,
  WEEK_BYUT, WEEK_ZENT,
  NUTRITION_BYUT, NUTRITION_ZENT,
  ACHIEVEMENTS, QUEST_DEFS,
  RANKS, getRank, getLevel, getLevelProgress,
  getUnlockedAchievements, computeQuests,
  getWeekKey, getTodayKey, getTodayDayIdx,
  JS_DAY_TO_IDX,
});
