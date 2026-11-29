import { useId, type ReactNode } from "react";

/**
 * Architectural kitchen illustrations used as tasteful, clearly labeled
 * stand-ins until real project photography is supplied. Pure SVG — no
 * network requests, crisp at any size, ~2 KB each.
 */

export type DoorArtVariant = "shaker" | "slab" | "raised" | "wood" | "fluted";

export type ScenePalette = {
  wall: string;
  door: string;
  counter: string;
  accent: string;
  island?: string;
  upper?: string;
};

function shade(hex: string, amount: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const f = (c: number) =>
    Math.max(0, Math.min(255, Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount)));
  return `#${[f(r), f(g), f(b)].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

function luminance(hex: string) {
  const h = hex.replace("#", "");
  const n = parseInt(h, 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
}

type DoorProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  variant: DoorArtVariant;
  color: string;
  accent: string;
  pull?: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "center-top" | "none";
  grainId?: string;
};

export function Door({ x, y, w, h, variant, color, accent, pull = "none", grainId }: DoorProps) {
  const dark = luminance(color) < 0.42;
  const edge = shade(color, dark ? 0.16 : -0.16);
  const recess = shade(color, dark ? -0.22 : -0.07);
  const highlight = shade(color, dark ? 0.1 : 0.35);
  const rail = Math.max(8, Math.min(w, h) * 0.16);
  const parts: ReactNode[] = [];

  parts.push(<rect key="base" x={x} y={y} width={w} height={h} fill={color} stroke={edge} strokeWidth={1.2} />);

  if (variant === "shaker" || variant === "wood") {
    parts.push(
      <rect key="panel" x={x + rail} y={y + rail} width={w - rail * 2} height={h - rail * 2} fill={recess} />,
      <path
        key="shadow"
        d={`M${x + rail} ${y + h - rail} V${y + rail} H${x + w - rail}`}
        fill="none"
        stroke={shade(color, dark ? -0.45 : -0.28)}
        strokeWidth={2}
        opacity={0.55}
      />,
      <path
        key="light"
        d={`M${x + w - rail} ${y + rail} V${y + h - rail} H${x + rail}`}
        fill="none"
        stroke={highlight}
        strokeWidth={1.5}
        opacity={0.8}
      />,
    );
  }
  if (variant === "raised") {
    const r2 = rail * 0.55;
    parts.push(
      <rect key="bevel" x={x + rail} y={y + rail} width={w - rail * 2} height={h - rail * 2} fill={recess} />,
      <rect
        key="field"
        x={x + rail + r2}
        y={y + rail + r2}
        width={w - (rail + r2) * 2}
        height={h - (rail + r2) * 2}
        fill={shade(color, dark ? 0.05 : 0.08)}
        stroke={highlight}
        strokeWidth={1.2}
      />,
      <path
        key="bevel-shadow"
        d={`M${x + rail} ${y + h - rail} L${x + rail + r2} ${y + h - rail - r2} M${x + w - rail} ${y + h - rail} L${x + w - rail - r2} ${y + h - rail - r2}`}
        stroke={shade(color, -0.3)}
        strokeWidth={1}
        opacity={0.6}
      />,
    );
  }
  if (variant === "fluted") {
    const count = Math.max(5, Math.round(w / 9));
    const step = (w - 8) / count;
    for (let i = 0; i < count; i++) {
      parts.push(
        <rect key={`f${i}`} x={x + 4 + i * step} y={y + 4} width={step * 0.5} height={h - 8} fill={highlight} opacity={0.35} />,
        <rect key={`s${i}`} x={x + 4 + i * step + step * 0.62} y={y + 4} width={step * 0.22} height={h - 8} fill={shade(color, -0.35)} opacity={0.35} />,
      );
    }
  }
  if (variant === "wood" && grainId) {
    parts.push(<rect key="grain" x={x} y={y} width={w} height={h} fill={`url(#${grainId})`} opacity={0.5} />);
  }

  if (pull !== "none") {
    const long = variant === "slab" || variant === "fluted";
    const pw = long ? 3.5 : 3;
    const ph = long ? Math.min(h * 0.42, 70) : Math.min(h * 0.18, 26);
    const inset = variant === "slab" ? 10 : rail * 0.5;
    let px = x + w - inset - pw;
    let py = y + inset;
    if (pull === "top-left") px = x + inset;
    if (pull === "bottom-right") py = y + h - inset - ph;
    if (pull === "bottom-left") {
      px = x + inset;
      py = y + h - inset - ph;
    }
    if (pull === "center-top") {
      const bw = Math.min(w * 0.36, 90);
      parts.push(
        <rect key="pull" x={x + w / 2 - bw / 2} y={y + Math.max(rail * 0.45, 9)} width={bw} height={3.5} rx={1.75} fill={accent} />,
      );
    } else {
      parts.push(<rect key="pull" x={px} y={py} width={pw} height={ph} rx={1.5} fill={accent} />);
    }
  }
  return <g>{parts}</g>;
}

