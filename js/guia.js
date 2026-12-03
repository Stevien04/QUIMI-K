/**
 * QUIMI-K · Libro guía digital.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= RF014 & RF015: LIBRO GUÍA DIGITAL Y ENCICLOPEDIA CIENTÍFICA =================
  selectedGuideCategory: 'all',

  guideSearchText: '',

  // ================= AGREGAR NUEVOS TEMAS AL LIBRO GUÍA DIGITAL (Y ENSEÑAR A QUIMI) =================
  customGuideLoaded: false,

  loadCustomGuideEntries() {
    if (this.customGuideLoaded) return;
    this.customGuideLoaded = true;
    try {
      const raw = localStorage.getItem('quimik_custom_guide_entries');
      if (raw) {
        const saved = JSON.parse(raw);
        if (Array.isArray(saved)) {
          saved.forEach(item => {
            if (item && item.id && !this.guideEntries.some(e => e.id === item.id)) {
              this.guideEntries.unshift(item);
            }
          });
        }
      }
    } catch (e) {
      console.warn('No se pudieron cargar temas personalizados del Libro Guía:', e);
    }
  },

  openAddGuideModal() {
    const modal = document.getElementById('modalAddGuideEntry');
    if (modal) modal.style.display = 'flex';
  },

  closeAddGuideModal() {
    const modal = document.getElementById('modalAddGuideEntry');
    if (modal) modal.style.display = 'none';
  },

  handleSaveNewGuideEntry(event) {
    if (event) event.preventDefault();
    const term = (document.getElementById('newGuideTerm')?.value || '').trim();
    const catKey = document.getElementById('newGuideCatKey')?.value || 'materia';
    const formula = (document.getElementById('newGuideFormula')?.value || '').trim();
    const desc = (document.getElementById('newGuideDesc')?.value || '').trim();
    const procedure = (document.getElementById('newGuideProcedure')?.value || '').trim();

    if (!term || !desc) return;

    const catLabels = {
      materia: 'Materia y Medición',
      atomo: 'Estructura Atómica y Tabla',
      enlaces: 'Enlaces y Nomenclatura',
      reacciones: 'Reacciones y Estequiometría',
      organica: 'Química Orgánica',
      laboratorio: 'Procedimientos de Laboratorio'
    };

    const newEntry = {
      id: 'g-custom-' + Date.now(),
      term,
      category: catLabels[catKey] || 'Materia y Medición',
      catKey,
      formula: formula || 'Concepto Teórico-Experimental',
      desc,
      procedure: procedure || 'Aplicable en las prácticas de laboratorio virtual QUIMI-K.',
      fullContent: `
        <h4>1. Explicación del Concepto (${term})</h4>
        <p>${desc}</p>
        <h4>2. Expresión / Fórmula Científica</h4>
        <p><code>${formula || 'N/A'}</code></p>
        <h4>3. Aplicación y Procedimiento de Laboratorio</h4>
        <p>${procedure}</p>
      `
    };

    this.guideEntries.unshift(newEntry);

    try {
      const raw = localStorage.getItem('quimik_custom_guide_entries');
      const arr = raw ? JSON.parse(raw) : [];
      arr.unshift(newEntry);
      localStorage.setItem('quimik_custom_guide_entries', JSON.stringify(arr));
    } catch (e) {
      console.warn('Error al guardar en localStorage:', e);
    }

    // Limpiar formulario y cerrar modal
    document.getElementById('newGuideTerm').value = '';
    document.getElementById('newGuideFormula').value = '';
    document.getElementById('newGuideDesc').value = '';
    document.getElementById('newGuideProcedure').value = '';
    this.closeAddGuideModal();

    this.renderGuideEntries();
    this.updateContextualAssistantUI();

    this.showDialog(
      `¡El tema "${term}" se agregó con éxito al Libro Guía Digital!\n\nAhora cuenta con ${this.guideEntries.length} capítulos disponibles y el Asistente Quimi ya puede responder cualquier consulta sobre "${term}".`,
      'Nuevo Tema Agregado al Libro Digital',
      '📖'
    );
  },

  // ================= RF014 & RF015: LIBRO GUÍA Y ENCICLOPEDIA CIENTÍFICA =================
  renderGuideEntries() {
    this.loadCustomGuideEntries();
    const container = document.getElementById('guideEntriesContainer');
    if (!container) return;

    const countAllEl = document.getElementById('guideCountAll');
    if (countAllEl) countAllEl.innerText = this.guideEntries.length;

    const q = (this.guideSearchText || '').toLowerCase().trim();
    const cat = this.selectedGuideCategory || 'all';

    const clearBtn = document.getElementById('guideSearchClearBtn');
    if (clearBtn) clearBtn.style.display = q ? 'block' : 'none';

    // Filtrar por categoría y por texto de búsqueda
    const filtered = this.guideEntries.filter(entry => {
      const matchesCategory = cat === 'all' || entry.catKey === cat;
      const matchesQuery = !q ||
        entry.term.toLowerCase().includes(q) ||
        entry.desc.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        (entry.formula && entry.formula.toLowerCase().includes(q)) ||
        (entry.procedure && entry.procedure.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });

    const resultsCountEl = document.getElementById('guideResultsCount');
    if (resultsCountEl) resultsCountEl.innerText = filtered.length;

    container.innerHTML = '';

    if (filtered.length === 0) {
      container.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; color: #64748b; padding: 3rem 1rem; background: #ffffff; border: 1px dashed #cbd5e1; border-radius: 12px;">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">📖</div>
          <h4 style="color: #334155; margin-bottom: 0.25rem;">No se encontraron temas en el Libro Guía</h4>
          <p style="font-size: 0.85rem; margin-bottom: 1rem;">No hay coincidencias para "${this.guideSearchText}" en la categoría seleccionada.</p>
          <button class="btn btn-secondary" onclick="App.clearGuideSearch()">Ver Todos los Temas</button>
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'guide-entry-card';

      const formulaHtml = item.formula ? `<div class="guide-formula-tag">📐 ${item.formula}</div>` : '';
      const procedureHtml = item.procedure ? `
        <div class="guide-procedure-box">
          <strong>🔬 Procedimiento de Lab:</strong> ${item.procedure}
        </div>
      ` : '';

      card.innerHTML = `
        <div>
          <span class="category-pill">${item.category}</span>
          <div class="guide-entry-title" style="margin-top: 0.35rem;">${item.term}</div>
          ${formulaHtml}
          <p style="font-size: 0.82rem; color: #475569; line-height: 1.45; margin-top: 0.35rem;">${item.desc}</p>
          ${procedureHtml}
        </div>
        <div class="guide-card-footer">
          <span style="font-size: 0.72rem; color: #94a3b8;">QUIMI-K Guía Digital</span>
          <button class="guide-read-btn" onclick="App.openGuideModal('${item.id}')">
            📖 Leer Capítulo Completo →
          </button>
        </div>
      `;
      container.appendChild(card);
    });
  },

  filterGuideEntries(val) {
    this.guideSearchText = val;
    this.renderGuideEntries();
  },

  filterGuideCategory(catKey) {
    this.selectedGuideCategory = catKey;
    document.querySelectorAll('.guide-cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === catKey);
    });
    this.renderGuideEntries();
  },

  clearGuideSearch() {
    this.guideSearchText = '';
    const input = document.getElementById('guideSearchInput');
    if (input) input.value = '';
    this.selectedGuideCategory = 'all';
    document.querySelectorAll('.guide-cat-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-cat') === 'all');
    });
    this.renderGuideEntries();
  },

  openGuideModal(id) {
    const item = this.guideEntries.find(e => e.id === id);
    if (!item) return;

    const modal = document.getElementById('modalGuideChapter');
    const titleEl = document.getElementById('guideModalTitle');
    const catEl = document.getElementById('guideModalCategory');
    const bodyEl = document.getElementById('guideModalBody');

    if (!modal) return;

    titleEl.innerText = item.term;
    catEl.innerText = item.category;

    const formulaBanner = item.formula ? `
      <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 0.75rem 1rem; margin-bottom: 1rem; font-family: monospace; font-size: 0.95rem; font-weight: 700; color: #065f46;">
        📐 Fórmula Clave: ${item.formula}
      </div>
    ` : '';

    const procedureBanner = item.procedure ? `
      <div style="background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 8px; padding: 0.75rem 1rem; margin-bottom: 1.25rem; font-size: 0.85rem; color: #0369a1; line-height: 1.45;">
        <strong>🔬 Procedimiento Experimental Recomendado:</strong><br>
        ${item.procedure}
      </div>
    ` : '';

    bodyEl.innerHTML = `
      ${formulaBanner}
      <div style="margin-bottom: 1rem; font-size: 0.92rem; color: #1e293b; line-height: 1.5;">
        <strong>Resumen Conceptual:</strong> ${item.desc}
      </div>
      ${procedureBanner}
      <div style="border-top: 1px solid #e2e8f0; padding-top: 1rem;">
        ${item.fullContent || '<p>Contenido detallado disponible en la biblioteca digital del colegio.</p>'}
      </div>
    `;

    modal.style.display = 'flex';
  },

  closeGuideModal() {
    const modal = document.getElementById('modalGuideChapter');
    if (modal) modal.style.display = 'none';
  },
});
