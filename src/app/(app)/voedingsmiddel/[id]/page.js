import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser, getFood, getAllergen, logsForFood } from '@/lib/repo';
import { ageLabel, formatDateTime } from '@/lib/age';
import { ReactionStatus } from '@/components/Status';
import { IconBack, IconPlus } from '@/components/icons';

const NORMAAL = {
  groente: 'Veel baby’s kijken bij groente eerst bedenkelijk — zeker bij de bittere kant. Dat hoort erbij. Herhalen helpt; soms duurt het 8 tot 15 keer voor een smaak vertrouwd is.',
  fruit: 'Zoet gaat er meestal makkelijk in. Knoeien en met het eten spelen hoort gewoon bij het leren eten.',
  granen: 'Een nieuwe structuur is even wennen. Begin klein en bouw rustig op.',
  zuivel: 'Wat fronsen bij een frisse, nieuwe smaak is normaal. Kleine beetjes, vaak herhaald.',
  eiwit: 'Nieuwe, stevigere smaken zijn even wennen. Klein beginnen en herhalen is het idee.',
  peulvrucht: 'Peulvruchten kunnen in het begin wat winderig maken — dat trekt meestal bij.',
  vlees: 'Een steviger structuur vraagt oefening. Heel fijn maken en door bekende groente mengen helpt.',
  vet: 'Een klein beetje vet bij de maaltijd is juist fijn voor de energie.',
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const food = getFood(id);
  return { title: food ? food.name : 'Voedingsmiddel' };
}

export default async function FoodDetail({ params }) {
  const { id } = await params;
  const food = getFood(id);
  if (!food) notFound();

  const user = await getCurrentUser();
  const baby = getBabyForUser(user.id);
  const logs = logsForFood(baby.id, food.id, food.name);
  const allergen = food.allergen_group ? getAllergen(food.allergen_group) : null;

  return (
    <main className="screen">
      <div className="subhead">
        <Link href="/proeflijst" className="iconbtn" aria-label="Terug"><IconBack width={20} height={20} /></Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="emoji" style={{ width: 46, height: 46, fontSize: 24, ...(allergen ? { background: 'var(--terracotta-tint)' } : {}) }}>{food.emoji || '🥄'}</span>
          <div>
            <h1 style={{ fontSize: 24 }}>{food.name}</h1>
            <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
              <span className="chip age">{ageLabel(food.age_min)}</span>
              {allergen && <span className="chip allergeen">Allergeen: {allergen.name}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-title" style={{ marginTop: 0 }}>Zo bied je het aan</div>
        <p style={{ lineHeight: 1.6 }}>{food.prep}</p>
      </div>

      {allergen && (
        <div className="card">
          <div className="section-title" style={{ marginTop: 0 }}>Allergeen introduceren</div>
          <p style={{ lineHeight: 1.6 }}>{allergen.intro}</p>
          <p className="muted mt-s" style={{ fontSize: 13.5 }}><strong>Onderhoud:</strong> {allergen.maintenance}</p>
        </div>
      )}

      <div className="reassure info" style={{ marginTop: 14 }}>
        <strong>Is dit normaal?</strong>
        {NORMAAL[food.category] || 'Een nieuwe smaak is even wennen. Klein beginnen, rustig herhalen — geen haast.'}
      </div>

      <div className="section-title">Jouw loghistorie</div>
      {logs.length === 0 ? (
        <div className="card">
          <p className="muted">Nog niet geproefd. Geen haast — ieder kindje heeft z’n eigen tempo.</p>
        </div>
      ) : (
        <div className="list">
          {logs.map((l) => (
            <div key={l.id} className="row" style={{ alignItems: 'flex-start' }}>
              {l.photo && /* eslint-disable-next-line @next/next/no-img-element */ (
                <img src={l.photo} alt="" style={{ width: 44, height: 44, borderRadius: 10, objectFit: 'cover' }} />
              )}
              <div className="grow">
                <div className="title">{formatDateTime(l.logged_at)}</div>
                {l.reaction_note && <div className="meta" style={{ marginTop: 3 }}>{l.reaction_note}</div>}
              </div>
              <ReactionStatus value={l.reaction} />
            </div>
          ))}
        </div>
      )}

      <Link href={`/loggen?food=${food.id}`} className="btn btn-primary btn-block btn-lg mt" style={{ marginTop: 18 }}>
        <IconPlus width={20} height={20} /> {logs.length ? 'Opnieuw loggen' : 'Dit hapje loggen'}
      </Link>
    </main>
  );
}
