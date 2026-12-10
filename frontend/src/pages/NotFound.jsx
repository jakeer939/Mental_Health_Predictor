import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-wash text-teal-dark">
        <Compass size={24} aria-hidden="true" />
      </span>
      <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/65">
        404 · Off the map
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em]">
        This page doesn't exist.
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/65">
        The link may be outdated, but your estimate is still one click away.
      </p>
      <Link to="/" className="btn btn-primary mt-7">
        <ArrowLeft size={15} aria-hidden="true" />
        Back to overview
      </Link>
    </section>
  )
}
