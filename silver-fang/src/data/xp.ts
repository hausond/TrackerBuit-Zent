export const XP_EXERCISE = 15
export const XP_WORKOUT_COMPLETE = 50
export const XP_MEAL = 8
export const XP_ALL_MEALS_BONUS = 12
export const XP_ALL_DONE_BONUS = 40

export function getMealsXP(mealsCompleted: number) {
  const base = mealsCompleted * XP_MEAL
  const bonus = mealsCompleted === 4 ? XP_ALL_MEALS_BONUS : 0
  return base + bonus
}
