// Gerador determinístico de bordas "rasgadas": a mesma semente produz
// sempre o mesmo recorte, então servidor e navegador desenham igual.

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tornPolygon(seed: number, width: number, height: number, step: number, unit: "%" | "px"): string {
  const rand = mulberry32(seed);
  const steps = Math.max(1, Math.round(width / step));
  const points: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const xPct = +((i / steps) * 100).toFixed(3);
    const y = 4 + rand() * (height - 10) + (rand() < 0.12 ? -3 : 0);
    const yCoord = unit === "%" ? `${+((y / height) * 100).toFixed(2)}%` : `${+y.toFixed(1)}px`;
    points.push(`${xPct}% ${yCoord}`);
  }
  return `polygon(0% 100%, ${points.join(", ")}, 100% 100%)`;
}

/**
 * `clip-path: polygon(...)` de uma faixa com o topo rasgado, em porcentagem da faixa.
 * Recortar (em vez de desenhar um SVG com uma cor) deixa a faixa usar o mesmo fundo
 * da seção, com textura e tudo. O formato é calculado numa grade de 1440 x 28.
 */
export function tornClip(seed: number, width = 1440, height = 28, step = 14): string {
  return tornPolygon(seed, width, height, step, "%");
}

/**
 * `clip-path: polygon(...)` com o recorte rasgado em `px` no topo de um fundo inteiro
 * (ex.: foto com overlay), mantendo a área acima do rasgo transparente sem emenda.
 */
export function tornTopClip(seed: number, width = 1440, height = 24, step = 14): string {
  return tornPolygon(seed, width, height, step, "px");
}

/** `clip-path: polygon(...)` com topo e base rasgados (usado só por paper-note.tsx, que saiu da página). */
export function paperClip(seed: number, depth = 6, steps = 28): string {
  const rand = mulberry32(seed);
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = ((i / steps) * 100).toFixed(2);
    top.push(`${x}% ${(rand() * depth).toFixed(1)}px`);
    bottom.push(`${x}% calc(100% - ${(rand() * depth).toFixed(1)}px)`);
  }
  return `polygon(${[...top, ...bottom.reverse()].join(", ")})`;
}

// Os recortes dos cards novos (rough-*) são gerados uma vez em src/app/rough.css,
// para não repetir o polígono no HTML de cada card.
