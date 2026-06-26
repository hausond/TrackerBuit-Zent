import { Meal } from './byut-nutrition'

export const ZENT_NUTRITION: Meal[] = [
  {
    id: 'breakfast',
    dndName: 'Монашеская чаша утра',
    realName: 'овсянка с яйцами и бананом',
    ingredients: [
      { item: 'Овсяные хлопья', amount: '120 г' },
      { item: 'Молоко 2.5%', amount: '250 мл' },
      { item: 'Яйца варёные', amount: '3 шт (150 г)' },
      { item: 'Банан', amount: '120 г' },
    ],
    nutrition: { calories: 640, protein: 34, fat: 18, carbs: 82 },
  },
  {
    id: 'lunch',
    dndName: 'Монашеский суп смирения',
    realName: 'гречка с курицей и овощами',
    ingredients: [
      { item: 'Гречка варёная', amount: '220 г' },
      { item: 'Куриная грудка', amount: '170 г' },
      { item: 'Брокколи', amount: '100 г' },
      { item: 'Морковь тушёная', amount: '80 г' },
      { item: 'Масло оливковое', amount: '10 г' },
    ],
    nutrition: { calories: 680, protein: 50, fat: 13, carbs: 82 },
  },
  {
    id: 'snack',
    dndName: 'Дорожный припас монаха',
    realName: 'хлеб с творогом и помидором',
    ingredients: [
      { item: 'Хлеб цельнозерновой', amount: '80 г' },
      { item: 'Творог 5%', amount: '150 г' },
      { item: 'Помидор', amount: '100 г' },
    ],
    nutrition: { calories: 340, protein: 26, fat: 7, carbs: 42 },
  },
  {
    id: 'dinner',
    dndName: 'Вечерний ритуал',
    realName: 'рис с рыбой и овощами',
    ingredients: [
      { item: 'Рис варёный', amount: '220 г' },
      { item: 'Горбуша запечённая', amount: '170 г' },
      { item: 'Огурец', amount: '100 г' },
      { item: 'Масло оливковое', amount: '5 г' },
      { item: 'Зелень', amount: 'по вкусу' },
    ],
    nutrition: { calories: 540, protein: 42, fat: 11, carbs: 68 },
  },
]
