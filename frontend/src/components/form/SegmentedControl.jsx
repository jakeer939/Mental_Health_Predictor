export default function SegmentedControl({
  id,
  value,
  onChange,
  options,
  label,
  columnsClass = 'grid-cols-2',
  disabled = false,
  error,
}) {
  return (
    <div
      id={id}
      role="group"
      aria-label={label}
      aria-invalid={Boolean(error)}
      aria-describedby={error && id ? `${id}-error` : undefined}
      tabIndex={-1}
      className={`grid rounded-xl border border-ink/10 bg-sand/70 p-1 focus-visible:ring-2 focus-visible:ring-teal/30 ${columnsClass} gap-1`}
    >
      {options.map((option) => {
        const active = value === option
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={active}
            disabled={disabled}
            className={`rounded-lg px-2 py-2 text-[12.5px] font-medium transition-all duration-150 focus-visible:ring-2 focus-visible:ring-teal/40 disabled:cursor-not-allowed disabled:opacity-60 ${
              active
                ? 'bg-white text-ink shadow-sm'
                : 'text-ink/65 hover:bg-white/50 hover:text-ink/80'
            }`}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
