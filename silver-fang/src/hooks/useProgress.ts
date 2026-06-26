import { useProgressContext } from '../context/ProgressContext'

/** Архитектура проекта держит весь прогресс в ProgressContext. */
export function useProgress() {
  return useProgressContext()
}
