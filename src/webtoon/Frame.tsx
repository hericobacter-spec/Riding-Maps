import { Person } from "./cast";
import type { Bg, Fx, Panel } from "./types";

const FRONT = new Set<Fx>([
  "crowd",
  "door",
  "vip-table",
  "gift",
  "bracelet",
  "tip",
  "perfume",
  "tableno",
  "phone-glow",
  "phone-down",
]);

export function ArtDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none fixed h-0 w-0" aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#07060f" />
          <stop offset="0.55" stopColor="#1a0a24" />
          <stop offset="1" stopColor="#2a1030" />
        </linearGradient>
        <linearGradient id="scrimTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050308" stopOpacity="0.78" />
          <stop offset="1" stopColor="#050308" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="scrimBot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050308" stopOpacity="0" />
          <stop offset="1" stopColor="#050308" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="spot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.72" />
          <stop offset="0.4" stopColor="#ffd0e6" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ff4d8d" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="under" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#d6e4ff" stopOpacity="0" />
          <stop offset="1" stopColor="#d6e4ff" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd2a0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd2a0" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

function Background({ bg }: { bg: Bg }) {
  if (bg === "black") return <rect width="360" height="640" fill="#050308" />;
  if (bg === "night") {
    const windows: Array<[number, number]> = [
      [48, 270],
      [66, 304],
      [142, 236],
      [198, 208],
      [248, 258],
      [304, 228],
    ];
    return (
      <g>
        <rect width="360" height="640" fill="#050308" />
        <rect width="360" height="440" fill="url(#sky)" />
        <polygon
          points="0,470 0,246 36,232 78,308 112,210 156,252 190,172 232,236 270,188 314,248 360,214 360,470"
          fill="#0b0910"
        />
        {windows.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="6" height="8" fill="#ffb3d2" opacity="0.6" />
        ))}
        <rect y="468" width="360" height="172" fill="#140c16" />
        <rect y="528" width="360" height="112" fill="#1a1020" />
        <ellipse cx="180" cy="568" rx="78" ry="10" fill="#ff3d8a" opacity="0.28" />
      </g>
    );
  }
  if (bg === "club") {
    return (
      <g>
        <rect width="360" height="640" fill="#100814" />
        <polygon points="0,0 200,160 0,340" fill="#ff3d8a" opacity="0.14" />
        <polygon points="360,0 200,210 360,400" fill="#7c4dff" opacity="0.16" />
        <circle cx="70" cy="150" r="28" fill="#ff4d8d" opacity="0.12" />
        <circle cx="300" cy="220" r="40" fill="#7c4dff" opacity="0.12" />
        <circle cx="180" cy="90" r="18" fill="#ffd0e6" opacity="0.08" />
        <rect y="560" width="360" height="80" fill="#07050a" />
      </g>
    );
  }
  if (bg === "backstage") {
    return (
      <g>
        <rect width="360" height="640" fill="#1c1422" />
        <rect y="500" width="360" height="140" fill="#120c16" />
        <rect x="0" y="0" width="360" height="46" fill="#120c18" />
      </g>
    );
  }
  if (bg === "stage") {
    return (
      <g>
        <rect width="360" height="640" fill="#050308" />
        <ellipse cx="180" cy="575" rx="170" ry="26" fill="#140c18" />
      </g>
    );
  }
  if (bg === "vip") {
    return (
      <g>
        <rect width="360" height="640" fill="#120c10" />
        <ellipse cx="180" cy="90" rx="110" ry="54" fill="url(#lamp)" />
        <path d="M0,430 Q180,390 360,450 L360,640 L0,640 Z" fill="#1a1210" />
      </g>
    );
  }
  if (bg === "hall") {
    return (
      <g>
        <rect width="360" height="640" fill="#0c0a10" />
        <polygon points="0,0 78,0 118,640 0,640" fill="#16141c" />
        <polygon points="360,0 282,0 242,640 360,640" fill="#16141c" />
        <rect x="150" y="70" width="60" height="100" fill="#ff3d8a" opacity="0.16" />
        <rect y="560" width="360" height="80" fill="#08070c" />
      </g>
    );
  }
  return (
    <g>
      <rect width="360" height="640" fill="#0c0a10" />
      <polygon points="210,0 100,640 300,640" fill="#fff" opacity="0.05" />
      <rect y="560" width="360" height="80" fill="#08070c" />
      <ellipse cx="180" cy="120" rx="40" ry="16" fill="#ff4d8d" opacity="0.08" />
    </g>
  );
}

