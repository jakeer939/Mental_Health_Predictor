import {
  AlertCircle,
  BrainCircuit,
  CheckCircle2,
  Info,
  Loader2,
  RefreshCw,
} from 'lucide-react'
import ScoreGauge from '../ScoreGauge.jsx'
import { getScoreBand, SCORE_DISCLAIMER } from '../../lib/score.js'
import { getTotalHours } from '../../lib/validation.js'

const BAND_STYLES = {
  rose: 'bg-rose-wash text-rose',
  amber: 'bg-amber-wash text-amber',
  teal: 'bg-teal-wash text-teal-dark',
  emerald: 'bg-emerald-wash text-emerald',
}

const STATUS = {
  idle: { label: 'Waiting', dot: 'bg-ink/25', text: 'text-ink/65' },
  loading: { label: 'Running', dot: 'bg-amber animate-pulse', text: 'text-amber' },
  success: { label: 'Complete', dot: 'bg-teal', text: 'text-teal-dark' },
  error: { label: 'Attention', dot: 'bg-rose', text: 'text-rose' },
}

function IdleState() {
  return (
    <div className="rounded-xl border border-dashed border-ink/15 bg-sand/40 px-5 py-10 text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-teal shadow-sm">
        <BrainCircuit size={22} aria-hidden="true" />
      </span>
      <p className="mt-4 font-display text-base font-semibold">No estimate yet</p>
      <p className="mx-auto mt-1.5 max-w-[240px] text-[13px] leading-relaxed text-ink/65">
        Complete the form and run the model. Your score will appear here.
      </p>
      <div className="mt-5 flex flex-wrap justify-center gap-1.5">
        <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65">
          0–10 scale
        </span>
        <span className="rounded-full border border-ink/10 bg-white/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65">
          12 inputs
        </span>
      </div>
    </div>
  )
}

function LoadingState() {
  return (
    <div className="py-6 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-wash text-teal-dark">
        <Loader2 size={24} className="animate-spin" aria-hidden="true" />
      </span>
      <p className="mt-4 font-display text-base font-semibold">
        Reading your daily pattern
      </p>
      <p className="mt-1 text-[13px] text-ink/65">
        The saved pipeline is running on the server.
      </p>
      <div className="mt-6 space-y-2.5" aria-hidden="true">
        <div className="mx-auto h-2.5 w-4/5 animate-pulse rounded-full bg-ink/10" />
        <div className="mx-auto h-2.5 w-3/5 animate-pulse rounded-full bg-ink/10" />
        <div className="mx-auto h-2.5 w-2/3 animate-pulse rounded-full bg-ink/10" />
      </div>
    </div>
  )
}

function ErrorState({ message }) {
  return (
    <div className="rounded-xl border border-rose/25 bg-rose-wash px-5 py-6">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-rose shadow-sm">
        <AlertCircle size={19} aria-hidden="true" />
      </span>
      <p className="mt-3 font-display text-base font-semibold text-ink">
        Prediction failed
      </p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-ink/65">{message}</p>
      <button
        type="button"
        onClick={() => document.getElementById('predictor-form')?.requestSubmit()}
        className="btn btn-ghost mt-4 !px-4 !py-2.5 text-xs"
      >
        <RefreshCw size={13} aria-hidden="true" />
        Try again
      </button>
    </div>
  )
}

function SuccessState({ result, lastSubmitted, completedAt }) {
  const score = Number(result.predicted_mental_health_score)
  const band = getScoreBand(score)
  const total = lastSubmitted ? getTotalHours(lastSubmitted) : null
  const sleep = lastSubmitted ? Number(lastSubmitted.Sleep_Hours_Per_Night) : null
  const time = completedAt
    ? new Date(completedAt).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      })
    : null

  return (
    <div className="text-center">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] ${
          BAND_STYLES[band.tone] ?? BAND_STYLES.teal
        }`}
      >
        <CheckCircle2 size={11} aria-hidden="true" />
        {band.label}
      </span>

      <div className="mt-4 flex justify-center">
        <ScoreGauge
          value={score}
          size={218}
          tone={band.tone}
          label="Wellbeing estimate"
        />
      </div>

      <p className="mt-4 text-[13px] leading-relaxed text-ink/65">
        {band.summary}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-2.5 text-left">
        <div className="rounded-xl border border-ink/10 bg-sand/50 p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65">
            Daily total
          </p>
          <p className="mt-1 font-display text-lg font-semibold tabular-nums">
            {total !== null ? total.toFixed(1) : '—'}
            <span className="ml-1 font-sans text-[11px] font-normal text-ink/65">
              / 24 h
            </span>
          </p>
        </div>
        <div className="rounded-xl border border-ink/10 bg-sand/50 p-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65">
            Sleep
          </p>
          <p className="mt-1 font-display text-lg font-semibold tabular-nums">
            {sleep !== null && Number.isFinite(sleep) ? sleep.toFixed(1) : '—'}
            <span className="ml-1 font-sans text-[11px] font-normal text-ink/65">
              h
            </span>
          </p>
        </div>
      </div>

      {time && (
        <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.12em] text-ink/60">
          Generated at {time} · from your last submission
        </p>
      )}
    </div>
  )
}

export default function ResultPanel({
  status,
  result,
  error,
  lastSubmitted,
  completedAt,
}) {
  const state = STATUS[status] ?? STATUS.idle

  return (
    <aside className="lg:sticky lg:top-[92px] lg:self-start">
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between gap-3 border-b border-ink/10 px-5 py-4">
          <h2 className="font-display text-[15px] font-semibold">Your estimate</h2>
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] ${state.text}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${state.dot}`} />
            {state.label}
          </span>
        </div>

        <div className="p-5 sm:p-6" aria-live="polite">
          {status === 'loading' && <LoadingState />}
          {status === 'error' && <ErrorState message={error} />}
          {status === 'success' && result && (
            <SuccessState
              result={result}
              lastSubmitted={lastSubmitted}
              completedAt={completedAt}
            />
          )}
          {status !== 'loading' && status !== 'error' && status !== 'success' && (
            <IdleState />
          )}
        </div>
      </div>

      <p className="mt-4 flex items-start gap-2 px-1 text-[11px] leading-relaxed text-ink/65">
        <Info size={13} className="mt-0.5 shrink-0" aria-hidden="true" />
        {SCORE_DISCLAIMER}
      </p>
    </aside>
  )
}
