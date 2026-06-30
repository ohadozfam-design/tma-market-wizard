/**
 * Sharp top banner shown on load when a saved, in-progress report exists.
 */
import { History, X } from 'lucide-react'

interface ResumeBannerProps {
  onResume: () => void
  onRestart: () => void
}

export function ResumeBanner({ onResume, onRestart }: ResumeBannerProps) {
  return (
    <div className="resume" role="alertdialog" aria-live="polite">
      <div className="resume__inner">
        <span className="resume__icon" aria-hidden>
          <History size={20} strokeWidth={2.4} />
        </span>
        <p className="resume__text">
          נראה שיש לך דוח בתהליך. האם ברצונך להמשיך מאיפה שעצרת?
        </p>
        <div className="resume__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={onResume}>
            המשך
          </button>
          <button type="button" className="btn btn--outline btn--sm" onClick={onRestart}>
            <X size={15} strokeWidth={2.6} />
            התחל מחדש
          </button>
        </div>
      </div>
    </div>
  )
}
