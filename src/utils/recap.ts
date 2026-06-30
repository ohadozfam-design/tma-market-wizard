/**
 * Builds an ordered, on-screen recap of all sections for the summary screen
 * and the PDF export. Each section carries the wizard step index to jump back
 * to for inline editing ("עריכה").
 */
import type { MarketData } from '../types/market'
import {
  SOURCE_LABELS,
  ANCHOR_LABELS,
  type SourceKey,
  type AnchorKey,
} from '../types/market'
import { STEPS, SECTION } from '../steps'
import {
  val,
  trend,
  vsNat,
  yesNo,
  dist,
  pop,
  unemployment,
  dom,
  rowsText,
} from './format'

export interface RecapItem {
  label: string
  value: string
}

export interface SectionRecap {
  title: string
  stepIndex: number
  items: RecapItem[]
}

/** First wizard step index that belongs to a given section. */
function firstStep(section: string): number {
  const i = STEPS.findIndex((s) => s.section === section)
  return i < 0 ? 0 : i
}

const joinRows = (lines: string[]) => (lines.length ? lines.join(' · ') : '—')

export function buildRecaps(d: MarketData): SectionRecap[] {
  const checkedSources = (Object.keys(SOURCE_LABELS) as SourceKey[])
    .filter((k) => d.sourcesChecked[k])
    .map((k) => SOURCE_LABELS[k])

  const zips = [d.crimeSafety.zip1, d.crimeSafety.zip2, d.crimeSafety.zip3]
    .map((z) => z.trim())
    .filter(Boolean)

  const anchors = (Object.keys(ANCHOR_LABELS) as AnchorKey[])
    .filter((k) => d.infrastructure.anchorsSelected[k])
    .map((k) => ANCHOR_LABELS[k])
  if (d.infrastructure.anchorsOther.trim()) {
    anchors.push(d.infrastructure.anchorsOther.trim())
  }

  return [
    {
      title: SECTION.basic,
      stepIndex: firstStep(SECTION.basic),
      items: [
        { label: 'עיר / מחוז', value: val(d.basicInfo.cityOrCounty) },
        { label: 'מדינה', value: val(d.basicInfo.state) },
        { label: 'מרחק מעיר מרכזית', value: dist(d.basicInfo.distanceFromMainCity) },
      ],
    },
    {
      title: SECTION.population,
      stepIndex: firstStep(SECTION.population),
      items: [
        { label: 'טווח אוכלוסייה', value: pop(d.population.current) },
        { label: 'מגמה ב־10 שנים', value: trend(d.population.tenYearTrend) },
        { label: 'גודל מאוזן להשקעה', value: yesNo(d.population.minSizeOk) },
      ],
    },
    {
      title: SECTION.jobs,
      stepIndex: firstStep(SECTION.jobs),
      items: [
        { label: 'אבטלה', value: unemployment(d.jobMarket.unemploymentRate) },
        { label: 'מגמה', value: trend(d.jobMarket.trend) },
        { label: 'משרות חדשות', value: val(d.jobMarket.newJobs) },
      ],
    },
    {
      title: SECTION.crime,
      stepIndex: firstStep(SECTION.crime),
      items: [
        { label: 'מגמת פשיעה', value: trend(d.crimeSafety.crimeTrend) },
        { label: 'פשיעה רכושית', value: vsNat(d.crimeSafety.propertyCrimeVsNational) },
        { label: 'פשיעה אלימה', value: vsNat(d.crimeSafety.violentCrimeVsNational) },
        { label: 'מיקודים בטוחים', value: zips.length ? zips.join(' · ') : '—' },
        { label: 'שוק / שכונה', value: val(d.crimeSafety.specificSubMarket) },
      ],
    },
    {
      title: SECTION.realEstate,
      stepIndex: firstStep(SECTION.realEstate),
      items: [
        { label: 'מחיר חציוני', value: val(d.realEstateDynamics.medianHomePrice) },
        { label: 'טווח מחירים', value: val(d.realEstateDynamics.priceRange) },
        { label: 'DOM חציוני', value: dom(d.realEstateDynamics.medianDom) },
      ],
    },
    {
      title: SECTION.infra,
      stepIndex: firstStep(SECTION.infra),
      items: [
        {
          label: 'השקעות ופיתוח',
          value: joinRows(rowsText(d.infrastructure.developments)),
        },
        { label: 'מרכזי קניות', value: val(d.infrastructure.shoppingCenters) },
        { label: 'מוסדות עוגן', value: anchors.length ? anchors.join(' · ') : '—' },
      ],
    },
    {
      title: SECTION.suburbs,
      stepIndex: firstStep(SECTION.suburbs),
      items: [
        {
          label: 'פרברים סמוכים',
          value: joinRows(rowsText(d.suburbsPeriphery.suburbs)),
        },
      ],
    },
    {
      title: SECTION.neighborhoods,
      stepIndex: firstStep(SECTION.neighborhoods),
      items: [
        {
          label: '🟢 מומלצות',
          value: joinRows(rowsText(d.neighborhoodAnalysis.recommended)),
        },
        {
          label: '🔴 להימנע',
          value: d.neighborhoodAnalysis.avoidUnknown
            ? 'טרם נקבע — יתווסף בהמשך'
            : joinRows(rowsText(d.neighborhoodAnalysis.avoid)),
        },
      ],
    },
    {
      title: SECTION.competition,
      stepIndex: firstStep(SECTION.competition),
      items: [
        { label: 'תחרות גבוהה', value: yesNo(d.competition.highCompetition) },
        {
          label: 'מקום לחדשנות',
          value: yesNo(d.competition.opportunityForInnovation),
        },
      ],
    },
    {
      title: SECTION.sources,
      stepIndex: firstStep(SECTION.sources),
      items: [
        {
          label: 'מקורות שנבדקו',
          value: checkedSources.length ? checkedSources.join(' · ') : '—',
        },
      ],
    },
    {
      title: SECTION.summary,
      stepIndex: firstStep(SECTION.summary),
      items: [{ label: 'סיכום ונימוק', value: val(d.generalSummary.justification) }],
    },
  ]
}
