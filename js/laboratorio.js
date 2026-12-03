/**
 * QUIMI-K · Mesa de laboratorio 2D, reactivos, instrumental y sensores.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // =========================================================================
  // INTEGRACIÓN DEL LABORATORIO CIENTÍFICO (Producción - README.md)
  // =========================================================================
  labBench: null,

  kineticSim: null,

  atomicSim: null,

  separationSim: null,

  molecular3DSim: null,

  volumetricAccuracyGuide: 'Exactitud del volumen (5 de los 20 puntos): hasta 5 % de error, 5/5; más de 5 % hasta 10 %, 4/5; más de 10 % hasta 20 %, 2/5; más de 20 %, 0/5. No se exige 0 % de error para el puntaje completo. Los demás criterios se evalúan por separado.',

  practiceConfig2026: {
    id: 'practica-titulacion-01',
    title: 'Titulación de HCl con NaOH 0.1 M y Viraje de Fenolftaleína',
    targetVolume: 25.0,
    tolerance: 0.05
  },

  initIntegratedSimulator() {
    if (typeof SimulationCanvas === 'undefined') return;
    
    // Si ya fue instanciado, reanudar loop y evitar duplicar listeners
    if (this.labBench) {
      this.labBench.start();
      return;
    }

    // Instanciar simuladores una sola vez
    this.labBench = new SimulationCanvas.InteractiveLabBench('canvasLabBench', 'canvasMeniscusZoom', 'canvasTitrationGraph');
    this.kineticSim = new SimulationCanvas.ParticleKineticSimulation('canvasKineticParticles');
    this.atomicSim = new SimulationCanvas.AtomicModelVisualizer('canvasAtomicModel');
    this.separationSim = new SimulationCanvas.MixtureSeparationSimulation('canvasSeparation');
    this.molecular3DSim = new SimulationCanvas.Molecular3DViewer('canvasMolecular3D');

    if (this.labBench) this.labBench.start();

    this.renderReagentsShelf();
    this.renderInstrumentsRack();
    this.renderCurriculumModule(1);

    if (!this._sensorsIntervalStarted) {
      this._sensorsIntervalStarted = true;
      setInterval(() => this.updateDigitalSensorsUI(), 120);
    }

    if (typeof ChemEngine !== 'undefined') {
      ChemEngine.logTelemetry('session_start', 'lab_platform', 'Fleming-2026', { integration: 'Quimi-K Full' });
      this.refreshTelemetryUI();
    }
  },

  switchSimSubtab(subtabId) {
    document.querySelectorAll('.sim-subpane').forEach(p => p.style.display = 'none');
    document.querySelectorAll('.sim-subnav-btn').forEach(b => b.classList.remove('active'));

    const targetPane = document.getElementById(subtabId);
    if (targetPane) targetPane.style.display = 'flex';

    const targetBtn = document.querySelector(`[data-subtab="${subtabId}"]`);
    if (targetBtn) targetBtn.classList.add('active');

    if (subtabId === 'subtab-bench' && this.labBench) {
      this.labBench.start();
    } else if (this.labBench) {
      this.labBench.stop();
    }

    if (subtabId === 'subtab-3d') {
      if (!this.viewer3Dmol) {
        this.init3DmolViewer();
      }
      setTimeout(() => {
        this.populateElementDropdowns();
        if (this.currentReactionKey === 'custom' || !this.currentReactionKey) {
          this.evaluateCurrentCustomCombination();
        } else {
          this.onSelectReactionPreset(this.currentReactionKey);
        }
      }, 60);
    }
  },

  renderReagentsShelf() {
    const container = document.getElementById('reagentsShelf');
    if (!container || typeof ChemEngine === 'undefined') return;
    container.innerHTML = '';

    const allowedReagentsSet = (this.activePracticalExam && this.activePracticalExam.allowedReagents && this.activePracticalExam.allowedReagents.length > 0)
      ? new Set(this.activePracticalExam.allowedReagents)
      : null;

    const colorThemes = {
      h2o: { border: '#0284c7', bg: '#f0f9ff', badgeBg: '#bae6fd', badgeBorder: '#38bdf8', formulaColor: '#0369a1' },
      nacl: { border: '#6366f1', bg: '#f8fafc', badgeBg: '#e0e7ff', badgeBorder: '#818cf8', formulaColor: '#4f46e5' },
      sucrose: { border: '#d97706', bg: '#fffbeb', badgeBg: '#fef3c7', badgeBorder: '#fbbf24', formulaColor: '#b45309' },
      sand: { border: '#b45309', bg: '#fffbeb', badgeBg: '#fde68a', badgeBorder: '#f59e0b', formulaColor: '#78350f' },
      oil: { border: '#eab308', bg: '#fefce8', badgeBg: '#fef08a', badgeBorder: '#facc15', formulaColor: '#854d0e' },
      ethanol: { border: '#f97316', bg: '#fff7ed', badgeBg: '#ffedd5', badgeBorder: '#fb923c', formulaColor: '#c2410c' },
      vinegar: { border: '#84cc16', bg: '#f7fee7', badgeBg: '#ecfccb', badgeBorder: '#a3e635', formulaColor: '#4d7c0f' },
      nahco3: { border: '#10b981', bg: '#ecfdf5', badgeBg: '#d1fae5', badgeBorder: '#34d399', formulaColor: '#047857' },
      hcl: { border: '#ef4444', bg: '#fef2f2', badgeBg: '#fee2e2', badgeBorder: '#f87171', formulaColor: '#b91c1c' },
      naoh: { border: '#8b5cf6', bg: '#f5f3ff', badgeBg: '#ede9fe', badgeBorder: '#a78bfa', formulaColor: '#6d28d9' },
      phenolphthalein: { border: '#ec4899', bg: '#fdf2f8', badgeBg: '#fce7f3', badgeBorder: '#f472b6', formulaColor: '#be185d' },
      cuso4: { border: '#0ea5e9', bg: '#f0f9ff', badgeBg: '#bae6fd', badgeBorder: '#38bdf8', formulaColor: '#0369a1' }
    };

    Object.values(ChemEngine.reagents).forEach(r => {
      // En modo examen práctico, reactivos no autorizados se ocultan
      if (allowedReagentsSet && !allowedReagentsSet.has(r.id)) {
        return;
      }

      const theme = colorThemes[r.id] || { border: '#0284c7', bg: '#ffffff', badgeBg: '#f1f5f9', badgeBorder: '#cbd5e1', formulaColor: '#64748b' };
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'reagent-card';
      card.setAttribute('aria-label', `Agregar ${r.name} al recipiente seleccionado`);
      card.style.borderLeft = `5px solid ${theme.border}`;
      card.style.background = theme.bg;
      card.title = `Agregar ${r.name} al recipiente seleccionado`;
      card.innerHTML = `
        <div class="reagent-icon-badge" style="background: ${theme.badgeBg}; border-color: ${theme.badgeBorder}; font-size: 1.15rem;">${r.sga.icon}</div>
        <div class="reagent-meta">
          <div class="reagent-name" style="font-weight: 700; color: #1e293b;">${r.name}</div>
          <div class="reagent-formula" style="color: ${theme.formulaColor}; font-weight: 700;">${r.formula}</div>
        </div>
      `;
      card.onclick = () => this.onReagentClick(r.id);
      container.appendChild(card);
    });
  },

  onReagentClick(reagentId) {
    if (!this.labBench) return;
    const r = ChemEngine.reagents[reagentId];
    if (!r) return;

    // Si no hay recipiente seleccionado, seleccionar el primero disponible (Matraz bajo la bureta)
    if (!this.labBench.selectedVessel || !this.labBench.vessels.includes(this.labBench.selectedVessel)) {
      if (this.labBench.vessels.length > 0) {
        this.labBench.selectedVessel = this.labBench.vessels[0];
      } else {
        this.labBench.addVesselToBench('erlenmeyer');
      }
    }

    const targetVessel = this.labBench.selectedVessel;
    if (targetVessel) {
      if (reagentId === 'hcl' && targetVessel.contents && targetVessel.contents.hcl >= 25.0) {
        this.showToast(`⚠️ El recipiente ya contiene ${targetVessel.contents.hcl.toFixed(1)} mL de HCl (alícuota suficiente).`);
        return;
      }
      if (reagentId === 'phenolphthalein' && targetVessel.contents && targetVessel.contents.phenolphthalein >= 3) {
        this.showToast(`⚠️ Ya se agregaron ${targetVessel.contents.phenolphthalein} gotas de indicador fenolftaleína.`);
        return;
      }
      const amount = (r.state === 'solid') ? 5.0 : (reagentId === 'phenolphthalein' ? 3 : 25.0);
      this.labBench.addReagentToVessel(targetVessel, reagentId, amount);
    }

    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
    if (typeof this.labBench.render === 'function') {
      this.labBench.render();
    }
  },

  renderInstrumentsRack() {
    const container = document.getElementById('instrumentsRack');
    if (!container || typeof ChemEngine === 'undefined') return;
    container.innerHTML = '';

    const allowedSet = (this.activePracticalExam && this.activePracticalExam.allowedInstruments && this.activePracticalExam.allowedInstruments.length > 0)
      ? new Set(this.activePracticalExam.allowedInstruments)
      : null;

    Object.values(ChemEngine.instruments).forEach(inst => {
      // En modo examen práctico, los instrumentos no autorizados por el docente DESAPARECEN
      if (allowedSet && !allowedSet.has(inst.id)) {
        return;
      }

      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'tool-rack-item';
      item.setAttribute('aria-label', `Colocar ${inst.name} en la mesa`);
      item.title = `Colocar ${inst.name} en la mesa`;
      item.innerHTML = `
        <div class="tool-icon">${inst.icon}</div>
        <div class="tool-text">
          <div class="tool-name">${inst.name}</div>
          <div class="tool-cat">${inst.category}</div>
        </div>
      `;
      item.onclick = () => this.onInstrumentClick(inst.id);
      container.appendChild(item);
    });
  },

  onInstrumentClick(instId) {
    if (!this.labBench) return;
    this.lastClickedTool = instId;
    
    if (instId === 'bunsen_burner') {
      if (this.labBench.bunsen.visible === false) {
        this.labBench.bunsen.visible = true;
        this.labBench.selectedInstrument = 'bunsen';
        this.labBench.selectedVessel = null;
        this.labBench.showToast('✨ Mechero Bunsen colocado en la mesa.');
      } else {
        this.toggleBunsenBurner();
        this.labBench.selectedInstrument = 'bunsen';
        this.labBench.selectedVessel = null;
      }
    } else if (instId === 'digital_balance') {
      if (this.labBench.balance.visible === false) {
        this.labBench.balance.visible = true;
        this.labBench.selectedInstrument = 'balance';
        this.labBench.selectedVessel = null;
        this.labBench.showToast('✨ Balanza analítica colocada en la mesa.');
      } else {
        this.tareBalance();
        this.labBench.selectedInstrument = 'balance';
        this.labBench.selectedVessel = null;
      }
    } else if (instId === 'burette') {
      if (this.labBench.buretteStand.visible === false) {
        this.labBench.buretteStand.visible = true;
        this.labBench.selectedInstrument = 'burette';
        this.labBench.selectedVessel = null;
        this.labBench.showToast('✨ Soporte universal con bureta colocado en la mesa.');
      } else {
        this.titrationDripToggle();
        this.labBench.selectedInstrument = 'burette';
        this.labBench.selectedVessel = null;
      }
    } else {
      // Instrumentos y cristalería: crear y colocar en la mesa
      const typeMap = {
        beaker: 'beaker',
        erlenmeyer: 'erlenmeyer',
        graduated_cylinder: 'cylinder',
        test_tubes: 'tube',
        pipette: 'pipette',
        filter_funnel: 'funnel',
        mortar_pestle: 'mortar',
        distillation_apparatus: 'distillation',
        centrifuge: 'centrifuge',
        digital_thermometer: 'thermometer',
        ph_meter: 'ph_meter'
      };
      const vType = typeMap[instId] || 'beaker';
      const newVessel = this.labBench.addVesselToBench(vType);
      this.labBench.selectedInstrument = null;
      this.labBench.selectedVessel = newVessel;
    }
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  addVesselAction(type) {
    if (this.labBench) {
      this.labBench.addVesselToBench(type);
      this.updateDigitalSensorsUI();
      this.refreshTelemetryUI();
    }
  },

  pourSelectedAction() {
    if (!this.labBench) return;
    if (!this.labBench.selectedVessel) {
      this.labBench.showToast('⚠️ Seleccione el recipiente que desea verter.');
      return;
    }
    const target = this.labBench.vessels.find(v => v !== this.labBench.selectedVessel);
    if (!target) {
      this.labBench.showToast('⚠️ Coloque otro recipiente en la mesa para poder trasvasar.');
      return;
    }
    this.labBench.startPouring(this.labBench.selectedVessel, target, 25);
    this.refreshTelemetryUI();
  },

  clearSelectedVessel() {
    if (!this.labBench || !this.labBench.selectedVessel) return;
    const v = this.labBench.selectedVessel;
    v.contents = { water: 0, hcl: 0, naoh: 0, vinegar: 0, nahco3: 0, nacl: 0, sand: 0, oil: 0, ethanol: 0, cuso4: 0, phenolphthalein: 0 };
    v.temperature = 22.5;
    v.bubbles = [];
    this.labBench.showToast(`🗑️ ${v.name} vaciado y lavado.`);
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  removeSelectedVessel() {
    if (!this.labBench) return;

    if (this.labBench.selectedInstrument) {
      const inst = this.labBench.selectedInstrument;
      if (inst === 'bunsen') {
        this.labBench.bunsen.visible = false;
        this.labBench.bunsen.isOn = false;
        this.labBench.selectedInstrument = null;
        this.labBench.showToast('❌ Mechero Bunsen retirado de la mesa.');
      } else if (inst === 'balance') {
        this.labBench.balance.visible = false;
        this.labBench.selectedInstrument = null;
        this.labBench.showToast('❌ Balanza analítica retirada de la mesa.');
      } else if (inst === 'burette') {
        this.labBench.buretteStand.visible = false;
        this.labBench.buretteStand.isDripping = false;
        this.labBench.selectedInstrument = null;
        this.labBench.showToast('❌ Soporte universal con bureta retirado de la mesa.');
      }
      this.updateDigitalSensorsUI();
      this.refreshTelemetryUI();
      return;
    }

    if (!this.labBench.selectedVessel) {
      this.labBench.showToast('⚠️ Seleccione una cristalería o instrumento para retirarlo.');
      return;
    }
    const idx = this.labBench.vessels.indexOf(this.labBench.selectedVessel);
    if (idx !== -1) {
      const removed = this.labBench.vessels.splice(idx, 1)[0];
      this.labBench.selectedVessel = this.labBench.vessels[0] || null;
      this.labBench.showToast(`❌ ${removed.name} retirado de la mesa.`);
    }
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  removeInstrumentDirect(inst) {
    if (!this.labBench) return;
    if (inst === 'balance') {
      this.labBench.balance.visible = false;
      if (this.labBench.selectedInstrument === 'balance') this.labBench.selectedInstrument = null;
      this.labBench.showToast('❌ Balanza analítica retirada de la mesa.');
    } else if (inst === 'burette') {
      this.labBench.buretteStand.visible = false;
      this.labBench.buretteStand.isDripping = false;
      if (this.labBench.selectedInstrument === 'burette') this.labBench.selectedInstrument = null;
      this.labBench.showToast('❌ Soporte universal con bureta retirado de la mesa.');
    } else if (inst === 'bunsen') {
      this.labBench.bunsen.visible = false;
      this.labBench.bunsen.isOn = false;
      if (this.labBench.selectedInstrument === 'bunsen') this.labBench.selectedInstrument = null;
      this.labBench.showToast('❌ Mechero Bunsen retirado de la mesa.');
    }
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  resetBenchObjects() {
    if (!this.labBench) return;
    this.labBench.reset();
    // El nuevo experimento empieza sin acciones procedimentales del intento anterior.
    ChemEngine.resetTelemetry();
    ChemEngine.logTelemetry('session_start', 'lab_platform', 'restart');
    this.updateSimulationPauseUI();
    this.labBench.showToast('🔄 Mesa restaurada al estado inicial.');
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  toggleSimulationPause() {
    if (!this.labBench) return;
    this.labBench.setPaused(!this.labBench.isPaused);
    this.updateSimulationPauseUI();
    this.labBench.showToast(this.labBench.isPaused
      ? 'Simulación pausada: el volumen, la temperatura y los trasvases no avanzan.'
      : 'Simulación reanudada desde el estado conservado.');
    this.updateDigitalSensorsUI();
  },

  panLabViewport(direction) {
    const viewport = document.getElementById('labCanvasViewport');
    if (viewport) viewport.scrollBy({ left: Math.sign(direction) * viewport.clientWidth * 0.8, behavior: 'auto' });
  },

  updateSimulationPauseUI() {
    const paused = Boolean(this.labBench && this.labBench.isPaused);
    const button = document.getElementById('btnSimulationPause');
    if (button) {
      button.innerText = paused ? 'Reanudar simulación' : 'Pausar simulación';
      button.setAttribute('aria-pressed', String(paused));
    }
    const status = document.getElementById('simulationRunStatus');
    if (status) status.innerText = paused ? 'Simulación pausada' : 'Simulación en curso';
  },

  clearAllBench() {
    if (!this.labBench) return;
    this.labBench.balance.visible = false;
    this.labBench.bunsen.visible = false;
    this.labBench.bunsen.isOn = false;
    this.labBench.buretteStand.visible = false;
    this.labBench.buretteStand.isDripping = false;
    this.labBench.vessels = [];
    this.labBench.selectedVessel = null;
    this.labBench.selectedInstrument = null;
    this.labBench.draggedInstrument = null;
    this.labBench.showToast('🧹 Mesa vaciada. Trae desde el estante izquierdo las herramientas que desees usar.');
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  titrationDripToggle() {
    if (!this.labBench) return;
    this.labBench.buretteStand.isDripping = !this.labBench.buretteStand.isDripping;
    const btn = document.getElementById('btnTitrationDrip');
    if (btn) {
      if (this.labBench.buretteStand.isDripping) {
        btn.innerHTML = '⏸️ Pausar Flujo de NaOH';
        btn.classList.add('btn-active-flow');
      } else {
        btn.innerHTML = '💧 Abrir Bureta (NaOH)';
        btn.classList.remove('btn-active-flow');
      }
    }
    this.labBench.showToast(this.labBench.buretteStand.isDripping
      ? (this.labBench.isPaused ? 'Llave abierta. La simulación continúa pausada.' : '💧 Flujo de NaOH activado.')
      : '⏸️ Flujo detenido.');
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  titrationAddDrop() {
    if (!this.labBench) return;
    if (this.labBench.buretteStand.volumeAddedMl < 50.0) {
      this.labBench.buretteStand.volumeAddedMl = Math.min(50.0, this.labBench.buretteStand.volumeAddedMl + 0.05);
      const tipX = this.labBench.buretteStand.tipX;
      const tipY = this.labBench.buretteStand.tipY;
      const receivingVessel = this.labBench.vessels.find(v => (
        tipX >= v.x - 12 && tipX <= v.x + v.width + 12 &&
        v.y >= tipY && v.y <= tipY + 140
      ));
      if (receivingVessel) {
        const rid = this.labBench.buretteStand.reagentId || 'naoh';
        if (!receivingVessel.contents) receivingVessel.contents = { water: 0, hcl: 0, naoh: 0, indicator: 0, kmno4: 0, vinegar: 0, ethanol: 0, oil: 0, phenolphthalein: 0, nacl: 0, sand: 0, nahco3: 0, cuso4: 0 };
        if (rid === 'naoh') receivingVessel.contents.naoh += 0.05;
        else if (rid === 'hcl') receivingVessel.contents.hcl += 0.05;
        else if (rid === 'h2o') receivingVessel.contents.water += 0.05;
        else if (receivingVessel.contents[rid] !== undefined) receivingVessel.contents[rid] += 0.05;
        else receivingVessel.contents.naoh += 0.05;

        if (receivingVessel.volume < receivingVessel.capacity) {
          receivingVessel.volume = Math.min(receivingVessel.capacity, receivingVessel.volume + 0.05);
        }
        this.labBench.recordTitrationStep(receivingVessel);
        this.labBench.showToast(`💉 Gota dosificada (+0.05 mL ${this.labBench.buretteStand.reagentName || 'NaOH'}).`);
      } else {
        this.labBench.showToast('⚠️ Gota caída en la mesa. Use [🎯 Alinear Matraz] para colocar el matraz debajo de la bureta.');
      }
      ChemEngine.logTelemetry('titration_drop', 'fine_dosage', this.labBench.buretteStand.volumeAddedMl);
    } else {
      this.labBench.showToast('⚠️ La bureta está vacía (50 mL dosificados). Pulse [Rellenar Bureta] para recargarla.');
    }
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  refillBurette(reagentId = null) {
    if (this.labBench && typeof this.labBench.refillBurette === 'function') {
      this.labBench.refillBurette(reagentId);
      this.updateDigitalSensorsUI();
      this.refreshTelemetryUI();
    }
  },

  alignVesselUnderBurette() {
    if (this.labBench && typeof this.labBench.alignVesselUnderBurette === 'function') {
      this.labBench.alignVesselUnderBurette();
      this.updateDigitalSensorsUI();
      this.refreshTelemetryUI();
    }
  },

  titrationPurgeBurette() {
    if (!this.labBench) return;
    this.labBench.buretteStand.isPurged = true;
    this.labBench.showToast('✅ Purga de aire realizada.');
    ChemEngine.logTelemetry('purge_burette', 'burette_tip', 0);
    this.refreshTelemetryUI();
  },

  toggleBunsenBurner() {
    if (!this.labBench) return;
    this.labBench.bunsen.isOn = !this.labBench.bunsen.isOn;
    this.labBench.showToast(this.labBench.bunsen.isOn ? '🔥 Mechero Bunsen encendido.' : '💨 Mechero Bunsen apagado.');
    ChemEngine.logTelemetry('toggle_bunsen', 'bunsen_burner', this.labBench.bunsen.isOn ? 'ON' : 'OFF');
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  tareBalance() {
    if (!this.labBench) return;
    this.labBench.balance.tareOffset = this.labBench.balance.currentMass;
    this.labBench.showToast('⚖️ Balanza analítica tarada a 0.00 g.');
    ChemEngine.logTelemetry('tare_balance', 'digital_balance', 0.00);
    this.updateDigitalSensorsUI();
    this.refreshTelemetryUI();
  },

  updateDigitalSensorsUI() {
    if (!this.labBench) return;
    this.refreshRobotFlowBadge();
    const netMass = Math.max(0, this.labBench.balance.currentMass - this.labBench.balance.tareOffset);
    const balanceElem = document.getElementById('sensorBalanceDisplay');
    if (balanceElem) balanceElem.innerText = `${netMass.toFixed(2)} g`;

    // Sincronización y Ocultamiento Reactivo de Tarjetas en la Columna Derecha
    const balanceVisible = Boolean(this.labBench.balance && this.labBench.balance.visible !== false);
    const cardBalance = document.getElementById('cardSensorBalance');
    if (cardBalance) {
      cardBalance.style.setProperty('display', balanceVisible ? 'block' : 'none', 'important');
      if (balanceVisible && (this.labBench.selectedInstrument === 'balance' || this.labBench.draggedInstrument === 'balance')) {
        cardBalance.classList.add('highlight-card');
      } else {
        cardBalance.classList.remove('highlight-card');
      }
    }

    const buretteVisible = Boolean(this.labBench.buretteStand && this.labBench.buretteStand.visible !== false);
    const buretteActive = (this.labBench.selectedInstrument === 'burette' || this.labBench.draggedInstrument === 'burette');
    const cardMeniscus = document.getElementById('cardSensorMeniscus');
    const cardTitration = document.getElementById('cardSensorTitration');
    if (cardMeniscus) {
      cardMeniscus.style.setProperty('display', buretteVisible ? 'block' : 'none', 'important');
      if (buretteActive) cardMeniscus.classList.add('highlight-card');
      else cardMeniscus.classList.remove('highlight-card');
    }
    if (cardTitration) {
      cardTitration.style.setProperty('display', buretteVisible ? 'block' : 'none', 'important');
      if (buretteActive) cardTitration.classList.add('highlight-card');
      else cardTitration.classList.remove('highlight-card');
    }

    const hasVessels = Boolean(this.labBench.vessels && this.labBench.vessels.length > 0);
    const rowPhTemp = document.getElementById('cardSensorRowPhTemp');
    if (rowPhTemp) {
      rowPhTemp.style.setProperty('display', hasVessels ? 'grid' : 'none', 'important');
    }

    const bunsenVisible = Boolean(this.labBench.bunsen && this.labBench.bunsen.visible !== false);
    const cardBunsen = document.getElementById('cardSensorBunsen');
    if (cardBunsen) {
      cardBunsen.style.setProperty('display', bunsenVisible ? 'block' : 'none', 'important');
      const isBunsenOn = Boolean(this.labBench.bunsen && this.labBench.bunsen.isOn);
      const bunsenActive = isBunsenOn || 
                           this.labBench.selectedInstrument === 'bunsen' || 
                           this.labBench.draggedInstrument === 'bunsen';
      if (bunsenActive) {
        cardBunsen.classList.add('highlight-card');
      } else {
        cardBunsen.classList.remove('highlight-card');
      }

      const stateText = document.getElementById('sensorBunsenStateText');
      const tempText = document.getElementById('sensorBunsenTempText');
      const btnToggle = document.getElementById('btnBunsenToggleCard');

      if (stateText) {
        stateText.innerHTML = isBunsenOn ? '🔥 ENCENDIDO' : '💨 APAGADO';
        stateText.style.color = isBunsenOn ? '#fb923c' : '#94a3b8';
      }
      if (tempText) {
        tempText.innerText = isBunsenOn ? '1200 °C' : '22.5 °C';
        tempText.style.color = isBunsenOn ? '#ef4444' : '#64748b';
      }
      if (btnToggle) {
        btnToggle.innerHTML = isBunsenOn ? '💨 Apagar Llama' : '🔥 Encender Llama';
        btnToggle.style.background = isBunsenOn ? '#475569' : '#ea580c';
        btnToggle.style.borderColor = isBunsenOn ? '#334155' : '#c2410c';
      }
    }

    const cardTemp = document.getElementById('cardSensorTemp');
    if (cardTemp) {
      const bunsenActive = (this.labBench.bunsen && this.labBench.bunsen.isOn) ||
                           this.labBench.selectedInstrument === 'bunsen' ||
                           this.labBench.draggedInstrument === 'bunsen';
      if (bunsenActive) cardTemp.classList.add('highlight-card');
      else cardTemp.classList.remove('highlight-card');
    }

    const cardPh = document.getElementById('cardSensorPh');
    if (cardPh) {
      if (this.labBench.selectedVessel) {
        cardPh.classList.add('highlight-card');
      } else {
        cardPh.classList.remove('highlight-card');
      }
    }

    // Tarjeta del Recipiente o Instrumento Activo en el Panel Lateral Derecho
    const cardActiveVessel = document.getElementById('cardActiveVessel');
    const isBuretteActive = this.labBench.selectedInstrument === 'burette';
    const vesselActive = Boolean((this.labBench.selectedVessel && !this.labBench.selectedInstrument) || isBuretteActive);
    if (cardActiveVessel) {
      cardActiveVessel.style.setProperty('display', vesselActive ? 'block' : 'none', 'important');
      if (isBuretteActive) {
        const s = this.labBench.buretteStand;
        const remaining = Math.max(0, 50.0 - s.volumeAddedMl);
        const titleEl = document.getElementById('cardVesselTitle');
        const volText = document.getElementById('cardVesselVolText');
        const massText = document.getElementById('cardVesselMassText');
        const reagentsList = document.getElementById('cardVesselReagentsList');
        const actionBtns = document.getElementById('cardVesselActionBtns');

        if (titleEl) titleEl.innerText = `💧 Soporte con Bureta Graduada (50 mL)`;
        if (volText) volText.innerText = `${remaining.toFixed(1)} mL`;
        if (massText) massText.innerText = `Dosificado: ${s.volumeAddedMl.toFixed(1)} mL`;

        if (reagentsList) {
          reagentsList.innerHTML = `
            <div style="background: #e0f2fe; border: 1px solid #7dd3fc; border-radius: 8px; padding: 0.45rem 0.6rem; margin-bottom: 0.35rem; width: 100%;">
              <div style="font-size: 0.76rem; font-weight: 800; color: #0369a1; display: flex; align-items: center; gap: 0.3rem;">
                <span>🧪</span> Titulante: Hidróxido de Sodio
              </div>
              <div style="font-size: 0.72rem; color: #0284c7; margin-top: 0.15rem;">
                Fórmula: <strong>NaOH 0.1 M</strong> • Alcalino / Base fuerte
              </div>
            </div>
            <span class="reagent-pill-badge" style="border-left: 3px solid #10b981; width: 100%; display: flex; justify-content: space-between;">
              <span>📊 Volumen en bureta:</span>
              <strong>${remaining.toFixed(1)} / 50.0 mL</strong>
            </span>
            <span class="reagent-pill-badge" style="border-left: 3px solid ${s.isDripping ? '#22c55e' : '#64748b'}; width: 100%; display: flex; justify-content: space-between;">
              <span>💧 Estado Válvula:</span>
              <strong style="color: ${s.isDripping ? '#16a34a' : '#475569'};">${s.isDripping ? (this.labBench.isPaused ? 'ABIERTA (Simulación pausada)' : 'ABIERTA (Goteando)') : 'CERRADA'}</strong>
            </span>
          `;
        }

        if (actionBtns) {
          actionBtns.innerHTML = `
            <div style="display: flex; gap: 0.35rem; width: 100%; margin-bottom: 0.35rem;">
              <button type="button" class="btn btn-sm" onclick="App.titrationDripToggle()" style="flex: 1; font-size: 0.72rem; font-weight: 700; background: ${s.isDripping ? '#dc2626' : '#0284c7'}; color: white; border: none; border-radius: 6px; padding: 0.35rem 0.5rem;">
                ${s.isDripping ? '⏸️ Cerrar Llave' : '💧 Abrir Llave'}
              </button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="App.titrationAddDrop()" style="flex: 1; font-size: 0.72rem; font-weight: 700;">
                💧 Gota a Gota
              </button>
            </div>
            <div style="display: flex; gap: 0.35rem; width: 100%;">
              <button type="button" class="btn btn-secondary btn-sm" onclick="App.refillBurette()" style="flex: 1; font-size: 0.72rem; font-weight: 700; color: #047857; background: #ecfdf5; border-color: #6ee7b7;" title="Rellenar bureta a 50 mL">
                🔄 Rellenar (50 mL)
              </button>
              <button type="button" class="btn btn-secondary btn-sm" onclick="App.alignVesselUnderBurette()" style="flex: 1; font-size: 0.72rem; font-weight: 700; color: #1d4ed8; background: #eff6ff; border-color: #93c5fd;" title="Centrar matraz bajo la punta">
                🎯 Alinear Matraz
              </button>
            </div>
          `;
        }
      } else if (vesselActive && this.labBench.selectedVessel) {
        const v = this.labBench.selectedVessel;
        const totalVol = this.labBench.getVesselTotalVolume(v);
        const totalMass = this.labBench.getVesselTotalMass(v);
        const summary = typeof this.labBench.getVesselContentsSummary === 'function'
          ? this.labBench.getVesselContentsSummary(v)
          : [];

        const titleEl = document.getElementById('cardVesselTitle');
        const volText = document.getElementById('cardVesselVolText');
        const massText = document.getElementById('cardVesselMassText');
        const reagentsList = document.getElementById('cardVesselReagentsList');
        const actionBtns = document.getElementById('cardVesselActionBtns');

        if (titleEl) titleEl.innerText = `⚗️ ${v.name} (${v.capacity} mL)`;
        if (volText) volText.innerText = `${totalVol.toFixed(1)} mL`;
        if (massText) massText.innerText = `Masa: ${totalMass.toFixed(1)}g (Tara: ${v.tareMass}g)`;

        if (reagentsList) {
          if (summary.length === 0) {
            reagentsList.innerHTML = '<span style="color: #94a3b8; font-style: italic; font-size: 0.72rem;">(Recipiente vacío - Haga clic en un reactivo para verter)</span>';
          } else {
            reagentsList.innerHTML = summary.map(item => `
              <span class="reagent-pill-badge" style="border-left: 3px solid ${item.color};">
                <span>${item.icon}</span>
                <span><strong>${item.name}:</strong> ${item.amount.toFixed(1)} ${item.unit}</span>
              </span>
            `).join('');
          }
        }

        if (actionBtns) {
          actionBtns.innerHTML = `
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.clearSelectedVessel()" style="flex: 1; font-size: 0.72rem;">
              🗑️ Vaciar
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.pourSelectedAction()" style="flex: 1; font-size: 0.72rem;">
              🧪 Trasvasar
            </button>
          `;
        }
      }
    }

    // Placeholder cuando no hay ningún instrumental o sensor activo
    const noSensorsPlaceholder = document.getElementById('noSensorsPlaceholder');
    if (noSensorsPlaceholder) {
      const anySensorActive = balanceVisible || buretteVisible || bunsenVisible || vesselActive || hasVessels;
      noSensorsPlaceholder.style.setProperty('display', anySensorActive ? 'none' : 'block', 'important');
    }

    const activeVessel = this.labBench.selectedVessel || this.labBench.vessels[0];
    const phElem = document.getElementById('sensorPhDisplay');
    const tempElem = document.getElementById('sensorTempDisplay');

    // Elementos de la Barra Inspectora de Cristalería e Instrumentos
    const iconEl = document.getElementById('inspectorVesselIcon');
    const nameEl = document.getElementById('inspectorVesselName');
    const metaEl = document.getElementById('inspectorVesselMeta');
    const listEl = document.getElementById('inspectorReagentsList');

    if (this.labBench.selectedInstrument) {
      const inst = this.labBench.selectedInstrument;
      if (inst === 'bunsen') {
        if (iconEl) iconEl.innerText = '🔥';
        if (nameEl) nameEl.innerText = 'Mechero Bunsen Regulable (Térmico)';
        if (metaEl) metaEl.innerText = `Estado: ${this.labBench.bunsen.isOn ? 'Llama activa (Calentando)' : 'Apagado'} • Clic en 'Retirar' para quitarlo de la mesa`;
        if (listEl) {
          listEl.innerHTML = `
            <span class="reagent-pill-badge" style="border-left: 3px solid #f97316;">🔥 Llama: ${this.labBench.bunsen.isOn ? 'ENCENDIDA' : 'APAGADA'}</span>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.toggleBunsenBurner()">🔥 ${this.labBench.bunsen.isOn ? 'Apagar Llama' : 'Encender Llama'}</button>
          `;
        }
      } else if (inst === 'balance') {
        if (iconEl) iconEl.innerText = '⚖️';
        if (nameEl) nameEl.innerText = 'Balanza Analítica Digital (Gravimétrico)';
        if (metaEl) metaEl.innerText = `Lectura actual: ${netMass.toFixed(2)} g • Clic en 'Retirar' para quitarla de la mesa`;
        if (listEl) {
          listEl.innerHTML = `
            <span class="reagent-pill-badge" style="border-left: 3px solid #3b82f6;">⚖️ Tara: ${(this.labBench.balance.tareOffset || 0).toFixed(2)} g</span>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.tareBalance()">⚖️ Tarar</button>
          `;
        }
      } else if (inst === 'burette') {
        const remaining = Math.max(0, 50.0 - this.labBench.buretteStand.volumeAddedMl);
        const chemName = this.labBench.buretteStand.reagentName || 'Hidróxido de Sodio (NaOH 0.1 M)';
        if (iconEl) iconEl.innerText = '💧';
        if (nameEl) nameEl.innerText = 'Soporte Universal con Bureta Graduada (50 mL)';
        if (metaEl) metaEl.innerText = `Titulante: ${chemName} • En bureta: ${remaining.toFixed(1)} mL • Dosificado: ${this.labBench.buretteStand.volumeAddedMl.toFixed(2)} mL`;
        if (listEl) {
          listEl.innerHTML = `
            <span class="reagent-pill-badge" style="border-left: 3px solid #0284c7; background: #e0f2fe; color: #0369a1; font-weight: 700;">
              🧪 <strong>Contenido:</strong> ${chemName}
            </span>
            <span class="reagent-pill-badge" style="border-left: 3px solid #10b981; background: #f0fdf4; color: #15803d; font-weight: 700;">
              📊 <strong>En Bureta:</strong> ${remaining.toFixed(1)} mL / 50.0 mL
            </span>
            <span class="reagent-pill-badge" style="border-left: 3px solid ${this.labBench.buretteStand.isDripping ? '#22c55e' : '#64748b'};">
              💧 <strong>Llave:</strong> ${this.labBench.buretteStand.isDripping ? (this.labBench.isPaused ? 'ABIERTA (Simulación pausada)' : 'ABIERTA (Flujo activo)') : 'CERRADA'}
            </span>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.titrationDripToggle()" style="font-weight: 700;">
              ${this.labBench.buretteStand.isDripping ? '⏸️ Cerrar Llave' : '💧 Abrir Llave'}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.titrationAddDrop()" style="font-weight: 700;">
              💧 Gota a Gota
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.refillBurette()" style="font-weight: 700; color: #047857; background: #ecfdf5; border-color: #6ee7b7;" title="Rellenar bureta a 50 mL">
              🔄 Rellenar (50 mL)
            </button>
            <button type="button" class="btn btn-secondary btn-sm" onclick="App.alignVesselUnderBurette()" style="font-weight: 700; color: #1d4ed8; background: #eff6ff; border-color: #93c5fd;" title="Centrar matraz o vaso bajo la punta">
              🎯 Alinear Matraz
            </button>
          `;
        }
      }
      return;
    }

    if (activeVessel) {
      const ph = this.labBench.getVesselPH(activeVessel);
      const totalVol = this.labBench.getVesselTotalVolume(activeVessel);
      const totalMass = activeVessel.tareMass + totalVol;

      if (phElem) phElem.innerText = ph.toFixed(2);
      if (tempElem) tempElem.innerText = `${activeVessel.temperature.toFixed(1)} °C`;

      const typeIcons = {
        erlenmeyer: '⚗️',
        beaker: '🥛',
        cylinder: '📏',
        tube: '🧪',
        pipette: '💉',
        funnel: '🌪️',
        mortar: '🥣',
        distillation: '🔬',
        centrifuge: '⚙️',
        thermometer: '🌡️',
        ph_meter: '📟'
      };

      if (iconEl) {
        iconEl.innerText = typeIcons[activeVessel.type] || '⚗️';
      }
      if (nameEl) {
        nameEl.innerText = `${activeVessel.name} (${activeVessel.capacity} mL)`;
      }
      if (metaEl) {
        metaEl.innerText = `Volumen Total: ${totalVol.toFixed(1)} mL • Masa: ${totalMass.toFixed(1)} g (Tara: ${activeVessel.tareMass.toFixed(0)}g) • pH: ${ph.toFixed(2)} • Temp: ${activeVessel.temperature.toFixed(0)}°C`;
      }

      if (listEl) {
        const summary = typeof this.labBench.getVesselContentsSummary === 'function' 
          ? this.labBench.getVesselContentsSummary(activeVessel)
          : [];
        
        if (summary.length === 0) {
          listEl.innerHTML = '<span style="color: #94a3b8; font-style: italic; font-size: 0.72rem;">(Recipiente vacío - Haga clic en un reactivo para verter)</span>';
        } else {
          listEl.innerHTML = summary.map(item => `
            <span class="reagent-pill-badge" style="border-left: 3px solid ${item.color};">
              <span>${item.icon}</span>
              <span><strong>${item.name}:</strong> ${item.amount.toFixed(1)} ${item.unit}</span>
            </span>
          `).join('');
        }
      }
    } else {
      if (iconEl) iconEl.innerText = '⚗️';
      if (nameEl) nameEl.innerText = 'Ningún objeto o instrumento seleccionado';
      if (metaEl) metaEl.innerText = 'Coloque o haga clic en un instrumento, vaso o matraz sobre la mesa para interactuar o retirarlo.';
      if (listEl) listEl.innerHTML = '<span style="color: #94a3b8; font-size: 0.72rem;">💡 Seleccione un instrumento para ver sus datos o retirarlo con [❌ Retirar].</span>';
    }
  },

  finishTitrationPractice() {
    if (!this.labBench) return;
    const vAdded = this.labBench.buretteStand?.volumeAddedMl;
    if (!Number.isFinite(vAdded) || vAdded < 0) {
      this.showToast('Sin datos suficientes para evaluar exactitud. Registra el volumen gastado antes de entregar.');
      return;
    }
    const receivingFlask = this.labBench.vessels[0];
    const finalPh = receivingFlask ? this.labBench.getVesselPH(receivingFlask) : 7.0;

    ChemEngine.logTelemetry('finish_titration', 'practice_submission', vAdded, {
      finalPh,
      targetEqVol: this.practiceConfig2026.targetVolume
    });

    const rubricResult = ChemEngine.evaluateProceduralRubric(this.practiceConfig2026, ChemEngine.getTelemetryJSONB().events);
    
    // Guardar en el perfil de usuario activo de Quimi-K
    if (this.state.currentUser) {
      const user = this.state.currentUser;
      user.score = rubricResult.vigesimalScore;
      user.status = rubricResult.vigesimalScore >= 11 ? 'Aprobado' : 'Pendiente';
      user.attempts = (parseInt(user.attempts, 10) || 0) + 1;
      user.date = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5);
      user.practice = this.practiceConfig2026.title;

      user.notesHistory = user.notesHistory || [];
      user.notesHistory.unshift({
        test: user.practice,
        score: rubricResult.vigesimalScore,
        letterGrade: rubricResult.letterGrade,
        date: user.date,
        status: user.status
      });

      const uIdx = this.registeredUsers.findIndex(u => u.id === user.id);
      if (uIdx >= 0) {
        this.registeredUsers[uIdx].score = user.score;
        this.registeredUsers[uIdx].status = user.status;
        this.registeredUsers[uIdx].attempts = user.attempts;
        this.registeredUsers[uIdx].date = user.date;
        this.registeredUsers[uIdx].practice = user.practice;
        this.registeredUsers[uIdx].notesHistory = user.notesHistory;
      }

      const targetClassroomId = user.classroomId || '4A';
      const targetClassroom = this.classrooms.find(c => c.id === targetClassroomId);
      if (targetClassroom && Array.isArray(targetClassroom.students)) {
        const sIdx = targetClassroom.students.findIndex(s => s.id === user.id || s.name === user.name || s.name.startsWith(user.name));
        if (sIdx >= 0) {
          targetClassroom.students[sIdx].score = user.score;
          targetClassroom.students[sIdx].status = user.status;
          targetClassroom.students[sIdx].attempts = user.attempts;
          targetClassroom.students[sIdx].date = user.date;
          targetClassroom.students[sIdx].practice = user.practice;
        }
      }

      this.updateUserUI();
      this.saveUsersLocally();
      this.saveClassroomsLocally();

      this.syncScoreToDb({
        userId: user.id,
        classroomId: targetClassroomId,
        score: rubricResult.vigesimalScore,
        attempts: user.attempts,
        status: user.status,
        date: user.date,
        practice: user.practice,
        notesHistory: user.notesHistory
      });
    }

    this.showEvaluationReportModal(rubricResult);
    this.refreshTelemetryUI();
  },

  renderCurriculumModule(modNumber) {
    document.querySelectorAll('.curr-subtab-btn').forEach(btn => {
      btn.classList.toggle('active', parseInt(btn.dataset.mod, 10) === modNumber);
    });
    const container = document.getElementById('curriculumModuleContent');
    if (!container || typeof ChemEngine === 'undefined') return;

    if (this.kineticSim) this.kineticSim.stop();
    if (this.atomicSim) this.atomicSim.stop();
    if (this.separationSim) this.separationSim.stop();

    if (modNumber === 1) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>⚖️ Módulo 01: Química y Magnitudes (Arquímedes)</h3>
          <p>Determine la densidad de un sólido por desplazamiento de volumen.</p>
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; padding: 1rem; border-radius: 8px;">
              <label for="inpDensityMass">Masa del sólido (g):</label>
              <input type="number" id="inpDensityMass" class="form-control" value="54.0" step="0.1">
              <label for="inpDensityV1" style="margin-top: 0.5rem;">Volumen Inicial de Agua (mL):</label>
              <input type="number" id="inpDensityV1" class="form-control" value="50.0" step="0.5">
              <label for="inpDensityV2" style="margin-top: 0.5rem;">Volumen Final Sumergido (mL):</label>
              <input type="number" id="inpDensityV2" class="form-control" value="70.0" step="0.5">
              <button class="btn btn-primary" style="margin-top: 1rem; width: 100%;" onclick="App.runDensityCalc()">📐 Calcular Densidad</button>
            </div>
            <div id="densityResultBox" style="background: #EFF6FF; border: 1px solid #BFDBFE; padding: 1rem; border-radius: 8px;">
              <h4 style="margin: 0; color: #1E40AF;">Resultado Arquímedes</h4>
              <p style="font-size: 0.85rem; color: #3B82F6; margin-top: 0.5rem;">Presione calcular para evaluar.</p>
            </div>
          </div>
        </div>
      `;
    } else if (modNumber === 2) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>🌡️ Módulo 02: Materia y Cinética 2D</h3>
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1fr 280px; gap: 1rem; margin-top: 1rem;">
            <canvas id="canvasKineticParticles" width="460" height="260" style="width: 100%; height: 260px; background: #0F172A; border-radius: 8px;"></canvas>
            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; padding: 1rem; border-radius: 8px;">
              <label>Temperatura: <strong id="lblKineticTemp">25.0 °C</strong></label>
              <input type="range" id="sliderKineticTemp" min="-50" max="180" value="25" style="width: 100%; margin: 0.75rem 0;" oninput="App.updateKineticTemp(this.value)">
              <div style="display: flex; flex-direction: column; gap: 0.4rem;">
                <button class="btn btn-secondary" onclick="App.updateKineticTemp(-30)">❄️ Sólido (-30 °C)</button>
                <button class="btn btn-secondary" onclick="App.updateKineticTemp(25)">💧 Líquido (25 °C)</button>
                <button class="btn btn-secondary" onclick="App.updateKineticTemp(130)">💨 Gas (130 °C)</button>
              </div>
            </div>
          </div>
        </div>
      `;
      this.kineticSim = new SimulationCanvas.ParticleKineticSimulation('canvasKineticParticles');
      this.kineticSim.start();
    } else if (modNumber === 3) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>🌪️ Módulo 03: Separación de Mezclas</h3>
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1fr 240px; gap: 1rem; margin-top: 1rem;">
            <canvas id="canvasSeparation" width="460" height="280" style="width: 100%; height: 280px; background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 8px;"></canvas>
            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; padding: 1rem; border-radius: 8px;">
              <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;" onclick="App.startSeparationAction()">▶️ Iniciar Filtrado</button>
              <button class="btn btn-secondary" style="width: 100%; margin-top: 0.5rem;" onclick="App.resetSeparationAction()">🔄 Reiniciar</button>
            </div>
          </div>
        </div>
      `;
      this.separationSim = new SimulationCanvas.MixtureSeparationSimulation('canvasSeparation');
      this.separationSim.start();
    } else if (modNumber === 4) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>⚛️ Módulo 04: Estructura Atómica e Isótopos (Bohr)</h3>
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1fr 280px; gap: 1rem; margin-top: 1rem;">
            <canvas id="canvasAtomicModel" width="460" height="280" style="width: 100%; height: 280px; background: #0B1120; border-radius: 8px;"></canvas>
            <div style="background: #F8FAFC; border: 1px solid #E2E8F0; padding: 1rem; border-radius: 8px; font-size: 0.85rem;">
              <label>🔴 Protones (Z): <strong id="lblProtons">6</strong></label>
              <input type="range" id="sliderProtons" min="1" max="18" value="6" style="width: 100%;" oninput="App.updateAtomBuilder()">
              <label style="margin-top: 0.5rem; display: block;">⚪ Neutrones (N): <strong id="lblNeutrons">6</strong></label>
              <input type="range" id="sliderNeutrones" min="0" max="22" value="6" style="width: 100%;" oninput="App.updateAtomBuilder()">
              <label style="margin-top: 0.5rem; display: block;">🔵 Electrones (e⁻): <strong id="lblElectrons">6</strong></label>
              <input type="range" id="sliderElectrons" min="1" max="18" value="6" style="width: 100%;" oninput="App.updateAtomBuilder()">
            </div>
          </div>
        </div>
      `;
      this.atomicSim = new SimulationCanvas.AtomicModelVisualizer('canvasAtomicModel');
      this.atomicSim.start();
    } else if (modNumber === 5) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>⚡ Módulo 05: Zona Extranuclear & Moeller</h3>
          <select id="selMoellerElement" class="form-control" style="width: 240px; margin: 1rem 0;" onchange="App.updateMoellerModule(this.value)">
            ${Object.values(ChemEngine.elements).map(e => `<option value="${e.z}">${e.name} (${e.symbol}, Z=${e.z})</option>`).join('')}
          </select>
          <div id="moellerOutput" style="background: #F8FAFC; border: 1px solid #CBD5E1; padding: 1rem; border-radius: 8px;"></div>
        </div>
      `;
      this.updateMoellerModule(6);
    } else if (modNumber === 6) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>📊 Módulo 06: Tabla Periódica Interactiva</h3>
          <div id="periodicTableCurriculumContainer" style="overflow-x: auto; margin-top: 1rem;"></div>
        </div>
      `;
      this.renderPeriodicTableSim('periodicTableCurriculumContainer');
    } else if (modNumber === 7) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>🔗 Módulo 07: Enlace Químico y Regla de Pauling</h3>
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
            <select id="selBondEl1" class="form-control" onchange="App.runBondEvaluation()">
              <option value="Na">Sodio (Na) - EN: 0.93</option>
              <option value="H">Hidrógeno (H) - EN: 2.20</option>
              <option value="C">Carbono (C) - EN: 2.55</option>
            </select>
            <select id="selBondEl2" class="form-control" onchange="App.runBondEvaluation()">
              <option value="Cl">Cloro (Cl) - EN: 3.16</option>
              <option value="O">Oxígeno (O) - EN: 3.44</option>
              <option value="F">Flúor (F) - EN: 3.98</option>
            </select>
          </div>
          <div id="bondResultBox" style="margin-top: 1rem; padding: 1rem; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px;"></div>
        </div>
      `;
      this.runBondEvaluation();
    } else if (modNumber === 8) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>🏷️ Módulo 08: Funciones Inorgánicas (IUPAC, Stock, Tradicional)</h3>
          <div class="responsive-table" role="region" tabindex="0" aria-label="Tabla con desplazamiento horizontal"><table class="report-table" style="margin-top: 1rem;">
            <thead><tr><th scope="col">Fórmula</th><th scope="col">Función</th><th scope="col">Tradicional</th><th scope="col">Stock</th><th scope="col">IUPAC</th></tr></thead>
            <tbody>
              ${ChemEngine.nomenclatures.map(n => `
                <tr><td><strong>${n.displayFormula || n.formula}</strong></td><td>${n.type}</td><td>${n.traditional}</td><td>${n.stock}</td><td>${n.iupac}</td></tr>
              `).join('')}
            </tbody>
          </table></div>
        </div>
      `;
    } else if (modNumber === 9) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>💥 Módulo 09: Reacciones Químicas y Fenomenología</h3>
          <div class="responsive-grid" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; margin-top: 1rem;">
            ${ChemEngine.reactions.map(r => `
              <div style="background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 8px; padding: 1rem;">
                <h4 style="margin: 0; color: #1E40AF;">${r.name}</h4>
                <div style="background: #F1F5F9; padding: 0.5rem; font-family: monospace; font-weight: bold; margin: 0.5rem 0;">${r.equation}</div>
                <p style="font-size: 0.8rem; color: #334155;">${r.phenomenon.visual}</p>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (modNumber === 10) {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>🧮 Módulo 10: Estequiometría Cuantitativa</h3>
          <div class="responsive-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1rem;">
            <div style="background: #F8FAFC; border: 1px solid #CBD5E1; padding: 1rem; border-radius: 8px;">
              <label for="inpStoichMolesA">Moles de H₂:</label>
              <input type="number" id="inpStoichMolesA" class="form-control" value="4.0" step="0.5">
              <label for="inpStoichMolesB" style="margin-top: 0.5rem;">Moles de O₂:</label>
              <input type="number" id="inpStoichMolesB" class="form-control" value="1.5" step="0.5">
              <button class="btn btn-primary" style="margin-top: 1rem; width: 100%;" onclick="App.runStoichiometryCalc()">📊 Calcular</button>
            </div>
            <div id="stoichResultBox" style="background: #EFF6FF; border: 1px solid #BFDBFE; padding: 1rem; border-radius: 8px;"></div>
          </div>
        </div>
      `;
      this.runStoichiometryCalc();
    } else {
      container.innerHTML = `
        <div class="curr-module-card">
          <h3>🔬 Módulo ${modNumber}: Química Orgánica y del Carbono</h3>
          <p>Utilice la mesa de trabajo o el visor 3D para experimentar con estos conceptos.</p>
          <button class="btn btn-primary" style="margin-top: 1rem;" onclick="App.switchSimSubtab('subtab-3d')">🌐 Ir a Visor Molecular 3D</button>
        </div>
      `;
    }
  },

  runDensityCalc() {
    const m = parseFloat(document.getElementById('inpDensityMass').value);
    const v1 = parseFloat(document.getElementById('inpDensityV1').value);
    const v2 = parseFloat(document.getElementById('inpDensityV2').value);
    const res = ChemEngine.calculateDensity(m, v1, v2);
    const box = document.getElementById('densityResultBox');
    if (!box) return;
    if (!res.success) {
      box.innerHTML = `<p style="color: #DC2626;">${res.error}</p>`;
      return;
    }
    box.innerHTML = `
      <h4 style="margin: 0; color: #1E40AF;">Resultado Arquímedes</h4>
      <div style="font-size: 0.85rem; margin-top: 0.5rem;">
        • ΔV: ${res.displacedVolumeMl} mL<br>
        • Densidad: <strong style="color: #1D4ED8;">${res.densityGml} g/cm³</strong> (${res.densityKgm3} kg/m³)
      </div>
    `;
    ChemEngine.logTelemetry('density_calc', 'archimedes', res.densityGml);
    this.refreshTelemetryUI();
  },

  updateKineticTemp(t) {
    const num = parseFloat(t);
    const lbl = document.getElementById('lblKineticTemp');
    if (lbl) lbl.innerText = `${num.toFixed(1)} °C`;
    if (this.kineticSim) this.kineticSim.setTemperature(num);
  },

  startSeparationAction() {
    if (this.separationSim) this.separationSim.startSeparation();
  },

  resetSeparationAction() {
    if (this.separationSim) this.separationSim.reset();
  },

  updateAtomBuilder() {
    const p = parseInt(document.getElementById('sliderProtons').value, 10);
    const n = parseInt(document.getElementById('sliderNeutrons').value, 10);
    const e = parseInt(document.getElementById('sliderElectrons').value, 10);
    document.getElementById('lblProtons').innerText = p;
    document.getElementById('lblNeutrons').innerText = n;
    document.getElementById('lblElectrons').innerText = e;
    if (this.atomicSim) this.atomicSim.setComposition(p, n, e);
  },

  updateMoellerModule(z) {
    const data = ChemEngine.getElectronConfiguration(parseInt(z, 10));
    const box = document.getElementById('moellerOutput');
    if (box) {
      box.innerHTML = `
        <div style="font-size: 1.1rem; font-family: monospace; font-weight: bold; margin-bottom: 0.5rem;">${data.fullConfig}</div>
        <div style="font-size: 0.85rem; color: #475569;">Último electrón: n=${data.quantumNumbers.n}, l=${data.quantumNumbers.l}, ml=${data.quantumNumbers.ml}, ms=${data.quantumNumbers.ms}</div>
      `;
    }
  },

  runBondEvaluation() {
    const el1 = document.getElementById('selBondEl1')?.value || 'Na';
    const el2 = document.getElementById('selBondEl2')?.value || 'Cl';
    const res = ChemEngine.evaluateChemicalBond(el1, el2);
    const box = document.getElementById('bondResultBox');
    if (box && res) {
      box.innerHTML = `
        <strong>ΔEN: ${res.deltaEN}</strong> — <span style="color: #2563EB; font-weight: bold;">${res.bondType}</span>
        <p style="font-size: 0.82rem; margin-top: 0.4rem;">${res.description}</p>
      `;
    }
  },

  runStoichiometryCalc() {
    const a = parseFloat(document.getElementById('inpStoichMolesA')?.value || 4.0);
    const b = parseFloat(document.getElementById('inpStoichMolesB')?.value || 1.5);
    const res = ChemEngine.calculateStoichiometry(a, b, 2, 1, 2.016, 31.998, 18.015, 2);
    const box = document.getElementById('stoichResultBox');
    if (box) {
      box.innerHTML = `
        <h4 style="margin: 0; color: #1E40AF;">Balance</h4>
        <div style="font-size: 0.85rem; margin-top: 0.4rem;">
          • Reactivo Limitante: <strong>${res.limiting === 'Reactivo A' ? 'H₂' : 'O₂'}</strong><br>
          • H₂O Formada: <strong>${res.maxMolesProd} mol (${res.theoreticalMassG} g)</strong>
        </div>
      `;
    }
  },

  select3DMolecule(key) {
    if (this.molecular3DSim) this.molecular3DSim.setMolecule(key);
  },

  renderPeriodicTableSim(containerId) {
    const c = document.getElementById(containerId);
    if (!c || typeof ChemEngine === 'undefined') return;
    let html = '<div class="ptable-grid">';
    Object.values(ChemEngine.elements).forEach(elem => {
      html += `
        <div class="ptable-cell block-${elem.block}" title="${elem.name} (Z=${elem.z})">
          <span class="pt-z">${elem.z}</span>
          <span class="pt-sym">${elem.symbol}</span>
          <span class="pt-mass">${elem.mass.toFixed(1)}</span>
        </div>
      `;
    });
    html += '</div>';
    c.innerHTML = html;
  },

  loadTeacherTemplate(tplId) {
    const box = document.getElementById('teacherPreviewContent');
    if (tplId === 'titration') {
      this.practiceConfig2026.title = 'Titulación Ácido-Base de HCl con NaOH 0.1 M';
      if (box) box.innerHTML = '<strong>Plantilla 1:</strong> Titulación volumétrica analítica de 25 mL HCl con viraje de fenolftaleína.';
    } else if (tplId === 'density') {
      this.practiceConfig2026.title = 'Determinación de Densidad de Sólidos (Arquímedes)';
      if (box) box.innerHTML = '<strong>Plantilla 2:</strong> Tarado de probeta y cálculo de masa/volumen de cilindro desconocido.';
    } else if (tplId === 'separation') {
      this.practiceConfig2026.title = 'Separación Gravitatoria por Filtración';
      if (box) box.innerHTML = '<strong>Plantilla 3:</strong> Separación de arena insoluble y agua mediante embudo y filtro.';
    } else {
      this.practiceConfig2026.title = 'Modelado Molecular 3D de Hidrocarburos';
      if (box) box.innerHTML = '<strong>Plantilla 4:</strong> Construcción espacial de enlaces sigma/pi y ángulos de hibridación.';
    }
  },

  randomizeReagentsAntiCheat() {
    const randomVol = parseFloat((20 + Math.random() * 10).toFixed(1));
    this.practiceConfig2026.targetVolume = randomVol;
    if (this.labBench && this.labBench.vessels[0]) {
      this.labBench.vessels[0].contents.hcl = randomVol;
    }
    if (this.labBench) this.labBench.showToast(`🎲 Reactivos aleatorizados: Volumen de ác. requerido = ${randomVol} mL.`);
    this.refreshTelemetryUI();
  },

  refreshTelemetryUI() {
    const tbody = document.getElementById('telemetryTableBody');
    if (!tbody || typeof ChemEngine === 'undefined') return;
    const data = ChemEngine.getTelemetryJSONB();
    tbody.innerHTML = '';
    data.events.slice(-12).reverse().forEach(ev => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td style="font-family: monospace; font-size: 0.75rem;">+${ev.elapsedSeconds}s</td>
        <td><strong>${ev.action}</strong></td>
        <td>${ev.target}</td>
        <td>${typeof ev.value === 'object' ? JSON.stringify(ev.value) : ev.value}</td>
      `;
      tbody.appendChild(row);
    });
    const pre = document.getElementById('telemetryJsonPreview');
    if (pre) pre.innerText = JSON.stringify(data, null, 2);
  },

  downloadTelemetryJSON() {
    if (typeof ChemEngine === 'undefined') return;
    const data = ChemEngine.getTelemetryJSONB();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `telemetria_quimika_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },

  // ================= 📄 FICHAS SGA / FDS DE SEGURIDAD =================
  showSGAModal(reagentId) {
    if (typeof ChemEngine === 'undefined') return;
    const r = ChemEngine.reagents[reagentId];
    if (!r) return;
    const modal = document.getElementById('modalSGA');
    const titleEl = document.getElementById('modalSgaTitle');
    const contentEl = document.getElementById('modalSgaContent');
    if (!modal) return;
    if (titleEl) titleEl.innerHTML = `📄 Ficha de Datos de Seguridad: ${r.name} (${r.formula})`;
    if (contentEl) {
      const molarMass = r.molarMass || r.molecularWeight || 0;
      const sgaName = (r.sga && r.sga.name) || 'Clasificación SGA';
      const sgaDesc = (r.sga && (r.sga.desc || r.sga.hPhrases)) || 'Manipular con equipo de protección adecuado.';
      const sgaPpe = (r.fds && r.fds.ppe) || 'Lentes de protección y guantes de nitrilo.';
      const sgaFirstAid = (r.fds && r.fds.firstAid) || 'Lavar con abundante agua corriente.';

      contentEl.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.75rem; margin-bottom: 0.85rem;">
          <div style="font-size: 2.5rem;">${r.sga ? r.sga.icon : '🛡️'}</div>
          <div>
            <div style="font-size: 1rem; font-weight: 700; color: #0f172a;">${r.name}</div>
            <div style="font-size: 0.82rem; color: #64748b; font-family: monospace;">Fórmula: ${r.formula} • Masa molar: ${molarMass} g/mol • Densidad: ${r.density || 1.0} g/mL</div>
            <div style="display: inline-block; background: #fee2e2; color: #991b1b; padding: 0.15rem 0.5rem; border-radius: 12px; font-weight: 700; font-size: 0.72rem; margin-top: 0.25rem;">
              ${sgaName}
            </div>
          </div>
        </div>

        <div style="margin-bottom: 0.75rem;">
          <strong style="color: #b91c1c; display: block; margin-bottom: 0.25rem;">⚠️ Indicaciones y Riesgos (SGA):</strong>
          <div style="background: #fff1f2; border-left: 3px solid #f43f5e; padding: 0.5rem 0.75rem; border-radius: 0 6px 6px 0; font-size: 0.82rem; color: #881337;">
            ${sgaDesc}
          </div>
        </div>

        <div>
          <strong style="color: #0369a1; display: block; margin-bottom: 0.25rem;">🛡️ Equipamiento de Protección (EPP) & Primeros Auxilios:</strong>
          <div style="background: #f0f9ff; border-left: 3px solid #0284c7; padding: 0.5rem 0.75rem; border-radius: 0 6px 6px 0; font-size: 0.82rem; color: #075985;">
            <strong>EPP:</strong> ${sgaPpe}<br>
            <strong>Primeros Auxilios:</strong> ${sgaFirstAid}
          </div>
        </div>
      `;
    }
    modal.style.display = 'flex';
  },

  closeSGAModal() {
    const modal = document.getElementById('modalSGA');
    if (modal) modal.style.display = 'none';
  },

  // ================= ◀/▶ TOGGLE DE PANEL LATERAL DE REACTIVOS E INSTRUMENTAL =================
  isLeftSidebarCollapsed: false,

  toggleBenchSidebar(side = 'left') {
    const grid = document.getElementById('labBenchGrid');
    const iconEl = document.getElementById('iconToggleLeftSidebar');
    const labelEl = document.getElementById('labelToggleSidebar');
    const btnToggle = document.getElementById('btnToggleLeftSidebar');
    if (!grid) return;

    this.isLeftSidebarCollapsed = !this.isLeftSidebarCollapsed;
    grid.classList.toggle('sidebar-left-collapsed', this.isLeftSidebarCollapsed);

    if (this.isLeftSidebarCollapsed) {
      if (iconEl) iconEl.innerText = '❯';
      if (labelEl) labelEl.innerText = '▶ Mostrar Panel';
      if (btnToggle) btnToggle.title = 'Mostrar reactivos e instrumental';
    } else {
      if (iconEl) iconEl.innerText = '❮';
      if (labelEl) labelEl.innerText = '◀ Ocultar Panel';
      if (btnToggle) btnToggle.title = 'Ocultar reactivos e instrumental';
    }

    setTimeout(() => {
      if (this.labBench && typeof this.labBench.render === 'function') {
        this.labBench.render();
      }
    }, 260);
  },

  // ================= 📊 PANELES PLEGABLES INDEPENDIENTES ESTILO POWER BI =================
  togglePowerBiPanel(panelType) {
    const panelId = panelType === 'reagents' ? 'panelReagents' : 'panelInstruments';
    const panel = document.getElementById(panelId);
    if (!panel) return;

    const isExpanded = panel.getAttribute('data-expanded') === 'true';
    panel.setAttribute('data-expanded', (!isExpanded).toString());

    setTimeout(() => {
      if (this.labBench && typeof this.labBench.render === 'function') {
        this.labBench.render();
      }
    }, 240);
  },

  filterReagents(query) {
    const q = (query || '').toLowerCase().trim();
    const container = document.getElementById('reagentsShelf');
    if (!container) return;

    const cards = container.querySelectorAll('.reagent-card');
    cards.forEach(card => {
      const name = card.querySelector('.reagent-name')?.innerText?.toLowerCase() || '';
      const formula = card.querySelector('.reagent-formula')?.innerText?.toLowerCase() || '';
      const match = !q || name.includes(q) || formula.includes(q);
      card.style.display = match ? 'flex' : 'none';
    });
  },

  filterInstruments(query) {
    const q = (query || '').toLowerCase().trim();
    const container = document.getElementById('instrumentsRack');
    if (!container) return;

    const items = container.querySelectorAll('.tool-rack-item');
    items.forEach(item => {
      const name = item.querySelector('.tool-name')?.innerText?.toLowerCase() || '';
      const cat = item.querySelector('.tool-cat')?.innerText?.toLowerCase() || '';
      const match = !q || name.includes(q) || cat.includes(q);
      item.style.display = match ? 'flex' : 'none';
    });
  },
});
