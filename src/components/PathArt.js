// Het kenmerkende pad-element: een zacht, organisch stijgend pad van stippen.
// Komt terug op home, in lege staten en bij mijlpalen. Geen rechte lijn.
const PTS = [
  [18, 80], [54, 72], [92, 60], [128, 54], [164, 42], [198, 31], [226, 20],
];
const COLOR = {
  geproefd: '#7FA37C', geen: '#7FA37C', geintroduceerd: '#7FA37C',
  mild: '#E0A458', opvallend: '#C77B5A', onderhouden: '#8BA888',
  ahead: '#E0DAD0', start: '#8BA888', doel: '#D98E73',
};

function smoothPath(pts) {
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    d += ` Q ${mx} ${y0} ${x1} ${y1}`;
  }
  return d;
}

// statuses: optionele array met statuskleuren voor de eerste stippen (home).
// Zonder statuses tonen we een uitnodigend beginpunt + doel (lege staat).
export function PathArt({ width = 244, statuses = null }) {
  const colors = PTS.map((_, i) => {
    if (statuses && statuses.length) {
      if (i < statuses.length) return COLOR[statuses[i]] ?? COLOR.geproefd;
      return COLOR.ahead;
    }
    if (i === 0) return COLOR.start;
    if (i === PTS.length - 1) return COLOR.doel;
    return COLOR.ahead;
  });

  return (
    <svg className="path-art" width={width} height={(width * 96) / 244} viewBox="0 0 244 96" fill="none" aria-hidden="true">
      <path d={smoothPath(PTS)} stroke="#E7E1D8" strokeWidth="3" strokeLinecap="round" fill="none" />
      {PTS.map(([x, y], i) => {
        const last = i === PTS.length - 1;
        const r = last ? 8 : 6;
        return <circle key={i} cx={x} cy={y} r={r} fill={colors[i]} />;
      })}
    </svg>
  );
}