function Sign() {
  return (
    <g className="flicker">
      <rect x="70" y="132" width="220" height="150" rx="10" fill="#120810" stroke="#ff4d9a" strokeWidth="3" />
      <text x="180" y="242" textAnchor="middle" className="neon-sign">
        밤
      </text>
    </g>
  );
}

function Queue() {
  const spots = [30, 82, 132, 184, 236, 286, 332];
  return (
    <g>
      {spots.map((x, i) => (
        <g key={x} transform={`translate(${x} ${518 + (i % 2) * 10})`}>
          <ellipse cx="0" cy="48" rx="16" ry="5" fill="#000" opacity="0.45" />
          <path d="M-14,42 L-10,-8 C-8,-28 8,-28 10,-8 L14,42 Z" fill={i % 2 ? "#1c1224" : "#120c18"} />
          <circle cy="-20" r="10" fill="#1a1020" />
          <path d="M-12,-16 C-6,-34 8,-34 12,-16" fill="#100810" />
        </g>
      ))}
    </g>
  );
}

function Mirror() {
  const bulbs = [62, 98, 134, 170, 206, 242, 278];
  return (
    <g>
      <rect x="36" y="78" width="288" height="390" rx="8" fill="#241c30" stroke="#ead6b4" strokeWidth="7" />
      <rect x="52" y="94" width="256" height="358" fill="#2c2238" />
      {bulbs.map((x) => (
        <circle key={x} cx={x} cy="58" r="7" fill="#ffe1b0" />
      ))}
    </g>
  );
}

function Dancers() {
  return (
    <g>
      <Mini x={62} hair="#3a1828" />
      <Mini x={304} hair="#241820" flip />
    </g>
  );
}

function Mini({ x, hair, flip }: { x: number; hair: string; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 360) scale(${flip ? -0.72 : 0.72} 0.72)`}>
      <path d="M-28,16 C-46,-50 46,-50 28,16 C48,90 16,170 -8,176 C-40,150 -52,70 -28,16 Z" fill={hair} />
      <ellipse cy="8" rx="22" ry="28" fill="#f3c7b0" />
      <path d="M-34,36 L-40,120 L40,120 L34,36 Z" fill="#3a1830" />
    </g>
  );
}

function Spotlight() {
  return (
    <g>
      <polygon points="180,0 24,640 336,640" fill="url(#spot)" />
      <polygon points="0,60 0,640 110,640" fill="#7c4dff" opacity="0.14" />
      <polygon points="360,20 360,640 250,640" fill="#ff3d8a" opacity="0.12" />
    </g>
  );
}

function Crowd() {
  return (
    <g>
      {Array.from({ length: 11 }, (_, i) => {
        const x = 6 + i * 33;
        return (
          <g key={x}>
            <path d={`M ${x} 640 L ${x + 8} ${528 - (i % 3) * 12} L ${x + 20} 640`} fill="#07050c" />
            <circle cx={x + 12} cy={508 - (i % 4) * 8} r="11" fill="#120c14" />
            {i % 2 === 0 && (
              <path d={`M ${x + 4} 470 l 6 -26 l 6 26`} fill="#1a1020" />
            )}
          </g>
        );
      })}
    </g>
  );
}

function Door() {
  return (
    <g>
      <rect width="40" height="640" fill="#0a080c" />
      <rect x="320" width="40" height="640" fill="#0a080c" />
      <rect width="360" height="32" fill="#0a080c" />
      <rect y="600" width="360" height="40" fill="#0a080c" />
    </g>
  );
}

function VipTable() {
  return (
    <g>
      <path d="M10,520 H350 L328,630 H32 Z" fill="#1c1412" />
      <ellipse cx="180" cy="534" rx="150" ry="18" fill="#2a1c18" />
    </g>
  );
}

function Gift() {
  return (
    <g transform="translate(180 400)">
      <ellipse cx="0" cy="78" rx="120" ry="22" fill="#1a1210" />
      <rect x="-62" y="-36" width="124" height="86" rx="6" fill="#1a1218" stroke="#e4c27a" strokeWidth="3" />
      <path d="M-62,-36 H62 V-16 H-62 Z" fill="#2a1c22" />
      <path d="M0,-36 V50" stroke="#e4c27a" strokeWidth="3" />
      <path d="M-18,18 Q0,-4 18,18" fill="none" stroke="#f0d48a" strokeWidth="4" strokeLinecap="round" />
      <circle cy="6" r="4" fill="#fff6d0" />
    </g>
  );
}

function Bracelet() {
  const links = [0, 1, 2, 3, 4, 5, 6];
  return (
    <g transform="translate(28 300)">
      <path d="M0,36 H214 Q250,36 254,68 Q258,102 214,102 H0 Z" fill="#f3c7b0" />
      <path d="M0,70 H220" stroke="#e2aa90" strokeWidth="10" opacity="0.35" />
      <path d="M206,46 L286,18 L300,36 L220,72 Z" fill="#f3c7b0" />
      <path d="M210,74 L278,62 L286,80 L214,96 Z" fill="#e8b89a" />
      <path d="M148,8 C186,-24 246,4 232,42 C206,30 168,32 146,52 Z" fill="#e0b396" />
      {links.map((i) => (
        <ellipse key={i} cx={78 + i * 18} cy={68} rx="10" ry="6" fill="none" stroke="#f0d48a" strokeWidth="3.5" />
      ))}
      <circle cx="132" cy="62" r="4.5" fill="#fff6d0" />
    </g>
  );
}

function Tip() {
  return (
    <g transform="translate(180 470)">
      <ellipse cx="0" cy="36" rx="150" ry="24" fill="#241810" />
      <rect x="-78" y="-48" width="132" height="74" rx="4" fill="#f4efe4" transform="rotate(-8)" />
      <rect x="-62" y="-34" width="96" height="8" fill="#c8b48a" transform="rotate(-8)" />
      <rect x="-54" y="-16" width="78" height="8" fill="#ddd0ae" transform="rotate(-8)" />
    </g>
  );
}

function Perfume() {
  return (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx={286 + i * 10}
          cy={150 - i * 16}
          r={9 - i}
          fill="#ff8ac4"
          opacity={0.34 - i * 0.04}
        />
      ))}
    </g>
  );
}

function Sound() {
  return (
    <g fill="none" stroke="#ffd0e4" strokeWidth="2">
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M28 ${210 + i * 46} a 26 26 0 0 1 0 36`} opacity={0.45 - i * 0.08} />
      ))}
    </g>
  );
}

