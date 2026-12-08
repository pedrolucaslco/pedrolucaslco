/** Handwritten aside with an arrow pointing back (left) at whatever precedes it. */
export function HandNote({ text }: { text: string }) {
  return (
    <span className="hand-note">
      <svg width="44" height="24" viewBox="0 0 44 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M42 8C32 2 17 4 4 17" pathLength="1" />
        <path d="M5 9l-1 8 9 1" pathLength="1" />
      </svg>
      <span>{text}</span>
    </span>
  )
}
