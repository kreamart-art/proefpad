import { notFound } from 'next/navigation';
import { getShareByToken, getBabyById, getTastedFoods, listAllergensWithStatus } from '@/lib/repo';
import { formatAge } from '@/lib/age';
import { DISCLAIMER, TAGLINE } from '@/lib/guidance';
import { ShareSummary } from '@/components/ShareSummary';
import { Logo } from '@/components/Logo';

export const metadata = { title: 'Gedeeld profiel', robots: { index: false, follow: false } };

export default async function PublicShare({ params }) {
  const { token } = await params;
  const profile = getShareByToken(token);
  if (!profile) notFound();
  const baby = getBabyById(profile.baby_id);
  if (!baby) notFound();

  const tasted = getTastedFoods(baby.id);
  const allergens = listAllergensWithStatus(baby.id).filter((a) => a.status !== 'nog_niet');
  const likes = tasted.filter((t) => t.worst !== 'opvallend').map((t) => ({ name: t.name, emoji: t.emoji }));
  const attention = tasted.filter((t) => t.worst === 'opvallend').map((t) => t.name);
  const introduced = allergens.map((a) => ({ name: a.name, status: a.status }));

  return (
    <div className="shell">
      <main className="screen-plain">
        <div className="brandmark" style={{ marginTop: 8 }}><Logo size={28} />proefpad</div>
        <h1 style={{ marginTop: 22 }}>Het pad van {baby.name}</h1>
        <p className="muted mt-s">Een alleen-lezen overzicht, gedeeld door de ouders.</p>

        <div style={{ marginTop: 16 }}>
          <ShareSummary
            name={baby.name}
            ageStr={formatAge(baby.birth_date)}
            likes={likes}
            introduced={introduced}
            attention={attention}
            notes={profile.free_notes}
            contact={profile.emergency_contact}
          />
        </div>

        <p className="disclaimer" style={{ marginTop: 16 }}>{DISCLAIMER}</p>
        <p className="center muted" style={{ marginTop: 18, fontSize: 12, paddingBottom: 24 }}>
          Gemaakt met Proefpad · {TAGLINE}
        </p>
      </main>
    </div>
  );
}
