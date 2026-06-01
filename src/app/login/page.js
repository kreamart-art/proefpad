'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { loginAction } from '@/app/actions';
import { Logo } from '@/components/Logo';

export default function LoginPage() {
  const [state, action, pending] = useActionState(loginAction, {});
  return (
    <div className="shell">
      <div className="screen-plain">
        <Link href="/welkom" className="brandmark" style={{ marginTop: 8 }}>
          <Logo size={30} />proefpad
        </Link>
        <h1 style={{ marginTop: 30 }}>Welkom terug</h1>
        <p className="muted mt-s">Log in om verder te gaan op het pad.</p>

        {state?.error && <div className="error mt">{state.error}</div>}

        <form action={action} className="mt">
          <div className="field">
            <label htmlFor="email">E-mailadres</label>
            <input id="email" className="input" type="email" name="email" autoComplete="email" required />
          </div>
          <div className="field">
            <label htmlFor="password">Wachtwoord</label>
            <input id="password" className="input" type="password" name="password" autoComplete="current-password" required />
          </div>
          <button className="btn btn-primary btn-block btn-lg" disabled={pending}>
            {pending ? 'Bezig…' : 'Inloggen'}
          </button>
        </form>

        <p className="center mt muted">
          Nog geen account? <Link href="/registreren">Beginnen</Link>
        </p>
      </div>
    </div>
  );
}
