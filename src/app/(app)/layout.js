import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser } from '@/lib/repo';
import { BottomNav } from '@/components/BottomNav';

export default async function AppLayout({ children }) {
  const user = await getCurrentUser();
  if (!user) redirect('/welkom');
  if (!getBabyForUser(user.id)) redirect('/onboarding');

  return (
    <div className="shell">
      {children}
      <BottomNav />
    </div>
  );
}
