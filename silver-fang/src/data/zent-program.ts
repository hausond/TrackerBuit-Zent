import { Exercise, WorkoutDay, WeekProgram } from './byut-program'

const CYCLE1_MONDAY: WorkoutDay = {
  dayOfWeek: 0,
  dndName: 'Путь в тысячу ли',
  type: 'workout',
  exercises: [
    { id: 'z_c1_m0', name: 'Ходьба на месте', sets: 1, duration: '5 мин', rest: '—', description: 'Разминка. Медленная ходьба, поднимай колени невысоко.' },
    { id: 'z_c1_m1', name: 'Приседания у стены', sets: 3, reps: '12', rest: '60 сек', description: 'Спина к стене, медленно опускайся. Снимает нагрузку с коленей.' },
    { id: 'z_c1_m2', name: 'Шаги в сторону', sets: 3, reps: '15 каждая нога', rest: '45 сек', description: 'Шаги вправо и влево. Медленно, с контролем.' },
    { id: 'z_c1_m3', name: 'Подъёмы на носки стоя', sets: 3, reps: '20', rest: '30 сек', description: 'Держись за стену. Медленный подъём и опускание.' },
    { id: 'z_c1_m4', name: 'Растяжка ног', sets: 1, duration: '5 мин', rest: '—', description: 'Заминка. Тяни мышцы бёдер и икр без рывков.' },
  ],
}

const CYCLE1_TUESDAY: WorkoutDay = {
  dayOfWeek: 1,
  dndName: 'Кулак монаха',
  type: 'workout',
  exercises: [
    { id: 'z_c1_t1', name: 'Отжимания от стены', sets: 3, reps: '15', rest: '45 сек', description: 'Стоя перед стеной, руки на уровне груди. Отжимайся от стены.' },
    { id: 'z_c1_t2', name: 'Разведение рук стоя (изометрия)', sets: 3, duration: '20 сек', rest: '30 сек', description: 'Руки в стороны, напрягай плечи как будто давишь на невидимые стены.' },
    { id: 'z_c1_t3', name: 'Повороты корпуса стоя', sets: 3, reps: '20 каждая сторона', rest: '30 сек', description: 'Ноги на ширине плеч, плавно поворачивай корпус.' },
    { id: 'z_c1_t4', name: 'Диафрагмальное дыхание', sets: 3, reps: '10 глубоких вдохов', rest: '—', description: 'Рука на животе — при вдохе живот выпячивается. Медленно вдох 4 сек, выдох 6 сек.' },
  ],
}

const CYCLE1_WEDNESDAY: WorkoutDay = {
  dayOfWeek: 2,
  dndName: 'Медитация и покой',
  type: 'rest',
  exercises: [],
}

const CYCLE1_THURSDAY: WorkoutDay = {
  dayOfWeek: 3,
  dndName: 'Тихий центр',
  type: 'workout',
  exercises: [
    { id: 'z_c1_th1', name: 'Подъём ног лёжа', sets: 3, reps: '12', rest: '45 сек', description: 'Лёжа на спине, поднимай прямые ноги до 45°. Медленно.' },
    { id: 'z_c1_th2', name: 'Мёртвый жук', sets: 3, reps: '10 каждая сторона', rest: '45 сек', description: 'Лёжа, рука и противоположная нога тянутся к полу. Поясница прижата.' },
    { id: 'z_c1_th3', name: 'Планка на локтях', sets: 3, duration: '15 сек', rest: '45 сек', description: 'Упор на предплечья. Не поднимай таз высоко.' },
    { id: 'z_c1_th4', name: 'Скручивания медленные', sets: 3, reps: '12', rest: '30 сек', description: 'Очень медленно вверх и вниз. Контроль важнее скорости.' },
    { id: 'z_c1_th5', name: 'Растяжка поясницы', sets: 1, duration: '5 мин', rest: '—', description: 'Лёжа, колени к груди, покачивайся. Поза ребёнка.' },
  ],
}

const CYCLE1_FRIDAY: WorkoutDay = {
  dayOfWeek: 4,
  dndName: 'Монастырский круг',
  type: 'workout',
  exercises: [
    { id: 'z_c1_f1', name: 'Ходьба на месте', sets: 1, duration: '3 мин', rest: '—', description: 'Разминка. Спокойный темп.' },
    { id: 'z_c1_f2', name: 'Приседания у стены', sets: 3, reps: '12', rest: '60 сек', description: 'Спина к стене, медленно.' },
    { id: 'z_c1_f3', name: 'Отжимания от стены', sets: 3, reps: '15', rest: '45 сек', description: 'От стены, руки на уровне груди.' },
    { id: 'z_c1_f4', name: 'Подъём ног лёжа', sets: 3, reps: '12', rest: '45 сек', description: 'Медленный подъём прямых ног.' },
    { id: 'z_c1_f5', name: 'Повороты корпуса', sets: 3, reps: '15', rest: '30 сек', description: 'Плавно, без рывков.' },
    { id: 'z_c1_f6', name: 'Растяжка', sets: 1, duration: '5 мин', rest: '—', description: 'Заминка. Тяни всё тело.' },
  ],
}

