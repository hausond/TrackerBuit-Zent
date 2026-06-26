import { getRecurringWorkoutContext, getRecurringWorkoutForDay } from './program-utils'

export type WorkoutDayType = 'workout' | 'recovery' | 'light' | 'rest'

export interface WorkoutSupportStep {
  id: string
  name: string
  reps?: string
  duration?: string
  note?: string
}

export interface Exercise {
  id: string
  name: string
  sets: number
  reps?: string
  duration?: string
  rest?: string
  description?: string
  technique?: string
  kneeSafe?: boolean
  alternativeIfPain?: string
  alternativeIfHard?: string
  progressionNote?: string
}

export interface WorkoutDay {
  dayOfWeek: number
  dndName: string
  type: WorkoutDayType
  exercises: Exercise[]
  id?: string
  title?: string
  focus?: string
  warmup?: WorkoutSupportStep[]
  cooldown?: WorkoutSupportStep[]
  restBetweenSets?: string
  characterLine?: string
  notes?: string[]
  programWeek?: number
  programCycle?: number
  cycleWeek?: number
}

export interface DetailedExercise extends Exercise {
  technique: string
  kneeSafe: boolean
  alternativeIfPain: string
}

export interface DetailedWorkoutDay extends WorkoutDay {
  id: string
  title: string
  focus: string
  warmup: WorkoutSupportStep[]
  cooldown: WorkoutSupportStep[]
  restBetweenSets: string
  characterLine: string
  notes: string[]
  exercises: DetailedExercise[]
}

export interface WeekProgram {
  week: number
  cycle: number
  days: WorkoutDay[]
}

export interface DetailedWeekProgram extends WeekProgram {
  days: DetailedWorkoutDay[]
}

export const BYUT_PROGRAM_PROFILE = {
  sex: 'female',
  age: 17,
  weightKg: 87,
  heightCm: 163,
  goal: 'Безопасное постепенное снижение веса до нормального диапазона без перегруза коленей.',
}

export const BYUT_PROGRAM_LIMITATIONS = [
  'Больные колени',
  'Тренировки только дома',
  'Без инвентаря',
  'Без бега',
  'Без прыжков на старте',
  'Без ударной нагрузки',
  'Без агрессивного HIIT',
]

const ALT_HIGHER_CHAIR =
  'Используй более высокий стул или сделай короткую изометрию у стены 10-15 секунд без глубокой посадки.'
const ALT_GENTLE_CARDIO =
  'Перейди на ходьбу на месте, марш сидя на стуле или спокойную прогулку по дому.'
const ALT_SIDE_STEPS = 'Замени на обычные шаги в сторону без приседа и сократи амплитуду.'
const ALT_SMALL_RANGE = 'Сократи амплитуду и работай только в комфортном диапазоне.'
const ALT_UPPER_SITTING = 'Сядь на стул, снизь амплитуду и выполняй движение без рывка.'
const ALT_CORE_SOFT = 'Сократи амплитуду, держи поясницу прижатой и убери резкое скручивание.'
const ALT_BRIDGE_SOFT = 'Выполняй мост с меньшей амплитудой или удерживай короткую верхнюю позицию 5-10 секунд.'
const KNEE_WARNING_NOTE =
  'Если боль в колене выше обычной усталости, снизь амплитуду, перейди на замену и не дожимай через дискомфорт.'

const BYUT_DISALLOWED_PATTERNS = [
  { label: 'бег', pattern: /\bбег\b/i },
  { label: 'прыжки', pattern: /прыж|выпрыг/i },
  { label: 'берпи', pattern: /берпи/i },
  { label: 'скакалка', pattern: /скакал/i },
  { label: 'глубокие выпады', pattern: /глубок.*выпад|выпад.*глубок/i },
  { label: 'агрессивный HIIT', pattern: /\bhiit\b/i },
  { label: 'резкие развороты с нагрузкой на колени', pattern: /резк.*разворот|разворот.*резк/i },
]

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

function exercise(
  id: string,
  name: string,
  sets: number,
  options: Omit<DetailedExercise, 'id' | 'name' | 'sets'>,
): DetailedExercise {
  return {
    id,
    name,
    sets,
    ...options,
  }
}

function cloneSupportSteps(steps: WorkoutSupportStep[]) {
  return steps.map((step) => ({ ...step }))
}

function cloneExercises(exercises: DetailedExercise[]) {
  return exercises.map((entry) => ({ ...entry }))
}

function createWorkoutDay(config: Omit<DetailedWorkoutDay, 'dndName'>): DetailedWorkoutDay {
  return {
    ...config,
    dndName: config.title,
    warmup: cloneSupportSteps(config.warmup),
    exercises: cloneExercises(config.exercises),
    cooldown: cloneSupportSteps(config.cooldown),
    notes: [...config.notes],
  }
}

function patchExercise(day: DetailedWorkoutDay, exerciseId: string, patch: Partial<DetailedExercise>) {
  day.exercises = day.exercises.map((entry) => (entry.id === exerciseId ? { ...entry, ...patch } : entry))
}

function appendNote(day: DetailedWorkoutDay, note: string) {
  if (!day.notes.includes(note)) {
    day.notes = [...day.notes, note]
  }
}

function buildWeek(week: number, cycle: number, days: DetailedWorkoutDay[]): DetailedWeekProgram {
  return { week, cycle, days }
}

const BYUT_COMMON_WARMUP: WorkoutSupportStep[] = [
  supportStep('byut-warmup-walk', 'Ходьба на месте', { duration: '1 минута', note: 'Мягкий шаг, без ударной постановки стопы.' }),
  supportStep('byut-warmup-shoulders', 'Круги плечами назад', { reps: '10 раз' }),
  supportStep('byut-warmup-rotation', 'Повороты корпуса стоя', { reps: '10 на каждую сторону' }),
  supportStep('byut-warmup-heel-toe', 'Перекаты с пятки на носок', { reps: '15 раз' }),
  supportStep('byut-warmup-knees', 'Подъём колен поочерёдно невысоко', {
    reps: '20 раз',
    note: 'Поднимай колено только до комфортной высоты.',
  }),
  supportStep('byut-warmup-chair', 'Полуприсед к стулу', { reps: '8 раз', note: 'Неглубокая амплитуда, таз назад.' }),
  supportStep('byut-warmup-bridge', 'Ягодичный мост без паузы', { reps: '10 раз' }),
]

