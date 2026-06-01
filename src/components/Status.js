import { REACTION_LABELS, STATUS_LABELS } from '@/lib/guidance';

// Statuskleur is nooit de enige drager van betekenis — altijd ook een woord.
export function ReactionStatus({ value }) {
  return (
    <span className={`status ${value}`}>
      <span className={`dot ${value}`} />
      {REACTION_LABELS[value] ?? value}
    </span>
  );
}

export function AllergenStatus({ value }) {
  return (
    <span className={`status ${value}`}>
      <span className={`dot ${value}`} />
      {STATUS_LABELS[value] ?? value}
    </span>
  );
}
