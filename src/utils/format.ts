/**
 * Shared value formatters used by the on-screen recaps and the PDF exporter,
 * so labels stay perfectly in sync.
 */
import type {
  Trend,
  VsNational,
  DistanceRange,
  PopulationRange,
  UnemploymentRange,
  DomRange,
  ItemRow,
} from '../types/market'
import {
  TREND_LABELS,
  VS_NATIONAL_LABELS,
  DISTANCE_LABELS,
  POPULATION_LABELS,
  UNEMPLOYMENT_LABELS,
  DOM_LABELS,
} from '../types/market'

/** Fallback for empty text fields. */
export const val = (s: string) => (s.trim() ? s.trim() : '—')

export const trend = (t: Trend | null) => (t ? TREND_LABELS[t] : '—')
export const vsNat = (v: VsNational | null) => (v ? VS_NATIONAL_LABELS[v] : '—')
export const yesNo = (b: boolean | null) => (b === null ? '—' : b ? 'כן' : 'לא')
export const dist = (d: DistanceRange | null) => (d ? DISTANCE_LABELS[d] : '—')
export const pop = (p: PopulationRange | null) => (p ? POPULATION_LABELS[p] : '—')
export const unemployment = (u: UnemploymentRange | null) =>
  u ? UNEMPLOYMENT_LABELS[u] : '—'
export const dom = (d: DomRange | null) => (d ? DOM_LABELS[d] : '—')

/** Format a single item row as "primary — secondary" (secondary optional). */
export function rowText(item: ItemRow): string {
  const primary = item.primary.trim()
  const secondary = item.secondary.trim()
  if (!primary) return ''
  return secondary ? `${primary} — ${secondary}` : primary
}

/** Non-empty item rows formatted as text lines. */
export function rowsText(items: ItemRow[]): string[] {
  return items.map(rowText).filter(Boolean)
}
