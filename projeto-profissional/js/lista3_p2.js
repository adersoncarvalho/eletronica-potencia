// ============================================================================
// MÓDULO DE ESTUDO — LISTA 3 P2 (CONVERSORES CA-CA — GRADADORES MONOFÁSICOS)
// ============================================================================

export const SVGS_LISTA3_P2 = {
  gradador_circuitos: `
    <svg viewBox="0 0 560 192" class="study-svg" role="img" aria-label="Circuitos do Gradador Monofásico com TRIAC e com dois SCRs em antiparalelo">
      <!-- ==================== 1) TRIAC (padrão Slide 4) ==================== -->
      <rect x="6" y="6" width="268" height="180" rx="8" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="140" y="23" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">1) Gradador com TRIAC (até 50 A)</text>

      <!-- Fonte CA vG(t) -->
      <circle cx="52" cy="100" r="15" fill="none" stroke="var(--accent)" stroke-width="2"/>
      <path d="M44,100 Q48,92 52,100 Q56,108 60,100" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="30" y="104" fill="var(--text-title)" font-size="10.5" font-weight="bold" text-anchor="end">vG(t)</text>

      <!-- Fios da malha -->
      <line x1="52" y1="85" x2="52" y2="62" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="52" y1="62" x2="118" y2="62" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="146" y1="62" x2="218" y2="62" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="52" y1="115" x2="52" y2="148" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="52" y1="148" x2="218" y2="148" stroke="var(--text-main)" stroke-width="2"/>

      <!-- Símbolo clássico do TRIAC (dois triângulos preenchidos empilhados + gatilho G) -->
      <line x1="118" y1="48" x2="118" y2="76" stroke="#f0883e" stroke-width="2.4"/>
      <line x1="146" y1="48" x2="146" y2="76" stroke="#f0883e" stroke-width="2.4"/>
      <!-- Triângulo superior apontando para a direita -->
      <polygon points="118,48 118,62 146,55" fill="#f0883e"/>
      <!-- Triângulo inferior apontando para a esquerda -->
      <polygon points="146,62 146,76 118,69" fill="#f0883e"/>
      <!-- Terminal de gatilho G (L descendo do lado esquerdo, como no Slide 4) -->
      <polyline points="118,74 111,81 111,94" fill="none" stroke="#f0883e" stroke-width="2"/>
      <text x="105" y="96" fill="#f0883e" font-size="9.5" font-weight="bold" text-anchor="end">G</text>
      <text x="132" y="42" fill="#f0883e" font-size="10.5" font-weight="bold" text-anchor="middle">T1 (TRIAC)</text>

      <!-- Seta de corrente io(t) FORA da linha -->
      <line x1="166" y1="51" x2="196" y2="51" stroke="#10b981" stroke-width="1.8"/>
      <polygon points="192,47 200,51 192,55" fill="#10b981"/>
      <text x="182" y="45" fill="#10b981" font-size="9.5" font-weight="bold" text-anchor="middle">io(t)</text>

      <!-- Carga Ro + polaridade vo -->
      <line x1="218" y1="62" x2="218" y2="80" stroke="var(--text-main)" stroke-width="2"/>
      <polyline points="218,80 211,85 225,91 211,97 225,103 211,109 225,115 218,120" fill="none" stroke="#2ea043" stroke-width="2.1"/>
      <line x1="218" y1="120" x2="218" y2="148" stroke="var(--text-main)" stroke-width="2"/>
      <text x="205" y="104" fill="#2ea043" font-size="10" font-weight="bold" text-anchor="end">Ro</text>
      <text x="242" y="80" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">+</text>
      <text x="242" y="104" fill="var(--text-title)" font-size="10.5" font-weight="bold" text-anchor="middle">vo</text>
      <text x="242" y="128" fill="#f85149" font-size="11" font-weight="bold" text-anchor="middle">−</text>
      <text x="140" y="172" fill="var(--text-muted)" font-size="9" text-anchor="middle">Encapsulamento único • 1 terminal de controle</text>

      <!-- ==================== 2) DOIS SCRs EM ANTIPARALELO (padrão Slide 4) ==================== -->
      <rect x="286" y="6" width="268" height="180" rx="8" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="420" y="23" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">2) Gradador com 2 SCRs (&gt; 50 A)</text>

      <!-- Fonte CA vG(t) -->
      <circle cx="332" cy="100" r="15" fill="none" stroke="var(--accent)" stroke-width="2"/>
      <path d="M324,100 Q328,92 332,100 Q336,108 340,100" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="310" y="104" fill="var(--text-title)" font-size="10.5" font-weight="bold" text-anchor="end">vG(t)</text>

      <!-- Fios da malha -->
      <line x1="332" y1="85" x2="332" y2="68" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="332" y1="68" x2="372" y2="68" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="444" y1="68" x2="500" y2="68" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="332" y1="115" x2="332" y2="148" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="332" y1="148" x2="500" y2="148" stroke="var(--text-main)" stroke-width="2"/>

      <!-- Retângulo paralelo dos 2 SCRs com nós -->
      <circle cx="372" cy="68" r="3" fill="var(--text-title)"/>
      <circle cx="444" cy="68" r="3" fill="var(--text-title)"/>
      <line x1="372" y1="48" x2="372" y2="88" stroke="var(--text-main)" stroke-width="1.9"/>
      <line x1="444" y1="48" x2="444" y2="88" stroke="var(--text-main)" stroke-width="1.9"/>

      <!-- SCR T1 (ramo superior, aponta para direita — gatilho saindo do centro da barra do catodo) -->
      <line x1="372" y1="48" x2="396" y2="48" stroke="var(--text-main)" stroke-width="1.9"/>
      <polygon points="396,39 396,57 418,48" fill="#e3b341"/>
      <line x1="418" y1="39" x2="418" y2="57" stroke="#e3b341" stroke-width="2.5"/>
      <polyline points="418,48 425,41 425,32" fill="none" stroke="#e3b341" stroke-width="1.8"/>
      <line x1="418" y1="48" x2="444" y2="48" stroke="var(--text-main)" stroke-width="1.9"/>
      <text x="407" y="34" fill="#e3b341" font-size="9.5" font-weight="bold" text-anchor="middle">T1</text>
      <text x="431" y="36" fill="#e3b341" font-size="8.5" font-weight="bold">G1</text>

      <!-- SCR T2 (ramo inferior, aponta para esquerda — gatilho saindo do centro da barra do catodo) -->
      <line x1="372" y1="88" x2="398" y2="88" stroke="var(--text-main)" stroke-width="1.9"/>
      <line x1="398" y1="79" x2="398" y2="97" stroke="#58a6ff" stroke-width="2.5"/>
      <polygon points="420,79 420,97 398,88" fill="#58a6ff"/>
      <polyline points="398,88 391,95 391,104" fill="none" stroke="#58a6ff" stroke-width="1.8"/>
      <line x1="420" y1="88" x2="444" y2="88" stroke="var(--text-main)" stroke-width="1.9"/>
      <text x="411" y="109" fill="#58a6ff" font-size="9.5" font-weight="bold" text-anchor="middle">T2</text>
      <text x="386" y="107" fill="#58a6ff" font-size="8.5" font-weight="bold" text-anchor="end">G2</text>

      <!-- Seta de corrente io(t) FORA da linha -->
      <line x1="454" y1="57" x2="484" y2="57" stroke="#10b981" stroke-width="1.8"/>
      <polygon points="480,53 488,57 480,61" fill="#10b981"/>
      <text x="470" y="51" fill="#10b981" font-size="9.5" font-weight="bold" text-anchor="middle">io(t)</text>

      <!-- Carga Ro + polaridade vo -->
      <line x1="500" y1="68" x2="500" y2="82" stroke="var(--text-main)" stroke-width="2"/>
      <polyline points="500,82 493,87 507,93 493,99 507,105 493,111 507,117 500,122" fill="none" stroke="#2ea043" stroke-width="2.1"/>
      <line x1="500" y1="122" x2="500" y2="148" stroke="var(--text-main)" stroke-width="2"/>
      <text x="487" y="106" fill="#2ea043" font-size="10" font-weight="bold" text-anchor="end">Ro</text>
      <text x="524" y="82" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">+</text>
      <text x="524" y="106" fill="var(--text-title)" font-size="10.5" font-weight="bold" text-anchor="middle">vo</text>
      <text x="524" y="130" fill="#f85149" font-size="11" font-weight="bold" text-anchor="middle">−</text>
      <text x="420" y="172" fill="var(--text-muted)" font-size="9" text-anchor="middle">Facilita dissipação • controle independente</text>
    </svg>
  `,

  controle_angulo_fase: `
    <svg viewBox="0 0 540 218" class="study-svg" role="img" aria-label="Formas de onda do controle por ângulo de fase em gradador monofásico">
      <!-- 1. Tensão da rede vg(t) + tensão na carga vo(t) -->
      <text x="10" y="20" fill="#58a6ff" font-size="11" font-weight="bold">vo(t)</text>
      <line x1="60" y1="74" x2="514" y2="74" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="60" y1="16" x2="60" y2="132" stroke="var(--text-muted)" stroke-width="1.1"/>

      <!-- Senoide completa da rede vg(t) tracejada (período = 220px -> 1 semiciclo = 110px) -->
      <path d="M60,74 Q115,0 170,74 Q225,148 280,74 Q335,0 390,74 Q445,148 500,74" fill="none" stroke="var(--text-muted)" stroke-width="1.3" stroke-dasharray="4,3"/>

      <!-- Área sombreada conduzindo (alpha = 40px ~ 65°) -->
      <!-- Semiciclo +1: x=100..170 -->
      <path d="M100,74 L100,40 Q135,20 170,74 Z" fill="rgba(16, 185, 129, 0.22)"/>
      <!-- Semiciclo -1: x=210..280 -->
      <path d="M210,74 L210,108 Q245,128 280,74 Z" fill="rgba(245, 158, 11, 0.22)"/>
      <!-- Semiciclo +2: x=320..390 -->
      <path d="M320,74 L320,40 Q355,20 390,74 Z" fill="rgba(16, 185, 129, 0.22)"/>
      <!-- Semiciclo -2: x=430..500 -->
      <path d="M430,74 L430,108 Q465,128 500,74 Z" fill="rgba(245, 158, 11, 0.22)"/>

      <!-- Curva vo(t) efetiva -->
      <path d="M60,74 L100,74 L100,40 Q135,20 170,74 L210,74 L210,108 Q245,128 280,74 L320,74 L320,40 Q355,20 390,74 L430,74 L430,108 Q465,128 500,74" fill="none" stroke="#10b981" stroke-width="2.5"/>

      <!-- Cotas de ângulo alpha -->
      <line x1="100" y1="24" x2="100" y2="194" stroke="#f0883e" stroke-width="1" stroke-dasharray="2,3"/>
      <line x1="210" y1="24" x2="210" y2="194" stroke="#f0883e" stroke-width="1" stroke-dasharray="2,3"/>
      <line x1="320" y1="24" x2="320" y2="194" stroke="#f0883e" stroke-width="1" stroke-dasharray="2,3"/>
      <line x1="430" y1="24" x2="430" y2="194" stroke="#f0883e" stroke-width="1" stroke-dasharray="2,3"/>
      <text x="80" y="67" fill="#f0883e" font-size="9.5" font-weight="bold" text-anchor="middle">α</text>
      <text x="190" y="67" fill="#f0883e" font-size="9.5" font-weight="bold" text-anchor="middle">α</text>
      <text x="135" y="30" fill="#10b981" font-size="9" font-weight="bold" text-anchor="middle">T1 / TRIAC</text>
      <text x="245" y="130" fill="#f59e0b" font-size="9" font-weight="bold" text-anchor="middle">T2 / TRIAC</text>
      <text x="54" y="34" fill="var(--text-muted)" font-size="9" text-anchor="end">+Vp</text>
      <text x="54" y="77" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="54" y="122" fill="var(--text-muted)" font-size="9" text-anchor="end">−Vp</text>

      <!-- 2. Pulsos de disparo iG -->
      <text x="10" y="164" fill="#f0883e" font-size="10.5" font-weight="bold">iG(t)</text>
      <line x1="60" y1="190" x2="514" y2="190" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="60" y1="152" x2="60" y2="190" stroke="var(--text-muted)" stroke-width="1.1"/>
      <polyline points="60,190 100,190 100,162 110,162 110,190 210,190 210,162 220,162 220,190 320,190 320,162 330,162 330,190 430,190 430,162 440,162 440,190 508,190" fill="none" stroke="#f0883e" stroke-width="2.2"/>

      <!-- Eixo ωt -->
      <text x="60" y="206" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="100" y="206" fill="#f0883e" font-size="9" font-weight="bold" text-anchor="middle">α</text>
      <text x="170" y="206" fill="var(--text-muted)" font-size="9" text-anchor="middle">π</text>
      <text x="210" y="206" fill="#f0883e" font-size="9" font-weight="bold" text-anchor="middle">π+α</text>
      <text x="280" y="206" fill="var(--text-muted)" font-size="9" text-anchor="middle">2π</text>
      <text x="390" y="206" fill="var(--text-muted)" font-size="9" text-anchor="middle">3π</text>
      <text x="500" y="206" fill="var(--text-muted)" font-size="9" text-anchor="middle">4π</text>
    </svg>
  `,

  controle_ciclos_inteiros: `
    <svg viewBox="0 0 540 164" class="study-svg" role="img" aria-label="Forma de onda do controle por ciclos inteiros com N ciclos ligados e M ciclos desligados">
      <text x="10" y="22" fill="#10b981" font-size="11" font-weight="bold">vo(t)</text>
      <line x1="56" y1="74" x2="516" y2="74" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="56" y1="16" x2="56" y2="126" stroke="var(--text-muted)" stroke-width="1.1"/>
      <text x="50" y="34" fill="var(--text-muted)" font-size="9" text-anchor="end">+Vp</text>
      <text x="50" y="77" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="50" y="120" fill="var(--text-muted)" font-size="9" text-anchor="end">−Vp</text>

      <!-- Fundo destacando tON (N=3 ciclos) e tOFF (M=2 ciclos) -->
      <rect x="56" y="24" width="216" height="98" fill="rgba(16, 185, 129, 0.08)"/>
      <rect x="272" y="24" width="144" height="98" fill="rgba(248, 81, 73, 0.06)"/>
      <rect x="416" y="24" width="96" height="98" fill="rgba(16, 185, 129, 0.08)"/>

      <!-- 3 ciclos completos ligados (72px por ciclo = 36px por semiciclo) -->
      <path d="M56,74 Q74,10 92,74 Q110,138 128,74 Q146,10 164,74 Q182,138 200,74 Q218,10 236,74 Q254,138 272,74" fill="none" stroke="#10b981" stroke-width="2.5"/>
      <!-- 2 ciclos desligados (zero) + referência tracejada -->
      <path d="M272,74 Q290,10 308,74 Q326,138 344,74 Q362,10 380,74 Q398,138 416,74" fill="none" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="272" y1="74" x2="416" y2="74" stroke="#f85149" stroke-width="2.6"/>
      <!-- Próximo ciclo ligado -->
      <path d="M416,74 Q434,10 452,74 Q470,138 488,74 Q500,32 512,56" fill="none" stroke="#10b981" stroke-width="2.5"/>

      <!-- Guias de transição no cruzamento por zero -->
      <line x1="272" y1="20" x2="272" y2="132" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3,2"/>
      <line x1="416" y1="20" x2="416" y2="132" stroke="#f59e0b" stroke-width="1.2" stroke-dasharray="3,2"/>
      <circle cx="56" cy="74" r="3.5" fill="#f59e0b"/>
      <circle cx="272" cy="74" r="3.5" fill="#f59e0b"/>
      <circle cx="416" cy="74" r="3.5" fill="#f59e0b"/>

      <!-- Rótulos -->
      <text x="164" y="20" fill="#10b981" font-size="9.8" font-weight="bold" text-anchor="middle">N ciclos ON (conduz inteiro)</text>
      <text x="344" y="20" fill="#f85149" font-size="9.8" font-weight="bold" text-anchor="middle">M ciclos OFF (vo = 0)</text>
      <text x="164" y="142" fill="#10b981" font-size="9" font-weight="bold" text-anchor="middle">tON = N·T</text>
      <text x="344" y="142" fill="#f85149" font-size="9" font-weight="bold" text-anchor="middle">tOFF = M·T</text>
      <text x="236" y="156" fill="var(--text-muted)" font-size="9" font-weight="bold" text-anchor="middle">Período de controle: Tc = (N + M)·T — chaveamento sempre no zero (baixo ruído)</text>
    </svg>
  `
};

