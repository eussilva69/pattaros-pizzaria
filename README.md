# Pattaro's pizza & slice: site

Site de uma página da Pattaro's, em Arujá – SP. Feito em Next.js 16, React 19 e Tailwind 4. Todas as rotas saem estáticas no build.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm start        # serve o build
npm test         # testes de horário e do link do WhatsApp
npm run lint
```

O `npm run dev` acrescenta um bloco do Next ao `AGENTS.md`. Se não quiser esse bloco, use `npm run build` e depois `npm start`.

## Onde mudar cada coisa

| O quê | Onde |
|---|---|
| Todo o texto das seções: hero e fotos do cartão, números da seção "A casa", sabores e a mensagem de WhatsApp de cada um, passos da massa, legendas do carrossel, "Vem provar" e a chamada final | `src/content/site.ts`, um objeto por seção |
| Preço de um sabor | campo `price` do sabor em `src/content/site.ts`; quando preenchido, aparece no lugar de "Fatia ou inteira" |
| Número e mensagem padrão do WhatsApp | `src/lib/whatsapp.ts` |
| Fotos | `src/assets/photos/`; troque o arquivo mantendo o nome ou ajuste o import em `site.ts` |
| Logo e palavras cursivas ("pizza", "slice") | `public/brand/`; o selo que gira no letreiro do hero é `pattaros-logo.svg`, e no rodapé é `pattaros-logo-creme.svg` |
| Bloco do Instagram (texto dos reels e o perfil embutido) | `gallery.follow` em `src/content/site.ts`; o perfil entra por um iframe em `src/components/gallery.tsx`, que só carrega quando a pessoa rola até perto dele |
| Foto da chamada "Bateu a fome?" | `cta.photo` em `site.ts`; o enquadramento na janela de papel fica em `src/components/cta-band.tsx` (no celular a foto é ampliada 1,4x para as fatias caberem na janela) |
| Cores e fontes | `@theme` em `src/app/globals.css` e fontes em `src/app/layout.tsx` |
| Título e descrição para o Google | `src/app/layout.tsx` e `site.description` em `site.ts` |
| Animações de entrada, letreiro, lâmpadas, troca de fotos do cartão | bloco "Movimento" no fim de `src/app/globals.css`; as legendas do cartão têm um `@keyframes` por foto (`caption-1` a `caption-3`), então ao mudar o número de fotos do hero ajuste também esses quadros-chave |
| Revelação ao rolar, contador dos números, menu, setas do carrossel | `src/lib/motion-script.ts` (script pequeno, sem dependências) |
| Bordas rasgadas entre seções | `src/components/torn-edge.tsx`; a borda usa a mesma classe de fundo da seção (no vermelho, `red-grain`, com o grão), então as duas têm sempre a mesma cor |
| Bordas de papel rasgado dos cards | `src/app/rough.css`, gerado por `node scripts/gen-rough.mjs`; para mudar o rasgo, altere semente ou amplitude no script e rode de novo |

Quem pede menos movimento no sistema vê o site parado e com tudo visível.

### Horários

Os horários estão em `SCHEDULE`, em `src/lib/hours.ts`. Daí saem o aviso de aberto ou fechado, a tabela da seção "Vem provar" e os dados estruturados para o Google.

O horário também aparece escrito à mão. Ao mudar o horário, revise estes pontos:

- `src/content/site.ts`: `site.description` e `hero.lead` ("de quarta a domingo") e os números de `about.stats` ("5 dias por semana", "23h")
- `src/components/footer.tsx`, coluna "Horários"
- `src/components/open-status.tsx`, texto mostrado antes do JavaScript carregar

Depois rode `npm test`.

### Arquivos sem uso

`src/components/mobile-menu.tsx` e `src/components/paper-note.tsx` sobraram da primeira versão e não são importados por nada; podem ser apagados. Ao apagar `paper-note.tsx`, apague também a função `paperClip` de `src/lib/jagged.ts`, que só ele usa.

`src/assets/photos/mesa.jpg` (os três amigos na mesa redonda) saiu da chamada final e não é usada em nenhum lugar; pode ser apagada ou reaproveitada.

## Antes de publicar

- Defina `NEXT_PUBLIC_SITE_URL` com o domínio final, por exemplo `https://pattaros.com.br`. Sem ela, a imagem que aparece ao compartilhar o link aponta para localhost.
- Revise os sabores em `site.ts`. Hoje só estão Pepperoni e Margherita, os dois que aparecem nas fotos, e sem preço.
- O endereço exato não está no site. Aparece só "Arujá – SP", com o link do Maps e o mapa pelas coordenadas desse link.
