// ============================================================================
// MÓDULO DE ESTUDO — LISTA 3 P2 (PRÉ-MODELADO PARA PUBLICAÇÃO)
// ============================================================================

const EXERCICIOS_LISTA3_P2 = [
  // Os exercícios da Lista 3 P2 serão adicionados aqui na sexta-feira,
  // seguindo o mesmo padrão: id, grupo, tag, titulo, enunciado, memorial,
  // resultado, passos e (opcional) simular.
];

let estadoLista3P2 = {
  ocultarPassos: false,
  filtro: "todos",
  selecionadoId: 1,
  abertosIndividuais: new Set()
};

function renderizarMathLista3(el) {
  if (typeof renderMathInElement === "function" && el) {
    renderMathInElement(el, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false }
      ],
      throwOnError: false
    });
  }
}

export function renderizarLista3P2() {
  const container = document.getElementById("secao-lista3-p2");
  if (!container) return;

  if (EXERCICIOS_LISTA3_P2.length === 0) {
    container.innerHTML = `
      <div class="card study-toolbar-card">
        <div class="study-toolbar-top" style="margin-bottom: 0;">
          <div>
            <div class="card-title" style="margin-bottom: 4px;">Lista 3 P2 — Espaço Pré-Modelado</div>
            <div style="font-size: 0.86rem; color: var(--text-muted);">
              A estrutura desta aba já está pronta para receber os exercícios da Lista 3 (com enunciado, memorial de equações, gabarito, passo a passo ocultável e simulação no osciloscópio).
            </div>
          </div>
          <span class="study-tag study-tag-sala">Previsto: Sexta-feira</span>
        </div>
      </div>

      <article class="card study-ex-card" style="text-align: center; padding: 36px 24px;">
        <div style="font-size: 1.05rem; font-weight: 700; color: var(--text-title); margin-bottom: 8px;">
          Lista 3 P2 — Em breve
        </div>
        <p style="font-size: 0.9rem; color: var(--text-muted); max-width: 620px; margin: 0 auto 18px auto; line-height: 1.6;">
          Assim que o professor disponibilizar a Lista 3 na sexta-feira, o conteúdo será inserido aqui neste mesmo formato organizado.<br>
          <strong>Lembrete de estudo:</strong> priorize a <strong>Lista 1 P2</strong> (foco principal da prova); nas Listas 2 e 3, foque nos pontos conceituais.
        </p>
        <button type="button" class="btn-study-sim" onclick="alternarAbaPrincipal('lista1_p2')">
          Ir para a Lista 1 P2 (Foco Principal)
        </button>
      </article>
    `;
    return;
  }

  const filtrados = EXERCICIOS_LISTA3_P2.filter(item =>
    estadoLista3P2.filtro === "todos" || item.grupo === estadoLista3P2.filtro
  );

  if (filtrados.length === 0) return;

  let idxAtivo = filtrados.findIndex(item => item.id === estadoLista3P2.selecionadoId);
  if (idxAtivo === -1) {
    idxAtivo = 0;
    estadoLista3P2.selecionadoId = filtrados[0].id;
  }
  const item = filtrados[idxAtivo];
  const itemAnterior = idxAtivo > 0 ? filtrados[idxAtivo - 1] : null;
  const itemProximo = idxAtivo < filtrados.length - 1 ? filtrados[idxAtivo + 1] : null;

  const sidebarItemsHTML = filtrados.map(it => {
    const isActive = it.id === item.id;
    const numFormatado = String(it.id).padStart(2, "0");
    return `
      <button type="button" class="study-sidebar-item ${isActive ? "active" : ""}" onclick="selecionarExercicioLista3P2(${it.id})" aria-current="${isActive ? "true" : "false"}">
        <span class="study-sidebar-num">${numFormatado}</span>
        <span class="study-sidebar-info">
          <span class="study-sidebar-name">${it.titulo}</span>
          <span class="study-sidebar-sub">${it.tag}</span>
        </span>
        <span class="study-sidebar-arrow">&rsaquo;</span>
      </button>
    `;
  }).join("");

  const mostrarPassos = !estadoLista3P2.ocultarPassos || estadoLista3P2.abertosIndividuais.has(item.id);
  const btnSimularHTML = item.simular
    ? `<button type="button" class="btn-study-sim" onclick="simularExercicioLista3P2(${item.id})">Simular no Osciloscópio</button>`
    : "";

  const memorialHTML = item.memorial
    ? `<div class="study-memorial-box">
        <div class="study-memorial-label">Memorial de Equações (Fórmulas Necessárias — Slides / Quadro)</div>
        ${item.memorial}
      </div>`
    : "";

  const cardHTML = `
    <article class="card study-ex-card" data-lista3-id="${item.id}">
      <div class="study-ex-header">
        <div class="study-ex-title-group">
          <span class="study-tag study-tag-${item.grupo || 'sala'}">${item.tag}</span>
          <h3 class="study-ex-title">${item.titulo}</h3>
        </div>
        <div class="study-ex-actions">
          ${btnSimularHTML}
          <button type="button" class="btn-study-step-toggle" onclick="togglePassoIndividualLista3P2(${item.id})">
            ${mostrarPassos ? "Ocultar Passo a Passo" : "Ver Passo a Passo"}
          </button>
        </div>
      </div>

      <div class="study-enunciado">${item.enunciado}</div>

      ${memorialHTML}

      <div class="study-resultado-box">
        <div class="study-resultado-label">Gabarito / Resultado Final</div>
        ${item.resultado}
      </div>

      <div class="study-passos-wrapper ${mostrarPassos ? "" : "oculto"}">
        <div class="study-passos-header">Resolução Passo a Passo</div>
        ${item.passos}
      </div>

      <div class="study-nav-footer">
        <button type="button" class="btn-study-nav" ${itemAnterior ? `onclick="selecionarExercicioLista3P2(${itemAnterior.id})"` : "disabled"}>
          &larr; Anterior
        </button>
        <span class="study-nav-counter">Item ${idxAtivo + 1} de ${filtrados.length}</span>
        <button type="button" class="btn-study-nav" ${itemProximo ? `onclick="selecionarExercicioLista3P2(${itemProximo.id})"` : "disabled"}>
          Próximo &rarr;
        </button>
      </div>
    </article>
  `;

  container.innerHTML = `
    <div class="card study-toolbar-card">
      <div class="study-toolbar-top">
        <div>
          <div class="card-title" style="margin-bottom: 4px;">Lista 3 P2 — Estudo Guiado</div>
          <div style="font-size: 0.86rem; color: var(--text-muted);">
            Exercícios e revisão conceitual complementar para a P2.
          </div>
        </div>
        <button type="button" class="btn-study-global ${estadoLista3P2.ocultarPassos ? "ativo" : ""}" onclick="togglePassosGlobalLista3P2()">
          ${estadoLista3P2.ocultarPassos ? "Mostrar Todo Passo a Passo" : "Ocultar Passo a Passo (Só Resultados)"}
        </button>
      </div>
    </div>

    <div class="study-workspace">
      <aside class="study-sidebar" aria-label="Itens da Lista 3 P2">
        <div class="study-sidebar-title">
          <span>Lista 3 P2</span>
          <span>${filtrados.length} ${filtrados.length === 1 ? "item" : "itens"}</span>
        </div>
        <div class="study-sidebar-list">
          ${sidebarItemsHTML}
        </div>
      </aside>

      <div class="study-main-pane">
        ${cardHTML}
      </div>
    </div>
  `;

  renderizarMathLista3(container);
}

