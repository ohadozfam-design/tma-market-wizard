/**
 * LocalStorage persistence for the wizard (form state + current step).
 */
import { createEmptyMarketData, type MarketData } from '../types/market'

const STORAGE_KEY = 'tma-market-wizard:v1'

export interface SavedSession {
  data: MarketData
  index: number
}

export function saveSession(session: SavedSession): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  } catch {
    /* storage unavailable / quota — fail silently */
  }
}

export function loadSession(): SavedSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<SavedSession>
    if (!parsed || typeof parsed !== 'object' || !parsed.data) return null
    return { data: parsed.data as MarketData, index: parsed.index ?? 0 }
  } catch {
    return null
  }
}

export function clearSession(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    /* ignore */
  }
}

/** True when a saved session has meaningful progress worth resuming. */
export function hasProgress(session: SavedSession): boolean {
  if (session.index > 0) return true
  return JSON.stringify(session.data) !== JSON.stringify(createEmptyMarketData())
}
