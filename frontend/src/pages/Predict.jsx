import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, BrainCircuit, Lock, ShieldCheck } from 'lucide-react'
import PredictionForm from '../components/form/PredictionForm.jsx'
import ResultPanel from '../components/form/ResultPanel.jsx'
import {
  FIELD_IDS,
  HOUR_FIELDS,
  INITIAL_FORM,
} from '../lib/constants.js'
import {
  hasErrors,
  toPredictionPayload,
  validateForm,
} from '../lib/validation.js'
import { getApiErrorMessage, predictMentalHealth } from '../services/api.js'

export default function Predict() {
  const [values, setValues] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [result, setResult] = useState(null)
  const [apiError, setApiError] = useState('')
  const [lastSubmitted, setLastSubmitted] = useState(null)
  const [completedAt, setCompletedAt] = useState(null)

  function handleChange(name, value) {
    setValues((previous) => ({ ...previous, [name]: value }))

    setErrors((previous) => {
      if (!previous[name] && !(HOUR_FIELDS.includes(name) && previous._form)) {
        return previous
      }
      const next = { ...previous }
      delete next[name]
      if (HOUR_FIELDS.includes(name)) delete next._form
      return next
    })

    if (status === 'error') {
      setStatus('idle')
      setApiError('')
    }
  }

  async function runPrediction() {
    setStatus('loading')
    setApiError('')

    try {
      const data = await predictMentalHealth(toPredictionPayload(values))

      if (typeof data?.predicted_mental_health_score !== 'number') {
        throw new Error('Unexpected response shape from /predict')
      }

      setResult(data)
      setLastSubmitted(toPredictionPayload(values))
      setCompletedAt(Date.now())
      setStatus('success')
    } catch (error) {
      setApiError(getApiErrorMessage(error))
      setStatus('error')
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateForm(values)
    setErrors(nextErrors)

    if (hasErrors(nextErrors)) {
      const firstInvalid = Object.keys(nextErrors).find((key) => key !== '_form')
      if (firstInvalid && FIELD_IDS[firstInvalid]) {
        document.getElementById(FIELD_IDS[firstInvalid])?.focus()
      }
      return
    }

    runPrediction()
  }

  function handleReset() {
    setValues(INITIAL_FORM)
    setErrors({})
    setStatus('idle')
    setResult(null)
    setApiError('')
    setLastSubmitted(null)
    setCompletedAt(null)
  }

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-ink/10">
        <div
          className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-70"
          aria-hidden="true"
        />
        <div className="container-page relative pb-10 pt-8 sm:pb-12 sm:pt-12">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/65 transition hover:text-ink focus-visible:rounded focus-visible:ring-4 focus-visible:ring-ink/10"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to overview
          </Link>

          <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl animate-rise">
              <p className="eyebrow">Wellbeing estimator</p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
                Twelve inputs. One clear estimate.
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink/65">
                Describe a typical day. The existing FastAPI backend runs the
                saved ML pipeline and returns a 0–10 wellbeing estimate.
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                {[
                  { icon: ShieldCheck, text: 'No sign-up' },
                  { icon: Lock, text: 'Nothing stored' },
                  { icon: BrainCircuit, text: 'Existing model, untouched' },
                ].map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink/65"
                  >
                    <Icon size={12} className="text-teal" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden shrink-0 rounded-xl border border-ink/10 bg-white/60 px-4 py-3 text-right backdrop-blur-sm lg:block">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ink/65">
                Endpoint
              </p>
              <p className="mt-1 font-mono text-xs font-medium text-ink">
                POST /predict
              </p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.1em] text-teal-dark">
                via local proxy · no CORS change
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="container-page mt-8 sm:mt-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_390px]">
          <PredictionForm
            values={values}
            errors={errors}
            onChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
            status={status}
          />

          <ResultPanel
            status={status}
            result={result}
            error={apiError}
            lastSubmitted={lastSubmitted}
            completedAt={completedAt}
          />
        </div>
      </div>
    </div>
  )
}
