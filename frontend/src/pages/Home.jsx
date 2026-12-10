import { Link } from 'react-router-dom'
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  CheckCircle2,
  ClipboardList,
  Gauge,
  Globe2,
  HeartPulse,
  Lock,
  Moon,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react'
import ScoreGauge from '../components/ScoreGauge.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import contour from '../assets/contour.svg'

const sampleRows = [
  { icon: Moon, label: 'Sleep', value: '6.7 h' },
  { icon: Smartphone, label: 'Screen time', value: '4.0 h' },
  { icon: BookOpen, label: 'Study', value: '4.5 h' },
  { icon: Activity, label: 'Movement', value: '2.2 h' },
]

const stats = [
  { icon: SlidersHorizontal, value: '12', label: 'behavioural inputs' },
  { icon: Gauge, value: '0–10', label: 'estimate range' },
  { icon: Zap, value: '<1s', label: 'typical inference' },
  { icon: Lock, value: '0', label: 'profiles stored' },
]

const steps = [
  {
    icon: ClipboardList,
    title: 'Describe a typical day',
    body: 'Twelve quick inputs cover your digital habits, study load, movement, sleep, and stress level.',
  },
  {
    icon: Server,
    title: 'The saved pipeline runs',
    body: 'Preprocessing and the trained model execute server-side through the existing FastAPI endpoint.',
  },
  {
    icon: Target,
    title: 'Read your estimate',
    body: 'A 0–10 score with context. Adjust an input and run it again to compare different routines.',
  },
]

const featureGroups = [
  {
    icon: Smartphone,
    title: 'Digital habits',
    items: ['Most-used platform', 'Purpose of use', 'Daily screen time', 'Daily unlocks'],
  },
  {
    icon: Moon,
    title: 'Daily rhythm',
    items: ['Sleep per night', 'Study hours', 'Physical activity'],
  },
  {
    icon: Globe2,
    title: 'Your context',
    items: ['Age', 'Gender', 'Country group', 'Academic level'],
  },
  {
    icon: HeartPulse,
    title: 'Wellbeing signal',
    items: ['Self-reported stress level'],
  },
]

