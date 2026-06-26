import { useProgressContext } from '../context/ProgressContext'

/** Состояние серии рассчитывается и хранится в ProgressContext. */
export function useStreak() {
  const { streak, maxStreak } = useProgressContext()
  return { streak, maxStreak }
}
