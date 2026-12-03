/**
 * QUIMI-K · Creación, publicación y revisión de evaluaciones.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= GESTIÓN DE EVALUACIONES Y CUESTIONARIOS DEL DOCENTE =================
  getClassroomName(id) {
    const found = this.classrooms.find(c => c.id === id);
    if (found) return found.name;
    const map = {
      '4A': '4to Año "A"',
      '4B': '4to Año "B"',
      '5A': '5to Año "A"'
    };
    return map[id] || id;
  },

  switchTeacherSubtab(tab) {
    const btnAdmin = document.getElementById('btnSubnavAdmin');
    const btnSalones = document.getElementById('btnSubnavSalones');
    const btnEvals = document.getElementById('btnSubnavEvals');

    const paneAdmin = document.getElementById('teacherPaneAdmin');
    const paneSalones = document.getElementById('teacherPaneSalones');
    const paneEvals = document.getElementById('teacherPaneEvaluations');

    if (btnAdmin) btnAdmin.className = `teacher-subnav-btn ${tab === 'admin' ? 'active' : ''}`;
    if (btnSalones) btnSalones.className = `teacher-subnav-btn ${tab === 'salones' ? 'active' : ''}`;
    if (btnEvals) btnEvals.className = `teacher-subnav-btn ${tab === 'evaluations' ? 'active' : ''}`;

    if (paneAdmin) paneAdmin.style.display = tab === 'admin' ? 'block' : 'none';
    if (paneSalones) paneSalones.style.display = tab === 'salones' ? 'block' : 'none';
    if (paneEvals) paneEvals.style.display = tab === 'evaluations' ? 'block' : 'none';

    if (tab === 'admin') {
      this.renderAdminUsers();
    } else if (tab === 'evaluations') {
      this.renderEvaluations(this.evalFilter);
    } else if (tab === 'salones') {
      this.renderClassroomsOverview();
    }
  },

  filterEvaluations(filter) {
    this.evalFilter = filter;
    const btnAll = document.getElementById('evalFilterAllBtn');
    const btnDraft = document.getElementById('evalFilterDraftBtn');
    const btnPub = document.getElementById('evalFilterPublishedBtn');
    if (btnAll) btnAll.classList.toggle('active', filter === 'all');
    if (btnDraft) btnDraft.classList.toggle('active', filter === 'draft');
    if (btnPub) btnPub.classList.toggle('active', filter === 'published');
    this.renderEvaluations(filter);
  },

  renderEvaluations(filter = 'all') {
    const container = document.getElementById('evaluationsGridContainer');
    if (!container) return;

    const countAll = this.evaluations.length;
    const countDraft = this.evaluations.filter(e => e.status === 'draft').length;
    const countPublished = this.evaluations.filter(e => e.status === 'published').length;

    const elCountAll = document.getElementById('countEvalAll');
    const elCountDraft = document.getElementById('countEvalDraft');
    const elCountPublished = document.getElementById('countEvalPublished');
    if (elCountAll) elCountAll.innerText = countAll;
    if (elCountDraft) elCountDraft.innerText = countDraft;
    if (elCountPublished) elCountPublished.innerText = countPublished;

    let list = this.evaluations;
    if (filter === 'draft') list = list.filter(e => e.status === 'draft');
    if (filter === 'published') list = list.filter(e => e.status === 'published');

    if (list.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; color: #64748b; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 12px;">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">📝</div>
          <h4 style="color: #334155; margin-bottom: 0.25rem;">No se encontraron evaluaciones con este filtro</h4>
          <p style="font-size: 0.82rem; margin-bottom: 1rem;">Cree un nuevo cuestionario y elija a qué salón o salones asignarlo.</p>
          <button class="btn btn-primary" onclick="App.openEvaluationEditor()">➕ Crear Nueva Evaluación</button>
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    list.forEach(item => {
      const isPublished = item.status === 'published';
      const card = document.createElement('div');
      card.className = `eval-card ${isPublished ? 'published' : 'draft'}`;

      const classroomChips = item.targetClassrooms.map(cId => `<span class="salon-chip">🏫 ${this.getClassroomName(cId)}</span>`).join(' ');
      const subsCount = (item.submissions || []).length;

      let typeBadge = '';
      if (item.evalType === 'lab2d') {
        typeBadge = '<span class="salon-chip" style="background: #e0f2fe; color: #0284c7; font-weight: 700; border: 1px solid #bae6fd;">⚗️ Examen Práctico 2D</span>';
      } else if (item.evalType === 'molecular3d') {
        typeBadge = '<span class="salon-chip" style="background: #ede9fe; color: #6d28d9; font-weight: 700; border: 1px solid #ddd6fe;">🌐 Molecular 3D</span>';
      } else {
        typeBadge = '<span class="salon-chip" style="background: #f1f5f9; color: #475569; font-weight: 700;">📝 Teórico</span>';
      }

      const toolsInfo = (item.evalType === 'lab2d')
        ? `<div style="font-size: 0.74rem; color: #166534; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 0.2rem 0.5rem; border-radius: 6px; margin-top: 0.35rem;">🛠️ Herramientas autorizadas en mesa: <strong>${item.allowedInstruments ? item.allowedInstruments.length : 14}</strong> (los demás instrumentos desaparecen en examen)</div>`
        : '';

      const problemInfo = item.description
        ? `<div style="font-size: 0.74rem; color: #1e40af; background: #eff6ff; border: 1px solid #bfdbfe; padding: 0.35rem 0.6rem; border-radius: 6px; margin-top: 0.35rem; line-height: 1.35;"><strong>🎯 Problema a Resolver:</strong> ${item.description}</div>`
        : '';

      card.innerHTML = `
        <div>
          <div class="eval-header">
            <div>
              <div style="display: flex; align-items: center; gap: 0.45rem; flex-wrap: wrap; margin-bottom: 0.25rem;">
                ${typeBadge}
                <div class="eval-title" style="margin: 0;">${item.title}</div>
              </div>
              <div class="eval-topic">🔬 Tema: <strong>${item.topic}</strong></div>
              ${toolsInfo}
              ${problemInfo}
            </div>
            ${isPublished
              ? `<span class="status-pill-published" title="Esta evaluación ya no puede ser alterada">🔒 Enviado a Salón (Protegido)</span>`
              : `<span class="status-pill-draft" title="Puede modificar preguntas, herramientas y salones cuantas veces requiera">📝 Borrador (Editable)</span>`
            }
          </div>

          <div class="eval-meta-row" style="margin-top: 0.65rem;">
            <div>
              <span style="font-size: 0.72rem; color: #64748b; font-weight: 700; text-transform: uppercase;">Salones Asignados:</span>
              <div class="eval-classrooms-list">${classroomChips}</div>
            </div>
            <div class="responsive-row" style="display: flex; justify-content: space-between; font-size: 0.75rem; color: #64748b; margin-top: 0.35rem; align-items: center;">
              <span>📥 Entregas registradas: <strong style="color: #0284c7; font-size: 0.85rem;">${subsCount}</strong> alumnos</span>
              <span>📅 ${isPublished ? `Enviado: ${item.publishedAt}` : `Creado: ${item.createdAt}`}</span>
            </div>
          </div>
        </div>

        <div class="eval-actions-bar" style="margin-top: 0.85rem; display: flex; gap: 0.4rem; flex-wrap: wrap;">
          ${isPublished
            ? `
              <button class="btn btn-primary" style="flex: 1.3; font-size: 0.75rem; padding: 0.35rem 0.6rem; justify-content: center; font-weight: 700;" onclick="App.openEvaluationSubmissions('${item.id}')">
                📊 Ver Resultados Alumnos (${subsCount})
              </button>
              <button class="btn btn-outline" style="flex: 1; font-size: 0.75rem; padding: 0.35rem 0.5rem; justify-content: center; background: #f8fafc; color: #64748b; border-color: #cbd5e1;" onclick="App.attemptEditPublishedEvaluation('${item.id}')">
                🔒 Bloqueado
              </button>
              <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 0.35rem 0.55rem; justify-content: center;" onclick="App.openEvaluationViewer('${item.id}')" title="Ver configuración">
                👀
              </button>
            `
            : `
              <button class="btn btn-secondary" style="flex: 1; font-size: 0.75rem; padding: 0.35rem 0.5rem; justify-content: center;" onclick="App.openEvaluationEditor('${item.id}')">
                ✏️ Modificar
              </button>
              <button class="btn btn-success" style="flex: 1; font-size: 0.75rem; padding: 0.35rem 0.5rem; justify-content: center;" onclick="App.confirmPublishEvaluation('${item.id}')">
                🚀 Enviar a Salón
              </button>
              <button class="btn btn-outline" style="font-size: 0.75rem; padding: 0.35rem 0.5rem; color: #ef4444; border-color: #fca5a5;" onclick="App.deleteEvaluation('${item.id}')" title="Eliminar borrador">
                🗑️
              </button>
            `
          }
        </div>
      `;
      container.appendChild(card);
    });
  },

  attemptEditPublishedEvaluation(evalId) {
    const item = this.evaluations.find(e => e.id === evalId);
    if (!item) return;

    const salonNames = item.targetClassrooms.map(c => this.getClassroomName(c)).join(', ');
    this.showDialog(
      `⚠️ Esta evaluación ya fue ENVIADA a los salones:\n${salonNames}\n\n🔒 Por integridad y transparencia académica de los alumnos que están resolviendo la prueba, las evaluaciones enviadas quedan protegidas contra cualquier tipo de modificación.\n\nSi necesita aplicar cambios, puede crear una nueva evaluación como borrador.`,
      'Evaluación Bloqueada',
      '🔒'
    );
  },

  onEvaluationTypeChange() {
    const type = document.getElementById('editorEvalType')?.value || 'lab2d';
    const toolsSec = document.getElementById('editorPracticalToolsSection');
    if (toolsSec) {
      toolsSec.style.display = (type === 'lab2d') ? 'block' : 'none';
    }
  },

  populateExamToolsCheckboxes(selectedIds = null) {
    const container = document.getElementById('editorExamToolsGrid');
    if (!container || typeof ChemEngine === 'undefined') return;
    container.innerHTML = '';

    const searchToolsInput = document.getElementById('searchExamToolsInput');
    if (searchToolsInput) searchToolsInput.value = '';

    const selSet = selectedIds ? new Set(selectedIds) : null;

    Object.values(ChemEngine.instruments).forEach(inst => {
      const isChecked = selSet ? selSet.has(inst.id) : true;
      const label = document.createElement('label');
      label.className = 'salon-checkbox-label';
      label.style.display = 'flex';
      label.style.alignItems = 'center';
      label.style.gap = '0.35rem';
      label.style.fontSize = '0.78rem';
      label.style.cursor = 'pointer';
      label.innerHTML = `
        <input type="checkbox" value="${inst.id}" class="exam-tool-check" ${isChecked ? 'checked' : ''}>
        <span>${inst.icon} ${inst.name}</span>
      `;
      container.appendChild(label);
    });
  },

  populateExamReagentsCheckboxes(selectedIds = null) {
    const container = document.getElementById('editorExamReagentsGrid');
    if (!container || typeof ChemEngine === 'undefined') return;
    container.innerHTML = '';

    const searchReagentsInput = document.getElementById('searchExamReagentsInput');
    if (searchReagentsInput) searchReagentsInput.value = '';

    const selSet = selectedIds ? new Set(selectedIds) : null;

    Object.values(ChemEngine.reagents).forEach(r => {
      const isChecked = selSet ? selSet.has(r.id) : true;
      const label = document.createElement('label');
      label.className = 'salon-checkbox-label';
      label.style.display = 'flex';
      label.style.alignItems = 'center';
      label.style.gap = '0.35rem';
      label.style.fontSize = '0.78rem';
      label.style.cursor = 'pointer';
      label.innerHTML = `
        <input type="checkbox" value="${r.id}" class="exam-reagent-check" ${isChecked ? 'checked' : ''}>
        <span>${r.sga.icon} <strong>${r.formula}</strong> <small style="color: #64748b; font-size: 0.72rem;">(${r.name})</small></span>
      `;
      container.appendChild(label);
    });
  },

  filterExamTools(query) {
    const q = (query || '').toLowerCase().trim();
    const container = document.getElementById('editorExamToolsGrid');
    if (!container) return;
    const items = container.querySelectorAll('.salon-checkbox-label');
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(q) ? 'flex' : 'none';
    });
  },

  filterExamReagents(query) {
    const q = (query || '').toLowerCase().trim();
    const container = document.getElementById('editorExamReagentsGrid');
    if (!container) return;
    const items = container.querySelectorAll('.salon-checkbox-label');
    items.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(q) ? 'flex' : 'none';
    });
  },

  toggleAllExamTools(checkAll) {
    document.querySelectorAll('.exam-tool-check').forEach(cb => cb.checked = checkAll);
  },

  toggleAllExamReagents(checkAll) {
    document.querySelectorAll('.exam-reagent-check').forEach(cb => cb.checked = checkAll);
  },

  applyExamToolPreset(presetKey) {
    if (presetKey === 'titration') {
      const titrationTools = new Set(['burette', 'erlenmeyer', 'beaker', 'balance', 'ph_meter', 'pipette']);
      document.querySelectorAll('.exam-tool-check').forEach(cb => {
        cb.checked = titrationTools.has(cb.value);
      });
      const titrationReagents = new Set(['h2o', 'hcl', 'naoh', 'phenolphthalein']);
      document.querySelectorAll('.exam-reagent-check').forEach(cb => {
        cb.checked = titrationReagents.has(cb.value);
      });
      this.showDialog('Se aplicó el preset de Titulación Ácido-Base:\n• Instrumentos: Bureta, Matraz, Vaso, Balanza, pH-metro y Pipeta.\n• Reactivos: Agua, HCl 0.1 M, NaOH 0.1 M y Fenolftaleína.\n\nLos demás instrumentos no autorizados desaparecerán de la mesa del alumno.', 'Preset Aplicado', '🎯');
    }
  },

  getDefaultProblemDescription(topic) {
    const map = {
      'Neutralización Ácido-Base': 'Determinar el punto de equivalencia titulando una alícuota de 25 mL de HCl 0.1 M con NaOH 0.1 M usando fenolftaleína. Se debe medir el volumen gastado exacto y alcanzar un pH neutro (~7.00) con viraje de incoloro a rosa persistente.',
      'Síntesis de NaCl': 'Sintetizar cloruro de sodio (NaCl) combinando cantidades estequiométricas de HCl y NaOH en el vaso de precipitados, y calentar con el mechero Bunsen hasta evaporar el agua y cristalizar la sal.',
      'Formación de Molécula de Agua (H₂O)': 'Modelar en el visor molecular 3D la unión covalente polar entre 2 átomos de Hidrógeno y 1 de Oxígeno, analizando la diferencia de electronegatividad y la geometría angular resultante.',
      'Determinación de Densidad': 'Calcular la densidad de una muestra sólida sumergiéndola en una probeta graduada con agua para determinar el volumen desalojado por el principio de Arquímedes y pesándola en la balanza analítica digital.',
      'Separación de Mezclas': 'Separar una mezcla heterogénea de agua y arena de sílice (SiO₂) empleando el sistema de filtración por gravedad con embudo y papel de filtro.',
      'Fundamentos y Escala de Pauling': 'Calcular la diferencia de electronegatividad entre elementos de la tabla periódica y clasificar los tipos de enlace químico (covalente no polar, covalente polar o iónico).'
    };
    return map[topic] || 'Ejecutar el procedimiento experimental asignado en la guía de laboratorio y registrar los resultados obtenidos.';
  },

  onEvaluationTopicChange() {
    const topicEl = document.getElementById('editorEvalTopic');
    const descEl = document.getElementById('editorEvalDescription');
    if (topicEl && descEl) {
      descEl.value = this.getDefaultProblemDescription(topicEl.value);
    }
  },

  openEvaluationEditor(evalId = null) {
    const modal = document.getElementById('modalEvaluationEditor');
    const formId = document.getElementById('editorEvalId');
    const formTitle = document.getElementById('editorEvalTitle');
    const formType = document.getElementById('editorEvalType');
    const formTopic = document.getElementById('editorEvalTopic');
    const formDesc = document.getElementById('editorEvalDescription');
    const modalTitle = document.getElementById('evalModalTitle');
    const modalSub = document.getElementById('evalModalSubtitle');
    const questionsContainer = document.getElementById('editorQuestionsList');

    if (!modal) return;

    questionsContainer.innerHTML = '';

    if (evalId) {
      const item = this.evaluations.find(e => e.id === evalId);
      if (!item) return;

      if (item.status === 'published') {
        this.attemptEditPublishedEvaluation(evalId);
        return;
      }

      formId.value = item.id;
      formTitle.value = item.title;
      if (formType) formType.value = item.evalType || 'lab2d';
      formTopic.value = item.topic;
      if (formDesc) formDesc.value = item.description || this.getDefaultProblemDescription(item.topic);
      modalTitle.innerText = 'Modificar Evaluación (Borrador)';
      modalSub.innerText = 'Puede cambiar modalidad, herramientas autorizadas, salones, descripción y preguntas antes de enviarlo al aula.';

      // Marcar checkboxes correspondientes
      document.querySelectorAll('.salon-target-check').forEach(cb => {
        cb.checked = item.targetClassrooms.includes(cb.value);
      });

      this.populateExamToolsCheckboxes(item.allowedInstruments || null);
      this.populateExamReagentsCheckboxes(item.allowedReagents || null);
      const allowAiCheck = document.getElementById('editorExamAllowAiAssistant');
      if (allowAiCheck) {
        allowAiCheck.checked = item.allowAiAssistant !== false;
      }
      this.onEvaluationTypeChange();

      // Cargar preguntas existentes si las hubiera o inicializar 1 en blanco
      if (item.questions && item.questions.length > 0) {
        item.questions.forEach(q => this.addQuestionToEditor(q));
      } else {
        this.addQuestionToEditor();
      }
    } else {
      formId.value = '';
      formTitle.value = '';
      if (formType) formType.value = 'lab2d';
      formTopic.selectedIndex = 0;
      if (formDesc) formDesc.value = this.getDefaultProblemDescription(formTopic.value);
      modalTitle.innerText = 'Crear Práctica de Laboratorio & Evaluación Interactiva (RF016)';
      modalSub.innerText = 'Configure el reto experimental en mesa, herramientas autorizadas y las preguntas interactivas que el estudiante resolverá al finalizar la simulación.';

      // Marcar 4to A por defecto
      document.querySelectorAll('.salon-target-check').forEach(cb => {
        cb.checked = cb.value === '4A';
      });

      // Precargar herramientas para examen práctico (por defecto preset titulación)
      this.populateExamToolsCheckboxes(['burette', 'erlenmeyer', 'beaker', 'balance', 'ph_meter', 'pipette']);
      this.populateExamReagentsCheckboxes(['h2o', 'hcl', 'naoh', 'phenolphthalein']);
      const allowAiCheck = document.getElementById('editorExamAllowAiAssistant');
      if (allowAiCheck) {
        allowAiCheck.checked = true;
      }
      this.onEvaluationTypeChange();

      // Agregar 1 pregunta inicial lista para que el docente la complete
      this.addQuestionToEditor();
    }

    modal.style.display = 'flex';
  },

  closeEvaluationEditor() {
    const modal = document.getElementById('modalEvaluationEditor');
    if (modal) modal.style.display = 'none';
  },

  toggleSelectAllSalones() {
    const cbs = document.querySelectorAll('.salon-target-check');
    const allChecked = Array.from(cbs).every(cb => cb.checked);
    cbs.forEach(cb => cb.checked = !allChecked);
  },

  addQuestionToEditor(qData = null) {
    const container = document.getElementById('editorQuestionsList');
    if (!container) return;

    const qUid = 'q_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4);
    const qCount = container.children.length + 1;

    const defaultQ = qData || {
      question: '',
      options: ['', '', '', ''],
      answer: 0,
      explanation: ''
    };

    const card = document.createElement('div');
    card.className = 'question-builder-card';
    card.id = qUid;

    let optionsHtml = '';
    const letters = ['A', 'B', 'C', 'D'];
    letters.forEach((let, i) => {
      const val = defaultQ.options[i] || '';
      const isChecked = defaultQ.answer === i ? 'checked' : '';
      optionsHtml += `
        <div class="question-option-row">
          <input type="radio" name="correct_for_${qUid}" value="${i}" class="question-option-radio eval-opt-correct" ${isChecked} title="Marcar como respuesta correcta">
          <strong style="font-size: 0.8rem; color: #475569; width: 18px;">${let})</strong>
          <input type="text" class="form-input eval-opt-text" style="padding: 0.35rem 0.6rem; font-size: 0.82rem;" placeholder="Escriba la opción ${let}..." value="${val}">
        </div>
      `;
    });

    card.innerHTML = `
      <div class="question-builder-header">
        <strong style="color: #1e293b; font-size: 0.88rem;">Pregunta <span class="q-index-num">${qCount}</span>:</strong>
        <button type="button" class="btn btn-outline" style="color: #ef4444; border-color: #fca5a5; font-size: 0.72rem; padding: 0.2rem 0.5rem;" onclick="App.removeQuestionFromEditor('${qUid}')">
          🗑️ Eliminar
        </button>
      </div>

      <div style="margin-bottom: 0.65rem;">
        <label style="font-size: 0.75rem; color: #475569; font-weight: 600;">Enunciado de la Pregunta:</label>
        <textarea class="form-input eval-q-text" rows="2" style="font-size: 0.82rem; padding: 0.4rem 0.6rem;" placeholder="Escriba aquí la pregunta del cuestionario...">${defaultQ.question}</textarea>
      </div>

      <div style="margin-bottom: 0.65rem;">
        <label style="font-size: 0.75rem; color: #475569; font-weight: 600; display: block; margin-bottom: 0.25rem;">Alternativas (Seleccione el círculo de la opción correcta):</label>
        ${optionsHtml}
      </div>

      <div>
        <label style="font-size: 0.75rem; color: #475569; font-weight: 600;">Explicación / Retroalimentación al Estudiante:</label>
        <input type="text" class="form-input eval-q-exp" style="padding: 0.35rem 0.6rem; font-size: 0.8rem;" placeholder="Justificación científica de la respuesta correcta..." value="${defaultQ.explanation || ''}">
      </div>
    `;

    container.appendChild(card);
    this.updateQuestionNumbers();
  },

  removeQuestionFromEditor(qUid) {
    const card = document.getElementById(qUid);
    if (card) card.remove();
    this.updateQuestionNumbers();
  },

  updateQuestionNumbers() {
    const container = document.getElementById('editorQuestionsList');
    if (!container) return;

    const cards = container.querySelectorAll('.question-builder-card');
    cards.forEach((c, index) => {
      const numEl = c.querySelector('.q-index-num');
      if (numEl) numEl.innerText = index + 1;
    });

    const countEl = document.getElementById('editorQuestionsCount');
    if (countEl) countEl.innerText = cards.length;
  },

  saveEvaluation(isPublishing = false) {
    const idInput = document.getElementById('editorEvalId');
    const titleInput = document.getElementById('editorEvalTitle');
    const typeSelect = document.getElementById('editorEvalType');
    const topicSelect = document.getElementById('editorEvalTopic');

    const title = titleInput ? titleInput.value.trim() : '';
    const evalType = typeSelect ? typeSelect.value : 'lab2d';
    const topic = topicSelect ? topicSelect.value : 'General';

    if (!title) {
      this.showDialog('Por favor ingrese un título descriptivo para la evaluación.', 'Falta Título', '⚠️');
      if (titleInput) titleInput.focus();
      return;
    }

    // Salones seleccionados
    const checkedSalones = Array.from(document.querySelectorAll('.salon-target-check:checked')).map(cb => cb.value);
    if (checkedSalones.length === 0) {
      this.showDialog('Debe seleccionar al menos un salón de clases al cual asignar esta evaluación.', 'Seleccionar Salón', '⚠️');
      return;
    }

    // Herramientas e instrumentos autorizados
    let allowedInstruments = null;
    let allowedReagents = null;
    if (evalType === 'lab2d') {
      const toolChecks = Array.from(document.querySelectorAll('.exam-tool-check:checked')).map(cb => cb.value);
      if (toolChecks.length === 0) {
        this.showDialog('Por favor seleccione al menos una herramienta para el examen práctico. Las no seleccionadas desaparecerán de la mesa.', 'Herramientas Requeridas', '⚠️');
        return;
      }
      allowedInstruments = toolChecks;
      allowedReagents = Array.from(document.querySelectorAll('.exam-reagent-check:checked')).map(cb => cb.value);
    }

    // Leer preguntas si existen
    const qCards = document.querySelectorAll('.question-builder-card');
    const questions = [];
    for (let i = 0; i < qCards.length; i++) {
      const card = qCards[i];
      const qText = card.querySelector('.eval-q-text')?.value.trim();
      const optInputs = card.querySelectorAll('.eval-opt-text');
      const correctRadio = card.querySelector('.eval-opt-correct:checked');
      const expText = card.querySelector('.eval-q-exp')?.value.trim();

      const options = [];
      let hasAnyText = !!qText;
      for (let j = 0; j < optInputs.length; j++) {
        const optVal = optInputs[j].value.trim();
        if (optVal) hasAnyText = true;
        options.push(optVal);
      }

      // Si es examen práctico y la tarjeta inicial quedó totalmente en blanco sin editar, se omite
      if (evalType !== 'theory' && !hasAnyText) {
        continue;
      }

      if (!qText) {
        this.showDialog(`Por favor complete el enunciado de la Pregunta ${i + 1}.`, 'Pregunta Incompleta', '⚠️');
        return;
      }

      for (let j = 0; j < options.length; j++) {
        if (!options[j]) {
          this.showDialog(`Por favor complete la Opción ${String.fromCharCode(65 + j)} de la Pregunta ${i + 1}.`, 'Opción Incompleta', '⚠️');
          return;
        }
      }

      const answer = correctRadio ? parseInt(correctRadio.value) : 0;
      questions.push({
        question: qText,
        options: options,
        answer: answer,
        explanation: expText || 'Respuesta verificada según los fundamentos científicos del curso.'
      });
    }

    if (evalType === 'theory' && questions.length === 0) {
      this.showDialog('Un cuestionario teórico debe contener al menos una pregunta completa.', 'Sin Preguntas', '⚠️');
      return;
    }

    const salonNames = checkedSalones.map(s => this.getClassroomName(s)).join(', ');
    const existingId = idInput ? idInput.value : '';
    const descInput = document.getElementById('editorEvalDescription');
    const description = (descInput ? descInput.value.trim() : '') || this.getDefaultProblemDescription(topic);

    const allowAiCheck = document.getElementById('editorExamAllowAiAssistant');
    const allowAiAssistant = allowAiCheck ? allowAiCheck.checked : true;

    if (existingId) {
      const existing = this.evaluations.find(e => e.id === existingId);
      if (existing) {
        if (existing.status === 'published') {
          this.attemptEditPublishedEvaluation(existingId);
          return;
        }
        existing.title = title;
        existing.evalType = evalType;
        existing.topic = topic;
        existing.description = description;
        existing.targetClassrooms = checkedSalones;
        existing.allowedInstruments = allowedInstruments;
        existing.allowedReagents = allowedReagents;
        existing.allowAiAssistant = allowAiAssistant;
        existing.questions = questions;
        if (isPublishing) {
          existing.status = 'published';
          existing.publishedAt = new Date().toLocaleString();
        }
      }
    } else {
      const newEval = {
        id: 'eval-' + Date.now(),
        title: title,
        evalType: evalType,
        topic: topic,
        description: description,
        targetClassrooms: checkedSalones,
        allowedInstruments: allowedInstruments,
        allowedReagents: allowedReagents,
        allowAiAssistant: allowAiAssistant,
        status: isPublishing ? 'published' : 'draft',
        createdAt: new Date().toLocaleString(),
        publishedAt: isPublishing ? new Date().toLocaleString() : null,
        questions: questions,
        submissions: []
      };
      this.evaluations.unshift(newEval);
    }

    this.closeEvaluationEditor();
    
    // Persistir evaluación creada/modificada
    const targetItem = existingId ? this.evaluations.find(e => e.id === existingId) : this.evaluations[0];
    this.saveEvaluationsLocally();
    if (targetItem) {
      this.syncEvaluationToDb(targetItem);
    }

    this.renderEvaluations(this.evalFilter);
    this.populateQuizSelector();

    const modeLabel = evalType === 'lab2d' ? 'Examen Práctico en Mesa 2D' : (evalType === 'molecular3d' ? 'Examen Práctico Molecular 3D' : 'Cuestionario Teórico');

    if (isPublishing) {
      this.showDialog(
        `¡${modeLabel} enviado con éxito!\n\nAsignado a: ${salonNames}.\nModalidad: ${modeLabel}.\n${allowedInstruments ? `Herramientas en estante: ${allowedInstruments.length} autorizadas.\n` : ''}\n🔒 Estado: ENVIADO A SALÓN (PROTEGIDO).\nLos estudiantes del salón ya pueden iniciar la práctica y sus resultados se registrarán automáticamente.`,
        'Evaluación Enviada a Salón',
        '🚀'
      );
    } else {
      this.showDialog(
        `Evaluación "${title}" guardada como BORRADOR.\n\nAsignado a: ${salonNames}.\nModalidad: ${modeLabel}.\n\n📝 Podrá seguir modificando las herramientas y configuración antes de publicarla.`,
        'Borrador Guardado',
        '💾'
      );
    }
  },

  confirmPublishEvaluation(evalId) {
    const item = this.evaluations.find(e => e.id === evalId);
    if (!item) return;

    item.status = 'published';
    item.publishedAt = new Date().toLocaleString();

    this.saveEvaluationsLocally();
    this.syncEvaluationToDb(item);

    this.renderEvaluations(this.evalFilter);
    this.populateQuizSelector();

    const salonNames = item.targetClassrooms.map(c => this.getClassroomName(c)).join(', ');
    this.showDialog(
      `¡La evaluación "${item.title}" ha sido ENVIADA al salón!\n\nSalones asignados: ${salonNames}.\n\n🔒 Estado: PROTEGIDO.\nA partir de este momento los alumnos pueden verla y resolverla en su módulo de evaluación, y ha quedado bloqueada contra modificaciones.`,
      'Evaluación Enviada a Salón',
      '🚀'
    );
  },

  deleteEvaluation(evalId) {
    const item = this.evaluations.find(e => e.id === evalId);
    if (!item) return;

    if (item.status === 'published') {
      this.showDialog('No es posible eliminar una evaluación que ya fue enviada a los salones y se encuentra en curso.', 'Acción no permitida', '⚠️');
      return;
    }

    this.evaluations = this.evaluations.filter(e => e.id !== evalId);
    this.saveEvaluationsLocally();
    this.deleteEvaluationFromDb(evalId);

    this.renderEvaluations(this.evalFilter);
    this.populateQuizSelector();
    this.showDialog(`El borrador "${item.title}" fue eliminado exitosamente.`, 'Borrador Eliminado', '🗑️');
  },

  openEvaluationViewer(evalId) {
    const item = this.evaluations.find(e => e.id === evalId);
    if (!item) return;

    const modal = document.getElementById('modalEvaluationViewer');
    const titleEl = document.getElementById('viewerModalTitle');
    const subEl = document.getElementById('viewerModalSubtitle');
    const bodyEl = document.getElementById('viewerModalBody');

    if (!modal) return;

    titleEl.innerText = item.title;
    const salonNames = item.targetClassrooms.map(c => this.getClassroomName(c)).join(', ');
    const typeLabel = item.evalType === 'lab2d' ? '⚗️ Examen Práctico 2D' : (item.evalType === 'molecular3d' ? '🌐 Examen Molecular 3D' : '📝 Cuestionario Teórico');
    subEl.innerText = `Modalidad: ${typeLabel} • Tema: ${item.topic} • Salones: ${salonNames} • Publicado: ${item.publishedAt || item.createdAt}`;

    let html = '';

    html += `
      <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 0.85rem 1.15rem; margin-bottom: 1rem;">
        <strong style="color: #1e3a8a; font-size: 0.88rem; display: block; margin-bottom: 0.35rem;">🎯 Problema o Reto a Resolver en el Laboratorio (Guía Asignada):</strong>
        <p style="margin: 0; font-size: 0.82rem; color: #1e40af; line-height: 1.45;">${item.description || this.getDefaultProblemDescription(item.topic)}</p>
      </div>
    `;

    if (item.evalType === 'lab2d') {
      const allowedNames = (item.allowedInstruments || Object.keys(ChemEngine.instruments)).map(id => {
        const inst = ChemEngine.instruments[id];
        return inst ? `<span class="salon-chip" style="background: #f0fdf4; color: #166534; border: 1px solid #86efac; font-weight: 700;">${inst.icon} ${inst.name}</span>` : id;
      }).join(' ');

      const allowedReag = (item.allowedReagents || Object.keys(ChemEngine.reagents)).map(id => {
        const r = ChemEngine.reagents[id];
        return r ? `<span class="salon-chip" style="background: #f0f9ff; color: #0369a1; border: 1px solid #7dd3fc; font-weight: 700;">${r.sga.icon} ${r.formula}</span>` : id;
      }).join(' ');

      html += `
        <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 1.15rem; margin-bottom: 1rem;">
          <h4 style="margin: 0 0 0.5rem 0; font-size: 0.95rem; color: #1e293b;">🔬 Herramientas e Instrumentos Autorizados en Mesa:</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.85rem;">
            ${allowedNames}
          </div>
          <h4 style="margin: 0 0 0.5rem 0; font-size: 0.95rem; color: #1e293b;">🧪 Reactivos Químicos Disponibles:</h4>
          <div style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
            ${allowedReag}
          </div>
          <div style="margin-top: 0.85rem; font-size: 0.78rem; color: #15803d; background: #dcfce7; padding: 0.4rem 0.75rem; border-radius: 6px;">
            ℹ️ Los instrumentos no seleccionados desaparecen del estante del alumno para que resuelva la práctica exclusivamente con el instrumental designado.
          </div>
        </div>
      `;
    }

    if (item.questions && item.questions.length > 0) {
      const letters = ['A', 'B', 'C', 'D'];
      item.questions.forEach((q, index) => {
        let opts = '';
        q.options.forEach((opt, oIndex) => {
          const isCorrect = q.answer === oIndex;
          opts += `
            <div style="padding: 0.4rem 0.65rem; border-radius: 6px; margin-bottom: 0.3rem; font-size: 0.85rem; ${isCorrect ? 'background: #dcfce7; color: #15803d; font-weight: 700; border: 1px solid #86efac;' : 'background: #f8fafc; border: 1px solid #e2e8f0; color: #334155;'}">
              ${isCorrect ? '✅' : '⚪'} <strong>${letters[oIndex]})</strong> ${opt}
            </div>
          `;
        });

        html += `
          <div style="background: #ffffff; border: 1px solid #cbd5e1; border-radius: 10px; padding: 1rem; margin-bottom: 1rem;">
            <strong style="color: #0f172a; font-size: 0.92rem; display: block; margin-bottom: 0.5rem;">${index + 1}. ${q.question}</strong>
            <div>${opts}</div>
            <div style="margin-top: 0.5rem; font-size: 0.78rem; background: #f1f5f9; padding: 0.4rem 0.7rem; border-radius: 6px; color: #475569;">
              💡 <strong>Explicación:</strong> ${q.explanation}
            </div>
          </div>
        `;
      });
    }

    bodyEl.innerHTML = html;
    modal.style.display = 'flex';
  },

  closeEvaluationViewer() {
    const modal = document.getElementById('modalEvaluationViewer');
    if (modal) modal.style.display = 'none';
  },

  // ================= RESULTADOS Y ENTREGAS DE ALUMNOS (DOCENTE RF007) =================
  openEvaluationSubmissions(evalId) {
    const item = this.evaluations.find(e => e.id === evalId);
    if (!item) return;

    const modal = document.getElementById('modalEvaluationSubmissions');
    if (!modal) return;

    document.getElementById('submModalEvalTitle').innerText = item.title;
    const subs = item.submissions || [];
    document.getElementById('submCountDisplay').innerText = `${subs.length} alumnos`;
    document.getElementById('submClassroomsDisplay').innerText = item.targetClassrooms.map(c => this.getClassroomName(c)).join(', ');

    const probDescEl = document.getElementById('submProblemDescription');
    if (probDescEl) probDescEl.innerText = item.description || this.getDefaultProblemDescription(item.topic);

    const tbody = document.getElementById('submTableBody');
    tbody.innerHTML = '';

    if (subs.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; padding: 2.5rem 1rem; color: #64748b; font-style: italic;">
            🔬 Aún ningún estudiante ha enviado los resultados de este examen práctico.<br>
            <span style="font-size: 0.76rem; color: #94a3b8;">Los alumnos pueden ingresar desde su Salón a "Mesa de Laboratorio" para resolver la guía.</span>
          </td>
        </tr>
      `;
    } else {
      subs.forEach(s => {
        const tr = document.createElement('tr');
        const isApproved = s.score >= 11;
        tr.innerHTML = `
          <td style="padding: 0.65rem 0.85rem; font-weight: 700; color: #0f172a; font-size: 0.84rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <div style="width: 28px; height: 28px; border-radius: 50%; background: #e0f2fe; color: #0284c7; display: flex; align-items: center; justify-content: center; font-size: 0.72rem; font-weight: 800;">
                ${s.studentName.slice(0, 2).toUpperCase()}
              </div>
              <span>${s.studentName}</span>
            </div>
          </td>
          <td style="padding: 0.65rem 0.85rem; font-size: 0.82rem; color: #475569;">${s.classroomName || '4to A'}</td>
          <td style="padding: 0.65rem 0.85rem; font-size: 0.78rem; color: #64748b;">${s.date}</td>
          <td style="padding: 0.65rem 0.85rem; text-align: center; font-weight: 900; color: #0284c7; font-size: 1.05rem;">
            ${s.score} / 20
            ${s.volumeAddedMl ? `<div style="font-size: 0.70rem; color: #64748b; font-weight: 500;">Vol: ${s.volumeAddedMl} mL • pH: ${s.finalPh}</div>` : ''}
          </td>
          <td style="padding: 0.65rem 0.85rem; text-align: center;">
            <span class="status-pill ${isApproved ? 'status-approved' : 'status-failed'}" style="font-size: 0.72rem; padding: 0.2rem 0.55rem;">
              ${isApproved ? 'Aprobado (' + s.letterGrade + ')' : 'Desaprobado'}
            </span>
          </td>
          <td style="padding: 0.65rem 0.85rem; text-align: center;">
            <button type="button" class="btn btn-outline btn-sm" style="font-size: 0.74rem; padding: 0.25rem 0.6rem; color: #0284c7; border-color: #38bdf8; font-weight: 700;" onclick="App.viewSubmissionReportById('${item.id}', '${s.studentId}')">
              🔍 Ver Ficha RF007
            </button>
          </td>
        </tr>
      `;
        tbody.appendChild(tr);
      });
    }

    modal.style.display = 'flex';
  },

  closeSubmissionsModal() {
    const modal = document.getElementById('modalEvaluationSubmissions');
    if (modal) modal.style.display = 'none';
  },

  viewSubmissionReportById(evalId, studentId) {
    const item = this.evaluations.find(e => e.id === evalId);
    if (!item || !item.submissions) return;
    const sub = item.submissions.find(s => s.studentId === studentId);
    if (!sub) return;
    if (!sub.problemStatement && item.description) {
      sub.problemStatement = item.description;
    }
    if (!sub.topic && item.topic) {
      sub.topic = item.topic;
    }
    this.viewSubmissionReport(sub);
  },

  viewSubmissionReport(sub) {
    const modal = document.getElementById('modalReport');
    if (!modal) return;

    const topicEl = document.getElementById('reportPracticeTopic');
    if (topicEl) topicEl.innerText = sub.topic || 'Guía de Laboratorio';

    const probEl = document.getElementById('reportProblemStatement');
    if (probEl) probEl.innerText = sub.problemStatement || 'Problema práctico asignado por el docente.';

    const scoreEl = document.getElementById('reportScoreDisplay');
    if (scoreEl) scoreEl.innerText = `${sub.score} / 20`;

    const gradeEl = document.getElementById('reportLetterGrade');
    if (gradeEl) {
      gradeEl.innerText = `${sub.letterGrade} (${sub.score >= 14 ? 'Logro Destacado' : (sub.score >= 11 ? 'Aprobado' : 'Requiere Refuerzo')})`;
      gradeEl.style.color = sub.score >= 14 ? '#16a34a' : (sub.score >= 11 ? '#0284c7' : '#ea580c');
    }

    const infoEl = document.getElementById('reportStudentInfo');
    if (infoEl) {
      infoEl.innerHTML = `Estudiante: <strong>${sub.studentName}</strong> • Salón: <strong>${sub.classroomName || '4to A'}</strong> • Fecha: <strong>${sub.date}</strong>`;
    }

    const volEl = document.getElementById('reportExpVolume');
    if (volEl) volEl.innerText = sub.volumeAddedMl !== null && sub.volumeAddedMl !== undefined && sub.volumeAddedMl !== ''
      ? `${sub.volumeAddedMl} mL` : 'Sin medición registrada';

    const phEl = document.getElementById('reportExpPh');
    const phVal = parseFloat(sub.finalPh || '7.0');
    if (phEl) phEl.innerText = `${sub.finalPh || '7.00'} (${phVal >= 6.8 && phVal <= 7.2 ? 'Neutro' : (phVal > 7.2 ? 'Básico' : 'Ácido')})`;

    const tempEl = document.getElementById('reportExpTemp');
    if (tempEl) tempEl.innerText = `${sub.temperature || '25.0 °C'}`;

    const rxEl = document.getElementById('reportExpReaction');
    if (rxEl) rxEl.innerText = `${sub.reactionEquation || 'HCl + NaOH → NaCl + H₂O'}`;

    const verdictEl = document.getElementById('reportExpVerdict');
    if (verdictEl) {
      verdictEl.innerText = sub.verdict || (sub.score >= 11 ? '✅ Veredicto: El resultado experimental satisface plenamente las condiciones del problema planteado en la guía.' : '⚠️ Veredicto: El resultado experimental muestra desviaciones respecto al objetivo de la guía.');
      verdictEl.style.background = sub.score >= 11 ? '#f0fdf4' : '#fff7ed';
      verdictEl.style.borderColor = sub.score >= 11 ? '#bbf7d0' : '#fed7aa';
      verdictEl.style.color = sub.score >= 11 ? '#166534' : '#c2410c';
    }

    const tbody = document.getElementById('reportRubricBody');
    if (tbody) {
      tbody.innerHTML = '';
      (sub.rubricDetails || []).forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="padding: 0.6rem 0.85rem; font-size: 0.82rem;"><strong>${item.criteria}</strong></td>
          <td style="text-align: center; padding: 0.6rem 0.85rem;"><span class="badge-score" style="font-size: 0.82rem; font-weight: 800; background: #e0f2fe; color: #0369a1; padding: 0.2rem 0.55rem; border-radius: 6px;">${item.score} / ${item.maxScore}</span></td>
          <td style="font-size: 0.8rem; color: #334155; padding: 0.6rem 0.85rem;">${item.feedback}</td>
        `;
        tbody.appendChild(tr);
      });
    }

    modal.style.display = 'flex';
  },

  showEvaluationReportModal(rubric, submission = null) {
    if (submission) {
      this.viewSubmissionReport(submission);
      return;
    }
    const user = this.state.currentUser || { name: 'Juan Pérez', classroom: '4to Año "A"' };
    const accuracy = rubric.details.find(item => item.criteria.startsWith('4.'));
    const defaultSub = {
      studentName: user.name,
      classroomName: user.classroom || '4to A',
      topic: 'Guía de Laboratorio Práctico',
      problemStatement: 'Ejecución experimental y comprobación de parámetros físico-químicos en simulador.',
      score: rubric.vigesimalScore,
      letterGrade: rubric.letterGrade,
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
      volumeAddedMl: Number.isFinite(accuracy?.measuredVolumeMl) ? accuracy.measuredVolumeMl.toFixed(2) : null,
      finalPh: '7.00',
      temperature: '25.0 °C',
      reactionEquation: 'HCl + NaOH → NaCl + H₂O',
      verdict: `${rubric.vigesimalScore >= 11 ? '✅ Práctica aprobada.' : '⚠️ Requiere refuerzo procedimental.'} ${accuracy?.feedback || ''}`,
      rubricDetails: rubric.details
    };
    this.viewSubmissionReport(defaultSub);
  },

  closeReportModal() {
    const modal = document.getElementById('modalReport');
    if (modal) modal.style.display = 'none';
  },
});
