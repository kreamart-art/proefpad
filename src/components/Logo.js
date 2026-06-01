// Beeldmerk: een zacht stijgend pad van stippen. Het laatste stipje is groter
// en in de accentkleur — "waar je nu bent". Elke stip is een geproefd hapje.
export function Logo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M4 25 Q 9.5 23 11 21 Q 14 17 16 15 Q 19.5 12.5 22 11 Q 26 8.5 28 6.5"
        stroke="#cfe0cd" strokeWidth="2.4" strokeLinecap="round" fill="none"
      />
      <circle cx="4" cy="25" r="2.4" fill="#8BA888" />
      <circle cx="11" cy="21" r="2.4" fill="#8BA888" />
      <circle cx="16" cy="15" r="2.4" fill="#8BA888" />
      <circle cx="22" cy="11" r="2.4" fill="#8BA888" />
      <circle cx="28" cy="6.5" r="3.4" fill="#D98E73" />
    </svg>
  );
}
