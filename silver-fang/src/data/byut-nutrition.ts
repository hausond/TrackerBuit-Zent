export interface Meal {
  id: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  dndName: string
  realName: string
  ingredients: { item: string; amount: string }[]
  nutrition: { calories: number; protein: number; fat: number; carbs: number }
}

export const BYUT_NUTRITION: Meal[] = [
  {
    id: 'breakfast',
    dndName: 'Рассветная каша разбойника',
    realName: 'овсянка с бананом и мёдом',
    ingredients: [
      { item: 'Овсяные хлопья', amount: '70 г' },
      { item: 'Молоко 1.5%', amount: '200 мл' },
      { item: 'Банан', amount: '100 г' },
      { item: 'Мёд', amount: '10 г' },
    ],
    nutrition: { calories: 380, protein: 12, fat: 7, carbs: 65 },
  },
  {
    id: 'lunch',
    dndName: 'Похлёбка Серебряного Клыка',
    realName: 'куриный суп с овощами',
    ingredients: [
      { item: 'Куриная грудка', amount: '120 г' },
      { item: 'Картофель', amount: '100 г' },
      { item: 'Морковь', amount: '50 г' },
      { item: 'Лук', amount: '30 г' },
      { item: 'Зелень', amount: 'по вкусу' },
    ],
    nutrition: { calories: 320, protein: 28, fat: 5, carbs: 38 },
  },
  {
    id: 'snack',
    dndName: 'Паёк разведчика',
    realName: 'творог с фруктами',
    ingredients: [
      { item: 'Творог 5%', amount: '150 г' },
      { item: 'Яблоко', amount: '120 г' },
    ],
    nutrition: { calories: 200, protein: 18, fat: 5, carbs: 22 },
  },
  {
    id: 'dinner',
    dndName: 'Вечерний трофей',
    realName: 'гречка с куриной котлетой',
    ingredients: [
      { item: 'Гречка варёная', amount: '150 г' },
      { item: 'Куриная котлета на пару', amount: '120 г' },
      { item: 'Огурец свежий', amount: '100 г' },
    ],
    nutrition: { calories: 420, protein: 38, fat: 8, carbs: 48 },
  },
]
