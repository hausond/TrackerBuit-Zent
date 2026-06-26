// sf-components.jsx — Silver Fang UI Components

// ══════════════════════════════════════════
// BYUT PORTRAIT — Red Demoness
// ══════════════════════════════════════════
function ByutPortrait({ size = 80, style = {} }) {
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 100 135" style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="byutBg" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#3d0a0a"/><stop offset="100%" stopColor="#150404"/>
        </radialGradient>
        <radialGradient id="byutFace" cx="45%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#c0392b"/><stop offset="100%" stopColor="#7a1515"/>
        </radialGradient>
        <radialGradient id="byutGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#e74c3c" stopOpacity="0.3"/><stop offset="100%" stopColor="#e74c3c" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100" height="135" rx="6" fill="url(#byutBg)"/>
      <ellipse cx="50" cy="50" rx="46" ry="50" fill="url(#byutGlow)"/>
      {/* White hair — back layer */}
      <ellipse cx="50" cy="52" rx="34" ry="40" fill="#c8bfa0" opacity="0.5"/>
      <path d="M18,52 Q10,80 16,105 Q24,100 26,78" fill="#ddd0b0"/>
      <path d="M82,52 Q90,80 84,105 Q76,100 74,78" fill="#ccc0a0" opacity="0.8"/>
      {/* Left horn */}
      <path d="M34,44 Q24,24 32,10 Q40,24 38,42" fill="#8B1010" stroke="#5a0a0a" strokeWidth="0.8"/>
      <path d="M34,44 Q28,26 33,12" fill="#6a0808" opacity="0.5"/>
      {/* Right horn */}
      <path d="M66,44 Q76,24 68,10 Q60,24 62,42" fill="#8B1010" stroke="#5a0a0a" strokeWidth="0.8"/>
      <path d="M66,44 Q72,26 67,12" fill="#6a0808" opacity="0.5"/>
      {/* Face */}
      <ellipse cx="50" cy="65" rx="28" ry="33" fill="url(#byutFace)"/>
      {/* White hair — front strands */}
      <path d="M22,48 Q16,64 18,82" fill="none" stroke="#e8dfc0" strokeWidth="6" strokeLinecap="round" opacity="0.9"/>
      <path d="M26,44 Q20,60 22,76" fill="none" stroke="#d8cfb0" strokeWidth="3" strokeLinecap="round" opacity="0.7"/>
      <path d="M78,48 Q84,64 82,82" fill="none" stroke="#d8cfb0" strokeWidth="5" strokeLinecap="round" opacity="0.7"/>
      {/* Eyebrows — arched, skeptical */}
      <path d="M34,54 Q41,50 47,54" fill="none" stroke="#4a0808" strokeWidth="2" strokeLinecap="round"/>
      <path d="M53,54 Q59,50 66,54" fill="none" stroke="#4a0808" strokeWidth="2" strokeLinecap="round"/>
      {/* Eyes */}
      <ellipse cx="41" cy="62" rx="7" ry="5.5" fill="#120404"/>
      <ellipse cx="59" cy="62" rx="7" ry="5.5" fill="#120404"/>
      <ellipse cx="41" cy="62" rx="4" ry="4" fill="#e74c3c"/>
      <ellipse cx="59" cy="62" rx="4" ry="4" fill="#e74c3c"/>
      <ellipse cx="41" cy="61" rx="2" ry="2" fill="#ff6b5b" opacity="0.6"/>
      <ellipse cx="59" cy="61" rx="2" ry="2" fill="#ff6b5b" opacity="0.6"/>
      <circle cx="43" cy="60" r="1.2" fill="rgba(255,200,200,0.5)"/>
      <circle cx="61" cy="60" r="1.2" fill="rgba(255,200,200,0.5)"/>
      {/* Nose */}
      <path d="M48,74 Q50,78 52,74" fill="none" stroke="#7a1818" strokeWidth="1.3" strokeLinecap="round"/>
      {/* Smirk */}
      <path d="M40,84 Q50,93 62,86" fill="none" stroke="#5a0f0f" strokeWidth="2" strokeLinecap="round"/>
      <path d="M40,84 Q44,88 48,86" fill="#7a1818" opacity="0.4"/>
      {/* Gold earring — left */}
      <circle cx="21.5" cy="70" r="4" fill="#f0c040" stroke="#a08020" strokeWidth="0.8"/>
      <circle cx="21.5" cy="70" r="2" fill="#ffd060"/>
      {/* Dress collar */}
      <path d="M26,96 Q38,105 50,103 Q62,105 74,96 L80,120 Q50,132 20,120 Z" fill="#120508"/>
      {/* Neckline */}
      <path d="M42,97 L50,104 L58,97" fill="none" stroke="#2a0a0a" strokeWidth="1.5"/>
      {/* Dagger at hip hint */}
      <rect x="72" y="108" width="2.5" height="18" rx="1" fill="#8b6914"/>
      <rect x="69" y="107" width="8" height="3" rx="1" fill="#a08020"/>
      {/* Label */}
      <text x="50" y="132" textAnchor="middle" fill="#8b2020" fontSize="6.5" fontFamily="serif" letterSpacing="1.5" fontWeight="bold">РАЗБОЙНИК</text>
    </svg>
  );
}

