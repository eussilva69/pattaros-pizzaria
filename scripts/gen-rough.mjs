// node scripts/gen-rough.mjs
// Gera src/app/rough.css: os recortes de "papel rasgado" (clip-path) dos cards, da moldura
// do CTA e das setas do carrossel. Mude a semente ou a amplitude abaixo e rode de novo.
import { writeFileSync, statSync } from "node:fs";

// Sorteio com semente: a mesma semente sempre dá o mesmo rasgo.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const pct = (n) => `${+n.toFixed(2)}%`;
const px = (n) => `${+n.toFixed(1)}px`;

// Retângulo com as quatro bordas rasgadas. A amplitude é em px, então o recorte
// tem o mesmo "rasgo" em cards pequenos e grandes.
function rect(seed, amp, nx = 48, ny = 24) {
  const r = mulberry32(seed);
  const j = () => Math.pow(r(), 1.5) * amp + (r() < 0.08 ? amp * 0.6 : 0);
  const pts = [];
  for (let i = 0; i <= nx; i++) pts.push(`${pct((i / nx) * 100)} ${px(j())}`);
  for (let i = 1; i < ny; i++) pts.push(`calc(100% - ${px(j())}) ${pct((i / ny) * 100)}`);
  for (let i = nx; i >= 0; i--) pts.push(`${pct((i / nx) * 100)} calc(100% - ${px(j())})`);
  for (let i = ny - 1; i >= 1; i--) pts.push(`${px(j())} ${pct((i / ny) * 100)}`);
  return `polygon(${pts.join(",")})`;
}

// Moldura vazada (janela): contorno externo e interno, preenchimento evenodd.
function ring(seed, amp, thick, nx = 48, ny = 30) {
  const r = mulberry32(seed);
  const j = () => Math.pow(r(), 1.5) * amp;
  const contour = (inset) => {
    const pts = [];
    const o = (v) => inset + v;
    for (let i = 0; i <= nx; i++) pts.push(`${pct((i / nx) * 100)} ${px(o(j()))}`);
    for (let i = 1; i < ny; i++) pts.push(`calc(100% - ${px(o(j()))}) ${pct((i / ny) * 100)}`);
    for (let i = nx; i >= 0; i--) pts.push(`${pct((i / nx) * 100)} calc(100% - ${px(o(j()))})`);
    for (let i = ny - 1; i >= 1; i--) pts.push(`${px(o(j()))} ${pct((i / ny) * 100)}`);
    pts.push(pts[0]);
    return pts;
  };
  const outer = contour(0);
  // Os cantos internos precisam ficar dentro da moldura: troca os x percentuais
  // das pontas por calc com o recuo.
  const inner = contour(thick).map((p) =>
    p.replace(/^0% /, `${px(thick)} `).replace(/^100% /, `calc(100% - ${px(thick)}) `),
  );
  return `polygon(evenodd,${[...outer, ...inner].join(",")})`;
}

// Círculo com a borda rasgada (setas do carrossel).
function circle(seed, amp, n = 40) {
  const r = mulberry32(seed);
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = Math.pow(r(), 1.3) * amp;
    const c = Math.cos(a).toFixed(4);
    const s = Math.sin(a).toFixed(4);
    pts.push(`calc(50% + ${c} * (50% - ${px(k)})) calc(50% + ${s} * (50% - ${px(k)}))`);
  }
  return `polygon(${pts.join(",")})`;
}

const css = `/* Gerado por scripts/gen-rough.mjs: recortes de papel rasgado. Não edite à mão. */
.rough-a { clip-path: ${rect(11, 5)}; }
.rough-b { clip-path: ${rect(23, 5)}; }
.rough-c { clip-path: ${rect(37, 6)}; }
.rough-ring { clip-path: ${ring(41, 4, 7)}; }
.rough-circle { clip-path: ${circle(53, 5)}; }
`;

const out = new URL("../src/app/rough.css", import.meta.url);
writeFileSync(out, css);
console.log("rough.css", statSync(out).size, "bytes");
