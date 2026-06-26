# План: Порт дизайна Silver Fang HTML-прототипа в React Native + свайпы между вкладками

> Живой артефакт плана. Источник истины для этой работы. Редактируется по ходу реализации, если меняется объём.

## Контекст

В `design/project/` лежит готовый HTML/React-прототип Silver Fang (`Silver Fang.html` + `sf-app.jsx` + `sf-components.jsx` + `sf-data.jsx`) с проработанной dark-fantasy D&D-эстетикой:

- Портреты персонажей в SVG 100×135 (рога, седые пряди, брови, серьга у Byut; ряса, складки, узлы у Zent).
- Полоска XP с анимированной заливкой, 3 тика, градиент, свечение.
- Руничные чекбоксы с угловыми ромбами и анимацией 250 мс.
- Рамки-карточки с четырьмя Г-образными орнаментами в углах.
- Орнаментальные разделители — восьмилучевой алмаз с градиентными линиями.
- Звёздный фон на экране выбора персонажа (28 мерцающих точек).
- Поп-ап с приветствием персонажа после выбора.
- Всплывающее `+XP` справа снизу при начислении очков.
- Разблокировка достижений с модалкой и блоком «следующее достижение».
- Недельная полоска с иконками дней и состояниями (✓ / ✘ / ☀ / •).

Приложение (React Native, Expo 51 + React Navigation v6) уже наполовину по этому дизайну:

- Палитра в `src/theme/colors.ts` **точно совпадает** с прототипом (`#1a1208` / `#c0392b` / `#2980b9` / `#f0c040`).
- Шрифты Cinzel + Crimson Text загружены в `App.tsx` через `@expo-google-fonts`.
- `react-native-svg@15.2.0`, `react-native-gesture-handler@~2.16.1` уже установлены.
- Есть компоненты `DndCard`, `RunicCheckbox`, `OrnamentDivider`, `XPBar`, `CharacterPortrait` — но визуально они проще, чем в прототипе.
- Контекст состояния `ProgressContext` и все экраны уже работают — **трогать логику нельзя**, только стилизация.

**Цель:** поднять визуальный слой до уровня прототипа и добавить свайп между вкладками, **сохранив весь существующий функционал** (XP-подсчёт, сброс по дням/неделям, достижения, квесты, уведомления, персист).

## Фазы работы

### Фаза 0 · Создать артефакт плана

- Записать этот план в `design/update_des.md` (текущий файл).

### Фаза 1 · Фундамент темы и утилиты

- `src/theme/colors.ts` — сверить ключи. Прототип использует `bronze: '#8b6914'`, `goldDim: '#a08020'`, `streak: '#e67e22'`. Убедиться, что эти алиасы есть; если нет — добавить. **Не переименовывать существующие ключи**, чтобы не ломать импорты.
- `src/theme/typography.ts` — добавить пресеты для наиболее частых фантезийных заголовков из прототипа: `sectionLabel` (Cinzel 9 px, letterSpacing 3, `goldDim`), `sectionTitle` (Cinzel 19 px, letterSpacing 1, `gold`), `bodyItalic` (Crimson italic 14 px, `textMuted`).
- Новый файл `src/theme/animations.ts` — централизованные хелперы на `Animated`:
  - `useFadeIn(duration = 200)` → `Animated.Value` + jsx-стиль.
  - `useSlideUp(offset = 24, duration = 300)` → трансформ + opacity.
  - `usePulse(min = 0.4, max = 1, duration = 2000)` → бесконечный `Animated.loop`.
  - `useXpFloat(duration = 1200)` → последовательность translateY + opacity для `+XP`.

### Фаза 2 · Обновление базовых UI-компонентов (сохраняя API)

Поднимаем визуалку, **не меняя сигнатуры пропсов** (или расширяя их опциональными), чтобы ничего из экранов не развалилось:

