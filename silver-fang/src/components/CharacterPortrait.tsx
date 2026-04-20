import React, { useState } from 'react'
import { Image, View, StyleSheet } from 'react-native'
import Svg, { Circle, Ellipse, Path, Rect, Line, G } from 'react-native-svg'
import { CharacterId } from '../data/characters'
import { Colors } from '../theme/colors'
import { byutPhoto } from '../assets/byutPhotoAsset'

interface Props {
  character: CharacterId
  size?: number
  style?: object
}

export function CharacterPortrait({ character, size = 80, style }: Props) {
  const [imgError, setImgError] = useState(false)

  if (character === 'byut' && byutPhoto && !imgError) {
    return (
      <View style={[{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden' }, style]}>
        <Image
          source={byutPhoto}
          style={{ width: size, height: size }}
          resizeMode="cover"
          onError={() => setImgError(true)}
        />
      </View>
    )
  }

  if (character === 'byut') {
    return (
      <View style={[{ width: size, height: size }, style]}>
        <ByutSVG size={size} />
      </View>
    )
  }

  return (
    <View style={[{ width: size, height: size }, style]}>
      <ZentSVG size={size} />
    </View>
  )
}

// ─── SVG-портрет Бьют (демонитка-разбойница) ───────────────────────────────
function ByutSVG({ size }: { size: number }) {
  const s = size
  return (
    <Svg width={s} height={s} viewBox="0 0 100 100">
      {/* Фон — тёмно-красный */}
      <Circle cx="50" cy="50" r="50" fill={Colors.surface} />
      {/* Аура — красное свечение */}
      <Circle cx="50" cy="50" r="48" fill="none" stroke={Colors.accentByut} strokeWidth="1" opacity="0.3" />

      {/* Тело — тёмное платье */}
      <Path d="M28 100 Q30 65 50 60 Q70 65 72 100 Z" fill="#1a0a0a" />
      {/* Декольте платья */}
      <Path d="M42 60 Q50 67 58 60" fill="none" stroke="#8b6914" strokeWidth="1" />

      {/* Шея */}
      <Rect x="44" y="50" width="12" height="12" fill="#8B2020" />

      {/* Лицо (красная кожа) */}
      <Ellipse cx="50" cy="38" rx="14" ry="16" fill="#C0392B" />

      {/* Рожки */}
      <Path d="M38 28 L34 18 L40 24" fill="#8B1A1A" stroke="#6B0A0A" strokeWidth="0.5" />
      <Path d="M62 28 L66 18 L60 24" fill="#8B1A1A" stroke="#6B0A0A" strokeWidth="0.5" />

      {/* Волосы (белые) */}
      <Path d="M36 34 Q36 22 50 20 Q64 22 64 34" fill="#E8E8E8" />
      <Path d="M36 34 Q33 42 35 50" fill="#D0D0D0" stroke="#E8E8E8" strokeWidth="0.5" />
      <Path d="M64 34 Q67 42 65 50" fill="#D0D0D0" stroke="#E8E8E8" strokeWidth="0.5" />

      {/* Глаза (красные, дерзкие) */}
      <Ellipse cx="43" cy="37" rx="3" ry="2.5" fill="#1a0505" />
      <Ellipse cx="57" cy="37" rx="3" ry="2.5" fill="#1a0505" />
      <Circle cx="43" cy="37" r="1.5" fill="#e74c3c" />
      <Circle cx="57" cy="37" r="1.5" fill="#e74c3c" />
      {/* Блики */}
      <Circle cx="44" cy="36" r="0.6" fill="rgba(255,255,255,0.7)" />
      <Circle cx="58" cy="36" r="0.6" fill="rgba(255,255,255,0.7)" />

      {/* Брови — дерзкие, нахмуренные */}
      <Path d="M39 33 L47 31.5" stroke="#6B1A1A" strokeWidth="1.2" strokeLinecap="round" />
      <Path d="M53 31.5 L61 33" stroke="#6B1A1A" strokeWidth="1.2" strokeLinecap="round" />

      {/* Нос */}
      <Path d="M48 41 Q50 44 52 41" fill="none" stroke="#9B2020" strokeWidth="0.8" />

      {/* Губы — тёмная помада */}
      <Path d="M44 46 Q50 50 56 46" fill="#4a0a0a" />
      <Path d="M44 46 Q50 44 56 46" fill="#6B1010" />

      {/* Серьга — золотая */}
      <Circle cx="35" cy="42" r="2.5" fill="none" stroke={Colors.gold} strokeWidth="1.2" />
      <Circle cx="35" cy="44.5" r="1" fill={Colors.gold} />

      {/* Кинжал на бедре */}
      <Rect x="68" y="72" width="2" height="14" rx="1" fill="#8b8b8b" />
      <Rect x="65" y="70" width="8" height="3" rx="1" fill={Colors.gold} />
    </Svg>
  )
}

// ─── SVG-портрет Зента (монах) ──────────────────────────────────────────────
function ZentSVG({ size }: { size: number }) {
  const s = size
  return (
    <Svg width={s} height={s} viewBox="0 0 100 100">
      <Circle cx="50" cy="50" r="50" fill={Colors.surface} />
      <Circle cx="50" cy="28" r="18" fill="none" stroke={Colors.accentZent} strokeWidth="1.5" strokeDasharray="3 2" opacity="0.6" />
      <Ellipse cx="50" cy="35" rx="13" ry="15" fill="#8B6914" />
      <Ellipse cx="44" cy="33" rx="2.5" ry="2" fill="#1a3a1a" />
      <Ellipse cx="56" cy="33" rx="2.5" ry="2" fill="#1a3a1a" />
      <Circle cx="44" cy="33" r="1.5" fill="#2ecc71" />
      <Circle cx="56" cy="33" r="1.5" fill="#2ecc71" />
      <Path d="M41 29 Q44 27 47 29" stroke="#6a4a1a" strokeWidth="0.8" fill="none" />
      <Path d="M53 29 Q56 27 59 29" stroke="#6a4a1a" strokeWidth="0.8" fill="none" />
      <Line x1="46" y1="39" x2="54" y2="39" stroke="#6a4a1a" strokeWidth="0.8" />
      <Path d="M37 32 Q37 20 50 20 Q63 20 63 32" fill="#2a2a2a" />
      <Path d="M40 25 Q43 20 46 22" stroke="#e8d5b0" strokeWidth="1" fill="none" opacity="0.6" />
      <Path d="M54 22 Q57 20 60 25" stroke="#e8d5b0" strokeWidth="1" fill="none" opacity="0.6" />
      <Path d="M30 55 Q35 50 50 50 Q65 50 70 55 L75 100 L25 100 Z" fill="#e8e0d0" />
      <Path d="M45 60 L50 55 L55 60 L50 65 Z" fill="none" stroke={Colors.accentZent} strokeWidth="1" opacity="0.7" />
      <Line x1="35" y1="70" x2="65" y2="70" stroke={Colors.accentZent} strokeWidth="0.8" opacity="0.5" />
      <Rect x="44" y="48" width="12" height="5" fill="#8B6914" />
      <Path d="M43 42 Q50 48 57 42" fill="#3a3530" />
      <Path d="M46 44 Q50 47 54 44" stroke="#e8d5b0" strokeWidth="0.8" fill="none" opacity="0.5" />
    </Svg>
  )
}

const styles = StyleSheet.create({})
