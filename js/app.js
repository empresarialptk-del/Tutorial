// Manual de Conteúdo — Renata Co.
// Router simples baseado em hash. Sem build step — abre direto no navegador ou no GitHub Pages/Vercel.

const sidebarEl = document.getElementById("sidebar-nav");
const mainEl = document.getElementById("main-content");
const toggleBtn = document.getElementById("nav-toggle");
const sidebar = document.getElementById("sidebar");

function esc(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

function renderSidebar(activeSlug) {
  const formatosItems = FORMATOS.map((f, i) => `
    <li>
      <a class="nav-link ${activeSlug === f.slug ? "active" : ""}" href="#/formato/${f.slug}">
        <span class="nav-num">${String(i + 1).padStart(2, "0")}</span>${esc(f.nome)}
      </a>
    </li>`).join("");

  const conceitosItems = ESTRATEGIA_CONCEITOS.map((c) => `
    <li>
      <a class="nav-link ${activeSlug === c.slug ? "active" : ""}" href="#/conceito/${c.slug}">
        <span class="nav-num">·</span>${esc(c.nome)}
      </a>
    </li>`).join("");

  const angulosItems = ANGULOS.map((a, i) => `
    <li>
      <a class="nav-link trilha-anuncio ${activeSlug === a.slug ? "active" : ""}" href="#/angulo/${a.slug}">
        <span class="nav-num">${String(i + 1).padStart(2, "0")}</span>${esc(a.nome)}
      </a>
    </li>`).join("");

  sidebarEl.innerHTML = `
    <a class="brand" href="#/">
      <img class="logo-mark" src="assets/logo.png" alt="Renata Co.">
      <span>
        <span class="eyebrow">Renata Co. · Equipe</span>
        <span class="title">Manual de Conteúdo</span>
      </span>
    </a>

    <div class="nav-group">
      <div class="nav-group-label">Aprender · Formatos</div>
      <ul class="nav-list">${formatosItems}</ul>
    </div>

    <div class="nav-group">
      <div class="nav-group-label">Aprender · Estratégia</div>
      <ul class="nav-list">${conceitosItems}</ul>
    </div>

    <div class="nav-group">
      <div class="nav-group-label trilha-anuncio">Trilha Anúncios · Ângulos</div>
      <ul class="nav-list">${angulosItems}</ul>
    </div>

    <div class="nav-group">
      <div class="nav-group-label">Criar</div>
      <ul class="nav-list">
        <li><a class="nav-link ${activeSlug === "criar-gerador" ? "active" : ""}" href="#/criar/gerador"><span class="nav-num">→</span>Gerador de Prompt</a></li>
        <li><a class="nav-link ${activeSlug === "criar-criativos" ? "active" : ""}" href="#/criar/criativos"><span class="nav-num">→</span>Criativos</a></li>
        <li><a class="nav-link ${activeSlug === "criar-metricas" ? "active" : ""}" href="#/criar/metricas"><span class="nav-num">→</span>Métricas</a></li>
      </ul>
    </div>

    <div class="sidebar-footer">
      Formato = como executar.<br>
      Ângulo = copy de anúncio.<br>
      Não são a mesma etapa.
    </div>
  `;
}

function renderHome() {
  const formatosCards = FORMATOS.map(f => `
    <a class="card" href="#/formato/${f.slug}">
      <span class="tag gold">Formato</span>
      <div class="card-title">${esc(f.nome)}</div>
      <div class="card-desc">${esc(f.resumo)}</div>
    </a>`).join("");

  const angulosCards = ANGULOS.slice(0, 4).map(a => `
    <a class="card card-red" href="#/angulo/${a.slug}">
      <span class="tag red">Ângulo · Anúncio</span>
      <div class="card-title">${esc(a.nome)}</div>
      <div class="card-desc">${esc(a.objetivo)}</div>
    </a>`).join("");

  mainEl.innerHTML = `
    <div class="home-hero">
      <img class="watermark" src="assets/logo.png" alt="">
      <div class="eyebrow">Manual interno · Renata Co.</div>
      <h1>Aprenda a criar antes de aprender a postar</h1>
      <p>Todo formato e todo ângulo aqui foi separado, testado e documentado — não é achismo. Vale pra perfumaria, joias e moda infantil. Estude, escolha, crie.</p>
      <div class="journey">
        <span class="step">Aprender</span><span class="arrow">→</span>
        <span class="step">Entender</span><span class="arrow">→</span>
        <span class="step">Escolher</span><span class="arrow">→</span>
        <span class="step">Criar</span><span class="arrow">→</span>
        <span class="step">Executar</span>
      </div>
    </div>

    <div class="split-note">
      <div class="col-gold">
        <h3>Formato</h3>
        <p>Como o conteúdo é apresentado. Vale pra praticamente tudo — Reels, Stories, anúncio. Comece sempre por aqui.</p>
      </div>
      <div class="col-red">
        <h3>Ângulo</h3>
        <p>Modelo de mensagem de copy, feito pra anúncio. Só entra quando o conteúdo for uma peça paga — não é passo obrigatório do dia a dia.</p>
      </div>
    </div>

    <section class="home-section">
      <div class="section-head"><h2>Formatos</h2></div>
      <div class="card-grid">${formatosCards}</div>
    </section>

    <section class="home-section">
      <div class="section-head"><h2>Ângulos em destaque <span class="tag red" style="margin-left:8px;">Trilha Anúncios</span></h2></div>
      <div class="card-grid">${angulosCards}</div>
    </section>
  `;
}

function pager(list, currentSlug, basePath, nameKey = "nome") {
  const idx = list.findIndex(x => x.slug === currentSlug);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx < list.length - 1 ? list[idx + 1] : null;
  return `
    <div class="lesson-pager">
      ${prev ? `<a class="pager-link prev" href="#/${basePath}/${prev.slug}"><span class="dir">← Anterior</span>${esc(prev[nameKey])}</a>` : "<span></span>"}
      ${next ? `<a class="pager-link next" href="#/${basePath}/${next.slug}"><span class="dir">Próximo →</span>${esc(next[nameKey])}</a>` : "<span></span>"}
    </div>`;
}

// ---------------------------------------------------------------------------
// Formato — inclui exemplos com link real ("o que é na prática") + a opção
// de a equipe adicionar novos exemplos (texto + link), salvos no navegador.
// ---------------------------------------------------------------------------

function exemploItemHtml(item, { custom = false, id = null } = {}) {
  if (typeof item === "string") {
    return `<li>${esc(item)}</li>`;
  }
  const linkBtn = item.url
    ? `<a class="exemplo-link" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer">Ver referência ↗</a>`
    : "";
  const delBtn = custom
    ? `<button class="del-exemplo" data-del-exemplo="${id}" title="Remover">✕</button>`
    : "";
  return `
    <li class="com-link ${custom ? "custom" : ""}">
      <span>${esc(item.texto)}${custom ? '<span class="exemplo-badge">adicionado pela equipe</span>' : ""}</span>
      <span style="display:flex; gap:8px; align-items:center;">${linkBtn}${delBtn}</span>
    </li>`;
}

function renderFormato(slug) {
  const f = FORMATOS.find(x => x.slug === slug);
  if (!f) return renderNotFound();

  const usoTags = f.aplicavelEm.map(u => u === "anuncio"
    ? `<span class="tag red">Anúncio</span>`
    : `<span class="tag gold">Orgânico</span>`).join("");

  const erros = (f.errosAEvitar || []).map(e => `<li>${esc(e)}</li>`).join("");

  mainEl.innerHTML = `
    <div class="lesson-header">
      <div class="tags"><span class="tag gold">Formato</span>${usoTags}</div>
      <h1>${esc(f.nome)}</h1>
      <p class="resumo">${esc(f.resumo)}</p>
    </div>

    <div class="lesson-block">
      <h2>O que é</h2>
      <p>${esc(f.oQueE)}</p>
    </div>

    <div class="lesson-block">
      <h2>Por que funciona</h2>
      <p>${esc(f.porQueFunciona)}</p>
    </div>

    <div class="lesson-block">
      <h2>Estrutura</h2>
      <div class="estrutura-grid">
        <div class="step"><div class="step-label">Início</div><p>${esc(f.estrutura.inicio)}</p></div>
        <div class="step"><div class="step-label">Desenvolvimento</div><p>${esc(f.estrutura.desenvolvimento)}</p></div>
        <div class="step"><div class="step-label">Final</div><p>${esc(f.estrutura.final)}</p></div>
      </div>
    </div>

    ${f.comoEscolher ? `<div class="lesson-block"><h2>Como escolher o material de apoio</h2><p>${esc(f.comoEscolher)}</p></div>` : ""}

    ${f.comoGravar ? `<div class="lesson-block"><h2>Como gravar</h2><p>${esc(f.comoGravar)}</p></div>` : ""}
    ${f.comoNarrar ? `<div class="lesson-block"><h2>Como narrar</h2><p>${esc(f.comoNarrar)}</p></div>` : ""}
    ${f.ambiente ? `<div class="lesson-block"><h2>Ambiente</h2><p>${esc(f.ambiente)}</p></div>` : ""}
    ${f.comoEditar ? `<div class="lesson-block"><h2>Como editar</h2><p>${esc(f.comoEditar)}</p></div>` : ""}

    <div class="lesson-block">
      <h2>Exemplos — o que é, na prática</h2>
      <ul class="exemplo-list" id="exemplo-list"></ul>
      <form class="add-exemplo-form" id="add-exemplo-form">
        <input type="text" name="texto" placeholder="Descrição do exemplo (ex: reação a um vídeo viral)">
        <input type="url" name="url" placeholder="Link do Instagram (opcional)">
        <button type="submit">+ Adicionar exemplo</button>
      </form>
    </div>

    ${erros ? `<div class="lesson-block"><h2>Erros a evitar</h2><ul class="erro-list">${erros}</ul></div>` : ""}

    <div class="lesson-block">
      <h2>Exercício</h2>
      <div class="exercicio-box">
        <span class="label">Pratique agora</span>
        ${esc(f.exercicio)}
      </div>
    </div>

    ${pager(FORMATOS, slug, "formato")}
  `;

  function drawExemplos() {
    const extras = exemplosExtrasListar(f.slug);
    const baseHtml = (f.exemplos || []).map(item => exemploItemHtml(item)).join("");
    const extrasHtml = extras.map(item => exemploItemHtml(item, { custom: true, id: item.id })).join("");
    const list = mainEl.querySelector("#exemplo-list");
    list.innerHTML = baseHtml + extrasHtml;

    list.querySelectorAll("[data-del-exemplo]").forEach(btn => {
      btn.addEventListener("click", () => {
        exemplosExtrasExcluir(f.slug, Number(btn.dataset.delExemplo));
        drawExemplos();
      });
    });
  }

  drawExemplos();

  mainEl.querySelector("#add-exemplo-form").addEventListener("submit", e => {
    e.preventDefault();
    const form = e.target;
    const texto = form.texto.value.trim();
    const url = form.url.value.trim();
    if (!texto && !url) return;
    exemplosExtrasAdicionar(f.slug, { texto: texto || "Exemplo adicionado", url });
    form.reset();
    drawExemplos();
  });
}

function renderConceito(slug) {
  const c = ESTRATEGIA_CONCEITOS.find(x => x.slug === slug);
  if (!c) return renderNotFound();

  mainEl.innerHTML = `
    <div class="lesson-header">
      <div class="tags"><span class="tag gold">Estratégia</span><span class="tag muted">Conceito geral</span></div>
      <h1>${esc(c.nome)}</h1>
      <p class="resumo">${esc(c.resumo)}</p>
    </div>

    <div class="lesson-block">
      <h2>Status desta aula</h2>
      <div class="pendente-box">
        Este conceito ainda não tem aula completa — o material original só cita o tópico, sem desenvolver.
        Precisa ser gravado/roteirizado seguindo o mesmo padrão dos Formatos (o que é → por que funciona → como aplicar → exemplos → erros) pra entrar completo no manual.
      </div>
    </div>

    ${pager(ESTRATEGIA_CONCEITOS, slug, "conceito")}
  `;
}

function renderAngulo(slug) {
  const a = ANGULOS.find(x => x.slug === slug);
  if (!a) return renderNotFound();

  mainEl.innerHTML = `
    <div class="lesson-header angulo">
      <div class="tags"><span class="tag red">Ângulo</span><span class="tag red">Trilha Anúncios</span></div>
      <h1>${esc(a.nome)}</h1>
      <p class="resumo">${esc(a.objetivo)}</p>
    </div>

    <div class="lesson-block">
      <h2>Objetivo</h2>
      <p>${esc(a.objetivo)}</p>
    </div>

    <div class="lesson-block">
      <h2>Exemplo</h2>
      <ul class="exemplo-list"><li>${esc(a.exemplo)}</li></ul>
      ${a.atencao ? `<div class="atencao-box"><strong>Atenção:</strong> ${esc(a.atencao)}</div>` : ""}
    </div>

    <div class="lesson-block angulo-page">
      <h2>Quando usar</h2>
      <p>Use este ângulo na hora de escrever o <strong>gancho de um anúncio</strong> — não é um passo obrigatório de conteúdo orgânico do dia a dia.</p>
      <div class="exercicio-box">
        <span class="label">Pratique agora</span>
        Escreva um hook de anúncio para um produto da Renata Co. usando o ângulo ${esc(a.nome)}.
      </div>
    </div>

    ${pager(ANGULOS, slug, "angulo")}
  `;
}

function criarTabsHtml(active) {
  return `
    <div class="criar-tabs">
      <a class="criar-tab ${active === "gerador" ? "active" : ""}" href="#/criar/gerador">Gerador de Prompt</a>
      <a class="criar-tab ${active === "criativos" ? "active" : ""}" href="#/criar/criativos">Criativos</a>
      <a class="criar-tab ${active === "metricas" ? "active" : ""}" href="#/criar/metricas">Métricas</a>
    </div>`;
}

// estado local (não persistido) do formulário do gerador
let geradorState = {
  contexto: "organico",
  formatoSlug: FORMATOS[0].slug,
  anguloSlug: null,
  tipoId: TIPOS_SAIDA[0].id,
  nichoId: NICHOS[0].id,
  tema: ""
};

function renderCriarGerador() {
  const formato = FORMATOS.find(f => f.slug === geradorState.formatoSlug);
  const angulo = ANGULOS.find(a => a.slug === geradorState.anguloSlug);
  const tipo = TIPOS_SAIDA.find(t => t.id === geradorState.tipoId);
  const nicho = NICHOS.find(n => n.id === geradorState.nichoId);

  const nichosPills = NICHOS.map(n =>
    `<button data-nicho="${n.id}" class="${n.id === geradorState.nichoId ? "selected" : ""}">${esc(n.nome)}</button>`
  ).join("");

  const formatosPills = FORMATOS.map(f =>
    `<button data-formato="${f.slug}" class="${f.slug === geradorState.formatoSlug ? "selected" : ""}">${esc(f.nome)}</button>`
  ).join("");

  const angulosPills = ANGULOS.map(a =>
    `<button data-angulo="${a.slug}" class="${a.slug === geradorState.anguloSlug ? "selected" : ""}">${esc(a.nome)}</button>`
  ).join("");

  const tiposPills = TIPOS_SAIDA.map(t =>
    `<button data-tipo="${t.id}" class="${t.id === geradorState.tipoId ? "selected" : ""}">${t.emoji} ${esc(t.nome)}</button>`
  ).join("");

  mainEl.innerHTML = `
    <div class="lesson-header">
      <div class="tags"><span class="tag gold">Criar</span></div>
      <h1>Gerador de Prompt</h1>
      <p class="resumo">Escolha o nicho, o contexto, o formato e (se for anúncio) o ângulo. O prompt sai pronto pra colar no ChatGPT ou Claude.</p>
    </div>

    ${criarTabsHtml("gerador")}

    <div class="field">
      <label>Nicho</label>
      <div class="pill-select" id="pill-nicho">${nichosPills}</div>
    </div>

    <div class="field">
      <label>Contexto</label>
      <div class="pill-select" id="pill-contexto">
        <button data-contexto="organico" class="${geradorState.contexto === "organico" ? "selected" : ""}">Orgânico</button>
        <button data-contexto="anuncio" class="${geradorState.contexto === "anuncio" ? "selected" : ""}">Anúncio</button>
      </div>
    </div>

    <div class="field">
      <label>Formato</label>
      <div class="pill-select" id="pill-formato">${formatosPills}</div>
    </div>

    ${geradorState.contexto === "anuncio" ? `
    <div class="field">
      <label>Ângulo <span style="color:var(--red)">(trilha anúncios)</span></label>
      <div class="pill-select red" id="pill-angulo">${angulosPills}</div>
    </div>` : ""}

    <div class="field">
      <label>Tipo de saída</label>
      <div class="pill-select" id="pill-tipo">${tiposPills}</div>
    </div>

    <div class="field">
      <label>Tema / produto</label>
      <textarea id="input-tema" placeholder="Ex: lançamento da nova coleção de brincos">${esc(geradorState.tema)}</textarea>
    </div>

    <button class="btn-primary" id="btn-gerar">Gerar prompt</button>

    <div class="prompt-output" id="prompt-output" style="display:none">
      <button class="copy-btn" id="btn-copiar">Copiar</button>
      <pre id="prompt-text"></pre>
    </div>
  `;

  mainEl.querySelector("#pill-nicho").addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    geradorState.nichoId = btn.dataset.nicho;
    renderCriarGerador();
  });

  mainEl.querySelector("#pill-contexto").addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    geradorState.contexto = btn.dataset.contexto;
    if (geradorState.contexto === "organico") geradorState.anguloSlug = null;
    renderCriarGerador();
  });

  mainEl.querySelector("#pill-formato").addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    geradorState.formatoSlug = btn.dataset.formato;
    renderCriarGerador();
  });

  const pillAngulo = mainEl.querySelector("#pill-angulo");
  if (pillAngulo) pillAngulo.addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    geradorState.anguloSlug = btn.dataset.angulo;
    renderCriarGerador();
  });

  mainEl.querySelector("#pill-tipo").addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    geradorState.tipoId = btn.dataset.tipo;
    renderCriarGerador();
  });

  mainEl.querySelector("#input-tema").addEventListener("input", e => {
    geradorState.tema = e.target.value;
  });

  mainEl.querySelector("#btn-gerar").addEventListener("click", () => {
    const prompt = gerarPrompt({
      formato,
      angulo: geradorState.contexto === "anuncio" ? angulo : null,
      tipo,
      contexto: geradorState.contexto,
      tema: geradorState.tema,
      nicho
    });
    const box = mainEl.querySelector("#prompt-output");
    box.style.display = "block";
    mainEl.querySelector("#prompt-text").textContent = prompt;
  });

  const btnCopiar = mainEl.querySelector("#btn-copiar");
  if (btnCopiar) btnCopiar.addEventListener("click", () => {
    navigator.clipboard.writeText(mainEl.querySelector("#prompt-text").textContent).then(() => {
      btnCopiar.textContent = "Copiado!";
      setTimeout(() => { btnCopiar.textContent = "Copiar"; }, 1500);
    });
  });
}

