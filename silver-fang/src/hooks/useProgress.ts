import { useProgressContext } from '../context/ProgressContext'

/** Тонкая обёртка — весь стейт живёт в ProgressContext */
export function useProgress(_characterId?: any) {
  return useProgressContext()
}
