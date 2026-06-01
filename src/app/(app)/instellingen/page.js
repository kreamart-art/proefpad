import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser, listCaregivers, pendingInvite } from '@/lib/repo';
import { createInviteAction, removeCaregiverAction, logoutAction } from '@/app/actions';
import { DISCLAIMER } from '@/lib/guidance';
import { SettingsBabyForm } from '@/components/SettingsBabyForm';
import { CopyButton } from '@/components/CopyButton';
import { IconShare, IconChevron } from '@/components/icons';

export const metadata = { title: 'Instellingen' };

export default async function InstellingenPage() {
  const user = await getCurrentUser();
  const baby = getBabyForUser(user.id);
  const caregivers = listCaregivers(baby.id);
  const invite = pendingInvite(baby.id);

  return (
    <main className="screen">
      <div className="topbar">
        <div className="who">
          <span className="babyname" style={{ fontSize: 24 }}>Instellingen</span>
          <span className="age">Beheer {baby.name}’s pad</span>
        </div>
      </div>

      <Link href="/delen" className="row link" style={{ marginBottom: 6 }}>
        <span className="emoji"><IconShare width={20} height={20} /></span>
        <div className="grow"><div className="title">Deelbaar profiel</div><div className="meta">Link of kaartje voor oppas en oma</div></div>
        <IconChevron className="chev" width={18} height={18} />
      </Link>

      <div className="section-title">Gegevens van je kindje</div>
      <SettingsBabyForm baby={baby} />

      <div className="section-title">Partner meekijken</div>
      <div className="card">
        <div className="stack" style={{ gap: 10 }}>
          {caregivers.map((c) => (
            <div className="spread" key={c.id}>
              <div>
                <div className="title" style={{ fontWeight: 600 }}>{c.name}</div>
                <div className="meta">{c.role === 'ouder' ? 'Ouder' : 'Partner'} · {c.email}</div>
              </div>
              {c.role !== 'ouder' && (
                <form action={removeCaregiverAction}>
                  <input type="hidden" name="id" value={c.id} />
                  <button className="danger-link">Verwijder</button>
                </form>
              )}
            </div>
          ))}
        </div>

        {invite ? (
          <div className="reassure info" style={{ marginTop: 14 }}>
            <strong>Deelcode voor je partner</strong>
            Laat je partner een account maken en deze code invoeren:
            <div className="spread" style={{ marginTop: 10 }}>
              <span style={{ fontFamily: 'var(--font-kop)', fontWeight: 800, fontSize: 22, letterSpacing: 2 }}>{invite.code}</span>
              <CopyButton text={invite.code} className="btn btn-ghost" />
            </div>
          </div>
        ) : (
          <form action={createInviteAction} style={{ marginTop: 14 }}>
            <button className="btn btn-outline btn-block">Partner uitnodigen</button>
          </form>
        )}
      </div>

      <div className="section-title">Meldingen</div>
      <div className="card">
        <p style={{ lineHeight: 1.6 }}>Onderhoudsherinneringen zie je rustig in de app, bij <strong>Allergenen</strong>. Zo mis je niets, ook zonder push.</p>
        <p className="muted mt-s" style={{ fontSize: 13.5 }}>Push-meldingen komen later. Op iOS werken die pas ná installatie op je beginscherm.</p>
      </div>

      <div className="section-title">Taal</div>
      <div className="card">
        <select className="select" defaultValue="nl" disabled>
          <option value="nl">Nederlands</option>
        </select>
        <p className="muted mt-s" style={{ fontSize: 13.5 }}>Proefpad is voorlopig alleen in het Nederlands.</p>
      </div>

      <div className="section-title">Over &amp; bronnen</div>
      <div className="card">
        <p className="disclaimer" style={{ background: 'transparent', padding: 0 }}>{DISCLAIMER}</p>
        <hr className="divider" />
        <p style={{ lineHeight: 1.6 }}>De begeleiding in Proefpad is afgestemd op de richtlijnen van het <strong>Voedingscentrum</strong>. We verzinnen geen medische claims en houden het bij begeleiding.</p>
        <p className="muted mt-s" style={{ fontSize: 13.5 }}>Bron: Voedingscentrum — voedingscentrum.nl</p>
      </div>

      <div className="section-title">Account</div>
      <div className="card">
        <div className="spread">
          <div>
            <div className="title" style={{ fontWeight: 600 }}>{user.name}</div>
            <div className="meta">{user.email}</div>
          </div>
          <form action={logoutAction}><button className="danger-link">Uitloggen</button></form>
        </div>
      </div>

      <p className="center muted" style={{ marginTop: 22, fontSize: 12 }}>Proefpad · stap voor stap, smaak voor smaak.</p>
    </main>
  );
}
