/**
 * Multi-step Market Selection Wizard.
 *
 * Renders one step at a time (1–2 questions each), a progress bar, and
 * Back/Next navigation with validation that blocks Next until the step is
 * complete. Persists progress to localStorage, supports resume-on-load,
 * a full reset, and inline edit-jumps from the summary screen.
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { createEmptyMarketData, type MarketData } from '../types/market'
import { STEPS, type Update } from '../steps'
import {
  clearSession,
  hasProgress,
  loadSession,
  saveSession,
} from '../utils/storage'
import { Header } from './Header'
import { ProgressBar } from './ProgressBar'
import { SummaryScreen } from './SummaryScreen'
import { ResumeBanner } from './ResumeBanner'

const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

export function Wizard() {
  // Lazy-read any saved session exactly once.
  const saved = useRef(loadSession()).current
  const resumable = saved !== null && hasProgress(saved)

  const [data, setData] = useState<MarketData>(createEmptyMarketData)
  const [index, setIndex] = useState(0)
  const [finished, setFinished] = useState(false)
  const [showResume, setShowResume] = useState(resumable)
  // Don't persist until the resume decision is made (avoids clobbering the save).
  const [hydrated, setHydrated] = useState(!resumable)

  // Auto-save on every change once hydrated; keep storage empty when there's
  // nothing worth resuming (e.g. right after a reset).
  useEffect(() => {
    if (!hydrated) return
    const session = { data, index }
    if (hasProgress(session)) saveSession(session)
    else clearSession()
  }, [data, index, hydrated])

  const update: Update = (patch) => setData((prev) => ({ ...prev, ...patch }))

  const total = STEPS.length
  const step = STEPS[index]
  const canAdvance = useMemo(() => step.isComplete(data), [step, data])
  const isLastStep = index === total - 1

  const goNext = () => {
    if (!canAdvance) return
    if (isLastStep) {
      setFinished(true)
    } else {
      setIndex((i) => Math.min(i + 1, total - 1))
    }
    scrollTop()
  }

  const goBack = () => {
    setIndex((i) => Math.max(i - 1, 0))
    scrollTop()
  }

  const reset = () => {
    clearSession()
    setData(createEmptyMarketData())
    setIndex(0)
    setFinished(false)
    setShowResume(false)
    setHydrated(true)
    scrollTop()
  }

  const handleResume = () => {
    if (saved) {
      setData(saved.data)
      setIndex(Math.min(saved.index, total - 1))
    }
    setShowResume(false)
    setHydrated(true)
  }

  // Jump back from the summary to a specific step to fix an answer.
  const editStep = (stepIndex: number) => {
    setFinished(false)
    setIndex(Math.max(0, Math.min(stepIndex, total - 1)))
    scrollTop()
  }

  if (finished) {
    return (
      <main className="shell">
        <SummaryScreen data={data} onEdit={editStep} onReset={reset} />
      </main>
    )
  }

  return (
    <main className="shell">
      {showResume && (
        <ResumeBanner onResume={handleResume} onRestart={reset} />
      )}

      <Header onReset={reset} />

      <ProgressBar current={index + 1} total={total} />

      <section className="card" key={index}>
        <p className="eyebrow">{step.section}</p>
        <h1 className="card__title">{step.title}</h1>
        {step.subtitle && <p className="card__subtitle">{step.subtitle}</p>}

        <form
          className="card__form"
          onSubmit={(e) => {
            e.preventDefault()
            goNext()
          }}
        >
          {step.render(data, update)}

          <div className="nav">
            <button
              type="button"
              className="btn btn--outline"
              onClick={goBack}
              disabled={index === 0}
            >
              <ArrowRight size={18} />
              חזרה
            </button>

            <button type="submit" className="btn btn--primary" disabled={!canAdvance}>
              {isLastStep ? (
                <>
                  <Check size={18} strokeWidth={2.6} />
                  סיום והפקת דוח
                </>
              ) : (
                <>
                  המשך
                  <ArrowLeft size={18} />
                </>
              )}
            </button>
          </div>
          {!canAdvance && <p className="nav__hint">יש למלא את שדות החובה כדי להמשיך.</p>}
        </form>
      </section>
    </main>
  )
}
