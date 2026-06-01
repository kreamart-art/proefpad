import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import {
  getBabyForUser, getTastedFoods, progress, getAllergenStatuses,
  suggestNextStep, recentLogs,
} from '@/lib/repo';
import { formatAge, formatDateTime } from '@/lib/age';
import { COPY } from '@/lib/guidance';
import { Logo } from '@/components/Logo';
import { PathArt } from '@/components/PathArt';
import { ReactionStatus } from '@/components/Status';
import { IconChevron, IconPlus } from '@/components/icons';

export const metadata = { title: 'Home' };

export default async function HomePage() {
  const user = await getCurrentUser();
  const baby = getBabyForUser(user.id);
  const tasted = getTastedFoods(baby.id);
  const prog = progress(baby.id);
  const statuses = getAllergenStatuses(baby.id);
  const next = suggestNextStep(baby, tasted, statuses);
  const recents = recentLogs(baby.id, 3);

  const pathStatuses = tasted.slice(0, 7).reverse().map((t) => t.worst);
  const allergPct = Math.round((prog.allergensIntroduced / prog.allergensTotal) * 100);
  const firstName = (user.name || '').split(' ')[0];
  const logHref = next.food ? `/loggen?food=${next.food.id}` : '/loggen';

  return (
    <main className="screen">
      <div className="topbar">
        <div className="who">
          <span className="babyname">{baby.name}</span>
          <span className="age">{formatAge(baby.birth_date)}</span>
        </div>
        <Logo size={32} />
      </div>

      {firstName && <p className="muted" style={{ marginTop: -6, marginBottom: 14 }}>Hoi {firstName} — je doet het goed.</p>}

      {/* Volgende stap */}
      <div className="next">
        <span className="label">Volgende stap</span>
        <h2>{next.title}</h2>
        <p>{next.body}</p>
        <div className="actions">
          <Link href={logHref} className="btn btn-primary" style={{ flex: 1 }}>
            <IconPlus width={20} height={20} /> Hapje loggen
          </Link>
          {next.food && (
            <Link href={`/voedingsmiddel/${next.food.id}`} className="btn btn-ghost">Meer</Link>
          )}
        </div>
      </div>

      {/* Voortgang */}
      <div className="section-title">Voortgang</div>
      <div className="progress-grid">
        <div className="stat">
          <div className="num">{prog.tastedCount}</div>
          <div className="lbl">voedingsmiddelen geproefd</div>
        </div>
        <div className="stat">
          <div className="num">{prog.allergensIntroduced}<span className="of"> / {prog.allergensTotal}</span></div>
          <div className="lbl">hoofdallergenen geïntroduceerd</div>
          <div className="bar"><span style={{ width: `${allergPct}%` }} /></div>
        </div>
      </div>

      {/* Het pad */}
      <div className="card" style={{ marginTop: 14, textAlign: 'center' }}>
        <div className="section-title" style={{ marginTop: 0 }}>Het pad tot nu toe</div>
        {tasted.length === 0 ? (
          <div className="empty" style={{ padding: '8px 0 4px' }}>
            <PathArt width={230} />
            <p>{COPY.legeProeflijst}</p>
          </div>
        ) : (
          <>
            <PathArt width={236} statuses={pathStatuses} />
            <p className="muted" style={{ marginTop: 6, fontSize: 13.5 }}>
              {prog.tastedCount} {prog.tastedCount === 1 ? 'stap' : 'stappen'} gezet — elk stipje een geproefd hapje.
            </p>
          </>
        )}
      </div>

      {/* Laatste logs */}
      {recents.length > 0 && (
        <>
          <div className="section-title">Laatste hapjes</div>
          <div className="list">
            {recents.map((l) => (
              <Link key={l.id} href={l.food_id ? `/voedingsmiddel/${l.food_id}` : '/proeflijst'} className="row link">
                <div className="grow">
                  <div className="title">{l.food_name}</div>
                  <div className="meta">{formatDateTime(l.logged_at)}</div>
                </div>
                <ReactionStatus value={l.reaction} />
                <IconChevron className="chev" width={18} height={18} />
              </Link>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
