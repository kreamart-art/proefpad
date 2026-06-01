// Leeftijd berekenen en netjes in het Nederlands tonen.
// De leeftijd drijft alle begeleiding — maar het pad heeft nooit een deadline.

export function ageParts(birthDateIso, ref = new Date()) {
  const birth = new Date(birthDateIso);
  let months =
    (ref.getFullYear() - birth.getFullYear()) * 12 + (ref.getMonth() - birth.getMonth());
  const anchor = new Date(birth);
  anchor.setMonth(birth.getMonth() + months);
  if (anchor > ref) {
    months -= 1;
    anchor.setMonth(anchor.getMonth() - 1);
  }
  const days = Math.max(0, Math.floor((ref - anchor) / 86_400_000));
  const weeks = Math.floor(days / 7);
  return { months: Math.max(0, months), weeks };
}

export function monthsOld(birthDateIso, ref = new Date()) {
  return ageParts(birthDateIso, ref).months;
}

// "6 mnd, 2 wkn" — of alleen weken voor de allerjongsten.
export function formatAge(birthDateIso, ref = new Date()) {
  const { months, weeks } = ageParts(birthDateIso, ref);
  if (months <= 0) return `${weeks} ${weeks === 1 ? 'week' : 'wkn'}`;
  if (weeks === 0) return `${months} mnd`;
  return `${months} mnd, ${weeks} ${weeks === 1 ? 'wk' : 'wkn'}`;
}

// Hoeveel dagen geleden — voor onderhoudsherinneringen.
export function daysSince(iso, ref = new Date()) {
  if (!iso) return null;
  return Math.floor((ref - new Date(iso)) / 86_400_000);
}

export function ageLabel(ageMin) {
  if (ageMin <= 4) return 'rond de start (±4–6 mnd)';
  if (ageMin <= 6) return 'vanaf ±6 mnd';
  if (ageMin <= 8) return 'vanaf ±8 mnd';
  return 'wanneer het uitkomt';
}

// Datum/tijd voor in de UI, bijv. "1 jun, 09:24".
const MAANDEN = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
export function formatDateTime(iso) {
  const d = new Date(iso);
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${d.getDate()} ${MAANDEN[d.getMonth()]}, ${hh}:${mm}`;
}

export function formatDate(iso) {
  const d = new Date(iso);
  return `${d.getDate()} ${MAANDEN[d.getMonth()]} ${d.getFullYear()}`;
}
