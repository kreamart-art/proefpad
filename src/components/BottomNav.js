'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconHome, IconList, IconPlus, IconLeaf, IconGear } from './icons';

// Onderbalk, duimbereikbaar. De centrale "+ Hapje"-knop is het grootst, in salie.
export function BottomNav() {
  const path = usePathname();
  const on = (p) => path === p || path.startsWith(p + '/');
  return (
    <nav className="bottomnav" aria-label="Hoofdnavigatie">
      <Link href="/home" className={`navitem ${on('/home') ? 'active' : ''}`}>
        <IconHome /><span>Home</span>
      </Link>
      <Link href="/proeflijst" className={`navitem ${on('/proeflijst') || on('/voedingsmiddel') ? 'active' : ''}`}>
        <IconList /><span>Proeflijst</span>
      </Link>
      <Link href="/loggen" className="navitem center" aria-label="Hapje loggen">
        <span className="fab"><IconPlus /></span><span>Hapje</span>
      </Link>
      <Link href="/allergenen" className={`navitem ${on('/allergenen') ? 'active' : ''}`}>
        <IconLeaf /><span>Allergenen</span>
      </Link>
      <Link href="/instellingen" className={`navitem ${on('/instellingen') || on('/delen') ? 'active' : ''}`}>
        <IconGear /><span>Meer</span>
      </Link>
    </nav>
  );
}
