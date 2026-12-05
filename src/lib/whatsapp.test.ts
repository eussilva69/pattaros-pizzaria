import { test } from "node:test";
import assert from "node:assert/strict";
import { whatsappLink } from "./whatsapp.ts";

test("sem mensagem, abre a conversa com o texto padrão", () => {
  assert.equal(
    whatsappLink(),
    "https://wa.me/5511969143860?text=Oi%2C%20Pattaro's!%20Quero%20fazer%20um%20pedido.",
  );
});

test("codifica a mensagem para URL", () => {
  assert.equal(
    whatsappLink("Quero 2 fatias & 1 refri"),
    "https://wa.me/5511969143860?text=Quero%202%20fatias%20%26%201%20refri",
  );
});
