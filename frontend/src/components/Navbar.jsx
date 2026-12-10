import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const links = [
  { label: 'Overview', to: '/' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'The model', to: '/#model' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/85 backdrop-blur-md">
      <div className="container-page flex h-[68px] items-center justify-between gap-4">
        <Link
          to="/"
          className="rounded-lg transition hover:opacity-80 focus-visible:ring-4 focus-visible:ring-ink/10"
          aria-label="MindMetric home"
        >
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-[13.5px] font-medium text-ink/70 transition hover:text-ink focus-visible:rounded focus-visible:ring-4 focus-visible:ring-ink/10"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/predict"
            className="btn btn-primary hidden !px-4 !py-2.5 text-[13px] md:inline-flex"
          >
            Get my score
            <ArrowUpRight size={15} strokeWidth={2.2} />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-ink/10 bg-white/60 text-ink transition hover:bg-white focus-visible:ring-4 focus-visible:ring-ink/10 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-ink/10 bg-cream/95 px-5 pb-5 pt-2 backdrop-blur-md md:hidden"
        >
          <nav className="flex flex-col" aria-label="Mobile">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="border-b border-ink/5 py-3 text-sm font-medium text-ink/70 transition hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
            <Link to="/predict" className="btn btn-accent mt-4 w-full">
              Get my score
              <ArrowUpRight size={16} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
