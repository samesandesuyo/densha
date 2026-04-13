import type { Station } from '../types'

// Haversine公式で2点間の直線距離(km)を計算
export function haversineKm(
  lat1: number, lon1: number,
  lat2: number, lon2: number
): number {
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180
}

// 徒歩可能距離の閾値（2.5km ≒ 40分）
export const WALK_LIMIT_KM = 2.5

export function isWalkable(km: number): boolean {
  return km <= WALK_LIMIT_KM
}

// km → 徒歩分数（4km/h換算）
export function kmToWalkMinutes(km: number): number {
  return Math.round((km / 4) * 60)
}

export interface StationDistance {
  from: Station
  to: Station
  km: number
  walkable: boolean
  walkMinutes: number
}

// 出発駅と目的地駅の全ペア間距離を計算
export function calcDistances(
  departure: Station,
  destinations: Station[]
): StationDistance[] {
  const all = [departure, ...destinations]
  const result: StationDistance[] = []

  for (let i = 0; i < all.length; i++) {
    for (let j = i + 1; j < all.length; j++) {
      const km = haversineKm(all[i].lat, all[i].lon, all[j].lat, all[j].lon)
      result.push({
        from: all[i],
        to: all[j],
        km: Math.round(km * 100) / 100,
        walkable: isWalkable(km),
        walkMinutes: kmToWalkMinutes(km),
      })
    }
  }

  return result
}
