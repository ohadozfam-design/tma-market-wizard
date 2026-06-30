/**
 * Top bar matching the TMA student-portal: gold "THE MULTI ACADEMY" wordmark
 * + Hebrew "מרחב התלמידים" on the right, outlined pill reset on the left.
 */
import { RotateCcw } from 'lucide-react'

interface HeaderProps {
  onReset: () => void
}

export function Header({ onReset }: HeaderProps) {
  return (
    <header className="app-header">
      <div className="wordmark">
        <span className="wordmark__en">THE MULTI ACADEMY</span>
        <span className="wordmark__sep" aria-hidden />
        <span className="wordmark__he">מרחב התלמידים</span>
      </div>
      <button type="button" className="btn btn--pill" onClick={onReset}>
        <RotateCcw size={14} strokeWidth={2.4} />
        התחל דוח חדש
      </button>
    </header>
  )
}
