import { AlertTriangle } from 'lucide-react'
import { HOUR_FIELDS, HOUR_META } from '../../lib/constants.js'
import { getTotalHours } from '../../lib/validation.js'

const LIMIT = 24

export default function DailyHoursMeter({ values }) {
  const total = getTotalHours(values)
  const over = total > LIMIT
  const remaining = Math.max(LIMIT - total, 0)

  return (
    <div
      className={`rounded-xl border p-4 ${
        over ? 'border-rose/30 bg-rose-wash/60' : 'border-ink/10 bg-white/60'
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65">
          Daily hours budget
        </p>
        <p
          className={`font-mono text-sm font-medium tabular-nums ${
            over ? 'text-rose' : 'text-ink'
          }`}
        >
          {total.toFixed(1)}
          <span className="text-ink/65"> / {LIMIT} h</span>
        </p>
      </div>

      <div
        className="mt-3 flex h-2.5 w-full overflow-hidden rounded-full bg-ink/10"
        role="img"
        aria-label={`${total.toFixed(1)} of ${LIMIT} hours used by screen time, study, movement, and sleep`}
      >
        {HOUR_FIELDS.map((key) => {
          const part = Number(values[key]) || 0
          if (part <= 0) return null
          return (
            <span
              key={key}
              className="h-full transition-all duration-300"
              style={{
                width: `${Math.min((part / LIMIT) * 100, 100)}%`,
                backgroundColor: HOUR_META[key].color,
              }}
            />
          )
        })}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 sm:grid-cols-4">
        {HOUR_FIELDS.map((key) => (
          <div key={key} className="flex items-center gap-1.5">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: HOUR_META[key].color }}
              aria-hidden="true"
            />
            <span className="text-[11px] text-ink/65">
              {HOUR_META[key].label}{' '}
              <span className="tabular-nums text-ink/65">
                {Number(values[key] || 0).toFixed(1)}h
              </span>
            </span>
          </div>
        ))}
      </div>

      <p
        className={`mt-3 flex items-start gap-1.5 text-xs font-medium ${
          over ? 'text-rose' : 'text-ink/65'
        }`}
        role={over ? 'alert' : undefined}
      >
        {over && (
          <AlertTriangle size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
        )}
        {over
          ? `Over the daily limit by ${(total - LIMIT).toFixed(1)} h. The backend rejects totals above 24.`
          : `${remaining.toFixed(1)} h of your day remains unallocated.`}
      </p>
    </div>
  )
}
