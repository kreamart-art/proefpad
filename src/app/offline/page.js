import { Logo } from '@/components/Logo';
import { COPY } from '@/lib/guidance';

export const metadata = { title: 'Offline' };

export default function OfflinePage() {
  return (
    <div className="shell">
      <main className="screen-plain center" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100dvh' }}>
        <div className="brandmark" style={{ justifyContent: 'center' }}><Logo size={30} />proefpad</div>
        <h1 style={{ marginTop: 22 }}>Even geen verbinding</h1>
        <p className="muted" style={{ marginTop: 12 }}>{COPY.offline}</p>
      </main>
    </div>
  );
}
