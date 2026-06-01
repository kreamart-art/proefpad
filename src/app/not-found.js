import Link from 'next/link';
import { Logo } from '@/components/Logo';

export default function NotFound() {
  return (
    <div className="shell">
      <main className="screen-plain center" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', minHeight: '100dvh' }}>
        <div className="brandmark" style={{ justifyContent: 'center' }}><Logo size={30} />proefpad</div>
        <h1 style={{ marginTop: 22 }}>Dit pad loopt dood</h1>
        <p className="muted" style={{ marginTop: 12 }}>Deze pagina konden we niet vinden.</p>
        <Link href="/" className="btn btn-primary" style={{ marginTop: 18 }}>Terug naar het pad</Link>
      </main>
    </div>
  );
}
