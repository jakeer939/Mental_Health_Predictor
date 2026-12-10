export default function SliderField({
  id,
  label,
  value,
  onChange,
  min = 0,
  max = 24,
  step = 0.5,
  error,
  helper,
  disabled = false,
}) {
  const numeric = Number(value)
  const percent =
    ((Math.min(Math.max(numeric, min), max) - min) / (max - min)) * 100

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <label htmlFor={id} className="field-label">
          {label}
        </label>
        <span className="rounded-md bg-sand px-2 py-1 font-mono text-xs font-medium tabular-nums text-ink">
          {Number.isFinite(numeric) ? numeric.toFixed(1) : '0.0'}
          <span className="ml-0.5 text-[10px] text-ink/65">h</span>
        </span>
      </div>
      <input
        id={id}
        name={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="slider"
        style={{
          background: `linear-gradient(to right, #0E7C6B ${percent}%, rgba(11, 36, 34, 0.12) ${percent}%)`,
        }}
      />
      <div className="mt-1.5 flex items-center justify-between">
        <span className="font-mono text-[10px] text-ink/60">{min}h</span>
        {helper && <span className="field-hint">{helper}</span>}
        <span className="font-mono text-[10px] text-ink/60">{max}h</span>
      </div>
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
