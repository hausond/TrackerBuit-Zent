import { Exercise, WorkoutDay, WorkoutSupportStep, WeekProgram } from './byut-program'
import { getRecurringWorkoutContext, getRecurringWorkoutForDay } from './program-utils'

export const ZENT_PROGRAM_PROFILE = {
  sex: 'male',
  age: 21,
  weightKg: 150,
  heightCm: 180,
  goal: 'Безопасное постепенное снижение веса до нормального диапазона полностью домашним форматом.',
}

export const ZENT_PROGRAM_LIMITATIONS = [
  'Тренировки только дома',
  'Без инвентаря',
  'Без бега на старте',
  'Без прыжков на старте',
  'Без ударной нагрузки на старте',
  'Без агрессивного HIIT на старте',
]

const ZENT_STARTER_RESTRICTIONS =
  'На старте полностью исключены бег, прыжки, выпрыгивания, берпи, скакалка, жёсткий HIIT и любые резкие связки движений.'

const ZENT_DISALLOWED_PATTERNS = [
  { label: 'бег', pattern: /\bбег\b/i },
  { label: 'прыжки', pattern: /прыж|выпрыг/i },
  { label: 'берпи', pattern: /берпи/i },
  { label: 'скакалка', pattern: /скакал/i },
  { label: 'жёсткий HIIT', pattern: /\bhiit\b/i },
]

type ZentWorkoutDayConfig = {
  id: string
  dayOfWeek: number
  title: string
  type: WorkoutDay['type']
  focus: string
  warmup: WorkoutSupportStep[]
  exercises: Exercise[]
  cooldown: WorkoutSupportStep[]
  restBetweenSets: string
  characterLine: string
  notes: string[]
}

type ZentExerciseConfig = Omit<Exercise, 'id' | 'name' | 'sets'> & {
  technique: string
  alternativeIfHard: string
  progressionNote: string
}

function supportStep(
  id: string,
  name: string,
  options: Omit<WorkoutSupportStep, 'id' | 'name'> = {},
): WorkoutSupportStep {
  return {
    id,
    name,
    ...options,
  }
}

function exercise(id: string, name: string, sets: number, options: ZentExerciseConfig): Exercise {
  return {
    id,
    name,
    sets,
    kneeSafe: true,
    alternativeIfPain: options.alternativeIfPain ?? options.alternativeIfHard,
    ...options,
  }
}

function cloneSupportSteps(steps: WorkoutSupportStep[]) {
  return steps.map((step) => ({ ...step }))
}

function cloneExercises(exercises: Exercise[]) {
  return exercises.map((entry) => ({ ...entry }))
}

function createWorkoutDay(config: ZentWorkoutDayConfig): WorkoutDay {
  return {
    ...config,
    dndName: config.title,
    warmup: cloneSupportSteps(config.warmup),
    exercises: cloneExercises(config.exercises),
    cooldown: cloneSupportSteps(config.cooldown),
    notes: [...config.notes],
  }
}

function patchExercise(day: WorkoutDay, exerciseId: string, patch: Partial<Exercise>) {
  day.exercises = day.exercises.map((entry) => (entry.id === exerciseId ? { ...entry, ...patch } : entry))
}

function appendNote(day: WorkoutDay, note: string) {
  if (!day.notes?.includes(note)) {
    day.notes = [...(day.notes ?? []), note]
  }
}

function buildWeek(week: number, cycle: number, days: WorkoutDay[]): WeekProgram {
  return { week, cycle, days }
}

const ZENT_COMMON_WARMUP: WorkoutSupportStep[] = [
  supportStep('zent-warmup-walk', 'Ходьба на месте', {
    duration: '2 минуты',
    note: 'Шаг мягкий, без удара стопой о пол.',
  }),
  supportStep('zent-warmup-shoulders', 'Круги плечами назад', { reps: '10 раз' }),
  supportStep('zent-warmup-rotation', 'Повороты корпуса стоя', { reps: '10 на каждую сторону' }),
  supportStep('zent-warmup-feet', 'Перекаты с пятки на носок', { reps: '20 раз' }),
  supportStep('zent-warmup-knees', 'Подъём колен поочерёдно невысоко', {
    reps: '20 раз',
    note: 'Поднимай колено только до комфортной высоты.',
  }),
  supportStep('zent-warmup-chair', 'Мягкий полуприсед к стулу', {
    reps: '8 раз',
    note: 'Неглубоко, таз уходит назад.',
  }),
  supportStep('zent-warmup-chest', 'Отведение рук назад с раскрытием груди', { reps: '10 раз' }),
  supportStep('zent-warmup-breath', 'Диафрагмальное дыхание', { reps: '5 глубоких вдохов' }),
]

const ZENT_COMMON_COOLDOWN: WorkoutSupportStep[] = [
  supportStep('zent-cooldown-walk', 'Спокойная ходьба по комнате', { duration: '1-2 минуты' }),
  supportStep('zent-cooldown-calves', 'Растяжка икр у стены', { duration: '20-30 сек на сторону' }),
  supportStep('zent-cooldown-hamstrings', 'Растяжка задней поверхности бедра', {
    duration: '20-30 сек на сторону',
  }),
  supportStep('zent-cooldown-chest', 'Растяжка груди у стены', { duration: '20-30 сек' }),
  supportStep('zent-cooldown-breath', 'Медленное дыхание', { reps: '5 циклов' }),
]

const ZENT_RECOVERY_WARMUP: WorkoutSupportStep[] = [
  supportStep('zent-recovery-walk', 'Спокойная ходьба на месте', { duration: '1-2 минуты' }),
  supportStep('zent-recovery-feet', 'Перекаты с пятки на носок', { reps: '15 раз' }),
  supportStep('zent-recovery-shoulders', 'Круги плечами назад', { reps: '8 раз' }),
]

const ZENT_WALK_WARMUP: WorkoutSupportStep[] = [
  supportStep('zent-walk-start', 'Спокойный старт ходьбы', { duration: '2 минуты' }),
  supportStep('zent-walk-feet', 'Перекаты с пятки на носок', { reps: '15 раз' }),
  supportStep('zent-walk-breath', 'Диафрагмальное дыхание', { reps: '4 цикла' }),
]

const ZENT_LIGHT_COOLDOWN: WorkoutSupportStep[] = [
  supportStep('zent-light-slow', 'Замедление шага', { duration: '1 минута' }),
  supportStep('zent-light-calf', 'Растяжка икр у стены', { duration: '20 сек на сторону' }),
  supportStep('zent-light-breath', 'Медленное дыхание', { reps: '4 цикла' }),
]

