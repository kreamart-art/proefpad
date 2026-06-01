import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser, listAllergensWithStatus, progress } from '@/lib/repo';
import { daysSince } from '@/lib/age';
import { DISCLAIMER, maintenanceReminder } from '@/lib/guidance';
import { AllergenStatus } from '@/components/Status';
import { AllergenControls } from '@/components/AllergenControls';

export const metadata = { title: 'Allergenen' };

export default async function AllergenenPage() {
  const user = await getCurrentUser();
  const baby = getBabyForUser(user.id);
  const allergens = listAllergensWithStatus(baby.id);
  const prog = progress(baby.id);

  return (
    <main className="screen">
      <div className="topbar">
        <div className="who">
          <span className="babyname" style={{ fontSize: 24 }}>Allergenen</span>
          <span className="age">{prog.allergensIntroduced} van {prog.allergensTotal} hoofdallergenen geïntroduceerd</span>
        </div>
      </div>

      {baby.risk_flag === 'ja' && (
        <div className="reassure info" style={{ marginBottom: 16 }}>
          <strong>Rustig en op tijd</strong>
          Bij verhoogd risico in de familie is het juist fijn om allergenen op tijd en stap voor stap te introduceren. Twijfel je? Je consultatiebureau denkt graag mee.
        </div>
      )}

      <div className="stack">
        {allergens.map((a) => {
          const d = a.status !== 'nog_niet' ? daysSince(a.last_given_at) : null;
          const remind = a.status !== 'nog_niet' && d !== null && d >= 7;
          return (
            <div key={a.key} className="card">
              <div className="spread">
                <h3>{a.name}</h3>
                <AllergenStatus value={a.status} />
              </div>
              <p className="muted" style={{ fontSize: 14, marginTop: 8, lineHeight: 1.55 }}>{a.intro}</p>
              <div style={{ marginTop: 10 }}>
                <span className="chip muted">bijv. {a.examples}</span>
              </div>

              {remind && (
                <div className="reassure mild" style={{ marginTop: 12, fontSize: 13.5 }}>
                  {a.name} is al {d} dagen niet gehad. {maintenanceReminder(a.name).split('. ').slice(1).join('. ')}
                </div>
              )}

              <AllergenControls allergenKey={a.key} status={a.status} />
            </div>
          );
        })}
      </div>

      <p className="disclaimer mt" style={{ marginTop: 18 }}>{DISCLAIMER}</p>
    </main>
  );
}
