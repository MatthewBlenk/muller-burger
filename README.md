# Müller Burger · site e Clube da Onça

Site da Müller Burger (Jaguariaíva, PR) com o Clube da Onça: 5 jogos e placar por mesa.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4 · GSAP (ScrollTrigger, SplitText) · Lenis · `next/font` · `next/image`

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run lint
```

Copie `.env.example` para `.env.local` e defina `NEXT_PUBLIC_SITE_URL` com o domínio de produção.

## Onde mexer

| Quero mudar…                                       | Arquivo                       |
| -------------------------------------------------- | ----------------------------- |
| Preço, nome, descrição ou foto de um item          | `src/content/menu.ts`         |
| Endereço, telefone, horário, links                 | `src/content/site.ts`         |
| Faixa que corre, "O método", lugares da cidade     | `src/content/casa.ts`         |
| Cores, fontes, texturas, luz (design system)       | `src/app/globals.css` (`@theme`, `@utility`) |
| Animações reutilizáveis (título, revelar, parallax, brasas, contador) | `src/components/motion/` |
| Logo oficial (selo)                                | `src/assets/marca/selo.png`   |
| Textura de pintas da onça                          | `public/texturas/onca.svg`    |
| Seções da home                                     | `src/components/sections/`    |
| Botão e cabeçalho de seção                         | `src/components/ui/`          |
| Fotos do cardápio                                  | `src/assets/fotos/` (trocar o arquivo com o mesmo nome basta) |

Toda animação respeita "reduzir movimento" do sistema: sem rolagem suave, sem faíscas e com o
conteúdo já visível. GSAP sempre importado de `src/lib/gsap.ts` (plugins registrados lá).

O SEO local (dados estruturados de restaurante, horário e cardápio) é gerado a partir de
`menu.ts` e `site.ts` em `src/lib/jsonld.ts`, então muda sozinho quando o cardápio muda.

## Clube da Onça

Ainda é HTML estático em `public/clube/` (migra para o app na fase 3):

- `clube/index.html` — hub do Clube: mesa, placar da noite, missões, Brasas
- `clube/jogos/` — Torre da Onça Brava, Chapa da Parrilla, Motoboy Müller, Palavra do Dia, Raspadinha da Onça
- `clube/telao.html` — placar para a TV da loja
- `clube/caixa.html` — fechar mesas
- `clube/dono.html` — clientes do Cartão do Clube
- `clube/qrcodes.html` — QR codes das mesas para imprimir
- `clube/supabase.sql` — banco opcional para o placar entre celulares (configurar em `clube/clube.js`, `CFG.backend`)

## Publicação

Feito para a Vercel. Os QR codes impressos apontam para o domínio onde foram gerados: ao trocar
de domínio, gere e imprima de novo em `/clube/qrcodes.html` (ou mantenha um redirecionamento do domínio antigo).