function renderCriarCriativos() {
  mainEl.innerHTML = `
    <div class="lesson-header">
      <div class="tags"><span class="tag gold">Criar</span></div>
      <h1>Criativos</h1>
      <p class="resumo">Acompanhe o que está sendo produzido, do rascunho ao validado. Fica salvo neste navegador.</p>
    </div>

    ${criarTabsHtml("criativos")}

    <div class="field" style="display:flex; gap:8px; align-items:end;">
      <div style="flex:1">
        <label>Novo criativo</label>
        <input type="text" id="novo-criativo-nome" placeholder="Ex: Reels colar dourado — Tela Dividida">
      </div>
      <button class="btn-primary" id="btn-add-criativo">Adicionar</button>
    </div>

    <div class="kanban-board" id="kanban-board"></div>
  `;

  function draw() {
    const current = kanbanListar();
    const board = mainEl.querySelector("#kanban-board");
    board.innerHTML = KANBAN_COLUNAS.map(col => {
      const colCards = current.filter(c => c.coluna === col.id);
      const cardsHtml = colCards.length ? colCards.map(c => `
        <div class="kanban-card">
          <div>${esc(c.nome)}</div>
          <div class="meta">${c.contexto === "anuncio" ? "Anúncio" : "Orgânico"}</div>
          <div class="card-actions">
            <select data-move="${c.id}">
              ${KANBAN_COLUNAS.map(k => `<option value="${k.id}" ${k.id === c.coluna ? "selected" : ""}>${k.label}</option>`).join("")}
            </select>
            <button class="del-btn" data-del="${c.id}">Excluir</button>
          </div>
        </div>`).join("") : `<div class="kanban-empty">Nada aqui ainda</div>`;

      return `
        <div class="kanban-col">
          <div class="kanban-col-head"><span style="color:${col.cor}">${col.label}</span><span>${colCards.length}</span></div>
          ${cardsHtml}
        </div>`;
    }).join("");

    board.querySelectorAll("[data-move]").forEach(sel => {
      sel.addEventListener("change", e => {
        kanbanMover(Number(e.target.dataset.move), e.target.value);
        draw();
      });
    });
    board.querySelectorAll("[data-del]").forEach(btn => {
      btn.addEventListener("click", e => {
        kanbanExcluir(Number(e.target.dataset.del));
        draw();
      });
    });
  }

  mainEl.querySelector("#btn-add-criativo").addEventListener("click", () => {
    const input = mainEl.querySelector("#novo-criativo-nome");
    if (!input.value.trim()) return;
    kanbanAdicionar({ nome: input.value.trim(), formatoSlug: geradorState.formatoSlug, contexto: geradorState.contexto });
    input.value = "";
    draw();
  });

  draw();
}