const BYUT_COMMON_COOLDOWN: WorkoutSupportStep[] = [
  supportStep('byut-cooldown-walk', 'Спокойная ходьба по комнате', { duration: '1-2 минуты' }),
  supportStep('byut-cooldown-quads', 'Растяжка передней поверхности бедра', { duration: '20-30 сек на сторону' }),
  supportStep('byut-cooldown-hamstrings', 'Растяжка задней поверхности бедра', { duration: '20-30 сек на сторону' }),
  supportStep('byut-cooldown-calves', 'Растяжка икр у стены', { duration: '20-30 сек на сторону' }),
  supportStep('byut-cooldown-breath', 'Медленное дыхание', { reps: '5 циклов' }),
]

const BYUT_RECOVERY_WARMUP: WorkoutSupportStep[] = [
  supportStep('byut-recovery-warmup-walk', 'Спокойная ходьба по комнате', { duration: '2 минуты' }),
  supportStep('byut-recovery-warmup-ankles', 'Перекаты с пятки на носок', { reps: '10 раз' }),
]

const BYUT_WALK_WARMUP: WorkoutSupportStep[] = [
  supportStep('byut-walk-warmup-easy', 'Спокойный старт ходьбы', { duration: '2 минуты' }),
  supportStep('byut-walk-warmup-calves', 'Перекаты с пятки на носок', { reps: '10 раз' }),
]

const BYUT_LIGHT_COOLDOWN: WorkoutSupportStep[] = [
  supportStep('byut-light-cooldown-slow', 'Замедление шага', { duration: '1 минута' }),
  supportStep('byut-light-cooldown-calf', 'Растяжка икр у стены', { duration: '20-30 сек на сторону' }),
  supportStep('byut-light-cooldown-breath', 'Медленное дыхание', { reps: '4 цикла' }),
]