export function selecionarExercicioLista3P2(id) {
  estadoLista3P2.selecionadoId = id;
  renderizarLista3P2();
}

export function togglePassosGlobalLista3P2() {
  estadoLista3P2.ocultarPassos = !estadoLista3P2.ocultarPassos;
  estadoLista3P2.abertosIndividuais.clear();
  renderizarLista3P2();
}

export function togglePassoIndividualLista3P2(id) {
  const estaVisivel = !estadoLista3P2.ocultarPassos || estadoLista3P2.abertosIndividuais.has(id);
  if (estadoLista3P2.ocultarPassos) {
    if (estaVisivel) estadoLista3P2.abertosIndividuais.delete(id);
    else estadoLista3P2.abertosIndividuais.add(id);
  } else {
    const card = document.querySelector(`.study-ex-card[data-lista3-id="${id}"]`);
    if (card) {
      const box = card.querySelector(".study-passos-wrapper");
      const btn = card.querySelector(".btn-study-step-toggle");
      if (box && btn) {
        const ocultou = box.classList.toggle("oculto");
        btn.textContent = ocultou ? "Ver Passo a Passo" : "Ocultar Passo a Passo";
      }
    }
    return;
  }
  renderizarLista3P2();
}

export function filtrarLista3P2(grupo) {
  estadoLista3P2.filtro = grupo;
  renderizarLista3P2();
}

export function obterConfigSimulacaoLista3P2(id) {
  const item = EXERCICIOS_LISTA3_P2.find(x => x.id === id);
  return item ? item.simular : null;
}
