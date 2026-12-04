// ============================================================================
// CONTROLADOR PRINCIPAL / ENTRADA DO SISTEMA (main.js)
// ============================================================================

import {
  TABELA_BETA,
  TABELA_IEFP,
  TABELA_IEFP_RODA_LIVRE,
  TABELA_PUCHLOWSKI_IEFP,
  TABELA_PUCHLOWSKI_BETA,
  TABELA_RODA_LIVRE_IEF,
  TABELA_RODA_LIVRE_IG_EFP,
  interpolarBeta,
  interpolarIefp,
  interpolarIefpRodaLivre,
  gerarLinhasTabelaConferencia,
  toggleTabelaBeta,
  obterPuchlowski,
  gerarTabelaPuchlowskiHTML,
  toggleTabelaPuchlowski,
  mostrarPuchlowskiAba,
  obterIefRodaLivre,
  obterIgEfpRodaLivre,
  gerarTabelaRodaLivreHTML,
  toggleTabelaRodaLivre,
  mostrarRodaLivreAba,
  toggleAbacoRLE,
  toggleAbacoIefp,
  gerarAbacoIefpSVG,
  calcularIefpParametrizado,
  gerarAbacoPuchlowskiSVG,
  gerarAbacoPuchlowskiA02SVG,
  executarCalculo
} from './calculos.js?v=2.9';

import {
  atualizarGrafico,
  filtrarCanais,
  exportarCSV,
  salvarOsciloscopioPNG,
  toggleFormatoMeasure
} from './graficos.js?v=2.8';

import {
  SVGS_LISTA1_P2,
  renderizarLista1P2,
  selecionarExercicioLista1P2,
  togglePassosGlobalLista1P2,
  togglePassoIndividualLista1P2,
  filtrarLista1P2,
  obterConfigSimulacaoLista1P2
} from './lista1_p2.js?v=5.5';

import {
  renderizarSlidesP2,
  selecionarTopologiaSlidesP2,
  obterConfigSimulacaoSlidesP2
} from './slides_p2.js?v=3.7';

import {
  renderizarAulasSala,
  selecionarItemAulasSala,
  togglePassosGlobalAulasSala,
  togglePassoIndividualAulasSala,
  filtrarAulasSala,
  obterConfigSimulacaoAulasSala
} from './aulas_sala.js?v=3.4';

import {
  renderizarLista2P2,
  selecionarExercicioLista2P2,
  togglePassosGlobalLista2P2,
  togglePassoIndividualLista2P2,
  filtrarLista2P2,
  obterConfigSimulacaoLista2P2
} from './lista2_p2.js?v=3.7';

