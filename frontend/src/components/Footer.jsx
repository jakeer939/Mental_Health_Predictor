import { Link } from 'react-router-dom'
import { ArrowUpRight, Lock } from 'lucide-react'
import Logo from './Logo.jsx'

const exploreLinks = [
  { label: 'Overview', to: '/' },
  { label: 'Predictor', to: '/predict' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'The model', to: '/#model' },
]

const stack = [
  'React 18',
  'Tailwind CSS',
  'Axios',
  'FastAPI',
  'scikit-learn',
]

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/75">
              A clearer view of how everyday habits relate to student
              wellbeing, powered by an existing trained ML pipeline.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cream/70">
              <Lock size={12} className="text-mint" />
              No profiles stored
            </div>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/70">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-sm text-cream/60 transition hover:text-mint"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream/70">
              Built with
            </h3>
            <ul className="mt-4 space-y-2.5">
              {stack.map((item) => (
                <li key={item} className="text-sm text-cream/60">
                  {item}
                </li>
              ))}
              <li className="pt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/70">
                POST /predict
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MindMetric. For educational use.</p>
          <p className="max-w-xl leading-relaxed sm:text-right">
            Estimates are not medical advice. If you are struggling, contact a
            trusted person or a licensed professional.
          </p>
        </div>

        <Link
          to="/predict"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-mint transition hover:text-white"
        >
          Try the predictor
          <ArrowUpRight size={13} />
        </Link>
      </div>
    </footer>
  )
}