function Chairs() {
  return (
    <g>
      {[48, 128, 214, 292].map((x) => (
        <g key={x} transform={`translate(${x} 500)`}>
          <rect x="-28" y="8" width="56" height="8" rx="2" fill="#2a242c" />
          <path d="M-16,6 L-20,-28 M16,6 L20,-28" stroke="#2a242c" strokeWidth="4" />
          <rect x="-22" y="-36" width="44" height="8" rx="2" fill="#322c34" />
        </g>
      ))}
    </g>
  );
}

function PhoneGlow() {
  return <rect width="360" height="640" fill="url(#under)" />;
}

function PhoneDown() {
  return (
    <g transform="translate(200 500) rotate(-10)">
      <rect x="-24" y="-44" width="48" height="84" rx="6" fill="#121218" stroke="#3a3a44" strokeWidth="2" />
      <rect x="-18" y="-36" width="36" height="64" rx="2" fill="#0a0a0e" />
    </g>
  );
}

function TableNo() {
  return (
    <g transform="translate(268 430) rotate(-8)">
      <rect x="-30" y="-40" width="60" height="76" rx="4" fill="#f7f1e6" />
      <text
        x="0"
        y="8"
        textAnchor="middle"
        fontSize="22"
        fill="#1a1020"
        fontFamily="var(--font-wt-sans), sans-serif"
      >
        V3
      </text>
    </g>
  );
}

function Masks() {
  const xs = [70, 180, 290];
  return (
    <g>
      {xs.map((x, i) => (
        <g key={x} transform={`translate(${x} 300)`}>
          <ellipse cx="0" cy="150" rx="34" ry="8" fill="#000" opacity="0.35" />
          <path d="M-28,140 L-18,20 C-12,-20 12,-20 18,20 L28,140 Z" fill={i === 1 ? "#161028" : "#1a1020"} />
          <circle cy="-6" r="20" fill="#1a1020" />
          {i === 0 && <rect x="16" y="70" width="26" height="14" rx="2" fill="#d6c27a" transform="rotate(-16 29 77)" />}
          {i === 1 && <rect x="-4" y="78" width="8" height="28" rx="2" fill="#9fe7e2" opacity="0.7" />}
        </g>
      ))}
    </g>
  );
}

