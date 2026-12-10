import { ChevronDown } from 'lucide-react'

export default function SelectField({
  id,
  value,
  onChange,
  options,
  error,
  placeholder,
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`input-base appearance-none pr-10 ${
          error
            ? 'border-rose/60 focus:border-rose focus:ring-rose/10'
            : ''
        }`}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown
        size={16}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/40"
        aria-hidden="true"
      />
    </div>
  )
}
