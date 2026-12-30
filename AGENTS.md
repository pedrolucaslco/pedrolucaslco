# AGENTS.md — site pessoal de Pedro Lucas

Site pessoal e portfólio (dev + design) em **Next.js 16 (App Router) + React 19 + TypeScript + Tailwind 4**, exportado como site **estático** (`output: 'export'`) e publicado em dois lugares: `pedrolucaslco.vercel.app` e GitHub Pages (`pedrolucaslco.github.io/pedrolucaslco`). Não há painel admin: **o conteúdo é arquivo**, e este documento é o contrato entre Pedro, a IA e o site.

## Comandos

| Comando | Para quê |
|---|---|
| `npm run dev` | servidor local em http://localhost:3000 |
| `npm run content:check` | valida todo o `content/` (roda também no build) |
| `npm run typecheck` | checagem de tipos |
| `npm run build` | build de produção em `out/` (valida conteúdo antes) |

Node ≥ 22.18 (o checker roda TypeScript direto). Build para GitHub Pages: `NEXT_PUBLIC_BASE_PATH=/pedrolucaslco npm run build`.

## Onde fica cada coisa

```
content/                  ← FONTE DA VERDADE (público, versionado)
  profile.yml             nome, headline, bio, foto (arquivo em public/), links e `facts` (números verificados)
  experience/<empresa>.yml   1 arquivo por empregador, com vários cargos e bullets
  projects/<slug>/        meta.yml + pt.mdx + en.mdx + assets/
  skills.yml  education.yml  studio-seven.yml
  resumes/dev.yml design.yml   regras de seleção de cada versão do currículo
lib/content/schema.ts     esquemas Zod: define o formato de tudo acima
templates/                modelos para copiar (projeto, empresa)
.private/                 IGNORADO PELO GIT: notas originais, inbox, rascunhos
docs/pendencias.md        o que falta do Pedro (imagens, números, permissões)
app/(pt)/  app/(en)/en/   rotas finas; a lógica está em components/pages/
```

Idiomas: **português na raiz** (`/`), **inglês em `/en`**. Todo texto visível é bilíngue (`{ pt, en }`). Texto de projeto: `pt.mdx` e `en.mdx`; se faltar um, o site usa o outro e avisa.

## Regras de conteúdo (importante)

1. **Só fatos verificados.** Nunca invente cargo, métrica, cliente, tecnologia, liderança ou resultado. Pedro é desenvolvedor full-time no EasySchool desde jan/2023; o design lá foi freelance (nov/2022–fev/2025). Nunca apresente como "Brand/Design Lead".
2. **Números vêm de `profile.yml › facts`** e entram nos textos por token: `{users}`, `{schools}`, `{designYears}`, `{devYears}`. Dado oficial: **150 mil usuários em mais de 100 escolas** (qualquer "450 mil" nas notas antigas está errado).
3. **Afirmação nova ou sugerida pela IA** entra com `verified: false` (bullets) ou `draft: true` (projetos) até Pedro confirmar. Itens não verificados não são publicados.
4. **Bullets** no formato *ação + tecnologia + impacto*; sem números que não estejam nas fontes. Tags permitidas: `dev ux ui design brand social editorial`.
5. **Clientes**: só mostre o nome de um cliente se a permissão estiver confirmada (veja `docs/pendencias.md`).
6. **PT e EN devem dizer a mesma coisa.** Tom: direto, sóbrio, sem adjetivos de marketing.
7. Imagens: sempre com `coverAlt` descrevendo o que aparece.
8. Notas pessoais, finanças, vagas e rascunhos ficam em `.private/`, nunca em `content/`.

## Como adicionar coisas

- **Jogos**: `type: game` aparece como "Jogos" ("Games") e ganha filtro próprio em Trabalhos.
- **Identidade visual**: `type: design` aparece como "Identidade visual". As peças vão em `assets/` e são listadas em `gallery` (arquivo + `alt` nos dois idiomas). `year` é opcional: omita se não estiver confirmado.
- **Ícones**: biblioteca `@tabler/icons-react`. Todo projeto tem um `icon` no `meta.yml`; os nomes aceitos ficam em `lib/project-icons.ts` e o componente em `components/project-icon.tsx`.
- **Projeto novo**: jogue notas e prints em `.private/inbox/` e rode `/novo-projeto <slug>`, ou copie `templates/project/` para `content/projects/<slug>/`. Comece com `draft: true`.
- **Nova experiência**: copie `templates/experience.yml` para `content/experience/<empresa>.yml`.
- **Currículo**: `content/resumes/*.yml` escolhe cargos (com `maxBullets`), tags, projetos e grupos de skills. Página em `/cv/<id>/` com botão de imprimir/PDF. **Só existe no `npm run dev`** (arquivos `page.dev.tsx` e `SHOW_CV` em `lib/site.ts`): não vai para a web. Para criar uma versão para uma vaga, copie um resume e ajuste tags/ordem, usando só bullets já existentes.
- Depois de qualquer mudança: `npm run content:check` (e `npm run build` antes de publicar).

## Decisões de arquitetura

- Estático por escolha: serve igual na Vercel e no GitHub Pages. Sem middleware, sem rotas dinâmicas de servidor.
- Dois *root layouts* (route groups `(pt)` e `(en)`) para `<html lang>` correto por idioma sem prefixo no português.
- `public/_content/` é gerado por `scripts/sync-assets.mjs` a partir de `content/projects/*/assets/`; não edite à mão.
- Links internos usam `next/link`; URLs de `public/` passam por `assetUrl()` (por causa do subcaminho do GitHub Pages).
- Animação de entrada: espalhe `{...enter(passo)}` (de `lib/enter.ts`) no bloco; só roda em tela e respeita "reduzir movimento".
- Visual: minimalista e tipográfico (referência: jakub.kr). Cinzas neutros com um destaque azul (`--accent`), largura única de 68rem no site todo, sem sombras. No desktop (`lg`), o texto se organiza em colunas alinhadas à grade de 4 da galeria (`components/project-gallery.tsx`); `<Section side>` põe o título na primeira coluna. O currículo impresso continua em uma coluna. A anotação "à mão" da home vem de `profile.yml › note`. Preserve isso.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
