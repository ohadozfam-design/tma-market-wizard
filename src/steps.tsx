/**
 * Wizard step definitions (frictionless / structured input).
 *
 * Favours dropdowns, radios, multi-select checkboxes and item rows over free
 * text, with embedded educational context and source links.
 */
import type { JSX } from 'react'
import { Check } from 'lucide-react'
import type { ItemRow, MarketData } from './types/market'
import {
  SOURCE_LABELS,
  DISTANCE_LABELS,
  POPULATION_LABELS,
  UNEMPLOYMENT_LABELS,
  DOM_LABELS,
  ANCHOR_LABELS,
  US_STATES,
  TOP_CITIES_BY_STATE,
  type SourceKey,
  type AnchorKey,
  type DistanceRange,
  type PopulationRange,
  type UnemploymentRange,
  type DomRange,
} from './types/market'
import {
  TextField,
  TextAreaField,
  RadioGroup,
  YesNoToggle,
  CheckList,
  SelectField,
  ItemRows,
  InfoBox,
  FieldLink,
} from './components/fields'

/** Patch helper passed to each step renderer. */
export type Update = (patch: Partial<MarketData>) => void

export interface WizardStep {
  section: string
  title: string
  subtitle?: string
  render: (data: MarketData, update: Update) => JSX.Element
  isComplete: (data: MarketData) => boolean
}

const filled = (v: string) => v.trim().length > 0
const anyRow = (rows: ItemRow[]) => rows.some((r) => r.primary.trim().length > 0)
const setRow = (
  rows: ItemRow[],
  i: number,
  key: 'primary' | 'secondary',
  value: string
): ItemRow[] => rows.map((r, idx) => (idx === i ? { ...r, [key]: value } : r))

export const SECTION = {
  basic: 'פרטי השוק הבסיסיים',
  population: 'אוכלוסייה',
  jobs: 'שוק העבודה',
  crime: 'פשיעה ובטיחות',
  realEstate: 'תנועת נדל״ן',
  infra: 'תשתיות ועסקים',
  suburbs: 'פריפריה ופרברים',
  neighborhoods: 'ניתוח שכונות',
  competition: 'תחרות בשוק',
  sources: 'מקורות שבדקתי',
  summary: 'סיכום כללי',
}

const trendOptions = [
  { value: 'up' as const, label: 'עלייה ↑' },
  { value: 'down' as const, label: 'ירידה ↓' },
  { value: 'stable' as const, label: 'יציב' },
]
const vsNationalOptions = [
  { value: 'high' as const, label: 'גבוה מהממוצע' },
  { value: 'low' as const, label: 'נמוך מהממוצע' },
]
const stateOptions = US_STATES.map((s) => ({ value: s, label: s }))
const distanceOptions = (Object.keys(DISTANCE_LABELS) as DistanceRange[]).map(
  (k) => ({ value: k, label: DISTANCE_LABELS[k] })
)
const populationOptions = (Object.keys(POPULATION_LABELS) as PopulationRange[]).map(
  (k) => ({ value: k, label: POPULATION_LABELS[k] })
)
const unemploymentOptions = (
  Object.keys(UNEMPLOYMENT_LABELS) as UnemploymentRange[]
).map((k) => ({ value: k, label: UNEMPLOYMENT_LABELS[k] }))
const domOptions = (Object.keys(DOM_LABELS) as DomRange[]).map((k) => ({
  value: k,
  label: DOM_LABELS[k],
}))

const ROW_SECONDARY = 'הסבר (אופציונלי)'

