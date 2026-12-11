import type { Actor, Arm, Expr, Outfit, Who } from "./types";

const SKIN: Record<Who, string> = {
  yuri: "#f3c7b0",
  minjae: "#e8b898",
  dohyun: "#e0b396",
};

const SHADE: Record<Who, string> = {
  yuri: "#e3aa92",
  minjae: "#d39a7c",
  dohyun: "#c99278",
};

type Mouth = "flat" | "smile" | "soft" | "smirk" | "open" | "talk" | "small";

const EXPRESSIONS: Record<
  Expr,
  { eye: number; wink?: boolean; brow: number; mouth: Mouth; blush?: boolean; gaze: number }
> = {
  neutral: { eye: 0.72, brow: 0, mouth: "flat", gaze: 0 },
  smile: { eye: 0.72, brow: 0.25, mouth: "smile", blush: true, gaze: 0 },
  soft: { eye: 0.62, brow: 0.05, mouth: "soft", blush: true, gaze: 0.15 },
  playful: { eye: 0.7, brow: 0.5, mouth: "smirk", blush: true, gaze: 0.25 },
  smirk: { eye: 0.48, brow: 0.28, mouth: "smirk", gaze: 0.2 },
  cold: { eye: 0.4, brow: -0.7, mouth: "flat", gaze: -0.35 },
  hurt: { eye: 0.5, brow: -0.45, mouth: "small", gaze: -0.15 },
  wink: { eye: 0.78, wink: true, brow: 0.4, mouth: "smile", blush: true, gaze: 0.2 },
  laugh: { eye: 0.58, brow: 0.45, mouth: "smile", blush: true, gaze: 0 },
  talk: { eye: 0.7, brow: 0.12, mouth: "talk", gaze: 0.1 },
  flat: { eye: 0.42, brow: -0.15, mouth: "flat", gaze: 0 },
  surprised: { eye: 0.95, brow: 0.75, mouth: "small", gaze: 0 },
  probe: { eye: 0.38, brow: -0.15, mouth: "smirk", gaze: 0.35 },
};

function HairBack({ who }: { who: Who }) {
  if (who === "yuri") {
    return (
      <path
        fill="#140c14"
        d="M-46,-8 C-82,-72 -36,-124 2,-126 C48,-124 86,-60 52,4 C90,70 78,170 54,250 L28,250 C34,160 18,70 6,24 C-8,80 -22,170 -34,250 L-58,250 C-90,160 -84,40 -46,-8 Z"
      />
    );
  }
  if (who === "minjae") {
    return (
      <path
        fill="#161018"
        d="M-54,16 C-62,-58 -28,-114 2,-118 C38,-114 66,-50 50,18 C38,-8 16,-2 0,-6 C-20,-4 -40,-6 -54,16 Z"
      />
    );
  }
  return (
    <path
      fill="#121016"
      d="M-44,10 C-30,-62 4,-112 24,-114 C58,-104 66,-36 44,12 C24,-14 -4,-6 -20,-2 C-36,2 -46,8 -44,10 Z"
    />
  );
}