// ══════════════════════════════════════════
// ZENT PORTRAIT — Weathered Monk
// ══════════════════════════════════════════
function ZentPortrait({ size = 80, style = {} }) {
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 100 135" style={style} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="zentBg" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#081828"/><stop offset="100%" stopColor="#040c14"/>
        </radialGradient>
        <radialGradient id="zentFace" cx="45%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#c8a07a"/><stop offset="100%" stopColor="#8a6840"/>
        </radialGradient>
        <radialGradient id="zentGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3498db" stopOpacity="0.2"/><stop offset="100%" stopColor="#3498db" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="100" height="135" rx="6" fill="url(#zentBg)"/>
      <ellipse cx="50" cy="50" rx="46" ry="50" fill="url(#zentGlow)"/>
      {/* Robe — back */}
      <ellipse cx="50" cy="112" rx="42" ry="32" fill="#ccc8b8"/>
      {/* Hair — dark with silver */}
      <ellipse cx="50" cy="44" rx="26" ry="27" fill="#252020"/>
      {/* Silver streaks in hair */}
      <path d="M28,36 Q26,52 28,66" fill="none" stroke="#aaa090" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
      <path d="M32,32 Q30,48 32,60" fill="none" stroke="#888070" strokeWidth="1.5" strokeLinecap="round" opacity="0.6"/>
      <path d="M68,36 Q70,52 68,66" fill="none" stroke="#aaa090" strokeWidth="3" strokeLinecap="round" opacity="0.8"/>
      <path d="M50,20 Q48,32 50,44" fill="none" stroke="#888070" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      {/* Face */}
      <ellipse cx="50" cy="68" rx="23" ry="29" fill="url(#zentFace)"/>
      {/* Forehead lines — tired */}
      <path d="M37,54 Q50,52 63,54" fill="none" stroke="#7a6040" strokeWidth="0.7" opacity="0.5"/>
      <path d="M39,57 Q50,55 61,57" fill="none" stroke="#7a6040" strokeWidth="0.5" opacity="0.4"/>
      {/* Crow's feet */}
      <path d="M27,65 Q30,63 33,65" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.5"/>
      <path d="M67,65 Q70,63 73,65" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.5"/>
      {/* Eyebrows — heavy, tired */}
      <path d="M33,58 Q40,55 47,58" fill="none" stroke="#3a3020" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M53,58 Q60,55 67,58" fill="none" stroke="#3a3020" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Eyes — green, slightly weary */}
      <ellipse cx="40" cy="65" rx="7" ry="5" fill="#0f1a0a"/>
      <ellipse cx="60" cy="65" rx="7" ry="5" fill="#0f1a0a"/>
      <ellipse cx="40" cy="65" rx="4.5" ry="3.5" fill="#2e7d32"/>
      <ellipse cx="60" cy="65" rx="4.5" ry="3.5" fill="#2e7d32"/>
      <ellipse cx="40" cy="64" rx="2" ry="1.8" fill="#4caf50" opacity="0.7"/>
      <ellipse cx="60" cy="64" rx="2" ry="1.8" fill="#4caf50" opacity="0.7"/>
      <circle cx="42" cy="63.5" r="1.2" fill="rgba(200,255,200,0.35)"/>
      <circle cx="62" cy="63.5" r="1.2" fill="rgba(200,255,200,0.35)"/>
      {/* Under-eye shadow */}
      <path d="M33,69 Q40,72 47,69" fill="none" stroke="#7a6040" strokeWidth="1" opacity="0.35"/>
      <path d="M53,69 Q60,72 67,69" fill="none" stroke="#7a6040" strokeWidth="1" opacity="0.35"/>
      {/* Nose */}
      <path d="M47,76 Q50,81 53,76" fill="none" stroke="#7a6040" strokeWidth="1.4" strokeLinecap="round"/>
      {/* Nasolabial folds */}
      <path d="M39,78 Q37,85 39,90" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.4"/>
      <path d="M61,78 Q63,85 61,90" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.4"/>
      {/* Mouth — tired, closed */}
      <path d="M40,90 Q50,89 60,90" fill="none" stroke="#6a4820" strokeWidth="1.8" strokeLinecap="round"/>
      {/* Stubble */}
      <ellipse cx="50" cy="94" rx="16" ry="6" fill="#2a2018" opacity="0.3"/>
      {/* White robe collar with pattern */}
      <path d="M30,98 Q50,110 70,98 L76,120 Q50,132 24,120 Z" fill="#d4d0c0"/>
      <path d="M42,100 L50,108 L58,100" fill="none" stroke="#b8b4a4" strokeWidth="1.5"/>
      {/* Robe decorative border */}
      <path d="M32,105 Q50,114 68,105" fill="none" stroke="#8b6914" strokeWidth="0.8" opacity="0.6"/>
      <path d="M28,112 Q50,122 72,112" fill="none" stroke="#8b6914" strokeWidth="0.5" opacity="0.4"/>
      {/* Label */}
      <text x="50" y="132" textAnchor="middle" fill="#2980b9" fontSize="6.5" fontFamily="serif" letterSpacing="1.5" fontWeight="bold">МОНАХ</text>
    </svg>
  );
}

