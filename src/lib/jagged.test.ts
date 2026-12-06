import { test } from "node:test";
import assert from "node:assert/strict";
import { tornClip, tornTopClip } from "./jagged.ts";

function extractPoints(polygon: string): string[] {
  const inner = polygon.replace(/^polygon\(/, "").replace(/\)$/, "");
  return inner.split(",").map((p) => p.trim());
}

test("tornClip fecha as laterais perfeitamente verticais em 0% e 100%", () => {
  const pts = extractPoints(tornClip(11));
  assert.equal(pts[0], "0% 100%");
  assert.ok(pts[1].startsWith("0% "), `esperava lateral esquerda em 0%, recebeu ${pts[1]}`);
  assert.ok(pts[pts.length - 2].startsWith("100% "), `esperava lateral direita em 100%, recebeu ${pts[pts.length - 2]}`);
  assert.equal(pts[pts.length - 1], "100% 100%");
});

test("tornTopClip fecha as laterais em 0% e 100% e mantém Y em px dentro da sobreposição", () => {
  const pts = extractPoints(tornTopClip(11));
  assert.equal(pts[0], "0% 100%");
  assert.ok(pts[1].startsWith("0% "), `esperava lateral esquerda em 0%, recebeu ${pts[1]}`);
  assert.ok(pts[pts.length - 2].startsWith("100% "), `esperava lateral direita em 100%, recebeu ${pts[pts.length - 2]}`);
  assert.equal(pts[pts.length - 1], "100% 100%");

  for (const pt of pts.slice(1, -1)) {
    const [, yStr] = pt.split(" ");
    assert.ok(yStr.endsWith("px"), `esperava Y em px, recebeu ${pt}`);
    const y = Number.parseFloat(yStr);
    assert.ok(y >= 0 && y <= 19, `Y fora da área segura de sobreposição: ${y}`);
  }
});