function Bangs({ who }: { who: Who }) {
  if (who === "yuri") {
    return (
      <g>
        <path
          fill="#140c14"
          d="M-48,-22 C-44,-90 -14,-114 0,-108 C18,-116 50,-88 48,-20 C26,-42 8,-38 0,-48 C-12,-36 -28,-42 -48,-22 Z"
        />
        <path fill="#140c14" d="M-62,-8 C-76,40 -74,150 -62,230 L-48,230 C-54,140 -52,36 -44,-4 Z" />
        <path fill="#140c14" d="M56,-6 C70,42 68,160 56,240 L42,240 C48,150 46,40 40,-2 Z" />
        <path d="M-12,-102 Q-2,-82 6,-62" stroke="#4a3458" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (who === "minjae") {
    return (
      <path
        fill="#161018"
        d="M-54,-6 C-58,-74 -18,-114 2,-116 C34,-114 60,-66 52,-4 C30,-30 8,-36 -10,-22 C-32,-32 -46,-18 -54,-6 Z"
      />
    );
  }
  return (
    <g>
      <path
        fill="#121016"
        d="M-46,-10 C-20,-80 14,-114 34,-102 C62,-76 56,-26 38,-14 C16,-32 -6,-26 -24,-14 C-42,-18 -48,-14 -46,-10 Z"
      />
      <path d="M6,-106 Q26,-74 20,-44" stroke="#3a3348" strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Face({ fill, shade }: { fill: string; shade: string }) {
  return (
    <g>
      <path
        fill={fill}
        d="M-48,10 C-52,-30 -44,-64 -22,-76 C-10,-82 12,-82 24,-76 C46,-64 52,-28 48,10 C46,42 28,70 0,76 C-30,70 -46,42 -48,10 Z"
      />
      <path
        fill={shade}
        opacity="0.5"
        d="M-48,12 C-44,44 -26,70 0,76 C-8,52 -20,28 -26,6 C-38,8 -46,10 -48,12 Z"
      />
      <ellipse cx="0" cy="68" rx="22" ry="8" fill={shade} opacity="0.35" />
    </g>
  );
}

function Eye({
  cx,
  ry,
  wink,
  gaze,
  lashes,
}: {
  cx: number;
  ry: number;
  wink?: boolean;
  gaze: number;
  lashes?: boolean;
}) {
  if (wink || ry < 1.8) {
    return (
      <path
        d={`M ${cx - 15} 3 Q ${cx} 12 ${cx + 15} 3`}
        stroke="#1a0e14"
        strokeWidth="2.4"
        fill="none"
        strokeLinecap="round"
      />
    );
  }
  const pupil = Math.min(ry - 1.2, 6.2);
  return (
    <g transform={`translate(${gaze * 3} 0)`}>
      <ellipse cx={cx} cy={5} rx={14.5} ry={ry} fill="#fffaf7" />
      <ellipse cx={cx} cy={5} rx={14.5} ry={ry} fill="none" stroke="#1a0e14" strokeWidth="1.7" />
      <ellipse cx={cx + 0.4} cy={6} rx={5.8} ry={pupil} fill="#2b1c22" />
      <ellipse cx={cx + 0.4} cy={6} rx={3} ry={Math.min(pupil * 0.62, 3.3)} fill="#12080c" />
      <circle cx={cx - 4} cy={3} r={2} fill="#fff" />
      <circle cx={cx + 4.5} cy={7} r={1} fill="#ffc4de" />
      <path
        d={`M ${cx - 16} 2 Q ${cx} ${-ry - 1} ${cx + 16} 2`}
        fill="none"
        stroke="#1a0e14"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {lashes && (
        <path
          d={`M ${cx - 14} 1 Q ${cx - 8} ${-ry - 6} ${cx} ${-ry - 1}`}
          fill="none"
          stroke="#1a0e14"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function Mouth({ kind }: { kind: Mouth }) {
  switch (kind) {
    case "smile":
      return (
        <path d="M-14,38 Q0,54 14,38" stroke="#a84858" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      );
    case "soft":
      return (
        <path d="M-12,40 Q0,48 12,40" stroke="#b45060" strokeWidth="2" fill="none" strokeLinecap="round" />
      );
    case "smirk":
      return (
        <path
          d="M-13,42 Q-2,39 5,37 Q13,35 17,41"
          stroke="#a84858"
          strokeWidth="2.1"
          fill="none"
          strokeLinecap="round"
        />
      );
    case "open":
      return (
        <g>
          <path d="M-13,36 Q0,34 13,36 Q0,56 -13,36 Z" fill="#6d2436" />
          <path d="M-8,42 Q0,48 8,42" stroke="#f0b0bc" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      );
    case "talk":
      return <path d="M-8,38 Q0,36 8,38 Q0,49 -8,38 Z" fill="#6d2436" />;
    case "small":
      return (
        <path d="M-8,44 Q0,40 8,44" stroke="#a84858" strokeWidth="2" fill="none" strokeLinecap="round" />
      );
    default:
      return <path d="M-10,41 H10" stroke="#8d4a52" strokeWidth="2" strokeLinecap="round" />;
  }
}

function Features({ who, expr }: { who: Who; expr: Expr }) {
  const e = EXPRESSIONS[expr];
  const gap = who === "dohyun" ? 20 : who === "minjae" ? 22 : 25;
  const base = who === "yuri" ? 11 : who === "dohyun" ? 6.4 : 7.6;
  const ry = base * e.eye;
  const inner = -12 - e.brow * 10;
  const browW = who === "minjae" ? 2.8 : who === "dohyun" ? 2.5 : 2.1;
  return (
    <g>
      <Eye cx={-gap} ry={ry} gaze={e.gaze} lashes={who === "yuri"} />
      <Eye cx={gap} ry={e.wink ? 1 : ry} wink={e.wink} gaze={e.gaze} lashes={who === "yuri" && !e.wink} />
      <path
        d={`M -40 -15 Q -26 -25 -12 ${inner}`}
        stroke="#1a0e14"
        strokeWidth={browW}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M 12 ${inner} Q 26 -25 40 -15`}
        stroke="#1a0e14"
        strokeWidth={browW}
        fill="none"
        strokeLinecap="round"
      />
      <path d="M-2,20 Q0,28 4,20" stroke="#c48b78" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <Mouth kind={e.mouth} />
      {(e.blush || who === "yuri") && (
        <g opacity={who === "yuri" ? 0.38 : 0.22}>
          <ellipse cx="-30" cy="30" rx="10" ry="5.5" fill="#e87890" />
          <ellipse cx="30" cy="30" rx="10" ry="5.5" fill="#e87890" />
        </g>
      )}
      {who === "yuri" && <circle cx="22" cy="34" r="1.5" fill="#7a3a48" />}
    </g>
  );
}

function Torso({ outfit, full, skin }: { outfit: Outfit; full: boolean; skin: string }) {
  if (outfit === "stage") {
    return (
      <g>
        <path
          fill="#9a2460"
          d="M-52,88 L-64,158 L-30,176 L-24,214 L24,214 L30,176 L64,158 L52,88 Q0,118 -52,88 Z"
        />
        <path d="M-20,92 Q0,118 20,92 L8,108 Q0,116 -8,108 Z" fill="#5c1238" />
        {[
          [-20, 120],
          [8, 132],
          [-6, 150],
          [18, 112],
          [-28, 146],
        ].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="#f0d48a" />
        ))}
      </g>
    );
  }
  if (outfit === "robe") {
    const hem = full ? 300 : 214;
    return (
      <g>
        <path
          fill="#f0d0dc"
          d={`M-92,84 C-48,66 -16,90 0,98 C16,90 48,66 92,84 L100,${hem} L-100,${hem} Z`}
        />
        <path fill="#2a1020" d="M-14,98 L0,156 L14,98 Z" />
        <path d="M-92,84 C-70,78 -40,100 -14,98" stroke="#e4b4c6" strokeWidth="3" fill="none" />
      </g>
    );
  }
  if (outfit === "suit") {
    return (
      <g>
        <path
          fill="#232838"
          d="M-86,84 C-44,64 -16,82 0,90 C16,82 44,64 86,84 L96,176 L30,156 L16,104 L16,210 L-16,210 L-16,104 L-30,156 L-96,176 Z"
        />
        <path d="M-18,86 L0,132 L18,86" fill="none" stroke="#3a4258" strokeWidth="3" />
        <path d="M-8,90 L0,120 L8,90" fill="#141820" />
        <rect x="48" y="158" width="18" height="9" rx="2" fill="#e4c27a" />
      </g>
    );
  }
  if (outfit === "casual") {
    return (
      <path
        fill="#3a3644"
        d={`M-98,92 C-50,72 -16,98 0,106 C16,98 50,72 98,92 L108,${full ? 230 : 220} L-108,${full ? 230 : 220} Z`}
      />
    );
  }
  return (
    <g>
      <path
        fill="#2c2a36"
        d="M-76,86 C-38,68 -16,84 0,92 C16,84 38,68 76,86 L84,156 L34,142 L20,104 L20,210 L-20,210 L-20,104 L-34,142 L-84,156 Z"
      />
      <path d="M-16,88 L0,116 L16,88" fill="#121218" />
      <circle cy="138" r="2" fill="#6a6674" />
      <circle cy="158" r="2" fill="#6a6674" />
      <path d="M-64,102 C-92,112 -98,136 -80,144 C-66,136 -56,118 -62,106 Z" fill="#3a3846" />
      <ellipse cx="-86" cy="140" rx="11" ry="7" fill={skin} />
    </g>
  );
}

function Legs({ outfit }: { outfit: Outfit }) {
  const pants = outfit === "casual" ? "#3d4e6a" : outfit === "stage" ? "#1a0c12" : "#14141c";
  if (outfit === "stage") {
    return (
      <g>
        <path fill={pants} d="M-20,176 L-28,300 L-34,348 L-4,348 L-2,190 L2,190 L6,348 L36,348 L28,300 L22,176 Z" />
      </g>
    );
  }
  return (
    <g>
      <path fill={pants} d="M-26,198 L-36,338 L-8,338 L-2,214 L2,214 L10,338 L38,338 L28,198 Z" />
      <ellipse cx="-20" cy="344" rx="18" ry="7" fill="#0c0c10" />
      <ellipse cx="22" cy="344" rx="18" ry="7" fill="#0c0c10" />
    </g>
  );
}

function Arms({ arm, skin, outfit }: { arm: Arm; skin: string; outfit: Outfit }) {
  const sleeve =
    outfit === "waiter"
      ? "#2c2a36"
      : outfit === "suit"
        ? "#232838"
        : outfit === "robe"
          ? "#f0d0dc"
          : outfit === "casual"
            ? "#3a3644"
            : "#9a2460";
  if (arm === "down") return null;
  if (arm === "wave") {
    return (
      <g>
        <path d="M46,48 Q68,16 60,-8" stroke={sleeve} strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M60,-8 Q72,-40 64,-72" stroke={skin} strokeWidth="13" fill="none" strokeLinecap="round" />
        <circle cx="62" cy="-78" r="10" fill={skin} />
      </g>
    );
  }
  if (arm === "ice") {
    return (
      <g>
        <path d="M-46,64 Q-92,96 -78,132" stroke={sleeve} strokeWidth="16" fill="none" strokeLinecap="round" />
        <circle cx="-76" cy="138" r="8" fill={skin} />
        <g transform="translate(-78,118)">
          <path d="M-18,0 H18 L13,34 H-13 Z" fill="#d5dee6" />
          <path d="M-18,0 H18 L14,9 H-14 Z" fill="#f7fbfd" />
          <rect x="-8" y="12" width="7" height="8" rx="1" fill="#e7fbff" />
          <rect x="2" y="16" width="6" height="7" rx="1" fill="#fff" />
        </g>
      </g>
    );
  }
  if (arm === "tray") {
    return (
      <g>
        <path d="M36,70 Q78,98 46,112" stroke={sleeve} strokeWidth="16" fill="none" strokeLinecap="round" />
        <g transform="translate(20,118)">
          <ellipse cx="0" cy="0" rx="54" ry="12" fill="#4a4a54" />
          <rect x="-24" y="-36" width="8" height="28" rx="2" fill="#e7f2f6" />
          <rect x="6" y="-32" width="8" height="24" rx="2" fill="#d5e4ea" />
          <rect x="-8" y="-30" width="8" height="22" rx="2" fill="#f7fbfc" />
        </g>
      </g>
    );
  }
  if (arm === "wrist") {
    return (
      <g>
        <path d="M42,56 Q86,24 62,-8" stroke={skin} strokeWidth="16" fill="none" strokeLinecap="round" />
        <path d="M42,-2 Q62,-26 80,-6" stroke="#f0d48a" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="58" cy="-16" r="3.2" fill="#fff4cc" />
        <circle cx="74" cy="-8" r="2.4" fill="#fff4cc" />
      </g>
    );
  }
  if (arm === "phone") {
    return (
      <g>
        <path d="M34,78 Q64,118 50,150" stroke={skin} strokeWidth="14" fill="none" strokeLinecap="round" />
        <rect x="32" y="142" width="28" height="48" rx="4" fill="#16161c" stroke="#d7e6ff" strokeWidth="2" />
        <rect x="36" y="148" width="20" height="32" rx="1" fill="#d7e6ff" opacity="0.85" />
      </g>
    );
  }
  return (
    <g>
      <path d="M46,52 Q82,74 72,102" stroke={sleeve} strokeWidth="14" fill="none" strokeLinecap="round" />
      <circle cx="72" cy="110" r="8" fill={skin} />
      <path d="M62,84 h22 l-6,30 h-10 z" fill="#f3e2b0" opacity="0.9" />
      <path d="M73,114 v16" stroke="#e8d7a4" strokeWidth="2" />
    </g>
  );
}

function Front({ actor }: { actor: Actor }) {
  const who = actor.who;
  const skin = SKIN[who];
  const full = actor.mode === "full";
  return (
    <g>
      <ellipse cx="0" cy={full ? 348 : 214} rx={full ? 40 : 54} ry="9" fill="#000" opacity="0.25" />
      <HairBack who={who} />
      <ellipse cx="-50" cy="18" rx="7" ry="11" fill={skin} />
      <ellipse cx="50" cy="18" rx="7" ry="11" fill={skin} />
      <path d="M-14,64 L-12,98 L12,98 L14,64" fill={skin} />
      <Torso outfit={actor.outfit} full={full} skin={skin} />
      {full && <Legs outfit={actor.outfit} />}
      <Face fill={skin} shade={SHADE[who]} />
      <Bangs who={who} />
      <Features who={who} expr={actor.expr ?? "neutral"} />
      <Arms arm={actor.arm ?? "down"} skin={skin} outfit={actor.outfit} />
      {who === "yuri" && <circle cx="47" cy="26" r="2.7" fill="#f0d48a" />}
    </g>
  );
}

function Back({ actor }: { actor: Actor }) {
  const shirt =
    actor.outfit === "casual" ? "#3a3644" : actor.outfit === "stage" ? "#9a2460" : "#2c2a36";
  const pants = actor.outfit === "casual" ? "#3d4e6a" : "#14141c";
  return (
    <g>
      <ellipse cx="0" cy="340" rx="36" ry="8" fill="#000" opacity="0.28" />
      {actor.who === "yuri" ? (
        <path
          fill="#140c14"
          d="M-34,-48 C-78,-120 78,-120 34,-48 C76,24 58,200 32,280 C8,210 -8,210 -32,280 C-60,200 -76,24 -34,-48 Z"
        />
      ) : (
        <path fill="#161018" d="M-32,-8 C-38,-70 38,-70 32,-8 C26,12 -26,12 -32,-8 Z" />
      )}
      <path fill={shirt} d="M-62,34 C-18,10 18,10 62,34 L52,198 L-52,198 Z" />
      <path fill={pants} d="M-26,188 L-32,328 L-8,328 L-2,200 L2,200 L10,328 L32,328 L26,188 Z" />
      <ellipse cx="-18" cy="334" rx="16" ry="6" fill="#0c0c10" />
      <ellipse cx="18" cy="334" rx="16" ry="6" fill="#0c0c10" />
    </g>
  );
}

export function Person({ actor }: { actor: Actor }) {
  const scale = actor.scale ?? 1;
  const flip = actor.flip ? -1 : 1;
  return (
    <g transform={`translate(${actor.x} ${actor.y}) scale(${flip * scale} ${scale})`}>
      {actor.mode === "back" ? <Back actor={actor} /> : <Front actor={actor} />}
    </g>
  );
}
