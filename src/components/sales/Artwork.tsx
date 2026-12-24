import type { MapPreviewItem } from '../../data/salesData';

// Ilustrações originais em SVG. Troque pelas imagens do seu próprio material quando estiverem prontas.
const INK = '#1D2F6F';
const COLORS = ['#FF6B57', '#2F8F6B', '#E0A800', '#4A6FD8'];
const TINTS = ['#FFE9E5', '#DDF3E8', '#FFF4C7', '#E3EAFC'];
const SPOTS = [
  { x: 20, y: 28 },
  { x: 272, y: 28 },
  { x: 20, y: 214 },
  { x: 272, y: 214 },
];

function MapShapes({ map }: { map: MapPreviewItem }) {
  return (
    <>
      <rect width="440" height="330" fill="#FFFDF6" />
      {SPOTS.map((spot, i) => (
        <path
          key={spot.x + '-' + spot.y}
          d={`M220 165 Q${spot.x + 74} 165 ${spot.x + 74} ${spot.y + 44}`}
          fill="none"
          stroke={COLORS[i]}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      {map.branches.map((branch, i) => {
        const spot = SPOTS[i];
        if (!spot) return null;
        return (
          <g key={branch.title}>
            <rect x={spot.x} y={spot.y} width="148" height="88" rx="12" fill={TINTS[i]} stroke={COLORS[i]} strokeWidth="2" />
            <text x={spot.x + 14} y={spot.y + 25} fontSize="16" fontWeight="800" fill={INK}>{branch.title}</text>
            {branch.lines.map((line, k) => (
              <text key={line} x={spot.x + 14} y={spot.y + 49 + k * 20} fontSize="13.5" fontWeight="500" fill="#25304F">{line}</text>
            ))}
          </g>
        );
      })}
      <rect x="135" y="139" width="170" height="52" rx="26" fill={INK} />
      <text x="220" y="172" fontSize="21" fontWeight="800" fill="#FFD600" textAnchor="middle">{map.title}</text>
    </>
  );
}

export function MapArtwork({ map }: { map: MapPreviewItem }) {
  return (
    <svg viewBox="0 0 440 330" className="w-full h-auto block" role="img" aria-label={`Exemplo de mapa mental: ${map.title}, ${map.level}`}>
      <MapShapes map={map} />
    </svg>
  );
}

export function KitArtwork() {
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  return (
    <svg viewBox="0 0 680 450" className="w-full h-auto block" role="img" aria-label="Ilustração do kit Inglês em Vista com mapas mentais do A1 ao C2">
      <rect width="680" height="450" fill="#DCE6FA" />
      <g transform="rotate(-7 170 250)">
        <rect x="50" y="95" width="230" height="290" rx="10" fill="#FFFFFF" />
        <rect x="70" y="118" width="120" height="14" rx="7" fill="#FF6B57" />
        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
          <rect key={n} x="70" y={155 + n * 28} width={n % 2 ? 150 : 185} height="9" rx="4.5" fill="#D5DDF0" />
        ))}
      </g>
      <g transform="rotate(7 520 250)">
        <rect x="400" y="95" width="230" height="290" rx="10" fill="#FFFDF6" />
        <circle cx="515" cy="235" r="34" fill="#FFD600" />
        {[[440, 150], [590, 150], [440, 325], [590, 325]].map(([x, y], i) => (
          <g key={`${x}-${y}`}>
            <path d={`M515 235 L${x} ${y}`} stroke={COLORS[i]} strokeWidth="5" />
            <circle cx={x} cy={y} r="22" fill={COLORS[i]} />
          </g>
        ))}
      </g>
      <rect x="165" y="60" width="350" height="315" rx="20" fill={INK} />
      <text x="340" y="150" fontSize="70" fontWeight="800" fill="#FFD600" textAnchor="middle">310</text>
      <text x="340" y="190" fontSize="27" fontWeight="700" fill="#FFFFFF" textAnchor="middle">mapas mentais</text>
      <text x="340" y="222" fontSize="21" fontWeight="500" fill="#DCE6FA" textAnchor="middle">Inglês em Vista</text>
      {levels.map((level, i) => (
        <g key={level}>
          <rect x={201 + (i % 3) * 98} y={252 + Math.floor(i / 3) * 52} width="82" height="40" rx="20" fill="#BDE7D3" />
          <text x={242 + (i % 3) * 98} y={279 + Math.floor(i / 3) * 52} fontSize="19" fontWeight="800" fill={INK} textAnchor="middle">{level}</text>
        </g>
      ))}
    </svg>
  );
}

export function BonusArtwork({ index }: { index: number }) {
  const labels = ['82 livros', '500 frases', 'Plano diário', '100 phrasal verbs', '150 expressões'];
  const bg = ['#BDE7D3', '#FFD9D2', '#FFE98A', '#CFDBFA', '#E3D8F5'][index] ?? '#BDE7D3';
  return (
    <svg viewBox="0 0 320 240" className="w-full h-full block" aria-hidden="true">
      <rect width="320" height="240" fill={bg} />
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" fill="#FFFFFF">
        {index === 0 && (<><rect x="95" y="50" width="34" height="100" rx="4" /><rect x="133" y="40" width="34" height="110" rx="4" fill="#FF6B57" /><rect x="177" y="48" width="34" height="104" rx="4" transform="rotate(10 194 100)" /></>)}
        {index === 1 && (<><path d="M80 45h110a12 12 0 0 1 12 12v45a12 12 0 0 1-12 12h-70l-22 22v-22H80a12 12 0 0 1-12-12V57a12 12 0 0 1 12-12z" /><path d="M165 88h80v48h-14v18l-20-18h-46z" fill="#FF6B57" /></>)}
        {index === 2 && (<><rect x="95" y="45" width="130" height="108" rx="10" /><path d="M95 76h130M125 34v22M195 34v22" /><path d="M125 112l22 20 46-38" stroke="#FF6B57" strokeWidth="8" fill="none" /></>)}
        {index === 3 && (<><rect x="75" y="68" width="78" height="62" rx="10" /><rect x="167" y="68" width="78" height="62" rx="10" fill="#FF6B57" /><path d="M147 99h26" strokeWidth="8" /></>)}
        {index === 4 && (<><rect x="90" y="52" width="95" height="92" rx="10" transform="rotate(-8 137 98)" /><rect x="140" y="52" width="95" height="92" rx="10" transform="rotate(8 187 98)" fill="#FFD600" /><path d="M165 88h46M163 108h34" /></>)}
      </g>
      <text x="160" y="203" fontSize="25" fontWeight="800" fill={INK} textAnchor="middle">{labels[index]}</text>
    </svg>
  );
}
