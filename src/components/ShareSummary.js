import { AllergenStatus } from './Status';

// Alleen-lezen samenvatting — gebruikt in het deel-voorbeeld én op de publieke link.
export function ShareSummary({ name, ageStr, likes, introduced, attention, notes, contact }) {
  return (
    <div className="card">
      <div className="spread">
        <h2>{name}</h2>
        <span className="muted" style={{ fontSize: 14 }}>{ageStr}</span>
      </div>

      <div className="section-title" style={{ marginTop: 16 }}>Lust onder andere</div>
      {likes.length ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
          {likes.map((l) => (
            <span className="chip" key={l.name}>{l.emoji ? l.emoji + ' ' : ''}{l.name}</span>
          ))}
        </div>
      ) : (
        <p className="muted">Nog niets vastgelegd.</p>
      )}

      <div className="section-title">Allergenen</div>
      {introduced.length ? (
        <div className="stack" style={{ gap: 8 }}>
          {introduced.map((a) => (
            <div className="spread" key={a.name} style={{ fontSize: 14.5 }}>
              <span>{a.name}</span>
              <AllergenStatus value={a.status} />
            </div>
          ))}
        </div>
      ) : (
        <p className="muted">Nog geen allergenen geïntroduceerd.</p>
      )}

      {attention.length > 0 && (
        <div className="reassure opvallend" style={{ marginTop: 16 }}>
          <strong>Let op</strong>
          Bij deze hapjes is eerder een opvallende reactie gezien: {attention.join(', ')}. Bij twijfel: bel het noodcontact of de huisarts.
        </div>
      )}

      {notes && (
        <>
          <div className="section-title">Ritme & aandachtspunten</div>
          <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>{notes}</p>
        </>
      )}

      {contact && (
        <>
          <div className="section-title">Noodcontact</div>
          <p>{contact}</p>
        </>
      )}
    </div>
  );
}
