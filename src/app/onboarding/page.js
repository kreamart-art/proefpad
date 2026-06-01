'use client';
import { useState } from 'react';
import { useActionState } from 'react';
import { createBabyAction, acceptInviteAction } from '@/app/actions';
import { Logo } from '@/components/Logo';
import { DISCLAIMER } from '@/lib/guidance';

export default function OnboardingPage() {
  const [state, action, pending] = useActionState(createBabyAction, {});
  const [inviteState, inviteAction, invitePending] = useActionState(acceptInviteAction, {});
  const [showInvite, setShowInvite] = useState(false);

  return (
    <div className="shell">
      <div className="screen-plain">
        <div className="brandmark" style={{ marginTop: 8 }}>
          <Logo size={30} />proefpad
        </div>
        <h1 style={{ marginTop: 26 }}>Laten we je kindje toevoegen</h1>
        <p className="muted mt-s">Even het hoognodige — daarna stemmen we de begeleiding af op de leeftijd. Je kunt het later altijd aanpassen.</p>

        {state?.error && <div className="error mt">{state.error}</div>}

        <form action={action} className="mt">
          <div className="field">
            <label htmlFor="name">Naam of bijnaam</label>
            <input id="name" className="input" type="text" name="name" placeholder="bijv. Sem" required />
          </div>
          <div className="field">
            <label htmlFor="birthDate">Geboortedatum</label>
            <input id="birthDate" className="input" type="date" name="birthDate" required />
            <div className="hint">Hiermee rekenen we de leeftijd uit — die drijft alle begeleiding.</div>
          </div>
          <div className="field">
            <label htmlFor="gender">Geslacht <span className="muted">(optioneel)</span></label>
            <select id="gender" className="select" name="gender" defaultValue="">
              <option value="">Zeg ik liever niet</option>
              <option value="jongen">Jongen</option>
              <option value="meisje">Meisje</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="riskFlag">Verhoogd allergierisico in de familie?</label>
            <select id="riskFlag" className="select" name="riskFlag" defaultValue="weet_niet">
              <option value="nee">Nee</option>
              <option value="ja">Ja</option>
              <option value="weet_niet">Weet ik niet</option>
            </select>
            <div className="hint">Dit kleurt alleen de toon van onze begeleiding — het is geen medische uitspraak.</div>
          </div>
          <div className="field">
            <label htmlFor="startSolids">Startdatum vaste voeding <span className="muted">(optioneel)</span></label>
            <input id="startSolids" className="input" type="date" name="startSolids" />
          </div>

          <label className="row" style={{ alignItems: 'flex-start', gap: 12, cursor: 'pointer' }}>
            <input type="checkbox" name="disclaimer" style={{ width: 22, height: 22, marginTop: 2, accentColor: 'var(--salie)' }} />
            <span style={{ fontSize: 13.5, color: 'var(--antraciet-zacht)' }}>
              Ik begrijp dat Proefpad <strong>begeleiding</strong> biedt, geen medisch advies.
            </span>
          </label>

          <button className="btn btn-primary btn-block btn-lg mt" disabled={pending}>
            {pending ? 'Bezig…' : 'Start het pad'}
          </button>
        </form>

        <hr className="divider" />

        {!showInvite ? (
          <p className="center muted">
            Uitgenodigd door je partner?{' '}
            <button className="danger-link" style={{ color: 'var(--salie-donker)' }} onClick={() => setShowInvite(true)}>
              Voer je code in
            </button>
          </p>
        ) : (
          <form action={inviteAction}>
            <p className="muted" style={{ marginBottom: 10 }}>Voer de deelcode in die je van je partner kreeg — dan kijk je in hetzelfde pad mee.</p>
            {inviteState?.error && <div className="error">{inviteState.error}</div>}
            <div className="field">
              <input className="input" name="code" placeholder="bijv. 9F3A21B7" autoCapitalize="characters" required />
            </div>
            <button className="btn btn-ghost btn-block" disabled={invitePending}>
              {invitePending ? 'Bezig…' : 'Meekijken'}
            </button>
          </form>
        )}

        <p className="disclaimer mt">{DISCLAIMER}</p>
      </div>
    </div>
  );
}
