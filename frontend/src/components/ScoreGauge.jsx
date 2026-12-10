const TONES = {
  teal: { stroke: '#0E7C6B', text: 'text-teal' },
  emerald: { stroke: '#2F8F68', text: 'text-emerald' },
  amber: { stroke: '#C98A2E', text: 'text-amber' },
  rose: { stroke: '#B85550', text: 'text-rose' },
}

export default function ScoreGauge({
  value = 0,
  max = 10,
  size = 220,
  strokeWidth = 13,
  tone = 'teal',
  label,
  sublabel,
  className = '',
}) {
  const palette = TONES[tone] ?? TONES.teal
  const numeric = Number(value)
  const safe = Math.min(Math.max(Number.isFinite(numeric) ? numeric : 0, 0), max)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (safe / max) * circumference

  return (
    <div
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${label ?? 'Wellbeing score'}: ${safe.toFixed(1)} out of ${max}`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(11, 36, 34, 0.08)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={palette.stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition:
              'stroke-dashoffset 950ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <span className="eyebrow mb-1 !text-[9px] !tracking-[0.18em] text-ink/65">
            {label}
          </span>
        )}
        <div className="flex items-baseline gap-1">
          <span
            className={`font-display font-semibold leading-none tracking-[-0.04em] ${palette.text}`}
            style={{ fontSize: size * 0.235 }}
          >
            {safe.toFixed(1)}
          </span>
          <span className="font-mono text-xs text-ink/65">/{max}</span>
        </div>
        {sublabel && (
          <span className="mt-2 text-xs font-medium text-ink/65">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  )
}
