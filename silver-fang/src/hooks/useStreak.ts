import { useProgressContext } from '../context/ProgressContext'

/** Тонкая обёртка — стейт серии живёт в ProgressContext */
export function useStreak() {
  const { streak, maxStreak, incrementStreak } = useProgressContext()
  return { streak, maxStreak, incrementStreak, loadStreak: async () => {} }
}
