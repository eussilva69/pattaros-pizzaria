import { test } from "node:test";
import assert from "node:assert/strict";
import { brl } from "./money.ts";

test("formata em reais com centavos e espaço que não quebra", () => {
  assert.equal(brl(15), "R$ 15,00");
  assert.equal(brl(90), "R$ 90,00");
});
