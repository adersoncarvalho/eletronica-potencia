// ============================================================================
// MÓDULO DE ESTUDO — AULAS EM SALA (QUADRO E CADERNO)
// ============================================================================

import { SVGS_LISTA1_P2 } from './lista1_p2.js?v=3.0';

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
  },
  {
    id: 4,
    grupo: "flyback",
    tag: "Aula — Teoria Flyback",
    titulo: "Fundamentação Teórica — Conversor Flyback (CC-CC Isolado em MCC)",
    enunciado: `
      <p>Síntese completa do <strong>Conversor Flyback</strong> (conversor CC-CC isolado, derivado do Buck-Boost, sem PDF de aula — consolidado a partir das anotações de sala e da bibliografia de Eletrônica de Potência: Hart, Erickson e Barbi):</p>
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
          <p>• O <strong>Flyback</strong> é derivado do conversor <strong>Buck-Boost</strong> (também conhecido como <em>chopper</em> isolado), substituindo o indutor simples por um <strong>transformador de alta frequência com indutor acoplado</strong> (enrolamentos \\(N_1\\) e \\(N_2\\) com pontos de polaridade invertidos).</p>
          <p>• <strong>Por que não usar apenas um transformador ideal ou apenas um indutor?</strong> Apenas um transformador ideal transfere potência instantaneamente sem armazenar energia líquida; apenas um indutor armazena energia, mas não oferece isolamento galvânico entre entrada e saída. A solução é o <strong>transformador com indutância magnetizante \\(L\\)</strong> (geralmente construído em núcleo de ferrite com <em>entreferro / air-gap</em> para armazenar energia magnética sem saturar o núcleo).</p>
          <p>• <strong>Aplicações típicas:</strong> fontes chaveadas (SMPS) isoladas de baixa a média potência (<strong>10 W a 150 W</strong>), carregadores de celular e notebook, drivers de LED isolados, fontes auxiliares industriais e fontes de múltiplas saídas isoladas (basta adicionar enrolamentos secundários com relações \\(N_k/N_1\\) distintas).</p>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">2. Etapas de Operação em MCC e Balanço Volt-Segundo</div>
        ${SVGS_LISTA1_P2.flyback_etapas}
        <div class="step-desc">
          <p>• <strong>1ª Etapa — \\(t_{\\text{on}} = D T_s\\) (Chave \\(Q_1\\) fechada):</strong> aplica-se \\(V_G\\) diretamente ao primário (\\(-V_G + v_{L1} = 0 \\implies v_{L1} = V_G\\)). Pela inversão de pontos, o diodo \\(D\\) fica reversamente polarizado (\\(i_D = 0\\)). A corrente magnetizante \\(i_L\\) cresce linearmente armazenando energia no núcleo, enquanto o capacitor \\(C\\) sustenta a carga (\\(i_C = -I_o\\)).</p>
          <p>• <strong>2ª Etapa — \\(t_{\\text{off}} = (1 - D) T_s\\) (Chave \\(Q_1\\) aberta):</strong> a corrente no indutor não varia instantaneamente, invertendo a polaridade nos enrolamentos (efeito <em>flyback</em>). O diodo \\(D\\) entra em condução e reflete \\(V_o\\) ao primário: \\(v_{L1} = -\\frac{N_1}{N_2}V_o\\). A energia armazenada descarrega no capacitor e na carga (\\(i_D = i_C + I_o \\implies i_C = i_D - I_o\\)).</p>
        </div>
        <div class="math-block">\\[ \\overline{v_{L1}} = \\frac{V_G \\cdot D T_s - \\frac{N_1}{N_2} V_o (1 - D) T_s}{T_s} = 0 \\implies \\frac{V_o}{V_G} = \\frac{N_2}{N_1} \\cdot \\frac{D}{1 - D} \\]</div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Dedução das Equações de Indutância (L), Capacitância (C) e Formas de Onda</div>
        <div class="step-desc">• <strong>Indutância magnetizante \\(L\\) (1ª etapa):</strong> tomando \\(v_L = L\\frac{di_L}{dt}\\) com \\(v_L = V_G\\), \\(di_L = \\Delta i_L\\) e \\(dt = D T_s\\):</div>
        <div class="math-block">\\[ V_G = L\\frac{\\Delta i_L}{D T_s} \\implies L = \\frac{V_G \\cdot D \\cdot T_s}{\\Delta i_L} = \\frac{V_G \\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="step-desc">• <strong>Capacitância \\(C\\) (1ª etapa):</strong> tomando \\(|i_C| = C\\frac{dv_C}{dt}\\) com \\(|i_C| = I_o\\), \\(dv_C = \\Delta V_C = \\Delta V_o\\) e \\(dt = D T_s\\):</div>
        <div class="math-block">\\[ I_o = C\\frac{\\Delta V_o}{D T_s} \\implies C = \\frac{I_o \\cdot D \\cdot T_s}{\\Delta V_o} = \\frac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} \\]</div>
        <div class="step-desc">
          <p>• <strong>Formas de onda principais (MCC):</strong> \\(v_{L1}\\) é retangular (\\(+V_G\\) em \\(t_{\\text{on}}\\) e \\(-\\frac{N_1}{N_2}V_o\\) em \\(t_{\\text{off}}\\)); \\(i_L\\) é triangular sempre positiva; \\(i_Q\\) acompanha \\(i_L\\) em \\(t_{\\text{on}}\\) e anula-se em \\(t_{\\text{off}}\\); \\(i_D\\) é nula em \\(t_{\\text{on}}\\) e assume \\(\\frac{N_1}{N_2}i_L\\) decrescente em \\(t_{\\text{off}}\\); \\(i_C\\) vale \\(-I_o\\) em \\(t_{\\text{on}}\\) e \\(i_D - I_o\\) em \\(t_{\\text{off}}\\); \\(v_C\\) decresce em <strong>reta</strong> em \\(t_{\\text{on}}\\) e recarrega em <strong>parábola côncava para baixo</strong> em \\(t_{\\text{off}}\\) (integral de \\(i_C\\)).</p>
        </div>
        ${SVGS_LISTA1_P2.flyback_formas_onda}
      </div>

      <div class="step-box">
        <div class="step-title">4. MCC vs MCD, Esforços nos Semicondutores e Snubber RCD</div>
        <div class="step-desc">
          <p>• <strong>Fronteira MCC/MCD (Indutância Crítica):</strong> o conversor opera em MCC quando \\(L \\ge L_{\\text{crít}} = \\left(\\frac{N_1}{N_2}\\right)^2 \\frac{(1-D)^2 R}{2 f_s}\\). Em <strong>MCC</strong>, os picos de corrente e a ondulação são menores (ideal para maiores potências), mas surge um <em>zero no semiplano direito (RHP zero)</em> que restringe a banda do controle. Em <strong>MCD</strong>, o núcleo desmagnetiza completamente antes do fim de \\(t_{\\text{off}}\\), simplificando a malha de controle e reduzindo o tamanho do transformador, porém com maiores picos de corrente eficaz e perdas de condução.</p>
          <p>• <strong>Esforços de tensão:</strong> em \\(t_{\\text{off}}\\), a chave \\(Q_1\\) bloqueia \\(V_{Q1,\\text{máx}} = V_G + \\frac{N_1}{N_2}V_o = \\frac{V_G}{1-D}\\). Em \\(t_{\\text{on}}\\), o diodo \\(D\\) bloqueia \\(V_{D,\\text{máx}} = V_o + \\frac{N_2}{N_1}V_G = \\frac{V_o}{D}\\) (exigindo diodo rápido ou Schottky).</p>
          <p>• <strong>Indutância de dispersão e Snubber RCD:</strong> no transformador real, parte do fluxo não acopla ao secundário (indutância de dispersão \\(L_{lk}\\)). Ao abrir \\(Q_1\\), a energia \\(\\frac{1}{2}L_{lk}I_{\\text{pico}}^2\\) provoca um pico de sobretensão sobre o MOSFET. Utiliza-se um <strong>grampeador RCD (Snubber)</strong> em paralelo com o primário para limitar essa sobretensão a um nível seguro.</p>
        </div>
      </div>
    `
  },
  {
    id: 5,
    grupo: "flyback",
    tag: "Quadro — Projeto Flyback",
    titulo: "Exercício de Sala (Quadro) — Projeto de Conversor Flyback (80 V → 12 V)",
    enunciado: `
      <p>Para o <strong>conversor Flyback</strong> em regime permanente (MCC), calcule a <strong>potência</strong>, a <strong>relação \\(N_1/N_2\\)</strong>, a <strong>indutância \\(L\\)</strong> e a <strong>capacitância \\(C\\)</strong>.</p>
      <p><strong>Dados do quadro:</strong> \\(V_G = 80\\text{ V}\\), \\(V_o = 12\\text{ V}\\), \\(R = 2\\,\\Omega\\), \\(D = 0{,}43\\), \\(f_s = 200\\text{ kHz}\\), \\(\\Delta V_C = 0{,}5\\%\\text{ de }V_o\\) e \\(\\Delta i_L = 10\\%\\text{ de }I_L\\).</p>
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

let estadoAulasSala = {
  ocultarPassos: false,
  filtro: "todos",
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

  const cardsHTML = filtrados.map(item => {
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

    return `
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
      </article>
    `;
  }).join("");

  container.innerHTML = `
    <div class="card study-toolbar-card">
      <div class="study-toolbar-top">
        <div>
          <div class="card-title" style="margin-bottom: 4px;">Aulas em Sala — Quadro e Caderno (Conversores CC-CC)</div>
          <div style="font-size: 0.86rem; color: var(--text-muted);">
            Conteúdo separado da Lista 1 P2: anotações do quadro (Buck-Boost e Flyback) e roteiro do caderno (Buck).
          </div>
        </div>
        <button type="button" class="btn-study-global ${estadoAulasSala.ocultarPassos ? "ativo" : ""}" onclick="togglePassosGlobalAulasSala()">
          ${estadoAulasSala.ocultarPassos ? "Mostrar Todo Passo a Passo" : "Ocultar Passo a Passo (Só Resultados)"}
        </button>
      </div>

      <div class="study-filter-bar">
        <button type="button" class="btn-ch-filter ${estadoAulasSala.filtro === "todos" ? "active" : ""}" onclick="filtrarAulasSala('todos')">Todos (5)</button>
        <button type="button" class="btn-ch-filter ${estadoAulasSala.filtro === "buckboost" ? "active" : ""}" onclick="filtrarAulasSala('buckboost')">Buck-Boost — Quadro (2)</button>
        <button type="button" class="btn-ch-filter ${estadoAulasSala.filtro === "buck" ? "active" : ""}" onclick="filtrarAulasSala('buck')">Buck — Caderno (1)</button>
        <button type="button" class="btn-ch-filter ${estadoAulasSala.filtro === "flyback" ? "active" : ""}" onclick="filtrarAulasSala('flyback')">Flyback — Isolado (2)</button>
      </div>
    </div>

    <div class="study-list-container">
      ${cardsHTML}
    </div>
  `;

  renderizarMathAulas(container);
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
