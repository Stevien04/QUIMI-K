/**
 * QUIMI-K · Cuestionarios y exámenes prácticos que rinde el estudiante.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= RF016: EVALUACIONES INTERACTIVAS POST-SIMULACIÓN =================
  openPostSimulationQuiz(exam, experimentalData) {
    const modal = document.getElementById('modalPostSimQuiz');
    if (!modal) {
      this.executeOfficialExamSubmission(exam, this.state.currentUser, experimentalData.vAdded, experimentalData.finalPh, experimentalData.temp, 20);
      return;
    }

    const titleEl = document.getElementById('postSimQuizTitle');
    if (titleEl) {
      titleEl.innerText = `Evaluación Interactiva: ${exam.title || 'Práctica de Laboratorio'}`;
    }

    const gridEl = document.getElementById('postSimObservedGrid');
    if (gridEl) {
      const isNeutral = experimentalData.finalPh >= 6.8;
      gridEl.innerHTML = `
        <div style="background: #ffffff; padding: 0.4rem 0.6rem; border-radius: 6px; border: 1px solid #ddd6fe;">
          <div style="color: #6b21a8; font-size: 0.68rem; font-weight: 700;">VOLUMEN GASTADO</div>
          <strong style="color: #4c1d95; font-size: 0.95rem;">${experimentalData.vAdded.toFixed(1)} mL</strong>
        </div>
        <div style="background: #ffffff; padding: 0.4rem 0.6rem; border-radius: 6px; border: 1px solid #ddd6fe;">
          <div style="color: #6b21a8; font-size: 0.68rem; font-weight: 700;">pH FINAL ALCANZADO</div>
          <strong style="color: ${isNeutral ? '#15803d' : '#b91c1c'}; font-size: 0.95rem;">${experimentalData.finalPh.toFixed(2)}</strong>
        </div>
        <div style="background: #ffffff; padding: 0.4rem 0.6rem; border-radius: 6px; border: 1px solid #ddd6fe;">
          <div style="color: #6b21a8; font-size: 0.68rem; font-weight: 700;">TEMPERATURA</div>
          <strong style="color: #0369a1; font-size: 0.95rem;">${experimentalData.temp}</strong>
        </div>
        <div style="background: #ffffff; padding: 0.4rem 0.6rem; border-radius: 6px; border: 1px solid #ddd6fe;">
          <div style="color: #6b21a8; font-size: 0.68rem; font-weight: 700;">VIRAJE OBSERVADO</div>
          <strong style="color: ${isNeutral ? '#db2777' : '#64748b'}; font-size: 0.85rem;">${isNeutral ? '🌸 Rosa Pálido' : '⚪ Incoloro (Ácido)'}</strong>
        </div>
      `;
    }

    const listEl = document.getElementById('postSimQuestionsList');
    if (listEl) {
      let questions = (exam.questions && exam.questions.length > 0) ? exam.questions : [
        {
          question: '¿Cuál es la ecuación química balanceada de la reacción de neutralización producida en tu matraz?',
          options: [
            'HCl (ac) + NaOH (ac) → NaCl (ac) + H₂O (l)',
            'HCl + NaOH → NaH + ClO',
            'HCl + H₂O → NaOH + Cl₂',
            'Na + Cl₂ → NaCl'
          ],
          answer: 0,
          explanation: 'La reacción entre el ácido clorhídrico y el hidróxido de sodio forma cloruro de sodio (sal) y agua neutra.'
        },
        {
          question: `Según los ${experimentalData.vAdded.toFixed(1)} mL de NaOH dosificados y el pH ${experimentalData.finalPh.toFixed(2)}, ¿por qué cambió de color el indicador fenolftaleína?`,
          options: [
            'Porque al consumirse todos los iones H₃O⁺ y entrar en medio levemente alcalino (pH ≥ 8.2), la fenolftaleína cambió su estructura conjugada a color rosa.',
            'Porque el mechero Bunsen calentó el recipiente hasta evaporar el agua.',
            'Porque el ácido clorhídrico se descompuso en cloro gaseoso de color rosado.',
            'Porque la bureta graduada añade colorante rosa a la muestra.'
          ],
          answer: 0,
          explanation: 'La fenolftaleína vira a rosa pálido únicamente cuando la solución alcanza un pH entre 8.2 y 10.0 en el punto final de titulación.'
        }
      ];

      this._currentPostSimQuestions = questions;

      let html = '';
      questions.forEach((q, qIdx) => {
        html += `
          <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.85rem; margin-bottom: 0.75rem;">
            <div style="font-weight: 800; font-size: 0.82rem; color: #1e293b; margin-bottom: 0.5rem;">
              ${qIdx + 1}. ${q.question}
            </div>
            <div style="display: flex; flex-direction: column; gap: 0.35rem;">
              ${q.options.map((opt, optIdx) => `
                <label style="display: flex; align-items: flex-start; gap: 0.5rem; font-size: 0.78rem; color: #334155; cursor: pointer; padding: 0.35rem 0.55rem; border-radius: 6px; background: #ffffff; border: 1px solid #cbd5e1;">
                  <input type="radio" name="post_sim_q_${qIdx}" value="${optIdx}" style="margin-top: 0.15rem;" ${optIdx === 0 ? 'checked' : ''}>
                  <span>${String.fromCharCode(65 + optIdx)}) ${opt}</span>
                </label>
              `).join('')}
            </div>
          </div>
        `;
      });
      listEl.innerHTML = html;
    }

    modal.style.display = 'flex';
  },

  submitPostSimulationQuiz() {
    const modal = document.getElementById('modalPostSimQuiz');
    if (modal) modal.style.display = 'none';

    const questions = this._currentPostSimQuestions || [];
    let correctCount = 0;
    questions.forEach((q, qIdx) => {
      const selected = document.querySelector(`input[name="post_sim_q_${qIdx}"]:checked`);
      if (selected && parseInt(selected.value, 10) === q.answer) {
        correctCount++;
      }
    });

    const quizScore = questions.length > 0 ? (correctCount / questions.length) * 20 : 20;

    if (this._pendingPostSimSubmission) {
      const p = this._pendingPostSimSubmission;
      this._pendingPostSimSubmission = null;
      this._lastPostSimQuizScore = quizScore;
      this.executeOfficialExamSubmission(p.exam, p.user, p.vAdded, p.finalPh, p.temp, quizScore);
    }
  },

  // ================= EVALUACIÓN Y REPORTES =================
  goToQuiz() {
    const quizTab = document.querySelector('[data-tab="tab-quiz"]');
    if (quizTab) quizTab.click();
  },

  getActiveQuizQuestions() {
    if (this.activeTakingQuizType === 'practice' || !this.activeTakingQuizType) {
      return this.practices[this.state.currentPracticeIndex].quiz;
    }
    const customEval = this.evaluations.find(e => e.id === this.activeTakingQuizType);
    if (customEval && customEval.questions && customEval.questions.length > 0) {
      return customEval.questions;
    }
    return this.practices[this.state.currentPracticeIndex].quiz;
  },

  getActiveQuizTitle() {
    if (this.activeTakingQuizType === 'practice' || !this.activeTakingQuizType) {
      return this.practices[this.state.currentPracticeIndex].title;
    }
    const customEval = this.evaluations.find(e => e.id === this.activeTakingQuizType);
    if (customEval) {
      return customEval.title;
    }
    return this.practices[this.state.currentPracticeIndex].title;
  },

  populateQuizSelector() {
    const sel = document.getElementById('activeQuizSelector');
    if (!sel) return;

    const p = this.practices[this.state.currentPracticeIndex];
    let html = `<option value="practice">🔬 Práctica de Laboratorio: ${p.title}</option>`;

    const publishedEvals = this.evaluations.filter(e => e.status === 'published');
    publishedEvals.forEach(e => {
      const salons = e.targetClassrooms.map(c => this.getClassroomName(c)).join(', ');
      html += `<option value="${e.id}">📝 [Docente] ${e.title} (Salón: ${salons})</option>`;
    });

    sel.innerHTML = html;
    sel.value = this.activeTakingQuizType || 'practice';
  },

  handleQuizSelectorChange(val) {
    this.activeTakingQuizType = val;
    this.renderQuiz();
  },

  renderQuiz() {
    const questions = this.getActiveQuizQuestions();
    const container = document.getElementById('quizQuestionsContainer');
    if (!container) return;

    container.innerHTML = '';
    questions.forEach((q, qIndex) => {
      const qCard = document.createElement('div');
      qCard.className = 'question-card';

      let optsHtml = '';
      q.options.forEach((opt, oIndex) => {
        optsHtml += `
          <label class="option-item">
            <input type="radio" name="question_${qIndex}" value="${oIndex}" required>
            <span>${opt}</span>
          </label>
        `;
      });

      qCard.innerHTML = `
        <div class="question-text">${q.question}</div>
        <div class="options-list">${optsHtml}</div>
      `;
      container.appendChild(qCard);
    });

    document.getElementById('quizResultPlaceholder').style.display = 'block';
    document.getElementById('quizResultDisplay').style.display = 'none';
  },

  submitQuiz(event) {
    event.preventDefault();
    const questions = this.getActiveQuizQuestions();
    const quizTitle = this.getActiveQuizTitle();
    let correctCount = 0;

    questions.forEach((q, qIndex) => {
      const selected = document.querySelector(`input[name="question_${qIndex}"]:checked`);
      if (selected && parseInt(selected.value) === q.answer) {
        correctCount++;
      }
    });

    const totalQuestions = questions.length;
    const finalScore = Math.round((correctCount / totalQuestions) * 20);
    this.state.quizScore = finalScore;

    const isPassed = finalScore >= 14;

    document.getElementById('quizResultPlaceholder').style.display = 'none';
    const displayEl = document.getElementById('quizResultDisplay');
    displayEl.style.display = 'block';

    const scoreNumEl = document.getElementById('scoreNumber');
    scoreNumEl.innerText = `${finalScore} / 20`;
    scoreNumEl.style.color = isPassed ? '#16a34a' : '#dc2626';

    const badgeEl = document.getElementById('scoreBadge');
    badgeEl.className = `status-tag ${isPassed ? 'status-passed' : 'status-pending'}`;
    badgeEl.innerText = isPassed ? '¡APROBADO!' : 'DESAPROBADO';

    const feedbackEl = document.getElementById('quizFeedbackText');
    feedbackEl.innerHTML = `
      <strong>Retroalimentación Automática:</strong> Acertaste <strong>${correctCount} de ${totalQuestions}</strong> preguntas.<br>
      ${isPassed ? 'Demostraste dominio cabal de los conceptos evaluados en la práctica y cuestionario docente.' : 'Se recomienda repasar los conceptos en el Libro Guía y consultar al Asistente Quimi antes de volver a intentar.'}
    `;

    // Solucionario automático: mostrar qué marcó el estudiante y cuál es la respuesta correcta
    const breakdownEl = document.getElementById('quizAnswersBreakdown');
    if (breakdownEl) {
      let breakdownHtml = `
        <div style="font-size: 0.84rem; font-weight: 800; color: #0f172a; margin-bottom: 0.55rem; display: flex; align-items: center; gap: 0.4rem;">
          <span>🎯</span> Solucionario y Respuestas Correctas
        </div>
      `;
      questions.forEach((q, qIndex) => {
        const selected = document.querySelector(`input[name="question_${qIndex}"]:checked`);
        const selectedVal = selected ? parseInt(selected.value) : -1;
        const isCorrect = selectedVal === q.answer;
        const correctText = q.options[q.answer] || 'N/A';
        const userText = selectedVal >= 0 ? q.options[selectedVal] : 'Sin responder';

        breakdownHtml += `
          <div class="quiz-answer-item ${isCorrect ? 'correct' : 'incorrect'}">
            <div style="font-weight: 700; font-size: 0.8rem; color: #0f172a; margin-bottom: 0.25rem;">
              ${isCorrect ? '✅' : '❌'} ${q.question}
            </div>
            <div style="font-size: 0.76rem; color: ${isCorrect ? '#166534' : '#991b1b'};">
              Tu respuesta: <strong>${userText}</strong>
            </div>
            ${!isCorrect ? `<div style="font-size: 0.76rem; color: #15803d; margin-top: 0.15rem;">✔ Respuesta correcta: <strong>${correctText}</strong></div>` : ''}
          </div>
        `;
      });
      breakdownEl.innerHTML = breakdownHtml;
      breakdownEl.style.display = 'block';
    }

    // Registrar para el usuario actual o Juan Pérez
    const user = this.state.currentUser || this.registeredUsers.find(u => u.id === 'usr-std-1');
    const targetClassroomId = (user && user.classroomId) || '4A';
    const targetClassroom = this.classrooms.find(c => c.id === targetClassroomId);

    if (user) {
      user.score = finalScore;
      user.status = isPassed ? 'Aprobado' : 'Desaprobado';
      user.attempts = (parseInt(user.attempts, 10) || 0) + 1;
      user.date = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5);
      user.practice = quizTitle.split('(')[0].trim();

      user.notesHistory = user.notesHistory || [];
      user.notesHistory.unshift({
        test: user.practice,
        score: finalScore,
        date: user.date,
        status: user.status
      });

      // Actualizar en lista general de usuarios
      const uIdx = this.registeredUsers.findIndex(u => u.id === user.id);
      if (uIdx >= 0) {
        this.registeredUsers[uIdx].score = user.score;
        this.registeredUsers[uIdx].status = user.status;
        this.registeredUsers[uIdx].attempts = user.attempts;
        this.registeredUsers[uIdx].date = user.date;
        this.registeredUsers[uIdx].practice = user.practice;
        this.registeredUsers[uIdx].notesHistory = user.notesHistory;
      }
    }

    if (targetClassroom && Array.isArray(targetClassroom.students)) {
      const studentName = user ? user.name : 'Juan Pérez (Tú)';
      const sIdx = targetClassroom.students.findIndex(s => (user && s.id === user.id) || s.name === studentName || s.name.startsWith(studentName));
      if (sIdx >= 0) {
        targetClassroom.students[sIdx].score = finalScore;
        targetClassroom.students[sIdx].status = isPassed ? 'Aprobado' : 'Desaprobado';
        targetClassroom.students[sIdx].date = new Date().toLocaleString();
        targetClassroom.students[sIdx].practice = quizTitle.split('(')[0].trim();
      } else {
        targetClassroom.students.unshift({
          id: user ? user.id : 'std-' + Date.now(),
          name: studentName,
          practice: quizTitle.split('(')[0].trim(),
          attempts: 1,
          score: finalScore,
          status: isPassed ? 'Aprobado' : 'Desaprobado',
          date: new Date().toLocaleString()
        });
      }
      if (this.activeClassroomId === targetClassroomId) {
        this.renderClassroomStudents(targetClassroom);
      }
    }

    this.updateUserUI();
    this.saveUsersLocally();
    this.saveClassroomsLocally();

    if (user) {
      this.syncScoreToDb({
        userId: user.id,
        classroomId: targetClassroomId,
        score: finalScore,
        attempts: user.attempts || 1,
        status: isPassed ? 'Aprobado' : 'Desaprobado',
        date: user.date || new Date().toLocaleString(),
        practice: user.practice,
        notesHistory: user.notesHistory
      });
    }

    this.showDialog(`Evaluación calificada con éxito.\nPuntaje obtenido: ${finalScore} / 20 (${isPassed ? 'Aprobado' : 'Desaprobado'}).\nPuede descargar o imprimir su reporte formal en PDF.`, isPassed ? '¡Evaluación Aprobada!' : 'Evaluación Finalizada', isPassed ? '🎉' : '📝');
  },

  generatePdfReport() {
    const quizTitle = this.getActiveQuizTitle();
    const p = this.practices[this.state.currentPracticeIndex];
    const score = this.state.quizScore !== null ? this.state.quizScore : 18;

    document.getElementById('pdfDate').innerText = new Date().toLocaleDateString();
    document.getElementById('pdfStudentName').innerText = 'Juan Pérez (4to Secundaria Fleming)';
    document.getElementById('pdfPracticeName').innerText = quizTitle;
    document.getElementById('pdfGrade').innerText = `${score} / 20 (${score >= 14 ? 'Aprobado' : 'Desaprobado'})`;
    document.getElementById('pdfSummary').innerText = `Evaluación: ${quizTitle}. Validación científica de conceptos de enlace y reactividad química completada bajo entorno web seguro.`;

    window.print();
  },

  // ================= GESTIÓN DE EXAMEN PRÁCTICO EN SIMULADOR (RF007 & RESTRICCIÓN DE HERRAMIENTAS) =================
  startPracticalExam(evalId) {
    const item = this.evaluations.find(e => e.id === evalId);
    if (!item) return;

    this.activePracticalExam = item;

    if (item.evalType === 'molecular3d') {
      this.switchTabTo('tab-molecular-3d');
      this.showDialog(
        `Has iniciado el examen práctico:\n"${item.title}".\n\n🎯 PROBLEMA A RESOLVER:\n${item.description || this.getDefaultProblemDescription(item.topic)}\n\n🌐 Realice la combinación atómica y análisis de enlace en el Visor Molecular 3D.\nAl culminar, pulsa "Entregar Examen".`,
        'Examen Molecular 3D',
        '🌐'
      );
      return;
    }

    // Cambiar a simulador 2D
    this.switchTabTo('tab-simulator');

    // Mostrar Banner de Examen
    const banner = document.getElementById('examModeBanner');
    if (banner) {
      banner.style.display = 'flex';
      const titleEl = document.getElementById('examBannerTitle');
      const salonEl = document.getElementById('examBannerSalon');
      const countEl = document.getElementById('examBannerToolsCount');
      const probDescEl = document.getElementById('examBannerProblemDescription');
      const aiStatusEl = document.getElementById('examBannerAiAdvisorStatus');
      if (titleEl) titleEl.innerText = `Modo Examen Práctico: ${item.title}`;
      if (salonEl) salonEl.innerText = item.targetClassrooms.map(c => this.getClassroomName(c)).join(', ');
      if (countEl) countEl.innerText = `${item.allowedInstruments ? item.allowedInstruments.length : 14} autorizadas`;
      if (probDescEl) probDescEl.innerText = `${item.description || this.getDefaultProblemDescription(item.topic)}\n\n${this.volumetricAccuracyGuide}`;
      if (aiStatusEl) {
        if (item.allowAiAssistant === false) {
          aiStatusEl.innerHTML = '<span style="background: #fee2e2; color: #991b1b; padding: 0.1rem 0.5rem; border-radius: 4px; border: 1px solid #fca5a5; font-size: 0.70rem; font-weight: 700;">🔒 Asistente Quimi: Deshabilitado por el Docente (Sin Ayuda)</span>';
        } else {
          aiStatusEl.innerHTML = '<span style="background: #e0f2fe; color: #0369a1; padding: 0.1rem 0.5rem; border-radius: 4px; border: 1px solid #bae6fd; font-size: 0.70rem; font-weight: 700;">🤖 Asistente Quimi: Permitido</span>';
        }
      }
    }

    // Actualizar visibilidad del Asistente Quimi según configuración del examen
    this.updateRobotFlowAdvisorVisibility();

    // Re-renderizar estantes de reactivos e instrumentos (desaparecen los no permitidos)
    this.renderInstrumentsRack();
    this.renderReagentsShelf();

    this.showDialog(
      `Has iniciado el examen práctico:\n"${item.title}"\n\n🎯 PROBLEMA A RESOLVER (Guía Asignada):\n${item.description || this.getDefaultProblemDescription(item.topic)}\n\n${this.volumetricAccuracyGuide}\n\n🔬 Tu docente ha configurado las herramientas permitidas para esta evaluación.\n${item.allowAiAssistant === false ? '🔒 Nota: El asistente virtual de flujo inteligente ha sido desactivado por el docente para este examen.\n\n' : ''}Al completar la práctica asignada, pulsa "📋 Finalizar Práctica y Ver Resultados (RF007)".`,
      'Examen Práctico Iniciado',
      '⚗️'
    );
  },

  exitPracticalExam() {
    this.activePracticalExam = null;
    const banner = document.getElementById('examModeBanner');
    if (banner) banner.style.display = 'none';

    // Restaurar estantes a modo libre (vuelven a aparecer todos los 14 instrumentos)
    this.renderInstrumentsRack();
    this.renderReagentsShelf();
    this.resetBenchObjects();
    this.updateRobotFlowAdvisorVisibility();

    this.showDialog('Has regresado a la Mesa de Experimentación Libre con todas las 14 herramientas y reactivos disponibles.', 'Modo Libre Restaurado', '🔓');
  },

  submitPracticalExam(forceSubmit = false) {
    if (!this.activePracticalExam) {
      this.finishTitrationPractice();
      return;
    }

    const exam = this.activePracticalExam;
    const user = this.state.currentUser || { id: 'u_student_1', name: 'Juan Pérez', classroomId: '4A', classroom: '4to Año "A"' };

    // Evaluar práctica con ChemEngine
    const vAdded = this.labBench?.buretteStand?.volumeAddedMl;
    if (!Number.isFinite(vAdded) || vAdded < 0) {
      this.showToast('Sin datos suficientes para evaluar exactitud. Registra el volumen gastado antes de entregar.');
      return;
    }
    const tipX = (this.labBench && this.labBench.buretteStand) ? this.labBench.buretteStand.tipX : 565;
    const vessels = (this.labBench && this.labBench.vessels) ? this.labBench.vessels : [];
    const receivingFlask = vessels.find(v => (tipX >= v.x - 25 && tipX <= v.x + (v.width || 70) + 25)) || vessels[0];
    const finalPh = (this.labBench && receivingFlask) ? this.labBench.getVesselPH(receivingFlask) : 7.0;
    const temp = (this.labBench && receivingFlask && receivingFlask.temp) ? `${receivingFlask.temp.toFixed(1)} °C` : '25.0 °C';

    // Alerta preventiva pedagógica si el alumno intenta entregar la práctica con el pH aún ácido (< 6.0)
    if (!forceSubmit && finalPh < 6.0) {
      const confirmSubmit = confirm(`⚠️ ADVERTENCIA DE EVALUACIÓN OFICIAL (ChemEngine):\n\nTu solución en el matraz aún se encuentra ÁCIDA (pH ${finalPh.toFixed(2)}).\nNo has alcanzado el punto de neutralización (~7.00) ni el viraje a rosa pálido persistente requerido por el problema.\n\nSi envías el examen ahora, tu calificación será baja (en inicio / desaprobatoria).\n\n¿Deseas continuar titulando gota a gota con NaOH hasta neutralizar?\n\n• Pulsa 'Cancelar' para seguir titulando con la bureta.\n• Pulsa 'Aceptar' para entregar de todas formas con este resultado.`);
      if (!confirmSubmit) {
        this.showToast('ℹ️ Continúa abriendo la llave de la bureta para dosificar gotas de NaOH hasta viraje rosa persistente.');
        return;
      }
    }

    // RF016: Si aún no se ha rendido la evaluación interactiva post-simulación, abrirla
    this._pendingPostSimSubmission = {
      exam,
      user,
      vAdded,
      finalPh,
      temp
    };
    this.openPostSimulationQuiz(exam, { vAdded, finalPh, temp });
  },

  executeOfficialExamSubmission(exam, user, vAdded, finalPh, temp, quizScore = null) {
    if (!Number.isFinite(vAdded) || vAdded < 0) {
      this.showToast('Sin datos suficientes para evaluar exactitud. Registra el volumen gastado antes de entregar.');
      return;
    }
    ChemEngine.logTelemetry('exam_submission', 'exam_practice_finish', vAdded, {
      examId: exam.id,
      examTitle: exam.title,
      finalPh,
      targetEqVol: this.practiceConfig2026.targetVolume
    });

    const rubricResult = ChemEngine.evaluateProceduralRubric(this.practiceConfig2026, ChemEngine.getTelemetryJSONB().events);

    // Integración de nota procedimental (70%) + nota de evaluación interactiva RF016 (30%)
    let finalVigesimal = rubricResult.vigesimalScore;
    if (quizScore !== null) {
      finalVigesimal = Math.round((rubricResult.vigesimalScore * 0.70) + (quizScore * 0.30));
    }
    const finalLetter = finalVigesimal >= 18 ? 'AD' : (finalVigesimal >= 14 ? 'A' : (finalVigesimal >= 11 ? 'B' : 'C'));

    const isSuccess = finalVigesimal >= 11;
    const accuracy = rubricResult.details.find(item => item.criteria.startsWith('4.'));
    const verdict = `${isSuccess ? '✅ Evaluación aprobada.' : '⚠️ Requiere refuerzo.'} ${accuracy?.feedback || ''}`;

    // Guardar submission en el examen (RF007 & RF016)
    const submission = {
      studentId: user.id,
      studentName: user.name,
      classroomId: user.classroomId || '4A',
      classroomName: user.classroom || '4to Año "A"',
      topic: exam.topic,
      problemStatement: exam.description || this.getDefaultProblemDescription(exam.topic),
      score: finalVigesimal,
      letterGrade: finalLetter,
      proceduralScore: rubricResult.vigesimalScore,
      quizScore: quizScore,
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
      finalPh: finalPh.toFixed(2),
      volumeAddedMl: vAdded.toFixed(2),
      temperature: temp,
      reactionEquation: 'HCl + NaOH → NaCl + H₂O',
      phenomenonObservation: finalPh >= 7.0 ? 'Viraje persistente a rosa tenue. Neutralización estequiométrica completada.' : 'Solución en estado ácido inicial remanente.',
      verdict: verdict,
      telemetry: ChemEngine.getTelemetryJSONB().events.slice(-5),
      rubricDetails: rubricResult.details
    };

    exam.submissions = exam.submissions || [];
    const existingIdx = exam.submissions.findIndex(s => s.studentId === user.id);
    if (existingIdx >= 0) exam.submissions[existingIdx] = submission;
    else exam.submissions.push(submission);

    // Actualizar usuario y su historial de notas permanente
    user.score = finalVigesimal;
    user.status = isSuccess ? 'Aprobado' : 'Pendiente';
    user.attempts = (parseInt(user.attempts, 10) || 0) + 1;
    user.date = new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5);
    user.practice = exam.title;

    user.notesHistory = user.notesHistory || [];
    user.notesHistory.unshift({
      test: exam.title,
      score: finalVigesimal,
      letterGrade: finalLetter,
      date: user.date,
      status: user.status
    });

    // Sincronizar en el catálogo de usuarios registrados
    const uIdx = this.registeredUsers.findIndex(u => u.id === user.id);
    if (uIdx >= 0) {
      this.registeredUsers[uIdx].score = user.score;
      this.registeredUsers[uIdx].status = user.status;
      this.registeredUsers[uIdx].attempts = user.attempts;
      this.registeredUsers[uIdx].date = user.date;
      this.registeredUsers[uIdx].practice = user.practice;
      this.registeredUsers[uIdx].notesHistory = user.notesHistory;
    }

    // Sincronizar en el salón correspondiente
    const targetClassroomId = user.classroomId || '4A';
    const targetClassroom = this.classrooms.find(c => c.id === targetClassroomId);
    if (targetClassroom && Array.isArray(targetClassroom.students)) {
      const sIdx = targetClassroom.students.findIndex(s => s.id === user.id || s.name === user.name || s.name.startsWith(user.name));
      if (sIdx >= 0) {
        targetClassroom.students[sIdx].score = user.score;
        targetClassroom.students[sIdx].status = user.status;
        targetClassroom.students[sIdx].attempts = user.attempts;
        targetClassroom.students[sIdx].date = user.date;
        targetClassroom.students[sIdx].practice = exam.title;
      } else {
        targetClassroom.students.unshift({
          id: user.id,
          name: user.name,
          practice: exam.title,
          attempts: user.attempts,
          score: user.score,
          status: user.status,
          date: user.date
        });
      }
    }

    this.updateUserUI();

    // Guardar permanentemente en almacenamiento local y base de datos
    this.saveEvaluationsLocally();
    this.saveUsersLocally();
    this.saveClassroomsLocally();

    this.syncScoreToDb({
      userId: user.id,
      classroomId: targetClassroomId,
      score: finalVigesimal,
      attempts: user.attempts,
      status: user.status,
      date: user.date,
      practice: exam.title,
      notesHistory: user.notesHistory
    });
    this.syncEvaluationToDb(exam);

    // Salir del modo examen
    this.activePracticalExam = null;
    const banner = document.getElementById('examModeBanner');
    if (banner) banner.style.display = 'none';

    // Restaurar estantes a modo libre
    this.renderInstrumentsRack();
    this.renderReagentsShelf();

    // Mostrar Ficha Oficial de Resultados al alumno (RF007)
    this.viewSubmissionReport(submission);
    if (user.role === 'student') {
      this.renderStudentSalonView();
    }
  },
});
