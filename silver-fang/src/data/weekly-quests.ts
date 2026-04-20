import { CharacterId } from './characters'

export interface Quest {
  id: string
  character: CharacterId | 'both'
  name: string
  description: string
  condition: QuestCondition
  xpReward: number
  icon: string
}

export type QuestCondition =
  | { type: 'workouts_streak'; days: number }
  | { type: 'meals_all_days'; days: number }
  | { type: 'no_miss_week' }
  | { type: 'first_workout' }
  | { type: 'workouts_count'; count: number }
  | { type: 'meals_partial'; days: number; outOf: number }
  | { type: 'breakfast_streak'; days: number }
  | { type: 'lunch_streak'; days: number }
  | { type: 'workout_before_10am'; count: number }
  | { type: 'monday_friday_done' }

export interface QuestProgress {
  questId: string
  progress: number
  target: number
  completed: boolean
}

export const QUEST_POOL: Quest[] = [
  // Общие
  {
    id: 'q_7_workouts',
    character: 'both',
    name: 'Семь клинков',
    description: '7 тренировок подряд без пропуска',
    condition: { type: 'workouts_streak', days: 7 },
    xpReward: 150,
    icon: '⚔️',
  },
  {
    id: 'q_meals_7',
    character: 'both',
    name: 'Пустая тарелка',
    description: 'Весь рацион выполнен 7 дней подряд',
    condition: { type: 'meals_all_days', days: 7 },
    xpReward: 150,
    icon: '🍽️',
  },
  {
    id: 'q_iron_will',
    character: 'both',
    name: 'Железная воля',
    description: 'Ни одного пропуска за всю неделю',
    condition: { type: 'no_miss_week' },
    xpReward: 200,
    icon: '🔩',
  },
  {
    id: 'q_first_blood',
    character: 'both',
    name: 'Первая кровь',
    description: 'Выполнить первую тренировку',
    condition: { type: 'first_workout' },
    xpReward: 50,
    icon: '🩸',
  },
  {
    id: 'q_half_way',
    character: 'both',
    name: 'Половина пути',
    description: 'Выполнить 4 тренировки за неделю',
    condition: { type: 'workouts_count', count: 4 },
    xpReward: 100,
    icon: '🗺️',
  },
  {
    id: 'q_loyal_diet',
    character: 'both',
    name: 'Верный рацион',
    description: 'Отметить все приёмы пищи 5 дней из 7',
    condition: { type: 'meals_partial', days: 5, outOf: 7 },
    xpReward: 120,
    icon: '📋',
  },
  // Бьют
  {
    id: 'q_byut_quiet',
    character: 'byut',
    name: 'Тихая поступь',
    description: 'Выполнить 3 тренировки подряд',
    condition: { type: 'workouts_streak', days: 3 },
    xpReward: 75,
    icon: '🌙',
  },
  {
    id: 'q_byut_contract',
    character: 'byut',
    name: 'Контракт выполнен',
    description: 'Выполнить все задания понедельника и пятницы',
    condition: { type: 'monday_friday_done' },
    xpReward: 100,
    icon: '📜',
  },
  {
    id: 'q_byut_breakfast',
    character: 'byut',
    name: 'Разбойничий завтрак',
    description: 'Отметить завтрак 7 дней подряд',
    condition: { type: 'breakfast_streak', days: 7 },
    xpReward: 80,
    icon: '🌅',
  },
  // Зент
  {
    id: 'q_zent_no_miss',
    character: 'zent',
    name: 'Путь без вина',
    description: '7 дней без единого пропуска',
    condition: { type: 'no_miss_week' },
    xpReward: 175,
    icon: '🍵',
  },
  {
    id: 'q_zent_morning',
    character: 'zent',
    name: 'Монашеский час',
    description: 'Выполнить тренировку до 10 утра 3 раза за неделю',
    condition: { type: 'workout_before_10am', count: 3 },
    xpReward: 90,
    icon: '🌄',
  },
  {
    id: 'q_zent_lunch',
    character: 'zent',
    name: 'Суп смирения',
    description: 'Отметить обед 7 дней подряд',
    condition: { type: 'lunch_streak', days: 7 },
    xpReward: 80,
    icon: '🥣',
  },
]

export function getWeeklyQuests(character: CharacterId, weekStart: string): Quest[] {
  const available = QUEST_POOL.filter((q) => q.character === 'both' || q.character === character)
  // Детерминированный выбор 3 квестов на основе недели
  const seed = weekStart.replace(/-/g, '')
  const hash = parseInt(seed, 10) % 1000
  const indices: number[] = []
  for (let i = 0; i < available.length && indices.length < 3; i++) {
    if ((hash + i * 7) % available.length === i % available.length || indices.length < 3) {
      if (!indices.includes(i)) indices.push(i)
    }
  }
  // Возвращаем 3 разных квеста
  const common = available.filter((q) => q.character === 'both').slice(0, 2)
  const character_specific = available.filter((q) => q.character === character).slice(0, 1)
  return [...common, ...character_specific]
}
