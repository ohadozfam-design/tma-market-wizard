/**
 * TMA – Market Selection Data Model
 * ---------------------------------
 * A single state object mirroring the (refactored) TMA market-selection
 * questionnaire. Optimised for structured input: dropdowns, radios, multi-select
 * checkboxes, and repeatable item rows instead of free text wherever possible.
 */

/** Reusable trend selector: Up / Down / Stable (↑ / ↓ / יציב). */
export type Trend = 'up' | 'down' | 'stable'

/** Reusable comparison vs. the national average (גבוה / נמוך). */
export type VsNational = 'high' | 'low'

/** Driving-distance ranges from the main city. */
export type DistanceRange =
  | 'inCity'
  | 'lt15'
  | '15to30'
  | '30to45'
  | '45to60'
  | 'gt60'

/** Current-population ranges. */
export type PopulationRange =
  | 'lt15k'
  | '15to30k'
  | '30to50k'
  | '50to100k'
  | '100to250k'
  | 'gt250k'

/** Unemployment-rate ranges. */
export type UnemploymentRange = 'lt2' | '2to4' | 'gt4'

/** Days-on-market ranges. */
export type DomRange = 'le10' | '10to20' | '20toMonth' | 'gtMonth'

/** Pre-defined anchor institutions (multi-select). */
export type AnchorKey =
  | 'university'
  | 'hospital'
  | 'militaryBase'
  | 'airport'
  | 'logistics'
  | 'transitHub'
  | 'government'
  | 'seaport'
  | 'corporateHq'
  | 'venue'

/** A generic two-field repeatable row (e.g. development + explanation). */
export interface ItemRow {
  primary: string
  secondary: string
}

/** 1. Basic Market Info – פרטי השוק הבסיסיים */
export interface BasicInfo {
  /** US state (full name, chosen from a dropdown). */
  state: string
  /** City / county (chosen from the top list or typed manually). */
  cityOrCounty: string
  /** Driving-distance range from a major city. */
  distanceFromMainCity: DistanceRange | null
}

/** 2. Population – אוכלוסייה */
export interface Population {
  current: PopulationRange | null
  tenYearTrend: Trend | null
  minSizeOk: boolean | null
  notes: string
}

/** 3. Job Market – שוק העבודה */
export interface JobMarket {
  unemploymentRate: UnemploymentRange | null
  trend: Trend | null
  /** New jobs added in the last year. */
  newJobs: string
  notes: string
}

/** 4. Crime & Safety – פשיעה ובטיחות */
export interface CrimeSafety {
  crimeTrend: Trend | null
  propertyCrimeVsNational: VsNational | null
  violentCrimeVsNational: VsNational | null
  zip1: string
  zip2: string
  zip3: string
  specificSubMarket: string
  notes: string
}

/** 5. Real Estate Dynamics – תנועת נדל״ן */
export interface RealEstateDynamics {
  medianHomePrice: string
  priceRange: string
  medianDom: DomRange | null
  notes: string
}

/** 6. Infrastructure & Development – תשתיות ועסקים */
export interface Infrastructure {
  /** Investments & large projects: type + optional explanation. */
  developments: ItemRow[]
  /** Optional: major shopping centers in the city. */
  shoppingCenters: string
  /** Anchor institutions (multi-select). */
  anchorsSelected: Record<AnchorKey, boolean>
  /** Optional free-text anchor not covered by the checklist. */
  anchorsOther: string
  notes: string
}

/** 7. Suburbs & Periphery – פריפריה ופרברים */
export interface SuburbsPeriphery {
  suburbs: ItemRow[]
  notes: string
}

/** 8. Neighborhood Analysis – ניתוח שכונות */
export interface NeighborhoodAnalysis {
  recommended: ItemRow[]
  avoid: ItemRow[]
  /** "I don't know yet, I'll add later" — skips avoid-step validation. */
  avoidUnknown: boolean
}

/** 9. Competition – תחרות בשוק */
export interface Competition {
  highCompetition: boolean | null
  opportunityForInnovation: boolean | null
}

