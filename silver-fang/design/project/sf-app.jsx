// sf-app.jsx — Silver Fang: Final App Logic

const { useState, useEffect, useCallback, useRef, useMemo } = React;

// ─── helpers ───────────────────────────────────────────────
function getWeek(character) { return character === 'byut' ? WEEK_BYUT : WEEK_ZENT; }
function getNutrition(character) { return character === 'byut' ? NUTRITION_BYUT : NUTRITION_ZENT; }

// ─── BOTTOM NAV ────────────────────────────────────────────
function BottomNav({ screen, onChange, character }) {
  const col = CHARS[character]?.color || C.gold;
  const tabs = [
    { id: 'home',      icon: '📜', label: 'Квест'      },
    { id: 'workout',   icon: '⚔️', label: 'Тренировка' },
    { id: 'nutrition', icon: '🍽️', label: 'Рацион'     },
    { id: 'quests',    icon: '🗺️', label: 'Задания'    },
    { id: 'profile',   icon: '🛡️', label: 'Профиль'    },
  ];
  return (
    <div style={{ display: 'flex', background: '#0f0b06', borderTop: `1px solid ${C.bronze}44`, flexShrink: 0 }}>
      {tabs.map(t => {
        const active = screen === t.id;
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            flex: 1, padding: '10px 4px 8px', background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            opacity: active ? 1 : 0.45, transition: 'all 0.2s',
          }}>
            <span style={{ fontSize: 18, filter: active ? `drop-shadow(0 0 6px ${col})` : 'none', transition: 'filter 0.3s' }}>{t.icon}</span>
            <span style={{ color: active ? col : C.textDim, fontFamily: 'Cinzel,serif', fontSize: 8, letterSpacing: 0.5 }}>{t.label}</span>
            {active && <div style={{ width: 20, height: 1.5, background: col, borderRadius: 1, boxShadow: `0 0 6px ${col}` }} />}
          </button>
        );
      })}
    </div>
  );
}