const CYCLE1_SATURDAY: WorkoutDay = {
  dayOfWeek: 5,
  dndName: 'Путь монаха',
  type: 'light',
  exercises: [
    { id: 'z_c1_s1', name: 'Ходьба', sets: 1, duration: '30 мин', rest: '—', description: 'Спокойная прогулка на улице или дома.' },
  ],
}

const CYCLE1_SUNDAY: WorkoutDay = {
  dayOfWeek: 6,
  dndName: 'День тишины',
  type: 'rest',
  exercises: [],
}

// Цикл 2 — приседания без стены, отжимания с колен
const CYCLE2_MONDAY: WorkoutDay = {
  dayOfWeek: 0,
  dndName: 'Путь мастера',
  type: 'workout',
  exercises: [
    { id: 'z_c2_m0', name: 'Ходьба на месте', sets: 1, duration: '5 мин', rest: '—', description: 'Разминка.' },
    { id: 'z_c2_m1', name: 'Приседания', sets: 3, reps: '15', rest: '60 сек', description: 'Уже без стены. Ноги на ширине плеч, спина прямая.' },
    { id: 'z_c2_m2', name: 'Шаги в сторону', sets: 3, reps: '20 каждая нога', rest: '45 сек', description: 'Увеличенный объём.' },
    { id: 'z_c2_m3', name: 'Подъёмы на носки', sets: 3, reps: '25', rest: '30 сек', description: 'Медленно.' },
    { id: 'z_c2_m4', name: 'Растяжка', sets: 1, duration: '5 мин', rest: '—', description: 'Заминка.' },
  ],
}

// Цикл 3 — полные упражнения + лёгкие прыжки
const CYCLE3_MONDAY: WorkoutDay = {
  dayOfWeek: 0,
  dndName: 'Возвращение легенды',
  type: 'workout',
  exercises: [
    { id: 'z_c3_m0', name: 'Ходьба на месте', sets: 1, duration: '5 мин', rest: '—', description: 'Разминка.' },
    { id: 'z_c3_m1', name: 'Приседания полные', sets: 4, reps: '15', rest: '60 сек', description: 'Глубокое приседание, пятки на полу.' },
    { id: 'z_c3_m2', name: 'Шаги в сторону с приседом', sets: 3, reps: '15 каждая', rest: '45 сек', description: 'Шаг в сторону с приседом.' },
    { id: 'z_c3_m3', name: 'Лёгкие прыжки на месте', sets: 3, duration: '20 сек', rest: '60 сек', description: 'Очень лёгкие прыжки, почти ходьба с отрывом от пола.' },
    { id: 'z_c3_m4', name: 'Растяжка', sets: 1, duration: '5 мин', rest: '—', description: 'Заминка.' },
  ],
}

function buildWeek(weekNum: number, cycleNum: number, days: WorkoutDay[]): WeekProgram {
  return { week: weekNum, cycle: cycleNum, days }
}

const week1Days = [CYCLE1_MONDAY, CYCLE1_TUESDAY, CYCLE1_WEDNESDAY, CYCLE1_THURSDAY, CYCLE1_FRIDAY, CYCLE1_SATURDAY, CYCLE1_SUNDAY]
const week5Days = [CYCLE2_MONDAY, CYCLE1_TUESDAY, CYCLE1_WEDNESDAY, CYCLE1_THURSDAY, CYCLE1_FRIDAY, CYCLE1_SATURDAY, CYCLE1_SUNDAY]
const week9Days = [CYCLE3_MONDAY, CYCLE1_TUESDAY, CYCLE1_WEDNESDAY, CYCLE1_THURSDAY, CYCLE1_FRIDAY, CYCLE1_SATURDAY, CYCLE1_SUNDAY]

export const ZENT_PROGRAM: WeekProgram[] = [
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

export function getWorkoutForDayZent(startDate: string, today: string): WorkoutDay | null {
  const start = new Date(startDate)
  const now = new Date(today)
  const diffMs = now.getTime() - start.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))
  const weekIndex = Math.min(Math.floor(diffDays / 7), ZENT_PROGRAM.length - 1)
  const dayOfWeek = now.getDay() === 0 ? 6 : now.getDay() - 1
  const week = ZENT_PROGRAM[weekIndex]
  return week.days.find((d) => d.dayOfWeek === dayOfWeek) ?? null
}