/** Keys for the "Sources Checked" checklist. */
export type SourceKey =
  | 'bestPlaces'
  | 'cityData'
  | 'deptOfNumbers'
  | 'rentCafe'
  | 'zillowRedfin'
  | 'googleNews'
  | 'cityCountyPlans'
  | 'rocketMortgage'
  | 'experiencedInvestors'

/** 10. Sources Checked – מקורות שבדקתי */
export type SourcesChecked = Record<SourceKey, boolean>

/** 11. General Summary – סיכום כללי (notes only; no final verdict). */
export interface GeneralSummary {
  justification: string
}

/** Root state object – the complete market report. */
export interface MarketData {
  basicInfo: BasicInfo
  population: Population
  jobMarket: JobMarket
  crimeSafety: CrimeSafety
  realEstateDynamics: RealEstateDynamics
  infrastructure: Infrastructure
  suburbsPeriphery: SuburbsPeriphery
  neighborhoodAnalysis: NeighborhoodAnalysis
  competition: Competition
  sourcesChecked: SourcesChecked
  generalSummary: GeneralSummary
}

/* ---------- Label maps & option lists ---------- */

export const TREND_LABELS: Record<Trend, string> = {
  up: 'עלייה ↑',
  down: 'ירידה ↓',
  stable: 'יציב',
}

export const VS_NATIONAL_LABELS: Record<VsNational, string> = {
  high: 'גבוה מהממוצע',
  low: 'נמוך מהממוצע',
}

export const DISTANCE_LABELS: Record<DistanceRange, string> = {
  inCity: 'בתוך העיר המרכזית',
  lt15: 'עד 15 דקות',
  '15to30': '15-30 דקות',
  '30to45': '30-45 דקות',
  '45to60': '45-60 דקות',
  gt60: 'מעל שעה',
}

export const POPULATION_LABELS: Record<PopulationRange, string> = {
  lt15k: 'מתחת ל-15 אלף',
  '15to30k': '15,000 - 30,000',
  '30to50k': '30,000 - 50,000',
  '50to100k': '50,000 - 100,000',
  '100to250k': '100,000 - 250,000',
  gt250k: 'מעל 250 אלף',
}

export const UNEMPLOYMENT_LABELS: Record<UnemploymentRange, string> = {
  lt2: 'מתחת ל-2%',
  '2to4': 'בין 2% ל-4%',
  gt4: 'מעל 4%',
}

export const DOM_LABELS: Record<DomRange, string> = {
  le10: '10 ימים או פחות',
  '10to20': 'בין 10 ל-20 ימים',
  '20toMonth': 'בין 20 ימים לחודש',
  gtMonth: 'יותר מחודש',
}

export const ANCHOR_LABELS: Record<AnchorKey, string> = {
  university: "אוניברסיטה / קולג'",
  hospital: 'בית חולים / מרכז רפואי',
  militaryBase: 'בסיס צבאי',
  airport: 'נמל תעופה',
  logistics: 'מרכז לוגיסטי / מחסני הפצה',
  transitHub: 'תחנת רכבת מרכזית / קו מטרו',
  government: 'קריית ממשלה / בית משפט',
  seaport: 'נמל ימי / מסוף מכולות',
  corporateHq: 'מטה חברה גדולה (Fortune 500)',
  venue: 'מרכז כנסים / אצטדיון גדול',
}

export const SOURCE_LABELS: Record<SourceKey, string> = {
  bestPlaces: 'BestPlaces',
  cityData: 'City-Data',
  deptOfNumbers: 'Department of Numbers – Job Growth',
  rentCafe: 'RentCafe – שכירויות',
  zillowRedfin: 'Zillow / Redfin / Realtor',
  googleNews: 'Google News – מפעלים ופרויקטים',
  cityCountyPlans: 'עירייה / מחוז – תוכניות רשמיות',
  rocketMortgage: 'Rocket Mortgage – נתוני שוק',
  experiencedInvestors: 'משקיעים מנוסים / שיחות עם אנשי שטח',
}

