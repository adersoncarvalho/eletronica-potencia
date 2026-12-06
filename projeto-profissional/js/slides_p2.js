// ============================================================================
// MÓDULO DE ESTUDO — CONTEÚDO DOS SLIDES DO PROFESSOR (AULAS 9, 10, 11 EM DIANTE)
// Resumo didático de conceitos, etapas, gráficos e equações por topologia
// ============================================================================

import { SVGS_LISTA1_P2 } from './lista1_p2.js?v=6.3';
import { SVGS_LISTA3_P2 } from './lista3_p2.js?v=3.6';

const SVGS_SLIDES_P2 = {
  pwm_comparador: `
    <svg viewBox="0 0 540 210" class="study-svg" role="img" aria-label="Modulação PWM: Vref vs Dente de Serra e Pulso de Gate">
      <!-- Guias verticais -->
      <line x1="158" y1="16" x2="158" y2="188" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="286" y1="16" x2="286" y2="188" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="382" y1="16" x2="382" y2="188" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="510" y1="16" x2="510" y2="188" stroke="var(--card-border)" stroke-dasharray="3,3"/>

      <!-- 1. Portadora Dente de Serra (v_rampa) e V_ref -->
      <text x="10" y="26" fill="#58a6ff" font-size="10.5" font-weight="bold">PWM</text>
      <line x1="62" y1="96" x2="520" y2="96" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="62" y1="18" x2="62" y2="98" stroke="var(--text-muted)" stroke-width="1"/>
      <!-- Dente de serra -->
      <polyline points="62,96 286,24 286,96 510,24 510,96" fill="none" stroke="#58a6ff" stroke-width="2.2"/>
      <!-- Vref constante -->
      <line x1="62" y1="65" x2="518" y2="65" stroke="#f0883e" stroke-width="2" stroke-dasharray="6,3"/>
      <text x="56" y="28" fill="#58a6ff" font-size="9" text-anchor="end">V_pico</text>
      <text x="56" y="68" fill="#f0883e" font-size="9.5" font-weight="bold" text-anchor="end">V_ref</text>
      <text x="56" y="98" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="200" y="42" fill="#58a6ff" font-size="9" text-anchor="middle">Portadora (rampa, fs)</text>

      <!-- 2. Sinal de Gate v_GS(t) -->
      <text x="10" y="148" fill="#2ea043" font-size="10.5" font-weight="bold">Gate Q1</text>
      <line x1="62" y1="176" x2="520" y2="176" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="62" y1="120" x2="62" y2="178" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="62,176 62,132 158,132 158,176 286,176 286,132 382,132 382,176 510,176" fill="none" stroke="#2ea043" stroke-width="2.4"/>
      <text x="56" y="135" fill="#2ea043" font-size="9" text-anchor="end">ON</text>
      <text x="56" y="178" fill="var(--text-muted)" font-size="9" text-anchor="end">OFF</text>
      <text x="110" y="126" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="middle">ton = D·Ts</text>
      <text x="222" y="168" fill="var(--text-muted)" font-size="9" text-anchor="middle">toff = (1−D)·Ts</text>

      <!-- Eixo do tempo -->
      <text x="62" y="198" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="158" y="198" fill="var(--text-muted)" font-size="9" text-anchor="middle">D·Ts</text>
      <text x="286" y="198" fill="var(--text-muted)" font-size="9" text-anchor="middle">Ts</text>
      <text x="382" y="198" fill="var(--text-muted)" font-size="9" text-anchor="middle">Ts+D·Ts</text>
      <text x="510" y="198" fill="var(--text-muted)" font-size="9" text-anchor="middle">2Ts</text>
    </svg>
  `,

  buck_mcd_ondas: `
    <svg viewBox="0 0 540 220" class="study-svg" role="img" aria-label="Formas de onda vL e iL do Conversor Buck em MCD">
      <!-- Guias verticais: ton (D1), toff condução (D2), tempo morto (D3) -->
      <line x1="142" y1="14" x2="142" y2="196" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="226" y1="14" x2="226" y2="196" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="296" y1="14" x2="296" y2="196" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="376" y1="14" x2="376" y2="196" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="460" y1="14" x2="460" y2="196" stroke="var(--card-border)" stroke-dasharray="3,3"/>

      <!-- vL(t) com 3 níveis: Vg-Vo, -Vo e 0 -->
      <text x="10" y="24" fill="#58a6ff" font-size="10.5" font-weight="bold">vL(t)</text>
      <line x1="62" y1="58" x2="520" y2="58" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="62" y1="14" x2="62" y2="96" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="62,24 142,24 142,88 226,88 226,58 296,58 296,24 376,24 376,88 460,88 460,58 518,58" fill="none" stroke="#58a6ff" stroke-width="2.4"/>
      <text x="56" y="28" fill="#58a6ff" font-size="9" text-anchor="end">Vg−Vo</text>
      <text x="56" y="61" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="56" y="91" fill="#f85149" font-size="9" text-anchor="end">−Vo</text>
      <text x="261" y="50" fill="#e3b341" font-size="8.5" font-weight="bold" text-anchor="middle">vL = 0</text>

      <!-- iL(t) tocando o zero com intervalo morto -->
      <text x="10" y="126" fill="#2ea043" font-size="10.5" font-weight="bold">iL(t)</text>
      <line x1="62" y1="192" x2="520" y2="192" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="62" y1="112" x2="62" y2="194" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="62,192 142,124 226,192 296,192 376,124 460,192 518,192" fill="none" stroke="#2ea043" stroke-width="2.5"/>
      <text x="56" y="128" fill="#2ea043" font-size="9" text-anchor="end">ILpico</text>
      <text x="56" y="194" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="102" y="118" fill="var(--text-muted)" font-size="8.5" text-anchor="middle">Q1 ON</text>
      <text x="184" y="118" fill="var(--text-muted)" font-size="8.5" text-anchor="middle">D1 ON</text>
      <text x="261" y="182" fill="#e3b341" font-size="8.5" font-weight="bold" text-anchor="middle">iL = 0 (MCD)</text>

      <!-- Eixo do tempo -->
      <text x="62" y="208" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="142" y="208" fill="var(--text-muted)" font-size="9" text-anchor="middle">D·Ts</text>
      <text x="226" y="208" fill="var(--text-muted)" font-size="9" text-anchor="middle">(D+D2)Ts</text>
      <text x="296" y="208" fill="var(--text-muted)" font-size="9" text-anchor="middle">Ts</text>
      <text x="376" y="208" fill="var(--text-muted)" font-size="9" text-anchor="middle">Ts+DTs</text>
    </svg>
  `,

  boost_ondas_vl_il: `
    <svg viewBox="0 0 540 210" class="study-svg" role="img" aria-label="Formas de onda vL e iL do Conversor Boost em MCC">
      <line x1="195" y1="16" x2="195" y2="192" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="325" y1="16" x2="325" y2="192" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="455" y1="16" x2="455" y2="192" stroke="var(--card-border)" stroke-dasharray="2,3"/>

      <!-- vL(t) -->
      <text x="10" y="22" fill="#58a6ff" font-size="10.5" font-weight="bold">vL(t)</text>
      <line x1="62" y1="58" x2="515" y2="58" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="62" y1="14" x2="62" y2="96" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="62,28 195,28 195,88 325,88 325,28 455,28 455,88 512,88" fill="none" stroke="#58a6ff" stroke-width="2.4"/>
      <text x="56" y="31" fill="#58a6ff" font-size="9.5" text-anchor="end">+Vg</text>
      <text x="56" y="61" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="56" y="91" fill="#f85149" font-size="9" text-anchor="end">Vg−Vo</text>

      <!-- iL(t) -->
      <text x="10" y="122" fill="#2ea043" font-size="10.5" font-weight="bold">iL(t)</text>
      <line x1="62" y1="190" x2="515" y2="190" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="62" y1="110" x2="62" y2="192" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="62" y1="148" x2="512" y2="148" stroke="#e3b341" stroke-width="1.2" stroke-dasharray="4,4"/>
      <polyline points="62,168 195,128 325,168 455,128 512,146" fill="none" stroke="#2ea043" stroke-width="2.4"/>
      <text x="56" y="131" fill="#2ea043" font-size="9" text-anchor="end">ILmáx</text>
      <text x="56" y="151" fill="#e3b341" font-size="9" text-anchor="end">IL=Ig</text>
      <text x="56" y="171" fill="#2ea043" font-size="9" text-anchor="end">ILmín</text>

      <text x="62" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="195" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">DT</text>
      <text x="325" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">T</text>
      <text x="455" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">T+DT</text>
    </svg>
  `,

  buckboost_ondas_vl_il: `
    <svg viewBox="0 0 540 210" class="study-svg" role="img" aria-label="Formas de onda vL e iL do Conversor Buck-Boost em MCC">
      <line x1="195" y1="16" x2="195" y2="192" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="325" y1="16" x2="325" y2="192" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="455" y1="16" x2="455" y2="192" stroke="var(--card-border)" stroke-dasharray="2,3"/>

      <!-- vL(t) -->
      <text x="10" y="22" fill="#58a6ff" font-size="10.5" font-weight="bold">vL(t)</text>
      <line x1="62" y1="58" x2="515" y2="58" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="62" y1="14" x2="62" y2="96" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="62,28 195,28 195,88 325,88 325,28 455,28 455,88 512,88" fill="none" stroke="#58a6ff" stroke-width="2.4"/>
      <text x="56" y="31" fill="#58a6ff" font-size="9.5" text-anchor="end">+Vg</text>
      <text x="56" y="61" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="56" y="91" fill="#f85149" font-size="9" text-anchor="end">−|Vo|</text>

      <!-- iL(t) -->
      <text x="10" y="122" fill="#2ea043" font-size="10.5" font-weight="bold">iL(t)</text>
      <line x1="62" y1="190" x2="515" y2="190" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="62" y1="110" x2="62" y2="192" stroke="var(--text-muted)" stroke-width="1"/>
      <line x1="62" y1="148" x2="512" y2="148" stroke="#e3b341" stroke-width="1.2" stroke-dasharray="4,4"/>
      <polyline points="62,168 195,128 325,168 455,128 512,146" fill="none" stroke="#2ea043" stroke-width="2.4"/>
      <text x="56" y="131" fill="#2ea043" font-size="9" text-anchor="end">ILmáx</text>
      <text x="56" y="151" fill="#e3b341" font-size="8.5" text-anchor="end">Ig+Io</text>
      <text x="56" y="171" fill="#2ea043" font-size="9" text-anchor="end">ILmín</text>

      <text x="62" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="195" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">DT</text>
      <text x="325" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">T</text>
      <text x="455" y="204" fill="var(--text-muted)" font-size="9" text-anchor="middle">T+DT</text>
    </svg>
  `
};

