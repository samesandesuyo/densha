// 路線別概算運賃テーブル（ICカード運賃ベース）

export type LineType = 'metro' | 'toei' | 'jr' | 'private'

export interface FareZone {
  maxKm: number
  fare: number
}

// 東京メトロ運賃（距離帯別）
export const metroFareZones: FareZone[] = [
  { maxKm: 6,   fare: 180 },
  { maxKm: 11,  fare: 210 },
  { maxKm: 16,  fare: 240 },
  { maxKm: 24,  fare: 270 },
  { maxKm: 32,  fare: 300 },
  { maxKm: 999, fare: 330 },
]

// 都営地下鉄運賃
export const toeiFareZones: FareZone[] = [
  { maxKm: 6,   fare: 180 },
  { maxKm: 11,  fare: 220 },
  { maxKm: 19,  fare: 270 },
  { maxKm: 999, fare: 300 },
]

// JR山手線内運賃
export const jrFareZones: FareZone[] = [
  { maxKm: 3,   fare: 150 },
  { maxKm: 6,   fare: 160 },
  { maxKm: 10,  fare: 200 },
  { maxKm: 15,  fare: 210 },
  { maxKm: 20,  fare: 220 },
  { maxKm: 999, fare: 240 },
]

// 主な私鉄概算運賃（路線ごと）
export const privateFareZones: Record<string, FareZone[]> = {
  '東急東横線': [
    { maxKm: 5,  fare: 140 },
    { maxKm: 10, fare: 200 },
    { maxKm: 15, fare: 230 },
    { maxKm: 999,fare: 260 },
  ],
  '東急田園都市線': [
    { maxKm: 5,  fare: 140 },
    { maxKm: 10, fare: 200 },
    { maxKm: 15, fare: 230 },
    { maxKm: 999,fare: 260 },
  ],
  '東急目黒線': [
    { maxKm: 5,  fare: 140 },
    { maxKm: 10, fare: 200 },
    { maxKm: 999,fare: 230 },
  ],
  '東急大井町線': [
    { maxKm: 5,  fare: 140 },
    { maxKm: 999,fare: 200 },
  ],
  '小田急線': [
    { maxKm: 5,  fare: 140 },
    { maxKm: 10, fare: 200 },
    { maxKm: 20, fare: 240 },
    { maxKm: 999,fare: 280 },
  ],
  '京王線': [
    { maxKm: 5,  fare: 140 },
    { maxKm: 10, fare: 200 },
    { maxKm: 999,fare: 230 },
  ],
  '京王井の頭線': [
    { maxKm: 5,  fare: 140 },
    { maxKm: 999,fare: 200 },
  ],
}

// 路線名から種別を判定
export function getLineType(lineName: string): LineType {
  if (lineName.includes('東京メトロ')) return 'metro'
  if (lineName.startsWith('都営')) return 'toei'
  if (lineName.startsWith('JR')) return 'jr'
  return 'private'
}

// 距離帯から運賃を取得
export function fareFromZones(zones: FareZone[], km: number): number {
  for (const zone of zones) {
    if (km <= zone.maxKm) return zone.fare
  }
  return zones[zones.length - 1].fare
}

// 路線と距離から概算運賃を計算
export function estimateFare(lineName: string, km: number): number {
  const type = getLineType(lineName)
  if (type === 'metro') return fareFromZones(metroFareZones, km)
  if (type === 'toei') return fareFromZones(toeiFareZones, km)
  if (type === 'jr') return fareFromZones(jrFareZones, km)
  // 私鉄
  const privateZones = privateFareZones[lineName]
  if (privateZones) return fareFromZones(privateZones, km)
  // 不明な路線はメトロ準拠
  return fareFromZones(metroFareZones, km)
}

// フリーきっぷ一覧
export const freeTickets = [
  { name: '東京メトロ24hきっぷ',  cost: 600,  description: 'メトロ全線乗り放題（24時間）' },
  { name: '東京メトロ48hきっぷ',  cost: 1200, description: 'メトロ全線乗り放題（48時間）' },
  { name: '東京メトロ72hきっぷ',  cost: 1500, description: 'メトロ全線乗り放題（72時間）' },
  { name: '都営まるごときっぷ',    cost: 700,  description: '都営地下鉄・都バス・荒川線乗り放題' },
  { name: '東京フリーきっぷ',     cost: 1600, description: 'JR東京山手線内＋メトロ＋都営乗り放題' },
]
