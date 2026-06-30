/**
 * Slim progress bar with "step X of Y" + percentage, styled per TMA tokens.
 */
interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = Math.round((current / total) * 100)
  return (
    <div className="progress">
      <div className="progress__meta">
        <span className="progress__step">
          שלב {current} מתוך {total}
        </span>
        <span className="progress__pct">{pct}%</span>
      </div>
      <div
        className="progress__track"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress__fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
