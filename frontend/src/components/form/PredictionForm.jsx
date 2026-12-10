import {
  AlertCircle,
  BrainCircuit,
  HeartPulse,
  Info,
  Loader2,
  MoonStar,
  RotateCcw,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  UserRound,
} from 'lucide-react'
import Field from './Field.jsx'
import NumberField from './NumberField.jsx'
import SelectField from './SelectField.jsx'
import SegmentedControl from './SegmentedControl.jsx'
import SliderField from './SliderField.jsx'
import DailyHoursMeter from './DailyHoursMeter.jsx'
import {
  ACADEMIC_LEVELS,
  COUNTRIES,
  FIELD_IDS,
  GENDERS,
  PLATFORMS,
  PURPOSES,
  STRESS_LEVELS,
} from '../../lib/constants.js'
import { hasErrors } from '../../lib/validation.js'

function FormSection({ step, icon: Icon, title, description, children }) {
  return (
    <section className="card p-5 sm:p-6">
      <div className="mb-6 flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-wash text-teal-dark">
          <Icon size={18} aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/65">
            Step {step}
          </p>
          <h2 className="mt-0.5 font-display text-xl font-semibold tracking-[-0.01em]">
            {title}
          </h2>
          <p className="mt-1 text-[13px] leading-relaxed text-ink/65">
            {description}
          </p>
        </div>
      </div>
      {children}
    </section>
  )
}

