export interface Station {
  id: string
  name: string
  lat: number
  lon: number
  lines: string[]
}

export interface CommuterPass {
  lineName: string
  startStationId: string
  endStationId: string
}

export interface RouteSegment {
  from: string
  to: string
  method: 'train' | 'walk' | 'pass'
  line?: string
  cost: number
  walkMinutes?: number
}

export interface BestPlan {
  totalCost: number
  ticket: string | null
  ticketCost: number
  routes: RouteSegment[]
  advice: string
}

export interface GeminiResponse {
  bestPlan: BestPlan
  comparison: { option: string; cost: number }[]
}

export type Screen = 'settings' | 'main' | 'result'
