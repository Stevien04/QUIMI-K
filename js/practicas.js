/**
 * QUIMI-K · Procedimiento paso a paso de las prácticas.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // Seleccionar práctica curada
  selectPractice(index) {
    this.state.currentPracticeIndex = parseInt(index);
    this.state.currentStepIndex = 0;
    this.state.heatActive = false;
    this.resetSimulation();
    this.renderCurrentPracticeSteps();
    this.renderQuiz();
    this.updateReactionAnalysis();

    const p = this.practices[this.state.currentPracticeIndex];
    const eqPill = document.getElementById('chamberEquationPill');
    if (eqPill) eqPill.innerText = p.equation;

    document.getElementById('labLogText').innerText = `Se ha cargado la ${p.title}. Proceda a ejecutar el Paso 1 (${p.steps[0].name}) o pulse "⚡ Simular Reacción Molecular" para observar la reacción completa a nivel subatómico.`;
    document.getElementById('experimentStatusBadge').className = 'status-tag status-pending';
    document.getElementById('experimentStatusBadge').innerText = 'Paso 1 Pendiente';
    this.updateContextualAssistantUI();
    this.renderMolecularMechanismStages();
    this.updateMolecularTelemetry();
  },

  // Estado de inspección de paso desplegado en la columna izquierda
  inspectedStepIndex: null,

  activeProcedureModalLabIndex: 0,

  // Renderizar procedimiento detallado paso a paso en la columna de Guía de Práctica
  renderCurrentPracticeSteps() {
    const p = this.practices[this.state.currentPracticeIndex];
    const container = document.getElementById('stepsList');
    if (!container || !p) return;

    const totalSteps = p.steps.length;
    const completedCount = Math.min(this.state.currentStepIndex, totalSteps);
    const pct = Math.round((completedCount / totalSteps) * 100);

    // Actualizar barra de progreso superior
    const summaryEl = document.getElementById('practiceProgressSummary');
    const pctEl = document.getElementById('practiceProgressPercent');
    const fillEl = document.getElementById('practiceProgressBarFill');

    if (summaryEl) {
      summaryEl.innerText = completedCount >= totalSteps
        ? `¡Procedimiento Completado! (${totalSteps}/${totalSteps} pasos)`
        : `Progreso: Paso ${this.state.currentStepIndex + 1} de ${totalSteps}`;
    }
    if (pctEl) pctEl.innerText = `${pct}%`;
    if (fillEl) fillEl.style.width = `${pct}%`;

    // Por defecto mostrar expandido el paso activo (o el que el usuario haya abierto manualmente)
    const expandedIdx = this.inspectedStepIndex !== null
      ? this.inspectedStepIndex
      : Math.min(this.state.currentStepIndex, totalSteps - 1);

    container.innerHTML = '';
    p.steps.forEach((step, idx) => {
      const isCompleted = idx < this.state.currentStepIndex;
      const isActive = idx === this.state.currentStepIndex;
      const isExpanded = idx === expandedIdx;

      const item = document.createElement('div');
      item.className = `step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
      item.style.padding = '0.65rem 0.75rem';

      const substepsHtml = (step.substeps || []).map(sub =>
        `<li style="margin-bottom: 0.22rem; line-height: 1.38;">${sub}</li>`
      ).join('');

      item.innerHTML = `
        <div class="step-header responsive-row" onclick="App.toggleInspectStep(${idx})" style="display: flex; justify-content: space-between; align-items: center; gap: 0.4rem; cursor: pointer;">
          <div style="display: flex; align-items: center; gap: 0.35rem;">
            <span style="background: ${isCompleted ? '#16a34a' : (isActive ? '#2563eb' : '#64748b')}; color: #ffffff; font-size: 0.68rem; font-weight: 800; padding: 0.1rem 0.42rem; border-radius: 999px;">
              Paso ${step.step}
            </span>
            <span style="font-size: 0.8rem; font-weight: 800; color: #0f172a;">${step.name}</span>
          </div>
          <span style="font-size: 0.7rem; font-weight: 700; white-space: nowrap; color: ${isCompleted ? '#15803d' : (isActive ? '#1d4ed8' : '#64748b')};">
            ${isCompleted ? '✅ Listo' : (isActive ? '👉 En Curso' : '📖 Ver')} ${isExpanded ? '▴' : '▾'}
          </span>
        </div>

        <div class="step-desc" onclick="App.toggleInspectStep(${idx})" style="margin-top: 0.2rem; font-size: 0.76rem; color: #334155;">
          ${step.desc}
        </div>

        <!-- Chips de Instrumento y Reactivo/Condición -->
        <div style="display: flex; flex-wrap: wrap; gap: 0.3rem; margin-top: 0.4rem;">
          ${step.instrument ? `
            <span style="font-size: 0.68rem; font-weight: 700; background: #e0f2fe; color: #0369a1; padding: 0.12rem 0.45rem; border-radius: 5px; border: 1px solid #bae6fd;">
              ${step.instrument}
            </span>
          ` : ''}
          ${step.reagentSpec ? `
            <span style="font-size: 0.68rem; font-weight: 600; background: #f1f5f9; color: #334155; padding: 0.12rem 0.45rem; border-radius: 5px; border: 1px solid #cbd5e1;">
              ⚗️ ${step.reagentSpec}
            </span>
          ` : ''}
        </div>

        <!-- Bloque Desplegable con el Procedimiento Detallado Paso a Paso -->
        <div style="display: ${isExpanded ? 'block' : 'none'}; margin-top: 0.55rem; padding-top: 0.5rem; border-top: 1px dashed #cbd5e1; font-size: 0.74rem; color: #1e293b;">
          <div style="font-weight: 800; color: #0369a1; margin-bottom: 0.25rem;">📋 Instrucciones Detalladas del Paso ${step.step}:</div>
          <ul style="margin: 0 0 0.45rem 1rem; padding: 0; color: #334155;">
            ${substepsHtml}
          </ul>

          ${step.molecularObservation ? `
            <div style="background: #f0f9ff; border-left: 3px solid #0284c7; padding: 0.35rem 0.5rem; border-radius: 4px; margin-bottom: 0.4rem; font-size: 0.71rem; color: #0c4a6e; line-height: 1.35;">
              <strong>⚛️ Nivel Molecular:</strong> ${step.molecularObservation}
            </div>
          ` : ''}

          ${step.safetyRule ? `
            <div style="background: #fef2f2; border-left: 3px solid #ef4444; padding: 0.3rem 0.5rem; border-radius: 4px; margin-bottom: 0.45rem; font-size: 0.7rem; color: #991b1b; line-height: 1.35;">
              <strong>⚠️ Bioseguridad:</strong> ${step.safetyRule}
            </div>
          ` : ''}

          <div style="display: flex; gap: 0.35rem; flex-wrap: wrap; margin-top: 0.35rem;">
            <button type="button" class="btn ${isCompleted ? 'btn-outline' : 'btn-primary'}" style="font-size: 0.71rem; padding: 0.28rem 0.6rem; flex: 1; justify-content: center;" onclick="App.executeSpecificStep(${idx})">
              ${isCompleted ? '🔄 Repetir Paso ' + step.step : '▶️ Ejecutar Paso ' + step.step}
            </button>
            ${step.instrumentId ? `
              <button type="button" class="btn btn-outline" style="font-size: 0.71rem; padding: 0.28rem 0.55rem;" onclick="App.openToolGuide('${step.instrumentId}')" title="Interactuar con el instrumento de este paso">
                ✋ Usar Instrumento
              </button>
            ` : ''}
          </div>
        </div>
      `;
      container.appendChild(item);
    });

    const btnNext = document.getElementById('btnNextStep');
    if (btnNext) {
      if (this.state.currentStepIndex >= p.steps.length) {
        btnNext.innerText = '🎉 ¡Práctica Culminada!';
        btnNext.className = 'btn btn-success';
      } else {
        btnNext.innerText = `▶️ Ejecutar Paso ${this.state.currentStepIndex + 1}`;
        btnNext.className = 'btn btn-primary';
      }
    }
  },

  toggleInspectStep(idx) {
    if (this.inspectedStepIndex === idx) {
      this.inspectedStepIndex = -1;
    } else {
      this.inspectedStepIndex = idx;
    }
    this.renderCurrentPracticeSteps();
  },

  // Ejecutar un paso específico seleccionado por el usuario (o avanzar hasta ese paso)
  executeSpecificStep(idx) {
    const p = this.practices[this.state.currentPracticeIndex];
    if (!p || !p.steps[idx]) return;

    // Si elige un paso posterior sin haber ejecutado los previos, ejecutar secuencialmente hasta idx
    if (idx > this.state.currentStepIndex) {
      for (let i = this.state.currentStepIndex; i <= idx; i++) {
        this.executeAction(p.steps[i].action, p.steps[i]);
      }
      this.state.currentStepIndex = idx + 1;
    } else {
      // Ejecutar la acción de ese paso directamente
      this.executeAction(p.steps[idx].action, p.steps[idx]);
      if (idx === this.state.currentStepIndex) {
        this.state.currentStepIndex++;
      }
    }

    this.inspectedStepIndex = Math.min(this.state.currentStepIndex, p.steps.length - 1);
    this.renderCurrentPracticeSteps();
    this.renderMolecularMechanismStages();
    this.updateMolecularTelemetry();

    const step = p.steps[idx];
    const logEl = document.getElementById('labLogText');
    const badgeEl = document.getElementById('experimentStatusBadge');

    if (this.state.currentStepIndex >= p.steps.length) {
      if (badgeEl) {
        badgeEl.className = 'status-tag status-passed';
        badgeEl.innerText = 'Práctica Culminada';
      }
      if (logEl) {
        logEl.innerHTML = `<strong>¡Reacción molecular finalizada!</strong> Se completó el Paso ${step.step} (${step.name}) y se obtuvo <strong>${p.equation}</strong>. Ya puede rendir su evaluación.`;
      }
    } else {
      if (badgeEl) {
        badgeEl.className = 'status-tag status-pending';
        badgeEl.innerText = `Paso ${this.state.currentStepIndex + 1} en curso`;
      }
      if (logEl) {
        logEl.innerHTML = `<strong>Paso ${step.step} ejecutado (${step.name}):</strong> ${step.molecularObservation || step.desc}`;
      }
    }
  },

  // Mostrar mensaje didáctico de un paso
  showStepDetails(idx) {
    this.toggleInspectStep(idx);
  },

  // ================= VISOR COMPLETO DEL PROCEDIMIENTO DETALLADO PASO A PASO DE CADA LABORATORIO =================
  openFullProcedureModal(labIdx) {
    const targetIdx = (labIdx !== undefined && labIdx !== null)
      ? parseInt(labIdx, 10)
      : (this.state.currentPracticeIndex || 0);
    this.activeProcedureModalLabIndex = targetIdx;
    this.renderFullProcedureModalContent(targetIdx);
    const modal = document.getElementById('modalStepByStepProcedure');
    if (modal) modal.style.display = 'flex';
  },

  closeFullProcedureModal() {
    const modal = document.getElementById('modalStepByStepProcedure');
    if (modal) modal.style.display = 'none';
  },

  renderFullProcedureModalContent(labIdx) {
    const idx = parseInt(labIdx, 10) || 0;
    this.activeProcedureModalLabIndex = idx;
    const p = this.practices[idx] || this.practices[0];

    // Actualizar estado de pestañas superiores del modal
    [0, 1, 2].forEach(i => {
      const btn = document.getElementById(`btnProcModalLab${i}`);
      if (btn) {
        btn.className = i === idx ? 'btn btn-primary' : 'btn btn-outline';
      }
    });

    const titleEl = document.getElementById('modalProcedureMainTitle');
    if (titleEl) {
      titleEl.innerText = `Laboratorio ${idx + 1}: ${p.title}`;
    }

    const bodyEl = document.getElementById('modalProcedureContentBody');
    if (!bodyEl) return;

    const el1 = ReactionEngine.elements[p.reactant1] || ReactionEngine.elements['Na'];
    const el2 = ReactionEngine.elements[p.reactant2] || ReactionEngine.elements['Cl'];
    const bondEval = ReactionEngine.evaluateBond(el1, el2);

    const stepsCardsHtml = p.steps.map((st, sIdx) => {
      const isDoneInCurrentLab = (this.state.currentPracticeIndex === idx && sIdx < this.state.currentStepIndex);
      const substepsHtml = (st.substeps || []).map(sub =>
        `<li style="margin-bottom: 0.25rem; color: #1e293b; font-size: 0.82rem;">${sub}</li>`
      ).join('');

      return `
        <div style="background: #ffffff; border: 1.5px solid ${isDoneInCurrentLab ? '#86efac' : '#cbd5e1'}; border-left: 5px solid ${isDoneInCurrentLab ? '#16a34a' : '#0284c7'}; border-radius: 10px; padding: 1rem 1.15rem; box-shadow: 0 2px 6px rgba(15,23,42,0.04);">
          <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.55rem;">
            <div>
              <div style="display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap;">
                <span style="background: #0284c7; color: #ffffff; font-size: 0.74rem; font-weight: 800; padding: 0.18rem 0.6rem; border-radius: 999px;">
                  PASO ${st.step} DE ${p.steps.length}
                </span>
                <h4 style="font-size: 0.98rem; font-weight: 800; color: #0f172a; margin: 0;">${st.name}</h4>
              </div>
              <p style="font-size: 0.82rem; color: #475569; margin: 0.25rem 0 0 0;">${st.desc}</p>
            </div>

            <div style="display: flex; gap: 0.4rem; align-items: center;">
              <button type="button" class="btn btn-primary" style="font-size: 0.75rem; padding: 0.35rem 0.75rem;" onclick="App.runStepFromProcedureModal(${idx}, ${sIdx})">
                ▶️ Ejecutar Paso ${st.step} en Simulador
              </button>
            </div>
          </div>

          <!-- Metadatos de Instrumento y Reactivo/Medición -->
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; margin-bottom: 0.65rem;">
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.45rem 0.65rem; font-size: 0.78rem;">
              <strong style="color: #0369a1; display: block; font-size: 0.7rem; text-transform: uppercase;">Instrumento Virtual Empleado:</strong>
              <span style="color: #0f172a; font-weight: 700;">${st.instrument || 'Instrumental de mesa'}</span>
            </div>
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.45rem 0.65rem; font-size: 0.78rem;">
              <strong style="color: #0369a1; display: block; font-size: 0.7rem; text-transform: uppercase;">Reactivo / Condición Estequiométrica:</strong>
              <span style="color: #0f172a; font-weight: 700;">⚗️ ${st.reagentSpec || st.hint}</span>
            </div>
          </div>

          <!-- Sub-pasos Operativos Detallados -->
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.65rem 0.85rem; margin-bottom: 0.55rem;">
            <div style="font-size: 0.75rem; font-weight: 800; color: #0f172a; margin-bottom: 0.3rem;">
              📋 Procedimiento Operativo Paso a Paso:
            </div>
            <ul style="margin: 0 0 0 1.1rem; padding: 0; line-height: 1.45;">
              ${substepsHtml}
            </ul>
          </div>

          <!-- Explicación a Nivel Molecular y Norma de Bioseguridad -->
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1.2fr 1fr; gap: 0.6rem;">
            <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #0c4a6e; line-height: 1.4;">
              <strong>⚛️ ¿Qué ocurre a nivel molecular?</strong><br>
              ${st.molecularObservation || st.hint}
            </div>
            <div style="background: #fef2f2; border: 1px solid #fecaca; border-radius: 8px; padding: 0.5rem 0.7rem; font-size: 0.76rem; color: #991b1b; line-height: 1.4;">
              <strong>⚠️ Norma de Bioseguridad:</strong><br>
              ${st.safetyRule || 'Utilizar EPP completo (bata, guantes y gafas de protección).'}
            </div>
          </div>
        </div>
      `;
    }).join('');

    bodyEl.innerHTML = `
      <!-- Resumen General del Laboratorio -->
      <div class="responsive-row" style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #f8fafc; border-radius: 10px; padding: 0.9rem 1.15rem; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
        <div>
          <div style="font-size: 0.72rem; color: #38bdf8; font-weight: 800; text-transform: uppercase;">Objetivo Científico del Laboratorio ${idx + 1}</div>
          <div style="font-size: 0.92rem; font-weight: 700; margin-top: 0.15rem;">${p.subtext}</div>
        </div>
        <div style="display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap;">
          <span style="background: rgba(56,189,248,0.18); border: 1px solid rgba(56,189,248,0.4); color: #bae6fd; font-family: monospace; font-size: 0.85rem; font-weight: 800; padding: 0.3rem 0.7rem; border-radius: 8px;">
            ${p.equation}
          </span>
          <span style="background: rgba(34,197,94,0.2); border: 1px solid rgba(34,197,94,0.4); color: #86efac; font-size: 0.78rem; font-weight: 700; padding: 0.3rem 0.65rem; border-radius: 8px;">
            ΔEN = ${bondEval ? bondEval.deltaEN : '2.23'} (${bondEval ? bondEval.bondType : 'Iónico'})
          </span>
        </div>
      </div>

      <!-- Lista Secuencial de los 4 Pasos Detallados -->
      <div style="display: flex; flex-direction: column; gap: 0.85rem;">
        ${stepsCardsHtml}
      </div>
    `;
  },

  runStepFromProcedureModal(labIdx, stepIdx) {
    this.closeFullProcedureModal();
    const simTab = document.querySelector('[data-tab="tab-simulator"]');
    if (simTab) simTab.click();

    if (this.state.currentPracticeIndex !== labIdx) {
      const sel = document.getElementById('practiceSelect');
      if (sel) sel.value = String(labIdx);
      this.selectPractice(labIdx);
    }

    setTimeout(() => {
      this.executeSpecificStep(stepIdx);
    }, 80);
  },

  startLabFromProcedureModal() {
    const idx = this.activeProcedureModalLabIndex || 0;
    this.closeFullProcedureModal();
    const simTab = document.querySelector('[data-tab="tab-simulator"]');
    if (simTab) simTab.click();

    const sel = document.getElementById('practiceSelect');
    if (sel) sel.value = String(idx);
    this.selectPractice(idx);
  },

  // Ejecución interactiva del paso actual
  executeCurrentStep() {
    const p = this.practices[this.state.currentPracticeIndex];
    if (this.state.currentStepIndex >= p.steps.length) {
      this.showDialog('La práctica actual ya ha sido completada. Puede reiniciarla con el botón "Reiniciar" o dirigirse a la pestaña de Evaluación para responder su cuestionario.', 'Práctica Culminada', '🎉');
      return;
    }

    this.executeSpecificStep(this.state.currentStepIndex);
  },

  // Ejecutar lógica física/química de la acción a nivel molecular según la práctica activa
  executeAction(actionType, stepObj) {
    const pIdx = this.state.currentPracticeIndex || 0;
    const p = this.practices[pIdx];
    const elem1 = ReactionEngine.elements[p.reactant1];
    const elem2 = ReactionEngine.elements[p.reactant2];

    if (actionType === 'add_reagent_1') {
      if (pIdx === 0) {
        // Práctica 1: Sodio metálico (Na) con 1 electrón de valencia (3s¹)
        this.spawnParticles(elem1, 6, { role: 'cation-candidate', valence: 1, charge: 0, config: '[Ne] 3s¹', side: 'left' });
        document.getElementById('chamberSubtext').innerText = `• Incorporados 6 átomos de Sodio (Na⁰ • 1e⁻ de valencia)`;
      } else if (pIdx === 1) {
        // Práctica 2: Gas Hidrógeno (H) con 1 electrón de valencia (1s¹) - proporción 2:1
        this.spawnParticles(elem1, 8, { role: 'covalent-h', valence: 1, charge: 0, config: '1s¹', side: 'left' });
        document.getElementById('chamberSubtext').innerText = `• Incorporados 8 átomos de Hidrógeno (H • 1e⁻ de valencia)`;
      } else if (pIdx === 2) {
        // Práctica 3: Solución ácida HCl disociada en iones H⁺ y Cl⁻ (pH ácido = 1.5)
        this.spawnParticles(ReactionEngine.elements['H'], 5, { role: 'acid-h', valence: 0, charge: +1, label: 'H⁺', config: '1s⁰ (Protón ácido)', side: 'left' });
        this.spawnParticles(ReactionEngine.elements['Cl'], 5, { role: 'spectator-cl', valence: 8, charge: -1, label: 'Cl⁻', config: '[Ne] 3s² 3p⁶', side: 'left' });
        this.molecularSim.currentPh = 1.5;
        document.getElementById('chamberSubtext').innerText = `• Solución HCl(ac) disociada en iones H⁺ y Cl⁻ (pH = 1.50 Ácido)`;
      }
      this.setMolecularPhaseText('Reactivo A en cámara (Movimiento browniano)');
    } else if (actionType === 'add_reagent_2') {
      if (pIdx === 0) {
        // Práctica 1: Gas Cloro (Cl) con 7 electrones de valencia (3s² 3p⁵)
        this.spawnParticles(elem2, 6, { role: 'anion-candidate', valence: 7, charge: 0, config: '[Ne] 3s² 3p⁵', side: 'right' });
        document.getElementById('chamberSubtext').innerText = `• Incorporados 6 átomos de Cloro (Cl⁰ • 7e⁻ de valencia)`;
      } else if (pIdx === 1) {
        // Práctica 2: Gas Oxígeno (O) con 6 electrones de valencia (2s² 2p⁴)
        this.spawnParticles(elem2, 4, { role: 'covalent-o', valence: 6, charge: 0, config: '[He] 2s² 2p⁴', side: 'right' });
        document.getElementById('chamberSubtext').innerText = `• Incorporados 4 átomos de Oxígeno (O • 6e⁻ de valencia)`;
      } else if (pIdx === 2) {
        // Práctica 3: Titulación con NaOH disociado en iones Na⁺ y OH⁻
        this.spawnParticles(ReactionEngine.elements['Na'], 5, { role: 'spectator-na', valence: 8, charge: +1, label: 'Na⁺', config: '[Ne] (Catión espectador)', side: 'right' });
        this.spawnParticles({ symbol: 'OH', name: 'Ion Hidróxido', z: 9, en: 3.44, radius: 95, color: '#38bdf8' }, 5, { role: 'base-oh', valence: 8, charge: -1, label: 'OH⁻', config: 'Anión Hidroxilo Básico', side: 'right' });
        this.molecularSim.currentPh = 4.2;
        document.getElementById('chamberSubtext').innerText = `• Titulante NaOH(ac) incorporado: iones Na⁺ y OH⁻ en contacto`;
      }
      this.setMolecularPhaseText('Mezcla de reactivos lista para colisión');
    } else if (actionType === 'apply_heat') {
      if (!this.state.heatActive) {
        this.triggerHeat();
      }
      this.setMolecularPhaseText('🔥 Superando Energía de Activación (Colisiones efectivas)');
      document.getElementById('chamberSubtext').innerText = `• Energía térmica aplicada: Colisiones interatómicas activadas`;
    } else if (actionType === 'form_product') {
      this.synthesizeMolecules();
      if (pIdx === 2) {
        this.molecularSim.currentPh = 7.0;
      }
      this.setMolecularPhaseText(`✅ Producto sintetizado: ${p.equation.split('→')[1]?.trim() || 'Completado'}`);
      document.getElementById('chamberSubtext').innerText = `• Reacción molecular completada: ${p.equation}`;
    }
  },
});