// ══════════════════════════════════════════
// XP BAR — Ink-fill animation
// ══════════════════════════════════════════
function XPBar({ current, max, color, showLabel = true, height = 10, style = {} }) {
  const [rendered, setRendered] = React.useState(0);
  const pct = Math.min(100, (current / max) * 100);
  React.useEffect(() => { const t = setTimeout(() => setRendered(pct), 80); return () => clearTimeout(t); }, [pct]);
  const col = color || C.gold;
  return (
    <div style={style}>
      {showLabel && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ color: col, fontFamily: 'Cinzel,serif', fontSize: 10, letterSpacing: 1.5 }}>ОПЫТ</span>
          <span style={{ color: C.textMuted, fontFamily: 'Cinzel,serif', fontSize: 10 }}>{current} / {max}</span>
        </div>
      )}
      <div style={{ height, background: '#1a1208', border: `1px solid ${C.bronze}66`, borderRadius: 2, overflow: 'hidden', position: 'relative' }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: `${rendered}%`,
          background: `linear-gradient(90deg, ${col}80, ${col}dd, ${col})`,
          boxShadow: `0 0 10px ${col}88, 0 0 4px ${col}`,
          transition: 'width 1s cubic-bezier(0.16,1,0.3,1)',
          borderRadius: '1px 0 0 1px',
        }}/>
        {/* Runic tick marks */}
        {[25, 50, 75].map(p => (
          <div key={p} style={{ position: 'absolute', left: `${p}%`, top: 0, bottom: 0, width: 1, background: `${C.bronze}55` }}/>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// RUNIC CHECKBOX
// ══════════════════════════════════════════
function RunicCheckbox({ checked, onChange, label, sublabel, xp, style = {} }) {
  return (
    <div onClick={onChange} style={{
      display: 'flex', alignItems: 'center', gap: 12, padding: '9px 10px',
      cursor: 'pointer', borderRadius: 4, transition: 'background 0.2s',
      background: checked ? `${C.success}14` : 'transparent',
      border: `1px solid ${checked ? C.success + '40' : 'transparent'}`,
      ...style,
    }}>
      {/* Diamond seal */}
      <div style={{
        width: 22, height: 22, flexShrink: 0, position: 'relative',
        transform: 'rotate(45deg)',
        border: `1.5px solid ${checked ? C.success : C.bronze}`,
        background: checked ? `${C.success}30` : `${C.bronze}10`,
        transition: 'all 0.25s',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {checked && <div style={{ width: 9, height: 9, background: C.success, borderRadius: 1 }}/>}
        {!checked && <>
          <div style={{ position:'absolute', top:-2.5, left:-2.5, width:4, height:4, border:`1px solid ${C.bronze}80`, background: C.bg }}/>
          <div style={{ position:'absolute', top:-2.5, right:-2.5, width:4, height:4, border:`1px solid ${C.bronze}80`, background: C.bg }}/>
          <div style={{ position:'absolute', bottom:-2.5, left:-2.5, width:4, height:4, border:`1px solid ${C.bronze}80`, background: C.bg }}/>
          <div style={{ position:'absolute', bottom:-2.5, right:-2.5, width:4, height:4, border:`1px solid ${C.bronze}80`, background: C.bg }}/>
        </>}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: checked ? C.textMuted : C.text, fontFamily: 'Crimson Text,serif', fontSize: 15, lineHeight: 1.3, textDecoration: checked ? 'line-through' : 'none', transition: 'all 0.2s' }}>{label}</div>
        {sublabel && <div style={{ color: C.textDim, fontSize: 11, fontFamily: 'Crimson Text,serif', marginTop: 1 }}>{sublabel}</div>}
      </div>
      {xp && <span style={{ color: checked ? C.success : C.gold, fontFamily: 'Cinzel,serif', fontSize: 10, letterSpacing: 1, flexShrink: 0 }}>+{xp}</span>}
    </div>
  );
}

// ══════════════════════════════════════════
// DND CARD — Wooden frame with corner ornaments
// ══════════════════════════════════════════
function DndCard({ children, accent, style = {} }) {
  const a = accent || C.bronze;
  return (
    <div style={{
      background: C.surface,
      border: `1px solid ${a}50`,
      borderRadius: 8, padding: 16, position: 'relative',
      boxShadow: `inset 0 1px 0 ${C.surfaceLight}80, 0 4px 16px rgba(0,0,0,0.5)`,
      ...style,
    }}>
      {/* Corner ornaments */}
      {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v,h]) => (
        <div key={v+h} style={{
          position:'absolute', [v]:5, [h]:5, width:10, height:10,
          borderTop: v==='top' ? `1px solid ${a}` : 'none',
          borderBottom: v==='bottom' ? `1px solid ${a}` : 'none',
          borderLeft: h==='left' ? `1px solid ${a}` : 'none',
          borderRight: h==='right' ? `1px solid ${a}` : 'none',
        }}/>
      ))}
      {children}
    </div>
  );
}

