'use client';
import { useActionState } from 'react';
import { updateBabyAction } from '@/app/actions';

export function SettingsBabyForm({ baby }) {
  const [state, action, pending] = useActionState(updateBabyAction, {});
  return (
    <form action={action}>
      <div className="card">
        <div className="field">
          <label htmlFor="s-name">Naam of bijnaam</label>
          <input id="s-name" className="input" name="name" defaultValue={baby.name} required />
        </div>
        <div className="field">
          <label htmlFor="s-birth">Geboortedatum</label>
          <input id="s-birth" className="input" type="date" name="birthDate" defaultValue={baby.birth_date?.slice(0, 10)} required />
        </div>
        <div className="field">
          <label htmlFor="s-gender">Geslacht</label>
          <select id="s-gender" className="select" name="gender" defaultValue={baby.gender || ''}>
            <option value="">Zeg ik liever niet</option>
            <option value="jongen">Jongen</option>
            <option value="meisje">Meisje</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="s-risk">Verhoogd allergierisico in de familie?</label>
          <select id="s-risk" className="select" name="riskFlag" defaultValue={baby.risk_flag || 'weet_niet'}>
            <option value="nee">Nee</option>
            <option value="ja">Ja</option>
            <option value="weet_niet">Weet ik niet</option>
          </select>
        </div>
        <div className="field" style={{ marginBottom: 0 }}>
          <label htmlFor="s-solids">Startdatum vaste voeding</label>
          <input id="s-solids" className="input" type="date" name="startSolids" defaultValue={baby.start_solids?.slice(0, 10) || ''} />
        </div>
      </div>
      {state?.error && <div className="error" style={{ marginTop: 12 }}>{state.error}</div>}
      <button className="btn btn-primary btn-block" style={{ marginTop: 14 }} disabled={pending}>
        {pending ? 'Bezig…' : state?.ok ? 'Opgeslagen ✓' : 'Opslaan'}
      </button>
    </form>
  );
}
