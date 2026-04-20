export interface Exercise {
  id: string
  name: string
  sets: number
  reps?: string
  duration?: string
  rest: string
  description: string
}

export interface WorkoutDay {
  dayOfWeek: number // 0=Пн, 1=Вт, 2=Ср, 3=Чт, 4=Пт, 5=Сб, 6=Вс
  dndName: string
  type: 'workout' | 'rest' | 'light'
  exercises: Exercise[]
}

export interface WeekProgram {
  week: number
  cycle: number
  days: WorkoutDay[]
}

const CYCLE1_MONDAY: WorkoutDay = {
  dayOfWeek: 0,
  dndName: 'Рейд на рассвете',
  type: 'workout',
  exercises: [
    { id: 'b_c1_m1', name: 'Прыжки на месте', sets: 3, duration: '30 сек', rest: '30 сек', description: 'Прыгай на месте с подъёмом рук вверх. Держи ритм.' },
    { id: 'b_c1_m2', name: 'Приседания', sets: 3, reps: '15', rest: '45 сек', description: 'Ноги на ширине плеч, спина прямая, опускайся до параллели с полом.' },
    { id: 'b_c1_m3', name: 'Выпады поочерёдно', sets: 3, reps: '10 каждая нога', rest: '45 сек', description: 'Шаг вперёд, колено не выходит за носок. Поочерёдно каждой ногой.' },
    { id: 'b_c1_m4', name: 'Ягодичный мост', sets: 3, reps: '20', rest: '30 сек', description: 'Лёжа на спине, поднимай таз вверх, сжимая ягодицы в верхней точке.' },
    { id: 'b_c1_m5', name: 'Планка', sets: 3, duration: '20 сек', rest: '30 сек', description: 'Упор на ладони или локти, тело в прямой линии. Не прогибай спину.' },
  ],
}

const CYCLE1_TUESDAY: WorkoutDay = {
  dayOfWeek: 1,
  dndName: 'Удар из тени',
  type: 'workout',
  exercises: [
    { id: 'b_c1_t1', name: 'Отжимания (с колен)', sets: 3, reps: '10', rest: '45 сек', description: 'С колен, тело прямое от колен до головы. Грудь почти касается пола.' },
    { id: 'b_c1_t2', name: 'Обратные отжимания от стула', sets: 3, reps: '12', rest: '45 сек', description: 'Руки на краю стула, ноги вытянуты. Опускайся вниз и поднимайся.' },
    { id: 'b_c1_t3', name: 'Подъёмы рук в стороны', sets: 3, reps: '15', rest: '30 сек', description: 'Стоя, руки с напряжением поднимай в стороны до уровня плеч. Медленно.' },
    { id: 'b_c1_t4', name: 'Планка на локтях', sets: 3, duration: '20 сек', rest: '30 сек', description: 'Упор на предплечья. Тело ровное как доска.' },
    { id: 'b_c1_t5', name: 'Скручивания', sets: 3, reps: '15', rest: '30 сек', description: 'Лёжа на спине, колени согнуты. Поднимай плечи к коленям, не шею.' },
  ],
}

const CYCLE1_WEDNESDAY: WorkoutDay = {
  dayOfWeek: 2,
  dndName: 'Тихий привал',
  type: 'rest',
  exercises: [],
}

const CYCLE1_THURSDAY: WorkoutDay = {
  dayOfWeek: 3,
  dndName: 'Быстрый клинок',
  type: 'workout',
  exercises: [
    { id: 'b_c1_th1', name: 'Бег на месте', sets: 3, duration: '1 мин', rest: '45 сек', description: 'Бег с высоким подъёмом колен на месте. Держи темп.' },
    { id: 'b_c1_th2', name: 'Подъём колен стоя', sets: 3, reps: '20', rest: '30 сек', description: 'Стоя, поочерёдно поднимай колени к животу. Можно держаться за стену.' },
    { id: 'b_c1_th3', name: 'Скручивания', sets: 3, reps: '20', rest: '30 сек', description: 'Лёжа на спине, колени согнуты. Поднимай плечи к коленям.' },
    { id: 'b_c1_th4', name: 'Велосипед', sets: 3, reps: '15 каждая сторона', rest: '30 сек', description: 'Лёжа, локоть к противоположному колену. Медленно, с контролем.' },
    { id: 'b_c1_th5', name: 'Планка', sets: 3, duration: '25 сек', rest: '30 сек', description: 'Упор на ладони. Держи пресс в напряжении.' },
  ],
}

