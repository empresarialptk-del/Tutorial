# Manual de Conteúdo — Renata Co.

Site interno (HTML/CSS/JS puro, sem build step) pra colaboradores estudarem
formatos e estratégia de criação de conteúdo, e depois colocarem em prática.
Cobre as três frentes da Renata Co. — perfumaria, joias e moda infantil.

## Estrutura

```
index.html          → shell da página (carrega os scripts)
assets/logo.png       → logo da Renata Co. (sidebar + marca d'água na home)
css/style.css         → identidade visual (preto + dourado, extraído da logo)
js/data.js             → TODO O CONTEÚDO fica aqui (formatos, conceitos, ângulos)
js/app.js              → roteador (baseado em #hash) e renderização das páginas
```

## Como editar conteúdo

Não mexe em `app.js` pra trocar texto. Edita só `js/data.js`:

- `FORMATOS` → um objeto por formato (Tela Dividida, Novelinha etc.). Cada
  formato tem um array `exemplos`, que aceita tanto texto simples quanto
  `{ texto, url }` — o `url` vira um botão "Ver referência ↗" clicável na
  página do formato.
- `ESTRATEGIA_CONCEITOS` → gancho, emoção, quebra de padrão... (hoje "pendente", falta gravar as aulas)
- `ANGULOS` → os 11 ângulos, trilha de anúncios
- `NICHOS` → as frentes da Renata Co. usadas no seletor de nicho do Gerador de Prompt

Pra adicionar um formato novo, copia um objeto existente dentro do array
`FORMATOS`, troca os campos e troca o `slug` (sem espaço, sem acento).
Ele aparece automaticamente no menu e ganha página própria.

### Exemplos adicionados pela equipe

Na página de cada formato, abaixo dos exemplos, tem um formulário pra
qualquer pessoa da equipe colar um link (de Reels/post) com uma descrição
rápida. Esses exemplos extras ficam salvos no navegador de quem adicionou
(`localStorage`) — não editam o `data.js` nem aparecem pra outras pessoas
automaticamente. Se um exemplo for bom o bastante pra virar referência oficial
do time, copia ele pro array `exemplos` do formato correspondente em
`js/data.js` e sobe a alteração pro repositório.

## Como testar localmente

Não precisa de Node nem de build. Só abrir o `index.html` no navegador,
ou rodar um servidor simples:

```bash
python3 -m http.server 8000
# depois abrir http://localhost:8000
```

## Como subir no GitHub

```bash
git init
git add .
git commit -m "manual de conteúdo — versão inicial"
git branch -M main
git remote add origin <URL_DO_SEU_REPO>
git push -u origin main
```

## Deploy

- **GitHub Pages:** Settings → Pages → Source: branch `main`, pasta `/root`. Pronto, fica em `https://<usuario>.github.io/<repo>/`.
- **Vercel:** importa o repositório direto (não precisa configurar build command nem output directory — é site estático).

## O que falta pra próxima fase ("Criar")

A área **Criar** hoje tem um gerador de prompt funcional (com seleção de
nicho, formato, ângulo e tipo de saída), um kanban de criativos e uma página
de métricas — tudo salvo localmente no navegador. Pra funcionar de verdade
com IA de ponta a ponta (gerar o roteiro automaticamente, não só o prompt),
vai precisar de um banco compartilhado (ex.: Supabase) e, na fase seguinte,
de uma chamada pra API da Anthropic.
