const COLORS = ['rgb(74 54 232)', 'rgb(var(--pop-coral))', 'rgb(var(--pop-sun))', 'rgb(var(--pop-mint))', 'rgb(var(--pop-sky))'];
const PIECES: [number, number][] = [
  [-260, -150], [-200, -40], [-150, -210], [-90, -120], [-40, -230], [30, -170], [90, -240], [140, -100],
  [210, -190], [260, -60], [-230, 90], [-120, 130], [60, 150], [180, 110], [250, 60], [-30, 120],
];

/** A short burst for a right answer. Put it inside a positioned box; it plays once when it appears. */
export function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {PIECES.map(([x, y], i) => (
        <i key={i} style={{ '--x': `${x}px`, '--y': `${y}px`, background: COLORS[i % COLORS.length], animationDelay: `${(i % 4) * 30}ms` } as React.CSSProperties} />
      ))}
    </div>
  );
}