function createCycle1Monday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c1-mon',
    dayOfWeek: 0,
    title: 'Путь в тысячу ли',
    type: 'workout',
    focus: 'Укрепление ног, ягодиц и мягкое кардио без ударной нагрузки.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд между подходами',
    characterLine: 'Сначала просто встань. Потом повтори это ещё раз.',
    notes: [
      ZENT_STARTER_RESTRICTIONS,
      'Держи разговорный темп: ты должен мочь говорить короткими фразами.',
    ],
    exercises: [
      exercise('zent-c1-mon-walk-start', 'Ходьба на месте', 1, {
        duration: '4 мин',
        technique: 'Шаг мягкий, колени невысоко, руки двигаются спокойно.',
        alternativeIfHard: 'Сократи до 2-3 минут или маршируй, держась за спинку стула.',
        progressionNote: 'К 4-й неделе доведи суммарную ходьбу в этой тренировке до 11-12 минут.',
      }),
      exercise('zent-c1-mon-chair-stand', 'Сесть-встать со стула', 3, {
        reps: '8',
        technique: 'Садись медленно, вставай через пятки и не заваливай корпус вперёд.',
        alternativeIfHard: 'Используй более высокий стул или помогай себе руками на старте.',
        progressionNote: 'На 2-й неделе добавь 1-2 повтора, на 3-й неделе переходи к четвёртому подходу.',
      }),
      exercise('zent-c1-mon-bridge', 'Ягодичный мост', 3, {
        reps: '12',
        technique: 'Поднимай таз плавно, наверху мягко сжимай ягодицы и не проваливай поясницу.',
        alternativeIfHard: 'Сократи амплитуду или задерживай верхнюю точку на 2-3 секунды вместо большого числа повторов.',
        progressionNote: 'Начни с чистой техники, затем подними объём до 13-14 повторов во 2-й неделе.',
      }),
      exercise('zent-c1-mon-side-steps', 'Шаги в сторону', 3, {
        reps: '10 на сторону',
        technique: 'Шаг достаточно широкий, но без раскачки корпуса и без разворота стоп.',
        alternativeIfHard: 'Сделай шаги короче или держись рукой за стену.',
        progressionNote: 'При хорошем самочувствии добавь по 1-2 шага на сторону во 2-й неделе.',
      }),
      exercise('zent-c1-mon-calf', 'Подъём на носки стоя', 3, {
        reps: '15',
        technique: 'Поднимайся и опускайся медленно, держась одной рукой за опору.',
        alternativeIfHard: 'Выполняй подъёмы сидя на стуле.',
        progressionNote: 'К концу цикла выйди на 16-17 повторов без потери контроля.',
      }),
      exercise('zent-c1-mon-knee-extension', 'Разгибание колена сидя', 2, {
        reps: '12 на каждую ногу',
        technique: 'Выпрями ногу, сделай короткую паузу и медленно опусти её вниз.',
        alternativeIfHard: 'Уменьши амплитуду и работай в коротком диапазоне.',
        progressionNote: 'Во 2-й неделе попробуй подняться до 13 повторов на ногу.',
      }),
      exercise('zent-c1-mon-walk-finish', 'Ходьба на месте', 1, {
        duration: '4 мин',
        technique: 'Заверши тренировку ровным шагом, сохраняя спокойное дыхание.',
        alternativeIfHard: 'Сделай 2 минуты ходьбы и ещё 1 минуту спокойного стояния с дыханием.',
        progressionNote: 'На 4-й неделе доведи финальную часть до 6 минут, если восстановление ровное.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })

  if (cycleWeek >= 2) {
    patchExercise(day, 'zent-c1-mon-chair-stand', { reps: '9-10' })
    patchExercise(day, 'zent-c1-mon-bridge', { reps: '13-14' })
    patchExercise(day, 'zent-c1-mon-side-steps', { reps: '11-12 на сторону' })
    patchExercise(day, 'zent-c1-mon-calf', { reps: '16-17' })
    patchExercise(day, 'zent-c1-mon-knee-extension', { reps: '13 на каждую ногу' })
    appendNote(day, 'Неделя 2: добавь 1-2 повтора в основных упражнениях, но не ускоряй темп.')
  }

  if (cycleWeek >= 3) {
    patchExercise(day, 'zent-c1-mon-chair-stand', { sets: 4 })
    appendNote(day, 'Неделя 3: четвёртый подход добавляется только при спокойных коленях и ровной технике.')
  }

  if (cycleWeek >= 4) {
    patchExercise(day, 'zent-c1-mon-walk-start', { duration: '5 мин' })
    patchExercise(day, 'zent-c1-mon-walk-finish', { duration: '6 мин' })
    appendNote(day, 'Неделя 4: кардио-часть длиннее на 3 минуты суммарно.')
  }

  return day
}

function createCycle1Tuesday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c1-tue',
    dayOfWeek: 1,
    title: 'Кулак монаха',
    type: 'workout',
    focus: 'Укрепление верха тела и центра корпуса без резких движений.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45 секунд',
    characterLine: 'Сила — это не вспышка. Это повторение.',
    notes: [
      'Если стойка утомляет, часть движений можно выполнять сидя на стуле.',
      ZENT_STARTER_RESTRICTIONS,
    ],
    exercises: [
      exercise('zent-c1-tue-wall-pushups', 'Отжимания от стены', 3, {
        reps: '10',
        technique: 'Ладони на уровне груди, корпус прямой, локти уходят назад без провала в пояснице.',
        alternativeIfHard: 'Подойди ближе к стене или сократи амплитуду.',
        progressionNote: 'На 2-й неделе добавь 1-2 повтора, на 3-й — четвёртый подход при чистой технике.',
      }),
      exercise('zent-c1-tue-elbow-row', 'Тяга локтей назад стоя без веса', 3, {
        reps: '12',
        technique: 'Тяни локти назад вдоль корпуса и своди лопатки без запрокидывания головы.',
        alternativeIfHard: 'Сядь на стул и делай движение в меньшей амплитуде.',
        progressionNote: 'Сначала доведи движение до 13-14 повторов, затем удерживай паузу в конце движения.',
      }),
      exercise('zent-c1-tue-front-raise', 'Подъёмы рук вперёд', 2, {
        reps: '12',
        technique: 'Поднимай руки до уровня плеч или чуть ниже, не зажимая шею.',
        alternativeIfHard: 'Поднимай руки поочерёдно или не выше уровня груди.',
        progressionNote: 'Во 2-й неделе добавь 1 повтор в каждом подходе, если плечи не горят раньше времени.',
      }),
      exercise('zent-c1-tue-lateral-raise', 'Подъёмы рук в стороны', 2, {
        reps: '10',
        technique: 'Руки уходят в стороны плавно, локоть мягкий, плечи опущены.',
        alternativeIfHard: 'Работай по одной руке или снизь высоту движения.',
        progressionNote: 'К концу цикла выйди на 11-12 повторов без потери контроля.',
      }),
      exercise('zent-c1-tue-dead-bug', 'Мёртвый жук', 3, {
        reps: '8 на сторону',
        technique: 'Поясница прижата, двигаются противоположные рука и нога, темп очень ровный.',
        alternativeIfHard: 'Оставь только движение рук или только ног.',
        progressionNote: 'Во 2-й неделе добавь по 1 повтору на сторону.',
      }),
      exercise('zent-c1-tue-wall-plank', 'Планка у стены', 3, {
        duration: '20 сек',
        technique: 'Упрись ладонями в стену, подтяни живот и держи тело одной линией.',
        alternativeIfHard: 'Сделай 10-15 секунд или используй ещё более высокую опору.',
        progressionNote: 'Когда 20 секунд идут спокойно, удерживай корпус плотнее, а не спеши добавлять время.',
      }),
      exercise('zent-c1-tue-crunches', 'Короткие скручивания', 2, {
        reps: '12',
        technique: 'Поднимай только плечи, не тяни шею руками и не бросайся вниз.',
        alternativeIfHard: 'Сделай меньшую амплитуду или оставь только выдох с лёгким подъёмом плеч.',
        progressionNote: 'Во 2-й неделе добери 13 повторов, сохраняя короткую амплитуду.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })

  if (cycleWeek >= 2) {
    patchExercise(day, 'zent-c1-tue-wall-pushups', { reps: '11-12' })
    patchExercise(day, 'zent-c1-tue-elbow-row', { reps: '13-14' })
    patchExercise(day, 'zent-c1-tue-front-raise', { reps: '13' })
    patchExercise(day, 'zent-c1-tue-lateral-raise', { reps: '11' })
    patchExercise(day, 'zent-c1-tue-dead-bug', { reps: '9 на сторону' })
    patchExercise(day, 'zent-c1-tue-crunches', { reps: '13' })
    appendNote(day, 'Неделя 2: объём растёт через повторения, а не через ускорение.')
  }

  if (cycleWeek >= 3) {
    patchExercise(day, 'zent-c1-tue-wall-pushups', { sets: 4 })
    appendNote(day, 'Неделя 3: добавь четвёртый подход только в отжиманиях, остальное оставь в контроле.')
  }

  return day
}

function createCycle1Wednesday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c1-wed',
    dayOfWeek: 2,
    title: 'Тихий двор',
    type: 'recovery',
    focus: 'Ходьба, подвижность и мягкое восстановление без героизма.',
    warmup: ZENT_RECOVERY_WARMUP,
    restBetweenSets: 'По самочувствию',
    characterLine: 'Сегодня без героизма. Просто не останавливайся.',
    notes: [
      'Если прогулка тяжёлая за один раз, разбей её на 2-3 коротких выхода.',
      ZENT_STARTER_RESTRICTIONS,
    ],
    exercises: [
      exercise('zent-c1-wed-walk', 'Ходьба дома или на улице', 1, {
        duration: '20-30 мин',
        technique: 'Иди в разговорном темпе: дыхание ровное, шаг мягкий, плечи не зажаты.',
        alternativeIfHard: 'Разбей прогулку на 2-3 блока по 8-12 минут.',
        progressionNote: 'К 4-й неделе стремись к верхней границе времени, если нет ощущения перегруза.',
      }),
      exercise('zent-c1-wed-calf-stretch', 'Растяжка икр', 2, {
        duration: '20 сек на сторону',
        technique: 'Пятка задней ноги прижата к полу, тянись без рывка.',
        alternativeIfHard: 'Сократи удержание до 10-15 секунд и уменьши угол.',
        progressionNote: 'Неделя 3 — можно добавить третий мягкий подход на сторону.',
      }),
      exercise('zent-c1-wed-hip-stretch', 'Растяжка бёдер', 2, {
        duration: '20 сек на сторону',
        technique: 'Тянись мягко и не добивай амплитуду через боль.',
        alternativeIfHard: 'Выполняй растяжку сидя на краю стула.',
        progressionNote: 'Старайся делать растяжку после прогулки, когда мышцы уже тёплые.',
      }),
      exercise('zent-c1-wed-torso-rotation', 'Повороты корпуса', 2, {
        reps: '10 на сторону',
        technique: 'Поворачивай грудной отдел, а таз оставляй почти на месте.',
        alternativeIfHard: 'Сократи амплитуду и делай движение медленнее.',
        progressionNote: 'Неделя 2 — можно довести до 12 поворотов на сторону.',
      }),
      exercise('zent-c1-wed-breathing', 'Дыхание', 1, {
        reps: '5 циклов',
        technique: 'Вдох носом в живот, длинный спокойный выдох, плечи остаются расслабленными.',
        alternativeIfHard: 'Сделай 3 спокойных цикла сидя.',
        progressionNote: 'Сохраняй одинаково длинный выдох до конца цикла.',
      }),
    ],
    cooldown: ZENT_LIGHT_COOLDOWN,
  })

  if (cycleWeek >= 2) {
    patchExercise(day, 'zent-c1-wed-walk', { duration: '22-32 мин' })
    patchExercise(day, 'zent-c1-wed-torso-rotation', { reps: '12 на сторону' })
    appendNote(day, 'Неделя 2: чуть удлини прогулку, но темп оставь прежним.')
  }

  if (cycleWeek >= 3) {
    patchExercise(day, 'zent-c1-wed-calf-stretch', { sets: 3 })
    appendNote(day, 'Неделя 3: добавлен ещё один мягкий подход на растяжку икр.')
  }

  if (cycleWeek >= 4) {
    patchExercise(day, 'zent-c1-wed-walk', { duration: '25-35 мин' })
    appendNote(day, 'Неделя 4: прогулка становится длиннее на 3-5 минут.')
  }

  return day
}

function createCycle1Thursday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c1-thu',
    dayOfWeek: 3,
    title: 'Тихий центр',
    type: 'workout',
    focus: 'Мягкое кардио без прыжков и спокойная работа на корпус.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '60-75 секунд между раундами',
    characterLine: 'Не красиво. Не быстро. Просто честно.',
    notes: [
      'Формат дня: 3 спокойных раунда по порядку, затем отдых.',
      ZENT_STARTER_RESTRICTIONS,
    ],
    exercises: [
      exercise('zent-c1-thu-fast-walk', 'Ходьба на месте быстро', 3, {
        duration: '45 сек',
        technique: 'Шаг активный, но не превращается в бег; стопа касается пола мягко.',
        alternativeIfHard: 'Снизь темп и шагай ровно 30 секунд.',
        progressionNote: 'На 4-й неделе удлини кардио-часть, не меняя её характер.',
      }),
      exercise('zent-c1-thu-side-steps', 'Шаг вправо-влево', 3, {
        duration: '30 сек',
        technique: 'Шаги короткие, стопы параллельны, колени смотрят вперёд.',
        alternativeIfHard: 'Сделай шаги меньше и держись за стену.',
        progressionNote: 'Во 2-й неделе увеличь длительность до 35 секунд, если дыхание спокойное.',
      }),
      exercise('zent-c1-thu-low-knees', 'Подъём колен невысоко', 3, {
        duration: '30 сек',
        technique: 'Поднимай колено только до комфортной высоты и не раскачивайся корпусом.',
        alternativeIfHard: 'Оставь обычную ходьбу на месте.',
        progressionNote: 'Во 2-й и 4-й неделях прибавляй время, а не высоту колена.',
      }),
      exercise('zent-c1-thu-bridge', 'Ягодичный мост', 3, {
        reps: '12',
        technique: 'Подъём таза плавный, выдох в верхней точке, без рывка поясницей.',
        alternativeIfHard: 'Сделай меньшую амплитуду или сократи до 10 повторов.',
        progressionNote: 'На 2-й неделе можно довести до 13 повторов, а на 3-й — дать четвёртый подход планке.',
      }),
      exercise('zent-c1-thu-crunches', 'Скручивания', 3, {
        reps: '12',
        technique: 'Поднимай плечи коротко и медленно, не дёргай шею.',
        alternativeIfHard: 'Сделай выдох с лёгким отрывом плеч от пола.',
        progressionNote: 'Во 2-й неделе прибавь 1 повтор в подходе.',
      }),
      exercise('zent-c1-thu-high-plank', 'Планка на высокой опоре', 3, {
        duration: '20 сек',
        technique: 'Ладони на устойчивой опоре, корпус одной линией, живот подтянут.',
        alternativeIfHard: 'Сократи удержание до 10-15 секунд или подними опору выше.',
        progressionNote: 'На 3-й неделе добавь четвёртый подход, если поясница спокойна.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })

  if (cycleWeek >= 2) {
    patchExercise(day, 'zent-c1-thu-fast-walk', { duration: '50 сек' })
    patchExercise(day, 'zent-c1-thu-side-steps', { duration: '35 сек' })
    patchExercise(day, 'zent-c1-thu-low-knees', { duration: '35 сек' })
    patchExercise(day, 'zent-c1-thu-bridge', { reps: '13' })
    patchExercise(day, 'zent-c1-thu-crunches', { reps: '13' })
    appendNote(day, 'Неделя 2: кардио-блоки чуть длиннее, но всё ещё без прыжков и резких смен темпа.')
  }

  if (cycleWeek >= 3) {
    patchExercise(day, 'zent-c1-thu-high-plank', { sets: 4 })
    appendNote(day, 'Неделя 3: дополнительный подход добавляется только в планке как в ключевом упражнении дня.')
  }

  if (cycleWeek >= 4) {
    patchExercise(day, 'zent-c1-thu-fast-walk', { duration: '55 сек' })
    patchExercise(day, 'zent-c1-thu-side-steps', { duration: '40 сек' })
    patchExercise(day, 'zent-c1-thu-low-knees', { duration: '40 сек' })
    appendNote(day, 'Неделя 4: суммарное кардио удлинено примерно на 3 минуты по всей тренировке.')
  }

  return day
}

function createCycle1Friday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c1-fri',
    dayOfWeek: 4,
    title: 'Монастырский круг',
    type: 'workout',
    focus: 'Общая силовая база и умеренная выносливость без ударной нагрузки.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Тело любит порядок. Дай ему порядок.',
    notes: [
      'Двигайся без спешки: сегодня важнее ровно закрыть всё тело, чем впечатлить себя темпом.',
      ZENT_STARTER_RESTRICTIONS,
    ],
    exercises: [
      exercise('zent-c1-fri-chair-stand', 'Сесть-встать со стула', 3, {
        reps: '8',
        technique: 'Таз назад, вставай через пятки, колени не своди внутрь.',
        alternativeIfHard: 'Используй более высокий стул и помогай себе руками.',
        progressionNote: 'Неделя 2 — добавь 1-2 повтора, неделя 3 — четвёртый подход при хорошем самочувствии.',
      }),
      exercise('zent-c1-fri-wall-pushups', 'Отжимания от стены', 3, {
        reps: '10',
        technique: 'Корпус прямой, локти уходят назад, шея длинная.',
        alternativeIfHard: 'Подойди ближе к стене или уменьшай глубину движения.',
        progressionNote: 'Во 2-й неделе выйди на 11-12 повторов без потери формы.',
      }),
      exercise('zent-c1-fri-bridge', 'Ягодичный мост', 3, {
        reps: '12',
        technique: 'Поднимай таз плавно, почувствуй работу ягодиц вверху.',
        alternativeIfHard: 'Сократи амплитуду до комфортной.',
        progressionNote: 'Неделя 2 — 13 повторов, затем держи контроль над темпом.',
      }),
      exercise('zent-c1-fri-kickback', 'Отведение ноги назад стоя', 3, {
        reps: '10 на каждую ногу',
        technique: 'Опора у стены, движение короткое, корпус не раскачивается.',
        alternativeIfHard: 'Делай меньшую амплитуду или выполняй поочерёдно с паузой.',
        progressionNote: 'Во 2-й неделе прибавь по 1 повтору на каждую ногу.',
      }),
      exercise('zent-c1-fri-dead-bug', 'Мёртвый жук', 2, {
        reps: '8 на сторону',
        technique: 'Поясница прижата к полу, движение медленное и симметричное.',
        alternativeIfHard: 'Оставь только движение рук или ног.',
        progressionNote: 'Во 2-й неделе можно перейти к 9 повторениям на сторону.',
      }),
      exercise('zent-c1-fri-calf', 'Подъём на носки', 3, {
        reps: '15',
        technique: 'Медленный подъём, ещё более медленное опускание, держись за опору.',
        alternativeIfHard: 'Сделай вариант сидя на стуле.',
        progressionNote: 'К концу цикла доведи до 16-17 повторов.',
      }),
      exercise('zent-c1-fri-walk', 'Ходьба на месте', 1, {
        duration: '5 мин',
        technique: 'Ровный шаг с мягкой постановкой стопы, дыхание спокойное.',
        alternativeIfHard: 'Сократи до 3 минут и заверши длинным выдохом.',
        progressionNote: 'На 4-й неделе удлини финальную ходьбу до 8 минут.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })

  if (cycleWeek >= 2) {
    patchExercise(day, 'zent-c1-fri-chair-stand', { reps: '9-10' })
    patchExercise(day, 'zent-c1-fri-wall-pushups', { reps: '11-12' })
    patchExercise(day, 'zent-c1-fri-bridge', { reps: '13' })
    patchExercise(day, 'zent-c1-fri-kickback', { reps: '11 на каждую ногу' })
    patchExercise(day, 'zent-c1-fri-dead-bug', { reps: '9 на сторону' })
    patchExercise(day, 'zent-c1-fri-calf', { reps: '16-17' })
    appendNote(day, 'Неделя 2: добавь повторы только там, где не разваливается техника.')
  }

  if (cycleWeek >= 3) {
    patchExercise(day, 'zent-c1-fri-chair-stand', { sets: 4 })
    appendNote(day, 'Неделя 3: дополнительный подход идёт в базовое движение — сесть-встать со стула.')
  }

  if (cycleWeek >= 4) {
    patchExercise(day, 'zent-c1-fri-walk', { duration: '8 мин' })
    appendNote(day, 'Неделя 4: финальная ходьба длиннее на 3 минуты.')
  }

  return day
}

function createCycle1Saturday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c1-sat',
    dayOfWeek: 5,
    title: 'Долгая дорога',
    type: 'light',
    focus: 'Увеличение общей подвижности и расхода энергии без перегруза.',
    warmup: ZENT_WALK_WARMUP,
    restBetweenSets: 'Свободный темп',
    characterLine: 'Медленно — не значит плохо. Стоять на месте хуже.',
    notes: [
      'Альтернатива: разбей ходьбу на 3 блока по 10-12 минут.',
      ZENT_STARTER_RESTRICTIONS,
    ],
    exercises: [
      exercise('zent-c1-sat-walk', 'Ходьба', 1, {
        duration: '25-35 мин',
        technique: 'Удобный темп, шаг мягкий, дыхание ровное, без попытки ускоряться через силу.',
        alternativeIfHard: 'Сделай 3 блока по 10-12 минут в течение дня.',
        progressionNote: 'Каждую неделю добирай верхнюю границу времени только если восстанавливаешься без перегруза.',
      }),
    ],
    cooldown: ZENT_LIGHT_COOLDOWN,
  })

  if (cycleWeek >= 4) {
    patchExercise(day, 'zent-c1-sat-walk', { duration: '30-40 мин' })
    appendNote(day, 'Неделя 4: добавь 3-5 минут к прогулке или к сумме блоков.')
  }

  return day
}

function createCycle1Sunday() {
  return createWorkoutDay({
    id: 'zent-c1-sun',
    dayOfWeek: 6,
    title: 'Комната покоя',
    type: 'rest',
    focus: 'Полное восстановление и сохранение спокойного режима.',
    warmup: [],
    restBetweenSets: 'Не требуется',
    characterLine: 'Отдых — тоже дисциплина.',
    notes: [
      'Лёгкая прогулка.',
      'Короткая растяжка.',
      'Спокойная бытовая активность.',
    ],
    exercises: [],
    cooldown: [],
  })
}

function buildCycle1Days(cycleWeek: number): WorkoutDay[] {
  return [
    createCycle1Monday(cycleWeek),
    createCycle1Tuesday(cycleWeek),
    createCycle1Wednesday(cycleWeek),
    createCycle1Thursday(cycleWeek),
    createCycle1Friday(cycleWeek),
    createCycle1Saturday(cycleWeek),
    createCycle1Sunday(),
  ]
}

function createCycle2Monday() {
  return createWorkoutDay({
    id: 'zent-c2-mon',
    dayOfWeek: 0,
    title: 'Ступени возвращения',
    type: 'workout',
    focus: 'Больше объёма для ног и выносливости без резкого скачка нагрузки.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд между подходами',
    characterLine: 'Возвращение начинается не с силы. С повторения.',
    notes: [
      'Во втором цикле объём выше, но формат всё ещё полностью домашний и без ударной нагрузки.',
      'Работай на ровном темпе, без рывков в глубину и скорость.',
    ],
    exercises: [
      exercise('zent-c2-mon-walk-start', 'Ходьба на месте', 1, {
        duration: '5 мин',
        technique: 'Ровный шаг, руки можно подключить для ритма, но не ускоряйся до бега.',
        alternativeIfHard: 'Сократи до 3-4 минут и держись за опору в начале.',
        progressionNote: 'Старайся удерживать весь объём ходьбы без ощущения, что тебя «разбило» на следующий день.',
      }),
      exercise('zent-c2-mon-chair-stand', 'Сесть-встать со стула', 4, {
        reps: '10',
        technique: 'Садись под контролем, вставай через пятки и держи колени по линии стоп.',
        alternativeIfHard: 'Вернись к 3 подходам или используй более высокий стул.',
        progressionNote: 'Когда все 4 подхода идут ровно, только тогда добирай верх темпа в кардио.',
      }),
      exercise('zent-c2-mon-bridge-pause', 'Ягодичный мост с паузой 2 секунды', 4, {
        reps: '15',
        technique: 'В верхней точке задержись на два счёта, таз держи стабильно.',
        alternativeIfHard: 'Убери паузу и оставь обычный мост на 12-13 повторов.',
        progressionNote: 'Качество паузы важнее скорости повторов.',
      }),
      exercise('zent-c2-mon-side-steps', 'Шаги в сторону', 3, {
        reps: '12 на сторону',
        technique: 'Шаги контролируемые, корпус остаётся ровным, стопы параллельны.',
        alternativeIfHard: 'Сделай по 10 шагов на сторону или держись за стену.',
        progressionNote: 'Если восстанавливаешься спокойно, держи верхний темп только в последнем подходе.',
      }),
      exercise('zent-c2-mon-calf', 'Подъём на носки', 4, {
        reps: '18',
        technique: 'Поднимайся и опускайся плавно, не раскачивая корпус.',
        alternativeIfHard: 'Выполняй подъёмы сидя на стуле.',
        progressionNote: 'Лучше ровные 18, чем быстрые и рваные повторения.',
      }),
      exercise('zent-c2-mon-knee-extension', 'Разгибание колена сидя', 3, {
        reps: '15 на каждую ногу',
        technique: 'Выпрямляй ногу без щелчка в колене, пауза короткая, возврат медленный.',
        alternativeIfHard: 'Уменьши амплитуду и оставь 12 повторов.',
        progressionNote: 'Сохраняй одинаковый контроль на обеих ногах.',
      }),
      exercise('zent-c2-mon-walk-finish', 'Ходьба на месте', 1, {
        duration: '5 мин',
        technique: 'Дыши спокойно и замедляйся только к самому концу.',
        alternativeIfHard: 'Сделай 3 минуты ровной ходьбы и длинный выдох.',
        progressionNote: 'Держи ровный финиш: не нужно ускоряться на последних минутах.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })
}

function createCycle2Tuesday() {
  return createWorkoutDay({
    id: 'zent-c2-tue',
    dayOfWeek: 1,
    title: 'Рука без дрожи',
    type: 'workout',
    focus: 'Силовая выносливость верха тела и корпуса без резких движений.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45 секунд',
    characterLine: 'Рука дрожит меньше, когда ты учишь её терпению.',
    notes: [
      'Объём плеч и корпуса вырос. Если качество падает, лучше сократить повтор, а не терпеть халтуру.',
    ],
    exercises: [
      exercise('zent-c2-tue-incline-pushups', 'Отжимания от высокой опоры', 3, {
        reps: '8-10',
        technique: 'Выбери устойчивую высокую опору, держи корпус прямым и не проваливай живот.',
        alternativeIfHard: 'Подними опору выше или вернись к стене.',
        progressionNote: 'Стремись к верхней границе диапазона, только если все повторы одинаково чистые.',
      }),
      exercise('zent-c2-tue-elbow-row', 'Тяга локтей назад', 3, {
        reps: '15',
        technique: 'Тяни локти назад вдоль корпуса и на секунду собирай лопатки.',
        alternativeIfHard: 'Сядь на стул и сократи амплитуду.',
        progressionNote: 'Когда 15 повторов идут ровно, удлиняй паузу в конце движения, а не скорость.',
      }),
      exercise('zent-c2-tue-front-raise', 'Подъёмы рук вперёд', 3, {
        reps: '12',
        technique: 'Руки идут вперёд плавно, плечи остаются опущенными.',
        alternativeIfHard: 'Делай по одной руке или не выше уровня груди.',
        progressionNote: 'Сохраняй одинаковую траекторию на всех подходах.',
      }),
      exercise('zent-c2-tue-lateral-raise', 'Подъёмы рук в стороны', 3, {
        reps: '12',
        technique: 'Поднимай руки до комфортной высоты и не поджимай шею.',
        alternativeIfHard: 'Снизь высоту движения или выполняй поочерёдно.',
        progressionNote: 'Прогресс здесь — не в раскачке, а в устойчивом контроле.',
      }),
      exercise('zent-c2-tue-dead-bug', 'Мёртвый жук', 3, {
        reps: '10 на сторону',
        technique: 'Поясница прижата, конечности удлиняются медленно и синхронно.',
        alternativeIfHard: 'Оставь только движение рук или ног.',
        progressionNote: 'Удерживай поясницу прижатой дольше, прежде чем добавлять темп.',
      }),
      exercise('zent-c2-tue-high-plank', 'Планка на высокой опоре', 3, {
        duration: '25 сек',
        technique: 'Ладони на устойчивой опоре, корпус плотный, шея длинная.',
        alternativeIfHard: 'Сделай 15-20 секунд или подними опору выше.',
        progressionNote: 'Сначала удерживай корпус ровно весь интервал, потом думай о прибавке времени.',
      }),
      exercise('zent-c2-tue-crunches', 'Скручивания', 3, {
        reps: '15',
        technique: 'Поднимай плечи коротко, выдыхай в верхней точке и не дёргай шею.',
        alternativeIfHard: 'Сделай меньшую амплитуду с длинным выдохом.',
        progressionNote: 'Не увеличивай амплитуду ради большего числа повторов.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })
}

function createCycle2Wednesday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c2-wed',
    dayOfWeek: 2,
    title: 'Тропа молчания',
    type: 'recovery',
    focus: 'Более длинная прогулка, мобильность таза и голеностопа, мягкая растяжка.',
    warmup: ZENT_RECOVERY_WARMUP,
    restBetweenSets: 'По самочувствию',
    characterLine: 'Спокойный шаг — тоже работа. Не спорь с этим.',
    notes: [
      'Это день восстановления, но объём ходьбы уже ощутимо выше первого цикла.',
    ],
    exercises: [
      exercise('zent-c2-wed-walk', 'Ходьба', 1, {
        duration: '25-35 мин',
        technique: 'Иди в устойчивом темпе, шаг мягкий, дыхание ровное.',
        alternativeIfHard: 'Разбей прогулку на 2 части по 12-18 минут.',
        progressionNote: 'Если к концу недели остаётся ресурс, держи верхнюю границу времени.',
      }),
      exercise('zent-c2-wed-mobility', 'Мобильность таза и голеностопа', 1, {
        duration: '6-8 мин',
        technique: 'Двигайся мягко: круги тазом, перекаты стоп, плавные переносы веса.',
        alternativeIfHard: 'Сократи до 4-5 минут и оставь только самые комфортные движения.',
        progressionNote: 'Главный прогресс здесь — движение свободнее, а не быстрее.',
      }),
      exercise('zent-c2-wed-stretch', 'Лёгкая растяжка', 1, {
        duration: '5 мин',
        technique: 'Удерживай каждую позицию мягко, без рывка и без боли.',
        alternativeIfHard: 'Сделай 2-3 самые комфортные растяжки по короткому интервалу.',
        progressionNote: 'Растяжка идёт после прогулки, когда ткани уже тёплые.',
      }),
    ],
    cooldown: ZENT_LIGHT_COOLDOWN,
  })

  if (cycleWeek >= 3) {
    patchExercise(day, 'zent-c2-wed-walk', { duration: '30-40 мин' })
    appendNote(day, 'Со 2-й половины цикла можно чаще брать верхнюю границу прогулки.')
  }

  return day
}

function createCycle2Thursday() {
  return createWorkoutDay({
    id: 'zent-c2-thu',
    dayOfWeek: 3,
    title: 'Дыхание камня',
    type: 'workout',
    focus: 'Более плотное кардио без прыжков и спокойная работа на корпус.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '60-75 секунд между раундами',
    characterLine: 'Камень держится не яростью. Камень держится ритмом.',
    notes: [
      'Формат дня: 4 раунда по порядку. Темп повышаем только в пределах контроля.',
    ],
    exercises: [
      exercise('zent-c2-thu-fast-walk', 'Ходьба на месте быстро', 4, {
        duration: '50 сек',
        technique: 'Активный шаг и работа рук, но без перехода в бег.',
        alternativeIfHard: 'Снизь темп или оставь 40 секунд.',
        progressionNote: 'Смысл в ровных раундах, а не в одном героическом.',
      }),
      exercise('zent-c2-thu-side-steps', 'Шаг вправо-влево', 4, {
        duration: '40 сек',
        technique: 'Шаг мягкий, колени смотрят вперёд, корпус стабилен.',
        alternativeIfHard: 'Уменьши ширину шага и держись за стену.',
        progressionNote: 'Сохраняй одинаковый ритм на всех 4 раундах.',
      }),
      exercise('zent-c2-thu-low-knees', 'Подъём колен', 4, {
        duration: '40 сек',
        technique: 'Поднимай колено невысоко и держи живот слегка подтянутым.',
        alternativeIfHard: 'Замени на обычную ходьбу на месте.',
        progressionNote: 'Лучше ровное время без одышки, чем высокий подъём колена.',
      }),
      exercise('zent-c2-thu-bridge', 'Ягодичный мост', 4, {
        reps: '15',
        technique: 'Поднимай таз плавно, не ускоряй негативную фазу.',
        alternativeIfHard: 'Сделай 12 повторов или сократи амплитуду.',
        progressionNote: 'Держи одинаковую паузу наверху в каждом раунде.',
      }),
      exercise('zent-c2-thu-crunches', 'Скручивания', 4, {
        reps: '15',
        technique: 'Поднимай плечи коротко и выдыхай на усилии.',
        alternativeIfHard: 'Уменьши амплитуду или сократи до 12 повторов.',
        progressionNote: 'Не добирай объём за счёт раскачки.',
      }),
      exercise('zent-c2-thu-high-plank', 'Планка на высокой опоре', 4, {
        duration: '25 сек',
        technique: 'Тело одной линией, ладони давят в устойчивую опору.',
        alternativeIfHard: 'Сделай 15-20 секунд или подними опору выше.',
        progressionNote: 'Плотный корпус важнее лишних секунд.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })
}

function createCycle2Friday() {
  return createWorkoutDay({
    id: 'zent-c2-fri',
    dayOfWeek: 4,
    title: 'Круг старого волка',
    type: 'workout',
    focus: 'Силовая база всего тела и более плотная общая работа.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Полное тело любит порядок. Дай ему порядок ещё раз.',
    notes: [
      'Если чувствуешь накопленную усталость недели, сократи темп, а не технику.',
    ],
    exercises: [
      exercise('zent-c2-fri-chair-stand', 'Сесть-встать со стула', 3, {
        reps: '10-12',
        technique: 'Садись под контролем, вставай через пятки, колени остаются над стопами.',
        alternativeIfHard: 'Вернись к 8-10 повторениям или возьми более высокий стул.',
        progressionNote: 'Выбирай верх диапазона только если все три подхода одинаково уверенные.',
      }),
      exercise('zent-c2-fri-incline-pushups', 'Отжимания от высокой опоры', 3, {
        reps: '10',
        technique: 'Корпус ровный, локти направлены назад, шея длинная.',
        alternativeIfHard: 'Подними опору выше или сократи повторения до 8.',
        progressionNote: 'Сначала стабилизируй 10 повторов, потом усложняй опору.',
      }),
      exercise('zent-c2-fri-bridge', 'Ягодичный мост', 3, {
        reps: '15',
        technique: 'Поднимай таз плавно, не бросай его вниз.',
        alternativeIfHard: 'Сделай 12-13 повторов или меньше амплитуду.',
        progressionNote: 'Удерживай одинаковое сжатие ягодиц в каждом подходе.',
      }),
      exercise('zent-c2-fri-kickback', 'Отведение ноги назад стоя', 3, {
        reps: '12 на каждую ногу',
        technique: 'Опора рукой у стены, движение короткое и контролируемое.',
        alternativeIfHard: 'Сделай по 10 повторов на ногу и удлини паузу.',
        progressionNote: 'Прогресс здесь — стабильный таз и отсутствие раскачки.',
      }),
      exercise('zent-c2-fri-knee-extension', 'Разгибание колена сидя', 3, {
        reps: '12',
        technique: 'Выпрямляй ногу медленно и не бросай её вниз.',
        alternativeIfHard: 'Сократи амплитуду или делай по 10 повторов.',
        progressionNote: 'Сохраняй одинаковый контроль на обеих ногах.',
      }),
      exercise('zent-c2-fri-calf', 'Подъём на носки', 4, {
        reps: '18',
        technique: 'Медленный подъём, плавное опускание, опора рядом.',
        alternativeIfHard: 'Сделай вариант сидя на стуле.',
        progressionNote: 'Держи плавный ритм на всех 4 подходах.',
      }),
      exercise('zent-c2-fri-walk', 'Ходьба на месте', 1, {
        duration: '6 мин',
        technique: 'Спокойная активная ходьба без попытки ускориться к концу.',
        alternativeIfHard: 'Сократи до 4 минут.',
        progressionNote: 'Смысл финиша — добрать объём без удара по суставам.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })
}

function createCycle2Saturday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c2-sat',
    dayOfWeek: 5,
    title: 'Долгий подъём',
    type: 'light',
    focus: 'Длительная спокойная ходьба и устойчивый расход энергии.',
    warmup: ZENT_WALK_WARMUP,
    restBetweenSets: 'Свободный темп',
    characterLine: 'Долгий подъём выигрывают те, кто не торгуется с дистанцией.',
    notes: [
      'Если день тяжёлый, раздели активность на 20 минут утром и 20 минут вечером.',
    ],
    exercises: [
      exercise('zent-c2-sat-walk', 'Ходьба', 1, {
        duration: '35-45 мин',
        technique: 'Шаг ровный, без форсирования темпа, дыхание устойчивое.',
        alternativeIfHard: 'Сделай 20 минут утром и 20 минут вечером.',
        progressionNote: 'Чем стабильнее неделя, тем чаще можно брать верхнюю границу времени.',
      }),
    ],
    cooldown: ZENT_LIGHT_COOLDOWN,
  })

  if (cycleWeek >= 3) {
    patchExercise(day, 'zent-c2-sat-walk', { duration: '40-45 мин' })
    appendNote(day, 'Во второй половине цикла чаще держи верхнюю границу прогулки.')
  }

  return day
}

function createCycle2Sunday() {
  return createWorkoutDay({
    id: 'zent-c2-sun',
    dayOfWeek: 6,
    title: 'Покой в келье',
    type: 'rest',
    focus: 'Полный отдых перед следующим блоком программы.',
    warmup: [],
    restBetweenSets: 'Не требуется',
    characterLine: 'Покой — это часть пути, не слабость.',
    notes: [
      'Разрешены лёгкая прогулка, короткая растяжка и обычные бытовые дела.',
    ],
    exercises: [],
    cooldown: [],
  })
}

function buildCycle2Days(cycleWeek: number): WorkoutDay[] {
  const monday = createCycle2Monday()
  const tuesday = createCycle2Tuesday()
  const wednesday = createCycle2Wednesday(cycleWeek)
  const thursday = createCycle2Thursday()
  const friday = createCycle2Friday()
  const saturday = createCycle2Saturday(cycleWeek)
  const sunday = createCycle2Sunday()

  if (cycleWeek >= 4) {
    monday.restBetweenSets = '40-55 секунд между подходами'
    tuesday.restBetweenSets = '40-45 секунд'
    thursday.restBetweenSets = '55-65 секунд между раундами'
    friday.restBetweenSets = '40-55 секунд'

    appendNote(monday, 'Финальная неделя цикла: отдых чуть короче, но только если техника не плывёт.')
    appendNote(thursday, 'Финальная неделя цикла: раунды остаются 4, задача — сделать их плотнее, а не быстрее.')
  }

  return [monday, tuesday, wednesday, thursday, friday, saturday, sunday]
}

function createCycle3Monday() {
  return createWorkoutDay({
    id: 'zent-c3-mon',
    dayOfWeek: 0,
    title: 'Каменные ноги',
    type: 'workout',
    focus: 'Закрепление силы ног и увеличение общей выносливости без выхода из домашнего формата.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд между подходами',
    characterLine: 'Сильные ноги не шумят. Они просто держат тебя.',
    notes: [
      'Даже в третьем цикле не превращай движение в ударную нагрузку. Домашний формат и контроль остаются приоритетом.',
    ],
    exercises: [
      exercise('zent-c3-mon-walk-start', 'Ходьба на месте', 1, {
        duration: '6 мин',
        technique: 'Активный, но мягкий шаг, руки помогают ритму, дыхание остаётся под контролем.',
        alternativeIfHard: 'Сделай 4 минуты ходьбы и минуту спокойного дыхания.',
        progressionNote: 'Старайся проходить всю разминку без желания ускориться до бега.',
      }),
      exercise('zent-c3-mon-chair-stand', 'Сесть-встать со стула', 4, {
        reps: '12',
        technique: 'Таз назад, движение уверенное, колени не заваливаются внутрь.',
        alternativeIfHard: 'Используй более высокий стул или оставь 10 повторов.',
        progressionNote: 'Когда все 4 подхода идут ровно, только тогда смотри на верх объёма прогулок.',
      }),
      exercise('zent-c3-mon-bridge', 'Ягодичный мост', 4, {
        reps: '18',
        technique: 'Подъём таза плавный, наверху выдох и заметное сжатие ягодиц.',
        alternativeIfHard: 'Сделай 15 повторов или небольшую паузу вместо большого числа.',
        progressionNote: 'Не отдавай контроль ради скорости, особенно на последних повторах.',
      }),
      exercise('zent-c3-mon-chair-squat', 'Неглубокий присед к стулу', 3, {
        reps: '8',
        technique: 'Опускайся до касания стула, не проваливайся и вставай через пятки.',
        alternativeIfHard: 'Вернись к обычному сесть-встать или сократи глубину.',
        progressionNote: 'Прогресс здесь — уверенное касание стула без потери баланса.',
      }),
      exercise('zent-c3-mon-side-steps', 'Шаги в сторону', 3, {
        reps: '14 на сторону',
        technique: 'Шаг контролируемый, таз спокоен, стопы параллельны.',
        alternativeIfHard: 'Сделай по 12 шагов на сторону и держись за стену.',
        progressionNote: 'Если вторая неделя цикла идёт легко, удерживай верхний объём без ускорения.',
      }),
      exercise('zent-c3-mon-calf', 'Подъём на носки', 4, {
        reps: '20',
        technique: 'Плавный подъём, ещё более плавное опускание, корпус ровный.',
        alternativeIfHard: 'Выполняй вариант сидя.',
        progressionNote: 'Контроль икр и голеностопа важнее темпа.',
      }),
      exercise('zent-c3-mon-walk-finish', 'Ходьба на месте', 1, {
        duration: '6 мин',
        technique: 'Заверши день устойчивым шагом, не сбивая дыхание.',
        alternativeIfHard: 'Сделай 4 минуты и перейди к заминке.',
        progressionNote: 'Финальная ходьба помогает добрать объём без удара по суставам.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })
}

function createCycle3Tuesday() {
  return createWorkoutDay({
    id: 'zent-c3-tue',
    dayOfWeek: 1,
    title: 'Кулак без гнева',
    type: 'workout',
    focus: 'Стабильная сила верха тела и корпуса без суеты и срыва техники.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Гнев не делает тебя сильнее. Повтор делает.',
    notes: [
      'В третьем цикле не гонись за драмой. Чем спокойнее техника, тем выше реальная нагрузка.',
    ],
    exercises: [
      exercise('zent-c3-tue-incline-pushups', 'Отжимания от высокой опоры', 4, {
        reps: '8-12',
        technique: 'Подбери такую высоту опоры, чтобы все повторы шли без провала корпуса.',
        alternativeIfHard: 'Подними опору выше или оставь диапазон 6-8 повторов.',
        progressionNote: 'Лучший прогресс — дойти до верхней границы диапазона на той же опоре.',
      }),
      exercise('zent-c3-tue-front-raise', 'Подъёмы рук вперёд', 3, {
        reps: '15',
        technique: 'Руки идут плавно, шея свободна, поясница не прогибается.',
        alternativeIfHard: 'Работай по одной руке или снизь высоту подъёма.',
        progressionNote: 'Сохраняй одинаковую траекторию и одинаковую высоту на каждом подходе.',
      }),
      exercise('zent-c3-tue-lateral-raise', 'Подъёмы рук в стороны', 3, {
        reps: '15',
        technique: 'Локоть мягкий, плечи опущены, движение в контроле.',
        alternativeIfHard: 'Не поднимай руки выше уровня груди.',
        progressionNote: 'Контроль важнее максимальной амплитуды.',
      }),
      exercise('zent-c3-tue-elbow-row-pause', 'Тяга локтей назад с паузой', 3, {
        reps: '15',
        technique: 'В конце движения задержись на секунду, затем медленно отпусти лопатки.',
        alternativeIfHard: 'Сядь на стул и сократи амплитуду.',
        progressionNote: 'Не теряй паузу даже на последних повторах.',
      }),
      exercise('zent-c3-tue-dead-bug', 'Мёртвый жук', 3, {
        reps: '12 на сторону',
        technique: 'Поясница прижата, конечности удлиняются только в пределах контроля.',
        alternativeIfHard: 'Оставь движение одной пары конечностей.',
        progressionNote: 'Если поясница отрывается, это не прогресс — сократи амплитуду.',
      }),
      exercise('zent-c3-tue-support-plank', 'Планка на опоре', 3, {
        duration: '30 сек',
        technique: 'Ладони давят в устойчивую опору, живот подтянут, тело ровное.',
        alternativeIfHard: 'Сделай 15-20 секунд или используй опору выше.',
        progressionNote: 'Не добирай секунды поясницей. Корпус должен быть целым весь интервал.',
      }),
      exercise('zent-c3-tue-crunches', 'Скручивания', 3, {
        reps: '18',
        technique: 'Поднимай плечи коротко, выдыхай вверху и не тяните шею руками.',
        alternativeIfHard: 'Сократи амплитуду или сделай 14-15 повторов.',
        progressionNote: 'Последние повторы должны выглядеть так же, как первые.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })
}

function createCycle3Wednesday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c3-wed',
    dayOfWeek: 2,
    title: 'Дорога без спешки',
    type: 'recovery',
    focus: 'Закрепление привычки много ходить, мягкая растяжка и спокойное дыхание.',
    warmup: ZENT_RECOVERY_WARMUP,
    restBetweenSets: 'По самочувствию',
    characterLine: 'Идёшь спокойно — доходишь дальше.',
    notes: [
      'Этот день нужен, чтобы выдерживать объём третьего цикла без отката.',
    ],
    exercises: [
      exercise('zent-c3-wed-walk', 'Ходьба', 1, {
        duration: '30-40 мин',
        technique: 'Разговорный темп, корпус собран, шаг ровный и мягкий.',
        alternativeIfHard: 'Раздели на 2 части в течение дня.',
        progressionNote: 'Если со 2-й недели цикла восстанавливаешься ровно, держи верхнюю границу времени чаще.',
      }),
      exercise('zent-c3-wed-stretch', 'Растяжка', 1, {
        duration: '5-8 мин',
        technique: 'Тянись мягко и без рывка, особенно после длинной ходьбы.',
        alternativeIfHard: 'Оставь только 2-3 самые комфортные позиции.',
        progressionNote: 'Главный ориентир — ощущение лёгкости, а не борьба с амплитудой.',
      }),
      exercise('zent-c3-wed-breathing', 'Дыхание', 1, {
        reps: '5 циклов',
        technique: 'Глубокий вдох в живот, длинный спокойный выдох, плечи расслаблены.',
        alternativeIfHard: 'Сделай 3 цикла сидя.',
        progressionNote: 'Дыхание помогает стабилизировать восстановление между тяжёлыми днями.',
      }),
    ],
    cooldown: ZENT_LIGHT_COOLDOWN,
  })

  if (cycleWeek >= 2) {
    patchExercise(day, 'zent-c3-wed-walk', { duration: '35-45 мин' })
    appendNote(day, 'Со 2-й недели цикла можно чаще брать верхнюю границу прогулки.')
  }

  return day
}

function createCycle3Thursday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c3-thu',
    dayOfWeek: 3,
    title: 'Внутренний огонь',
    type: 'workout',
    focus: 'Выносливость и расход энергии без прыжков, бега и потери контроля.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '60-75 секунд между раундами',
    characterLine: 'Огонь внутри не обязан шуметь. Достаточно, чтобы он не гас.',
    notes: [
      'Базовый формат: 4 раунда. Финальная неделя цикла допускает пятый раунд при хорошем восстановлении.',
    ],
    exercises: [
      exercise('zent-c3-thu-active-walk', 'Ходьба на месте активно', 4, {
        duration: '1 мин',
        technique: 'Работай руками и шагом активно, но не переходи в бег.',
        alternativeIfHard: 'Сделай 45 секунд или чуть спокойнее темп.',
        progressionNote: 'Финальная неделя цикла может добавить пятый раунд, но только без развала дыхания.',
      }),
      exercise('zent-c3-thu-side-steps', 'Шаг вправо-влево', 4, {
        duration: '45 сек',
        technique: 'Шаг короткий, колени смотрят вперёд, стопа ставится мягко.',
        alternativeIfHard: 'Уменьши ширину шага и держись за опору.',
        progressionNote: 'Лучше одинаковые 45 секунд в каждом раунде, чем один быстрый и три тяжёлых.',
      }),
      exercise('zent-c3-thu-knees', 'Подъём колен', 4, {
        duration: '45 сек',
        technique: 'Колено поднимается невысоко, корпус остаётся стабильным.',
        alternativeIfHard: 'Замени на обычную активную ходьбу на месте.',
        progressionNote: 'Не увеличивай высоту колена ради «сложности». Здесь важнее длительность и контроль.',
      }),
      exercise('zent-c3-thu-bridge', 'Ягодичный мост', 4, {
        reps: '18',
        technique: 'Поднимай таз плавно, выдыхай вверху, не переразгибай поясницу.',
        alternativeIfHard: 'Сделай 15 повторов или уменьши амплитуду.',
        progressionNote: 'В финальной неделе цикла можешь добавить пятый раунд только при спокойной пояснице.',
      }),
      exercise('zent-c3-thu-crunches', 'Скручивания', 4, {
        reps: '18',
        technique: 'Поднимай плечи коротко и не дёргайся корпусом.',
        alternativeIfHard: 'Сократи до 14-15 повторов.',
        progressionNote: 'Все раунды должны выглядеть одинаково аккуратно.',
      }),
      exercise('zent-c3-thu-support-plank', 'Планка на опоре', 4, {
        duration: '30 сек',
        technique: 'Тело одной линией, живот подтянут, ладони плотно упираются в опору.',
        alternativeIfHard: 'Сделай 20 секунд или используй опору выше.',
        progressionNote: 'Пятый раунд возможен только если удержание не уходит в поясницу.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })

  if (cycleWeek >= 4) {
    patchExercise(day, 'zent-c3-thu-active-walk', { sets: 5 })
    patchExercise(day, 'zent-c3-thu-side-steps', { sets: 5 })
    patchExercise(day, 'zent-c3-thu-knees', { sets: 5 })
    patchExercise(day, 'zent-c3-thu-bridge', { sets: 5 })
    patchExercise(day, 'zent-c3-thu-crunches', { sets: 5 })
    patchExercise(day, 'zent-c3-thu-support-plank', { sets: 5 })
    appendNote(day, 'Финальная неделя цикла: пятый раунд добавляется только если дыхание и техника остаются под контролем.')
  }

  return day
}

function createCycle3Friday() {
  return createWorkoutDay({
    id: 'zent-c3-fri',
    dayOfWeek: 4,
    title: 'Печать монастыря',
    type: 'workout',
    focus: 'Итоговая работа всего тела с высоким, но всё ещё безопасным объёмом.',
    warmup: ZENT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Печать ставят не яростью. Её ставят повтором.',
    notes: [
      'В конце программы не гоняйся за рекордами. Самое ценное здесь — стабильность.',
    ],
    exercises: [
      exercise('zent-c3-fri-chair-stand', 'Сесть-встать со стула', 4, {
        reps: '10',
        technique: 'Садись медленно, вставай через пятки, колени держи по линии стоп.',
        alternativeIfHard: 'Оставь 8 повторов или используй более высокий стул.',
        progressionNote: 'Если все 4 подхода спокойные, это уже качественный прогресс.',
      }),
      exercise('zent-c3-fri-incline-pushups', 'Отжимания от опоры', 3, {
        reps: '10-12',
        technique: 'Корпус прямой, локти идут назад, движение без провала в пояснице.',
        alternativeIfHard: 'Подними опору выше или сократи диапазон до 8-10 повторов.',
        progressionNote: 'Цель — верх диапазона на той же опоре, а не любой ценой больше повторов.',
      }),
      exercise('zent-c3-fri-bridge', 'Ягодичный мост', 4, {
        reps: '15',
        technique: 'Поднимай таз плавно и не теряй напряжение ягодиц в верхней точке.',
        alternativeIfHard: 'Сделай 12-13 повторов.',
        progressionNote: 'Чистая техника на всех 4 подходах важнее числа.',
      }),
      exercise('zent-c3-fri-kickback', 'Отведение ноги назад', 3, {
        reps: '15',
        technique: 'Опора у стены, движение короткое, таз и поясница стабильны.',
        alternativeIfHard: 'Сократи до 12 повторов или уменьшай амплитуду.',
        progressionNote: 'Прогресс здесь — отсутствие раскачки корпуса.',
      }),
      exercise('zent-c3-fri-knee-extension', 'Разгибание колена сидя', 3, {
        reps: '15',
        technique: 'Поднимай ногу плавно, короткая пауза, медленное опускание.',
        alternativeIfHard: 'Оставь 12 повторов или сократи амплитуду.',
        progressionNote: 'Сохраняй одинаковый контроль обеих ног до конца тренировки.',
      }),
      exercise('zent-c3-fri-calf', 'Подъём на носки', 4, {
        reps: '20',
        technique: 'Поднимайся медленно и ещё медленнее опускайся вниз.',
        alternativeIfHard: 'Выполняй вариант сидя или оставь 16-18 повторов.',
        progressionNote: 'Ровный голеностоп и баланс важнее темпа.',
      }),
      exercise('zent-c3-fri-walk', 'Ходьба на месте', 1, {
        duration: '8 мин',
        technique: 'Ровный шаг, спокойное дыхание, не превращай финиш в гонку.',
        alternativeIfHard: 'Сократи до 5-6 минут и удлини заминку.',
        progressionNote: 'Это финиш на выносливость, но всё ещё без ударной нагрузки.',
      }),
    ],
    cooldown: ZENT_COMMON_COOLDOWN,
  })
}

function createCycle3Saturday(cycleWeek: number) {
  const day = createWorkoutDay({
    id: 'zent-c3-sat',
    dayOfWeek: 5,
    title: 'Путь домой',
    type: 'light',
    focus: 'Длинная ходьба как опора недельного расхода энергии и закрепления режима.',
    warmup: ZENT_WALK_WARMUP,
    restBetweenSets: 'Свободный темп',
    characterLine: 'Дорога домой всё равно начинается с шага. Сделай его.',
    notes: [
      'При необходимости можно разбить ходьбу на 2-3 части в течение дня.',
    ],
    exercises: [
      exercise('zent-c3-sat-walk', 'Ходьба', 1, {
        duration: '45-60 мин',
        technique: 'Устойчивый разговорный темп, мягкая стопа, без погони за скоростью.',
        alternativeIfHard: 'Раздели прогулку на 2-3 части в течение дня.',
        progressionNote: 'Финальная неделя цикла допускает верхнюю границу времени только при хорошем восстановлении.',
      }),
    ],
    cooldown: ZENT_LIGHT_COOLDOWN,
  })

  if (cycleWeek >= 4) {
    patchExercise(day, 'zent-c3-sat-walk', { duration: '50-60 мин' })
    appendNote(day, 'Финальная неделя цикла: держи верхнюю границу прогулки только если нет накопленной тяжести в ногах.')
  }

  return day
}

function createCycle3Sunday() {
  return createWorkoutDay({
    id: 'zent-c3-sun',
    dayOfWeek: 6,
    title: 'Час тишины',
    type: 'rest',
    focus: 'Полное восстановление после самой плотной части программы.',
    warmup: [],
    restBetweenSets: 'Не требуется',
    characterLine: 'Тишина тоже строит путь, если ты ей не мешаешь.',
    notes: [
      'Разрешены лёгкая прогулка, спокойная растяжка и бытовая активность без форсирования.',
    ],
    exercises: [],
    cooldown: [],
  })
}

function buildCycle3Days(cycleWeek: number): WorkoutDay[] {
  return [
    createCycle3Monday(),
    createCycle3Tuesday(),
    createCycle3Wednesday(cycleWeek),
    createCycle3Thursday(cycleWeek),
    createCycle3Friday(),
    createCycle3Saturday(cycleWeek),
    createCycle3Sunday(),
  ]
}

function buildZentWeek(week: number): WeekProgram {
  if (week <= 4) {
    return buildWeek(week, 1, buildCycle1Days(week))
  }

  if (week <= 8) {
    return buildWeek(week, 2, buildCycle2Days(week - 4))
  }

  return buildWeek(week, 3, buildCycle3Days(week - 8))
}

function validateZentProgram(program: WeekProgram[]) {
  for (const week of program) {
    for (const day of week.days) {
      for (const entry of day.exercises) {
        for (const guard of ZENT_DISALLOWED_PATTERNS) {
          if (guard.pattern.test(entry.name)) {
            throw new Error(`В программе Зента найдено запрещённое упражнение (${guard.label}): ${entry.name}`)
          }
        }
      }
    }
  }
}

export const ZENT_PROGRAM: WeekProgram[] = Array.from({ length: 12 }, (_, index) => buildZentWeek(index + 1))

validateZentProgram(ZENT_PROGRAM)

export function getWorkoutForDayZent(startDate: string, today: string): WorkoutDay | null {
  return getRecurringWorkoutForDay(ZENT_PROGRAM, startDate, today)
}

export function getZentProgramContext(startDate: string, today: string) {
  return getRecurringWorkoutContext(ZENT_PROGRAM, startDate, today)
}
