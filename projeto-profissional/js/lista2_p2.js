// ============================================================================
// MÓDULO DE ESTUDO — LISTA 2 P2 (CONVERSOR FLYBACK — CC-CC ISOLADO)
// ============================================================================

import { SVGS_LISTA1_P2 } from './lista1_p2.js?v=4.9';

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
          <p>O Flyback é um Buck-Boost isolado que usa um transformador de alta frequência com indutor acoplado (\\(N_1 : N_2\\) com polaridades invertidas) e entreferro no núcleo. Assim, ele armazena energia magnética na indutância \\(L\\) e ainda garante isolamento galvânico entre entrada e saída, sendo muito usado em fontes chaveadas de 10 W a 150 W (carregadores, drivers de LED e fontes auxiliares).</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Origem:</strong> Derivado do Buck-Boost com trafo de indutor acoplado (\\(N_1 : N_2\\) invertido).</li>
            <li><strong>Por que entreferro:</strong> Permite armazenar energia no núcleo sem saturar + dar isolamento galvânico.</li>
            <li><strong>Onde usa:</strong> Fontes isoladas de baixa/média potência (10 W a 150 W), carregadores e múltiplas saídas.</li>
          </ol>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">2. Etapas de Operação em MCC e Balanço Volt-Segundo</div>
        ${SVGS_LISTA1_P2.flyback_etapas}
        <div class="step-desc">
          <p>Com \\(Q_1\\) fechada (\\(t_{\\text{on}}\\)), a fonte aplica \\(V_G\\) no primário, o diodo \\(D\\) bloqueia pela inversão de pontos, o núcleo armazena energia (\\(i_L\\) sobe) e \\(C\\) segura a carga sozinho. Com \\(Q_1\\) aberta (\\(t_{\\text{off}}\\)), a polaridade inverte, \\(D\\) conduz transferindo a energia para a saída e \\(V_o\\) reflete no primário como \\(-\\frac{N_1}{N_2}V_o\\). Pelo balanço volt-segundo:</p>
        </div>
        <div class="math-block">\\[ \\overline{v_{L1}} = \\frac{V_G \\cdot D T_s - \\frac{N_1}{N_2} V_o (1 - D) T_s}{T_s} = 0 \\implies \\frac{V_o}{V_G} = \\frac{N_2}{N_1} \\cdot \\frac{D}{1 - D} \\]</div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Chave fechada (ton):</strong> \\(v_{L1} = V_G\\), \\(D\\) bloqueia, núcleo carrega (\\(i_L\\) sobe) e \\(C\\) segura a carga.</li>
            <li><strong>Chave aberta (toff):</strong> Polaridade inverte, \\(D\\) conduz, \\(v_{L1} = -\\frac{N_1}{N_2}V_o\\) e energia vai pra saída.</li>
            <li><strong>Ganho MCC:</strong> \\(\\frac{V_o}{V_G} = \\frac{N_2}{N_1}\\cdot\\frac{D}{1-D}\\) (igual ao Buck-Boost multiplicado por \\(N_2/N_1\\)).</li>
          </ol>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Dedução das Equações de Indutância (L), Capacitância (C) e Formas de Onda</div>
        <div class="step-desc"><p>Da primeira etapa (\\(dt = D T_s\\)), saem direto \\(L\\) e \\(C\\). Em MCC, \\(v_{L1}\\) é retangular, \\(i_L\\) é triangular positiva, \\(i_Q\\) conduz em \\(t_{\\text{on}}\\), \\(i_D\\) conduz em \\(t_{\\text{off}}\\) e \\(v_C\\) cai em reta (\\(t_{\\text{on}}\\)) e sobe em parábola (\\(t_{\\text{off}}\\)):</p></div>
        <div class="math-block">\\[ L = \\frac{V_G \\cdot D}{f_s \\cdot \\Delta i_L} \\qquad C = \\frac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} \\]</div>
        ${SVGS_LISTA1_P2.flyback_formas_onda}
      </div>

      <div class="step-box">
        <div class="step-title">4. MCC vs MCD, Esforços nos Semicondutores e Snubber RCD</div>
        <div class="step-desc">
          <p>Em MCC (\\(L \\ge L_{\\text{crít}}\\)) há menores picos de corrente, mas o controle é mais difícil; em MCD o núcleo zera a corrente antes do fim do ciclo, facilitando o controle porém aumentando picos e perdas. A chave \\(Q_1\\) bloqueia \\(V_G/(1-D)\\), o diodo bloqueia \\(V_o/D\\), e usa-se um snubber RCD no primário para absorver o pico de sobretensão da indutância de dispersão ao abrir \\(Q_1\\).</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>MCC vs MCD:</strong> MCC = menor pico de corrente; MCD = núcleo zera, controle mais simples.</li>
            <li><strong>Esforços de tensão:</strong> \\(V_{Q1,\\text{máx}} = \\frac{V_G}{1-D}\\) e \\(V_{D,\\text{máx}} = \\frac{V_o}{D}\\).</li>
            <li><strong>Snubber RCD:</strong> Protege o MOSFET contra picos de tensão da indutância de dispersão.</li>
          </ol>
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
      <p>Para o <strong>conversor Flyback</strong> em regime permanente (MCC), calcule a <strong>potência</strong>, a <strong>relação \\(N_1/N_2\\)</strong>, a <strong>indutância \\(L\\)</strong> e a <strong>capacitância \\(C\\)</strong>. Ao final, explique <strong>qual é a diferença entre o conversor Flyback e o conversor Buck-Boost</strong>.</p>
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
        <div><strong>Flyback vs Buck-Boost:</strong> O Flyback é um Buck-Boost <strong>isolado</strong> (troca o indutor por um <strong>indutor acoplado / trafo de alta frequência</strong> \\(N_1:N_2\\)), garantindo <strong>isolamento galvânico</strong>, ganho ajustável por \\(N_2/N_1\\), saída sem inversão obrigatória de polaridade e possibilidade de <strong>múltiplas saídas</strong>.</div>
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
      <div class="step-box">
        <div class="step-title">6. Qual é a Diferença entre o Conversor Flyback e o Conversor Buck-Boost?</div>
        <div class="step-desc">
          <p>O <strong>Flyback</strong> é derivado diretamente do <strong>Buck-Boost</strong> — ambos têm o mesmo princípio de operação (armazenam energia no campo magnético em \\(t_{\\text{on}}\\) e transferem para a carga em \\(t_{\\text{off}}\\)). As diferenças fundamentais são:</p>
          <ul class="study-items">
            <li><strong>Isolamento galvânico e elemento magnético:</strong> o <strong>Buck-Boost</strong> usa um único indutor (<em>não isolado</em>, entrada e saída compartilham referência); o <strong>Flyback</strong> substitui esse indutor por um <strong>transformador de alta frequência com indutor acoplado</strong> (\\(N_1:N_2\\) com entreferro), proporcionando <strong>isolamento galvânico</strong> entre entrada e saída.</li>
            <li><strong>Ganho estático e faixa de razão cíclica:</strong> no Buck-Boost, \\(\\frac{V_o}{V_G} = \\frac{D}{1-D}\\) depende apenas de \\(D\\) (exigindo \\(D\\) muito baixo ou muito alto em grandes relações de tensão). No Flyback, \\(\\frac{V_o}{V_G} = \\frac{N_2}{N_1}\\cdot\\frac{D}{1-D}\\), permitindo ajustar a relação de espiras \\(N_1/N_2\\) para trabalhar com um \\(D\\) confortável (como \\(0{,}43\\) neste exercício de \\(80\\text{ V} \\to 12\\text{ V}\\)).</li>
            <li><strong>Polaridade da tensão de saída:</strong> o Buck-Boost sempre <strong>inverte</strong> a polaridade de \\(V_o\\) em relação a \\(V_G\\); no Flyback, como o secundário é isolado, a polaridade de saída pode ser definida livremente (positiva ou negativa).</li>
            <li><strong>Múltiplas saídas:</strong> o Flyback permite obter várias tensões de saída isoladas apenas adicionando mais enrolamentos secundários no mesmo núcleo, o que não é possível no Buck-Boost básico.</li>
            <li><strong>Aspecto prático (dispersão):</strong> no Flyback surge a <em>indutância de dispersão</em> do transformador, exigindo circuito grampeador/<strong>Snubber RCD</strong> para proteger \\(Q_1\\) contra picos de sobretensão na abertura.</li>
          </ul>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Responder na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Essência:</strong> Flyback = Buck-Boost <strong>isolado</strong> (indutor vira transformador / indutor acoplado \\(N_1:N_2\\)).</li>
            <li><strong>Vantagens do Flyback:</strong> isolamento galvânico, ganho ajustável por \\(N_2/N_1\\) (evita \\(D\\) extremo), saída sem inversão obrigatória de polaridade e permite múltiplas saídas.</li>
            <li><strong>O que é igual:</strong> armazena energia em \\(t_{\\text{on}}\\), transfere em \\(t_{\\text{off}}\\), mesmas formas de onda e mesma fórmula de \\(C\\).</li>
          </ol>
        </div>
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
