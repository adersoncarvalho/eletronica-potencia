// ============================================================================
// MÓDULO DE ESTUDO — AULAS EM SALA (QUADRO E CADERNO)
// ============================================================================

import { SVGS_LISTA1_P2 } from './lista1_p2.js?v=4.4';

const ITENS_AULAS_SALA = [
  {
    id: 1,
    grupo: "buckboost",
    tag: "Quadro — Teoria Buck-Boost",
    titulo: "Quadro da Aula — Análise do Conversor Buck-Boost (Exemplos com Vg = 12 V)",
    enunciado: `
      <p>Desenvolvimento realizado no quadro em sala para o <strong>Conversor Buck-Boost ideal em MCC</strong>:</p>
      <ul class="study-items">
        <li><strong>a)</strong> Equações de malha (LTK) para \\(t_{\\text{on}}\\) (\\(Q\\) fechada, \\(D\\) aberto) e \\(t_{\\text{off}}\\) (\\(Q\\) aberta, \\(D\\) fechado).</li>
        <li><strong>b)</strong> Balanço volt-segundo no indutor (\\(\\bar{V}_L = 0\\)) e dedução do ganho estático \\(V_o / V_G\\).</li>
        <li><strong>c)</strong> Valores de \\(V_o\\) para \\(V_G = 12\\text{ V}\\) com \\(D = 0{,}25\\), \\(D = 0{,}50\\) e \\(D = 0{,}75\\).</li>
        <li><strong>d)</strong> Equação de dimensionamento do indutor \\(L\\) a partir de \\(V_L = L\\,\\frac{di_L}{dt}\\).</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a, b)</strong> \\(t_{\\text{on}}: V_L = V_G\\) | \\(t_{\\text{off}}: V_L = -V_o\\) (ou \\(V_G D + V_o(1-D) = 0\\)) \\(\\Rightarrow\\) <strong>\\(V_o = -V_G\\,\\frac{D}{1-D}\\)</strong></div>
        <div><strong>c)</strong> Para \\(V_G = 12\\text{ V}\\): \\(D=0{,}25 \\to V_o = -4\\text{ V}\\) | \\(D=0{,}5 \\to V_o = -12\\text{ V}\\) | \\(D=0{,}75 \\to V_o = -36\\text{ V}\\)</div>
        <div><strong>d)</strong> <strong>\\(L = \\frac{V_G \\cdot D \\cdot T_s}{\\Delta i_L} = \\frac{V_G \\cdot D}{f \\cdot \\Delta i_L}\\)</strong></div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">a) Etapas de Operação (ton e toff)</div>
        ${SVGS_LISTA1_P2.buckboost_etapas}
        <div class="step-desc">
          <p>• <strong>Durante \\(t_{\\text{on}} = D T_s\\)</strong> (chave \\(Q\\) fechada com \\(V_Q = 0\\), diodo bloqueado):</p>
        </div>
        <div class="math-block">\\[ -V_G + V_Q + V_L = 0 \\implies V_L = V_G \\]</div>
        <div class="step-desc">
          <p>• <strong>Durante \\(t_{\\text{off}} = (1 - D) T_s\\)</strong> (chave \\(Q\\) aberta, diodo em condução com \\(V_D = 0\\)):</p>
        </div>
        <div class="math-block">\\[ -V_L - V_D - V_o = 0 \\implies V_L = -V_o\\quad (\\text{com } V_o \\text{ invertida: } V_L = V_o < 0) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">b) Balanço Volt-Segundo e Ganho Estático</div>
        <div class="step-desc">Em regime permanente, a tensão média no indutor é nula (\\(\\bar{V}_L = 0\\)):</div>
        <div class="math-block">\\[ \\frac{V_G \\cdot D T_s + V_o \\cdot (1 - D) T_s}{T_s} = 0 \\implies V_G D + V_o (1 - D) = 0 \\]</div>
        <div class="math-block">\\[ \\frac{V_o}{V_G} = \\frac{-D}{1 - D} \\implies V_o = -V_G \\cdot \\frac{D}{1 - D} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">c) Exemplos do Quadro para Vg = 12 V</div>
        <div class="math-block">\\[ D = 0{,}25 \\implies V_o = -12 \\cdot \\frac{0{,}25}{0{,}75} = -4\\text{ V}\\quad (\\text{Abaixador}) \\]</div>
        <div class="math-block">\\[ D = 0{,}50 \\implies V_o = -12 \\cdot \\frac{0{,}50}{0{,}50} = -12\\text{ V}\\quad (\\text{Ganho unitário invertido}) \\]</div>
        <div class="math-block">\\[ D = 0{,}75 \\implies V_o = -12 \\cdot \\frac{0{,}75}{0{,}25} = -36\\text{ V}\\quad (\\text{Elevador}) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">d) Equação do Indutor</div>
        <div class="step-desc">Aplicando \\(V_L = L\\,\\frac{di_L}{dt}\\) na etapa \\(t_{\\text{on}}\\) (\\(dt = D T_s\\), \\(di_L = \\Delta i_L\\), \\(V_L = V_G\\)):</div>
        <div class="math-block">\\[ V_G = L \\cdot \\frac{\\Delta i_L}{D T_s} \\implies L = \\frac{V_G \\cdot D T_s}{\\Delta i_L} = \\frac{V_G \\cdot D}{f \\cdot \\Delta i_L} \\]</div>
      </div>
    `
  },
  {
    id: 2,
    grupo: "buckboost",
    tag: "Quadro — Projeto Buck-Boost",
    titulo: "Exercício de Sala — Projeto de Conversor Buck-Boost (12 V → 40 V, 20 W)",
    simular: { topologia: "buck_boost_mcc", vg: 12, vo: 40, po: 20, fs: 20, dil: 10, dvo: 0.5 },
    enunciado: `
      <p>Projete um conversor Buck-Boost com os seguintes requisitos passados no quadro:</p>
      <ul class="study-items">
        <li>Tensão de entrada: \\(V_G = 12\\text{ V}\\)</li>
        <li>Tensão de saída: \\(|V_o| = 40\\text{ V}\\) (saída invertida: \\(-40\\text{ V}\\))</li>
        <li>Potência de saída: \\(P = 20\\text{ W}\\)</li>
        <li>Frequência de comutação: \\(f = 20\\text{ kHz}\\)</li>
        <li>Ondulações: \\(\\Delta i_L = 10\\%\\,I_L\\) e \\(\\Delta v_C = 0{,}5\\%\\,V_o\\)</li>
      </ul>
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Razão cíclica (Buck-Boost MCC)</span>\\( \\dfrac{|V_o|}{V_G} = \\dfrac{D}{1 - D} \\;\\Rightarrow\\; D = \\dfrac{|V_o|}{V_G + |V_o|} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente e resistência de carga</span>\\( I_o = \\dfrac{P}{|V_o|} \\qquad R = \\dfrac{|V_o|}{I_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Correntes da fonte e do indutor</span>\\( I_G = \\dfrac{P}{V_G} \\qquad I_L = I_G + I_o \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulação de corrente e indutância \\(L\\)</span>\\( \\Delta i_L = (\\%\\Delta i_L)\\cdot I_L \\qquad L = \\dfrac{V_G \\cdot D}{f \\cdot \\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulação de tensão e capacitância \\(C\\)</span>\\( \\Delta v_C = (\\%\\Delta v_C)\\cdot |V_o| \\qquad C = \\dfrac{I_o \\cdot D}{f \\cdot \\Delta v_C} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Razão cíclica e Carga:</strong> \\(D = 0{,}7692\\) <span style="color:var(--text-muted);">(quadro: 0,76)</span> | \\(I_o = 0{,}50\\text{ A}\\) | \\(R = 80\\,\\Omega\\)</div>
        <div><strong>Correntes:</strong> \\(I_G = 1{,}667\\text{ A}\\) | \\(I_L = 2{,}167\\text{ A}\\) <span style="color:var(--text-muted);">(quadro: 2,16 A)</span> | \\(\\Delta i_L = 0{,}2167\\text{ A}\\) <span style="color:var(--text-muted);">(quadro: 0,216 A)</span></div>
        <div><strong>Filtro LC:</strong> \\(L = 2{,}13\\text{ mH}\\) <span style="color:var(--text-muted);">(quadro: 2,2 mH)</span> | \\(C = 96{,}15\\,\\mu\\text{F}\\) <span style="color:var(--text-muted);">(quadro: 95 μF com D = 0,76)</span></div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">1. Circuito e Razão Cíclica D</div>
        ${SVGS_LISTA1_P2.buckboost_circuito}
        <div class="math-block">\\[ \\frac{|V_o|}{V_G} = \\frac{D}{1 - D} \\implies D = \\frac{|V_o|}{V_G + |V_o|} = \\frac{40}{12 + 40} = \\frac{40}{52} \\approx 0{,}7692\\quad (76{,}92\\%) \\]</div>
        <div class="step-desc">No quadro foi utilizado o valor truncado \\(D = 0{,}76\\). Como \\(D > 0{,}5\\), o conversor opera como <strong>elevador</strong> com inversão de polaridade.</div>
      </div>
      <div class="step-box">
        <div class="step-title">2. Correntes Io, IG, IL e Resistência de Carga R</div>
        <div class="math-block">\\[ I_o = \\frac{P}{|V_o|} = \\frac{20}{40} = 0{,}50\\text{ A} \\qquad R = \\frac{|V_o|}{I_o} = \\frac{40}{0{,}50} = 80\\,\\Omega \\]</div>
        <div class="math-block">\\[ I_G = \\frac{P}{V_G} = \\frac{20}{12} = 1{,}667\\text{ A} \\qquad I_L = I_G + I_o = 1{,}667 + 0{,}50 = 2{,}167\\text{ A}\\quad (\\text{quadro: } 2{,}16\\text{ A}) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">3. Ondulação de Corrente e Indutância L</div>
        <div class="math-block">\\[ \\Delta i_L = 0{,}10 \\cdot I_L = 0{,}10 \\cdot 2{,}167 = 0{,}2167\\text{ A}\\quad (\\text{quadro: } 0{,}216\\text{ A}) \\]</div>
        <div class="math-block">\\[ L = \\frac{V_G \\cdot D}{f \\cdot \\Delta i_L} = \\frac{12 \\cdot 0{,}7692}{20\\,000 \\cdot 0{,}2167} = 2{,}13\\text{ mH}\\quad (\\text{valor adotado no quadro: } 2{,}2\\text{ mH}) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">4. Ondulação de Tensão e Capacitância C</div>
        <div class="step-desc">Ondulação de tensão permitida: \\(\\Delta v_C = 0{,}5\\% \\cdot 40 = 0{,}005 \\cdot 40 = 0{,}20\\text{ V}\\).</div>
        <div class="math-block">\\[ C = \\frac{I_o \\cdot D}{f \\cdot \\Delta v_C} = \\frac{0{,}50 \\cdot 0{,}7692}{20\\,000 \\cdot 0{,}20} = 96{,}15\\,\\mu\\text{F} \\]</div>
        <div class="step-desc">Substituindo \\(D = 0{,}76\\) como no quadro: \\(C = \\frac{0{,}50 \\cdot 0{,}76}{20\\,000 \\cdot 0{,}20} = 95{,}0\\,\\mu\\text{F}\\).</div>
      </div>
    `
  },
  {
    id: 3,
    grupo: "buck",
    tag: "Caderno — Roteiro Buck",
    titulo: "Roteiro Buck (Ex. 10 do Caderno) — Projeto de Conversor Buck (12 V → 5 V, 15 W)",
    simular: { topologia: "buck_mcc", vg: 12, vo: 5, po: 15, fs: 70, dil: 25, dvo: 1 },
    enunciado: `
      <p>Projete um conversor Buck com os seguintes requisitos (Roteiro Buck — Ex. 10):</p>
      <ul class="study-items">
        <li>Tensão de entrada: \\(V_g = 12\\text{ V}\\) | Tensão de saída: \\(V_o = 5\\text{ V}\\)</li>
        <li>Potência nominal: \\(P_o = 15\\text{ W}\\) | Frequência de comutação: \\(f_s = 70\\text{ kHz}\\)</li>
        <li>Ondulação de corrente no indutor: \\(\\Delta i_L = 25\\%\\,I_o\\)</li>
        <li>Ondulação de tensão de saída: \\(\\Delta V_o = 1\\%\\,V_o\\)</li>
      </ul>
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Corrente, resistência e razão cíclica</span>\\( I_o = \\dfrac{P_o}{V_o} \\qquad R = \\dfrac{V_o}{I_o} \\qquad D = \\dfrac{V_o}{V_g} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulações especificadas</span>\\( \\Delta i_L = (\\%\\Delta i_L)\\cdot I_o \\qquad \\Delta V_o = (\\%\\Delta V_o)\\cdot V_o \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Limites de corrente no indutor</span>\\( I_{L,\\text{máx}} = I_o + \\dfrac{\\Delta i_L}{2} \\qquad I_{L,\\text{mín}} = I_o - \\dfrac{\\Delta i_L}{2} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Indutância \\(L\\)</span>\\( L = \\dfrac{(V_g - V_o)\\cdot D}{f_s \\cdot \\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Capacitância \\(C\\)</span>\\( C = \\dfrac{\\Delta i_L}{8 \\cdot f_s \\cdot \\Delta V_o} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Carga e D:</strong> \\(I_o = 3{,}00\\text{ A}\\) | \\(R = 1{,}667\\,\\Omega\\) | \\(D = 0{,}4167\\;(41{,}7\\%)\\)</div>
        <div><strong>Corrente no Indutor:</strong> \\(\\Delta i_L = 0{,}750\\text{ A}\\) | \\(I_{L,\\text{máx}} = 3{,}375\\text{ A}\\) | \\(I_{L,\\text{mín}} = 2{,}625\\text{ A}\\)</div>
        <div><strong>Filtro LC:</strong> \\(\\Delta V_o = 50\\text{ mV}\\) | \\(L = 55{,}56\\,\\mu\\text{H}\\;(\\approx 55{,}6\\,\\mu\\text{H})\\) | \\(C = 26{,}79\\,\\mu\\text{F}\\;(\\approx 26{,}8\\,\\mu\\text{F})\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">1. Corrente de Saída Io, Resistência R e Razão Cíclica D</div>
        ${SVGS_LISTA1_P2.buck_circuito}
        <div class="math-block">\\[ I_o = \\frac{P_o}{V_o} = \\frac{15}{5} = 3{,}00\\text{ A} \\qquad R = \\frac{V_o}{I_o} = \\frac{5}{3} = 1{,}667\\,\\Omega \\]</div>
        <div class="math-block">\\[ D = \\frac{V_o}{V_g} = \\frac{5}{12} = 0{,}4167 \\approx 0{,}417\\quad (41{,}7\\%) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">2. Ondulações (ΔiL e ΔVo) e Limites de Corrente no Indutor</div>
        <div class="math-block">\\[ \\Delta i_L = 0{,}25 \\cdot I_o = 0{,}25 \\cdot 3 = 0{,}750\\text{ A} \\qquad \\Delta V_o = 0{,}01 \\cdot V_o = 0{,}01 \\cdot 5 = 0{,}05\\text{ V} = 50\\text{ mV} \\]</div>
        <div class="math-block">\\[ I_{L,\\text{máx}} = I_o + \\frac{\\Delta i_L}{2} = 3 + \\frac{0{,}750}{2} = 3 + 0{,}375 = 3{,}375\\text{ A} \\]</div>
        <div class="math-block">\\[ I_{L,\\text{mín}} = I_o - \\frac{\\Delta i_L}{2} = 3 - \\frac{0{,}750}{2} = 3 - 0{,}375 = 2{,}625\\text{ A} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">3. Dimensionamento do Indutor L e do Capacitor C</div>
        <div class="math-block">\\[ L = \\frac{(V_g - V_o)\\cdot D}{f_s \\cdot \\Delta i_L} = \\frac{(12 - 5)\\cdot 0{,}4167}{70\\,000 \\cdot 0{,}750} = \\frac{2{,}9167}{52\\,500} = 55{,}56\\,\\mu\\text{H}\\quad (\\text{com } D=0{,}417: 55{,}60\\,\\mu\\text{H}) \\]</div>
        <div class="math-block">\\[ C = \\frac{\\Delta i_L}{8 \\cdot f_s \\cdot \\Delta V_o} = \\frac{0{,}750}{8 \\cdot 70\\,000 \\cdot 0{,}05} = \\frac{0{,}750}{28\\,000} = 26{,}79\\,\\mu\\text{F} \\approx 26{,}8\\,\\mu\\text{F} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Correções em Relação à Anotação do Caderno</div>
        <div class="step-desc">
          <p>• <strong>\\(I_{L,\\text{máx}}\\) e \\(I_{L,\\text{mín}}\\):</strong> com \\(I_o = 3\\text{ A}\\) e \\(\\Delta i_L / 2 = 0{,}375\\text{ A}\\), os valores corretos são <strong>3,375 A</strong> e <strong>2,625 A</strong> (no caderno constava 3,5 A e 2,5 A).</p>
          <p>• <strong>Unidade do Indutor \\(L\\):</strong> a unidade correta é <strong>\\(\\mu\\text{H}\\)</strong> (\\(55{,}6\\,\\mu\\text{H}\\)), e não \\(\\mu\\text{F}\\).</p>
          <p>• <strong>Denominador de \\(C\\):</strong> usa-se \\(\\Delta V_o = 0{,}05\\text{ V}\\) (e não 12 V). O resultado numérico anotado (<strong>26,8 μF</strong>) está correto.</p>
        </div>
      </div>
    `
  }
];

