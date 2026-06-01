import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser } from '@/lib/repo';
import { Logo } from '@/components/Logo';
import { PathArt } from '@/components/PathArt';
import { COPY, TAGLINE, DISCLAIMER } from '@/lib/guidance';

export const metadata = { title: 'Welkom' };

export default async function Welkom() {
  const user = await getCurrentUser();
  if (user) redirect(getBabyForUser(user.id) ? '/home' : '/onboarding');

  return (
    <div className="shell">
      <div className="screen-plain" style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
        <div className="brandmark" style={{ marginTop: 18 }}>
          <Logo size={32} />proefpad
        </div>

        <div style={{ marginTop: 'auto', textAlign: 'center' }}>
          <PathArt width={260} />
          <h1 style={{ marginTop: 18, fontSize: 30 }}>Welkom op het pad.</h1>
          <p className="muted" style={{ marginTop: 10, fontSize: 16, maxWidth: 320, marginInline: 'auto' }}>
            {COPY.welkom}
          </p>
          <p style={{ marginTop: 14, color: 'var(--terracotta-donker)', fontWeight: 600 }}>{TAGLINE}</p>
        </div>

        <div className="stack" style={{ marginTop: 'auto', paddingTop: 28 }}>
          <Link href="/registreren" className="btn btn-primary btn-block btn-lg">Beginnen</Link>
          <Link href="/login" className="btn btn-outline btn-block">Ik heb al een account</Link>
          <p className="disclaimer" style={{ marginTop: 8 }}>{DISCLAIMER}</p>
        </div>
      </div>
    </div>
  );
}