// ══════════════════════════════════════════
// ORNAMENT DIVIDER
// ══════════════════════════════════════════
function OrnamentDivider({ style = {} }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:8, ...style }}>
      <div style={{ flex:1, height:1, background:`linear-gradient(90deg,transparent,${C.bronze}80)` }}/>
      <svg width="18" height="10" viewBox="0 0 18 10">
        <polygon points="9,0 12,4.5 18,5 12,5.5 9,10 6,5.5 0,5 6,4.5" fill={C.goldDim} opacity="0.9"/>
      </svg>
      <div style={{ flex:1, height:1, background:`linear-gradient(90deg,${C.bronze}80,transparent)` }}/>
    </div>
  );
}

// ══════════════════════════════════════════
// STREAK BADGE
// ══════════════════════════════════════════
function StreakBadge({ streak, style = {} }) {
  return (
    <div style={{ display:'inline-flex', alignItems:'center', gap:5, background:`${C.streak}1a`, border:`1px solid ${C.streak}60`, borderRadius:20, padding:'4px 10px', ...style }}>
      <span style={{ fontSize:13 }}>🔥</span>
      <span style={{ color:C.streak, fontFamily:'Cinzel,serif', fontSize:13, fontWeight:700 }}>{streak}</span>
      <span style={{ color:C.textMuted, fontSize:11 }}>дней подряд</span>
    </div>
  );
}