let estadoAulasSala = {
  ocultarPassos: false,
  filtro: "todos",
  selecionadoId: 1,
  abertosIndividuais: new Set()
};

function renderizarMathAulas(el) {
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

export function renderizarAulasSala() {
  const container = document.getElementById("secao-aulas-sala");
  if (!container) return;

  const filtrados = ITENS_AULAS_SALA.filter(item =>
    estadoAulasSala.filtro === "todos" || item.grupo === estadoAulasSala.filtro
  );

  if (filtrados.length === 0) return;

  let idxAtivo = filtrados.findIndex(item => item.id === estadoAulasSala.selecionadoId);
  if (idxAtivo === -1) {
    idxAtivo = 0;
    estadoAulasSala.selecionadoId = filtrados[0].id;
  }
  const item = filtrados[idxAtivo];
  const itemAnterior = idxAtivo > 0 ? filtrados[idxAtivo - 1] : null;
  const itemProximo = idxAtivo < filtrados.length - 1 ? filtrados[idxAtivo + 1] : null;

  const sidebarItemsHTML = filtrados.map(it => {
    const isActive = it.id === item.id;
    const numFormatado = String(it.id).padStart(2, "0");
    return `
      <button type="button" class="study-sidebar-item ${isActive ? "active" : ""}" onclick="selecionarItemAulasSala(${it.id})" aria-current="${isActive ? "true" : "false"}">
        <span class="study-sidebar-num">${numFormatado}</span>
        <span class="study-sidebar-info">
          <span class="study-sidebar-name">${it.titulo}</span>
          <span class="study-sidebar-sub">${it.tag}</span>
        </span>
        <span class="study-sidebar-arrow">&rsaquo;</span>
      </button>
    `;
  }).join("");

  const mostrarPassos = !estadoAulasSala.ocultarPassos || estadoAulasSala.abertosIndividuais.has(item.id);
  const btnSimularHTML = item.simular
    ? `<button type="button" class="btn-study-sim" onclick="simularExercicioAulasSala(${item.id})">Simular no Osciloscópio</button>`
    : "";

  const memorialHTML = item.memorial
    ? `<div class="study-memorial-box">
        <div class="study-memorial-label">Memorial de Equações (Fórmulas Necessárias — Quadro / Caderno)</div>
        ${item.memorial}
      </div>`
    : "";

  const cardHTML = `
    <article class="card study-ex-card" data-aula-id="${item.id}">
      <div class="study-ex-header">
        <div class="study-ex-title-group">
          <span class="study-tag study-tag-${item.grupo}">${item.tag}</span>
          <h3 class="study-ex-title">${item.titulo}</h3>
        </div>
        <div class="study-ex-actions">
          ${btnSimularHTML}
          <button type="button" class="btn-study-step-toggle" onclick="togglePassoIndividualAulasSala(${item.id})">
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
        <button type="button" class="btn-study-nav" ${itemAnterior ? `onclick="selecionarItemAulasSala(${itemAnterior.id})"` : "disabled"}>
          &larr; Anterior
        </button>
        <span class="study-nav-counter">Item ${idxAtivo + 1} de ${filtrados.length}</span>
        <button type="button" class="btn-study-nav" ${itemProximo ? `onclick="selecionarItemAulasSala(${itemProximo.id})"` : "disabled"}>
          Próximo &rarr;
        </button>
      </div>
    </article>
  `;

  container.innerHTML = `
    <div class="card study-toolbar-card">
      <div class="study-toolbar-top">
        <div>
          <div class="card-title" style="margin-bottom: 4px;">Aulas em Sala — Quadro e Caderno (Conversores CC-CC)</div>
          <div style="font-size: 0.86rem; color: var(--text-muted);">
            Anotações do quadro (Buck-Boost) e roteiro do caderno (Buck). Selecione o item desejado na lista à esquerda.
          </div>
        </div>
        <button type="button" class="btn-study-global ${estadoAulasSala.ocultarPassos ? "ativo" : ""}" onclick="togglePassosGlobalAulasSala()">
          ${estadoAulasSala.ocultarPassos ? "Mostrar Todo Passo a Passo" : "Ocultar Passo a Passo (Só Resultados)"}
        </button>
      </div>

      <div class="study-filter-bar">
        <button type="button" class="btn-ch-filter ${estadoAulasSala.filtro === "todos" ? "active" : ""}" onclick="filtrarAulasSala('todos')">Todos (3)</button>
        <button type="button" class="btn-ch-filter ${estadoAulasSala.filtro === "buckboost" ? "active" : ""}" onclick="filtrarAulasSala('buckboost')">Buck-Boost — Quadro (2)</button>
        <button type="button" class="btn-ch-filter ${estadoAulasSala.filtro === "buck" ? "active" : ""}" onclick="filtrarAulasSala('buck')">Buck — Caderno (1)</button>
      </div>
    </div>

    <div class="study-workspace">
      <aside class="study-sidebar" aria-label="Itens de Aulas em Sala">
        <div class="study-sidebar-title">
          <span>Aulas em Sala (${filtrados.length})</span>
          <button type="button" class="btn-sidebar-toggle" onclick="toggleStudySidebar('secao-aulas-sala')" title="Ocultar lista lateral">&#8942; Ocultar</button>
        </div>
        <div class="study-sidebar-list">
          ${sidebarItemsHTML}
        </div>
      </aside>

      <div class="study-main-pane">
        <div class="study-reopen-bar">
          <button type="button" class="btn-sidebar-reopen" onclick="toggleStudySidebar('secao-aulas-sala')" title="Exibir lista de itens">&#8942; Exibir Lista de Aulas</button>
        </div>
        ${cardHTML}
      </div>
    </div>
  `;

  renderizarMathAulas(container);
}

export function selecionarItemAulasSala(id) {
  estadoAulasSala.selecionadoId = id;
  renderizarAulasSala();
}

export function togglePassosGlobalAulasSala() {
  estadoAulasSala.ocultarPassos = !estadoAulasSala.ocultarPassos;
  estadoAulasSala.abertosIndividuais.clear();
  renderizarAulasSala();
}

export function togglePassoIndividualAulasSala(id) {
  const estaVisivel = !estadoAulasSala.ocultarPassos || estadoAulasSala.abertosIndividuais.has(id);
  if (estadoAulasSala.ocultarPassos) {
    if (estaVisivel) estadoAulasSala.abertosIndividuais.delete(id);
    else estadoAulasSala.abertosIndividuais.add(id);
  } else {
    const card = document.querySelector(`.study-ex-card[data-aula-id="${id}"]`);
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
  renderizarAulasSala();
}

export function filtrarAulasSala(grupo) {
  estadoAulasSala.filtro = grupo;
  renderizarAulasSala();
}

export function obterConfigSimulacaoAulasSala(id) {
  const item = ITENS_AULAS_SALA.find(x => x.id === id);
  return item ? item.simular : null;
}