/** US states (value = full name, used directly in the report). */
export const US_STATES: string[] = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine',
  'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio',
  'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia',
  'Washington', 'West Virginia', 'Wisconsin', 'Wyoming',
]

/** Top investment cities per state (curated; not exhaustive). */
export const TOP_CITIES_BY_STATE: Record<string, string[]> = {
  Alabama: ['Birmingham', 'Huntsville', 'Montgomery', 'Mobile', 'Tuscaloosa'],
  Alaska: ['Anchorage', 'Fairbanks', 'Juneau', 'Wasilla'],
  Arizona: ['Phoenix', 'Tucson', 'Mesa', 'Glendale', 'Tempe', 'Scottsdale'],
  Arkansas: ['Little Rock', 'Fayetteville', 'Fort Smith', 'Bentonville', 'Jonesboro'],
  California: ['Sacramento', 'Fresno', 'Bakersfield', 'Riverside', 'Stockton', 'Long Beach'],
  Colorado: ['Denver', 'Colorado Springs', 'Aurora', 'Pueblo', 'Fort Collins'],
  Connecticut: ['Hartford', 'New Haven', 'Bridgeport', 'Waterbury', 'Stamford'],
  Delaware: ['Wilmington', 'Dover', 'Newark', 'Middletown'],
  Florida: ['Jacksonville', 'Tampa', 'Orlando', 'Ocala', 'Lakeland', 'Cape Coral'],
  Georgia: ['Atlanta', 'Augusta', 'Columbus', 'Macon', 'Savannah', 'Albany'],
  Hawaii: ['Honolulu', 'Hilo', 'Kailua', 'Kaneohe'],
  Idaho: ['Boise', 'Nampa', 'Idaho Falls', 'Pocatello', 'Caldwell'],
  Illinois: ['Chicago', 'Rockford', 'Peoria', 'Springfield', 'Champaign', 'Joliet'],
  Indiana: ['Indianapolis', 'Fort Wayne', 'Evansville', 'South Bend', 'Gary'],
  Iowa: ['Des Moines', 'Cedar Rapids', 'Davenport', 'Sioux City', 'Waterloo'],
  Kansas: ['Wichita', 'Kansas City', 'Topeka', 'Overland Park', 'Olathe'],
  Kentucky: ['Louisville', 'Lexington', 'Bowling Green', 'Owensboro', 'Covington'],
  Louisiana: ['New Orleans', 'Baton Rouge', 'Shreveport', 'Lafayette', 'Lake Charles'],
  Maine: ['Portland', 'Lewiston', 'Bangor', 'Augusta'],
  Maryland: ['Baltimore', 'Frederick', 'Rockville', 'Hagerstown', 'Salisbury'],
  Massachusetts: ['Worcester', 'Springfield', 'Lowell', 'Brockton', 'New Bedford'],
  Michigan: ['Detroit', 'Grand Rapids', 'Flint', 'Lansing', 'Warren', 'Ann Arbor'],
  Minnesota: ['Minneapolis', 'St. Paul', 'Rochester', 'Duluth', 'Bloomington'],
  Mississippi: ['Jackson', 'Gulfport', 'Southaven', 'Hattiesburg', 'Biloxi'],
  Missouri: ['Kansas City', 'St. Louis', 'Springfield', 'Columbia', 'Independence'],
  Montana: ['Billings', 'Missoula', 'Great Falls', 'Bozeman', 'Helena'],
  Nebraska: ['Omaha', 'Lincoln', 'Bellevue', 'Grand Island'],
  Nevada: ['Las Vegas', 'Henderson', 'Reno', 'North Las Vegas', 'Sparks'],
  'New Hampshire': ['Manchester', 'Nashua', 'Concord', 'Derry'],
  'New Jersey': ['Newark', 'Jersey City', 'Paterson', 'Trenton', 'Camden'],
  'New Mexico': ['Albuquerque', 'Las Cruces', 'Rio Rancho', 'Santa Fe', 'Roswell'],
  'New York': ['Buffalo', 'Rochester', 'Syracuse', 'Albany', 'Yonkers', 'Schenectady'],
  'North Carolina': ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem', 'Fayetteville'],
  'North Dakota': ['Fargo', 'Bismarck', 'Grand Forks', 'Minot'],
  Ohio: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron', 'Dayton'],
  Oklahoma: ['Oklahoma City', 'Tulsa', 'Norman', 'Lawton', 'Broken Arrow'],
  Oregon: ['Portland', 'Salem', 'Eugene', 'Gresham', 'Bend', 'Medford'],
  Pennsylvania: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading', 'Scranton'],
  'Rhode Island': ['Providence', 'Cranston', 'Warwick', 'Pawtucket'],
  'South Carolina': ['Columbia', 'Charleston', 'Greenville', 'Spartanburg', 'Rock Hill'],
  'South Dakota': ['Sioux Falls', 'Rapid City', 'Aberdeen', 'Brookings'],
  Tennessee: ['Nashville', 'Memphis', 'Knoxville', 'Chattanooga', 'Clarksville', 'Murfreesboro'],
  Texas: ['Houston', 'San Antonio', 'Dallas', 'Fort Worth', 'Austin', 'El Paso'],
  Utah: ['Salt Lake City', 'West Valley City', 'Provo', 'Ogden', 'St. George'],
  Vermont: ['Burlington', 'Rutland', 'Montpelier', 'Barre'],
  Virginia: ['Virginia Beach', 'Richmond', 'Norfolk', 'Chesapeake', 'Roanoke', 'Newport News'],
  Washington: ['Seattle', 'Spokane', 'Tacoma', 'Vancouver', 'Bellingham', 'Everett'],
  'West Virginia': ['Charleston', 'Huntington', 'Morgantown', 'Parkersburg'],
  Wisconsin: ['Milwaukee', 'Madison', 'Green Bay', 'Kenosha', 'Racine', 'Appleton'],
  Wyoming: ['Cheyenne', 'Casper', 'Laramie', 'Gillette'],
}

