---
description: Cria um novo projeto em content/projects a partir das notas e imagens em .private/inbox
argument-hint: "<slug-do-projeto> [observações]"
---

Crie um novo projeto no site a partir do material bruto em `.private/inbox/` (notas, prints, links).
Slug pedido: $ARGUMENTS

Siga as regras de `AGENTS.md` (leia primeiro). Passos:

1. Leia tudo em `.private/inbox/` e identifique: o que é o projeto, tipo (dev, design, tool), ano, stack, links, cliente e imagens.
2. Copie `templates/project/` para `content/projects/<slug>/` e preencha `meta.yml`, `pt.mdx` e `en.mdx`. Escolha um `icon` que represente o projeto (veja `lib/project-icons.ts`; para um novo ícone Tabler, adicione lá e em `components/project-icon.tsx`). Português e inglês devem dizer a mesma coisa.
3. Copie as imagens escolhidas para `content/projects/<slug>/assets/` (nome simples, ex.: `cover.png`) e preencha `cover` e `coverAlt` descrevendo o que a imagem mostra.
4. **Use só fatos presentes no material.** Se faltar algo importante (ano, resultado, stack, permissão do cliente), não invente: deixe `draft: true` e liste o que falta ao final.
5. Rode `npm run content:check` e corrija os erros.
6. Responda com um resumo curto: arquivos criados, o que falta, e se o projeto está como rascunho.

Não faça commit.
