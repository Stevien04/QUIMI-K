/**
 * QUIMI-K · Salones, alumnos, asignación de prácticas y actas CSV.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= GESTIÓN DE SALONES SEPARADOS (PANEL DOCENTE - RULETA HORIZONTAL) =================
  renderClassroomsOverview() {
    const container = document.getElementById('classroomsCardsContainer');
    if (!container) return;

    container.innerHTML = '';

    // Renderizar tarjetas de cada salón
    this.classrooms.forEach(c => {
      const totalStudents = c.students.length;
      const passedCount = c.students.filter(s => s.score >= 14).length;
      const passRate = totalStudents > 0 ? Math.round((passedCount / totalStudents) * 100) : 100;
      const avgScore = totalStudents > 0 ? (c.students.reduce((acc, s) => acc + s.score, 0) / totalStudents).toFixed(1) : 0;

      const card = document.createElement('div');
      card.className = 'classroom-card';
      card.innerHTML = `
        <div>
          <div class="classroom-card-top">
            <div class="classroom-icon-box">🏫</div>
            <div>
              <div class="classroom-card-title">${c.name}</div>
              <div class="classroom-card-sub">${c.level}</div>
            </div>
          </div>

          <div class="classroom-info-list" style="margin-bottom: 0.9rem;">
            <div class="classroom-info-item">
              <span>🧪 Práctica Activa:</span>
              <strong style="text-align: right; max-width: 190px;">${c.assignedPractice}</strong>
            </div>
          </div>

          <div class="classroom-mini-kpis">
            <div class="classroom-mini-kpi">
              <div class="classroom-mini-kpi-lbl">Alumnos</div>
              <div class="classroom-mini-kpi-val">${totalStudents}</div>
            </div>
            <div class="classroom-mini-kpi">
              <div class="classroom-mini-kpi-lbl">Promedio</div>
              <div class="classroom-mini-kpi-val" style="color: #2563eb;">${avgScore} / 20</div>
            </div>
          </div>

          <div class="classroom-progress-wrap">
            <div class="classroom-progress-header">
              <span>Tasa de Aprobación</span>
              <span style="color: #059669;">${passRate}%</span>
            </div>
            <div class="classroom-progress-track">
              <div class="classroom-progress-fill" style="width: ${passRate}%;"></div>
            </div>
          </div>
        </div>

        <button class="btn classroom-enter-btn" onclick="App.enterClassroom('${c.id}')">
          Ingresar al Salón →
        </button>
      `;
      container.appendChild(card);
    });

    // TARJETA ACCIONABLE RULETA: "+ CREAR SALÓN"
    const createCard = document.createElement('div');
    createCard.className = 'classroom-card classroom-card-create';
    createCard.onclick = () => this.openCreateClassroomModal();
    createCard.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 1.5rem 0.5rem; text-align: center;">
        <div style="width: 68px; height: 68px; border-radius: 50%; background: #dcfce7; border: 2px dashed #16a34a; display: flex; align-items: center; justify-content: center; font-size: 2.2rem; margin-bottom: 1.25rem;">
          ➕
        </div>
        <h3 style="font-size: 1.25rem; font-weight: 800; color: #0f172a; margin: 0 0 0.5rem 0;">Crear Salón</h3>
        <p style="font-size: 0.82rem; color: #64748b; margin: 0 0 1.5rem 0; line-height: 1.45; max-width: 230px;">
          Añade una nueva aula institucional al colegio y asígnale su práctica de laboratorio.
        </p>
        <button class="btn btn-success" style="font-size: 0.88rem; padding: 0.6rem 1.25rem; pointer-events: none;">
          ➕ Crear Salón
        </button>
      </div>
    `;
    container.appendChild(createCard);

    // Actualizar contador del carrusel y KPIs globales del docente
    const counterEl = document.getElementById('classroomsCarouselCounter');
    if (counterEl) {
      counterEl.innerText = `${this.classrooms.length} Salón${this.classrooms.length === 1 ? '' : 'es'} Registrado${this.classrooms.length === 1 ? '' : 's'}`;
    }

    const totalStudentsAll = this.classrooms.reduce((sum, c) => sum + c.students.length, 0);
    const totalScoreSum = this.classrooms.reduce((sum, c) => sum + c.students.reduce((s2, st) => s2 + (Number(st.score) || 0), 0), 0);
    const globalAvg = totalStudentsAll > 0 ? (totalScoreSum / totalStudentsAll).toFixed(1) : '0.0';

    const elGlobalSalones = document.getElementById('teacherGlobalSalonesCount');
    const elGlobalStudents = document.getElementById('teacherGlobalStudentsCount');
    const elGlobalAvg = document.getElementById('teacherGlobalAvgScore');
    const elGlobalEvals = document.getElementById('teacherGlobalEvalsCount');
    if (elGlobalSalones) elGlobalSalones.innerText = this.classrooms.length;
    if (elGlobalStudents) elGlobalStudents.innerText = totalStudentsAll;
    if (elGlobalAvg) elGlobalAvg.innerText = globalAvg;
    if (elGlobalEvals) elGlobalEvals.innerText = (this.evaluations || []).length;
  },

  scrollClassroomsCarousel(direction) {
    const container = document.getElementById('classroomsCardsContainer');
    if (!container) return;
    const scrollAmount = 360 * direction;
    container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  },

  // ================= VISTA DE SALÓN PARA EL ESTUDIANTE =================
  selectedStudentSalonId: null,

  selectStudentSalon(salonId) {
    this.selectedStudentSalonId = salonId;
    this.renderStudentSalonView();
  },

  renderStudentSalonView() {
    const container = document.getElementById('studentSalonContainer');
    if (!container) return;

    const user = this.state.currentUser;
    if (!user) {
      container.innerHTML = `
        <div class="access-denied-card" style="margin: 2rem auto; max-width: 600px;">
          <div class="access-icon">🔒</div>
          <h3>Inicie Sesión para Acceder a su Salón</h3>
          <p>Debe autenticarse con sus credenciales institucionales para verificar los salones a los que tiene permiso de ingresar.</p>
        </div>
      `;
      return;
    }

    // Buscar TODOS los salones a los que el estudiante tiene permiso de ingresar
    const mySalons = this.classrooms.filter(c => {
      if (c.id === user.classroomId || c.name === user.classroom) return true;
      if (c.students && c.students.some(s => s.id === user.id || s.name.replace(' (Tú)', '').trim() === user.name.trim())) return true;
      return false;
    });

    // Actualizar indicador en la barra lateral
    const navStudentSalonHint = document.getElementById('navStudentSalonHint');
    if (navStudentSalonHint) {
      if (mySalons.length === 0) {
        navStudentSalonHint.innerText = 'Sin Salón';
      } else if (mySalons.length === 1) {
        navStudentSalonHint.innerText = mySalons[0].name;
      } else {
        navStudentSalonHint.innerText = `${mySalons.length} Salones Asignados`;
      }
    }

    if (mySalons.length === 0) {
      container.innerHTML = `
        <div style="background: #ffffff; border-radius: 14px; border: 1px solid #e2e8f0; padding: 2.5rem 2rem; text-align: center; max-width: 650px; margin: 2rem auto; box-shadow: var(--shadow-sm);">
          <div style="font-size: 3rem; margin-bottom: 1rem;">🏫</div>
          <h2 style="font-size: 1.4rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">Sin Salón Asignado Actualmente</h2>
          <p style="color: #64748b; font-size: 0.9rem; line-height: 1.5; margin-bottom: 1.5rem;">
            Hola <strong>${user.name}</strong>, tu cuenta institucional aún no ha sido agregada a ningún salón de clases activo en la plataforma.
          </p>
          <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 1rem; color: #1e40af; font-size: 0.85rem; margin-bottom: 1.5rem;">
            💡 Tu docente (<strong>Prof. Midori Judith Castillo Peralta</strong>) puede agregarte desde su Panel de Salones usando el buscador y cuadro de selección de alumnos.
          </div>
          <button class="btn btn-primary" onclick="App.goToSimulatorFromSalon()">
            🔬 Ir a Experimentación en Mesa de Laboratorio
          </button>
        </div>
      `;
      return;
    }

    // Determinar el salón activo seleccionado
    if (!this.selectedStudentSalonId || !mySalons.some(s => s.id === this.selectedStudentSalonId)) {
      this.selectedStudentSalonId = mySalons[0].id;
    }

    const salon = mySalons.find(s => s.id === this.selectedStudentSalonId) || mySalons[0];

    // Datos del alumno en este salón específico
    const classmates = salon.students || [];
    const studentData = classmates.find(s => s.id === user.id || s.name.replace(' (Tú)', '').trim() === user.name.trim()) || user;
    const practiceName = salon.assignedPractice || user.practice || 'Síntesis de NaCl (Enlace Iónico)';

    // Recopilar todas las notas que componen el desempeño del alumno para sumarlas
    const notesList = [];
    const seenTitles = new Set();

    if (Array.isArray(user.notesHistory) && user.notesHistory.length > 0) {
      user.notesHistory.forEach(n => {
        if (n && typeof n.score === 'number') {
          const t = n.test || 'Evaluación de Laboratorio';
          if (!seenTitles.has(t)) {
            seenTitles.add(t);
            notesList.push({
              title: t,
              score: n.score,
              date: n.date || 'Reciente',
              letterGrade: n.letterGrade || (n.score >= 18 ? 'AD' : (n.score >= 14 ? 'A' : (n.score >= 11 ? 'B' : 'C')))
            });
          }
        }
      });
    }

    if (Array.isArray(this.evaluations)) {
      this.evaluations.forEach(ev => {
        const sub = (ev.submissions || []).find(s => s.studentId === user.id);
        if (sub && typeof sub.score === 'number') {
          const t = ev.title || 'Práctica Asignada';
          if (!seenTitles.has(t)) {
            seenTitles.add(t);
            notesList.push({
              title: t,
              score: sub.score,
              date: sub.date || 'Reciente',
              letterGrade: sub.letterGrade || (sub.score >= 18 ? 'AD' : (sub.score >= 14 ? 'A' : (sub.score >= 11 ? 'B' : 'C')))
            });
          }
        }
      });
    }

    if (notesList.length === 0) {
      notesList.push({
        title: user.practice || 'Control 1: Enlaces Iónicos y Titulación',
        score: typeof user.score === 'number' ? user.score : 19,
        date: user.date || '28/10/2026',
        letterGrade: 'AD'
      });
    }

    const totalScoreSum = notesList.reduce((acc, curr) => acc + curr.score, 0);
    const maxScorePossible = notesList.length * 20;
    const averageScore = (totalScoreSum / notesList.length).toFixed(1);
    const averageNumber = parseFloat(averageScore);
    const statusVal = averageNumber >= 11 ? 'Aprobado' : 'Requiere Refuerzo';
    const overallGrade = averageNumber >= 18 ? 'AD (Logro Destacado)' : (averageNumber >= 14 ? 'A (Logro Esperado)' : (averageNumber >= 11 ? 'B (En Proceso)' : 'C (En Inicio)'));

    // Renderizar selector de salones si el estudiante tiene 2 o más salones
    let multiSalonSelectorHtml = '';
    if (mySalons.length > 1) {
      multiSalonSelectorHtml = `
        <div class="responsive-row" style="background: #ffffff; border-radius: 12px; border: 1px solid #cbd5e1; padding: 0.85rem 1.25rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem; box-shadow: var(--shadow-sm); width: 100%; box-sizing: border-box;">
          <div style="display: flex; align-items: center; gap: 0.65rem;">
            <div style="width: 38px; height: 38px; border-radius: 10px; background: #e0f2fe; display: flex; align-items: center; justify-content: center; font-size: 1.3rem;">🏫</div>
            <div>
              <strong style="font-size: 0.95rem; color: #0f172a; display: block;">Mis Salones de Clase Autorizados</strong>
              <span style="font-size: 0.78rem; color: #64748b;">Tienes permiso de ingreso en <strong>${mySalons.length} salones</strong> activos. Haz clic en un salón para cambiar de aula:</span>
            </div>
          </div>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            ${mySalons.map(s => {
              const isCurrent = s.id === salon.id;
              return `
                <button class="btn ${isCurrent ? 'btn-primary' : 'btn-outline'}" 
                        style="font-size: 0.84rem; padding: 0.45rem 0.95rem; display: flex; align-items: center; gap: 0.4rem; font-weight: 700; cursor: pointer; ${isCurrent ? 'box-shadow: 0 2px 8px rgba(37,99,235,0.3); border-color: #2563eb;' : ''}" 
                        onclick="App.selectStudentSalon('${s.id}')">
                  <span>🏫 ${s.name}</span>
                  <span style="font-size: 0.72rem; opacity: 0.85; background: ${isCurrent ? 'rgba(255,255,255,0.25)' : '#e2e8f0'}; padding: 0.1rem 0.45rem; border-radius: 999px;">
                    ${s.students ? s.students.length : 0} alumnos
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 1.25rem; width: 100%;">
        
        <!-- SELECTOR DE SALONES MÚLTIPLES (SI TIENE 2 O MÁS) -->
        ${multiSalonSelectorHtml}

        <!-- BANNER DE BIENVENIDA AL SALÓN ACTIVO -->
        <div class="section-banner responsive-row" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; background: linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%); border-color: #bfdbfe; width: 100%; box-sizing: border-box;">
          <div>
            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.25rem;">
              <span class="badge-role badge-role-student" style="font-size: 0.72rem; padding: 0.2rem 0.6rem; background: #dcfce7; color: #166534; border: 1px solid #86efac; font-weight: 700;">
                ✓ Acceso Autorizado al Salón
              </span>
              <span style="font-size: 0.78rem; color: #64748b;">I.E. Alexander Fleming • Tacna</span>
            </div>
            <h2 style="font-size: 1.35rem; font-weight: 800; color: #0f172a; margin: 0;">
              Bienvenido a tu Salón: <span style="color: #2563eb;">${salon.name}</span>
            </h2>
            <p style="font-size: 0.85rem; color: #475569; margin: 0.35rem 0 0 0;">
              Estudiante: <strong>${user.name}</strong> • Tutor a cargo: <strong>${salon.tutor || 'Prof. Midori Judith Castillo Peralta'}</strong>
            </p>
          </div>

          <button class="btn btn-primary" style="font-weight: 700; padding: 0.75rem 1.4rem; font-size: 0.92rem; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25); display: flex; align-items: center; gap: 0.5rem;" onclick="App.goToSimulatorFromSalon('${practiceName}')">
            <span>🔬 Ingresar a Mesa de Laboratorio</span>
            <span>→</span>
          </button>
        </div>

        <!-- GRID PRINCIPAL DEL SALÓN -->
        <div class="responsive-grid" style="display: grid; grid-template-columns: 1.35fr 1fr; gap: 1.25rem; align-items: start; width: 100%;">
          
          <!-- TARJETA DETALLES DEL SALÓN Y PRÁCTICA -->
          <div style="display: flex; flex-direction: column; gap: 1.25rem;">
            
            <!-- TARJETA DEL SALÓN -->
            <div style="background: #ffffff; border-radius: 14px; border: 1px solid #e2e8f0; padding: 1.5rem; box-shadow: var(--shadow-sm);">
              <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1.25rem;">
                <div style="display: flex; align-items: center; gap: 0.85rem;">
                  <div style="width: 52px; height: 52px; border-radius: 12px; background: #e0f2fe; color: #0284c7; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; box-shadow: 0 2px 6px rgba(2, 132, 199, 0.15);">
                    🏫
                  </div>
                  <div>
                    <h3 style="font-size: 1.25rem; font-weight: 800; color: #0f172a; margin: 0;">${salon.name}</h3>
                    <span style="font-size: 0.8rem; color: #64748b;">${salon.level}</span>
                  </div>
                </div>
                <span class="badge-role badge-role-student" style="font-size: 0.75rem;">
                  ${classmates.length} Alumnos en tu aula
                </span>
              </div>

              <!-- PRÁCTICA ASIGNADA POR LA PROFESORA -->
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 1.15rem; margin-bottom: 1.25rem;">
                <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 0.35rem;">
                  <div style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: #64748b; letter-spacing: 0.5px;">
                    🧪 Práctica de Laboratorio Asignada por la Docente
                  </div>
                  <button type="button" class="btn btn-outline" style="font-size: 0.72rem; padding: 0.25rem 0.65rem; background: #e0f2fe; color: #0369a1; border-color: #7dd3fc; font-weight: 700;" onclick="App.openFullProcedureModal(${practiceName.includes('Agua') || practiceName.includes('H₂O') ? 1 : (practiceName.includes('Neutralización') || practiceName.includes('HCl') ? 2 : 0)})">
                    📋 Ver Procedimiento Detallado Paso a Paso
                  </button>
                </div>
                <div style="font-size: 1.05rem; font-weight: 800; color: #0f172a; margin-bottom: 0.5rem;">
                  ${practiceName}
                </div>
                <p style="font-size: 0.82rem; color: #475569; margin: 0; line-height: 1.45;">
                  Esta es la práctica obligatoria programada para tu aula. Puedes consultar el <strong>Procedimiento Detallado Paso a Paso</strong> o ingresar a la <strong>Mesa de Laboratorio</strong> para experimentar en la cámara molecular.
                </p>
              </div>

              <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
                <button class="btn btn-primary" style="flex: 1; justify-content: center;" onclick="App.goToSimulatorFromSalon('${practiceName}')">
                  🔬 Ir a Mesa de Laboratorio
                </button>
                <button class="btn btn-outline" style="justify-content: center; border-color: #0284c7; color: #0284c7; font-weight: 700;" onclick="App.openFullProcedureModal(${practiceName.includes('Agua') || practiceName.includes('H₂O') ? 1 : (practiceName.includes('Neutralización') || practiceName.includes('HCl') ? 2 : 0)})">
                  📖 Guía Paso a Paso
                </button>
                <button class="btn btn-secondary" onclick="App.goToQuizFromSalon()">
                  📝 Ir a Evaluación
                </button>
              </div>
            </div>

            <!-- EXÁMENES Y PRÁCTICAS ASIGNADAS AL SALÓN POR EL DOCENTE (RF007) -->
            ${(() => {
              const salonEvaluations = this.evaluations.filter(e => e.status === 'published' && e.targetClassrooms.includes(salon.id));
              if (salonEvaluations.length === 0) return '';
              return `
                <div style="background: #ffffff; border-radius: 14px; border: 1px solid #bfdbfe; padding: 1.25rem 1.5rem; box-shadow: var(--shadow-sm);">
                  <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem;">
                    <h4 style="font-size: 0.95rem; font-weight: 800; color: #1e3a8a; margin: 0; display: flex; align-items: center; gap: 0.4rem;">
                      <span>📋</span> Evaluaciones y Prácticas Asignadas a tu Salón
                    </h4>
                    <span style="font-size: 0.72rem; color: #2563eb; background: #eff6ff; padding: 0.15rem 0.5rem; border-radius: 999px; font-weight: 700; border: 1px solid #bfdbfe;">
                      ${salonEvaluations.length} disponible${salonEvaluations.length === 1 ? '' : 's'}
                    </span>
                  </div>

                  <div style="display: flex; flex-direction: column; gap: 0.75rem;">
                    ${salonEvaluations.map(ev => {
                      const sub = (ev.submissions || []).find(s => s.studentId === user.id);
                      const isSubmitted = !!sub;

                      let typeBadge = '';
                      let actionBtn = '';

                      if (ev.evalType === 'lab2d') {
                        typeBadge = '<span class="salon-chip" style="background: #e0f2fe; color: #0284c7; font-weight: 700; border: 1px solid #bae6fd;">⚗️ Examen Práctico 2D</span>';
                        actionBtn = isSubmitted
                          ? `<button class="btn btn-outline btn-sm" style="font-size: 0.76rem; color: #0284c7; border-color: #38bdf8; font-weight: 700;" onclick="App.viewSubmissionReportById('${ev.id}', '${user.id}')">📊 Ver Ficha de Resultados (RF007)</button>`
                          : `<button class="btn btn-primary btn-sm" style="font-size: 0.78rem; font-weight: 700; background: #0284c7;" onclick="App.startPracticalExam('${ev.id}')">🚀 Rendir Examen en Mesa 2D</button>`;
                      } else if (ev.evalType === 'molecular3d') {
                        typeBadge = '<span class="salon-chip" style="background: #ede9fe; color: #6d28d9; font-weight: 700; border: 1px solid #ddd6fe;">🌐 Molecular 3D</span>';
                        actionBtn = `<button class="btn btn-primary btn-sm" style="font-size: 0.78rem; font-weight: 700; background: #7c3aed;" onclick="App.startPracticalExam('${ev.id}')">🚀 Rendir Examen 3D</button>`;
                      } else {
                        typeBadge = '<span class="salon-chip" style="background: #dbeafe; color: #1d4ed8; font-weight: 700; border: 1px solid #bfdbfe;">📝 Examen Teórico</span>';
                        actionBtn = `<button class="btn btn-primary btn-sm" style="font-size: 0.78rem; font-weight: 700;" onclick="App.goToQuizFromSalon('${ev.id}')">🚀 Aceptar y Resolver</button>`;
                      }

                      return `
                        <div class="responsive-row" style="border: 1px solid #e2e8f0; border-radius: 10px; padding: 0.85rem 1rem; background: ${isSubmitted ? '#f0fdf4' : '#f8fafc'}; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.65rem;">
                          <div class="responsive-min" style="flex: 1; min-width: 260px;">
                            <div style="display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.25rem;">
                              ${typeBadge}
                              <strong style="color: #0f172a; font-size: 0.9rem;">${ev.title}</strong>
                            </div>
                            <div style="font-size: 0.76rem; color: #64748b;">
                              Tema: <strong>${ev.topic}</strong> ${ev.evalType === 'lab2d' ? `• Herramientas autorizadas: <strong>${ev.allowedInstruments ? ev.allowedInstruments.length : 14} permitidas</strong> (los demás instrumentos desaparecen)` : ''}
                            </div>
                            ${ev.description ? `<div style="font-size: 0.76rem; color: #1e3a8a; background: #eff6ff; border: 1px solid #bfdbfe; padding: 0.35rem 0.65rem; border-radius: 6px; margin-top: 0.35rem; line-height: 1.35;"><strong>🎯 Problema a Resolver:</strong> ${ev.description}</div>` : ''}
                            ${isSubmitted ? `<div style="font-size: 0.78rem; color: #166534; font-weight: 700; margin-top: 0.35rem;">✅ Práctica ejecutada el ${sub.date} • Nota: <span style="font-size: 0.95rem; color: #0284c7; font-weight: 800;">${sub.score} / 20</span> (${sub.letterGrade}) ${sub.volumeAddedMl ? `• Vol. gastado: <strong>${sub.volumeAddedMl} mL</strong> • pH: <strong>${sub.finalPh}</strong>` : ''}</div>` : ''}
                          </div>
                          <div>
                            ${actionBtn}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              `;
            })()}

            <!-- MI RENDIMIENTO EN ESTE SALÓN (SUMA DE TODAS LAS NOTAS) -->
            <div style="background: #ffffff; border-radius: 14px; border: 1px solid #e2e8f0; padding: 1.25rem 1.5rem; box-shadow: var(--shadow-sm);">
              <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem;">
                <h4 style="font-size: 0.95rem; font-weight: 800; color: #0f172a; margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                  <span>📊 Tu Desempeño en el Salón</span>
                </h4>
                <span style="font-size: 0.72rem; color: #047857; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 0.15rem 0.55rem; border-radius: 999px; font-weight: 700;">
                  Σ Sumatoria de Todas las Evaluaciones
                </span>
              </div>

              <div class="responsive-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; text-align: center; margin-bottom: 0.85rem;">
                <div style="background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 10px; padding: 0.85rem 0.5rem;">
                  <span style="font-size: 0.72rem; color: #166534; font-weight: 700; display: block; margin-bottom: 0.25rem;">Suma Total de Notas</span>
                  <strong style="font-size: 1.45rem; color: #15803d; font-weight: 900;">${totalScoreSum} pts</strong>
                  <span style="font-size: 0.68rem; color: #64748b; display: block; margin-top: 0.15rem;">de ${maxScorePossible} pts posibles</span>
                </div>

                <div style="background: #eff6ff; border: 1.5px solid #bfdbfe; border-radius: 10px; padding: 0.85rem 0.5rem;">
                  <span style="font-size: 0.72rem; color: #1e40af; font-weight: 700; display: block; margin-bottom: 0.25rem;">Promedio del Salón</span>
                  <strong style="font-size: 1.45rem; color: #0284c7; font-weight: 900;">${averageScore} / 20</strong>
                  <span style="font-size: 0.68rem; color: #2563eb; display: block; margin-top: 0.15rem; font-weight: 700;">${overallGrade}</span>
                </div>

                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 0.85rem 0.5rem;">
                  <span style="font-size: 0.72rem; color: #64748b; display: block; margin-bottom: 0.25rem;">Prácticas Sumadas</span>
                  <strong style="font-size: 1.45rem; color: #0f172a; font-weight: 800;">${notesList.length}</strong>
                  <span class="status-pill status-approved" style="font-size: 0.72rem; padding: 0.15rem 0.45rem; display: inline-block; margin-top: 0.2rem;">
                    ${statusVal}
                  </span>
                </div>
              </div>

              <!-- DESGLOSE DE CADA NOTA QUE SUMA AL TOTAL -->
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.65rem 0.85rem;">
                <div class="responsive-row" style="font-size: 0.73rem; font-weight: 800; color: #334155; margin-bottom: 0.45rem; display: flex; align-items: center; justify-content: space-between;">
                  <span>📋 Desglose de Evaluaciones que sumaron ${totalScoreSum} puntos:</span>
                  <span style="color: #64748b; font-weight: 600;">${notesList.length} evaluaciones rendidas</span>
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.35rem;">
                  ${notesList.map((n, idx) => `
                    <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; font-size: 0.74rem; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 0.35rem 0.6rem;">
                      <div style="display: flex; align-items: center; gap: 0.4rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                        <span style="color: #64748b; font-size: 0.68rem; font-weight: 700;">#${idx + 1}</span>
                        <strong style="color: #1e293b;">${n.title}</strong>
                        <span style="font-size: 0.68rem; color: #94a3b8;">(${n.date})</span>
                      </div>
                      <div style="display: flex; align-items: center; gap: 0.4rem;">
                        <span style="font-size: 0.68rem; font-weight: 800; padding: 0.1rem 0.35rem; border-radius: 4px; background: ${n.score >= 14 ? '#dcfce7; color: #166534;' : '#fef3c7; color: #92400e;'}">${n.letterGrade}</span>
                        <strong style="color: #15803d; font-size: 0.82rem;">+${n.score} pts</strong>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>

            </div>

          </div>

          <!-- COMPAÑEROS DE SALÓN -->
          <div style="background: #ffffff; border-radius: 14px; border: 1px solid #e2e8f0; padding: 1.25rem 1.5rem; box-shadow: var(--shadow-sm);">
            <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.85rem;">
              <h4 style="font-size: 0.95rem; font-weight: 800; color: #0f172a; margin: 0; display: flex; align-items: center; gap: 0.5rem;">
                <span>👥 Mis Compañeros de Aula</span>
              </h4>
              <span style="font-size: 0.75rem; color: #64748b;">${classmates.length} inscritos</span>
            </div>

            <div style="max-height: 420px; overflow-y: auto; display: flex; flex-direction: column; gap: 0.5rem; padding-right: 0.25rem;">
              ${classmates.map(c => {
                const isMe = c.id === user.id || c.name.replace(' (Tú)', '').trim() === user.name.trim();
                const initials = c.name.replace(' (Tú)', '').split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
                return `
                  <div class="responsive-row" style="display: flex; align-items: center; justify-content: space-between; padding: 0.6rem 0.75rem; border-radius: 8px; background: ${isMe ? '#eff6ff' : '#f8fafc'}; border: 1px solid ${isMe ? '#bfdbfe' : '#e2e8f0'};">
                    <div style="display: flex; align-items: center; gap: 0.6rem;">
                      <div class="student-invite-avatar" style="width: 32px; height: 32px; font-size: 0.72rem; background: ${isMe ? 'linear-gradient(135deg, #2563eb, #1d4ed8)' : '#94a3b8'};">
                        ${initials}
                      </div>
                      <div>
                        <strong style="color: #0f172a; font-size: 0.82rem; display: block;">
                          ${c.name.replace(' (Tú)', '')} ${isMe ? '<span style="color: #2563eb; font-size: 0.72rem; font-weight: 700;">(Tú)</span>' : ''}
                        </strong>
                        <span style="font-size: 0.72rem; color: #64748b;">${c.practice || practiceName}</span>
                      </div>
                    </div>
                    <span style="font-weight: 700; color: #0284c7; font-size: 0.8rem;">
                      ${c.score || 18} / 20
                    </span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

        </div>

      </div>
    `;
  },

  goToSimulatorFromSalon(practiceName) {
    if (practiceName) {
      const practiceIndex = this.practices.findIndex(p => p.name === practiceName || practiceName.includes(p.name));
      if (practiceIndex !== -1) {
        this.selectPractice(practiceIndex);
      }
    }
    const simTab = document.querySelector('.sidebar-nav-item[data-tab="tab-simulator"]');
    if (simTab) simTab.click();
  },

  goToQuizFromSalon(evalId = null) {
    if (evalId) {
      this.activeTakingQuizType = evalId;
    }
    const quizTab = document.querySelector('.sidebar-nav-item[data-tab="tab-quiz"]');
    if (quizTab) quizTab.click();
    this.populateQuizSelector();
    this.renderQuiz();
  },

  // Conjuntos reactivos para selección e invitación de alumnos
  createSalonSelectedStudentIds: new Set(),

  rosterSelectedIds: new Set(),

  rosterTargetMode: 'create', // 'create' | 'existing'

  openCreateClassroomModal() {
    const modal = document.getElementById('modalCreateClassroom');
    if (!modal) return;

    this.createSalonSelectedStudentIds = new Set();
    this.renderCreateSalonSelectedChips();
    modal.style.display = 'flex';
  },

  closeCreateClassroomModal() {
    const modal = document.getElementById('modalCreateClassroom');
    if (modal) modal.style.display = 'none';
    if (!this.createSalonSelectedStudentIds) this.createSalonSelectedStudentIds = new Set();
    this.createSalonSelectedStudentIds.clear();
    this.renderCreateSalonSelectedChips();
  },

  renderCreateSalonSelectedChips() {
    const container = document.getElementById('createSalonSelectedChipsContainer');
    const badge = document.getElementById('createSalonSelectedCountBadge');
    if (!container) return;

    if (!this.createSalonSelectedStudentIds) this.createSalonSelectedStudentIds = new Set();
    const count = this.createSalonSelectedStudentIds.size;

    if (badge) {
      badge.innerText = `${count} alumno${count === 1 ? '' : 's'} seleccionado${count === 1 ? '' : 's'}`;
    }

    if (count === 0) {
      container.innerHTML = `
        <div id="createSalonChipsPlaceholder" style="font-size: 0.78rem; color: #64748b; padding: 0.25rem 0.35rem;">
          Ningún alumno seleccionado aún. Presione el botón de arriba para abrir el cuadro con todos los alumnos de Fleming.
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    this.createSalonSelectedStudentIds.forEach(id => {
      const u = this.registeredUsers.find(user => user.id === id);
      if (u) {
        const chip = document.createElement('span');
        chip.className = 'student-chip';
        chip.innerHTML = `
          <span>👤 ${u.name}</span>
          <span class="student-chip-remove" onclick="App.removeStudentChipFromCreateSalon('${u.id}')" title="Quitar de este salón">✕</span>
        `;
        container.appendChild(chip);
      }
    });
  },

  removeStudentChipFromCreateSalon(studentId) {
    if (this.createSalonSelectedStudentIds) {
      this.createSalonSelectedStudentIds.delete(studentId);
    }
    this.renderCreateSalonSelectedChips();
  },

  // ================= CUADRO DEDICADO: SELECCIÓN DE ALUMNOS (BUSCADOR, FILTROS Y TABLA) =================
  openStudentSelectionModalForCreate() {
    this.rosterTargetMode = 'create';
    if (!this.createSalonSelectedStudentIds) this.createSalonSelectedStudentIds = new Set();
    this.rosterSelectedIds = new Set(this.createSalonSelectedStudentIds);

    const titleEl = document.getElementById('modalRosterTitle');
    const subEl = document.getElementById('modalRosterSubtitle');
    if (titleEl) titleEl.innerText = 'Seleccionar Alumnos de Fleming para el Nuevo Salón';
    if (subEl) subEl.innerText = 'Directorio Institucional • Busque y seleccione los alumnos a incorporar al nuevo salón';

    const searchInput = document.getElementById('modalRosterSearch');
    if (searchInput) searchInput.value = '';

    const filterSelect = document.getElementById('modalRosterClassFilter');
    if (filterSelect) filterSelect.value = 'all';

    this.renderRosterTable();
    const modal = document.getElementById('modalSelectStudentsRoster');
    if (modal) modal.style.display = 'flex';
  },

  openStudentSelectionModalForExistingSalon() {
    const c = this.classrooms.find(item => item.id === this.activeClassroomId);
    if (!c) return;

    this.rosterTargetMode = 'existing';
    this.rosterSelectedIds = new Set();

    const titleEl = document.getElementById('modalRosterTitle');
    const subEl = document.getElementById('modalRosterSubtitle');
    if (titleEl) titleEl.innerText = `Invitar Alumnos al Salón: ${c.name}`;
    if (subEl) subEl.innerText = `Directorio Institucional • Seleccione alumnos de Fleming para incorporarlos a ${c.name}`;

    const searchInput = document.getElementById('modalRosterSearch');
    if (searchInput) searchInput.value = '';

    const filterSelect = document.getElementById('modalRosterClassFilter');
    if (filterSelect) filterSelect.value = 'all';

    this.renderRosterTable();
    const modal = document.getElementById('modalSelectStudentsRoster');
    if (modal) modal.style.display = 'flex';
  },

  closeStudentSelectionModal() {
    const modal = document.getElementById('modalSelectStudentsRoster');
    if (modal) modal.style.display = 'none';
  },

  getRosterVisibleStudents() {
    const searchInput = document.getElementById('modalRosterSearch');
    const filterSelect = document.getElementById('modalRosterClassFilter');
    const searchText = searchInput ? searchInput.value.trim() : '';
    const classFilter = filterSelect ? filterSelect.value : 'all';

    const normSearch = searchText ? this.normalizeText(searchText) : '';
    let students = this.registeredUsers.filter(u => u.role === 'student' && u.teacherRequestStatus !== 'pending');

    if (this.rosterTargetMode === 'existing') {
      const c = this.classrooms.find(item => item.id === this.activeClassroomId);
      if (c && c.students) {
        const existingNames = new Set(c.students.map(s => s.name.replace(' (Tú)', '').trim()));
        students = students.filter(s => !existingNames.has(s.name.trim()));
      }
    }

    return students.filter(s => {
      // Filtro de búsqueda
      if (normSearch) {
        const matchName = this.normalizeText(s.name).includes(normSearch);
        const matchEmail = this.normalizeText(s.email).includes(normSearch);
        const matchClass = this.normalizeText(s.classroom || '').includes(normSearch);
        if (!matchName && !matchEmail && !matchClass) return false;
      }

      // Filtro de salón
      if (classFilter !== 'all') {
        if (classFilter === 'unassigned') {
          if (s.classroom && s.classroom !== 'Sin salón' && s.classroom !== 'General') return false;
        } else if (classFilter === '4A') {
          if (s.classroomId !== '4A' && (!s.classroom || !s.classroom.includes('4to Año "A"'))) return false;
        } else if (classFilter === '4B') {
          if (s.classroomId !== '4B' && (!s.classroom || !s.classroom.includes('4to Año "B"'))) return false;
        } else if (classFilter === '5A') {
          if (s.classroomId !== '5A' && (!s.classroom || !s.classroom.includes('5to Año "A"'))) return false;
        }
      }

      return true;
    });
  },

  renderRosterTable() {
    const tableBody = document.getElementById('modalRosterTableBody');
    const visibleCounter = document.getElementById('modalRosterCountVisible');
    const selectedCounter = document.getElementById('modalRosterCountSelected');
    const masterCheckbox = document.getElementById('modalRosterMasterCheckbox');
    if (!tableBody) return;

    if (!this.rosterSelectedIds) this.rosterSelectedIds = new Set();

    const visibleStudents = this.getRosterVisibleStudents();
    tableBody.innerHTML = '';

    if (visibleCounter) visibleCounter.innerText = visibleStudents.length;
    if (selectedCounter) {
      const totalSel = this.rosterSelectedIds.size;
      selectedCounter.innerText = `${totalSel} alumno${totalSel === 1 ? '' : 's'}`;
    }

    if (visibleStudents.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6" style="text-align: center; color: #64748b; padding: 2rem;">
            No se encontraron alumnos con los criterios de búsqueda o filtro seleccionados.
          </td>
        </tr>
      `;
      if (masterCheckbox) {
        masterCheckbox.checked = false;
        masterCheckbox.indeterminate = false;
      }
      return;
    }

    let allChecked = true;
    let anyChecked = false;

    visibleStudents.forEach(s => {
      const isChecked = this.rosterSelectedIds.has(s.id);
      if (isChecked) anyChecked = true;
      else allChecked = false;

      const initials = s.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
      const row = document.createElement('tr');
      row.className = `roster-row ${isChecked ? 'selected' : ''}`;
      row.onclick = (e) => {
        if (e.target.tagName !== 'INPUT') {
          this.toggleRosterStudent(s.id);
        }
      };

      row.innerHTML = `
        <td style="padding: 0.65rem 0.85rem; text-align: center;">
          <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="App.toggleRosterStudent('${s.id}')" style="cursor: pointer; width: 16px; height: 16px;">
        </td>
        <td style="padding: 0.65rem 0.85rem;">
          <div style="display: flex; align-items: center; gap: 0.6rem;">
            <div class="student-invite-avatar">${initials}</div>
            <div>
              <strong style="color: #0f172a; font-size: 0.85rem; display: block;">${s.name}</strong>
              <span style="font-size: 0.72rem; color: #64748b;">ID: ${s.id}</span>
            </div>
          </div>
        </td>
        <td style="padding: 0.65rem 0.85rem; color: #475569; font-size: 0.82rem;">
          ${s.email}
        </td>
        <td style="padding: 0.65rem 0.85rem;">
          <span class="badge-role ${s.classroom ? 'badge-role-student' : 'badge-role-guest'}" style="font-size: 0.73rem;">
            ${s.classroom || 'Sin salón asignado'}
          </span>
        </td>
        <td style="padding: 0.65rem 0.85rem; text-align: center;">
          <span style="font-weight: 700; color: #0284c7; font-size: 0.84rem;">
            ${typeof s.score === 'number' ? s.score : 18} / 20
          </span>
        </td>
        <td style="padding: 0.65rem 0.85rem; text-align: center;">
          <span style="font-size: 0.75rem; font-weight: 700; color: ${isChecked ? '#16a34a' : '#64748b'}; background: ${isChecked ? '#dcfce7' : '#f1f5f9'}; padding: 0.2rem 0.55rem; border-radius: 9999px; border: 1px solid ${isChecked ? '#86efac' : '#cbd5e1'};">
            ${isChecked ? '✓ Seleccionado' : '➕ Agregar'}
          </span>
        </td>
      `;

      tableBody.appendChild(row);
    });

    if (masterCheckbox) {
      masterCheckbox.checked = allChecked;
      masterCheckbox.indeterminate = !allChecked && anyChecked;
    }
  },

  toggleRosterStudent(studentId) {
    if (!this.rosterSelectedIds) this.rosterSelectedIds = new Set();
    if (this.rosterSelectedIds.has(studentId)) {
      this.rosterSelectedIds.delete(studentId);
    } else {
      this.rosterSelectedIds.add(studentId);
    }
    this.renderRosterTable();
  },

  toggleAllVisibleRosterStudents(select) {
    if (!this.rosterSelectedIds) this.rosterSelectedIds = new Set();
    const visible = this.getRosterVisibleStudents();
    visible.forEach(s => {
      if (select) this.rosterSelectedIds.add(s.id);
      else this.rosterSelectedIds.delete(s.id);
    });
    this.renderRosterTable();
  },

  toggleRosterMasterCheckbox(checked) {
    this.toggleAllVisibleRosterStudents(checked);
  },

  filterRosterStudents() {
    this.renderRosterTable();
  },

  confirmStudentSelectionModal() {
    if (!this.rosterSelectedIds) this.rosterSelectedIds = new Set();

    if (this.rosterTargetMode === 'create') {
      this.createSalonSelectedStudentIds = new Set(this.rosterSelectedIds);
      this.closeStudentSelectionModal();
      this.renderCreateSalonSelectedChips();
      return;
    }

    if (this.rosterTargetMode === 'existing') {
      const c = this.classrooms.find(item => item.id === this.activeClassroomId);
      if (!c) return;

      if (this.rosterSelectedIds.size === 0) {
        this.showDialog('Por favor seleccione al menos un alumno para invitar al salón.', 'Selección Requerida', '⚠️');
        return;
      }

      let addedCount = 0;
      this.rosterSelectedIds.forEach(id => {
        const u = this.registeredUsers.find(user => user.id === id);
        if (u) {
          c.students.push({
            id: u.id,
            name: u.name,
            practice: c.assignedPractice,
            attempts: typeof u.attempts === 'number' ? u.attempts : 1,
            score: typeof u.score === 'number' ? u.score : 17,
            status: u.status || 'Aprobado',
            date: u.date || (new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5))
          });
          u.classroom = c.name;
          u.classroomId = c.id;
          u.practice = c.assignedPractice;
          addedCount++;
        }
      });

      this.closeStudentSelectionModal();
      this.renderClassroomStudents(c);
      this.renderClassroomsOverview();
      this.renderAdminUsers();
      this.syncClassroomToDb(c);

      this.showDialog(
        `¡Se incorporaron con éxito ${addedCount} estudiante${addedCount === 1 ? '' : 's'} a ${c.name}!

Los alumnos seleccionados ya aparecen registrados en el salón y asignados a la práctica: ${c.assignedPractice}.`,
        'Alumnos Incorporados al Salón',
        '✅'
      );
    }
  },

  handleCreateClassroom(event) {
    if (event) event.preventDefault();

    const nameInput = document.getElementById('newSalonName');
    const gradeInput = document.getElementById('newSalonGrade');
    const turnInput = document.getElementById('newSalonTurn');
    const practiceInput = document.getElementById('newSalonPractice');
    const tutorInput = document.getElementById('newSalonTutor');
    const capacityInput = document.getElementById('newSalonCapacity');

    const name = nameInput ? nameInput.value.trim() : '';
    const grade = gradeInput ? gradeInput.value : 'Secundaria';
    const turn = turnInput ? turnInput.value : 'Turno Mañana';
    const practice = practiceInput ? practiceInput.value : 'Síntesis de NaCl (Enlace Iónico)';
    const tutor = tutorInput ? tutorInput.value.trim() : 'Prof. Midori Judith Castillo Peralta';
    const capacity = capacityInput ? parseInt(capacityInput.value) || 20 : 20;

    if (!name) {
      this.showDialog('Por favor ingrese el nombre del salón.', 'Campo Requerido', '⚠️');
      return;
    }

    const newId = 'salon-' + Date.now().toString().slice(-4);
    
    // Obtener los alumnos seleccionados de Fleming
    const invitedStudentsList = [];
    if (!this.createSalonSelectedStudentIds) this.createSalonSelectedStudentIds = new Set();
    this.createSalonSelectedStudentIds.forEach(id => {
      const u = this.registeredUsers.find(user => user.id === id);
      if (u) {
        invitedStudentsList.push({
          id: u.id,
          name: u.name,
          practice: practice,
          attempts: typeof u.attempts === 'number' ? u.attempts : 1,
          score: typeof u.score === 'number' ? u.score : 17,
          status: u.status || 'Aprobado',
          date: u.date || (new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5))
        });

        // Actualizar asignación del alumno en el padrón
        u.classroom = name;
        u.classroomId = newId;
        u.practice = practice;
      }
    });

    const newClassroom = {
      id: newId,
      name: name,
      level: `${grade} - ${turn}`,
      assignedPractice: practice,
      totalCapacity: capacity,
      tutor: tutor,
      students: invitedStudentsList
    };

    this.classrooms.push(newClassroom);
    this.syncClassroomToDb(newClassroom);
    this.closeCreateClassroomModal();
    this.renderClassroomsOverview();
    this.renderAdminUsers();

    // Limpiar formulario
    if (nameInput) nameInput.value = '';

    // Desplazar la ruleta horizontal suavemente hacia la nueva tarjeta
    setTimeout(() => {
      const container = document.getElementById('classroomsCardsContainer');
      if (container && typeof container.scrollTo === 'function') {
        container.scrollTo({ left: container.scrollWidth, behavior: 'smooth' });
      }
    }, 250);

    const count = invitedStudentsList.length;
    this.showDialog(
      `¡Salón creado con éxito en la plataforma!

Salón: ${name}
Nivel y Turno: ${newClassroom.level}
Práctica Asignada: ${practice}
Tutor a Cargo: ${tutor}

👥 Alumnos Asignados de Fleming: ${count} alumno${count === 1 ? '' : 's'}.

El salón ya aparece disponible en la ruleta horizontal con la lista de sus alumnos listos para experimentar y ser calificados.`,
      'Salón Creado con Alumnos Asignados',
      '🏫'
    );
  },

  enterClassroom(classroomId) {
    const c = this.classrooms.find(item => item.id === classroomId);
    if (!c) return;

    this.activeClassroomId = classroomId;

    const overviewEl = document.getElementById('teacherSalonesOverview');
    const detailEl = document.getElementById('teacherSaloneDetail');
    if (overviewEl) overviewEl.style.display = 'none';
    if (detailEl) detailEl.style.display = 'block';

    // Actualizar encabezados
    document.getElementById('activeClassroomTitle').innerText = `${c.name} - ${c.level}`;
    document.getElementById('activeClassroomSub').innerText = `Práctica Activa: ${c.assignedPractice} • Tutor: ${c.tutor}`;
    document.getElementById('salonTableTitle').innerText = `👥 Lista de Alumnos: ${c.name}`;
    const searchInput = document.getElementById('salonStudentSearchInput');
    if (searchInput) searchInput.value = '';

    this.renderClassroomStudents(c);
    if (typeof this.showToast === 'function') {
      this.showToast(`🏫 Salón activo: ${c.name} (${c.students.length} alumnos)`);
    }
  },

  filterClassroomStudentsTable() {
    const c = this.classrooms.find(item => item.id === this.activeClassroomId);
    if (!c) return;
    const input = document.getElementById('salonStudentSearchInput');
    const query = (input ? input.value : '').trim().toLowerCase();
    this.renderClassroomStudents(c, query);
  },

  renderClassroomStudents(c, searchQuery = '') {
    const totalStudents = c.students.length;
    const passedCount = c.students.filter(s => s.score >= 14).length;
    const passRate = totalStudents > 0 ? Math.round((passedCount / totalStudents) * 100) : 100;
    const avgScore = totalStudents > 0 ? (c.students.reduce((acc, s) => acc + s.score, 0) / totalStudents).toFixed(1) : 0;

    // Métricas del salón
    document.getElementById('salonMetricStudents').innerText = totalStudents;
    document.getElementById('salonMetricPassing').innerText = `${passRate}%`;
    document.getElementById('salonMetricAverage').innerText = avgScore;
    document.getElementById('salonMetricCompleted').innerText = '100%';

    const tbody = document.getElementById('teacherTableBody');
    if (!tbody) return;

    const filteredStudents = searchQuery
      ? c.students.filter(s =>
          (s.name || '').toLowerCase().includes(searchQuery) ||
          (s.status || '').toLowerCase().includes(searchQuery) ||
          (s.practice || '').toLowerCase().includes(searchQuery)
        )
      : c.students;

    tbody.innerHTML = '';
    if (filteredStudents.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="7" style="text-align: center; padding: 2rem; color: #64748b;">
            No se encontraron estudiantes que coincidan con "<strong>${searchQuery}</strong>".
          </td>
        </tr>
      `;
      return;
    }

    filteredStudents.forEach(s => {
      const tr = document.createElement('tr');
      const isPass = s.score >= 14;
      const cleanName = (s.name || 'ES').replace(/\s*\([^)]*\)/g, '').trim();
      const initials = cleanName
        .split(/\s+/)
        .slice(0, 2)
        .map(w => w.charAt(0).toUpperCase())
        .join('') || 'ES';

      tr.innerHTML = `
        <td>
          <div class="student-cell-flex">
            <span class="student-row-avatar">${initials}</span>
            <strong>${s.name}</strong>
          </div>
        </td>
        <td>${s.practice}</td>
        <td><span class="status-tag status-pending">${s.attempts}</span></td>
        <td><span class="score-pill ${isPass ? 'pass' : 'fail'}">${s.score} / 20</span></td>
        <td><span class="status-tag ${isPass ? 'status-passed' : 'status-pending'}">${s.status}</span></td>
        <td style="color: #64748b; font-size: 0.8rem;">${s.date}</td>
        <td>
          <button type="button" class="btn btn-secondary" style="font-size: 0.74rem; padding: 0.3rem 0.65rem; border-radius: 8px;">
            🔍 Ver
          </button>
        </td>
      `;
      tr.querySelector('button').addEventListener('click', () => {
        this.showDialog(`Estudiante: ${s.name}\nSalón: ${c.name}\nPráctica: ${s.practice}\nCalificación: ${s.score}/20\nFecha registrada: ${s.date}`, 'Detalle de Intento', '📋');
      });
      tbody.appendChild(tr);
    });
  },

  backToSalonesOverview() {
    this.activeClassroomId = null;
    const overviewEl = document.getElementById('teacherSalonesOverview');
    const detailEl = document.getElementById('teacherSaloneDetail');
    if (overviewEl) overviewEl.style.display = 'block';
    if (detailEl) detailEl.style.display = 'none';
    this.renderClassroomsOverview();
  },

  assignPracticeToClassroom() {
    const c = this.classrooms.find(item => item.id === this.activeClassroomId);
    if (!c) return;

    // Alternar cíclicamente entre las prácticas curadas disponibles
    const practiceList = [
      'Síntesis de NaCl (Enlace Iónico)',
      'Formación de Molécula de Agua (H₂O)',
      'Neutralización Ácido-Base (HCl + NaOH)'
    ];
    const currentIndex = practiceList.indexOf(c.assignedPractice);
    const nextIndex = (currentIndex + 1) % practiceList.length;
    c.assignedPractice = practiceList[nextIndex];

    this.enterClassroom(this.activeClassroomId);
    this.showDialog(`Se asignó la práctica: "${c.assignedPractice}" a los alumnos de ${c.name}.`, 'Práctica Asignada al Salón', '✅');
  },

  exportTeacherReport() {
    const c = this.classrooms.find(item => item.id === this.activeClassroomId);
    if (!['teacher', 'admin'].includes(this.state.currentUser?.role) || !c) {
      this.showDialog('Ingrese como docente o administrador y seleccione un salón para exportar su acta.');
      return;
    }
    const evaluations = this.evaluations.filter(e => e.status === 'published' && e.targetClassrooms?.includes(c.id));
    if (!evaluations.length) {
      this.showDialog('Este salón todavía no tiene evaluaciones publicadas para exportar.');
      return;
    }
    this.teacherExportClassroomId = c.id;
    document.getElementById('teacherExportClassroom').innerText = c.name;
    const select = document.getElementById('teacherExportEvaluation');
    select.innerHTML = '';
    evaluations.forEach(e => {
      const option = document.createElement('option');
      option.value = e.id;
      option.textContent = e.title;
      select.appendChild(option);
    });
    document.getElementById('modalTeacherExport').style.display = 'flex';
    this.updateTeacherExportPreview();
    select.focus();
  },

  closeTeacherExport() {
    document.getElementById('modalTeacherExport').style.display = 'none';
    this.teacherExportClassroomId = null;
  },

  getTeacherExportSelection() {
    if (!['teacher', 'admin'].includes(this.state.currentUser?.role)) return null;
    const classroom = this.classrooms.find(c => c.id === this.teacherExportClassroomId);
    const evaluation = this.evaluations.find(e => e.id === document.getElementById('teacherExportEvaluation').value);
    if (!classroom || !evaluation || evaluation.status !== 'published' || !evaluation.targetClassrooms?.includes(classroom.id)) return null;
    return { classroom, evaluation };
  },

  buildTeacherEvaluationReport(classroom, evaluation) {
    const theory = ['quiz', 'theory'].includes(evaluation.evalType);
    const minimum = theory ? 14 : 11;
    const numeric = value => typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 20;
    const normalizeName = name => (name || '').replace(/\s*\(Tú\)\s*$/i, '').trim().toLocaleLowerCase('es');
    const roster = classroom.students || [];
    const entries = roster.map(student => {
      // Algunas filas antiguas no tienen ID; solo se resuelven nombres únicos.
      const sameName = roster.filter(s => normalizeName(s.name) === normalizeName(student.name));
      const users = this.registeredUsers.filter(u => u.classroomId === classroom.id && normalizeName(u.name) === normalizeName(student.name));
      const id = student.id || (sameName.length === 1 && users.length === 1 ? users[0].id : null);
      return { id, name: student.name, submission: null };
    });
    (evaluation.submissions || []).forEach(submission => {
      if (!submission.studentId || (submission.classroomId && submission.classroomId !== classroom.id)) return;
      const entry = entries.find(s => s.id === submission.studentId);
      if (entry) {
        if (!entry.submission) entry.submission = submission;
      } else if (submission.classroomId === classroom.id) {
        // Conservar entregas de alumnos que ya no están en la lista del salón.
        entries.push({ id: submission.studentId, name: submission.studentName, submission });
      }
    });
    const rows = entries.map(entry => {
      const s = entry.submission;
      const hasScore = s && numeric(s.score);
      const rule = theory ? 'Cuestionario (0–20)' : s && numeric(s.quizScore)
        ? '70 % práctica + 30 % cuestionario; redondeo al entero'
        : 'Nota práctica sin cuestionario ponderado';
      return [classroom.name, evaluation.title, entry.name, entry.id || '',
        !theory && s && numeric(s.proceduralScore) ? s.proceduralScore : '',
        theory ? hasScore ? s.score : '' : s && numeric(s.quizScore) ? s.quizScore : '',
        hasScore ? s.score : '', hasScore ? s.letterGrade || '' : '',
        !s ? 'Sin entrega registrada' : !hasScore ? 'Nota no registrada' : s.score >= minimum ? 'Aprobado' : 'Desaprobado',
        s?.date || '', minimum, rule, evaluation.id];
    });
    return {
      headers: ['Salón', 'Evaluación', 'Estudiante', 'ID estudiante', 'Nota práctica (0–20)', 'Cuestionario (0–20)',
        'Nota final (0–20)', 'Calificación literal', 'Estado', 'Fecha de realización', 'Mínimo aprobatorio', 'Criterio de cálculo', 'ID evaluación'],
      rows,
      submitted: entries.filter(e => e.submission).length,
      missing: entries.filter(e => !e.submission).length,
      theory
    };
  },

  teacherReportCsv(report) {
    const cell = value => {
      let text = String(value ?? '');
      // Evitar que los textos se interpreten como fórmulas al abrir el CSV.
      if (/^[\s\uFEFF]*[=+\-@]/u.test(text)) text = "'" + text;
      return '"' + text.replace(/"/g, '""') + '"';
    };
    return '\uFEFF' + [report.headers, ...report.rows].map(row => row.map(cell).join(';')).join('\r\n') + '\r\n';
  },

  updateTeacherExportPreview() {
    const selection = this.getTeacherExportSelection();
    const button = document.getElementById('teacherExportDownload');
    button.disabled = !selection;
    const summary = document.getElementById('teacherExportSummary');
    if (!selection) {
      summary.innerText = 'Seleccione una evaluación publicada de este salón.';
      return;
    }
    const report = this.buildTeacherEvaluationReport(selection.classroom, selection.evaluation);
    summary.innerText = `${report.rows.length} estudiantes · ${report.submitted} con entrega registrada · ${report.missing} sin entrega registrada.\n` +
      (report.theory ? 'Evaluación teórica: nota de cuestionario sobre 20. Mínimo aprobatorio: 14.' : 'Con cuestionario: 70 % práctica + 30 % cuestionario, con redondeo. Mínimo aprobatorio: 11.');
  },

  downloadTeacherReport() {
    const selection = this.getTeacherExportSelection();
    if (!selection) {
      this.showDialog('Seleccione una evaluación publicada de este salón antes de descargar.');
      return;
    }
    const report = this.buildTeacherEvaluationReport(selection.classroom, selection.evaluation);
    const blob = new Blob([this.teacherReportCsv(report)], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const filename = `acta-${selection.classroom.id}-${selection.evaluation.id}`.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 140);
    link.href = url;
    link.download = filename + '.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },
});
