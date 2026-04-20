import { Meal } from './byut-nutrition'

export const ZENT_NUTRITION: Meal[] = [
  {
    id: 'breakfast',
    dndName: 'Монашеская чаша утра',
    realName: 'овсянка с яйцами',
    ingredients: [
      { item: 'Овсяные хлопья', amount: '100 г' },
      { item: 'Молоко 2.5%', amount: '250 мл' },
      { item: 'Яйца варёные', amount: '2 шт (100 г)' },
      { item: 'Банан', amount: '120 г' },
    ],
    nutrition: { calories: 560, protein: 28, fat: 14, carbs: 72 },
  },
  {
    id: 'lunch',
    dndName: 'Монашеский суп смирения',
    realName: 'гречка с курицей и овощами',
    ingredients: [
      { item: 'Гречка варёная', amount: '180 г' },
      { item: 'Куриная грудка', amount: '150 г' },
      { item: 'Брокколи', amount: '100 г' },
      { item: 'Морковь тушёная', amount: '80 г' },
      { item: 'Масло оливковое', amount: '10 г' },
    ],
    nutrition: { calories: 620, protein: 45, fat: 12, carbs: 72 },
  },
  {
    id: 'snack',
    dndName: 'Дорожный припас монаха',
    realName: 'хлеб с творогом и помидором',
    ingredients: [
      { item: 'Хлеб цельнозерновой', amount: '60 г' },
      { item: 'Творог 5%', amount: '120 г' },
      { item: 'Помидор', amount: '100 г' },
    ],
    nutrition: { calories: 300, protein: 22, fat: 6, carbs: 35 },
  },
  {
    id: 'dinner',
    dndName: 'Вечерний ритуал',
    realName: 'рис с рыбой и овощами',
    ingredients: [
      { item: 'Рис варёный', amount: '180 г' },
      { item: 'Горбуша запечённая', amount: '150 г' },
      { item: 'Огурец', amount: '100 г' },
      { item: 'Зелень', amount: 'по вкусу' },
    ],
    nutrition: { calories: 500, protein: 38, fat: 10, carbs: 60 },
  },
]