function createCycle1Monday() {
  return createWorkoutDay({
    id: 'byut-c1-mon',
    dayOfWeek: 0,
    title: 'Тихий рейд ног',
    type: 'workout',
    focus: 'Укрепление ног без ударной нагрузки и мягкое включение кардио.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд между подходами',
    characterLine: 'Ноги дрожат? Хорошо. Значит работаешь.',
    notes: [
      'Работай в короткой амплитуде и вставай через пятки.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c1-mon-chair-stand', 'Сесть-встать со стула', 3, {
        reps: '8',
        technique: 'Садись медленно, вставай через пятки и не своди колени внутрь.',
        kneeSafe: true,
        alternativeIfPain: ALT_HIGHER_CHAIR,
      }),
      exercise('byut-c1-mon-bridge', 'Ягодичный мост', 3, {
        reps: '12',
        technique: 'Поднимай таз плавно, наверху мягко сжимай ягодицы.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c1-mon-side-leg', 'Отведение ноги в сторону стоя у стены', 3, {
        reps: '12 на каждую ногу',
        technique: 'Корпус ровный, движение медленное, носок смотрит вперёд.',
        kneeSafe: true,
        alternativeIfPain: 'Уменьши амплитуду или выполняй вариант лёжа на боку.',
      }),
      exercise('byut-c1-mon-calf', 'Подъём на носки стоя', 3, {
        reps: '15',
        technique: 'Держись за стул, поднимайся и опускайся без рывков.',
        kneeSafe: true,
        alternativeIfPain: 'Выполняй подъёмы на носки сидя на стуле.',
      }),
      exercise('byut-c1-mon-knee-extension', 'Разгибание колена сидя на стуле', 2, {
        reps: '12 на каждую ногу',
        technique: 'Выпрями ногу, сделай короткую паузу и опусти её медленно.',
        kneeSafe: true,
        alternativeIfPain: ALT_SMALL_RANGE,
      }),
      exercise('byut-c1-mon-walk', 'Ходьба на месте', 1, {
        duration: '5 мин',
        technique: 'Спокойный темп, мягкая постановка стопы и ровное дыхание.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle1Tuesday() {
  return createWorkoutDay({
    id: 'byut-c1-tue',
    dayOfWeek: 1,
    title: 'Клинок над столом',
    type: 'workout',
    focus: 'Сила верха тела и устойчивость корпуса без резкой нагрузки на ноги.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '45 секунд',
    characterLine: 'Руки сами сильнее не станут. Двигайся.',
    notes: [
      'Если устают колени от стойки, часть упражнений можно делать сидя.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c1-tue-wall-pushups', 'Отжимания от стены', 3, {
        reps: '10',
        technique: 'Ладони на уровне груди, корпус прямой, пятки устойчиво стоят на полу.',
        kneeSafe: true,
        alternativeIfPain: 'Подойди ближе к стене или перейди на более высокую опору.',
      }),
      exercise('byut-c1-tue-elbow-row', 'Тяга локтей назад стоя без веса', 3, {
        reps: '12',
        technique: 'Тяни локти назад вдоль корпуса и своди лопатки без прогиба в пояснице.',
        kneeSafe: true,
        alternativeIfPain: ALT_UPPER_SITTING,
      }),
      exercise('byut-c1-tue-lateral-raise', 'Подъёмы рук в стороны без веса', 2, {
        reps: '12',
        technique: 'Поднимай руки до линии плеч и опускай плавно, не зажимая шею.',
        kneeSafe: true,
        alternativeIfPain: 'Поднимай руки по одной или не выше уровня груди.',
      }),
      exercise('byut-c1-tue-dead-bug', 'Мёртвый жук', 3, {
        reps: '8 на сторону',
        technique: 'Поясница прижата, рука и противоположная нога движутся медленно.',
        kneeSafe: true,
        alternativeIfPain: 'Оставь только движение рук или только ног.',
      }),
      exercise('byut-c1-tue-wall-plank', 'Планка у стены', 3, {
        duration: '20 сек',
        technique: 'Упирайся ладонями в стену, подтяни живот и держи корпус одной линией.',
        kneeSafe: true,
        alternativeIfPain: 'Сократи удержание до 10-15 секунд или возьми более высокую опору.',
      }),
      exercise('byut-c1-tue-crunches', 'Короткие скручивания', 2, {
        reps: '12',
        technique: 'Поднимай только плечи, не тяни шею и не делай рывок корпусом.',
        kneeSafe: true,
        alternativeIfPain: ALT_CORE_SOFT,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle1Wednesday() {
  return createWorkoutDay({
    id: 'byut-c1-wed',
    dayOfWeek: 2,
    title: 'День гильдии без крови',
    type: 'recovery',
    focus: 'Подвижность, мягкая активность и спокойное восстановление коленей.',
    warmup: BYUT_RECOVERY_WARMUP,
    restBetweenSets: '30-45 секунд между блоками',
    characterLine: 'Отдых — не поблажка. Это часть контракта.',
    notes: [
      'Если прогулка тяжело даётся за один раз, разбей её на два коротких выхода.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c1-wed-walk', 'Прогулка или ходьба дома', 1, {
        duration: '15-25 мин',
        technique: 'Разговорный темп: ты можешь идти и спокойно говорить.',
        kneeSafe: true,
        alternativeIfPain: 'Сделай 2-3 коротких отрезка по 6-8 минут дома.',
      }),
      exercise('byut-c1-wed-calf-stretch', 'Растяжка икр', 2, {
        duration: '20 сек на сторону',
        technique: 'Пятка задней ноги прижата к полу, корпус тянется вперёд без рывка.',
        kneeSafe: true,
        alternativeIfPain: 'Уменьши угол и сократи удержание до 10-15 секунд.',
      }),
      exercise('byut-c1-wed-hamstring-stretch', 'Растяжка задней поверхности бедра', 2, {
        duration: '20 сек на сторону',
        technique: 'Наклоняйся от таза, спину держи длинной, не тянись через боль.',
        kneeSafe: true,
        alternativeIfPain: 'Сделай мягкий наклон сидя на краю стула.',
      }),
      exercise('byut-c1-wed-torso-rotation', 'Повороты корпуса стоя', 2, {
        reps: '10 на сторону',
        technique: 'Поворачивай корпус плавно, таз оставляй почти на месте.',
        kneeSafe: true,
        alternativeIfPain: 'Уменьши амплитуду и держи стопы уже.',
      }),
      exercise('byut-c1-wed-breathing', 'Диафрагмальное дыхание', 1, {
        reps: '5 циклов',
        technique: 'Вдох носом в живот, длинный выдох ртом, плечи остаются расслабленными.',
        kneeSafe: true,
        alternativeIfPain: 'Сядь на стул и сократи длину вдоха/выдоха до комфортной.',
      }),
    ],
    cooldown: BYUT_LIGHT_COOLDOWN,
  })
}

function createCycle1Thursday() {
  return createWorkoutDay({
    id: 'byut-c1-thu',
    dayOfWeek: 3,
    title: 'Беззвучный марш',
    type: 'workout',
    focus: 'Мягкое жиросжигание без прыжков и спокойная работа кора.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '60-75 секунд между раундами',
    characterLine: 'Без шума, без истерик, просто доведи до конца.',
    notes: [
      'Выполни 3 ровных раунда, не форсируя темп.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c1-thu-arm-walk', 'Ходьба на месте с работой рук', 3, {
        duration: '45 сек',
        technique: 'Руки двигаются активно, но шаг остаётся мягким и низкоударным.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
      exercise('byut-c1-thu-side-steps', 'Шаг вправо-влево', 3, {
        duration: '30 сек',
        technique: 'Шаги короткие, стопа ставится мягко, колено не проваливается внутрь.',
        kneeSafe: true,
        alternativeIfPain: ALT_SIDE_STEPS,
      }),
      exercise('byut-c1-thu-low-knees', 'Подъём колен невысоко', 3, {
        duration: '30 сек',
        technique: 'Поднимай колено только до комфортной высоты, корпус держи прямым.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
      exercise('byut-c1-thu-bridge', 'Ягодичный мост', 3, {
        reps: '12',
        technique: 'Поднимай таз плавно, поясницу не заламывай.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c1-thu-crunches', 'Скручивания', 3, {
        reps: '12',
        technique: 'Поднимай плечи на короткую амплитуду и не дёргай шею руками.',
        kneeSafe: true,
        alternativeIfPain: ALT_CORE_SOFT,
      }),
      exercise('byut-c1-thu-high-plank', 'Планка на высокой опоре', 3, {
        duration: '20 сек',
        technique: 'Ладони на столе или подоконнике, живот подтянут, тело ровное.',
        kneeSafe: true,
        alternativeIfPain: 'Увеличь высоту опоры или сократи удержание до 10 секунд.',
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle1Friday() {
  return createWorkoutDay({
    id: 'byut-c1-fri',
    dayOfWeek: 4,
    title: 'Полный контракт',
    type: 'workout',
    focus: 'Мягкая общая работа всего тела без ударной нагрузки.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Сегодня без жалости. Но с техникой.',
    notes: [
      'Следи за спокойным темпом и не торопись между упражнениями.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c1-fri-chair-stand', 'Сесть-встать со стула', 3, {
        reps: '8',
        technique: 'Таз уходит назад, вставай через пятки и не складывай колени внутрь.',
        kneeSafe: true,
        alternativeIfPain: ALT_HIGHER_CHAIR,
      }),
      exercise('byut-c1-fri-wall-pushups', 'Отжимания от стены', 3, {
        reps: '10',
        technique: 'Корпус прямой, плечи опущены, ладони чуть шире плеч.',
        kneeSafe: true,
        alternativeIfPain: 'Подойди ближе к стене или используй более высокую опору.',
      }),
      exercise('byut-c1-fri-bridge', 'Ягодичный мост', 3, {
        reps: '12',
        technique: 'Поднимай таз плавно и не проваливайся в пояснице.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c1-fri-kickback', 'Отведение ноги назад стоя', 3, {
        reps: '10 на каждую ногу',
        technique: 'Держись за стену, корпус ровный, движение медленное и короткое.',
        kneeSafe: true,
        alternativeIfPain: 'Уменьши амплитуду или делай движение лёжа на животе поочерёдно.',
      }),
      exercise('byut-c1-fri-dead-bug', 'Мёртвый жук', 2, {
        reps: '8 на сторону',
        technique: 'Поясница прижата, движения рук и ног медленные и подконтрольные.',
        kneeSafe: true,
        alternativeIfPain: 'Оставь только движение рук или ног.',
      }),
      exercise('byut-c1-fri-walk', 'Ходьба на месте', 1, {
        duration: '4 мин',
        technique: 'Ровный темп, дыхание через нос, шаг мягкий.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle1Saturday() {
  return createWorkoutDay({
    id: 'byut-c1-sat',
    dayOfWeek: 5,
    title: 'Долгая тропа',
    type: 'light',
    focus: 'Общая подвижность и спокойный расход энергии без перегруза.',
    warmup: BYUT_WALK_WARMUP,
    restBetweenSets: 'Свободный темп',
    characterLine: 'Прогулка тоже считается. Только не ври мне, что прошла.',
    notes: [
      'Разговорный темп важнее скорости.',
      'Если устала, разбей активность на 3 отрезка по 8-10 минут.',
    ],
    exercises: [
      exercise('byut-c1-sat-walk', 'Ходьба', 1, {
        duration: '20-30 мин',
        technique: 'Иди в темпе, в котором можешь спокойно говорить без одышки.',
        kneeSafe: true,
        alternativeIfPain: 'Сделай 3 отрезка по 8-10 минут дома или во дворе.',
      }),
    ],
    cooldown: BYUT_LIGHT_COOLDOWN,
  })
}

function createCycle1Sunday() {
  return createWorkoutDay({
    id: 'byut-c1-sun',
    dayOfWeek: 6,
    title: 'Тишина гильдии',
    type: 'rest',
    focus: 'Полное восстановление, спокойный ритм и отсутствие обязательной нагрузки.',
    warmup: [],
    restBetweenSets: 'Не требуется',
    characterLine: 'Сегодня восстанавливаешься. Завтра снова в строй.',
    notes: [
      'Разрешены лёгкая прогулка, короткая растяжка и обычная бытовая активность.',
      'Если ноги тяжёлые, дай коленям больше отдыха и не добирай объём задним числом.',
    ],
    exercises: [],
    cooldown: [],
  })
}

function buildCycle1Days(cycleWeek: number): DetailedWorkoutDay[] {
  const monday = createCycle1Monday()
  const tuesday = createCycle1Tuesday()
  const wednesday = createCycle1Wednesday()
  const thursday = createCycle1Thursday()
  const friday = createCycle1Friday()
  const saturday = createCycle1Saturday()
  const sunday = createCycle1Sunday()

  if (cycleWeek >= 2) {
    patchExercise(monday, 'byut-c1-mon-chair-stand', { reps: '10' })
    patchExercise(monday, 'byut-c1-mon-bridge', { reps: '14' })
    patchExercise(monday, 'byut-c1-mon-side-leg', { reps: '14 на каждую ногу' })
    patchExercise(monday, 'byut-c1-mon-calf', { reps: '17' })
    patchExercise(monday, 'byut-c1-mon-knee-extension', { reps: '14 на каждую ногу' })
    patchExercise(monday, 'byut-c1-mon-walk', { duration: '6 мин' })

    patchExercise(tuesday, 'byut-c1-tue-wall-pushups', { reps: '12' })
    patchExercise(tuesday, 'byut-c1-tue-elbow-row', { reps: '14' })
    patchExercise(tuesday, 'byut-c1-tue-lateral-raise', { reps: '14' })
    patchExercise(tuesday, 'byut-c1-tue-dead-bug', { reps: '10 на сторону' })
    patchExercise(tuesday, 'byut-c1-tue-wall-plank', { duration: '25 сек' })
    patchExercise(tuesday, 'byut-c1-tue-crunches', { reps: '14' })

    patchExercise(wednesday, 'byut-c1-wed-walk', { duration: '18-25 мин' })

    patchExercise(thursday, 'byut-c1-thu-arm-walk', { duration: '50 сек' })
    patchExercise(thursday, 'byut-c1-thu-side-steps', { duration: '35 сек' })
    patchExercise(thursday, 'byut-c1-thu-low-knees', { duration: '35 сек' })
    patchExercise(thursday, 'byut-c1-thu-bridge', { reps: '14' })
    patchExercise(thursday, 'byut-c1-thu-crunches', { reps: '14' })
    patchExercise(thursday, 'byut-c1-thu-high-plank', { duration: '25 сек' })

    patchExercise(friday, 'byut-c1-fri-chair-stand', { reps: '10' })
    patchExercise(friday, 'byut-c1-fri-wall-pushups', { reps: '12' })
    patchExercise(friday, 'byut-c1-fri-bridge', { reps: '14' })
    patchExercise(friday, 'byut-c1-fri-kickback', { reps: '12 на каждую ногу' })
    patchExercise(friday, 'byut-c1-fri-dead-bug', { reps: '10 на сторону' })
    patchExercise(friday, 'byut-c1-fri-walk', { duration: '5 мин' })

    patchExercise(saturday, 'byut-c1-sat-walk', { duration: '25-30 мин' })
  }

  if (cycleWeek >= 3) {
    patchExercise(monday, 'byut-c1-mon-chair-stand', { sets: 4 })
    patchExercise(tuesday, 'byut-c1-tue-wall-pushups', { sets: 4 })
    patchExercise(wednesday, 'byut-c1-wed-torso-rotation', { sets: 3 })
    patchExercise(thursday, 'byut-c1-thu-bridge', { sets: 4 })
    patchExercise(friday, 'byut-c1-fri-chair-stand', { sets: 4 })
    patchExercise(saturday, 'byut-c1-sat-walk', { sets: 2, duration: '12-15 мин' })

    appendNote(monday, 'Неделя 3: добавлен четвёртый подход в ключевом упражнении дня.')
    appendNote(tuesday, 'Неделя 3: добавлен четвёртый подход в опорном упражнении верха.')
    appendNote(wednesday, 'Неделя 3: добавлен дополнительный блок мягкой мобильности.')
    appendNote(thursday, 'Неделя 3: ключевое упражнение кора выполняется с дополнительным подходом.')
    appendNote(friday, 'Неделя 3: ключевое упражнение полного тела усилено дополнительным подходом.')
    appendNote(saturday, 'Неделя 3: прогулку можно разбить на два равных отрезка.')
  }

  if (cycleWeek >= 4) {
    patchExercise(monday, 'byut-c1-mon-walk', { duration: '8 мин' })
    patchExercise(wednesday, 'byut-c1-wed-walk', { duration: '22-28 мин' })
    patchExercise(thursday, 'byut-c1-thu-arm-walk', { duration: '55 сек' })
    patchExercise(thursday, 'byut-c1-thu-side-steps', { duration: '40 сек' })
    patchExercise(thursday, 'byut-c1-thu-low-knees', { duration: '40 сек' })
    patchExercise(friday, 'byut-c1-fri-walk', { duration: '6 мин' })
    patchExercise(saturday, 'byut-c1-sat-walk', { sets: 2, duration: '14-16 мин' })

    appendNote(monday, 'Неделя 4: кардио-часть увеличена на 2-3 минуты. Если колени реагируют плохо, оставь объём недели 3.')
    appendNote(wednesday, 'Неделя 4: прогулку увеличивай только если колени остаются спокойными после дня.')
    appendNote(thursday, 'Неделя 4: кардио-отрезки стали длиннее, но темп должен остаться ровным.')
    appendNote(friday, 'Неделя 4: финальная ходьба длиннее, но без ускорения и без ударной нагрузки.')
    appendNote(saturday, 'Неделя 4: суммарный объём прогулки вырос, но его всё ещё можно разбить на два блока.')
  }

  return [monday, tuesday, wednesday, thursday, friday, saturday, sunday]
}

function createCycle2Monday() {
  return createWorkoutDay({
    id: 'byut-c2-mon',
    dayOfWeek: 0,
    title: 'Рейд по грани',
    type: 'workout',
    focus: 'Больше объёма для ног и ягодиц без прыжков и жёсткой нагрузки на колени.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '50-60 секунд',
    characterLine: 'Тише едешь — глубже дышишь. Но работу добей.',
    notes: [
      'Во всех медленных движениях держи контроль и не ускоряйся в нижней точке.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c2-mon-chair-slow', 'Сесть-встать со стула медленно', 4, {
        reps: '10',
        technique: 'Опускайся на 2-3 счёта, вставай через пятки и держи колени стабильными.',
        kneeSafe: true,
        alternativeIfPain: ALT_HIGHER_CHAIR,
      }),
      exercise('byut-c2-mon-bridge-pause', 'Ягодичный мост с паузой 2 секунды', 4, {
        reps: '15',
        technique: 'Наверху зафиксируйся на 2 секунды и только потом плавно опускай таз.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c2-mon-side-steps', 'Шаги в сторону в очень неглубоком полуприседе', 3, {
        reps: '10 в каждую сторону',
        technique: 'Полуприсед минимальный, таз чуть назад, шаг короткий и контролируемый.',
        kneeSafe: true,
        alternativeIfPain: ALT_SIDE_STEPS,
      }),
      exercise('byut-c2-mon-calf', 'Подъём на носки', 4, {
        reps: '18',
        technique: 'Поднимайся выше, но не раскачивай корпус и не падай вниз.',
        kneeSafe: true,
        alternativeIfPain: 'Выполняй подъёмы сидя на стуле.',
      }),
      exercise('byut-c2-mon-knee-extension', 'Разгибание колена сидя', 3, {
        reps: '15 на каждую ногу',
        technique: 'Полное выпрямление только в комфортной амплитуде, движение медленное.',
        kneeSafe: true,
        alternativeIfPain: ALT_SMALL_RANGE,
      }),
      exercise('byut-c2-mon-walk', 'Ходьба на месте', 1, {
        duration: '6-8 мин',
        technique: 'Спокойный, но собранный темп. Руки можно подключить в ритм шага.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle2Tuesday() {
  return createWorkoutDay({
    id: 'byut-c2-tue',
    dayOfWeek: 1,
    title: 'Рука гильдии',
    type: 'workout',
    focus: 'Выносливость верха тела и более уверенная стабилизация корпуса.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Сила растёт тихо. Просто не сорвись с ритма.',
    notes: [
      'Если стойка утомляет колени, делай тяги и подъёмы рук сидя.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c2-tue-incline-pushups', 'Отжимания от высокой опоры', 3, {
        reps: '8-10',
        technique: 'Чем выше опора, тем мягче движение. Корпус держи прямым и не провисай.',
        kneeSafe: true,
        alternativeIfPain: 'Подними опору ещё выше или вернись к стене.',
      }),
      exercise('byut-c2-tue-elbow-row', 'Тяга локтей назад без веса', 3, {
        reps: '15',
        technique: 'Своди лопатки, не зажимай шею и не выгибай поясницу.',
        kneeSafe: true,
        alternativeIfPain: ALT_UPPER_SITTING,
      }),
      exercise('byut-c2-tue-lateral-raise', 'Подъёмы рук в стороны', 3, {
        reps: '15',
        technique: 'Руки идут до линии плеч, локоть остаётся мягким, шея расслаблена.',
        kneeSafe: true,
        alternativeIfPain: 'Поднимай руки поочерёдно или не до полной высоты.',
      }),
      exercise('byut-c2-tue-dead-bug', 'Мёртвый жук', 3, {
        reps: '10 на сторону',
        technique: 'Держи поясницу прижатой и удлиняй движение только пока сохраняется контроль.',
        kneeSafe: true,
        alternativeIfPain: 'Оставь только движение рук или ног.',
      }),
      exercise('byut-c2-tue-high-plank', 'Планка на высокой опоре', 3, {
        duration: '25 сек',
        technique: 'Опора на столе или подоконнике, живот подтянут, таз не провисает.',
        kneeSafe: true,
        alternativeIfPain: 'Увеличь высоту опоры или сократи время до 15 секунд.',
      }),
      exercise('byut-c2-tue-crunches', 'Скручивания', 3, {
        reps: '15',
        technique: 'Короткий подконтрольный подъем, без рывка и без тяги за голову.',
        kneeSafe: true,
        alternativeIfPain: ALT_CORE_SOFT,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle2Wednesday() {
  return createWorkoutDay({
    id: 'byut-c2-wed',
    dayOfWeek: 2,
    title: 'Передышка на дороге',
    type: 'recovery',
    focus: 'Шаг, мобильность таза и голеностопа, лёгкая разгрузка после роста объёма.',
    warmup: BYUT_RECOVERY_WARMUP,
    restBetweenSets: 'По самочувствию',
    characterLine: 'Восстановилась — значит завтра дашь больше.',
    notes: [
      'Мобильность не делай резко: цель размять, а не растянуть через силу.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c2-wed-walk', 'Ходьба', 1, {
        duration: '20-30 мин',
        technique: 'Ровный разговорный темп, шаг мягкий и одинаковый по длине.',
        kneeSafe: true,
        alternativeIfPain: 'Разбей ходьбу на 2-3 коротких блока по 8-10 минут.',
      }),
      exercise('byut-c2-wed-hip-mobility', 'Мобильность таза и голеностопа', 1, {
        duration: '6-8 мин',
        technique: 'Круги тазом, мягкие переносы веса и работа стоп без боли и рывков.',
        kneeSafe: true,
        alternativeIfPain: 'Уменьши амплитуду и сядь на стул для части движений.',
      }),
      exercise('byut-c2-wed-stretch', 'Лёгкая растяжка', 1, {
        duration: '5 мин',
        technique: 'Тяни мышцы до ощущения натяжения, но не до боли.',
        kneeSafe: true,
        alternativeIfPain: 'Сократи удержание до 10-15 секунд на позицию.',
      }),
    ],
    cooldown: BYUT_LIGHT_COOLDOWN,
  })
}

function createCycle2Thursday() {
  return createWorkoutDay({
    id: 'byut-c2-thu',
    dayOfWeek: 3,
    title: 'Скрытый темп',
    type: 'workout',
    focus: 'Более длинная кардио-работа без прыжков и устойчивый темп кора.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '60-75 секунд между раундами',
    characterLine: 'Темп держи ровный. Паника только мешает.',
    notes: [
      'Выполни 4 ровных раунда. Лучше одинаково, чем резко и с развалом техники.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c2-thu-fast-walk', 'Ходьба на месте быстро', 4, {
        duration: '50 сек',
        technique: 'Ускоряй только шаг и работу рук, но не превращай движение в бег.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
      exercise('byut-c2-thu-side-steps', 'Шаг в сторону с движением руками', 4, {
        duration: '40 сек',
        technique: 'Шаг короткий, руки двигаются свободно, колени смотрят вперёд.',
        kneeSafe: true,
        alternativeIfPain: ALT_SIDE_STEPS,
      }),
      exercise('byut-c2-thu-knees', 'Подъём колен поочерёдно', 4, {
        duration: '40 сек',
        technique: 'Подъём низкий, корпус прямой, живот слегка подтянут.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
      exercise('byut-c2-thu-bridge', 'Ягодичный мост', 4, {
        reps: '15',
        technique: 'Плавный подъём таза с короткой фиксацией наверху.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c2-thu-crunches', 'Скручивания', 4, {
        reps: '15',
        technique: 'Поднимай плечи коротко и контролируй опускание.',
        kneeSafe: true,
        alternativeIfPain: ALT_CORE_SOFT,
      }),
      exercise('byut-c2-thu-high-plank', 'Планка на высокой опоре', 4, {
        duration: '25 сек',
        technique: 'Держи длинную линию тела, не поднимай таз слишком высоко.',
        kneeSafe: true,
        alternativeIfPain: 'Сократи удержание или используй более высокую опору.',
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle2Friday() {
  return createWorkoutDay({
    id: 'byut-c2-fri',
    dayOfWeek: 4,
    title: 'Общий добытый трофей',
    type: 'workout',
    focus: 'Контроль всего тела и плавное повышение общей выносливости.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Полное тело любит дисциплину, а не героизм.',
    notes: [
      'Работай устойчиво: лучше ровный день, чем один резкий всплеск и два провала.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c2-fri-chair-stand', 'Сесть-встать со стула', 3, {
        reps: '10-12',
        technique: 'Таз назад, грудная клетка раскрыта, вставай через пятки.',
        kneeSafe: true,
        alternativeIfPain: ALT_HIGHER_CHAIR,
      }),
      exercise('byut-c2-fri-incline-pushups', 'Отжимания от высокой опоры', 3, {
        reps: '10',
        technique: 'Корпус прямой, локти направлены назад и чуть в стороны.',
        kneeSafe: true,
        alternativeIfPain: 'Подними опору выше или вернись к стене.',
      }),
      exercise('byut-c2-fri-bridge', 'Ягодичный мост', 3, {
        reps: '15',
        technique: 'Плавный подъём и короткое сжатие ягодиц в верхней точке.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c2-fri-side-leg', 'Отведение ноги в сторону', 3, {
        reps: '15',
        technique: 'Корпус ровный, движение в сторону короткое и подконтрольное.',
        kneeSafe: true,
        alternativeIfPain: 'Выполняй лежа на боку или с меньшей амплитудой.',
      }),
      exercise('byut-c2-fri-knee-extension', 'Разгибание колена сидя', 3, {
        reps: '12',
        technique: 'Выпрямляй ногу только до комфортной высоты, без рывков и удара вниз.',
        kneeSafe: true,
        alternativeIfPain: ALT_SMALL_RANGE,
      }),
      exercise('byut-c2-fri-walk', 'Ходьба на месте', 1, {
        duration: '6 мин',
        technique: 'Ровный шаг с мягкой стопой, руки можно подключить для ритма.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle2Saturday() {
  return createWorkoutDay({
    id: 'byut-c2-sat',
    dayOfWeek: 5,
    title: 'Тропа разбойника',
    type: 'light',
    focus: 'Длительная спокойная активность и расход энергии без перегруза.',
    warmup: BYUT_WALK_WARMUP,
    restBetweenSets: 'Свободный темп',
    characterLine: 'Длинный путь жжёт калории лучше пустого пафоса.',
    notes: [
      'Альтернатива на случай усталости: 20 минут ходьбы и 10 минут мягкой растяжки.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c2-sat-walk', 'Ходьба', 1, {
        duration: '30-35 мин',
        technique: 'Иди в ровном темпе, не ускоряйся на подъёме и не удлиняй шаг через силу.',
        kneeSafe: true,
        alternativeIfPain: 'Сделай 20 минут ходьбы и 10 минут мягкой растяжки дома.',
      }),
    ],
    cooldown: BYUT_LIGHT_COOLDOWN,
  })
}

function createCycle2Sunday() {
  return createWorkoutDay({
    id: 'byut-c2-sun',
    dayOfWeek: 6,
    title: 'Тихая комната',
    type: 'rest',
    focus: 'Полное восстановление перед следующим блоком программы.',
    warmup: [],
    restBetweenSets: 'Не требуется',
    characterLine: 'Сегодня молчишь, ешь и восстанавливаешься.',
    notes: [
      'Никаких попыток «догнать» пропущенное объёмом. Только восстановление и бытовая активность.',
    ],
    exercises: [],
    cooldown: [],
  })
}

function buildCycle2Days(): DetailedWorkoutDay[] {
  return [
    createCycle2Monday(),
    createCycle2Tuesday(),
    createCycle2Wednesday(),
    createCycle2Thursday(),
    createCycle2Friday(),
    createCycle2Saturday(),
    createCycle2Sunday(),
  ]
}

function createCycle3Monday() {
  return createWorkoutDay({
    id: 'byut-c3-mon',
    dayOfWeek: 0,
    title: 'Стальные ноги гильдии',
    type: 'workout',
    focus: 'Закрепление силы ног и ягодиц без перегруза коленных суставов.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '50-60 секунд',
    characterLine: 'Сильные ноги не шумят. Они просто держат тебя.',
    notes: [
      'Если неглубокий присед к стулу даётся тяжело, сразу переходи на высокий стул или сокращай амплитуду.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c3-mon-chair-stand', 'Сесть-встать со стула', 4, {
        reps: '12',
        technique: 'Таз уходит назад, вставай через пятки, колени держи над стопой.',
        kneeSafe: true,
        alternativeIfPain: ALT_HIGHER_CHAIR,
      }),
      exercise('byut-c3-mon-bridge', 'Ягодичный мост', 4, {
        reps: '18',
        technique: 'Поднимай таз плавно, наверху чётко сжимай ягодицы и не проваливай поясницу.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c3-mon-chair-squat-pause', 'Неглубокий присед к стулу с паузой', 3, {
        reps: '8',
        technique: 'Опускайся до касания стула, делай короткую паузу и спокойно вставай.',
        kneeSafe: true,
        alternativeIfPain: ALT_HIGHER_CHAIR,
      }),
      exercise('byut-c3-mon-side-steps', 'Шаги в сторону', 3, {
        reps: '12 в каждую сторону',
        technique: 'Шаги короткие, стопы параллельны, таз остаётся стабильным.',
        kneeSafe: true,
        alternativeIfPain: ALT_SIDE_STEPS,
      }),
      exercise('byut-c3-mon-calf', 'Подъём на носки', 4, {
        reps: '20',
        technique: 'Поднимайся плавно, опускайся медленнее, не качай корпус.',
        kneeSafe: true,
        alternativeIfPain: 'Выполняй подъёмы сидя на стуле.',
      }),
      exercise('byut-c3-mon-walk', 'Ходьба на месте', 1, {
        duration: '8 мин',
        technique: 'Ровный мягкий шаг, дыхание не должно сбиваться в одышку.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle3Tuesday() {
  return createWorkoutDay({
    id: 'byut-c3-tue',
    dayOfWeek: 1,
    title: 'Клинок без срыва',
    type: 'workout',
    focus: 'Стабильная сила верха и кора без перегруза и потери техники.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Спокойная техника бьёт громкий хаос.',
    notes: [
      'В последнем цикле главное — качество повторов, а не рывок в количестве.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c3-tue-incline-pushups', 'Отжимания от высокой опоры', 4, {
        reps: '8-12',
        technique: 'Выбери такую высоту, чтобы повторения шли ровно и без провала в корпусе.',
        kneeSafe: true,
        alternativeIfPain: 'Подними опору выше или сократи диапазон до 6-8 повторений.',
      }),
      exercise('byut-c3-tue-lateral-raise', 'Подъёмы рук в стороны', 3, {
        reps: '15-18',
        technique: 'Поднимай руки плавно, локоть мягкий, плечи не тянутся к ушам.',
        kneeSafe: true,
        alternativeIfPain: 'Делай движение по одной руке или не выше груди.',
      }),
      exercise('byut-c3-tue-elbow-row-pause', 'Тяга локтей назад с паузой', 3, {
        reps: '15',
        technique: 'В конце движения задержись на секунду и только потом отпускай лопатки.',
        kneeSafe: true,
        alternativeIfPain: ALT_UPPER_SITTING,
      }),
      exercise('byut-c3-tue-dead-bug', 'Мёртвый жук', 3, {
        reps: '12 на сторону',
        technique: 'Держи поясницу прижатой и удлиняй конечности только в контроле.',
        kneeSafe: true,
        alternativeIfPain: 'Оставь только движение рук или ног.',
      }),
      exercise('byut-c3-tue-support-plank', 'Планка на опоре', 3, {
        duration: '30 сек',
        technique: 'Ладони на устойчивой опоре, живот подтянут, шея длинная.',
        kneeSafe: true,
        alternativeIfPain: 'Сократи удержание до 15-20 секунд или возьми опору выше.',
      }),
      exercise('byut-c3-tue-crunches', 'Скручивания', 3, {
        reps: '18',
        technique: 'Поднимай плечи плавно, выдыхай в верхней точке и не тяни шею.',
        kneeSafe: true,
        alternativeIfPain: ALT_CORE_SOFT,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle3Wednesday() {
  return createWorkoutDay({
    id: 'byut-c3-wed',
    dayOfWeek: 2,
    title: 'Шаг без паники',
    type: 'recovery',
    focus: 'Закрепление привычки ходить, мягкая растяжка и спокойное дыхание.',
    warmup: BYUT_RECOVERY_WARMUP,
    restBetweenSets: 'По самочувствию',
    characterLine: 'Идёшь спокойно — доходишь дальше.',
    notes: [
      'Это не «пустой» день: он нужен, чтобы держать объём без отката по коленям.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c3-wed-walk', 'Ходьба', 1, {
        duration: '25-35 мин',
        technique: 'Разговорный темп, шаг ровный, корпус слегка собран, плечи свободны.',
        kneeSafe: true,
        alternativeIfPain: 'Раздели на 2 части в течение дня.',
      }),
      exercise('byut-c3-wed-stretch', 'Растяжка', 1, {
        duration: '5-8 мин',
        technique: 'Тянись мягко, удерживая каждую позицию без рывка и боли.',
        kneeSafe: true,
        alternativeIfPain: 'Сократи время растяжки и оставь только самые комфортные позиции.',
      }),
      exercise('byut-c3-wed-breathing', 'Дыхание', 1, {
        reps: '5 циклов',
        technique: 'Вдох в низ живота, длинный спокойный выдох, плечи не поднимаются.',
        kneeSafe: true,
        alternativeIfPain: 'Сядь на стул и укороти дыхательный цикл.',
      }),
    ],
    cooldown: BYUT_LIGHT_COOLDOWN,
  })
}

function createCycle3Thursday() {
  return createWorkoutDay({
    id: 'byut-c3-thu',
    dayOfWeek: 3,
    title: 'Охота без шума',
    type: 'workout',
    focus: 'Выносливость без перегруза: длиннее работа, но всё ещё без прыжков и бега.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '60-75 секунд между раундами',
    characterLine: 'Шум не сжигает жир. Ритм сжигает.',
    notes: [
      'Держи 4 раунда. На финальной неделе цикла можно дойти до 5, если колени спокойны.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c3-thu-active-walk', 'Ходьба на месте активно', 4, {
        duration: '1 мин',
        technique: 'Активно работай руками и шагом, но не срывай движение в бег.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
      exercise('byut-c3-thu-side-steps', 'Шаг вправо-влево', 4, {
        duration: '45 сек',
        technique: 'Шаг короткий, стопа мягко касается пола, колени смотрят вперёд.',
        kneeSafe: true,
        alternativeIfPain: ALT_SIDE_STEPS,
      }),
      exercise('byut-c3-thu-knees', 'Подъём колен поочерёдно', 4, {
        duration: '45 сек',
        technique: 'Поднимай колено невысоко и держи корпус стабильным.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
      exercise('byut-c3-thu-bridge', 'Ягодичный мост', 4, {
        reps: '18',
        technique: 'Подъём таза плавный, наверху выдох и мягкое сжатие ягодиц.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c3-thu-crunches', 'Скручивания', 4, {
        reps: '18',
        technique: 'Поднимай плечи коротко и не заваливай голову вперёд.',
        kneeSafe: true,
        alternativeIfPain: ALT_CORE_SOFT,
      }),
      exercise('byut-c3-thu-support-plank', 'Планка на опоре', 4, {
        duration: '30 сек',
        technique: 'Тело держится одной линией, ладони давят в устойчивую опору.',
        kneeSafe: true,
        alternativeIfPain: 'Сократи удержание или используй более высокую опору.',
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle3Friday() {
  return createWorkoutDay({
    id: 'byut-c3-fri',
    dayOfWeek: 4,
    title: 'Контракт до конца',
    type: 'workout',
    focus: 'Итоговая ровная работа всего тела без срыва в ударную нагрузку.',
    warmup: BYUT_COMMON_WARMUP,
    restBetweenSets: '45-60 секунд',
    characterLine: 'Контракт закрывают не криком, а повтором за повтором.',
    notes: [
      'В конце цикла не пытайся ускоряться: техника остаётся важнее темпа.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c3-fri-chair-stand', 'Сесть-встать со стула', 4, {
        reps: '10',
        technique: 'Плавный спуск, вставай через пятки и держи колени в линии стоп.',
        kneeSafe: true,
        alternativeIfPain: ALT_HIGHER_CHAIR,
      }),
      exercise('byut-c3-fri-incline-pushups', 'Отжимания от опоры', 3, {
        reps: '10-12',
        technique: 'Корпус прямой, локти идут назад, движение без провала в пояснице.',
        kneeSafe: true,
        alternativeIfPain: 'Увеличь высоту опоры или сократи диапазон до комфортного.',
      }),
      exercise('byut-c3-fri-bridge', 'Ягодичный мост', 4, {
        reps: '15',
        technique: 'Поднимай таз плавно и удерживай верхнюю точку на короткий счёт.',
        kneeSafe: true,
        alternativeIfPain: ALT_BRIDGE_SOFT,
      }),
      exercise('byut-c3-fri-kickback', 'Отведение ноги назад', 3, {
        reps: '15',
        technique: 'Опора у стены, движение короткое, корпус не раскачивается.',
        kneeSafe: true,
        alternativeIfPain: 'Уменьши амплитуду и выполняй движение медленнее.',
      }),
      exercise('byut-c3-fri-knee-extension', 'Разгибание колена сидя', 3, {
        reps: '15',
        technique: 'Выпрямляй ногу без щелчка в колене и возвращай под контролем.',
        kneeSafe: true,
        alternativeIfPain: ALT_SMALL_RANGE,
      }),
      exercise('byut-c3-fri-walk', 'Ходьба на месте', 1, {
        duration: '8 мин',
        technique: 'Ровный шаг с мягкой постановкой стопы и свободной работой рук.',
        kneeSafe: true,
        alternativeIfPain: ALT_GENTLE_CARDIO,
      }),
    ],
    cooldown: BYUT_COMMON_COOLDOWN,
  })
}

function createCycle3Saturday() {
  return createWorkoutDay({
    id: 'byut-c3-sat',
    dayOfWeek: 5,
    title: 'Дорога добычи',
    type: 'light',
    focus: 'Длинная спокойная активность как основа устойчивого дефицита без перегруза.',
    warmup: BYUT_WALK_WARMUP,
    restBetweenSets: 'Свободный темп',
    characterLine: 'Длинная дорога работает лучше, чем резкий рывок на злости.',
    notes: [
      'Ходьбу можно разбить на 2 части в течение дня.',
      KNEE_WARNING_NOTE,
    ],
    exercises: [
      exercise('byut-c3-sat-walk', 'Ходьба', 1, {
        duration: '35-45 мин',
        technique: 'Держи спокойный устойчивый темп и не старайся добрать скорость за счёт длины шага.',
        kneeSafe: true,
        alternativeIfPain: 'Раздели активность на 2 части в течение дня.',
      }),
    ],
    cooldown: BYUT_LIGHT_COOLDOWN,
  })
}

function createCycle3Sunday() {
  return createWorkoutDay({
    id: 'byut-c3-sun',
    dayOfWeek: 6,
    title: 'Покой в таверне',
    type: 'rest',
    focus: 'Восстановление перед следующим витком работы без попытки добить себя объёмом.',
    warmup: [],
    restBetweenSets: 'Не требуется',
    characterLine: 'Сегодня тишина. Восстановись так же честно, как тренировалась.',
    notes: [
      'Разрешены лёгкая прогулка, короткая растяжка и спокойная бытовая активность.',
    ],
    exercises: [],
    cooldown: [],
  })
}

function buildCycle3Days(cycleWeek: number): DetailedWorkoutDay[] {
  const monday = createCycle3Monday()
  const tuesday = createCycle3Tuesday()
  const wednesday = createCycle3Wednesday()
  const thursday = createCycle3Thursday()
  const friday = createCycle3Friday()
  const saturday = createCycle3Saturday()
  const sunday = createCycle3Sunday()

  if (cycleWeek >= 4) {
    patchExercise(thursday, 'byut-c3-thu-active-walk', { sets: 5 })
    patchExercise(thursday, 'byut-c3-thu-side-steps', { sets: 5 })
    patchExercise(thursday, 'byut-c3-thu-knees', { sets: 5 })
    patchExercise(thursday, 'byut-c3-thu-bridge', { sets: 5 })
    patchExercise(thursday, 'byut-c3-thu-crunches', { sets: 5 })
    patchExercise(thursday, 'byut-c3-thu-support-plank', { sets: 5 })
    patchExercise(saturday, 'byut-c3-sat-walk', { duration: '40-45 мин' })

    appendNote(thursday, 'Финальная неделя цикла: допустим пятый раунд, только если колени остаются спокойными.')
    appendNote(saturday, 'Финальная неделя цикла: держи верхнюю границу прогулки только при хорошем восстановлении.')
  }

  return [monday, tuesday, wednesday, thursday, friday, saturday, sunday]
}

function buildByutWeek(week: number): DetailedWeekProgram {
  if (week <= 4) {
    return buildWeek(week, 1, buildCycle1Days(week))
  }

  if (week <= 8) {
    return buildWeek(week, 2, buildCycle2Days())
  }

  return buildWeek(week, 3, buildCycle3Days(week - 8))
}

function validateByutProgram(program: DetailedWeekProgram[]) {
  for (const week of program) {
    for (const day of week.days) {
      for (const entry of day.exercises) {
        for (const guard of BYUT_DISALLOWED_PATTERNS) {
          if (guard.pattern.test(entry.name)) {
            throw new Error(`В программе Бьют найдено запрещённое упражнение (${guard.label}): ${entry.name}`)
          }
        }
      }
    }
  }
}

export const BYUT_PROGRAM: DetailedWeekProgram[] = Array.from({ length: 12 }, (_, index) => buildByutWeek(index + 1))

validateByutProgram(BYUT_PROGRAM)

export function getWorkoutForDay(startDate: string, today: string): WorkoutDay | null {
  return getRecurringWorkoutForDay(BYUT_PROGRAM, startDate, today)
}

export function getByutProgramContext(startDate: string, today: string) {
  return getRecurringWorkoutContext(BYUT_PROGRAM, startDate, today)
}
