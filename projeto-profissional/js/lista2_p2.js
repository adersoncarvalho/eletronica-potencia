// ============================================================================
// MÓDULO DE ESTUDO — LISTA 2 P2 (CONVERSOR FLYBACK — CC-CC ISOLADO)
// ============================================================================

import { SVGS_LISTA1_P2 } from './lista1_p2.js?v=3.2';

const EXERCICIOS_LISTA2_P2 = [
  {
    id: 1,
    grupo: "teoria",
    tag: "Conceitual — Flyback",
    titulo: "Fundamentação Teórica — Conversor Flyback (CC-CC Isolado em MCC)",
    enunciado: `
      <p>Síntese conceitual completa do <strong>Conversor Flyback</strong> (conversor CC-CC isolado, derivado do Buck-Boost — consolidado a partir das anotações de sala e da bibliografia de Eletrônica de Potência: Hart, Erickson e Barbi):</p>
      <ul class="study-items">
        <li><strong>1. Princípio físico e isolamento galvânico:</strong> por que o Flyback usa um transformador de alta frequência com <em>indutor acoplado</em> (e entreferro).</li>
        <li><strong>2. Etapas de operação (\\(t_{\\text{on}}\\) e \\(t_{\\text{off}}\\)):</strong> equações de tensão no primário \\(v_{L1}\\), ganho estático e deduções de \\(L\\) e \\(C\\).</li>
        <li><strong>3. Modos de condução (MCC vs MCD), esforços nos semicondutores e Snubber RCD:</strong> critérios de projeto e aplicações industriais.</li>
      </ul>
      ${SVGS_LISTA1_P2.flyback_circuito}
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Ganho Estático (MCC):</strong> \\(\\frac{V_o}{V_G} = \\frac{N_2}{N_1}\\cdot\\frac{D}{1-D}\\) &nbsp;|&nbsp; \\(\\frac{N_1}{N_2} = \\frac{V_G}{V_o}\\cdot\\frac{D}{1-D}\\)</div>
        <div><strong>Dimensionamento:</strong> \\(L = \\frac{V_G \\cdot D}{f_s \\cdot \\Delta i_L}\\) &nbsp;|&nbsp; \\(C = \\frac{I_o \\cdot D}{f_s \\cdot \\Delta V_o}\\) &nbsp;|&nbsp; \\(I_L = \\frac{I_G}{D}\\)</div>
        <div><strong>Esforços de Tensão:</strong> \\(V_{Q1,\\text{máx}} = V_G + \\frac{N_1}{N_2}V_o = \\frac{V_G}{1-D}\\) &nbsp;|&nbsp; \\(V_{D,\\text{máx}} = V_o + \\frac{N_2}{N_1}V_G = \\frac{V_o}{D}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">1. Origem Topológica e Isolamento Galvânico (Indutor Acoplado)</div>
        <div class="step-desc">
          <p>O conversor Flyback nasce diretamente do Buck-Boost quando trocamos o indutor simples por um transformador de alta frequência com indutor acoplado (enrolamentos \\(N_1\\) e \\(N_2\\) com pontos de polaridade invertidos). Na prática, um transformador ideal só repassa potência sem armazenar energia e um indutor comum não isola a entrada da saída; por isso o Flyback usa um núcleo de ferrite com entreferro, que funciona ao mesmo tempo como reservatório magnético (indutância magnetizante \\(L\\)) e barreira de isolamento galvânico.</p>
          <p>Por ser simples, barato e isolado, ele é o padrão em fontes chaveadas de baixa e média potência (10 W a 150 W), como carregadores de celular e notebook, drivers de LED e fontes auxiliares com uma ou várias saídas isoladas.</p>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">2. Etapas de Operação em MCC e Balanço Volt-Segundo</div>
        ${SVGS_LISTA1_P2.flyback_etapas}
        <div class="step-desc">
          <p>Na primeira etapa (\\(t_{\\text{on}} = D T_s\\)), a chave \\(Q_1\\) fecha e liga a fonte \\(V_G\\) diretamente no primário (\\(v_{L1} = V_G\\)). Como os enrolamentos têm polaridades invertidas, o diodo \\(D\\) fica reversamente polarizado e nada passa para o secundário nesse instante: a corrente magnetizante \\(i_L\\) cresce linearmente armazenando energia no núcleo enquanto o capacitor \\(C\\) sustenta a carga sozinho (\\(i_C = -I_o\\)).</p>
          <p>Na segunda etapa (\\(t_{\\text{off}} = (1 - D) T_s\\)), ao abrir \\(Q_1\\), o campo magnético tenta manter a corrente circulando e inverte a polaridade nos enrolamentos (efeito flyback). O diodo \\(D\\) entra em condução, a energia do núcleo é transferida para o capacitor e para a carga (\\(i_C = i_D - I_o\\)) e a tensão de saída aparece refletida no primário como \\(v_{L1} = -\\frac{N_1}{N_2}V_o\\). Como a tensão média no primário em um ciclo precisa ser zero (balanço volt-segundo), chegamos ao ganho estático:</p>
        </div>
        <div class="math-block">\\[ \\overline{v_{L1}} = \\frac{V_G \\cdot D T_s - \\frac{N_1}{N_2} V_o (1 - D) T_s}{T_s} = 0 \\implies \\frac{V_o}{V_G} = \\frac{N_2}{N_1} \\cdot \\frac{D}{1 - D} \\]</div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Dedução das Equações de Indutância (L), Capacitância (C) e Formas de Onda</div>
        <div class="step-desc"><p>As equações de dimensionamento de \\(L\\) e \\(C\\) saem direto da primeira etapa (\\(dt = D T_s\\)), onde o primário recebe \\(V_G\\) e o capacitor descarrega com corrente constante \\(I_o\\):</p></div>
        <div class="math-block">\\[ V_G = L\\frac{\\Delta i_L}{D T_s} \\implies L = \\frac{V_G \\cdot D \\cdot T_s}{\\Delta i_L} = \\frac{V_G \\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="math-block">\\[ I_o = C\\frac{\\Delta V_o}{D T_s} \\implies C = \\frac{I_o \\cdot D \\cdot T_s}{\\Delta V_o} = \\frac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} \\]</div>
        <div class="step-desc">
          <p>Pela lógica física das duas etapas em MCC, \\(v_{L1}\\) alterna entre dois degraus (\\(+V_G\\) em \\(t_{\\text{on}}\\) e \\(-\\frac{N_1}{N_2}V_o\\) em \\(t_{\\text{off}}\\)), o que faz \\(i_L\\) subir e descer em formato triangular sempre acima de zero. A chave \\(Q_1\\) conduz essa corrente apenas em \\(t_{\\text{on}}\\) e o diodo \\(D\\) conduz a corrente refletida \\(\\frac{N_1}{N_2}i_L\\) apenas em \\(t_{\\text{off}}\\). No capacitor, \\(i_C = -I_o\\) constante em \\(t_{\\text{on}}\\) faz \\(v_C\\) cair em linha reta, enquanto \\(i_C = i_D - I_o\\) decrescente em \\(t_{\\text{off}}\\) faz \\(v_C\\) recarregar em parábola.</p>
        </div>
        ${SVGS_LISTA1_P2.flyback_formas_onda}
      </div>

      <div class="step-box">
        <div class="step-title">4. MCC vs MCD, Esforços nos Semicondutores e Snubber RCD</div>
        <div class="step-desc">
          <p>O Flyback trabalha em MCC quando \\(L \\ge L_{\\text{crít}} = (N_1/N_2)^2 (1-D)^2 R / (2 f_s)\\), o que reduz picos de corrente e perdas (bom para potências maiores), mas torna a malha de controle mais difícil por causa de um zero no semiplano direito. Em MCD, o núcleo descarrega completamente antes do fim do ciclo, facilitando o controle e diminuindo o transformador, porém aumentando os picos de corrente nos semicondutores.</p>
          <p>Nos esforços de tensão, quando \\(Q_1\\) abre ela precisa suportar a fonte somada à tensão refletida do secundário (\\(V_{Q1,\\text{máx}} = V_G + (N_1/N_2)V_o = V_G/(1-D)\\)), e quando \\(Q_1\\) fecha o diodo bloqueia a saída somada à entrada refletida (\\(V_{D,\\text{máx}} = V_o + (N_2/N_1)V_G = V_o/D\\)). Na prática, parte do fluxo não acopla entre primário e secundário (indutância de dispersão \\(L_{lk}\\)), gerando um pico de sobretensão ao abrir \\(Q_1\\); por isso coloca-se um snubber RCD em paralelo com o primário para absorver essa energia e proteger o MOSFET.</p>
        </div>
      </div>
    `
  },
  {
    id: 2,
    grupo: "projeto",
    tag: "Exercício 1 — Lista 2 (Flyback)",
    titulo: "Exercício — Projeto de Conversor Flyback em MCC (80 V → 12 V)",
    enunciado: `
      <p>Para o <strong>conversor Flyback</strong> em regime permanente (MCC), calcule a <strong>potência</strong>, a <strong>relação \\(N_1/N_2\\)</strong>, a <strong>indutância \\(L\\)</strong> e a <strong>capacitância \\(C\\)</strong>.</p>
      <p><strong>Dados:</strong> \\(V_G = 80\\text{ V}\\), \\(V_o = 12\\text{ V}\\), \\(R = 2\\,\\Omega\\), \\(D = 0{,}43\\), \\(f_s = 200\\text{ kHz}\\), \\(\\Delta V_C = 0{,}5\\%\\text{ de }V_o\\) e \\(\\Delta i_L = 10\\%\\text{ de }I_L\\).</p>
    `,
    simular: { categoria: "conversores_cc_cc_isolados", topologia: "flyback_mcc", vg: 80, vo: 12, r: 2, d: 0.43, fs: 200, dil: 10, dvo: 0.5 },
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Corrente e potência na carga</span>\\( I_o = \\dfrac{V_o}{R} \\qquad P_o = V_o \\cdot I_o \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Relação de espiras (Flyback MCC)</span>\\( \\dfrac{V_o}{V_G} = \\dfrac{N_2}{N_1}\\cdot\\dfrac{D}{1-D} \\;\\Rightarrow\\; \\dfrac{N_1}{N_2} = \\dfrac{V_G}{V_o}\\cdot\\dfrac{D}{1-D} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Correntes da fonte e magnetizante</span>\\( I_G = \\dfrac{P_o}{V_G} \\qquad I_L = \\dfrac{I_G}{D} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Indutância magnetizante \\(L\\)</span>\\( \\Delta i_L = (\\%\\Delta i_L)\\cdot I_L \\qquad L = \\dfrac{V_G \\cdot D}{f_s \\cdot \\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Capacitância de saída \\(C\\)</span>\\( \\Delta V_C = (\\%\\Delta V_C)\\cdot V_o \\qquad C = \\dfrac{I_o \\cdot D}{f_s \\cdot \\Delta V_C} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Verificação MCC e esforços</span>\\( L_{\\text{crít}} = \\left(\\dfrac{N_1}{N_2}\\right)^2 \\dfrac{(1-D)^2 R}{2 f_s} \\quad V_{Q1,\\text{máx}} = \\dfrac{V_G}{1-D} \\quad V_{D,\\text{máx}} = \\dfrac{V_o}{D} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Potência e Correntes:</strong> \\(I_o = 6\\text{ A}\\) | <strong>\\(P_o = 72\\text{ W}\\)</strong> | \\(I_G = 0{,}90\\text{ A}\\) | \\(I_L = 2{,}093\\text{ A}\\)</div>
        <div><strong>Relação de Espiras:</strong> <strong>\\(N_1 / N_2 = 5{,}03\\)</strong> (\\(5{,}0292\\))</div>
        <div><strong>Elementos Armazenadores:</strong> <strong>\\(L = 821{,}78\\,\\mu\\text{H}\\)</strong> (\\(\\approx 0{,}822\\text{ mH}\\)) | <strong>\\(C = 215\\,\\mu\\text{F}\\)</strong></div>
        <div><strong>Verificação e Esforços:</strong> \\(L_{\\text{crít}} = 41{,}09\\,\\mu\\text{H}\\) (MCC) | \\(V_{Q1,\\text{máx}} = 140{,}35\\text{ V}\\) | \\(V_{D,\\text{máx}} = 27{,}91\\text{ V}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">1. Corrente de Saída Io e Potência Po</div>
        ${SVGS_LISTA1_P2.flyback_circuito}
        <div class="math-block">\\[ I_o = \\frac{V_o}{R} = \\frac{12}{2} = 6{,}00\\text{ A} \\qquad P_o = V_o \\cdot I_o = 12 \\cdot 6 = 72\\text{ W} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">2. Relação de Espiras (N1 / N2)</div>
        <div class="step-desc">A partir do ganho estático do Flyback em MCC (\\(\\frac{V_o}{V_G} = \\frac{N_2}{N_1}\\cdot\\frac{D}{1-D}\\)):</div>
        <div class="math-block">\\[ \\frac{N_1}{N_2} = \\frac{V_G}{V_o} \\cdot \\frac{D}{1 - D} = \\frac{80}{12} \\cdot \\frac{0{,}43}{1 - 0{,}43} = \\frac{80}{12} \\cdot \\frac{0{,}43}{0{,}57} = 5{,}0292 \\approx 5{,}03 \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">3. Correntes Médias (IG, IL), Ondulação ΔiL e Indutância L</div>
        <div class="step-desc">Considerando conversor ideal (\\(P_{\\text{in}} = P_o = 72\\text{ W}\\)) e sabendo que \\(I_G = D \\cdot I_L\\):</div>
        <div class="math-block">\\[ I_G = \\frac{P_o}{V_G} = \\frac{72}{80} = 0{,}90\\text{ A} \\qquad I_L = \\frac{I_G}{D} = \\frac{0{,}90}{0{,}43} = 2{,}0930\\text{ A} \\]</div>
        <div class="math-block">\\[ \\Delta i_L = 0{,}10 \\cdot I_L = 0{,}10 \\cdot 2{,}0930 = 0{,}2093\\text{ A} \\]</div>
        <div class="math-block">\\[ L = \\frac{V_G \\cdot D}{f_s \\cdot \\Delta i_L} = \\frac{80 \\cdot 0{,}43}{200\\,000 \\cdot 0{,}2093} = \\frac{34{,}4}{41\\,860{,}47} = 821{,}78\\,\\mu\\text{H}\\quad (\\approx 0{,}822\\text{ mH}) \\]</div>
        <div class="step-desc">Verificação de MCC: \\(L_{\\text{crít}} = \\left(\\frac{N_1}{N_2}\\right)^2 \\frac{(1-D)^2 R}{2 f_s} = 41{,}09\\,\\mu\\text{H}\\). Como \\(L \\gg L_{\\text{crít}}\\), confirma-se operação em <strong>MCC</strong>.</div>
      </div>
      <div class="step-box">
        <div class="step-title">4. Ondulação de Tensão ΔVC e Capacitância C</div>
        <div class="math-block">\\[ \\Delta V_C = \\Delta V_o = 0{,}005 \\cdot V_o = 0{,}005 \\cdot 12 = 0{,}06\\text{ V} = 60\\text{ mV} \\]</div>
        <div class="math-block">\\[ C = \\frac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} = \\frac{6 \\cdot 0{,}43}{200\\,000 \\cdot 0{,}06} = \\frac{2{,}58}{12\\,000} = 215\\,\\mu\\text{F} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">5. Esforços de Tensão nos Semicondutores (Complemento Teórico)</div>
        <div class="math-block">\\[ V_{Q1,\\text{máx}} = V_G + \\frac{N_1}{N_2}V_o = \\frac{V_G}{1-D} = \\frac{80}{0{,}57} = 140{,}35\\text{ V} \\qquad V_{D,\\text{máx}} = V_o + \\frac{N_2}{N_1}V_G = \\frac{V_o}{D} = \\frac{12}{0{,}43} = 27{,}91\\text{ V} \\]</div>
      </div>
    `
  }
];

let estadoLista2P2 = {
  ocultarPassos: false,
  filtro: "todos",
  selecionadoId: 1,
  abertosIndividuais: new Set()
};

function renderizarMathLista2(el) {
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

export function renderizarLista2P2() {
  const container = document.getElementById("secao-lista2-p2");
  if (!container) return;

  const filtrados = EXERCICIOS_LISTA2_P2.filter(item =>
    estadoLista2P2.filtro === "todos" || item.grupo === estadoLista2P2.filtro
  );

  if (filtrados.length === 0) return;

  let idxAtivo = filtrados.findIndex(item => item.id === estadoLista2P2.selecionadoId);
  if (idxAtivo === -1) {
    idxAtivo = 0;
    estadoLista2P2.selecionadoId = filtrados[0].id;
  }
  const item = filtrados[idxAtivo];
  const itemAnterior = idxAtivo > 0 ? filtrados[idxAtivo - 1] : null;
  const itemProximo = idxAtivo < filtrados.length - 1 ? filtrados[idxAtivo + 1] : null;

  const sidebarItemsHTML = filtrados.map(it => {
    const isActive = it.id === item.id;
    const numFormatado = String(it.id).padStart(2, "0");
    return `
      <button type="button" class="study-sidebar-item ${isActive ? "active" : ""}" onclick="selecionarExercicioLista2P2(${it.id})" aria-current="${isActive ? "true" : "false"}">
        <span class="study-sidebar-num">${numFormatado}</span>
        <span class="study-sidebar-info">
          <span class="study-sidebar-name">${it.titulo}</span>
          <span class="study-sidebar-sub">${it.tag}</span>
        </span>
        <span class="study-sidebar-arrow">&rsaquo;</span>
      </button>
    `;
  }).join("");

  const mostrarPassos = !estadoLista2P2.ocultarPassos || estadoLista2P2.abertosIndividuais.has(item.id);
  const btnSimularHTML = item.simular
    ? `<button type="button" class="btn-study-sim" onclick="simularExercicioLista2P2(${item.id})">Simular no Osciloscópio</button>`
    : "";

  const memorialHTML = item.memorial
    ? `<div class="study-memorial-box">
        <div class="study-memorial-label">Memorial de Equações (Fórmulas Necessárias — Quadro / Slides)</div>
        ${item.memorial}
      </div>`
    : "";

  const cardHTML = `
    <article class="card study-ex-card" data-lista2-id="${item.id}">
      <div class="study-ex-header">
        <div class="study-ex-title-group">
          <span class="study-tag study-tag-flyback">${item.tag}</span>
          <h3 class="study-ex-title">${item.titulo}</h3>
        </div>
        <div class="study-ex-actions">
          ${btnSimularHTML}
          <button type="button" class="btn-study-step-toggle" onclick="togglePassoIndividualLista2P2(${item.id})">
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
        <button type="button" class="btn-study-nav" ${itemAnterior ? `onclick="selecionarExercicioLista2P2(${itemAnterior.id})"` : "disabled"}>
          &larr; Anterior
        </button>
        <span class="study-nav-counter">Item ${idxAtivo + 1} de ${filtrados.length}</span>
        <button type="button" class="btn-study-nav" ${itemProximo ? `onclick="selecionarExercicioLista2P2(${itemProximo.id})"` : "disabled"}>
          Próximo &rarr;
        </button>
      </div>
    </article>
  `;

  container.innerHTML = `
    <div class="card study-toolbar-card">
      <div class="study-toolbar-top">
        <div>
          <div class="card-title" style="margin-bottom: 4px;">Lista 2 P2 — Conversor Flyback (CC-CC Isolado)</div>
          <div style="font-size: 0.86rem; color: var(--text-muted);">
            Fundamentação teórica + exercício de projeto em MCC. <strong>Dica P2:</strong> o foco principal da prova está na <strong>Lista 1 P2</strong>; da Lista 2, priorize os aspectos conceituais.
          </div>
        </div>
        <button type="button" class="btn-study-global ${estadoLista2P2.ocultarPassos ? "ativo" : ""}" onclick="togglePassosGlobalLista2P2()">
          ${estadoLista2P2.ocultarPassos ? "Mostrar Todo Passo a Passo" : "Ocultar Passo a Passo (Só Resultados)"}
        </button>
      </div>

      <div class="study-filter-bar">
        <button type="button" class="btn-ch-filter ${estadoLista2P2.filtro === "todos" ? "active" : ""}" onclick="filtrarLista2P2('todos')">Todos (2)</button>
        <button type="button" class="btn-ch-filter ${estadoLista2P2.filtro === "teoria" ? "active" : ""}" onclick="filtrarLista2P2('teoria')">Teoria / Conceitual (1)</button>
        <button type="button" class="btn-ch-filter ${estadoLista2P2.filtro === "projeto" ? "active" : ""}" onclick="filtrarLista2P2('projeto')">Projeto / Cálculo (1)</button>
      </div>
    </div>

    <div class="study-workspace">
      <aside class="study-sidebar" aria-label="Itens da Lista 2 P2">
        <div class="study-sidebar-title">
          <span>Lista 2 P2 (${filtrados.length})</span>
          <button type="button" class="btn-sidebar-toggle" onclick="toggleStudySidebar('secao-lista2-p2')" title="Ocultar lista lateral">&#8942; Ocultar</button>
        </div>
        <div class="study-sidebar-list">
          ${sidebarItemsHTML}
        </div>
      </aside>

      <div class="study-main-pane">
        <div class="study-reopen-bar">
          <button type="button" class="btn-sidebar-reopen" onclick="toggleStudySidebar('secao-lista2-p2')" title="Exibir lista de itens">&#8942; Exibir Lista 2 P2</button>
        </div>
        ${cardHTML}
      </div>
    </div>
  `;

  renderizarMathLista2(container);
}

export function selecionarExercicioLista2P2(id) {
  estadoLista2P2.selecionadoId = id;
  renderizarLista2P2();
}

export function togglePassosGlobalLista2P2() {
  estadoLista2P2.ocultarPassos = !estadoLista2P2.ocultarPassos;
  estadoLista2P2.abertosIndividuais.clear();
  renderizarLista2P2();
}

export function togglePassoIndividualLista2P2(id) {
  const estaVisivel = !estadoLista2P2.ocultarPassos || estadoLista2P2.abertosIndividuais.has(id);
  if (estadoLista2P2.ocultarPassos) {
    if (estaVisivel) estadoLista2P2.abertosIndividuais.delete(id);
    else estadoLista2P2.abertosIndividuais.add(id);
  } else {
    const card = document.querySelector(`.study-ex-card[data-lista2-id="${id}"]`);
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
  renderizarLista2P2();
}

export function filtrarLista2P2(grupo) {
  estadoLista2P2.filtro = grupo;
  renderizarLista2P2();
}

export function obterConfigSimulacaoLista2P2(id) {
  const item = EXERCICIOS_LISTA2_P2.find(x => x.id === id);
  return item ? item.simular : null;
}
