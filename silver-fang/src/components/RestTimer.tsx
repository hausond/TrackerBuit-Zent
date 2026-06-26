import React, { useEffect, useRef, useState } from 'react'
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native'
import Svg, { Circle } from 'react-native-svg'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

const STEP_SECONDS = 15
const DEFAULT_SECONDS = 60
const MIN_SECONDS = 15
const MAX_SECONDS = 600
const RADIUS = 34
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

interface TimerState {
  duration: number
  remaining: number
  isRunning: boolean
}

function clampDuration(value: number) {
  return Math.max(MIN_SECONDS, Math.min(MAX_SECONDS, value))
}

function formatTime(totalSeconds: number) {
  const safeSeconds = Math.max(0, totalSeconds)
  const minutes = Math.floor(safeSeconds / 60)
  const seconds = safeSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

interface Props {
  accentColor?: string
}

export function RestTimer({ accentColor }: Props = {}) {
  const [timer, setTimer] = useState<TimerState>({
    duration: DEFAULT_SECONDS,
    remaining: DEFAULT_SECONDS,
    isRunning: false,
  })
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const progressAnim = useRef(new Animated.Value(1)).current

  const { duration, remaining, isRunning } = timer
  const accent = accentColor ?? Colors.accentZentLight

  useEffect(() => {
    const ratio = duration > 0 ? remaining / duration : 0
    Animated.timing(progressAnim, {
      toValue: ratio,
      duration: 300,
      useNativeDriver: false,
    }).start()
  }, [remaining, duration, progressAnim])

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
      return
    }
    intervalRef.current = setInterval(() => {
      setTimer((current) => {
        if (!current.isRunning) return current
        if (current.remaining <= 1) {
          return { ...current, remaining: 0, isRunning: false }
        }
        return { ...current, remaining: current.remaining - 1 }
      })
    }, 1000)
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
        intervalRef.current = null
      }
    }
  }, [isRunning])

  const adjustTime = (delta: number) => {
    setTimer((current) => {
      const nextDuration = clampDuration(current.duration + delta)
      const appliedDelta = nextDuration - current.duration
      const nextRemaining =
        current.remaining === 0 && !current.isRunning
          ? nextDuration
          : Math.max(0, Math.min(nextDuration, current.remaining + appliedDelta))
      return {
        duration: nextDuration,
        remaining: nextRemaining,
        isRunning: nextRemaining === 0 ? false : current.isRunning,
      }
    })
  }

  const toggleTimer = () => {
    setTimer((current) => {
      if (current.isRunning) return { ...current, isRunning: false }
      return {
        ...current,
        remaining: current.remaining === 0 ? current.duration : current.remaining,
        isRunning: true,
      }
    })
  }

  const resetTimer = () => {
    setTimer((current) => ({ ...current, remaining: current.duration, isRunning: false }))
  }

  const mainActionLabel = isRunning ? 'Пауза' : remaining === 0 ? 'Ещё раз' : 'Старт'
  const statusText = isRunning ? 'Идёт отсчёт' : remaining === 0 ? 'Отдых окончен' : 'Шаг 15 секунд'

  const dashOffset = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [CIRCUMFERENCE, 0],
  })

  return (
    <View style={styles.container}>
      <Text style={styles.label}>ТАЙМЕР ОТДЫХА</Text>

      <View style={styles.arcRow}>
        <TouchableOpacity
          style={[styles.adjustBtn, duration <= MIN_SECONDS && styles.adjustBtnDisabled]}
          onPress={() => adjustTime(-STEP_SECONDS)}
          activeOpacity={0.7}
          disabled={duration <= MIN_SECONDS}
        >
          <Text style={styles.adjustSign} allowFontScaling={false}>−</Text>
          <Text style={styles.adjustCaption} allowFontScaling={false}>15 сек</Text>
        </TouchableOpacity>

        <View style={styles.arcWrap}>
          <Svg width={88} height={88} viewBox="0 0 80 80">
            <Circle
              cx="40"
              cy="40"
              r={RADIUS}
              stroke={Colors.surface}
              strokeWidth="4"
              fill="none"
            />
            <AnimatedCircle
              cx="40"
              cy="40"
              r={RADIUS}
              stroke={accent}
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 40 40)"
            />
          </Svg>
          <View style={styles.arcCenter} pointerEvents="none">
            <Text style={styles.timeValue} allowFontScaling={false} numberOfLines={1}>
              {formatTime(remaining)}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.adjustBtn, duration >= MAX_SECONDS && styles.adjustBtnDisabled]}
          onPress={() => adjustTime(STEP_SECONDS)}
          activeOpacity={0.7}
          disabled={duration >= MAX_SECONDS}
        >
          <Text style={styles.adjustSign} allowFontScaling={false}>+</Text>
          <Text style={styles.adjustCaption} allowFontScaling={false}>15 сек</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.status} allowFontScaling={false} numberOfLines={1}>
        {statusText}
      </Text>

      <View style={styles.controlsRow}>
        <TouchableOpacity
          style={[styles.primaryBtn, { backgroundColor: accent }]}
          onPress={toggleTimer}
          activeOpacity={0.8}
        >
          <Text style={styles.primaryBtnText} allowFontScaling={false}>
            {mainActionLabel}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryBtn} onPress={resetTimer} activeOpacity={0.8}>
          <Text style={styles.secondaryBtnText} allowFontScaling={false}>Сброс</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surfaceLight,
    borderRadius: 8,
    padding: Spacing.md,
    marginTop: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.bronze,
  },
  label: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.goldDim,
    fontSize: 9,
    letterSpacing: 3,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  arcRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.sm,
  },
  adjustBtn: {
    width: 56,
    minHeight: 64,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.bronze,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
  },
  adjustBtnDisabled: {
    opacity: 0.4,
  },
  adjustSign: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 26,
    lineHeight: 28,
  },
  adjustCaption: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: 10,
    marginTop: 2,
  },
  arcWrap: {
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },
  arcCenter: {
    position: 'absolute',
    width: 88,
    height: 88,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeValue: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 20,
    letterSpacing: 0,
    textAlign: 'center',
    includeFontPadding: false,
  },
  status: {
    fontFamily: Typography.fontBodyItalic,
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  controlsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  primaryBtn: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.background,
    fontSize: Typography.sizeSmall,
  },
  secondaryBtn: {
    minWidth: 96,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.bronze,
    backgroundColor: Colors.surface,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
  },
})
