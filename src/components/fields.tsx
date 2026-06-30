/**
 * Reusable, TMA-styled form controls for the wizard.
 * All controls are RTL-aware and follow the TMA design tokens (index.css).
 */
import type { ReactNode } from 'react'
import { Check, ChevronDown, ExternalLink, Info } from 'lucide-react'

interface BaseFieldProps {
  label: string
  hint?: ReactNode
}

/* ---------- Text input ---------- */
interface TextFieldProps extends BaseFieldProps {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  inputMode?: 'text' | 'numeric' | 'decimal'
  autoFocus?: boolean
}

export function TextField({
  label,
  hint,
  value,
  onChange,
  placeholder,
  inputMode = 'text',
  autoFocus,
}: TextFieldProps) {
  return (
    <div className="tma-field">
      <span className="tma-field__label">{label}</span>
      {hint && <span className="tma-field__hint">{hint}</span>}
      <input
        className="tma-input"
        type="text"
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

/* ---------- Textarea (notes / long answers) ---------- */
interface TextAreaFieldProps extends BaseFieldProps {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
  autoFocus?: boolean
}

export function TextAreaField({
  label,
  hint,
  value,
  onChange,
  placeholder,
  rows = 4,
  autoFocus,
}: TextAreaFieldProps) {
  return (
    <div className="tma-field">
      <span className="tma-field__label">{label}</span>
      {hint && <span className="tma-field__hint">{hint}</span>}
      <textarea
        className="tma-input tma-textarea"
        rows={rows}
        value={value}
        placeholder={placeholder}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

/* ---------- Radio group (segmented option cards) ---------- */
export interface Option<T extends string> {
  value: T
  label: string
}

interface RadioGroupProps<T extends string> extends BaseFieldProps {
  value: T | null
  onChange: (v: T) => void
  options: Option<T>[]
}

export function RadioGroup<T extends string>({
  label,
  hint,
  value,
  onChange,
  options,
}: RadioGroupProps<T>) {
  return (
    <div className="tma-field">
      <span className="tma-field__label">{label}</span>
      {hint && <span className="tma-field__hint">{hint}</span>}
      <div className="tma-options" role="radiogroup">
        {options.map((opt) => {
          const active = value === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              className={`tma-option${active ? ' tma-option--active' : ''}`}
              onClick={() => onChange(opt.value)}
            >
              <span className="tma-option__dot" aria-hidden>
                {active && <Check size={14} strokeWidth={3} />}
              </span>
              <span>{opt.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- Yes / No toggle ---------- */
interface YesNoProps extends BaseFieldProps {
  value: boolean | null
  onChange: (v: boolean) => void
  yesLabel?: string
  noLabel?: string
}

export function YesNoToggle({
  label,
  hint,
  value,
  onChange,
  yesLabel = 'כן',
  noLabel = 'לא',
}: YesNoProps) {
  return (
    <div className="tma-field">
      <span className="tma-field__label">{label}</span>
      {hint && <span className="tma-field__hint">{hint}</span>}
      <div className="tma-options tma-options--pair">
        <button
          type="button"
          className={`tma-option tma-option--yes${
            value === true ? ' tma-option--active' : ''
          }`}
          aria-pressed={value === true}
          onClick={() => onChange(true)}
        >
          {yesLabel}
        </button>
        <button
          type="button"
          className={`tma-option tma-option--no${
            value === false ? ' tma-option--active' : ''
          }`}
          aria-pressed={value === false}
          onClick={() => onChange(false)}
        >
          {noLabel}
        </button>
      </div>
    </div>
  )
}

/* ---------- Checkbox list (sources) ---------- */
interface CheckItem {
  key: string
  label: string
  checked: boolean
}

interface CheckListProps extends BaseFieldProps {
  items: CheckItem[]
  onToggle: (key: string) => void
}

export function CheckList({ label, hint, items, onToggle }: CheckListProps) {
  return (
    <div className="tma-field">
      <span className="tma-field__label">{label}</span>
      {hint && <span className="tma-field__hint">{hint}</span>}
      <div className="tma-checklist">
        {items.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`tma-check${item.checked ? ' tma-check--active' : ''}`}
            aria-pressed={item.checked}
            onClick={() => onToggle(item.key)}
          >
            <span className="tma-check__box" aria-hidden>
              {item.checked && <Check size={14} strokeWidth={3} />}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------- Select (dropdown) ---------- */
interface SelectFieldProps<T extends string> extends BaseFieldProps {
  value: T | null
  onChange: (v: T) => void
  options: Option<T>[]
  placeholder?: string
}

export function SelectField<T extends string>({
  label,
  hint,
  value,
  onChange,
  options,
  placeholder = 'בחרו מהרשימה…',
}: SelectFieldProps<T>) {
  return (
    <div className="tma-field">
      <span className="tma-field__label">{label}</span>
      {hint && <span className="tma-field__hint">{hint}</span>}
      <div className="tma-select-wrap">
        <select
          className="tma-input tma-select"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value as T)}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="tma-select-chev" size={18} aria-hidden />
      </div>
    </div>
  )
}

/* ---------- Info box (prominent explanation) ---------- */
export function InfoBox({ children }: { children: ReactNode }) {
  return (
    <div className="tma-infobox" role="note">
      <span className="tma-infobox__icon" aria-hidden>
        <Info size={18} strokeWidth={2.2} />
      </span>
      <div className="tma-infobox__body">{children}</div>
    </div>
  )
}

/* ---------- External inline link ---------- */
export function FieldLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      className="tma-link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      // Stop the click from bubbling to any parent that might intercept it.
      onClick={(e) => e.stopPropagation()}
    >
      <ExternalLink size={14} strokeWidth={2.2} />
      {children}
    </a>
  )
}

/* ---------- Repeatable two-field item rows ---------- */
interface ItemRowsProps extends BaseFieldProps {
  rows: { primary: string; secondary: string }[]
  primaryLabel: string
  secondaryLabel: string
  primaryPlaceholder?: string
  secondaryPlaceholder?: string
  onChange: (index: number, key: 'primary' | 'secondary', value: string) => void
}

export function ItemRows({
  label,
  hint,
  rows,
  primaryLabel,
  secondaryLabel,
  primaryPlaceholder,
  secondaryPlaceholder,
  onChange,
}: ItemRowsProps) {
  return (
    <div className="tma-field">
      <span className="tma-field__label">{label}</span>
      {hint && <span className="tma-field__hint">{hint}</span>}
      <div className="tma-rows">
        {rows.map((row, i) => (
          <div className="tma-row" key={i}>
            <span className="tma-row__num" aria-hidden>
              {i + 1}
            </span>
            <div className="tma-row__fields">
              <input
                className="tma-input tma-input--sm"
                type="text"
                value={row.primary}
                placeholder={primaryPlaceholder ?? primaryLabel}
                aria-label={`${primaryLabel} ${i + 1}`}
                onChange={(e) => onChange(i, 'primary', e.target.value)}
              />
              <input
                className="tma-input tma-input--sm"
                type="text"
                value={row.secondary}
                placeholder={secondaryPlaceholder ?? secondaryLabel}
                aria-label={`${secondaryLabel} ${i + 1}`}
                onChange={(e) => onChange(i, 'secondary', e.target.value)}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
