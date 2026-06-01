'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { registerAction } from '@/app/actions';
import { Logo } from '@/components/Logo';

export default function RegisterPage() {
  const [state, action, pending] = useActionState(registerAction, {});
  return (
    <div className="shell">
      <div className="screen-plain">
        <Link href="/welkom" className="brandmark" style={{ marginTop: 8 }}>
          <Logo size={30} />proefpad
        </Link>
        <h1 style={{ marginTop: 30 }}>Maak een account</h1>
        <p className="muted mt-s">Zo blijft het pad van je kindje veilig bewaard — ook als je van telefoon wisselt.</p>

        {state?.error && <div className="error mt">{state.error}</div>}

        <form action={action} className="mt">
          <div className="field">
            <label htmlFor="name">Je naam</label>
            <input id="name" className="input" type="text" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="email">E-mailadres</label>
            <input id="email" className="input" type="email" name="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="password">Wachtwoord</label>
            <input id="password" className="input" type="password" name="password" autoComplete="new-password" required minLength={6} />
            <div className="hint">Minstens 6 tekens.</div>
          </div>
          <button className="btn btn-primary btn-block btn-lg" disabled={pending}>
            {pending ? 'Bezig…' : 'Account aanmaken'}
          </button>
        </form>

        <p className="center mt muted">
          Heb je al een account? <Link href="/login">Inloggen</Link>
        </p>
      </div>
    </div>
  );
}
