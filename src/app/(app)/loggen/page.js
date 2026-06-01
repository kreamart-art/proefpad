import { listFoods, listAllergens } from '@/lib/repo';
import { LogForm } from '@/components/LogForm';

export const metadata = { title: 'Hapje loggen' };

export default async function LoggenPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const foods = listFoods();
  const allergenNames = Object.fromEntries(listAllergens().map((a) => [a.key, a.name]));
  return <LogForm foods={foods} allergenNames={allergenNames} preselect={sp.food ?? null} />;
}
