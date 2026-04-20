export interface RankData {
  name: string
  icon: string
  minLevel: number
  maxLevel: number
  minXP: number
  maxXP: number
}

export const RANKS: RankData[] = [
  { name: 'Новобранец', icon: '🪶', minLevel: 1, maxLevel: 5, minXP: 0, maxXP: 1200 },
  { name: 'Авантюрист', icon: '⚔️', minLevel: 6, maxLevel: 10, minXP: 1200, maxXP: 3500 },
  { name: 'Ветеран', icon: '🛡️', minLevel: 11, maxLevel: 15, minXP: 3500, maxXP: 7000 },
  { name: 'Легенда', icon: '👑', minLevel: 16, maxLevel: 20, minXP: 7000, maxXP: 12000 },
]

export const LEVEL_XP_THRESHOLDS: number[] = (() => {
  const thresholds: number[] = [0]
  for (const rank of RANKS) {
    const levels = rank.maxLevel - rank.minLevel + 1
    const xpRange = rank.maxXP - rank.minXP
    const xpPerLevel = xpRange / levels
    for (let i = 1; i <= levels; i++) {
      thresholds.push(Math.round(rank.minXP + xpPerLevel * i))
    }
  }
  return thresholds
})()

export function getLevelFromXP(xp: number): number {
  for (let level = 19; level >= 0; level--) {
    if (xp >= LEVEL_XP_THRESHOLDS[level]) return level + 1
  }
  return 1
}

export function getRankForLevel(level: number): RankData {
  return RANKS.find((r) => level >= r.minLevel && level <= r.maxLevel) ?? RANKS[0]
}

export function getXPForNextLevel(level: number): number {
  if (level >= 20) return LEVEL_XP_THRESHOLDS[20]
  return LEVEL_XP_THRESHOLDS[level]
}
