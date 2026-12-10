export default function Logo({ light = false, showWordmark = true }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-[11px] shadow-sm ${
          light ? 'bg-mint text-ink' : 'bg-ink text-mint'
        }`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M2.5 12h4l2-5.5 3.2 11L15 9.5l1.6 2.5h4.9"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showWordmark && (
        <span
          className={`font-display text-[19px] font-semibold tracking-[-0.02em] ${
            light ? 'text-cream' : 'text-ink'
          }`}
        >
          Mind<span className={light ? 'text-mint' : 'text-teal'}>Metric</span>
        </span>
      )}
    </span>
  )
}
