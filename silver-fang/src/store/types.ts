export interface DayProgress {
  date: string
  workoutCompleted: boolean
  workoutCompletedAt?: string | null
  exercisesCompleted: string[]
  mealsCompleted: ('breakfast' | 'lunch' | 'dinner' | 'snack')[]
  xpEarned: number
  allDone: boolean
}

export interface WeeklyQuestState {
  weekStart: string
  quests: QuestProgressEntry[]
}

export interface QuestProgressEntry {
  questId: string
  progress: number
  target: number
  completed: boolean
}

export interface UnlockedAchievement {
  id: string
  date: string
}

export interface AppState {
  character: 'byut' | 'zent' | null
  startDate: string | null
  totalXp: number
  currentLevel: number
  streak: number
  maxStreak: number
  lastActiveDate: string | null
  completedDays: Record<string, DayProgress>
  achievements: string[]
  weeklyQuests: WeeklyQuestState | null
  notifEnabled: boolean
}