// ══════════════════════════════════════════
// CHARACTER QUOTE POPUP
// ══════════════════════════════════════════
function CharacterQuotePopup({ character, quote, onClose }) {
  if (!quote || !character) return null;
  const char = CHARS[character];
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', display:'flex', alignItems:'flex-end', justifyContent:'center', padding:'0 16px 80px', zIndex:500, animation:'fadeIn 0.2s ease' }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: C.surface, border:`2px solid ${char.color}80`,
        borderRadius:12, padding:20, maxWidth:380, width:'100%',
        boxShadow:`0 0 40px ${char.color}44`, animation:'slideUp 0.3s ease',
      }}>
        <div style={{ display:'flex', gap:14, alignItems:'flex-start' }}>
          {character === 'byut' ? <ByutPortrait size={52}/> : <ZentPortrait size={52}/>}
          <div style={{ flex:1, paddingTop:4 }}>
            <div style={{ color:char.color, fontFamily:'Cinzel,serif', fontSize:12, letterSpacing:1, marginBottom:8 }}>{char.name} · {char.class}</div>
            <div style={{ color:C.text, fontFamily:'Crimson Text,serif', fontStyle:'italic', fontSize:16, lineHeight:1.6 }}>«{quote}»</div>
          </div>
        </div>
        <div style={{ textAlign:'right', marginTop:12, color:C.textDim, fontSize:11 }}>нажмите, чтобы закрыть</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// ACHIEVEMENT POPUP
// ══════════════════════════════════════════
function AchievementPopup({ achievement, character, onClose }) {
  if (!achievement) return null;
  const char = CHARS[character] || CHARS.byut;
  return (
    <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.85)', display:'flex', alignItems:'center', justifyContent:'center', padding:24, zIndex:600, animation:'fadeIn 0.2s' }}>
      <div style={{
        background:`linear-gradient(160deg, #2d1f0e, #1a1208)`,
        border:`2px solid ${C.gold}`,
        borderRadius:12, padding:'32px 28px', textAlign:'center', maxWidth:300, width:'100%',
        boxShadow:`0 0 80px ${C.gold}44, 0 0 30px ${C.gold}22`,
        animation:'slideUp 0.35s ease',
      }}>
        <div style={{ fontSize:52, marginBottom:10, filter:'drop-shadow(0 0 12px rgba(240,192,64,0.5))' }}>{achievement.icon}</div>
        <div style={{ color:C.goldDim, fontFamily:'Cinzel,serif', fontSize:10, letterSpacing:3, marginBottom:10 }}>ДОСТИЖЕНИЕ ОТКРЫТО</div>
        <div style={{ color:C.gold, fontFamily:'Cinzel,serif', fontSize:20, marginBottom:14, lineHeight:1.3 }}>{achievement.name}</div>
        <OrnamentDivider style={{ marginBottom:14 }}/>
        <div style={{ color:C.textMuted, fontFamily:'Crimson Text,serif', fontStyle:'italic', fontSize:14, lineHeight:1.7 }}>{achievement.lore}</div>
        <div style={{ marginTop:20, color:char.color, fontFamily:'Cinzel,serif', fontSize:10, letterSpacing:2 }}>— {char.name}</div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════
// XP FLOAT
// ══════════════════════════════════════════
function XPFloat({ amount, color, onDone }) {
  React.useEffect(() => { const t = setTimeout(onDone, 1200); return () => clearTimeout(t); }, []);
  return (
    <div style={{
      position:'fixed', bottom:110, right:24, zIndex:400,
      color: color || C.gold, fontFamily:'Cinzel,serif', fontSize:18, fontWeight:700,
      textShadow:`0 0 12px ${color || C.gold}`,
      animation:'xpFloat 1.2s ease forwards',
      pointerEvents:'none',
    }}>+{amount} XP</div>
  );
}

Object.assign(window, { ByutPortrait, ZentPortrait, XPBar, RunicCheckbox, DndCard, OrnamentDivider, StreakBadge, CharacterQuotePopup, AchievementPopup, XPFloat });
