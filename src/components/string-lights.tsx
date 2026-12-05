import type { CSSProperties } from "react";

// Varal de lâmpadas da fachada, logo abaixo do header.
//
// O fio é um SVG esticado na largura (preserveAspectRatio="none"); as lâmpadas
// são elementos HTML posicionados em % sobre a mesma curva. Assim o brilho
// anima só `opacity`, que o navegador resolve na GPU, sem repintar a cada quadro.

const WIDTH = 1440;
const HEIGHT = 100;
const SPANS = [
  { from: [0, 6], ctrl: [360, 74], to: [720, 10] },
  { from: [720, 10], ctrl: [1080, 74], to: [WIDTH, 6] },
] as const;
const BULBS_PER_SPAN = 9;

type Span = (typeof SPANS)[number];

function pointOnQuad({ from, ctrl, to }: Span, t: number): [number, number] {
  const u = 1 - t;
  return [
    u * u * from[0] + 2 * u * t * ctrl[0] + t * t * to[0],
    u * u * from[1] + 2 * u * t * ctrl[1] + t * t * to[1],
  ];
}

const bulbs = SPANS.flatMap((span) =>
  Array.from({ length: BULBS_PER_SPAN }, (_, k) => pointOnQuad(span, (k + 0.5) / BULBS_PER_SPAN)),
);

const wire = SPANS.map(({ from, ctrl, to }, i) =>
  `${i === 0 ? `M${from[0]} ${from[1]} ` : ""}Q${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`,
).join(" ");

export function StringLights() {
  return (
    <div aria-hidden="true" className="lights">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <path d={wire} fill="none" stroke="#2b211c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {bulbs.map(([x, y], i) => (
        <span
          key={i}
          className={i % 2 ? "bulb bulb-alt" : "bulb"}
          style={
            {
              left: `${((x / WIDTH) * 100).toFixed(3)}%`,
              top: `${((y / HEIGHT) * 100).toFixed(3)}%`,
              "--i": i,
            } as CSSProperties
          }
        >
          <span />
        </span>
      ))}
    </div>
  );
}