function renderCriarMetricas() {
  const metricCards = Object.values(METRICAS_INFO).map(m => `
    <div class="metric-card">
      <div class="m-nome">${esc(m.nome)}</div>
      <div class="m-formula">${esc(m.formula)}</div>
      <div class="m-desc">${esc(m.descricao)}</div>
      <div class="m-meta">Meta: ${esc(m.meta)}</div>
    </div>`).join("");

  const testeCards = Object.entries(TIPOS_TESTE).map(([k, t]) => `
    <div class="teste-card">
      <div class="t-head">
        <div>
          <div style="font-weight:600; font-size:14px;">${esc(t.nome)}</div>
          <div style="font-size:11px; color:var(--text-muted)">${esc(t.uso)}</div>
        </div>
        <span class="tag ${k === "horizontal" ? "gold" : "muted"}">${k === "horizontal" ? "Escala" : "Vida útil"}</span>
      </div>
      <p style="font-size:13px; color:var(--text-muted); margin:0;">${esc(t.descricao)}</p>
      <ol>${t.elementos.map(el => `<li>${esc(el)}</li>`).join("")}</ol>
    </div>`).join("");

  mainEl.innerHTML = `
    <div class="lesson-header">
      <div class="tags"><span class="tag gold">Criar</span></div>
      <h1>Métricas</h1>
      <p class="resumo">Referência rápida pra avaliar se um criativo está funcionando e como estruturar os próximos testes.</p>
    </div>

    ${criarTabsHtml("metricas")}

    <div class="lesson-block" style="border-top:none; padding-top:0;">
      <h2>Métricas de referência</h2>
      <div class="metric-grid">${metricCards}</div>
    </div>

    <div class="lesson-block">
      <h2>Tipos de teste</h2>
      <div class="teste-grid">${testeCards}</div>
    </div>
  `;
}

