import type { CommuterPass } from '../types'

const KEY = 'yozora_commuter_pass_v2'

export function getCommuterPass(): CommuterPass | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as CommuterPass) : null
  } catch {
    return null
  }
}

export function saveCommuterPass(pass: CommuterPass): void {
  localStorage.setItem(KEY, JSON.stringify(pass))
}

export function clearCommuterPass(): void {
  localStorage.removeItem(KEY)
}