const EXERCICIOS_LISTA3_P2 = [
  {
    id: 1,
    grupo: "conceito",
    tag: "Gradador Monofásico",
    titulo: "Exercício 1 — Circuito de um Gradador Monofásico",
    enunciado: `
      <p><strong>1)</strong> Desenhe o circuito de um gradador monofásico.</p>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Estrutura:</strong> Fonte CA senoidal \\(v_g(t)\\) em série com uma chave bidirecional (<strong>TRIAC</strong> ou <strong>dois SCRs em antiparalelo</strong>) e a carga \\(R_o\\).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Esquemático das Duas Estruturas do Gradador Monofásico</div>
        <div class="step-desc"><p>Como a tensão da rede alterna entre semiciclo positivo e negativo, o gradador precisa de uma chave capaz de conduzir corrente nos <strong>dois sentidos</strong>. Por isso ele pode ser montado com um <strong>TRIAC</strong> (1 gatilho) ou com <strong>dois SCRs em antiparalelo</strong> (\\(T_1\\) para o semiciclo positivo e \\(T_2\\) para o negativo):</p></div>
        ${SVGS_LISTA3_P2.gradador_circuitos}
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Fonte + Chave bidirecional + Carga:</strong> tudo em série.</li>
            <li><strong>Opção 1 (TRIAC):</strong> um único componente com 1 terminal de gatilho \\(G\\).</li>
            <li><strong>Opção 2 (2 SCRs):</strong> \\(T_1\\) e \\(T_2\\) em antiparalelo (um aponta para a direita e o outro para a esquerda), com gatilhos \\(G_1\\) e \\(G_2\\).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 2,
    grupo: "conceito",
    tag: "Conceito CA-CA",
    titulo: "Exercício 2 — Definição de Gradador, Conversão Direta e Frequência",
    enunciado: `
      <p><strong>2)</strong> Defina com suas palavras o que é um gradador. Por que a conversão CA-CA do gradador é direta? O que acontece com a frequência da tensão de saída em relação à da rede?</p>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Definição:</strong> Conversor CA-CA que controla o <strong>valor eficaz</strong> da tensão (e a potência) aplicada à carga.</div>
        <div><strong>Conversão direta:</strong> Converte CA em CA em <strong>um único estágio</strong>, sem barramento CC intermediário.</div>
        <div><strong>Frequência:</strong> Permanece <strong>igual à da rede</strong> (\\(f_o = f_{\\text{rede}}\\)).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Resposta Direta e Clara</div>
        <div class="step-desc">
          <p>O gradador é um conversor CA-CA que controla o valor eficaz da tensão — e, consequentemente, a potência — entregue a uma carga alimentada pela rede alternada. Sua conversão é chamada de <strong>direta</strong> porque transforma CA em CA em um único estágio, sem precisar retificar para CC e depois inverter novamente para CA. A frequência fundamental da tensão na carga continua <strong>exatamente igual à frequência da rede</strong> (por exemplo, \\(60\\text{ Hz}\\)), alterando-se apenas o valor eficaz.</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>O que controla:</strong> o valor eficaz da tensão \\(V_{o,\\text{ef}}\\) (e a potência na carga).</li>
            <li><strong>Por que é direta:</strong> vai de CA para CA direto, sem estágio/barramento CC no meio.</li>
            <li><strong>Frequência de saída:</strong> não muda — permanece igual à frequência da rede (\\(f_o = f_{\\text{rede}}\\)).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 3,
    grupo: "conceito",
    tag: "Aplicações",
    titulo: "Exercício 3 — Aplicações de Gradadores e Grandezas Controladas",
    enunciado: `
      <p><strong>3)</strong> Cite duas aplicações de gradadores e explique, para cada uma, qual grandeza física é controlada ao se variar o valor eficaz da tensão na carga.</p>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>1) Dimmer de iluminação:</strong> controla a <strong>intensidade luminosa (brilho)</strong> da lâmpada.</div>
        <div><strong>2) Aquecimento resistivo (fornos/chuveiros):</strong> controla a <strong>temperatura</strong> via potência dissipada (\\(P = V_{o,\\text{ef}}^2 / R\\)).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Duas Aplicações Práticas e a Grandeza Física Controlada</div>
        <div class="step-desc">
          <p><strong>1. Dimmer de iluminação (lâmpadas incandescentes/halógenas):</strong> ao variar o valor eficaz da tensão \\(V_{o,\\text{ef}}\\) aplicada ao filamento, varia-se a potência elétrica consumida, controlando a <strong>intensidade luminosa (brilho)</strong> emitida pela lâmpada.</p>
          <p><strong>2. Controle de aquecimento resistivo (chuveiros eletrônicos, fornos e aquecedores):</strong> como a potência dissipada na resistência é \\(P = V_{o,\\text{ef}}^2 / R\\), variar a tensão eficaz altera diretamente o calor gerado, controlando a <strong>temperatura</strong> da água ou do forno.</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Dimmer de lâmpada:</strong> varia \\(V_{o,\\text{ef}}\\) \\(\\Rightarrow\\) controla o <strong>brilho (intensidade luminosa)</strong>.</li>
            <li><strong>Chuveiro / forno resistivo:</strong> varia \\(V_{o,\\text{ef}}\\) \\(\\Rightarrow\\) controla a <strong>temperatura</strong>.</li>
            <li><strong>Bônus (outra opção):</strong> partida suave (soft-starter) ou ventilador \\(\\Rightarrow\\) controla <strong>corrente de partida / velocidade</strong>.</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 4,
    grupo: "conceito",
    tag: "TRIAC vs. SCRs",
    titulo: "Exercício 4 — Comparação: TRIAC vs. Dois SCRs em Antiparalelo",
    enunciado: `
      <p><strong>4)</strong> Compare as duas estruturas de gradador monofásico, com TRIAC e com dois SCRs em antiparalelo, quanto à faixa de corrente, ao número de terminais de controle e à dissipação de potência. Em que situação você escolheria cada uma?</p>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>TRIAC:</strong> correntes de <strong>até 50 A</strong> • <strong>1 gatilho</strong> (encapsulamento único, simples/barato) • dissipação concentrada em 1 invólucro.</div>
        <div><strong>2 SCRs antiparalelo:</strong> correntes <strong>acima de 50 A</strong> • <strong>2 gatilhos</strong> (controle independente) • facilita a dissipação de potência (dividida em 2 peças).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Comparação Direta e Critério de Escolha</div>
        <div class="step-desc">
          <p>O gradador com <strong>TRIAC</strong> é usado em circuitos com correntes de <strong>até 50 A</strong>, trazendo encapsulamento único e apenas <strong>1 terminal de controle (gatilho)</strong> — o que simplifica e barateia o disparo —, porém concentra toda a dissipação de potência dos dois semiciclos em um único componente. Já a estrutura com <strong>dois SCRs em antiparalelo</strong> é usada para <strong>correntes maiores (acima de 50 A)</strong>, <strong>facilita a dissipação de potência</strong> (cada tiristor conduz apenas um semiciclo) e permite controle independente de cada dispositivo, embora exija <strong>2 terminais de controle</strong> isolados.</p>
          <p><strong>Quando escolher cada um:</strong> escolhe-se o <strong>TRIAC</strong> em aplicações de baixa/média potência (até 50 A) onde simplicidade e custo são prioritários (dimmers, ventiladores, pequenos aquecedores); escolhem-se <strong>dois SCRs em antiparalelo</strong> em aplicações industriais de alta corrente/potência (fornos industriais, soft-starters), onde maior capacidade de corrente e melhor dissipação térmica são indispensáveis.</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Faixa de corrente:</strong> TRIAC = até 50 A; 2 SCRs = correntes maiores (&gt; 50 A).</li>
            <li><strong>Terminais de controle:</strong> TRIAC = 1 gatilho (encapsulamento único); 2 SCRs = 2 gatilhos isolados (controle independente).</li>
            <li><strong>Dissipação de potência:</strong> TRIAC = calor concentrado em 1 peça; 2 SCRs = facilita a dissipação (dividido entre 2 tiristores).</li>
            <li><strong>Escolha:</strong> TRIAC = baixa/média potência (compacto/barato); 2 SCRs = alta potência industrial.</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 5,
    grupo: "controle",
    tag: "Modulação CA-CA",
    titulo: "Exercício 5 — Controle por Ângulo de Fase",
    enunciado: `
      <p><strong>5)</strong> Explique detalhadamente como funciona o controle por ângulo de fase.</p>
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Tensão eficaz na carga resistiva (ângulo \\(\\alpha\\) em rad)</span>\\( V_{o,\\text{ef}} = V_{g,\\text{ef}}\\sqrt{1 - \\dfrac{\\alpha}{\\pi} + \\dfrac{\\sin(2\\alpha)}{2\\pi}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Faixa do ângulo de disparo</span>\\( 0^\\circ \\le \\alpha \\le 180^\\circ \\quad (\\alpha = 0^\\circ \\Rightarrow V_{o,\\text{ef}} = V_{g,\\text{ef}};\\; \\alpha = 180^\\circ \\Rightarrow V_{o,\\text{ef}} = 0) \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Princípio:</strong> Atrasa o disparo do tiristor em um ângulo \\(\\alpha\\) em <strong>cada semiciclo</strong> (\\(\\alpha\\) no positivo e \\(\\pi+\\alpha\\) no negativo), bloqueando naturalmente no zero da corrente.</div>
        <div><strong>Efeito:</strong> Quanto maior \\(\\alpha\\), menor \\(V_{o,\\text{ef}}\\). Resposta rápida, porém gera <strong>harmônicos e EMI</strong> pelo corte abrupto da senoide.</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Formas de Onda — Controle por Ângulo de Fase</div>
        ${SVGS_LISTA3_P2.controle_angulo_fase}
      </div>
      <div class="step-box">
        <div class="step-title">Funcionamento Detalhado Passo a Passo</div>
        <div class="step-desc">
          <p>No controle por ângulo de fase, o circuito de controle detecta cada passagem por zero da tensão da rede e espera um <strong>ângulo de atraso \\(\\alpha\\)</strong> (entre \\(0^\\circ\\) e \\(180^\\circ\\)) antes de enviar o pulso de disparo ao gatilho. No semiciclo positivo, dispara-se em \\(\\omega t = \\alpha\\) e a carga recebe tensão até \\(\\pi\\), quando a corrente zera e o tiristor bloqueia naturalmente (comutação natural). No semiciclo negativo, repete-se o processo de forma simétrica em \\(\\omega t = \\pi + \\alpha\\) até \\(2\\pi\\).</p>
          <p>Variando \\(\\alpha\\), controla-se a fração da senoide entregue à carga: para \\(\\alpha = 0^\\circ\\) a tensão é máxima (\\(100\\%\\)), e para \\(\\alpha = 180^\\circ\\) a saída é nula. A vantagem é o controle contínuo e rápido (muito usado em dimmers e motores); a desvantagem é que os degraus bruscos no meio da senoide geram <strong>conteúdo harmônico e interferência eletromagnética (EMI)</strong>.</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Como funciona:</strong> atrasa o disparo em \\(\\alpha\\) em todo semiciclo (\\(\\alpha\\) no +, \\(\\pi + \\alpha\\) no −).</li>
            <li><strong>Desligamento:</strong> bloqueio natural quando a corrente passa por zero.</li>
            <li><strong>Controle:</strong> maior \\(\\alpha \\Rightarrow\\) menos tempo conduzindo \\(\\Rightarrow\\) menor \\(V_{o,\\text{ef}}\\).</li>
            <li><strong>Prós e contras:</strong> resposta rápida (serve p/ lâmpadas/motores), mas gera harmônicos e ruído (EMI).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 6,
    grupo: "controle",
    tag: "Modulação CA-CA",
    titulo: "Exercício 6 — Controle por Ciclos Inteiros",
    enunciado: `
      <p><strong>6)</strong> Explique detalhadamente como funciona o controle por ciclos inteiros.</p>
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Razão cíclica de controle (\\(N\\) ligados, \\(M\\) desligados)</span>\\( D_c = \\dfrac{N}{N + M} = \\dfrac{t_{\\text{ON}}}{t_{\\text{ON}} + t_{\\text{OFF}}} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Tensão eficaz e potência média na carga</span>\\( V_{o,\\text{ef}} = V_{g,\\text{ef}}\\sqrt{\\dfrac{N}{N + M}} \\qquad P_o = P_{\\text{máx}}\\cdot\\dfrac{N}{N + M} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>Princípio:</strong> Libera <strong>\\(N\\) ciclos senoidais inteiros</strong> (ON) e bloqueia <strong>\\(M\\) ciclos inteiros</strong> (OFF), sempre chaveando no cruzamento por zero.</div>
        <div><strong>Efeito:</strong> Quase <strong>zero harmônicos/EMI</strong>. Ideal para cargas de alta inércia térmica (fornos/aquecedores); inadequado para iluminação (causa cintilação).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Forma de Onda — Controle por Ciclos Inteiros (Trem de Pulsos)</div>
        ${SVGS_LISTA3_P2.controle_ciclos_inteiros}
      </div>
      <div class="step-box">
        <div class="step-title">Funcionamento Detalhado Passo a Passo</div>
        <div class="step-desc">
          <p>No controle por ciclos inteiros (também chamado de controle liga-desliga ou por trem de pulsos), o gradador não "fatia" a senoide no meio. Em vez disso, ele dispara sempre no <strong>cruzamento por zero</strong> da tensão da rede, deixando passar <strong>\\(N\\) ciclos completos</strong> para a carga (\\(t_{\\text{ON}} = N \\cdot T\\)) e depois mantendo a chave bloqueada durante <strong>\\(M\\) ciclos completos</strong> (\\(t_{\\text{OFF}} = M \\cdot T\\)), repetindo esse padrão com período de controle \\(T_c = (N + M)T\\).</p>
          <p>Ajustando a proporção \\(N / (N + M)\\), varia-se o valor eficaz \\(V_{o,\\text{ef}} = V_{g,\\text{ef}}\\sqrt{N/(N+M)}\\) e a potência média entregue à carga. Como a comutação ocorre sempre em tensão zero, praticamente não há degraus bruscos, reduzindo drasticamente os <strong>harmônicos e o ruído eletromagnético (EMI)</strong>. Por outro lado, como a carga fica vários ciclos desligada, só é indicado para sistemas com <strong>alta inércia térmica</strong> (fornos e aquecedores), não servindo para iluminação (causaria pisca-pisca/flicker).</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Como funciona:</strong> deixa passar \\(N\\) ciclos inteiros ligados e bloqueia \\(M\\) ciclos inteiros desligados.</li>
            <li><strong>Chaveamento no zero:</strong> nunca corta a senoide no meio \\(\\Rightarrow\\) quase zero harmônicos e baixa EMI.</li>
            <li><strong>Equação:</strong> \\(V_{o,\\text{ef}} = V_{g,\\text{ef}}\\sqrt{\\frac{N}{N+M}}\\) e \\(P_o = P_{\\text{máx}}\\cdot\\frac{N}{N+M}\\).</li>
            <li><strong>Aplicação:</strong> ótimo para fornos/aquecedores (alta inércia térmica); ruim para lâmpadas (pisca).</li>
          </ol>
        </div>
      </div>
    `
  }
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
        <div class="study-memorial-label">Memorial de Equações (Fórmulas Necessárias)</div>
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
        <span class="study-nav-counter">Exercício ${idxAtivo + 1} de ${filtrados.length}</span>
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
          <div class="card-title" style="margin-bottom: 4px;">Lista 3 P2 — Conversores CA-CA (Gradadores Monofásicos)</div>
          <div style="font-size: 0.86rem; color: var(--text-muted);">
            6 exercícios conceituais sobre gradadores monofásicos (TRIAC vs. SCRs em antiparalelo, ângulo de fase e ciclos inteiros).
          </div>
        </div>
        <button type="button" class="btn-study-global ${estadoLista3P2.ocultarPassos ? "ativo" : ""}" onclick="togglePassosGlobalLista3P2()">
          ${estadoLista3P2.ocultarPassos ? "Mostrar Todo Passo a Passo" : "Ocultar Passo a Passo (Só Resultados)"}
        </button>
      </div>

      <div class="study-filter-bar">
        <button type="button" class="btn-ch-filter ${estadoLista3P2.filtro === "todos" ? "active" : ""}" onclick="filtrarLista3P2('todos')">Todos (6)</button>
        <button type="button" class="btn-ch-filter ${estadoLista3P2.filtro === "conceito" ? "active" : ""}" onclick="filtrarLista3P2('conceito')">Topologia &amp; Conceitos (4)</button>
        <button type="button" class="btn-ch-filter ${estadoLista3P2.filtro === "controle" ? "active" : ""}" onclick="filtrarLista3P2('controle')">Modulação / Controle (2)</button>
      </div>
    </div>

    <div class="study-workspace">
      <aside class="study-sidebar" aria-label="Exercícios da Lista 3 P2">
        <div class="study-sidebar-title">
          <span>Lista 3 P2 (${filtrados.length})</span>
          <button type="button" class="btn-sidebar-toggle" onclick="toggleStudySidebar('secao-lista3-p2')" title="Ocultar lista lateral">&#8942; Ocultar</button>
        </div>
        <div class="study-sidebar-list">
          ${sidebarItemsHTML}
        </div>
      </aside>

      <div class="study-main-pane">
        <div class="study-reopen-bar">
          <button type="button" class="btn-sidebar-reopen" onclick="toggleStudySidebar('secao-lista3-p2')" title="Exibir lista de exercícios">&#8942; Exibir Lista 3 P2</button>
        </div>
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
