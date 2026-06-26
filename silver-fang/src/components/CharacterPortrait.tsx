import React, { useState } from 'react'
import { Image, View } from 'react-native'
import Svg, {
  Circle,
  Ellipse,
  Path,
  Rect,
  Text as SvgText,
  Defs,
  RadialGradient,
  Stop,
} from 'react-native-svg'
import { CharacterId } from '../data/characters'
import { byutPhoto } from '../assets/byutPhotoAsset'

interface Props {
  character: CharacterId
  size?: number
  style?: object
  usePhoto?: boolean
  showLabel?: boolean
}

export function CharacterPortrait({
  character,
  size = 80,
  style,
  usePhoto = true,
  showLabel = true,
}: Props) {
  const [imgError, setImgError] = useState(false)

  if (character === 'byut' && usePhoto && byutPhoto && !imgError) {
    return (
      <View
        style={[
          { width: size, height: size, borderRadius: size / 2, overflow: 'hidden' },
          style,
        ]}
      >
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
      <View style={[{ width: size, height: size * 1.35 }, style]}>
        <ByutSVG size={size} showLabel={showLabel} />
      </View>
    )
  }

  return (
    <View style={[{ width: size, height: size * 1.35 }, style]}>
      <ZentSVG size={size} showLabel={showLabel} />
    </View>
  )
}

function ByutSVG({ size, showLabel }: { size: number; showLabel: boolean }) {
  const uid = React.useMemo(() => Math.random().toString(36).slice(2, 8), [])
  const bg = `byutBg_${uid}`
  const face = `byutFace_${uid}`
  const glow = `byutGlow_${uid}`
  return (
    <Svg width={size} height={size * 1.35} viewBox="0 0 100 135">
      <Defs>
        <RadialGradient id={bg} cx="50%" cy="35%" r="65%">
          <Stop offset="0" stopColor="#3d0a0a" />
          <Stop offset="1" stopColor="#150404" />
        </RadialGradient>
        <RadialGradient id={face} cx="45%" cy="38%" r="60%">
          <Stop offset="0" stopColor="#c0392b" />
          <Stop offset="1" stopColor="#7a1515" />
        </RadialGradient>
        <RadialGradient id={glow} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#e74c3c" stopOpacity="0.3" />
          <Stop offset="1" stopColor="#e74c3c" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width="100" height="135" rx="6" fill={`url(#${bg})`} />
      <Ellipse cx="50" cy="50" rx="46" ry="50" fill={`url(#${glow})`} />
      <Ellipse cx="50" cy="52" rx="34" ry="40" fill="#c8bfa0" opacity="0.5" />
      <Path d="M18,52 Q10,80 16,105 Q24,100 26,78" fill="#ddd0b0" />
      <Path d="M82,52 Q90,80 84,105 Q76,100 74,78" fill="#ccc0a0" opacity="0.8" />
      <Path d="M34,44 Q24,24 32,10 Q40,24 38,42" fill="#8B1010" stroke="#5a0a0a" strokeWidth="0.8" />
      <Path d="M34,44 Q28,26 33,12" fill="#6a0808" opacity="0.5" />
      <Path d="M66,44 Q76,24 68,10 Q60,24 62,42" fill="#8B1010" stroke="#5a0a0a" strokeWidth="0.8" />
      <Path d="M66,44 Q72,26 67,12" fill="#6a0808" opacity="0.5" />
      <Ellipse cx="50" cy="65" rx="28" ry="33" fill={`url(#${face})`} />
      <Path d="M22,48 Q16,64 18,82" fill="none" stroke="#e8dfc0" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      <Path d="M26,44 Q20,60 22,76" fill="none" stroke="#d8cfb0" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <Path d="M78,48 Q84,64 82,82" fill="none" stroke="#d8cfb0" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
      <Path d="M34,54 Q41,50 47,54" fill="none" stroke="#4a0808" strokeWidth="2" strokeLinecap="round" />
      <Path d="M53,54 Q59,50 66,54" fill="none" stroke="#4a0808" strokeWidth="2" strokeLinecap="round" />
      <Ellipse cx="41" cy="62" rx="7" ry="5.5" fill="#120404" />
      <Ellipse cx="59" cy="62" rx="7" ry="5.5" fill="#120404" />
      <Ellipse cx="41" cy="62" rx="4" ry="4" fill="#e74c3c" />
      <Ellipse cx="59" cy="62" rx="4" ry="4" fill="#e74c3c" />
      <Ellipse cx="41" cy="61" rx="2" ry="2" fill="#ff6b5b" opacity="0.6" />
      <Ellipse cx="59" cy="61" rx="2" ry="2" fill="#ff6b5b" opacity="0.6" />
      <Circle cx="43" cy="60" r="1.2" fill="rgba(255,200,200,0.5)" />
      <Circle cx="61" cy="60" r="1.2" fill="rgba(255,200,200,0.5)" />
      <Path d="M48,74 Q50,78 52,74" fill="none" stroke="#7a1818" strokeWidth="1.3" strokeLinecap="round" />
      <Path d="M40,84 Q50,93 62,86" fill="none" stroke="#5a0f0f" strokeWidth="2" strokeLinecap="round" />
      <Path d="M40,84 Q44,88 48,86" fill="#7a1818" opacity="0.4" />
      <Circle cx="21.5" cy="70" r="4" fill="#f0c040" stroke="#a08020" strokeWidth="0.8" />
      <Circle cx="21.5" cy="70" r="2" fill="#ffd060" />
      <Path d="M26,96 Q38,105 50,103 Q62,105 74,96 L80,120 Q50,132 20,120 Z" fill="#120508" />
      <Path d="M42,97 L50,104 L58,97" fill="none" stroke="#2a0a0a" strokeWidth="1.5" />
      <Rect x="72" y="108" width="2.5" height="18" rx="1" fill="#8b6914" />
      <Rect x="69" y="107" width="8" height="3" rx="1" fill="#a08020" />
      {showLabel && (
        <SvgText
          x="50"
          y="132"
          textAnchor="middle"
          fill="#8b2020"
          fontSize="6.5"
          fontFamily="serif"
          letterSpacing="1.5"
          fontWeight="bold"
        >
          РАЗБОЙНИК
        </SvgText>
      )}
    </Svg>
  )
}