/* ---------- Factories ---------- */

/** N empty item rows. */
export function emptyRows(n: number): ItemRow[] {
  return Array.from({ length: n }, () => ({ primary: '', secondary: '' }))
}

/** All anchor options unchecked. */
export function emptyAnchors(): Record<AnchorKey, boolean> {
  return {
    university: false,
    hospital: false,
    militaryBase: false,
    airport: false,
    logistics: false,
    transitHub: false,
    government: false,
    seaport: false,
    corporateHq: false,
    venue: false,
  }
}

/** Factory for a fresh, empty MarketData object. */
export function createEmptyMarketData(): MarketData {
  return {
    basicInfo: { state: '', cityOrCounty: '', distanceFromMainCity: null },
    population: { current: null, tenYearTrend: null, minSizeOk: null, notes: '' },
    jobMarket: { unemploymentRate: null, trend: null, newJobs: '', notes: '' },
    crimeSafety: {
      crimeTrend: null,
      propertyCrimeVsNational: null,
      violentCrimeVsNational: null,
      zip1: '',
      zip2: '',
      zip3: '',
      specificSubMarket: '',
      notes: '',
    },
    realEstateDynamics: {
      medianHomePrice: '',
      priceRange: '',
      medianDom: null,
      notes: '',
    },
    infrastructure: {
      developments: emptyRows(3),
      shoppingCenters: '',
      anchorsSelected: emptyAnchors(),
      anchorsOther: '',
      notes: '',
    },
    suburbsPeriphery: { suburbs: emptyRows(3), notes: '' },
    neighborhoodAnalysis: {
      recommended: emptyRows(3),
      avoid: emptyRows(3),
      avoidUnknown: false,
    },
    competition: { highCompetition: null, opportunityForInnovation: null },
    sourcesChecked: {
      bestPlaces: false,
      cityData: false,
      deptOfNumbers: false,
      rentCafe: false,
      zillowRedfin: false,
      googleNews: false,
      cityCountyPlans: false,
      rocketMortgage: false,
      experiencedInvestors: false,
    },
    generalSummary: { justification: '' },
  }
}
