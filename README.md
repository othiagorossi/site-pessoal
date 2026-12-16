# Site pessoal · Thiago Rossi

Site estático feito com [Hugo](https://gohugo.io), em português (padrão), inglês e espanhol.
Visual "curvas de nível + prancha de engenharia", vindo do protótipo.

- Português fica na raiz (`/`), inglês em `/en/` e espanhol em `/es/`.
- Os botões PT, EN e ES no topo levam à mesma página no outro idioma.
- Cada publicação tem uma página própria, e cada tema (etiqueta) tem uma página com as publicações dele.

## Rodar no seu computador

1. Instale o Hugo, versão 0.152.2 ou mais nova da série 0.15x ([instruções](https://gohugo.io/installation/)).
   No Mac: `brew install hugo`. No Windows: `winget install Hugo.Hugo`.
2. Na pasta do projeto, rode:

   ```
   hugo server
   ```

3. Abra http://localhost:1313 no navegador. O site recarrega sozinho quando você salva um arquivo.

Para gerar os arquivos finais (pasta `public/`), rode `hugo --gc --minify`.

## Onde editar cada texto

| O que | Onde |
|---|---|
| Textos da página inicial (apresentação, pesquisa, plataforma, newsletter, ensino, trajetória, apresentações e capítulo) | `data/pt.yaml`, `data/en.yaml`, `data/es.yaml` |
| Rótulos curtos (menu, botões, "Ler no periódico", carimbo) | `i18n/pt.yaml`, `i18n/en.yaml`, `i18n/es.yaml` |
| Links (Lattes, ORCID, Google Acadêmico, LinkedIn, GitHub, stochastica, newsletter), e-mail, nome | `hugo.toml`, bloco `[params]` |
| Publicações | `content/publicacoes/` (uma pasta por publicação) |
| Cores e espaçamentos | `static/css/site.css` (as cores estão no topo do arquivo) |
| Animação do passeio aleatório | `static/js/passeio.js` |

Nos arquivos `.yaml`, mude só o que está entre aspas e mantenha os espaços do começo da linha,
porque eles definem a estrutura. Os três idiomas têm a mesma estrutura: se acrescentar um curso em
`data/pt.yaml`, acrescente também em `en.yaml` e `es.yaml`.

Um campo vazio (`descricao: ""`) simplesmente não aparece no site.

## Adicionar uma publicação

Cada publicação é uma pasta em `content/publicacoes/` com um arquivo por idioma:

```
content/publicacoes/nome-curto-da-publicacao/
  index.pt.md
  index.en.md
  index.es.md
```

O jeito mais fácil é copiar uma pasta que já existe e trocar os dados. Cada arquivo começa assim:

```
---
title: "Título no idioma original"
date: 2026-01-01
tipo: "artigo"
periodico: "Water"
autores: "Rossi, Silvestrini, Klapka e Sarti"
referencia: "Water 18(19), 2406"
link: "https://doi.org/..."
tags: ["ABM", "clima"]
---

Resumo (opcional).
```

- `title`: fica igual nos três arquivos, no idioma em que a publicação saiu.
- `date`: o site mostra só o ano; a data completa define a ordem (mais recente primeiro).
  As datas atuais são só para ordenar; troque pela data real se quiser.
- `tipo`: `artigo`, `capitulo`, `livro`, `anais` ou `relatorio`.
- `autores` e `tags`: escreva no idioma de cada arquivo ("e", "and", "y"; "clima", "climate").
  Cada tema vira uma página com todas as publicações dele.
- O texto depois da segunda linha `---` é o resumo. Sem resumo, a página mostra a marca de pendência.

Também dá para criar a pasta pelo Hugo: `hugo new content publicacoes/nome-curto/index.pt.md`.

A página inicial mostra as 6 publicações mais recentes; a página "Todas as publicações" mostra todas.

## Currículo em PDF

Coloque o arquivo em `static/cv/thiago-rossi-cv.pdf`. Os links "CV (PDF)" e "Currículo completo em PDF"
aparecem sozinhos quando o arquivo existe. Para usar outro nome, mude `cv` em `hugo.toml`.

## Marcas de pendência

O que ainda falta (CV, resumos) aparece em vermelho tracejado, como no protótipo.
Para esconder todas de uma vez, mude `mostrarPendencias = false` em `hugo.toml`.

## Publicar no GitHub Pages

O arquivo `.github/workflows/hugo.yml` gera e publica o site a cada push no branch `main`.
Ele só roda depois que o Pages estiver ligado; até lá, fica parado sem erro.

1. No repositório, abra **Settings → Pages** e, em **Build and deployment → Source**, escolha **GitHub Actions**.
2. Abra a aba **Actions**, escolha **Publicar site** e clique em **Run workflow** (ou faça qualquer push no `main`).
3. O endereço provisório aparece em Settings → Pages (algo como `https://SEU-USUARIO.github.io/NOME-DO-REPO/`).

No plano gratuito do GitHub, o Pages só funciona com repositório público.

### Domínio próprio

Quando tiver o domínio (por exemplo `SEU-DOMINIO`):

1. Em **Settings → Pages → Custom domain**, escreva `SEU-DOMINIO` e salve. Com publicação por GitHub Actions,
   o domínio fica nessa configuração; não precisa de arquivo `CNAME` no repositório.
2. No registro.br, na zona DNS do domínio, crie:
   - para o domínio raiz (`SEU-DOMINIO`): quatro registros **A** apontando para
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`;
   - para `www.SEU-DOMINIO`: um registro **CNAME** apontando para `SEU-USUARIO.github.io`.
3. Espere o DNS propagar e marque **Enforce HTTPS** em Settings → Pages.
4. Troque `baseURL` em `hugo.toml` por `https://SEU-DOMINIO/` (vale para testes locais; na publicação o
   endereço vem das configurações do Pages).

Os endereços acima são os da [documentação do GitHub Pages](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site); confira lá antes de criar os registros.

## Estrutura

```
hugo.toml                  configuração, links e e-mail
data/                      textos da página inicial, um arquivo por idioma
i18n/                      rótulos curtos, um arquivo por idioma
content/publicacoes/       uma pasta por publicação
layouts/                   modelos HTML (index.html = página inicial)
layouts/partials/          pedaços reaproveitados (topo, rodapé, cartão de publicação, curvas de nível)
static/css/site.css        estilo
static/js/passeio.js       passeio aleatório animado do topo
static/cv/                 lugar do CV em PDF
.github/workflows/hugo.yml publicação no GitHub Pages
```

Licença: nenhuma definida ainda.
