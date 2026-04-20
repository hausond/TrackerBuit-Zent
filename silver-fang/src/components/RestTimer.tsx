import React, { useState, useEffect, useRef } from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { Colors } from '../theme/colors'
import { Typography } from '../theme/typography'
import { Spacing } from '../theme/spacing'

const PRESETS = [30, 60, 90]

export function RestTimer() {
  const [active, setActive] = useState(false)
  const [seconds, setSeconds] = useState(60)
  const [remaining, setRemaining] = useState(60)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (active) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current!)
            setActive(false)
            return 0
          }
          return r - 1
        })
      }, 1000)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [active])

  const start = (sec: number) => {
    setSeconds(sec)
    setRemaining(sec)
    setActive(true)
  }

  const stop = () => {
    setActive(false)
    if (intervalRef.current) clearInterval(intervalRef.current)
    setRemaining(seconds)
  }

  const ratio = seconds > 0 ? remaining / seconds : 0

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Таймер отдыха</Text>
      {!active ? (
        <View style={styles.presets}>
          {PRESETS.map((sec) => (
            <TouchableOpacity key={sec} style={styles.presetBtn} onPress={() => start(sec)} activeOpacity={0.7}>
              <Text style={styles.presetText}>{sec} сек</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={styles.activeTimer}>
          <Text style={styles.countdown}>{remaining}</Text>
          <Text style={styles.countdownSub}>секунд</Text>
          <View style={styles.track}>
            <View style={[styles.fill, { width: `${ratio * 100}%` as any }]} />
          </View>
          <TouchableOpacity style={styles.stopBtn} onPress={stop} activeOpacity={0.7}>
            <Text style={styles.stopText}>Стоп</Text>
          </TouchableOpacity>
        </View>
      )}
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
    borderColor: Colors.borderBronze,
  },
  label: {
    fontFamily: Typography.fontDisplayRegular,
    color: Colors.textMuted,
    fontSize: Typography.sizeTiny,
    letterSpacing: 1,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  presets: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  presetBtn: {
    backgroundColor: Colors.surface,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.borderBronze,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  presetText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.text,
    fontSize: Typography.sizeSmall,
  },
  activeTimer: {
    alignItems: 'center',
  },
  countdown: {
    fontFamily: Typography.fontDisplay,
    color: Colors.gold,
    fontSize: 48,
  },
  countdownSub: {
    fontFamily: Typography.fontBody,
    color: Colors.textMuted,
    fontSize: Typography.sizeSmall,
    marginBottom: Spacing.md,
  },
  track: {
    width: '100%',
    height: 8,
    backgroundColor: Colors.surface,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  fill: {
    height: '100%',
    backgroundColor: Colors.accentZentLight,
    borderRadius: 4,
  },
  stopBtn: {
    backgroundColor: Colors.accentByut,
    borderRadius: 6,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
  },
  stopText: {
    fontFamily: Typography.fontBodyBold,
    color: Colors.text,
    fontSize: Typography.sizeSmall,
  },
})