export default function PredictionForm({
  values,
  errors,
  onChange,
  onSubmit,
  onReset,
  status,
}) {
  const submitting = status === 'loading'
  const showErrorSummary = hasErrors(errors)
  const fieldErrors = Object.keys(errors).filter((key) => key !== '_form')

  return (
    <form
      id="predictor-form"
      onSubmit={onSubmit}
      noValidate
      aria-busy={submitting}
      className="space-y-5 scroll-mt-24"
    >
      <div className="flex items-start gap-2.5 rounded-xl border border-teal/15 bg-teal-wash/60 px-4 py-3 text-[12.5px] leading-relaxed text-ink/65">
        <Info size={15} className="mt-0.5 shrink-0 text-teal-dark" aria-hidden="true" />
        <p>
          A sample profile is pre-filled. Adjust any field to match a typical
          day, then run the model.
        </p>
      </div>

      {showErrorSummary && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-rose/25 bg-rose-wash px-4 py-3 text-[12.5px] leading-relaxed text-rose"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p>
            {errors._form ||
              `Please review the ${fieldErrors.length} highlighted field${
                fieldErrors.length === 1 ? '' : 's'
              } below.`}
          </p>
        </div>
      )}

      <FormSection
        step="01"
        icon={UserRound}
        title="About you"
        description="Basic context used by the trained model."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Age"
            htmlFor={FIELD_IDS.Age}
            hint="10–100"
            error={errors.Age}
            required
          >
            <NumberField
              id={FIELD_IDS.Age}
              value={values.Age}
              onChange={(value) => onChange('Age', value)}
              min={10}
              max={100}
              step={1}
              unit="years"
              error={errors.Age}
              placeholder="21"
            />
          </Field>

          <Field label="Gender" htmlFor={FIELD_IDS.Gender} error={errors.Gender} required>
            <SegmentedControl
              id={FIELD_IDS.Gender}
              label="Gender"
              value={values.Gender}
              onChange={(value) => onChange('Gender', value)}
              options={GENDERS}
              columnsClass="grid-cols-2"
              disabled={submitting}
              error={errors.Gender}
            />
          </Field>

          <Field label="Country" htmlFor={FIELD_IDS.Country} error={errors.Country} required>
            <SelectField
              id={FIELD_IDS.Country}
              value={values.Country}
              onChange={(value) => onChange('Country', value)}
              options={COUNTRIES}
              placeholder="Select a country"
              error={errors.Country}
            />
          </Field>

          <Field
            label="Academic level"
            htmlFor={FIELD_IDS.Academic_Level}
            error={errors.Academic_Level}
            required
          >
            <SegmentedControl
              id={FIELD_IDS.Academic_Level}
              label="Academic level"
              value={values.Academic_Level}
              onChange={(value) => onChange('Academic_Level', value)}
              options={ACADEMIC_LEVELS}
              columnsClass="grid-cols-3"
              disabled={submitting}
              error={errors.Academic_Level}
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        step="02"
        icon={Smartphone}
        title="Digital habits"
        description="How you show up on social media day to day."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Most used platform"
            htmlFor={FIELD_IDS.Most_Used_Platform}
            error={errors.Most_Used_Platform}
            required
          >
            <SelectField
              id={FIELD_IDS.Most_Used_Platform}
              value={values.Most_Used_Platform}
              onChange={(value) => onChange('Most_Used_Platform', value)}
              options={PLATFORMS}
              placeholder="Select a platform"
              error={errors.Most_Used_Platform}
            />
          </Field>

          <Field
            label="Main purpose"
            htmlFor={FIELD_IDS.Purpose_Of_Use}
            error={errors.Purpose_Of_Use}
            required
          >
            <SelectField
              id={FIELD_IDS.Purpose_Of_Use}
              value={values.Purpose_Of_Use}
              onChange={(value) => onChange('Purpose_Of_Use', value)}
              options={PURPOSES}
              placeholder="Select a purpose"
              error={errors.Purpose_Of_Use}
            />
          </Field>

          <div className="sm:col-span-2">
            <SliderField
              id={FIELD_IDS.Avg_Daily_Usage_Hours}
              label="Average daily screen time"
              value={values.Avg_Daily_Usage_Hours}
              onChange={(value) => onChange('Avg_Daily_Usage_Hours', value)}
              min={0}
              max={24}
              step={0.5}
              helper="Social media use"
              error={errors.Avg_Daily_Usage_Hours}
              disabled={submitting}
            />
          </div>

          <Field
            label="Daily unlocks"
            htmlFor={FIELD_IDS.Daily_Unlocks}
            hint="phone checks"
            error={errors.Daily_Unlocks}
            required
            className="sm:col-span-2 sm:max-w-[calc(50%-0.625rem)]"
          >
            <NumberField
              id={FIELD_IDS.Daily_Unlocks}
              value={values.Daily_Unlocks}
              onChange={(value) => onChange('Daily_Unlocks', value)}
              min={0}
              step={1}
              unit="unlocks"
              error={errors.Daily_Unlocks}
              placeholder="90"
            />
          </Field>
        </div>
      </FormSection>

      <FormSection
        step="03"
        icon={MoonStar}
        title="Daily rhythm"
        description="The hours that make up your average day."
      >
        <div className="space-y-6">
          <SliderField
            id={FIELD_IDS.Study_Hours}
            label="Study hours"
            value={values.Study_Hours}
            onChange={(value) => onChange('Study_Hours', value)}
            min={0}
            max={24}
            step={0.5}
            error={errors.Study_Hours}
            disabled={submitting}
          />
          <SliderField
            id={FIELD_IDS.Physical_Activity_Hours}
            label="Physical activity"
            value={values.Physical_Activity_Hours}
            onChange={(value) => onChange('Physical_Activity_Hours', value)}
            min={0}
            max={24}
            step={0.5}
            error={errors.Physical_Activity_Hours}
            disabled={submitting}
          />
          <SliderField
            id={FIELD_IDS.Sleep_Hours_Per_Night}
            label="Sleep per night"
            value={values.Sleep_Hours_Per_Night}
            onChange={(value) => onChange('Sleep_Hours_Per_Night', value)}
            min={0}
            max={24}
            step={0.5}
            error={errors.Sleep_Hours_Per_Night}
            disabled={submitting}
          />

          <DailyHoursMeter values={values} />
        </div>
      </FormSection>

      <FormSection
        step="04"
        icon={HeartPulse}
        title="Stress signal"
        description="Your self-reported stress level over a typical week."
      >
        <Field
          label="Stress level"
          htmlFor={FIELD_IDS.Stress_Level}
          error={errors.Stress_Level}
          required
        >
          <SegmentedControl
            id={FIELD_IDS.Stress_Level}
            label="Stress level"
            value={values.Stress_Level}
            onChange={(value) => onChange('Stress_Level', value)}
            options={STRESS_LEVELS}
            columnsClass="grid-cols-2 sm:grid-cols-4"
            disabled={submitting}
            error={errors.Stress_Level}
          />
        </Field>
      </FormSection>

      <div className="card p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-accent w-full sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                Estimating…
              </>
            ) : (
              <>
                <Sparkles size={16} aria-hidden="true" />
                Predict my score
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            disabled={submitting}
            className="btn btn-ghost w-full sm:w-auto"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Reset sample
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink/10 pt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/65">
          <span className="inline-flex items-center gap-1.5">
            <BrainCircuit size={12} aria-hidden="true" />
            POST /predict
          </span>
          <span>Validated by FastAPI</span>
          <span>Nothing stored</span>
        </div>
      </div>
    </form>
  )
}
