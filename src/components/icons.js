// Eenvoudige, ronde lijniconen — consistente lijndikte, currentColor.
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export function IconHome(p) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M9.5 20v-5h5v5" /></svg>
  );
}
export function IconList(p) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}><circle cx="5" cy="7" r="1.4" /><circle cx="5" cy="12.5" r="1.4" /><circle cx="5" cy="18" r="1.4" /><path d="M9.5 7h10M9.5 12.5h10M9.5 18h10" /></svg>
  );
}
export function IconLeaf(p) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}><path d="M5 19c0-7 5-12 14-12 0 9-5 13-11 13a4 4 0 0 1-3-1Z" /><path d="M9 15c2.5-2.5 5-3.5 8-4" /></svg>
  );
}
export function IconGear(p) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M21.5 12h-3M5.5 12h-3M18.5 5.5l-2 2M7.5 16.5l-2 2M18.5 18.5l-2-2M7.5 7.5l-2-2" /></svg>
  );
}
export function IconPlus(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>);
}
export function IconBack(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M15 5l-7 7 7 7" /></svg>);
}
export function IconChevron(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M9 5l7 7-7 7" /></svg>);
}
export function IconShare(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 15V4" /><path d="M8 8l4-4 4 4" /><path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" /></svg>);
}
export function IconCamera(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13" r="3.2" /></svg>);
}
export function IconCheck(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M5 12.5l4.5 4.5L19 6.5" /></svg>);
}
export function IconInfo(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>);
}
export function IconSearch(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>);
}
export function IconClock(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></svg>);
}
export function IconHeart(p) {
  return (<svg viewBox="0 0 24 24" {...base} {...p}><path d="M12 20s-7-4.4-7-9.3A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 2.7C19 15.6 12 20 12 20Z" /></svg>);
}