// ─── CHARACTER SELECT ──────────────────────────────────────
function CharacterSelectScreen({ onSelect }) {
  const [selected, setSelected] = useState(null);
  const [showQuote, setShowQuote] = useState(false);

  const handleCard = id => { setSelected(id); setTimeout(() => setShowQuote(true), 180); };

  return (
    <div data-screen-label="Select" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      {/* Stars */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {[...Array(28)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            left: `${(i * 37 + 11) % 100}%`, top: `${(i * 53 + 7) % 100}%`,
            width: i % 3 === 0 ? 2 : 1, height: i % 3 === 0 ? 2 : 1,
            background: C.gold, borderRadius: '50%', opacity: 0.15 + (i % 5) * 0.07,
            animation: `pulse ${2 + (i % 3)}s ease-in-out infinite`, animationDelay: `${i * 0.25}s`,
          }} />
        ))}
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', padding: '24px 20px 10px' }}>
        <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 4, marginBottom: 6 }}>ГИЛЬДИЯ ИСКАТЕЛЕЙ ПРИКЛЮЧЕНИЙ</div>
        <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 22, letterSpacing: 2, textShadow: `0 0 20px ${C.gold}55` }}>Серебряный Клык</div>
        <OrnamentDivider style={{ marginTop: 10 }} />
        <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 14, marginTop: 8 }}>Выбери своего наставника</div>
      </div>

      {/* Cards */}
      <div style={{ display: 'flex', gap: 10, padding: '0 12px', flex: 1, minHeight: 0 }}>
        {['byut', 'zent'].map(id => {
          const c = CHARS[id];
          const sel = selected === id;
          return (
            <div key={id} onClick={() => handleCard(id)} style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              background: sel ? `${c.color}18` : C.surface,
              border: `2px solid ${sel ? c.color : C.bronze + '55'}`,
              borderRadius: 10, padding: '14px 8px 12px', cursor: 'pointer',
              transition: 'all 0.3s',
              boxShadow: sel ? `0 0 28px ${c.color}44, inset 0 0 20px ${c.color}08` : '0 4px 12px rgba(0,0,0,0.4)',
              position: 'relative', overflow: 'hidden',
            }}>
              {sel && <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at center top, ${c.color}12, transparent 70%)`, pointerEvents: 'none' }} />}
              {id === 'byut' ? <ByutPortrait size={86} /> : <ZentPortrait size={86} />}
              <div style={{ marginTop: 8, textAlign: 'center', width: '100%' }}>
                <div style={{ color: sel ? c.color : C.gold, fontFamily: 'Cinzel,serif', fontSize: 16, letterSpacing: 1 }}>{c.name}</div>
                <div style={{ color: C.textDim, fontFamily: 'Cinzel,serif', fontSize: 8, letterSpacing: 2, margin: '3px 0 7px' }}>{c.race} · {c.class}</div>
                <OrnamentDivider style={{ marginBottom: 7 }} />
                <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 12, lineHeight: 1.5 }}>{c.bio}</div>
                <div style={{ marginTop: 8, color: c.color, fontFamily: 'Cinzel,serif', fontSize: 8, letterSpacing: 1, opacity: 0.8 }}>{c.program}</div>
              </div>
              {sel && <div style={{ marginTop: 8, color: c.color, fontSize: 11, fontFamily: 'Cinzel,serif', letterSpacing: 1 }}>▲ ВЫБРАНО</div>}
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div style={{ padding: '14px 12px 22px' }}>
        <button onClick={() => selected && onSelect(selected)} disabled={!selected} style={{
          width: '100%', padding: 13, borderRadius: 6,
          border: `1px solid ${selected ? C.gold : C.bronze + '30'}`,
          background: selected ? `linear-gradient(135deg,${C.goldDim}22,${C.gold}11)` : 'transparent',
          color: selected ? C.gold : C.textDim,
          fontFamily: 'Cinzel,serif', fontSize: 12, letterSpacing: 2,
          cursor: selected ? 'pointer' : 'not-allowed', transition: 'all 0.3s',
          boxShadow: selected ? `0 0 16px ${C.gold}33` : 'none',
        }}>
          {selected ? '⚔️  ПРИНЯТЬ КОНТРАКТ' : 'ВЫБЕРИ НАСТАВНИКА'}
        </button>
      </div>

      {showQuote && selected && (
        <CharacterQuotePopup character={selected} quote={CHARS[selected].quotes.greeting} onClose={() => setShowQuote(false)} />
      )}
    </div>
  );
}

// ─── HOME ──────────────────────────────────────────────────
function HomeScreen({ character, xp, streak, exercisesDone, mealsDone, onToggleExercise, onToggleMeal, onShowQuote }) {
  const char = CHARS[character];
  const week = getWeek(character);
  const nutrition = getNutrition(character);
  const todayIdx = getTodayDayIdx();
  const todayDay = week[todayIdx];
  const { current: lvlCur, max: lvlMax } = getLevelProgress(xp);
  const level = getLevel(xp);
  const rank = getRank(xp);
  const quoteIdx = new Date().getDay() % char.dailyQuotes.length;
  const allMeals = nutrition.meals.map(m => m.id);
  const mealCount = allMeals.filter(id => mealsDone.has(id)).length;
  const allExercises = todayDay.rest ? [] : todayDay.exercises.map(e => e.id);
  const exCount = allExercises.filter(id => exercisesDone.has(id)).length;
  const allDone = !todayDay.rest && exCount === allExercises.length && mealCount === allMeals.length;

  return (
    <div data-screen-label="Home" style={{ flex: 1, overflowY: 'auto', padding: '0 14px 16px' }}>
      {/* Character header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 0 10px' }}>
        <div onClick={() => onShowQuote(char.quotes.morning)} style={{ cursor: 'pointer', flexShrink: 0 }}>
          {character === 'byut' ? <ByutPortrait size={46} /> : <ZentPortrait size={46} />}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ color: char.color, fontFamily: 'Cinzel,serif', fontSize: 10, letterSpacing: 1.5, marginBottom: 4 }}>
            {char.name} · Ур.{level} {rank.icon} {rank.name}
          </div>
          <div style={{ color: C.text, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 13, lineHeight: 1.4 }}>
            «{char.dailyQuotes[quoteIdx]}»
          </div>
        </div>
      </div>

      {/* Streak + XP */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <StreakBadge streak={streak} />
        <XPBar current={lvlCur} max={lvlMax} color={char.color} showLabel={false} height={8} style={{ width: 120 }} />
      </div>

      {/* All done banner */}
      {allDone && (
        <div style={{
          background: `${C.success}18`, border: `1px solid ${C.success}60`,
          borderRadius: 8, padding: '12px 16px', marginBottom: 12, textAlign: 'center',
          animation: 'slideUp 0.4s ease',
        }}>
          <div style={{ fontSize: 20, marginBottom: 4 }}>✨</div>
          <div style={{ color: C.success, fontFamily: 'Cinzel,serif', fontSize: 12, letterSpacing: 1 }}>ЗАДАНИЕ ДНЯ ВЫПОЛНЕНО!</div>
          <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 13, marginTop: 4 }}>«{char.quotes.dayComplete}»</div>
        </div>
      )}

      {/* Rest day */}
      {todayDay.rest ? (
        <DndCard accent={C.bronze} style={{ marginBottom: 12 }}>
          <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 3, marginBottom: 10 }}>СЕГОДНЯ · {todayDay.fullDay.toUpperCase()}</div>
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <div style={{ fontSize: 32, marginBottom: 8 }}>🌙</div>
            <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 16, marginBottom: 8 }}>{todayDay.restTitle}</div>
            <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 14, lineHeight: 1.6 }}>{todayDay.restDesc}</div>
            <div style={{ marginTop: 12, color: char.color, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 13 }}>«{char.quotes.rest}»</div>
          </div>
        </DndCard>
      ) : (
        <DndCard accent={char.color} style={{ marginBottom: 12 }}>
          <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 3, marginBottom: 10 }}>ЗАДАНИЕ ДНЯ · {todayDay.fullDay.toUpperCase()}</div>
          {/* Workout */}
          <div style={{ marginBottom: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ color: char.color, fontFamily: 'Cinzel,serif', fontSize: 11, letterSpacing: 1 }}>⚔️ {todayDay.name}</div>
              <div style={{ color: exCount === allExercises.length ? C.success : C.textMuted, fontSize: 11, fontFamily: 'Cinzel,serif' }}>{exCount}/{allExercises.length}</div>
            </div>
            {todayDay.exercises.map(e => (
              <RunicCheckbox key={e.id} checked={exercisesDone.has(e.id)} onChange={() => onToggleExercise(e.id)}
                label={e.name} sublabel={`${e.sets} × ${e.reps}`} xp={15} />
            ))}
          </div>
          <OrnamentDivider style={{ margin: '8px 0 12px' }} />
          {/* Meals */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ color: char.color, fontFamily: 'Cinzel,serif', fontSize: 11, letterSpacing: 1 }}>🍽️ Рацион</div>
              <div style={{ color: mealCount === allMeals.length ? C.success : C.textMuted, fontSize: 11, fontFamily: 'Cinzel,serif' }}>{mealCount}/{allMeals.length}</div>
            </div>
            {nutrition.meals.map(m => (
              <RunicCheckbox key={m.id} checked={mealsDone.has(m.id)} onChange={() => onToggleMeal(m.id)}
                label={m.dndName} sublabel={`${m.time} · ${m.kcal} ккал`} xp={8} />
            ))}
          </div>
        </DndCard>
      )}

      {/* XP total */}
      <XPBar current={lvlCur} max={lvlMax} color={char.color} style={{ marginBottom: 4 }} />
      <div style={{ textAlign: 'center', color: C.textDim, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 12 }}>
        Всего XP: {xp.toLocaleString('ru')} · {rank.name}
      </div>
    </div>
  );
}

// ─── WORKOUT ───────────────────────────────────────────────
function WorkoutScreen({ character, exercisesDone, onToggleExercise, onWorkoutComplete, onShowQuote }) {
  const char = CHARS[character];
  const week = getWeek(character);
  const todayIdx = getTodayDayIdx();
  const [dayIdx, setDayIdx] = useState(todayIdx);
  const timerRef = useRef(null);
  const [timerSec, setTimerSec] = useState(null);
  const [timerMax, setTimerMax] = useState(60);
  const [workoutDone, setWorkoutDone] = useState(false);

  const day = week[dayIdx];
  const exercises = day.rest ? [] : day.exercises;
  const doneCount = exercises.filter(e => exercisesDone.has(e.id)).length;
  const allDone = !day.rest && doneCount === exercises.length && exercises.length > 0;

  // Detect newly finished
  useEffect(() => {
    if (allDone && !workoutDone) setWorkoutDone(true);
  }, [allDone]);

  const startTimer = sec => {
    clearInterval(timerRef.current);
    setTimerMax(sec); setTimerSec(sec);
    timerRef.current = setInterval(() => {
      setTimerSec(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); return null; }
        return prev - 1;
      });
    }, 1000);
  };
  useEffect(() => () => clearInterval(timerRef.current), []);

  const timerPct = timerSec !== null ? (timerSec / timerMax) * 100 : 0;

  return (
    <div data-screen-label="Workout" style={{ flex: 1, overflowY: 'auto', padding: '0 14px 16px' }}>
      {/* Title */}
      <div style={{ padding: '14px 0 10px' }}>
        <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 3, marginBottom: 5 }}>ПРОГРАММА ТРЕНИРОВОК</div>
        <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 19, letterSpacing: 1, lineHeight: 1.2 }}>{day.name}</div>
        <div style={{ color: char.color, fontFamily: 'Cinzel,serif', fontSize: 10, letterSpacing: 1, marginTop: 3 }}>{day.fullDay} · {day.type}</div>
      </div>

      {/* Week strip */}
      <div style={{ display: 'flex', gap: 5, marginBottom: 14 }}>
        {week.map((w, i) => {
          const isToday = i === todayIdx;
          const isActive = i === dayIdx;
          const wExercises = w.rest ? [] : w.exercises;
          const wDone = wExercises.length > 0 && wExercises.every(e => exercisesDone.has(e.id));
          return (
            <button key={w.id} onClick={() => setDayIdx(i)} style={{
              flex: 1, padding: '6px 2px 5px', borderRadius: 5, cursor: 'pointer',
              border: `1px solid ${isActive ? char.color : isToday ? C.gold + '80' : C.bronze + '40'}`,
              background: isActive ? `${char.color}22` : isToday ? `${C.gold}0a` : 'transparent',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, transition: 'all 0.2s',
            }}>
              <span style={{ color: isActive ? char.color : isToday ? C.gold : C.textDim, fontFamily: 'Cinzel,serif', fontSize: 9 }}>{w.day}</span>
              <span style={{ fontSize: 10 }}>
                {w.rest ? '🌙' : wDone ? '✅' : isToday ? '◉' : '○'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Rest day */}
      {day.rest ? (
        <DndCard style={{ marginBottom: 12 }}>
          <div style={{ textAlign: 'center', padding: '16px 0' }}>
            <div style={{ fontSize: 36, marginBottom: 10 }}>🌙</div>
            <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 16, marginBottom: 10 }}>{day.restTitle}</div>
            <OrnamentDivider style={{ marginBottom: 12 }} />
            <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 14, lineHeight: 1.7 }}>{day.restDesc}</div>
            <div style={{ marginTop: 14, color: char.color, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 13 }}>«{char.quotes.rest}»</div>
          </div>
        </DndCard>
      ) : (
        <>
          {/* Progress line */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontSize: 13 }}>
              {doneCount} из {exercises.length} выполнено
            </span>
            <span style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 10 }}>+{doneCount * 15} XP</span>
          </div>
          <div style={{ height: 4, background: '#1a1208', border: `1px solid ${C.bronze}44`, borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
            <div style={{ height: '100%', width: `${exercises.length ? (doneCount / exercises.length) * 100 : 0}%`, background: `linear-gradient(90deg,${char.color}80,${char.color})`, transition: 'width 0.5s ease' }} />
          </div>

          {/* Exercises */}
          {exercises.map((e, idx) => {
            const done = exercisesDone.has(e.id);
            return (
              <DndCard key={e.id} accent={done ? C.success : char.color} style={{ marginBottom: 9 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                      <span style={{ color: C.textDim, fontFamily: 'Cinzel,serif', fontSize: 10, flexShrink: 0 }}>{String(idx + 1).padStart(2, '0')}</span>
                      <span style={{ color: done ? C.textMuted : C.text, fontFamily: 'Crimson Text,serif', fontSize: 15, fontWeight: 600, textDecoration: done ? 'line-through' : 'none' }}>{e.name}</span>
                    </div>
                    <div style={{ color: char.color, fontFamily: 'Cinzel,serif', fontSize: 11, marginBottom: 5 }}>{e.sets} подх. · {e.reps}</div>
                    <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 12, lineHeight: 1.4 }}>{e.desc}</div>
                  </div>
                  <button onClick={() => onToggleExercise(e.id)} style={{
                    width: 36, height: 36, borderRadius: 4, border: `1.5px solid ${done ? C.success : char.color}`,
                    background: done ? `${C.success}22` : 'transparent', cursor: 'pointer',
                    color: done ? C.success : char.color, fontSize: 18, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{done ? '✓' : '○'}</button>
                </div>
              </DndCard>
            );
          })}

          {/* Rest timer */}
          <DndCard style={{ marginBottom: 10 }}>
            <div style={{ color: C.textMuted, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 2, marginBottom: 10 }}>ТАЙМЕР ОТДЫХА</div>
            {timerSec !== null ? (
              <div style={{ textAlign: 'center', padding: '4px 0 8px' }}>
                {/* Arc */}
                <svg width="80" height="80" viewBox="0 0 80 80" style={{ marginBottom: 4 }}>
                  <circle cx="40" cy="40" r="34" fill="none" stroke={C.surface} strokeWidth="4" />
                  <circle cx="40" cy="40" r="34" fill="none" stroke={char.color} strokeWidth="4"
                    strokeDasharray={`${2 * Math.PI * 34}`}
                    strokeDashoffset={`${2 * Math.PI * 34 * (1 - timerPct / 100)}`}
                    strokeLinecap="round" transform="rotate(-90 40 40)"
                    style={{ transition: 'stroke-dashoffset 1s linear' }} />
                  <text x="40" y="45" textAnchor="middle" fill={C.gold} fontFamily="Cinzel,serif" fontSize="20">{timerSec}</text>
                </svg>
                <button onClick={() => { clearInterval(timerRef.current); setTimerSec(null); }} style={{
                  padding: '4px 18px', background: 'transparent', border: `1px solid ${C.bronze}60`,
                  borderRadius: 4, color: C.textMuted, fontSize: 11, cursor: 'pointer',
                }}>Отмена</button>
              </div>
            ) : (
              <div style={{ display: 'flex', gap: 8 }}>
                {[30, 60, 90, 120].map(s => (
                  <button key={s} onClick={() => startTimer(s)} style={{
                    flex: 1, padding: '8px 0', background: 'transparent', border: `1px solid ${C.bronze}55`,
                    borderRadius: 4, color: C.text, fontFamily: 'Crimson Text,serif', fontSize: 13, cursor: 'pointer', transition: 'all 0.15s',
                  }}>{s < 60 ? `${s}с` : `${s / 60}м`}</button>
                ))}
              </div>
            )}
          </DndCard>

          {/* Finish */}
          {allDone && (
            <button onClick={() => { onWorkoutComplete(); onShowQuote(char.quotes.praise); }} style={{
              width: '100%', padding: 13, borderRadius: 6, border: `1px solid ${C.success}`,
              background: `${C.success}18`, color: C.success, fontFamily: 'Cinzel,serif',
              fontSize: 11, letterSpacing: 2, cursor: 'pointer', boxShadow: `0 0 16px ${C.success}44`,
            }}>✓ ТРЕНИРОВКА ЗАВЕРШЕНА · +50 XP</button>
          )}
        </>
      )}
    </div>
  );
}

// ─── NUTRITION ─────────────────────────────────────────────
function NutritionScreen({ character, mealsDone, onToggleMeal }) {
  const char = CHARS[character];
  const nutrition = getNutrition(character);
  const [expanded, setExpanded] = useState(null);

  const doneMeals = nutrition.meals.filter(m => mealsDone.has(m.id));
  const totalDoneKcal = doneMeals.reduce((s, m) => s + m.kcal, 0);
  const totalDoneProt = doneMeals.reduce((s, m) => s + m.protein, 0);
  const totalDoneFat  = doneMeals.reduce((s, m) => s + m.fat, 0);
  const totalDoneCarb = doneMeals.reduce((s, m) => s + m.carbs, 0);

  return (
    <div data-screen-label="Nutrition" style={{ flex: 1, overflowY: 'auto', padding: '0 14px 16px' }}>
      <div style={{ padding: '14px 0 10px' }}>
        <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 3, marginBottom: 5 }}>РАЦИОН ДНЯ</div>
        <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 19 }}>{nutrition.totalKcal} ккал в день</div>
      </div>

      {/* Summary card */}
      <DndCard style={{ marginBottom: 14, padding: '12px 14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ color: C.textMuted, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 1 }}>КАЛОРИИ</span>
          <span style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 13 }}>{totalDoneKcal} / {nutrition.totalKcal}</span>
        </div>
        <div style={{ height: 8, background: '#1a1208', border: `1px solid ${C.bronze}44`, borderRadius: 2, overflow: 'hidden', marginBottom: 10 }}>
          <div style={{
            height: '100%', width: `${(totalDoneKcal / nutrition.totalKcal) * 100}%`,
            background: `linear-gradient(90deg,${char.color}80,${char.color})`, transition: 'width 0.6s ease',
          }} />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {[['Б', totalDoneProt, char.color], ['Ж', totalDoneFat, C.streak], ['У', totalDoneCarb, C.success]].map(([l, v, col]) => (
            <div key={l} style={{ flex: 1, textAlign: 'center', background: `${col}12`, border: `1px solid ${col}30`, borderRadius: 5, padding: '6px 0' }}>
              <div style={{ color: col, fontFamily: 'Cinzel,serif', fontSize: 15 }}>{v}</div>
              <div style={{ color: C.textDim, fontSize: 10 }}>{l} г</div>
            </div>
          ))}
        </div>
      </DndCard>

      {/* Meal cards */}
      {nutrition.meals.map(meal => {
        const done = mealsDone.has(meal.id);
        const isExp = expanded === meal.id;
        return (
          <DndCard key={meal.id} accent={done ? C.success : char.color} style={{ marginBottom: 10 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setExpanded(isExp ? null : meal.id)}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                  <span style={{ color: char.color, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 2 }}>{meal.label.toUpperCase()}</span>
                  <span style={{ color: C.textDim, fontSize: 10 }}>{meal.time}</span>
                </div>
                <div style={{ color: done ? C.textMuted : C.text, fontFamily: 'Cinzel,serif', fontSize: 13, textDecoration: done ? 'line-through' : 'none', marginBottom: 2, lineHeight: 1.3 }}>{meal.dndName}</div>
                <div style={{ color: C.textDim, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 12, marginBottom: 7 }}>({meal.realName})</div>
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {[[`${meal.kcal} ккал`, C.streak], [`Б ${meal.protein}`, char.color], [`Ж ${meal.fat}`, C.textMuted], [`У ${meal.carbs}`, C.success]].map(([lbl, col]) => (
                    <span key={lbl} style={{ color: col, fontFamily: 'Cinzel,serif', fontSize: 9, background: `${col}14`, border: `1px solid ${col}28`, borderRadius: 3, padding: '2px 6px' }}>{lbl}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                <button onClick={() => onToggleMeal(meal.id)} style={{
                  width: 34, height: 34, borderRadius: 4, border: `1.5px solid ${done ? C.success : char.color}`,
                  background: done ? `${C.success}22` : 'transparent', cursor: 'pointer',
                  color: done ? C.success : char.color, fontSize: 17,
                }}>{done ? '✓' : '○'}</button>
                <span onClick={() => setExpanded(isExp ? null : meal.id)} style={{ color: C.textDim, fontSize: 14, cursor: 'pointer' }}>{isExp ? '▲' : '▼'}</span>
              </div>
            </div>
            {isExp && (
              <div style={{ marginTop: 12 }}>
                <OrnamentDivider style={{ marginBottom: 10 }} />
                <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 2, marginBottom: 8 }}>ИНГРЕДИЕНТЫ</div>
                {meal.ingredients.map((ing, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                    <div style={{ width: 4, height: 4, background: char.color, transform: 'rotate(45deg)', flexShrink: 0 }} />
                    <span style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontSize: 14 }}>{ing}</span>
                  </div>
                ))}
              </div>
            )}
          </DndCard>
        );
      })}
    </div>
  );
}

// ─── QUESTS ────────────────────────────────────────────────
function QuestsScreen({ character, totalWorkouts, streak, mealStreak }) {
  const char = CHARS[character];
  const quests = useMemo(() => computeQuests(totalWorkouts, streak, mealStreak), [totalWorkouts, streak, mealStreak]);
  const active = quests.filter(q => !q.done);
  const done   = quests.filter(q => q.done);
  const [tab, setTab] = useState('active');

  const QCard = ({ q }) => (
    <DndCard accent={q.done ? C.goldDim : char.color} style={{ marginBottom: 10, opacity: q.done ? 0.8 : 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
            {q.done && <span style={{ color: C.gold }}>✦</span>}
            <span style={{ color: q.done ? C.gold : C.text, fontFamily: 'Cinzel,serif', fontSize: 14 }}>{q.name}</span>
          </div>
          <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 13 }}>{q.desc}</div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0, marginLeft: 12 }}>
          <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 12 }}>+{q.xp}</div>
          <div style={{ color: C.textDim, fontSize: 10 }}>XP</div>
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, height: 6, background: '#1a1208', border: `1px solid ${C.bronze}44`, borderRadius: 2, overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${(q.progress / q.total) * 100}%`,
            background: q.done ? `linear-gradient(90deg,${C.goldDim},${C.gold})` : `linear-gradient(90deg,${char.color}80,${char.color})`,
            transition: 'width 0.6s ease',
          }} />
        </div>
        <span style={{ color: q.done ? C.gold : C.textMuted, fontFamily: 'Cinzel,serif', fontSize: 10, flexShrink: 0 }}>
          {q.done ? '✓' : `${q.progress}/${q.total}`}
        </span>
      </div>
    </DndCard>
  );

  return (
    <div data-screen-label="Quests" style={{ flex: 1, overflowY: 'auto', padding: '0 14px 16px' }}>
      <div style={{ padding: '14px 0 10px' }}>
        <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 3, marginBottom: 5 }}>ЗАДАНИЯ ГИЛЬДИИ</div>
        <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 19 }}>Доска квестов</div>
      </div>
      {/* Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {[['active', `Активные (${active.length})`], ['done', `Выполнено (${done.length})`]].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} style={{
            padding: '6px 12px', borderRadius: 4, cursor: 'pointer',
            border: `1px solid ${tab === id ? char.color : C.bronze + '44'}`,
            background: tab === id ? `${char.color}18` : 'transparent',
            color: tab === id ? char.color : C.textMuted, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 1,
          }}>{label}</button>
        ))}
      </div>
      {(tab === 'active' ? active : done).map(q => <QCard key={q.id} q={q} />)}
      {tab === 'active' && active.length === 0 && (
        <div style={{ textAlign: 'center', padding: '40px 0', color: C.textDim, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 15 }}>
          Все задания выполнены. Легенда.
        </div>
      )}
    </div>
  );
}

// ─── PROFILE ───────────────────────────────────────────────
function ProfileScreen({ character, xp, streak, maxStreak, totalWorkouts, mealStreak, onShowAchievement }) {
  const char = CHARS[character];
  const level = getLevel(xp);
  const rank  = getRank(xp);
  const { current: lvlCur, max: lvlMax } = getLevelProgress(xp);
  const achievements = ACHIEVEMENTS[character] || [];
  const unlocked = getUnlockedAchievements(character, totalWorkouts, streak);
  const nextAch = achievements.find(a => !unlocked.has(a.id));

  const stats = [
    { label: 'Тренировок всего', value: totalWorkouts, icon: '⚔️' },
    { label: 'Серия питания',    value: `${mealStreak} дн.`,  icon: '🍽️' },
    { label: 'Текущая серия',   value: `${streak} дн.`,  icon: '🔥' },
    { label: 'Рекорд серии',    value: `${maxStreak} дн.`, icon: '🏆' },
  ];

  return (
    <div data-screen-label="Profile" style={{ flex: 1, overflowY: 'auto', padding: '0 14px 16px' }}>
      {/* Hero */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 0 14px', position: 'relative' }}>
        <div style={{ position: 'absolute', width: 130, height: 130, borderRadius: '50%', background: `radial-gradient(ellipse,${char.color}28,transparent 70%)`, top: 12 }} />
        {character === 'byut' ? <ByutPortrait size={108} /> : <ZentPortrait size={108} />}
        <div style={{ marginTop: 8, textAlign: 'center' }}>
          <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 22, letterSpacing: 2 }}>{char.name}</div>
          <div style={{ color: char.color, fontFamily: 'Cinzel,serif', fontSize: 10, letterSpacing: 2, marginTop: 4 }}>{rank.icon} {rank.name} · Уровень {level}</div>
        </div>
      </div>

      <OrnamentDivider style={{ marginBottom: 12 }} />
      <XPBar current={lvlCur} max={lvlMax} color={char.color} style={{ marginBottom: 14 }} />

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 14 }}>
        {stats.map(s => (
          <DndCard key={s.label} style={{ padding: '11px 12px' }}>
            <div style={{ fontSize: 16, marginBottom: 4 }}>{s.icon}</div>
            <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 19, lineHeight: 1 }}>{s.value}</div>
            <div style={{ color: C.textDim, fontFamily: 'Crimson Text,serif', fontSize: 12, marginTop: 4, lineHeight: 1.3 }}>{s.label}</div>
          </DndCard>
        ))}
      </div>

      {/* Next achievement hint */}
      {nextAch && (
        <DndCard accent={C.bronze} style={{ marginBottom: 14, padding: '10px 14px' }}>
          <div style={{ color: C.textDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 2, marginBottom: 6 }}>СЛЕДУЮЩЕЕ ДОСТИЖЕНИЕ</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 24, filter: 'grayscale(1)', opacity: 0.5 }}>{nextAch.icon}</span>
            <div>
              <div style={{ color: C.textMuted, fontFamily: 'Cinzel,serif', fontSize: 13 }}>{nextAch.name}</div>
              <div style={{ color: C.textDim, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 12, marginTop: 2 }}>
                {nextAch.req.workouts && `${totalWorkouts}/${nextAch.req.workouts} тренировок`}
                {nextAch.req.streak   && `${streak}/${nextAch.req.streak} дней подряд`}
              </div>
            </div>
          </div>
          <div style={{ marginTop: 8, height: 5, background: '#1a1208', border: `1px solid ${C.bronze}44`, borderRadius: 2, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${Math.min(100, nextAch.req.workouts
                ? (totalWorkouts / nextAch.req.workouts) * 100
                : (streak / nextAch.req.streak) * 100)}%`,
              background: `linear-gradient(90deg,${char.color}80,${char.color})`,
            }} />
          </div>
        </DndCard>
      )}

      {/* Achievements grid */}
      <div style={{ color: C.goldDim, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 3, marginBottom: 10 }}>ДОСТИЖЕНИЯ · {unlocked.size}/{achievements.length}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 16 }}>
        {achievements.map(ach => {
          const isUnlocked = unlocked.has(ach.id);
          return (
            <div key={ach.id} onClick={() => isUnlocked && onShowAchievement(ach)}
              style={{
                background: isUnlocked ? `${C.gold}14` : C.surface,
                border: `1px solid ${isUnlocked ? C.gold : C.bronze + '28'}`,
                borderRadius: 8, padding: '12px 6px', textAlign: 'center', cursor: isUnlocked ? 'pointer' : 'default',
                transition: 'all 0.2s', position: 'relative', overflow: 'hidden',
              }}>
              {!isUnlocked && (
                <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🔒</div>
              )}
              <div style={{ fontSize: 22, marginBottom: 4, filter: isUnlocked ? 'none' : 'grayscale(1)', opacity: isUnlocked ? 1 : 0.4 }}>{ach.icon}</div>
              <div style={{ color: isUnlocked ? C.gold : C.textDim, fontFamily: 'Cinzel,serif', fontSize: 9, lineHeight: 1.4 }}>{ach.name}</div>
            </div>
          );
        })}
      </div>

      {/* Lore */}
      <DndCard>
        <div style={{ color: C.textMuted, fontFamily: 'Crimson Text,serif', fontStyle: 'italic', fontSize: 14, lineHeight: 1.7, textAlign: 'center' }}>«{char.fullBio}»</div>
      </DndCard>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "demoXP": 420,
  "demoStreak": 3,
  "demoMaxStreak": 7,
  "demoWorkouts": 4
}/*EDITMODE-END*/;

function App() {
  const load = () => { try { return JSON.parse(localStorage.getItem('sf_v2') || '{}'); } catch { return {}; } };
  const tweaks = { ...TWEAK_DEFAULTS };
  const saved = load();
  const todayKey = getTodayKey();
  const weekKey  = getWeekKey();

  // ── State ──
  const [screen,       setScreen]       = useState(saved.screen || 'select');
  const [character,    setCharacter]    = useState(saved.character || null);
  const [xp,           setXP]           = useState(saved.xp ?? tweaks.demoXP);
  const [streak,       setStreak]       = useState(saved.streak ?? tweaks.demoStreak);
  const [maxStreak,    setMaxStreak]    = useState(saved.maxStreak ?? tweaks.demoMaxStreak);
  const [totalWorkouts,setTotalW]       = useState(saved.totalWorkouts ?? tweaks.demoWorkouts);
  const [mealStreak,   setMealStreak]   = useState(saved.mealStreak ?? 0);

  // exercisesDone: Set of IDs — weekly reset
  const [exercisesDone, setExDone] = useState(() => {
    if (saved.weekKey !== weekKey) return new Set();
    return new Set(saved.exercisesDone || []);
  });

  // mealsDone: Set of meal IDs — daily reset
  const [mealsDone, setMealDone] = useState(() => {
    if (saved.todayKey !== todayKey) return new Set();
    return new Set(saved.mealsDone || []);
  });

  // popup state
  const [quote,       setQuote]       = useState(null);
  const [achievement, setAchievement] = useState(null);
  const [xpFloats,    setXpFloats]    = useState([]);
  const [tweakOpen,   setTweakOpen]   = useState(false);

  // ── Persist ──
  useEffect(() => {
    localStorage.setItem('sf_v2', JSON.stringify({
      screen, character, xp, streak, maxStreak, totalWorkouts, mealStreak,
      weekKey, todayKey,
      exercisesDone: [...exercisesDone],
      mealsDone:     [...mealsDone],
    }));
  }, [screen, character, xp, streak, maxStreak, totalWorkouts, mealStreak, exercisesDone, mealsDone]);

  // ── Tweaks protocol ──
  useEffect(() => {
    const handler = e => {
      if (e.data?.type === '__activate_edit_mode')   setTweakOpen(true);
      if (e.data?.type === '__deactivate_edit_mode') setTweakOpen(false);
    };
    window.addEventListener('message', handler);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', handler);
  }, []);

  // ── Achievement check ──
  const prevUnlocked = useRef(new Set());
  useEffect(() => {
    if (!character) return;
    const cur = getUnlockedAchievements(character, totalWorkouts, streak);
    const newly = [...cur].filter(id => !prevUnlocked.current.has(id));
    if (newly.length > 0) {
      const ach = (ACHIEVEMENTS[character] || []).find(a => a.id === newly[0]);
      if (ach) setTimeout(() => setAchievement(ach), 800);
    }
    prevUnlocked.current = cur;
  }, [totalWorkouts, streak, character]);

  // ── Helpers ──
  const addXP = useCallback(amount => {
    setXP(p => p + amount);
    const id = Date.now() + Math.random();
    setXpFloats(p => [...p, { id, amount }]);
  }, []);

  const handleCharSelect = id => { setCharacter(id); setScreen('home'); };

  const toggleExercise = useCallback(id => {
    setExDone(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); }
      else { next.add(id); addXP(15); }
      return next;
    });
  }, [addXP]);

  const toggleMeal = useCallback(id => {
    setMealDone(prev => {
      const next = new Set(prev);
      if (next.has(id)) { next.delete(id); }
      else {
        next.add(id); addXP(8);
        // check if all meals done → meal streak
        const nutrition = getNutrition(character);
        if (nutrition.meals.every(m => next.has(m.id))) {
          setMealStreak(s => s + 1);
        }
      }
      return next;
    });
  }, [addXP, character]);

  const handleWorkoutComplete = useCallback(() => {
    addXP(50);
    setTotalW(p => p + 1);
    const newStreak = streak + 1;
    setStreak(newStreak);
    setMaxStreak(p => Math.max(p, newStreak));
  }, [addXP, streak]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: C.bg, overflow: 'hidden', position: 'relative' }}>
      {/* XP floats */}
      {xpFloats.map(f => (
        <XPFloat key={f.id} amount={f.amount} color={character ? CHARS[character].color : C.gold}
          onDone={() => setXpFloats(p => p.filter(x => x.id !== f.id))} />
      ))}

      {/* Popups */}
      {quote && character && <CharacterQuotePopup character={character} quote={quote} onClose={() => setQuote(null)} />}
      {achievement && character && <AchievementPopup achievement={achievement} character={character} onClose={() => setAchievement(null)} />}

      {/* Screens */}
      {screen === 'select' && <CharacterSelectScreen onSelect={handleCharSelect} />}
      {screen !== 'select' && character && (
        <>
          <div style={{ flex: 1, overflowY: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {screen === 'home' &&
              <HomeScreen character={character} xp={xp} streak={streak}
                exercisesDone={exercisesDone} mealsDone={mealsDone}
                onToggleExercise={toggleExercise} onToggleMeal={toggleMeal}
                onShowQuote={setQuote} />}
            {screen === 'workout' &&
              <WorkoutScreen character={character} exercisesDone={exercisesDone}
                onToggleExercise={toggleExercise}
                onWorkoutComplete={handleWorkoutComplete}
                onShowQuote={setQuote} />}
            {screen === 'nutrition' &&
              <NutritionScreen character={character} mealsDone={mealsDone} onToggleMeal={toggleMeal} />}
            {screen === 'quests' &&
              <QuestsScreen character={character} totalWorkouts={totalWorkouts} streak={streak} mealStreak={mealStreak} />}
            {screen === 'profile' &&
              <ProfileScreen character={character} xp={xp} streak={streak} maxStreak={maxStreak}
                totalWorkouts={totalWorkouts} mealStreak={mealStreak}
                onShowAchievement={setAchievement} />}
          </div>
          <BottomNav screen={screen} onChange={setScreen} character={character} />
        </>
      )}

      {/* Tweaks panel */}
      {tweakOpen && (
        <div style={{
          position: 'absolute', bottom: 68, right: 12, background: '#201508',
          border: `1px solid ${C.bronze}`, borderRadius: 8, padding: '14px 16px', width: 210, zIndex: 900,
          boxShadow: '0 8px 32px rgba(0,0,0,0.7)',
        }}>
          <div style={{ color: C.gold, fontFamily: 'Cinzel,serif', fontSize: 11, letterSpacing: 2, marginBottom: 12 }}>Tweaks</div>
          {character && (
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: C.textDim, fontSize: 10, marginBottom: 6, fontFamily: 'Cinzel,serif', letterSpacing: 1 }}>НАСТАВНИК</div>
              {['byut', 'zent'].map(id => (
                <button key={id} onClick={() => setCharacter(id)} style={{
                  display: 'block', width: '100%', marginBottom: 4, padding: '5px 10px',
                  background: character === id ? `${CHARS[id].color}22` : 'transparent',
                  border: `1px solid ${character === id ? CHARS[id].color : C.bronze + '40'}`,
                  borderRadius: 4, color: character === id ? CHARS[id].color : C.textMuted,
                  fontFamily: 'Cinzel,serif', fontSize: 9, cursor: 'pointer', textAlign: 'left',
                }}>{CHARS[id].name} — {CHARS[id].class}</button>
              ))}
            </div>
          )}
          {[
            ['XP', xp, setXP, 0, 4000, 50],
            ['Серия дней', streak, setStreak, 0, 30, 1],
            ['Тренировок', totalWorkouts, setTotalW, 0, 30, 1],
          ].map(([label, val, setter, min, max, step]) => (
            <div key={label} style={{ marginBottom: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ color: C.textDim, fontSize: 10, fontFamily: 'Cinzel,serif' }}>{label}</span>
                <span style={{ color: C.textMuted, fontSize: 10 }}>{val}</span>
              </div>
              <input type="range" min={min} max={max} step={step} value={val}
                onChange={e => setter(Number(e.target.value))}
                style={{ width: '100%', accentColor: character ? CHARS[character].color : C.gold }} />
            </div>
          ))}
          <OrnamentDivider style={{ margin: '8px 0 10px' }} />
          <button onClick={() => { setScreen('select'); setCharacter(null); localStorage.removeItem('sf_v2'); }} style={{
            width: '100%', padding: '5px 0', background: 'transparent',
            border: `1px solid ${C.bronze}44`, borderRadius: 4,
            color: C.textMuted, fontFamily: 'Cinzel,serif', fontSize: 9, letterSpacing: 1, cursor: 'pointer',
          }}>↩ СМЕНИТЬ ПЕРСОНАЖА</button>
        </div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