function renderNotFound() {
  mainEl.innerHTML = `
    <div class="lesson-header">
      <h1>Página não encontrada</h1>
      <p class="resumo">Esse conteúdo ainda não existe no manual. <a href="#/" style="color:var(--gold)">Voltar pro início</a>.</p>
    </div>`;
}

function route() {
  const hash = window.location.hash || "#/";
  const parts = hash.replace(/^#\//, "").split("/").filter(Boolean);

  let activeSlug = null;
  window.scrollTo(0, 0);

  if (parts.length === 0) {
    renderHome();
  } else if (parts[0] === "formato" && parts[1]) {
    activeSlug = parts[1];
    renderFormato(parts[1]);
  } else if (parts[0] === "conceito" && parts[1]) {
    activeSlug = parts[1];
    renderConceito(parts[1]);
  } else if (parts[0] === "angulo" && parts[1]) {
    activeSlug = parts[1];
    renderAngulo(parts[1]);
  } else if (parts[0] === "criar") {
    const sub = parts[1] || "gerador";
    activeSlug = "criar-" + sub;
    if (sub === "criativos") renderCriarCriativos();
    else if (sub === "metricas") renderCriarMetricas();
    else renderCriarGerador();
  } else {
    renderNotFound();
  }

  renderSidebar(activeSlug);
  sidebar.classList.remove("open");
}

window.addEventListener("hashchange", route);
toggleBtn.addEventListener("click", () => sidebar.classList.toggle("open"));

route();