- **`DndCard.tsx`** — добавить 4 угловых Г-образных орнамента (`position: absolute`, 10×10, два бордера на углу). Опциональный `accent` для цвета бордера (по умолчанию `bronze`). Добавить shadow-эквивалент инсета через `shadowColor + shadowOffset`.
- **`OrnamentDivider.tsx`** — заменить центральный glyph на восьмилучевой алмаз через `react-native-svg` `<Polygon>` (`points="9,0 12,4.5 18,5 12,5.5 9,10 6,5.5 0,5 6,4.5"`), по бокам — линии с `LinearGradient` из `react-native-svg`.
- **`RunicCheckbox.tsx`** — квадрат 22×22 с `transform: [{ rotate: '45deg' }]`, четыре декоративных угловых точки по 4×4 в невыбранном состоянии. Внутри выбранного — маленький ромб-галочка 9×9. Переход — 250 мс.
- **`XPBar.tsx`** — 3 тика (25 / 50 / 75 %) абсолютным позиционированием. Градиент заливки через `react-native-svg` `<LinearGradient>`. Свечение — `shadowColor: color, shadowOpacity: 0.5, shadowRadius: 10`.
- **`CharacterPortrait.tsx`** — детальные 100×135 SVG из прототипа (рога у Byut, седые пряди, брови, серьга; складки рясы у Zent). Копировать разметку из `design/project/sf-components.jsx` (`ByutPortrait` / `ZentPortrait`). Синтаксис уже совместим (`react-native-svg` использует те же имена props). Сохранить fallback на `byut_photo.png` через флаг `imgError`.
- **`StreakBadge.tsx`** — фон `${streak}1a`, бордер `${streak}60`, эмодзи 🔥 + число.
- **`RestTimer.tsx`** — SVG-дуга (круг r=34, `strokeDasharray` + анимированный `strokeDashoffset`) вместо простого текста.

### Фаза 3 · Новые визуальные компоненты

- **`src/components/StarField.tsx`** — 28 точек с псевдослучайными координатами (`(i * 37 + 11) % 100`), `usePulse` на каждой. Для `CharacterSelectScreen`.
- **`src/components/CharacterQuotePopup.tsx`** — `Modal` с `fadeIn` + `slideUp`, портрет + цитата курсивом, закрытие по тапу на фон. Пропсы: `{ character, quote, visible, onClose }`.
- **`src/components/XpFloat.tsx` + `XpFloatsOverlay.tsx`** — плавающий `+N XP` справа снизу, 1200 мс (translateY -56, opacity → 0). Рендер через overlay в корне приложения; коллбек `onDone` удаляет инстанс.
- **`src/components/WeekStrip.tsx`** — 7 кнопок `Пн/Вт/…/Вс`, состояния: активный (акцент персонажа), сегодня (золотая рамка), день отдыха (☀), выполнен (✓), остальное (•). Пропсы: `{ week, todayIdx, activeIdx, doneSet, characterColor, onSelect }`.
- **`src/components/AchievementGrid.tsx`** — 3-колоночная сетка. `locked` оверлей (🔒 поверх затемнённого фона); `unlocked` — золотая обводка + клик открывает `AchievementModal`.
- **`src/components/NextAchievementCard.tsx`** — карточка «Следующее достижение»: grayscale-иконка, текст прогресса (`X/Y тренировок`), прогресс-бар.
- **`src/components/AllDoneBanner.tsx`** — зелёная плашка «Легенда дня выполнена!» + цитата `dayComplete` из персонажа, с `slideUp`.
- **`src/components/CustomBottomNav.tsx`** — кастомная нижняя панель для `material-top-tabs`. Читает `state.index`, вызывает `navigation.navigate(routeName)`.

### Фаза 4 · Рестайл экранов (без изменений логики)

Для каждого экрана — **только визуальный слой**. Все хуки и коллбэки остаются на местах.

