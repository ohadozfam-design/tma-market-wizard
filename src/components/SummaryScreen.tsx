/**
 * Final summary screen: a sharp recap of all sections (each with an inline
 * "עריכה" jump), the "הורדת דוח שוק (PDF)" download, and a full reset.
 */
import { useMemo, useState } from 'react'
import { Download, FileCheck2, CheckCircle2, Pencil, AlertTriangle } from 'lucide-react'
import type { MarketData } from '../types/market'
import { buildRecaps } from '../utils/recap'
import { printReport } from '../utils/exportPdf'
import { Header } from './Header'

interface SummaryScreenProps {
  data: MarketData
  onEdit: (stepIndex: number) => void
  onReset: () => void
}

export function SummaryScreen({ data, onEdit, onReset }: SummaryScreenProps) {
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const recaps = useMemo(() => buildRecaps(data), [data])

  const cityLine = [data.basicInfo.cityOrCounty, data.basicInfo.state]
    .filter((s) => s.trim())
    .join(', ')

  const handleDownload = () => {
    setError(null)
    setDone(false)
    try {
      printReport(data)
      setDone(true)
    } catch (err) {
      console.error('PDF print failed', err)
      const msg = err instanceof Error ? err.message : String(err)
      setError(msg)
    }
  }

  return (
    <>
      <Header onReset={onReset} />

      <section className="card summary">
        <div className="summary__head">
          <span className="summary__badge" aria-hidden>
            <CheckCircle2 size={26} strokeWidth={2.2} />
          </span>
          <div>
            <p className="eyebrow">הדוח מוכן</p>
            <h1 className="card__title">
              דוח בחירת שוק{cityLine ? ` — ${cityLine}` : ''}
            </h1>
          </div>
        </div>
        <p className="card__subtitle">
          סקרתם את כל הקטגוריות. בדקו את הסיכום, ערכו במידת הצורך, והורידו את הדוח כ-PDF.
        </p>

        {/* Aggregated section recaps with inline edit jumps */}
        <div className="recaps">
          {recaps.map((r) => (
            <div className="recap" key={r.title}>
              <div className="recap__head">
                <h2 className="recap__title">{r.title}</h2>
                <button
                  type="button"
                  className="recap__edit"
                  onClick={() => onEdit(r.stepIndex)}
                >
                  <Pencil size={13} strokeWidth={2.4} />
                  עריכה
                </button>
              </div>
              <dl className="recap__list">
                {r.items.map((it) => (
                  <div className="recap__row" key={it.label}>
                    <dt>{it.label}</dt>
                    <dd>{it.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className="summary__actions">
          <button
            type="button"
            className="btn btn--primary btn--lg"
            onClick={handleDownload}
          >
            <Download size={20} strokeWidth={2.4} />
            הורדת דוח שוק (PDF)
          </button>
          <p className="summary__hint">
            ייפתח חלון הדפסה — בחרו <strong>“שמירה כ-PDF”</strong> (Save as PDF)
            כיעד, וודאו שהאפשרות <strong>“גרפיקת רקע”</strong> מסומנת.
          </p>
        </div>

        {done && !error && (
          <p className="summary__saved">
            <FileCheck2 size={15} /> חלון ההדפסה נפתח — שמרו את הדוח כ-PDF.
          </p>
        )}

        {error && (
          <div className="summary__error" role="alert">
            <AlertTriangle size={16} />
            <span>
              פתיחת חלון ההדפסה נכשלה. נסו שוב, ואם הבעיה חוזרת שלחו לנו את ההודעה:{' '}
              <code>{error}</code>
            </span>
          </div>
        )}
      </section>
    </>
  )
}