type SceneProps = {
  variant: DoorArtVariant;
  palette: ScenePalette;
  className?: string;
  title?: string;
  /** Show island in the foreground */
  island?: boolean;
};

export function KitchenScene({ variant, palette, className, title, island = true }: SceneProps) {
  const uid = useId().replace(/:/g, "");
  const ids = {
    wall: `w${uid}`,
    sky: `s${uid}`,
    floor: `f${uid}`,
    grain: `g${uid}`,
    light: `l${uid}`,
    shadow: `sh${uid}`,
  };
  const upper = palette.upper ?? palette.door;
  const islandColor = palette.island ?? palette.accent;
  const hw = luminance(palette.door) < 0.42 ? "#C9A86A" : "#2B2925";
  const islandHw = luminance(islandColor) < 0.42 ? "#C9A86A" : "#2B2925";

  const upperDoors = (startX: number) =>
    [0, 1, 2].map((i) => (
      <Door
        key={`u${startX}${i}`}
        x={startX + i * 132}
        y={150}
        w={128}
        h={280}
        variant={variant}
        color={upper}
        accent={hw}
        pull={i === 2 ? "bottom-left" : "bottom-right"}
        grainId={ids.grain}
      />
    ));

  const baseRun = (startX: number, count: number) =>
    Array.from({ length: count }).map((_, i) => (
      <g key={`b${startX}${i}`}>
        <Door x={startX + i * 132} y={622} w={128} h={62} variant={variant === "raised" ? "shaker" : variant} color={palette.door} accent={hw} pull="center-top" grainId={ids.grain} />
        <Door x={startX + i * 132} y={688} w={128} h={172} variant={variant} color={palette.door} accent={hw} pull={i % 2 ? "top-left" : "top-right"} grainId={ids.grain} />
      </g>
    ));

  return (
    <svg
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={ids.wall} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={shade(palette.wall, 0.25)} />
          <stop offset="0.55" stopColor={palette.wall} />
          <stop offset="1" stopColor={shade(palette.wall, -0.06)} />
        </linearGradient>
        <linearGradient id={ids.sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6F2EA" />
          <stop offset="1" stopColor="#DCD8CC" />
        </linearGradient>
        <linearGradient id={ids.floor} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={shade("#B9976C", -0.05)} />
          <stop offset="1" stopColor={shade("#B9976C", -0.22)} />
        </linearGradient>
        <radialGradient id={ids.light} cx="0.5" cy="0.18" r="0.7">
          <stop offset="0" stopColor="#FFF9EE" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFF9EE" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={ids.shadow} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.18" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <pattern id={ids.grain} width="40" height="200" patternUnits="userSpaceOnUse">
          <path d="M4 0 C10 50 0 100 6 200 M16 0 C22 60 12 120 18 200 M29 0 C34 40 25 130 31 200" stroke={shade(palette.door, -0.3)} strokeWidth="0.8" fill="none" />
        </pattern>
      </defs>

      {/* wall + floor */}
      <rect width="1600" height="1000" fill={`url(#${ids.wall})`} />
      <rect y="880" width="1600" height="120" fill={`url(#${ids.floor})`} />
      {Array.from({ length: 9 }).map((_, i) => (
        <line key={`fl${i}`} x1={i * 200 - 40} y1="880" x2={i * 200 - 120} y2="1000" stroke="#000" strokeOpacity="0.07" />
      ))}

      {/* crown */}
      <rect x="180" y="128" width="1240" height="22" fill={shade(upper, luminance(upper) < 0.42 ? 0.06 : -0.04)} />

      {/* window */}
      <rect x="590" y="150" width="420" height="330" fill={shade(palette.wall, -0.1)} />
      <rect x="606" y="166" width="388" height="298" fill={`url(#${ids.sky})`} />
      <path d="M606 380 C 700 340, 760 360, 820 330 S 940 320, 994 345 V464 H606 Z" fill="#B7B9A6" opacity="0.55" />
      <path d="M606 420 C 690 395, 780 410, 860 390 S 960 395, 994 405 V464 H606 Z" fill="#8F947E" opacity="0.5" />
      <line x1="800" y1="166" x2="800" y2="464" stroke={shade(palette.wall, -0.12)} strokeWidth="8" />
      <line x1="606" y1="315" x2="994" y2="315" stroke={shade(palette.wall, -0.12)} strokeWidth="8" />

      {/* pendants */}
      {[690, 910].map((cx) => (
        <g key={`p${cx}`}>
          <line x1={cx} y1="0" x2={cx} y2="58" stroke="#2B2925" strokeWidth="1.6" />
          <path d={`M${cx - 30} 92 Q${cx} 46 ${cx + 30} 92 Z`} fill={palette.accent} />
          <ellipse cx={cx} cy="93" rx="30" ry="4" fill="#FFF4DC" />
        </g>
      ))}

      {/* uppers */}
      {upperDoors(190)}
      {upperDoors(1018)}
      <rect x="190" y="430" width="1220" height="26" fill={`url(#${ids.shadow})`} />

      {/* backsplash */}
      <rect x="180" y="456" width="1240" height="146" fill={shade(palette.counter, 0.18)} />
      {Array.from({ length: 4 }).map((_, r) => (
        <line key={`bs${r}`} x1="180" y1={456 + r * 37} x2="1420" y2={456 + r * 37} stroke="#000" strokeOpacity="0.05" />
      ))}

      {/* counter objects */}
      <rect x="330" y="548" width="70" height="54" rx="6" fill="#EDE7DB" stroke="#00000014" />
      <path d="M352 548 C 348 500, 380 488, 372 452 M372 548 C 380 505, 410 500, 404 470" stroke="#6E7A5E" strokeWidth="3" fill="none" />
      <ellipse cx="1210" cy="596" rx="62" ry="8" fill="#00000014" />
      <path d="M1150 596 Q1210 548 1270 596 Z" fill={shade(palette.counter, -0.15)} />

      {/* counter + base cabinets */}
      <rect x="170" y="602" width="1260" height="20" fill={palette.counter} />
      <rect x="170" y="619" width="1260" height="3" fill="#000" opacity="0.08" />
      {baseRun(190, 3)}
      {/* sink base under window */}
      <Door x={586} y={622} w={210} h={238} variant={variant} color={palette.door} accent={hw} pull="top-right" grainId={ids.grain} />
      <Door x={800} y={622} w={210} h={238} variant={variant} color={palette.door} accent={hw} pull="top-left" grainId={ids.grain} />
      {baseRun(1018, 3)}
      <rect x="190" y="860" width="1220" height="20" fill={shade(palette.door, -0.35)} />

      {/* light wash */}
      <rect width="1600" height="1000" fill={`url(#${ids.light})`} />

      {/* island */}
      {island && (
        <g>
          <ellipse cx="800" cy="992" rx="560" ry="16" fill="#000" opacity="0.12" />
          <rect x="250" y="760" width="1100" height="22" fill={shade(palette.counter, 0.08)} />
          <rect x="250" y="779" width="1100" height="3" fill="#000" opacity="0.1" />
          {Array.from({ length: 8 }).map((_, i) => (
            <Door
              key={`i${i}`}
              x={270 + i * 133}
              y={782}
              w={129}
              h={210}
              variant={variant}
              color={islandColor}
              accent={islandHw}
              pull={i % 2 ? "top-left" : "top-right"}
              grainId={ids.grain}
            />
          ))}
        </g>
      )}
    </svg>
  );
}

/** A single cabinet door, framed — used for style swatches and cards. */
export function DoorSwatch({
  variant,
  color,
  accent = "#2B2925",
  className,
}: {
  variant: DoorArtVariant;
  color: string;
  accent?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 180" className={className} aria-hidden>
      <defs>
        <pattern id={`dg${uid}`} width="30" height="180" patternUnits="userSpaceOnUse">
          <path d="M4 0 C9 50 1 100 6 180 M15 0 C20 60 11 120 16 180 M25 0 C29 40 21 130 26 180" stroke={shade(color, -0.32)} strokeWidth="0.7" fill="none" />
        </pattern>
      </defs>
      <Door x={6} y={6} w={108} h={168} variant={variant} color={color} accent={accent} pull="top-right" grainId={`dg${uid}`} />
    </svg>
  );
}