const TOPOLOGIAS_SLIDES_P2 = [
  {
    id: "fundamentos_pwm",
    sigla: "01",
    nomeCurto: "Fundamentos CC-CC & PWM",
    subtitulo: "Aula 9 • Conceitos Base",
    grupo: "linear",
    tag: "Aula 9 — Base Teórica dos Slides",
    titulo: "Conversores CC-CC, Fonte Linear vs Chaveada, PWM e Regra dos Gráficos",
    resumoDireto: "Base conceitual das Aulas 9, 10 e 11: por que usar chaves em alta frequência (rendimento próximo de 100%) e como deduzir qualquer forma de onda em MCC sem decorar.",
    simular: null,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Fonte Linear vs Fonte Chaveada (Por que Chavear?)</div>
        <div class="step-desc">
          <p>• <strong>Regulador Linear (TBJ na região ativa):</strong> atua como um resistor variável em série com a carga. A diferença de tensão \\((V_g - V_o)\\) vira calor: \\(P_{\\text{dissip}} = (V_g - V_o) I_o\\). O rendimento é limitado a \\(\\eta = V_o / V_g\\) — baixo quando \\(V_o \\ll V_g\\) — e só consegue <em>abaixar</em> a tensão.</p>
          <p>• <strong>Conversor CC-CC Chaveado (SMPS):</strong> o transistor opera apenas em <strong>corte</strong> (\\(i_Q = 0\\)) ou <strong>saturação</strong> (\\(v_Q \\approx 0\\)), logo a potência dissipada ideal é nula (\\(\\eta_{\\text{ideal}} = 100\\%\\), prático \\(80\\%\\text{ a }95\\%\\)). Indutor \\(L\\) e capacitor \\(C\\) filtram os pulsos e permitem <strong>abaixar, elevar ou inverter</strong> a tensão.</p>
        </div>
        ${SVGS_LISTA1_P2.fonte_linear}
      </div>

      <div class="step-box">
        <div class="step-title">2. Modulação por Largura de Pulso (PWM)</div>
        <div class="step-desc">
          <p>• Um comparador confronta um sinal de referência contínuo \\(V_{\\text{ref}}\\) com uma onda portadora dente de serra (rampa) de frequência fixa \\(f_s = 1/T_s\\).</p>
          <p>• Enquanto \\(V_{\\text{ref}} > v_{\\text{rampa}}\\), a chave \\(Q_1\\) permanece fechada (\\(t_{\\text{on}}\\)); quando \\(V_{\\text{ref}} < v_{\\text{rampa}}\\), a chave abre (\\(t_{\\text{off}}\\)).</p>
          <p>• A <strong>razão cíclica (Duty Cycle)</strong> controla a tensão média de saída: \\(D = \\dfrac{t_{\\text{on}}}{T_s} = \\dfrac{V_{\\text{ref}}}{V_{\\text{pico,rampa}}}\\) (com \\(0 < D < 1\\)).</p>
        </div>
        ${SVGS_SLIDES_P2.pwm_comparador}
      </div>

      <div class="step-box">
        <div class="step-title">3. Regra de Ouro para Ler e Desenhar Gráficos em MCC</div>
        <div class="step-desc">
          <p>• <strong>Balanço Volt-Segundo no Indutor (\\(\\langle v_L \\rangle = 0\\)):</strong> em regime permanente, a área positiva de \\(v_L(t)\\) em \\(t_{\\text{on}}\\) é <strong>igual</strong> à área negativa em \\(t_{\\text{off}}\\). É daqui que sai o <strong>ganho estático \\(V_o/V_g\\)</strong> de todas as topologias.</p>
          <p>• <strong>Formato de \\(i_L(t)\\):</strong> como \\(v_L = L\\frac{di_L}{dt}\\) é constante em cada etapa, \\(i_L(t)\\) sempre sobe e desce em <strong>retas (onda triangular)</strong>. Em MCC, \\(i_L(t) > 0\\) o tempo todo.</p>
          <p>• <strong>Balanço Carga-Segundo no Capacitor (\\(\\langle i_C \\rangle = 0\\)):</strong> a corrente média no capacitor é nula. A tensão \\(v_C(t) = v_C(t_0) + \\frac{1}{C}\\int i_C\\,dt\\) segue a regra da integral:</p>
          <p style="margin-left: 14px;">— Se \\(i_C\\) é <strong>constante</strong> \\(\\Rightarrow\\) \\(v_C\\) varia em <strong>reta</strong> (ocorre em \\(t_{\\text{on}}\\) no Boost, Buck-Boost e Flyback).</p>
          <p style="margin-left: 14px;">— Se \\(i_C\\) é <strong>reta inclinada</strong> \\(\\Rightarrow\\) \\(v_C\\) varia em <strong>parábola</strong> (ocorre nas duas etapas do Buck e em \\(t_{\\text{off}}\\) do Boost, Buck-Boost e Flyback).</p>
          <p style="margin-left: 14px;">— Os <strong>máximos e mínimos</strong> de \\(v_C\\) acontecem exatamente onde \\(i_C\\) <strong>cruza o zero</strong>.</p>
        </div>
      </div>
    `
  },

  {
    id: "buck_mcc",
    sigla: "02",
    nomeCurto: "Conversor Buck (MCC)",
    subtitulo: "Aulas 9 e 10 • Não Isolado • Abaixador",
    grupo: "buck",
    tag: "Aulas 9 e 10 — CC-CC Não Isolado",
    titulo: "Conversor Buck em Modo de Condução Contínua (MCC)",
    resumoDireto: "Conversor abaixador (Vo < Vg) com indutor L e capacitor C na saída. Corrente de saída contínua (IL = Io) e corrente de entrada pulsada.",
    simular: { categoria: "conversores_cc_cc", topologia: "buck_mcc", vg: 24, vo: 12, po: 24, fs: 50, dil: 20, dvo: 1 },
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Ganho Estático (MCC)</span>\\( \\dfrac{V_o}{V_g} = D \\implies V_o = D\\,V_g \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Correntes Médias</span>\\( I_L = I_o = \\dfrac{V_o}{R} \\qquad I_g = D\\,I_o \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Dimensionamento de \\(L\\)</span>\\( L = \\dfrac{(V_g - V_o)\\,D}{f_s\\,\\Delta i_L} = \\dfrac{V_o(1 - D)}{f_s\\,\\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Dimensionamento de \\(C\\)</span>\\( C = \\dfrac{\\Delta i_L}{8\\,f_s\\,\\Delta V_o} = \\dfrac{V_o(1 - D)}{8\\,L\\,f_s^2\\,\\Delta V_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Fronteira MCC / MCD</span>\\( L_{\\text{crít}} = \\dfrac{(1 - D)\\,R}{2\\,f_s} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Esforços de Tensão</span>\\( V_{Q1,\\text{máx}} = V_g \\qquad V_{D1,\\text{máx}} = V_g \\)</div>
      </div>
    `,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Conceito e Topologia do Circuito</div>
        <div class="step-desc">
          <p>• A chave \\(Q_1\\) recorta a tensão de entrada \\(V_g\\) gerando pulsos de amplitude \\(V_g\\) e largura \\(D T_s\\). O filtro \\(LC\\) extrai o valor médio desses pulsos (\\(V_o = D V_g\\)).</p>
          <p>• Como o indutor \\(L\\) fica diretamente conectado à saída, a corrente entregue ao conjunto \\(C \\parallel R_o\\) é <strong>contínua</strong>, o que resulta em <strong>ondulação de tensão muito baixa</strong> (fator \\(8\\) no denominador de \\(C\\)).</p>
        </div>
        ${SVGS_LISTA1_P2.buck_circuito}
      </div>

      <div class="step-box">
        <div class="step-title">2. Etapas de Operação (ton e toff) e Ganho Estático</div>
        ${SVGS_LISTA1_P2.buck_etapas}
        <div class="step-desc">
          <p>• <strong>Etapa 1 (\\(0 \\le t < DT_s\\)):</strong> \\(Q_1\\) fechada, \\(D_1\\) bloqueado. Tensão no indutor \\(v_L = V_g - V_o > 0\\). A corrente \\(i_L\\) cresce linearmente armazenando energia em \\(L\\).</p>
          <p>• <strong>Etapa 2 (\\(DT_s \\le t < T_s\\)):</strong> \\(Q_1\\) aberta, \\(D_1\\) conduz em roda livre. Tensão no indutor \\(v_L = -V_o < 0\\). A corrente \\(i_L\\) decresce linearmente cedendo energia à carga.</p>
        </div>
        <div class="math-block">\\[ (V_g - V_o) D T_s - V_o (1 - D) T_s = 0 \\implies V_o = D \\cdot V_g \\]</div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Gráficos dos Slides — O Que Observar para a Prova</div>
        ${SVGS_LISTA1_P2.buck_ondas_vl_il}
        ${SVGS_LISTA1_P2.buck_ondas_cap}
        <div class="step-desc">
          <p>• <strong>\\(v_L(t)\\) e \\(i_L(t)\\):</strong> \\(v_L\\) alterna entre \\(+(V_g - V_o)\\) e \\(-V_o\\) com áreas iguais. \\(i_L\\) é triangular contínua centrada em \\(I_o\\), entre \\(I_{L,\\text{mín}} = I_o - \\frac{\\Delta i_L}{2}\\) e \\(I_{L,\\text{máx}} = I_o + \\frac{\\Delta i_L}{2}\\).</p>
          <p>• <strong>\\(i_{Q1}\\) e \\(i_{D1}\\):</strong> recortes complementares de \\(i_L\\) (\\(i_{Q1} + i_{D1} = i_L\\)). A corrente da fonte \\(i_g = i_{Q1}\\) é <strong>pulsada</strong>.</p>
          <p>• <strong>\\(i_C(t)\\) e \\(v_C(t)\\):</strong> toda a componente CA de \\(i_L\\) passa pelo capacitor (\\(i_C = i_L - I_o\\), triangular centrada em zero entre \\(\\pm \\Delta i_L/2\\)). Como \\(i_C\\) é linear nas duas etapas, \\(v_C(t)\\) é formada por <strong>dois arcos de parábola</strong>, com mínimo em \\(t = DT/2\\) e máximo em \\(t = (1+D)T/2\\).</p>
        </div>
      </div>
    `
  },

  {
    id: "buck_mcd",
    sigla: "03",
    nomeCurto: "Conversor Buck (MCD)",
    subtitulo: "Aulas 9 e 10 • Não Isolado • MCD",
    grupo: "buck",
    tag: "Aulas 9 e 10 — CC-CC Não Isolado (MCD)",
    titulo: "Conversor Buck em Modo de Condução Descontínua (MCD)",
    resumoDireto: "Ocorre quando L < Lcrít (ou carga leve / R alto). A corrente iL chega a zero antes do fim do período, criando uma 3ª etapa e tornando o ganho dependente da carga.",
    simular: { categoria: "conversores_cc_cc", topologia: "buck_mcd", vg: 24, d: 0.4, r: 25, fs: 50 },
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Condição de MCD</span>\\( L < L_{\\text{crít}} = \\dfrac{(1 - D)\\,R}{2\\,f_s} \\quad\\text{ou}\\quad I_o < I_{o,\\text{crít}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ganho Estático em MCD</span>\\( \\dfrac{V_o}{V_g} = \\dfrac{D^2}{D^2 + \\dfrac{2\\,L\\,I_o}{V_g\\,T_s}} = \\dfrac{2}{1 + \\sqrt{1 + \\dfrac{8\\,L\\,f_s}{D^2 R}}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Pico de Corrente no Indutor</span>\\( I_{L,\\text{pico}} = \\dfrac{(V_g - V_o)\\,D\\,T_s}{L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Tempo de Desmagnetização (\\(D_2\\))</span>\\( D_2 = D\\,\\dfrac{V_g - V_o}{V_o} \\quad\\text{com}\\quad D + D_2 < 1 \\)</div>
      </div>
    `,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Por que o Conversor Entra em MCD?</div>
        <div class="step-desc">
          <p>• Se a corrente de carga \\(I_o\\) diminuir muito (aumento de \\(R\\)) ou se a indutância \\(L\\) for menor que \\(L_{\\text{crít}}\\), a ondulação \\(\\Delta i_L / 2\\) supera \\(I_o\\). Como o diodo \\(D_1\\) impede corrente reversa, \\(i_L(t)\\) <strong>zera antes do fim do período \\(T_s\\)</strong>.</p>
          <p>• <strong>Consequência principal (cai em prova!):</strong> em MCC, o ganho depende <em>só</em> de \\(D\\) (\\(V_o/V_g = D\\)). Em <strong>MCD</strong>, o ganho passa a ser <strong>maior que \\(D\\)</strong> e <strong>depende da carga \\(R\\) (ou \\(I_o\\)), de \\(L\\) e de \\(f_s\\)</strong> — se a carga abrir totalmente, \\(V_o \\to V_g\\).</p>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">2. As 3 Etapas de Operação e Gráficos em MCD</div>
        ${SVGS_SLIDES_P2.buck_mcd_ondas}
        <div class="step-desc">
          <p>• <strong>Etapa 1 (\\(0\\) a \\(DT_s\\)):</strong> \\(Q_1\\) ON, \\(D_1\\) OFF. \\(v_L = V_g - V_o > 0\\); \\(i_L\\) parte de <strong>zero</strong> e sobe linearmente até \\(I_{L,\\text{pico}}\\).</p>
          <p>• <strong>Etapa 2 (\\(DT_s\\) a \\((D+D_2)T_s\\)):</strong> \\(Q_1\\) OFF, \\(D_1\\) ON. \\(v_L = -V_o < 0\\); \\(i_L\\) decresce linearmente até <strong>zerar</strong>.</p>
          <p>• <strong>Etapa 3 (\\((D+D_2)T_s\\) a \\(T_s\\) — Tempo Morto):</strong> \\(Q_1\\) OFF e \\(D_1\\) OFF! \\(i_L = 0\\) e \\(v_L = 0\\). O capacitor \\(C\\) sustenta a carga sozinho até o próximo pulso.</p>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Comparação Rápida: MCC vs MCD no Buck</div>
        <div class="step-desc">
          <p>• <strong>MCC:</strong> ganho linear (\\(V_o = D V_g\\)), menores picos de corrente eficaz e menor ripple de saída; exige indutor maior (\\(L \\ge L_{\\text{crít}}\\)).</p>
          <p>• <strong>MCD:</strong> indutor menor e diodo desliga com corrente zero (sem perdas de recuperação reversa), mas apresenta <strong>picos de corrente muito maiores</strong> nos semicondutores e ganho não linear dependente da carga.</p>
        </div>
      </div>
    `
  },

  {
    id: "boost_mcc",
    sigla: "04",
    nomeCurto: "Conversor Boost (MCC)",
    subtitulo: "Aula 10 • Não Isolado • Elevador",
    grupo: "boost",
    tag: "Aula 10 — CC-CC Não Isolado",
    titulo: "Conversor Boost em Modo de Condução Contínua (MCC)",
    resumoDireto: "Conversor elevador (Vo > Vg). O indutor na entrada armazena energia em ton e soma sua tensão à da fonte em toff. Entrada contínua (IL = Ig) e saída pulsada.",
    simular: { categoria: "conversores_cc_cc", topologia: "boost_mcc", vg: 12, vo: 24, po: 48, fs: 50, dil: 20, dvo: 1 },
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Ganho Estático (MCC)</span>\\( \\dfrac{V_o}{V_g} = \\dfrac{1}{1 - D} \\implies D = 1 - \\dfrac{V_g}{V_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Correntes Médias</span>\\( I_L = I_g = \\dfrac{I_o}{1 - D} \\qquad I_o = \\dfrac{V_o}{R} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Dimensionamento de \\(L\\)</span>\\( L = \\dfrac{V_g\\,D}{f_s\\,\\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Dimensionamento de \\(C\\)</span>\\( C = \\dfrac{I_o\\,D}{f_s\\,\\Delta V_o} = \\dfrac{V_o\\,D}{R\\,f_s\\,\\Delta V_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Fronteira MCC / MCD</span>\\( L_{\\text{crít}} = \\dfrac{D\\,(1 - D)^2\\,R}{2\\,f_s} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Esforços de Tensão</span>\\( V_{Q1,\\text{máx}} = V_o \\qquad V_{D1,\\text{máx}} = V_o \\)</div>
      </div>
    `,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Conceito e Topologia do Circuito</div>
        <div class="step-desc">
          <p>• O indutor \\(L\\) está em <strong>série com a fonte \\(V_g\\)</strong>, o que garante <strong>corrente de entrada contínua</strong> (\\(I_g = I_L\\)) com baixa ondulação — excelente para painéis solares e correção de fator de potência (PFC).</p>
          <p>• Como a corrente só chega à saída durante \\(t_{\\text{off}}\\) (via diodo \\(D_1\\)), a corrente no nó de saída é <strong>pulsada</strong>, exigindo um capacitor \\(C\\) maior que o do Buck para a mesma ondulação \\(\\Delta V_o\\).</p>
          <p>• <strong>Limite prático de \\(D\\):</strong> idealmente \\(V_o/V_g \\to \\infty\\) quando \\(D \\to 1\\), mas na prática a resistência série do indutor (\\(R_L\\)) faz o ganho despencar para \\(D > 0{,}8\\).</p>
        </div>
        ${SVGS_LISTA1_P2.boost_circuito}
      </div>

      <div class="step-box">
        <div class="step-title">2. Etapas de Operação (ton e toff) e Ganho Estático</div>
        ${SVGS_LISTA1_P2.boost_etapas}
        <div class="step-desc">
          <p>• <strong>Etapa 1 (\\(0 \\le t < DT_s\\)):</strong> \\(Q_1\\) fechada, \\(D_1\\) bloqueado. O indutor recebe diretamente \\(v_L = +V_g > 0\\) e armazena energia. O capacitor \\(C\\) sustenta a carga sozinho (\\(i_C = -I_o\\)).</p>
          <p>• <strong>Etapa 2 (\\(DT_s \\le t < T_s\\)):</strong> \\(Q_1\\) aberta, \\(D_1\\) conduz. O indutor se soma em série com a fonte \\(V_g\\) para carregar \\(C\\) e alimentar \\(R_o\\), com \\(v_L = V_g - V_o < 0\\).</p>
        </div>
        <div class="math-block">\\[ V_g D T_s + (V_g - V_o)(1 - D) T_s = 0 \\implies \\frac{V_o}{V_g} = \\frac{1}{1 - D} \\]</div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Gráficos dos Slides — O Que Observar para a Prova</div>
        ${SVGS_SLIDES_P2.boost_ondas_vl_il}
        ${SVGS_LISTA1_P2.boost_ondas_cap}
        <div class="step-desc">
          <p>• <strong>\\(v_L(t)\\) e \\(i_L(t)\\):</strong> \\(v_L\\) alterna entre \\(+V_g\\) e \\((V_g - V_o)\\). \\(i_L\\) é triangular contínua centrada em \\(I_g = \\frac{I_o}{1-D}\\).</p>
          <p>• <strong>\\(i_C(t)\\) e \\(v_C(t)\\) — Diferença crucial frente ao Buck:</strong></p>
          <p style="margin-left: 14px;">— Em \\(t_{\\text{on}}\\), \\(i_C = -I_o\\) (constante) \\(\\Rightarrow\\) \\(v_C\\) cai em <strong>reta</strong> do máximo (\\(t=0\\)) até o mínimo (\\(t=DT\\)).</p>
          <p style="margin-left: 14px;">— Em \\(t_{\\text{off}}\\), \\(i_C = i_L(t) - I_o > 0\\) (rampa decrescente) \\(\\Rightarrow\\) \\(v_C\\) sobe em <strong>parábola côncava para baixo</strong> até o máximo em \\(t = T\\).</p>
        </div>
      </div>
    `
  },

  {
    id: "buckboost_mcc",
    sigla: "05",
    nomeCurto: "Conversor Buck-Boost (MCC)",
    subtitulo: "Aula 11 • Não Isolado • Abaix./Elev.",
    grupo: "buckboost",
    tag: "Aula 11 — CC-CC Não Isolado",
    titulo: "Conversor Buck-Boost em Modo de Condução Contínua (MCC)",
    resumoDireto: "Pode abaixar (D < 0,5) ou elevar (D > 0,5) a tensão, sempre com polaridade invertida na saída (Vo < 0). Tanto a corrente de entrada quanto a de saída são pulsadas.",
    simular: { categoria: "conversores_cc_cc", topologia: "buck_boost_mcc", vg: 12, vo: 24, po: 24, fs: 50, dil: 20, dvo: 1 },
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Ganho Estático (Inversor)</span>\\( \\dfrac{V_o}{V_g} = -\\dfrac{D}{1 - D} \\implies D = \\dfrac{|V_o|}{V_g + |V_o|} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Correntes Médias</span>\\( I_L = I_g + I_o = \\dfrac{I_o}{1 - D} \\qquad I_g = D\\,I_L \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Dimensionamento de \\(L\\)</span>\\( L = \\dfrac{V_g\\,D}{f_s\\,\\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Dimensionamento de \\(C\\)</span>\\( C = \\dfrac{I_o\\,D}{f_s\\,\\Delta V_o} = \\dfrac{|V_o|\\,D}{R\\,f_s\\,\\Delta V_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Fronteira MCC / MCD</span>\\( L_{\\text{crít}} = \\dfrac{(1 - D)^2\\,R}{2\\,f_s} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Esforços de Tensão</span>\\( V_{Q1,\\text{máx}} = V_g + |V_o| \\qquad V_{D1,\\text{máx}} = V_g + |V_o| \\)</div>
      </div>
    `,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Conceito e Regimes de Operação</div>
        <div class="step-desc">
          <p>• A transferência de energia é <strong>indireta</strong>: em \\(t_{\\text{on}}\\) apenas a fonte carrega o indutor \\(L\\) (saída isolada); em \\(t_{\\text{off}}\\) apenas o indutor descarrega na carga (fonte isolada), invertendo a polaridade de \\(V_o\\).</p>
          <p>• <strong>3 regiões pelo valor de \\(D\\):</strong> \\(D < 0{,}5 \\Rightarrow\\) <strong>abaixador</strong> (\\(|V_o| < V_g\\)); \\(D = 0{,}5 \\Rightarrow\\) <strong>unitário</strong> (\\(|V_o| = V_g\\)); \\(D > 0{,}5 \\Rightarrow\\) <strong>elevador</strong> (\\(|V_o| > V_g\\)).</p>
          <p>• <strong>Característica crítica:</strong> tanto \\(i_g = i_{Q1}\\) quanto a corrente enviada à saída (\\(i_{D1}\\)) são <strong>pulsadas</strong>, e os semicondutores bloqueiam a soma \\(V_g + |V_o|\\).</p>
        </div>
        ${SVGS_LISTA1_P2.buckboost_circuito}
      </div>

      <div class="step-box">
        <div class="step-title">2. Etapas de Operação (ton e toff) e Ganho Estático</div>
        ${SVGS_LISTA1_P2.buckboost_etapas}
        <div class="step-desc">
          <p>• <strong>Etapa 1 (\\(0 \\le t < DT_s\\)):</strong> \\(Q_1\\) fechada, \\(D_1\\) bloqueado. \\(v_L = +V_g > 0\\). O indutor armazena energia e \\(C\\) sustenta a carga sozinho (\\(i_C = -I_o\\)).</p>
          <p>• <strong>Etapa 2 (\\(DT_s \\le t < T_s\\)):</strong> \\(Q_1\\) aberta, \\(D_1\\) conduz. \\(v_L = V_o = -|V_o| < 0\\). O indutor descarrega no capacitor e na carga com o terminal superior negativo.</p>
        </div>
        <div class="math-block">\\[ V_g D T_s - |V_o|(1 - D) T_s = 0 \\implies \\frac{V_o}{V_g} = -\\frac{D}{1 - D} \\]</div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Gráficos dos Slides — O Que Observar para a Prova</div>
        ${SVGS_SLIDES_P2.buckboost_ondas_vl_il}
        ${SVGS_LISTA1_P2.boost_ondas_cap}
        <div class="step-desc">
          <p>• <strong>\\(v_L(t)\\) e \\(i_L(t)\\):</strong> \\(v_L\\) alterna entre \\(+V_g\\) e \\(-|V_o|\\). \\(i_L\\) é triangular contínua centrada em \\(I_L = I_g + I_o = \\frac{I_o}{1-D}\\).</p>
          <p>• <strong>\\(i_C(t)\\) e \\(|v_C(t)|\\):</strong> têm exatamente a mesma forma geométrica do Boost — <strong>reta decrescente</strong> em \\([0, DT]\\) (pois \\(i_C = -I_o\\)) e <strong>parábola côncava para baixo</strong> em \\([DT, T]\\), com máximo em \\(t = 0, T\\) e mínimo em \\(t = DT\\).</p>
        </div>
      </div>
    `
  },

  {
    id: "flyback_mcc",
    sigla: "06",
    nomeCurto: "Conversor Flyback (MCC)",
    subtitulo: "Pós-Aula 11 • Isolado • Abaix./Elev.",
    grupo: "flyback",
    tag: "Pós-Aula 11 — CC-CC Isolado",
    titulo: "Conversor Flyback em Modo de Condução Contínua (MCC)",
    resumoDireto: "Versão isolada do Buck-Boost usando transformador de alta frequência com indutor acoplado (N1:N2) e entreferro. Permite isolamento galvânico, múltiplas saídas e ajuste de ganho por espiras.",
    simular: { categoria: "conversores_cc_cc_isolados", topologia: "flyback_mcc", vg: 80, vo: 12, r: 2, d: 0.43, fs: 200, dil: 10, dvo: 0.5 },
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Ganho Estático (MCC)</span>\\( \\dfrac{V_o}{V_G} = \\dfrac{N_2}{N_1}\\cdot\\dfrac{D}{1 - D} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Correntes Médias</span>\\( I_G = \\dfrac{P_o}{V_G} \\qquad I_L = \\dfrac{I_G}{D} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Indutância Magnetizante \\(L\\)</span>\\( L = \\dfrac{V_G\\,D}{f_s\\,\\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Capacitância de Saída \\(C\\)</span>\\( C = \\dfrac{I_o\\,D}{f_s\\,\\Delta V_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Fronteira MCC / MCD</span>\\( L_{\\text{crít}} = \\left(\\dfrac{N_1}{N_2}\\right)^2 \\dfrac{(1 - D)^2\\,R}{2\\,f_s} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Esforços de Tensão</span>\\( V_{Q1,\\text{máx}} = \\dfrac{V_G}{1 - D} \\qquad V_{D,\\text{máx}} = \\dfrac{V_o}{D} \\)</div>
      </div>
    `,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Conceito, Indutor Acoplado e Entreferro</div>
        <div class="step-desc">
          <p>• Substitui o indutor do Buck-Boost por um <strong>transformador de alta frequência com indutor acoplado (\\(N_1 : N_2\\))</strong> e pontos de polaridade invertidos — garantindo <strong>isolamento galvânico</strong> entre entrada e saída.</p>
          <p>• Usa núcleo de ferrite com <strong>entreferro (air-gap)</strong> para armazenar energia magnética na indutância magnetizante \\(L\\) sem saturar. Muito usado em fontes chaveadas de <strong>10 W a 150 W</strong> (carregadores, drivers LED, fontes auxiliares).</p>
          <p>• <strong>Snubber RCD:</strong> indispensável na prática para absorver o pico de tensão causado pela <em>indutância de dispersão</em> \\(L_{lk}\\) quando \\(Q_1\\) abre.</p>
        </div>
        ${SVGS_LISTA1_P2.flyback_circuito}
      </div>

      <div class="step-box">
        <div class="step-title">2. Etapas de Operação (ton e toff) e Balanço Volt-Segundo</div>
        ${SVGS_LISTA1_P2.flyback_etapas}
        <div class="step-desc">
          <p>• <strong>Etapa 1 (\\(t_{\\text{on}} = D T_s\\)):</strong> \\(Q_1\\) fechada, \\(D\\) bloqueado pela inversão de pontos. \\(v_{L1} = +V_G\\); a energia é armazenada no núcleo enquanto \\(C\\) alimenta a carga (\\(i_C = -I_o\\)).</p>
          <p>• <strong>Etapa 2 (\\(t_{\\text{off}} = (1-D) T_s\\)):</strong> \\(Q_1\\) aberta, \\(D\\) conduz. A polaridade inverte (efeito <em>flyback</em>), refletindo \\(v_{L1} = -\\frac{N_1}{N_2}V_o\\) ao primário e transferindo energia para \\(C\\) e \\(R\\).</p>
        </div>
        <div class="math-block">\\[ V_G D T_s - \\frac{N_1}{N_2} V_o (1 - D) T_s = 0 \\implies \\frac{V_o}{V_G} = \\frac{N_2}{N_1}\\cdot\\frac{D}{1 - D} \\]</div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Gráficos dos Slides — Formas de Onda em MCC</div>
        ${SVGS_LISTA1_P2.flyback_formas_onda}
        <div class="step-desc">
          <p>• <strong>\\(v_{L1}\\) e \\(i_L\\):</strong> \\(v_{L1}\\) retangular entre \\(+V_G\\) e \\(-\\frac{N_1}{N_2}V_o\\); \\(i_L\\) triangular contínua no primário.</p>
          <p>• <strong>\\(i_Q\\) e \\(i_D\\):</strong> \\(i_Q\\) conduz \\(i_L\\) em \\(t_{\\text{on}}\\); \\(i_D\\) conduz \\(\\frac{N_1}{N_2}i_L\\) em \\(t_{\\text{off}}\\) (ambas pulsadas).</p>
          <p>• <strong>\\(v_C(t)\\):</strong> exatamente como no Buck-Boost — <strong>reta decrescente</strong> em \\(t_{\\text{on}}\\) e <strong>parábola côncava para baixo</strong> em \\(t_{\\text{off}}\\).</p>
        </div>
      </div>
    `
  },

  {
    id: "comparativo_p2",
    sigla: "07",
    nomeCurto: "Tabela Comparativa (P2)",
    subtitulo: "Resumo Geral • Aulas 9+",
    grupo: "sala",
    tag: "Folha de Revisão Rápida — P2",
    titulo: "Quadro Comparativo Completo das Topologias (Aulas 9, 10, 11+)",
    resumoDireto: "Todas as topologias CC-CC lado a lado para memorizar rapidamente ganhos, níveis de vL, formato de vC(t), fórmulas de L e C e esforços nos semicondutores.",
    simular: null,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Comparativo de Ganho, Correntes e Formas de Onda</div>
        <div class="table-responsive">
          <table class="slides-comp-table">
            <thead>
              <tr>
                <th>Topologia</th>
                <th>Função</th>
                <th>Ganho \\(V_o / V_g\\)</th>
                <th>\\(v_L\\) (\\(t_{\\text{on}}\\) / \\(t_{\\text{off}}\\))</th>
                <th>Entrada / Saída</th>
                <th>Formato de \\(v_C(t)\\)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Buck (MCC)</strong></td>
                <td>Abaixador</td>
                <td>\\(D\\)</td>
                <td>\\(V_g - V_o\\) / \\(-V_o\\)</td>
                <td>Pulsada / <strong>Contínua</strong></td>
                <td><strong>Parábola</strong> / <strong>Parábola</strong></td>
              </tr>
              <tr>
                <td><strong>Buck (MCD)</strong></td>
                <td>Abaixador (\\(L < L_{\\text{crít}}\\))</td>
                <td>\\(\\dfrac{D^2}{D^2 + \\frac{2LI_o}{V_g T_s}}\\)</td>
                <td>\\(V_g-V_o\\) / \\(-V_o\\) / \\(0\\)</td>
                <td>Pulsada / Descontínua</td>
                <td>Maior ripple e picos</td>
              </tr>
              <tr>
                <td><strong>Boost (MCC)</strong></td>
                <td>Elevador</td>
                <td>\\(\\dfrac{1}{1 - D}\\)</td>
                <td>\\(+V_g\\) / \\(V_g - V_o\\)</td>
                <td><strong>Contínua</strong> / Pulsada</td>
                <td><strong>Reta</strong> / <strong>Parábola</strong></td>
              </tr>
              <tr>
                <td><strong>Buck-Boost (MCC)</strong></td>
                <td>Abaix./Elev. Inversor</td>
                <td>\\(-\\dfrac{D}{1 - D}\\)</td>
                <td>\\(+V_g\\) / \\(-|V_o|\\)</td>
                <td>Pulsada / Pulsada</td>
                <td><strong>Reta</strong> / <strong>Parábola</strong></td>
              </tr>
              <tr>
                <td><strong>Flyback (MCC)</strong></td>
                <td>Isolado (Abaix./Elev.)</td>
                <td>\\(\\dfrac{N_2}{N_1}\\dfrac{D}{1 - D}\\)</td>
                <td>\\(+V_G\\) / \\(-\\frac{N_1}{N_2}V_o\\)</td>
                <td>Pulsada / Pulsada</td>
                <td><strong>Reta</strong> / <strong>Parábola</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">2. Comparativo de Dimensionamento (L, C, Lcrít) e Esforços</div>
        <div class="table-responsive">
          <table class="slides-comp-table">
            <thead>
              <tr>
                <th>Topologia</th>
                <th>Corrente Média \\(I_L\\)</th>
                <th>Indutor \\(L\\)</th>
                <th>Capacitor \\(C\\)</th>
                <th>\\(L_{\\text{crít}}\\)</th>
                <th>Tensão Máx. \\(Q_1\\) / \\(D_1\\)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Buck (MCC)</strong></td>
                <td>\\(I_o\\)</td>
                <td>\\(\\dfrac{(V_g - V_o)D}{f_s\\,\\Delta i_L}\\)</td>
                <td>\\(\\dfrac{\\Delta i_L}{8\\,f_s\\,\\Delta V_o}\\)</td>
                <td>\\(\\dfrac{(1-D)R}{2f_s}\\)</td>
                <td>\\(V_g\\) / \\(V_g\\)</td>
              </tr>
              <tr>
                <td><strong>Boost (MCC)</strong></td>
                <td>\\(I_g = \\dfrac{I_o}{1-D}\\)</td>
                <td>\\(\\dfrac{V_g\\,D}{f_s\\,\\Delta i_L}\\)</td>
                <td>\\(\\dfrac{I_o\\,D}{f_s\\,\\Delta V_o}\\)</td>
                <td>\\(\\dfrac{D(1-D)^2 R}{2f_s}\\)</td>
                <td>\\(V_o\\) / \\(V_o\\)</td>
              </tr>
              <tr>
                <td><strong>Buck-Boost (MCC)</strong></td>
                <td>\\(I_g + I_o = \\dfrac{I_o}{1-D}\\)</td>
                <td>\\(\\dfrac{V_g\\,D}{f_s\\,\\Delta i_L}\\)</td>
                <td>\\(\\dfrac{I_o\\,D}{f_s\\,\\Delta V_o}\\)</td>
                <td>\\(\\dfrac{(1-D)^2 R}{2f_s}\\)</td>
                <td>\\(V_g+|V_o|\\) / \\(V_g+|V_o|\\)</td>
              </tr>
              <tr>
                <td><strong>Flyback (MCC)</strong></td>
                <td>\\(\\dfrac{I_G}{D}\\)</td>
                <td>\\(\\dfrac{V_G\\,D}{f_s\\,\\Delta i_L}\\)</td>
                <td>\\(\\dfrac{I_o\\,D}{f_s\\,\\Delta V_o}\\)</td>
                <td>\\(\\left(\\dfrac{N_1}{N_2}\\right)^2\\dfrac{(1-D)^2 R}{2f_s}\\)</td>
                <td>\\(\\dfrac{V_G}{1-D}\\) / \\(\\dfrac{V_o}{D}\\)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="step-box">
        <div class="step-title">3. Dicas Rápidas para Não Errar na P2</div>
        <div class="step-desc">
          <p>• <strong>Capacitor \\(C\\):</strong> apenas no <strong>Buck</strong> entra o fator \\(8\\) (\\(C = \\frac{\\Delta i_L}{8 f_s \\Delta V_o}\\)). Em <strong>Boost, Buck-Boost e Flyback</strong> a fórmula é idêntica: \\(C = \\frac{I_o D}{f_s \\Delta V_o}\\).</p>
          <p>• <strong>Indutor \\(L\\):</strong> em <strong>Boost, Buck-Boost e Flyback</strong> a fórmula também é idêntica: \\(L = \\frac{V_g D}{f_s \\Delta i_L}\\). Apenas no <strong>Buck</strong> entra \\((V_g - V_o)\\) no numerador.</p>
          <p>• <strong>Picos de \\(v_C(t)\\):</strong> no <strong>Buck</strong>, mínimo em \\(DT/2\\) e máximo em \\((1+D)T/2\\). Em <strong>Boost, Buck-Boost e Flyback</strong>, máximo em \\(0\\) e \\(T\\) e mínimo em \\(DT\\).</p>
        </div>
      </div>
    `
  },
  {
    id: "gradador_fase",
    sigla: "CA-1",
    nomeCurto: "Gradador — Ângulo de Fase",
    subtitulo: "Conversor CA-CA • Slides 1–15",
    grupo: "sala",
    tag: "Conversor CA-CA • Direto",
    titulo: "Conversores CA-CA: Gradador Monofásico (Ângulo de Fase — Cargas R e RL)",
    resumoDireto: "Conversor CA-CA direto (sem estágio CC intermediário) que controla o valor eficaz da tensão na carga atrasando o disparo do TRIAC ou dos dois SCRs em um ângulo \\(\\alpha\\) a cada semiciclo. Mantém a frequência da rede.",
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Tensão eficaz na carga resistiva (\\(\\alpha\\) em rad)</span>\\( V_{R,\\text{ef}} = \\dfrac{V_p}{\\sqrt{2}}\\sqrt{1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\operatorname{sen}(2\\alpha)}{2\\pi}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente eficaz na carga resistiva</span>\\( I_{R,\\text{ef}} = \\dfrac{V_{R,\\text{ef}}}{R} = \\dfrac{V_p}{R\\sqrt{2}}\\sqrt{1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\operatorname{sen}(2\\alpha)}{2\\pi}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente média e eficaz em cada tiristor (SCR)</span>\\( I_{T,\\text{med}} = \\dfrac{V_p}{2\\pi R}(1 + \\cos\\alpha) \\qquad I_{T,\\text{ef}} = \\dfrac{V_p}{2R}\\sqrt{1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\operatorname{sen}(2\\alpha)}{2\\pi}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Potência aparente e Fator de Potência</span>\\( S = V_{g,\\text{ef}} \\cdot I_{R,\\text{ef}} \\qquad F_P = \\dfrac{P_R}{S} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Carga RL (ângulo de extinção \\(\\beta\\) e ábaco \\(I_{\\text{efp}}\\))</span>\\( V_{o,\\text{ef}} = V_p\\sqrt{\\dfrac{\\beta - \\alpha}{2\\pi} + \\dfrac{\\operatorname{sen}(2\\alpha) - \\operatorname{sen}(2\\beta)}{2\\pi}} \\qquad I_{o,\\text{ef}} = \\dfrac{V_p}{\\sqrt{R^2 + X_L^2}} I_{\\text{efp}} \\)</div>
      </div>
    `,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Conceito, Aplicações e Estruturas (Slides 2 a 4)</div>
        <div class="step-desc">
          <p><strong>Gradadores (Variadores de Tensão Alternada):</strong> conversores estáticos destinados a controlar o fluxo de energia variando o <strong>valor eficaz</strong> da tensão aplicada à carga, com <strong>conversão CA direta</strong> (sem estágio CC intermediário).</p>
          <p><strong>Aplicações citadas nos slides:</strong> controle de intensidade luminosa de lâmpadas incandescentes; controle de temperatura (aquecimento, chuveiros, fornos); partida suave de motores de indução (<em>soft-starters</em>).</p>
          <p><strong>TRIAC vs. 2 SCRs em antiparalelo:</strong> circuitos com correntes de <strong>até 50 A</strong> usam <strong>TRIAC</strong> (encapsulamento único, 1 terminal de controle). Para correntes maiores (<strong>&gt; 50 A</strong>) usam-se <strong>dois SCRs em antiparalelo</strong> (facilita a dissipação de potência e permite controle independente de cada dispositivo).</p>
        </div>
        ${SVGS_LISTA3_P2.gradador_circuitos}
      </div>

      <div class="step-box">
        <div class="step-title">2. Princípio de Operação em Duas Etapas e Harmônicos (Slides 5 e 8)</div>
        <div class="step-desc">
          <p>Equivalente a um retificador controlado de meia onda em cada semiciclo: na <strong>Etapa 1</strong> (\\(\\alpha\\) a \\(\\pi\\)), \\(T_1\\) conduz o semiciclo positivo; na <strong>Etapa 2</strong> (\\(\\pi + \\alpha\\) a \\(2\\pi\\)), \\(T_2\\) conduz o semiciclo negativo. O corte abrupto da senoide introduz <strong>componentes harmônicas</strong> (\\(I_3, I_5, I_7\\ldots\\)), causando aumento das perdas (\\(I_{\\text{ef}} = \\sqrt{I_0^2 + \\sum I_n^2/2}\\)).</p>
        </div>
        ${SVGS_LISTA3_P2.controle_angulo_fase}
      </div>

      <div class="step-box">
        <div class="step-title">3. Exercício Resolvido dos Slides 9–11 (Carga Resistiva R)</div>
        <div class="step-desc"><p><strong>Dados:</strong> \\(V_{g,\\text{ef}} = 220\\text{ V}\\) (\\(V_p = 220\\sqrt{2}\\)), \\(f = 60\\text{ Hz}\\), \\(R = 15\\,\\Omega\\), \\(\\alpha = 90^\\circ = \\pi/2\\text{ rad}\\).</p></div>
        <div class="math-block">\\[ V_{R,\\text{ef}} = \\frac{V_p}{\\sqrt{2}}\\sqrt{1 - \\frac{\\pi/2}{\\pi} + \\frac{\\operatorname{sen}(\\pi)}{2\\pi}} = 220\\sqrt{0{,}5} = 155{,}6\\text{ V} \\qquad I_{R,\\text{ef}} = \\frac{155{,}6}{15} = 10{,}37\\text{ A} \\]</div>
        <div class="math-block">\\[ P_R = R \\cdot I_{R,\\text{ef}}^2 = 15 \\cdot (10{,}37)^2 = 1613{,}33\\text{ W} \\qquad I_{T,\\text{med}} = \\frac{220\\sqrt{2}}{2\\pi \\cdot 15}(1 + \\cos(\\pi/2)) = 3{,}30\\text{ A} \\]</div>
        <div class="math-block">\\[ I_{T,\\text{ef}} = \\frac{220\\sqrt{2}}{2 \\cdot 15}\\sqrt{0{,}5} = 7{,}33\\text{ A} \\qquad S = 220 \\cdot 10{,}37 = 2281{,}4\\text{ VA} \\qquad F_P = \\frac{1613{,}33}{2281{,}4} = 0{,}707 \\]</div>
      </div>

      <div class="step-box">
        <div class="step-title">4. Operação com Carga RL e Exercício do Slide 15 (Uso do Ábaco)</div>
        <div class="step-desc">
          <p>Com carga indutiva \\(RL\\), a corrente não zera em \\(\\pi\\) — ela continua conduzindo até o <strong>ângulo de extinção \\(\\beta\\)</strong>. Como a integral da corrente é complexa, usa-se a tabela/ábaco de \\(I_{\\text{efp}}(\\alpha, \\cos\\phi)\\).</p>
          <p><strong>Exercício do Slide 15:</strong> \\(R = 10\\,\\Omega\\), \\(L = 0{,}02\\text{ H}\\), \\(V_g = 127\\text{ V}\\), \\(f = 60\\text{ Hz}\\), \\(\\alpha = 100^\\circ\\):</p>
        </div>
        <div class="math-block">\\[ X_L = 2\\pi f L = 2\\pi \\cdot 60 \\cdot 0{,}02 = 7{,}54\\,\\Omega \\qquad Z = \\sqrt{10^2 + 7{,}54^2} = 12{,}52\\,\\Omega \\]</div>
        <div class="math-block">\\[ \\phi = \\arctan\\left(\\frac{7{,}54}{10}\\right) = 37{,}0^\\circ \\implies \\cos\\phi = 0{,}80 \\xrightarrow{\\text{Tabela (Slide 14), } \\alpha=100^\\circ} I_{\\text{efp}} = 0{,}3665 \\]</div>
        <div class="math-block">\\[ I_{o,\\text{ef}} = \\frac{127\\sqrt{2}}{12{,}52}\\cdot 0{,}3665 = 5{,}25\\text{ A} \\qquad P_R = 10\\cdot(5{,}25)^2 = 276\\text{ W} \\qquad S = 127\\cdot 5{,}25 = 667\\text{ VA} \\implies F_P = \\frac{276}{667} = 0{,}41 \\]</div>
      </div>
    `
  },
  {
    id: "gradador_ciclos",
    sigla: "CA-2",
    nomeCurto: "Gradador — Ciclos Inteiros",
    subtitulo: "Conversor CA-CA • Slides 16–18",
    grupo: "sala",
    tag: "Conversor CA-CA • Direto",
    titulo: "Conversores CA-CA: Controle por Ciclos Inteiros (Trem de Pulsos)",
    resumoDireto: "Libera N ciclos completos da rede e bloqueia M ciclos completos chaveando sempre no zero. Não gera distorção harmônica e mantém fator de potência unitário em carga resistiva, sendo ideal para sistemas de dinâmica lenta.",
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Tensão eficaz na carga (\\(N\\) ligados, \\(M\\) desligados)</span>\\( V_{o,\\text{ef}} = V_{g,\\text{ef}}\\sqrt{\\dfrac{N}{N + M}} = \\dfrac{V_p}{\\sqrt{2}}\\sqrt{\\dfrac{N}{N + M}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente eficaz e potência média (carga \\(R\\))</span>\\( I_{o,\\text{ef}} = \\dfrac{V_{o,\\text{ef}}}{R} \\qquad P_o = \\dfrac{V_{o,\\text{ef}}^2}{R} = P_{\\text{máx}}\\cdot\\dfrac{N}{N + M} \\)</div>
      </div>
    `,
    blocos: `
      <div class="step-box">
        <div class="step-title">1. Características Principais (Slide 16)</div>
        <div class="step-desc">
          <p>• <strong>Aplicação:</strong> sistemas de <strong>dinâmica lenta</strong> (fornos, aquecedores, estufas térmicas).</p>
          <p>• <strong>Qualidade de energia:</strong> como o disparo e o bloqueio ocorrem sempre no cruzamento por zero da senoide, <strong>não há distorção harmônica</strong>.</p>
          <p>• <strong>Fator de Potência:</strong> <strong>unitário</strong> (para carga resistiva pura).</p>
        </div>
        ${SVGS_LISTA3_P2.controle_ciclos_inteiros}
      </div>

      <div class="step-box">
        <div class="step-title">2. Exercício Resolvido dos Slides 17–18</div>
        <div class="step-desc"><p><strong>Dados:</strong> gradador com controle por ciclos inteiros, \\(V_{g,\\text{ef}} = 220\\text{ V}\\), \\(R = 25\\,\\Omega\\), \\(f = 60\\text{ Hz}\\), \\(T = N + M = 6\\) ciclos, \\(N = 3\\), \\(M = 3\\).</p></div>
        <div class="math-block">\\[ V_{o,\\text{ef}} = V_{g,\\text{ef}}\\sqrt{\\frac{N}{N + M}} = 220\\sqrt{\\frac{3}{6}} = 220 \\cdot 0{,}7071 = 155{,}56\\text{ V} \\]</div>
        <div class="math-block">\\[ I_{o,\\text{ef}} = \\frac{V_{o,\\text{ef}}}{R} = \\frac{155{,}56}{25} = 6{,}22\\text{ A} \\quad (\\approx 6{,}2\\text{ A nos slides}) \\]</div>
      </div>
    `
  }
];

let estadoSlidesP2 = {
  selecionadoId: "fundamentos_pwm"
};

function renderizarMathSlides(el) {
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

export function renderizarSlidesP2() {
  const container = document.getElementById("secao-slides-p2");
  if (!container) return;

  let idxAtivo = TOPOLOGIAS_SLIDES_P2.findIndex(t => t.id === estadoSlidesP2.selecionadoId);
  if (idxAtivo === -1) {
    idxAtivo = 0;
    estadoSlidesP2.selecionadoId = TOPOLOGIAS_SLIDES_P2[0].id;
  }

  const top = TOPOLOGIAS_SLIDES_P2[idxAtivo];
  const topAnterior = idxAtivo > 0 ? TOPOLOGIAS_SLIDES_P2[idxAtivo - 1] : null;
  const topProxima = idxAtivo < TOPOLOGIAS_SLIDES_P2.length - 1 ? TOPOLOGIAS_SLIDES_P2[idxAtivo + 1] : null;

  const sidebarItemsHTML = TOPOLOGIAS_SLIDES_P2.map(item => {
    const isActive = item.id === top.id;
    return `
      <button type="button" class="study-sidebar-item ${isActive ? "active" : ""}" onclick="selecionarTopologiaSlidesP2('${item.id}')" aria-current="${isActive ? "true" : "false"}">
        <span class="study-sidebar-num">${item.sigla}</span>
        <span class="study-sidebar-info">
          <span class="study-sidebar-name">${item.nomeCurto}</span>
          <span class="study-sidebar-sub">${item.subtitulo}</span>
        </span>
        <span class="study-sidebar-arrow">&rsaquo;</span>
      </button>
    `;
  }).join("");

  const btnSimularHTML = top.simular
    ? `<button type="button" class="btn-study-sim" onclick="simularTopologiaSlidesP2('${top.id}')">Simular no Osciloscópio</button>`
    : "";

  const memorialHTML = top.memorial
    ? `<div class="study-memorial-box">
        <div class="study-memorial-label">Resumo de Equações (Slides do Professor)</div>
        ${top.memorial}
      </div>`
    : "";

  const cardHTML = `
    <article class="card study-ex-card" data-slide-id="${top.id}">
      <div class="study-ex-header">
        <div class="study-ex-title-group">
          <span class="study-tag study-tag-${top.grupo}">${top.tag}</span>
          <h3 class="study-ex-title">${top.titulo}</h3>
        </div>
        <div class="study-ex-actions">
          ${btnSimularHTML}
        </div>
      </div>

      <div class="slides-resumo-banner">
        <strong>Ideia central:</strong> ${top.resumoDireto}
      </div>

      ${memorialHTML}

      <div class="study-passos-wrapper" style="border-top: none; padding-top: 4px;">
        ${top.blocos}
      </div>

      <div class="study-nav-footer">
        <button type="button" class="btn-study-nav" ${topAnterior ? `onclick="selecionarTopologiaSlidesP2('${topAnterior.id}')"` : "disabled"}>
          &larr; Anterior${topAnterior ? ` (${topAnterior.nomeCurto})` : ""}
        </button>
        <span class="study-nav-counter">Tópico ${idxAtivo + 1} de ${TOPOLOGIAS_SLIDES_P2.length}</span>
        <button type="button" class="btn-study-nav" ${topProxima ? `onclick="selecionarTopologiaSlidesP2('${topProxima.id}')"` : "disabled"}>
          Próximo${topProxima ? ` (${topProxima.nomeCurto})` : ""} &rarr;
        </button>
      </div>
    </article>
  `;

  container.innerHTML = `
    <div class="card study-toolbar-card">
      <div class="study-toolbar-top" style="margin-bottom: 0;">
        <div>
          <div class="card-title" style="margin-bottom: 4px;">Conteúdo dos Slides — Aulas 9, 10, 11 em diante (Resumo P2)</div>
          <div style="font-size: 0.86rem; color: var(--text-muted);">
            Conceitos, etapas de operação, gráficos explicados e equações resumidas passadas pelo professor. As fotos do quadro/caderno continuam separadas em <strong>Aulas em Sala — P2</strong>.
          </div>
        </div>
      </div>
    </div>

    <div class="study-workspace">
      <aside class="study-sidebar" aria-label="Topologias dos slides (Aulas 9+)">
        <div class="study-sidebar-title">
          <span>Topologias (Aulas 9+)</span>
          <button type="button" class="btn-sidebar-toggle" onclick="toggleStudySidebar('secao-slides-p2')" title="Ocultar painel lateral">
            Ocultar
          </button>
        </div>
        <div class="study-sidebar-list">
          ${sidebarItemsHTML}
        </div>
      </aside>

      <div class="study-main-pane">
        <div class="study-reopen-bar">
          <button type="button" class="btn-sidebar-reopen" onclick="toggleStudySidebar('secao-slides-p2')">
            Mostrar Lista de Topologias (${TOPOLOGIAS_SLIDES_P2.length})
          </button>
        </div>
        ${cardHTML}
      </div>
    </div>
  `;

  renderizarMathSlides(container);
}

export function selecionarTopologiaSlidesP2(id) {
  estadoSlidesP2.selecionadoId = id;
  renderizarSlidesP2();
}

export function obterConfigSimulacaoSlidesP2(id) {
  const item = TOPOLOGIAS_SLIDES_P2.find(t => t.id === id);
  return item ? item.simular : null;
}
