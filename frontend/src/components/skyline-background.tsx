/**
 * Dekoratives Hintergrund-Ensemble aus Wolkenkratzern.
 * Liegt halbtransparent am unteren Bildschirmrand hinter dem Inhalt.
 * Zwei Tiefenebenen (hinten heller, vorne dunkler) sorgen für Räumlichkeit,
 * Farben stammen aus dem Theme (currentColor via text-primary).
 */
export function SkylineBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-0 flex justify-center overflow-hidden text-primary"
    >
      <svg
        viewBox="0 0 1200 360"
        preserveAspectRatio="xMidYMax slice"
        className="h-[45vh] max-h-[420px] w-full min-w-[1200px]"
        fill="currentColor"
      >
        {/* Hintere Ebene – hellere, weiter entfernte Türme */}
        <g opacity="0.06">
          <rect x="40" y="150" width="80" height="210" />
          <rect x="150" y="90" width="70" height="270" />
          <rect x="250" y="180" width="90" height="180" />
          <rect x="470" y="120" width="75" height="240" />
          <rect x="640" y="160" width="85" height="200" />
          <rect x="820" y="100" width="70" height="260" />
          <rect x="960" y="170" width="95" height="190" />
          <rect x="1090" y="130" width="80" height="230" />
        </g>

        {/* Vordere Ebene – markante Wolkenkratzer mit Fensterrastern */}
        <g opacity="0.12">
          {/* Turm 1 */}
          <rect x="90" y="200" width="70" height="160" />
          {/* Turm 2 – hoch, mit Spitze */}
          <rect x="200" y="70" width="60" height="290" />
          <polygon points="200,70 230,30 260,70" />
          {/* Turm 3 */}
          <rect x="300" y="140" width="90" height="220" />
          {/* Turm 4 – schlank */}
          <rect x="430" y="50" width="45" height="310" />
          <rect x="447" y="20" width="11" height="30" />
          {/* Turm 5 */}
          <rect x="520" y="170" width="80" height="190" />
          {/* Turm 6 – breit */}
          <rect x="640" y="110" width="110" height="250" />
          {/* Turm 7 */}
          <rect x="790" y="180" width="70" height="180" />
          {/* Turm 8 – hoch */}
          <rect x="900" y="80" width="65" height="280" />
          <polygon points="900,80 932,40 965,80" />
          {/* Turm 9 */}
          <rect x="1010" y="150" width="90" height="210" />
          {/* Turm 10 */}
          <rect x="1130" y="200" width="60" height="160" />
        </g>

        {/* Fenster – als negative Aussparungen angedeutet durch helle Punkte */}
        <g fill="var(--background)" opacity="0.5">
          {windowGrid(300, 150, 90, 220, 3, 8)}
          {windowGrid(640, 120, 110, 250, 4, 9)}
          {windowGrid(1010, 160, 90, 210, 3, 7)}
          {windowGrid(200, 90, 60, 270, 2, 9)}
        </g>
      </svg>
    </div>
  )
}

/** Erzeugt ein Raster kleiner Fenster-Rechtecke innerhalb eines Turms. */
function windowGrid(
  x: number,
  y: number,
  width: number,
  height: number,
  cols: number,
  rows: number,
) {
  const padX = 12
  const padY = 16
  const gapX = (width - padX * 2) / cols
  const gapY = (height - padY * 2) / rows
  const w = gapX * 0.45
  const h = gapY * 0.4
  const cells = []
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      cells.push(
        <rect
          key={`${c}-${r}`}
          x={x + padX + c * gapX}
          y={y + padY + r * gapY}
          width={w}
          height={h}
        />,
      )
    }
  }
  return cells
}
