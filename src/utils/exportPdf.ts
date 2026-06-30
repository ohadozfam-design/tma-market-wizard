/**
 * Report Export Engine (print-to-PDF)
 * -----------------------------------
 * Renders the full market report into a hidden, print-only DOM node and opens
 * the browser's native print dialog. The user chooses "Save as PDF".
 *
 * This is the most reliable cross-browser path (no html2canvas/jsPDF): crisp
 * vector text, perfect Hebrew RTL, and our premium dark TMA branding preserved
 * via `print-color-adjust: exact` (see the @media print rules in index.css).
 */
import type { MarketData } from '../types/market'
import { buildRecaps } from './recap'

/* TMA brand colors (inlined so they survive printing). */
const C = {
  page: '#141414',
  card: '#1c1c1c',
  gold: '#c5a253',
  line: 'rgba(197,162,83,0.32)',
  ink: '#f6f4ef',
  inkMuted: '#b8b2a6',
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

/** Suggest a descriptive document title (used as the Save-as-PDF filename). */
export function buildFilename(d: MarketData): string {
  const raw =
    [d.basicInfo.cityOrCounty, d.basicInfo.state]
      .filter((s) => s.trim())
      .join('-') || 'market-report'
  const slug = raw
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w֐-׿-]/g, '')
  return `TMA-market-report-${slug}`
}

/** Builds the hidden, print-only report node. */
function buildPrintElement(d: MarketData): HTMLElement {
  const recaps = buildRecaps(d)
  const today = new Date().toLocaleDateString('he-IL', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
  const cityLine = [d.basicInfo.cityOrCounty, d.basicInfo.state]
    .filter((s) => s.trim())
    .join(', ')

  const sectionsHtml = recaps
    .map((r, idx) => {
      const rows = r.items
        .map(
          (it) => `
          <div style="display:flex;gap:14px;padding:7px 0;border-bottom:1px solid rgba(197,162,83,0.12);">
            <div style="min-width:150px;color:${C.inkMuted};font-size:12.5px;font-weight:600;">${escapeHtml(
            it.label
          )}</div>
            <div style="flex:1;color:${C.ink};font-size:12.5px;font-weight:500;line-height:1.6;">${escapeHtml(
            it.value
          )}</div>
          </div>`
        )
        .join('')

      return `
        <section class="tma-print-section" style="background:${C.card};border:1px solid ${
        C.line
      };border-radius:12px;padding:16px 18px;margin-bottom:12px;">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:6px;">
            <span style="color:${C.gold};font-weight:800;font-size:14px;">${String(
        idx + 1
      ).padStart(2, '0')}</span>
            <span style="width:18px;height:2px;background:${C.gold};display:inline-block;"></span>
            <h2 style="margin:0;color:${C.ink};font-size:16px;font-weight:800;">${escapeHtml(
        r.title
      )}</h2>
          </div>
          ${rows}
        </section>`
    })
    .join('')

  const el = document.createElement('div')
  el.className = 'tma-print'
  el.setAttribute('dir', 'rtl')
  el.style.cssText = [
    `background:${C.page}`,
    `color:${C.ink}`,
    "font-family:'Heebo','Inter',system-ui,sans-serif",
    'padding:40px 44px 48px',
    'box-sizing:border-box',
    '-webkit-print-color-adjust:exact',
    'print-color-adjust:exact',
  ].join(';')

  el.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ${
      C.line
    };padding-bottom:16px;margin-bottom:22px;">
      <div style="letter-spacing:0.2em;color:${C.gold};font-weight:600;font-size:14px;">THE MULTI ACADEMY</div>
      <div style="color:${C.inkMuted};font-size:12.5px;">מרחב התלמידים</div>
    </div>

    <div style="margin-bottom:22px;">
      <div style="color:${C.gold};font-size:11px;font-weight:700;letter-spacing:0.12em;margin-bottom:8px;">דוח בחירת שוק</div>
      <h1 style="margin:0 0 6px;color:${C.ink};font-size:28px;font-weight:800;">${escapeHtml(
    cityLine || 'שוק חדש'
  )}</h1>
      <div style="color:${C.inkMuted};font-size:12.5px;">נוצר בתאריך ${today}</div>
    </div>

    ${sectionsHtml}

    <div style="margin-top:16px;padding-top:14px;border-top:1px solid ${
      C.line
    };color:${C.inkMuted};font-size:10.5px;text-align:center;">
      הופק באמצעות אשף בחירת השוק של The Multi Academy
    </div>
  `
  return el
}

/**
 * Opens the native print dialog with the styled dark report.
 * Synchronous (runs inside the click gesture) so the browser never blocks it.
 */
export function printReport(d: MarketData): void {
  // Remove any stale print node from a previous run.
  document.querySelectorAll('.tma-print').forEach((n) => n.remove())

  const node = buildPrintElement(d)
  document.body.appendChild(node)

  // Use the report name as the default Save-as-PDF filename (Chrome uses the title).
  const prevTitle = document.title
  document.title = buildFilename(d)

  let cleaned = false
  const cleanup = () => {
    if (cleaned) return
    cleaned = true
    if (node.parentNode) node.remove()
    document.title = prevTitle
    window.removeEventListener('afterprint', cleanup)
  }

  window.addEventListener('afterprint', cleanup)
  try {
    window.print()
  } finally {
    // Fallback in case `afterprint` doesn't fire (some browsers/timing).
    setTimeout(cleanup, 1500)
  }
}
