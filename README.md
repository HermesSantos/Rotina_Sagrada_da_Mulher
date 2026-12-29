# Rotina Sagrada da Mulher Intencional

Landing page do Instituto Parakletos, feita com **Vue 3 + TypeScript + Vite + Vue Router**.

O layout, os efeitos e o visual seguem a base de `landing_book`. O conteúdo vem dos materiais da campanha da Rotina Sagrada.

## Stack

- Vue 3 (`<script setup lang="ts">`)
- TypeScript
- Vite
- Vue Router
- Pinia (instalado, ainda não usado)

## Estrutura

```
src/
  components/     # blocos genéricos (página, seção, pilha, card, tabela, botão...)
  data/           # textos, preço, imagens e links
  types/          # interfaces do conteúdo
  views/          # LandingView e NotFoundView, que só montam componentes
  styles/theme.css
  router/index.ts
```

## Como funciona

1. **Tipos** descrevem o conteúdo. Todos os campos são obrigatórios.
2. **Dados** guardam o texto em objetos tipados.
3. **Componentes** são genéricos e concentram o CSS.
4. **Views** só chamam componentes, sem `<div>` e sem CSS.

Não há componentes específicos de produto, como um card de venda. A oferta usa `AppCard`, `AppPrice` e `AppButton`.

## Efeitos visuais

- `ScrollReveal.vue` revela cada bloco com fade, subida e blur.
- `App.vue` aplica transição entre rotas com blur.
- `AppPage.vue` tem brilhos de fundo animados.

## Scripts

```sh
bun install
bun run dev
bun run build
bun run preview
bun run type-check
```

## Deploy no GitHub Pages

O workflow `.github/workflows/deploy.yml` faz o build e publica o site.

1. No repositório, abra **Settings → Pages**.
2. Em **Source**, escolha **GitHub Actions**.
3. Envie as alterações para a branch `main`.

O site fica em `https://hermessantos.github.io/Rotina_Sagrada_da_Mulher/`.
