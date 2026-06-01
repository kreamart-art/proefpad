import { headers } from 'next/headers';
import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser, getTastedFoods, listAllergensWithStatus, getShareProfile } from '@/lib/repo';
import { formatAge } from '@/lib/age';
import { COPY } from '@/lib/guidance';
import { ShareSummary } from '@/components/ShareSummary';
import { ShareControls } from '@/components/ShareControls';

export const metadata = { title: 'Delen' };

export default async function DelenPage() {
  const user = await getCurrentUser();
  const baby = getBabyForUser(user.id);
  const profile = getShareProfile(baby.id);
  const tasted = getTastedFoods(baby.id);
  const allergens = listAllergensWithStatus(baby.id).filter((a) => a.status !== 'nog_niet');

  const likes = tasted.filter((t) => t.worst !== 'opvallend').slice(0, 18).map((t) => ({ name: t.name, emoji: t.emoji }));
  const attention = tasted.filter((t) => t.worst === 'opvallend').map((t) => t.name);
  const introduced = allergens.map((a) => ({ name: a.name, status: a.status }));

  const h = await headers();
  const host = h.get('host');
  const proto = h.get('x-forwarded-proto') || 'http';
  const shareUrl = profile?.link_token ? `${proto}://${host}/p/${profile.link_token}` : null;

  return (
    <main className="screen">
      <div className="topbar">
        <div className="who">
          <span className="babyname" style={{ fontSize: 24 }}>Delen</span>
          <span className="age">Met oppas, opvang of oma</span>
        </div>
      </div>

      <div className="reassure info" style={{ marginBottom: 16 }}>{COPY.deelprofiel}</div>

      <ShareControls
        enabled={!!profile?.enabled}
        shareUrl={shareUrl}
        notes={profile?.free_notes}
        contact={profile?.emergency_contact}
      />

      <div className="section-title">Voorbeeld — zo zien zij het</div>
      <ShareSummary
        name={baby.name}
        ageStr={formatAge(baby.birth_date)}
        likes={likes}
        introduced={introduced}
        attention={attention}
        notes={profile?.free_notes}
        contact={profile?.emergency_contact}
      />
    </main>
  );
}
