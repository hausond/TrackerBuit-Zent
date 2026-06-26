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
    realName: 'овсянка с бананом, мёдом и орехами',
    ingredients: [
      { item: 'Овсяные хлопья', amount: '80 г' },
      { item: 'Молоко 1.5%', amount: '200 мл' },
      { item: 'Банан', amount: '100 г' },
      { item: 'Мёд', amount: '10 г' },
      { item: 'Грецкие орехи', amount: '10 г' },
    ],
    nutrition: { calories: 440, protein: 14, fat: 13, carbs: 67 },
  },
  {
    id: 'lunch',
    dndName: 'Похлёбка Серебряного Клыка',
    realName: 'куриный суп с овощами и хлебом',
    ingredients: [
      { item: 'Куриная грудка', amount: '150 г' },
      { item: 'Картофель', amount: '150 г' },
      { item: 'Морковь', amount: '60 г' },
      { item: 'Лук', amount: '30 г' },
      { item: 'Хлеб ржаной', amount: '30 г' },
      { item: 'Зелень', amount: 'по вкусу' },
    ],
    nutrition: { calories: 410, protein: 36, fat: 6, carbs: 52 },
  },
  {
    id: 'snack',
    dndName: 'Паёк разведчика',
    realName: 'творог с фруктами и мёдом',
    ingredients: [
      { item: 'Творог 5%', amount: '200 г' },
      { item: 'Яблоко', amount: '120 г' },
      { item: 'Мёд', amount: '10 г' },
    ],
    nutrition: { calories: 260, protein: 24, fat: 7, carbs: 30 },
  },
  {
    id: 'dinner',
    dndName: 'Вечерний трофей',
    realName: 'гречка с куриной котлетой',
    ingredients: [
      { item: 'Гречка варёная', amount: '200 г' },
      { item: 'Куриная котлета на пару', amount: '150 г' },
      { item: 'Огурец свежий', amount: '100 г' },
      { item: 'Масло оливковое', amount: '5 г' },
    ],
    nutrition: { calories: 490, protein: 44, fat: 12, carbs: 55 },
  },
]