- **`CharacterSelectScreen.tsx`** — фон `StarField`, заголовок с разделителем, две карточки-персонажа (обводка, свечение при выборе), `CharacterQuotePopup` с приветствием, CTA «Принять контракт».
- **`HomeScreen.tsx`** — строка персонажа (портрет 46 px + цитата дня: `new Date().getDay() % char.dailyQuotes.length`), `StreakBadge` + мини-`XPBar`, `AllDoneBanner` при 100 %, `DndCard` с «Легендой дня» (упражнения + рацион), внизу полный `XPBar` + ранг.
- **`WorkoutScreen.tsx`** — `sectionLabel` / `sectionTitle`, `WeekStrip`, индикатор прогресса (`doneCount / total`), список упражнений (чекбокс 36×36 справа), `RestTimer` с SVG-дугой, кнопка «Тренировка завершена» с зелёным свечением.
- **`NutritionScreen.tsx`** — карточка КБЖУ (3 цветные плитки: красный Б, оранжевый Ж, зелёный У), карточки приёмов пищи с раскрытием (`expanded === meal.id`), список ингредиентов с ромбиком-буллетом 4×4.
- **`QuestsScreen.tsx`** — вкладки «Активные / Выполнено» (локальный `useState`), карточки квестов с иконкой ❦ у выполненных, прогресс-бар с градиентом.
- **`ProfileScreen.tsx`** — hero-портрет 108 px с радиальным свечением (SVG `<RadialGradient>`), `OrnamentDivider`, полный `XPBar`, сетка 2×2 статистики, `NextAchievementCard`, `AchievementGrid`, `DndCard` с `fullBio`.

### Фаза 5 · Свайп между вкладками

**Решение:** заменить `@react-navigation/bottom-tabs` на `@react-navigation/material-top-tabs` + `react-native-pager-view` с `tabBarPosition: 'bottom'`. Это даёт родной свайп + возможность кастомной таб-панели через `tabBar` render-prop.

- Добавить зависимости: `@react-navigation/material-top-tabs`, `react-native-pager-view@~6.3` (совместимо с RN 0.74.5 / Expo 51).
- Переписать `src/navigation/TabNavigator.tsx`:
  - `createMaterialTopTabNavigator` вместо `createBottomTabNavigator`.
  - Сохранить все 5 экранов и их пропсы (`character`, `workout`, `meals`).
  - `tabBarPosition="bottom"`, `swipeEnabled={true}`.
  - `tabBar={props => <CustomBottomNav {...props} character={character} />}`.
- Проверить: модалки не перехватывают свайп (они на корне через `Modal`).

**Fallback:** если `react-native-pager-view` ломает Expo 51 — оставить `bottom-tabs`, обернуть экраны в `PanGestureHandler` (gesture-handler уже установлен), на `onEnd` с `translationX > 80` вызывать `navigation.navigate(next)`.

### Фаза 6 · Анимации и полировка

- **XP-флоаты** — добавить в `ProgressContext` состояние `pendingXpFloats: { id, amount }[]` + метод `addXpFloat(amount)`. При вызове `addXP` — автоматически пушить флоат. `App.tsx` монтирует `<XpFloatsOverlay />`.
- **Открытие экранов** — обернуть основные карточки в `useSlideUp` при монтировании (через `useFocusEffect`).
- **Разблокировка достижения** — spring-bounce на масштаб иконки (0.5 → 1.15 → 1) через `Animated.sequence`.
- **Переход между днями в WeekStrip** — `LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)` перед `setDayIdx`.

## Что **не** трогаем

- `src/context/ProgressContext.tsx` — логика XP, стрика, квестов, ISO-недели.
- `src/hooks/*` — все хуки состояния.
- `src/data/*` — программы тренировок, рационы, квесты, достижения, ранги.
- `src/store/storage.ts` + `types.ts` — форматы персиста.
- `useNotifications` — расписание пушей.
- Названия роутов / пропсов экранов.

## Критические файлы к изменению

