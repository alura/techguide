# Guia para agentes de código (Claude e similares)

Este arquivo descreve como o repositório funciona e as regras que o site aplica sem
avisar. Leia antes de mexer em conteúdo ou código. Complementa o `README.md`, o
`CONTRIBUTING.md` e o `STRUCTURE.md`, que explicam o projeto para pessoas.

## O que é

O techguide.sh é um site estático (Next.js com `next export`) que publica guias de
carreira no formato do profissional em T. Todo o conteúdo vive em YAML:

- `_data/guides/<idioma>/<carreira>.yaml`: uma carreira. Lista os cards de cada
  nível de especialidade (`expertise`) e de colaboração (`collaboration`).
- `_data/cards/<idioma>/<slug>.yaml`: um card (um assunto), com objetivos e links
  de conteúdo. Cards são compartilhados entre carreiras.
- `_data/locale/<idioma>.ts`: textos da interface e a lista de filtros de área da
  página inicial. Uma carreira entra num filtro pela tag no YAML do guide.
- `_api/`: camada GraphQL que lê os YAML no build. Define os tipos e enums.
- `pages/`, `src/`: o site. As páginas de carreira e de card são geradas no build
  para pt-BR, en-US e es.

## Regras do repositório

1. **O time publica direto na `main`** (decidido em 11/12/2026). O repositório é do
   time de conteúdo, e mudança pedida no site entra no ritmo da implementação, sem
   esperar aprovação de ninguém. Todo push na `main` dispara o deploy de produção.
   - O deploy roda `yarn build:static` antes de enviar. Se o build quebra, nada é
     publicado e o site fica na versão anterior; conferir o resultado em Actions.
   - O que não quebra o build vai ao ar do jeito que está: card inexistente vira
     buraco na carreira e tipo fora do enum vira etiqueta genérica (ver armadilhas).
     Por isso, validar antes de pushar (seção abaixo).
   - PR continua sendo útil quando vale ver um preview antes, como numa mudança
     visual grande. O próprio time faz o merge, sem esperar revisão.
   - Exceção: o que depende da organização `alura` no GitHub (configurações da org,
     apps instalados nela, como o da Vercel) precisa de um dono da org.
2. **Merge de PR é squash.** O histórico não mostra commits de merge.
3. **Mensagens de commit** no formato `tipo: descrição` (`feat`, `fix`, `docs`,
   `chore`, `refactor`), em português.
4. O clone usa `core.autocrlf=true`, então a árvore de trabalho tem CRLF. Preservar
   a quebra de linha do arquivo ao editar.

## Armadilhas do conteúdo

Regras que o código aplica mas nenhum validador confere. Cada uma já quebrou algo.

1. **O slug do card é a primeira chave do item.** O código faz `Object.keys(card)[0]`.
   Se `priority` vier antes do slug, o card some da tela sem erro.

   ```yaml
   - html-fundamentals:   # certo
       priority: 10
   - priority: 10         # errado: o slug vira "priority"
     html-fundamentals:
   ```

2. **`expertise` e `collaboration` são obrigatórias em todo guide.** O código faz
   `.map()` direto nas duas. Faltando uma, o build inteiro quebra.
3. **Tipo de conteúdo fora do enum vira `null`**, sem erro, e aparece com a
   etiqueta genérica "Conteúdo". Os valores válidos são `SITE`, `COURSE`,
   `ALURAPLUS`, `PODCAST`, `ARTICLE`, `YOUTUBE`, `CHALLENGE`, `BOOK`
   (enum em `_api/modules/cards/index.ts`).
4. **Cards são compartilhados.** Editar `git-and-github-fundamentals` afeta quase
   todas as carreiras. Antes de alterar um card, ver quem o usa.
5. **Todo card referenciado num guide precisa existir** em `_data/cards/<idioma>/`.
   Card inexistente não dá erro: a carreira publica com buraco.
6. **`faq` é renderizado** na página da carreira (lista de `{title, answer}`).
   `short-description` e `logo` existem nos cards mas não aparecem no site; preservar
   mesmo assim para não sujar o diff.
7. **Um guide pode ter menos de três níveis de expertise.** O código das páginas
   percorre os grupos existentes; não voltar a usar índice fixo (`expertises[2]`).

8. **As `tags` do guide são as categorias da plataforma da Alura.** A lista vale para os
   três idiomas e fica em `GUIDE.FILTERS` (`_data/locale/`): `mobile`, `back-end`,
   `front-end`, `devops`, `design`, `data`, `management`, `ia`, `infosec`, `cloud`,
   `english`, `spanish`. O filtro só aparece quando algum guide usa a categoria. Tag fora
   da lista cai em "Outros".
9. **Nos textos do site, o conteúdo se chama "guia", nunca "carreira".** Carreira é outro
   produto na Alura. Para a vida profissional de quem lê, usar "trajetória".

Convenções medidas no repositório: `title:` sempre com aspas, `name:` e itens de
lista sem aspas. Seguir isso mantém o diff limpo.

## Validar antes de publicar

Requisitos: Node da versão do `.nvmrc` e Yarn 1.x.

```bash
yarn install
yarn lint          # eslint + yamllint em _data
yarn test          # jest
yarn build:static  # next build + next export; é o que o deploy roda
```

O `build:static` é a checagem que importa: ele gera todas as páginas e falha se um
guide estiver incompleto. Num push direto na `main`, é o deploy que roda essa
checagem, já em produção. Quando a mudança vai por PR, o CI roda `build`, `lint`,
`test` e `build-preview`. O `build-preview` publica um preview real na Vercel e
comenta o link no PR; se o deploy falhar, o comentário não aparece, e esse é o
sintoma a procurar.

## Como o deploy funciona hoje

- `continuous-integration.yml` (em `pull_request`): build, lint, test e preview.
- `continuous-delivery.yml` (em push na `main`): roda `yarn build:static` no GitHub
  Actions e envia a pasta `out` pronta para a Vercel com `npx vercel@latest ./out
  --prod`. A Vercel não faz build; só hospeda os arquivos.
- Segredos usados: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`. Se o time
  ou o projeto da Vercel mudar, os três precisam ser revistos.
- A Vercel exige que o projeto tenha Node.js Version 24.x nas configurações. Com
  versão descontinuada, o envio falha com "Node.js Version is discontinued" mesmo
  sem o build precisar de Node na Vercel.
- `generate-download-files.yml`: cron de hora em hora que gera os PDFs dos guias e
  commita na `main` (o que dispara um deploy).
- `releaser-bot.yml`: reage a comentários `/release/` em PRs.

## Integração Git da Vercel: descartada

Em 11/12/2026 o time decidiu manter o deploy pelo GitHub Actions. A migração para a
integração Git da Vercel tiraria os segredos do repositório e encurtaria os cerca de
12 minutos por publicação, mas esbarrou na org `alura`: o app da Vercel instalado lá
é compartilhado com outro repositório e, como cada org do GitHub só pode estar ligada
a um time da Vercel, ligá-la ao time do techguide arriscaria o deploy desse outro
projeto. O arranjo atual funciona; não retomar sem resolver isso antes.
