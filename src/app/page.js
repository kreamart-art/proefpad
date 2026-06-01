import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { getBabyForUser } from '@/lib/repo';

export default async function Index() {
  const user = await getCurrentUser();
  if (!user) redirect('/welkom');
  const baby = getBabyForUser(user.id);
  redirect(baby ? '/home' : '/onboarding');
}