import {
  renderizarLista3P2,
  selecionarExercicioLista3P2,
  togglePassosGlobalLista3P2,
  togglePassoIndividualLista3P2,
  filtrarLista3P2,
  obterConfigSimulacaoLista3P2
} from './lista3_p2.js?v=3.3';

    // Submodelos por categoria
    const topologiasPorCategoria = {
      monofasicos_nao_controlados: [
        // MEIA ONDA NÃO CONTROLADA
        { id: "mono_meia_onda_r", nome: "Retificador Monofásico de Meia Onda com Carga R", grupo: "Meia Onda Não Controlada" },
        { id: "mono_meia_onda_rl", nome: "Retificador Monofásico de Meia Onda com Carga RL", grupo: "Meia Onda Não Controlada" },
        { id: "mono_meia_onda_rl_roda_livre", nome: "Retificador de Meia Onda com Diodo de Roda Livre", grupo: "Meia Onda Não Controlada" },
        { id: "mono_meia_onda_rle", nome: "Retificador de Meia Onda com Carga RLE", grupo: "Meia Onda Não Controlada" },
        { id: "mono_meia_onda_rc", nome: "Retificador de Meia Onda com Filtro Capacitivo", grupo: "Meia Onda Não Controlada" },

        // ONDA COMPLETA NÃO CONTROLADA
        { id: "mono_onda_completa_ponte_r", nome: "Retificador Monofásico em Ponte Completa Carga Resistiva", grupo: "Onda Completa Não Controlada" },
        { id: "mono_onda_completa_tap_r", nome: "Retificador de Onda Completa com Ponto Médio", grupo: "Onda Completa Não Controlada" },
        { id: "mono_onda_completa_ponte_rl", nome: "Retificador Monofásico em Ponte Completa Carga RL", grupo: "Onda Completa Não Controlada" },
        { id: "mono_onda_completa_ponte_re", nome: "Retificador Monofásico em Ponte Completa Carga RE", grupo: "Onda Completa Não Controlada" },
        { id: "mono_onda_completa_ponte_rle", nome: "Retificador Monofásico em Ponte Completa Carga RLE", grupo: "Onda Completa Não Controlada" }
      ],
      monofasicos_controlados: [
        // MEIA ONDA CONTROLADA
        { id: "mono_meia_onda_controlado_r", nome: "Retificador Controlado de Meia Onda com Carga R", grupo: "Meia Onda Controlada (Tiristor)" },
        { id: "mono_meia_onda_controlado_rl", nome: "Retificador Controlado de Meia Onda com Carga RL", grupo: "Meia Onda Controlada (Tiristor)" },
        { id: "mono_meia_onda_controlado_rl_roda_livre", nome: "Retificador Controlado de Meia Onda com Carga RL e Diodo de Roda Livre", grupo: "Meia Onda Controlada (Tiristor)" },
        { id: "mono_meia_onda_controlado_rle", nome: "Retificador Controlado de Meia Onda com Carga RLE", grupo: "Meia Onda Controlada (Tiristor)" },

        // ONDA COMPLETA CONTROLADA
        { id: "mono_onda_completa_controlado_r", nome: "Retificador Controlado de Onda Completa com Carga R", grupo: "Onda Completa Controlada (Ponte SCR)" },
        { id: "mono_onda_completa_controlado_rl", nome: "Retificador de Onda Completa com Carga RL", grupo: "Onda Completa Controlada (Ponte SCR)" },
        { id: "mono_onda_completa_controlado_rle", nome: "Retificador de Onda Completa com Carga RLE", grupo: "Onda Completa Controlada (Ponte SCR)" }
      ],
      trifasicos_nao_controlados: [
        { id: "tri_meia_onda_r", nome: "Retificador Trifásico com Ponto Médio", grupo: "Retificadores Trifásicos Não Controlados" },
        { id: "tri_ponte_completa_r", nome: "Retificador Trifásico em Ponte Completa", grupo: "Retificadores Trifásicos Não Controlados" }
      ],
      trifasicos_controlados: [
        { id: "tri_meia_onda_controlado_r", nome: "Retificador Controlado de 3 Pulsos com Carga R", grupo: "Retificadores Trifásicos Controlados" },
        { id: "tri_ponte_controlado_r", nome: "Retificador Trifásico Controlado em Ponte Completa", grupo: "Retificadores Trifásicos Controlados" }
      ],
      conversores_cc_ca: [
        { id: "inversor_meia_ponte_r", nome: "Inversor Monofásico Meia Ponte com Carga R", grupo: "Inversores de Onda Quadrada" },
        { id: "inversor_meia_ponte_rl", nome: "Inversor Monofásico Meia Ponte com Carga RL", grupo: "Inversores de Onda Quadrada" },
        { id: "inversor_ponte_completa_r", nome: "Inversor Monofásico Ponte Completa (Ponte H) com Carga R", grupo: "Inversores de Onda Quadrada" },
        { id: "inversor_ponte_completa_rl", nome: "Inversor Monofásico Ponte Completa (Ponte H) com Carga RL", grupo: "Inversores de Onda Quadrada" },
        { id: "inversor_ponte_spwm_bipolar", nome: "Inversor Monofásico Ponte H com Modulação SPWM Bipolar (2 Níveis)", grupo: "Inversores com Modulação PWM/SPWM (Aula 8)" },
        { id: "inversor_ponte_spwm_unipolar", nome: "Inversor Monofásico Ponte H com Modulação SPWM Unipolar (3 Níveis)", grupo: "Inversores com Modulação PWM/SPWM (Aula 8)" }
      ],
      conversores_cc_cc: [
        { id: "buck_mcc", nome: "Conversor Buck em Condução Contínua (MCC) - Slide 29", grupo: "Conversor Buck — Abaixador (Aulas 9 e 10)" },
        { id: "buck_mcd", nome: "Conversor Buck em Condução Descontínua (MCD)", grupo: "Conversor Buck — Abaixador (Aulas 9 e 10)" },
        { id: "boost_mcc", nome: "Conversor Boost em Condução Contínua (MCC)", grupo: "Conversor Boost — Elevador (Aula 10)" },
        { id: "buck_boost_mcc", nome: "Conversor Buck-Boost em Condução Contínua (MCC)", grupo: "Conversor Buck-Boost — Abaixador/Elevador Inversor (Aula 11)" }
      ],
      conversores_cc_cc_isolados: [
        { id: "flyback_mcc", nome: "Conversor Flyback em Condução Contínua (MCC)", grupo: "Conversor Flyback (CC-CC Isolado)" }
      ]
    };

    // Biblioteca de esquemáticos em SVG vetorial de alta fidelidade
    const esquematicosSVG = {
      mono_meia_onda_r: `
        <svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Linhas de condutores -->
          <path d="M 70 45 L 180 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 235 45 L 370 45 L 370 70" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 140 L 370 165 L 70 165 L 70 135" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 70 85 L 70 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- Fonte CA v(t) -->
          <circle cx="70" cy="110" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 58 110 Q 64 98 70 110 T 82 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="25" y="115" fill="#f0f6fc" font-size="13" font-weight="bold">v(t)</text>

          <!-- Diodo D1 -->
          <polygon points="180,30 180,60 215,45" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="215" y1="30" x2="215" y2="60" stroke="#238636" stroke-width="3" />
          <path d="M 215 45 L 235 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="190" y="22" fill="#f0f6fc" font-size="14" font-weight="bold">D1</text>

          <!-- Seta de corrente i(t) -->
          <polygon points="295,35 303,38 295,41" fill="#f0883e" />
          <line x1="260" y1="38" x2="295" y2="38" stroke="#f0883e" stroke-width="2" />
          <text x="272" y="28" fill="#f0883e" font-size="12" font-weight="bold">i(t)</text>

          <!-- Resistor R -->
          <rect x="358" y="70" width="24" height="70" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="395" y="110" fill="#e3b341" font-size="14" font-weight="bold">R</text>

          <!-- Polaridade da Tensão vo(t) -->
          <text x="340" y="65" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="342" y="160" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="395" y="60" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_meia_onda_rl: `
        <svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
          <!-- Condutores -->
          <path d="M 70 40 L 180 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 235 40 L 370 40 L 370 55" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 110 L 370 125" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 185 L 370 200 L 70 200 L 70 145" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 70 95 L 70 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- Fonte CA v(t) -->
          <circle cx="70" cy="120" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 58 120 Q 64 108 70 120 T 82 120" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="25" y="125" fill="#f0f6fc" font-size="13" font-weight="bold">v(t)</text>

          <!-- Diodo D1 -->
          <polygon points="180,25 180,55 215,40" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="215" y1="25" x2="215" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 215 40 L 235 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="190" y="18" fill="#f0f6fc" font-size="14" font-weight="bold">D1</text>

          <!-- Seta i(t) -->
          <polygon points="295,30 303,33 295,36" fill="#f0883e" />
          <line x1="260" y1="33" x2="295" y2="33" stroke="#f0883e" stroke-width="2" />
          <text x="272" y="24" fill="#f0883e" font-size="12" font-weight="bold">i(t)</text>

          <!-- Indutor L (espiras) -->
          <path d="M 370 55 C 388 55 388 70 370 70 C 388 70 388 85 370 85 C 388 85 388 100 370 100 C 388 100 388 110 370 110" stroke="#f78166" stroke-width="2.5" fill="none" />
          <text x="395" y="85" fill="#f78166" font-size="14" font-weight="bold">L</text>
          <text x="335" y="70" fill="#f78166" font-size="10">+ vL -</text>

          <!-- Resistor R -->
          <rect x="358" y="125" width="24" height="60" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="395" y="160" fill="#e3b341" font-size="14" font-weight="bold">R</text>
          <text x="335" y="145" fill="#e3b341" font-size="10">+ vR -</text>

          <text x="338" y="50" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="340" y="195" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="405" y="48" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_meia_onda_rl_roda_livre: `
        <svg viewBox="0 0 490 240" xmlns="http://www.w3.org/2000/svg">
          <!-- Condutores -->
          <path d="M 60 40 L 160 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 210 40 L 270 40 L 400 40 L 400 55" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 400 110 L 400 125" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 400 185 L 400 200 L 270 200 L 60 200 L 60 145" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 60 95 L 60 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- Ramo do Diodo de Roda Livre D2 (apontando para cima) -->
          <path d="M 270 40 L 270 95" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <polygon points="255,125 285,125 270,95" fill="#da3633" stroke="#da3633" stroke-width="2" />
          <line x1="255" y1="95" x2="285" y2="95" stroke="#da3633" stroke-width="3" />
          <path d="M 270 125 L 270 200" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <circle cx="270" cy="40" r="4" fill="#58a6ff" />
          <circle cx="270" cy="200" r="4" fill="#58a6ff" />
          <text x="245" y="115" fill="#da3633" font-size="12" font-weight="bold" text-anchor="end">D2 (Roda Livre)</text>

          <!-- Fonte CA v(t) -->
          <circle cx="60" cy="120" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 48 120 Q 54 108 60 120 T 72 120" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="30" y="125" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="end">v(t)</text>

          <!-- Diodo D1 -->
          <polygon points="160,25 160,55 195,40" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="195" y1="25" x2="195" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 195 40 L 210 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="170" y="18" fill="#f0f6fc" font-size="14" font-weight="bold">D1</text>

          <!-- Indutor L e Resistor R -->
          <path d="M 400 55 C 418 55 418 70 400 70 C 418 70 418 85 400 85 C 418 85 418 100 400 100 C 418 100 418 110 400 110" stroke="#f78166" stroke-width="2.5" fill="none" />
          <text x="425" y="85" fill="#f78166" font-size="14" font-weight="bold">L</text>
          <rect x="388" y="125" width="24" height="60" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="425" y="160" fill="#e3b341" font-size="14" font-weight="bold">R</text>

          <text x="375" y="50" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="377" y="195" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="335" y="115" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_meia_onda_rle: `
        <svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg">
          <!-- Condutores -->
          <path d="M 70 35 L 180 35" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 235 35 L 370 35 L 370 50" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 95 L 370 108" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 155 L 370 170" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 195 L 370 210 L 70 210 L 70 145" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 70 95 L 70 35" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- Fonte CA v(t) -->
          <circle cx="70" cy="120" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 58 120 Q 64 108 70 120 T 82 120" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="25" y="125" fill="#f0f6fc" font-size="13" font-weight="bold">v(t)</text>

          <!-- Diodo D1 -->
          <polygon points="180,20 180,50 215,35" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="215" y1="20" x2="215" y2="50" stroke="#238636" stroke-width="3" />
          <path d="M 215 35 L 235 35" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="190" y="14" fill="#f0f6fc" font-size="14" font-weight="bold">D1</text>

          <!-- Indutor L -->
          <path d="M 370 50 C 388 50 388 65 370 65 C 388 65 388 80 370 80 C 388 80 388 95 370 95" stroke="#f78166" stroke-width="2.5" fill="none" />
          <text x="395" y="75" fill="#f78166" font-size="14" font-weight="bold">L</text>

          <!-- Resistor R -->
          <rect x="358" y="108" width="24" height="47" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="395" y="136" fill="#e3b341" font-size="14" font-weight="bold">R</text>

          <!-- Bateria/FEM E -->
          <line x1="352" y1="172" x2="388" y2="172" stroke="#2da44e" stroke-width="3" />
          <line x1="360" y1="187" x2="380" y2="187" stroke="#2da44e" stroke-width="3" />
          <line x1="370" y1="187" x2="370" y2="195" stroke="#58a6ff" stroke-width="2.5" />
          <text x="395" y="185" fill="#2da44e" font-size="14" font-weight="bold">E</text>
          <text x="393" y="170" fill="#2da44e" font-size="11">+</text>

          <text x="340" y="45" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="342" y="205" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="410" y="42" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_meia_onda_rc: `
        <svg viewBox="0 0 480 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Condutores -->
          <path d="M 60 45 L 170 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 220 45 L 290 45 L 390 45 L 390 75" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 290 45 L 290 85" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 290 115 L 290 170" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 390 145 L 390 170 L 290 170 L 60 170 L 60 135" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 60 85 L 60 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- Fonte CA v(t) -->
          <circle cx="60" cy="110" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 48 110 Q 54 98 60 110 T 72 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="30" y="115" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="end">v(t)</text>

          <!-- Diodo D1 -->
          <polygon points="170,30 170,60 205,45" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="205" y1="30" x2="205" y2="60" stroke="#238636" stroke-width="3" />
          <path d="M 205 45 L 220 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="180" y="22" fill="#f0f6fc" font-size="14" font-weight="bold">D1</text>

          <!-- Capacitor C (Placas) -->
          <circle cx="290" cy="45" r="4" fill="#58a6ff" />
          <circle cx="290" cy="170" r="4" fill="#58a6ff" />
          <line x1="272" y1="85" x2="308" y2="85" stroke="#388bfd" stroke-width="3" />
          <line x1="272" y1="115" x2="308" y2="115" stroke="#388bfd" stroke-width="3" />
          <text x="265" y="105" fill="#388bfd" font-size="13" font-weight="bold" text-anchor="end">C (Filtro)</text>
          <text x="295" y="77" fill="#388bfd" font-size="11">+</text>

          <!-- Resistor R -->
          <rect x="378" y="75" width="24" height="70" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="415" y="115" fill="#e3b341" font-size="14" font-weight="bold">R</text>

          <text x="415" y="60" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      tri_meia_onda_r: `
        <svg viewBox="0 0 520 270" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramento Vertical do Neutro (Comum das 3 fontes) -->
          <line x1="55" y1="35" x2="55" y2="215" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="55" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="55" cy="85" r="3.5" fill="#58a6ff" />
          <circle cx="55" cy="135" r="3.5" fill="#58a6ff" />
          <circle cx="55" cy="215" r="3.5" fill="#58a6ff" />
          <text x="40" y="220" fill="#8b949e" font-size="12" font-weight="bold">n</text>

          <!-- Ramo Fase A -->
          <line x1="55" y1="35" x2="85" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="105" cy="35" r="18" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 96 35 Q 100 26 105 35 T 114 35" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="105" y="66" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">va(t)</text>
          <line x1="123" y1="35" x2="195" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="195,23 195,47 220,35" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="220" y1="23" x2="220" y2="47" stroke="#238636" stroke-width="3" />
          <text x="207" y="62" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">D1</text>
          <line x1="220" y1="35" x2="285" y2="35" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Ramo Fase B -->
          <line x1="55" y1="85" x2="85" y2="85" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="105" cy="85" r="18" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 96 85 Q 100 76 105 85 T 114 85" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="105" y="116" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">vb(t)</text>
          <line x1="123" y1="85" x2="195" y2="85" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="195,73 195,97 220,85" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="220" y1="73" x2="220" y2="97" stroke="#238636" stroke-width="3" />
          <text x="207" y="112" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">D2</text>
          <line x1="220" y1="85" x2="285" y2="85" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Ramo Fase C -->
          <line x1="55" y1="135" x2="85" y2="135" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="105" cy="135" r="18" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 96 135 Q 100 126 105 135 T 114 135" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="105" y="166" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">vc(t)</text>
          <line x1="123" y1="135" x2="195" y2="135" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="195,123 195,147 220,135" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="220" y1="123" x2="220" y2="147" stroke="#238636" stroke-width="3" />
          <text x="207" y="162" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">D3</text>
          <line x1="220" y1="135" x2="285" y2="135" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Barramento Vertical dos Catodos Comuns -->
          <line x1="285" y1="35" x2="285" y2="160" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="285" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="285" cy="85" r="3.5" fill="#58a6ff" />
          <circle cx="285" cy="135" r="3.5" fill="#58a6ff" />

          <!-- Carga R: Resistor Zigue-Zague Didatico (Modelo do Professor) -->
          <text x="270" y="166" fill="#58a6ff" font-size="13" font-weight="bold">+</text>
          <line x1="285" y1="160" x2="285" y2="168" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 285 168 L 285 171 L 293 175 L 277 181 L 293 187 L 277 193 L 293 199 L 277 205 L 285 209 L 285 215" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <text x="264" y="195" fill="#e3b341" font-size="14" font-weight="bold" text-anchor="middle">R</text>
          <text x="306" y="193" fill="#58a6ff" font-size="12" font-weight="bold">vR</text>
          <text x="272" y="219" fill="#58a6ff" font-size="15" font-weight="bold">-</text>

          <!-- Retorno ao Neutro pela Linha Inferior -->
          <line x1="285" y1="215" x2="55" y2="215" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Caixa Didatica com as Equacoes de Fase -->
          <rect x="345" y="35" width="160" height="110" fill="#161b22" stroke="#30363d" stroke-width="1.5" rx="6" />
          <text x="355" y="58" fill="#8b949e" font-size="11" font-weight="bold">Tensões do Sistema:</text>
          <text x="355" y="82" fill="#79c0ff" font-size="11" font-weight="bold">va(t) = Vp·sen(ωt)</text>
          <text x="355" y="106" fill="#f0883e" font-size="11" font-weight="bold">vb(t) = Vp·sen(ωt - 120°)</text>
          <text x="355" y="130" fill="#d2a8ff" font-size="11" font-weight="bold">vc(t) = Vp·sen(ωt + 120°)</text>
        </svg>
      `,

      tri_ponte_completa_r: `
        <svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramento Neutro (n) e Conexoes das Fontes a Esquerda -->
          <circle cx="34" cy="125" r="3.5" fill="#58a6ff" />
          <text x="20" y="129" fill="#8b949e" font-size="12" font-weight="bold">n</text>
          <line x1="34" y1="125" x2="50" y2="125" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="85" x2="50" y2="165" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="85" x2="70" y2="85" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="125" x2="70" y2="125" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="165" x2="70" y2="165" stroke="#58a6ff" stroke-width="2" />

          <!-- Fontes Trifasicas va(t), vb(t), vc(t) -->
          <!-- Fonte va(t) -->
          <circle cx="86" cy="85" r="16" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 78 85 Q 82 77 86 85 T 94 85" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="86" y="62" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">va(t)</text>

          <!-- Fonte vb(t) -->
          <circle cx="86" cy="125" r="16" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 78 125 Q 82 117 86 125 T 94 125" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="86" y="102" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">vb(t)</text>

          <!-- Fonte vc(t) -->
          <circle cx="86" cy="165" r="16" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 78 165 Q 82 157 86 165 T 94 165" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="86" y="142" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">vc(t)</text>

          <!-- Linhas Horizontais Paralelas das Fases a, b, c -->
          <!-- Linha Fase a ate Braco 1 (X=190) -->
          <line x1="102" y1="85" x2="190" y2="85" stroke="#58a6ff" stroke-width="2" />
          <circle cx="190" cy="85" r="3.5" fill="#58a6ff" />
          <text x="198" y="82" fill="#58a6ff" font-size="11" font-weight="bold">a</text>

          <!-- Linha Fase b ate Braco 2 (X=270) -->
          <line x1="102" y1="125" x2="270" y2="125" stroke="#58a6ff" stroke-width="2" />
          <circle cx="270" cy="125" r="3.5" fill="#58a6ff" />
          <text x="278" y="122" fill="#58a6ff" font-size="11" font-weight="bold">b</text>

          <!-- Linha Fase c ate Braco 3 (X=350) -->
          <line x1="102" y1="165" x2="350" y2="165" stroke="#58a6ff" stroke-width="2" />
          <circle cx="350" cy="165" r="3.5" fill="#58a6ff" />
          <text x="358" y="162" fill="#58a6ff" font-size="11" font-weight="bold">c</text>

          <!-- Barramentos CC (+) Superior (Y=25) e (-) Inferior (Y=225) -->
          <line x1="190" y1="25" x2="445" y2="25" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="190" y1="225" x2="445" y2="225" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Braco 1 (X=190, Fase a): D1 (topo) e D2 (base) -->
          <circle cx="190" cy="25" r="3.5" fill="#58a6ff" />
          <line x1="190" y1="25" x2="190" y2="42" stroke="#58a6ff" stroke-width="2" />
          <polygon points="180,62 200,62 190,42" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="180" y1="42" x2="200" y2="42" stroke="#238636" stroke-width="2.5" />
          <text x="206" y="56" fill="#f0f6fc" font-size="11" font-weight="bold">D1</text>
          <line x1="190" y1="62" x2="190" y2="188" stroke="#58a6ff" stroke-width="2" />
          <polygon points="180,208 200,208 190,188" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="180" y1="188" x2="200" y2="188" stroke="#238636" stroke-width="2.5" />
          <text x="206" y="202" fill="#f0f6fc" font-size="11" font-weight="bold">D2</text>
          <line x1="190" y1="208" x2="190" y2="225" stroke="#58a6ff" stroke-width="2" />
          <circle cx="190" cy="225" r="3.5" fill="#58a6ff" />

          <!-- Braco 2 (X=270, Fase b): D3 (topo) e D4 (base) -->
          <circle cx="270" cy="25" r="3.5" fill="#58a6ff" />
          <line x1="270" y1="25" x2="270" y2="42" stroke="#58a6ff" stroke-width="2" />
          <polygon points="260,62 280,62 270,42" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="260" y1="42" x2="280" y2="42" stroke="#238636" stroke-width="2.5" />
          <text x="286" y="56" fill="#f0f6fc" font-size="11" font-weight="bold">D3</text>
          <line x1="270" y1="62" x2="270" y2="188" stroke="#58a6ff" stroke-width="2" />
          <polygon points="260,208 280,208 270,188" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="260" y1="188" x2="280" y2="188" stroke="#238636" stroke-width="2.5" />
          <text x="286" y="202" fill="#f0f6fc" font-size="11" font-weight="bold">D4</text>
          <line x1="270" y1="208" x2="270" y2="225" stroke="#58a6ff" stroke-width="2" />
          <circle cx="270" cy="225" r="3.5" fill="#58a6ff" />

          <!-- Braco 3 (X=350, Fase c): D5 (topo) e D6 (base) -->
          <circle cx="350" cy="25" r="3.5" fill="#58a6ff" />
          <line x1="350" y1="25" x2="350" y2="42" stroke="#58a6ff" stroke-width="2" />
          <polygon points="340,62 360,62 350,42" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="340" y1="42" x2="360" y2="42" stroke="#238636" stroke-width="2.5" />
          <text x="366" y="56" fill="#f0f6fc" font-size="11" font-weight="bold">D5</text>
          <line x1="350" y1="62" x2="350" y2="188" stroke="#58a6ff" stroke-width="2" />
          <polygon points="340,208 360,208 350,188" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="340" y1="188" x2="360" y2="188" stroke="#238636" stroke-width="2.5" />
          <text x="366" y="202" fill="#f0f6fc" font-size="11" font-weight="bold">D6</text>
          <line x1="350" y1="208" x2="350" y2="225" stroke="#58a6ff" stroke-width="2" />
          <circle cx="350" cy="225" r="3.5" fill="#58a6ff" />

          <!-- Carga R: Resistor Zigue-Zague Didatico -->
          <line x1="445" y1="25" x2="445" y2="75" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 445 75 L 445 80 L 455 86 L 435 95 L 455 104 L 435 113 L 455 122 L 435 131 L 455 140 L 435 149 L 445 155 L 445 175" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="445" y1="175" x2="445" y2="225" stroke="#58a6ff" stroke-width="2.5" />
          <text x="466" y="129" fill="#e3b341" font-size="14" font-weight="bold">R</text>

          <!-- Polaridade e Rotulos Didaticos -->
          <text x="425" y="55" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="427" y="205" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
          <text x="485" y="129" fill="#58a6ff" font-size="12" font-weight="bold">vo(t)</text>
          <line x1="375" y1="16" x2="415" y2="16" stroke="#f0883e" stroke-width="2" />
          <polygon points="415,13 423,16 415,19" fill="#f0883e" />
          <text x="395" y="10" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">io(t)</text>
        </svg>
      `,

      mono_onda_completa_ponte_r: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos CC Superior (+) e Inferior (-) -->
          <line x1="85" y1="35" x2="350" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="185" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Braco Esquerdo (X = 85): D1 e D2 (apontam para CIMA) -->
          <line x1="85" y1="35" x2="85" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,80 97,80 85,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="55" x2="97" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="80" x2="85" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D1</text>

          <line x1="85" y1="110" x2="85" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,165 97,165 85,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="140" x2="97" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="165" x2="85" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D2</text>

          <!-- Braco Direito (X = 205): D3 e D4 (apontam para CIMA) -->
          <line x1="205" y1="35" x2="205" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,80 217,80 205,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="55" x2="217" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="80" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D3</text>

          <line x1="205" y1="110" x2="205" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,165 217,165 205,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="140" x2="217" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="165" x2="205" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D4</text>

          <!-- Fonte CA v(t) Centralizada na Ponte H -->
          <circle cx="145" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 135 110 Q 140 100 145 110 T 155 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="145" y="145" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">v(t)</text>
          <line x1="85" y1="110" x2="127" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="163" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Nos de Conexao -->
          <circle cx="85" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="185" r="3.5" fill="#58a6ff" />

          <!-- Seta de Corrente io(t) -->
          <line x1="260" y1="26" x2="295" y2="26" stroke="#f0883e" stroke-width="2" />
          <polygon points="295,23 303,26 295,29" fill="#f0883e" />
          <text x="278" y="18" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="middle">io(t)</text>

          <!-- Carga Resistiva R (X = 350) -->
          <line x1="350" y1="35" x2="350" y2="65" stroke="#58a6ff" stroke-width="2.5" />
          <rect x="338" y="65" width="24" height="90" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <line x1="350" y1="155" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="375" y="115" fill="#e3b341" font-size="15" font-weight="bold">R</text>

          <!-- Polaridade vo(t) -->
          <text x="415" y="65" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="425" y="115" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="416" y="165" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
        </svg>
      `,

      mono_onda_completa_tap_r: `
        <svg viewBox="0 0 420 225" xmlns="http://www.w3.org/2000/svg">
          <!-- Fonte CA Primario v(t) -->
          <circle cx="65" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 56 110 Q 60.5 101 65 110 T 74 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="32" y="115" fill="#f0f6fc" font-size="14" font-weight="bold" font-style="italic" text-anchor="middle">v(t)</text>
          <path d="M 65 92 L 65 55 L 115 55" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 65 128 L 65 165 L 115 165" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- Enrolamento Primario (5 espiras) -->
          <path d="M 115 55 C 130 55 130 77 115 77 C 130 77 130 99 115 99 C 130 99 130 121 115 121 C 130 121 130 143 115 143 C 130 143 130 165 115 165" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- Nucleo de Ferro Magnetico T1 -->
          <line x1="138" y1="45" x2="138" y2="175" stroke="#8b949e" stroke-width="2" />
          <line x1="144" y1="45" x2="144" y2="175" stroke="#8b949e" stroke-width="2" />
          <text x="141" y="196" fill="#8b949e" font-size="13" font-weight="bold" font-style="italic" text-anchor="middle">T₁</text>

          <!-- Enrolamento Secundario (Superior e Inferior) -->
          <path d="M 167 55 C 152 55 152 73 167 73 C 152 73 152 91 167 91 C 152 91 152 110 167 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 167 110 C 152 110 152 129 167 129 C 152 129 152 147 167 147 C 152 147 152 165 167 165" stroke="#58a6ff" stroke-width="2.5" fill="none" />

          <!-- No do Ponto Medio (Tap Central) -->
          <circle cx="167" cy="110" r="3.5" fill="#58a6ff" />

          <!-- Ramo Superior: Diodo D1 -->
          <path d="M 167 55 L 167 35 L 230 35" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <polygon points="230,23 230,47 255,35" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="255" y1="23" x2="255" y2="47" stroke="#238636" stroke-width="3" />
          <text x="242" y="17" fill="#f0f6fc" font-size="13" font-weight="bold" font-style="italic" text-anchor="middle">D₁</text>
          <text x="216" y="27" fill="#8b949e" font-size="12" font-weight="bold">+</text>
          <text x="268" y="27" fill="#8b949e" font-size="14" font-weight="bold">-</text>
          <line x1="255" y1="35" x2="330" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="330" y1="35" x2="330" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Ramo Inferior: Diodo D2 -->
          <path d="M 167 165 L 167 185 L 230 185" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <polygon points="230,173 230,197 255,185" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="255" y1="173" x2="255" y2="197" stroke="#238636" stroke-width="3" />
          <text x="242" y="214" fill="#f0f6fc" font-size="13" font-weight="bold" font-style="italic" text-anchor="middle">D₂</text>
          <text x="216" y="197" fill="#8b949e" font-size="12" font-weight="bold">+</text>
          <text x="268" y="197" fill="#8b949e" font-size="14" font-weight="bold">-</text>
          <line x1="255" y1="185" x2="330" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="330" y1="185" x2="330" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Ramo Central: Carga R conectada ao Ponto Medio -->
          <line x1="167" y1="110" x2="220" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <!-- Resistor R horizontal (zigzag didatico) -->
          <path d="M 220 110 L 225 110 L 230 102 L 238 118 L 246 102 L 254 118 L 262 102 L 270 118 L 274 110 L 280 110" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <text x="250" y="136" fill="#e3b341" font-size="15" font-weight="bold" font-style="italic" text-anchor="middle">R</text>
          <line x1="280" y1="110" x2="330" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- No de Conexao no Barramento Direito -->
          <circle cx="330" cy="110" r="3.5" fill="#58a6ff" />

          <!-- Indicacao de Tensao e Corrente de Saida -->
          <text x="250" y="93" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="210" y="103" fill="#58a6ff" font-size="13" font-weight="bold">-</text>
          <text x="288" y="103" fill="#58a6ff" font-size="13" font-weight="bold">+</text>
          <line x1="320" y1="100" x2="300" y2="100" stroke="#f0883e" stroke-width="2" />
          <polygon points="300,97 293,100 300,103" fill="#f0883e" />
          <text x="310" y="90" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">io(t)</text>
        </svg>
      `,

      mono_onda_completa_ponte_rl: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos CC Superior (+) e Inferior (-) -->
          <line x1="85" y1="35" x2="350" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="185" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Braco Esquerdo (X = 85): D1 (superior) e D2 (inferior) -->
          <!-- D1: anodo Y=80, catodo Y=55 (aponta para CIMA) -->
          <line x1="85" y1="35" x2="85" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,80 97,80 85,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="55" x2="97" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="80" x2="85" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D1</text>

          <!-- D2: anodo Y=165, catodo Y=140 (aponta para CIMA) -->
          <line x1="85" y1="110" x2="85" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,165 97,165 85,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="140" x2="97" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="165" x2="85" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D2</text>

          <!-- Braco Direito (X = 205): D3 (superior) e D4 (inferior) -->
          <!-- D3: anodo Y=80, catodo Y=55 (aponta para CIMA) -->
          <line x1="205" y1="35" x2="205" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,80 217,80 205,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="55" x2="217" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="80" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D3</text>

          <!-- D4: anodo Y=165, catodo Y=140 (aponta para CIMA) -->
          <line x1="205" y1="110" x2="205" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,165 217,165 205,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="140" x2="217" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="165" x2="205" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D4</text>

          <!-- Fonte CA v(t) Centralizada na Ponte H -->
          <circle cx="145" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 135 110 Q 140 100 145 110 T 155 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="145" y="145" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">v(t)</text>
          <line x1="85" y1="110" x2="127" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="163" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Nos de Conexao -->
          <circle cx="85" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="185" r="3.5" fill="#58a6ff" />

          <!-- Seta de Corrente io(t) -->
          <line x1="260" y1="26" x2="295" y2="26" stroke="#f0883e" stroke-width="2" />
          <polygon points="295,23 303,26 295,29" fill="#f0883e" />
          <text x="278" y="18" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="middle">io(t)</text>

          <!-- Carga RL Serie (X = 350) -->
          <!-- Indutor L com 4 espiras -->
          <line x1="350" y1="35" x2="350" y2="48" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 350 48 C 368 48 368 61 350 61 C 368 61 368 74 350 74 C 368 74 368 87 350 87 C 368 87 368 100 350 100" stroke="#388bfd" stroke-width="2.5" fill="none" />
          <text x="330" y="75" fill="#388bfd" font-size="14" font-weight="bold" text-anchor="middle">L</text>
          
          <!-- Tensao vL a direita de L com polaridades + e - -->
          <text x="375" y="55" fill="#f0f6fc" font-size="11" font-weight="bold">+</text>
          <text x="388" y="76" fill="#388bfd" font-size="13" font-weight="bold">vL</text>
          <text x="376" y="96" fill="#f0f6fc" font-size="13" font-weight="bold">-</text>

          <!-- Condutor intermediario entre L e R -->
          <line x1="350" y1="100" x2="350" y2="115" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Resistor R -->
          <rect x="338" y="115" width="24" height="52" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="325" y="145" fill="#e3b341" font-size="14" font-weight="bold" text-anchor="middle">R</text>

          <!-- Tensao vR a direita de R com polaridades + e - -->
          <text x="375" y="125" fill="#f0f6fc" font-size="11" font-weight="bold">+</text>
          <text x="388" y="145" fill="#e3b341" font-size="13" font-weight="bold">vR</text>
          <text x="376" y="165" fill="#f0f6fc" font-size="13" font-weight="bold">-</text>

          <!-- Retorno para o barramento inferior -->
          <line x1="350" y1="167" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Polaridade Total vo(t) da Saida -->
          <text x="420" y="45" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="430" y="115" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="421" y="180" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
        </svg>
      `,

      mono_onda_completa_ponte_re: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos CC Superior (+) e Inferior (-) -->
          <line x1="85" y1="35" x2="350" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="185" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Braco Esquerdo (X = 85): D1 e D2 -->
          <line x1="85" y1="35" x2="85" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,80 97,80 85,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="55" x2="97" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="80" x2="85" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D1</text>

          <line x1="85" y1="110" x2="85" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,165 97,165 85,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="140" x2="97" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="165" x2="85" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D2</text>

          <!-- Braco Direito (X = 205): D3 e D4 -->
          <line x1="205" y1="35" x2="205" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,80 217,80 205,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="55" x2="217" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="80" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D3</text>

          <line x1="205" y1="110" x2="205" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,165 217,165 205,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="140" x2="217" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="165" x2="205" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D4</text>

          <!-- Fonte CA v(t) Centralizada na Ponte H -->
          <circle cx="145" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 135 110 Q 140 100 145 110 T 155 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="145" y="145" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">v(t)</text>
          <line x1="85" y1="110" x2="127" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="163" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Nos de Conexao -->
          <circle cx="85" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="185" r="3.5" fill="#58a6ff" />

          <!-- Seta de Corrente io(t) -->
          <line x1="260" y1="26" x2="295" y2="26" stroke="#f0883e" stroke-width="2" />
          <polygon points="295,23 303,26 295,29" fill="#f0883e" />
          <text x="278" y="18" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="middle">io(t)</text>

          <!-- Carga RE Serie: R + Bateria E (X = 350) -->
          <line x1="350" y1="35" x2="350" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <rect x="338" y="55" width="24" height="58" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="375" y="88" fill="#e3b341" font-size="14" font-weight="bold">R</text>

          <line x1="350" y1="113" x2="350" y2="135" stroke="#58a6ff" stroke-width="2.5" />
          <!-- Bateria E -->
          <line x1="333" y1="135" x2="367" y2="135" stroke="#2da44e" stroke-width="3.5" />
          <line x1="340" y1="147" x2="360" y2="147" stroke="#2da44e" stroke-width="3.5" />
          <text x="378" y="145" fill="#2da44e" font-size="14" font-weight="bold">E</text>
          <text x="376" y="133" fill="#2da44e" font-size="11">+</text>

          <line x1="350" y1="147" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Polaridade vo(t) -->
          <text x="415" y="50" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="425" y="115" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="416" y="180" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
        </svg>
      `,

      mono_onda_completa_ponte_rle: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos CC Superior (+) e Inferior (-) -->
          <line x1="85" y1="35" x2="350" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="185" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Braco Esquerdo (X = 85): D1 e D2 -->
          <line x1="85" y1="35" x2="85" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,80 97,80 85,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="55" x2="97" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="80" x2="85" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D1</text>

          <line x1="85" y1="110" x2="85" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,165 97,165 85,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="140" x2="97" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="85" y1="165" x2="85" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="58" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D2</text>

          <!-- Braco Direito (X = 205): D3 e D4 -->
          <line x1="205" y1="35" x2="205" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,80 217,80 205,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="55" x2="217" y2="55" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="80" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="72" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D3</text>

          <line x1="205" y1="110" x2="205" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,165 217,165 205,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="140" x2="217" y2="140" stroke="#238636" stroke-width="3" />
          <line x1="205" y1="165" x2="205" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="157" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">D4</text>

          <!-- Fonte CA v(t) Centralizada na Ponte H -->
          <circle cx="145" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 135 110 Q 140 100 145 110 T 155 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="145" y="145" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">v(t)</text>
          <line x1="85" y1="110" x2="127" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="163" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Nos de Conexao -->
          <circle cx="85" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="185" r="3.5" fill="#58a6ff" />

          <!-- Seta de Corrente io(t) -->
          <line x1="260" y1="26" x2="295" y2="26" stroke="#f0883e" stroke-width="2" />
          <polygon points="295,23 303,26 295,29" fill="#f0883e" />
          <text x="278" y="18" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="middle">io(t)</text>

          <!-- Carga RLE Serie: L + R + E (X = 350) -->
          <!-- Indutor L -->
          <line x1="350" y1="35" x2="350" y2="45" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 350 45 C 368 45 368 57 350 57 C 368 57 368 69 350 69 C 368 69 368 81 350 81 C 368 81 368 93 350 93" stroke="#388bfd" stroke-width="2.5" fill="none" />
          <text x="375" y="72" fill="#388bfd" font-size="13" font-weight="bold">L</text>

          <!-- Resistor R -->
          <line x1="350" y1="93" x2="350" y2="105" stroke="#58a6ff" stroke-width="2.5" />
          <rect x="338" y="105" width="24" height="40" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="375" y="128" fill="#e3b341" font-size="13" font-weight="bold">R</text>

          <!-- Bateria E -->
          <line x1="350" y1="145" x2="350" y2="155" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="333" y1="155" x2="367" y2="155" stroke="#2da44e" stroke-width="3.5" />
          <line x1="340" y1="165" x2="360" y2="165" stroke="#2da44e" stroke-width="3.5" />
          <text x="378" y="163" fill="#2da44e" font-size="13" font-weight="bold">E</text>
          <text x="376" y="153" fill="#2da44e" font-size="11">+</text>

          <line x1="350" y1="165" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Polaridade vo(t) -->
          <text x="415" y="45" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="425" y="115" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="416" y="180" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
        </svg>
      `,

      mono_meia_onda_controlado_r: `
        <svg viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg">
          <path d="M 70 45 L 180 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 235 45 L 370 45 L 370 70" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 140 L 370 165 L 70 165 L 70 135" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 70 85 L 70 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <circle cx="70" cy="110" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 58 110 Q 64 98 70 110 T 82 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="25" y="115" fill="#f0f6fc" font-size="13" font-weight="bold">v(t)</text>
          <polygon points="180,30 180,60 215,45" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="215" y1="30" x2="215" y2="60" stroke="#238636" stroke-width="3" />
          <path d="M 205 52 L 195 68" stroke="#f0883e" stroke-width="2" fill="none" />
          <text x="188" y="76" fill="#f0883e" font-size="11" font-weight="bold">G</text>
          <path d="M 215 45 L 235 45" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="195" y="22" fill="#f0f6fc" font-size="14" font-weight="bold">T1</text>
          <polygon points="295,35 303,38 295,41" fill="#f0883e" />
          <line x1="260" y1="38" x2="295" y2="38" stroke="#f0883e" stroke-width="2" />
          <text x="272" y="28" fill="#f0883e" font-size="12" font-weight="bold">i(t)</text>
          <rect x="358" y="70" width="24" height="70" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="395" y="110" fill="#e3b341" font-size="14" font-weight="bold">R</text>
          <text x="340" y="65" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="342" y="160" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="395" y="60" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_meia_onda_controlado_rl: `
        <svg viewBox="0 0 460 240" xmlns="http://www.w3.org/2000/svg">
          <path d="M 70 40 L 180 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 235 40 L 370 40 L 370 55" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 110 L 370 125" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 185 L 370 200 L 70 200 L 70 145" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 70 95 L 70 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <circle cx="70" cy="120" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 58 120 Q 64 108 70 120 T 82 120" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="25" y="125" fill="#f0f6fc" font-size="13" font-weight="bold">v(t)</text>
          <polygon points="180,25 180,55 215,40" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="215" y1="25" x2="215" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 205 47 L 195 63" stroke="#f0883e" stroke-width="2" fill="none" />
          <text x="188" y="72" fill="#f0883e" font-size="11" font-weight="bold">G</text>
          <path d="M 215 40 L 235 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="195" y="18" fill="#f0f6fc" font-size="14" font-weight="bold">T1</text>
          <path d="M 370 55 C 388 55 388 70 370 70 C 388 70 388 85 370 85 C 388 85 388 100 370 100 C 388 100 388 110 370 110" stroke="#f78166" stroke-width="2.5" fill="none" />
          <text x="395" y="85" fill="#f78166" font-size="14" font-weight="bold">L</text>
          <rect x="358" y="125" width="24" height="60" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="395" y="160" fill="#e3b341" font-size="14" font-weight="bold">R</text>
          <text x="338" y="50" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="340" y="195" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="405" y="48" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_meia_onda_controlado_rl_roda_livre: `
        <svg viewBox="0 0 490 240" xmlns="http://www.w3.org/2000/svg">
          <path d="M 60 40 L 160 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 210 40 L 270 40 L 400 40 L 400 55" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 400 110 L 400 125" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 400 185 L 400 200 L 270 200 L 60 200 L 60 145" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 60 95 L 60 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <circle cx="60" cy="120" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 48 120 Q 54 108 60 120 T 72 120" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="30" y="125" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="end">v(t)</text>
          <polygon points="160,25 160,55 195,40" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="195" y1="25" x2="195" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 185 47 L 175 63" stroke="#f0883e" stroke-width="2" fill="none" />
          <text x="168" y="72" fill="#f0883e" font-size="11" font-weight="bold">G</text>
          <path d="M 195 40 L 210 40" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="175" y="18" fill="#f0f6fc" font-size="14" font-weight="bold">T1</text>
          <path d="M 270 40 L 270 95" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <polygon points="255,125 285,125 270,95" fill="#da3633" stroke="#da3633" stroke-width="2" />
          <line x1="255" y1="95" x2="285" y2="95" stroke="#da3633" stroke-width="3" />
          <path d="M 270 125 L 270 200" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <circle cx="270" cy="40" r="4" fill="#58a6ff" />
          <circle cx="270" cy="200" r="4" fill="#58a6ff" />
          <text x="245" y="115" fill="#da3633" font-size="12" font-weight="bold" text-anchor="end">D (Roda Livre)</text>
          <path d="M 400 55 C 418 55 418 70 400 70 C 418 70 418 85 400 85 C 418 85 418 100 400 100 C 418 100 418 110 400 110" stroke="#f78166" stroke-width="2.5" fill="none" />
          <text x="425" y="85" fill="#f78166" font-size="14" font-weight="bold">L</text>
          <rect x="388" y="125" width="24" height="60" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="425" y="160" fill="#e3b341" font-size="14" font-weight="bold">R</text>
          <text x="375" y="50" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="377" y="195" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="335" y="115" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_meia_onda_controlado_rle: `
        <svg viewBox="0 0 460 250" xmlns="http://www.w3.org/2000/svg">
          <path d="M 70 35 L 180 35" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 235 35 L 370 35 L 370 50" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 95 L 370 108" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 155 L 370 170" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 370 195 L 370 210 L 70 210 L 70 145" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <path d="M 70 95 L 70 35" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <circle cx="70" cy="120" r="24" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 58 120 Q 64 108 70 120 T 82 120" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="25" y="125" fill="#f0f6fc" font-size="13" font-weight="bold">v(t)</text>
          <polygon points="180,20 180,50 215,35" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="215" y1="20" x2="215" y2="50" stroke="#238636" stroke-width="3" />
          <path d="M 205 42 L 195 58" stroke="#f0883e" stroke-width="2" fill="none" />
          <text x="188" y="67" fill="#f0883e" font-size="11" font-weight="bold">G</text>
          <path d="M 215 35 L 235 35" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="195" y="14" fill="#f0f6fc" font-size="14" font-weight="bold">T1</text>
          <path d="M 370 50 C 388 50 388 65 370 65 C 388 65 388 80 370 80 C 388 80 388 95 370 95" stroke="#f78166" stroke-width="2.5" fill="none" />
          <text x="395" y="75" fill="#f78166" font-size="14" font-weight="bold">L</text>
          <rect x="358" y="108" width="24" height="47" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="395" y="136" fill="#e3b341" font-size="14" font-weight="bold">R</text>
          <line x1="352" y1="172" x2="388" y2="172" stroke="#2da44e" stroke-width="3" />
          <line x1="360" y1="187" x2="380" y2="187" stroke="#2da44e" stroke-width="3" />
          <line x1="370" y1="187" x2="370" y2="195" stroke="#58a6ff" stroke-width="2.5" />
          <text x="395" y="185" fill="#2da44e" font-size="14" font-weight="bold">E</text>
          <text x="393" y="170" fill="#2da44e" font-size="11">+</text>
          <text x="340" y="45" fill="#f0f6fc" font-size="14" font-weight="bold">+</text>
          <text x="342" y="205" fill="#f0f6fc" font-size="16" font-weight="bold">-</text>
          <text x="410" y="42" fill="#58a6ff" font-size="13" font-weight="bold">vo(t)</text>
        </svg>
      `,

      mono_onda_completa_controlado_r: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <line x1="85" y1="35" x2="350" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="185" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="35" x2="85" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,80 97,80 85,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="55" x2="97" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 75 62 L 65 67" stroke="#f0883e" stroke-width="1.8" />
          <line x1="85" y1="80" x2="85" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="56" y="58" fill="#f0f6fc" font-size="12" font-weight="bold">T1</text>
          <line x1="85" y1="110" x2="85" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,165 97,165 85,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="140" x2="97" y2="140" stroke="#238636" stroke-width="3" />
          <path d="M 75 147 L 65 152" stroke="#f0883e" stroke-width="1.8" />
          <line x1="85" y1="165" x2="85" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="56" y="143" fill="#f0f6fc" font-size="12" font-weight="bold">T2</text>
          <line x1="205" y1="35" x2="205" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,80 217,80 205,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="55" x2="217" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 215 62 L 225 67" stroke="#f0883e" stroke-width="1.8" />
          <line x1="205" y1="80" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="58" fill="#f0f6fc" font-size="12" font-weight="bold">T3</text>
          <line x1="205" y1="110" x2="205" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,165 217,165 205,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="140" x2="217" y2="140" stroke="#238636" stroke-width="3" />
          <path d="M 215 147 L 225 152" stroke="#f0883e" stroke-width="1.8" />
          <line x1="205" y1="165" x2="205" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="143" fill="#f0f6fc" font-size="12" font-weight="bold">T4</text>
          <circle cx="145" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 135 110 Q 140 100 145 110 T 155 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="145" y="145" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">v(t)</text>
          <line x1="85" y1="110" x2="127" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="163" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="85" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="185" r="3.5" fill="#58a6ff" />
          <line x1="260" y1="26" x2="295" y2="26" stroke="#f0883e" stroke-width="2" />
          <polygon points="295,23 303,26 295,29" fill="#f0883e" />
          <text x="278" y="18" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="middle">io(t)</text>
          <line x1="350" y1="35" x2="350" y2="65" stroke="#58a6ff" stroke-width="2.5" />
          <rect x="338" y="65" width="24" height="90" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <line x1="350" y1="155" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="375" y="115" fill="#e3b341" font-size="15" font-weight="bold">R</text>
          <text x="415" y="65" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="425" y="115" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="416" y="165" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
        </svg>
      `,

      mono_onda_completa_controlado_rl: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <line x1="85" y1="35" x2="350" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="185" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="35" x2="85" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,80 97,80 85,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="55" x2="97" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 75 62 L 65 67" stroke="#f0883e" stroke-width="1.8" />
          <line x1="85" y1="80" x2="85" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="56" y="58" fill="#f0f6fc" font-size="12" font-weight="bold">T1</text>
          <line x1="85" y1="110" x2="85" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,165 97,165 85,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="140" x2="97" y2="140" stroke="#238636" stroke-width="3" />
          <path d="M 75 147 L 65 152" stroke="#f0883e" stroke-width="1.8" />
          <line x1="85" y1="165" x2="85" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="56" y="143" fill="#f0f6fc" font-size="12" font-weight="bold">T2</text>
          <line x1="205" y1="35" x2="205" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,80 217,80 205,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="55" x2="217" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 215 62 L 225 67" stroke="#f0883e" stroke-width="1.8" />
          <line x1="205" y1="80" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="58" fill="#f0f6fc" font-size="12" font-weight="bold">T3</text>
          <line x1="205" y1="110" x2="205" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,165 217,165 205,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="140" x2="217" y2="140" stroke="#238636" stroke-width="3" />
          <path d="M 215 147 L 225 152" stroke="#f0883e" stroke-width="1.8" />
          <line x1="205" y1="165" x2="205" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="143" fill="#f0f6fc" font-size="12" font-weight="bold">T4</text>
          <circle cx="145" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 135 110 Q 140 100 145 110 T 155 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="145" y="145" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">v(t)</text>
          <line x1="85" y1="110" x2="127" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="163" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="85" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="185" r="3.5" fill="#58a6ff" />
          <line x1="260" y1="26" x2="295" y2="26" stroke="#f0883e" stroke-width="2" />
          <polygon points="295,23 303,26 295,29" fill="#f0883e" />
          <text x="278" y="18" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="middle">io(t)</text>
          <!-- Carga RL -->
          <line x1="350" y1="35" x2="350" y2="48" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 350 48 C 368 48 368 61 350 61 C 368 61 368 74 350 74 C 368 74 368 87 350 87 C 368 87 368 100 350 100" stroke="#388bfd" stroke-width="2.5" fill="none" />
          <text x="330" y="75" fill="#388bfd" font-size="14" font-weight="bold" text-anchor="middle">L</text>
          <line x1="350" y1="100" x2="350" y2="115" stroke="#58a6ff" stroke-width="2.5" />
          <rect x="338" y="115" width="24" height="52" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="325" y="145" fill="#e3b341" font-size="14" font-weight="bold" text-anchor="middle">R</text>
          <line x1="350" y1="167" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="420" y="45" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="430" y="115" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="421" y="180" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
        </svg>
      `,

      mono_onda_completa_controlado_rle: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <line x1="85" y1="35" x2="350" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="185" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="85" y1="35" x2="85" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,80 97,80 85,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="55" x2="97" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 75 62 L 65 67" stroke="#f0883e" stroke-width="1.8" />
          <line x1="85" y1="80" x2="85" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="56" y="58" fill="#f0f6fc" font-size="12" font-weight="bold">T1</text>
          <line x1="85" y1="110" x2="85" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="73,165 97,165 85,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="73" y1="140" x2="97" y2="140" stroke="#238636" stroke-width="3" />
          <path d="M 75 147 L 65 152" stroke="#f0883e" stroke-width="1.8" />
          <line x1="85" y1="165" x2="85" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="56" y="143" fill="#f0f6fc" font-size="12" font-weight="bold">T2</text>
          <line x1="205" y1="35" x2="205" y2="55" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,80 217,80 205,55" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="55" x2="217" y2="55" stroke="#238636" stroke-width="3" />
          <path d="M 215 62 L 225 67" stroke="#f0883e" stroke-width="1.8" />
          <line x1="205" y1="80" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="58" fill="#f0f6fc" font-size="12" font-weight="bold">T3</text>
          <line x1="205" y1="110" x2="205" y2="140" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="193,165 217,165 205,140" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="193" y1="140" x2="217" y2="140" stroke="#238636" stroke-width="3" />
          <path d="M 215 147 L 225 152" stroke="#f0883e" stroke-width="1.8" />
          <line x1="205" y1="165" x2="205" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="232" y="143" fill="#f0f6fc" font-size="12" font-weight="bold">T4</text>
          <circle cx="145" cy="110" r="18" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <path d="M 135 110 Q 140 100 145 110 T 155 110" stroke="#58a6ff" stroke-width="2.5" fill="none" />
          <text x="145" y="145" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">v(t)</text>
          <line x1="85" y1="110" x2="127" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="163" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="85" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="110" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="205" cy="185" r="3.5" fill="#58a6ff" />
          <!-- Carga RLE -->
          <line x1="350" y1="35" x2="350" y2="45" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 350 45 C 368 45 368 57 350 57 C 368 57 368 69 350 69 C 368 69 368 81 350 81 C 368 81 368 93 350 93" stroke="#388bfd" stroke-width="2.5" fill="none" />
          <text x="375" y="72" fill="#388bfd" font-size="13" font-weight="bold">L</text>
          <line x1="350" y1="93" x2="350" y2="105" stroke="#58a6ff" stroke-width="2.5" />
          <rect x="338" y="105" width="24" height="40" fill="#161b22" stroke="#e3b341" stroke-width="2.5" rx="3" />
          <text x="375" y="128" fill="#e3b341" font-size="13" font-weight="bold">R</text>
          <line x1="350" y1="145" x2="350" y2="155" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="333" y1="155" x2="367" y2="155" stroke="#2da44e" stroke-width="3.5" />
          <line x1="340" y1="165" x2="360" y2="165" stroke="#2da44e" stroke-width="3.5" />
          <text x="378" y="163" fill="#2da44e" font-size="13" font-weight="bold">E</text>
          <text x="376" y="153" fill="#2da44e" font-size="11">+</text>
          <line x1="350" y1="165" x2="350" y2="185" stroke="#58a6ff" stroke-width="2.5" />
          <text x="415" y="45" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="425" y="115" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="middle">vo(t)</text>
          <text x="416" y="180" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
        </svg>
      `,

      tri_meia_onda_controlado_r: `
        <svg viewBox="0 0 520 270" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramento Vertical do Neutro (Comum das 3 fontes) -->
          <line x1="55" y1="35" x2="55" y2="215" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="55" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="55" cy="85" r="3.5" fill="#58a6ff" />
          <circle cx="55" cy="135" r="3.5" fill="#58a6ff" />
          <circle cx="55" cy="215" r="3.5" fill="#58a6ff" />
          <text x="40" y="220" fill="#8b949e" font-size="12" font-weight="bold">n</text>

          <!-- Ramo Fase A -->
          <line x1="55" y1="35" x2="85" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="105" cy="35" r="18" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 96 35 Q 100 26 105 35 T 114 35" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="105" y="66" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">va(t)</text>
          <line x1="123" y1="35" x2="195" y2="35" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="195,23 195,47 220,35" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="220" y1="23" x2="220" y2="47" stroke="#238636" stroke-width="3" />
          <path d="M 210 41 L 202 50" stroke="#f0883e" stroke-width="2" fill="none" />
          <text x="207" y="62" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">T1</text>
          <line x1="220" y1="35" x2="285" y2="35" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Ramo Fase B -->
          <line x1="55" y1="85" x2="85" y2="85" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="105" cy="85" r="18" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 96 85 Q 100 76 105 85 T 114 85" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="105" y="116" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">vb(t)</text>
          <line x1="123" y1="85" x2="195" y2="85" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="195,73 195,97 220,85" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="220" y1="73" x2="220" y2="97" stroke="#238636" stroke-width="3" />
          <path d="M 210 91 L 202 100" stroke="#f0883e" stroke-width="2" fill="none" />
          <text x="207" y="112" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">T2</text>
          <line x1="220" y1="85" x2="285" y2="85" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Ramo Fase C -->
          <line x1="55" y1="135" x2="85" y2="135" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="105" cy="135" r="18" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 96 135 Q 100 126 105 135 T 114 135" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="105" y="166" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">vc(t)</text>
          <line x1="123" y1="135" x2="195" y2="135" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="195,123 195,147 220,135" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="220" y1="123" x2="220" y2="147" stroke="#238636" stroke-width="3" />
          <path d="M 210 141 L 202 150" stroke="#f0883e" stroke-width="2" fill="none" />
          <text x="207" y="162" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">T3</text>
          <line x1="220" y1="135" x2="285" y2="135" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Barramento Vertical dos Catodos Comuns -->
          <line x1="285" y1="35" x2="285" y2="160" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="285" cy="35" r="3.5" fill="#58a6ff" />
          <circle cx="285" cy="85" r="3.5" fill="#58a6ff" />
          <circle cx="285" cy="135" r="3.5" fill="#58a6ff" />

          <!-- Carga R: Resistor Zigue-Zague Didatico (Modelo do Professor) -->
          <text x="270" y="166" fill="#58a6ff" font-size="13" font-weight="bold">+</text>
          <line x1="285" y1="160" x2="285" y2="168" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 285 168 L 285 171 L 293 175 L 277 181 L 293 187 L 277 193 L 293 199 L 277 205 L 285 209 L 285 215" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <text x="264" y="195" fill="#e3b341" font-size="14" font-weight="bold" text-anchor="middle">R</text>
          <text x="306" y="193" fill="#58a6ff" font-size="12" font-weight="bold">vR</text>
          <text x="272" y="219" fill="#58a6ff" font-size="15" font-weight="bold">-</text>

          <!-- Retorno ao Neutro pela Linha Inferior -->
          <line x1="285" y1="215" x2="55" y2="215" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Caixa Didatica com as Equacoes de Fase -->
          <rect x="345" y="35" width="160" height="110" fill="#161b22" stroke="#30363d" stroke-width="1.5" rx="6" />
          <text x="355" y="58" fill="#8b949e" font-size="11" font-weight="bold">Tensões do Sistema:</text>
          <text x="355" y="82" fill="#79c0ff" font-size="11" font-weight="bold">va(t) = Vp·sen(ωt)</text>
          <text x="355" y="106" fill="#f0883e" font-size="11" font-weight="bold">vb(t) = Vp·sen(ωt - 120°)</text>
          <text x="355" y="130" fill="#d2a8ff" font-size="11" font-weight="bold">vc(t) = Vp·sen(ωt + 120°)</text>
        </svg>
      `,

      tri_ponte_controlado_r: `
        <svg viewBox="0 0 520 250" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramento Neutro (n) e Conexoes das Fontes a Esquerda -->
          <circle cx="34" cy="125" r="3.5" fill="#58a6ff" />
          <text x="20" y="129" fill="#8b949e" font-size="12" font-weight="bold">n</text>
          <line x1="34" y1="125" x2="50" y2="125" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="85" x2="50" y2="165" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="85" x2="70" y2="85" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="125" x2="70" y2="125" stroke="#58a6ff" stroke-width="2" />
          <line x1="50" y1="165" x2="70" y2="165" stroke="#58a6ff" stroke-width="2" />

          <!-- Fontes Trifasicas va(t), vb(t), vc(t) -->
          <!-- Fonte va(t) -->
          <circle cx="86" cy="85" r="16" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 78 85 Q 82 77 86 85 T 94 85" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="86" y="62" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">va(t)</text>

          <!-- Fonte vb(t) -->
          <circle cx="86" cy="125" r="16" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 78 125 Q 82 117 86 125 T 94 125" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="86" y="102" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">vb(t)</text>

          <!-- Fonte vc(t) -->
          <circle cx="86" cy="165" r="16" stroke="#58a6ff" stroke-width="2" fill="#161b22" />
          <path d="M 78 165 Q 82 157 86 165 T 94 165" stroke="#58a6ff" stroke-width="2" fill="none" />
          <text x="86" y="142" fill="#f0f6fc" font-size="11" font-weight="bold" text-anchor="middle">vc(t)</text>

          <!-- Linhas Horizontais Paralelas das Fases a, b, c -->
          <!-- Linha Fase a ate Braco 1 (X=190) -->
          <line x1="102" y1="85" x2="190" y2="85" stroke="#58a6ff" stroke-width="2" />
          <circle cx="190" cy="85" r="3.5" fill="#58a6ff" />
          <text x="198" y="82" fill="#58a6ff" font-size="11" font-weight="bold">a</text>

          <!-- Linha Fase b ate Braco 2 (X=270) -->
          <line x1="102" y1="125" x2="270" y2="125" stroke="#58a6ff" stroke-width="2" />
          <circle cx="270" cy="125" r="3.5" fill="#58a6ff" />
          <text x="278" y="122" fill="#58a6ff" font-size="11" font-weight="bold">b</text>

          <!-- Linha Fase c ate Braco 3 (X=350) -->
          <line x1="102" y1="165" x2="350" y2="165" stroke="#58a6ff" stroke-width="2" />
          <circle cx="350" cy="165" r="3.5" fill="#58a6ff" />
          <text x="358" y="162" fill="#58a6ff" font-size="11" font-weight="bold">c</text>

          <!-- Barramentos CC (+) Superior (Y=25) e (-) Inferior (Y=225) -->
          <line x1="190" y1="25" x2="445" y2="25" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="190" y1="225" x2="445" y2="225" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Braco 1 (X=190, Fase a): T1 (topo) e T2 (base) -->
          <circle cx="190" cy="25" r="3.5" fill="#58a6ff" />
          <line x1="190" y1="25" x2="190" y2="42" stroke="#58a6ff" stroke-width="2" />
          <polygon points="180,62 200,62 190,42" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="180" y1="42" x2="200" y2="42" stroke="#238636" stroke-width="2.5" />
          <path d="M 183 50 L 175 55" stroke="#f0883e" stroke-width="1.8" />
          <text x="206" y="56" fill="#f0f6fc" font-size="11" font-weight="bold">T1</text>
          <line x1="190" y1="62" x2="190" y2="188" stroke="#58a6ff" stroke-width="2" />
          <polygon points="180,208 200,208 190,188" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="180" y1="188" x2="200" y2="188" stroke="#238636" stroke-width="2.5" />
          <path d="M 183 196 L 175 201" stroke="#f0883e" stroke-width="1.8" />
          <text x="206" y="202" fill="#f0f6fc" font-size="11" font-weight="bold">T2</text>
          <line x1="190" y1="208" x2="190" y2="225" stroke="#58a6ff" stroke-width="2" />
          <circle cx="190" cy="225" r="3.5" fill="#58a6ff" />

          <!-- Braco 2 (X=270, Fase b): T3 (topo) e T4 (base) -->
          <circle cx="270" cy="25" r="3.5" fill="#58a6ff" />
          <line x1="270" y1="25" x2="270" y2="42" stroke="#58a6ff" stroke-width="2" />
          <polygon points="260,62 280,62 270,42" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="260" y1="42" x2="280" y2="42" stroke="#238636" stroke-width="2.5" />
          <path d="M 263 50 L 255 55" stroke="#f0883e" stroke-width="1.8" />
          <text x="286" y="56" fill="#f0f6fc" font-size="11" font-weight="bold">T3</text>
          <line x1="270" y1="62" x2="270" y2="188" stroke="#58a6ff" stroke-width="2" />
          <polygon points="260,208 280,208 270,188" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="260" y1="188" x2="280" y2="188" stroke="#238636" stroke-width="2.5" />
          <path d="M 263 196 L 255 201" stroke="#f0883e" stroke-width="1.8" />
          <text x="286" y="202" fill="#f0f6fc" font-size="11" font-weight="bold">T4</text>
          <line x1="270" y1="208" x2="270" y2="225" stroke="#58a6ff" stroke-width="2" />
          <circle cx="270" cy="225" r="3.5" fill="#58a6ff" />

          <!-- Braco 3 (X=350, Fase c): T5 (topo) e T6 (base) -->
          <circle cx="350" cy="25" r="3.5" fill="#58a6ff" />
          <line x1="350" y1="25" x2="350" y2="42" stroke="#58a6ff" stroke-width="2" />
          <polygon points="340,62 360,62 350,42" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="340" y1="42" x2="360" y2="42" stroke="#238636" stroke-width="2.5" />
          <path d="M 343 50 L 335 55" stroke="#f0883e" stroke-width="1.8" />
          <text x="366" y="56" fill="#f0f6fc" font-size="11" font-weight="bold">T5</text>
          <line x1="350" y1="62" x2="350" y2="188" stroke="#58a6ff" stroke-width="2" />
          <polygon points="340,208 360,208 350,188" fill="#238636" stroke="#238636" stroke-width="2" />
          <line x1="340" y1="188" x2="360" y2="188" stroke="#238636" stroke-width="2.5" />
          <path d="M 343 196 L 335 201" stroke="#f0883e" stroke-width="1.8" />
          <text x="366" y="202" fill="#f0f6fc" font-size="11" font-weight="bold">T6</text>
          <line x1="350" y1="208" x2="350" y2="225" stroke="#58a6ff" stroke-width="2" />
          <circle cx="350" cy="225" r="3.5" fill="#58a6ff" />

          <!-- Carga R: Resistor Zigue-Zague Didatico -->
          <line x1="445" y1="25" x2="445" y2="75" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 445 75 L 445 80 L 455 86 L 435 95 L 455 104 L 435 113 L 455 122 L 435 131 L 455 140 L 435 149 L 445 155 L 445 175" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="445" y1="175" x2="445" y2="225" stroke="#58a6ff" stroke-width="2.5" />
          <text x="466" y="129" fill="#e3b341" font-size="14" font-weight="bold">R</text>

          <!-- Polaridade e Rotulos Didaticos -->
          <text x="425" y="55" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="427" y="205" fill="#58a6ff" font-size="16" font-weight="bold">-</text>
          <text x="485" y="129" fill="#58a6ff" font-size="12" font-weight="bold">vo(t)</text>
          <line x1="375" y1="16" x2="415" y2="16" stroke="#f0883e" stroke-width="2" />
          <polygon points="415,13 423,16 415,19" fill="#f0883e" />
          <text x="395" y="10" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">io(t)</text>
        </svg>
      `,
      inversor_meia_ponte_r: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos Superior (+) e Inferior (-) -->
          <line x1="90" y1="30" x2="340" y2="30" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="90" y1="190" x2="340" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fontes CC em Série Vcc/2 com Ponto Médio 0 -->
          <line x1="90" y1="30" x2="90" y2="58" stroke="#58a6ff" stroke-width="2.5" />
          <!-- Fonte Superior Vcc/2: Placa Longa (+) e Placa Curta (-) -->
          <line x1="72" y1="58" x2="108" y2="58" stroke="#58a6ff" stroke-width="3" />
          <line x1="80" y1="68" x2="100" y2="68" stroke="#58a6ff" stroke-width="4.5" />
          <text x="62" y="66" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="end">Vcc / 2</text>

          <!-- Ponto Médio 0 entre as duas fontes -->
          <line x1="90" y1="68" x2="90" y2="152" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="90" cy="110" r="3.5" fill="#58a6ff" />
          <text x="75" y="114" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="end">0</text>

          <!-- Fonte Inferior Vcc/2: Placa Longa (+) e Placa Curta (-) -->
          <line x1="72" y1="152" x2="108" y2="152" stroke="#58a6ff" stroke-width="3" />
          <line x1="80" y1="162" x2="100" y2="162" stroke="#58a6ff" stroke-width="4.5" />
          <text x="62" y="160" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="end">Vcc / 2</text>
          <line x1="90" y1="162" x2="90" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Carga Resistiva R Central na Horizontal entre nó 0 e nó a -->
          <line x1="90" y1="110" x2="180" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 180 110 L 185 110 L 192 98 L 204 122 L 216 98 L 228 122 L 238 98 L 244 110 L 250 110" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="250" y1="110" x2="340" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="215" y="88" fill="#e3b341" font-size="14" font-weight="bold" text-anchor="middle">R</text>

          <!-- Seta de Corrente iR apontando para a esquerda (Conforme Modelo do Professor) -->
          <line x1="230" y1="128" x2="202" y2="128" stroke="#f0883e" stroke-width="1.8" />
          <polygon points="202,125 194,128 202,131" fill="#f0883e" />
          <text x="215" y="144" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">iR</text>

          <!-- Nó a de Saída do Inversor -->
          <circle cx="340" cy="110" r="3.5" fill="#58a6ff" />
          <text x="352" y="114" fill="#58a6ff" font-size="13" font-weight="bold">a</text>

          <!-- Braço Superior: Transistor S1 e Diodo Antiparalelo D1 -->
          <!-- Transistor S1 (Coletor para cima, Emissor para baixo) -->
          <line x1="340" y1="30" x2="340" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="340" y1="48" x2="328" y2="58" stroke="#58a6ff" stroke-width="2" />
          <line x1="328" y1="56" x2="328" y2="84" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="322" y1="60" x2="322" y2="80" stroke="#f0f6fc" stroke-width="2" />
          <line x1="328" y1="82" x2="340" y2="92" stroke="#58a6ff" stroke-width="2" />
          <polygon points="338,87 342,93 335,93" fill="#58a6ff" />
          <line x1="340" y1="92" x2="340" y2="110" stroke="#58a6ff" stroke-width="2" />
          <text x="312" y="74" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S1</text>

          <!-- Diodo Antiparalelo D1 (Apontando para CIMA) -->
          <line x1="340" y1="45" x2="368" y2="45" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="45" x2="368" y2="55" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="359" y1="55" x2="377" y2="55" stroke="#238636" stroke-width="2.5" />
          <polygon points="359,75 377,75 368,55" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="368" y1="75" x2="368" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="95" x2="340" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <text x="382" y="69" fill="#238636" font-size="11" font-weight="bold">D1</text>

          <!-- Braço Inferior: Transistor S2 e Diodo Antiparalelo D2 -->
          <!-- Transistor S2 (Coletor para cima, Emissor para baixo) -->
          <line x1="340" y1="110" x2="340" y2="128" stroke="#58a6ff" stroke-width="2" />
          <line x1="340" y1="128" x2="328" y2="138" stroke="#58a6ff" stroke-width="2" />
          <line x1="328" y1="136" x2="328" y2="164" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="322" y1="140" x2="322" y2="160" stroke="#f0f6fc" stroke-width="2" />
          <line x1="328" y1="162" x2="340" y2="172" stroke="#58a6ff" stroke-width="2" />
          <polygon points="338,167 342,173 335,173" fill="#58a6ff" />
          <line x1="340" y1="172" x2="340" y2="190" stroke="#58a6ff" stroke-width="2" />
          <text x="312" y="154" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S2</text>

          <!-- Diodo Antiparalelo D2 (Apontando para CIMA) -->
          <line x1="340" y1="125" x2="368" y2="125" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="125" x2="368" y2="135" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="359" y1="135" x2="377" y2="135" stroke="#238636" stroke-width="2.5" />
          <polygon points="359,155 377,155 368,135" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="368" y1="155" x2="368" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="175" x2="340" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <text x="382" y="149" fill="#238636" font-size="11" font-weight="bold">D2</text>
        </svg>
      `,
      inversor_meia_ponte_rl: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos Superior (+) e Inferior (-) -->
          <line x1="90" y1="30" x2="340" y2="30" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="90" y1="190" x2="340" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fontes CC em Série Vcc/2 com Ponto Médio 0 -->
          <line x1="90" y1="30" x2="90" y2="58" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="72" y1="58" x2="108" y2="58" stroke="#58a6ff" stroke-width="3" />
          <line x1="80" y1="68" x2="100" y2="68" stroke="#58a6ff" stroke-width="4.5" />
          <text x="62" y="66" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="end">Vcc / 2</text>

          <line x1="90" y1="68" x2="90" y2="152" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="90" cy="110" r="3.5" fill="#58a6ff" />
          <text x="75" y="114" fill="#58a6ff" font-size="13" font-weight="bold" text-anchor="end">0</text>

          <line x1="72" y1="152" x2="108" y2="152" stroke="#58a6ff" stroke-width="3" />
          <line x1="80" y1="162" x2="100" y2="162" stroke="#58a6ff" stroke-width="4.5" />
          <text x="62" y="160" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="end">Vcc / 2</text>
          <line x1="90" y1="162" x2="90" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Carga RL Série Central na Horizontal entre nó 0 e nó a -->
          <line x1="90" y1="110" x2="155" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 155 110 L 160 110 L 167 98 L 179 122 L 191 98 L 203 122 L 210 110 L 215 110" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <text x="185" y="88" fill="#e3b341" font-size="13" font-weight="bold" text-anchor="middle">R</text>

          <path d="M 215 110 A 7.5 7.5 0 0 1 230 110 A 7.5 7.5 0 0 1 245 110 A 7.5 7.5 0 0 1 260 110 A 7.5 7.5 0 0 1 275 110" stroke="#a371f7" stroke-width="2.5" fill="none" />
          <text x="245" y="88" fill="#a371f7" font-size="13" font-weight="bold" text-anchor="middle">L</text>
          <line x1="275" y1="110" x2="340" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Seta de Corrente iR apontando para a esquerda -->
          <line x1="230" y1="128" x2="202" y2="128" stroke="#f0883e" stroke-width="1.8" />
          <polygon points="202,125 194,128 202,131" fill="#f0883e" />
          <text x="215" y="144" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">io(t)</text>

          <!-- Nó a de Saída do Inversor -->
          <circle cx="340" cy="110" r="3.5" fill="#58a6ff" />
          <text x="352" y="114" fill="#58a6ff" font-size="13" font-weight="bold">a</text>

          <!-- Braço Superior: Transistor S1 e Diodo Antiparalelo D1 -->
          <line x1="340" y1="30" x2="340" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="340" y1="48" x2="328" y2="58" stroke="#58a6ff" stroke-width="2" />
          <line x1="328" y1="56" x2="328" y2="84" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="322" y1="60" x2="322" y2="80" stroke="#f0f6fc" stroke-width="2" />
          <line x1="328" y1="82" x2="340" y2="92" stroke="#58a6ff" stroke-width="2" />
          <polygon points="338,87 342,93 335,93" fill="#58a6ff" />
          <line x1="340" y1="92" x2="340" y2="110" stroke="#58a6ff" stroke-width="2" />
          <text x="312" y="74" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S1</text>

          <line x1="340" y1="45" x2="368" y2="45" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="45" x2="368" y2="55" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="359" y1="55" x2="377" y2="55" stroke="#238636" stroke-width="2.5" />
          <polygon points="359,75 377,75 368,55" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="368" y1="75" x2="368" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="95" x2="340" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <text x="382" y="69" fill="#238636" font-size="11" font-weight="bold">D1</text>

          <!-- Braço Inferior: Transistor S2 e Diodo Antiparalelo D2 -->
          <line x1="340" y1="110" x2="340" y2="128" stroke="#58a6ff" stroke-width="2" />
          <line x1="340" y1="128" x2="328" y2="138" stroke="#58a6ff" stroke-width="2" />
          <line x1="328" y1="136" x2="328" y2="164" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="322" y1="140" x2="322" y2="160" stroke="#f0f6fc" stroke-width="2" />
          <line x1="328" y1="162" x2="340" y2="172" stroke="#58a6ff" stroke-width="2" />
          <polygon points="338,167 342,173 335,173" fill="#58a6ff" />
          <line x1="340" y1="172" x2="340" y2="190" stroke="#58a6ff" stroke-width="2" />
          <text x="312" y="154" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S2</text>

          <line x1="340" y1="125" x2="368" y2="125" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="125" x2="368" y2="135" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="359" y1="135" x2="377" y2="135" stroke="#238636" stroke-width="2.5" />
          <polygon points="359,155 377,155 368,135" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="368" y1="155" x2="368" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="368" y1="175" x2="340" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <text x="382" y="149" fill="#238636" font-size="11" font-weight="bold">D2</text>
        </svg>
      `,
      inversor_ponte_completa_r: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos Vcc (+) e GND (-) -->
          <line x1="55" y1="30" x2="365" y2="30" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="55" y1="190" x2="365" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC Vcc à Esquerda -->
          <line x1="55" y1="30" x2="55" y2="105" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="38" y1="105" x2="72" y2="105" stroke="#58a6ff" stroke-width="3" />
          <line x1="45" y1="115" x2="65" y2="115" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="55" y1="115" x2="55" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="28" y="114" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="end">Vcc</text>
          <text x="78" y="100" fill="#58a6ff" font-size="12" font-weight="bold">+</text>
          <text x="78" y="125" fill="#58a6ff" font-size="14" font-weight="bold">-</text>

          <!-- Perna 1 (X=175): S1/D1 (Superior) e S4/D4 (Inferior) -->
          <circle cx="175" cy="30" r="3.5" fill="#58a6ff" />
          <line x1="175" y1="30" x2="175" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="175" y1="48" x2="163" y2="58" stroke="#58a6ff" stroke-width="2" />
          <line x1="163" y1="56" x2="163" y2="84" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="157" y1="60" x2="157" y2="80" stroke="#f0f6fc" stroke-width="2" />
          <line x1="163" y1="82" x2="175" y2="92" stroke="#58a6ff" stroke-width="2" />
          <polygon points="173,87 177,93 170,93" fill="#58a6ff" />
          <line x1="175" y1="92" x2="175" y2="110" stroke="#58a6ff" stroke-width="2" />
          <text x="147" y="74" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S1</text>

          <line x1="175" y1="45" x2="200" y2="45" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="45" x2="200" y2="55" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="191" y1="55" x2="209" y2="55" stroke="#238636" stroke-width="2.5" />
          <polygon points="191,75 209,75 200,55" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="200" y1="75" x2="200" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="95" x2="175" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <text x="214" y="69" fill="#238636" font-size="11" font-weight="bold">D1</text>

          <!-- Nó a -->
          <circle cx="175" cy="110" r="3.5" fill="#58a6ff" />
          <text x="160" y="105" fill="#58a6ff" font-size="12" font-weight="bold">a</text>

          <line x1="175" y1="110" x2="175" y2="128" stroke="#58a6ff" stroke-width="2" />
          <line x1="175" y1="128" x2="163" y2="138" stroke="#58a6ff" stroke-width="2" />
          <line x1="163" y1="136" x2="163" y2="164" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="157" y1="140" x2="157" y2="160" stroke="#f0f6fc" stroke-width="2" />
          <line x1="163" y1="162" x2="175" y2="172" stroke="#58a6ff" stroke-width="2" />
          <polygon points="173,167 177,173 170,173" fill="#58a6ff" />
          <line x1="175" y1="172" x2="175" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="175" cy="190" r="3.5" fill="#58a6ff" />
          <text x="147" y="154" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S4</text>

          <line x1="175" y1="125" x2="200" y2="125" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="125" x2="200" y2="135" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="191" y1="135" x2="209" y2="135" stroke="#238636" stroke-width="2.5" />
          <polygon points="191,155 209,155 200,135" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="200" y1="155" x2="200" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="175" x2="175" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <text x="214" y="149" fill="#238636" font-size="11" font-weight="bold">D4</text>

          <!-- Perna 2 (X=335): S3/D3 (Superior) e S2/D2 (Inferior) -->
          <circle cx="335" cy="30" r="3.5" fill="#58a6ff" />
          <line x1="335" y1="30" x2="335" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="335" y1="48" x2="323" y2="58" stroke="#58a6ff" stroke-width="2" />
          <line x1="323" y1="56" x2="323" y2="84" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="317" y1="60" x2="317" y2="80" stroke="#f0f6fc" stroke-width="2" />
          <line x1="323" y1="82" x2="335" y2="92" stroke="#58a6ff" stroke-width="2" />
          <polygon points="333,87 337,93 330,93" fill="#58a6ff" />
          <line x1="335" y1="92" x2="335" y2="110" stroke="#58a6ff" stroke-width="2" />
          <text x="307" y="74" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S3</text>

          <line x1="335" y1="45" x2="360" y2="45" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="45" x2="360" y2="55" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="351" y1="55" x2="369" y2="55" stroke="#238636" stroke-width="2.5" />
          <polygon points="351,75 369,75 360,55" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="360" y1="75" x2="360" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="95" x2="335" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <text x="374" y="69" fill="#238636" font-size="11" font-weight="bold">D3</text>

          <!-- Nó b -->
          <circle cx="335" cy="110" r="3.5" fill="#58a6ff" />
          <text x="345" y="105" fill="#58a6ff" font-size="12" font-weight="bold">b</text>

          <line x1="335" y1="110" x2="335" y2="128" stroke="#58a6ff" stroke-width="2" />
          <line x1="335" y1="128" x2="323" y2="138" stroke="#58a6ff" stroke-width="2" />
          <line x1="323" y1="136" x2="323" y2="164" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="317" y1="140" x2="317" y2="160" stroke="#f0f6fc" stroke-width="2" />
          <line x1="323" y1="162" x2="335" y2="172" stroke="#58a6ff" stroke-width="2" />
          <polygon points="333,167 337,173 330,173" fill="#58a6ff" />
          <line x1="335" y1="172" x2="335" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="335" cy="190" r="3.5" fill="#58a6ff" />
          <text x="307" y="154" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S2</text>

          <line x1="335" y1="125" x2="360" y2="125" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="125" x2="360" y2="135" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="351" y1="135" x2="369" y2="135" stroke="#238636" stroke-width="2.5" />
          <polygon points="351,155 369,155 360,135" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="360" y1="155" x2="360" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="175" x2="335" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <text x="374" y="149" fill="#238636" font-size="11" font-weight="bold">D2</text>

          <!-- Carga R Central Horizontal entre Nó a e Nó b -->
          <line x1="175" y1="110" x2="225" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 225 110 L 230 110 L 237 98 L 249 122 L 261 98 L 273 122 L 280 110 L 285 110" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="285" y1="110" x2="335" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <text x="255" y="88" fill="#e3b341" font-size="14" font-weight="bold" text-anchor="middle">R</text>

          <text x="188" y="103" fill="#58a6ff" font-size="13" font-weight="bold">+</text>
          <text x="322" y="103" fill="#58a6ff" font-size="15" font-weight="bold">-</text>
          <text x="255" y="142" fill="#58a6ff" font-size="12" font-weight="bold" text-anchor="middle">vo(t)</text>
          <line x1="240" y1="126" x2="270" y2="126" stroke="#f0883e" stroke-width="1.8" />
          <polygon points="270,123 278,126 270,129" fill="#f0883e" />
          <text x="255" y="122" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">io(t)</text>
        </svg>
      `,
      inversor_ponte_completa_rl: `
        <svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Barramentos Vcc (+) e GND (-) -->
          <line x1="55" y1="30" x2="365" y2="30" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="55" y1="190" x2="365" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC Vcc à Esquerda -->
          <line x1="55" y1="30" x2="55" y2="105" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="38" y1="105" x2="72" y2="105" stroke="#58a6ff" stroke-width="3" />
          <line x1="45" y1="115" x2="65" y2="115" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="55" y1="115" x2="55" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="28" y="114" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="end">Vcc</text>
          <text x="78" y="100" fill="#58a6ff" font-size="12" font-weight="bold">+</text>
          <text x="78" y="125" fill="#58a6ff" font-size="14" font-weight="bold">-</text>

          <!-- Perna 1 (X=175): S1/D1 e S4/D4 -->
          <circle cx="175" cy="30" r="3.5" fill="#58a6ff" />
          <line x1="175" y1="30" x2="175" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="175" y1="48" x2="163" y2="58" stroke="#58a6ff" stroke-width="2" />
          <line x1="163" y1="56" x2="163" y2="84" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="157" y1="60" x2="157" y2="80" stroke="#f0f6fc" stroke-width="2" />
          <line x1="163" y1="82" x2="175" y2="92" stroke="#58a6ff" stroke-width="2" />
          <polygon points="173,87 177,93 170,93" fill="#58a6ff" />
          <line x1="175" y1="92" x2="175" y2="110" stroke="#58a6ff" stroke-width="2" />
          <text x="147" y="74" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S1</text>

          <line x1="175" y1="45" x2="200" y2="45" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="45" x2="200" y2="55" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="191" y1="55" x2="209" y2="55" stroke="#238636" stroke-width="2.5" />
          <polygon points="191,75 209,75 200,55" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="200" y1="75" x2="200" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="95" x2="175" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <text x="214" y="69" fill="#238636" font-size="11" font-weight="bold">D1</text>

          <circle cx="175" cy="110" r="3.5" fill="#58a6ff" />
          <text x="160" y="105" fill="#58a6ff" font-size="12" font-weight="bold">a</text>

          <line x1="175" y1="110" x2="175" y2="128" stroke="#58a6ff" stroke-width="2" />
          <line x1="175" y1="128" x2="163" y2="138" stroke="#58a6ff" stroke-width="2" />
          <line x1="163" y1="136" x2="163" y2="164" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="157" y1="140" x2="157" y2="160" stroke="#f0f6fc" stroke-width="2" />
          <line x1="163" y1="162" x2="175" y2="172" stroke="#58a6ff" stroke-width="2" />
          <polygon points="173,167 177,173 170,173" fill="#58a6ff" />
          <line x1="175" y1="172" x2="175" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="175" cy="190" r="3.5" fill="#58a6ff" />
          <text x="147" y="154" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S4</text>

          <line x1="175" y1="125" x2="200" y2="125" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="125" x2="200" y2="135" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="191" y1="135" x2="209" y2="135" stroke="#238636" stroke-width="2.5" />
          <polygon points="191,155 209,155 200,135" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="200" y1="155" x2="200" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="200" y1="175" x2="175" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <text x="214" y="149" fill="#238636" font-size="11" font-weight="bold">D4</text>

          <!-- Perna 2 (X=335): S3/D3 e S2/D2 -->
          <circle cx="335" cy="30" r="3.5" fill="#58a6ff" />
          <line x1="335" y1="30" x2="335" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="335" y1="48" x2="323" y2="58" stroke="#58a6ff" stroke-width="2" />
          <line x1="323" y1="56" x2="323" y2="84" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="317" y1="60" x2="317" y2="80" stroke="#f0f6fc" stroke-width="2" />
          <line x1="323" y1="82" x2="335" y2="92" stroke="#58a6ff" stroke-width="2" />
          <polygon points="333,87 337,93 330,93" fill="#58a6ff" />
          <line x1="335" y1="92" x2="335" y2="110" stroke="#58a6ff" stroke-width="2" />
          <text x="307" y="74" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S3</text>

          <line x1="335" y1="45" x2="360" y2="45" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="45" x2="360" y2="55" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="351" y1="55" x2="369" y2="55" stroke="#238636" stroke-width="2.5" />
          <polygon points="351,75 369,75 360,55" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="360" y1="75" x2="360" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="95" x2="335" y2="95" stroke="#58a6ff" stroke-width="1.8" />
          <text x="374" y="69" fill="#238636" font-size="11" font-weight="bold">D3</text>

          <circle cx="335" cy="110" r="3.5" fill="#58a6ff" />
          <text x="345" y="105" fill="#58a6ff" font-size="12" font-weight="bold">b</text>

          <line x1="335" y1="110" x2="335" y2="128" stroke="#58a6ff" stroke-width="2" />
          <line x1="335" y1="128" x2="323" y2="138" stroke="#58a6ff" stroke-width="2" />
          <line x1="323" y1="136" x2="323" y2="164" stroke="#f0f6fc" stroke-width="2.5" />
          <line x1="317" y1="140" x2="317" y2="160" stroke="#f0f6fc" stroke-width="2" />
          <line x1="323" y1="162" x2="335" y2="172" stroke="#58a6ff" stroke-width="2" />
          <polygon points="333,167 337,173 330,173" fill="#58a6ff" />
          <line x1="335" y1="172" x2="335" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="335" cy="190" r="3.5" fill="#58a6ff" />
          <text x="307" y="154" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="end">S2</text>

          <line x1="335" y1="125" x2="360" y2="125" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="125" x2="360" y2="135" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="351" y1="135" x2="369" y2="135" stroke="#238636" stroke-width="2.5" />
          <polygon points="351,155 369,155 360,135" fill="#238636" stroke="#238636" stroke-width="1.8" />
          <line x1="360" y1="155" x2="360" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <line x1="360" y1="175" x2="335" y2="175" stroke="#58a6ff" stroke-width="1.8" />
          <text x="374" y="149" fill="#238636" font-size="11" font-weight="bold">D2</text>

          <!-- Carga RL Série Central Horizontal entre Nó a e Nó b -->
          <line x1="175" y1="110" x2="205" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 205 110 L 210 110 L 217 98 L 229 122 L 241 98 L 246 110 L 250 110" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <text x="228" y="88" fill="#e3b341" font-size="13" font-weight="bold" text-anchor="middle">R</text>

          <path d="M 250 110 A 7 7 0 0 1 264 110 A 7 7 0 0 1 278 110 A 7 7 0 0 1 292 110 A 7 7 0 0 1 305 110" stroke="#a371f7" stroke-width="2.5" fill="none" />
          <text x="278" y="88" fill="#a371f7" font-size="13" font-weight="bold" text-anchor="middle">L</text>
          <line x1="305" y1="110" x2="335" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <text x="188" y="103" fill="#58a6ff" font-size="13" font-weight="bold">+</text>
          <text x="322" y="103" fill="#58a6ff" font-size="15" font-weight="bold">-</text>
          <text x="255" y="142" fill="#58a6ff" font-size="12" font-weight="bold" text-anchor="middle">vo(t)</text>
          <line x1="240" y1="126" x2="270" y2="126" stroke="#f0883e" stroke-width="1.8" />
          <polygon points="270,123 278,126 270,129" fill="#f0883e" />
          <text x="255" y="122" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">io(t)</text>
        </svg>
      `,

      buck_mcc: `
        <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Trilho Superior e Inferior -->
          <line x1="50" y1="50" x2="140" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="50" y1="190" x2="440" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC de Entrada Vg -->
          <line x1="50" y1="50" x2="50" y2="100" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="32" y1="100" x2="68" y2="100" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="112" x2="60" y2="112" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="32" y1="124" x2="68" y2="124" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="136" x2="60" y2="136" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="50" y1="136" x2="50" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="22" y="122" fill="#58a6ff" font-size="14" font-weight="bold" text-anchor="end">Vg</text>
          <text x="56" y="90" fill="#58a6ff" font-size="12" font-weight="bold">+</text>
          <text x="56" y="152" fill="#58a6ff" font-size="12" font-weight="bold">-</text>

          <!-- Seta Corrente ig(t) -->
          <line x1="85" y1="36" x2="115" y2="36" stroke="#db61a2" stroke-width="2" />
          <polygon points="115,33 123,36 115,39" fill="#db61a2" />
          <text x="104" y="28" fill="#db61a2" font-size="11" font-weight="bold" text-anchor="middle">ig(t)</text>

          <!-- Transistor Q1 (MOSFET/Chave) -->
          <circle cx="140" cy="50" r="3" fill="#58a6ff" />
          <line x1="140" y1="50" x2="155" y2="50" stroke="#58a6ff" stroke-width="2" />
          <line x1="155" y1="36" x2="155" y2="64" stroke="#38bdf8" stroke-width="3" />
          <line x1="165" y1="38" x2="165" y2="48" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="165" y1="52" x2="165" y2="62" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="165" y1="43" x2="185" y2="43" stroke="#58a6ff" stroke-width="2" />
          <line x1="185" y1="43" x2="185" y2="50" stroke="#58a6ff" stroke-width="2" />
          <circle cx="185" cy="50" r="3" fill="#58a6ff" />
          <text x="160" y="28" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">Q1</text>
          <!-- Terminal Gate com PWM -->
          <line x1="148" y1="50" x2="148" y2="70" stroke="#2ea043" stroke-width="2" />
          <text x="135" y="76" fill="#2ea043" font-size="10" font-weight="bold">Gate G1</text>

          <!-- Nó Central vx / vD -->
          <line x1="185" y1="50" x2="250" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="210" y1="50" x2="210" y2="105" stroke="#58a6ff" stroke-width="2" />
          <circle cx="210" cy="50" r="3.5" fill="#e3b341" />

          <!-- Diodo de Roda Livre D1 (Anodo no Terra, Catodo no nó vx) -->
          <polygon points="198,135 222,135 210,110" fill="#2ea043" />
          <line x1="198" y1="110" x2="222" y2="110" stroke="#2ea043" stroke-width="3" />
          <line x1="210" y1="135" x2="210" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="210" cy="190" r="3" fill="#58a6ff" />
          <text x="232" y="128" fill="#2ea043" font-size="12" font-weight="bold">D1</text>

          <!-- Seta Corrente iD1(t) -->
          <line x1="228" y1="165" x2="228" y2="145" stroke="#da3633" stroke-width="1.8" />
          <polygon points="225,145 228,138 231,145" fill="#da3633" />
          <text x="248" y="158" fill="#da3633" font-size="10" font-weight="bold">iD1</text>

          <!-- Indutor de Filtro L com espiras -->
          <path d="M 250 50 A 10 10 0 0 1 270 50 A 10 10 0 0 1 290 50 A 10 10 0 0 1 310 50 A 10 10 0 0 1 330 50" stroke="#a371f7" stroke-width="2.8" fill="none" />
          <text x="290" y="32" fill="#a371f7" font-size="13" font-weight="bold" text-anchor="middle">L</text>
          <!-- Tensão vL polaridade -->
          <text x="254" y="44" fill="#a371f7" font-size="11" font-weight="bold">+</text>
          <text x="326" y="44" fill="#a371f7" font-size="11" font-weight="bold">-</text>

          <!-- Seta Corrente no Indutor iL(t) -->
          <line x1="275" y1="68" x2="305" y2="68" stroke="#f0883e" stroke-width="2" />
          <polygon points="305,65 313,68 305,71" fill="#f0883e" />
          <text x="294" y="82" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">iL(t)</text>

          <!-- Linha superior após L -->
          <line x1="330" y1="50" x2="440" y2="50" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Capacitor de Filtro C -->
          <line x1="370" y1="50" x2="370" y2="108" stroke="#58a6ff" stroke-width="2" />
          <line x1="354" y1="108" x2="386" y2="108" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="354" y1="120" x2="386" y2="120" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="370" y1="120" x2="370" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="370" cy="50" r="3" fill="#58a6ff" />
          <circle cx="370" cy="190" r="3" fill="#58a6ff" />
          <text x="394" y="118" fill="#38bdf8" font-size="12" font-weight="bold">C</text>

          <!-- Resistor de Carga R -->
          <line x1="440" y1="50" x2="440" y2="90" stroke="#58a6ff" stroke-width="2" />
          <path d="M 440 90 L 440 94 L 432 99 L 448 107 L 432 115 L 448 123 L 432 131 L 448 139 L 440 144 L 440 150" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="440" y1="150" x2="440" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="440" cy="50" r="3" fill="#58a6ff" />
          <circle cx="440" cy="190" r="3" fill="#58a6ff" />
          <text x="460" y="122" fill="#e3b341" font-size="13" font-weight="bold">R</text>

          <!-- Tensão de Saída Vo -->
          <text x="456" y="70" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="456" y="180" fill="#58a6ff" font-size="14" font-weight="bold">-</text>
          <text x="440" y="215" fill="#58a6ff" font-size="12" font-weight="bold" text-anchor="middle">vo(t) = Vo &plusmn; &Delta;vo</text>
        </svg>
      `,
      buck_mcd: `
        <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Trilho Superior e Inferior -->
          <line x1="50" y1="50" x2="140" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="50" y1="190" x2="440" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC Vg -->
          <line x1="50" y1="50" x2="50" y2="100" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="32" y1="100" x2="68" y2="100" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="112" x2="60" y2="112" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="32" y1="124" x2="68" y2="124" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="136" x2="60" y2="136" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="50" y1="136" x2="50" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="22" y="122" fill="#58a6ff" font-size="14" font-weight="bold" text-anchor="end">Vg</text>

          <!-- Transistor Q1 -->
          <circle cx="140" cy="50" r="3" fill="#58a6ff" />
          <line x1="140" y1="50" x2="155" y2="50" stroke="#58a6ff" stroke-width="2" />
          <line x1="155" y1="36" x2="155" y2="64" stroke="#38bdf8" stroke-width="3" />
          <line x1="165" y1="38" x2="165" y2="48" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="165" y1="52" x2="165" y2="62" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="165" y1="43" x2="185" y2="43" stroke="#58a6ff" stroke-width="2" />
          <line x1="185" y1="43" x2="185" y2="50" stroke="#58a6ff" stroke-width="2" />
          <circle cx="185" cy="50" r="3" fill="#58a6ff" />
          <text x="160" y="28" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">Q1</text>
          <text x="135" y="76" fill="#2ea043" font-size="10" font-weight="bold">Gate</text>

          <!-- Diodo D1 -->
          <line x1="185" y1="50" x2="250" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="210" y1="50" x2="210" y2="105" stroke="#58a6ff" stroke-width="2" />
          <polygon points="198,135 222,135 210,110" fill="#2ea043" />
          <line x1="198" y1="110" x2="222" y2="110" stroke="#2ea043" stroke-width="3" />
          <line x1="210" y1="135" x2="210" y2="190" stroke="#58a6ff" stroke-width="2" />
          <text x="232" y="128" fill="#2ea043" font-size="12" font-weight="bold">D1</text>

          <!-- Indutor L com indicação MCD -->
          <path d="M 250 50 A 10 10 0 0 1 270 50 A 10 10 0 0 1 290 50 A 10 10 0 0 1 310 50 A 10 10 0 0 1 330 50" stroke="#e3b341" stroke-width="2.8" fill="none" />
          <text x="290" y="32" fill="#e3b341" font-size="13" font-weight="bold" text-anchor="middle">L &lt; Lcrit</text>
          <text x="290" y="76" fill="#e3b341" font-size="11" font-weight="bold" text-anchor="middle">iL anula em tx</text>

          <!-- Capacitor C e Carga R -->
          <line x1="330" y1="50" x2="440" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="370" y1="50" x2="370" y2="108" stroke="#58a6ff" stroke-width="2" />
          <line x1="354" y1="108" x2="386" y2="108" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="354" y1="120" x2="386" y2="120" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="370" y1="120" x2="370" y2="190" stroke="#58a6ff" stroke-width="2" />
          <text x="394" y="118" fill="#38bdf8" font-size="12" font-weight="bold">C</text>

          <line x1="440" y1="50" x2="440" y2="90" stroke="#58a6ff" stroke-width="2" />
          <path d="M 440 90 L 440 94 L 432 99 L 448 107 L 432 115 L 448 123 L 432 131 L 448 139 L 440 144 L 440 150" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="440" y1="150" x2="440" y2="190" stroke="#58a6ff" stroke-width="2" />
          <text x="460" y="122" fill="#e3b341" font-size="13" font-weight="bold">R (Leve)</text>

          <text x="240" y="215" fill="#e3b341" font-size="12" font-weight="bold" text-anchor="middle">Modo Descontínuo (MCD) &bull; 3 Etapas de Operação</text>
        </svg>
      `,
      boost_mcc: `
        <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Trilho Inferior GND -->
          <line x1="50" y1="190" x2="440" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC Vg -->
          <line x1="50" y1="50" x2="50" y2="100" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="32" y1="100" x2="68" y2="100" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="112" x2="60" y2="112" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="32" y1="124" x2="68" y2="124" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="136" x2="60" y2="136" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="50" y1="136" x2="50" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="22" y="122" fill="#58a6ff" font-size="14" font-weight="bold" text-anchor="end">Vg</text>

          <!-- Linha até o Indutor L -->
          <line x1="50" y1="50" x2="90" y2="50" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Indutor L em Série na Entrada -->
          <path d="M 90 50 A 10 10 0 0 1 110 50 A 10 10 0 0 1 130 50 A 10 10 0 0 1 150 50 A 10 10 0 0 1 170 50" stroke="#a371f7" stroke-width="2.8" fill="none" />
          <text x="130" y="32" fill="#a371f7" font-size="13" font-weight="bold" text-anchor="middle">L</text>
          <!-- Seta iL -->
          <line x1="115" y1="68" x2="145" y2="68" stroke="#f0883e" stroke-width="2" />
          <polygon points="145,65 153,68 145,71" fill="#f0883e" />
          <text x="134" y="82" fill="#f0883e" font-size="11" font-weight="bold" text-anchor="middle">iL(t)</text>

          <!-- Nó vx de comutação -->
          <line x1="170" y1="50" x2="230" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="210" cy="50" r="3.5" fill="#e3b341" />

          <!-- Transistor Q1 em Derivação para Terra -->
          <line x1="210" y1="50" x2="210" y2="85" stroke="#58a6ff" stroke-width="2" />
          <line x1="196" y1="85" x2="224" y2="85" stroke="#38bdf8" stroke-width="3" />
          <line x1="198" y1="95" x2="208" y2="95" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="212" y1="95" x2="222" y2="95" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="203" y1="95" x2="203" y2="115" stroke="#58a6ff" stroke-width="2" />
          <line x1="203" y1="115" x2="210" y2="115" stroke="#58a6ff" stroke-width="2" />
          <line x1="210" y1="115" x2="210" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="210" cy="190" r="3" fill="#58a6ff" />
          <text x="235" y="105" fill="#38bdf8" font-size="13" font-weight="bold">Q1</text>
          <text x="175" y="90" fill="#2ea043" font-size="10" font-weight="bold">Gate</text>

          <!-- Diodo D1 em Série para Saída -->
          <line x1="210" y1="50" x2="260" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="260,38 260,62 285,50" fill="#2ea043" />
          <line x1="285" y1="38" x2="285" y2="62" stroke="#2ea043" stroke-width="3" />
          <text x="272" y="32" fill="#2ea043" font-size="12" font-weight="bold">D1</text>

          <!-- Linha Superior de Saída -->
          <line x1="285" y1="50" x2="440" y2="50" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Capacitor C de Saída -->
          <line x1="360" y1="50" x2="360" y2="108" stroke="#58a6ff" stroke-width="2" />
          <line x1="344" y1="108" x2="376" y2="108" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="344" y1="120" x2="376" y2="120" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="360" y1="120" x2="360" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="360" cy="50" r="3" fill="#58a6ff" />
          <circle cx="360" cy="190" r="3" fill="#58a6ff" />
          <text x="384" y="118" fill="#38bdf8" font-size="12" font-weight="bold">C</text>

          <!-- Resistor R de Carga -->
          <line x1="440" y1="50" x2="440" y2="90" stroke="#58a6ff" stroke-width="2" />
          <path d="M 440 90 L 440 94 L 432 99 L 448 107 L 432 115 L 448 123 L 432 131 L 448 139 L 440 144 L 440 150" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="440" y1="150" x2="440" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="440" cy="50" r="3" fill="#58a6ff" />
          <circle cx="440" cy="190" r="3" fill="#58a6ff" />
          <text x="460" y="122" fill="#e3b341" font-size="13" font-weight="bold">R</text>

          <text x="456" y="70" fill="#58a6ff" font-size="14" font-weight="bold">+</text>
          <text x="456" y="180" fill="#58a6ff" font-size="14" font-weight="bold">-</text>
          <text x="240" y="215" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="middle">Conversor Boost &bull; Vo = Vg / (1 - D) &gt; Vg (Elevador)</text>
        </svg>
      `,
      buck_boost_mcc: `
        <svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Trilho Inferior GND -->
          <line x1="50" y1="190" x2="440" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC Vg -->
          <line x1="50" y1="50" x2="50" y2="100" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="32" y1="100" x2="68" y2="100" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="112" x2="60" y2="112" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="32" y1="124" x2="68" y2="124" stroke="#58a6ff" stroke-width="3" />
          <line x1="40" y1="136" x2="60" y2="136" stroke="#58a6ff" stroke-width="4.5" />
          <line x1="50" y1="136" x2="50" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="22" y="122" fill="#58a6ff" font-size="14" font-weight="bold" text-anchor="end">Vg</text>

          <!-- Transistor Q1 em Série -->
          <line x1="50" y1="50" x2="110" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="110" cy="50" r="3" fill="#58a6ff" />
          <line x1="110" y1="50" x2="125" y2="50" stroke="#58a6ff" stroke-width="2" />
          <line x1="125" y1="36" x2="125" y2="64" stroke="#38bdf8" stroke-width="3" />
          <line x1="135" y1="38" x2="135" y2="48" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="135" y1="52" x2="135" y2="62" stroke="#38bdf8" stroke-width="2.5" />
          <line x1="135" y1="43" x2="155" y2="43" stroke="#58a6ff" stroke-width="2" />
          <line x1="155" y1="43" x2="155" y2="50" stroke="#58a6ff" stroke-width="2" />
          <circle cx="155" cy="50" r="3" fill="#58a6ff" />
          <text x="130" y="28" fill="#38bdf8" font-size="13" font-weight="bold" text-anchor="middle">Q1</text>
          <text x="105" y="76" fill="#2ea043" font-size="10" font-weight="bold">Gate</text>

          <!-- Nó Central vx -->
          <line x1="155" y1="50" x2="220" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="200" cy="50" r="3.5" fill="#e3b341" />

          <!-- Indutor L em Derivação para Terra -->
          <line x1="200" y1="50" x2="200" y2="80" stroke="#58a6ff" stroke-width="2" />
          <path d="M 200 80 A 10 10 0 0 1 200 100 A 10 10 0 0 1 200 120 A 10 10 0 0 1 200 140 A 10 10 0 0 1 200 160" stroke="#a371f7" stroke-width="2.8" fill="none" />
          <line x1="200" y1="160" x2="200" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="200" cy="190" r="3" fill="#58a6ff" />
          <text x="225" y="125" fill="#a371f7" font-size="13" font-weight="bold">L</text>

          <!-- Diodo D1 Invertido em Série com a Saída (Catodo no nó de comutação vx) -->
          <line x1="200" y1="50" x2="270" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="270" y1="38" x2="270" y2="62" stroke="#2ea043" stroke-width="3" />
          <polygon points="295,38 295,62 270,50" fill="#2ea043" />
          <line x1="295" y1="50" x2="440" y2="50" stroke="#58a6ff" stroke-width="2.5" />
          <text x="282" y="32" fill="#2ea043" font-size="12" font-weight="bold">D1</text>

          <!-- Capacitor C -->
          <line x1="360" y1="50" x2="360" y2="108" stroke="#58a6ff" stroke-width="2" />
          <line x1="344" y1="108" x2="376" y2="108" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="344" y1="120" x2="376" y2="120" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="360" y1="120" x2="360" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="360" cy="50" r="3" fill="#58a6ff" />
          <circle cx="360" cy="190" r="3" fill="#58a6ff" />
          <text x="384" y="118" fill="#38bdf8" font-size="12" font-weight="bold">C</text>

          <!-- Resistor R com Polaridade Invertida (- superior, + inferior) -->
          <line x1="440" y1="50" x2="440" y2="90" stroke="#58a6ff" stroke-width="2" />
          <path d="M 440 90 L 440 94 L 432 99 L 448 107 L 432 115 L 448 123 L 432 131 L 448 139 L 440 144 L 440 150" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="440" y1="150" x2="440" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="440" cy="50" r="3" fill="#58a6ff" />
          <circle cx="440" cy="190" r="3" fill="#58a6ff" />
          <text x="460" y="122" fill="#e3b341" font-size="13" font-weight="bold">R</text>

          <text x="456" y="70" fill="#f85149" font-size="14" font-weight="bold">-</text>
          <text x="456" y="180" fill="#2ea043" font-size="14" font-weight="bold">+</text>
          <text x="240" y="215" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="middle">Buck-Boost &bull; |Vo/Vg| = D / (1 - D) (Polaridade Invertida)</text>
        </svg>
      `,
      flyback_mcc: `
        <svg viewBox="0 0 500 235" xmlns="http://www.w3.org/2000/svg">
          <!-- Lado Primário: Fonte VG -->
          <line x1="46" y1="38" x2="46" y2="92" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="46" cy="114" r="22" stroke="#58a6ff" stroke-width="2.5" fill="#161b22" />
          <text x="46" y="110" fill="#f0f6fc" font-size="13" font-weight="bold" text-anchor="middle">+</text>
          <text x="46" y="128" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">-</text>
          <line x1="46" y1="136" x2="46" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="18" y="119" fill="#58a6ff" font-size="14" font-weight="bold" text-anchor="end">VG</text>

          <!-- Barramentos Primário (sobe e desce no centro do quadradinho paralelo com espacinho) -->
          <line x1="46" y1="38" x2="158" y2="38" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="158" y1="38" x2="158" y2="56" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="46" y1="190" x2="158" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Seta de corrente iG entrando antes de descer para o paralelo -->
          <line x1="68" y1="28" x2="98" y2="28" stroke="#58a6ff" stroke-width="1.8" />
          <polygon points="98,24 106,28 98,32" fill="#58a6ff" />
          <text x="86" y="21" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">iG</text>

          <!-- Topo do quadradinho paralelo (L || N1) -->
          <line x1="124" y1="56" x2="192" y2="56" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="158" cy="56" r="3.5" fill="#58a6ff" />

          <!-- Ramo Esquerdo: Indutância Magnetizante L (espiras bem marcadas) -->
          <line x1="124" y1="56" x2="124" y2="66" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 124 66 A 11 7.5 0 0 1 124 81 A 11 7.5 0 0 1 124 96 A 11 7.5 0 0 1 124 111 A 11 7.5 0 0 1 124 126" stroke="#a371f7" stroke-width="2.5" fill="none" />
          <line x1="124" y1="126" x2="124" y2="138" stroke="#58a6ff" stroke-width="2.5" />
          <text x="108" y="99" fill="#a371f7" font-size="13" font-weight="bold" text-anchor="end">L</text>

          <!-- Ramo Direito: Enrolamento Primário N1 (espiras bem marcadas) -->
          <line x1="192" y1="56" x2="192" y2="66" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 192 66 A 11 7.5 0 0 1 192 81 A 11 7.5 0 0 1 192 96 A 11 7.5 0 0 1 192 111 A 11 7.5 0 0 1 192 126" stroke="#f0883e" stroke-width="2.5" fill="none" />
          <line x1="192" y1="126" x2="192" y2="138" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="180" cy="69" r="3.5" fill="#f85149" />
          <text x="173" y="99" fill="#f0883e" font-size="12" font-weight="bold" text-anchor="end">N1</text>

          <!-- Base do quadradinho paralelo L || N1 -->
          <line x1="124" y1="138" x2="192" y2="138" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="158" cy="138" r="3.5" fill="#58a6ff" />

          <!-- Chave Q1 abaixo da associação paralela -->
          <line x1="158" y1="138" x2="158" y2="152" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="158" cy="152" r="3" fill="#38bdf8" />
          <line x1="158" y1="152" x2="141" y2="176" stroke="#38bdf8" stroke-width="2.6" />
          <circle cx="158" cy="180" r="3" fill="#38bdf8" />
          <line x1="158" y1="180" x2="158" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <text x="130" y="172" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="end">Q1</text>

          <!-- Núcleo Magnético Isolado -->
          <line x1="216" y1="64" x2="216" y2="128" stroke="#8b949e" stroke-width="2.5" />
          <line x1="224" y1="64" x2="224" y2="128" stroke="#8b949e" stroke-width="2.5" />
          <text x="220" y="34" fill="#8b949e" font-size="11" font-weight="bold" text-anchor="middle">N1 : N2</text>

          <!-- Enrolamento Secundário N2 (Polaridade Invertida, espiras bem marcadas) -->
          <line x1="248" y1="38" x2="248" y2="66" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 248 66 A 11 7.5 0 0 0 248 81 A 11 7.5 0 0 0 248 96 A 11 7.5 0 0 0 248 111 A 11 7.5 0 0 0 248 126" stroke="#f0883e" stroke-width="2.5" fill="none" />
          <line x1="248" y1="126" x2="248" y2="190" stroke="#58a6ff" stroke-width="2.5" />
          <circle cx="260" cy="122" r="3.5" fill="#f85149" />
          <text x="272" y="99" fill="#f0883e" font-size="12" font-weight="bold">N2</text>

          <!-- Diodo D no Secundário -->
          <line x1="248" y1="38" x2="294" y2="38" stroke="#58a6ff" stroke-width="2.5" />
          <polygon points="294,26 294,50 319,38" fill="#2ea043" />
          <line x1="319" y1="26" x2="319" y2="50" stroke="#2ea043" stroke-width="3" />
          <line x1="319" y1="38" x2="445" y2="38" stroke="#58a6ff" stroke-width="2.5" />
          <text x="306" y="20" fill="#2ea043" font-size="12" font-weight="bold" text-anchor="middle">D</text>

          <!-- Barramento Inferior Secundário -->
          <line x1="248" y1="190" x2="445" y2="190" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Capacitor C -->
          <line x1="365" y1="38" x2="365" y2="108" stroke="#58a6ff" stroke-width="2" />
          <line x1="349" y1="108" x2="381" y2="108" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="349" y1="120" x2="381" y2="120" stroke="#38bdf8" stroke-width="3.5" />
          <line x1="365" y1="120" x2="365" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="365" cy="38" r="3" fill="#58a6ff" />
          <circle cx="365" cy="190" r="3" fill="#58a6ff" />
          <text x="388" y="118" fill="#38bdf8" font-size="12" font-weight="bold">C</text>

          <!-- Resistor de Carga R -->
          <line x1="445" y1="38" x2="445" y2="88" stroke="#58a6ff" stroke-width="2" />
          <path d="M 445 88 L 445 92 L 437 97 L 453 105 L 437 113 L 453 121 L 437 129 L 453 137 L 445 142 L 445 148" stroke="#e3b341" stroke-width="2.5" fill="none" />
          <line x1="445" y1="148" x2="445" y2="190" stroke="#58a6ff" stroke-width="2" />
          <circle cx="445" cy="38" r="3" fill="#58a6ff" />
          <circle cx="445" cy="190" r="3" fill="#58a6ff" />
          <text x="462" y="122" fill="#e3b341" font-size="13" font-weight="bold">R</text>
          <text x="464" y="66" fill="#2ea043" font-size="13" font-weight="bold">+</text>
          <text x="478" y="122" fill="#f0f6fc" font-size="12" font-weight="bold">Vo</text>
          <text x="464" y="180" fill="#f85149" font-size="13" font-weight="bold">-</text>

          <text x="250" y="218" fill="#a371f7" font-size="12" font-weight="bold" text-anchor="middle">Flyback Isolado (MCC) &bull; Vo / VG = (N2 / N1) &middot; D / (1 - D)</text>
        </svg>
      `,
      inversor_ponte_spwm_bipolar: `
        <svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Bloco Comparador PWM (Esquerda) -->
          <rect x="15" y="35" width="115" height="150" fill="#161b22" stroke="#38bdf8" stroke-width="1.8" rx="6" />
          <text x="72" y="55" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">Modulador SPWM</text>
          <!-- Símbolo Senoide Modulante vm -->
          <path d="M 30 80 Q 42 68 54 80 T 78 80" stroke="#ec4899" stroke-width="2" fill="none" />
          <text x="92" y="84" fill="#ec4899" font-size="10" font-weight="bold">vm(t)</text>
          <!-- Símbolo Triangular Portadora vtri -->
          <path d="M 30 115 L 42 100 L 54 115 L 66 100 L 78 115" stroke="#e3b341" stroke-width="1.8" fill="none" />
          <text x="92" y="112" fill="#e3b341" font-size="10" font-weight="bold">vtri(t)</text>
          <!-- Comparador triangular -->
          <polygon points="40,140 40,175 75,157" fill="#21262d" stroke="#58a6ff" stroke-width="1.5" />
          <text x="47" y="152" fill="#ec4899" font-size="11" font-weight="bold">+</text>
          <text x="47" y="170" fill="#e3b341" font-size="13" font-weight="bold">-</text>
          <line x1="75" y1="157" x2="130" y2="157" stroke="#38bdf8" stroke-width="2" />
          <text x="100" y="152" fill="#38bdf8" font-size="9" font-weight="bold">PWM</text>

          <!-- Barramentos VCC e GND -->
          <line x1="170" y1="28" x2="490" y2="28" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="170" y1="192" x2="490" y2="192" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC VCC -->
          <circle cx="170" cy="110" r="18" fill="#161b22" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="170" y1="28" x2="170" y2="92" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="170" y1="128" x2="170" y2="192" stroke="#58a6ff" stroke-width="2.5" />
          <text x="170" y="104" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">+</text>
          <text x="170" y="123" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">-</text>
          <text x="144" y="114" fill="#58a6ff" font-size="11" font-weight="bold">VCC</text>

          <!-- Perna 1: S1/D1 e S4/D4 -->
          <rect x="235" y="48" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="249" y="64" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S1</text>
          <polygon points="278,70 296,70 287,52" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="278" y1="52" x2="296" y2="52" stroke="#238636" stroke-width="2" />
          <text x="303" y="63" fill="#238636" font-size="10" font-weight="bold">D1</text>

          <rect x="235" y="148" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="249" y="164" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S4</text>
          <polygon points="278,170 296,170 287,152" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="278" y1="152" x2="296" y2="152" stroke="#238636" stroke-width="2" />
          <text x="303" y="163" fill="#238636" font-size="10" font-weight="bold">D4</text>

          <line x1="268" y1="28" x2="268" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="268" y1="72" x2="268" y2="148" stroke="#58a6ff" stroke-width="2" />
          <line x1="268" y1="172" x2="268" y2="192" stroke="#58a6ff" stroke-width="2" />
          <circle cx="268" cy="110" r="3.5" fill="#58a6ff" />

          <!-- Perna 2: S3/D3 e S2/D2 -->
          <rect x="405" y="48" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="419" y="64" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S3</text>
          <polygon points="448,70 466,70 457,52" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="448" y1="52" x2="466" y2="52" stroke="#238636" stroke-width="2" />
          <text x="473" y="63" fill="#238636" font-size="10" font-weight="bold">D3</text>

          <rect x="405" y="148" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="419" y="164" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S2</text>
          <polygon points="448,170 466,170 457,152" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="448" y1="152" x2="466" y2="152" stroke="#238636" stroke-width="2" />
          <text x="473" y="163" fill="#238636" font-size="10" font-weight="bold">D2</text>

          <line x1="438" y1="28" x2="438" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="438" y1="72" x2="438" y2="148" stroke="#58a6ff" stroke-width="2" />
          <line x1="438" y1="172" x2="438" y2="192" stroke="#58a6ff" stroke-width="2" />
          <circle cx="438" cy="110" r="3.5" fill="#58a6ff" />

          <!-- Carga RL Série entre braços (268,110) e (438,110) -->
          <line x1="268" y1="110" x2="305" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 305 110 L 310 110 L 315 118 L 323 102 L 331 118 L 339 102 L 345 110 L 350 110" stroke="#e3b341" stroke-width="2" fill="none" />
          <text x="328" y="94" fill="#e3b341" font-size="12" font-weight="bold" text-anchor="middle">R</text>
          <path d="M 350 110 A 6 6 0 0 1 362 110 A 6 6 0 0 1 374 110 A 6 6 0 0 1 386 110" stroke="#a371f7" stroke-width="2" fill="none" />
          <text x="368" y="94" fill="#a371f7" font-size="12" font-weight="bold" text-anchor="middle">L</text>
          <line x1="386" y1="110" x2="438" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <text x="280" y="102" fill="#58a6ff" font-size="13" font-weight="bold">+</text>
          <text x="424" y="102" fill="#58a6ff" font-size="15" font-weight="bold">-</text>
          <text x="353" y="136" fill="#38bdf8" font-size="11" font-weight="bold" text-anchor="middle">vo(t) = ±VCC (2 Níveis)</text>
        </svg>
      `,
      inversor_ponte_spwm_unipolar: `
        <svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Bloco Comparador SPWM Unipolar Dual (Esquerda) -->
          <rect x="15" y="25" width="125" height="170" fill="#161b22" stroke="#ec4899" stroke-width="1.8" rx="6" />
          <text x="77" y="44" fill="#ec4899" font-size="10" font-weight="bold" text-anchor="middle">SPWM Unipolar (3 Níveis)</text>

          <!-- Modulante 1: +vm -->
          <path d="M 28 65 Q 40 55 52 65 T 76 65" stroke="#ec4899" stroke-width="1.8" fill="none" />
          <text x="86" y="68" fill="#ec4899" font-size="9" font-weight="bold">+vm(t)</text>
          <!-- Comparador A -->
          <polygon points="35,80 35,105 60,92" fill="#21262d" stroke="#58a6ff" stroke-width="1.2" />
          <line x1="60" y1="92" x2="140" y2="92" stroke="#38bdf8" stroke-width="1.5" />
          <text x="85" y="89" fill="#38bdf8" font-size="8" font-weight="bold">Gate S1,S4</text>

          <!-- Portadora Triangular Compartilhada -->
          <path d="M 28 120 L 38 110 L 48 120 L 58 110 L 68 120" stroke="#e3b341" stroke-width="1.5" fill="none" />
          <text x="82" y="119" fill="#e3b341" font-size="9" font-weight="bold">vtri(t)</text>

          <!-- Modulante 2: -vm (oposição 180°) -->
          <path d="M 28 150 Q 40 160 52 150 T 76 150" stroke="#ec4899" stroke-width="1.8" fill="none" stroke-dasharray="2,2" />
          <text x="86" y="152" fill="#ec4899" font-size="9" font-weight="bold">-vm(t)</text>
          <!-- Comparador B -->
          <polygon points="35,160 35,185 60,172" fill="#21262d" stroke="#58a6ff" stroke-width="1.2" />
          <line x1="60" y1="172" x2="140" y2="172" stroke="#da3633" stroke-width="1.5" />
          <text x="85" y="169" fill="#da3633" font-size="8" font-weight="bold">Gate S3,S2</text>

          <!-- Barramentos VCC e GND -->
          <line x1="180" y1="28" x2="490" y2="28" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="180" y1="192" x2="490" y2="192" stroke="#58a6ff" stroke-width="2.5" />

          <!-- Fonte CC VCC -->
          <circle cx="180" cy="110" r="18" fill="#161b22" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="180" y1="28" x2="180" y2="92" stroke="#58a6ff" stroke-width="2.5" />
          <line x1="180" y1="128" x2="180" y2="192" stroke="#58a6ff" stroke-width="2.5" />
          <text x="180" y="104" fill="#f0f6fc" font-size="12" font-weight="bold" text-anchor="middle">+</text>
          <text x="180" y="123" fill="#f0f6fc" font-size="14" font-weight="bold" text-anchor="middle">-</text>
          <text x="154" y="114" fill="#58a6ff" font-size="11" font-weight="bold">VCC</text>

          <!-- Perna 1: S1/D1 e S4/D4 -->
          <rect x="245" y="48" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="259" y="64" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S1</text>
          <polygon points="288,70 306,70 297,52" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="288" y1="52" x2="306" y2="52" stroke="#238636" stroke-width="2" />
          <text x="313" y="63" fill="#238636" font-size="10" font-weight="bold">D1</text>

          <rect x="245" y="148" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="259" y="164" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S4</text>
          <polygon points="288,170 306,170 297,152" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="288" y1="152" x2="306" y2="152" stroke="#238636" stroke-width="2" />
          <text x="313" y="163" fill="#238636" font-size="10" font-weight="bold">D4</text>

          <line x1="278" y1="28" x2="278" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="278" y1="72" x2="278" y2="148" stroke="#58a6ff" stroke-width="2" />
          <line x1="278" y1="172" x2="278" y2="192" stroke="#58a6ff" stroke-width="2" />
          <circle cx="278" cy="110" r="3.5" fill="#58a6ff" />

          <!-- Perna 2: S3/D3 e S2/D2 -->
          <rect x="410" y="48" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="424" y="64" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S3</text>
          <polygon points="453,70 471,70 462,52" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="453" y1="52" x2="471" y2="52" stroke="#238636" stroke-width="2" />
          <text x="478" y="63" fill="#238636" font-size="10" font-weight="bold">D3</text>

          <rect x="410" y="148" width="28" height="24" fill="#161b22" stroke="#2ea043" stroke-width="2" rx="3" />
          <text x="424" y="164" fill="#2ea043" font-size="11" font-weight="bold" text-anchor="middle">S2</text>
          <polygon points="453,170 471,170 462,152" fill="#238636" stroke="#238636" stroke-width="1.5" />
          <line x1="453" y1="152" x2="471" y2="152" stroke="#238636" stroke-width="2" />
          <text x="478" y="163" fill="#238636" font-size="10" font-weight="bold">D2</text>

          <line x1="443" y1="28" x2="443" y2="48" stroke="#58a6ff" stroke-width="2" />
          <line x1="443" y1="72" x2="443" y2="148" stroke="#58a6ff" stroke-width="2" />
          <line x1="443" y1="172" x2="443" y2="192" stroke="#58a6ff" stroke-width="2" />
          <circle cx="443" cy="110" r="3.5" fill="#58a6ff" />

          <!-- Carga RL Série entre braços (278,110) e (443,110) -->
          <line x1="278" y1="110" x2="315" y2="110" stroke="#58a6ff" stroke-width="2.5" />
          <path d="M 315 110 L 320 110 L 325 118 L 333 102 L 341 118 L 349 102 L 355 110 L 360 110" stroke="#e3b341" stroke-width="2" fill="none" />
          <text x="338" y="94" fill="#e3b341" font-size="12" font-weight="bold" text-anchor="middle">R</text>
          <path d="M 360 110 A 6 6 0 0 1 372 110 A 6 6 0 0 1 384 110 A 6 6 0 0 1 396 110" stroke="#a371f7" stroke-width="2" fill="none" />
          <text x="378" y="94" fill="#a371f7" font-size="12" font-weight="bold" text-anchor="middle">L</text>
          <line x1="396" y1="110" x2="443" y2="110" stroke="#58a6ff" stroke-width="2.5" />

          <text x="290" y="102" fill="#58a6ff" font-size="13" font-weight="bold">+</text>
          <text x="428" y="102" fill="#58a6ff" font-size="15" font-weight="bold">-</text>
          <text x="360" y="136" fill="#ec4899" font-size="11" font-weight="bold" text-anchor="middle">vo(t) = +VCC, 0, -VCC (3 Níveis)</text>
        </svg>
      `,
      inversor_ponte_spwm_bipolar: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Inversor Monofásico Ponte H com Modulação SPWM Bipolar (Aula 8)</div>
        <div>Modulação por Largura de Pulso Senoidal Bipolar (2 Níveis: \(\pm V_{CC}\)). Uma tensão de controle senoidal \(v_m(t) = m_a \sin(\omega_1 t)\) é comparada com uma portadora triangular \(v_{tri}(t)\) de alta frequência (\(f_s = m_f f_1\)). As chaves operam em diagonais opostas: quando \(v_m > v_{tri}\), \(S_1\) e \(S_4\) conduzem e \(v_o = +V_{CC}\); quando \(v_m < v_{tri}\), fecham-se \(S_2\) e \(S_3\) com \(v_o = -V_{CC}\). A fundamental é \(V_{o1,ef} = \frac{m_a V_{CC}}{\sqrt{2}}\). Os harmônicos de baixa ordem são eliminados, empurrando o ripple para frequências em torno de \(m_f f_1\), facilmente filtradas pela indutância.</div>
      `,
      inversor_ponte_spwm_unipolar: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Inversor Monofásico Ponte H com Modulação SPWM Unipolar (Aula 8)</div>
        <div>Modulação por Largura de Pulso Senoidal Unipolar (3 Níveis: \(+V_{CC}, 0, -V_{CC}\)). Utiliza duas modulantes em oposição de fase \(180^\circ\) (\(+v_m\) e \(-v_m\)) comparadas à mesma portadora triangular. Cada perna comuta de modo independente, permitindo estados de roda livre interna (\(v_o = 0\)). A tensão de saída apresenta 3 níveis, mantendo \(V_{o1,ef} = \frac{m_a V_{CC}}{\sqrt{2}}\), porém com cancelamento completo dos harmônicos em torno de \(m_f\). A primeira banda de harmônicos surge em \(2 m_f f_1\) (frequência aparente dobrada), reduzindo o ripple da corrente pela metade e diminuindo drasticamente a THD.</div>
      `
    };

    const descricoesTopologias = {
      mono_meia_onda_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Carga Resistiva (R)</div>
        <div>Converte tensão alternada em contínua pulsante unidirecional. O diodo conduz apenas no semiciclo positivo \\([0, \\pi]\\) e bloqueia no semiciclo negativo \\([\\pi, 2\\pi]\\). A corrente acompanha exatamente a forma da tensão (\\(i_o = v_o / R\\)) e se anula em \\(\\omega t = \\pi\\).</div>
      `,
      mono_meia_onda_rl: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Carga Indutiva (RL)</div>
        <div>O indutor armazena energia no campo magnético e sustenta a corrente forçando o diodo a conduzir além de \\(180^\\circ\\), até o ângulo de extinção \\(\\beta > \\pi\\). A saída apresenta tensão momentaneamente negativa no trecho \\([\\pi, \\beta]\\), diminuindo o valor médio \\(V_{o,méd}\\).</div>
      `,
      mono_meia_onda_rl_roda_livre: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Carga RL com Diodo de Roda Livre</div>
        <div>O diodo de roda livre \\(D_2\\) entra em condução em \\(\\omega t = \\pi\\), grampeando a saída em \\(0\\text{ V}\\) e bloqueando excursões negativas. A energia do indutor circula pela malha fechada \\(L-R-D_2\\), elevando \\(V_{o,méd}\\) para \\(V_p/\\pi\\) e permitindo condução contínua (MCC).</div>
      `,
      mono_meia_onda_rle: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Carga RLE (Bateria / FEM)</div>
        <div>Modela carregadores de bateria e motores CC com força contra-eletromotriz (\\(E\\)). O diodo só conduz quando a tensão da rede supera a tensão interna (\\(v_i(t) > E\\)), iniciando a condução no ângulo \\(\\alpha = \\arcsin(E/V_p)\\). Fora de \\([\\alpha, \\beta]\\), a tensão na carga é a própria bateria \\(E\\).</div>
      `,
      mono_meia_onda_rc: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Filtro Capacitivo (RC)</div>
        <div>O capacitor em paralelo opera como filtro de pico: carrega no topo da senoide (\\(V_p\\)) e descarrega suavemente na carga durante o restante do período, reduzindo drasticamente a oscilação de ripple (\\(\\Delta V_o\\)). O diodo conduz apenas em pulsos breves e intensos de recarga.</div>
      `,

      mono_onda_completa_ponte_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa em Ponte com Carga R</div>
        <div>Retifica ambos os semiciclos da tensão alternada. Os pares de diodos comutam alternadamente: \\(D_1-D_4\\) conduzem no semiciclo positivo \\([0, \\pi]\\) e \\(D_2-D_3\\) no semiciclo negativo \\([\\pi, 2\\pi]\\). A tensão média na saída é dobrada em relação à meia-onda (\\(V_{o,méd} = 2V_p/\\pi\\)) e o fator de potência na entrada é unitário (\\(FP = 1\\)).</div>
      `,
      mono_onda_completa_tap_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa Ponto Médio (Tap Central)</div>
        <div>Utiliza transformador com derivação central e apenas 2 diodos para retificar ambos os semiciclos. Proporciona isolamento galvânico e adaptação de tensão via relação de espiras \\(N = N_1/N_2\\), mas cada diodo suporta o dobro da tensão de pico reversa da perna do secundário (\\(V_{RRM} = 2V_{2p}\\)).</div>
      `,
      mono_onda_completa_ponte_rl: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa em Ponte com Carga RL</div>
        <div>A ponte retificadora impede que a tensão na carga se torne negativa; a comutação natural entre os pares de diodos mantém corrente contínua contínua (MCC) na carga. A decomposição harmônica de Fourier determina com exatidão a corrente eficaz e o ripple nas frequências pares \\(2\\omega, 4\\omega, 6\\omega\\).</div>
      `,
      mono_onda_completa_ponte_re: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa em Ponte com Carga RE</div>
        <div>Modela recarga de baterias ou acionamento CC puramente resistivo. A condução é pulsada e ocorre nos dois semiciclos sempre que \\(|v_i(t)| > E\\), nos intervalos \\([\\theta_1, \\pi - \\theta_1]\\) e \\([\\pi + \\theta_1, 2\\pi - \\theta_1]\\). Fora desses trechos, a tensão na saída fixa-se no potencial da bateria \\(E\\).</div>
      `,
      mono_onda_completa_ponte_rle: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa em Ponte com Carga RLE</div>
        <div>Modela carregadores de bateria com filtro indutivo e motores CC. O indutor armazena energia e pode operar em Modo Descontínuo (MCD, se \\(\\beta < \\pi + \\alpha\\)) ou Modo Contínuo (MCC, se \\(\\beta \\ge \\pi + \\alpha\\)), garantindo corrente ininterrupta com ondulação reduzida sobre a bateria \\(E\\).</div>
      `,

      mono_meia_onda_controlado_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Meia Onda Controlado com Carga R</div>
        <div>Controla a potência entregue à carga por meio do atraso no disparo do tiristor (\\(\\alpha\\)). A condução inicia em \\(\\omega t = \\alpha\\) e se extingue naturalmente na passagem por zero (\\(\\pi\\)). A tensão média varia conforme \\(V_{o,méd} = 0{,}225 V_{ef}(1 + \\cos\\alpha)\\).</div>
      `,
      mono_meia_onda_controlado_rl: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Meia Onda Controlado com Carga RL</div>
        <div>O tiristor é disparado no ângulo \\(\\alpha\\) e a corrente conduz até o ângulo de extinção \\(\\beta > \\pi\\), sustentada pela energia do indutor. No intervalo \\([\\pi, \\beta]\\), a tensão instantânea de saída torna-se negativa. A tensão média é dada por \\(V_{o,méd} = 0{,}225 V_{ef}(\\cos\\alpha - \\cos\\beta)\\).</div>
      `,
      mono_meia_onda_controlado_rl_roda_livre: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Meia Onda Controlado com Roda Livre</div>
        <div>Em \\(\\omega t = \\pi\\), o diodo de roda livre entra em condução, grampeando a tensão na carga em \\(0\\text{ V}\\) e bloqueando valores negativos. A tensão média independe do ângulo de extinção: \\(V_{o,méd} = 0{,}225 V_{ef}(1 + \\cos\\alpha)\\). Se \\(5\\tau > (\\pi+\\alpha)/\\omega\\), a condução é contínua (MCC).</div>
      `,
      mono_meia_onda_controlado_rle: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Meia Onda Controlado com Carga RLE</div>
        <div>Combina disparo controlado por tiristor com carga contendo indutor e força contra-eletromotriz \\(E\\). O disparo é eficaz para \\(\\alpha \\ge \\arcsin(E/V_p)\\). Fora do pulso de condução \\([\\alpha, \\beta]\\), a tensão na carga assume o valor da bateria \\(E\\).</div>
      `,
      mono_onda_completa_controlado_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa em Ponte Controlado com Carga R</div>
        <div>Ponte monofásica com 4 tiristores acionados em pares: \\(T_1-T_4\\) no semiciclo positivo em \\(\\alpha\\), e \\(T_2-T_3\\) no semiciclo negativo em \\(\\pi + \\alpha\\). A tensão média é controlável na faixa \\([0, 2V_p/\\pi]\\), com \\(V_{o,méd} = \\frac{\\sqrt{2}V_{ef}}{\\pi}(1 + \\cos\\alpha)\\).</div>
      `,
      mono_onda_completa_controlado_rl: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa em Ponte Controlado com Carga RL</div>
        <div>Apresenta três modos de operação: Condução Descontínua (MCD, \\(\\alpha > \\phi\\)), Crítica (\\(\\alpha = \\phi\\), \\(L = L_{crit}\\)) e Contínua (MCC, \\(\\alpha < \\phi\\)). Em regime contínuo, \\(V_{o,méd} = \\frac{2\\sqrt{2}V_{ef}}{\\pi}\\cos\\alpha\\), permitindo controle suave da tensão de saída.</div>
      `,
      mono_onda_completa_controlado_rle: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Onda Completa em Ponte Controlado com Carga RLE</div>
        <div>Aplica-se ao controle bidirecional de potência em máquinas de corrente contínua e baterias. Opera como retificador para \\(\\alpha < 90^\\circ\\) e inversor não autônomo (regenerativo) para \\(\\alpha > 90^\\circ\\), devolvendo energia da fonte CC \\(E\\) à rede de corrente alternada.</div>
      `,
      tri_meia_onda_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Retificador Trifásico com Ponto Médio</div>
        <div>Alimentado por sistema trifásico com neutro. Cada diodo conduz durante um terço do período (\\(120^\\circ\\)) na fase de maior potencial instantâneo. A frequência de ondulação na carga é \\(3f = 180\\text{ Hz}\\), com tensão média elevada \\(V_{o,méd} \\approx 1{,}17 V_{F,ef}\\).</div>
      `,
      tri_ponte_completa_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Retificador Trifásico em Ponte Completa</div>
        <div>Ponte de 6 diodos onde sempre conduzem dois diodos simultaneamente (um do grupo superior e um do grupo inferior), aplicando a tensão entre fases à carga. Possui 6 etapas por ciclo (\\(6f = 360\\text{ Hz}\\)), tensão média \\(V_{o,méd} = 2{,}339 V_{F,ef} = 1{,}35 V_{L,ef}\\) e excelente fator de potência (\\(FP \\approx 0{,}96\\)).</div>
      `,
      tri_meia_onda_controlado_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Retificador Controlado de 3 Pulsos com Carga R</div>
        <div>O ângulo de disparo \\(\\alpha\\) é referenciado ao ponto de cruzamento natural das tensões de fase (\\(\\omega t = 30^\\circ\\)). Opera em condução contínua para \\(0 \\le \\alpha \\le 30^\\circ\\) com \\(V_{o,méd} = 1{,}17 V_{F,ef}\\cos\\alpha\\), e em condução descontínua para \\(\\alpha > 30^\\circ\\).</div>
      `,
      tri_ponte_controlado_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Retificador Trifásico Controlado em Ponte Completa</div>
        <div>Ponte de Graetz com 6 tiristores. Disparo comutado em pares a cada \\(60^\\circ\\). A condução é contínua para \\(0 \\le \\alpha \\le 60^\\circ\\), com \\(V_{o,méd} = \\frac{3\\sqrt{2}}{\\pi}V_{L,ef}\\cos\\alpha \\approx 1{,}35 V_{L,ef}\\cos\\alpha\\), e descontínua para \\(60^\\circ < \\alpha \\le 120^\\circ\\). Padrão da indústria para acionamentos CC de alta potência.</div>
      `,
      inversor_meia_ponte_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Inversor Monofásico Meia Ponte com Carga Resistiva</div>
        <div>Converte tensão contínua \\(V_{CC}\\) em corrente alternada através de duas chaves semicondutoras ativas (\\(S_1\\) e \\(S_2\\)) e divisor capacitivo central com capacitores idênticos \\(C_1 = C_2\\). No semiciclo positivo \\(S_1\\) conduz e aplica \\(+V_{CC}/2\\) à carga; no semiciclo negativo \\(S_2\\) conduz e aplica \\(-V_{CC}/2\\). Produz onda quadrada pura de valor eficaz \\(V_{o,ef} = V_{CC}/2\\) e fundamental \\(V_{o1,ef} = \\frac{\\sqrt{2}}{\\pi}V_{CC} \\approx 0{,}45 V_{CC}\\).</div>
      `,
      inversor_meia_ponte_rl: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Inversor Monofásico Meia Ponte com Carga Indutiva RL</div>
        <div>A presença de indutância na carga impede descontinuidade brusca de corrente. Diodos em antiparalelo (\\(D_1\\) e \\(D_2\\)) fornecem caminho de roda livre e regeneração de energia para a fonte CC quando os transistores bloqueiam. A corrente \\(i_o(t)\\) possui forma exponencial suave defasada de \\(\\phi\\) radianos em relação à tensão de onda quadrada.</div>
      `,
      inversor_ponte_completa_r: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Inversor Monofásico Ponte Completa (Ponte H) com Carga R</div>
        <div>Circuito clássico com 4 interruptores semicondutores. No primeiro semiciclo, fecham-se \\(S_1\\) e \\(S_2\\), aplicando \\(+V_{CC}\\) diretamente sobre a carga; no semiciclo seguinte fecham-se \\(S_3\\) e \\(S_4\\), invertendo o fluxo com \\(-V_{CC}\\). Dobra a tensão e quadruplica a potência em relação à meia ponte: \\(V_{o,ef} = V_{CC}\\) e fundamental \\(V_{o1,ef} = \\frac{2\\sqrt{2}}{\\pi}V_{CC} \\approx 0{,}90 V_{CC}\\).</div>
      `,
      inversor_ponte_completa_rl: `
        <div style="font-weight: 600; color: #58a6ff; margin-bottom: 4px;">Funcionamento &bull; Inversor Monofásico Ponte Completa com Carga RL</div>
        <div>Ponte H completa com diodos antiparalelo \\(D_1-D_4\\). Ao comutar as chaves, a energia reativa armazenada no campo magnético do indutor \\(L\\) é devolvida à fonte CC através dos diodos, antes dos novos transistores assumirem a condução direta. THD harmônica de tensão de \\(48{,}34\\%\\) composta estritamente de harmônicos ímpares (\\(3^o, 5^o, 7^o, 9^o\\dots\\)).</div>
      `,
      flyback_mcc: `
        <div style="font-weight: 600; color: #a371f7; margin-bottom: 4px;">Funcionamento &bull; Conversor Flyback Isolado em Condução Contínua (MCC)</div>
        <div>Derivado isolado do Buck-Boost, substitui o indutor por um <strong>transformador de alta frequência com indutor acoplado</strong> (\\(N_1:N_2\\) com pontos de polaridade invertidos), unindo <strong>isolamento galvânico</strong> e <strong>armazenamento de energia</strong> na indutância magnetizante \\(L\\). Em \\(t_{on} = D T_s\\), \\(Q_1\\) conduz, \\(v_{L1} = V_G\\), o diodo \\(D\\) bloqueia e energia é armazenada no núcleo. Em \\(t_{off} = (1-D)T_s\\), \\(Q_1\\) abre, a polaridade se inverte (\\(v_{L1} = -\\frac{N_1}{N_2}V_o\\)), \\(D\\) conduz e transfere a energia para \\(C\\) e \\(R\\). Ganho estático: \\(\\frac{V_o}{V_G} = \\frac{N_2}{N_1}\\frac{D}{1-D}\\).</div>
      `
    };

    function toggleGuiaCircuitos() {
      const box = document.getElementById("guia-circuitos-container");
      if (box) {
        const isHidden = (box.style.display === "none");
        box.style.display = isHidden ? "block" : "none";
        if (isHidden && window.renderMathInElement) {
          window.renderMathInElement(box, {
            delimiters: [
              {left: "\\(", right: "\\)", display: false},
              {left: "\\[", right: "\\]", display: true}
            ]
          });
        }
      }
    }

    function atualizarSubmodelos() {
      const catSelect = document.getElementById("select-categoria");
      const cat = catSelect ? catSelect.value : "";
      const subSelect = document.getElementById("select-topologia");
      const containerTopologia = document.getElementById("container-topologia");
      const gridCircuito = document.getElementById("grid-circuito");
      const cardResultados = document.getElementById("card-resultados");
      const cardGrafico = document.getElementById("card-grafico");
      const msgDiv = document.getElementById("status-mensagem");

      if (!cat) {
        if (containerTopologia) containerTopologia.style.display = "none";
        if (gridCircuito) gridCircuito.style.display = "none";
        if (cardResultados) cardResultados.style.display = "none";
        if (cardGrafico) cardGrafico.style.display = "none";
        if (subSelect) subSelect.innerHTML = "";
        if (msgDiv) msgDiv.innerHTML = "";
        return;
      }

      subSelect.innerHTML = "";

      const optPrompt = document.createElement("option");
      optPrompt.value = "";
      optPrompt.textContent = "-- Selecione a Topologia Específica --";
      optPrompt.disabled = true;
      optPrompt.selected = true;
      subSelect.appendChild(optPrompt);

      const lista = topologiasPorCategoria[cat] || [];

      const grupos = {};
      lista.forEach(item => {
        const g = item.grupo || "";
        if (!grupos[g]) grupos[g] = [];
        grupos[g].push(item);
      });

      for (const [gNome, items] of Object.entries(grupos)) {
        if (gNome) {
          const grp = document.createElement("optgroup");
          grp.label = gNome;
          items.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.id;
            opt.textContent = item.nome;
            grp.appendChild(opt);
          });
          subSelect.appendChild(grp);
        } else {
          items.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.id;
            opt.textContent = item.nome;
            subSelect.appendChild(opt);
          });
        }
      }

      if (containerTopologia) containerTopologia.style.display = "";
      if (gridCircuito) gridCircuito.style.display = "none";
      if (cardResultados) cardResultados.style.display = "none";
      if (cardGrafico) cardGrafico.style.display = "none";
      const calcEmptyState = document.getElementById("calc-empty-state");
      if (calcEmptyState) calcEmptyState.style.display = "";
      if (msgDiv) msgDiv.innerHTML = "";
    }

    function atualizarEsquematico(topologiaId) {
      const container = document.getElementById("schematic-display");
      const mapaInterativosDCDC = {
        buck_mcc: SVGS_LISTA1_P2?.buck_circuito,
        buck_mcd: SVGS_LISTA1_P2?.buck_circuito,
        boost_mcc: SVGS_LISTA1_P2?.boost_circuito,
        buck_boost_mcc: SVGS_LISTA1_P2?.buckboost_circuito,
        flyback_mcc: SVGS_LISTA1_P2?.flyback_circuito
      };
      if (mapaInterativosDCDC[topologiaId]) {
        container.innerHTML = mapaInterativosDCDC[topologiaId];
      } else if (esquematicosSVG[topologiaId]) {
        container.innerHTML = esquematicosSVG[topologiaId];
      } else {
        container.innerHTML = esquematicosSVG.trifasico_placeholder;
      }
    }

    // Executado IMEDIATAMENTE sempre que uma topologia for selecionada
    function atualizarInterface() {
      const cat = document.getElementById("select-categoria").value;
      const topologia = document.getElementById("select-topologia").value;
      const gridCircuito = document.getElementById("grid-circuito");
      const cardResultados = document.getElementById("card-resultados");
      const cardGrafico = document.getElementById("card-grafico");
      const calcEmptyState = document.getElementById("calc-empty-state");

      if (!topologia) {
        if (gridCircuito) gridCircuito.style.display = "none";
        if (cardResultados) cardResultados.style.display = "none";
        if (cardGrafico) cardGrafico.style.display = "none";
        if (calcEmptyState) calcEmptyState.style.display = "";
        return;
      }

      if (calcEmptyState) calcEmptyState.style.display = "none";
      if (gridCircuito) gridCircuito.style.display = "";

      const container = document.getElementById("dynamic-inputs");

      // 1. ATUALIZA O ESQUEMÁTICO VISUAL INSTANTANEAMENTE
      atualizarEsquematico(topologia);

      // Atualiza o resumo didático de funcionamento do circuito selecionado
      const descBox = document.getElementById("circuit-summary-desc");
      if (descBox) {
        descBox.innerHTML = descricoesTopologias[topologia] || "";
        if (window.renderMathInElement) {
          window.renderMathInElement(descBox, {
            delimiters: [
              {left: "\\(", right: "\\)", display: false},
              {left: "\\[", right: "\\]", display: true}
            ]
          });
        }
      }

      container.innerHTML = "";

      // 2. ATUALIZA OS CAMPOS DO FORMULÁRIO COM VALORES PADRÃO
      let def_vrms = 220;
      let def_vp = 311.13;
      let def_freq = 60;
      let def_omega = 376.99;
      let def_alpha = 60;
      let label_vrms = "Tensão Eficaz V<sub>ef</sub> [V]";
      let label_vp = "Tensão de Pico V<sub>p</sub> [V]";

      if (topologia === "mono_meia_onda_r") {
        def_vrms = 220; def_vp = 311.13;
      } else if (topologia === "mono_meia_onda_rl") {
        def_vrms = 120; def_vp = 169.71;
      } else if (topologia === "mono_meia_onda_rl_roda_livre") {
        def_vrms = 220; def_vp = 311.13;
      } else if (topologia === "mono_meia_onda_rle") {
        def_vrms = 127; def_vp = 179.61;
      } else if (topologia === "mono_meia_onda_rc") {
        def_vp = 100; def_vrms = 70.71;
      } else if (topologia === "mono_onda_completa_ponte_r") {
        def_vrms = 127.28; def_vp = 180;
      } else if (topologia === "mono_onda_completa_tap_r") {
        def_vrms = 127; def_vp = 179.61;
      } else if (topologia === "mono_onda_completa_ponte_rl") {
        def_vrms = 127.28; def_vp = 180;
      } else if (topologia === "mono_onda_completa_ponte_re") {
        def_vrms = 127.28; def_vp = 180;
      } else if (topologia === "mono_onda_completa_ponte_rle") {
        def_vrms = 127.28; def_vp = 180;
      } else if (topologia === "mono_meia_onda_controlado_r") {
        def_vrms = 127; def_vp = 179.61; def_alpha = 60;
      } else if (topologia === "mono_meia_onda_controlado_rl") {
        def_vrms = 220; def_vp = 311.13; def_alpha = 60;
      } else if (topologia === "mono_meia_onda_controlado_rl_roda_livre") {
        def_vrms = 220; def_vp = 311.13; def_alpha = 60;
      } else if (topologia === "mono_meia_onda_controlado_rle") {
        def_vrms = 220; def_vp = 311.13; def_alpha = 45;
      } else if (topologia === "mono_onda_completa_controlado_r") {
        def_vrms = 220; def_vp = 311.13; def_alpha = 60;
      } else if (topologia === "mono_onda_completa_controlado_rl") {
        def_vrms = 220; def_vp = 311.13; def_alpha = 40;
      } else if (topologia === "mono_onda_completa_controlado_rle") {
        def_vrms = 220; def_vp = 311.13; def_alpha = 60;
      } else if (topologia === "tri_meia_onda_r") {
        def_vrms = 127; def_vp = 179.61;
        label_vrms = "Tensão de Fase Eficaz V<sub>F,ef</sub> [V]";
        label_vp = "Tensão de Fase de Pico V<sub>F,p</sub> [V]";
      } else if (topologia === "tri_ponte_completa_r") {
        def_vrms = 220; def_vp = 311.13;
        label_vrms = "Tensão de Linha Eficaz V<sub>L,ef</sub> [V]";
        label_vp = "Tensão de Linha de Pico V<sub>L,p</sub> [V]";
      } else if (topologia === "tri_meia_onda_controlado_r") {
        def_vrms = 127; def_vp = 179.61; def_alpha = 20;
        label_vrms = "Tensão de Fase Eficaz V<sub>F,ef</sub> [V]";
        label_vp = "Tensão de Fase de Pico V<sub>F,p</sub> [V]";
      } else if (topologia === "tri_ponte_controlado_r") {
        def_vrms = 220; def_vp = 311.13; def_alpha = 40;
        label_vrms = "Tensão de Linha Eficaz V<sub>L,ef</sub> [V]";
        label_vp = "Tensão de Linha de Pico V<sub>L,p</sub> [V]";
      }

      let inputsHTML = `
        <div class="grid-2">
          <div class="form-group">
            <label for="input-vrms">${label_vrms}</label>
            <input type="number" id="input-vrms" step="any" value="${def_vrms}" required>
          </div>
          <div class="form-group">
            <label for="input-vp">${label_vp}</label>
            <input type="number" id="input-vp" step="any" value="${def_vp}" required>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label for="input-freq">Frequência da Rede f [Hz]</label>
            <input type="number" id="input-freq" step="any" value="${def_freq}" required>
          </div>
          <div class="form-group">
            <label for="input-omega">Freq. Angular ω [rad/s]</label>
            <input type="number" id="input-omega" step="any" value="${def_omega}" required>
          </div>
        </div>
      `;


      if (cat === "conversores_cc_cc") {
        if (topologia === "buck_mcc") {
          inputsHTML = `
            <div class="card-subtitle" style="margin-bottom: 12px; padding: 8px 12px; background: rgba(56, 189, 248, 0.1); border-left: 3px solid #38bdf8; border-radius: 4px; font-size: 0.82rem; color: #7dd3fc;">
              <strong>💡 Parâmetros pré-carregados do Exercício Resolvido (Slide 29):</strong> Vg = 15 V, Vo = 5 V, Po = 20 W, fs = 70 kHz, &Delta;iL = 25% (1 A), &Delta;Vo = 1% (50 mV).
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-vg">Tensão de Entrada V<sub>g</sub> [V]</label>
                <input type="number" id="input-vg" step="any" value="15" required>
              </div>
              <div class="form-group">
                <label for="input-vo">Tensão de Saída Desejada V<sub>o</sub> [V]</label>
                <input type="number" id="input-vo" step="any" value="5" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-po">Potência Nominal na Carga P<sub>o</sub> [W]</label>
                <input type="number" id="input-po" step="any" value="20" required>
              </div>
              <div class="form-group">
                <label for="input-fs">Frequência de Comutação f<sub>s</sub> [kHz]</label>
                <input type="number" id="input-fs" step="any" value="70" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-delta-il">Ondulação de Corrente no Indutor &Delta;i<sub>L</sub> [% de I<sub>o</sub>]</label>
                <input type="number" id="input-delta-il" step="any" value="25" min="1" max="100" required>
              </div>
              <div class="form-group">
                <label for="input-delta-vo">Ondulação de Tensão de Saída &Delta;v<sub>o</sub> [% de V<sub>o</sub>]</label>
                <input type="number" id="input-delta-vo" step="any" value="1" min="0.01" max="20" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-l-dcdc">Indutância L [&micro;H] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-l-dcdc" step="any" value="0">
              </div>
              <div class="form-group">
                <label for="input-c-dcdc">Capacitância C [&micro;F] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-c-dcdc" step="any" value="0">
              </div>
            </div>
          `;
        } else if (topologia === "buck_mcd") {
          inputsHTML = `
            <div class="card-subtitle" style="margin-bottom: 12px; padding: 8px 12px; background: rgba(227, 179, 65, 0.1); border-left: 3px solid #e3b341; border-radius: 4px; font-size: 0.82rem; color: #f2cc60;">
              <strong>💡 Operação em Condução Descontínua (MCD - Slides 30 a 35):</strong> A indutância L é menor que a crítica (L &lt; Lcrit), fazendo com que a corrente no indutor se anule a cada ciclo.
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-vg">Tensão de Entrada V<sub>g</sub> [V]</label>
                <input type="number" id="input-vg" step="any" value="24" required>
              </div>
              <div class="form-group">
                <label for="input-d-dcdc">Razão Cíclica Imposta D (0 a 1)</label>
                <input type="number" id="input-d-dcdc" step="any" value="0.4" min="0.01" max="0.99" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-r">Resistência de Carga R [&Omega;]</label>
                <input type="number" id="input-r" step="any" value="20" required>
              </div>
              <div class="form-group">
                <label for="input-fs">Frequência de Comutação f<sub>s</sub> [kHz]</label>
                <input type="number" id="input-fs" step="any" value="50" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-l-dcdc">Indutância L [&micro;H]</label>
                <input type="number" id="input-l-dcdc" step="any" value="30" required>
              </div>
              <div class="form-group">
                <label for="input-c-dcdc">Capacitância de Filtro C [&micro;F]</label>
                <input type="number" id="input-c-dcdc" step="any" value="47" required>
              </div>
            </div>
          `;
        } else if (topologia === "boost_mcc") {
          inputsHTML = `
            <div class="card-subtitle" style="margin-bottom: 12px; padding: 8px 12px; background: rgba(46, 160, 67, 0.1); border-left: 3px solid #2ea043; border-radius: 4px; font-size: 0.82rem; color: #56d364;">
              <strong>💡 Conversor Boost em MCC (Slides 41 a 50):</strong> Elevador de tensão (Vo &gt; Vg). Ganho estático: Vo/Vg = 1 / (1 - D).
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-vg">Tensão de Entrada V<sub>g</sub> [V]</label>
                <input type="number" id="input-vg" step="any" value="12" required>
              </div>
              <div class="form-group">
                <label for="input-vo">Tensão de Saída Desejada V<sub>o</sub> [V]</label>
                <input type="number" id="input-vo" step="any" value="24" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-po">Potência Nominal na Carga P<sub>o</sub> [W]</label>
                <input type="number" id="input-po" step="any" value="48" required>
              </div>
              <div class="form-group">
                <label for="input-fs">Frequência de Comutação f<sub>s</sub> [kHz]</label>
                <input type="number" id="input-fs" step="any" value="50" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-delta-il">Ondulação de Corrente &Delta;i<sub>L</sub> [% de I<sub>in</sub>]</label>
                <input type="number" id="input-delta-il" step="any" value="20" min="1" max="100" required>
              </div>
              <div class="form-group">
                <label for="input-delta-vo">Ondulação de Tensão de Saída &Delta;v<sub>o</sub> [% de V<sub>o</sub>]</label>
                <input type="number" id="input-delta-vo" step="any" value="1" min="0.01" max="20" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-l-dcdc">Indutância L [&micro;H] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-l-dcdc" step="any" value="0">
              </div>
              <div class="form-group">
                <label for="input-c-dcdc">Capacitância C [&micro;F] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-c-dcdc" step="any" value="0">
              </div>
            </div>
          `;
        } else if (topologia === "buck_boost_mcc") {
          inputsHTML = `
            <div class="card-subtitle" style="margin-bottom: 12px; padding: 8px 12px; background: rgba(240, 136, 62, 0.1); border-left: 3px solid #f0883e; border-radius: 4px; font-size: 0.82rem; color: #ffb454;">
              <strong>💡 Conversor Buck-Boost em MCC (Slides 53 a 64):</strong> Abaixador/Elevador com inversão de polaridade. |Vo/Vg| = D / (1 - D).
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-vg">Tensão de Entrada V<sub>g</sub> [V]</label>
                <input type="number" id="input-vg" step="any" value="20" required>
              </div>
              <div class="form-group">
                <label for="input-vo">Módulo da Tensão de Saída |V<sub>o</sub>| [V]</label>
                <input type="number" id="input-vo" step="any" value="12" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-po">Potência Nominal na Carga P<sub>o</sub> [W]</label>
                <input type="number" id="input-po" step="any" value="36" required>
              </div>
              <div class="form-group">
                <label for="input-fs">Frequência de Comutação f<sub>s</sub> [kHz]</label>
                <input type="number" id="input-fs" step="any" value="60" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-delta-il">Ondulação de Corrente &Delta;i<sub>L</sub> [% de I<sub>L</sub>]</label>
                <input type="number" id="input-delta-il" step="any" value="25" min="1" max="100" required>
              </div>
              <div class="form-group">
                <label for="input-delta-vo">Ondulação de Tensão de Saída &Delta;v<sub>o</sub> [% de |V<sub>o</sub>|]</label>
                <input type="number" id="input-delta-vo" step="any" value="1" min="0.01" max="20" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-l-dcdc">Indutância L [&micro;H] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-l-dcdc" step="any" value="0">
              </div>
              <div class="form-group">
                <label for="input-c-dcdc">Capacitância C [&micro;F] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-c-dcdc" step="any" value="0">
              </div>
            </div>
          `;
        }
      }
      if (cat === "conversores_cc_cc_isolados") {
        if (topologia === "flyback_mcc") {
          inputsHTML = `
            <div class="card-subtitle" style="margin-bottom: 12px; padding: 8px 12px; background: rgba(163, 113, 247, 0.12); border-left: 3px solid #a371f7; border-radius: 4px; font-size: 0.82rem; color: #d2a8ff;">
              <strong>Parâmetros pré-carregados do Exercício da Aula (Flyback MCC):</strong> V<sub>G</sub> = 80 V, V<sub>o</sub> = 12 V, R = 2 &Omega;, D = 0,43, f<sub>s</sub> = 200 kHz, &Delta;V<sub>C</sub> = 0,5% de V<sub>o</sub>, &Delta;i<sub>L</sub> = 10% de I<sub>L</sub>.
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-vg">Tensão de Entrada V<sub>G</sub> [V]</label>
                <input type="number" id="input-vg" step="any" value="80" required>
              </div>
              <div class="form-group">
                <label for="input-vo">Tensão de Saída V<sub>o</sub> [V]</label>
                <input type="number" id="input-vo" step="any" value="12" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-r">Resistência de Carga R [&Omega;]</label>
                <input type="number" id="input-r" step="any" value="2" min="0.01" required>
              </div>
              <div class="form-group">
                <label for="input-d-dcdc">Razão Cíclica D (0 a 1)</label>
                <input type="number" id="input-d-dcdc" step="any" value="0.43" min="0.05" max="0.95" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-fs">Frequência de Comutação f<sub>s</sub> [kHz]</label>
                <input type="number" id="input-fs" step="any" value="200" required>
              </div>
              <div class="form-group">
                <label for="input-delta-il">Ondulação de Corrente &Delta;i<sub>L</sub> [% de I<sub>L</sub>]</label>
                <input type="number" id="input-delta-il" step="any" value="10" min="1" max="100" required>
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-delta-vo">Ondulação de Tensão &Delta;V<sub>C</sub> [% de V<sub>o</sub>]</label>
                <input type="number" id="input-delta-vo" step="any" value="0.5" min="0.01" max="20" required>
              </div>
              <div class="form-group">
                <label for="input-l-dcdc">Indutância L [&micro;H] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-l-dcdc" step="any" value="0">
              </div>
            </div>
            <div class="grid-2">
              <div class="form-group">
                <label for="input-c-dcdc">Capacitância C [&micro;F] (0 = Auto-Dimensionar)</label>
                <input type="number" id="input-c-dcdc" step="any" value="0">
              </div>
            </div>
          `;
        }
      }
      if (cat === "conversores_cc_ca") {
        inputsHTML = `
          <div class="form-group">
            <label for="input-vrms">Tensão CC de Alimentação V<sub>CC</sub> [V]</label>
            <input type="number" id="input-vrms" step="any" value="400" required>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label for="input-freq">Frequência Fundamental de Saída f₁ [Hz]</label>
              <input type="number" id="input-freq" step="any" value="${def_freq}" required>
            </div>
            <div class="form-group">
              <label for="input-omega">Freq. Angular Fundamental ω₁ [rad/s]</label>
              <input type="number" id="input-omega" step="any" value="${def_omega}" required>
            </div>
          </div>
        `;
      }

      if (topologia === "mono_meia_onda_r") {
        inputsHTML += `
          <div class="form-group">
            <label for="input-r">Resistência de Carga R [Ω]</label>
            <input type="number" id="input-r" step="any" value="12" required>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_rl") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="100" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.1" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_rl_roda_livre") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="100" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.1" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_rle") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="12" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.1" required>
            </div>
          </div>
          <div class="form-group">
            <label for="input-e">Tensão da Bateria/FEM E [V]</label>
            <input type="number" id="input-e" step="any" value="36" required>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_rc") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-p0">Potência Desejada na Carga P<sub>o</sub> [W]</label>
              <input type="number" id="input-p0" step="any" value="100" required>
            </div>
            <div class="form-group">
              <label for="input-ripple">Ondulação Desejada ΔV<sub>o</sub> [% de V<sub>p</sub>]</label>
              <input type="number" id="input-ripple" step="any" value="5" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_ponte_r") {
        inputsHTML += `
          <div class="form-group">
            <label for="input-r">Resistência de Carga R [Ω]</label>
            <input type="number" id="input-r" step="any" value="80" required>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_tap_r") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-n">Relação de Espiras N = N1 / N2</label>
              <input type="number" id="input-n" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_ponte_rl") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.06" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_ponte_re") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-e">Tensão da Bateria/FEM E [V]</label>
              <input type="number" id="input-e" step="any" value="100" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_ponte_rle") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.1" required>
            </div>
          </div>
          <div class="form-group">
            <label for="input-e">Tensão da Bateria/FEM E [V]</label>
            <input type="number" id="input-e" step="any" value="72" required>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_controlado_r") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-alpha">Ângulo de Disparo α [°]</label>
              <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="180" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_controlado_rl") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.0607" required>
            </div>
          </div>
          <div class="form-group">
            <label for="input-alpha">Ângulo de Disparo α [°]</label>
            <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="180" required>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_controlado_rl_roda_livre") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.06" required>
            </div>
          </div>
          <div class="form-group">
            <label for="input-alpha">Ângulo de Disparo α [°]</label>
            <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="180" required>
          </div>
        `;
      } else if (topologia === "mono_meia_onda_controlado_rle") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.05" required>
            </div>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label for="input-e">Tensão da Bateria/FEM E [V]</label>
              <input type="number" id="input-e" step="any" value="50" required>
            </div>
            <div class="form-group">
              <label for="input-alpha">Ângulo de Disparo α [°]</label>
              <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="180" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_controlado_r") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="20" required>
            </div>
            <div class="form-group">
              <label for="input-alpha">Ângulo de Disparo α [°]</label>
              <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="180" required>
            </div>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_controlado_rl") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;">
                <label for="input-l" style="margin-bottom: 0;">Indutância L [H]</label>
                <button type="button" class="btn-table-tag" onclick="aplicarIndutorCritico()" style="font-size: 0.72rem; padding: 2px 7px; background: rgba(56, 139, 253, 0.15); border: 1px solid #388bfd; color: #58a6ff; font-weight: 600; cursor: pointer; border-radius: 4px;" title="Calcular o indutor crítico (Lcrit) e resolver o memorial no modo de condução crítico">
                  🎯 Calcular Lcrit e Resolver
                </button>
              </div>
              <input type="number" id="input-l" step="any" value="0.06" required>
            </div>
          </div>
          <div class="form-group">
            <label for="input-alpha">Ângulo de Disparo α [°]</label>
            <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="180" required>
          </div>
        `;
      } else if (topologia === "mono_onda_completa_controlado_rle") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância L [H]</label>
              <input type="number" id="input-l" step="any" value="0.06" required>
            </div>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label for="input-e">Tensão da Bateria/FEM E [V]</label>
              <input type="number" id="input-e" step="any" value="50" required>
            </div>
            <div class="form-group">
              <label for="input-alpha">Ângulo de Disparo α [°]</label>
              <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="180" required>
            </div>
          </div>
        `;
      } else if (topologia === "tri_meia_onda_r") {
        inputsHTML += `
          <div class="form-group">
            <label for="input-r">Resistência de Carga R [Ω]</label>
            <input type="number" id="input-r" step="any" value="14" required>
          </div>
        `;
      } else if (topologia === "tri_ponte_completa_r") {
        inputsHTML += `
          <div class="form-group">
            <label for="input-r">Resistência de Carga R [Ω]</label>
            <input type="number" id="input-r" step="any" value="20" required>
          </div>
        `;
      } else if (topologia === "tri_meia_onda_controlado_r") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="20" required>
            </div>
            <div class="form-group">
              <label for="input-alpha">Ângulo de Disparo α [°]</label>
              <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="150" required>
            </div>
          </div>
        `;
      } else if (topologia === "tri_ponte_controlado_r") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="14" required>
            </div>
            <div class="form-group">
              <label for="input-alpha">Ângulo de Disparo α [°]</label>
              <input type="number" id="input-alpha" step="any" value="${def_alpha}" min="0" max="120" required>
            </div>
          </div>
        `;
      } else if (topologia === "inversor_meia_ponte_r" || topologia === "inversor_ponte_completa_r") {
        inputsHTML += `
          <div class="form-group">
            <label for="input-r">Resistência de Carga R [Ω]</label>
            <input type="number" id="input-r" step="any" value="10" required>
          </div>
        `;
      } else if (topologia === "inversor_meia_ponte_rl" || topologia === "inversor_ponte_completa_rl") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância de Carga L [H]</label>
              <input type="number" id="input-l" step="any" value="0.01" required>
            </div>
          </div>
        `;
      } else if (topologia === "inversor_ponte_spwm_bipolar" || topologia === "inversor_ponte_spwm_unipolar") {
        inputsHTML += `
          <div class="grid-2">
            <div class="form-group">
              <label for="input-ma">Índice de Modulação de Amplitude m<sub>a</sub> (0 &lt; m<sub>a</sub> ≤ 1)</label>
              <input type="number" id="input-ma" step="0.05" min="0.05" max="1" value="0.8" required>
            </div>
            <div class="form-group">
              <label for="input-mf">Razão de Frequência m<sub>f</sub> (f<sub>s</sub> / f<sub>1</sub>, ímpar)</label>
              <input type="number" id="input-mf" step="2" min="3" max="99" value="21" required>
            </div>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label for="input-r">Resistência de Carga R [Ω]</label>
              <input type="number" id="input-r" step="any" value="10" required>
            </div>
            <div class="form-group">
              <label for="input-l">Indutância de Carga L [H]</label>
              <input type="number" id="input-l" step="any" value="0.01" required>
            </div>
          </div>
        `;
      }

      // Parâmetros do diodo opcionais com caixa de seleção (checkbox)
      inputsHTML += `
        <div class="form-group" style="margin-top: 10px; margin-bottom: 8px;">
          <label style="display: flex; align-items: center; gap: 8px; cursor: pointer; color: #58a6ff; font-weight: 600; font-size: 0.9rem; user-select: none;">
            <input type="checkbox" id="check-diodo" style="width: 16px; height: 16px; cursor: pointer; accent-color: #238636;">
            Informar parâmetros reais dos semicondutores (V<sub>T0</sub>, R<sub>D</sub>, R<sub>JA</sub>, T<sub>A</sub>)
          </label>
        </div>

        <div id="container-diodo-real" style="display: none; padding: 12px; background: rgba(22, 27, 34, 0.7); border: 1px dashed var(--input-border); border-radius: 6px; margin-bottom: 14px;">
          <div class="grid-2">
            <div class="form-group">
              <label for="input-vto">Tensão de Limiar V<sub>T0</sub> [V]</label>
              <input type="number" id="input-vto" step="any" value="1.2">
            </div>
            <div class="form-group">
              <label for="input-rd">Resistência Interna R<sub>D</sub> [Ω]</label>
              <input type="number" id="input-rd" step="any" value="0.5">
            </div>
          </div>
          <div class="grid-2">
            <div class="form-group">
              <label for="input-rja">Resistência Térmica R<sub>JA</sub> [°C/W]</label>
              <input type="number" id="input-rja" step="any" value="20">
            </div>
            <div class="form-group">
              <label for="input-ta">Temperatura Ambiente T<sub>A</sub> [°C]</label>
              <input type="number" id="input-ta" step="any" value="25">
            </div>
          </div>
        </div>
      `;

      container.innerHTML = inputsHTML;
      configurarSincronizacaoEntradas();

      // 3. EXECUTA O CÁLCULO E PLOTA O GRÁFICO AUTOMATICAMENTE NA SELEÇÃO
      executarCalculo();

      // Atualiza a URL com a topologia ativa para manter a mesma tela ao pressionar F5
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, "", `#calculadora/${encodeURIComponent(topologia)}`);
      }
      fecharTodosDrawers();
    }

    function configurarSincronizacaoEntradas() {
      const inputVrms = document.getElementById("input-vrms");
      const inputVp = document.getElementById("input-vp");
      const inputFreq = document.getElementById("input-freq");
      const inputOmega = document.getElementById("input-omega");
      const chkDiodo = document.getElementById("check-diodo");

      if (inputVrms && inputVp) {
        inputVrms.addEventListener("input", function() {
          const v = parseFloat(this.value);
          if (!isNaN(v)) {
            inputVp.value = (v * Math.SQRT2).toFixed(2);
          }
        });
        inputVp.addEventListener("input", function() {
          const v = parseFloat(this.value);
          if (!isNaN(v)) {
            inputVrms.value = (v / Math.SQRT2).toFixed(2);
          }
        });
      }

      if (inputFreq && inputOmega) {
        inputFreq.addEventListener("input", function() {
          const f = parseFloat(this.value);
          if (!isNaN(f)) {
            inputOmega.value = (2 * Math.PI * f).toFixed(2);
          }
        });
        inputOmega.addEventListener("input", function() {
          const w = parseFloat(this.value);
          if (!isNaN(w)) {
            inputFreq.value = (w / (2 * Math.PI)).toFixed(2);
          }
        });
      }

      if (chkDiodo) {
        chkDiodo.addEventListener("change", function() {
          const box = document.getElementById("container-diodo-real");
          if (box) {
            box.style.display = this.checked ? "block" : "none";
          }
        });
      }
    }


    // Gerenciamento de Tema (Modo Escuro / Modo Claro)
    function alternarTema() {
      const isLight = document.body.classList.toggle("light-mode");
      const theme = isLight ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("calculadora_tema", theme);

      const icon = document.getElementById("theme-icon");
      const text = document.getElementById("theme-text");
      if (icon && text) {
        icon.textContent = isLight ? "🌙" : "☀️";
        text.textContent = isLight ? "Modo Escuro" : "Modo Claro";
      }

      if (window.ultimoPlotData && window.atualizarGrafico) {
        window.atualizarGrafico(window.ultimoPlotData);
      }
    }
    window.alternarTema = alternarTema;

    (function aplicarTemaInicial() {
      const temaSalvo = localStorage.getItem("calculadora_tema");
      if (temaSalvo === "light") {
        document.body.classList.add("light-mode");
        document.documentElement.setAttribute("data-theme", "light");
        const icon = document.getElementById("theme-icon");
        const text = document.getElementById("theme-text");
        if (icon && text) {
          icon.textContent = "🌙";
          text.textContent = "Modo Escuro";
        }
      }
    })();

