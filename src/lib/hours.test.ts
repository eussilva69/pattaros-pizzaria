import { test } from "node:test";
import assert from "node:assert/strict";
import { describeStatus, getStatus, weekdayInSaoPaulo } from "./hours.ts";

// Horário de Brasília é UTC-3 o ano todo (sem horário de verão desde 2019).
const brt = (isoLocal: string) => new Date(`${isoLocal}-03:00`);

test("quarta à tarde: aberto até as 23h", () => {
  const status = getStatus(brt("2026-12-09T15:00:00"));
  assert.deepEqual(status, { open: true, closesAt: "23h" });
  assert.equal(describeStatus(status), "Aberto agora, até as 23h");
});

test("domingo à tarde: abre hoje às 18h", () => {
  const status = getStatus(brt("2026-12-06T14:00:00"));
  assert.deepEqual(status, { open: false, day: "hoje", opensAt: "18h" });
  assert.equal(describeStatus(status), "Abre hoje às 18h");
});

test("quarta depois do fechamento: abre amanhã às 12h", () => {
  const status = getStatus(brt("2026-12-09T23:30:00"));
  assert.deepEqual(status, { open: false, day: "amanhã", opensAt: "12h" });
  assert.equal(describeStatus(status), "Fechado agora. Abre amanhã às 12h");
});

test("segunda: pula a terça e abre na quarta", () => {
  const status = getStatus(brt("2026-12-07T10:00:00"));
  assert.deepEqual(status, { open: false, day: "quarta", opensAt: "12h" });
  assert.equal(describeStatus(status), "Fechado agora. Abre quarta às 12h");
});

test("o horário de fechamento já conta como fechado", () => {
  const status = getStatus(brt("2026-12-06T23:00:00"));
  assert.equal(status.open, false);
});

test("o horário de abertura já conta como aberto", () => {
  assert.equal(getStatus(brt("2026-12-06T18:00:00")).open, true);
});

test("usa o fuso de São Paulo, não o do servidor", () => {
  // 02:30 UTC de quinta = 23:30 de quarta em Arujá.
  const date = new Date("2026-12-10T02:30:00Z");
  assert.equal(weekdayInSaoPaulo(date), 3);
  assert.equal(getStatus(date).open, false);
});