| Файл | Тип изменения |
|---|---|
| `design/update_des.md` | **создать** (артефакт плана) |
| `src/theme/animations.ts` | **создать** |
| `src/components/StarField.tsx` | **создать** |
| `src/components/CharacterQuotePopup.tsx` | **создать** |
| `src/components/XpFloat.tsx` + `XpFloatsOverlay.tsx` | **создать** |
| `src/components/WeekStrip.tsx` | **создать** |
| `src/components/AchievementGrid.tsx` | **создать** |
| `src/components/NextAchievementCard.tsx` | **создать** |
| `src/components/AllDoneBanner.tsx` | **создать** |
| `src/components/CustomBottomNav.tsx` | **создать** |
| `src/components/DndCard.tsx` | рестайл (уголки) |
| `src/components/OrnamentDivider.tsx` | рестайл (SVG-алмаз) |
| `src/components/RunicCheckbox.tsx` | рестайл (ромбы) |
| `src/components/XPBar.tsx` | рестайл (градиент + тики) |
| `src/components/CharacterPortrait.tsx` | новые детальные SVG |
| `src/components/StreakBadge.tsx` | рестайл |
| `src/components/RestTimer.tsx` | SVG-дуга вместо текста |
| `src/screens/*` (все 6) | визуальный рестайл |
| `src/navigation/TabNavigator.tsx` | переключение на material-top-tabs |
| `src/theme/colors.ts`, `typography.ts` | добавить недостающие алиасы/пресеты |
| `package.json` | `+@react-navigation/material-top-tabs`, `+react-native-pager-view` |

## Переиспользуемое (ничего не создавать заново)

- Портреты — копировать разметку из `design/project/sf-components.jsx` (`ByutPortrait`, `ZentPortrait`).
- Константы цветов — прямые соответствия в `src/theme/colors.ts`.
- Цитаты, программы, рационы, достижения — уже в `src/data/*` (совпадают по структуре с `sf-data.jsx`).
- `RunicCheckbox`, `DndCard`, `OrnamentDivider`, `XPBar`, `AchievementModal`, `LevelUpModal`, `RestTimer` — существуют, только стилизация.

## Верификация

1. `npm install` — установить новые зависимости.
2. `npx expo start` → открыть в Expo Go или в эмуляторе.
3. **Экран выбора:** звёзды мерцают, тап по карточке подсвечивает персонажа, вылезает поп-ап, CTA активируется.
4. **Home:** портрет 46 px + цитата дня, `StreakBadge`, мини-`XPBar`, чекбоксы дают +XP (флоат справа снизу), баннер «Легенда дня выполнена» при 100 %.
5. **Workout:** `WeekStrip` из 7 дней, тап меняет содержимое, сегодня золотое, дни отдыха ☀, прогресс-бар, таймер 30 / 60 / 90 / 120 с с анимированной дугой, кнопка «Тренировка завершена» даёт +50 XP и увеличивает стрик.
6. **Nutrition:** три плитки КБЖУ меняются, раскрытие показывает ингредиенты.
7. **Quests:** вкладки «Активные / Выполнено», прогресс-бары реальные.
8. **Profile:** портрет 108 px со свечением, 2×2 статистика, `NextAchievementCard`, сетка достижений с замками, тап по разблокированному → модалка.
9. **Свайпы:** влево / вправо переключают табы (Home ↔ Workout ↔ Nutrition ↔ Quests ↔ Profile).
10. **Регрессии:** закрыть / открыть — все стрики / XP / прогресс на месте; переключить персонажа — сброс корректный; уведомления приходят.

## Порядок реализации (чтобы ничего не ломалось)

1. Фаза 0 — записать `design/update_des.md` (выполнено этим файлом).
2. Фаза 1 — фундамент (зависимости, хуки анимаций, алиасы темы).
3. Фаза 2 — рестайл существующих компонентов (по одному).
4. Фаза 3 — новые компоненты.
5. Фаза 4 — экраны (по одному, визуал).
6. Фаза 5 — свайпы (отдельная проверка модалок).
7. Фаза 6 — анимации (XP-флоат, slideUp, bounce достижений).
8. Чек-лист верификации п. 3–10.