const CYCLE1_FRIDAY: WorkoutDay = {
  dayOfWeek: 4,
  dndName: 'Полный рейд',
  type: 'workout',
  exercises: [
    { id: 'b_c1_f1', name: 'Приседания', sets: 3, reps: '15', rest: '45 сек', description: 'Ноги на ширине плеч, спина прямая.' },
    { id: 'b_c1_f2', name: 'Отжимания (с колен)', sets: 3, reps: '10', rest: '45 сек', description: 'С колен, грудь почти касается пола.' },
    { id: 'b_c1_f3', name: 'Выпады', sets: 3, reps: '10', rest: '45 сек', description: 'Поочерёдно каждой ногой. Спина прямая.' },
    { id: 'b_c1_f4', name: 'Ягодичный мост', sets: 3, reps: '20', rest: '30 сек', description: 'Лёжа на спине, сжимай ягодицы вверху.' },
    { id: 'b_c1_f5', name: 'Скручивания', sets: 3, reps: '15', rest: '30 сек', description: 'Медленно, не тяни шею.' },
    { id: 'b_c1_f6', name: 'Планка', sets: 3, duration: '25 сек', rest: '30 сек', description: 'Финальное удержание. Ты почти дома.' },
  ],
}

const CYCLE1_SATURDAY: WorkoutDay = {
  dayOfWeek: 5,
  dndName: 'Лёгкий обход',
  type: 'light',
  exercises: [
    { id: 'b_c1_s1', name: 'Прогулка', sets: 1, duration: '20 мин', rest: '—', description: 'Спокойная ходьба. Дыши, думай, отдыхай.' },
  ],
}

const CYCLE1_SUNDAY: WorkoutDay = {
  dayOfWeek: 6,
  dndName: 'Полный отдых',
  type: 'rest',
  exercises: [],
}

// Цикл 2 — увеличенная нагрузка +20-30%
const CYCLE2_MONDAY: WorkoutDay = {
  ...CYCLE1_MONDAY,
  dndName: 'Рейд авантюриста',
  exercises: CYCLE1_MONDAY.exercises.map((e) => ({
    ...e,
    reps: e.reps?.replace(/(\d+)/, (m) => String(Math.round(parseInt(m) * 1.25))),
    duration: e.duration?.replace(/(\d+) сек/, (_, n) => `${Math.round(parseInt(n) * 1.25)} сек`),
  })),
}

const CYCLE3_MONDAY: WorkoutDay = {
  dayOfWeek: 0,
  dndName: 'Рейд ветерана',
  type: 'workout',
  exercises: [
    { id: 'b_c3_m1', name: 'Прыжковые приседания', sets: 3, reps: '15', rest: '45 сек', description: 'Присядь и прыгни вверх, вытянув руки. Мягко приземляйся.' },
    { id: 'b_c3_m2', name: 'Берпи', sets: 3, reps: '10', rest: '60 сек', description: 'Присядь, прыжок в планку, отжимание, прыжок вверх.' },
    { id: 'b_c3_m3', name: 'Выпады с прыжком', sets: 3, reps: '10 каждая', rest: '45 сек', description: 'Выпад и прыжок со сменой ноги в воздухе.' },
    { id: 'b_c3_m4', name: 'Ягодичный мост с задержкой', sets: 3, reps: '15', rest: '30 сек', description: 'Подними таз и держи 3 секунды в верхней точке.' },
    { id: 'b_c3_m5', name: 'Планка', sets: 3, duration: '45 сек', rest: '30 сек', description: 'Полная планка. Держи.' },
  ],
}

function buildWeek(weekNum: number, cycleNum: number, days: WorkoutDay[]): WeekProgram {
  return { week: weekNum, cycle: cycleNum, days }
}

const week1Days = [CYCLE1_MONDAY, CYCLE1_TUESDAY, CYCLE1_WEDNESDAY, CYCLE1_THURSDAY, CYCLE1_FRIDAY, CYCLE1_SATURDAY, CYCLE1_SUNDAY]
const week5Days = [CYCLE2_MONDAY, CYCLE1_TUESDAY, CYCLE1_WEDNESDAY, CYCLE1_THURSDAY, CYCLE1_FRIDAY, CYCLE1_SATURDAY, CYCLE1_SUNDAY]
const week9Days = [CYCLE3_MONDAY, CYCLE1_TUESDAY, CYCLE1_WEDNESDAY, CYCLE1_THURSDAY, CYCLE1_FRIDAY, CYCLE1_SATURDAY, CYCLE1_SUNDAY]

export const BYUT_PROGRAM: WeekProgram[] = [
  buildWeek(1, 1, week1Days),
  buildWeek(2, 1, week1Days),
  buildWeek(3, 1, week1Days),
  buildWeek(4, 1, week1Days),
  buildWeek(5, 2, week5Days),
  buildWeek(6, 2, week5Days),
  buildWeek(7, 2, week5Days),
  buildWeek(8, 2, week5Days),
  buildWeek(9, 3, week9Days),
  buildWeek(10, 3, week9Days),
  buildWeek(11, 3, week9Days),
  buildWeek(12, 3, week9Days),
]

export function getWorkoutForDay(startDate: string, today: string): WorkoutDay | null {
  const start = new Date(startDate)
  const now = new Date(today)
  const diffMs = now.getTime() - start.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const weekIndex = Math.min(Math.floor(diffDays / 7), BYUT_PROGRAM.length - 1)
  const dayOfWeek = now.getDay() === 0 ? 6 : now.getDay() - 1 // 0=Пн
  const week = BYUT_PROGRAM[weekIndex]
  return week.days.find((d) => d.dayOfWeek === dayOfWeek) ?? null
}