export const STEPS: WizardStep[] = [
  /* ===== 1. Basic Info — state first, then city (list + manual) ===== */
  {
    section: SECTION.basic,
    title: 'באיזו מדינה ועיר?',
    subtitle: 'בחרו תחילה את המדינה, ואז את העיר מהרשימה או בהזנה ידנית.',
    isComplete: (d) => filled(d.basicInfo.state) && filled(d.basicInfo.cityOrCounty),
    render: (d, u) => {
      const topCities = d.basicInfo.state
        ? TOP_CITIES_BY_STATE[d.basicInfo.state] ?? []
        : []
      const cityInList = topCities.includes(d.basicInfo.cityOrCounty)
      return (
        <>
          <SelectField
            label="מדינה (State)"
            value={d.basicInfo.state ? d.basicInfo.state : null}
            options={stateOptions}
            placeholder="בחרו מדינה…"
            onChange={(v) =>
              // changing state clears a previously chosen city
              u({ basicInfo: { ...d.basicInfo, state: v, cityOrCounty: '' } })
            }
          />
          <SelectField
            label="עיר מומלצת להשקעה"
            hint="ערים מובילות להשקעה במדינה שנבחרה."
            value={cityInList ? d.basicInfo.cityOrCounty : null}
            options={topCities.map((c) => ({ value: c, label: c }))}
            placeholder={
              d.basicInfo.state ? 'בחרו עיר מהרשימה…' : 'בחרו מדינה תחילה…'
            }
            onChange={(v) => u({ basicInfo: { ...d.basicInfo, cityOrCounty: v } })}
          />
          <TextField
            label="או הזינו עיר / מחוז ידנית"
            value={cityInList ? '' : d.basicInfo.cityOrCounty}
            placeholder="אם העיר שלכם לא ברשימה — הקלידו כאן"
            onChange={(v) => u({ basicInfo: { ...d.basicInfo, cityOrCounty: v } })}
          />
        </>
      )
    },
  },
  {
    section: SECTION.basic,
    title: 'מה המרחק מעיר מרכזית?',
    subtitle: 'מרחק נסיעה (Driving distance) מהעיר הגדולה הקרובה.',
    isComplete: (d) => d.basicInfo.distanceFromMainCity !== null,
    render: (d, u) => (
      <SelectField
        label="מרחק מעיר מרכזית"
        value={d.basicInfo.distanceFromMainCity}
        options={distanceOptions}
        onChange={(v) =>
          u({ basicInfo: { ...d.basicInfo, distanceFromMainCity: v } })
        }
      />
    ),
  },

  /* ===== 2. Population ===== */
  {
    section: SECTION.population,
    title: 'מהי האוכלוסייה כיום?',
    subtitle: 'מקור מומלץ: BestPlaces / City-Data.',
    isComplete: (d) => d.population.current !== null,
    render: (d, u) => (
      <SelectField
        label="טווח אוכלוסייה נוכחי"
        value={d.population.current}
        options={populationOptions}
        onChange={(v) => u({ population: { ...d.population, current: v } })}
      />
    ),
  },
  {
    section: SECTION.population,
    title: 'מהי מגמת האוכלוסייה ב־10 השנים האחרונות?',
    isComplete: (d) => d.population.tenYearTrend !== null,
    render: (d, u) => (
      <RadioGroup
        label="מגמת שינוי ב־10 השנים האחרונות"
        value={d.population.tenYearTrend}
        options={trendOptions}
        onChange={(v) => u({ population: { ...d.population, tenYearTrend: v } })}
      />
    ),
  },
  {
    section: SECTION.population,
    title: 'האם גודל העיר מתאים להשקעה?',
    isComplete: (d) => d.population.minSizeOk !== null,
    render: (d, u) => (
      <>
        <InfoBox>
          אם העיר קטנה מדי, יהיה מאתגר מאוד למצוא מספיק נכסים ועסקאות. מצד שני, בעיר
          גדולה מדי תהיה תחרות קשה מאוד. אנחנו מחפשים את נקודת האיזון.
        </InfoBox>
        <YesNoToggle
          label="האם גודל העיר מאוזן ומתאים להשקעה?"
          value={d.population.minSizeOk}
          onChange={(v) => u({ population: { ...d.population, minSizeOk: v } })}
        />
        <TextAreaField
          label="הערות (אופציונלי)"
          value={d.population.notes}
          placeholder="תובנות נוספות על האוכלוסייה…"
          rows={2}
          onChange={(v) => u({ population: { ...d.population, notes: v } })}
        />
      </>
    ),
  },

  /* ===== 3. Job Market ===== */
  {
    section: SECTION.jobs,
    title: 'מהו מצב התעסוקה?',
    isComplete: (d) =>
      d.jobMarket.unemploymentRate !== null && d.jobMarket.trend !== null,
    render: (d, u) => (
      <>
        <RadioGroup
          label="שיעור אבטלה נוכחי"
          hint={
            <FieldLink href="https://www.bls.gov/charts/metro-area-employment-and-unemployment/metro-area-unemployment-rates-map.htm">
              לחצו כאן לבדיקת נתוני האבטלה בשוק שלכם
            </FieldLink>
          }
          value={d.jobMarket.unemploymentRate}
          options={unemploymentOptions}
          onChange={(v) =>
            u({ jobMarket: { ...d.jobMarket, unemploymentRate: v } })
          }
        />
        <RadioGroup
          label="מגמת שוק העבודה"
          value={d.jobMarket.trend}
          options={trendOptions}
          onChange={(v) => u({ jobMarket: { ...d.jobMarket, trend: v } })}
        />
      </>
    ),
  },
  {
    section: SECTION.jobs,
    title: 'כמה משרות חדשות נוספו?',
    isComplete: (d) => filled(d.jobMarket.newJobs),
    render: (d, u) => (
      <>
        <InfoBox>
          <strong>איך מחפשים?</strong> בשורת החיפוש באתר FRED, פשוט מקלידים את שם
          העיר/שוק שלנו + המילה ‘Nonfarm’ או ‘payrolls’. למשל: Austin Nonfarm או
          Jacksonville payrolls.
        </InfoBox>
        <TextField
          label="משרות חדשות שהתווספו בשנה האחרונה"
          value={d.jobMarket.newJobs}
          placeholder="לדוגמה: ~1,200 משרות"
          autoFocus
          hint={
            <FieldLink href="https://fred.stlouisfed.org/">
              פתחו את FRED – St. Louis Fed
            </FieldLink>
          }
          onChange={(v) => u({ jobMarket: { ...d.jobMarket, newJobs: v } })}
        />
        <TextAreaField
          label="הערות (אופציונלי)"
          value={d.jobMarket.notes}
          placeholder="תובנות נוספות על שוק העבודה…"
          rows={2}
          onChange={(v) => u({ jobMarket: { ...d.jobMarket, notes: v } })}
        />
      </>
    ),
  },

  /* ===== 4. Crime & Safety ===== */
  {
    section: SECTION.crime,
    title: 'מהי מגמת הפשיעה?',
    subtitle: 'מקורות: NeighborhoodScout / CrimeGrade / AreaVibes.',
    isComplete: (d) => d.crimeSafety.crimeTrend !== null,
    render: (d, u) => (
      <RadioGroup
        label="מגמת פשיעה כללית"
        value={d.crimeSafety.crimeTrend}
        options={trendOptions}
        onChange={(v) => u({ crimeSafety: { ...d.crimeSafety, crimeTrend: v } })}
      />
    ),
  },
  {
    section: SECTION.crime,
    title: 'איך הפשיעה משתווה לממוצע הארצי?',
    isComplete: (d) =>
      d.crimeSafety.propertyCrimeVsNational !== null &&
      d.crimeSafety.violentCrimeVsNational !== null,
    render: (d, u) => (
      <>
        <RadioGroup
          label="פשיעה רכושית מול ממוצע ארצי"
          value={d.crimeSafety.propertyCrimeVsNational}
          options={vsNationalOptions}
          onChange={(v) =>
            u({ crimeSafety: { ...d.crimeSafety, propertyCrimeVsNational: v } })
          }
        />
        <RadioGroup
          label="פשיעה אלימה מול ממוצע ארצי"
          value={d.crimeSafety.violentCrimeVsNational}
          options={vsNationalOptions}
          onChange={(v) =>
            u({ crimeSafety: { ...d.crimeSafety, violentCrimeVsNational: v } })
          }
        />
      </>
    ),
  },
  {
    section: SECTION.crime,
    title: 'אילו אזורים בטוחים להשקעה?',
    subtitle: 'הזינו עד 3 מיקודים ספציפיים ושוק/שכונה ממוקדת.',
    isComplete: (d) =>
      filled(d.crimeSafety.zip1) ||
      filled(d.crimeSafety.zip2) ||
      filled(d.crimeSafety.zip3) ||
      filled(d.crimeSafety.specificSubMarket),
    render: (d, u) => (
      <>
        <TextField
          label="מיקוד / זיפ קוד #1"
          value={d.crimeSafety.zip1}
          placeholder="לדוגמה: 44102"
          inputMode="numeric"
          autoFocus
          onChange={(v) => u({ crimeSafety: { ...d.crimeSafety, zip1: v } })}
        />
        <TextField
          label="מיקוד / זיפ קוד #2"
          value={d.crimeSafety.zip2}
          placeholder="לדוגמה: 44107"
          inputMode="numeric"
          onChange={(v) => u({ crimeSafety: { ...d.crimeSafety, zip2: v } })}
        />
        <TextField
          label="מיקוד / זיפ קוד #3"
          value={d.crimeSafety.zip3}
          placeholder="לדוגמה: 44111"
          inputMode="numeric"
          onChange={(v) => u({ crimeSafety: { ...d.crimeSafety, zip3: v } })}
        />
        <TextField
          label="שוק ספציפי / שכונה"
          value={d.crimeSafety.specificSubMarket}
          placeholder="לדוגמה: West Park"
          onChange={(v) =>
            u({ crimeSafety: { ...d.crimeSafety, specificSubMarket: v } })
          }
        />
      </>
    ),
  },

  /* ===== 5. Real Estate Dynamics ===== */
  {
    section: SECTION.realEstate,
    title: 'מהם המחירים בשוק?',
    subtitle: 'מקורות: Zillow, Redfin, Realtor.',
    isComplete: (d) =>
      filled(d.realEstateDynamics.medianHomePrice) &&
      filled(d.realEstateDynamics.priceRange),
    render: (d, u) => (
      <>
        <TextField
          label="מחיר בית חציוני"
          value={d.realEstateDynamics.medianHomePrice}
          placeholder="לדוגמה: $145,000"
          inputMode="numeric"
          autoFocus
          onChange={(v) =>
            u({ realEstateDynamics: { ...d.realEstateDynamics, medianHomePrice: v } })
          }
        />
        <TextField
          label="טווח מחירים"
          value={d.realEstateDynamics.priceRange}
          placeholder="לדוגמה: $90K – $220K"
          onChange={(v) =>
            u({ realEstateDynamics: { ...d.realEstateDynamics, priceRange: v } })
          }
        />
      </>
    ),
  },
  {
    section: SECTION.realEstate,
    title: 'כמה זמן נכסים יושבים בשוק (DOM)?',
    isComplete: (d) => d.realEstateDynamics.medianDom !== null,
    render: (d, u) => (
      <>
        <InfoBox>
          <strong>איך בודקים?</strong> נכנסים לשוק שלנו ב-Zillow, מסננים לנכסים
          שנמכרו (Sold) שדומים לנכסים שאנחנו רוצים לקנות (BuyBox), ומסתכלים
          בהיסטוריית המכירות שלהם כמה זמן לקח להם להימכר. אפשר גם להיעזר ב-AI, זה
          פשוט מאוד.
        </InfoBox>
        <RadioGroup
          label="DOM חציוני (ימים בשוק)"
          value={d.realEstateDynamics.medianDom}
          options={domOptions}
          onChange={(v) =>
            u({ realEstateDynamics: { ...d.realEstateDynamics, medianDom: v } })
          }
        />
      </>
    ),
  },

  /* ===== 6. Infrastructure & Development ===== */
  {
    section: SECTION.infra,
    title: 'אילו השקעות ופרויקטים גדולים קיימים בעיר?',
    isComplete: (d) => anyRow(d.infrastructure.developments),
    render: (d, u) => (
      <>
        <InfoBox>
          הרעיון הוא להבין איפה העירייה משקיעה את הכספים שלה. בשביל לגלות את זה,
          אתם יכולים להיעזר ב-AI ולשאול אילו פרויקטים גדולים מתוכננים בעיר, או פשוט
          לבצע חיפוש מהיר בגוגל.
        </InfoBox>
        <ItemRows
          label="השקעות ופרויקטים גדולים (עד 3)"
          rows={d.infrastructure.developments}
          primaryLabel="סוג הפרויקט / התשתית"
          secondaryLabel={ROW_SECONDARY}
          onChange={(i, key, value) =>
            u({
              infrastructure: {
                ...d.infrastructure,
                developments: setRow(d.infrastructure.developments, i, key, value),
              },
            })
          }
        />
        <TextField
          label="מרכזי קניות גדולים (אופציונלי)"
          value={d.infrastructure.shoppingCenters}
          placeholder="לדוגמה: Walmart, Target, מרכז קניות אזורי"
          onChange={(v) =>
            u({ infrastructure: { ...d.infrastructure, shoppingCenters: v } })
          }
        />
      </>
    ),
  },
  {
    section: SECTION.infra,
    title: 'אילו מוסדות עוגן קיימים באזור?',
    subtitle: 'סמנו את כל מוסדות העוגן הרלוונטיים (לפחות אחד).',
    isComplete: (d) =>
      Object.values(d.infrastructure.anchorsSelected).some(Boolean) ||
      filled(d.infrastructure.anchorsOther),
    render: (d, u) => (
      <>
        <CheckList
          label="מוסדות עוגן"
          items={(Object.keys(ANCHOR_LABELS) as AnchorKey[]).map((key) => ({
            key,
            label: ANCHOR_LABELS[key],
            checked: d.infrastructure.anchorsSelected[key],
          }))}
          onToggle={(key) =>
            u({
              infrastructure: {
                ...d.infrastructure,
                anchorsSelected: {
                  ...d.infrastructure.anchorsSelected,
                  [key as AnchorKey]: !d.infrastructure.anchorsSelected[
                    key as AnchorKey
                  ],
                },
              },
            })
          }
        />
        <TextField
          label="אחר (הזנה ידנית)"
          value={d.infrastructure.anchorsOther}
          placeholder="מוסד עוגן נוסף שלא מופיע ברשימה…"
          onChange={(v) =>
            u({ infrastructure: { ...d.infrastructure, anchorsOther: v } })
          }
        />
      </>
    ),
  },

  /* ===== 7. Suburbs & Periphery ===== */
  {
    section: SECTION.suburbs,
    title: 'אילו פרברים מקיפים את העיר?',
    isComplete: (d) => anyRow(d.suburbsPeriphery.suburbs),
    render: (d, u) => (
      <>
        <InfoBox>
          היכנסו לגוגל מפס, חפשו את העיר המרכזית שלכם, והעתיקו/רישמו את שמות
          הפרברים והערים הגדולות והקרובות ביותר שמקיפות אותה.{' '}
          <FieldLink href="https://maps.google.com">פתחו את Google Maps</FieldLink>
        </InfoBox>
        <ItemRows
          label="פרברים סמוכים (עד 3)"
          rows={d.suburbsPeriphery.suburbs}
          primaryLabel="שם הפרבר"
          secondaryLabel={ROW_SECONDARY}
          onChange={(i, key, value) =>
            u({
              suburbsPeriphery: {
                ...d.suburbsPeriphery,
                suburbs: setRow(d.suburbsPeriphery.suburbs, i, key, value),
              },
            })
          }
        />
        <TextAreaField
          label="הערות (אופציונלי)"
          value={d.suburbsPeriphery.notes}
          placeholder="תובנות נוספות על הפריפריה…"
          rows={2}
          onChange={(v) =>
            u({ suburbsPeriphery: { ...d.suburbsPeriphery, notes: v } })
          }
        />
      </>
    ),
  },

  /* ===== 8. Neighborhood Analysis ===== */
  {
    section: SECTION.neighborhoods,
    title: 'אילו שכונות מומלצות?',
    subtitle: 'בחרו עד 3 שכונות ירוקות/צהובות (טובות להשקעה).',
    isComplete: (d) => anyRow(d.neighborhoodAnalysis.recommended),
    render: (d, u) => (
      <ItemRows
        label="שכונות מומלצות (3)"
        rows={d.neighborhoodAnalysis.recommended}
        primaryLabel="שם השכונה המומלצת"
        secondaryLabel="הסבר/נימוק (אופציונלי)"
        onChange={(i, key, value) =>
          u({
            neighborhoodAnalysis: {
              ...d.neighborhoodAnalysis,
              recommended: setRow(d.neighborhoodAnalysis.recommended, i, key, value),
            },
          })
        }
      />
    ),
  },
  {
    section: SECTION.neighborhoods,
    title: 'מאילו שכונות כדאי להימנע?',
    subtitle: 'בחרו עד 3 שכונות אדומות שכדאי להימנע מהן.',
    isComplete: (d) =>
      d.neighborhoodAnalysis.avoidUnknown || anyRow(d.neighborhoodAnalysis.avoid),
    render: (d, u) => {
      const unknown = d.neighborhoodAnalysis.avoidUnknown
      return (
        <>
          <ItemRows
            label="שכונות להימנע (3)"
            rows={d.neighborhoodAnalysis.avoid}
            primaryLabel="שם השכונה להימנע"
            secondaryLabel="הסבר/נימוק (אופציונלי)"
            onChange={(i, key, value) =>
              u({
                neighborhoodAnalysis: {
                  ...d.neighborhoodAnalysis,
                  avoid: setRow(d.neighborhoodAnalysis.avoid, i, key, value),
                },
              })
            }
          />
          <button
            type="button"
            className={`tma-check tma-skip${unknown ? ' tma-check--active' : ''}`}
            aria-pressed={unknown}
            onClick={() =>
              u({
                neighborhoodAnalysis: {
                  ...d.neighborhoodAnalysis,
                  avoidUnknown: !unknown,
                },
              })
            }
          >
            <span className="tma-check__box" aria-hidden>
              {unknown && <Check size={14} strokeWidth={3} />}
            </span>
            <span>אני עוד לא יודע, אוסיף אחרי</span>
          </button>
        </>
      )
    },
  },

  /* ===== 9. Competition ===== */
  {
    section: SECTION.competition,
    title: 'מהי רמת התחרות בשוק?',
    subtitle: 'האם ישראלים ומשקיעים אחרים כבר “מציפים” את העיר?',
    isComplete: (d) =>
      d.competition.highCompetition !== null &&
      d.competition.opportunityForInnovation !== null,
    render: (d, u) => (
      <>
        <YesNoToggle
          label="האם יש תחרות גבוהה?"
          value={d.competition.highCompetition}
          onChange={(v) =>
            u({ competition: { ...d.competition, highCompetition: v } })
          }
        />
        <YesNoToggle
          label="האם יש מקום לחדשנות והיצע נכסים?"
          value={d.competition.opportunityForInnovation}
          onChange={(v) =>
            u({ competition: { ...d.competition, opportunityForInnovation: v } })
          }
        />
      </>
    ),
  },

  /* ===== 10. Sources Checked ===== */
  {
    section: SECTION.sources,
    title: 'אילו מקורות בדקתם?',
    subtitle: 'סמנו את כל המקורות שעברתם עליהם (לפחות אחד).',
    isComplete: (d) => Object.values(d.sourcesChecked).some(Boolean),
    render: (d, u) => (
      <CheckList
        label="מקורות שבדקתי"
        items={(Object.keys(SOURCE_LABELS) as SourceKey[]).map((key) => ({
          key,
          label: SOURCE_LABELS[key],
          checked: d.sourcesChecked[key],
        }))}
        onToggle={(key) =>
          u({
            sourcesChecked: {
              ...d.sourcesChecked,
              [key as SourceKey]: !d.sourcesChecked[key as SourceKey],
            },
          })
        }
      />
    ),
  },

  /* ===== 11. General Summary ===== */
  {
    section: SECTION.summary,
    title: 'סיכום כללי של השוק',
    subtitle: '5–6 שורות שמסכמות את התובנות וההמלצה שלכם.',
    isComplete: (d) => filled(d.generalSummary.justification),
    render: (d, u) => (
      <TextAreaField
        label="סיכום ונימוק"
        value={d.generalSummary.justification}
        placeholder="סכמו את התובנות המרכזיות על השוק…"
        rows={6}
        autoFocus
        onChange={(v) =>
          u({ generalSummary: { ...d.generalSummary, justification: v } })
        }
      />
    ),
  },
]