const requestBody = `{
  "Age": 21,
  "Gender": "Male",
  "Country": "India",
  "Academic_Level": "Undergraduate",
  "Most_Used_Platform": "Instagram",
  "Purpose_Of_Use": "Entertainment",
  "Avg_Daily_Usage_Hours": 4.0,
  "Daily_Unlocks": 134,
  "Study_Hours": 4.5,
  "Physical_Activity_Hours": 2.2,
  "Sleep_Hours_Per_Night": 6.7,
  "Stress_Level": "Medium"
}`

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-80"
          aria-hidden="true"
        />
        <div className="container-page relative grid items-center gap-14 pb-16 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-24 lg:pt-20">
          <div className="animate-rise">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal/15 bg-white/70 px-3 py-1.5 shadow-sm backdrop-blur-sm">
              <Sparkles size={13} className="text-teal" aria-hidden="true" />
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-ink/65">
                ML-powered wellbeing insight
              </span>
            </span>

            <h1 className="mt-6 font-display text-[2.8rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink sm:text-6xl xl:text-[4.15rem]">
              Your everyday routine,
              <br className="hidden sm:block" /> translated into one{' '}
              <span className="relative inline-block text-teal">
                clear score.
                <svg
                  className="absolute -bottom-2 left-0 w-full text-mint"
                  viewBox="0 0 200 10"
                  fill="none"
                  aria-hidden="true"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 7C40 2.5 96 2 198 5.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[15.5px] leading-relaxed text-ink/65 sm:text-[17px]">
              MindMetric uses a trained machine-learning model to estimate a
              0–10 mental health score from your sleep, study, screen time, and
              stress patterns — in seconds.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/predict" className="btn btn-accent">
                Get my estimate
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a href="#how-it-works" className="btn btn-ghost">
                How it works
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5">
              {[
                { icon: ShieldCheck, text: 'No sign-up' },
                { icon: Lock, text: 'Nothing stored' },
                { icon: Zap, text: 'Instant estimate' },
              ].map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/65"
                >
                  <Icon size={13} className="text-teal" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          {/* Sample report card */}
          <div
            className="relative mx-auto w-full max-w-[430px] animate-rise"
            style={{ animationDelay: '120ms' }}
          >
            <div
              className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-mint/45 via-teal-wash/30 to-amber/10 blur-2xl"
              aria-hidden="true"
            />
            <div className="card relative overflow-hidden p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-ink/10 pb-4">
                <div>
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-ink/65">
                    Sample estimate
                  </p>
                  <p className="mt-1 text-sm font-semibold">A typical student day</p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-teal-wash px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-teal-dark">
                  <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-teal" />
                  Model ready
                </span>
              </div>

              <div className="flex flex-col items-center pt-5">
                <ScoreGauge
                  value={6.4}
                  size={212}
                  tone="teal"
                  label="Wellbeing estimate"
                  sublabel="Steady ground"
                />
              </div>

              <div className="mt-5 space-y-1">
                {sampleRows.map(({ icon: Icon, label, value }) => (
                  <div
                    key={label}
                    className="flex items-center gap-3 rounded-lg px-1 py-1.5"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-wash/70 text-teal-dark">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <span className="flex-1 text-xs font-medium text-ink/65">
                      {label}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-ink">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-5 border-t border-ink/10 pt-4 text-[11px] leading-relaxed text-ink/65">
                Sample profile · 21-year-old undergraduate. Your estimate is
                generated from your own inputs.
              </p>
            </div>

            <div className="absolute -right-4 top-24 hidden rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 shadow-lift sm:block">
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink/65">
                12 inputs
              </p>
              <p className="mt-0.5 font-display text-sm font-semibold">→ 1 score</p>
            </div>

            <div className="absolute -left-5 bottom-24 hidden items-center gap-2 rounded-xl border border-ink/10 bg-white px-3.5 py-2.5 shadow-lift sm:flex">
              <BrainCircuit size={16} className="text-teal" aria-hidden="true" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink/65">
                  Saved model
                </p>
                <p className="text-xs font-semibold">Random Forest pipeline</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="container-page pb-16 sm:pb-20">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-white/85 px-5 py-5 sm:px-6 sm:py-6">
              <Icon size={16} className="text-teal" aria-hidden="true" />
              <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] tabular-nums sm:text-[1.7rem]">
                {value}
              </p>
              <p className="mt-0.5 text-xs text-ink/65">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-y border-ink/10 bg-white/40 py-20"
      >
        <div className="container-page">
          <SectionHeading
            eyebrow="How it works"
            title="From a typical day to a readable estimate."
            description="No notebook, no file uploads, and no setup. The frontend collects your inputs and asks the existing backend for one prediction."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, body }, index) => (
              <div
                key={title}
                className="card group relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="absolute right-5 top-4 font-mono text-[28px] font-medium leading-none text-ink/[0.07]">
                  0{index + 1}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-wash text-teal-dark transition-colors group-hover:bg-teal group-hover:text-white">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-[-0.01em]">
                  {title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-ink/65">
                  {body}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-teal/15 bg-teal-wash/50 px-4 py-3 text-[12.5px] leading-relaxed text-ink/65">
            <CheckCircle2
              size={15}
              className="mt-0.5 shrink-0 text-teal-dark"
              aria-hidden="true"
            />
            <p>
              <span className="font-semibold text-ink">Same model, same endpoint.</span>{' '}
              The frontend calls <span className="font-mono text-[11.5px]">POST /predict</span>{' '}
              and never re-implements preprocessing or prediction logic.
            </p>
          </div>
        </div>
      </section>

      {/* Model + request */}
      <section id="model" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Under the hood"
              title="What the model looks at."
              description="Your estimate is built from the same twelve features used during training. The browser only handles the form — every transformation stays inside the saved pipeline."
            />

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {featureGroups.map(({ icon: Icon, title, items }) => (
                <div key={title} className="card p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-wash text-teal-dark">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-sm font-semibold">{title}</h3>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[12.5px] text-ink/65"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-teal/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="code-window">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2 w-2 rounded-full bg-rose/80" />
                  <span className="h-2 w-2 rounded-full bg-amber/80" />
                  <span className="h-2 w-2 rounded-full bg-mint/80" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.08em] text-cream/70">
                  prediction-request.json
                </span>
              </div>

              <pre className="overflow-x-auto p-4 text-[11.5px] leading-[1.7] text-cream/70">
                <code>{requestBody}</code>
              </pre>

              <div className="border-t border-white/10 bg-white/[0.03] px-4 py-3.5">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-cream/70">
                  Response · 200 OK
                </p>
                <code className="mt-1.5 block overflow-x-auto font-mono text-xs text-mint">
                  {'{ "predicted_mental_health_score": 6.41 }'}
                </code>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 px-1 text-[11.5px] leading-relaxed text-ink/65">
              <ShieldCheck size={13} className="mt-0.5 shrink-0 text-teal" aria-hidden="true" />
              The frontend sends exactly this body and reads only{' '}
              <span className="font-mono text-[10.5px]">predicted_mental_health_score</span>.
              No ML logic is duplicated in React.
            </p>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="container-page pb-16">
        <div className="flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white/55 p-5 sm:flex-row sm:items-center sm:gap-5 sm:p-6">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand text-ink/60">
            <HeartPulse size={19} aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-[15px] font-semibold">
              An estimate, not a diagnosis.
            </p>
            <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink/65">
              MindMetric is an educational project. If you are struggling, reach
              out to someone you trust or a licensed mental health professional.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-20 sm:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-14 shadow-lift sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage: `url(${contour})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-teal/30 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mint">
                Ready when you are
              </p>
              <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold leading-[1.08] tracking-[-0.025em] text-cream sm:text-[2.6rem]">
                Curious where your routine lands?
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/70">
                Twelve inputs, one estimate. No account, no stored profile, and
                no changes to the model or backend.
              </p>
            </div>

            <Link
              to="/predict"
              className="btn bg-mint text-ink hover:bg-white focus-visible:ring-mint/30"
            >
              Get my estimate
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
