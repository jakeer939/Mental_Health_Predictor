export default function NumberField({
  id,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit,
  error,
  placeholder,
  inputMode = 'numeric',
}) {
  return (
    <div className="relative">
      <input
        id={id}
        name={id}
        type="number"
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        min={min}
        max={max}
        step={step}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`input-base pr-16 ${
          error
            ? 'border-rose/60 focus:border-rose focus:ring-rose/10'
            : ''
        }`}
      />
      {unit && (
        <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink/65">
          {unit}
        </span>
      )}
    </div>
  )
}