function ZentSVG({ size, showLabel }: { size: number; showLabel: boolean }) {
  const uid = React.useMemo(() => Math.random().toString(36).slice(2, 8), [])
  const bg = `zentBg_${uid}`
  const face = `zentFace_${uid}`
  const glow = `zentGlow_${uid}`
  return (
    <Svg width={size} height={size * 1.35} viewBox="0 0 100 135">
      <Defs>
        <RadialGradient id={bg} cx="50%" cy="35%" r="65%">
          <Stop offset="0" stopColor="#081828" />
          <Stop offset="1" stopColor="#040c14" />
        </RadialGradient>
        <RadialGradient id={face} cx="45%" cy="38%" r="60%">
          <Stop offset="0" stopColor="#c8a07a" />
          <Stop offset="1" stopColor="#8a6840" />
        </RadialGradient>
        <RadialGradient id={glow} cx="50%" cy="50%" r="50%">
          <Stop offset="0" stopColor="#3498db" stopOpacity="0.2" />
          <Stop offset="1" stopColor="#3498db" stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Rect width="100" height="135" rx="6" fill={`url(#${bg})`} />
      <Ellipse cx="50" cy="50" rx="46" ry="50" fill={`url(#${glow})`} />
      <Ellipse cx="50" cy="112" rx="42" ry="32" fill="#ccc8b8" />
      <Ellipse cx="50" cy="44" rx="26" ry="27" fill="#252020" />
      <Path d="M28,36 Q26,52 28,66" fill="none" stroke="#aaa090" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <Path d="M32,32 Q30,48 32,60" fill="none" stroke="#888070" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      <Path d="M68,36 Q70,52 68,66" fill="none" stroke="#aaa090" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      <Path d="M50,20 Q48,32 50,44" fill="none" stroke="#888070" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <Ellipse cx="50" cy="68" rx="23" ry="29" fill={`url(#${face})`} />
      <Path d="M37,54 Q50,52 63,54" fill="none" stroke="#7a6040" strokeWidth="0.7" opacity="0.5" />
      <Path d="M39,57 Q50,55 61,57" fill="none" stroke="#7a6040" strokeWidth="0.5" opacity="0.4" />
      <Path d="M27,65 Q30,63 33,65" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.5" />
      <Path d="M67,65 Q70,63 73,65" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.5" />
      <Path d="M33,58 Q40,55 47,58" fill="none" stroke="#3a3020" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M53,58 Q60,55 67,58" fill="none" stroke="#3a3020" strokeWidth="2.5" strokeLinecap="round" />
      <Ellipse cx="40" cy="65" rx="7" ry="5" fill="#0f1a0a" />
      <Ellipse cx="60" cy="65" rx="7" ry="5" fill="#0f1a0a" />
      <Ellipse cx="40" cy="65" rx="4.5" ry="3.5" fill="#2e7d32" />
      <Ellipse cx="60" cy="65" rx="4.5" ry="3.5" fill="#2e7d32" />
      <Ellipse cx="40" cy="64" rx="2" ry="1.8" fill="#4caf50" opacity="0.7" />
      <Ellipse cx="60" cy="64" rx="2" ry="1.8" fill="#4caf50" opacity="0.7" />
      <Circle cx="42" cy="63.5" r="1.2" fill="rgba(200,255,200,0.35)" />
      <Circle cx="62" cy="63.5" r="1.2" fill="rgba(200,255,200,0.35)" />
      <Path d="M33,69 Q40,72 47,69" fill="none" stroke="#7a6040" strokeWidth="1" opacity="0.35" />
      <Path d="M53,69 Q60,72 67,69" fill="none" stroke="#7a6040" strokeWidth="1" opacity="0.35" />
      <Path d="M47,76 Q50,81 53,76" fill="none" stroke="#7a6040" strokeWidth="1.4" strokeLinecap="round" />
      <Path d="M39,78 Q37,85 39,90" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.4" />
      <Path d="M61,78 Q63,85 61,90" fill="none" stroke="#7a6040" strokeWidth="0.8" opacity="0.4" />
      <Path d="M40,90 Q50,89 60,90" fill="none" stroke="#6a4820" strokeWidth="1.8" strokeLinecap="round" />
      <Ellipse cx="50" cy="94" rx="16" ry="6" fill="#2a2018" opacity="0.3" />
      <Path d="M30,98 Q50,110 70,98 L76,120 Q50,132 24,120 Z" fill="#d4d0c0" />
      <Path d="M42,100 L50,108 L58,100" fill="none" stroke="#b8b4a4" strokeWidth="1.5" />
      <Path d="M32,105 Q50,114 68,105" fill="none" stroke="#8b6914" strokeWidth="0.8" opacity="0.6" />
      <Path d="M28,112 Q50,122 72,112" fill="none" stroke="#8b6914" strokeWidth="0.5" opacity="0.4" />
      {showLabel && (
        <SvgText
          x="50"
          y="132"
          textAnchor="middle"
          fill="#2980b9"
          fontSize="6.5"
          fontFamily="serif"
          letterSpacing="1.5"
          fontWeight="bold"
        >
          МОНАХ
        </SvgText>
      )}
    </Svg>
  )
}