// Expor handlers inline para o DOM
window.toggleGuiaCircuitos = toggleGuiaCircuitos;
window.atualizarSubmodelos = atualizarSubmodelos;
window.atualizarInterface = atualizarInterface;
window.executarCalculo = executarCalculo;
window.toggleTabelaBeta = toggleTabelaBeta;
window.toggleTabelaPuchlowski = toggleTabelaPuchlowski;
window.mostrarPuchlowskiAba = mostrarPuchlowskiAba;
window.gerarTabelaPuchlowskiHTML = gerarTabelaPuchlowskiHTML;
window.obterPuchlowski = obterPuchlowski;
window.filtrarCanais = filtrarCanais;
window.exportarCSV = exportarCSV;
window.salvarOsciloscopioPNG = salvarOsciloscopioPNG;
window.atualizarGrafico = atualizarGrafico;
window.toggleFormatoMeasure = toggleFormatoMeasure;
window.TABELA_BETA = TABELA_BETA;
window.TABELA_IEFP = TABELA_IEFP;
window.TABELA_IEFP_RODA_LIVRE = TABELA_IEFP_RODA_LIVRE;
window.TABELA_PUCHLOWSKI_IEFP = TABELA_PUCHLOWSKI_IEFP;
window.TABELA_PUCHLOWSKI_BETA = TABELA_PUCHLOWSKI_BETA;
window.TABELA_RODA_LIVRE_IEF = TABELA_RODA_LIVRE_IEF;
window.TABELA_RODA_LIVRE_IG_EFP = TABELA_RODA_LIVRE_IG_EFP;
window.toggleTabelaRodaLivre = toggleTabelaRodaLivre;
window.mostrarRodaLivreAba = mostrarRodaLivreAba;
window.gerarTabelaRodaLivreHTML = gerarTabelaRodaLivreHTML;
window.obterIefRodaLivre = obterIefRodaLivre;
window.obterIgEfpRodaLivre = obterIgEfpRodaLivre;
window.toggleAbacoRLE = toggleAbacoRLE;
window.toggleAbacoIefp = toggleAbacoIefp;
window.gerarAbacoIefpSVG = gerarAbacoIefpSVG;
window.calcularIefpParametrizado = calcularIefpParametrizado;
window.gerarAbacoPuchlowskiSVG = gerarAbacoPuchlowskiSVG;
function aplicarIndutorCritico() {
  const rInput = document.getElementById("input-r");
  const aInput = document.getElementById("input-alpha");
  const fInput = document.getElementById("input-freq");
  const lInput = document.getElementById("input-l");
  if (!rInput || !aInput || !lInput) return;

  const R = parseFloat(rInput.value) || 10;
  const alpha = parseFloat(aInput.value) || 40;
  const f = fInput ? (parseFloat(fInput.value) || 60) : 60;
  const omega = 2 * Math.PI * f;
  const a_rad = (alpha * Math.PI) / 180;

  // Condição de condução crítica para onda completa RL: phi = alpha -> Lcrit = (R * tan(alpha)) / omega
  const L_crit = (R * Math.tan(a_rad)) / omega;
  lInput.value = L_crit.toFixed(5);

  // Executa o cálculo e gera o memorial completo
  executarCalculo();

  // Scroll suave até o memorial de cálculo
  setTimeout(() => {
    const mem = document.getElementById("box-memorial") || document.getElementById("card-resultados");
    if (mem) {
      mem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, 60);
}
window.aplicarIndutorCritico = aplicarIndutorCritico;

let lista1P2Renderizada = false;
let lista2P2Renderizada = false;
let lista3P2Renderizada = false;
let aulasSalaRenderizada = false;
let slidesP2Renderizada = false;

function atualizarHashRota(aba, subItem) {
  if (!window.history || !window.history.replaceState) return;
  const hashAlvo = subItem !== undefined && subItem !== null && subItem !== ""
    ? `#${aba}/${encodeURIComponent(String(subItem))}`
    : `#${aba}`;
  if (window.location.hash !== hashAlvo) {
    window.history.replaceState(null, "", hashAlvo);
  }
}

function navegarAbaPrincipal(event, aba) {
  // Permite abrir em nova guia com Ctrl+Clique, Cmd+Clique, Shift+Clique ou botão do meio
  if (event && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0)) {
    return true;
  }
  if (event) event.preventDefault();
  alternarAbaPrincipal(aba, true);
  return false;
}

function alternarAbaPrincipal(aba, atualizarUrl = true) {
  fecharTodosDrawers();
  const secCalc = document.getElementById("secao-calculadora");
  const secSlides = document.getElementById("secao-slides-p2");
  const secAulas = document.getElementById("secao-aulas-sala");
  const secLista1 = document.getElementById("secao-lista1-p2");
  const secLista2 = document.getElementById("secao-lista2-p2");
  const secLista3 = document.getElementById("secao-lista3-p2");
  const btnCalc = document.getElementById("tab-btn-calculadora");
  const btnSlides = document.getElementById("tab-btn-slides-p2");
  const btnAulas = document.getElementById("tab-btn-aulas-sala");
  const btnLista1 = document.getElementById("tab-btn-lista1-p2");
  const btnLista2 = document.getElementById("tab-btn-lista2-p2");
  const btnLista3 = document.getElementById("tab-btn-lista3-p2");
  if (!secCalc) return;

  secCalc.style.display = "none";
  if (secSlides) secSlides.style.display = "none";
  if (secAulas) secAulas.style.display = "none";
  if (secLista1) secLista1.style.display = "none";
  if (secLista2) secLista2.style.display = "none";
  if (secLista3) secLista3.style.display = "none";
  if (btnCalc) btnCalc.classList.remove("active");
  if (btnSlides) btnSlides.classList.remove("active");
  if (btnAulas) btnAulas.classList.remove("active");
  if (btnLista1) btnLista1.classList.remove("active");
  if (btnLista2) btnLista2.classList.remove("active");
  if (btnLista3) btnLista3.classList.remove("active");

  let abaFinal = "calculadora";

  if (aba === "slides_p2" && secSlides) {
    abaFinal = "slides_p2";
    secSlides.style.display = "block";
    if (btnSlides) btnSlides.classList.add("active");
    if (!slidesP2Renderizada) {
      renderizarSlidesP2();
      slidesP2Renderizada = true;
    }
  } else if (aba === "aulas_sala" && secAulas) {
    abaFinal = "aulas_sala";
    secAulas.style.display = "block";
    if (btnAulas) btnAulas.classList.add("active");
    if (!aulasSalaRenderizada) {
      renderizarAulasSala();
      aulasSalaRenderizada = true;
    }
  } else if (aba === "lista1_p2" && secLista1) {
    abaFinal = "lista1_p2";
    secLista1.style.display = "block";
    if (btnLista1) btnLista1.classList.add("active");
    if (!lista1P2Renderizada) {
      renderizarLista1P2();
      lista1P2Renderizada = true;
    }
  } else if (aba === "lista2_p2" && secLista2) {
    abaFinal = "lista2_p2";
    secLista2.style.display = "block";
    if (btnLista2) btnLista2.classList.add("active");
    if (!lista2P2Renderizada) {
      renderizarLista2P2();
      lista2P2Renderizada = true;
    }
  } else if (aba === "lista3_p2" && secLista3) {
    abaFinal = "lista3_p2";
    secLista3.style.display = "block";
    if (btnLista3) btnLista3.classList.add("active");
    if (!lista3P2Renderizada) {
      renderizarLista3P2();
      lista3P2Renderizada = true;
    }
  } else {
    abaFinal = "calculadora";
    secCalc.style.display = "block";
    if (btnCalc) btnCalc.classList.add("active");
  }

  if (atualizarUrl) {
    if (abaFinal === "calculadora") {
      const topAtual = document.getElementById("select-topologia")?.value || "";
      atualizarHashRota("calculadora", topAtual);
    } else {
      atualizarHashRota(abaFinal);
    }
  }
}

function aplicarSimulacaoDCDC(cfg) {
  if (!cfg) return;

  alternarAbaPrincipal("calculadora");

  const selCat = document.getElementById("select-categoria");
  const selTop = document.getElementById("select-topologia");
  if (selCat) {
    selCat.value = cfg.categoria || "conversores_cc_cc";
    atualizarSubmodelos();
  }
  if (selTop) {
    selTop.value = cfg.topologia;
    atualizarInterface();
  }

  const setVal = (elId, val) => {
    if (val === undefined || val === null) return;
    const el = document.getElementById(elId);
    if (el) el.value = val;
  };
  setVal("input-vg", cfg.vg);
  setVal("input-vo", cfg.vo);
  setVal("input-po", cfg.po);
  setVal("input-r", cfg.r);
  setVal("input-d-dcdc", cfg.d);
  setVal("input-fs", cfg.fs);
  setVal("input-delta-il", cfg.dil);
  setVal("input-delta-vo", cfg.dvo);
  setVal("input-l-dcdc", 0);
  setVal("input-c-dcdc", 0);

  executarCalculo();

  setTimeout(() => {
    const res = document.getElementById("card-resultados");
    if (res) res.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 80);
}

function simularExercicioLista1P2(id) {
  aplicarSimulacaoDCDC(obterConfigSimulacaoLista1P2(id));
}

function simularExercicioLista2P2(id) {
  aplicarSimulacaoDCDC(obterConfigSimulacaoLista2P2(id));
}

function simularExercicioLista3P2(id) {
  aplicarSimulacaoDCDC(obterConfigSimulacaoLista3P2(id));
}

function simularExercicioAulasSala(id) {
  aplicarSimulacaoDCDC(obterConfigSimulacaoAulasSala(id));
}

function simularTopologiaSlidesP2(id) {
  aplicarSimulacaoDCDC(obterConfigSimulacaoSlidesP2(id));
}

function isTelaDrawer() {
  return window.innerWidth <= 960;
}

function atualizarBackdropDrawer() {
  const backdrop = document.getElementById("sidebar-backdrop");
  if (!backdrop) return;
  const algumAberto = !!document.querySelector(".calc-workspace.drawer-open, .study-workspace.drawer-open");
  backdrop.classList.toggle("visible", algumAberto);
}

function fecharTodosDrawers() {
  document.querySelectorAll(".calc-workspace.drawer-open, .study-workspace.drawer-open")
    .forEach(el => el.classList.remove("drawer-open"));
  atualizarBackdropDrawer();
}

function rolarParaTopoConteudo(sectionId) {
  const sec = document.getElementById(sectionId);
  if (!sec) return;
  const content = sec.querySelector(".study-content") || sec;
  if (content.scrollTop) content.scrollTop = 0;
  requestAnimationFrame(() => {
    const topo = Math.max(0, sec.getBoundingClientRect().top + window.scrollY - 12);
    window.scrollTo({ top: topo, behavior: "smooth" });
  });
}

function toggleCalcSidebar() {
  const ws = document.getElementById("calc-workspace");
  const reopenBar = document.getElementById("calc-reopen-bar");
  if (!ws) return;

  if (isTelaDrawer()) {
    ws.classList.toggle("drawer-open");
    atualizarBackdropDrawer();
    return;
  }

  const hidden = ws.classList.toggle("sidebar-hidden");
  if (reopenBar) {
    reopenBar.style.display = hidden ? "block" : "none";
  }
  setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
}

function toggleStudySidebar(sectionId) {
  const sec = document.getElementById(sectionId);
  if (!sec) return;
  const ws = sec.querySelector(".study-workspace");
  if (!ws) return;

  if (isTelaDrawer()) {
    ws.classList.toggle("drawer-open");
    atualizarBackdropDrawer();
    return;
  }

  ws.classList.toggle("sidebar-hidden");
}

function encontrarCategoriaPorTopologia(topId) {
  for (const [cat, lista] of Object.entries(topologiasPorCategoria)) {
    if (lista.some(item => item.id === topId)) return cat;
  }
  return "";
}

function restaurarRotaDaURL() {
  const raw = (window.location.hash || "").replace(/^#\/?/, "");
  if (!raw) return;

  const [aba, subEncoded] = raw.split("/");
  const sub = subEncoded ? decodeURIComponent(subEncoded) : "";

  alternarAbaPrincipal(aba, false);

  if (sub) {
    if (aba === "lista1_p2") {
      const idNum = parseInt(sub, 10);
      if (!isNaN(idNum)) selecionarExercicioLista1P2(idNum);
    } else if (aba === "lista2_p2") {
      const idNum = parseInt(sub, 10);
      if (!isNaN(idNum)) selecionarExercicioLista2P2(idNum);
    } else if (aba === "lista3_p2") {
      const idNum = parseInt(sub, 10);
      if (!isNaN(idNum)) selecionarExercicioLista3P2(idNum);
    } else if (aba === "aulas_sala") {
      const idNum = parseInt(sub, 10);
      if (!isNaN(idNum)) selecionarItemAulasSala(idNum);
    } else if (aba === "slides_p2") {
      selecionarTopologiaSlidesP2(sub);
    } else if (aba === "calculadora") {
      const cat = encontrarCategoriaPorTopologia(sub);
      if (cat) {
        const selCat = document.getElementById("select-categoria");
        const selTop = document.getElementById("select-topologia");
        if (selCat) {
          selCat.value = cat;
          atualizarSubmodelos();
        }
        if (selTop) {
          selTop.value = sub;
          atualizarInterface();
        }
      }
    }
  }
}

const flybackAnimTimers = new WeakMap();

function aplicarVisualChaveFlyback(wrap, estado) {
  if (!wrap) return;
  const svg = wrap.querySelector(".fb-svg");
  const statusEl = wrap.querySelector("[data-fb-status]");
  const btnOn = wrap.querySelector('[data-fb-btn="on"]');
  const btnOff = wrap.querySelector('[data-fb-btn="off"]');
  if (!svg) return;

  svg.setAttribute("data-state", estado);
  if (btnOn) btnOn.classList.toggle("active-on", estado === "on");
  if (btnOff) btnOff.classList.toggle("active-off", estado === "off");

  if (statusEl) {
    statusEl.classList.toggle("state-on", estado === "on");
    statusEl.classList.toggle("state-off", estado === "off");
    const txtOn = wrap.dataset.statusOn || "1ª Etapa (Q1 FECHADA): VG carrega o indutor L (iL sobe) • Diodo D bloqueado • Capacitor C alimenta R sozinho.";
    const txtOff = wrap.dataset.statusOff || "2ª Etapa (Q1 ABERTA): Fonte isolada • L descarrega via N1 → N2 • Diodo D conduz recarregando C e alimentando R.";
    statusEl.textContent = estado === "on" ? txtOn : txtOff;
  }
}

function pararAnimacaoFlyback(wrap) {
  if (!wrap) return;
  const timer = flybackAnimTimers.get(wrap);
  if (timer) {
    clearInterval(timer);
    flybackAnimTimers.delete(wrap);
  }
  const btnAuto = wrap.querySelector('[data-fb-btn="auto"]');
  if (btnAuto) {
    btnAuto.classList.remove("active-auto");
    btnAuto.innerHTML = "&#9654; Animar Ciclo";
  }
}

function setEstadoChaveFlyback(el, estado) {
  const wrap = el?.closest("[data-fb-widget]");
  if (!wrap) return;
  pararAnimacaoFlyback(wrap);
  const svg = wrap.querySelector(".fb-svg");
  const atual = svg?.getAttribute("data-state") || "on";
  const proximo = estado === "toggle" ? (atual === "on" ? "off" : "on") : estado;
  aplicarVisualChaveFlyback(wrap, proximo);
}

function toggleAnimacaoFlyback(btn) {
  const wrap = btn?.closest("[data-fb-widget]");
  if (!wrap) return;
  if (flybackAnimTimers.has(wrap)) {
    pararAnimacaoFlyback(wrap);
    return;
  }
  btn.classList.add("active-auto");
  btn.innerHTML = "&#9632; Parar Animação";
  const timer = setInterval(() => {
    if (!document.body.contains(wrap)) {
      pararAnimacaoFlyback(wrap);
      return;
    }
    const svg = wrap.querySelector(".fb-svg");
    const atual = svg?.getAttribute("data-state") || "on";
    aplicarVisualChaveFlyback(wrap, atual === "on" ? "off" : "on");
  }, 1800);
  flybackAnimTimers.set(wrap, timer);
}

window.setEstadoChaveFlyback = setEstadoChaveFlyback;
window.toggleAnimacaoFlyback = toggleAnimacaoFlyback;
window.toggleCalcSidebar = toggleCalcSidebar;
window.toggleStudySidebar = toggleStudySidebar;
window.fecharTodosDrawers = fecharTodosDrawers;
window.navegarAbaPrincipal = navegarAbaPrincipal;
window.alternarAbaPrincipal = alternarAbaPrincipal;
window.selecionarExercicioLista1P2 = (id) => {
  selecionarExercicioLista1P2(id);
  atualizarHashRota("lista1_p2", id);
  fecharTodosDrawers();
  rolarParaTopoConteudo("secao-lista1-p2");
};
window.togglePassosGlobalLista1P2 = togglePassosGlobalLista1P2;
window.togglePassoIndividualLista1P2 = togglePassoIndividualLista1P2;
window.filtrarLista1P2 = filtrarLista1P2;
window.simularExercicioLista1P2 = simularExercicioLista1P2;
window.selecionarExercicioLista2P2 = (id) => {
  selecionarExercicioLista2P2(id);
  atualizarHashRota("lista2_p2", id);
  fecharTodosDrawers();
  rolarParaTopoConteudo("secao-lista2-p2");
};
window.togglePassosGlobalLista2P2 = togglePassosGlobalLista2P2;
window.togglePassoIndividualLista2P2 = togglePassoIndividualLista2P2;
window.filtrarLista2P2 = filtrarLista2P2;
window.simularExercicioLista2P2 = simularExercicioLista2P2;
window.selecionarExercicioLista3P2 = (id) => {
  selecionarExercicioLista3P2(id);
  atualizarHashRota("lista3_p2", id);
  fecharTodosDrawers();
  rolarParaTopoConteudo("secao-lista3-p2");
};
window.togglePassosGlobalLista3P2 = togglePassosGlobalLista3P2;
window.togglePassoIndividualLista3P2 = togglePassoIndividualLista3P2;
window.filtrarLista3P2 = filtrarLista3P2;
window.simularExercicioLista3P2 = simularExercicioLista3P2;
window.selecionarItemAulasSala = (id) => {
  selecionarItemAulasSala(id);
  atualizarHashRota("aulas_sala", id);
  fecharTodosDrawers();
  rolarParaTopoConteudo("secao-aulas-sala");
};
window.togglePassosGlobalAulasSala = togglePassosGlobalAulasSala;
window.togglePassoIndividualAulasSala = togglePassoIndividualAulasSala;
window.filtrarAulasSala = filtrarAulasSala;
window.simularExercicioAulasSala = simularExercicioAulasSala;
window.selecionarTopologiaSlidesP2 = (id) => {
  selecionarTopologiaSlidesP2(id);
  atualizarHashRota("slides_p2", id);
  fecharTodosDrawers();
  rolarParaTopoConteudo("secao-slides-p2");
};
window.simularTopologiaSlidesP2 = simularTopologiaSlidesP2;

window.addEventListener("hashchange", restaurarRotaDaURL);

// Disparo inicial garantido
atualizarSubmodelos();
restaurarRotaDaURL();