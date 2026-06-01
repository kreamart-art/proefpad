import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser, getTastedFoods } from '@/lib/repo';
import { formatDate } from '@/lib/age';
import { COPY } from '@/lib/guidance';
import { ReactionStatus } from '@/components/Status';
import { PathArt } from '@/components/PathArt';
import { IconChevron, IconPlus } from '@/components/icons';

export const metadata = { title: 'Proeflijst' };

const FILTERS = [['alle', 'Alle'], ['allergenen', 'Allergenen'], ['reactie', 'Met reactie']];

export default async function ProeflijstPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const filter = sp.f || 'alle';
  const user = await getCurrentUser();
  const baby = getBabyForUser(user.id);

  const all = getTastedFoods(baby.id);
  let items = all;
  if (filter === 'allergenen') items = all.filter((i) => i.isAllergen);
  else if (filter === 'reactie') items = all.filter((i) => i.hasReaction);

  return (
    <main className="screen">
      <div className="topbar">
        <div className="who">
          <span className="babyname" style={{ fontSize: 24 }}>Proeflijst</span>
          <span className="age">{all.length} {all.length === 1 ? 'voedingsmiddel' : 'voedingsmiddelen'} geproefd</span>
        </div>
      </div>

      {all.length === 0 ? (
        <div className="card">
          <div className="empty">
            <PathArt width={230} />
            <p>{COPY.legeProeflijst}</p>
            <Link href="/loggen" className="btn btn-primary mt" style={{ marginTop: 16 }}>
              <IconPlus width={20} height={20} /> Eerste hapje loggen
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
            {FILTERS.map(([k, l]) => (
              <Link
                key={k} href={`/proeflijst?f=${k}`}
                className="chip"
                style={filter === k ? { background: 'var(--salie)', color: '#fff' } : { background: 'var(--wit)', color: 'var(--antraciet-zacht)', border: '1px solid var(--grijs-licht)' }}
              >
                {l}
              </Link>
            ))}
          </div>

          {items.length === 0 ? (
            <p className="muted center" style={{ marginTop: 30 }}>
              {filter === 'reactie' ? 'Nog geen hapjes met een reactie — fijn rustig zo.' : 'Nog niets in dit filter.'}
            </p>
          ) : (
            <div className="list">
              {items.map((it) => {
                const inner = (
                  <>
                    <span className="emoji" style={it.isAllergen ? { background: 'var(--terracotta-tint)' } : null}>{it.emoji || '🥄'}</span>
                    <div className="grow">
                      <div className="title" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        {it.name}
                        {it.isAllergen && <span className="chip allergeen">allergeen</span>}
                      </div>
                      <div className="meta">1e keer {formatDate(it.firstAt)} · {it.count}× geproefd</div>
                    </div>
                    <ReactionStatus value={it.worst} />
                    {it.foodId && <IconChevron className="chev" width={18} height={18} />}
                  </>
                );
                return it.foodId ? (
                  <Link key={it.key} href={`/voedingsmiddel/${it.foodId}`} className="row link">{inner}</Link>
                ) : (
                  <div key={it.key} className="row">{inner}</div>
                );
              })}
            </div>
          )}
        </>
      )}
    </main>
  );
}