function Bass() {
  const heights = [48, 96, 140, 78, 160, 110, 64, 120];
  return (
    <g>
      {heights.map((h, i) => (
        <rect
          key={h + i}
          x={28 + i * 40}
          y={430 - h}
          width="16"
          height={h}
          rx="2"
          fill={i % 2 ? "#ff3d8a" : "#7c4dff"}
          opacity="0.9"
        />
      ))}
    </g>
  );
}

function Stranger() {
  return (
    <g transform="translate(292 268)">
      <circle cy="-36" r="16" fill="#1a1018" />
      <path d="M-18,-8 L-22,78 L22,78 L18,-8 Z" fill="#1a1018" />
    </g>
  );
}

function ExitDoor() {
  return (
    <g>
      <rect x="248" y="150" width="96" height="320" fill="#07060d" />
      <rect x="244" y="146" width="104" height="328" fill="none" stroke="#4a3c50" strokeWidth="4" />
      <circle cx="262" cy="310" r="3" fill="#e4c27a" />
      <ellipse cx="296" cy="470" rx="30" ry="6" fill="#ff4d8d" opacity="0.2" />
    </g>
  );
}

function VipDoor() {
  return (
    <g>
      <rect x="16" y="130" width="92" height="300" fill="#1a1214" stroke="#3a3038" strokeWidth="4" />
      <rect x="28" y="146" width="68" height="36" fill="#ffb3c7" opacity="0.18" />
      <circle cx="92" cy="280" r="3" fill="#e4c27a" />
    </g>
  );
}

function Spark() {
  return (
    <g>
      <circle cx="180" cy="120" r="3" fill="#fff" />
      <circle cx="180" cy="120" r="10" fill="#ffd0e6" opacity="0.45" />
    </g>
  );
}

function Effect({ id }: { id: Fx }) {
  switch (id) {
    case "sign":
      return <Sign />;
    case "queue":
      return <Queue />;
    case "mirror":
      return <Mirror />;
    case "dancers":
      return <Dancers />;
    case "spotlight":
      return <Spotlight />;
    case "crowd":
      return <Crowd />;
    case "door":
      return <Door />;
    case "vip-table":
      return <VipTable />;
    case "gift":
      return <Gift />;
    case "bracelet":
      return <Bracelet />;
    case "tip":
      return <Tip />;
    case "perfume":
      return <Perfume />;
    case "sound":
      return <Sound />;
    case "chairs":
      return <Chairs />;
    case "phone-glow":
      return <PhoneGlow />;
    case "phone-down":
      return <PhoneDown />;
    case "tableno":
      return <TableNo />;
    case "masks":
      return <Masks />;
    case "bass":
      return <Bass />;
    case "stranger":
      return <Stranger />;
    case "exit-door":
      return <ExitDoor />;
    case "vip-door":
      return <VipDoor />;
    case "spark":
      return <Spark />;
  }
}

export function PanelArt({ panel }: { panel: Panel }) {
  const cropY = panel.cropY ?? 0;
  const cropH = panel.cropH ?? 640;
  const scrim = panel.scrim ?? "normal";
  const fx = panel.fx ?? [];
  const actors = panel.actors ?? [];
  return (
    <svg
      viewBox={`0 ${cropY} 360 ${cropH}`}
      className="absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <Background bg={panel.bg ?? "black"} />
      {fx
        .filter((id) => !FRONT.has(id))
        .map((id) => (
          <Effect key={id} id={id} />
        ))}
      {actors
        .filter((actor) => !actor.front)
        .map((actor, index) => (
          <Person key={`${panel.id}-b-${index}`} actor={actor} />
        ))}
      {fx
        .filter((id) => FRONT.has(id))
        .map((id) => (
          <Effect key={id} id={id} />
        ))}
      {actors
        .filter((actor) => actor.front)
        .map((actor, index) => (
          <Person key={`${panel.id}-f-${index}`} actor={actor} />
        ))}
      {scrim !== "none" && (
        <g opacity={scrim === "light" ? 0.55 : 1}>
          <rect x="0" y={cropY} width="360" height={cropH * 0.2} fill="url(#scrimTop)" />
          <rect x="0" y={cropY + cropH * 0.62} width="360" height={cropH * 0.38} fill="url(#scrimBot)" />
        </g>
      )}
    </svg>
  );
}
