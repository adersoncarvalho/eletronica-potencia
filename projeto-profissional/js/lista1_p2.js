// ============================================================================
// MÓDULO DE ESTUDO — LISTA 1 P2 (CONVERSORES CC-CC)
// ============================================================================

export const SVGS_LISTA1_P2 = {
  fonte_linear: `
    <svg viewBox="0 0 460 155" class="study-svg" role="img" aria-label="Fonte Linear com TBJ">
      <!-- Fonte Vg -->
      <circle cx="55" cy="80" r="20" fill="none" stroke="var(--accent)" stroke-width="2"/>
      <text x="55" y="75" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">+</text>
      <text x="55" y="92" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">−</text>
      <text x="20" y="84" fill="var(--text-title)" font-size="11" font-weight="bold" text-anchor="middle">Vg=36V</text>
      <!-- Fios superior e inferior -->
      <line x1="55" y1="60" x2="55" y2="30" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="55" y1="30" x2="180" y2="30" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="55" y1="100" x2="55" y2="130" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="55" y1="130" x2="365" y2="130" stroke="var(--text-main)" stroke-width="2"/>
      <!-- TBJ em série -->
      <line x1="180" y1="30" x2="205" y2="52" stroke="#f0883e" stroke-width="2.2"/>
      <line x1="205" y1="52" x2="235" y2="52" stroke="#f0883e" stroke-width="3"/>
      <line x1="235" y1="52" x2="260" y2="30" stroke="#f0883e" stroke-width="2.2"/>
      <polygon points="256,34 246,35 253,43" fill="#f0883e"/>
      <text x="220" y="20" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">TBJ (Região Ativa)</text>
      <text x="184" y="46" fill="var(--text-muted)" font-size="10">C</text>
      <text x="252" y="46" fill="var(--text-muted)" font-size="10">E</text>
      <!-- Bloco Controle -->
      <line x1="220" y1="52" x2="220" y2="78" stroke="var(--text-muted)" stroke-width="1.6"/>
      <rect x="182" y="78" width="76" height="26" rx="4" fill="var(--input-bg)" stroke="var(--accent)" stroke-width="1.5"/>
      <text x="220" y="95" fill="var(--text-title)" font-size="10" font-weight="600" text-anchor="middle">Controle</text>
      <line x1="258" y1="91" x2="310" y2="91" stroke="var(--text-muted)" stroke-width="1.2" stroke-dasharray="3,3"/>
      <!-- Carga R -->
      <line x1="260" y1="30" x2="365" y2="30" stroke="var(--text-main)" stroke-width="2"/>
      <line x1="365" y1="30" x2="365" y2="52" stroke="var(--text-main)" stroke-width="2"/>
      <polyline points="365,52 357,58 373,66 357,74 373,82 357,90 373,98 365,104" fill="none" stroke="#2ea043" stroke-width="2"/>
      <line x1="365" y1="104" x2="365" y2="130" stroke="var(--text-main)" stroke-width="2"/>
      <text x="410" y="78" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">R = 4 Ω</text>
      <text x="410" y="94" fill="var(--text-title)" font-size="11" text-anchor="middle">Vo = 24 V</text>
      <!-- Seta Io -->
      <line x1="295" y1="22" x2="335" y2="22" stroke="#58a6ff" stroke-width="1.8"/>
      <polygon points="335,22 327,18 327,26" fill="#58a6ff"/>
      <text x="315" y="15" fill="#58a6ff" font-size="10" font-weight="bold" text-anchor="middle">Io = 6 A</text>
    </svg>
  `,

  buck_circuito: `
    <div class="flyback-interactive-wrap" data-fb-widget
         data-status-on="1ª Etapa (Q1 FECHADA): D1 bloqueado • Fonte Vg alimenta a carga e carrega L (iL sobe, vL = Vg − Vo)."
         data-status-off="2ª Etapa (Q1 ABERTA): Fonte isolada • D1 conduz em roda livre e L descarrega na carga (iL desce, vL = −Vo).">
      <div class="flyback-controls">
        <button type="button" class="btn-fb-state active-on" data-fb-btn="on" onclick="setEstadoChaveFlyback(this, 'on')">&#9679; Q1 Fechada (ton)</button>
        <button type="button" class="btn-fb-state" data-fb-btn="off" onclick="setEstadoChaveFlyback(this, 'off')">&#9675; Q1 Aberta (toff)</button>
        <button type="button" class="btn-fb-state" data-fb-btn="auto" onclick="toggleAnimacaoFlyback(this)">&#9654; Animar Ciclo</button>
      </div>
      <svg viewBox="0 0 500 192" class="study-svg fb-svg" data-state="on" role="img" aria-label="Circuito Interativo do Conversor Buck">
        <!-- Fonte Vg (apaga em toff) -->
        <g class="fb-dim-when-off">
          <circle cx="48" cy="95" r="20" fill="none" stroke="var(--accent)" stroke-width="2"/>
          <text x="48" y="90" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">+</text>
          <text x="48" y="107" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">−</text>
          <text x="16" y="99" fill="var(--text-title)" font-size="11" font-weight="bold" text-anchor="middle">Vg</text>
          <line x1="48" y1="75" x2="48" y2="40" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="40" x2="115" y2="40" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="115" x2="48" y2="152" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="152" x2="190" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        </g>

        <!-- Malha principal direita -->
        <line x1="160" y1="40" x2="225" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="305" y1="40" x2="420" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="190" y1="152" x2="420" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="190" cy="40" r="3.5" fill="var(--text-title)"/>
        <circle cx="190" cy="152" r="3" fill="var(--text-title)"/>

        <!-- Fluxo animado Q1 FECHADA (ton): Vg -> Q1 -> L -> C||Ro -> Vg -->
        <g class="fb-on-only">
          <path d="M48,75 L48,40 L225,40" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <path d="M305,40 L420,40 L420,66" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <path d="M420,118 L420,152 L48,152 L48,115" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
        </g>

        <!-- Fluxo animado Q1 ABERTA (toff): L -> C||Ro -> D1 (roda livre) -> L -->
        <g class="fb-off-only">
          <path d="M305,40 L420,40 L420,66" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M420,118 L420,152 L190,152 L190,40 L225,40" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
        </g>

        <!-- Sentidos fixos de referência das correntes (fora das linhas, sempre visíveis): iQ1, iD1, iL, iC, Io -->
        <g>
          <!-- iQ1 (acima do fio, fora da linha) -->
          <line x1="64" y1="28" x2="92" y2="28" stroke="#f0883e" stroke-width="1.8"/>
          <polygon points="88,24 96,28 88,32" fill="#f0883e"/>
          <text x="80" y="21" fill="#f0883e" font-size="10" font-weight="bold" text-anchor="middle">iQ1</text>
          <!-- iD1 (subindo ao lado do diodo) -->
          <line x1="176" y1="136" x2="176" y2="116" stroke="#e3b341" stroke-width="1.8"/>
          <polygon points="172,120 176,112 180,120" fill="#e3b341"/>
          <text x="169" y="130" fill="#e3b341" font-size="10" font-weight="bold" text-anchor="end">iD1</text>
          <!-- iL (abaixo do indutor, fora da linha) -->
          <line x1="250" y1="53" x2="278" y2="53" stroke="#58a6ff" stroke-width="1.8"/>
          <polygon points="274,49 282,53 274,57" fill="#58a6ff"/>
          <text x="266" y="66" fill="#58a6ff" font-size="10" font-weight="bold" text-anchor="middle">iL</text>
          <!-- iC (descendo ao lado do capacitor) -->
          <line x1="357" y1="51" x2="357" y2="71" stroke="#a371f7" stroke-width="1.8"/>
          <polygon points="353,67 357,75 361,67" fill="#a371f7"/>
          <text x="364" y="66" fill="#a371f7" font-size="10" font-weight="bold">iC</text>
          <!-- Io (acima do fio indo para Ro, fora da linha) -->
          <line x1="372" y1="28" x2="400" y2="28" stroke="#2ea043" stroke-width="1.8"/>
          <polygon points="396,24 404,28 396,32" fill="#2ea043"/>
          <text x="388" y="21" fill="#2ea043" font-size="10" font-weight="bold" text-anchor="middle">Io</text>
        </g>

        <!-- Chave Q1 clicável -->
        <g class="fb-q1-hitbox" onclick="setEstadoChaveFlyback(this, 'toggle')" title="Clique para abrir ou fechar Q1">
          <rect x="108" y="16" width="60" height="36" fill="transparent"/>
          <line x1="115" y1="40" x2="160" y2="40" stroke="#10b981" stroke-width="3.2" class="fb-on-only"/>
          <line x1="115" y1="40" x2="155" y2="21" stroke="#f59e0b" stroke-width="2.6" class="fb-off-only"/>
          <circle cx="115" cy="40" r="3.2" fill="#f0883e"/>
          <circle cx="160" cy="40" r="3.2" fill="#f0883e"/>
          <text x="137" y="14" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">Q1</text>
        </g>

        <!-- Diodo D1 (catodo em cima, apaga em ton) -->
        <g class="fb-dim-when-on">
          <line x1="190" y1="40" x2="190" y2="78" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="178" y1="78" x2="202" y2="78" stroke="#e3b341" stroke-width="2.4"/>
          <polygon points="190,78 178,104 202,104" fill="none" stroke="#e3b341" stroke-width="2.2"/>
          <line x1="190" y1="104" x2="190" y2="152" stroke="var(--text-main)" stroke-width="2"/>
          <text x="168" y="96" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="end">D1</text>
        </g>
        <text x="206" y="102" fill="#f85149" font-size="9.5" font-weight="bold" class="fb-on-only">D1 bloqueado</text>
        <text x="206" y="102" fill="#10b981" font-size="9.5" font-weight="bold" class="fb-off-only">&uarr; iD1 (conduz)</text>

        <!-- Indutor L -->
        <path d="M225,40 Q235,20 245,40 Q255,20 265,40 Q275,20 285,40 Q295,20 305,40" fill="none" stroke="#58a6ff" stroke-width="2.5"/>
        <text x="265" y="18" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">L</text>

        <!-- Capacitor C -->
        <circle cx="345" cy="40" r="3.5" fill="var(--text-title)"/>
        <circle cx="345" cy="152" r="3" fill="var(--text-title)"/>
        <line x1="345" y1="40" x2="345" y2="86" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="330" y1="86" x2="360" y2="86" stroke="#a371f7" stroke-width="2.4"/>
        <line x1="330" y1="98" x2="360" y2="98" stroke="#a371f7" stroke-width="2.4"/>
        <line x1="345" y1="98" x2="345" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <text x="323" y="96" fill="#a371f7" font-size="11" font-weight="bold" text-anchor="end">C</text>

        <!-- Carga Ro -->
        <line x1="420" y1="40" x2="420" y2="66" stroke="var(--text-main)" stroke-width="2"/>
        <polyline points="420,66 412,72 428,80 412,88 428,96 412,104 428,112 420,118" fill="none" stroke="#2ea043" stroke-width="2"/>
        <line x1="420" y1="118" x2="420" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <text x="444" y="96" fill="#2ea043" font-size="11" font-weight="bold">Ro</text>
        <text x="470" y="55" fill="#2ea043" font-size="12" font-weight="bold">+</text>
        <text x="470" y="98" fill="var(--text-title)" font-size="11" font-weight="bold">Vo</text>
        <text x="470" y="142" fill="#f85149" font-size="12" font-weight="bold">−</text>
        <text x="250" y="182" fill="var(--text-muted)" font-size="9.5" font-weight="bold" text-anchor="middle">Dica: clique diretamente na chave Q1 ou use os botões acima</text>
      </svg>
      <div class="flyback-legend">
        <span class="flyback-legend-item"><span class="flyback-legend-dash"></span> <strong>Fluxo tracejado animado:</strong> caminho da <strong>corrente (i)</strong></span>
        <span class="flyback-legend-item"><span class="flyback-legend-volt"><span class="v-plus">+</span>/<span class="v-minus">−</span></span> <strong>Polaridade da tensão (v)</strong> (tensão não circula; fica entre terminais)</span>
      </div>
      <div class="flyback-live-status state-on" data-fb-status>
        1ª Etapa (Q1 FECHADA): D1 bloqueado • Fonte Vg alimenta a carga e carrega L (iL sobe, vL = Vg − Vo).
      </div>
    </div>
  `,

  buck_etapas: `
    <svg viewBox="0 0 560 184" class="study-svg" role="img" aria-label="Etapas 1 e 2 do Conversor Buck com Caminho da Corrente e Sinais da LTK">
      <!-- Etapa 1 -->
      <rect x="6" y="6" width="268" height="172" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="140" y="22" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">Etapa 1 (0 a DT): Q1 Fechada, D1 Aberto</text>

      <!-- Fonte Vg com polaridade + e - bem explícitas -->
      <circle cx="42" cy="94" r="16" fill="none" stroke="var(--accent)" stroke-width="1.9"/>
      <text x="42" y="90" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">+</text>
      <text x="42" y="105" fill="#f85149" font-size="12" font-weight="bold" text-anchor="middle">−</text>
      <text x="20" y="98" fill="var(--accent)" font-size="10" font-weight="bold" text-anchor="middle">Vg</text>
      <text x="25" y="120" fill="#f85149" font-size="8.5" font-weight="bold" text-anchor="middle">−Vg</text>

      <!-- Malha superior e indutor L com sinais + e - -->
      <line x1="42" y1="78" x2="42" y2="50" stroke="#10b981" stroke-width="2.4"/>
      <line x1="42" y1="50" x2="108" y2="50" stroke="#10b981" stroke-width="2.4"/>
      <!-- Setas explícitas do caminho da corrente iL na Etapa 1 (FORA das linhas, 4 lados da malha) -->
      <line x1="52" y1="73" x2="52" y2="57" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="49,60 52,54 55,60" fill="#10b981"/>
      <text x="58" y="68" fill="#10b981" font-size="8.5" font-weight="bold">iL</text>

      <line x1="62" y1="41" x2="88" y2="41" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="85,38 91,41 85,44" fill="#10b981"/>
      <text x="76" y="35" fill="#10b981" font-size="8.5" font-weight="bold" text-anchor="middle">iL (Q1 ON)</text>

      <path d="M108,50 Q116,35 124,50 Q132,35 140,50 Q148,35 156,50" fill="none" stroke="#58a6ff" stroke-width="2.3"/>
      <text x="108" y="38" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">+</text>
      <text x="132" y="35" fill="#58a6ff" font-size="9.5" font-weight="bold" text-anchor="middle">vL</text>
      <text x="156" y="38" fill="#f85149" font-size="12" font-weight="bold" text-anchor="middle">−</text>
      <text x="132" y="65" fill="#58a6ff" font-size="8.5" font-weight="bold" text-anchor="middle">+vL</text>

      <!-- Saída Vo com sinais + e - -->
      <line x1="156" y1="50" x2="230" y2="50" stroke="#10b981" stroke-width="2.4"/>
      <line x1="178" y1="41" x2="204" y2="41" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="201,38 207,41 201,44" fill="#10b981"/>
      <text x="193" y="35" fill="#10b981" font-size="8.5" font-weight="bold" text-anchor="middle">iL</text>

      <rect x="215" y="76" width="30" height="36" rx="3" fill="none" stroke="#2ea043" stroke-width="1.9"/>
      <text x="230" y="98" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="middle">Vo</text>
      <text x="253" y="78" fill="#2ea043" font-size="11" font-weight="bold">+</text>
      <text x="253" y="116" fill="#f85149" font-size="12" font-weight="bold">−</text>
      <text x="255" y="98" fill="#2ea043" font-size="8.5" font-weight="bold">+Vo</text>

      <line x1="230" y1="50" x2="230" y2="76" stroke="#10b981" stroke-width="2.4"/>
      <line x1="240" y1="56" x2="240" y2="70" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="237,67 240,73 243,67" fill="#10b981"/>

      <line x1="230" y1="112" x2="230" y2="140" stroke="#10b981" stroke-width="2.4"/>
      <line x1="42" y1="110" x2="42" y2="140" stroke="#10b981" stroke-width="2.4"/>
      <line x1="42" y1="140" x2="230" y2="140" stroke="#10b981" stroke-width="2.4"/>
      <!-- Seta de retorno embaixo (FORA da linha) -->
      <line x1="154" y1="148" x2="120" y2="148" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="123,145 117,148 123,151" fill="#10b981"/>
      <text x="137" y="159" fill="#10b981" font-size="8.3" font-weight="bold" text-anchor="middle">retorno iL</text>

      <!-- Seta circular horária LTK -->
      <path d="M122,95 A15,15 0 1 1 142,107" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
      <polygon points="145,103 141,111 136,105" fill="#38bdf8"/>
      <text x="134" y="99" fill="#38bdf8" font-size="8.5" font-weight="bold" text-anchor="middle">LTK</text>
      <text x="134" y="128" fill="var(--text-title)" font-size="8.8" font-weight="bold" text-anchor="middle">−Vg + vL + Vo = 0</text>
      <text x="140" y="172" fill="var(--text-muted)" font-size="8.6" text-anchor="middle">Corrente iL sai de Vg, passa por Q1 e L e volta pela base</text>

      <!-- Etapa 2 -->
      <rect x="286" y="6" width="268" height="172" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="420" y="22" fill="#f59e0b" font-size="11" font-weight="bold" text-anchor="middle">Etapa 2 (DT a T): Q1 Aberta, D1 Conduz</text>

      <!-- Diodo D1 fechando a malha à esquerda -->
      <line x1="342" y1="50" x2="388" y2="50" stroke="#f59e0b" stroke-width="2.4"/>
      <line x1="342" y1="50" x2="342" y2="82" stroke="#f59e0b" stroke-width="2.4"/>
      <line x1="333" y1="82" x2="351" y2="82" stroke="#f59e0b" stroke-width="2.4"/>
      <polygon points="342,82 333,102 351,102" fill="var(--input-bg)" stroke="#f59e0b" stroke-width="2.1"/>
      <line x1="342" y1="102" x2="342" y2="140" stroke="#f59e0b" stroke-width="2.4"/>
      <!-- Setas explícitas do caminho da corrente iL na Etapa 2 (FORA das linhas, 4 lados da malha) -->
      <line x1="358" y1="104" x2="358" y2="80" stroke="#f59e0b" stroke-width="1.6"/>
      <polygon points="355,83 358,77 361,83" fill="#f59e0b"/>
      <text x="328" y="90" fill="#f59e0b" font-size="9" font-weight="bold" text-anchor="end">iL = iD1</text>
      <text x="328" y="102" fill="var(--text-muted)" font-size="8" text-anchor="end">D1 ON (0 V)</text>

      <line x1="352" y1="41" x2="374" y2="41" stroke="#f59e0b" stroke-width="1.6"/>
      <polygon points="371,38 377,41 371,44" fill="#f59e0b"/>
      <text x="364" y="35" fill="#f59e0b" font-size="8.5" font-weight="bold" text-anchor="middle">iL</text>

      <!-- Indutor L com sinais + e - mantidos iguais -->
      <path d="M388,50 Q396,35 404,50 Q412,35 420,50 Q428,35 436,50" fill="none" stroke="#58a6ff" stroke-width="2.3"/>
      <text x="388" y="38" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">+</text>
      <text x="412" y="35" fill="#58a6ff" font-size="9.5" font-weight="bold" text-anchor="middle">vL</text>
      <text x="436" y="38" fill="#f85149" font-size="12" font-weight="bold" text-anchor="middle">−</text>
      <text x="412" y="65" fill="#58a6ff" font-size="8.5" font-weight="bold" text-anchor="middle">+vL</text>

      <!-- Saída Vo com sinais + e - -->
      <line x1="436" y1="50" x2="510" y2="50" stroke="#f59e0b" stroke-width="2.4"/>
      <line x1="458" y1="41" x2="484" y2="41" stroke="#f59e0b" stroke-width="1.6"/>
      <polygon points="481,38 487,41 481,44" fill="#f59e0b"/>
      <text x="473" y="35" fill="#f59e0b" font-size="8.5" font-weight="bold" text-anchor="middle">iL</text>

      <rect x="495" y="76" width="30" height="36" rx="3" fill="none" stroke="#2ea043" stroke-width="1.9"/>
      <text x="510" y="98" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="middle">Vo</text>
      <text x="533" y="78" fill="#2ea043" font-size="11" font-weight="bold">+</text>
      <text x="533" y="116" fill="#f85149" font-size="12" font-weight="bold">−</text>
      <text x="535" y="98" fill="#2ea043" font-size="8.5" font-weight="bold">+Vo</text>

      <line x1="510" y1="50" x2="510" y2="76" stroke="#f59e0b" stroke-width="2.4"/>
      <line x1="520" y1="56" x2="520" y2="70" stroke="#f59e0b" stroke-width="1.6"/>
      <polygon points="517,67 520,73 523,67" fill="#f59e0b"/>

      <line x1="510" y1="112" x2="510" y2="140" stroke="#f59e0b" stroke-width="2.4"/>
      <line x1="342" y1="140" x2="510" y2="140" stroke="#f59e0b" stroke-width="2.4"/>
      <!-- Seta de retorno embaixo (FORA da linha) -->
      <line x1="444" y1="148" x2="410" y2="148" stroke="#f59e0b" stroke-width="1.6"/>
      <polygon points="413,145 407,148 413,151" fill="#f59e0b"/>
      <text x="427" y="159" fill="#f59e0b" font-size="8.3" font-weight="bold" text-anchor="middle">retorno iL</text>

      <!-- Seta circular horária LTK -->
      <path d="M414,95 A15,15 0 1 1 434,107" fill="none" stroke="#38bdf8" stroke-width="1.6"/>
      <polygon points="437,103 433,111 428,105" fill="#38bdf8"/>
      <text x="426" y="99" fill="#38bdf8" font-size="8.5" font-weight="bold" text-anchor="middle">LTK</text>
      <text x="426" y="128" fill="var(--text-title)" font-size="8.8" font-weight="bold" text-anchor="middle">vL + Vo = 0</text>
      <text x="420" y="172" fill="var(--text-muted)" font-size="8.6" text-anchor="middle">Corrente iL gira em roda livre: L &rarr; Vo &rarr; base &rarr; D1 &rarr; L</text>
    </svg>
  `,

  buck_ondas_vl_il: `
    <svg viewBox="0 0 540 215" class="study-svg" role="img" aria-label="Formas de onda vL e iL no Buck">
      <!-- Eixos vL -->
      <text x="14" y="20" fill="#58a6ff" font-size="11" font-weight="bold">vL(t)</text>
      <line x1="55" y1="58" x2="515" y2="58" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="55" y1="14" x2="55" y2="96" stroke="var(--text-muted)" stroke-width="1.2"/>
      <!-- Onda vL -->
      <polyline points="55,24 175,24 175,86 325,86 325,24 445,24 445,86 510,86" fill="none" stroke="#58a6ff" stroke-width="2.4"/>
      <text x="50" y="28" fill="#58a6ff" font-size="9.5" text-anchor="end">Vg−Vo</text>
      <text x="50" y="61" fill="var(--text-muted)" font-size="9.5" text-anchor="end">0</text>
      <text x="50" y="89" fill="#f85149" font-size="9.5" text-anchor="end">−Vo</text>

      <!-- Eixos iL -->
      <text x="14" y="122" fill="#2ea043" font-size="11" font-weight="bold">iL(t)</text>
      <line x1="55" y1="194" x2="515" y2="194" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="55" y1="112" x2="55" y2="194" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="55" y1="150" x2="510" y2="150" stroke="#e3b341" stroke-width="1.2" stroke-dasharray="4,4"/>
      <!-- Onda iL -->
      <polyline points="55,170 175,130 325,170 445,130 510,152" fill="none" stroke="#2ea043" stroke-width="2.4"/>
      <text x="50" y="133" fill="#2ea043" font-size="9.5" text-anchor="end">ILmax</text>
      <text x="50" y="153" fill="#e3b341" font-size="9.5" text-anchor="end">IL=Io</text>
      <text x="50" y="173" fill="#2ea043" font-size="9.5" text-anchor="end">ILmin</text>
      <!-- Guias verticais -->
      <line x1="175" y1="18" x2="175" y2="194" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="325" y1="18" x2="325" y2="194" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="445" y1="18" x2="445" y2="194" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <text x="55" y="208" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="175" y="208" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="325" y="208" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="445" y="208" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
    </svg>
  `,

  buck_onda_vl: `
    <svg viewBox="0 0 540 128" class="study-svg" role="img" aria-label="Gráfico de vL(t) no Buck">
      <!-- Eixos vL -->
      <text x="12" y="22" fill="#58a6ff" font-size="11.5" font-weight="bold">vL(t)</text>
      <line x1="60" y1="62" x2="515" y2="62" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="60" y1="14" x2="60" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <!-- Guias verticais -->
      <line x1="180" y1="16" x2="180" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="330" y1="16" x2="330" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="450" y1="16" x2="450" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <!-- Onda vL -->
      <polyline points="60,26 180,26 180,92 330,92 330,26 450,26 450,92 512,92" fill="none" stroke="#58a6ff" stroke-width="2.6"/>
      <!-- Níveis e rótulos -->
      <text x="54" y="30" fill="#58a6ff" font-size="10" font-weight="bold" text-anchor="end">Vg−Vo</text>
      <text x="54" y="65" fill="var(--text-muted)" font-size="10" text-anchor="end">0</text>
      <text x="54" y="96" fill="#f85149" font-size="10" font-weight="bold" text-anchor="end">−Vo</text>
      <text x="120" y="20" fill="#58a6ff" font-size="9" text-anchor="middle">Etapa 1 (+)</text>
      <text x="255" y="103" fill="#f85149" font-size="9" text-anchor="middle">Etapa 2 (−)</text>
      <!-- Eixo do tempo -->
      <text x="60" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="180" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="330" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="450" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="515" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  buck_onda_il: `
    <svg viewBox="0 0 540 128" class="study-svg" role="img" aria-label="Gráfico de iL(t) no Buck">
      <!-- Eixos iL -->
      <text x="12" y="22" fill="#2ea043" font-size="11.5" font-weight="bold">iL(t)</text>
      <line x1="60" y1="104" x2="515" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="60" y1="14" x2="60" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <!-- Linha média -->
      <line x1="60" y1="54" x2="512" y2="54" stroke="#e3b341" stroke-width="1.3" stroke-dasharray="4,4"/>
      <!-- Guias verticais -->
      <line x1="180" y1="16" x2="180" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="330" y1="16" x2="330" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="450" y1="16" x2="450" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <!-- Onda iL -->
      <polyline points="60,78 180,30 330,78 450,30 512,55" fill="none" stroke="#2ea043" stroke-width="2.6"/>
      <!-- Cota ΔiL -->
      <line x1="194" y1="30" x2="194" y2="78" stroke="#58a6ff" stroke-width="1.4"/>
      <line x1="190" y1="30" x2="198" y2="30" stroke="#58a6ff" stroke-width="1.4"/>
      <line x1="190" y1="78" x2="198" y2="78" stroke="#58a6ff" stroke-width="1.4"/>
      <text x="202" y="58" fill="#58a6ff" font-size="9.5" font-weight="bold">ΔiL</text>
      <!-- Níveis -->
      <text x="54" y="34" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="54" y="58" fill="#e3b341" font-size="9.5" font-weight="bold" text-anchor="end">IL=Io</text>
      <text x="54" y="82" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="end">ILmin</text>
      <text x="54" y="106" fill="var(--text-muted)" font-size="9.5" text-anchor="end">0</text>
      <!-- Eixo do tempo -->
      <text x="60" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="180" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="330" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="450" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="515" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  boost_onda_vl: `
    <svg viewBox="0 0 540 128" class="study-svg" role="img" aria-label="Gráfico de vL(t) no Boost">
      <text x="12" y="22" fill="#58a6ff" font-size="11.5" font-weight="bold">vL(t)</text>
      <line x1="62" y1="62" x2="515" y2="62" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="62" y1="14" x2="62" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="202" y1="16" x2="202" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="332" y1="16" x2="332" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="472" y1="16" x2="472" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <polyline points="62,28 202,28 202,94 332,94 332,28 472,28 472,94 512,94" fill="none" stroke="#58a6ff" stroke-width="2.6"/>
      <text x="56" y="32" fill="#58a6ff" font-size="10" font-weight="bold" text-anchor="end">+Vg</text>
      <text x="56" y="65" fill="var(--text-muted)" font-size="10" text-anchor="end">0</text>
      <text x="56" y="97" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="end">Vg−Vo</text>
      <text x="132" y="21" fill="#58a6ff" font-size="9" text-anchor="middle">Etapa 1 (+)</text>
      <text x="267" y="105" fill="#f85149" font-size="9" text-anchor="middle">Etapa 2 (−)</text>
      <text x="62" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="202" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="332" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="472" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="515" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  boost_onda_il: `
    <svg viewBox="0 0 540 128" class="study-svg" role="img" aria-label="Gráfico de iL(t) no Boost">
      <text x="12" y="22" fill="#2ea043" font-size="11.5" font-weight="bold">iL(t)</text>
      <line x1="62" y1="104" x2="515" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="62" y1="14" x2="62" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="62" y1="54" x2="512" y2="54" stroke="#e3b341" stroke-width="1.3" stroke-dasharray="4,4"/>
      <line x1="202" y1="16" x2="202" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="332" y1="16" x2="332" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="472" y1="16" x2="472" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <polyline points="62,78 202,30 332,78 472,30 512,45" fill="none" stroke="#2ea043" stroke-width="2.6"/>
      <line x1="216" y1="30" x2="216" y2="78" stroke="#58a6ff" stroke-width="1.4"/>
      <line x1="212" y1="30" x2="220" y2="30" stroke="#58a6ff" stroke-width="1.4"/>
      <line x1="212" y1="78" x2="220" y2="78" stroke="#58a6ff" stroke-width="1.4"/>
      <text x="224" y="58" fill="#58a6ff" font-size="9.5" font-weight="bold">ΔiL</text>
      <text x="56" y="34" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="56" y="58" fill="#e3b341" font-size="9.5" font-weight="bold" text-anchor="end">IL=Ig</text>
      <text x="56" y="82" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="end">ILmin</text>
      <text x="56" y="106" fill="var(--text-muted)" font-size="9.5" text-anchor="end">0</text>
      <text x="62" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="202" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="332" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="472" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="515" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  buckboost_onda_vl: `
    <svg viewBox="0 0 540 128" class="study-svg" role="img" aria-label="Gráfico de vL(t) no Buck-Boost">
      <text x="12" y="22" fill="#58a6ff" font-size="11.5" font-weight="bold">vL(t)</text>
      <line x1="62" y1="62" x2="515" y2="62" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <line x1="62" y1="14" x2="62" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="202" y1="16" x2="202" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="332" y1="16" x2="332" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="472" y1="16" x2="472" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <polyline points="62,28 202,28 202,94 332,94 332,28 472,28 472,94 512,94" fill="none" stroke="#58a6ff" stroke-width="2.6"/>
      <text x="56" y="32" fill="#58a6ff" font-size="10" font-weight="bold" text-anchor="end">+Vg</text>
      <text x="56" y="65" fill="var(--text-muted)" font-size="10" text-anchor="end">0</text>
      <text x="56" y="97" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="end">−|Vo|</text>
      <text x="132" y="21" fill="#58a6ff" font-size="9" text-anchor="middle">Etapa 1 (+)</text>
      <text x="267" y="105" fill="#f85149" font-size="9" text-anchor="middle">Etapa 2 (−)</text>
      <text x="62" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="202" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="332" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="472" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="515" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  buckboost_onda_il: `
    <svg viewBox="0 0 540 128" class="study-svg" role="img" aria-label="Gráfico de iL(t) no Buck-Boost">
      <text x="10" y="22" fill="#2ea043" font-size="11.5" font-weight="bold">iL(t)</text>
      <line x1="72" y1="104" x2="515" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="72" y1="14" x2="72" y2="104" stroke="var(--text-muted)" stroke-width="1.2"/>
      <line x1="72" y1="54" x2="512" y2="54" stroke="#e3b341" stroke-width="1.3" stroke-dasharray="4,4"/>
      <line x1="212" y1="16" x2="212" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="342" y1="16" x2="342" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="472" y1="16" x2="472" y2="104" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <polyline points="72,78 212,30 342,78 472,30 512,45" fill="none" stroke="#2ea043" stroke-width="2.6"/>
      <line x1="226" y1="30" x2="226" y2="78" stroke="#58a6ff" stroke-width="1.4"/>
      <line x1="222" y1="30" x2="230" y2="30" stroke="#58a6ff" stroke-width="1.4"/>
      <line x1="222" y1="78" x2="230" y2="78" stroke="#58a6ff" stroke-width="1.4"/>
      <text x="234" y="58" fill="#58a6ff" font-size="9.5" font-weight="bold">ΔiL</text>
      <text x="66" y="34" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="66" y="58" fill="#e3b341" font-size="9" font-weight="bold" text-anchor="end">IL=Ig+Io</text>
      <text x="66" y="82" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="end">ILmin</text>
      <text x="66" y="106" fill="var(--text-muted)" font-size="9.5" text-anchor="end">0</text>
      <text x="72" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="212" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="342" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="472" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="515" y="120" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  no_saida_lkc_buck: `
    <svg viewBox="0 0 540 165" class="study-svg" role="img" aria-label="Recorte do circuito Buck destacando o nó de saída para a LKC">
      <rect x="6" y="6" width="528" height="153" rx="8" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="270" y="24" fill="var(--text-title)" font-size="11" font-weight="bold" text-anchor="middle">Recorte do Circuito Buck — Nó de Saída (LKC: o que entra = o que sai)</text>

      <!-- Fio de entrada vindo da chave/diodo -->
      <line x1="28" y1="62" x2="72" y2="62" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4,3"/>
      <text x="50" y="54" fill="var(--text-muted)" font-size="9" text-anchor="middle">de Q1/D1</text>

      <!-- Indutor L -->
      <path d="M72,62 Q82,42 92,62 Q102,42 112,62 Q122,42 132,62 Q142,42 152,62" fill="none" stroke="#58a6ff" stroke-width="2.6"/>
      <text x="112" y="42" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">L</text>

      <!-- Fio do Indutor até o Nó de Saída com seta iL(t) FORA da linha -->
      <line x1="152" y1="62" x2="262" y2="62" stroke="#10b981" stroke-width="2.6"/>
      <line x1="184" y1="51" x2="224" y2="51" stroke="#10b981" stroke-width="1.9"/>
      <polygon points="220,47 229,51 220,55" fill="#10b981"/>
      <text x="205" y="44" fill="#10b981" font-size="10.5" font-weight="bold" text-anchor="middle">iL(t)</text>
      <text x="205" y="76" fill="#10b981" font-size="9" text-anchor="middle">ENTRA no nó</text>

      <!-- Nó de Saída destacado -->
      <circle cx="262" cy="62" r="11" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,2"/>
      <circle cx="262" cy="62" r="4.5" fill="#f59e0b"/>
      <text x="262" y="42" fill="#f59e0b" font-size="10" font-weight="bold" text-anchor="middle">Nó de Saída</text>

      <!-- Ramo do Capacitor C (seta FORA da linha) -->
      <line x1="262" y1="62" x2="262" y2="98" stroke="#a371f7" stroke-width="2.4"/>
      <line x1="250" y1="73" x2="250" y2="91" stroke="#a371f7" stroke-width="1.8"/>
      <polygon points="246,87 250,95 254,87" fill="#a371f7"/>
      <line x1="244" y1="98" x2="280" y2="98" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="244" y1="108" x2="280" y2="108" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="262" y1="108" x2="262" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <text x="290" y="107" fill="#38bdf8" font-size="11" font-weight="bold">C</text>
      <text x="242" y="88" fill="#a371f7" font-size="10.5" font-weight="bold" text-anchor="end">iC(t)</text>
      <text x="242" y="124" fill="#a371f7" font-size="8.8" text-anchor="end">ondulação</text>
      <text x="242" y="135" fill="#a371f7" font-size="8.5" text-anchor="end">(XC ≪ Ro)</text>

      <!-- Ramo da Carga Ro (seta FORA da linha) -->
      <line x1="262" y1="62" x2="405" y2="62" stroke="#e3b341" stroke-width="2.4"/>
      <line x1="330" y1="51" x2="370" y2="51" stroke="#e3b341" stroke-width="1.9"/>
      <polygon points="366,47 375,51 366,55" fill="#e3b341"/>
      <line x1="405" y1="62" x2="405" y2="82" stroke="#e3b341" stroke-width="2.4"/>
      <polyline points="405,82 397,87 413,94 397,101 413,108 397,115 413,122 405,127" fill="none" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="405" y1="127" x2="405" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <text x="352" y="44" fill="#e3b341" font-size="10.5" font-weight="bold" text-anchor="middle">io(t) ≈ Io</text>
      <text x="424" y="106" fill="#e3b341" font-size="11" font-weight="bold">Ro</text>
      <text x="424" y="120" fill="var(--text-muted)" font-size="8.8">(só CC)</text>

      <!-- Barra de retorno (referência) -->
      <line x1="28" y1="138" x2="405" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <circle cx="262" cy="138" r="3" fill="var(--text-title)"/>

      <!-- Resumo visual da equação -->
      <rect x="448" y="48" width="76" height="62" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="1.3"/>
      <text x="486" y="64" fill="#10b981" font-size="9" font-weight="bold" text-anchor="middle">LKC no nó:</text>
      <text x="486" y="81" fill="var(--text-title)" font-size="10" font-weight="bold" text-anchor="middle">iL = iC + io</text>
      <text x="486" y="99" fill="#a371f7" font-size="10" font-weight="bold" text-anchor="middle">iC = iL − Io</text>
    </svg>
  `,

  no_saida_lkc_diodo: `
    <svg viewBox="0 0 540 165" class="study-svg" role="img" aria-label="Recorte do circuito destacando o nó de saída com diodo D1 para a LKC">
      <rect x="6" y="6" width="528" height="153" rx="8" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="270" y="24" fill="var(--text-title)" font-size="11" font-weight="bold" text-anchor="middle">Recorte do Circuito — Nó de Saída (LKC: o que entra = o que sai)</text>

      <!-- Fio de entrada vindo de L/Q1 -->
      <line x1="28" y1="62" x2="86" y2="62" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4,3"/>
      <text x="56" y="54" fill="var(--text-muted)" font-size="9" text-anchor="middle">de L / Q1</text>

      <!-- Diodo D1 -->
      <polygon points="86,49 86,75 114,62" fill="none" stroke="#e3b341" stroke-width="2.4"/>
      <line x1="114" y1="49" x2="114" y2="75" stroke="#e3b341" stroke-width="2.8"/>
      <text x="100" y="42" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">D1</text>

      <!-- Fio do Diodo até o Nó de Saída com seta iD1(t) FORA da linha -->
      <line x1="114" y1="62" x2="262" y2="62" stroke="#10b981" stroke-width="2.6"/>
      <line x1="172" y1="51" x2="216" y2="51" stroke="#10b981" stroke-width="1.9"/>
      <polygon points="212,47 221,51 212,55" fill="#10b981"/>
      <text x="194" y="44" fill="#10b981" font-size="10.5" font-weight="bold" text-anchor="middle">iD1(t)</text>
      <text x="194" y="76" fill="#10b981" font-size="9" text-anchor="middle">ENTRA no nó</text>

      <!-- Nó de Saída destacado -->
      <circle cx="262" cy="62" r="11" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,2"/>
      <circle cx="262" cy="62" r="4.5" fill="#f59e0b"/>
      <text x="262" y="42" fill="#f59e0b" font-size="10" font-weight="bold" text-anchor="middle">Nó de Saída</text>

      <!-- Ramo do Capacitor C (seta FORA da linha) -->
      <line x1="262" y1="62" x2="262" y2="98" stroke="#a371f7" stroke-width="2.4"/>
      <line x1="250" y1="73" x2="250" y2="91" stroke="#a371f7" stroke-width="1.8"/>
      <polygon points="246,87 250,95 254,87" fill="#a371f7"/>
      <line x1="244" y1="98" x2="280" y2="98" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="244" y1="108" x2="280" y2="108" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="262" y1="108" x2="262" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <text x="290" y="107" fill="#38bdf8" font-size="11" font-weight="bold">C</text>
      <text x="242" y="88" fill="#a371f7" font-size="10.5" font-weight="bold" text-anchor="end">iC(t)</text>
      <text x="242" y="124" fill="#a371f7" font-size="8.8" text-anchor="end">sustenta Ro</text>
      <text x="242" y="135" fill="#a371f7" font-size="8.5" text-anchor="end">quando D1=0</text>

      <!-- Ramo da Carga Ro (seta FORA da linha) -->
      <line x1="262" y1="62" x2="405" y2="62" stroke="#e3b341" stroke-width="2.4"/>
      <line x1="330" y1="51" x2="370" y2="51" stroke="#e3b341" stroke-width="1.9"/>
      <polygon points="366,47 375,51 366,55" fill="#e3b341"/>
      <line x1="405" y1="62" x2="405" y2="82" stroke="#e3b341" stroke-width="2.4"/>
      <polyline points="405,82 397,87 413,94 397,101 413,108 397,115 413,122 405,127" fill="none" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="405" y1="127" x2="405" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <text x="352" y="44" fill="#e3b341" font-size="10.5" font-weight="bold" text-anchor="middle">io(t) ≈ Io</text>
      <text x="424" y="106" fill="#e3b341" font-size="11" font-weight="bold">Ro</text>
      <text x="424" y="120" fill="var(--text-muted)" font-size="8.8">(só CC)</text>

      <!-- Barra de retorno -->
      <line x1="28" y1="138" x2="405" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <circle cx="262" cy="138" r="3" fill="var(--text-title)"/>

      <!-- Resumo visual da equação -->
      <rect x="444" y="48" width="80" height="62" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="1.3"/>
      <text x="484" y="64" fill="#10b981" font-size="9" font-weight="bold" text-anchor="middle">LKC no nó:</text>
      <text x="484" y="81" fill="var(--text-title)" font-size="9.5" font-weight="bold" text-anchor="middle">iD1 = iC + io</text>
      <text x="484" y="99" fill="#a371f7" font-size="9.5" font-weight="bold" text-anchor="middle">iC = iD1 − Io</text>
    </svg>
  `,

  no_saida_lkc_buckboost: `
    <svg viewBox="0 0 540 165" class="study-svg" role="img" aria-label="Recorte do circuito Buck-Boost destacando o nó de saída com diodo D1 invertido para a LKC">
      <rect x="6" y="6" width="528" height="153" rx="8" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="270" y="24" fill="var(--text-title)" font-size="11" font-weight="bold" text-anchor="middle">Recorte do Circuito Buck-Boost — Nó de Saída (LKC: o que entra = o que sai)</text>

      <!-- Fio vindo do nó Q1/L -->
      <line x1="28" y1="62" x2="86" y2="62" stroke="var(--text-muted)" stroke-width="2" stroke-dasharray="4,3"/>
      <text x="56" y="54" fill="var(--text-muted)" font-size="9" text-anchor="middle">para L / Q1</text>

      <!-- Diodo D1 apontando para a ESQUERDA (catodo à esquerda) -->
      <line x1="86" y1="49" x2="86" y2="75" stroke="#e3b341" stroke-width="2.8"/>
      <polygon points="86,62 114,49 114,75" fill="none" stroke="#e3b341" stroke-width="2.4"/>
      <text x="100" y="42" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">D1</text>

      <!-- Fio do Nó de Saída até o Diodo com seta iD1(t) FORA da linha (para a esquerda) -->
      <line x1="114" y1="62" x2="262" y2="62" stroke="#10b981" stroke-width="2.6"/>
      <line x1="216" y1="51" x2="172" y2="51" stroke="#10b981" stroke-width="1.9"/>
      <polygon points="176,47 167,51 176,55" fill="#10b981"/>
      <text x="194" y="44" fill="#10b981" font-size="10.5" font-weight="bold" text-anchor="middle">iD1(t)</text>
      <text x="194" y="76" fill="#10b981" font-size="9" text-anchor="middle">SAI do nó</text>

      <!-- Nó de Saída destacado -->
      <circle cx="262" cy="62" r="11" fill="rgba(245, 158, 11, 0.22)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3,2"/>
      <circle cx="262" cy="62" r="4.5" fill="#f59e0b"/>
      <text x="262" y="42" fill="#f59e0b" font-size="10" font-weight="bold" text-anchor="middle">Nó de Saída</text>

      <!-- Ramo do Capacitor C (seta subindo FORA da linha, entrando no nó) -->
      <line x1="262" y1="62" x2="262" y2="98" stroke="#a371f7" stroke-width="2.4"/>
      <line x1="250" y1="92" x2="250" y2="74" stroke="#a371f7" stroke-width="1.8"/>
      <polygon points="246,78 250,70 254,78" fill="#a371f7"/>
      <line x1="244" y1="98" x2="280" y2="98" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="244" y1="108" x2="280" y2="108" stroke="#38bdf8" stroke-width="2.6"/>
      <line x1="262" y1="108" x2="262" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <text x="290" y="107" fill="#38bdf8" font-size="11" font-weight="bold">C</text>
      <text x="242" y="88" fill="#a371f7" font-size="10.5" font-weight="bold" text-anchor="end">iC(t)</text>
      <text x="242" y="124" fill="#a371f7" font-size="8.8" text-anchor="end">entra no nó</text>
      <text x="242" y="135" fill="#a371f7" font-size="8.5" text-anchor="end">(⟨iC⟩ = 0)</text>

      <!-- Ramo da Carga Ro (seta para a esquerda FORA da linha, entrando no nó) -->
      <line x1="262" y1="62" x2="405" y2="62" stroke="#e3b341" stroke-width="2.4"/>
      <line x1="370" y1="51" x2="330" y2="51" stroke="#e3b341" stroke-width="1.9"/>
      <polygon points="334,47 325,51 334,55" fill="#e3b341"/>
      <line x1="405" y1="62" x2="405" y2="82" stroke="#e3b341" stroke-width="2.4"/>
      <polyline points="405,82 397,87 413,94 397,101 413,108 397,115 413,122 405,127" fill="none" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="405" y1="127" x2="405" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <text x="352" y="44" fill="#e3b341" font-size="10.5" font-weight="bold" text-anchor="middle">io(t) ≈ Io</text>
      <text x="424" y="75" fill="#f85149" font-size="11" font-weight="bold">−</text>
      <text x="424" y="106" fill="#e3b341" font-size="11" font-weight="bold">Ro</text>
      <text x="424" y="134" fill="#2ea043" font-size="11" font-weight="bold">+</text>

      <!-- Barra de retorno -->
      <line x1="28" y1="138" x2="405" y2="138" stroke="var(--text-main)" stroke-width="2"/>
      <circle cx="262" cy="138" r="3" fill="var(--text-title)"/>

      <!-- Resumo visual da equação -->
      <rect x="444" y="48" width="80" height="62" rx="6" fill="rgba(16, 185, 129, 0.12)" stroke="#10b981" stroke-width="1.3"/>
      <text x="484" y="64" fill="#10b981" font-size="9" font-weight="bold" text-anchor="middle">LKC no nó:</text>
      <text x="484" y="81" fill="var(--text-title)" font-size="9.5" font-weight="bold" text-anchor="middle">iD1 = iC + io</text>
      <text x="484" y="99" fill="#a371f7" font-size="9.5" font-weight="bold" text-anchor="middle">iC = iD1 − Io</text>
    </svg>
  `,

  buck_onda_il_iq1_id1: `
    <svg viewBox="0 0 540 286" class="study-svg" role="img" aria-label="Três gráficos alinhados: iL(t), iQ1(t) e iD1(t) no Buck">
      <!-- 1. iL(t) -->
      <text x="10" y="20" fill="#2ea043" font-size="11" font-weight="bold">iL(t)</text>
      <line x1="65" y1="80" x2="512" y2="80" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="65" y1="14" x2="65" y2="80" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="65" y1="46" x2="510" y2="46" stroke="#e3b341" stroke-width="1.1" stroke-dasharray="4,4"/>
      <polyline points="65,62 185,28 335,62 455,28 510,45" fill="none" stroke="#2ea043" stroke-width="2.5"/>
      <text x="60" y="32" fill="#2ea043" font-size="9" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="60" y="49" fill="#e3b341" font-size="9" text-anchor="end">IL=Io</text>
      <text x="60" y="65" fill="#2ea043" font-size="9" font-weight="bold" text-anchor="end">ILmin</text>
      <text x="60" y="82" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>

      <!-- 2. iQ1(t) -->
      <text x="10" y="110" fill="#f0883e" font-size="11" font-weight="bold">iQ1(t)</text>
      <line x1="65" y1="170" x2="512" y2="170" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="65" y1="102" x2="65" y2="170" stroke="var(--text-muted)" stroke-width="1.1"/>
      <polyline points="65,170 65,148 185,116 185,170 335,170 335,148 455,116 455,170 510,170" fill="none" stroke="#f0883e" stroke-width="2.5"/>
      <text x="60" y="120" fill="#f0883e" font-size="9" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="60" y="151" fill="#f0883e" font-size="9" text-anchor="end">ILmin</text>
      <text x="60" y="172" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="125" y="112" fill="#f0883e" font-size="9" font-weight="bold" text-anchor="middle">Q1 conduz (0 a DT)</text>

      <!-- 3. iD1(t) -->
      <text x="10" y="200" fill="#e3b341" font-size="11" font-weight="bold">iD1(t)</text>
      <line x1="65" y1="262" x2="512" y2="262" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="65" y1="192" x2="65" y2="262" stroke="var(--text-muted)" stroke-width="1.1"/>
      <polyline points="65,262 185,262 185,208 335,240 335,262 455,262 455,208 510,222" fill="none" stroke="#e3b341" stroke-width="2.5"/>
      <text x="60" y="212" fill="#e3b341" font-size="9" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="60" y="243" fill="#e3b341" font-size="9" text-anchor="end">ILmin</text>
      <text x="60" y="264" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="260" y="204" fill="#e3b341" font-size="9" font-weight="bold" text-anchor="middle">D1 conduz (DT a T)</text>

      <!-- Guias verticais alinhando os 3 gráficos -->
      <line x1="185" y1="16" x2="185" y2="264" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="335" y1="16" x2="335" y2="264" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="455" y1="16" x2="455" y2="264" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <text x="65" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="185" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="335" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="455" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="512" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  buck_onda_ic_alinhada: `
    <svg viewBox="0 0 540 198" class="study-svg" role="img" aria-label="Formas de onda alinhadas iL e iC no Buck">
      <!-- iL(t) de referência -->
      <text x="10" y="20" fill="#2ea043" font-size="11" font-weight="bold">iL(t)</text>
      <line x1="68" y1="82" x2="512" y2="82" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="68" y1="14" x2="68" y2="82" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="68" y1="48" x2="510" y2="48" stroke="#e3b341" stroke-width="1.2" stroke-dasharray="4,4"/>
      <polyline points="68,66 188,30 338,66 458,30 510,48" fill="none" stroke="#2ea043" stroke-width="2.3"/>
      <text x="62" y="34" fill="#2ea043" font-size="9" text-anchor="end">ILmax</text>
      <text x="62" y="51" fill="#e3b341" font-size="9" font-weight="bold" text-anchor="end">Io</text>
      <text x="62" y="69" fill="#2ea043" font-size="9" text-anchor="end">ILmin</text>

      <!-- iC(t) = iL(t) - Io -->
      <text x="10" y="114" fill="#a371f7" font-size="11" font-weight="bold">iC(t)</text>
      <line x1="68" y1="140" x2="512" y2="140" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="68" y1="102" x2="68" y2="178" stroke="var(--text-muted)" stroke-width="1.1"/>
      <polyline points="68,166 188,114 338,166 458,114 510,140" fill="none" stroke="#a371f7" stroke-width="2.6"/>
      <text x="62" y="118" fill="#a371f7" font-size="9.5" font-weight="bold" text-anchor="end">+ΔiL/2</text>
      <text x="62" y="143" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="62" y="169" fill="#a371f7" font-size="9.5" font-weight="bold" text-anchor="end">−ΔiL/2</text>

      <!-- Guias verticais -->
      <line x1="188" y1="16" x2="188" y2="178" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="338" y1="16" x2="338" y2="178" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="458" y1="16" x2="458" y2="178" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <text x="68" y="191" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="188" y="191" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="338" y="191" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="458" y="191" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="512" y="191" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  buck_onda_vc_alinhada: `
    <svg viewBox="0 0 540 205" class="study-svg" role="img" aria-label="Formas de onda alinhadas iC e vC no Buck">
      <!-- iC(t) de referência -->
      <text x="10" y="20" fill="#a371f7" font-size="11" font-weight="bold">iC(t)</text>
      <line x1="72" y1="50" x2="512" y2="50" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="72" y1="14" x2="72" y2="86" stroke="var(--text-muted)" stroke-width="1.1"/>
      <polyline points="72,74 192,26 342,74 462,26 510,50" fill="none" stroke="#a371f7" stroke-width="2.3"/>
      <text x="66" y="30" fill="#a371f7" font-size="9" text-anchor="end">+ΔiL/2</text>
      <text x="66" y="53" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="66" y="77" fill="#a371f7" font-size="9" text-anchor="end">−ΔiL/2</text>
      <!-- Pontos de cruzamento por zero -->
      <circle cx="132" cy="50" r="3.5" fill="#f59e0b"/>
      <circle cx="267" cy="50" r="3.5" fill="#f59e0b"/>
      <circle cx="402" cy="50" r="3.5" fill="#f59e0b"/>

      <!-- vC(t) = vo(t) (parábolas) -->
      <text x="10" y="114" fill="#2ea043" font-size="11" font-weight="bold">vC(t)</text>
      <line x1="72" y1="144" x2="512" y2="144" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="72" y1="104" x2="72" y2="182" stroke="var(--text-muted)" stroke-width="1.1"/>
      <path d="M72,144 Q132,178 192,144 Q267,110 342,144 Q402,178 462,144 Q486,128 510,129" fill="none" stroke="#2ea043" stroke-width="2.6"/>
      <circle cx="132" cy="161" r="3.5" fill="#f85149"/>
      <circle cx="267" cy="127" r="3.5" fill="#10b981"/>
      <text x="66" y="128" fill="#10b981" font-size="8.5" text-anchor="end">Vo+ΔVo/2</text>
      <text x="66" y="147" fill="var(--text-muted)" font-size="9.5" font-weight="bold" text-anchor="end">Vo</text>
      <text x="66" y="166" fill="#f85149" font-size="8.5" text-anchor="end">Vo−ΔVo/2</text>
      <text x="132" y="177" fill="#f85149" font-size="9" font-weight="bold" text-anchor="middle">Mín (DT/2)</text>
      <text x="267" y="117" fill="#10b981" font-size="9" font-weight="bold" text-anchor="middle">Máx ((1+D)T/2)</text>

      <!-- Guias de cruzamento por zero (DT/2 e (1+D)T/2) -->
      <line x1="132" y1="50" x2="132" y2="161" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="3,2"/>
      <line x1="267" y1="50" x2="267" y2="127" stroke="#f59e0b" stroke-width="1.1" stroke-dasharray="3,2"/>
      <!-- Guias de período -->
      <line x1="192" y1="16" x2="192" y2="184" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="342" y1="16" x2="342" y2="184" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="462" y1="16" x2="462" y2="184" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <text x="72" y="198" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="192" y="198" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="342" y="198" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="462" y="198" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="512" y="198" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  boost_onda_il_iq1_id1: `
    <svg viewBox="0 0 540 286" class="study-svg" role="img" aria-label="Três gráficos alinhados: iL(t), iQ1(t) e iD1(t)">
      <!-- 1. iL(t) -->
      <text x="10" y="20" fill="#2ea043" font-size="11" font-weight="bold">iL(t)</text>
      <line x1="68" y1="80" x2="512" y2="80" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="68" y1="14" x2="68" y2="80" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="68" y1="46" x2="510" y2="46" stroke="#e3b341" stroke-width="1.1" stroke-dasharray="4,4"/>
      <polyline points="68,62 208,28 332,62 472,28 510,39" fill="none" stroke="#2ea043" stroke-width="2.5"/>
      <text x="62" y="32" fill="#2ea043" font-size="9" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="62" y="49" fill="#e3b341" font-size="9" text-anchor="end">IL</text>
      <text x="62" y="65" fill="#2ea043" font-size="9" font-weight="bold" text-anchor="end">ILmin</text>
      <text x="62" y="82" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>

      <!-- 2. iQ1(t) -->
      <text x="10" y="110" fill="#f0883e" font-size="11" font-weight="bold">iQ1(t)</text>
      <line x1="68" y1="170" x2="512" y2="170" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="68" y1="102" x2="68" y2="170" stroke="var(--text-muted)" stroke-width="1.1"/>
      <polyline points="68,170 68,148 208,116 208,170 332,170 332,148 472,116 472,170 510,170" fill="none" stroke="#f0883e" stroke-width="2.5"/>
      <text x="62" y="120" fill="#f0883e" font-size="9" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="62" y="151" fill="#f0883e" font-size="9" text-anchor="end">ILmin</text>
      <text x="62" y="172" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="138" y="112" fill="#f0883e" font-size="9" font-weight="bold" text-anchor="middle">Q1 conduz (0 a DT)</text>

      <!-- 3. iD1(t) -->
      <text x="10" y="200" fill="#e3b341" font-size="11" font-weight="bold">iD1(t)</text>
      <line x1="68" y1="262" x2="512" y2="262" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="68" y1="192" x2="68" y2="262" stroke="var(--text-muted)" stroke-width="1.1"/>
      <polyline points="68,262 208,262 208,208 332,240 332,262 472,262 472,208 510,218" fill="none" stroke="#e3b341" stroke-width="2.5"/>
      <text x="62" y="212" fill="#e3b341" font-size="9" font-weight="bold" text-anchor="end">ILmax</text>
      <text x="62" y="243" fill="#e3b341" font-size="9" text-anchor="end">ILmin</text>
      <text x="62" y="264" fill="var(--text-muted)" font-size="9" text-anchor="end">0</text>
      <text x="270" y="204" fill="#e3b341" font-size="9" font-weight="bold" text-anchor="middle">D1 conduz (DT a T) → saída</text>

      <!-- Guias verticais alinhando os 3 gráficos -->
      <line x1="208" y1="16" x2="208" y2="264" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="332" y1="16" x2="332" y2="264" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="472" y1="16" x2="472" y2="264" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <text x="68" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="208" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="332" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="472" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="512" y="278" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  boost_onda_ic: `
    <svg viewBox="0 0 540 132" class="study-svg" role="img" aria-label="Forma de onda de iC(t) no Boost e Buck-Boost">
      <text x="10" y="22" fill="#a371f7" font-size="11.5" font-weight="bold">iC(t)</text>
      <line x1="78" y1="68" x2="512" y2="68" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="78" y1="14" x2="78" y2="108" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="212" y1="16" x2="212" y2="108" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="336" y1="16" x2="336" y2="108" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="470" y1="16" x2="470" y2="108" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <polyline points="78,94 212,94 212,26 336,46 336,94 470,94 470,26 510,33" fill="none" stroke="#a371f7" stroke-width="2.6"/>
      <text x="72" y="30" fill="#a371f7" font-size="9" font-weight="bold" text-anchor="end">ILmax−Io</text>
      <text x="72" y="50" fill="#a371f7" font-size="9" text-anchor="end">ILmin−Io</text>
      <text x="72" y="71" fill="var(--text-muted)" font-size="9.5" text-anchor="end">0</text>
      <text x="72" y="97" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="end">−Io</text>
      <text x="145" y="106" fill="#f85149" font-size="8.8" text-anchor="middle">Descarrega (constante)</text>
      <text x="274" y="21" fill="#a371f7" font-size="8.8" text-anchor="middle">Carrega (linear)</text>
      <text x="78" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="212" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="336" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="470" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="512" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  boost_onda_vc: `
    <svg viewBox="0 0 540 132" class="study-svg" role="img" aria-label="Forma de onda de vC(t) no Boost e Buck-Boost">
      <text x="10" y="22" fill="#2ea043" font-size="11.5" font-weight="bold">vC(t)</text>
      <line x1="72" y1="62" x2="512" y2="62" stroke="var(--text-muted)" stroke-width="1.1" stroke-dasharray="3,3"/>
      <line x1="72" y1="14" x2="72" y2="108" stroke="var(--text-muted)" stroke-width="1.1"/>
      <line x1="212" y1="16" x2="212" y2="108" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="336" y1="16" x2="336" y2="108" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="470" y1="16" x2="470" y2="108" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <path d="M72,34 L212,90 Q274,44 336,34 L470,90 Q490,72 510,58" fill="none" stroke="#2ea043" stroke-width="2.6"/>
      <circle cx="72" cy="34" r="3.5" fill="#10b981"/>
      <circle cx="212" cy="90" r="3.5" fill="#f85149"/>
      <circle cx="336" cy="34" r="3.5" fill="#10b981"/>
      <text x="66" y="37" fill="#10b981" font-size="9.5" font-weight="bold" text-anchor="end">Máx</text>
      <text x="66" y="65" fill="var(--text-muted)" font-size="9.5" text-anchor="end">|Vo|</text>
      <text x="66" y="93" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="end">Mín</text>
      <text x="142" y="52" fill="var(--text-muted)" font-size="9" font-weight="bold" text-anchor="middle">Reta (0 a DT)</text>
      <text x="274" y="29" fill="var(--text-muted)" font-size="9" font-weight="bold" text-anchor="middle">Parábola (DT a T)</text>
      <text x="212" y="105" fill="#f85149" font-size="8.5" text-anchor="middle">Mín em DT</text>
      <text x="336" y="25" fill="#10b981" font-size="8.5" text-anchor="middle">Máx em T</text>
      <text x="72" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">0</text>
      <text x="212" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">DT</text>
      <text x="336" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T</text>
      <text x="470" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="middle">T+DT</text>
      <text x="512" y="123" fill="var(--text-muted)" font-size="9.5" text-anchor="end">t</text>
    </svg>
  `,

  buck_ondas_cap: `
    <svg viewBox="0 0 540 250" class="study-svg" role="img" aria-label="Formas de onda iQ1, iD1, iC e vC no Buck">
      <!-- iQ1 e iD1 -->
      <text x="10" y="20" fill="#f0883e" font-size="10.5" font-weight="bold">iQ1 / iD1</text>
      <line x1="65" y1="68" x2="510" y2="68" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="65,68 65,42 185,22 185,68 335,68 335,42 455,22 455,68" fill="none" stroke="#f0883e" stroke-width="2.2"/>
      <polyline points="65,68 185,68 185,22 335,42 335,68 455,68 455,22 510,31" fill="none" stroke="#e3b341" stroke-width="2.2" stroke-dasharray="5,2"/>
      <text x="125" y="20" fill="#f0883e" font-size="9.5" text-anchor="middle">iQ1 (0 a DT)</text>
      <text x="260" y="20" fill="#e3b341" font-size="9.5" text-anchor="middle">iD1 (DT a T)</text>

      <!-- iC -->
      <text x="10" y="100" fill="#a371f7" font-size="10.5" font-weight="bold">iC(t)</text>
      <line x1="65" y1="126" x2="510" y2="126" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <polyline points="65,150 185,102 335,150 455,102 510,124" fill="none" stroke="#a371f7" stroke-width="2.2"/>
      <text x="60" y="105" fill="#a371f7" font-size="9" text-anchor="end">+ΔiL/2</text>
      <text x="60" y="153" fill="#a371f7" font-size="9" text-anchor="end">−ΔiL/2</text>

      <!-- vC (parábolas) -->
      <text x="10" y="182" fill="#2ea043" font-size="10.5" font-weight="bold">vC(t)</text>
      <line x1="65" y1="205" x2="510" y2="205" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M65,205 Q125,235 185,205 Q260,175 335,205 Q395,235 455,205 Q482,190 510,192" fill="none" stroke="#2ea043" stroke-width="2.4"/>
      <text x="60" y="208" fill="var(--text-muted)" font-size="9" text-anchor="end">Vo</text>
      <text x="125" y="232" fill="#2ea043" font-size="9" text-anchor="middle">Mín (DT/2)</text>
      <text x="260" y="182" fill="#2ea043" font-size="9" text-anchor="middle">Máx ((1+D)T/2)</text>

      <!-- Guias -->
      <line x1="185" y1="14" x2="185" y2="236" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="335" y1="14" x2="335" y2="236" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="455" y1="14" x2="455" y2="236" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <text x="65" y="246" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="185" y="246" fill="var(--text-muted)" font-size="9" text-anchor="middle">DT</text>
      <text x="335" y="246" fill="var(--text-muted)" font-size="9" text-anchor="middle">T</text>
      <text x="455" y="246" fill="var(--text-muted)" font-size="9" text-anchor="middle">T+DT</text>
    </svg>
  `,

  boost_circuito: `
    <div class="flyback-interactive-wrap" data-fb-widget
         data-status-on="1ª Etapa (Q1 FECHADA): D1 bloqueado • Fonte Vg carrega L (iL sobe, vL = Vg) • Capacitor C alimenta Ro sozinho."
         data-status-off="2ª Etapa (Q1 ABERTA): D1 conduz • Vg + L transferem energia para C e Ro (Vo > Vg, iL desce, vL = Vg − Vo).">
      <div class="flyback-controls">
        <button type="button" class="btn-fb-state active-on" data-fb-btn="on" onclick="setEstadoChaveFlyback(this, 'on')">&#9679; Q1 Fechada (ton)</button>
        <button type="button" class="btn-fb-state" data-fb-btn="off" onclick="setEstadoChaveFlyback(this, 'off')">&#9675; Q1 Aberta (toff)</button>
        <button type="button" class="btn-fb-state" data-fb-btn="auto" onclick="toggleAnimacaoFlyback(this)">&#9654; Animar Ciclo</button>
      </div>
      <svg viewBox="0 0 500 192" class="study-svg fb-svg" data-state="on" role="img" aria-label="Circuito Interativo do Conversor Boost">
        <!-- Fonte Vg -->
        <circle cx="48" cy="95" r="20" fill="none" stroke="var(--accent)" stroke-width="2"/>
        <text x="48" y="90" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">+</text>
        <text x="48" y="107" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">−</text>
        <text x="16" y="99" fill="var(--text-title)" font-size="11" font-weight="bold" text-anchor="middle">Vg</text>
        <line x1="48" y1="75" x2="48" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="48" y1="40" x2="95" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="48" y1="115" x2="48" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="48" y1="152" x2="420" y2="152" stroke="var(--text-main)" stroke-width="2"/>

        <!-- Indutor L na entrada -->
        <path d="M95,40 Q105,20 115,40 Q125,20 135,40 Q145,20 155,40 Q165,20 175,40" fill="none" stroke="#58a6ff" stroke-width="2.5"/>
        <text x="135" y="18" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">L</text>
        <line x1="175" y1="40" x2="235" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="205" cy="40" r="3.5" fill="var(--text-title)"/>
        <circle cx="205" cy="152" r="3" fill="var(--text-title)"/>

        <!-- Fluxo animado Q1 FECHADA (ton): Vg -> L -> Q1 -> Vg (verde) + C -> Ro (azul) -->
        <g class="fb-on-only">
          <path d="M48,75 L48,40 L95,40" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <path d="M175,40 L205,40 L205,152 L48,152 L48,115" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <path d="M345,84 L345,40 L420,40 L420,66" fill="none" stroke="#38bdf8" stroke-width="3" class="fb-flow"/>
          <path d="M420,118 L420,152 L345,152 L345,100" fill="none" stroke="#38bdf8" stroke-width="3" class="fb-flow"/>
          <text x="383" y="22" fill="#38bdf8" font-size="9" font-weight="bold" text-anchor="middle">C &rarr; Ro</text>
        </g>

        <!-- Fluxo animado Q1 ABERTA (toff): Vg -> L -> D1 -> C || Ro -> Vg (âmbar) -->
        <g class="fb-off-only">
          <path d="M48,75 L48,40 L95,40" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M175,40 L420,40 L420,66" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M420,118 L420,152 L48,152 L48,115" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M345,40 L345,84" fill="none" stroke="#38bdf8" stroke-width="2.5" class="fb-flow"/>
          <path d="M345,100 L345,152" fill="none" stroke="#38bdf8" stroke-width="2.5" class="fb-flow"/>
          <text x="383" y="22" fill="#f59e0b" font-size="9" font-weight="bold" text-anchor="middle">Recarrega C + Ro</text>
        </g>

        <!-- Sentidos fixos de referência das correntes (fora das linhas, sempre visíveis): iL, iQ1, iD1, iC, Io -->
        <g>
          <!-- iL = ig (abaixo do indutor, fora da linha) -->
          <line x1="118" y1="53" x2="148" y2="53" stroke="#58a6ff" stroke-width="1.8"/>
          <polygon points="144,49 152,53 144,57" fill="#58a6ff"/>
          <text x="135" y="67" fill="#58a6ff" font-size="10" font-weight="bold" text-anchor="middle">iL = ig</text>
          <!-- iQ1 (descendo ao lado de Q1) -->
          <line x1="217" y1="82" x2="217" y2="104" stroke="#f0883e" stroke-width="1.8"/>
          <polygon points="213,100 217,108 221,100" fill="#f0883e"/>
          <text x="224" y="99" fill="#f0883e" font-size="10" font-weight="bold">iQ1</text>
          <!-- iD1 (acima do fio após D1, fora da linha) -->
          <line x1="286" y1="28" x2="314" y2="28" stroke="#e3b341" stroke-width="1.8"/>
          <polygon points="310,24 318,28 310,32" fill="#e3b341"/>
          <text x="302" y="21" fill="#e3b341" font-size="10" font-weight="bold" text-anchor="middle">iD1</text>
          <!-- iC (descendo ao lado do capacitor) -->
          <line x1="357" y1="51" x2="357" y2="71" stroke="#a371f7" stroke-width="1.8"/>
          <polygon points="353,67 357,75 361,67" fill="#a371f7"/>
          <text x="364" y="66" fill="#a371f7" font-size="10" font-weight="bold">iC</text>
          <!-- Io (abaixo do fio indo para Ro, fora da linha) -->
          <line x1="380" y1="52" x2="404" y2="52" stroke="#2ea043" stroke-width="1.8"/>
          <polygon points="400,48 408,52 400,56" fill="#2ea043"/>
          <text x="394" y="65" fill="#2ea043" font-size="10" font-weight="bold" text-anchor="middle">Io</text>
        </g>

        <!-- Chave Q1 clicável para o terra -->
        <g class="fb-q1-hitbox" onclick="setEstadoChaveFlyback(this, 'toggle')" title="Clique para abrir ou fechar Q1">
          <rect x="176" y="68" width="46" height="54" fill="transparent"/>
          <line x1="205" y1="40" x2="205" y2="75" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="205" y1="115" x2="205" y2="152" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="205" y1="75" x2="205" y2="115" stroke="#10b981" stroke-width="3.2" class="fb-on-only"/>
          <line x1="205" y1="75" x2="188" y2="112" stroke="#f59e0b" stroke-width="2.6" class="fb-off-only"/>
          <circle cx="205" cy="75" r="3.2" fill="#f0883e"/>
          <circle cx="205" cy="115" r="3.2" fill="#f0883e"/>
          <text x="180" y="98" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="end">Q1</text>
        </g>

        <!-- Diodo D1 em série (apaga em ton) -->
        <g class="fb-dim-when-on">
          <polygon points="235,28 235,52 262,40" fill="none" stroke="#e3b341" stroke-width="2.2"/>
          <line x1="262" y1="28" x2="262" y2="52" stroke="#e3b341" stroke-width="2.4"/>
          <line x1="262" y1="40" x2="345" y2="40" stroke="var(--text-main)" stroke-width="2"/>
          <text x="248" y="18" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">D1</text>
        </g>
        <text x="260" y="66" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="middle" class="fb-on-only">D1 bloqueado</text>
        <text x="260" y="66" fill="#10b981" font-size="9.5" font-weight="bold" text-anchor="middle" class="fb-off-only">D1 conduz &rarr;</text>

        <!-- Saída C || Ro -->
        <line x1="345" y1="40" x2="420" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="345" cy="40" r="3.5" fill="var(--text-title)"/>
        <circle cx="345" cy="152" r="3" fill="var(--text-title)"/>
        <line x1="345" y1="40" x2="345" y2="86" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="330" y1="86" x2="360" y2="86" stroke="#a371f7" stroke-width="2.4"/>
        <line x1="330" y1="98" x2="360" y2="98" stroke="#a371f7" stroke-width="2.4"/>
        <line x1="345" y1="98" x2="345" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <text x="323" y="96" fill="#a371f7" font-size="11" font-weight="bold" text-anchor="end">C</text>

        <line x1="420" y1="40" x2="420" y2="66" stroke="var(--text-main)" stroke-width="2"/>
        <polyline points="420,66 412,72 428,80 412,88 428,96 412,104 428,112 420,118" fill="none" stroke="#2ea043" stroke-width="2"/>
        <line x1="420" y1="118" x2="420" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <text x="444" y="96" fill="#2ea043" font-size="11" font-weight="bold">Ro</text>
        <text x="470" y="55" fill="#2ea043" font-size="12" font-weight="bold">+</text>
        <text x="470" y="98" fill="var(--text-title)" font-size="11" font-weight="bold">Vo</text>
        <text x="470" y="142" fill="#f85149" font-size="12" font-weight="bold">−</text>
        <text x="250" y="182" fill="var(--text-muted)" font-size="9.5" font-weight="bold" text-anchor="middle">Dica: clique diretamente na chave Q1 ou use os botões acima</text>
      </svg>
      <div class="flyback-legend">
        <span class="flyback-legend-item"><span class="flyback-legend-dash"></span> <strong>Fluxo tracejado animado:</strong> caminho da <strong>corrente (i)</strong></span>
        <span class="flyback-legend-item"><span class="flyback-legend-volt"><span class="v-plus">+</span>/<span class="v-minus">−</span></span> <strong>Polaridade da tensão (v)</strong> (tensão não circula; fica entre terminais)</span>
      </div>
      <div class="flyback-live-status state-on" data-fb-status>
        1ª Etapa (Q1 FECHADA): D1 bloqueado • Fonte Vg carrega L (iL sobe, vL = Vg) • Capacitor C alimenta Ro sozinho.
      </div>
    </div>
  `,

  boost_etapas: `
    <svg viewBox="0 0 560 166" class="study-svg" role="img" aria-label="Etapas 1 e 2 do Conversor Boost com caminho da corrente e polaridades">
      <!-- Etapa 1 -->
      <rect x="6" y="6" width="268" height="154" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="140" y="22" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">Etapa 1 (0 a DT): Q1 ON, D1 OFF</text>
      <circle cx="42" cy="86" r="15" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="42" y="90" fill="var(--accent)" font-size="10" font-weight="bold" text-anchor="middle">Vg</text>
      <text x="20" y="75" fill="#2ea043" font-size="10" font-weight="bold">+</text>
      <text x="20" y="102" fill="#f85149" font-size="10" font-weight="bold">−</text>
      <line x1="42" y1="71" x2="42" y2="48" stroke="#10b981" stroke-width="2.2"/>
      <line x1="42" y1="48" x2="74" y2="48" stroke="#10b981" stroke-width="2.2"/>
      <path d="M74,48 Q82,34 90,48 Q98,34 106,48 Q114,34 122,48" fill="none" stroke="#58a6ff" stroke-width="2.2"/>
      <text x="72" y="36" fill="#2ea043" font-size="10" font-weight="bold" text-anchor="middle">+</text>
      <text x="124" y="36" fill="#f85149" font-size="10" font-weight="bold" text-anchor="middle">−</text>
      <text x="98" y="66" fill="#58a6ff" font-size="9.2" font-weight="bold" text-anchor="middle">vL = Vg</text>
      <line x1="122" y1="48" x2="150" y2="48" stroke="#10b981" stroke-width="2.2"/>
      <line x1="150" y1="48" x2="150" y2="128" stroke="#10b981" stroke-width="2.2"/>
      <line x1="42" y1="101" x2="42" y2="128" stroke="#10b981" stroke-width="2.2"/>
      <line x1="42" y1="128" x2="150" y2="128" stroke="#10b981" stroke-width="2.2"/>
      <text x="157" y="76" fill="#f0883e" font-size="9" font-weight="bold">Q1 ON</text>
      <!-- Setas da corrente iL (fora das linhas, sentido horário) -->
      <line x1="44" y1="38" x2="62" y2="38" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="59,35 65,38 59,41" fill="#10b981"/>
      <text x="53" y="34" fill="#10b981" font-size="8.8" font-weight="bold" text-anchor="middle">iL</text>
      <line x1="160" y1="84" x2="160" y2="104" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="157,101 160,107 163,101" fill="#10b981"/>
      <text x="167" y="98" fill="#10b981" font-size="8.8" font-weight="bold">iQ1</text>
      <line x1="110" y1="138" x2="80" y2="138" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="83,135 77,138 83,141" fill="#10b981"/>
      <!-- Diodo D1 bloqueado na Etapa 1 (tracejado) -->
      <g opacity="0.45">
        <circle cx="150" cy="48" r="2.2" fill="var(--text-muted)"/>
        <line x1="150" y1="48" x2="170" y2="48" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="3,2"/>
        <polygon points="170,41 170,55 184,48" fill="var(--input-bg)" stroke="var(--text-muted)" stroke-width="1.6"/>
        <line x1="184" y1="41" x2="184" y2="55" stroke="var(--text-muted)" stroke-width="1.8"/>
        <line x1="184" y1="48" x2="206" y2="48" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="3,2"/>
        <text x="177" y="36" fill="var(--text-muted)" font-size="8" text-anchor="middle">D1 OFF</text>
      </g>
      <!-- Bloco C || Ro -->
      <rect x="206" y="54" width="54" height="68" rx="4" fill="none" stroke="#a371f7" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="233" y="82" fill="#a371f7" font-size="9" font-weight="bold" text-anchor="middle">C supre</text>
      <text x="233" y="95" fill="#a371f7" font-size="9" text-anchor="middle">Ro (Io ↓)</text>
      <text x="140" y="153" fill="var(--text-muted)" font-size="9.2" text-anchor="middle">Fonte carrega L (iL sobe); C alimenta Ro</text>

      <!-- Etapa 2 -->
      <rect x="286" y="6" width="268" height="154" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="420" y="22" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">Etapa 2 (DT a T): Q1 OFF, D1 ON</text>
      <circle cx="322" cy="86" r="15" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="322" y="90" fill="var(--accent)" font-size="10" font-weight="bold" text-anchor="middle">Vg</text>
      <text x="300" y="75" fill="#2ea043" font-size="10" font-weight="bold">+</text>
      <text x="300" y="102" fill="#f85149" font-size="10" font-weight="bold">−</text>
      <line x1="322" y1="71" x2="322" y2="48" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="322" y1="48" x2="354" y2="48" stroke="#e3b341" stroke-width="2.2"/>
      <path d="M354,48 Q362,34 370,48 Q378,34 386,48 Q394,34 402,48" fill="none" stroke="#58a6ff" stroke-width="2.2"/>
      <text x="352" y="36" fill="#2ea043" font-size="10" font-weight="bold" text-anchor="middle">+</text>
      <text x="404" y="36" fill="#f85149" font-size="10" font-weight="bold" text-anchor="middle">−</text>
      <text x="378" y="66" fill="#f85149" font-size="9.2" font-weight="bold" text-anchor="middle">vL = Vg − Vo</text>
      <line x1="402" y1="48" x2="444" y2="48" stroke="#e3b341" stroke-width="2.2"/>
      <!-- Diodo D1 conduzindo (apontando para a direita) -->
      <polygon points="444,40 444,56 462,48" fill="var(--input-bg)" stroke="#e3b341" stroke-width="2"/>
      <line x1="462" y1="40" x2="462" y2="56" stroke="#e3b341" stroke-width="2.4"/>
      <line x1="462" y1="48" x2="512" y2="48" stroke="#e3b341" stroke-width="2.2"/>
      <!-- Setas da corrente iL (fora das linhas, sentido horário) -->
      <line x1="438" y1="35" x2="472" y2="35" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="469,32 475,35 469,38" fill="#e3b341"/>
      <text x="454" y="68" fill="#e3b341" font-size="8.6" font-weight="bold" text-anchor="middle">D1 ON (iD1=iL)</text>
      <rect x="498" y="68" width="28" height="36" rx="3" fill="none" stroke="#2ea043" stroke-width="1.8"/>
      <text x="512" y="90" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="middle">Vo</text>
      <text x="532" y="75" fill="#2ea043" font-size="9.5" font-weight="bold">+</text>
      <text x="532" y="103" fill="#f85149" font-size="9.5" font-weight="bold">−</text>
      <line x1="512" y1="48" x2="512" y2="68" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="512" y1="104" x2="512" y2="128" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="322" y1="101" x2="322" y2="128" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="322" y1="128" x2="512" y2="128" stroke="#e3b341" stroke-width="2.2"/>
      <!-- Seta retorno inferior -->
      <line x1="435" y1="138" x2="395" y2="138" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="398,135 392,138 398,141" fill="#e3b341"/>
      <text x="415" y="153" fill="var(--text-muted)" font-size="9.2" text-anchor="middle">Vg + L transferem energia para C e carga</text>
    </svg>
  `,

  boost_ondas_cap: `
    <svg viewBox="0 0 540 245" class="study-svg" role="img" aria-label="Formas de onda iC e vC no Boost e Buck-Boost">
      <!-- iD1 -->
      <text x="10" y="20" fill="#e3b341" font-size="10.5" font-weight="bold">iD1(t)</text>
      <line x1="72" y1="62" x2="510" y2="62" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="72,62 212,62 212,20 332,36 332,62 472,62 472,20 510,25" fill="none" stroke="#e3b341" stroke-width="2.2"/>
      <text x="66" y="24" fill="#e3b341" font-size="9" text-anchor="end">ILmax</text>
      <text x="66" y="40" fill="#e3b341" font-size="9" text-anchor="end">ILmin</text>

      <!-- iC -->
      <text x="10" y="96" fill="#a371f7" font-size="10.5" font-weight="bold">iC(t)</text>
      <line x1="72" y1="126" x2="510" y2="126" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <polyline points="72,148 212,148 212,92 332,108 332,148 472,148 472,92 510,97" fill="none" stroke="#a371f7" stroke-width="2.2"/>
      <text x="66" y="95" fill="#a371f7" font-size="8.5" text-anchor="end">ILmax−Io</text>
      <text x="66" y="151" fill="#a371f7" font-size="9" text-anchor="end">−Io</text>

      <!-- vC (reta na Etapa 1, parábola na Etapa 2) -->
      <text x="10" y="182" fill="#2ea043" font-size="10.5" font-weight="bold">vC(t)</text>
      <line x1="72" y1="204" x2="510" y2="204" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="3,3"/>
      <path d="M72,184 L212,224 Q272,190 332,184 L472,224 Q492,208 510,198" fill="none" stroke="#2ea043" stroke-width="2.4"/>
      <text x="66" y="187" fill="#2ea043" font-size="9" text-anchor="end">Máx</text>
      <text x="66" y="207" fill="var(--text-muted)" font-size="9" text-anchor="end">|Vo|</text>
      <text x="66" y="227" fill="#2ea043" font-size="9" text-anchor="end">Mín</text>
      <text x="142" y="198" fill="var(--text-muted)" font-size="8.5" text-anchor="middle">Reta</text>
      <text x="272" y="184" fill="var(--text-muted)" font-size="8.5" text-anchor="middle">Parábola</text>

      <line x1="212" y1="14" x2="212" y2="234" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="332" y1="14" x2="332" y2="234" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <line x1="472" y1="14" x2="472" y2="234" stroke="var(--card-border)" stroke-dasharray="2,3"/>
      <text x="72" y="242" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="212" y="242" fill="var(--text-muted)" font-size="9" text-anchor="middle">DT</text>
      <text x="332" y="242" fill="var(--text-muted)" font-size="9" text-anchor="middle">T</text>
      <text x="472" y="242" fill="var(--text-muted)" font-size="9" text-anchor="middle">T+DT</text>
    </svg>
  `,

  buckboost_circuito: `
    <div class="flyback-interactive-wrap" data-fb-widget
         data-status-on="1ª Etapa (Q1 FECHADA): D1 bloqueado • Fonte Vg carrega só o indutor L (iL sobe) • Capacitor C alimenta Ro sozinho."
         data-status-off="2ª Etapa (Q1 ABERTA): Fonte isolada • L descarrega por D1 entrando pelo terminal inferior da carga (polaridade invertida).">
      <div class="flyback-controls">
        <button type="button" class="btn-fb-state active-on" data-fb-btn="on" onclick="setEstadoChaveFlyback(this, 'on')">&#9679; Q1 Fechada (ton)</button>
        <button type="button" class="btn-fb-state" data-fb-btn="off" onclick="setEstadoChaveFlyback(this, 'off')">&#9675; Q1 Aberta (toff)</button>
        <button type="button" class="btn-fb-state" data-fb-btn="auto" onclick="toggleAnimacaoFlyback(this)">&#9654; Animar Ciclo</button>
      </div>
      <svg viewBox="0 0 500 192" class="study-svg fb-svg" data-state="on" role="img" aria-label="Circuito Interativo do Conversor Buck-Boost">
        <!-- Fonte Vg (apaga em toff) -->
        <g class="fb-dim-when-off">
          <circle cx="48" cy="95" r="20" fill="none" stroke="var(--accent)" stroke-width="2"/>
          <text x="48" y="90" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">+</text>
          <text x="48" y="107" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">−</text>
          <text x="16" y="99" fill="var(--text-title)" font-size="11" font-weight="bold" text-anchor="middle">Vg</text>
          <line x1="48" y1="75" x2="48" y2="40" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="40" x2="108" y2="40" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="115" x2="48" y2="152" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="152" x2="192" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        </g>

        <!-- Conexões principais -->
        <line x1="152" y1="40" x2="232" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="192" y1="152" x2="420" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="192" cy="40" r="3.5" fill="var(--text-title)"/>
        <circle cx="192" cy="152" r="3" fill="var(--text-title)"/>

        <!-- Fluxo animado Q1 FECHADA (ton): Vg -> Q1 -> L -> Vg (verde) + C -> Ro (azul) -->
        <g class="fb-on-only">
          <path d="M48,75 L48,40 L192,40 L192,62" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <path d="M192,126 L192,152 L48,152 L48,115" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <path d="M345,100 L345,152 L420,152 L420,118" fill="none" stroke="#38bdf8" stroke-width="3" class="fb-flow"/>
          <path d="M420,66 L420,40 L345,40 L345,84" fill="none" stroke="#38bdf8" stroke-width="3" class="fb-flow"/>
          <text x="383" y="22" fill="#38bdf8" font-size="9" font-weight="bold" text-anchor="middle">C &rarr; Ro</text>
        </g>

        <!-- Fluxo animado Q1 ABERTA (toff): L (desce) -> base -> sobe em Ro e C -> D1 (esq) -> topo de L -->
        <g class="fb-off-only">
          <path d="M192,126 L192,152 L420,152 L420,118" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M420,66 L420,40 L192,40 L192,62" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M345,152 L345,100" fill="none" stroke="#38bdf8" stroke-width="2.5" class="fb-flow"/>
          <path d="M345,84 L345,40" fill="none" stroke="#38bdf8" stroke-width="2.5" class="fb-flow"/>
          <text x="383" y="22" fill="#f59e0b" font-size="9" font-weight="bold" text-anchor="middle">&larr; Polaridade invertida</text>
        </g>

        <!-- Sentidos fixos de referência das correntes (fora das linhas, sempre visíveis): iQ1, iL, iD1, iC, Io -->
        <g>
          <!-- iQ1 (acima do fio antes de Q1, fora da linha) -->
          <line x1="62" y1="28" x2="90" y2="28" stroke="#f0883e" stroke-width="1.8"/>
          <polygon points="86,24 94,28 86,32" fill="#f0883e"/>
          <text x="78" y="21" fill="#f0883e" font-size="10" font-weight="bold" text-anchor="middle">iQ1</text>
          <!-- iD1 (acima do fio após D1 apontando para a esquerda, fora da linha) -->
          <line x1="316" y1="28" x2="288" y2="28" stroke="#e3b341" stroke-width="1.8"/>
          <polygon points="292,24 284,28 292,32" fill="#e3b341"/>
          <text x="300" y="21" fill="#e3b341" font-size="10" font-weight="bold" text-anchor="middle">iD1</text>
          <!-- iC (subindo ao lado do capacitor) -->
          <line x1="357" y1="134" x2="357" y2="114" stroke="#a371f7" stroke-width="1.8"/>
          <polygon points="353,118 357,110 361,118" fill="#a371f7"/>
          <text x="364" y="128" fill="#a371f7" font-size="10" font-weight="bold">iC</text>
          <!-- Io (subindo ao lado de Ro) -->
          <line x1="406" y1="142" x2="406" y2="122" stroke="#2ea043" stroke-width="1.8"/>
          <polygon points="402,126 406,118 410,126" fill="#2ea043"/>
          <text x="398" y="136" fill="#2ea043" font-size="10" font-weight="bold" text-anchor="end">Io</text>
        </g>

        <!-- Chave Q1 clicável -->
        <g class="fb-q1-hitbox" onclick="setEstadoChaveFlyback(this, 'toggle')" title="Clique para abrir ou fechar Q1">
          <rect x="102" y="16" width="58" height="36" fill="transparent"/>
          <line x1="108" y1="40" x2="152" y2="40" stroke="#10b981" stroke-width="3.2" class="fb-on-only"/>
          <line x1="108" y1="40" x2="148" y2="21" stroke="#f59e0b" stroke-width="2.6" class="fb-off-only"/>
          <circle cx="108" cy="40" r="3.2" fill="#f0883e"/>
          <circle cx="152" cy="40" r="3.2" fill="#f0883e"/>
          <text x="130" y="14" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">Q1</text>
        </g>

        <!-- Indutor L em derivação para o terra -->
        <line x1="192" y1="40" x2="192" y2="62" stroke="var(--text-main)" stroke-width="2"/>
        <path d="M192,62 Q210,70 192,78 Q210,86 192,94 Q210,102 192,110 Q210,118 192,126" fill="none" stroke="#58a6ff" stroke-width="2.5"/>
        <line x1="192" y1="126" x2="192" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <text x="174" y="98" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="end">L</text>
        <text x="212" y="98" fill="#58a6ff" font-size="10" font-weight="bold">&darr; iL</text>

        <!-- Diodo D1 apontando para a esquerda (apaga em ton) -->
        <g class="fb-dim-when-on">
          <line x1="232" y1="28" x2="232" y2="52" stroke="#e3b341" stroke-width="2.4"/>
          <polygon points="232,40 260,28 260,52" fill="none" stroke="#e3b341" stroke-width="2.2"/>
          <line x1="260" y1="40" x2="345" y2="40" stroke="var(--text-main)" stroke-width="2"/>
          <text x="246" y="18" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">D1</text>
        </g>
        <text x="260" y="66" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="middle" class="fb-on-only">D1 bloqueado</text>
        <text x="260" y="66" fill="#10b981" font-size="9.5" font-weight="bold" text-anchor="middle" class="fb-off-only">&larr; D1 conduz</text>

        <!-- Saída C || Ro -->
        <line x1="345" y1="40" x2="420" y2="40" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="345" cy="40" r="3.5" fill="var(--text-title)"/>
        <circle cx="345" cy="152" r="3" fill="var(--text-title)"/>
        <line x1="345" y1="40" x2="345" y2="86" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="330" y1="86" x2="360" y2="86" stroke="#a371f7" stroke-width="2.4"/>
        <line x1="330" y1="98" x2="360" y2="98" stroke="#a371f7" stroke-width="2.4"/>
        <line x1="345" y1="98" x2="345" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <text x="323" y="96" fill="#a371f7" font-size="11" font-weight="bold" text-anchor="end">C</text>

        <line x1="420" y1="40" x2="420" y2="66" stroke="var(--text-main)" stroke-width="2"/>
        <polyline points="420,66 412,72 428,80 412,88 428,96 412,104 428,112 420,118" fill="none" stroke="#2ea043" stroke-width="2"/>
        <line x1="420" y1="118" x2="420" y2="152" stroke="var(--text-main)" stroke-width="2"/>
        <text x="444" y="96" fill="#2ea043" font-size="11" font-weight="bold">Ro</text>
        <text x="472" y="55" fill="#f85149" font-size="12" font-weight="bold">−</text>
        <text x="472" y="98" fill="var(--text-title)" font-size="11" font-weight="bold">|Vo|</text>
        <text x="472" y="142" fill="#2ea043" font-size="12" font-weight="bold">+</text>
        <text x="250" y="182" fill="var(--text-muted)" font-size="9.5" font-weight="bold" text-anchor="middle">Dica: clique diretamente na chave Q1 ou use os botões acima</text>
      </svg>
      <div class="flyback-legend">
        <span class="flyback-legend-item"><span class="flyback-legend-dash"></span> <strong>Fluxo tracejado animado:</strong> caminho da <strong>corrente (i)</strong></span>
        <span class="flyback-legend-item"><span class="flyback-legend-volt"><span class="v-plus">+</span>/<span class="v-minus">−</span></span> <strong>Polaridade da tensão (v)</strong> (tensão não circula; fica entre terminais)</span>
      </div>
      <div class="flyback-live-status state-on" data-fb-status>
        1ª Etapa (Q1 FECHADA): D1 bloqueado • Fonte Vg carrega só o indutor L (iL sobe) • Capacitor C alimenta Ro sozinho.
      </div>
    </div>
  `,

  buckboost_etapas: `
    <svg viewBox="0 0 560 166" class="study-svg" role="img" aria-label="Etapas 1 e 2 do Conversor Buck-Boost com caminho da corrente e polaridades">
      <!-- Etapa 1 -->
      <rect x="6" y="6" width="268" height="154" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="140" y="22" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">Etapa 1 (0 a DT): Q1 ON, D1 OFF</text>
      <circle cx="38" cy="86" r="15" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="38" y="90" fill="var(--accent)" font-size="10" font-weight="bold" text-anchor="middle">Vg</text>
      <text x="20" y="75" fill="#2ea043" font-size="10" font-weight="bold">+</text>
      <text x="20" y="102" fill="#f85149" font-size="10" font-weight="bold">−</text>
      <line x1="38" y1="71" x2="38" y2="48" stroke="#10b981" stroke-width="2.2"/>
      <line x1="38" y1="48" x2="140" y2="48" stroke="#10b981" stroke-width="2.2"/>
      <!-- Seta topo iQ1 = iL -->
      <line x1="72" y1="39" x2="104" y2="39" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="101,36 107,39 101,42" fill="#10b981"/>
      <text x="89" y="34" fill="#10b981" font-size="8.8" font-weight="bold" text-anchor="middle">Q1 ON (iQ1=iL)</text>
      <path d="M140,64 Q154,72 140,80 Q154,88 140,96 Q154,104 140,112" fill="none" stroke="#58a6ff" stroke-width="2.2"/>
      <line x1="140" y1="48" x2="140" y2="64" stroke="#10b981" stroke-width="2.2"/>
      <line x1="140" y1="112" x2="140" y2="128" stroke="#10b981" stroke-width="2.2"/>
      <text x="128" y="64" fill="#2ea043" font-size="9.5" font-weight="bold">+</text>
      <text x="128" y="114" fill="#f85149" font-size="9.5" font-weight="bold">−</text>
      <text x="102" y="90" fill="#58a6ff" font-size="9.2" font-weight="bold" text-anchor="middle">vL = Vg</text>
      <!-- Seta descendo ao lado de L -->
      <line x1="158" y1="76" x2="158" y2="98" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="155,95 158,101 161,95" fill="#10b981"/>
      <text x="165" y="91" fill="#10b981" font-size="8.8" font-weight="bold">iL</text>
      <line x1="38" y1="101" x2="38" y2="128" stroke="#10b981" stroke-width="2.2"/>
      <line x1="38" y1="128" x2="140" y2="128" stroke="#10b981" stroke-width="2.2"/>
      <!-- Seta retorno inferior -->
      <line x1="104" y1="138" x2="72" y2="138" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="75,135 69,138 75,141" fill="#10b981"/>
      <!-- Diodo D1 bloqueado na Etapa 1 (apontando para a esquerda, tracejado) -->
      <g opacity="0.45">
        <circle cx="140" cy="48" r="2.2" fill="var(--text-muted)"/>
        <line x1="140" y1="48" x2="162" y2="48" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="3,2"/>
        <line x1="162" y1="41" x2="162" y2="55" stroke="var(--text-muted)" stroke-width="1.8"/>
        <polygon points="162,48 176,41 176,55" fill="var(--input-bg)" stroke="var(--text-muted)" stroke-width="1.6"/>
        <line x1="176" y1="48" x2="200" y2="48" stroke="var(--text-muted)" stroke-width="1.4" stroke-dasharray="3,2"/>
        <text x="169" y="36" fill="var(--text-muted)" font-size="8" text-anchor="middle">D1 OFF</text>
      </g>
      <!-- Bloco C || Ro -->
      <rect x="200" y="54" width="60" height="68" rx="4" fill="none" stroke="#a371f7" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="230" y="82" fill="#a371f7" font-size="9" font-weight="bold" text-anchor="middle">C supre</text>
      <text x="230" y="95" fill="#a371f7" font-size="9" text-anchor="middle">Ro (Io ↑)</text>
      <text x="140" y="153" fill="var(--text-muted)" font-size="9.2" text-anchor="middle">Fonte carrega apenas L; carga isolada</text>

      <!-- Etapa 2 -->
      <rect x="286" y="6" width="268" height="154" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="420" y="22" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">Etapa 2 (DT a T): Q1 OFF, D1 ON</text>
      <path d="M356,64 Q370,72 356,80 Q370,88 356,96 Q370,104 356,112" fill="none" stroke="#58a6ff" stroke-width="2.2"/>
      <line x1="356" y1="48" x2="356" y2="64" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="356" y1="112" x2="356" y2="128" stroke="#e3b341" stroke-width="2.2"/>
      <text x="342" y="64" fill="#2ea043" font-size="9.5" font-weight="bold">+</text>
      <text x="342" y="114" fill="#f85149" font-size="9.5" font-weight="bold">−</text>
      <!-- Seta descendo ao lado de L -->
      <line x1="376" y1="76" x2="376" y2="98" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="373,95 376,101 379,95" fill="#e3b341"/>
      <text x="383" y="91" fill="#e3b341" font-size="8.8" font-weight="bold">iL</text>
      <!-- Diodo D1 conduzindo (catodo à esquerda, anodo à direita) -->
      <line x1="356" y1="48" x2="416" y2="48" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="416" y1="40" x2="416" y2="56" stroke="#e3b341" stroke-width="2.4"/>
      <polygon points="416,48 434,40 434,56" fill="var(--input-bg)" stroke="#e3b341" stroke-width="2"/>
      <line x1="434" y1="48" x2="495" y2="48" stroke="#e3b341" stroke-width="2.2"/>
      <!-- Seta topo apontando para a esquerda (iD1 = iL) -->
      <line x1="444" y1="35" x2="408" y2="35" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="411,32 405,35 411,38" fill="#e3b341"/>
      <text x="425" y="68" fill="#e3b341" font-size="8.5" font-weight="bold" text-anchor="middle">D1 ON (iD1=iL)</text>
      <text x="425" y="96" fill="var(--text-muted)" font-size="7.3" text-anchor="middle">Pol. física de L inverte</text>
      <text x="425" y="106" fill="var(--text-muted)" font-size="7.3" text-anchor="middle">(− cima / + baixo) p/ D1</text>
      <rect x="479" y="68" width="32" height="36" rx="3" fill="none" stroke="#2ea043" stroke-width="1.8"/>
      <text x="495" y="90" fill="#2ea043" font-size="9.5" font-weight="bold" text-anchor="middle">|Vo|</text>
      <text x="518" y="74" fill="#f85149" font-size="10" font-weight="bold">−</text>
      <text x="518" y="104" fill="#2ea043" font-size="10" font-weight="bold">+</text>
      <!-- Seta subindo ao lado da carga -->
      <line x1="470" y1="98" x2="470" y2="76" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="467,79 470,73 473,79" fill="#e3b341"/>
      <line x1="495" y1="48" x2="495" y2="68" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="495" y1="104" x2="495" y2="128" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="356" y1="128" x2="495" y2="128" stroke="#e3b341" stroke-width="2.2"/>
      <!-- Seta inferior apontando para a direita -->
      <line x1="408" y1="138" x2="442" y2="138" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="439,135 445,138 439,141" fill="#e3b341"/>
      <text x="318" y="90" fill="#f85149" font-size="9" font-weight="bold" text-anchor="middle">vL=−|Vo|</text>
      <text x="420" y="153" fill="var(--text-muted)" font-size="9.2" text-anchor="middle">Fonte isolada; L transfere energia para C e Ro</text>
    </svg>
  `,

  flyback_circuito: `
    <div class="flyback-interactive-wrap" data-fb-widget>
      <div class="flyback-controls">
        <button type="button" class="btn-fb-state active-on" data-fb-btn="on" onclick="setEstadoChaveFlyback(this, 'on')">
          &#9679; Q1 Fechada (ton)
        </button>
        <button type="button" class="btn-fb-state" data-fb-btn="off" onclick="setEstadoChaveFlyback(this, 'off')">
          &#9675; Q1 Aberta (toff)
        </button>
        <button type="button" class="btn-fb-state" data-fb-btn="auto" onclick="toggleAnimacaoFlyback(this)">
          &#9654; Animar Ciclo
        </button>
      </div>

      <svg viewBox="0 0 520 202" class="study-svg fb-svg" data-state="on" role="img" aria-label="Circuito Interativo do Conversor Flyback Isolado">
        <!-- Lado Primário: Fonte VG -->
        <g class="fb-dim-when-off">
          <circle cx="48" cy="98" r="20" fill="none" stroke="var(--accent)" stroke-width="2"/>
          <text x="48" y="93" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">+</text>
          <text x="48" y="110" fill="var(--accent)" font-size="13" font-weight="bold" text-anchor="middle">−</text>
          <text x="18" y="102" fill="var(--text-title)" font-size="11.5" font-weight="bold" text-anchor="middle">VG</text>
          <line x1="48" y1="78" x2="48" y2="26" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="26" x2="166" y2="26" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="118" x2="48" y2="170" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="48" y1="170" x2="166" y2="170" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="166" y1="26" x2="166" y2="48" stroke="var(--text-main)" stroke-width="2"/>
        </g>

        <!-- Fluxo animado Q1 FECHADA (ton): VG -> L -> Q1 -> VG (Verde Esmeralda) -->
        <g class="fb-on-only">
          <path d="M48,78 L48,26 L166,26 L166,48 L132,48 L132,58" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <path d="M132,112.4 L132,124 L166,124 L166,170 L48,170 L48,118" fill="none" stroke="#10b981" stroke-width="3.2" class="fb-flow"/>
          <line x1="78" y1="18" x2="110" y2="18" stroke="#10b981" stroke-width="1.8"/>
          <polygon points="110,14 118,18 110,22" fill="#10b981"/>
          <text x="96" y="12" fill="#10b981" font-size="10" font-weight="bold" text-anchor="middle">iG = iL</text>
        </g>

        <!-- Topo e base do quadradinho paralelo (L || N1) -->
        <line x1="132" y1="48" x2="200" y2="48" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="166" cy="48" r="3" fill="var(--text-title)"/>
        <line x1="132" y1="124" x2="200" y2="124" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="166" cy="124" r="3" fill="var(--text-title)"/>

        <!-- Ramo Esquerdo do Paralelo: Indutância Magnetizante L -->
        <line x1="132" y1="48" x2="132" y2="58" stroke="var(--text-main)" stroke-width="2"/>
        <path d="M132,58 A10,6.8 0 0 1 132,71.6 A10,6.8 0 0 1 132,85.2 A10,6.8 0 0 1 132,98.8 A10,6.8 0 0 1 132,112.4" fill="none" stroke="#a371f7" stroke-width="2.5"/>
        <line x1="132" y1="112.4" x2="132" y2="124" stroke="var(--text-main)" stroke-width="2"/>
        <text x="118" y="89" fill="#a371f7" font-size="11.5" font-weight="bold" text-anchor="end">L</text>

        <!-- Ramo Direito do Paralelo: Enrolamento Primário N1 -->
        <g class="fb-dim-when-on">
          <line x1="200" y1="48" x2="200" y2="58" stroke="var(--text-main)" stroke-width="2"/>
          <path d="M200,58 A10,6.8 0 0 1 200,71.6 A10,6.8 0 0 1 200,85.2 A10,6.8 0 0 1 200,98.8 A10,6.8 0 0 1 200,112.4" fill="none" stroke="#f0883e" stroke-width="2.4"/>
          <line x1="200" y1="112.4" x2="200" y2="124" stroke="var(--text-main)" stroke-width="2"/>
          <circle cx="189" cy="61" r="3.1" fill="#f85149"/>
          <text x="183" y="89" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="end">N1</text>
        </g>

        <!-- Fluxo animado Q1 ABERTA (toff) no paralelo L -> N1 (Âmbar) -->
        <g class="fb-off-only">
          <path d="M132,112.4 L132,124 L200,124 L200,112.4" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M200,58 L200,48 L132,48 L132,58" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <text x="228" y="130" fill="#f59e0b" font-size="9.5" font-weight="bold" text-anchor="middle">N1 &rarr; N2</text>
        </g>

        <!-- Chave Q1 clicável abaixo do quadradinho -->
        <g class="fb-q1-hitbox" onclick="setEstadoChaveFlyback(this, 'toggle')" title="Clique para abrir ou fechar Q1">
          <rect x="136" y="128" width="46" height="40" fill="transparent"/>
          <line x1="166" y1="124" x2="166" y2="138" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="166" y1="161" x2="166" y2="170" stroke="var(--text-main)" stroke-width="2"/>
          <!-- Lâmina FECHADA -->
          <line x1="166" y1="138" x2="166" y2="161" stroke="#10b981" stroke-width="3.2" class="fb-on-only"/>
          <!-- Lâmina ABERTA -->
          <line x1="166" y1="138" x2="150" y2="158" stroke="#f59e0b" stroke-width="2.6" class="fb-off-only"/>
          <circle cx="166" cy="138" r="3" fill="#38bdf8"/>
          <circle cx="166" cy="161" r="3" fill="#38bdf8"/>
          <text x="142" y="156" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="end">Q1</text>
        </g>

        <!-- Núcleo Magnético do Transformador Ideal (N1 : N2) -->
        <line x1="224" y1="56" x2="224" y2="115" stroke="var(--text-muted)" stroke-width="2.2"/>
        <line x1="232" y1="56" x2="232" y2="115" stroke="var(--text-muted)" stroke-width="2.2"/>
        <text x="228" y="34" fill="var(--text-muted)" font-size="10.5" font-weight="bold" text-anchor="middle">N1 : N2</text>

        <!-- Enrolamento Secundário N2 e Diodo D (ativos em toff, bloqueados em ton) -->
        <g class="fb-dim-when-on">
          <line x1="256" y1="26" x2="256" y2="58" stroke="var(--text-main)" stroke-width="2"/>
          <path d="M256,58 A10,6.8 0 0 0 256,71.6 A10,6.8 0 0 0 256,85.2 A10,6.8 0 0 0 256,98.8 A10,6.8 0 0 0 256,112.4" fill="none" stroke="#f0883e" stroke-width="2.4"/>
          <line x1="256" y1="112.4" x2="256" y2="170" stroke="var(--text-main)" stroke-width="2"/>
          <circle cx="267" cy="109" r="3.1" fill="#f85149"/>
          <text x="278" y="89" fill="#f0883e" font-size="11" font-weight="bold">N2</text>
          <line x1="256" y1="26" x2="312" y2="26" stroke="var(--text-main)" stroke-width="2"/>
          <polygon points="312,15 312,37 336,26" fill="none" stroke="#2ea043" stroke-width="2.2"/>
          <line x1="336" y1="15" x2="336" y2="37" stroke="#2ea043" stroke-width="2.5"/>
          <line x1="336" y1="26" x2="388" y2="26" stroke="var(--text-main)" stroke-width="2"/>
          <line x1="256" y1="170" x2="388" y2="170" stroke="var(--text-main)" stroke-width="2"/>
          <text x="324" y="11" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">D</text>
        </g>

        <!-- Badge de status do Diodo -->
        <text x="324" y="51" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="middle" class="fb-on-only">D bloqueado</text>
        <text x="324" y="51" fill="#10b981" font-size="9.5" font-weight="bold" text-anchor="middle" class="fb-off-only">D conduz (iD)</text>

        <!-- Saída C || R -->
        <line x1="388" y1="26" x2="462" y2="26" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="388" y1="170" x2="462" y2="170" stroke="var(--text-main)" stroke-width="2"/>
        <circle cx="388" cy="26" r="3" fill="var(--text-title)"/>
        <circle cx="388" cy="170" r="3" fill="var(--text-title)"/>
        <line x1="388" y1="26" x2="388" y2="92" stroke="var(--text-main)" stroke-width="2"/>
        <line x1="373" y1="92" x2="403" y2="92" stroke="#38bdf8" stroke-width="2.4"/>
        <line x1="373" y1="104" x2="403" y2="104" stroke="#38bdf8" stroke-width="2.4"/>
        <line x1="388" y1="104" x2="388" y2="170" stroke="var(--text-main)" stroke-width="2"/>
        <text x="366" y="102" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="end">C</text>

        <line x1="462" y1="26" x2="462" y2="68" stroke="var(--text-main)" stroke-width="2"/>
        <polyline points="462,68 454,74 470,82 454,90 470,98 454,106 470,114 462,120" fill="none" stroke="#e3b341" stroke-width="2"/>
        <line x1="462" y1="120" x2="462" y2="170" stroke="var(--text-main)" stroke-width="2"/>
        <text x="478" y="99" fill="#e3b341" font-size="11" font-weight="bold">R</text>
        <text x="498" y="52" fill="#2ea043" font-size="12" font-weight="bold">+</text>
        <text x="495" y="100" fill="var(--text-title)" font-size="11" font-weight="bold">Vo</text>
        <text x="498" y="152" fill="#f85149" font-size="12" font-weight="bold">−</text>

        <!-- Fluxo animado Q1 FECHADA (ton) na saída: C alimenta R sozinho (Azul Ciano) -->
        <g class="fb-on-only">
          <path d="M388,90 L388,26 L462,26 L462,68" fill="none" stroke="#38bdf8" stroke-width="3" class="fb-flow"/>
          <path d="M462,120 L462,170 L388,170 L388,106" fill="none" stroke="#38bdf8" stroke-width="3" class="fb-flow"/>
          <text x="425" y="18" fill="#38bdf8" font-size="9.5" font-weight="bold" text-anchor="middle">C &rarr; R (iC = −Io)</text>
        </g>

        <!-- Fluxo animado Q1 ABERTA (toff) no secundário: N2 -> D -> C e R (Âmbar) -->
        <g class="fb-off-only">
          <path d="M256,58 L256,26 L462,26 L462,68" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M462,120 L462,170 L256,170 L256,112.4" fill="none" stroke="#f59e0b" stroke-width="3.2" class="fb-flow"/>
          <path d="M388,26 L388,90" fill="none" stroke="#38bdf8" stroke-width="2.6" class="fb-flow"/>
          <path d="M388,106 L388,170" fill="none" stroke="#38bdf8" stroke-width="2.6" class="fb-flow"/>
          <text x="425" y="18" fill="#f59e0b" font-size="9.5" font-weight="bold" text-anchor="middle">Recarrega C + R</text>
        </g>

        <text x="260" y="192" fill="var(--text-muted)" font-size="9.5" font-weight="bold" text-anchor="middle">Dica: clique diretamente na chave Q1 ou use os botões acima para alternar a condução</text>
      </svg>

      <div class="flyback-legend">
        <span class="flyback-legend-item"><span class="flyback-legend-dash"></span> <strong>Fluxo tracejado animado:</strong> caminho da <strong>corrente (i)</strong></span>
        <span class="flyback-legend-item"><span class="flyback-legend-volt"><span class="v-plus">+</span>/<span class="v-minus">−</span></span> <strong>Polaridade da tensão (v)</strong> (tensão não circula; fica entre terminais)</span>
      </div>
      <div class="flyback-live-status state-on" data-fb-status>
        1ª Etapa (Q1 FECHADA): VG carrega o indutor L (iL sobe) • Diodo D bloqueado • Capacitor C alimenta R sozinho.
      </div>
    </div>
  `,

  flyback_etapas: `
    <svg viewBox="0 0 560 162" class="study-svg" role="img" aria-label="Etapas 1 e 2 do Conversor Flyback com sentidos das correntes">
      <!-- Etapa 1 -->
      <rect x="6" y="6" width="268" height="150" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="140" y="22" fill="#58a6ff" font-size="10.5" font-weight="bold" text-anchor="middle">1ª Etapa (ton = DTs): Q1 Fechada, D Bloqueado</text>
      <circle cx="38" cy="84" r="15" fill="none" stroke="var(--accent)" stroke-width="1.8"/>
      <text x="38" y="88" fill="var(--accent)" font-size="10" font-weight="bold" text-anchor="middle">VG</text>
      <text x="20" y="74" fill="#2ea043" font-size="9.5" font-weight="bold">+</text>
      <text x="20" y="100" fill="#f85149" font-size="9.5" font-weight="bold">−</text>
      <line x1="38" y1="69" x2="38" y2="46" stroke="#10b981" stroke-width="2.2"/>
      <line x1="38" y1="46" x2="118" y2="46" stroke="#10b981" stroke-width="2.2"/>
      <!-- Setas da corrente iL = iQ1 (fora das linhas) -->
      <line x1="62" y1="38" x2="90" y2="38" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="87,35 93,38 87,41" fill="#10b981"/>
      <text x="78" y="34" fill="#10b981" font-size="8.8" font-weight="bold" text-anchor="middle">iL = iQ1</text>
      <path d="M118,54 A6,6 0 0 1 118,66 A6,6 0 0 1 118,78 A6,6 0 0 1 118,90 A6,6 0 0 1 118,102" fill="none" stroke="#a371f7" stroke-width="2.2"/>
      <line x1="118" y1="46" x2="118" y2="54" stroke="#10b981" stroke-width="2.2"/>
      <line x1="118" y1="102" x2="118" y2="122" stroke="#10b981" stroke-width="2.2"/>
      <line x1="132" y1="70" x2="132" y2="90" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="129,87 132,93 135,87" fill="#10b981"/>
      <line x1="38" y1="99" x2="38" y2="122" stroke="#10b981" stroke-width="2.2"/>
      <line x1="38" y1="122" x2="118" y2="122" stroke="#10b981" stroke-width="2.2"/>
      <line x1="90" y1="131" x2="64" y2="131" stroke="#10b981" stroke-width="1.6"/>
      <polygon points="67,128 61,131 67,134" fill="#10b981"/>
      <text x="80" y="84" fill="#a371f7" font-size="9.2" font-weight="bold" text-anchor="middle">vL1 = VG</text>
      <text x="200" y="64" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="middle">iD = 0 (D aberto)</text>
      <text x="200" y="84" fill="#38bdf8" font-size="9.5" text-anchor="middle">iC = −Io</text>
      <text x="200" y="102" fill="var(--text-muted)" font-size="9" text-anchor="middle">C alimenta a carga R</text>
      <text x="140" y="148" fill="var(--text-muted)" font-size="9.2" text-anchor="middle">Energia armazenada no núcleo (iL cresce)</text>

      <!-- Etapa 2 -->
      <rect x="286" y="6" width="268" height="150" rx="6" fill="var(--input-bg)" stroke="var(--card-border)"/>
      <text x="420" y="22" fill="#e3b341" font-size="10.5" font-weight="bold" text-anchor="middle">2ª Etapa (toff = (1−D)Ts): Q1 Aberta, D Conduz</text>
      <text x="342" y="64" fill="#f85149" font-size="9.5" font-weight="bold" text-anchor="middle">iQ1 = 0</text>
      <text x="342" y="84" fill="#a371f7" font-size="9.2" font-weight="bold" text-anchor="middle">vL1 = −(N1/N2)Vo</text>
      <text x="342" y="104" fill="var(--text-muted)" font-size="8.8" text-anchor="middle">Fonte VG isolada</text>
      <!-- Diodo D conduzindo no secundário (apontando para a direita) -->
      <line x1="402" y1="46" x2="447" y2="46" stroke="#e3b341" stroke-width="2.2"/>
      <polygon points="447,38 447,54 465,46" fill="var(--input-bg)" stroke="#2ea043" stroke-width="2"/>
      <line x1="465" y1="38" x2="465" y2="54" stroke="#2ea043" stroke-width="2.4"/>
      <line x1="465" y1="46" x2="515" y2="46" stroke="#e3b341" stroke-width="2.2"/>
      <!-- Setas da corrente iD no secundário (fora das linhas) -->
      <line x1="438" y1="34" x2="474" y2="34" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="471,31 477,34 471,37" fill="#e3b341"/>
      <text x="456" y="66" fill="#2ea043" font-size="8.6" font-weight="bold" text-anchor="middle">D ON (iD)</text>
      <path d="M402,54 A6,6 0 0 0 402,66 A6,6 0 0 0 402,78 A6,6 0 0 0 402,90 A6,6 0 0 0 402,102" fill="none" stroke="#f0883e" stroke-width="2.2"/>
      <line x1="402" y1="46" x2="402" y2="54" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="402" y1="102" x2="402" y2="122" stroke="#e3b341" stroke-width="2.2"/>
      <line x1="402" y1="122" x2="515" y2="122" stroke="#e3b341" stroke-width="2.2"/>
      <!-- Seta retorno inferior -->
      <line x1="472" y1="131" x2="438" y2="131" stroke="#e3b341" stroke-width="1.6"/>
      <polygon points="441,128 435,131 441,134" fill="#e3b341"/>
      <rect x="498" y="66" width="34" height="36" rx="3" fill="none" stroke="#2ea043" stroke-width="1.8"/>
      <text x="515" y="88" fill="#2ea043" font-size="9" font-weight="bold" text-anchor="middle">C || R</text>
      <line x1="515" y1="46" x2="515" y2="66" stroke="#e3b341" stroke-width="2"/>
      <line x1="515" y1="102" x2="515" y2="122" stroke="#e3b341" stroke-width="2"/>
      <text x="456" y="86" fill="#38bdf8" font-size="9" text-anchor="middle">iC = iD − Io</text>
      <text x="420" y="148" fill="var(--text-muted)" font-size="9.2" text-anchor="middle">Núcleo desmagnetiza e transfere energia p/ saída</text>
    </svg>
  `,

  flyback_formas_onda: `
    <svg viewBox="0 0 540 390" class="study-svg" role="img" aria-label="Formas de Onda do Conversor Flyback em MCC: vL1, iL, iQ, iD, iC e vC">
      <!-- Guias verticais ton / toff (2 períodos) -->
      <line x1="176" y1="12" x2="176" y2="366" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="296" y1="12" x2="296" y2="366" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="400" y1="12" x2="400" y2="366" stroke="var(--card-border)" stroke-dasharray="3,3"/>
      <line x1="520" y1="12" x2="520" y2="366" stroke="var(--card-border)" stroke-dasharray="3,3"/>

      <!-- 1. vL1(t) -->
      <text x="10" y="34" fill="#a371f7" font-size="10.5" font-weight="bold">vL1(t)</text>
      <line x1="72" y1="36" x2="520" y2="36" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2"/>
      <polyline points="72,36 72,18 176,18 176,52 296,52 296,18 400,18 400,52 520,52" fill="none" stroke="#a371f7" stroke-width="2.2"/>
      <text x="66" y="21" fill="#a371f7" font-size="8.5" text-anchor="end">+VG</text>
      <text x="66" y="55" fill="#a371f7" font-size="8.2" text-anchor="end">−(N1/N2)Vo</text>
      <text x="124" y="13" fill="var(--text-muted)" font-size="8.5" text-anchor="middle">ton</text>
      <text x="236" y="13" fill="var(--text-muted)" font-size="8.5" text-anchor="middle">toff</text>

      <!-- 2. iL(t) -->
      <text x="10" y="92" fill="#f0883e" font-size="10.5" font-weight="bold">iL(t)</text>
      <line x1="72" y1="110" x2="520" y2="110" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="72,96 176,74 296,96 400,74 520,96" fill="none" stroke="#f0883e" stroke-width="2.2"/>
      <text x="66" y="77" fill="#f0883e" font-size="8.5" text-anchor="end">ILmáx</text>
      <text x="66" y="99" fill="#f0883e" font-size="8.5" text-anchor="end">ILmín</text>
      <text x="236" y="76" fill="var(--text-muted)" font-size="8.5" text-anchor="middle">ΔiL (MCC)</text>

      <!-- 3. iQ(t) -->
      <text x="10" y="152" fill="#2ea043" font-size="10.5" font-weight="bold">iQ(t)</text>
      <line x1="72" y1="170" x2="520" y2="170" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="72,170 72,156 176,134 176,170 296,170 296,156 400,134 400,170 520,170" fill="none" stroke="#2ea043" stroke-width="2.2"/>
      <text x="66" y="137" fill="#2ea043" font-size="8.5" text-anchor="end">ILmáx</text>
      <text x="66" y="172" fill="var(--text-muted)" font-size="8.5" text-anchor="end">0</text>

      <!-- 4. iD(t) -->
      <text x="10" y="212" fill="#f85149" font-size="10.5" font-weight="bold">iD(t)</text>
      <line x1="72" y1="230" x2="520" y2="230" stroke="var(--text-muted)" stroke-width="1"/>
      <polyline points="72,230 176,230 176,194 296,214 296,230 400,230 400,194 520,214" fill="none" stroke="#f85149" stroke-width="2.2"/>
      <text x="66" y="197" fill="#f85149" font-size="8.2" text-anchor="end">n·ILmáx</text>
      <text x="66" y="232" fill="var(--text-muted)" font-size="8.5" text-anchor="end">0</text>

      <!-- 5. iC(t) -->
      <text x="10" y="272" fill="#38bdf8" font-size="10.5" font-weight="bold">iC(t)</text>
      <line x1="72" y1="280" x2="520" y2="280" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2"/>
      <polyline points="72,296 176,296 176,254 296,272 296,296 400,296 400,254 520,272" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="66" y="257" fill="#38bdf8" font-size="8.2" text-anchor="end">iD−Io</text>
      <text x="66" y="299" fill="#38bdf8" font-size="8.5" text-anchor="end">−Io</text>

      <!-- 6. vC(t) — Reta decrescente em ton e parábola côncava para baixo em toff -->
      <text x="10" y="338" fill="#e3b341" font-size="10.5" font-weight="bold">vC(t)</text>
      <line x1="72" y1="340" x2="520" y2="340" stroke="var(--text-muted)" stroke-width="1" stroke-dasharray="2,2"/>
      <path d="M72,324 L176,356 Q236,314 296,324 L400,356 Q460,314 520,324" fill="none" stroke="#e3b341" stroke-width="2.4"/>
      <text x="66" y="326" fill="#e3b341" font-size="8.5" text-anchor="end">Vo+ΔV/2</text>
      <text x="66" y="343" fill="var(--text-muted)" font-size="8.5" text-anchor="end">Vo</text>
      <text x="66" y="359" fill="#e3b341" font-size="8.5" text-anchor="end">Vo−ΔV/2</text>
      <text x="124" y="336" fill="var(--text-muted)" font-size="8.2" text-anchor="middle">Reta (descarga)</text>
      <text x="236" y="317" fill="var(--text-muted)" font-size="8.2" text-anchor="middle">Parábola (carga)</text>

      <!-- Eixo do tempo -->
      <text x="72" y="382" fill="var(--text-muted)" font-size="9" text-anchor="middle">0</text>
      <text x="176" y="382" fill="var(--text-muted)" font-size="9" text-anchor="middle">DTs</text>
      <text x="296" y="382" fill="var(--text-muted)" font-size="9" text-anchor="middle">Ts</text>
      <text x="400" y="382" fill="var(--text-muted)" font-size="9" text-anchor="middle">Ts+DTs</text>
      <text x="520" y="382" fill="var(--text-muted)" font-size="9" text-anchor="middle">2Ts</text>
    </svg>
  `
};

const EXERCICIOS_LISTA1_P2 = [
  {
    id: 1,
    grupo: "linear",
    tag: "Fonte Linear",
    titulo: "Exercício 1 — Fonte Linear Série com TBJ",
    enunciado: `
      <p>A fonte linear alimenta uma carga resistiva \\(R = 4\\,\\Omega\\) a partir de uma fonte \\(V_g = 36\\text{ V}\\). O TBJ está em série entre a fonte e a carga e é ajustado por um circuito de controle para manter a tensão \\(V_o\\) na carga.</p>
      <ul class="study-items">
        <li><strong>a)</strong> Em que região de operação o TBJ trabalha nessa fonte?</li>
        <li><strong>b)</strong> Para \\(V_o = 24\\text{ V}\\), calcule a corrente na carga, a potência na carga (\\(P_o\\)), a potência fornecida pela fonte (\\(P_g\\)), a perda no transistor (\\(P_T\\)) e o rendimento \\(\\eta = P_o / P_g\\). Despreze a corrente de base do TBJ.</li>
      </ul>
      ${SVGS_LISTA1_P2.fonte_linear}
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Corrente na carga</span>\\( I_o = \\dfrac{V_o}{R} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Potência na carga</span>\\( P_o = V_o \\cdot I_o \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Potência da fonte (\\(I_g \\approx I_o\\))</span>\\( P_g = V_g \\cdot I_g \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Queda e perda no TBJ</span>\\( V_{CE} = V_g - V_o \\quad\\Rightarrow\\quad P_T = V_{CE} \\cdot I_o = P_g - P_o \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Rendimento</span>\\( \\eta = \\dfrac{P_o}{P_g} = \\dfrac{V_o}{V_g} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a)</strong> Região <strong>Ativa (Linear)</strong></div>
        <div><strong>b)</strong> \\(I_o = 6{,}0\\text{ A}\\) | \\(P_o = 144\\text{ W}\\) | \\(P_g = 216\\text{ W}\\) | \\(P_T = 72\\text{ W}\\) | \\(\\eta = 66{,}67\\%\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Região de Operação do TBJ</div>
        <div class="step-desc"><p>O TBJ trabalha na região ativa (linear), funcionando como um resistor variável em série com a carga. Ele segura a diferença de tensão \\(V_{CE} = V_g - V_o\\) enquanto conduz a corrente da carga, dissipando o excesso de potência em calor.</p></div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Região:</strong> Ativa (linear), diferente do chaveado (corte e saturação).</li>
            <li><strong>O que o TBJ faz:</strong> Segura \\(V_{CE} = V_g - V_o\\) em série com a carga.</li>
            <li><strong>Consequência:</strong> Perde potência em calor (\\(P_T = V_{CE} I_o\\)) e tem rendimento \\(\\eta = V_o / V_g\\).</li>
          </ol>
        </div>
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Corrente, Potências e Rendimento (Vo = 24 V)</div>
        <div class="step-desc">1. Corrente na carga (Lei de Ohm):</div>
        <div class="math-block">\\[ I_o = \\frac{V_o}{R} = \\frac{24}{4} = 6{,}0\\text{ A} \\]</div>
        <div class="step-desc">2. Potência entregue à carga:</div>
        <div class="math-block">\\[ P_o = V_o \\cdot I_o = 24 \\cdot 6{,}0 = 144\\text{ W} \\]</div>
        <div class="step-desc">3. Potência fornecida pela fonte (desprezando \\(I_B\\), temos \\(I_g = I_C \\approx I_E = I_o = 6{,}0\\text{ A}\\)):</div>
        <div class="math-block">\\[ P_g = V_g \\cdot I_g = 36 \\cdot 6{,}0 = 216\\text{ W} \\]</div>
        <div class="step-desc">4. Perda dissipada no transistor (\\(V_{CE} = V_g - V_o = 36 - 24 = 12\\text{ V}\\)):</div>
        <div class="math-block">\\[ P_T = V_{CE} \\cdot I_o = 12 \\cdot 6{,}0 = 72\\text{ W} \\qquad (\\text{ou } P_T = P_g - P_o = 216 - 144 = 72\\text{ W}) \\]</div>
        <div class="step-desc">5. Rendimento da fonte linear:</div>
        <div class="math-block">\\[ \\eta = \\frac{P_o}{P_g} = \\frac{144}{216} = \\frac{V_o}{V_g} = \\frac{24}{36} = 0{,}6667 = 66{,}67\\% \\]</div>
      </div>
    `
  },
  {
    id: 2,
    grupo: "buck",
    tag: "Conversor Buck",
    titulo: "Exercício 2 — Topologia e Funcionamento do Conversor Buck",
    enunciado: `
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe o circuito do conversor CC-CC Buck, com fonte \\(V_g\\), interruptor \\(Q_1\\), diodo \\(D_1\\), indutor \\(L\\), capacitor \\(C\\) e carga \\(R_o\\). Indique a polaridade das tensões \\(V_g\\) e \\(V_o\\) e o sentido das correntes \\(i_L\\), \\(i_{Q1}\\), \\(i_{D1}\\), \\(i_C\\) e \\(I_o\\).</li>
        <li><strong>b)</strong> Explique o funcionamento do conversor Buck e descreva a relação entre \\(V_o\\) e \\(V_g\\) e a polaridade da saída.</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a)</strong> Circuito Buck com \\(Q_1\\) em série, \\(D_1\\) em derivação (catodo no nó \\(Q_1\\text{–}L\\)) e filtro \\(LC\\) na saída.</div>
        <div><strong>b)</strong> Conversor <strong>abaixador não inversor</strong>: \\(V_o = D \\cdot V_g\\) (\\(0 \\le V_o \\le V_g\\)), mesma polaridade da entrada.</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Esquemático Completo do Conversor Buck</div>
        ${SVGS_LISTA1_P2.buck_circuito}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Princípio de Funcionamento, Relação Vo/Vg e Polaridade</div>
        <div class="step-desc">
          <p>A chave \\(Q_1\\) comuta em alta frequência com razão cíclica \\(D\\), enquanto \\(L\\) e \\(C\\) suavizam a corrente e a tensão na carga. Com \\(Q_1\\) fechada, \\(D_1\\) bloqueia e a fonte alimenta a carga carregando o indutor (\\(i_L\\) sobe). Com \\(Q_1\\) aberta, \\(D_1\\) conduz em roda livre e o indutor descarrega na carga (\\(i_L\\) desce). A saída é \\(V_o = D \\cdot V_g\\), sempre menor ou igual à entrada e com a mesma polaridade.</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>O que a chave faz:</strong> \\(Q_1\\) fatia \\(V_g\\) em pulsos e \\(L\\) e \\(C\\) suavizam a saída.</li>
            <li><strong>Chave fechada:</strong> \\(D_1\\) bloqueia; fonte alimenta a carga e carrega \\(L\\) (\\(i_L\\) sobe).</li>
            <li><strong>Chave aberta:</strong> \\(L\\) descarrega na carga pelo diodo \\(D_1\\) em roda livre (\\(i_L\\) desce).</li>
            <li><strong>Resultado:</strong> Abaixador (\\(V_o = D \\cdot V_g\\)) com a mesma polaridade da entrada.</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 3,
    grupo: "buck",
    tag: "Conversor Buck",
    titulo: "Exercício 3 — Análise Completa do Buck em MCC (Etapas, LTK, Balanço Volt-Segundo e L)",
    enunciado: `
      <p>Considere o conversor Buck operando em MCC e a tensão de saída constante (ondulação desprezível nesta questão).</p>
      <ul class="study-items">
        <li><strong>a)</strong> Circuitos equivalentes da Etapa 1 e Etapa 2 indicando o caminho da corrente.</li>
        <li><strong>b)</strong> Equação de \\(v_L\\) em cada etapa via LTK.</li>
        <li><strong>c)</strong> Gráfico de \\(v_L(t)\\) indicando os níveis de tensão.</li>
        <li><strong>d)</strong> Inclinação \\(di_L/dt\\) em cada etapa (crescente/decrescente, linear/exponencial).</li>
        <li><strong>e)</strong> Gráfico de \\(i_L(t)\\) e dedução de \\(\\Delta i_L = (V_g - V_o)DT/L\\).</li>
        <li><strong>f)</strong> Valor médio de \\(i_L\\) justificado pela LKC no nó de saída.</li>
        <li><strong>g)</strong> Ganho estático \\(M = V_o/V_g\\) pelo balanço volt-segundo.</li>
        <li><strong>h)</strong> Por que o Buck é abaixador e qual a faixa possível de \\(V_o\\).</li>
        <li><strong>i)</strong> Expressão para \\(L\\) em função de \\(V_g, V_o, D, f_s\\) e \\(\\Delta i_L\\).</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>b)</strong> Etapa 1: \\(v_L = V_g - V_o\\) | Etapa 2: \\(v_L = -V_o\\)</div>
        <div><strong>d)</strong> \\(\\frac{di_L}{dt} = \\frac{V_g - V_o}{L} > 0\\) (linear crescente) e \\(\\frac{-V_o}{L} < 0\\) (linear decrescente)</div>
        <div><strong>e, f)</strong> \\(\\Delta i_L = \\frac{(V_g - V_o)DT}{L}\\) | \\(I_L = I_o\\)</div>
        <div><strong>g, h, i)</strong> \\(M = \\frac{V_o}{V_g} = D\\) | \\(0 \\le V_o \\le V_g\\) | \\(L = \\frac{(V_g - V_o)D}{f_s \\Delta i_L}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Circuito Completo Interativo e Etapas Equivalentes (1 e 2)</div>
        <div class="step-desc"><p>Visualize primeiro o circuito completo alternando a chave \\(Q_1\\) abaixo, e em seguida veja as duas malhas equivalentes já com os sinais \\(+\\) e \\(-\\) da LTK:</p></div>
        ${SVGS_LISTA1_P2.buck_circuito}
        ${SVGS_LISTA1_P2.buck_etapas}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Equações de vL pela Lei das Tensões de Kirchhoff (LTK)</div>
        <div class="math-block">\\[ \\text{Etapa 1 } (0 \\le t < DT):\\quad -V_g + v_L + V_o = 0 \\implies v_L = V_g - V_o > 0 \\]</div>
        <div class="math-block">\\[ \\text{Etapa 2 } (DT \\le t < T):\\quad v_L + V_o = 0 \\implies v_L = -V_o < 0 \\]</div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Como montar a LTK sem errar o sinal (Sentido Horário)</div>
          <ol class="study-memorize-list">
            <li><strong>Regra de ouro:</strong> percorra a malha no sentido horário (acompanhando a corrente); o sinal por onde você <strong>entra</strong> no componente é o sinal que vai na equação.</li>
            <li><strong>Etapa 1:</strong> subindo por \\(V_g\\) você entra pelo <strong>−</strong> (\\(-V_g\\)), atravessando o indutor entra pelo <strong>+</strong> (\\(+v_L\\)) e descendo pela saída entra pelo <strong>+</strong> (\\(+V_o\\)) \\(\\Rightarrow -V_g + v_L + V_o = 0 \\Rightarrow v_L = V_g - V_o\\).</li>
            <li><strong>Etapa 2:</strong> a fonte está fora; subindo pelo diodo ideal (\\(0\\text{ V}\\)), você entra pelo <strong>+</strong> de \\(v_L\\) e pelo <strong>+</strong> de \\(V_o\\) \\(\\Rightarrow v_L + V_o = 0 \\Rightarrow v_L = -V_o\\).</li>
          </ol>
        </div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Gráfico de vL(t) indicando os níveis de tensão</div>
        <div class="step-desc"><p>A tensão no indutor alterna entre dois níveis constantes: \\(V_g - V_o > 0\\) durante \\(0 \\le t < DT\\) (Etapa 1) e \\(-V_o < 0\\) durante \\(DT \\le t < T\\) (Etapa 2).</p></div>
        ${SVGS_LISTA1_P2.buck_onda_vl}
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Inclinação diL/dt em cada etapa</div>
        <div class="step-desc"><p>Partindo da equação do indutor \\(v_L = L\\dfrac{di_L}{dt}\\) e isolando a derivada, temos \\(\\dfrac{di_L}{dt} = \\dfrac{v_L}{L}\\). Como \\(v_L\\) é constante em cada etapa (item b), a inclinação também é constante — logo a corrente varia em <strong>linha reta</strong> (não exponencial):</p></div>
        <div class="math-block">\\[ \\text{Etapa 1 } (0 \\le t < DT):\\quad \\frac{di_L}{dt} = \\frac{v_L}{L} = \\frac{V_g - V_o}{L} > 0\\quad (\\text{linear crescente}) \\]</div>
        <div class="math-block">\\[ \\text{Etapa 2 } (DT \\le t < T):\\quad \\frac{di_L}{dt} = \\frac{v_L}{L} = \\frac{-V_o}{L} < 0\\quad (\\text{linear decrescente}) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item e) Gráfico de iL(t) e dedução de ΔiL</div>
        <div class="step-desc"><p>Em MCC, \\(i_L(t)\\) tem formato triangular sempre positivo em torno de \\(I_L\\), subindo de \\(I_{L,\\text{mín}}\\) até \\(I_{L,\\text{máx}}\\) na Etapa 1 (\\(\\Delta t = DT\\)) e descendo de volta na Etapa 2:</p></div>
        ${SVGS_LISTA1_P2.buck_onda_il}
        <div class="step-desc">
          <p><strong>Como chegamos na fórmula de \\(\\Delta i_L\\) passo a passo:</strong></p>
          <p>1. Partimos da equação física do indutor: \\(v_L = L\\dfrac{di_L}{dt}\\).</p>
          <p>2. Como \\(v_L\\) é constante na Etapa 1, o gráfico de \\(i_L(t)\\) é uma <strong>reta</strong>. Em uma reta, a derivada \\(\\dfrac{di_L}{dt}\\) é igual à própria variação total dividida pelo tempo total: \\(\\dfrac{\\Delta i_L}{\\Delta t}\\).</p>
          <p>3. Substituímos os valores da Etapa 1: a tensão é \\(v_L = V_g - V_o\\) (do item b), a variação da corrente é \\(\\Delta i_L = I_{L,\\text{máx}} - I_{L,\\text{mín}}\\), e o tempo de duração da subida é \\(\\Delta t = DT - 0 = DT\\):</p>
        </div>
        <div class="math-block">\\[ v_L = L\\frac{\\Delta i_L}{\\Delta t} \\implies V_g - V_o = L\\frac{\\Delta i_L}{DT} \\]</div>
        <div class="step-desc"><p>4. Isolando \\(\\Delta i_L\\) passo a passo (primeiro multiplica os dois lados por \\(DT\\), depois divide os dois lados por \\(L\\)):</p></div>
        <div class="math-block">\\[ (V_g - V_o)\\cdot DT = L\\cdot \\Delta i_L \\implies \\Delta i_L = \\frac{(V_g - V_o)\\cdot DT}{L} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item f) Valor médio de iL pela LKC no nó de saída</div>
        ${SVGS_LISTA1_P2.no_saida_lkc_buck}
        <div class="step-desc">
          <p><strong>Passo a passo de como chegamos em \\(I_L = I_o\\):</strong></p>
          <p>1. <strong>Lei das Correntes de Kirchhoff (LKC) no nó de saída</strong> (onde o indutor encontra o capacitor \\(C\\) e a carga \\(R_o\\)): tudo o que entra no nó sai dividido entre o capacitor e a carga:</p>
        </div>
        <div class="math-block">\\[ i_L(t) = i_C(t) + i_o(t) \\]</div>
        <div class="step-desc"><p>2. Aplicamos o <strong>valor médio em um período \\(T\\)</strong> (representado por \\(\\langle \\cdot \\rangle\\)) nos dois lados da equação:</p></div>
        <div class="math-block">\\[ \\langle i_L(t) \\rangle = \\langle i_C(t) \\rangle + \\langle i_o(t) \\rangle \\]</div>
        <div class="step-desc">
          <p>3. <strong>Regra do capacitor em regime permanente (balanço de carga):</strong> no fim de cada ciclo, a tensão \\(V_o\\) no capacitor volta exatamente ao mesmo valor. Isso só acontece se a carga que entra no capacitor durante o ciclo for igual à carga que sai — portanto a corrente média nele é obrigatoriamente zero: \\(\\langle i_C(t) \\rangle = 0\\) (se não fosse zero, a tensão no capacitor subiria ou cairia para sempre).</p>
          <p>4. Substituindo \\(\\langle i_C \\rangle = 0\\), \\(\\langle i_L \\rangle = I_L\\) e \\(\\langle i_o \\rangle = I_o\\):</p>
        </div>
        <div class="math-block">\\[ I_L = 0 + I_o \\implies I_L = I_o \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item g) Ganho estático M = Vo/Vg pelo balanço volt-segundo</div>
        <div class="step-desc">
          <p><strong>De onde saiu essa equação?</strong> Ela <strong>não</strong> vem de Kirchhoff — ela vem do <strong>Balanço Volt-Segundo do Indutor</strong> (condição de regime permanente). Se a corrente \\(i_L\\) começa e termina o ciclo no mesmo valor (\\(i_L(0) = i_L(T)\\)), então a <strong>tensão média no indutor em um período completo \\(T\\) tem que ser zero</strong> (\\(\\langle v_L \\rangle = 0\\)). Graficamente, no item c), a área do retângulo positivo na Etapa 1 precisa cancelar a área do retângulo negativo na Etapa 2.</p>
          <p>1. Escrevemos a média de \\(v_L(t)\\) em um período \\(T\\) somando as áreas dos dois retângulos do gráfico do item c) e igualando a zero:</p>
        </div>
        <div class="math-block">\\[ \\langle v_L \\rangle = \\frac{1}{T}\\Big[ \\underbrace{(V_g - V_o)\\cdot DT}_{\\text{área positiva (Etapa 1)}} + \\underbrace{(-V_o)\\cdot (1 - D)T}_{\\text{área negativa (Etapa 2)}} \\Big] = 0 \\]</div>
        <div class="step-desc"><p>2. <strong>Cortando o período \\(T\\):</strong> colocamos \\(T\\) em evidência dentro dos colchetes e cortamos com o \\(1/T\\) de fora (\\(T/T = 1\\)):</p></div>
        <div class="math-block">\\[ \\frac{T}{T}\\Big[ (V_g - V_o)\\cdot D - V_o\\cdot (1 - D) \\Big] = 0 \\implies (V_g - V_o)D - V_o(1 - D) = 0 \\]</div>
        <div class="step-desc"><p>3. <strong>Distributiva (chuveirinho) nos dois parênteses:</strong> no primeiro, \\((V_g - V_o)D = V_g D - V_o D\\); no segundo, cuidado com o sinal de menos multiplicando menos: \\(-V_o(1 - D) = -V_o \\cdot 1 - V_o \\cdot (-D) = -V_o + V_o D\\):</p></div>
        <div class="math-block">\\[ V_g D - V_o D - V_o + V_o D = 0 \\]</div>
        <div class="step-desc"><p>4. <strong>Cancelando termos opostos:</strong> \\(-V_o D\\) e \\(+V_o D\\) se anulam (somam zero):</p></div>
        <div class="math-block">\\[ V_g D - V_o = 0 \\]</div>
        <div class="step-desc"><p>5. <strong>Isolando \\(V_o\\):</strong> passa \\(-V_o\\) para o outro lado com sinal positivo:</p></div>
        <div class="math-block">\\[ V_g D = V_o \\implies V_o = D\\cdot V_g \\]</div>
        <div class="step-desc"><p>6. <strong>Calculando o ganho \\(M = V_o / V_g\\):</strong> divide os dois lados por \\(V_g\\):</p></div>
        <div class="math-block">\\[ M = \\frac{V_o}{V_g} = D \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item h) Por que o Buck é abaixador e faixa possível de Vo</div>
        <div class="step-desc"><p>Como a razão cíclica \\(D\\) só pode variar entre \\(0\\) e \\(1\\), o ganho \\(M = D\\) é sempre menor ou igual a \\(1\\). Assim, a tensão de saída permanece na faixa \\(0 \\le V_o \\le V_g\\), caracterizando um conversor estritamente abaixador.</p></div>
      </div>
      <div class="step-box">
        <div class="step-title">Item i) Expressão para a indutância L</div>
        <div class="step-desc"><p>1. Partimos da expressão de \\(\\Delta i_L\\) obtida no item e):</p></div>
        <div class="math-block">\\[ \\Delta i_L = \\frac{(V_g - V_o)\\cdot DT}{L} \\]</div>
        <div class="step-desc"><p>2. Passamos \\(L\\) multiplicando para o lado esquerdo e \\(\\Delta i_L\\) dividindo para o lado direito (trocando \\(L\\) e \\(\\Delta i_L\\) de lugar):</p></div>
        <div class="math-block">\\[ L \\cdot \\Delta i_L = (V_g - V_o)\\cdot DT \\implies L = \\frac{(V_g - V_o)\\cdot DT}{\\Delta i_L} \\]</div>
        <div class="step-desc"><p>3. Como o período é o inverso da frequência de comutação (\\(T = \\frac{1}{f_s}\\)), substituímos \\(T\\) por \\(\\frac{1}{f_s}\\):</p></div>
        <div class="math-block">\\[ L = \\frac{(V_g - V_o)\\cdot D \\cdot \\frac{1}{f_s}}{\\Delta i_L} = \\frac{(V_g - V_o)\\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Chave fechada:</strong> \\(v_L = V_g - V_o > 0\\) (\\(i_L\\) sobe em reta).</li>
            <li><strong>Chave aberta:</strong> \\(v_L = -V_o < 0\\) (\\(i_L\\) desce em reta).</li>
            <li><strong>Média no nó de saída:</strong> \\(\\langle i_C \\rangle = 0 \\Rightarrow I_L = I_o\\).</li>
            <li><strong>Balanço volt-segundo:</strong> \\(\\langle v_L \\rangle = 0 \\Rightarrow V_o / V_g = D\\) e \\(L = \\frac{(V_g - V_o)D}{f_s \\Delta i_L}\\).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 4,
    grupo: "buck",
    tag: "Conversor Buck",
    titulo: "Exercício 4 — Correntes em Q1/D1 e Ondulação no Capacitor (Buck)",
    enunciado: `
      <ul class="study-items">
        <li><strong>a)</strong> Reproduza \\(i_L\\) e desenhe alinhadas \\(i_{Q1}\\) e \\(i_{D1}\\), indicando valores de pico e degraus nas comutações.</li>
        <li><strong>b)</strong> Escreva \\(i_C\\) em função de \\(i_L\\) e \\(I_o\\). Justifique a hipótese comparando \\(X_C\\) na frequência de comutação com \\(R_o\\).</li>
        <li><strong>c)</strong> Desenhe \\(i_C\\) alinhada a \\(i_L\\), indicando os picos em função de \\(\\Delta i_L\\).</li>
        <li><strong>d)</strong> Desenhe \\(v_C = v_o\\) alinhada a \\(i_C\\), indicando \\(V_o\\), máximo, mínimo e instantes.</li>
        <li><strong>e)</strong> Qual o formato de \\(v_C\\) em cada trecho (reta, parábola ou exponencial)? Justifique.</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a)</strong> \\(i_{Q1} = i_L\\) em \\([0, DT]\\); \\(i_{D1} = i_L\\) em \\([DT, T]\\); pico \\(I_{L,máx}\\)</div>
        <div><strong>b, c)</strong> \\(i_C = i_L - I_o\\) (pois \\(X_C \\ll R_o\\) em \\(f_s\\)); picos \\(\\pm \\Delta i_L / 2\\)</div>
        <div><strong>d, e)</strong> Mínimo em \\(DT/2\\), máximo em \\((1+D)T/2\\); formato de <strong>parábolas</strong> nos dois trechos</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Correntes iL, iQ1 e iD1 alinhadas</div>
        <div class="step-desc"><p>Na Etapa 1 (\\(0\\) a \\(DT\\)), a chave \\(Q_1\\) conduz toda a corrente do indutor (\\(i_{Q1} = i_L\\), subindo de \\(I_{L,\\text{mín}}\\) até \\(I_{L,\\text{máx}}\\)) enquanto \\(i_{D1} = 0\\). Na comutação em \\(t = DT\\), \\(i_{Q1}\\) cai em degrau para zero e \\(i_{D1}\\) sobe em degrau para \\(I_{L,\\text{máx}}\\), decrescendo até \\(I_{L,\\text{mín}}\\) em \\(t = T\\).</p></div>
        ${SVGS_LISTA1_P2.buck_onda_il_iq1_id1}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Equação de iC e justificativa pela reatância capacitiva</div>
        ${SVGS_LISTA1_P2.no_saida_lkc_buck}
        <div class="step-desc">
          <p><strong>Como chegamos em \\(i_C(t) = i_L(t) - I_o\\) passo a passo (olhando o nó destacado acima):</strong></p>
          <p>1. <strong>Lei das Correntes de Kirchhoff (LKC) no nó de saída</strong> (ponto que liga o indutor \\(L\\), o capacitor \\(C\\) e a carga \\(R_o\\)): a corrente \\(i_L(t)\\) <strong>entra</strong> no nó e se divide em duas correntes que <strong>saem</strong> — \\(i_C(t)\\) (para o capacitor) e \\(i_o(t)\\) (para a carga):</p>
        </div>
        <div class="math-block">\\[ i_L(t) = i_C(t) + i_o(t) \\]</div>
        <div class="step-desc"><p>2. <strong>Isolando \\(i_C(t)\\):</strong> passamos \\(i_o(t)\\) para o outro lado subtraindo:</p></div>
        <div class="math-block">\\[ i_C(t) = i_L(t) - i_o(t) \\]</div>
        <div class="step-desc"><p>3. <strong>Justificativa da hipótese (comparando \\(X_C\\) na frequência de comutação \\(f_s\\) com \\(R_o\\)):</strong></p></div>
        <div class="math-block">\\[ X_C = \\frac{1}{2\\pi f_s C} \\ll R_o \\]</div>
        <div class="step-desc">
          <p>• <strong>Para a parte contínua (CC, \\(f = 0\\)):</strong> \\(X_C \\to \\infty\\) (capacitor age como circuito aberto), logo toda a corrente média \\(I_o\\) vai para a carga \\(R_o\\).</p>
          <p>• <strong>Para a parte alternada (ondulação na frequência \\(f_s\\)):</strong> como \\(f_s\\) é alta, \\(X_C \\ll R_o\\). Como a corrente segue o caminho de menor impedância, praticamente toda a ondulação \\(\\Delta i_L\\) desvia pelo capacitor \\(C\\), deixando a corrente na carga praticamente constante (\\(i_o(t) \\approx I_o\\)).</p>
          <p>4. <strong>Substituindo \\(i_o(t) \\approx I_o\\) na equação do passo 2:</strong></p>
        </div>
        <div class="math-block">\\[ i_C(t) = i_L(t) - I_o \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Forma de onda de iC(t) alinhada a iL(t)</div>
        <div class="step-desc"><p>Como \\(i_L\\) oscila simetricamente em torno de \\(I_L = I_o\\), a corrente \\(i_C = i_L - I_o\\) tem formato triangular centrado em zero, com pico positivo \\(+\\Delta i_L/2\\) em \\(t = DT\\) e pico negativo \\(-\\Delta i_L/2\\) em \\(t = 0\\) e \\(t = T\\):</p></div>
        ${SVGS_LISTA1_P2.buck_onda_ic_alinhada}
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Forma de onda de vC(t) = vo(t) alinhada a iC(t)</div>
        <div class="step-desc"><p>A tensão \\(v_C\\) oscila em torno de \\(V_o\\) entre \\(V_o - \\Delta V_o/2\\) e \\(V_o + \\Delta V_o/2\\). O mínimo ocorre em \\(t = DT/2\\) e o máximo em \\(t = (1 + D)T/2\\), exatamente nos instantes em que \\(i_C\\) cruza o zero:</p></div>
        ${SVGS_LISTA1_P2.buck_onda_vc_alinhada}
      </div>
      <div class="step-box">
        <div class="step-title">Item e) Formato de vC em cada trecho</div>
        <div class="step-desc"><p>Como \\(v_C(t) = v_C(t_0) + \\frac{1}{C}\\int i_C\\,dt\\) e \\(i_C(t)\\) é uma reta em ambas as etapas, sua integral gera funções do 2º grau (parábolas) nos dois trechos.</p></div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Equação no nó:</strong> \\(i_C = i_L - I_o\\) (porque \\(X_C \\ll R_o\\) desvia a ondulação para \\(C\\)).</li>
            <li><strong>Formato de \\(i_C\\):</strong> Triangular centrada em zero, picos \\(+\\Delta i_L/2\\) e \\(-\\Delta i_L/2\\).</li>
            <li><strong>Formato de \\(v_C\\):</strong> Parábola nos dois trechos (integral de reta = parábola).</li>
            <li><strong>Extremos de \\(v_C\\):</strong> Mínimo em \\(DT/2\\) e máximo em \\((1+D)T/2\\) (onde \\(i_C = 0\\)).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 5,
    grupo: "buck",
    tag: "Projeto Buck",
    titulo: "Exercício 5 — Projeto Completo de Conversor Buck",
    simular: { topologia: "buck_mcc", vg: 30, vo: 12, po: 25, fs: 60, dil: 20, dvo: 1 },
    enunciado: `
      <p>Projete um conversor Buck com os requisitos: \\(V_g = 30\\text{ V}\\), \\(V_o = 12\\text{ V}\\), \\(P_o = 25\\text{ W}\\), \\(f_s = 60\\text{ kHz}\\), \\(\\Delta i_L = 20\\%\\text{ de }I_L\\) e \\(\\Delta V_o = 1\\%\\text{ de }V_o\\).</p>
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe o circuito do conversor Buck.</li>
        <li><strong>b)</strong> Calcule a razão cíclica \\(D\\), a corrente de carga \\(I_o\\) e a resistência de carga \\(R_o\\).</li>
        <li><strong>c)</strong> Calcule a indutância \\(L\\).</li>
        <li><strong>d)</strong> Calcule a capacitância \\(C\\).</li>
      </ul>
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Razão cíclica (Buck MCC)</span>\\( D = \\dfrac{V_o}{V_g} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente e resistência de carga</span>\\( I_o = \\dfrac{P_o}{V_o} \\qquad R_o = \\dfrac{V_o}{I_o} = \\dfrac{V_o^2}{P_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente média e ondulação no indutor</span>\\( I_L = I_o \\qquad \\Delta i_L = (\\%\\Delta i_L) \\cdot I_L \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Indutância \\(L\\)</span>\\( L = \\dfrac{(V_g - V_o)\\cdot D}{f_s \\cdot \\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulação de tensão e capacitância \\(C\\)</span>\\( \\Delta V_o = (\\%\\Delta V_o)\\cdot V_o \\qquad C = \\dfrac{\\Delta i_L}{8 \\cdot f_s \\cdot \\Delta V_o} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>b)</strong> \\(D = 0{,}40\\;(40\\%)\\) | \\(I_o = 2{,}083\\text{ A}\\) | \\(R_o = 5{,}76\\,\\Omega\\)</div>
        <div><strong>c)</strong> \\(L = 288{,}0\\,\\mu\\text{H}\\) (\\(0{,}288\\text{ mH}\\))</div>
        <div><strong>d)</strong> \\(C = 7{,}23\\,\\mu\\text{F}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Circuito do Conversor Buck</div>
        ${SVGS_LISTA1_P2.buck_circuito}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Razão Cíclica D, Corrente Io e Resistência Ro</div>
        <div class="math-block">\\[ D = \\frac{V_o}{V_g} = \\frac{12}{30} = 0{,}40\\quad (40\\%) \\]</div>
        <div class="math-block">\\[ I_o = \\frac{P_o}{V_o} = \\frac{25}{12} = 2{,}0833\\text{ A} \\qquad R_o = \\frac{V_o}{I_o} = \\frac{V_o^2}{P_o} = \\frac{12^2}{25} = 5{,}76\\,\\Omega \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Dimensionamento da Indutância L</div>
        <div class="step-desc"><p><strong>1. Ondulação de corrente permitida:</strong> no Buck em MCC, \\(I_L = I_o = 2{,}0833\\text{ A}\\). Calculando \\(\\Delta i_L = 20\\%\\) de \\(I_L\\):</p></div>
        <div class="math-block">\\[ \\Delta i_L = 0{,}20 \\cdot I_L = 0{,}20 \\cdot 2{,}0833 = 0{,}4167\\text{ A} \\]</div>
        <div class="step-desc">
          <p><strong>2. Como chegamos na equação de \\(L\\) (destrinchando passo a passo):</strong></p>
          <p>• Partimos da equação física do indutor: \\(v_L = L\\dfrac{di_L}{dt}\\). Como na Etapa 1 a corrente sobe em linha reta, trocamos \\(\\dfrac{di_L}{dt}\\) por \\(\\dfrac{\\Delta i_L}{\\Delta t}\\).</p>
          <p>• Na Etapa 1 do Buck, a tensão no indutor é \\(v_L = V_g - V_o\\) e a duração é \\(\\Delta t = DT\\). Substituindo:</p>
        </div>
        <div class="math-block">\\[ V_g - V_o = L\\frac{\\Delta i_L}{DT} \\]</div>
        <div class="step-desc"><p>• Isolando \\(L\\) (multiplica os dois lados por \\(DT\\) e divide os dois lados por \\(\\Delta i_L\\)):</p></div>
        <div class="math-block">\\[ (V_g - V_o)\\cdot DT = L \\cdot \\Delta i_L \\implies L = \\frac{(V_g - V_o)\\cdot DT}{\\Delta i_L} \\]</div>
        <div class="step-desc"><p>• Como o período é o inverso da frequência de comutação (\\(T = \\dfrac{1}{f_s}\\)), substituímos \\(T\\) por \\(\\dfrac{1}{f_s}\\):</p></div>
        <div class="math-block">\\[ L = \\frac{(V_g - V_o)\\cdot D \\cdot \\frac{1}{f_s}}{\\Delta i_L} = \\frac{(V_g - V_o)\\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="step-desc"><p><strong>3. Substituindo os valores numéricos</strong> (\\(f_s = 60\\text{ kHz} = 60\\,000\\text{ Hz}\\)):</p></div>
        <div class="math-block">\\[ L = \\frac{(30 - 12)\\cdot 0{,}40}{60\\,000 \\cdot 0{,}4167} = \\frac{18 \\cdot 0{,}40}{25\\,000} = \\frac{7{,}2}{25\\,000} = 0{,}000288\\text{ H} = 288{,}0 \\times 10^{-6}\\text{ H} = 288{,}0\\,\\mu\\text{H} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Dimensionamento da Capacitância C</div>
        <div class="step-desc"><p><strong>1. Ondulação de tensão permitida:</strong> \\(\\Delta V_o = 1\\%\\) de \\(V_o\\):</p></div>
        <div class="math-block">\\[ \\Delta V_o = 0{,}01 \\cdot 12 = 0{,}12\\text{ V} \\]</div>
        <div class="step-desc">
          <p><strong>2. Como chegamos na equação de \\(C\\) no Buck:</strong></p>
          <p>• Pela equação do capacitor, \\(\\Delta Q = C \\cdot \\Delta V_o \\implies C = \\dfrac{\\Delta Q}{\\Delta V_o}\\), onde \\(\\Delta Q\\) é a área do triângulo positivo de \\(i_C(t)\\).</p>
          <p>• No Buck, esse triângulo tem base \\(\\frac{T}{2}\\) e altura \\(\\frac{\\Delta i_L}{2}\\), logo sua área é \\(\\Delta Q = \\frac{1}{2}\\cdot \\frac{T}{2}\\cdot \\frac{\\Delta i_L}{2} = \\frac{\\Delta i_L \\cdot T}{8} = \\frac{\\Delta i_L}{8 f_s}\\). Substituindo em \\(C = \\frac{\\Delta Q}{\\Delta V_o}\\):</p>
        </div>
        <div class="math-block">\\[ C = \\frac{\\Delta i_L}{8 \\cdot f_s \\cdot \\Delta V_o} \\]</div>
        <div class="step-desc"><p><strong>3. Substituindo os valores numéricos:</strong></p></div>
        <div class="math-block">\\[ C = \\frac{0{,}4167}{8 \\cdot 60\\,000 \\cdot 0{,}12} = \\frac{0{,}4167}{57\\,600} = 7{,}23 \\times 10^{-6}\\text{ F} = 7{,}23\\,\\mu\\text{F} \\]</div>
      </div>
    `
  },
  {
    id: 6,
    grupo: "boost",
    tag: "Conversor Boost",
    titulo: "Exercício 6 — Topologia e Funcionamento do Conversor Boost",
    enunciado: `
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe o circuito do conversor CC-CC Boost (\\(V_g, L, Q_1, D_1, C, R_o\\)), polaridades \\(V_g, V_o\\) e sentidos de \\(i_L, i_{Q1}, i_{D1}, i_C, I_o\\).</li>
        <li><strong>b)</strong> Explique o funcionamento, descreva a relação entre \\(V_o\\) e \\(V_g\\), a polaridade da saída e compare a posição do indutor com a do Buck.</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a)</strong> Indutor \\(L\\) em série na entrada, \\(Q_1\\) em derivação para o terra, \\(D_1\\) em série com a saída \\(C \\parallel R_o\\).</div>
        <div><strong>b)</strong> Elevador não inversor: \\(V_o = \\frac{V_g}{1 - D} \\ge V_g\\). No Boost \\(L\\) fica na <strong>entrada</strong> (corrente de entrada contínua), ao contrário do Buck (\\(L\\) na saída).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Esquemático Completo do Conversor Boost</div>
        ${SVGS_LISTA1_P2.boost_circuito}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Funcionamento, Relação Vo/Vg e Comparação com o Buck</div>
        <div class="step-desc">
          <p>Com \\(Q_1\\) fechada, \\(D_1\\) bloqueia e a fonte carrega o indutor \\(L\\) enquanto \\(C\\) sustenta a carga sozinho. Com \\(Q_1\\) aberta, \\(D_1\\) conduz e a tensão do indutor soma-se em série com \\(V_g\\), entregando uma saída maior que a entrada (\\(V_o = V_g / (1 - D) \\ge V_g\\)) com a mesma polaridade. Diferente do Buck (indutor na saída), no Boost o indutor fica na entrada, mantendo a corrente de entrada contínua e a de saída pulsada.</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Chave fechada:</strong> \\(D_1\\) bloqueia; fonte carrega \\(L\\) (\\(i_L\\) sobe) e \\(C\\) segura a carga sozinho.</li>
            <li><strong>Chave aberta:</strong> \\(D_1\\) conduz; \\(L\\) soma sua tensão com \\(V_g\\) e entrega à saída (\\(i_L\\) desce).</li>
            <li><strong>Resultado:</strong> Elevador (\\(V_o = \\frac{V_g}{1-D} \\ge V_g\\)) com a mesma polaridade.</li>
            <li><strong>Diferença pro Buck:</strong> Indutor na entrada \\(\\Rightarrow\\) entrada contínua, saída (\\(i_{D1}\\)) pulsada.</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 7,
    grupo: "boost",
    tag: "Conversor Boost",
    titulo: "Exercício 7 — Análise Completa do Boost em MCC (a–i)",
    enunciado: `
      <p>Considere o conversor Boost operando em MCC e tensão de saída constante.</p>
      <ul class="study-items">
        <li><strong>a, b, c)</strong> Circuitos das Etapas 1 e 2, equações de \\(v_L\\) via LTK e gráfico de \\(v_L(t)\\).</li>
        <li><strong>d, e)</strong> Inclinação \\(di_L/dt\\), gráfico de \\(i_L(t)\\) e dedução de \\(\\Delta i_L = V_g DT / L\\).</li>
        <li><strong>f)</strong> Valor médio de \\(i_L\\) pela corrente média no diodo e relação com \\(I_g\\).</li>
        <li><strong>g, h)</strong> Ganho estático \\(M = V_o/V_g\\), por que é elevador e comportamento para \\(D \\to 1\\).</li>
        <li><strong>i)</strong> Expressão para \\(L\\) em função de \\(V_g, D, f_s\\) e \\(\\Delta i_L\\).</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>b, d)</strong> Etapa 1: \\(v_L = V_g\\) (\\(+V_g/L\\), linear crescente) | Etapa 2: \\(v_L = V_g - V_o\\) (linear decrescente)</div>
        <div><strong>e, f)</strong> \\(\\Delta i_L = \\frac{V_g DT}{L}\\) | \\(I_L = I_g = \\frac{I_o}{1 - D}\\)</div>
        <div><strong>g, h, i)</strong> \\(M = \\frac{1}{1 - D} \\ge 1\\) (\\(D \\to 1 \\Rightarrow M \\to \\infty\\) ideal) | \\(L = \\frac{V_g D}{f_s \\Delta i_L}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Circuito Completo Interativo e Etapas Equivalentes (1 e 2)</div>
        <div class="step-desc"><p>Visualize primeiro o circuito completo alternando \\(Q_1\\) abaixo, e em seguida as duas malhas equivalentes com o caminho da corrente:</p></div>
        ${SVGS_LISTA1_P2.boost_circuito}
        ${SVGS_LISTA1_P2.boost_etapas}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Equações de vL pela Lei das Tensões de Kirchhoff (LTK)</div>
        <div class="math-block">\\[ \\text{Etapa 1 } (0 \\le t < DT):\\quad -V_g + v_L = 0 \\implies v_L = V_g > 0 \\]</div>
        <div class="math-block">\\[ \\text{Etapa 2 } (DT \\le t < T):\\quad -V_g + v_L + V_o = 0 \\implies v_L = V_g - V_o < 0 \\]</div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Como montar a LTK sem errar o sinal (Sentido Horário)</div>
          <ol class="study-memorize-list">
            <li><strong>Regra de ouro:</strong> percorra a malha no sentido horário (acompanhando a corrente); o sinal por onde você <strong>entra</strong> no componente é o sinal que vai na equação.</li>
            <li><strong>Etapa 1:</strong> subindo por \\(V_g\\) você entra pelo <strong>−</strong> (\\(-V_g\\)), atravessando o indutor entra pelo <strong>+</strong> (\\(+v_L\\)) e desce pela chave \\(Q_1\\) fechada (\\(0\\text{ V}\\)) \\(\\Rightarrow -V_g + v_L = 0 \\Rightarrow v_L = V_g > 0\\).</li>
            <li><strong>Etapa 2:</strong> subindo por \\(V_g\\) entra pelo <strong>−</strong> (\\(-V_g\\)), atravessando \\(L\\) entra pelo <strong>+</strong> (\\(+v_L\\)), passa por \\(D_1\\) ideal (\\(0\\text{ V}\\)) e descendo por \\(V_o\\) entra pelo <strong>+</strong> (\\(+V_o\\)) \\(\\Rightarrow -V_g + v_L + V_o = 0 \\Rightarrow v_L = V_g - V_o < 0\\) (pois \\(V_o > V_g\\)).</li>
          </ol>
        </div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Gráfico de vL(t) indicando os níveis de tensão</div>
        <div class="step-desc"><p>A tensão \\(v_L(t)\\) é uma onda retangular que permanece no nível positivo \\(+V_g\\) durante \\(0 \\le t < DT\\) (Etapa 1) e no nível negativo \\(V_g - V_o\\) durante \\(DT \\le t < T\\) (Etapa 2).</p></div>
        ${SVGS_LISTA1_P2.boost_onda_vl}
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Inclinação diL/dt em cada etapa</div>
        <div class="step-desc"><p>Partindo da equação do indutor \\(v_L = L\\dfrac{di_L}{dt}\\) e isolando a derivada, temos \\(\\dfrac{di_L}{dt} = \\dfrac{v_L}{L}\\). Como \\(v_L\\) é constante em cada etapa (item b), a inclinação também é constante — logo a corrente varia em <strong>linha reta</strong> (não exponencial):</p></div>
        <div class="math-block">\\[ \\text{Etapa 1 } (0 \\le t < DT):\\quad \\frac{di_L}{dt} = \\frac{v_L}{L} = \\frac{V_g}{L} > 0\\quad (\\text{linear crescente}) \\]</div>
        <div class="math-block">\\[ \\text{Etapa 2 } (DT \\le t < T):\\quad \\frac{di_L}{dt} = \\frac{v_L}{L} = \\frac{V_g - V_o}{L} < 0\\quad (\\text{linear decrescente}) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item e) Gráfico de iL(t) e dedução de ΔiL</div>
        <div class="step-desc"><p>Em MCC, \\(i_L(t)\\) tem formato triangular sempre positivo em torno de \\(I_L\\), subindo de \\(I_{L,\\text{mín}}\\) até \\(I_{L,\\text{máx}}\\) na Etapa 1 (\\(\\Delta t = DT\\)) e descendo de volta na Etapa 2:</p></div>
        ${SVGS_LISTA1_P2.boost_onda_il}
        <div class="step-desc">
          <p><strong>Como chegamos na fórmula de \\(\\Delta i_L\\) passo a passo:</strong></p>
          <p>1. Partimos da equação física do indutor: \\(v_L = L\\dfrac{di_L}{dt}\\).</p>
          <p>2. Como \\(v_L\\) é constante na Etapa 1, o gráfico de \\(i_L(t)\\) é uma <strong>reta</strong>. Em uma reta, a derivada \\(\\dfrac{di_L}{dt}\\) é igual à variação total dividida pelo tempo total: \\(\\dfrac{\\Delta i_L}{\\Delta t}\\).</p>
          <p>3. Substituímos os valores da Etapa 1: a tensão é \\(v_L = V_g\\) (do item b), a variação da corrente é \\(\\Delta i_L = I_{L,\\text{máx}} - I_{L,\\text{mín}}\\), e o tempo de duração da subida é \\(\\Delta t = DT - 0 = DT\\):</p>
        </div>
        <div class="math-block">\\[ v_L = L\\frac{\\Delta i_L}{\\Delta t} \\implies V_g = L\\frac{\\Delta i_L}{DT} \\]</div>
        <div class="step-desc"><p>4. Isolando \\(\\Delta i_L\\) passo a passo (primeiro multiplica os dois lados por \\(DT\\), depois divide os dois lados por \\(L\\)):</p></div>
        <div class="math-block">\\[ V_g \\cdot DT = L\\cdot \\Delta i_L \\implies \\Delta i_L = \\frac{V_g \\cdot DT}{L} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item f) Valor médio de iL pela corrente no diodo e relação com Ig</div>
        ${SVGS_LISTA1_P2.no_saida_lkc_diodo}
        <div class="step-desc">
          <p><strong>Passo a passo de como chegamos em \\(I_L\\):</strong></p>
          <p>1. <strong>Lei das Correntes de Kirchhoff (LKC) no nó de saída:</strong> quem chega no nó de saída é a corrente do diodo \\(i_{D1}(t)\\), que se divide entre o capacitor e a carga:</p>
        </div>
        <div class="math-block">\\[ i_{D1}(t) = i_C(t) + i_o(t) \\]</div>
        <div class="step-desc"><p>2. Aplicamos o <strong>valor médio em um período \\(T\\)</strong>. Pela regra do capacitor em regime permanente (balanço de carga), \\(\\langle i_C(t) \\rangle = 0\\) — logo a corrente média no diodo iguala a corrente da carga:</p></div>
        <div class="math-block">\\[ \\langle i_{D1} \\rangle = \\langle i_C \\rangle + \\langle i_o \\rangle \\implies I_{D1} = 0 + I_o = I_o \\]</div>
        <div class="step-desc"><p>3. <strong>Relacionando \\(I_{D1}\\) com \\(I_L\\):</strong> o diodo conduz \\(i_L\\) somente durante a Etapa 2, que dura a fração \\((1 - D)\\) do período. Logo \\(I_{D1} = I_L(1 - D)\\). Substituindo \\(I_{D1} = I_o\\) e isolando \\(I_L\\):</p></div>
        <div class="math-block">\\[ I_L (1 - D) = I_o \\implies I_L = \\frac{I_o}{1 - D} \\]</div>
        <div class="step-desc"><p>4. <strong>Relação com \\(I_g\\):</strong> no Boost, o indutor está em série direta com a fonte \\(V_g\\), logo \\(I_L = I_g\\). Pela conservação de potência ideal (\\(P_g = P_o \\Rightarrow V_g I_g = P_o\\)), também temos \\(I_L = I_g = \\dfrac{P_o}{V_g}\\).</p></div>
      </div>
      <div class="step-box">
        <div class="step-title">Item g) Ganho estático M = Vo/Vg pelo balanço volt-segundo</div>
        <div class="step-desc">
          <p><strong>De onde saiu essa equação?</strong> Do <strong>Balanço Volt-Segundo</strong>: em regime permanente, a corrente \\(i_L\\) sobe na Etapa 1 e desce exatamente o mesmo tanto na Etapa 2, logo a <strong>tensão média no indutor em um período \\(T\\) precisa ser zero</strong> (\\(\\langle v_L \\rangle = 0\\)).</p>
          <p>1. <strong>Montando a média pelas áreas do gráfico do item c):</strong> na Etapa 1 (de \\(0\\) a \\(DT\\)), altura \\(= V_g\\) e largura \\(= DT\\); na Etapa 2 (de \\(DT\\) a \\(T\\)), altura \\(= V_g - V_o\\) e largura \\(= T - DT = (1 - D)T\\). Somando as duas áreas e dividindo pelo período \\(T\\):</p>
        </div>
        <div class="math-block">\\[ \\langle v_L \\rangle = \\frac{1}{T}\\Big[ \\underbrace{V_g \\cdot DT}_{\\text{área positiva (Etapa 1)}} + \\underbrace{(V_g - V_o)\\cdot (1 - D)T}_{\\text{área negativa (Etapa 2)}} \\Big] = 0 \\]</div>
        <div class="step-desc"><p>2. <strong>Como o \\(T\\) some?</strong> Colocamos \\(T\\) em evidência para fora dos colchetes e cortamos com o \\(1/T\\) (\\(T/T = 1\\)):</p></div>
        <div class="math-block">\\[ \\frac{T}{T}\\Big[ V_g D + (V_g - V_o)(1 - D) \\Big] = 0 \\implies V_g D + (V_g - V_o)(1 - D) = 0 \\]</div>
        <div class="step-desc"><p>3. <strong>Distributiva no segundo termo:</strong> separamos \\(V_g(1 - D) = V_g - V_g D\\) e mantemos \\(-V_o(1 - D)\\):</p></div>
        <div class="math-block">\\[ V_g D + V_g - V_g D - V_o(1 - D) = 0 \\]</div>
        <div class="step-desc"><p>4. <strong>Cancelando termos opostos:</strong> \\(+V_g D\\) e \\(-V_g D\\) se anulam:</p></div>
        <div class="math-block">\\[ V_g - V_o(1 - D) = 0 \\]</div>
        <div class="step-desc"><p>5. <strong>Passando \\(-V_o(1 - D)\\) para o outro lado</strong> com sinal positivo:</p></div>
        <div class="math-block">\\[ V_g = V_o(1 - D) \\]</div>
        <div class="step-desc"><p>6. <strong>Isolando \\(M = V_o / V_g\\) passo a passo:</strong> primeiro dividimos os dois lados por \\(V_g\\) (note que \\(\\frac{V_g}{V_g} = 1\\)):</p></div>
        <div class="math-block">\\[ \\frac{V_g}{V_g} = \\frac{V_o}{V_g}(1 - D) \\implies 1 = \\frac{V_o}{V_g}(1 - D) \\]</div>
        <div class="step-desc"><p>7. Agora passamos \\((1 - D)\\) dividindo para o outro lado:</p></div>
        <div class="math-block">\\[ \\frac{1}{1 - D} = \\frac{V_o}{V_g} \\implies M = \\frac{V_o}{V_g} = \\frac{1}{1 - D} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item h) Por que é elevador e comportamento quando D → 1</div>
        <div class="step-desc"><p>Como \\(0 \\le D < 1\\), o denominador \\(1 - D\\) fica entre \\(0\\) e \\(1\\), garantindo \\(M \\ge 1\\) (elevador). No modelo ideal, quando \\(D \\to 1\\), \\(V_o \\to \\infty\\); na prática, as perdas nas resistências parasitas derrubam bruscamente a tensão perto de \\(D = 1\\).</p></div>
      </div>
      <div class="step-box">
        <div class="step-title">Item i) Expressão para a indutância L</div>
        <div class="step-desc"><p>1. Partimos da expressão de \\(\\Delta i_L\\) obtida no item e):</p></div>
        <div class="math-block">\\[ \\Delta i_L = \\frac{V_g \\cdot DT}{L} \\]</div>
        <div class="step-desc"><p>2. Passamos \\(L\\) multiplicando para o lado esquerdo e \\(\\Delta i_L\\) dividindo para o lado direito:</p></div>
        <div class="math-block">\\[ L \\cdot \\Delta i_L = V_g \\cdot DT \\implies L = \\frac{V_g \\cdot DT}{\\Delta i_L} \\]</div>
        <div class="step-desc"><p>3. Substituindo o período pela frequência de comutação (\\(T = \\frac{1}{f_s}\\)):</p></div>
        <div class="math-block">\\[ L = \\frac{V_g \\cdot D \\cdot \\frac{1}{f_s}}{\\Delta i_L} = \\frac{V_g \\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Chave fechada:</strong> \\(v_L = V_g > 0\\) (\\(i_L\\) sobe em reta) \\(\\Rightarrow \\Delta i_L = \\frac{V_g DT}{L}\\).</li>
            <li><strong>Chave aberta:</strong> \\(v_L = V_g - V_o < 0\\) (\\(i_L\\) desce em reta).</li>
            <li><strong>Corrente média:</strong> \\(I_L = I_g = \\frac{I_o}{1 - D} = \\frac{P_o}{V_g}\\).</li>
            <li><strong>Ganho e limite:</strong> \\(M = \\frac{1}{1 - D} \\ge 1\\); para \\(D \\to 1\\), ideal vai ao infinito, real cai pelas perdas.</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 8,
    grupo: "boost",
    tag: "Conversor Boost",
    titulo: "Exercício 8 — Correntes em Q1/D1 e Ondulação no Capacitor (Boost)",
    enunciado: `
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe \\(i_L\\), \\(i_{Q1}\\) e \\(i_{D1}\\). Qual delas é entregue ao nó de saída?</li>
        <li><strong>b)</strong> Escreva \\(i_C\\) em função de \\(i_{D1}\\) e \\(I_o\\). Em qual etapa o capacitor alimenta a carga sozinho?</li>
        <li><strong>c, d)</strong> Desenhe \\(i_C\\) e \\(v_C = v_o\\) indicando valores em função de \\(I_o, I_{L,mín}, I_{L,máx}\\) e instantes de máximo e mínimo.</li>
        <li><strong>e)</strong> Formato de \\(v_C\\) em cada etapa (reta, parábola ou exponencial) e comparação com o Buck.</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a, b)</strong> Corrente entregue à saída: \\(i_{D1}\\) | \\(i_C = i_{D1} - I_o\\) | Capacitor sustenta a carga sozinho na <strong>Etapa 1 (0 a DT)</strong></div>
        <div><strong>c, d)</strong> Etapa 1: \\(i_C = -I_o\\); Etapa 2: \\(I_{L,máx}-I_o\\) a \\(I_{L,mín}-I_o\\) | \\(v_C\\) máx em \\(t = 0, T\\) e mín em \\(t = DT\\)</div>
        <div><strong>e)</strong> <strong>Reta</strong> na Etapa 1 e <strong>parábola</strong> na Etapa 2 (no Buck são parábolas nas duas etapas)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Correntes iL, iQ1 e iD1 — qual vai ao nó de saída</div>
        <div class="step-desc"><p>Na Etapa 1 (\\(0\\) a \\(DT\\)), \\(i_{Q1} = i_L\\) e \\(i_{D1} = 0\\); na Etapa 2 (\\(DT\\) a \\(T\\)), \\(i_{Q1} = 0\\) e \\(i_{D1} = i_L\\). A corrente entregue ao nó de saída (\\(C \\parallel R_o\\)) é a corrente pulsada do diodo \\(i_{D1}\\).</p></div>
        ${SVGS_LISTA1_P2.boost_onda_il_iq1_id1}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Equação de iC e etapa em que o capacitor alimenta a carga sozinho</div>
        ${SVGS_LISTA1_P2.no_saida_lkc_diodo}
        <div class="step-desc">
          <p><strong>Como chegamos em \\(i_C(t) = i_{D1}(t) - I_o\\) (olhando o nó destacado acima):</strong></p>
          <p>1. Pela <strong>LKC no nó de saída</strong>, a corrente do diodo \\(i_{D1}(t)\\) entra no nó e se divide entre o capacitor e a carga: \\(i_{D1}(t) = i_C(t) + i_o(t)\\).</p>
          <p>2. Isolando \\(i_C(t)\\) e considerando a corrente na carga constante (\\(i_o(t) \\approx I_o\\), pois \\(X_C \\ll R_o\\)):</p>
        </div>
        <div class="math-block">\\[ i_C(t) = i_{D1}(t) - I_o \\]</div>
        <div class="step-desc"><p>3. Na <strong>Etapa 1 (\\(0 \\le t < DT\\))</strong>, o diodo \\(D_1\\) está bloqueado (\\(i_{D1} = 0\\)). Substituindo na equação: \\(i_C = 0 - I_o = -I_o\\), ou seja, o capacitor alimenta a carga sozinho com corrente constante.</p></div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Forma de onda de iC(t)</div>
        <div class="step-desc"><p>Durante \\(0\\) a \\(DT\\), \\(i_C\\) vale \\(-I_o\\) constante. Em \\(t = DT\\) salta para \\(I_{L,\\text{máx}} - I_o\\) e decresce linearmente até \\(I_{L,\\text{mín}} - I_o\\) em \\(t = T\\):</p></div>
        ${SVGS_LISTA1_P2.boost_onda_ic}
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Forma de onda de vC(t) = vo(t)</div>
        <div class="step-desc"><p>A tensão \\(v_C\\) atinge seu máximo em \\(t = 0\\) e \\(t = T\\), descarregando em linha reta até o mínimo em \\(t = DT\\), e recarrega em parábola de \\(DT\\) até \\(T\\):</p></div>
        ${SVGS_LISTA1_P2.boost_onda_vc}
      </div>
      <div class="step-box">
        <div class="step-title">Item e) Formato de vC em cada etapa e comparação com o Buck</div>
        <div class="step-desc"><p>Na Etapa 1, como \\(i_C = -I_o\\) é constante, \\(v_C\\) cai em linha reta. Na Etapa 2, como \\(i_C\\) varia linearmente, sua integral gera uma parábola crescente. Diferente do Buck (parábolas nas duas etapas), o Boost apresenta reta na Etapa 1 e parábola na Etapa 2.</p></div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Quem vai pra saída:</strong> \\(i_{D1}\\) (pulsada) \\(\\Rightarrow i_C = i_{D1} - I_o\\).</li>
            <li><strong>Chave fechada (0 a DT):</strong> \\(D_1\\) aberto, \\(C\\) segura a carga sozinho (\\(i_C = -I_o\\)) \\(\\Rightarrow v_C\\) cai em <strong>reta</strong>.</li>
            <li><strong>Chave aberta (DT a T):</strong> \\(D_1\\) conduz \\(i_L\\) linear \\(\\Rightarrow v_C\\) sobe em <strong>parábola</strong>.</li>
            <li><strong>Comparação com o Buck:</strong> Buck = 2 parábolas; Boost = reta + parábola.</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 9,
    grupo: "boost",
    tag: "Projeto Boost",
    titulo: "Exercício 9 — Projeto Completo de Conversor Boost",
    simular: { topologia: "boost_mcc", vg: 12, vo: 30, po: 30, fs: 60, dil: 20, dvo: 1 },
    enunciado: `
      <p>Projete um conversor Boost com os requisitos: \\(V_g = 12\\text{ V}\\), \\(V_o = 30\\text{ V}\\), \\(P_o = 30\\text{ W}\\), \\(f_s = 60\\text{ kHz}\\), \\(\\Delta i_L = 20\\%\\text{ de }I_L\\) e \\(\\Delta V_o = 1\\%\\text{ de }V_o\\).</p>
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe o circuito do conversor Boost.</li>
        <li><strong>b)</strong> Calcule \\(D\\), \\(I_o\\), \\(R_o\\) e \\(I_L\\).</li>
        <li><strong>c)</strong> Calcule a indutância \\(L\\).</li>
        <li><strong>d)</strong> Calcule a capacitância \\(C\\).</li>
      </ul>
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Ganho estático e razão cíclica (Boost MCC)</span>\\( \\dfrac{V_o}{V_g} = \\dfrac{1}{1 - D} \\;\\Rightarrow\\; D = 1 - \\dfrac{V_g}{V_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente e resistência de carga</span>\\( I_o = \\dfrac{P_o}{V_o} \\qquad R_o = \\dfrac{V_o}{I_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente média no indutor (\\(I_L = I_g\\))</span>\\( I_L = \\dfrac{I_o}{1 - D} = \\dfrac{P_o}{V_g} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulação de corrente e indutância \\(L\\)</span>\\( \\Delta i_L = (\\%\\Delta i_L)\\cdot I_L \\qquad L = \\dfrac{V_g \\cdot D}{f_s \\cdot \\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulação de tensão e capacitância \\(C\\)</span>\\( \\Delta V_o = (\\%\\Delta V_o)\\cdot V_o \\qquad C = \\dfrac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>b)</strong> \\(D = 0{,}60\\;(60\\%)\\) | \\(I_o = 1{,}00\\text{ A}\\) | \\(R_o = 30\\,\\Omega\\) | \\(I_L = 2{,}50\\text{ A}\\)</div>
        <div><strong>c)</strong> \\(L = 240{,}0\\,\\mu\\text{H}\\) (\\(0{,}24\\text{ mH}\\))</div>
        <div><strong>d)</strong> \\(C = 33{,}33\\,\\mu\\text{F}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Circuito do Conversor Boost</div>
        ${SVGS_LISTA1_P2.boost_circuito}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Razão Cíclica D, Correntes Io, IL e Resistência Ro</div>
        <div class="math-block">\\[ D = 1 - \\frac{V_g}{V_o} = 1 - \\frac{12}{30} = 0{,}60\\quad (60\\%) \\]</div>
        <div class="math-block">\\[ I_o = \\frac{P_o}{V_o} = \\frac{30}{30} = 1{,}00\\text{ A} \\qquad R_o = \\frac{V_o}{I_o} = \\frac{30}{1{,}00} = 30\\,\\Omega \\]</div>
        <div class="math-block">\\[ I_L = I_g = \\frac{I_o}{1 - D} = \\frac{1{,}00}{1 - 0{,}60} = 2{,}50\\text{ A} \\qquad \\left(\\text{ou } I_L = \\frac{P_o}{V_g} = \\frac{30}{12} = 2{,}50\\text{ A}\\right) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Dimensionamento da Indutância L</div>
        <div class="step-desc"><p><strong>1. Ondulação de corrente permitida (\\(20\\%\\) de \\(I_L\\)):</strong></p></div>
        <div class="math-block">\\[ \\Delta i_L = 0{,}20 \\cdot I_L = 0{,}20 \\cdot 2{,}50 = 0{,}50\\text{ A} \\]</div>
        <div class="step-desc">
          <p><strong>2. Como chegamos na equação de \\(L\\) (destrinchando passo a passo):</strong></p>
          <p>• Da equação do indutor na Etapa 1 do Boost (\\(v_L = V_g\\), \\(\\Delta t = DT\\)): \\(v_L = L\\dfrac{\\Delta i_L}{\\Delta t} \\implies V_g = L\\dfrac{\\Delta i_L}{DT}\\).</p>
          <p>• Isolando \\(L\\) e substituindo \\(T = \\dfrac{1}{f_s}\\):</p>
        </div>
        <div class="math-block">\\[ V_g \\cdot DT = L \\cdot \\Delta i_L \\implies L = \\frac{V_g \\cdot DT}{\\Delta i_L} = \\frac{V_g \\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="step-desc"><p><strong>3. Substituindo os valores numéricos</strong> (\\(f_s = 60\\,000\\text{ Hz}\\)):</p></div>
        <div class="math-block">\\[ L = \\frac{12 \\cdot 0{,}60}{60\\,000 \\cdot 0{,}50} = \\frac{7{,}2}{30\\,000} = 0{,}000240\\text{ H} = 240{,}0 \\times 10^{-6}\\text{ H} = 240{,}0\\,\\mu\\text{H} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Dimensionamento da Capacitância C</div>
        <div class="step-desc"><p><strong>1. Ondulação de tensão permitida:</strong> \\(\\Delta V_o = 0{,}01 \\cdot 30 = 0{,}30\\text{ V}\\).</p>
        <p><strong>2. Como chegamos na equação de \\(C\\) no Boost:</strong> na Etapa 1 (duração \\(\\Delta t = DT = D/f_s\\)), o capacitor alimenta a carga sozinho com corrente constante \\(|i_C| = I_o\\). Pela equação do capacitor \\(|i_C| = C\\dfrac{\\Delta V_o}{\\Delta t}\\):</p></div>
        <div class="math-block">\\[ I_o = C\\frac{\\Delta V_o}{DT} \\implies C = \\frac{I_o \\cdot DT}{\\Delta V_o} = \\frac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} \\]</div>
        <div class="step-desc"><p><strong>3. Substituindo os valores numéricos:</strong></p></div>
        <div class="math-block">\\[ C = \\frac{1{,}00 \\cdot 0{,}60}{60\\,000 \\cdot 0{,}30} = \\frac{0{,}60}{18\\,000} = 33{,}33 \\times 10^{-6}\\text{ F} = 33{,}33\\,\\mu\\text{F} \\]</div>
      </div>
    `
  },
  {
    id: 10,
    grupo: "buckboost",
    tag: "Conversor Buck-Boost",
    titulo: "Exercício 10 — Topologia e Funcionamento do Conversor Buck-Boost",
    enunciado: `
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe o circuito do conversor Buck-Boost (\\(V_g, Q_1, L, D_1, C, R_o\\)), polaridades \\(V_g, V_o\\) e sentidos das correntes.</li>
        <li><strong>b)</strong> Explique o funcionamento, a relação entre \\(V_o\\) e \\(V_g\\), a polaridade da saída e por que a fonte nunca entrega energia diretamente à carga.</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a)</strong> \\(Q_1\\) em série na entrada, \\(L\\) em derivação para o terra, \\(D_1\\) apontando para o nó \\(Q_1\\text{–}L\\), saída \\(C \\parallel R_o\\) invertida.</div>
        <div><strong>b)</strong> \\(\\frac{V_o}{V_g} = -\\frac{D}{1-D}\\) (abaixador/elevador com <strong>polaridade invertida</strong>). A fonte nunca alimenta a carga diretamente porque \\(Q_1\\) e \\(D_1\\) nunca conduzem juntos (toda energia passa por \\(L\\)).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Esquemático Completo do Conversor Buck-Boost</div>
        ${SVGS_LISTA1_P2.buckboost_circuito}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Funcionamento, Relação Vo/Vg e Transferência Indireta</div>
        <div class="step-desc">
          <p>Com \\(Q_1\\) fechada, \\(D_1\\) bloqueia e a fonte carrega apenas o indutor \\(L\\), enquanto \\(C\\) sustenta a carga sozinho. Com \\(Q_1\\) aberta, a fonte se desconecta e \\(L\\) descarrega por \\(D_1\\) na saída com polaridade invertida. O ganho é \\(V_o/V_g = -D/(1-D)\\) (abaixa para \\(D < 0{,}5\\) e eleva para \\(D > 0{,}5\\)). A fonte nunca alimenta a carga diretamente porque \\(Q_1\\) e \\(D_1\\) nunca conduzem juntos.</p>
        </div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Chave fechada:</strong> \\(D_1\\) bloqueia; fonte carrega só o indutor \\(L\\) e \\(C\\) segura a carga.</li>
            <li><strong>Chave aberta:</strong> Fonte isolada; \\(L\\) descarrega na carga por \\(D_1\\) invertendo a polaridade.</li>
            <li><strong>Resultado:</strong> \\(V_o/V_g = -\\frac{D}{1-D}\\) (\\(D < 0{,}5\\) abaixa, \\(D > 0{,}5\\) eleva, sempre invertido).</li>
            <li><strong>Transferência indireta:</strong> \\(Q_1\\) e \\(D_1\\) nunca ligam juntos \\(\\Rightarrow\\) toda energia passa antes por \\(L\\).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 11,
    grupo: "buckboost",
    tag: "Conversor Buck-Boost",
    titulo: "Exercício 11 — Análise Completa do Buck-Boost em MCC (a–i)",
    enunciado: `
      <p>Considere o conversor Buck-Boost operando em MCC e tensão de saída constante.</p>
      <ul class="study-items">
        <li><strong>a, b, c)</strong> Circuitos das Etapas 1 e 2, equações de \\(v_L\\) via LTK (respeitando a polaridade) e gráfico de \\(v_L\\).</li>
        <li><strong>d, e)</strong> Inclinação \\(di_L/dt\\), gráfico de \\(i_L\\) e dedução de \\(\\Delta i_L = V_g DT / L\\).</li>
        <li><strong>f)</strong> Valor médio de \\(i_L\\) pela corrente média no diodo e demonstração de que \\(I_L = I_g + I_o\\).</li>
        <li><strong>g, h)</strong> Ganho estático \\(M = V_o/V_g\\), justificativa da inversão de polaridade e faixas de \\(D\\) (abaixador/elevador).</li>
        <li><strong>i)</strong> Expressão para \\(L\\) em função de \\(V_g, D, f_s\\) e \\(\\Delta i_L\\).</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>b, d)</strong> Etapa 1: \\(v_L = V_g\\) (linear crescente) | Etapa 2: \\(v_L = V_o = -|V_o|\\) (linear decrescente)</div>
        <div><strong>e, f)</strong> \\(\\Delta i_L = \\frac{V_g DT}{L}\\) | \\(I_L = \\frac{I_o}{1 - D} = I_g + I_o\\)</div>
        <div><strong>g, h, i)</strong> \\(M = -\\frac{D}{1-D}\\) (\\(D<0{,}5\\) abaixador; \\(D>0{,}5\\) elevador) | \\(L = \\frac{V_g D}{f_s \\Delta i_L}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Circuito Completo Interativo e Etapas Equivalentes (1 e 2)</div>
        <div class="step-desc"><p>Visualize primeiro o circuito completo alternando \\(Q_1\\) abaixo, e em seguida as duas malhas equivalentes:</p></div>
        ${SVGS_LISTA1_P2.buckboost_circuito}
        ${SVGS_LISTA1_P2.buckboost_etapas}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Equações de vL pela Lei das Tensões de Kirchhoff (LTK)</div>
        <div class="math-block">\\[ \\text{Etapa 1 } (0 \\le t < DT):\\quad -V_g + v_L = 0 \\implies v_L = V_g > 0 \\]</div>
        <div class="math-block">\\[ \\text{Etapa 2 } (DT \\le t < T):\\quad v_L - V_o = 0 \\implies v_L = V_o = -|V_o| < 0 \\]</div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Como montar a LTK sem errar o sinal (Acompanhando a Corrente)</div>
          <ol class="study-memorize-list">
            <li><strong>Regra de ouro:</strong> percorra a malha acompanhando a corrente \\(i_L\\); o sinal por onde você <strong>entra</strong> no componente é o sinal que vai na equação.</li>
            <li><strong>Etapa 1 (sentido horário):</strong> subindo por \\(V_g\\) você entra pelo <strong>−</strong> (\\(-V_g\\)), passa por \\(Q_1\\) fechada (\\(0\\text{ V}\\)) e descendo por \\(L\\) entra pelo <strong>+</strong> (\\(+v_L\\)) \\(\\Rightarrow -V_g + v_L = 0 \\Rightarrow v_L = V_g > 0\\).</li>
            <li><strong>Etapa 2 (sentido anti-horário):</strong> descendo por \\(L\\) entra pelo <strong>+</strong> (\\(+v_L\\)), segue pela base e sobe pela saída entrando pelo terminal <strong>+</strong> inferior da carga (\\(+|V_o|\\)) e volta por \\(D_1\\) (\\(0\\text{ V}\\)) \\(\\Rightarrow v_L + |V_o| = 0 \\Rightarrow v_L = -|V_o| = V_o < 0\\).</li>
            <li><strong>Atenção à polaridade em \\(L\\) na Etapa 2:</strong> os sinais <strong>+</strong> (em cima) e <strong>−</strong> (embaixo) mantêm a convenção passiva fixa da Etapa 1 (por isso \\(v_L = -|V_o| < 0\\)). Fisicamente, a polaridade instantânea sobre o indutor inverte (<strong>−</strong> em cima e <strong>+</strong> embaixo) para polarizar diretamente o diodo \\(D_1\\).</li>
          </ol>
        </div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Gráfico de vL(t) indicando os níveis de tensão</div>
        <div class="step-desc"><p>A tensão \\(v_L(t)\\) é retangular, alternando entre \\(+V_g\\) durante \\(0 \\le t < DT\\) (Etapa 1) e \\(-|V_o|\\) durante \\(DT \\le t < T\\) (Etapa 2).</p></div>
        ${SVGS_LISTA1_P2.buckboost_onda_vl}
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Inclinação diL/dt em cada etapa</div>
        <div class="step-desc"><p>Partindo da equação do indutor \\(v_L = L\\dfrac{di_L}{dt}\\) e isolando a derivada, temos \\(\\dfrac{di_L}{dt} = \\dfrac{v_L}{L}\\). Como \\(v_L\\) é constante em cada etapa (item b), a inclinação também é constante — logo a corrente varia em <strong>linha reta</strong> (não exponencial):</p></div>
        <div class="math-block">\\[ \\text{Etapa 1 } (0 \\le t < DT):\\quad \\frac{di_L}{dt} = \\frac{v_L}{L} = \\frac{V_g}{L} > 0\\quad (\\text{linear crescente}) \\]</div>
        <div class="math-block">\\[ \\text{Etapa 2 } (DT \\le t < T):\\quad \\frac{di_L}{dt} = \\frac{v_L}{L} = -\\frac{|V_o|}{L} < 0\\quad (\\text{linear decrescente}) \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item e) Gráfico de iL(t) e dedução de ΔiL</div>
        <div class="step-desc"><p>Em MCC, \\(i_L(t)\\) tem formato triangular sempre positivo em torno de \\(I_L\\), subindo de \\(I_{L,\\text{mín}}\\) até \\(I_{L,\\text{máx}}\\) na Etapa 1 (\\(\\Delta t = DT\\)) e descendo de volta na Etapa 2:</p></div>
        ${SVGS_LISTA1_P2.buckboost_onda_il}
        <div class="step-desc">
          <p><strong>Como chegamos na fórmula de \\(\\Delta i_L\\) passo a passo:</strong></p>
          <p>1. Partimos da equação física do indutor: \\(v_L = L\\dfrac{di_L}{dt}\\).</p>
          <p>2. Como \\(v_L\\) é constante na Etapa 1, o gráfico de \\(i_L(t)\\) é uma <strong>reta</strong>. Em uma reta, a derivada \\(\\dfrac{di_L}{dt}\\) é igual à variação total dividida pelo tempo total: \\(\\dfrac{\\Delta i_L}{\\Delta t}\\).</p>
          <p>3. Substituímos os valores da Etapa 1: a tensão é \\(v_L = V_g\\) (do item b), a variação da corrente é \\(\\Delta i_L = I_{L,\\text{máx}} - I_{L,\\text{mín}}\\), e o tempo de duração da subida é \\(\\Delta t = DT - 0 = DT\\):</p>
        </div>
        <div class="math-block">\\[ v_L = L\\frac{\\Delta i_L}{\\Delta t} \\implies V_g = L\\frac{\\Delta i_L}{DT} \\]</div>
        <div class="step-desc"><p>4. Isolando \\(\\Delta i_L\\) passo a passo (primeiro multiplica os dois lados por \\(DT\\), depois divide os dois lados por \\(L\\)):</p></div>
        <div class="math-block">\\[ V_g \\cdot DT = L\\cdot \\Delta i_L \\implies \\Delta i_L = \\frac{V_g \\cdot DT}{L} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item f) Valor médio de iL e demonstração de IL = Ig + Io</div>
        ${SVGS_LISTA1_P2.no_saida_lkc_buckboost}
        <div class="step-desc">
          <p><strong>Passo a passo de como chegamos em \\(I_L = I_g + I_o\\):</strong></p>
          <p>1. <strong>Lei das Correntes de Kirchhoff (LKC) no nó de saída:</strong> quem chega ao conjunto \\(C \\parallel R_o\\) é a corrente do diodo \\(i_{D1}(t)\\), que se divide entre o capacitor e a carga:</p>
        </div>
        <div class="math-block">\\[ i_{D1}(t) = i_C(t) + i_o(t) \\]</div>
        <div class="step-desc"><p>2. Aplicamos o <strong>valor médio em um período \\(T\\)</strong>. Pela regra do capacitor em regime permanente (balanço de carga), \\(\\langle i_C(t) \\rangle = 0\\) — logo \\(I_{D1} = I_o\\). Como \\(D_1\\) conduz \\(i_L\\) só durante a fração \\((1 - D)\\) do período:</p></div>
        <div class="math-block">\\[ I_o = I_{D1} = I_L(1 - D) \\implies I_L = \\frac{I_o}{1 - D} \\]</div>
        <div class="step-desc"><p>3. <strong>Corrente média na entrada:</strong> a fonte só entrega corrente quando \\(Q_1\\) está fechada (fração \\(D\\) do período):</p></div>
        <div class="math-block">\\[ I_g = I_{Q1} = I_L \\cdot D \\]</div>
        <div class="step-desc"><p>4. <strong>Somando \\(I_g\\) (passo 3) com \\(I_o\\) (passo 2):</strong></p></div>
        <div class="math-block">\\[ I_g + I_o = I_L \\cdot D + I_L(1 - D) \\]</div>
        <div class="step-desc"><p>5. <strong>Colocando \\(I_L\\) em evidência</strong> (os termos \\(+D\\) e \\(-D\\) se cancelam):</p></div>
        <div class="math-block">\\[ I_g + I_o = I_L(D + 1 - D) = I_L \\cdot 1 \\implies I_L = I_g + I_o \\]</div>
        <div class="step-desc"><p>6. <strong>Escrevendo em função da potência \\(P_o\\)</strong> (conversor ideal: \\(P_g = P_o \\Rightarrow I_g = P_o / V_g\\) e \\(I_o = P_o / |V_o|\\)):</p></div>
        <div class="math-block">\\[ I_L = I_g + I_o = \\frac{P_o}{V_g} + \\frac{P_o}{|V_o|} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item g) Ganho estático M = Vo/Vg pelo balanço volt-segundo</div>
        <div class="step-desc">
          <p><strong>De onde saiu essa equação?</strong> Do <strong>Balanço Volt-Segundo</strong>: em regime permanente, a corrente \\(i_L\\) sobe na Etapa 1 e desce o mesmo tanto na Etapa 2, logo a <strong>tensão média no indutor em um período completo \\(T\\) é zero</strong> (\\(\\langle v_L \\rangle = 0\\)).</p>
          <p>1. <strong>Montando a média pelas áreas do gráfico do item c):</strong> na Etapa 1 (\\(0\\) a \\(DT\\)), altura \\(= V_g\\) e largura \\(= DT\\); na Etapa 2 (\\(DT\\) a \\(T\\)), altura \\(= V_o\\) e largura \\(= T - DT = (1 - D)T\\). Somando as duas áreas e dividindo por \\(T\\):</p>
        </div>
        <div class="math-block">\\[ \\langle v_L \\rangle = \\frac{1}{T}\\Big[ \\underbrace{V_g \\cdot DT}_{\\text{área positiva (Etapa 1)}} + \\underbrace{V_o \\cdot (1 - D)T}_{\\text{área negativa (Etapa 2)}} \\Big] = 0 \\]</div>
        <div class="step-desc"><p>2. <strong>Como o \\(T\\) some?</strong> Colocamos \\(T\\) em evidência para fora dos colchetes e cortamos com o \\(1/T\\) (\\(T/T = 1\\)):</p></div>
        <div class="math-block">\\[ \\frac{T}{T}\\Big[ V_g D + V_o(1 - D) \\Big] = 0 \\implies V_g D + V_o(1 - D) = 0 \\]</div>
        <div class="step-desc"><p>3. <strong>Passando \\(V_g D\\) para o outro lado</strong> com sinal negativo:</p></div>
        <div class="math-block">\\[ V_o(1 - D) = -V_g D \\]</div>
        <div class="step-desc"><p>4. <strong>Isolando \\(M = V_o / V_g\\) passo a passo:</strong> primeiro dividimos os dois lados por \\(V_g\\):</p></div>
        <div class="math-block">\\[ \\frac{V_o}{V_g}(1 - D) = -\\frac{V_g D}{V_g} \\implies \\frac{V_o}{V_g}(1 - D) = -D \\]</div>
        <div class="step-desc"><p>5. Agora passamos \\((1 - D)\\) dividindo para o outro lado:</p></div>
        <div class="math-block">\\[ M = \\frac{V_o}{V_g} = -\\frac{D}{1 - D} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item h) Inversão de polaridade e faixas de D (abaixador / elevador)</div>
        <div class="step-desc"><p>O sinal negativo indica polaridade invertida na saída (na Etapa 2 a corrente entra pelo terminal inferior da carga). Para \\(0 < D < 0{,}5\\) opera como abaixador, para \\(D = 0{,}5\\) tem ganho unitário invertido e para \\(0{,}5 < D < 1\\) opera como elevador.</p></div>
      </div>
      <div class="step-box">
        <div class="step-title">Item i) Expressão para a indutância L</div>
        <div class="step-desc"><p>1. Partimos da expressão de \\(\\Delta i_L\\) obtida no item e):</p></div>
        <div class="math-block">\\[ \\Delta i_L = \\frac{V_g \\cdot DT}{L} \\]</div>
        <div class="step-desc"><p>2. Passamos \\(L\\) multiplicando para o lado esquerdo e \\(\\Delta i_L\\) dividindo para o lado direito:</p></div>
        <div class="math-block">\\[ L \\cdot \\Delta i_L = V_g \\cdot DT \\implies L = \\frac{V_g \\cdot DT}{\\Delta i_L} \\]</div>
        <div class="step-desc"><p>3. Substituindo o período pela frequência de comutação (\\(T = \\frac{1}{f_s}\\)):</p></div>
        <div class="math-block">\\[ L = \\frac{V_g \\cdot D \\cdot \\frac{1}{f_s}}{\\Delta i_L} = \\frac{V_g \\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Chave fechada:</strong> \\(v_L = V_g > 0\\) (\\(i_L\\) sobe) \\(\\Rightarrow \\Delta i_L = \\frac{V_g DT}{L}\\).</li>
            <li><strong>Chave aberta:</strong> \\(v_L = V_o = -|V_o| < 0\\) (\\(i_L\\) desce).</li>
            <li><strong>Truque do professor:</strong> \\(I_L = I_g + I_o = \\frac{I_o}{1 - D}\\).</li>
            <li><strong>Ganho e regimes:</strong> \\(M = -\\frac{D}{1-D}\\) (\\(D<0{,}5\\) abaixa, \\(D=0{,}5\\) iguala, \\(D>0{,}5\\) eleva).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 12,
    grupo: "buckboost",
    tag: "Conversor Buck-Boost",
    titulo: "Exercício 12 — Correntes em Q1/D1 e Ondulação no Capacitor (Buck-Boost)",
    enunciado: `
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe \\(i_L\\), \\(i_{Q1}\\) e \\(i_{D1}\\). Qual é a corrente de entrada e qual é entregue ao nó de saída? São contínuas ou pulsadas?</li>
        <li><strong>b)</strong> Escreva \\(i_C\\) em função de \\(i_{D1}\\) e \\(I_o\\). Em qual etapa o capacitor alimenta a carga sozinho?</li>
        <li><strong>c, d)</strong> Desenhe \\(i_C\\) e \\(|v_C|\\) indicando valores em função de \\(I_o, I_{L,mín}, I_{L,máx}\\) e instantes de máximo/mínimo.</li>
        <li><strong>e)</strong> Formato de \\(v_C\\) em cada etapa e comparação com Buck e Boost.</li>
      </ul>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>a)</strong> Entrada: \\(i_{Q1}\\); saída: \\(i_{D1}\\). <strong>Ambas são pulsadas</strong>.</div>
        <div><strong>b, c, d)</strong> \\(i_C = i_{D1} - I_o\\); capacitor sustenta \\(I_o\\) sozinho na <strong>Etapa 1 (0 a DT)</strong>; máx em \\(0, T\\) e mín em \\(DT\\).</div>
        <div><strong>e)</strong> <strong>Reta</strong> na Etapa 1 e <strong>parábola</strong> na Etapa 2 (igual ao Boost; diferente do Buck).</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Correntes iL, iQ1 e iD1 — entrada e saída pulsadas</div>
        <div class="step-desc"><p>A corrente puxada da fonte é \\(i_{Q1}\\) (conduz só em \\(0\\) a \\(DT\\)) e a entregue ao nó de saída é \\(i_{D1}\\) (conduz só em \\(DT\\) a \\(T\\)). Portanto, tanto a entrada quanto a saída são pulsadas.</p></div>
        ${SVGS_LISTA1_P2.boost_onda_il_iq1_id1}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Equação de iC e etapa em que o capacitor alimenta a carga sozinho</div>
        ${SVGS_LISTA1_P2.no_saida_lkc_buckboost}
        <div class="step-desc">
          <p><strong>Como chegamos em \\(i_C(t) = i_{D1}(t) - I_o\\) (olhando o nó destacado acima):</strong></p>
          <p>1. Pela <strong>LKC no nó de saída</strong>, a corrente do diodo \\(i_{D1}(t)\\) se divide entre o capacitor e a carga: \\(i_{D1}(t) = i_C(t) + i_o(t)\\).</p>
          <p>2. Isolando \\(i_C(t)\\) e adotando \\(i_o(t) \\approx I_o\\) constante (pois \\(X_C \\ll R_o\\)):</p>
        </div>
        <div class="math-block">\\[ i_C(t) = i_{D1}(t) - I_o \\]</div>
        <div class="step-desc"><p>3. Na <strong>Etapa 1 (\\(0\\) a \\(DT\\))</strong>, o diodo \\(D_1\\) fica bloqueado (\\(i_{D1} = 0\\)), logo \\(i_C = 0 - I_o = -I_o\\) e o capacitor sustenta a carga sozinho com corrente constante.</p></div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Forma de onda de iC(t)</div>
        <div class="step-desc"><p>Em \\([0, DT]\\), \\(i_C = -I_o\\) constante; em \\(t = DT\\), salta para \\(I_{L,\\text{máx}} - I_o\\) e decresce linearmente até \\(I_{L,\\text{mín}} - I_o\\) em \\(t = T\\):</p></div>
        ${SVGS_LISTA1_P2.boost_onda_ic}
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Forma de onda de |vC(t)|</div>
        <div class="step-desc"><p>O módulo da tensão \\(|v_C|\\) é máximo em \\(t = 0\\) e \\(t = T\\), caindo em reta até o mínimo em \\(t = DT\\) e recarregando em parábola entre \\(DT\\) e \\(T\\):</p></div>
        ${SVGS_LISTA1_P2.boost_onda_vc}
      </div>
      <div class="step-box">
        <div class="step-title">Item e) Formato de vC e comparação com Buck e Boost</div>
        <div class="step-desc"><p>Na Etapa 1 \\(|v_C|\\) cai em linha reta (\\(i_C = -I_o\\) constante) e na Etapa 2 sobe em parábola (integral de \\(i_C\\) linear) — comportamento igual ao do Boost e diferente do Buck (parábolas nas duas etapas).</p></div>
        <div class="study-memorize-box">
          <div class="study-memorize-label">Resumo Rápido para Lembrar na Prova</div>
          <ol class="study-memorize-list">
            <li><strong>Entrada e saída:</strong> \\(i_{Q1}\\) (entrada) e \\(i_{D1}\\) (saída) são <strong>ambas pulsadas</strong>.</li>
            <li><strong>Chave fechada (0 a DT):</strong> \\(D_1\\) aberto, \\(C\\) sustenta a carga (\\(i_C = -I_o\\)) \\(\\Rightarrow |v_C|\\) cai em <strong>reta</strong>.</li>
            <li><strong>Chave aberta (DT a T):</strong> \\(D_1\\) conduz \\(i_L\\) \\(\\Rightarrow |v_C|\\) sobe em <strong>parábola</strong>.</li>
            <li><strong>Comparação:</strong> Igual ao Boost (reta + parábola) e diferente do Buck (2 parábolas).</li>
          </ol>
        </div>
      </div>
    `
  },
  {
    id: 13,
    grupo: "buckboost",
    tag: "Projeto Buck-Boost",
    titulo: "Exercício 13 — Projeto Completo de Conversor Buck-Boost",
    simular: { topologia: "buck_boost_mcc", vg: 24, vo: 36, po: 36, fs: 60, dil: 20, dvo: 1 },
    enunciado: `
      <p>Projete um conversor Buck-Boost com os requisitos: \\(V_g = 24\\text{ V}\\), \\(|V_o| = 36\\text{ V}\\), \\(P_o = 36\\text{ W}\\), \\(f_s = 60\\text{ kHz}\\), \\(\\Delta i_L = 20\\%\\text{ de }I_L\\) e \\(\\Delta V_o = 1\\%\\text{ de }|V_o|\\).</p>
      <ul class="study-items">
        <li><strong>a)</strong> Desenhe o circuito do conversor Buck-Boost.</li>
        <li><strong>b)</strong> Calcule \\(D\\), \\(I_o\\), \\(R_o\\) e \\(I_L\\). O conversor opera como abaixador ou elevador?</li>
        <li><strong>c)</strong> Calcule a indutância \\(L\\).</li>
        <li><strong>d)</strong> Calcule a capacitância \\(C\\).</li>
      </ul>
    `,
    memorial: `
      <div class="study-memorial-grid">
        <div class="study-memorial-item"><span class="mem-desc">Ganho estático e razão cíclica (Buck-Boost MCC)</span>\\( \\dfrac{|V_o|}{V_g} = \\dfrac{D}{1 - D} \\;\\Rightarrow\\; D = \\dfrac{|V_o|}{V_g + |V_o|} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente e resistência de carga</span>\\( I_o = \\dfrac{P_o}{|V_o|} \\qquad R_o = \\dfrac{|V_o|}{I_o} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Corrente média no indutor (método do professor)</span>\\( I_g = \\dfrac{P_o}{V_g} \\qquad I_L = I_g + I_o = \\dfrac{I_o}{1 - D} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulação de corrente e indutância \\(L\\)</span>\\( \\Delta i_L = (\\%\\Delta i_L)\\cdot I_L \\qquad L = \\dfrac{V_g \\cdot D}{f_s \\cdot \\Delta i_L} \\)</div>
        <div class="study-memorial-item"><span class="mem-desc">Ondulação de tensão e capacitância \\(C\\)</span>\\( \\Delta V_o = (\\%\\Delta V_o)\\cdot |V_o| \\qquad C = \\dfrac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} \\)</div>
      </div>
    `,
    resultado: `
      <div class="study-res-grid">
        <div><strong>b)</strong> \\(D = 0{,}60\\;(60\\%)\\) | \\(I_o = 1{,}00\\text{ A}\\) | \\(R_o = 36\\,\\Omega\\) | \\(I_L = 2{,}50\\text{ A}\\) | <strong>Elevador</strong> (\\(D > 0{,}5\\))</div>
        <div><strong>c)</strong> \\(L = 480{,}0\\,\\mu\\text{H}\\) (\\(0{,}48\\text{ mH}\\))</div>
        <div><strong>d)</strong> \\(C = 27{,}78\\,\\mu\\text{F}\\)</div>
      </div>
    `,
    passos: `
      <div class="step-box">
        <div class="step-title">Item a) Circuito do Conversor Buck-Boost</div>
        ${SVGS_LISTA1_P2.buckboost_circuito}
      </div>
      <div class="step-box">
        <div class="step-title">Item b) Razão Cíclica D, Correntes Io, Ig, IL, Resistência Ro e Regime</div>
        <div class="step-desc"><p><strong>1. Como isolar \\(D\\) a partir do ganho estático do Buck-Boost:</strong> partimos da equação completa (com o sinal negativo da polaridade invertida, onde \\(V_o = -|V_o| = -36\\text{ V}\\)) e multiplicamos os dois lados por \\((-1)\\), cancelando o sinal negativo:</p></div>
        <div class="math-block">\\[ \\frac{V_o}{V_g} = -\\frac{D}{1 - D} \\implies \\frac{-|V_o|}{V_g} = -\\frac{D}{1 - D} \\implies \\frac{|V_o|}{V_g} = \\frac{D}{1 - D} \\]</div>
        <div class="step-desc"><p>• Multiplicando em cruz e aplicando a distributiva:</p></div>
        <div class="math-block">\\[ |V_o|(1 - D) = V_g \\cdot D \\implies |V_o| - |V_o|\\,D = V_g\\,D \\]</div>
        <div class="step-desc"><p>• Reunindo os termos com \\(D\\) do mesmo lado e colocando \\(D\\) em evidência:</p></div>
        <div class="math-block">\\[ |V_o| = V_g\\,D + |V_o|\\,D \\implies |V_o| = D\\,(V_g + |V_o|) \\]</div>
        <div class="step-desc"><p>• Isolando \\(D\\) e substituindo \\(V_g = 24\\text{ V}\\) e \\(|V_o| = 36\\text{ V}\\):</p></div>
        <div class="math-block">\\[ D = \\frac{|V_o|}{V_g + |V_o|} = \\frac{36}{24 + 36} = \\frac{36}{60} = 0{,}60\\quad (60\\%) \\]</div>
        <div class="step-desc"><p><strong>2. Corrente de saída \\(I_o\\) e resistência de carga \\(R_o\\):</strong></p></div>
        <div class="math-block">\\[ I_o = \\frac{P_o}{|V_o|} = \\frac{36}{36} = 1{,}00\\text{ A} \\qquad R_o = \\frac{|V_o|}{I_o} = \\frac{36}{1{,}00} = 36\\,\\Omega \\]</div>
        <div class="step-desc">Pelo método do professor (\\(I_g = P_o/V_g\\) e \\(I_L = I_g + I_o\\)):</div>
        <div class="math-block">\\[ I_g = \\frac{P_o}{V_g} = \\frac{36}{24} = 1{,}50\\text{ A} \\qquad I_L = I_g + I_o = 1{,}50 + 1{,}00 = 2{,}50\\text{ A} \\]</div>
        <div class="math-block">\\[ \\text{Conferência:}\\quad I_L = \\frac{I_o}{1 - D} = \\frac{1{,}00}{1 - 0{,}60} = 2{,}50\\text{ A} \\]</div>
        <div class="step-desc">Como \\(D = 0{,}60 > 0{,}5\\) (e \\(|V_o| = 36\\text{ V} > V_g = 24\\text{ V}\\)), opera como <strong>Elevador (Boost)</strong> com polaridade invertida.</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item c) Dimensionamento da Indutância L</div>
        <div class="step-desc"><p><strong>1. Ondulação de corrente permitida (\\(20\\%\\) de \\(I_L\\)):</strong></p></div>
        <div class="math-block">\\[ \\Delta i_L = 0{,}20 \\cdot I_L = 0{,}20 \\cdot 2{,}50 = 0{,}50\\text{ A} \\]</div>
        <div class="step-desc">
          <p><strong>2. Como chegamos na equação de \\(L\\) (destrinchando passo a passo):</strong></p>
          <p>• Na Etapa 1 do Buck-Boost, \\(v_L = V_g\\) durante \\(\\Delta t = DT\\). Aplicando \\(v_L = L\\dfrac{\\Delta i_L}{\\Delta t}\\), isolando \\(L\\) e trocando \\(T = \\dfrac{1}{f_s}\\):</p>
        </div>
        <div class="math-block">\\[ V_g = L\\frac{\\Delta i_L}{DT} \\implies V_g \\cdot DT = L \\cdot \\Delta i_L \\implies L = \\frac{V_g \\cdot D}{f_s \\cdot \\Delta i_L} \\]</div>
        <div class="step-desc"><p><strong>3. Substituindo os valores numéricos</strong> (\\(f_s = 60\\,000\\text{ Hz}\\)):</p></div>
        <div class="math-block">\\[ L = \\frac{24 \\cdot 0{,}60}{60\\,000 \\cdot 0{,}50} = \\frac{14{,}4}{30\\,000} = 0{,}000480\\text{ H} = 480{,}0 \\times 10^{-6}\\text{ H} = 480{,}0\\,\\mu\\text{H} \\]</div>
      </div>
      <div class="step-box">
        <div class="step-title">Item d) Dimensionamento da Capacitância C</div>
        <div class="step-desc"><p><strong>1. Ondulação de tensão permitida:</strong> \\(\\Delta V_o = 0{,}01 \\cdot 36 = 0{,}36\\text{ V}\\).</p>
        <p><strong>2. Como chegamos na equação de \\(C\\) no Buck-Boost:</strong> na Etapa 1 (\\(\\Delta t = DT = D/f_s\\)), o capacitor sustenta a carga sozinho com corrente constante \\(|i_C| = I_o\\). Da equação \\(|i_C| = C\\dfrac{\\Delta V_o}{\\Delta t}\\):</p></div>
        <div class="math-block">\\[ I_o = C\\frac{\\Delta V_o}{DT} \\implies C = \\frac{I_o \\cdot DT}{\\Delta V_o} = \\frac{I_o \\cdot D}{f_s \\cdot \\Delta V_o} \\]</div>
        <div class="step-desc"><p><strong>3. Substituindo os valores numéricos:</strong></p></div>
        <div class="math-block">\\[ C = \\frac{1{,}00 \\cdot 0{,}60}{60\\,000 \\cdot 0{,}36} = \\frac{0{,}60}{21\\,600} = 27{,}78 \\times 10^{-6}\\text{ F} = 27{,}78\\,\\mu\\text{F} \\]</div>
      </div>
    `
  }
];

let estadoLista1P2 = {
  ocultarPassos: false,
  filtro: "todos",
  selecionadoId: 1,
  abertosIndividuais: new Set()
};

function renderizarMathLista(el) {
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

export function renderizarLista1P2() {
  const container = document.getElementById("secao-lista1-p2");
  if (!container) return;

  const filtrados = EXERCICIOS_LISTA1_P2.filter(ex =>
    estadoLista1P2.filtro === "todos" || ex.grupo === estadoLista1P2.filtro
  );

  if (filtrados.length === 0) return;

  let idxAtivo = filtrados.findIndex(ex => ex.id === estadoLista1P2.selecionadoId);
  if (idxAtivo === -1) {
    idxAtivo = 0;
    estadoLista1P2.selecionadoId = filtrados[0].id;
  }
  const ex = filtrados[idxAtivo];
  const exAnterior = idxAtivo > 0 ? filtrados[idxAtivo - 1] : null;
  const exProximo = idxAtivo < filtrados.length - 1 ? filtrados[idxAtivo + 1] : null;

  const sidebarItemsHTML = filtrados.map(item => {
    const isActive = item.id === ex.id;
    const tituloCurto = item.titulo.replace(/^Exercício\s+\d+\s*[—–-]\s*/i, "");
    const numFormatado = String(item.id).padStart(2, "0");
    return `
      <button type="button" class="study-sidebar-item ${isActive ? "active" : ""}" onclick="selecionarExercicioLista1P2(${item.id})" aria-current="${isActive ? "true" : "false"}">
        <span class="study-sidebar-num">${numFormatado}</span>
        <span class="study-sidebar-info">
          <span class="study-sidebar-name">Ex. ${item.id} — ${tituloCurto}</span>
          <span class="study-sidebar-sub">${item.tag}${item.memorial ? " • Cálculo" : " • Conceitual"}</span>
        </span>
        <span class="study-sidebar-arrow">&rsaquo;</span>
      </button>
    `;
  }).join("");

  const mostrarPassos = !estadoLista1P2.ocultarPassos || estadoLista1P2.abertosIndividuais.has(ex.id);
  const btnSimularHTML = ex.simular
    ? `<button type="button" class="btn-study-sim" onclick="simularExercicioLista1P2(${ex.id})">Simular no Osciloscópio</button>`
    : "";

  const memorialHTML = ex.memorial
    ? `<div class="study-memorial-box">
        <div class="study-memorial-label">Memorial de Equações (Fórmulas Necessárias — Slides / Quadro)</div>
        ${ex.memorial}
      </div>`
    : "";

  const cardHTML = `
    <article class="card study-ex-card" data-ex-id="${ex.id}">
      <div class="study-ex-header">
        <div class="study-ex-title-group">
          <span class="study-tag study-tag-${ex.grupo}">${ex.tag}</span>
          <h3 class="study-ex-title">${ex.titulo}</h3>
        </div>
        <div class="study-ex-actions">
          ${btnSimularHTML}
          <button type="button" class="btn-study-step-toggle" onclick="togglePassoIndividualLista1P2(${ex.id})">
            ${mostrarPassos ? "Ocultar Passo a Passo" : "Ver Passo a Passo"}
          </button>
        </div>
      </div>

      <div class="study-enunciado">${ex.enunciado}</div>

      ${memorialHTML}

      <div class="study-resultado-box">
        <div class="study-resultado-label">Gabarito / Resultado Final</div>
        ${ex.resultado}
      </div>

      <div class="study-passos-wrapper ${mostrarPassos ? "" : "oculto"}">
        <div class="study-passos-header">Resolução Passo a Passo (Método do Professor)</div>
        ${ex.passos}
      </div>

      <div class="study-nav-footer">
        <button type="button" class="btn-study-nav" ${exAnterior ? `onclick="selecionarExercicioLista1P2(${exAnterior.id})"` : "disabled"}>
          &larr; Anterior${exAnterior ? ` (Ex. ${exAnterior.id})` : ""}
        </button>
        <span class="study-nav-counter">Exercício ${idxAtivo + 1} de ${filtrados.length}</span>
        <button type="button" class="btn-study-nav" ${exProximo ? `onclick="selecionarExercicioLista1P2(${exProximo.id})"` : "disabled"}>
          Próximo${exProximo ? ` (Ex. ${exProximo.id})` : ""} &rarr;
        </button>
      </div>
    </article>
  `;

  container.innerHTML = `
    <div class="card study-toolbar-card">
      <div class="study-toolbar-top">
        <div>
          <div class="card-title" style="margin-bottom: 4px;">Lista 1 P2 — Conversores CC-CC (Estudo Guiado)</div>
          <div style="font-size: 0.86rem; color: var(--text-muted);">
            Regime permanente, componentes ideais e Modo de Condução Contínua (MCC) • Selecione um exercício na lista à esquerda.
          </div>
        </div>
        <button type="button" id="btn-toggle-global-passos" class="btn-study-global ${estadoLista1P2.ocultarPassos ? "ativo" : ""}" onclick="togglePassosGlobalLista1P2()">
          ${estadoLista1P2.ocultarPassos ? "Mostrar Todo Passo a Passo" : "Ocultar Passo a Passo (Só Resultados)"}
        </button>
      </div>

      <div class="study-filter-bar">
        <button type="button" class="btn-ch-filter ${estadoLista1P2.filtro === "todos" ? "active" : ""}" onclick="filtrarLista1P2('todos')">Todos (13)</button>
        <button type="button" class="btn-ch-filter ${estadoLista1P2.filtro === "linear" ? "active" : ""}" onclick="filtrarLista1P2('linear')">Fonte Linear (Ex. 1)</button>
        <button type="button" class="btn-ch-filter ${estadoLista1P2.filtro === "buck" ? "active" : ""}" onclick="filtrarLista1P2('buck')">Buck (Ex. 2–5)</button>
        <button type="button" class="btn-ch-filter ${estadoLista1P2.filtro === "boost" ? "active" : ""}" onclick="filtrarLista1P2('boost')">Boost (Ex. 6–9)</button>
        <button type="button" class="btn-ch-filter ${estadoLista1P2.filtro === "buckboost" ? "active" : ""}" onclick="filtrarLista1P2('buckboost')">Buck-Boost (Ex. 10–13)</button>
      </div>
    </div>

    <div class="study-workspace">
      <aside class="study-sidebar" aria-label="Lista de exercícios">
        <div class="study-sidebar-title">
          <span>Exercícios (${filtrados.length})</span>
          <button type="button" class="btn-sidebar-toggle" onclick="toggleStudySidebar('secao-lista1-p2')" title="Ocultar lista lateral">&#8942; Ocultar</button>
        </div>
        <div class="study-sidebar-list">
          ${sidebarItemsHTML}
        </div>
      </aside>

      <div class="study-main-pane">
        <div class="study-reopen-bar">
          <button type="button" class="btn-sidebar-reopen" onclick="toggleStudySidebar('secao-lista1-p2')" title="Exibir lista de exercícios">&#8942; Exibir Lista de Exercícios</button>
        </div>
        ${cardHTML}
      </div>
    </div>
  `;

  renderizarMathLista(container);
}

export function selecionarExercicioLista1P2(id) {
  estadoLista1P2.selecionadoId = id;
  renderizarLista1P2();
}

export function togglePassosGlobalLista1P2() {
  estadoLista1P2.ocultarPassos = !estadoLista1P2.ocultarPassos;
  estadoLista1P2.abertosIndividuais.clear();
  renderizarLista1P2();
}

export function togglePassoIndividualLista1P2(id) {
  const estaVisivel = !estadoLista1P2.ocultarPassos || estadoLista1P2.abertosIndividuais.has(id);
  if (estadoLista1P2.ocultarPassos) {
    if (estaVisivel) estadoLista1P2.abertosIndividuais.delete(id);
    else estadoLista1P2.abertosIndividuais.add(id);
  } else {
    // Se global está aberto e usuário clicou para ocultar um específico, alterna diretamente no DOM
    const card = document.querySelector(`.study-ex-card[data-ex-id="${id}"]`);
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
  renderizarLista1P2();
}

export function filtrarLista1P2(grupo) {
  estadoLista1P2.filtro = grupo;
  renderizarLista1P2();
}

export function obterConfigSimulacaoLista1P2(id) {
  const ex = EXERCICIOS_LISTA1_P2.find(item => item.id === id);
  return ex ? ex.simular : null;
}
