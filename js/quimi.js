/**
 * QUIMI-K · Asistente virtual Quimi y sugerencias del laboratorio.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= RF012: ASISTENTE DE FLUJO INTUITIVO Y SUGERENCIAS INTELIGENTES =================
  updateRobotFlowAdvisorVisibility() {
    const btnAdvisor = document.getElementById('btnRobotFlowAdvisor');
    const btnConsult = document.getElementById('btnRobotLabConsult');

    // 1. Debe estar estrictamente en la pestaña de Simulación 2D ('tab-simulator')
    const activePane = document.querySelector('.tab-pane.active');
    const isSim2D = activePane && activePane.id === 'tab-simulator';

    // 2. Solo debe mostrarse si hay un examen o práctica asignada activa
    // En la simulación libre (Mesa 2D Libre) NO deben mostrarse ya que no están en un examen o práctica
    const isExamOrPractice = Boolean(this.activePracticalExam);
    const isAllowedInExam = isExamOrPractice && (this.activePracticalExam.allowAiAssistant !== false);

    if (isSim2D && isExamOrPractice && isAllowedInExam) {
      if (btnAdvisor) btnAdvisor.style.display = 'inline-flex';
      if (btnConsult) btnConsult.style.display = 'inline-flex';
    } else {
      if (btnAdvisor) btnAdvisor.style.display = 'none';
      if (btnConsult) btnConsult.style.display = 'none';
      this.closeRobotFlowAdvisor();
      this.closeLabConsultModal();
    }
  },

  // ================= RF011: CONSULTA CIENTÍFICA DEL LABORATORIO CON ANÁLISIS ORTOGRÁFICO =================
  openLabConsultModal() {
    if (this.activePracticalExam && this.activePracticalExam.allowAiAssistant === false) {
      this.showToast('🔒 El docente ha deshabilitado las consultas a Quimi para este examen.');
      return;
    }
    const modal = document.getElementById('modalLabConsult');
    if (!modal) return;

    const isExam = Boolean(this.activePracticalExam);
    const exam = this.activePracticalExam;
    const pIndex = this.state.currentPracticeIndex || 0;
    const practice = this.practices[pIndex] || this.practices[0];
    const labTopic = isExam ? (exam.topic || 'Neutralización Ácido-Base') : (practice ? practice.title : 'Neutralización Ácido-Base');
    const bench = this.labBench;
    const burette = (bench && bench.buretteStand) ? bench.buretteStand : { volumeAddedMl: 0 };
    const vessels = (bench && bench.vessels) ? bench.vessels : [];
    const vessel = (bench && bench.selectedVessel) || vessels[0] || null;
    const currentPh = (vessel && bench) ? bench.getVesselPH(vessel).toFixed(2) : '1.30';

    const headerTopic = document.getElementById('labConsultHeaderTopic');
    if (headerTopic) headerTopic.innerText = `Consulta del Laboratorio: ${labTopic}`;

    const summaryEl = document.getElementById('labConsultContextSummary');
    if (summaryEl) {
      summaryEl.innerText = `🔬 Laboratorio Asignado: ${isExam ? (exam.title || labTopic) : labTopic}.`;
    }

    const stateEl = document.getElementById('labConsultRealtimeState');
    if (stateEl) {
      stateEl.innerText = `pH: ${currentPh} • Titulante: ${burette.volumeAddedMl ? burette.volumeAddedMl.toFixed(1) : '0.0'} mL`;
    }

    modal.style.display = 'flex';
  },

  closeLabConsultModal() {
    const modal = document.getElementById('modalLabConsult');
    if (modal) modal.style.display = 'none';
  },

  sendLabConsultPreset(questionText) {
    this.processLabConsultQuestion(questionText);
  },

  analyzeQuestionOrthography(raw) {
    if (!raw) return { hasErrors: false, errors: [], correctedText: '' };
    
    // 1. Limpieza de comillas periféricas y espacios
    let text = raw.trim();
    const hadQuotes = /^["'«“‘]+.*["'»”’]+$/.test(text);
    text = text.replace(/^["'«“‘\s]+|["'»”’\s]+$/g, '').trim();

    const errors = [];
    if (hadQuotes) {
      errors.push('No es necesario encerrar la pregunta entre comillas al consultar al asistente.');
    }

    // Extraer signos interrogativos existentes para procesar el cuerpo léxico
    let hasOpenMark = text.startsWith('¿');
    let hasCloseMark = text.endsWith('?');
    let body = text.replace(/^[¿\s]+|[?\s]+$/g, '').trim();

    // 2. Errores léxicos y gramaticales específicos del laboratorio
    if (/\bcuanta\s+acido\b/i.test(body) || /\bcuanta\s+ácido\b/i.test(body)) {
      errors.push('"Ácido" es un sustantivo masculino; debe existir concordancia de género: "cuánto ácido" (en lugar de "cuanta ácido").');
      body = body.replace(/\bcuanta\s+acido\b/gi, 'cuánto ácido').replace(/\bcuanta\s+ácido\b/gi, 'cuánto ácido');
    }

    if (/\bsako\b/i.test(body)) {
      errors.push('En español, la forma conjugada "saco" (del verbo sacar) se escribe con "c", no con "k".');
      body = body.replace(/\bsako\b/gi, 'saco');
    }

    if (/\bhechar\b/i.test(body)) {
      errors.push('El verbo "echar" (verter, servir o agregar reactivos) se escribe sin "h" (a diferencia de "hecho", del verbo hacer).');
      body = body.replace(/\bhechar\b/gi, 'echar');
    }

    if (/\bclohidricco\b/i.test(body) || /\bcloridrico\b/i.test(body) || /\bcloridico\b/i.test(body)) {
      errors.push('La forma correcta es "clorhídrico" (con "h" intercalada y tilde en la "í" por ser palabra esdrújula).');
      body = body.replace(/\bclohidricco\b|\bcloridrico\b|\bcloridico\b/gi, 'clorhídrico');
    }

    if (/\berramientas?\b/i.test(body)) {
      errors.push('"herramienta(s)" se escribe con "h" inicial.');
      body = body.replace(/\berramientas?\b/gi, 'herramientas');
    }

    if (/\bnesesito\b/i.test(body)) {
      errors.push('Corrección ortográfica: "necesito" se escribe con "c", no con "s".');
      body = body.replace(/\bnesesito\b/gi, 'necesito');
    }

    // 3. Pronombres y adverbios interrogativos (tilde diacrítica)
    if (/^\s*que\b/i.test(body)) {
      errors.push('Al formular preguntas interrogativas, "Qué" debe llevar tilde (palabra tónica interrogativa).');
      body = body.replace(/^\s*que\b/i, 'Qué');
    } else if (/\bque\s+(pasa|ocurre|herramientas|reactivos|instrumentos|formula|hago)\b/i.test(body)) {
      errors.push('"Qué" lleva tilde diacrítica en sentido interrogativo.');
      body = body.replace(/\bque\s+(pasa|ocurre|herramientas|reactivos|instrumentos|formula|hago)\b/gi, 'qué $1');
    }

    if (/^\s*como\b/i.test(body) && !/^\s*como\s+(tal|decir|si)\b/i.test(body)) {
      errors.push('Al formular preguntas interrogativas, "Cómo" lleva tilde.');
      body = body.replace(/^\s*como\b/i, 'Cómo');
    }

    if (/^\s*cual\b/i.test(body)) {
      errors.push('El pronombre interrogativo "Cuál" debe llevar tilde.');
      body = body.replace(/^\s*cual\b/i, 'Cuál');
    }

    if (/^\s*cuales\b/i.test(body)) {
      errors.push('El pronombre interrogativo "Cuáles" debe llevar tilde.');
      body = body.replace(/^\s*cuales\b/i, 'Cuáles');
    }

    if (/^\s*cuanto\b/i.test(body) || /^\s*cuanta\b/i.test(body) || /^\s*cuantos\b/i.test(body) || /^\s*cuantas\b/i.test(body)) {
      errors.push('El pronombre interrogativo "Cuánto(s)" debe llevar tilde.');
      body = body.replace(/^\s*cuant([oa]s?)\b/i, 'Cuánt$1');
    }

    if (/\bdonde\b/i.test(body)) {
      errors.push('El adverbio interrogativo "Dónde" lleva tilde diacrítica.');
      body = body.replace(/\bdonde\b/gi, 'dónde');
    }

    if (/^\s*cuando\b/i.test(body)) {
      errors.push('El adverbio interrogativo "Cuándo" debe llevar tilde.');
      body = body.replace(/^\s*cuando\b/i, 'Cuándo');
    }

    if (/^\s*porque\b/i.test(body)) {
      errors.push('Al formular preguntas de causa o razón se escribe separado y con tilde: "Por qué" (en lugar de "porque", que se utiliza para responder).');
      body = body.replace(/^\s*porque\b/i, 'Por qué');
    }

    // 4. Acentuación y ortografía científica general
    const sciRules = [
      { pattern: /\bcombine\b/gi, fix: 'combiné', tip: '"combiné" (en tiempo pretérito) lleva tilde en la "é" por ser palabra aguda terminada en vocal.' },
      { pattern: /\bacido\b/gi, fix: 'ácido', tip: '"ácido" lleva tilde en la "á" por ser palabra esdrújula.' },
      { pattern: /\bacidos\b/gi, fix: 'ácidos', tip: '"ácidos" lleva tilde en la "á" por ser palabra esdrújula.' },
      { pattern: /\bsalio\b/gi, fix: 'salió', tip: '"salió" (en tiempo pretérito) lleva tilde en la "ó" por ser palabra aguda terminada en vocal.' },
      { pattern: /\bfomrula\b/gi, fix: 'fórmula', tip: 'Error tipográfico: se escribe "fórmula" (lleva tilde en la "ó" por ser palabra esdrújula).' },
      { pattern: /\bformula\b/gi, fix: 'fórmula', tip: '"fórmula" lleva tilde en la "ó" por ser palabra esdrújula.' },
      { pattern: /\breaccion\b/gi, fix: 'reacción', tip: '"reacción" lleva tilde en la "ó" por ser palabra aguda terminada en "n".' },
      { pattern: /\btitulacion\b/gi, fix: 'titulación', tip: '"titulación" lleva tilde en la "ó" por ser palabra aguda terminada en "n".' },
      { pattern: /\bneutralizacion\b/gi, fix: 'neutralización', tip: '"neutralización" lleva tilde en la "ó" por ser palabra aguda terminada en "n".' },
      { pattern: /\bhidroxido\b/gi, fix: 'hidróxido', tip: '"hidróxido" lleva tilde en la "ó" por ser palabra esdrújula.' },
      { pattern: /\bfenolftaleina\b/gi, fix: 'fenolftaleína', tip: '"fenolftaleína" lleva tilde en la "í" por hiato acentual.' },
      { pattern: /\balicuota\b/gi, fix: 'alícuota', tip: '"alícuota" lleva tilde en la "í" por ser palabra esdrújula.' },
      { pattern: /\bquimica\b/gi, fix: 'química', tip: '"química" lleva tilde en la "í" por ser palabra esdrújula.' },
      { pattern: /\bquimico\b/gi, fix: 'químico', tip: '"químico" lleva tilde en la "í" por ser palabra esdrújula.' },
      { pattern: /\bmatras\b/gi, fix: 'matraz', tip: '"matraz" se escribe con "z" final, no con "s".' },
      { pattern: /\bvalvula\b/gi, fix: 'válvula', tip: '"válvula" lleva tilde en la "á" por ser palabra esdrújula.' },
      { pattern: /\bmolecula\b/gi, fix: 'molécula', tip: '"molécula" lleva tilde en la "é" por ser palabra esdrújula.' },
      { pattern: /\batomo\b/gi, fix: 'átomo', tip: '"átomo" lleva tilde en la "á" por ser palabra esdrújula.' },
      { pattern: /\belectron\b/gi, fix: 'electrón', tip: '"electrón" lleva tilde en la "ó" por ser palabra aguda terminada en "n".' },
      { pattern: /\bvolumenes\b/gi, fix: 'volúmenes', tip: '"volúmenes" lleva tilde en la "ú" por ser palabra esdrújula.' }
    ];

    sciRules.forEach(r => {
      if (r.pattern.test(body)) {
        errors.push(r.tip);
        body = body.replace(r.pattern, r.fix);
      }
    });

    // 5. Normalizar signos de interrogación ¿ ... ?
    if (!hasOpenMark) {
      errors.push('En español, las preguntas deben abrirse con el signo de interrogación inicial (¿).');
    }
    if (!hasCloseMark) {
      errors.push('La pregunta debe cerrar con el signo de interrogación final (?).');
    }

    const corrected = `¿${body.charAt(0).toUpperCase() + body.slice(1)}?`;

    return {
      hasErrors: errors.length > 0,
      errors: errors,
      correctedText: corrected
    };
  },

  getLabContextualAnswer(questionText) {
    const isExam = Boolean(this.activePracticalExam);
    const exam = this.activePracticalExam;
    const pIndex = this.state.currentPracticeIndex || 0;
    const practice = this.practices[pIndex] || this.practices[0];
    const labTopic = isExam ? (exam.topic || 'Neutralización Ácido-Base') : (practice ? practice.title : 'Neutralización Ácido-Base');
    
    const bench = this.labBench;
    const vessels = (bench && bench.vessels) ? bench.vessels : [];
    const burette = (bench && bench.buretteStand) ? bench.buretteStand : { volumeAddedMl: 0, visible: false };
    const vessel = (bench && bench.selectedVessel) || vessels[0] || null;
    const currentPh = (vessel && bench) ? bench.getVesselPH(vessel).toFixed(2) : '1.30';
    const volGastado = burette.volumeAddedMl ? burette.volumeAddedMl.toFixed(1) : '0.0';

    const q = questionText.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // =========================================================================
    // 0. DELIMITACIÓN ESTRICTA DE DOMINIO: CONSULTAS FUERA DE CONTEXTO (RF011)
    // =========================================================================
    const isOutOfContext = (
      /\b(peru|lima|mexico|colombia|argentina|chile|espana|francia|paris|pais|paises|capital|continente|geografia)\b/i.test(q) ||
      /\b(donde\s+vive|donde\s+queda|donde\s+nacio|quien\s+es|quien\s+fue|quien\s+gano)\b/i.test(q) ||
      /\b(futbol|soccer|gol|messi|cr7|ronaldo|mundial|champions|partido|pelicula|cine|cancion|musica|cantante|album|netflix|videojuego|minecraft)\b/i.test(q) ||
      /\b(presidente|congreso|ministro|politica|guerra|batalla|historia|alcalde|dolar|euro|cripto|bitcoin|dinero|precio)\b/i.test(q) ||
      /\b(receta|cocinar|hamburguesa|pizza|restaurante|chiste|broma|novia|novio|amor|clima|pronostico)\b/i.test(q)
    );

    if (isOutOfContext) {
      return `
        <div style="background: #fff1f2; border: 1.5px solid #fecdd3; border-radius: 8px; padding: 0.75rem 0.95rem; color: #9f1239; font-size: 0.80rem; line-height: 1.45;">
          <div style="display: flex; align-items: center; gap: 0.4rem; font-weight: 800; font-size: 0.85rem; margin-bottom: 0.35rem; color: #be123c;">
            <span>🔒</span> <strong>Consulta Fuera de Contexto (Delimitación del Asistente):</strong>
          </div>
          <p style="margin: 0 0 0.45rem 0;">
            Como asistente especializado del laboratorio virtual, estoy delimitado para responder <strong>exclusivamente preguntas referidas al laboratorio asignado ("${labTopic}")</strong>.
          </p>
          <div style="background: #ffffff; border: 1px solid #fda4af; border-radius: 6px; padding: 0.5rem 0.65rem; color: #881337; font-size: 0.76rem; line-height: 1.4;">
            ⚠️ Tu pregunta no pertenece al ámbito científico, procedimental ni de instrumental de este laboratorio. Por favor consúltame sobre:
            <br>• <strong>Instrumental:</strong> Bureta graduada, Matraz Erlenmeyer, Sensor de pH.
            <br>• <strong>Reactivos:</strong> Ácido Clorhídrico (HCl 0.1 M), Hidróxido de Sodio (NaOH 0.1 M), Fenolftaleína.
            <br>• <strong>Procedimiento:</strong> Dosificación alícuota 25 mL, viraje rosa pálido, neutralización estequiométrica.
          </div>
        </div>
      `;
    }

    // =========================================================================
    // 1. CONSULTA ESPECÍFICA: ¿QUÉ PASA SI SOLO USO AGUA? / SIN ÁCIDO
    // =========================================================================
    const isAskingOnlyWater = (
      (q.includes('agua') && (q.includes('solo') || q.includes('solamente') || q.includes('sola') || q.includes('pura') || q.includes('sin acido'))) ||
      (q.includes('que pasa') && q.includes('agua') && !q.includes('acido')) ||
      (q.includes('puedo usar') && q.includes('agua') && !q.includes('hcl'))
    );

    if (isAskingOnlyWater) {
      return `
        <div style="font-weight: 800; color: #065f46; font-size: 0.88rem; margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.4rem;">
          <span>💧</span> <strong>¿Qué sucede si solo usas Agua en lugar de la Alícuota Ácida?</strong>
        </div>
        <p style="font-size: 0.80rem; color: #334155; margin: 0 0 0.55rem 0; line-height: 1.45;">
          En este laboratorio, el objetivo formal es titular y neutralizar una solución ácida. Si solo colocas agua destilada en el matraz ocurrirá lo siguiente:
        </p>
        <div style="display: flex; flex-direction: column; gap: 0.45rem; margin-bottom: 0.65rem;">
          <div style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #1e293b; line-height: 1.4;">
            <strong>1. Naturaleza química neutra:</strong> El agua pura o destilada tiene un <strong>pH inicial neutro de 7.00</strong>. Al no contener iones hidronio (H₃O⁺) procedentes del ácido, no hay sustancia ácida disponible para neutralizar.
          </div>
          <div style="background: #fdf2f8; border: 1.5px solid #fbcfe8; border-radius: 6px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #831843; line-height: 1.4;">
            <strong>2. Viraje inmediato falso:</strong> Si agregas fenolftaleína al agua y dejas caer <strong>una sola gota de NaOH</strong> desde la bureta, el pH saltará instantáneamente a &gt; 8.2, tiñéndose de rosa de golpe con apenas 0.05 mL consumidos.
          </div>
          <div style="background: #fef2f2; border: 1.5px solid #fecaca; border-radius: 6px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #991b1b; line-height: 1.4;">
            <strong>3. Falla en la Evaluación (ChemEngine RF007):</strong> La ficha de resultados detectará que no dosificaste los 25.0 mL de HCl requeridos, resultando en un volumen gastado anómalo y una <strong>calificación reprobatoria (C - Requiere Refuerzo)</strong>.
          </div>
        </div>
        <div style="background: #ecfdf5; border-left: 3px solid #10b981; padding: 0.45rem 0.65rem; border-radius: 4px; font-size: 0.75rem; color: #065f46;">
          💡 <strong>Acción requerida:</strong> Vacía el matraz y vierte exactamente la alícuota de <strong>25.0 mL de Ácido Clorhídrico (HCl 0.1 M)</strong> desde el estante derecho antes de comenzar la titulación.
        </div>
      `;
    }

    // =========================================================================
    // 2. CONSULTA ESPECÍFICA: DÓNDE OBTENER REACTIVOS / INSTRUMENTOS ("DÓNDE LO SACO")
    // =========================================================================
    const isAskingWhereToGet = (
      q.includes('donde') || q.includes('saco') || q.includes('sako') || q.includes('sacar') ||
      q.includes('encuentr') || q.includes('ubico') || q.includes('consigo') || q.includes('obtener')
    ) && (
      q.includes('acido') || q.includes('hidroxido') || q.includes('hcl') || q.includes('naoh') ||
      q.includes('fenolftalein') || q.includes('reactivo') || q.includes('matraz') || q.includes('bureta') ||
      q.includes('material') || q.includes('instrument')
    );

    if (isAskingWhereToGet) {
      return `
        <div style="font-weight: 800; color: #065f46; font-size: 0.88rem; margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.4rem;">
          <span>📍</span> <strong>Ubicación de Reactivos e Instrumental en la Mesa Virtual:</strong>
        </div>
        <div style="display: flex; flex-direction: column; gap: 0.45rem; margin-bottom: 0.65rem;">
          <div style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #1e293b; line-height: 1.4;">
            🔴 <strong>Ácido Clorhídrico (HCl 0.1 M):</strong><br>
            Se encuentra en el <strong>Estante de Reactivos (panel lateral derecho)</strong>. Al hacer un solo clic sobre el frasco de HCl con el matraz en mesa, se vierte automáticamente la alícuota exacta de 25.0 mL.
          </div>
          <div style="background: #eff6ff; border: 1.5px solid #bfdbfe; border-radius: 6px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #1e40af; line-height: 1.4;">
            🔵 <strong>Hidróxido de Sodio (NaOH 0.1 M):</strong><br>
            <strong>No viene en frasco suelto</strong>: Ya se encuentra <strong>precargado dentro de la Bureta Graduada (50 mL)</strong> en el centro de la mesa. Si se agota, puedes recargarla pulsando el botón azul <strong>[🔄 Recargar Bureta]</strong> en la barra superior.
          </div>
          <div style="background: #fdf4ff; border: 1.5px solid #f0abfc; border-radius: 6px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #701a75; line-height: 1.4;">
            🟡 <strong>Indicador Fenolftaleína:</strong><br>
            Ubicado en el <strong>Estante de Reactivos (panel derecho)</strong> en frasco gotero amarillo. Un clic agrega las 3 gotas necesarias.
          </div>
          <div style="background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 6px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #334155; line-height: 1.4;">
            ⚗️ <strong>Matraz Erlenmeyer e Instrumental:</strong><br>
            Ubicado en el <strong>Estante de Instrumental (panel lateral izquierdo)</strong>. Haz clic sobre el matraz de 250 mL para colocarlo sobre la mesa 2D.
          </div>
        </div>
        <div style="background: #f0fdf4; border-left: 3px solid #10b981; padding: 0.4rem 0.65rem; border-radius: 4px; font-size: 0.75rem; color: #065f46;">
          🎯 <strong>Tip:</strong> Si el matraz ya está en mesa, asegúrate de alinearlo bajo la bureta con el botón [🎯 Alinear Matraz].
        </div>
      `;
    }

    // =========================================================================
    // 3. CONSULTA ESPECÍFICA: CUÁNTO ÁCIDO ECHAR / DOSIFICAR (ALÍCUOTA)
    // =========================================================================
    const isAskingAcidAmount = (
      (q.includes('cuant') || q.includes('cantid') || q.includes('volumen') || q.includes('que tanto')) &&
      (q.includes('acido') || q.includes('hcl') || q.includes('clorhidrico') || q.includes('clohidricco') || q.includes('hechar') || q.includes('echar'))
    );

    if (isAskingAcidAmount) {
      return `
        <div style="font-weight: 800; color: #065f46; font-size: 0.88rem; margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.4rem;">
          <span>⚖️</span> <strong>Volumen Exacto de Ácido Clorhídrico a Servir:</strong>
        </div>
        <p style="font-size: 0.80rem; color: #334155; margin: 0 0 0.55rem 0; line-height: 1.45;">
          Debes dosificar exactamente una alícuota de <strong>25.0 mL de Ácido Clorhídrico (HCl 0.1 M)</strong> en el Matraz Erlenmeyer.
        </p>
        <div style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 0.55rem 0.75rem; font-size: 0.76rem; color: #1e293b; line-height: 1.45; margin-bottom: 0.6rem;">
          • <strong>¿Cómo servirlo?</strong> Haz <strong>un solo clic</strong> sobre el frasco de <em>Ácido Clorhídrico (HCl 0.1 M)</em> en el estante de reactivos derecho con el matraz colocado en la mesa.
          <br>• <strong>¿Por qué 25.0 mL?</strong> Porque la solución valorante de NaOH también es 0.1 M. Al aplicar la estequiometría (V_a · M_a = V_b · M_b), la neutralización perfecta ocurrirá exactamente cuando gastes <strong>25.0 mL de NaOH</strong>.
        </div>
        <div style="background: #fef2f2; border-left: 3px solid #ef4444; padding: 0.45rem 0.65rem; border-radius: 4px; font-size: 0.75rem; color: #991b1b; line-height: 1.4;">
          ⚠️ <strong>¡Atención con el doble clic!</strong> Si haces clic dos veces sobre el frasco, servirás 50.0 mL de ácido, lo que requerirá 50 mL de NaOH (vaciando toda la bureta) y descalificará tu procedimiento en ChemEngine.
        </div>
      `;
    }

    // =========================================================================
    // 4. CONSULTA ESPECÍFICA: CUÁNTO TIEMPO QUEDA / DURACIÓN DE LA PRÁCTICA
    // =========================================================================
    const isAskingTime = (
      q.includes('tiempo') || q.includes('minuto') || q.includes('duracion') ||
      q.includes('queda') || q.includes('plazo') || q.includes('hora') || q.includes('cronometro')
    );

    if (isAskingTime) {
      return `
        <div style="font-weight: 800; color: #065f46; font-size: 0.88rem; margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.4rem;">
          <span>⏱️</span> <strong>Tiempo de Sesión y Ritmo Experimental:</strong>
        </div>
        <div style="background: #ffffff; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 0.55rem 0.75rem; font-size: 0.76rem; color: #1e293b; line-height: 1.45; margin-bottom: 0.6rem;">
          • <strong>Modo Práctica de Laboratorio:</strong> La sesión <strong>no tiene un temporizador limitante que corte abruptamente tu simulación</strong>. El tiempo estimado pedagógico para completar el montaje, dosificación y titulación es de <strong>15 a 20 minutos</strong>.
          <br>• <strong>Modo Evaluación Oficial / Examen Asignado:</strong> El tiempo límite global es regulado por el docente al publicar la prueba (típicamente entre 30 y 45 minutos).
        </div>
        <div style="background: #f0fdf4; border-left: 3px solid #10b981; padding: 0.45rem 0.65rem; border-radius: 4px; font-size: 0.75rem; color: #065f46; line-height: 1.4;">
          💡 <strong>Recomendación analítica:</strong> No te apresures al titular. Lo más importante es regular la llave de la bureta gota a gota cuando el volumen gastado se aproxime a 20-24 mL para capturar el viraje con la máxima precisión posible.
        </div>
      `;
    }

    // =========================================================================
    // 5. CONSULTA: QUÉ HERRAMIENTAS / INSTRUMENTOS / MATERIALES SE NECESITAN
    // =========================================================================
    const isAskingTools = (
      q.includes('herramienta') || q.includes('instrument') || q.includes('material') ||
      q.includes('utensilio') || q.includes('equipo') ||
      ((q.includes('que') || q.includes('cual')) && (q.includes('necesit') || q.includes('ocup') || q.includes('uso') || q.includes('usar') || q.includes('falta')))
    );

    if (isAskingTools && !q.includes('reactivo') && !q.includes('sustancia') && !q.includes('quimico')) {
      const hasBurette = burette.visible !== false;
      const hasFlask = vessels.some(v => v.type === 'erlenmeyer');

      return `
        <div style="font-weight: 800; color: #065f46; font-size: 0.88rem; margin-bottom: 0.45rem; display: flex; align-items: center; gap: 0.4rem;">
          <span>🛠️</span> <strong>Instrumentos y Herramientas requeridas para ${labTopic}:</strong>
        </div>
        <p style="font-size: 0.80rem; color: #334155; margin: 0 0 0.65rem 0; line-height: 1.45;">
          Para ejecutar este laboratorio asignado en la mesa virtual necesitas el siguiente instrumental del estante izquierdo:
        </p>

        <div style="display: flex; flex-direction: column; gap: 0.45rem; margin-bottom: 0.75rem;">
          <div style="background: #ffffff; border: 1.5px solid ${hasBurette ? '#86efac' : '#f59e0b'}; border-radius: 8px; padding: 0.55rem 0.8rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
            <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="color: #0f172a; font-size: 0.82rem;">1. Soporte Universal con Bureta Graduada (50 mL)</strong>
              <span style="font-size: 0.68rem; font-weight: 800; padding: 0.12rem 0.5rem; border-radius: 999px; background: ${hasBurette ? '#dcfce7; color: #166534;' : '#fef3c7; color: #92400e;'}">
                ${hasBurette ? '✅ Colocada en mesa' : '⚠️ Falta colocar'}
              </span>
            </div>
            <div style="font-size: 0.74rem; color: #475569; margin-top: 0.25rem; line-height: 1.35;">
              • <strong>Función:</strong> Contiene el reactivo valorante (<strong>Hidróxido de Sodio NaOH 0.1 M</strong>) y dosifica gota a gota con lectura de menisco cóncavo (precisión de ±0.02 mL).
            </div>
          </div>

          <div style="background: #ffffff; border: 1.5px solid ${hasFlask ? '#86efac' : '#f59e0b'}; border-radius: 8px; padding: 0.55rem 0.8rem; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
            <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="color: #0f172a; font-size: 0.82rem;">2. Matraz Erlenmeyer (250 mL)</strong>
              <span style="font-size: 0.68rem; font-weight: 800; padding: 0.12rem 0.5rem; border-radius: 999px; background: ${hasFlask ? '#dcfce7; color: #166534;' : '#fef3c7; color: #92400e;'}">
                ${hasFlask ? '✅ Colocado en mesa' : '⚠️ Falta colocar'}
              </span>
            </div>
            <div style="font-size: 0.74rem; color: #475569; margin-top: 0.25rem; line-height: 1.35;">
              • <strong>Función:</strong> Recipiente donde se vierte la alícuota de <strong>25 mL de Ácido Clorhídrico (HCl 0.1 M)</strong> y 3 gotas de fenolftaleína. Su cuello angosto permite agitación orbital continua sin salpicaduras.
            </div>
          </div>

          <div style="background: #ffffff; border: 1.5px solid #86efac; border-radius: 8px; padding: 0.55rem 0.8rem;">
            <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="color: #0f172a; font-size: 0.82rem;">3. Sensor Digital de pH (Peachímetro) y Curva</strong>
              <span style="font-size: 0.68rem; font-weight: 800; padding: 0.12rem 0.5rem; border-radius: 999px; background: #dcfce7; color: #166534;">
                ✅ Activo en panel derecho
              </span>
            </div>
            <div style="font-size: 0.74rem; color: #475569; margin-top: 0.25rem; line-height: 1.35;">
              • <strong>Función:</strong> Mide el pH en tiempo real (actual: <strong>${currentPh}</strong>) para detectar el salto de neutralización en pH 7.00.
            </div>
          </div>

          <div style="background: #ffffff; border: 1.5px solid #e2e8f0; border-radius: 8px; padding: 0.55rem 0.8rem;">
            <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center;">
              <strong style="color: #0f172a; font-size: 0.82rem;">4. Vaso de Precipitados (100 / 250 mL)</strong>
              <span style="font-size: 0.68rem; font-weight: 800; padding: 0.12rem 0.5rem; border-radius: 999px; background: #f1f5f9; color: #475569;">
                Opcional / Auxiliar
              </span>
            </div>
            <div style="font-size: 0.74rem; color: #475569; margin-top: 0.25rem; line-height: 1.35;">
              • <strong>Función:</strong> Recibir purgas o contener agua destilada de lavado.
            </div>
          </div>
        </div>

        <div style="background: #ecfdf5; border-left: 3px solid #10b981; padding: 0.5rem 0.75rem; border-radius: 6px; font-size: 0.76rem; color: #065f46; line-height: 1.4;">
          👉 <strong>¿Qué hacer ahora?</strong> Haz clic en el <strong>Matraz Erlenmeyer</strong> en el estante izquierdo para ponerlo en la mesa, alinéalo bajo la bureta y carga los reactivos (25 mL de HCl y 3 gotas de fenolftaleína).
        </div>
      `;
    }

    // =========================================================================
    // 6. CONSULTA: QUÉ REACTIVOS / SUSTANCIAS SE NECESITAN
    // =========================================================================
    if (q.includes('reactivo') || q.includes('sustancia') || (q.includes('que') && (q.includes('quimico') || q.includes('hecho') || q.includes('pongo')))) {
      return `
        <div style="font-weight: 800; color: #065f46; font-size: 0.88rem; margin-bottom: 0.45rem;">
          🧪 Reactivos Químicos necesarios para ${labTopic}:
        </div>
        <p style="font-size: 0.80rem; color: #334155; margin: 0 0 0.65rem 0;">
          Para esta práctica asignada debes utilizar 3 sustancias químicas del estante derecho:
        </p>
        <ul style="font-size: 0.77rem; color: #1e293b; line-height: 1.5; padding-left: 1.2rem; margin: 0 0 0.65rem 0;">
          <li><strong>Ácido Clorhídrico (HCl 0.1 M):</strong> Se vierte exactamente una alícuota de <strong>25.0 mL</strong> en el matraz Erlenmeyer (solución ácida a titular).</li>
          <li><strong>Indicador Fenolftaleína (al 1%):</strong> Se agregan <strong>3 gotas</strong> en el matraz para detectar visualmente el punto de viraje (incoloro a rosa tenue).</li>
          <li><strong>Hidróxido de Sodio (NaOH 0.1 M):</strong> Cargado en la bureta graduada (hasta 50.0 mL), actúa como reactivo valorante alcalino.</li>
        </ul>
        <div style="background: #f0fdf4; border-left: 3px solid #10b981; padding: 0.4rem 0.65rem; border-radius: 4px; font-size: 0.75rem; color: #065f46;">
          ⚠️ <strong>Consejo:</strong> No agregues más de 25 mL de HCl para que el cálculo estequiométrico coincida exactamente con los 25 mL de NaOH.
        </div>
      `;
    }

    // =========================================================================
    // 7. CONSULTA: PROCEDIMIENTO / CÓMO SE HACE / PASOS
    // =========================================================================
    if (q.includes('procedimiento') || q.includes('paso') || q.includes('como se hace') || q.includes('como empiezo') || q.includes('que hago') || q.includes('como titular')) {
      return `
        <div style="font-weight: 800; color: #065f46; font-size: 0.88rem; margin-bottom: 0.45rem;">
          📋 Procedimiento Experimental en 5 Pasos:
        </div>
        <ol style="font-size: 0.77rem; color: #1e293b; line-height: 1.5; padding-left: 1.2rem; margin: 0 0 0.65rem 0;">
          <li><strong>Poner instrumental:</strong> Coloca el Matraz Erlenmeyer en la mesa desde el estante izquierdo.</li>
          <li><strong>Cargar muestra:</strong> Haz clic en <em>Ácido Clorhídrico (HCl 0.1 M)</em> para servir 25 mL.</li>
          <li><strong>Añadir indicador:</strong> Haz clic en <em>Fenolftaleína</em> para verter 3 gotas.</li>
          <li><strong>Alinear matraz:</strong> Pulsa el botón [🎯 Alinear Matraz] para centrarlo exactamente bajo la punta de la bureta.</li>
          <li><strong>Titular gota a gota:</strong> Abre la llave de la bureta dosificando NaOH hasta observar el primer viraje a rosa pálido persistente (pH ~7.00 - 8.2).</li>
        </ol>
      `;
    }

    // =========================================================================
    // 8. CONSULTA: COMBINACIÓN AGUA Y ÁCIDO / FÓRMULA QUÍMICA DE LA REACCIÓN
    // =========================================================================
    if ((q.includes('agua') && q.includes('acido')) || q.includes('formula') || q.includes('combin') || q.includes('nacl')) {
      return `
        <div style="font-weight: 800; color: #065f46; margin-bottom: 0.35rem;">
          ⚗️ Explicación Científica del Laboratorio:
        </div>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          Al preparar la muestra en el matraz con <strong>Agua Destilada (H₂O)</strong> y la alícuota de <strong>Ácido Clorhídrico (HCl 0.1 M)</strong>, el ácido fuerte se disocia completamente liberando iones hidronio:
          <br>
          <code style="background: #e2e8f0; padding: 0.1rem 0.35rem; border-radius: 4px; font-weight: 700; color: #b91c1c;">HCl + H₂O → H₃O⁺ + Cl⁻</code>
        </p>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          Al titular agregando <strong>Hidróxido de Sodio (NaOH 0.1 M)</strong> desde la bureta, los iones hidróxido (OH⁻) neutralizan exactamente los iones H₃O⁺ mediante una reacción exotérmica de neutralización:
          <br>
          <code style="background: #e2e8f0; padding: 0.1rem 0.35rem; border-radius: 4px; font-weight: 700; color: #047857;">HCl (ac) + NaOH (ac) → NaCl (ac) + H₂O (l)</code>
        </p>
        <div style="background: #f0fdf4; border-left: 3px solid #10b981; padding: 0.4rem 0.65rem; border-radius: 4px; font-size: 0.74rem; color: #065f46;">
          <strong>Resultado en la mesa:</strong> Por eso la fórmula producida es <strong>Cloruro de Sodio (NaCl)</strong> disuelto en agua. El pH sube paulatinamente desde el medio ácido (~1.30) hasta alcanzar el punto neutro (7.00).
        </div>
      `;
    }

    // =========================================================================
    // 9. CONSULTA: VIRAJE / FENOLFTALEÍNA
    // =========================================================================
    if (q.includes('fenolftalein') || q.includes('viraje') || q.includes('color') || q.includes('rosa')) {
      return `
        <div style="font-weight: 800; color: #065f46; margin-bottom: 0.35rem;">
          🌸 Mecanismo del Indicador Fenolftaleína:
        </div>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          La <strong>fenolftaleína</strong> es un ácido débil orgánico indicador. En medios ácidos y neutros (pH &lt; 8.2), su estructura molecular se encuentra protonada y es completamente <strong>incolora</strong>.
        </p>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          Al llegar al punto de equivalencia estequiométrico y existir un leve exceso de iones OH⁻ (pH entre 8.2 y 10.0), la molécula sufre una modificación estructural en su sistema de dobles enlaces conjugados (quinónico), adquiriendo su característico <strong>color rosa pálido persistente</strong>.
        </p>
        <div style="background: #fdf2f8; border-left: 3px solid #ec4899; padding: 0.4rem 0.65rem; border-radius: 4px; font-size: 0.74rem; color: #831843;">
          💡 <strong>Tip de laboratorio:</strong> Solo se necesitan de 2 a 3 gotas. El viraje debe ser tenue y mantenerse estable al agitar durante 30 segundos.
        </div>
      `;
    }

    // =========================================================================
    // 10. CONSULTA: CÁLCULOS / MOLES / EQUIVALENCIA
    // =========================================================================
    if (q.includes('calcul') || q.includes('mol') || q.includes('equivalencia') || q.includes('concentracion') || q.includes('gasto')) {
      return `
        <div style="font-weight: 800; color: #065f46; margin-bottom: 0.35rem;">
          ⚖️ Ley de Equivalencia Química en Titulación:
        </div>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          En el punto de equivalencia, los equivalentes-gramo de ácido igualan exactamente a los de la base:
          <br>
          <code style="background: #e2e8f0; padding: 0.1rem 0.35rem; border-radius: 4px; font-weight: 700;">V_ácido × M_ácido = V_base × M_base</code>
        </p>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          Para este laboratorio: con 25.0 mL de HCl 0.1 M, se tienen <strong>0.0025 moles de HCl</strong>. Como la base NaOH es 0.1 M, el volumen estequiométrico necesario para neutralizar es exactamente <strong>25.0 mL</strong>.
        </p>
        <div style="background: #f0f9ff; border-left: 3px solid #0284c7; padding: 0.4rem 0.65rem; border-radius: 4px; font-size: 0.74rem; color: #0369a1;">
          Estado actual en tu bureta: Volumen dosificado: <strong>${volGastado} mL</strong> • pH del matraz: <strong>${currentPh}</strong>.
        </div>
      `;
    }

    // =========================================================================
    // 11. CONSULTA: BIOSEGURIDAD
    // =========================================================================
    if (q.includes('bioseguridad') || q.includes('peligro') || q.includes('seguridad') || (q.includes('acido') && q.includes('piel'))) {
      return `
        <div style="font-weight: 800; color: #991b1b; margin-bottom: 0.35rem;">
          ⚠️ Regla de Oro de Bioseguridad en el Laboratorio:
        </div>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          <strong>"¡Nunca des de beber al ácido! Siempre vierte el ácido sobre el agua lentamente".</strong>
        </p>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          La hidratación del ácido es fuertemente <strong>exotérmica</strong>. Si viertes agua sobre un ácido concentrado, la menor densidad del agua la mantiene en la superficie; el calor generado puede hacer hervir instantáneamente el agua, provocando salpicaduras violentas de ácido caliente sobre el operador.
        </p>
      `;
    }

    // =========================================================================
    // 12. CONSULTA: CUÁNDO FINALIZAR
    // =========================================================================
    if (q.includes('termin') || q.includes('finaliz') || q.includes('acab') || q.includes('listo')) {
      return `
        <div style="font-weight: 800; color: #065f46; margin-bottom: 0.35rem;">
          🎯 ¿Cuándo finalizar la práctica?
        </div>
        <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
          Debes finalizar únicamente cuando se cumplan dos condiciones:
          <br>
          1. <strong>Viraje visual persistente:</strong> El líquido en el matraz cambia de incoloro a rosa tenue y no se desvanece al agitarlo.<br>
          2. <strong>pH neutro:</strong> El sensor indica un pH entre <strong>7.00 y 8.50</strong> (volumen gastado cercano a 25.0 mL).
        </p>
        <p style="margin: 0; font-size: 0.76rem; color: #166534;">
          Una vez alcanzado, cierra la llave de la bureta y presiona <strong>[📋 Finalizar Práctica y Ver Resultados (RF007)]</strong>.
        </p>
      `;
    }

    // =========================================================================
    // RESPUESTA ORIENTADORA CONTEXTUAL POR DEFECTO
    // =========================================================================
    return `
      <div style="font-weight: 800; color: #065f46; margin-bottom: 0.35rem;">
        🔬 Orientación Científica sobre ${labTopic}:
      </div>
      <p style="margin: 0 0 0.5rem 0; font-size: 0.79rem; line-height: 1.45;">
        En esta práctica, el objetivo es determinar el punto de equivalencia entre el ácido clorhídrico y el hidróxido de sodio. Recuerda verificar que el matraz esté alineado bajo la bureta, añadir 3 gotas de fenolftaleína y dosificar gota a gota hasta observar el viraje rosa persistente.
      </p>
      <div style="background: #f0fdf4; border-left: 3px solid #10b981; padding: 0.4rem 0.65rem; border-radius: 4px; font-size: 0.74rem; color: #065f46;">
        Lectura actual en tu mesa 2D: pH = <strong>${currentPh}</strong> • NaOH gastado = <strong>${volGastado} mL</strong>.
      </div>
    `;
  },

  processLabConsultQuestion(questionText) {
    if (!this.validateQuimiQuestion('lab', questionText)) return;
    const historyContainer = document.getElementById('labConsultHistoryContainer');
    if (!historyContainer) return;

    // 1. Añadir burbuja del usuario
    const userBubble = document.createElement('div');
    userBubble.className = 'lab-consult-bubble user';
    userBubble.innerText = questionText;
    historyContainer.appendChild(userBubble);
    historyContainer.scrollTop = historyContainer.scrollHeight;

    // 2. Analizar ortografía y generar respuesta científica
    const ortho = this.analyzeQuestionOrthography(questionText);
    const scientificAnswer = this.getLabContextualAnswer(questionText);

    setTimeout(() => {
      if (!this.isQuimiAvailable()) return;
      const botBubble = document.createElement('div');
      botBubble.className = 'lab-consult-bubble bot';

      let orthoHtml = '';
      if (ortho.hasErrors) {
        orthoHtml = `
          <div class="ortho-tip-box">
            <div style="font-weight: 800; color: #854d0e; font-size: 0.74rem; display: flex; align-items: center; gap: 0.35rem; margin-bottom: 0.3rem;">
              <span>✍️</span> <strong>Análisis Ortográfico &amp; Redacción Científica:</strong>
            </div>
            <ul style="margin: 0; padding-left: 1.2rem; font-size: 0.73rem; color: #713f12; line-height: 1.45;">
              ${ortho.errors.map(err => `<li>${err}</li>`).join('')}
            </ul>
            <div style="font-size: 0.72rem; color: #a16207; margin-top: 0.35rem; font-weight: 700; background: rgba(254, 240, 138, 0.4); padding: 0.2rem 0.45rem; border-radius: 4px;">
              💡 Forma correcta recomendada: <em>"${ortho.correctedText}"</em>
            </div>
          </div>
        `;
      }

      botBubble.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.4rem; font-weight: 800; color: #065f46; margin-bottom: 0.45rem;">
          <span>🤖</span> <strong>Quimi (Respuesta Contextual del Laboratorio):</strong>
        </div>
        ${orthoHtml}
        <div>
          ${scientificAnswer}
        </div>
      `;

      historyContainer.appendChild(botBubble);
      historyContainer.scrollTop = historyContainer.scrollHeight;
    }, 300);
  },

  toggleRobotFlowAdvisor() {
    const modal = document.getElementById('modalRobotFlowAdvisor');
    if (!modal) return;
    if (modal.style.display === 'flex') {
      this.closeRobotFlowAdvisor();
    } else {
      this.openRobotFlowAdvisor();
    }
  },

  openRobotFlowAdvisor() {
    // Si el docente deshabilitó el asistente para este examen, restringir acceso
    if (this.activePracticalExam && this.activePracticalExam.allowAiAssistant === false) {
      this.showToast('🔒 El docente ha deshabilitado el Asistente Virtual Quimi para este examen.');
      return;
    }
    const modal = document.getElementById('modalRobotFlowAdvisor');
    if (!modal) return;
    this.renderRobotFlowAdvisor();
    modal.style.display = 'flex';
  },

  closeRobotFlowAdvisor() {
    const modal = document.getElementById('modalRobotFlowAdvisor');
    if (modal) modal.style.display = 'none';
  },

  refreshRobotFlowBadge() {
    this.updateRobotFlowAdvisorVisibility();
    const badgeEl = document.getElementById('robotFlowPillBadge');
    if (!badgeEl) return;
    const state = this.getSimulationFlowAdvisorState();
    const totalSteps = state.steps.length;
    badgeEl.innerText = state.isFinished ? '✅ Completado' : `Paso ${state.activeIdx + 1}/${totalSteps}`;
    badgeEl.style.background = state.isFinished ? '#16a34a' : '#0284c7';

    const modal = document.getElementById('modalRobotFlowAdvisor');
    if (modal && modal.style.display === 'flex') {
      this.renderRobotFlowAdvisor();
    }
  },

  getSimulationFlowAdvisorState() {
    const isExam = Boolean(this.activePracticalExam);
    const exam = this.activePracticalExam;
    const pIndex = this.state.currentPracticeIndex || 0;
    const practice = this.practices[pIndex] || this.practices[0];

    const examTitle = exam ? (exam.title && exam.title.trim().length > 2 ? exam.title : (exam.topic ? `Práctica de ${exam.topic}` : 'Neutralización Ácido-Base')) : '';
    const problemTitle = isExam ? `Examen Práctico: ${examTitle}` : `Práctica: ${practice ? practice.title : 'Laboratorio Químico'}`;
    const problemGoal = isExam 
      ? (exam.description || 'Determinar el punto de equivalencia titulando la alícuota de HCl con NaOH.')
      : (practice ? (practice.description || 'Simulación y experimentación guiada en mesa de laboratorio 2D.') : 'Simulación y experimentación guiada.');

    const textToAnalyze = `${problemTitle} ${problemGoal} ${isExam ? (exam.topic || '') : ''}`.toLowerCase();

    let expType = 'titration';
    if (textToAnalyze.includes('titul') || textToAnalyze.includes('neutraliz') || (textToAnalyze.includes('hcl') && textToAnalyze.includes('naoh'))) {
      expType = 'titration';
    } else if (textToAnalyze.includes('calent') || textToAnalyze.includes('mechero') || textToAnalyze.includes('ebull') || textToAnalyze.includes('termic')) {
      expType = 'thermal';
    } else if (textToAnalyze.includes('densidad') || textToAnalyze.includes('arquimedes') || textToAnalyze.includes('probeta')) {
      expType = 'density';
    } else if (textToAnalyze.includes('disol') || textToAnalyze.includes('solubil') || textToAnalyze.includes('mezcla')) {
      expType = 'dissolution';
    } else {
      expType = 'free';
    }

    const bench = this.labBench;
    const vessels = (bench && bench.vessels) ? bench.vessels : [];
    const burette = (bench && bench.buretteStand) ? bench.buretteStand : { visible: false, volumeAddedMl: 0, isDripping: false };
    const bunsen = (bench && bench.bunsen) ? bench.bunsen : { visible: false, isOn: false };

    const tipX = (burette && burette.tipX !== undefined) ? burette.tipX : 565;
    const tipY = (burette && burette.tipY !== undefined) ? burette.tipY : 350;

    // Detectar si hay algún recipiente posicionado bajo la bureta
    const vesselUnderBurette = vessels.find(v => {
      const vw = v.width || v.w || 70;
      return (tipX >= v.x - 25 && tipX <= v.x + vw + 25);
    });

    // Identificar el matraz o recipiente principal del experimento
    const mainVessel = vesselUnderBurette 
      || (bench && bench.selectedVessel) 
      || vessels.find(v => v.type === 'erlenmeyer') 
      || vessels.find(v => v.contents && ((v.contents.hcl || 0) > 0 || (v.contents.naoh || 0) > 0)) 
      || vessels[0] 
      || null;

    let totalVol = 0;
    let hasHcl = false;
    let hclVol = 0;
    let hasNaoh = false;
    let naohVol = 0;
    let hasPhenol = false;
    let phenolDrops = 0;
    let currentPh = 7.0;

    // Si hay recipientes con reactivos en la mesa
    const vesselWithHcl = vessels.find(v => v.contents && (v.contents.hcl || 0) > 0.5) || mainVessel;
    const vesselWithPhenol = vessels.find(v => v.contents && (v.contents.phenolphthalein || 0) > 0) || mainVessel;

    if (mainVessel && bench) {
      totalVol = bench.getVesselTotalVolume(mainVessel);
      currentPh = bench.getVesselPH(mainVessel);
      if (mainVessel.contents) {
        hclVol = mainVessel.contents.hcl || 0;
        hasHcl = hclVol > 0.5;
        naohVol = mainVessel.contents.naoh || 0;
        hasNaoh = naohVol > 0.5;
        phenolDrops = mainVessel.contents.phenolphthalein || 0;
        hasPhenol = phenolDrops > 0;
      }
    }

    if (!hasHcl && vesselWithHcl && vesselWithHcl.contents) {
      hclVol = vesselWithHcl.contents.hcl || 0;
      hasHcl = hclVol > 0.5;
    }
    if (!hasPhenol && vesselWithPhenol && vesselWithPhenol.contents) {
      phenolDrops = vesselWithPhenol.contents.phenolphthalein || 0;
      hasPhenol = phenolDrops > 0;
    }

    let isAlignedUnderBurette = false;
    if (burette.visible) {
      // Si ya se ha dosificado reactivo o está cayendo líquido en un recipiente, indudablemente está alineado
      if (burette.volumeAddedMl > 0 || burette.isDripping || vesselUnderBurette) {
        isAlignedUnderBurette = true;
      } else if (mainVessel) {
        const vw = mainVessel.width || mainVessel.w || 70;
        isAlignedUnderBurette = (tipX >= mainVessel.x - 25 && tipX <= mainVessel.x + vw + 25);
      }
    }

    let steps = [];
    let activeWarning = null;

    if (expType === 'titration') {
      const step1Done = Boolean(vessels.some(v => v.type === 'erlenmeyer' || v.type === 'beaker') || burette.volumeAddedMl > 0);
      const step2Done = step1Done && ((hasHcl && hclVol >= 15) || burette.volumeAddedMl > 0);
      const step3Done = step2Done && (hasPhenol || burette.volumeAddedMl > 0);
      const step4Done = step3Done && isAlignedUnderBurette && burette.visible;
      const isNeutralized = (currentPh >= 6.8 && currentPh <= 11.5) || (burette.volumeAddedMl >= 24.5 && currentPh >= 6.5);
      const step5Done = step4Done && isNeutralized;
      const step6Done = step5Done && !burette.isDripping;

      if (burette.visible && burette.isDripping && !vesselUnderBurette && burette.volumeAddedMl === 0) {
        activeWarning = '⚠️ ¡La bureta está goteando sobre la encimera vacía! Centra el matraz usando el botón [🎯 Alinear Matraz].';
      } else if (hclVol > 26.0 && burette.volumeAddedMl === 0) {
        activeWarning = `⚠️ Alícuota excedida: Has servido ${hclVol.toFixed(1)} mL de HCl (el reto exige exactamente 25.0 mL). Vacía el matraz y agrega solo 25 mL para que la titulación estequiométrica alcance el viraje con 25 mL de NaOH.`;
      } else if (step4Done && !hasPhenol && burette.volumeAddedMl > 2) {
        activeWarning = '⚠️ Estás titulando sin indicador fenolftaleína. No podrás observar el viraje de color rosado.';
      } else if (step4Done && !isNeutralized && burette.volumeAddedMl > 8) {
        activeWarning = `🔬 Titulación en proceso: Se han dosificado ${burette.volumeAddedMl.toFixed(1)} mL de NaOH. El pH actual es ${currentPh.toFixed(2)} (Aún en medio ácido). Sigue agregando gotas hasta alcanzar el punto de equivalencia (pH ~7.00 - 8.5) y observar el color rosa persistente. ¡No finalices aún!`;
      }

      steps = [
        {
          num: 1,
          title: 'Colocar Matraz Erlenmeyer en la mesa',
          desc: 'Selecciona el Matraz Erlenmeyer (250 mL) desde el estante de instrumental para recibir la muestra.',
          isDone: step1Done,
          actionBtn: !step1Done ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.onInstrumentClick('erlenmeyer'); App.renderRobotFlowAdvisor();">⚗️ Colocar Matraz</button>` : null
        },
        {
          num: 2,
          title: 'Servir alícuota de 25 mL de Ácido Clorhídrico (HCl)',
          desc: `Haz clic en 'Ácido Clorhídrico (HCl 0.1 M)' en el estante de reactivos para llenar exactamente 25 mL (Actual: ${hclVol.toFixed(1)} mL).`,
          isDone: step2Done,
          actionBtn: (!step2Done && step1Done) ? `<button type="button" class="btn btn-secondary btn-sm" onclick="App.onReagentClick('hcl'); App.renderRobotFlowAdvisor();">🧪 Servir HCl 0.1 M</button>` : null
        },
        {
          num: 3,
          title: 'Añadir 3 gotas de Indicador Fenolftaleína',
          desc: `Agrega fenolftaleína al matraz para permitir la detección visual del viraje (Actual: ${phenolDrops} gotas).`,
          isDone: step3Done,
          actionBtn: (!step3Done && step2Done) ? `<button type="button" class="btn btn-secondary btn-sm" onclick="App.onReagentClick('phenolphthalein'); App.renderRobotFlowAdvisor();">🌸 Añadir Fenolftaleína</button>` : null
        },
        {
          num: 4,
          title: 'Alinear el matraz bajo la punta de la bureta',
          desc: 'Posiciona el matraz exactamente debajo de la punta dosificadora de la bureta graduada con NaOH 0.1 M.',
          isDone: step4Done,
          actionBtn: (!step4Done && step3Done) ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.alignVesselUnderBurette(); App.renderRobotFlowAdvisor();">🎯 Alinear Matraz</button>` : null
        },
        {
          num: 5,
          title: 'Dosificar NaOH 0.1 M gota a gota (Titulación)',
          desc: isNeutralized
            ? `✨ ¡Punto de neutralización alcanzado! (Gastado: ${burette.volumeAddedMl.toFixed(1)} mL • pH: ${currentPh.toFixed(2)} • Viraje rosa persistente detectado).`
            : `Abre la llave de la bureta y titula gota a gota hasta observar el viraje rosa pálido persistente (Gastado: ${burette.volumeAddedMl.toFixed(1)} mL • pH actual: ${currentPh.toFixed(2)}).`,
          isDone: step5Done,
          actionBtn: (!step5Done && step4Done) ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.titrationDripToggle(); App.renderRobotFlowAdvisor();">${burette.isDripping ? '⏸️ Pausar Goteo' : '💧 Abrir Llave Bureta'}</button>` : null
        },
        {
          num: 6,
          title: 'Cerrar llave de bureta y Finalizar Examen / Práctica',
          desc: isNeutralized
            ? 'Alcanzado el punto de equivalencia con viraje rosa persistente, cierra la llave y envía tus resultados para evaluación oficial.'
            : 'Solo finaliza la práctica cuando se alcance el punto de equivalencia (pH ~7.00) y el viraje persistente a rosa pálido.',
          isDone: step6Done,
          actionBtn: step5Done ? (burette.isDripping 
            ? `<button type="button" class="btn btn-warning btn-sm" onclick="App.titrationDripToggle(); App.renderRobotFlowAdvisor();">⏸️ Cerrar Llave de Bureta</button>`
            : `<button type="button" class="btn btn-success btn-sm" onclick="App.submitPracticalExam(); App.closeRobotFlowAdvisor();">🎓 Finalizar Práctica y Enviar (RF007)</button>`) : null
        }
      ];
    } else if (expType === 'thermal') {
      const step1Done = vessels.length > 0;
      const step2Done = step1Done && totalVol > 10;
      const step3Done = bunsen.visible;
      const step4Done = bunsen.isOn;

      steps = [
        {
          num: 1,
          title: 'Colocar recipiente de vidrio en la mesa',
          desc: 'Añade un Vaso de precipitados o Matraz Erlenmeyer.',
          isDone: step1Done,
          actionBtn: !step1Done ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.onInstrumentClick('beaker'); App.renderRobotFlowAdvisor();">🥛 Colocar Vaso</button>` : null
        },
        {
          num: 2,
          title: 'Cargar solución o agua destilada',
          desc: `Vierte líquido en el recipiente antes de calentar (Volumen actual: ${totalVol.toFixed(1)} mL).`,
          isDone: step2Done,
          actionBtn: (!step2Done && step1Done) ? `<button type="button" class="btn btn-secondary btn-sm" onclick="App.onReagentClick('h2o'); App.renderRobotFlowAdvisor();">💧 Cargar Agua</button>` : null
        },
        {
          num: 3,
          title: 'Montar el Mechero Bunsen y Trípode',
          desc: 'Asegura la fuente de calor regulable en la encimera.',
          isDone: step3Done,
          actionBtn: !step3Done ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.onInstrumentClick('bunsen_burner'); App.renderRobotFlowAdvisor();">🔥 Colocar Mechero</button>` : null
        },
        {
          num: 4,
          title: 'Encender Llama y Monitorear Temperatura',
          desc: 'Inicia el calentamiento y observa la variación cinética y térmica.',
          isDone: step4Done,
          actionBtn: (!step4Done && step3Done) ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.toggleBunsenBurner(); App.renderRobotFlowAdvisor();">🔥 Encender Llama</button>` : null
        }
      ];
    } else {
      const hasAnyVessel = vessels.length > 0;
      const hasLiquid = totalVol > 0;

      steps = [
        {
          num: 1,
          title: 'Seleccionar Instrumental de Trabajo',
          desc: 'Coloca en la encimera los recipientes o sensores requeridos desde el estante izquierdo.',
          isDone: hasAnyVessel,
          actionBtn: !hasAnyVessel ? `<button type="button" class="btn btn-primary btn-sm" onclick="App.onInstrumentClick('beaker'); App.renderRobotFlowAdvisor();">🥛 Colocar Vaso</button>` : null
        },
        {
          num: 2,
          title: 'Dosificar Reactivos Químicos',
          desc: `Selecciona sustancias en el estante de reactivos (Contenido actual: ${totalVol.toFixed(1)} mL).`,
          isDone: hasLiquid,
          actionBtn: (!hasLiquid && hasAnyVessel) ? `<button type="button" class="btn btn-secondary btn-sm" onclick="App.onReagentClick('h2o'); App.renderRobotFlowAdvisor();">💧 Verter H₂O</button>` : null
        },
        {
          num: 3,
          title: 'Monitorear Sensores Físico-Químicos',
          desc: `Analiza la variación de pH (${currentPh.toFixed(2)}) y masa en los sensores laterales.`,
          isDone: hasLiquid && hasAnyVessel,
          actionBtn: null
        }
      ];
    }

    let activeIdx = steps.findIndex(s => !s.isDone);
    if (activeIdx === -1) activeIdx = steps.length - 1;

    return {
      problemTitle,
      problemGoal,
      expType,
      steps,
      activeIdx,
      activeWarning,
      isFinished: steps.every(s => s.isDone)
    };
  },

  renderRobotFlowAdvisor() {
    const state = this.getSimulationFlowAdvisorState();
    const titleEl = document.getElementById('robotFlowTitle');
    const bodyEl = document.getElementById('robotFlowBody');
    const badgeEl = document.getElementById('robotFlowPillBadge');

    if (titleEl) {
      titleEl.innerText = `${state.problemTitle}`;
    }

    const currentStep = state.steps[state.activeIdx] || state.steps[0];
    const totalSteps = state.steps.length;
    const completedCount = state.steps.filter(s => s.isDone).length;
    const progressPct = Math.round((completedCount / totalSteps) * 100);

    if (badgeEl) {
      badgeEl.innerText = state.isFinished ? '✅ Completado' : `Paso ${state.activeIdx + 1}/${totalSteps}`;
      badgeEl.style.background = state.isFinished ? '#16a34a' : '#0284c7';
    }

    if (!bodyEl) return;

    let html = `
      <!-- PROBLEMA Y OBJETIVO A RESOLVER -->
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.75rem 0.9rem; margin-bottom: 0.9rem;">
        <div style="font-size: 0.7rem; font-weight: 800; color: #0284c7; text-transform: uppercase; margin-bottom: 0.25rem;">
          🎯 Problema Químico a Resolver:
        </div>
        <div style="font-size: 0.78rem; color: #334155; line-height: 1.4;">
          ${state.problemGoal}
        </div>
      </div>

      <!-- ALERTA ACTIVA DE RIESGO O ERROR (SI CORRESPONDE) -->
      ${state.activeWarning ? `
        <div style="background: #fff1f2; border: 1.5px solid #fecdd3; border-radius: 8px; padding: 0.75rem 0.9rem; margin-bottom: 0.9rem; color: #9f1239; font-size: 0.76rem; line-height: 1.4; font-weight: 600;">
          ${state.activeWarning}
        </div>
      ` : ''}

      <!-- CAJA DESTACADA: SUGERENCIA INTELIGENTE DEL SIGUIENTE PASO -->
      <div style="background: linear-gradient(135deg, #eff6ff, #f0f9ff); border: 2px solid #38bdf8; border-radius: 10px; padding: 0.85rem 1rem; margin-bottom: 1rem; box-shadow: 0 4px 12px rgba(14, 165, 233, 0.12);">
        <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.4rem;">
          <div style="display: flex; align-items: center; gap: 0.45rem;">
            <span style="font-size: 1.25rem;">🤖</span>
            <strong style="color: #0369a1; font-size: 0.82rem;">Quimi te sugiere (Paso ${state.activeIdx + 1} de ${totalSteps}):</strong>
          </div>
          <span style="font-size: 0.7rem; font-weight: 800; background: #38bdf8; color: #0f172a; padding: 0.15rem 0.45rem; border-radius: 999px;">
            ${progressPct}% avance
          </span>
        </div>
        <div style="font-size: 0.84rem; font-weight: 800; color: #0f172a; margin-bottom: 0.25rem;">
          ${currentStep.title}
        </div>
        <p style="font-size: 0.78rem; color: #334155; line-height: 1.35; margin: 0 0 0.65rem 0;">
          ${currentStep.desc}
        </p>
        ${currentStep.actionBtn ? `
          <div style="display: flex; gap: 0.5rem; align-items: center; margin-top: 0.4rem;">
            ${currentStep.actionBtn}
          </div>
        ` : ''}
      </div>

      <!-- BARRA DE PROGRESO DEL FLUJO -->
      <div style="margin-bottom: 1rem;">
        <div class="responsive-row" style="display: flex; justify-content: space-between; font-size: 0.7rem; color: #64748b; font-weight: 700; margin-bottom: 0.3rem;">
          <span>Progreso del Flujo Experimental</span>
          <span>${completedCount} / ${totalSteps} pasos completados</span>
        </div>
        <div style="height: 6px; background: #e2e8f0; border-radius: 999px; overflow: hidden;">
          <div style="height: 100%; width: ${progressPct}%; background: linear-gradient(90deg, #0284c7, #22c55e); transition: width 0.3s ease;"></div>
        </div>
      </div>

      <!-- CHECKLIST DE PASOS ORDENADOS -->
      <div style="font-size: 0.72rem; font-weight: 800; color: #475569; text-transform: uppercase; margin-bottom: 0.5rem;">
        📋 Secuencia Completa del Flujo Intuitivo:
      </div>
      <div>
    `;

    state.steps.forEach((step, idx) => {
      let statusClass = 'pending';
      let icon = step.num;
      if (step.isDone) {
        statusClass = 'completed';
        icon = '✓';
      } else if (idx === state.activeIdx) {
        statusClass = 'active';
        icon = '➜';
      }

      html += `
        <div class="flow-step-item ${statusClass}">
          <div class="flow-step-badge">${icon}</div>
          <div style="flex: 1; min-width: 0;">
            <div style="font-size: 0.76rem; font-weight: 700; color: ${step.isDone ? '#166534' : (idx === state.activeIdx ? '#0369a1' : '#475569')};">
              ${step.num}. ${step.title}
            </div>
            <div style="font-size: 0.71rem; color: #64748b; margin-top: 0.15rem; line-height: 1.3;">
              ${step.desc}
            </div>
          </div>
        </div>
      `;
    });

    html += `</div>`;
    bodyEl.innerHTML = html;
  },

  // ================= ASISTENTE VIRTUAL "QUIMI" =================
  // RF013: consultas permitidas en cada apartado del asistente.
  assistantPresetQuestions: {
    "general": [
      "¿Por qué reacciona el Sodio con el Cloro en la Práctica 1?",
      "¿Cómo se interpreta la diferencia de electronegatividad (ΔEN)?",
      "¿Cuál es la función del Mechero Bunsen en la reacción?",
      "¿Qué medidas de seguridad y cuidado exige esta práctica?",
      "¿Cómo funciona la regla del octeto de Lewis en esta formación?"
    ],
    "contextual": [
      "¿Qué explica el Libro Digital sobre Enlace Químico, Lewis y Pauling (ΔEN)?",
      "¿Cuál es la fórmula del pH, molaridad y cómo funciona la neutralización ácido-base?",
      "¿Qué es el mol, el número de Avogadro y la Ley de Lavoisier en estequiometría?",
      "¿Cuál es el procedimiento de la técnica de pipeteo y lectura del menisco?",
      "¿Cómo se opera el Mechero Bunsen y qué diferencia hay entre llama azul y amarilla?",
      "¿Qué dice el Libro Digital sobre el Átomo, Números Cuánticos y Tabla Periódica?",
      "¿Qué son los Hidrocarburos (alcanos, alquenos, alquinos) y la Química del Carbono?",
      "¿Cuáles son las normas de bioseguridad, EPP y pictogramas SGA del laboratorio?",
      "¿En qué consiste mi laboratorio asignado y cuáles son sus pasos?"
    ],
    "lab": [
      "¿Por qué cuando combiné el agua y ácido clorhídrico salió tal fórmula?",
      "¿Por qué cambia de color la fenolftaleína en el punto de viraje?",
      "¿Cómo se calcula la concentración desconocida con el volumen gastado?",
      "¿Por qué se debe agregar el ácido sobre el agua y nunca agua sobre ácido?"
    ]
  },

  assistantLabQuestions: {
    0: [
      '¿En qué consiste mi laboratorio asignado de Síntesis de NaCl y cuáles son sus pasos?',
      '¿Cuál es la ecuación, reactivos y diferencia ΔEN en el laboratorio de NaCl?',
      '¿Qué explica el Libro Guía Digital sobre el Enlace Iónico y la estructura de Lewis?',
      '¿Qué instrumentos virtuales utilizo en esta práctica y cómo funcionan?'
    ],
    1: [
      '¿En qué consiste mi laboratorio asignado de Formación de Agua (2H₂ + O₂ → 2H₂O)?',
      '¿Por qué la molécula de agua tiene enlace Covalente Polar (ΔEN = 1.24) y dipolos?',
      '¿Cuáles son los 4 pasos experimentales del laboratorio de síntesis de H₂O?',
      '¿Cómo actúa la energía de activación y el Mechero en esta reacción?'
    ],
    2: [
      '¿En qué consiste mi laboratorio asignado de Neutralización Ácido-Base (HCl + NaOH)?',
      '¿Qué dice el Libro Guía Digital sobre la escala de pH, Molaridad y neutralización?',
      '¿Cómo se realiza la titulación con la Pipeta Graduada y el Matraz Erlenmeyer?',
      '¿Por qué al reaccionar HCl con NaOH se obtiene pH 7 neutro y sal NaCl?'
    ]
  },

  currentStepQuestion() {
    const practice = this.practices[this.state.currentPracticeIndex] || this.practices[0];
    const step = practice.steps[this.state.currentStepIndex] || practice.steps[practice.steps.length - 1];
    return step ? `¿Cuál es el objetivo científico del paso actual ("${step.name}")?` : null;
  },

  isQuimiAvailable() {
    return !(this.activePracticalExam && this.activePracticalExam.allowAiAssistant === false);
  },

  validateQuimiQuestion(channel, question) {
    if (!this.isQuimiAvailable()) {
      this.showToast('🔒 El docente ha deshabilitado las consultas a Quimi para este examen.');
      return false;
    }
    const allowed = [...(this.assistantPresetQuestions[channel] || [])];
    if (channel === 'contextual') {
      const index = this.getContextualPracticeIndex();
      allowed.push(...(this.assistantLabQuestions[index] || this.assistantLabQuestions[0]));
    }
    if (channel === 'general') allowed.push(this.currentStepQuestion());
    if (typeof question !== 'string' || !allowed.includes(question)) {
      this.showToast('Selecciona una de las consultas disponibles de Quimi.');
      return false;
    }
    return true;
  },

  askQuimiAboutCurrentStep() {
    const assistantTab = document.querySelector('[data-tab="tab-assistant"]');
    if (assistantTab) assistantTab.click();

    this.askQuimiPreset(this.currentStepQuestion());
  },

  askQuimiPreset(questionText) {
    if (!this.validateQuimiQuestion('general', questionText)) return;
    const chatBox = document.getElementById('quimiChatHistory');
    if (!chatBox) return;

    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.innerText = questionText;
    chatBox.appendChild(userBubble);

    setTimeout(() => {
      if (!this.isQuimiAvailable()) return;
      const botBubble = document.createElement('div');
      botBubble.className = 'chat-bubble bot';
      botBubble.innerHTML = this.getQuimiResponse(questionText);
      chatBox.appendChild(botBubble);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 300);

    chatBox.scrollTop = chatBox.scrollHeight;
  },

  getQuimiResponse(question) {
    const p = this.practices[this.state.currentPracticeIndex];

    if (question.includes('¿Por qué reacciona el Sodio con el Cloro')) {
      return `¡Gran pregunta! El <strong>Sodio (Na)</strong> tiene un electrón en su capa más externa y baja electronegatividad (0.93), mientras que el <strong>Cloro (Cl)</strong> posee 7 electrones de valencia y gran electronegatividad (3.16). Al juntarse, ocurre una transferencia neta donde el Sodio cede su electrón para que ambos alcancen el octeto de Lewis estable, formando <strong>NaCl (sal común)</strong>.`;
    }
    if (question.includes('ΔEN')) {
      return `La diferencia de electronegatividad según Linus Pauling clasifica la naturaleza del enlace:<br>
      • Si <strong>ΔEN ≥ 2.0</strong>: Es <em>Iónico</em> (atracción de cationes y aniones).<br>
      • Si <strong>0.4 < ΔEN < 2.0</strong>: Es <em>Covalente Polar</em> (compartición desigual).<br>
      • Si <strong>ΔEN ≤ 0.4</strong>: Es <em>Covalente Apolar</em> (compartición equitativa).`;
    }
    if (question.includes('Mechero Bunsen')) {
      return `El mechero proporciona <strong>energía térmica</strong> para superar la barrera de activación. Aumenta la velocidad de agitación de los átomos hasta que chocan con suficiente impulso cinético para romper enlaces previos y enlazarse.`;
    }
    if (question.includes('seguridad')) {
      return `En un laboratorio físico real, el Sodio reacciona violentamente con la humedad atmosférica y el Cloro gaseoso es corrosivo e irritante. En <strong>QUIMI-K</strong> puedes experimentar cuantas veces desees con total bioseguridad, sin riesgo de quemaduras ni emanaciones tóxicas.`;
    }
    if (question.includes('regla del octeto')) {
      return `Los átomos buscan completar <strong>8 electrones</strong> en su último nivel para adquirir la configuración estable de un gas noble (como el Argón o Neón).`;
    }

    // Si es una pregunta abierta o de conocimientos básicos, usar el motor inteligente de conocimientos básicos + contextual
    return this.buildContextualAnswerFromGuideAndLab(question);
  },

  // ================= MOTOR DE CONOCIMIENTOS BÁSICOS, CONVERSACIONALES Y DEL SISTEMA =================
  getBasicAndConversationalAnswer(rawQuestion, qNorm) {
    const pIndex = this.state.currentPracticeIndex || 0;
    const activePractice = this.practices[pIndex] || this.practices[0];

    // 1. Preguntas sobre AGREGAR / INGRESAR / MODIFICAR información en el LIBRO DIGITAL
    if (
      (qNorm.includes('libro') || qNorm.includes('guia') || qNorm.includes('enciclopedia') || qNorm.includes('informacion') || qNorm.includes('tema')) &&
      (qNorm.includes('ingresar') || qNorm.includes('agregar') || qNorm.includes('anadir') || qNorm.includes('meter') || qNorm.includes('subir') || qNorm.includes('crear') || qNorm.includes('nuevo') || qNorm.includes('mas informacion') || qNorm.includes('modificar') || qNorm.includes('editar') || qNorm.includes('puedo'))
    ) {
      return {
        isDirectComplete: true,
        html: `
          <div>
            ¡<strong>Sí, por supuesto</strong>! 😊 Puedes ingresar más información, nuevos conceptos, fórmulas y procedimientos directamente en el <strong>Libro Guía Digital</strong> del sistema.<br><br>
            <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-left: 4px solid #0284c7; border-radius: 10px; padding: 0.85rem 1rem; margin-bottom: 0.65rem;">
              <strong>📖 ¿Cómo funciona?</strong><br>
              1. Haz clic en el botón <strong>"➕ Agregar Nuevo Tema al Libro Digital"</strong> (aquí abajo o dentro de la pestaña <em>Libro Guía Digital</em>).<br>
              2. Completa el <strong>Título del Tema</strong>, la <strong>Categoría</strong>, la <strong>Fórmula Científica</strong> y el <strong>Procedimiento de Laboratorio</strong>.<br>
              3. Al guardarlo, el nuevo capítulo aparecerá en el Libro Digital y <strong>yo (Quimi) aprenderé esa información al instante</strong> para responder cualquier pregunta que me hagas sobre ese nuevo tema.
            </div>
            <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
              <button type="button" class="btn btn-primary" style="font-size: 0.82rem; padding: 0.45rem 0.9rem; background: #0284c7; border-color: #0369a1; font-weight: 700;" onclick="App.openAddGuideModal()">
                ➕ Agregar Nuevo Tema al Libro Digital Ahora
              </button>
              <button type="button" class="btn btn-outline" style="font-size: 0.82rem; padding: 0.45rem 0.9rem;" onclick="document.querySelector('[data-tab=\\'tab-guide\\']').click()">
                📖 Ir al Libro Guía Digital (${this.guideEntries.length} temas actuales)
              </button>
            </div>
          </div>
        `
      };
    }

    // 2. Saludos, presentación, agradecimientos y conversación básica cotidiana
    const greetingsRegex = /^(hola|buenos dias|buenas tardes|buenas noches|buen dia|que tal|como estas|hey|saludos|hola quimi|buenas)\b/;
    if (greetingsRegex.test(qNorm) && qNorm.split(/\s+/).length <= 6) {
      return {
        isDirectComplete: true,
        html: `
          ¡Hola! 👋 Soy <strong>Quimi</strong>, tu tutor virtual de ciencias del <strong>Colegio Alexander Fleming</strong>.<br><br>
          Estoy listo para ayudarte con:
          <ul style="margin: 0.4rem 0 0.5rem 1.2rem; padding: 0;">
            <li><strong>Conocimientos básicos de Química y Ciencias:</strong> átomos, elementos de la tabla periódica, enlaces, pH, estados de la materia, fórmulas y conversiones.</li>
            <li><strong>Tu Laboratorio Asignado actual:</strong> <em>${activePractice.title}</em> (<code>${activePractice.equation}</code>).</li>
            <li><strong>Instrumentos 2D y Libro Guía Digital:</strong> cómo usar la pipeta, el mechero, la balanza o incluso agregar más temas al Libro Digital.</li>
          </ul>
          ¿Qué te gustaría saber o experimentar hoy? 😊
        `
      };
    }

    if (qNorm.includes('como estas') || qNorm.includes('que tal estas') || qNorm.includes('como te encuentras')) {
      return {
        isDirectComplete: true,
        html: `¡Estoy excelente y con mis circuitos listos para experimentar en el laboratorio! 🤖⚗️ Actualmente tengo cargado tu laboratorio asignado (<strong>${activePractice.title}</strong>) y los <strong>${this.guideEntries.length} capítulos del Libro Guía Digital</strong>. ¿En qué te puedo ayudar hoy?`
      };
    }

    if (qNorm.includes('quien eres') || qNorm.includes('como te llamas') || qNorm.includes('que eres') || qNorm.includes('que puedes hacer') || qNorm.includes('para que sirves')) {
      return {
        isDirectComplete: true,
        html: `
          Soy <strong>Quimi 🤖</strong>, el asistente virtual inteligente del simulador de laboratorio <strong>QUIMI-K</strong> de la <strong>I.E. Alexander Fleming (Tacna)</strong>.<br><br>
          <strong>Mis funciones principales son:</strong>
          <ul style="margin: 0.4rem 0 0.4rem 1.2rem; padding: 0;">
            <li>Responder <strong>preguntas básicas y generales de química</strong> (elementos, fórmulas, definiciones simples, cálculos).</li>
            <li>Absolver <strong>consultas contextuales sobre tu laboratorio asignado</strong> (${activePractice.title}).</li>
            <li>Extraer <strong>conceptos, fórmulas y procedimientos</strong> directamente del <strong>Libro Guía Digital</strong>.</li>
            <li>Guiarte en la manipulación de los <strong>8 instrumentos virtuales 2D</strong> (pipeta graduada, matraz, mechero Bunsen, balanza, etc.).</li>
          </ul>
        `
      };
    }

    if (qNorm === 'gracias' || qNorm.includes('muchas gracias') || qNorm.includes('te lo agradezco') || qNorm === 'ok gracias') {
      return {
        isDirectComplete: true,
        html: `¡Con mucho gusto! 😊 Recuerda que en la ciencia preguntar es el primer paso para descubrir. Si tienes cualquier otra duda sobre química, tu laboratorio o el Libro Digital, escríbeme cuando quieras.`
      };
    }

    if (qNorm === 'una duda' || qNorm === 'tengo una duda' || qNorm === 'tengo una pregunta' || qNorm === 'ayuda' || qNorm === 'ayudame') {
      return {
        isDirectComplete: true,
        html: `¡Claro! Dime cuál es tu duda 😊. Puedes preguntarme sobre <strong>conceptos básicos de química</strong> (ej. <em>¿qué es un átomo?, ¿qué es el agua?, ¿qué es el pH?</em>), sobre <strong>tu laboratorio asignado</strong> (<em>${activePractice.title}</em>), sobre <strong>cómo usar un instrumento</strong> o sobre el <strong>funcionamiento del sistema y del Libro Digital</strong>.`
      };
    }

    // 3. Preguntas sobre el sistema QUIMI-K (roles, salones, evaluaciones, notas)
    if (qNorm.includes('rol') || qNorm.includes('roles') || qNorm.includes('administrador') || qNorm.includes('cambiar rol') || (qNorm.includes('docente') && qNorm.includes('estudiante'))) {
      return {
        isDirectComplete: true,
        html: `
          <strong>🛡️ Gestión de Roles en QUIMI-K:</strong><br>
          • <strong>Ingreso por defecto como Estudiante:</strong> Todo nuevo usuario que se registra o cuya solicitud es aceptada ingresa inicialmente con el rol de <strong>Estudiante</strong>.<br>
          • <strong>Cambio de Rol por el Administrador:</strong> El <strong>Administrador</strong> tiene en su padrón de usuarios un selector directo en la columna <em>Rol</em> para designar si un usuario es <strong>👨‍🎓 Estudiante</strong> o <strong>👩‍🏫 Docente</strong>, mostrando siempre una <strong>ventana emergente de confirmación</strong> antes de aplicar el cambio.
        `
      };
    }

    if (qNorm.includes('nota') || qNorm.includes('calificacion') || qNorm.includes('examen') || qNorm.includes('evaluacion') || qNorm.includes('reporte pdf')) {
      return {
        isDirectComplete: true,
        html: `
          <strong>📝 Evaluaciones y Calificaciones en QUIMI-K:</strong><br>
          En la pestaña <strong>Evaluación & Reporte</strong> puedes resolver el cuestionario de tu práctica de laboratorio o las evaluaciones publicadas por tu docente. El sistema califica en escala vigesimal (<strong>0 a 20</strong>, nota aprobatoria ≥ 14), registra tu nota en tu salón de clases y te permite descargar tu <strong>Reporte Oficial en PDF</strong>.
        `
      };
    }

    // 4. Calculadora rápida y conversiones de unidades (ej. Celsius a Kelvin, mL a Litros, operaciones)
    const tempMatch = qNorm.match(/(\d+(?:\.\d+)?)\s*(?:grados|c|celsius)\s*a\s*(?:kelvin|k)/);
    if (tempMatch) {
      const cVal = parseFloat(tempMatch[1]);
      const kVal = (cVal + 273.15).toFixed(2);
      return {
        isDirectComplete: true,
        html: `🌡️ <strong>Conversión de Temperatura (SI):</strong><br>Aplicando la fórmula del Libro Guía Digital <code>K = °C + 273.15</code>:<br>• <strong>${cVal} °C</strong> equivalen exactamente a <strong>${kVal} K (Kelvin)</strong>.`
      };
    }

    // 5. Diccionario de Elementos Químicos Básicos de la Tabla Periódica
    const basicElements = {
      hidrogeno: { sym: 'H', z: 1, mass: '1.008 u', en: 2.20, group: 'No metal (Grupo 1)', info: 'Es el elemento más ligero y abundante del universo. Forma el agua (H₂O) al unirse con el oxígeno y está presente en todos los ácidos (iones H⁺).' },
      helio: { sym: 'He', z: 2, mass: '4.0026 u', en: '—', group: 'Gas Noble (Grupo 18)', info: 'Gas noble inerte e incoloro con su capa de valencia completa (2 electrones).' },
      carbono: { sym: 'C', z: 6, mass: '12.011 u', en: 2.55, group: 'No metal tetravalente (Grupo 14)', info: 'Base de toda la Química Orgánica y de la vida. Posee tetravalencia (forma 4 enlaces covalentes) y autosaturación (forma cadenas y anillos).' },
      nitrogeno: { sym: 'N', z: 7, mass: '14.007 u', en: 3.04, group: 'No metal (Grupo 15)', info: 'Constituye el 78% del aire atmosférico (N₂) y es esencial en aminoácidos, proteínas y ácidos nucleicos.' },
      oxigeno: { sym: 'O', z: 8, mass: '15.999 u', en: 3.44, group: 'No metal calcógeno (Grupo 16)', info: 'Indispensable para la respiración celular y las reacciones de combustión. Forma óxidos y moléculas polares como el agua (H₂O).' },
      sodio: { sym: 'Na', z: 11, mass: '22.990 u', en: 0.93, group: 'Metal Alcalino (Grupo 1)', info: 'Metal blando, plateado y muy reactivo con el agua. Posee 1 electrón de valencia que cede fácilmente formando el catión Na⁺ (presente en la sal NaCl).' },
      magnesio: { sym: 'Mg', z: 12, mass: '24.305 u', en: 1.31, group: 'Metal Alcalinotérreo (Grupo 2)', info: 'Metal ligero que arde con una llama blanca brillante formando óxido de magnesio (MgO).' },
      cloro: { sym: 'Cl', z: 17, mass: '35.45 u', en: 3.16, group: 'Halógeno (Grupo 17)', info: 'Gas amarillo-verdoso de alta electronegatividad (3.16) con 7 electrones de valencia. Gana 1 electrón formando el anión cloruro (Cl⁻).' },
      potasio: { sym: 'K', z: 19, mass: '39.098 u', en: 0.82, group: 'Metal Alcalino (Grupo 1)', info: 'Metal alcalino muy activo químicamente y electrolito esencial para la transmisión nerviosa.' },
      calcio: { sym: 'Ca', z: 20, mass: '40.078 u', en: 1.00, group: 'Metal Alcalinotérreo (Grupo 2)', info: 'Elemento estructural clave de huesos, dientes y minerales como la piedra caliza (CaCO₃).' },
      hierro: { sym: 'Fe', z: 26, mass: '55.845 u', en: 1.83, group: 'Metal de Transición (Grupo 8)', info: 'Metal ferromagnético fundamental en la industria (acero) y en la hemoglobina de la sangre para transportar oxígeno (estados +2 y +3).' },
      cobre: { sym: 'Cu', z: 29, mass: '63.546 u', en: 1.90, group: 'Metal de Transición (Grupo 11)', info: 'Excelente conductor de la electricidad y el calor, de característico color rojizo.' },
      oro: { sym: 'Au', z: 79, mass: '196.97 u', en: 2.54, group: 'Metal de Transición Noble (Grupo 11)', info: 'Metal precioso amarillo, sumamente dúctil, maleable y resistente a la oxidación y corrosión.' },
      plata: { sym: 'Ag', z: 47, mass: '107.87 u', en: 1.93, group: 'Metal de Transición (Grupo 11)', info: 'Metal blanco brillante con la mayor conductividad eléctrica y térmica de todos los metales.' }
    };

    for (const [elKey, elData] of Object.entries(basicElements)) {
      if (
        qNorm === elKey ||
        qNorm === `que es el ${elKey}` ||
        qNorm === `que es ${elKey}` ||
        qNorm.includes(`elemento ${elKey}`) ||
        qNorm.includes(`sobre el ${elKey}`) ||
        qNorm.includes(`datos del ${elKey}`)
      ) {
        return {
          isDirectComplete: false,
          html: `
            <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-left: 4px solid #2563eb; border-radius: 10px; padding: 0.8rem 1rem; margin-bottom: 0.65rem;">
              <div style="font-size: 0.76rem; font-weight: 800; color: #1d4ed8; text-transform: uppercase;">⚛️ Conocimiento Básico de Elemento Químico</div>
              <div style="font-size: 0.92rem; font-weight: 800; color: #0f172a; margin-top: 0.15rem;">
                ${elKey.charAt(0).toUpperCase() + elKey.slice(1)} (${elData.sym}) — Número Atómico Z = ${elData.z}
              </div>
              <div style="font-size: 0.83rem; color: #334155; margin-top: 0.3rem; line-height: 1.45;">
                • <strong>Masa Atómica:</strong> ${elData.mass} | <strong>Electronegatividad (Pauling):</strong> ${elData.en} | <strong>Familia:</strong> ${elData.group}<br>
                • <strong>Descripción:</strong> ${elData.info}
              </div>
            </div>
          `
        };
      }
    }

    // 6. Conceptos básicos fundamentales explicados en lenguaje sencillo
    const basicConcepts = [
      {
        triggers: ['que es la quimica', 'definicion de quimica', 'para que sirve la quimica'],
        title: '🧪 ¿Qué es la Química?',
        text: 'La <strong>Química</strong> es la ciencia natural y experimental que estudia la <strong>materia</strong>, su composición interna (átomos y moléculas), sus propiedades físicas y químicas, y las transformaciones o reacciones que experimenta junto con los cambios de energía.'
      },
      {
        triggers: ['que es el agua', 'formula del agua', 'molecula de agua'],
        title: '💧 ¿Qué es el Agua (H₂O)?',
        text: 'El <strong>agua (H₂O)</strong> es un compuesto químico vital formado por <strong>2 átomos de Hidrógeno</strong> unidos a <strong>1 átomo de Oxígeno</strong> mediante <strong>enlaces covalentes polares</strong> (ΔEN = 1.24). Es conocida como el <em>disolvente universal</em>, tiene pH neutro (7.0) a 25 °C, punto de fusión de 0 °C y punto de ebullición de 100 °C.'
      },
      {
        triggers: ['que es la sal', 'formula de la sal', 'que es nacl', 'cloruro de sodio'],
        title: '🧂 ¿Qué es la Sal Común (Cloruro de Sodio - NaCl)?',
        text: 'El <strong>Cloruro de Sodio (NaCl)</strong> es un compuesto iónico cristalino formado por el catión <strong>Sodio (Na⁺)</strong> y el anión <strong>Cloruro (Cl⁻)</strong> con una diferencia de electronegatividad <strong>ΔEN = 2.23</strong>. En el simulador QUIMI-K se obtiene tanto por síntesis directa (<code>2Na + Cl₂ → 2NaCl</code>) como por neutralización ácido-base (<code>HCl + NaOH → NaCl + H₂O</code>).'
      },
      {
        triggers: ['que es un atomo', 'definicion de atomo', 'partes del atomo'],
        title: '⚛️ ¿Qué es un Átomo?',
        text: 'El <strong>átomo</strong> es la unidad más pequeña y fundamental de la materia que conserva las propiedades de un elemento químico. Tiene dos zonas: el <strong>núcleo central</strong> (que contiene <strong>protones p⁺</strong> con carga positiva y <strong>neutrones n°</strong> sin carga) y la <strong>nube electrónica exterior</strong> (donde giran los <strong>electrones e⁻</strong> con carga negativa).'
      },
      {
        triggers: ['que es una molecula', 'definicion de molecula'],
        title: '🔗 ¿Qué es una Molécula?',
        text: 'Una <strong>molécula</strong> es un conjunto eléctricamente neutro y estable de dos o más átomos unidos entre sí mediante enlaces químicos covalentes, como el oxígeno que respiramos (<code>O₂</code>), el agua (<code>H₂O</code>) o el dióxido de carbono (<code>CO₂</code>).'
      },
      {
        triggers: ['que es el ph', 'escala de ph', 'para que sirve el ph'],
        title: '📊 ¿Qué es el pH?',
        text: 'El <strong>pH (Potencial de Hidrógeno)</strong> es una escala numérica del <strong>0 al 14</strong> que mide qué tan ácida o básica (alcalina) es una disolución acuosa según su concentración de iones hidrógeno (<code>pH = -log[H⁺]</code>):<br>• <strong>pH menor a 7:</strong> Sustancia Ácida (ej. jugo de limón, ácido clorhídrico HCl).<br>• <strong>pH igual a 7:</strong> Sustancia Neutra (ej. agua pura destilada).<br>• <strong>pH mayor a 7:</strong> Sustancia Básica o Alcalina (ej. jabón, hidróxido de sodio NaOH).'
      },
      {
        triggers: ['que es un acido', 'que es una base', 'diferencia entre acido y base'],
        title: '⚗️ ¿Qué es un Ácido y qué es una Base?',
        text: 'Según Arrhenius y Brønsted-Lowry:<br>• Un <strong>Ácido</strong> es toda sustancia que en agua libera protones o iones hidrógeno (<strong>H⁺</strong>), tiene sabor agrio, pH < 7 y enrojece el papel tornasol (ej. <code>HCl</code>, <code>H₂SO₄</code>).<br>• Una <strong>Base (o Hidróxido)</strong> es toda sustancia que libera iones hidroxilo (<strong>OH⁻</strong>) o acepta protones, tiene tacto jabonoso, pH > 7 y azulea el papel tornasol (ej. <code>NaOH</code>, <code>Ca(OH)₂</code>).'
      },
      {
        triggers: ['que es la materia', 'estados de la materia'],
        title: '🧊 ¿Qué es la Materia y cuáles son sus Estados?',
        text: 'La <strong>materia</strong> es todo aquello que tiene <strong>masa</strong> y ocupa un <strong>volumen</strong> en el espacio. Sus estados fundamentales son:<br>• <strong>Sólido:</strong> Forma y volumen fijos (partículas muy unidas).<br>• <strong>Líquido:</strong> Volumen fijo pero forma variable (se adapta al recipiente).<br>• <strong>Gaseoso:</strong> Ni forma ni volumen fijos (las partículas se expanden libremente).<br>• <strong>Plasma:</strong> Gas ionizado a alta temperatura (como en el Sol).'
      },
      {
        triggers: ['que es un mol', 'numero de avogadro'],
        title: '⚖️ ¿Qué es el Mol y el Número de Avogadro?',
        text: 'El <strong>mol</strong> es la unidad del Sistema Internacional para medir la cantidad de sustancia. <strong>1 mol</strong> de cualquier sustancia contiene exactamente <strong>6.022 × 10²³ partículas</strong> (átomos, moléculas o iones), cifra conocida como el <strong>Número de Avogadro</strong>. Se calcula dividiendo la masa en gramos entre la masa molar: <code>n = m / M</code>.'
      }
    ];

    for (const item of basicConcepts) {
      if (item.triggers.some(t => qNorm.includes(t))) {
        return {
          isDirectComplete: false,
          html: `
            <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-left: 4px solid #16a34a; border-radius: 10px; padding: 0.8rem 1rem; margin-bottom: 0.65rem;">
              <div style="font-size: 0.88rem; font-weight: 800; color: #166534; margin-bottom: 0.25rem;">${item.title}</div>
              <div style="font-size: 0.85rem; color: #1e293b; line-height: 1.5;">${item.text}</div>
            </div>
          `
        };
      }
    }

    return null;
  },

  // ================= OPCIÓN 2: RESPUESTAS CONTEXTUALES (LABORATORIO ASIGNADO + LIBRO GUÍA DIGITAL) =================
  activeAssistantSubtab: 'general',

  contextualInitialized: false,

  contextualPracticeIndex: null,

  getContextualPracticeIndex() {
    return Number.isInteger(this.contextualPracticeIndex) && this.practices[this.contextualPracticeIndex]
      ? this.contextualPracticeIndex
      : (this.state.currentPracticeIndex || 0);
  },

  switchAssistantSubtab(mode) {
    this.activeAssistantSubtab = mode === 'contextual' ? 'contextual' : 'general';

    const generalPane = document.getElementById('quimiSubtabGeneral');
    const contextualPane = document.getElementById('quimiSubtabContextual');
    const btnGeneral = document.getElementById('btnQuimiModeGeneral');
    const btnContextual = document.getElementById('btnQuimiModeContextual');

    if (generalPane) generalPane.style.display = this.activeAssistantSubtab === 'general' ? 'block' : 'none';
    if (contextualPane) contextualPane.style.display = this.activeAssistantSubtab === 'contextual' ? 'block' : 'none';

    if (btnGeneral && btnContextual) {
      if (this.activeAssistantSubtab === 'general') {
        btnGeneral.style.border = '2px solid #2563eb';
        btnGeneral.style.background = '#ffffff';
        btnGeneral.style.boxShadow = '0 2px 8px rgba(37, 99, 235, 0.15)';
        btnContextual.style.border = '2px solid transparent';
        btnContextual.style.background = 'transparent';
        btnContextual.style.boxShadow = 'none';
      } else {
        btnContextual.style.border = '2px solid #16a34a';
        btnContextual.style.background = '#ffffff';
        btnContextual.style.boxShadow = '0 2px 8px rgba(22, 163, 74, 0.18)';
        btnGeneral.style.border = '2px solid transparent';
        btnGeneral.style.background = 'transparent';
        btnGeneral.style.boxShadow = 'none';
      }
    }

    if (this.activeAssistantSubtab === 'contextual') {
      this.updateContextualAssistantUI();
    }
  },

  updateContextualAssistantUI() {
    const pIndex = this.getContextualPracticeIndex();
    const p = this.practices[pIndex] || this.practices[0];
    const user = this.state.currentUser;
    const salonName = (user && user.classroom) ? user.classroom : '4to "A" Secundaria';

    const titleEl = document.getElementById('quimiActiveLabBannerTitle');
    if (titleEl) {
      titleEl.innerText = `Práctica ${pIndex + 1}: ${p.title}`;
    }

    const subEl = document.getElementById('quimiActiveLabBannerSub');
    if (subEl) {
      const stepIndex = pIndex === this.state.currentPracticeIndex ? this.state.currentStepIndex : 0;
      const stepObj = p.steps[stepIndex] || p.steps[p.steps.length - 1];
      subEl.innerHTML = `Salón: <strong>${salonName}</strong> • Ecuación: <strong>${p.equation}</strong> • Paso de referencia: <strong>${stepObj ? stepObj.name : 'Completado'}</strong> • Fuente: <strong>Libro Guía Digital (${this.guideEntries.length} capítulos)</strong>`;
    }

    const selEl = document.getElementById('quimiContextLabSelector');
    if (selEl) {
      selEl.value = String(pIndex);
    }

    // Renderizar chips dinámicos propios del laboratorio asignado actual
    const chipsBox = document.getElementById('quimiLabDynamicChips');
    if (chipsBox) {
      const labQuestionsByPractice = this.assistantLabQuestions;
      const qs = labQuestionsByPractice[pIndex] || labQuestionsByPractice[0];
      chipsBox.innerHTML = qs.map(q => `
        <button type="button" class="btn btn-outline" style="font-size: 0.75rem; padding: 0.3rem 0.65rem; background: #f0fdf4; border-color: #86efac; color: #166534; font-weight: 600;" onclick="App.askContextualQuestion('${q.replace(/'/g, "\\'")}')">
          🧪 ${q}
        </button>
      `).join('');
    }

    if (!this.contextualInitialized) {
      this.contextualInitialized = true;
      this.clearContextualChat();
    }
  },

  changeContextualLabPractice(val) {
    const idx = parseInt(val, 10);
    if (!isNaN(idx) && this.practices[idx]) {
      // Consultar otro tema no debe reiniciar ni modificar la mesa experimental.
      this.contextualPracticeIndex = idx;
      this.updateContextualAssistantUI();

      const p = this.practices[idx];
      const chatBox = document.getElementById('quimiContextualChatHistory');
      if (chatBox) {
        const botBubble = document.createElement('div');
        botBubble.className = 'chat-bubble bot';
        botBubble.innerHTML = `
          🔄 <strong>Contexto de Laboratorio actualizado:</strong> Ahora estoy sincronizado con <strong>${p.title}</strong> (Ecuación: <code>${p.equation}</code>) y con los <strong>${this.guideEntries.length} capítulos del Libro Guía Digital</strong>. Selecciona una de las consultas disponibles abajo.
        `;
        chatBox.appendChild(botBubble);
        chatBox.scrollTop = chatBox.scrollHeight;
      }
    }
  },

  clearContextualChat() {
    const chatBox = document.getElementById('quimiContextualChatHistory');
    if (!chatBox) return;
    const pIndex = this.getContextualPracticeIndex();
    const p = this.practices[pIndex] || this.practices[0];

    chatBox.innerHTML = `
      <div class="chat-bubble bot" style="max-width: 94%;">
        <div style="display: flex; align-items: center; gap: 0.45rem; margin-bottom: 0.35rem;">
          <span style="background: #dcfce7; color: #166534; font-size: 0.72rem; font-weight: 800; padding: 0.15rem 0.55rem; border-radius: 999px;">🧠 MODO RESPUESTAS CONTEXTUALES ACTIVO</span>
          <span style="background: #dbeafe; color: #1e40af; font-size: 0.72rem; font-weight: 700; padding: 0.15rem 0.55rem; border-radius: 999px;">📖 Conectado al Libro Guía Digital</span>
        </div>
        ¡Hola! Estoy en el apartado de <strong>Respuestas Contextuales</strong>. Aquí puedo absolver <strong>las consultas predefinidas disponibles</strong> sobre tu laboratorio asignado actual (<strong>${p.title}</strong> • <code>${p.equation}</code>), sobre los <strong>8 instrumentos virtuales</strong> o sobre todos los temas del sistema.<br><br>
        Toda mi información proviene directamente del <strong>Libro Guía Digital</strong> (explicaciones simples de conceptos, fórmulas científicas y procedimientos de laboratorio). <strong>Selecciona uno de los botones de consulta:</strong>
      </div>
    `;
  },

  askContextualQuestion(questionText) {
    if (!this.validateQuimiQuestion('contextual', questionText)) return;
    const chatBox = document.getElementById('quimiContextualChatHistory');
    if (!chatBox) return;

    // Asegurar que la sub-pestaña contextual esté visible
    if (this.activeAssistantSubtab !== 'contextual') {
      this.switchAssistantSubtab('contextual');
    }

    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.innerText = questionText;
    chatBox.appendChild(userBubble);
    chatBox.scrollTop = chatBox.scrollHeight;

    const answer = this.buildContextualAnswerFromGuideAndLab(questionText, this.getContextualPracticeIndex());
    setTimeout(() => {
      if (!this.isQuimiAvailable()) return;
      const botBubble = document.createElement('div');
      botBubble.className = 'chat-bubble bot';
      botBubble.style.maxWidth = '95%';
      botBubble.innerHTML = answer;
      chatBox.appendChild(botBubble);
      chatBox.scrollTop = chatBox.scrollHeight;
    }, 280);
  },

  normalizeQueryText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿?¡!.,;:()]/g, ' ')
      .trim();
  },

  buildContextualAnswerFromGuideAndLab(rawQuestion, practiceIndex = this.state.currentPracticeIndex || 0) {
    this.loadCustomGuideEntries();
    const qNorm = this.normalizeQueryText(rawQuestion);

    // 0. Verificar primero Conocimientos Básicos, Conversacionales y del Sistema
    const basicAns = this.getBasicAndConversationalAnswer(rawQuestion, qNorm);
    if (basicAns && basicAns.isDirectComplete) {
      return basicAns.html;
    }

    const stopWords = new Set([
      'una', 'uno', 'unos', 'unas', 'los', 'las', 'del', 'por', 'para', 'con', 'sin', 'sobre', 'entre',
      'como', 'cual', 'cuales', 'que', 'quien', 'donde', 'cuando', 'cuanto', 'mas', 'menos', 'muy',
      'este', 'esta', 'estos', 'estas', 'ese', 'esa', 'eso', 'tiene', 'tienen', 'puedo', 'puede',
      'hacer', 'hace', 'dice', 'duda', 'pregunta', 'consulta', 'favor', 'quiero', 'saber', 'explica',
      'explicame', 'dime', 'son', 'sea', 'hay', 'ser', 'esta'
    ]);

    const tokens = qNorm.split(/\s+/).filter(w => (w.length >= 3 || w === 'ph' || w === 'si' || w === 'na' || w === 'cl') && !stopWords.has(w));

    const pIndex = practiceIndex;
    const activePractice = this.practices[pIndex] || this.practices[0];
    const stepIndex = pIndex === this.state.currentPracticeIndex ? this.state.currentStepIndex : 0;
    const currentStep = activePractice.steps[stepIndex] || activePractice.steps[0];

    // 1. Mapa de palabras clave hacia los capítulos del Libro Guía Digital (this.guideEntries)
    const guideKeywordMap = {
      'g-quimica-medicion': ['quimica', 'ramas', 'organica', 'inorganica', 'analitica', 'fisicoquimica', 'bioquimica', 'metodo cientifico', 'sistema internacional', 'medicion', 'unidades', 'kelvin', 'kilogramo', 'incertidumbre'],
      'g-materia-estados': ['materia', 'estados', 'solido', 'liquido', 'gaseoso', 'plasma', 'cambios de fase', 'fusion', 'ebullicion', 'evaporacion', 'sublimacion', 'condensacion', 'solidificacion', 'densidad', 'presion', 'extensivas', 'intensivas'],
      'g-clasificacion-materia': ['clasificacion', 'sustancias puras', 'elementos', 'compuestos', 'mezclas', 'homogenea', 'heterogenea', 'separacion', 'filtracion', 'decantacion', 'destilacion', 'centrifugacion', 'coloide', 'disolucion'],
      'g-atomo-modelos': ['atomo', 'modelos atomicos', 'dalton', 'thomson', 'rutherford', 'bohr', 'schrodinger', 'particulas', 'proton', 'protones', 'neutron', 'neutrones', 'electron', 'electrones', 'nucleo', 'isotopos', 'isobaros', 'isotonos', 'numero atomico', 'masa atomica'],
      'g-configuracion-cuantica': ['numeros cuanticos', 'cuantico', 'cuanticos', 'configuracion electronica', 'serrucho', 'aufbau', 'pauli', 'hund', 'orbital', 'orbitales', 'espin', 'azimutal', 'valencia', 'subnivel'],
      'g-tabla-periodica': ['tabla periodica', 'moseley', 'periodos', 'grupos', 'metales', 'alcalinos', 'halogenos', 'gases nobles', 'radio atomico', 'energia de ionizacion', 'afinidad electronica', 'propiedades periodicas'],
      'g-enlace-quimico': ['enlace', 'enlaces', 'ionico', 'covalente', 'polar', 'apolar', 'metalico', 'lewis', 'octeto', 'pauling', 'electronegatividad', 'delta', 'den', 'transferencia', 'dipolo', 'nacl', 'cloruro de sodio', 'sodio', 'cloro'],
      'g-nomenclatura-inorganica': ['nomenclatura', 'funciones inorganicas', 'oxidos', 'anhidridos', 'hidroxidos', 'acidos', 'hidracidos', 'oxacidos', 'sales', 'haloideas', 'oxisales', 'iupac', 'stock', 'tradicional', 'clasica'],
      'g-reacciones-balanceo': ['reaccion', 'reacciones', 'transformaciones', 'balanceo', 'tanteo', 'redox', 'sintesis', 'adicion', 'descomposicion', 'desplazamiento', 'metatesis', 'combustion', 'exotermica', 'endotermica', 'precipitado'],
      'g-estequiometria-mol': ['mol', 'moles', 'estequiometria', 'avogadro', 'masa molar', 'lavoisier', 'proust', 'reactivo limitante', 'rendimiento', 'volumen molar', 'gramos', 'conservacion de la masa'],
      'g-soluciones-ph': ['soluciones', 'disoluciones', 'soluto', 'solvente', 'concentracion', 'molaridad', 'ph', 'poh', 'acido', 'base', 'alcalino', 'neutralizacion', 'titulacion', 'arrhenius', 'bronsted', 'fenolftaleina', 'hcl', 'naoh', 'hidroxido de sodio', 'acido clorhidrico'],
      'g-carbono-propiedades': ['carbono', 'concatenacion', 'tetravalencia', 'autosaturacion', 'hibridacion', 'sp3', 'sp2', 'sp', 'sigma', 'pi', 'tetraedrico', 'cadenas carbonadas', 'aromaticos', 'benceno'],
      'g-hidrocarburos-funciones': ['hidrocarburos', 'alcanos', 'alquenos', 'alquinos', 'parafinas', 'olefinas', 'metano', 'etano', 'propano', 'butano', 'grupos funcionales', 'alcoholes', 'aldehidos', 'cetonas', 'acidos carboxilicos', 'esteres', 'aminas', 'amidas', 'etanol'],
      'g-lab-instrumentos-pipeta': ['pipeta', 'pipeteo', 'menisco', 'aforo', 'enrase', 'enrasar', 'propipeta', 'volumetrico', 'volumen', 'paralaje', 'alicuota', 'probeta', 'erlenmeyer', 'matraz'],
      'g-lab-mechero-bunsen': ['mechero', 'bunsen', 'llama', 'azul', 'amarilla', 'luminosa', 'collarin', 'virola', 'hollin', 'calentamiento', '1500', 'oxidante', 'reductor', 'encendido'],
      'g-lab-bioseguridad-sga': ['bioseguridad', 'seguridad', 'sga', 'pictogramas', 'epp', 'bata', 'gafas', 'guantes', 'peligro', 'corrosivo', 'inflamable', 'toxico', 'emergencia']
    };

    // Puntuar cada capítulo del Libro Guía Digital
    const scoredEntries = this.guideEntries.map(entry => {
      let score = 0;
      const termNorm = this.normalizeQueryText(entry.term);
      const catNorm = this.normalizeQueryText(entry.category);
      const descNorm = this.normalizeQueryText(entry.desc);
      const formNorm = this.normalizeQueryText(entry.formula || '');
      const procNorm = this.normalizeQueryText(entry.procedure || '');
      const fullNorm = this.normalizeQueryText(entry.fullContent || '');
      const kwList = guideKeywordMap[entry.id] || [];

      kwList.forEach(kw => {
        if (qNorm.includes(kw)) {
          score += kw.includes(' ') ? 18 : 12;
        }
      });

      tokens.forEach(tk => {
        if (termNorm.includes(tk)) score += 12;
        if (formNorm.includes(tk)) score += 9;
        if (catNorm.includes(tk)) score += 5;
        if (descNorm.includes(tk)) score += 5;
        if (procNorm.includes(tk)) score += 4;
        if (fullNorm.includes(tk)) score += 2;
      });

      return { entry, score };
    }).sort((a, b) => b.score - a.score);

    // 2. Detectar si pregunta por un instrumento específico de this.toolsDatabase
    const toolKeywords = {
      pipeta: ['pipeta', 'pipetear', 'pipeteo', 'menisco', 'aforo', 'enrasar', 'propipeta', 'aspirar', 'dispensar'],
      matraz: ['matraz', 'erlenmeyer', 'vortice', 'agitar', 'agitacion'],
      tubo: ['tubo de ensayo', 'tubo', 'gradilla', 'precipitado'],
      mechero: ['mechero', 'bunsen', 'llama', 'collarin', 'calentar', 'fuego'],
      balanza: ['balanza', 'pesar', 'tare', 'tara', 'gramos', 'gravimetrico'],
      termometro: ['termometro', 'temperatura', 'celsius', 'sonda', 'termico'],
      phmetro: ['phmetro', 'sensor de ph', 'papel tornasol', 'electrodo', 'potencial de hidrogeno'],
      espatula: ['espatula', 'vidrio de reloj', 'cristales', 'muestreo', 'polvo']
    };

    let matchedTool = null;
    for (const [tKey, kws] of Object.entries(toolKeywords)) {
      if (kws.some(k => qNorm.includes(k))) {
        matchedTool = this.toolsDatabase[tKey];
        break;
      }
    }

    // 3. Detectar si pregunta específicamente por el laboratorio asignado / práctica / pasos / experimento
    let targetPracticeIndex = pIndex;
    if (qNorm.includes('practica 1') || qNorm.includes('lab 1') || qNorm.includes('sodio') || qNorm.includes('cloro') || qNorm.includes('nacl')) {
      targetPracticeIndex = 0;
    } else if (qNorm.includes('practica 2') || qNorm.includes('lab 2') || qNorm.includes('agua') || qNorm.includes('h2o') || qNorm.includes('hidrogeno') || qNorm.includes('oxigeno') || qNorm.includes('molecula polar')) {
      targetPracticeIndex = 1;
    } else if (qNorm.includes('practica 3') || qNorm.includes('lab 3') || qNorm.includes('neutralizacion') || qNorm.includes('hcl') || qNorm.includes('naoh') || qNorm.includes('titulacion')) {
      targetPracticeIndex = 2;
    }

    const targetPractice = this.practices[targetPracticeIndex] || activePractice;
    const asksAboutAssignedLab =
      qNorm.includes('laboratorio') ||
      qNorm.includes('asignad') ||
      qNorm.includes('practica') ||
      qNorm.includes('experimento') ||
      qNorm.includes('paso') ||
      qNorm.includes('ecuacion') ||
      qNorm.includes('reactivo') ||
      qNorm.includes('consiste');

    // Si no hubo match ni en conceptos básicos, ni en el Libro Guía, ni en instrumentos, ni en el laboratorio asignado,
    // dar una respuesta orientadora amigable con conocimientos generales sin forzar un capítulo no relacionado
    const topScore = scoredEntries[0] ? scoredEntries[0].score : 0;
    if (!basicAns && topScore === 0 && !matchedTool && !asksAboutAssignedLab) {
      return `
        <div>
          🤖 <strong>Quimi:</strong> He recibido tu consulta <em>"${rawQuestion}"</em>.<br><br>
          Puedo responderte de forma directa sobre:
          <ul style="margin: 0.4rem 0 0.6rem 1.2rem; padding: 0; font-size: 0.85rem;">
            <li><strong>Conocimientos Básicos de Química:</strong> Pregúntame por ej. <em>"¿Qué es la química?"</em>, <em>"¿Qué es un átomo?"</em>, <em>"¿Qué es el pH?"</em>, <em>"¿Qué es el agua?"</em>, <em>"¿Qué es un ácido o una base?"</em> o por cualquier elemento (<em>Sodio, Cloro, Carbono, Oxígeno, Hierro, Oro...</em>).</li>
            <li><strong>Tu Laboratorio Asignado (${activePractice.title}):</strong> Pregúntame <em>"¿En qué consiste mi laboratorio asignado?"</em> o <em>"¿Cuáles son los pasos de la práctica?"</em>.</li>
            <li><strong>El Libro Guía Digital (${this.guideEntries.length} capítulos):</strong> Conceptos, fórmulas y procedimientos, o haz clic en <strong>➕ Agregar Nuevo Tema al Libro Digital</strong> si deseas enseñarme un tema nuevo.</li>
          </ul>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button type="button" class="btn btn-outline" style="font-size: 0.76rem; padding: 0.3rem 0.65rem;" onclick="App.askContextualQuestion('¿En qué consiste mi laboratorio asignado y cuáles son sus pasos?')">
              🔬 Explicar mi Laboratorio Asignado
            </button>
            <button type="button" class="btn btn-outline" style="font-size: 0.76rem; padding: 0.3rem 0.65rem;" onclick="App.openAddGuideModal()">
              ➕ Agregar Tema al Libro Digital
            </button>
          </div>
        </div>
      `;
    }

    const defaultGuideByPractice = {
      0: 'g-enlace-quimico',
      1: 'g-enlace-quimico',
      2: 'g-soluciones-ph'
    };

    let bestGuideEntry = topScore > 0
      ? scoredEntries[0].entry
      : this.guideEntries.find(e => e.id === defaultGuideByPractice[targetPracticeIndex]) || this.guideEntries[0];

    const secondGuideEntry = (scoredEntries[1] && scoredEntries[1].score >= 12 && scoredEntries[1].entry.id !== bestGuideEntry.id)
      ? scoredEntries[1].entry
      : null;

    // Calcular datos del motor de reacciones para la práctica consultada
    const el1 = ReactionEngine.elements[targetPractice.reactant1] || ReactionEngine.elements['Na'];
    const el2 = ReactionEngine.elements[targetPractice.reactant2] || ReactionEngine.elements['Cl'];
    const bondEval = ReactionEngine.evaluateBond(el1, el2);

    // Construir bloque de explicación contextual del Laboratorio Asignado
    let labContextHtml = '';
    if (asksAboutAssignedLab) {
      const stepsListHtml = targetPractice.steps.map(s =>
        `<li style="margin-bottom: 0.2rem;"><strong>Paso ${s.step} (${s.name}):</strong> ${s.desc} <em style="color:#0369a1;">(${s.hint})</em></li>`
      ).join('');

      labContextHtml = `
        <div style="background: #f0fdf4; border: 1px solid #86efac; border-left: 4px solid #16a34a; border-radius: 10px; padding: 0.85rem 1rem; margin-bottom: 0.75rem;">
          <div style="font-size: 0.76rem; font-weight: 800; color: #15803d; text-transform: uppercase; margin-bottom: 0.25rem;">
            🔬 Respuesta Referida al Laboratorio Asignado (${targetPractice.title})
          </div>
          <div style="font-size: 0.86rem; color: #1e293b; line-height: 1.5;">
            • <strong>Objetivo Experimental:</strong> ${targetPractice.subtext}.<br>
            • <strong>Ecuación Química Balanceada:</strong> <code style="background:#dcfce7; padding: 0.1rem 0.4rem; border-radius: 4px; font-weight: 700; color: #166534;">${targetPractice.equation}</code><br>
            • <strong>Análisis de Electronegatividad (Pauling):</strong> Entre <strong>${el1.name} (${el1.symbol}, EN=${el1.en})</strong> y <strong>${el2.name} (${el2.symbol}, EN=${el2.en})</strong> se obtiene <strong>ΔEN = ${bondEval ? bondEval.deltaEN : '2.23'}</strong> → Clasificado como <strong>Enlace ${bondEval ? bondEval.bondType : 'Iónico'}</strong>.<br>
            • <strong>Procedimiento Paso a Paso en el Laboratorio Asignado:</strong>
            <ul style="margin: 0.35rem 0 0.2rem 1.1rem; padding: 0;">
              ${stepsListHtml}
            </ul>
          </div>
        </div>
      `;
    } else if (!basicAns) {
      labContextHtml = `
        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.55rem 0.85rem; margin-bottom: 0.75rem; font-size: 0.8rem; color: #334155;">
          🔗 <strong>Aplicación en tu Laboratorio Asignado (${activePractice.title}):</strong> En tu práctica activa (<code>${activePractice.equation}</code>, Paso actual: <em>${currentStep.name}</em>), este fundamento científico del Libro Guía Digital permite comprender la reacción y el manejo del instrumental.
        </div>
      `;
    }

    // Construir bloque si se detectó un instrumento virtual
    let toolHtml = '';
    if (matchedTool) {
      const toolSteps = matchedTool.steps.map(s => `<li><strong>${s.title}:</strong> ${s.desc}</li>`).join('');
      toolHtml = `
        <div style="background: #eff6ff; border: 1px solid #93c5fd; border-left: 4px solid #2563eb; border-radius: 10px; padding: 0.85rem 1rem; margin-bottom: 0.75rem;">
          <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.35rem;">
            <span style="font-size: 0.78rem; font-weight: 800; color: #1d4ed8; text-transform: uppercase;">
              ${matchedTool.icon} Instrumento Virtual del Laboratorio: ${matchedTool.title}
            </span>
            <button type="button" class="btn btn-primary" style="font-size: 0.74rem; padding: 0.25rem 0.65rem;" onclick="App.openToolGuide('${matchedTool.id}')">
              ✋ Interactuar en Mesa 2D con ${matchedTool.title.split('(')[0].trim()}
            </button>
          </div>
          <p style="font-size: 0.84rem; color: #1e293b; margin: 0 0 0.4rem 0;">${matchedTool.desc}</p>
          <ul style="font-size: 0.8rem; color: #334155; margin: 0 0 0.4rem 1.1rem; padding: 0;">
            ${toolSteps}
          </ul>
          <div style="font-size: 0.78rem; color: #b91c1c; background: #fef2f2; padding: 0.35rem 0.6rem; border-radius: 6px; border: 1px solid #fecaca;">
            ⚠️ <strong>Bioseguridad:</strong> ${matchedTool.safety}
          </div>
        </div>
      `;
    }

    // Construir bloque principal extraído del LIBRO GUÍA DIGITAL (this.guideEntries)
    const renderGuideCard = (entry, isPrimary = true) => `
      <div style="background: #ffffff; border: 1px solid ${isPrimary ? '#7dd3fc' : '#e2e8f0'}; border-left: 4px solid ${isPrimary ? '#0284c7' : '#64748b'}; border-radius: 10px; padding: 0.9rem 1rem; margin-bottom: 0.65rem; box-shadow: 0 1px 4px rgba(15, 23, 42, 0.05);">
        <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.4rem;">
          <div>
            <span style="font-size: 0.7rem; font-weight: 800; text-transform: uppercase; background: #e0f2fe; color: #0369a1; padding: 0.15rem 0.5rem; border-radius: 999px;">
              📖 Extraído del Libro Guía Digital • ${entry.category}
            </span>
            <h4 style="font-size: 0.95rem; font-weight: 800; color: #0f172a; margin: 0.25rem 0 0 0;">${entry.term}</h4>
          </div>
          <button type="button" class="guide-read-btn" style="font-size: 0.76rem; padding: 0.3rem 0.7rem; background: #0284c7; color: #ffffff; border-radius: 6px; border: none; cursor: pointer; font-weight: 700;" onclick="App.openGuideModal('${entry.id}')">
            📖 Abrir Capítulo en Libro Digital →
          </button>
        </div>

        ${entry.formula ? `
          <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 6px; padding: 0.4rem 0.7rem; margin: 0.4rem 0; font-family: monospace; font-size: 0.85rem; font-weight: 700; color: #065f46;">
            📐 Fórmula del Libro Digital: ${entry.formula}
          </div>
        ` : ''}

        <div style="font-size: 0.84rem; color: #334155; line-height: 1.5; margin-top: 0.35rem;">
          <strong>💡 Explicación Simple del Concepto:</strong> ${entry.desc}
        </div>

        ${entry.procedure ? `
          <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 6px; padding: 0.45rem 0.7rem; margin-top: 0.45rem; font-size: 0.8rem; color: #0369a1;">
            <strong>🔬 Procedimiento de Laboratorio:</strong> ${entry.procedure}
          </div>
        ` : ''}

        <details style="margin-top: 0.55rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.45rem 0.75rem;">
          <summary style="font-size: 0.79rem; font-weight: 700; color: #0f172a; cursor: pointer;">
            📄 Ver desarrollo teórico completo de "${entry.term}" aquí mismo
          </summary>
          <div style="font-size: 0.81rem; color: #334155; line-height: 1.5; margin-top: 0.5rem; border-top: 1px solid #e2e8f0; padding-top: 0.5rem;">
            ${entry.fullContent}
          </div>
        </details>
      </div>
    `;

    return `
      <div>
        ${basicAns ? basicAns.html : `
          <div style="margin-bottom: 0.55rem; font-size: 0.88rem; color: #0f172a;">
            🤖 <strong>Quimi (Respuesta Contextual):</strong> Aquí tienes la respuesta a tu consulta <em>"${rawQuestion}"</em> basada en tu <strong>Laboratorio Asignado</strong> y el <strong>Libro Guía Digital</strong>:
          </div>
        `}
        ${labContextHtml}
        ${toolHtml}
        ${renderGuideCard(bestGuideEntry, true)}
        ${secondGuideEntry ? renderGuideCard(secondGuideEntry, false) : ''}
      </div>
    `;
  },
});
