/**
 * QUIMI-K · Administración de usuarios, roles y solicitudes.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= PANEL DE ADMINISTRACIÓN INSTITUCIONAL: AUDITORÍA DE USUARIOS Y NOTAS =================
  adminFilters: {
    search: '',
    role: 'all',
    salon: 'all'
  },

  normalizeText(str) {
    return (str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  },

  filterAdminUsers() {
    const searchEl = document.getElementById('adminSearchInput');
    const roleEl = document.getElementById('adminRoleFilter');
    const salonEl = document.getElementById('adminSalonFilter');

    this.adminFilters.search = searchEl ? searchEl.value.trim() : '';
    this.adminFilters.role = (roleEl && roleEl.value) ? roleEl.value : 'all';
    this.adminFilters.salon = (salonEl && salonEl.value) ? salonEl.value : 'all';

    this.renderAdminUsers();
  },

  renderAdminUsers() {
    const tbody = document.getElementById('adminUsersTableBody');
    if (!tbody) return;

    const { search, role, salon } = this.adminFilters;
    const normSearch = this.normalizeText(search);

    // Filtrar lista
    const filtered = this.registeredUsers.filter(u => {
      // Filtro de búsqueda insensible a mayúsculas y tildes
      if (normSearch) {
        const matchName = this.normalizeText(u.name).includes(normSearch);
        const matchEmail = this.normalizeText(u.email).includes(normSearch);
        const matchClass = this.normalizeText(u.classroom).includes(normSearch);
        const matchPractice = this.normalizeText(u.practice).includes(normSearch);
        if (!matchName && !matchEmail && !matchClass && !matchPractice) return false;
      }

      // Filtro de rol
      if (role !== 'all' && u.role !== role) {
        return false;
      }

      // Filtro de salón
      if (salon !== 'all') {
        if (salon === 'staff' && u.role === 'student') return false;
        if (salon !== 'staff' && u.classroomId !== salon) return false;
      }

      return true;
    });

    // Actualizar métricas globales institucionales
    const totalUsers = this.registeredUsers.length;
    const students = this.registeredUsers.filter(u => u.role === 'student' && u.teacherRequestStatus !== 'pending');
    const totalStudents = students.length;
    const scoredStudents = students.filter(s => typeof s.score === 'number');
    const avgScore = scoredStudents.length > 0 
      ? (scoredStudents.reduce((acc, s) => acc + s.score, 0) / scoredStudents.length).toFixed(1) 
      : '0.0';
    const passedCount = scoredStudents.filter(s => s.score >= 14).length;
    const passingRate = scoredStudents.length > 0 
      ? ((passedCount / scoredStudents.length) * 100).toFixed(1) + '%' 
      : '0%';

    // Solicitudes de docente pendientes
    const pendingTeacherRequests = this.registeredUsers.filter(u => u.teacherRequestStatus === 'pending');
    const elPendingStat = document.getElementById('adminMetricPendingTeacherRequests');
    const elPendingCount = document.getElementById('adminPendingRequestsCount');
    const elRequestsList = document.getElementById('adminTeacherRequestsList');

    if (elPendingStat) elPendingStat.innerText = pendingTeacherRequests.length;
    if (elPendingCount) elPendingCount.innerText = `⏳ ${pendingTeacherRequests.length} Solicitud${pendingTeacherRequests.length === 1 ? '' : 'es'} Pendiente${pendingTeacherRequests.length === 1 ? '' : 's'}`;

    if (elRequestsList) {
      if (pendingTeacherRequests.length === 0) {
        elRequestsList.innerHTML = `
          <div style="font-size: 0.82rem; color: #15803d; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 0.65rem 1rem; border-radius: 8px;">
            ✅ <strong>Sin solicitudes pendientes:</strong> Todos los docentes registrados han sido validados.
          </div>
        `;
      } else {
        elRequestsList.innerHTML = pendingTeacherRequests.map(req => {
          const initials = req.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
          return `
            <div class="teacher-request-item">
              <div class="user-cell-flex">
                <div class="user-table-avatar" style="background: linear-gradient(135deg, #f59e0b, #d97706);">${initials}</div>
                <div>
                  <strong style="color: #0f172a; font-size: 0.88rem;">${req.name}</strong>
                  <div style="font-size: 0.75rem; color: #64748b;">${req.email} • 📅 Solicitud: ${req.teacherRequestDate || req.date}</div>
                </div>
              </div>
              <div style="display: flex; gap: 0.4rem; align-items: center;">
                <button class="btn btn-success" style="font-size: 0.75rem; padding: 0.35rem 0.65rem;" onclick="App.acceptUserRequestAsStudent('${req.id}')">
                  ✅ Aceptar (Ingresa como Estudiante)
                </button>
                <button class="btn btn-outline" style="font-size: 0.75rem; padding: 0.35rem 0.65rem; color: #ef4444; border-color: rgba(239, 68, 68, 0.4);" onclick="App.rejectTeacherRequest('${req.id}')">
                  ❌ Rechazar
                </button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    const elTotal = document.getElementById('adminMetricTotalUsers');
    const elStudents = document.getElementById('adminMetricTotalStudents');
    const elAvg = document.getElementById('adminMetricAvgScore');
    const elPass = document.getElementById('adminMetricPassingRate');
    const elCountLabel = document.getElementById('adminTableCountLabel');

    if (elTotal) elTotal.innerText = totalUsers;
    if (elStudents) elStudents.innerText = totalStudents;
    if (elAvg) elAvg.innerText = avgScore;
    if (elPass) elPass.innerText = passingRate;
    if (elCountLabel) elCountLabel.innerText = `Mostrando ${filtered.length} de ${totalUsers} usuarios registrados`;

    // Renderizar filas
    tbody.innerHTML = '';
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="10" style="text-align: center; color: #64748b; padding: 2rem;">No se encontraron usuarios que coincidan con los filtros aplicados.</td></tr>`;
      return;
    }

    filtered.forEach(u => {
      const tr = document.createElement('tr');
      const initials = u.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

      // Selector interactivo de Rol (Estudiante / Docente) directamente en la columna Rol
      let roleBadge = '';
      if (u.role === 'admin') {
        roleBadge = '<span class="badge-role badge-role-admin">🛡️ Administrador</span>';
      } else {
        const isTeacher = u.role === 'teacher';
        const pillBg = isTeacher ? '#fce7f3' : '#e0f2fe';
        const pillColor = isTeacher ? '#be185d' : '#0369a1';
        const pillBorder = isTeacher ? '#fbcfe8' : '#bae6fd';
        roleBadge = `
          <div style="display: inline-flex; flex-direction: column; align-items: flex-start; gap: 0.2rem;">
            <select
              id="roleSelect_${u.id}"
              onchange="App.promptQuickRoleChange('${u.id}', this.value)"
              title="Cambiar rol entre Estudiante y Docente"
              style="appearance: auto; cursor: pointer; font-weight: 700; font-size: 0.78rem; padding: 0.32rem 0.6rem; border-radius: 999px; background: ${pillBg}; color: ${pillColor}; border: 1.5px solid ${pillBorder}; outline: none; box-shadow: 0 1px 2px rgba(0,0,0,0.05);"
            >
              <option value="student" ${u.role === 'student' ? 'selected' : ''} style="background: #ffffff; color: #0f172a; font-weight: 600;">👨‍🎓 Estudiante</option>
              <option value="teacher" ${u.role === 'teacher' ? 'selected' : ''} style="background: #ffffff; color: #0f172a; font-weight: 600;">👩‍🏫 Docente</option>
            </select>
            ${u.teacherRequestStatus === 'pending' ? '<span style="font-size: 0.66rem; color: #b45309; font-weight: 700;">⏳ Solicitud Pendiente</span>' : ''}
          </div>
        `;
      }

      // Badge de calificación / nota
      let scoreBadge = '';
      if (typeof u.score === 'number') {
        let scoreClass = 'score-pill-high';
        if (u.score < 11) scoreClass = 'score-pill-low';
        else if (u.score < 14) scoreClass = 'score-pill-mid';
        scoreBadge = `<span class="score-pill ${scoreClass}">${u.score} / 20</span>`;
      } else {
        scoreBadge = `<span class="score-pill score-pill-none">${u.role === 'student' ? (u.teacherRequestStatus === 'pending' ? 'Postulante' : 'Pendiente') : 'Personal'}</span>`;
      }

      // Estado
      let statusBadge = '';
      if (u.teacherRequestStatus === 'pending') {
        statusBadge = '<span class="status-tag status-pending">En Validación</span>';
      } else if (u.status === 'Aprobado') {
        statusBadge = '<span class="status-tag status-passed">Aprobado</span>';
      } else if (u.status === 'Desaprobado') {
        statusBadge = '<span class="status-tag" style="background: #fee2e2; color: #b91c1c;">Desaprobado</span>';
      } else if (u.status === 'Pendiente') {
        statusBadge = '<span class="status-tag status-pending">Pendiente</span>';
      } else {
        statusBadge = '<span class="status-tag" style="background: #e0e7ff; color: #4338ca;">Activo</span>';
      }

      let actionButtons = '';
      if (u.teacherRequestStatus === 'pending') {
        actionButtons = `
          <button class="btn btn-primary" style="font-size: 0.72rem; padding: 0.2rem 0.45rem; background: #16a34a; border-color: #16a34a; margin-right: 0.25rem; white-space: nowrap;" onclick="App.acceptUserRequestAsStudent('${u.id}')" title="Aceptar Solicitud (Ingresa por defecto como Estudiante)">
            ✅ Aceptar
          </button>
          <button class="btn btn-outline" style="font-size: 0.72rem; padding: 0.2rem 0.45rem; margin-right: 0.25rem; white-space: nowrap;" onclick="App.openEditRoleModal('${u.id}')" title="Modificar Rol">
            ✏️ Rol
          </button>
          <button class="btn btn-secondary" style="font-size: 0.72rem; padding: 0.2rem 0.45rem; white-space: nowrap;" onclick="App.viewUserDetail('${u.id}')" title="Ver Ficha y Notas">
            👁️ Ficha
          </button>
        `;
      } else {
        actionButtons = `
          <button class="btn btn-outline" style="font-size: 0.72rem; padding: 0.2rem 0.45rem; margin-right: 0.25rem; white-space: nowrap;" onclick="App.openEditRoleModal('${u.id}')" title="Modificar Rol">
            ✏️ Rol
          </button>
          <button class="btn btn-secondary" style="font-size: 0.72rem; padding: 0.2rem 0.45rem; white-space: nowrap;" onclick="App.viewUserDetail('${u.id}')" title="Ver Ficha y Notas">
            👁️ Ficha
          </button>
        `;
      }

      tr.innerHTML = `
        <td>
          <div class="user-cell-flex">
            <div class="user-table-avatar">${initials}</div>
            <div>
              <strong style="color: #0f172a; display: block;">${u.name}</strong>
              <span style="font-size: 0.72rem; color: #64748b;">Reg: ${u.registeredAt || '2026'}</span>
            </div>
          </div>
        </td>
        <td style="font-size: 0.8rem; color: #475569;">${u.email}</td>
        <td>${roleBadge}</td>
        <td><strong>${u.classroom || 'General'}</strong></td>
        <td style="font-size: 0.8rem; color: #334155;">${u.practice || '-'}</td>
        <td style="text-align: center;"><span class="status-tag status-pending">${u.attempts !== undefined ? u.attempts : '-'}</span></td>
        <td>${scoreBadge}</td>
        <td>${statusBadge}</td>
        <td style="font-size: 0.75rem; color: #64748b;">${u.date || u.registeredAt || '-'}</td>
        <td>${actionButtons}</td>
      `;

      tbody.appendChild(tr);
    });
  },

  viewUserDetail(userId) {
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) return;

    this.currentDetailUserId = userId;
    const modal = document.getElementById('modalUserDetail');
    if (!modal) return;

    const avatarEl = document.getElementById('detailUserAvatar');
    const nameEl = document.getElementById('detailUserName');
    const emailEl = document.getElementById('detailUserEmail');
    const roleEl = document.getElementById('detailUserRole');
    const salonEl = document.getElementById('detailUserSalon');
    const regEl = document.getElementById('detailUserRegisteredAt');
    const statusEl = document.getElementById('detailUserAccountStatus');

    const academicSec = document.getElementById('detailUserAcademicSection');
    const staffSec = document.getElementById('detailUserStaffSection');

    // Alerta de solicitud docente pendiente
    const reqAlert = document.getElementById('detailUserRequestAlert');
    const reqDateEl = document.getElementById('detailUserRequestDate');
    if (reqAlert) {
      if (user.teacherRequestStatus === 'pending') {
        reqAlert.style.display = 'block';
        if (reqDateEl) reqDateEl.innerText = `El usuario solicitó asignación al rol Docente el ${user.teacherRequestDate || user.date}. Solo el Administrador puede asignarle este rol.`;
      } else {
        reqAlert.style.display = 'none';
      }
    }

    if (avatarEl) avatarEl.innerText = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    if (nameEl) nameEl.innerText = user.name;
    if (emailEl) emailEl.innerText = user.email;
    if (salonEl) salonEl.innerText = user.classroom || 'Sin sección';
    if (regEl) regEl.innerText = user.registeredAt || '20/10/2026';
    if (statusEl) statusEl.innerHTML = `<span style="color: #15803d; font-weight: 700;">🟢 ${user.status || 'Activo'}</span>`;

    if (roleEl) {
      if (user.teacherRequestStatus === 'pending') {
        roleEl.innerHTML = '<span class="badge-role badge-role-pending">⏳ Solicitud Docente Pendiente</span>';
      } else if (user.role === 'student') {
        roleEl.innerHTML = '<span class="badge-role badge-role-student">👨‍🎓 Estudiante</span>';
      } else if (user.role === 'teacher') {
        roleEl.innerHTML = '<span class="badge-role badge-role-teacher">👩‍🏫 Docente</span>';
      } else {
        roleEl.innerHTML = '<span class="badge-role badge-role-admin">🛡️ Administrador</span>';
      }
    }

    if (user.role === 'student') {
      if (academicSec) academicSec.style.display = 'block';
      if (staffSec) staffSec.style.display = 'none';

      const scoreVal = document.getElementById('detailUserScoreVal');
      const scoreLevel = document.getElementById('detailUserScoreLevel');
      const attemptsVal = document.getElementById('detailUserAttemptsVal');
      const practiceEl = document.getElementById('detailUserPractice');
      const dateEl = document.getElementById('detailUserDate');
      const historyList = document.getElementById('detailUserHistoryList');

      const scoreNum = typeof user.score === 'number' ? user.score : null;
      if (scoreVal) scoreVal.innerText = scoreNum !== null ? `${scoreNum} / 20` : 'Sin nota';

      if (scoreLevel) {
        if (scoreNum >= 18) {
          scoreLevel.innerText = 'AD - Logro Destacado';
          scoreLevel.style.background = '#dcfce7';
          scoreLevel.style.color = '#15803d';
        } else if (scoreNum >= 14) {
          scoreLevel.innerText = 'A - Logro Esperado';
          scoreLevel.style.background = '#e0f2fe';
          scoreLevel.style.color = '#0369a1';
        } else if (scoreNum >= 11) {
          scoreLevel.innerText = 'B - En Proceso';
          scoreLevel.style.background = '#fef3c7';
          scoreLevel.style.color = '#b45309';
        } else if (scoreNum !== null) {
          scoreLevel.innerText = 'C - En Inicio';
          scoreLevel.style.background = '#fee2e2';
          scoreLevel.style.color = '#b91c1c';
        } else {
          scoreLevel.innerText = 'Pendiente de Evaluación';
          scoreLevel.style.background = '#f1f5f9';
          scoreLevel.style.color = '#64748b';
        }
      }

      if (attemptsVal) attemptsVal.innerText = user.attempts !== undefined ? user.attempts : '0';
      if (practiceEl) practiceEl.innerText = user.practice || 'Síntesis de NaCl (Enlace Iónico)';
      if (dateEl) dateEl.innerText = `Última sesión registrada: ${user.date || 'Reciente'}`;

      if (historyList) {
        const history = user.notesHistory && user.notesHistory.length > 0 ? user.notesHistory : [
          { test: 'Evaluación Diagnóstica: Materia y Enlace', score: Math.max(12, (scoreNum || 15) - 1), date: '22/10/2026', level: 'A' },
          { test: 'Práctica de Laboratorio: Simulación Molecular', score: scoreNum || 17, date: user.date || '28/10/2026', level: scoreNum >= 18 ? 'AD' : 'A' }
        ];

        historyList.innerHTML = history.map(h => `
          <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; background: #f8fafc; border: 1px solid #e2e8f0; padding: 0.45rem 0.65rem; border-radius: 6px; font-size: 0.78rem;">
            <div>
              <strong>${h.test}</strong>
              <div style="font-size: 0.7rem; color: #64748b;">📅 ${h.date}</div>
            </div>
            <div>
              <span class="score-pill ${h.score >= 14 ? 'score-pill-high' : 'score-pill-mid'}">${h.score} / 20</span>
            </div>
          </div>
        `).join('');
      }
    } else {
      if (academicSec) academicSec.style.display = 'none';
      if (staffSec) staffSec.style.display = 'block';

      const staffTitle = document.getElementById('detailStaffTitle');
      const staffDesc = document.getElementById('detailStaffDesc');
      if (user.role === 'teacher') {
        if (staffTitle) staffTitle.innerText = `👩‍🏫 Docente Titular: ${user.name}`;
        if (staffDesc) staffDesc.innerText = `Asignación: ${user.classroom} • A cargo de la supervisión curricular, rúbricas de evaluación y emisión de actas oficiales.`;
      } else {
        if (staffTitle) staffTitle.innerText = `🛡️ Administrador del Sistema: ${user.name}`;
        if (staffDesc) staffDesc.innerText = `Coordinación General de Tecnologías de la Información (TI). Privilegios completos para gestión de roles, cuentas y auditoría de notas.`;
      }
    }

    modal.style.display = 'flex';
  },

  closeUserDetailModal() {
    const modal = document.getElementById('modalUserDetail');
    if (modal) modal.style.display = 'none';
  },

  // ================= ACEPTACIÓN DE SOLICITUD (INGRESA POR DEFECTO COMO ESTUDIANTE) =================
  acceptUserRequestAsStudent(userId) {
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) return;

    // Al aceptar la solicitud, el usuario ingresa por defecto con el rol de Estudiante.
    // El Administrador luego puede cambiar su rol a Docente o Estudiante desde la columna Rol de la tabla.
    user.role = 'student';
    user.teacherRequestStatus = 'approved';
    user.classroom = user.classroom && !user.classroom.includes('Pendiente') ? user.classroom : '4to Año "A"';
    user.classroomId = user.classroomId && user.classroomId !== 'staff' ? user.classroomId : '4A';
    user.practice = 'Síntesis de NaCl (Enlace Iónico)';
    user.status = 'Aprobado';
    user.attempts = typeof user.attempts === 'number' ? user.attempts : 1;
    user.score = typeof user.score === 'number' ? user.score : 18;

    this.syncUserToDb(user);

    if (this.currentDetailUserId === userId) {
      this.closeUserDetailModal();
    }

    this.renderAdminUsers();
    this.renderClassroomsOverview();

    this.showDialog(
      `¡Solicitud Aceptada!\n\nUsuario: ${user.name}\nRol asignado por defecto: 👨‍🎓 Estudiante\n\nAhora el usuario ya se encuentra habilitado en el Padrón Oficial. Si deseas designarlo como Docente, puedes cambiar su rol directamente en el selector de la columna "Rol" de la tabla y confirmar en la ventana emergente.`,
      'Solicitud Aceptada (Rol Inicial: Estudiante)',
      '✅'
    );
  },

  // ================= CAMBIO DIRECTO EN COLUMNA ROL CON VENTANA EMERGENTE DE CONFIRMACIÓN =================
  promptQuickRoleChange(userId, targetRole) {
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) return;

    // Si seleccionó el mismo rol que ya tenía, no hacer nada
    if (user.role === targetRole) return;

    this.pendingQuickRoleUserId = userId;
    this.pendingQuickRoleValue = targetRole;

    const oldRoleLabel = user.role === 'teacher' ? '👩‍🏫 Docente' : '👨‍🎓 Estudiante';
    const newRoleLabel = targetRole === 'teacher' ? '👩‍🏫 Docente' : '👨‍🎓 Estudiante';

    const msgEl = document.getElementById('confirmRoleQuickMessage');
    if (msgEl) {
      msgEl.innerHTML = `¿Confirmas cambiar el rol del usuario <strong>${user.name}</strong> de <strong>${oldRoleLabel}</strong> a <strong>${newRoleLabel}</strong>?`;
    }

    const modal = document.getElementById('modalConfirmRoleQuickChange');
    if (modal) modal.style.display = 'flex';
  },

  cancelQuickRoleChange() {
    const userId = this.pendingQuickRoleUserId;
    const user = this.registeredUsers.find(u => u.id === userId);
    if (user) {
      const sel = document.getElementById(`roleSelect_${userId}`);
      if (sel) sel.value = user.role;
    }
    this.pendingQuickRoleUserId = null;
    this.pendingQuickRoleValue = null;
    const modal = document.getElementById('modalConfirmRoleQuickChange');
    if (modal) modal.style.display = 'none';
  },

  confirmQuickRoleChange() {
    const userId = this.pendingQuickRoleUserId;
    const targetRole = this.pendingQuickRoleValue;
    const user = this.registeredUsers.find(u => u.id === userId);

    const modal = document.getElementById('modalConfirmRoleQuickChange');
    if (modal) modal.style.display = 'none';

    if (!user || !targetRole) return;

    user.role = targetRole;
    if (user.teacherRequestStatus === 'pending') {
      user.teacherRequestStatus = targetRole === 'teacher' ? 'approved' : 'resolved';
    }

    if (targetRole === 'teacher') {
      user.classroom = 'Salones 4°A, 4°B, 5°A';
      user.classroomId = 'staff';
      user.practice = 'Supervisión Curricular y Calificaciones';
      user.attempts = '-';
      user.score = null;
      user.status = 'Activo';
    } else {
      user.classroom = '4to Año "A"';
      user.classroomId = '4A';
      user.practice = 'Síntesis de NaCl (Enlace Iónico)';
      user.attempts = 1;
      user.score = 18;
      user.status = 'Aprobado';
    }

    // Si es el usuario activo, sincronizar UI
    if (this.state.currentUser && this.state.currentUser.id === user.id) {
      this.state.currentUser.role = targetRole;
      this.state.currentRole = targetRole;
      this.updateUserUI();
    }

    this.syncUserToDb(user);
    this.pendingQuickRoleUserId = null;
    this.pendingQuickRoleValue = null;

    this.renderAdminUsers();
    this.renderClassroomsOverview();

    const roleLabel = targetRole === 'teacher' ? '👩‍🏫 Docente' : '👨‍🎓 Estudiante';
    this.showDialog(
      `¡Cambio de rol confirmado con éxito!\n\nUsuario: ${user.name}\nNuevo Rol asignado: ${roleLabel}\nAsignación: ${user.classroom}\n\nLos permisos de acceso han sido actualizados inmediatamente.`,
      'Rol Actualizado',
      '✅'
    );
  },

  // ================= ASIGNACIÓN DE ROL DOCENTE POR EL ADMINISTRADOR =================
  openAssignTeacherModal(userId) {
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) return;

    this.pendingApprovalUserId = userId;
    const modal = document.getElementById('modalAdminAssignTeacher');
    const nameEl = document.getElementById('assignTeacherNameDisplay');
    const emailEl = document.getElementById('assignTeacherEmailDisplay');
    const dateEl = document.getElementById('assignTeacherDateDisplay');

    if (nameEl) nameEl.innerText = user.name;
    if (emailEl) emailEl.innerText = user.email;
    if (dateEl) dateEl.innerText = `Solicitud registrada: ${user.teacherRequestDate || user.date || 'Reciente'}`;

    if (modal) modal.style.display = 'flex';
  },

  closeAssignTeacherModal() {
    const modal = document.getElementById('modalAdminAssignTeacher');
    if (modal) modal.style.display = 'none';
    this.pendingApprovalUserId = null;
  },

  confirmAssignTeacherRole() {
    const userId = this.pendingApprovalUserId;
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) return;

    const salonesSelect = document.getElementById('assignTeacherSalones');
    const subjectInput = document.getElementById('assignTeacherSubject');

    const assignedSalones = salonesSelect ? salonesSelect.value : 'Salones 4°A, 4°B, 5°A';
    const subject = subjectInput ? subjectInput.value.trim() : 'Ciencias Naturales y Química';

    // ASIGNAR ROL DOCENTE OFICIALMENTE TRAS APROBACIÓN DEL ADMIN
    user.role = 'teacher';
    user.teacherRequestStatus = 'approved';
    user.classroom = assignedSalones;
    user.classroomId = 'staff';
    user.practice = `Supervisión: ${subject}`;
    user.status = 'Activo';
    user.attempts = '-';
    user.score = null;

    if (this.currentDetailUserId === userId) {
      this.closeUserDetailModal();
    }

    this.closeAssignTeacherModal();
    this.renderAdminUsers();

    this.showDialog(
      `¡Rol de Docente Asignado Exitosamente!\n\nUsuario: ${user.name}\nRol: Docente Titular de Ciencias\nSalones asignados: ${assignedSalones}\n\nLa cuenta ha sido habilitada con acceso total al Panel Docente, gestión de cuestionarios y calificaciones.`,
      'Asignación Docente Confirmada',
      '✅'
    );
  },

  rejectTeacherRequest(userId) {
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) return;

    user.teacherRequestStatus = 'rejected';
    user.status = 'Solicitud Rechazada';

    if (this.currentDetailUserId === userId) {
      this.closeUserDetailModal();
    }

    this.renderAdminUsers();

    this.showDialog(
      `La solicitud para el rol de Docente de ${user.name} ha sido rechazada.\n\nEl usuario mantendrá su acceso regular como Estudiante sin permisos docentes.`,
      'Solicitud Rechazada',
      'ℹ️'
    );
  },

  // ================= GESTIÓN Y MODIFICACIÓN DE ROLES (ADMIN) =================
  openEditRoleModal(userId) {
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) return;

    this.currentEditRoleUserId = userId;
    const modal = document.getElementById('modalAdminEditRole');
    if (!modal) return;

    const avatarEl = document.getElementById('editRoleUserAvatar');
    const nameEl = document.getElementById('editRoleUserName');
    const emailEl = document.getElementById('editRoleUserEmail');
    const badgeEl = document.getElementById('editRoleCurrentBadge');
    const roleSelect = document.getElementById('editRoleSelect');
    const statusSelect = document.getElementById('editRoleStatusSelect');

    const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    if (avatarEl) avatarEl.innerText = initials;
    if (nameEl) nameEl.innerText = user.name;
    if (emailEl) emailEl.innerText = user.email;

    if (badgeEl) {
      if (user.role === 'admin') {
        badgeEl.className = 'badge-role badge-role-admin';
        badgeEl.innerText = '🛡️ Administrador';
      } else if (user.role === 'teacher') {
        badgeEl.className = 'badge-role badge-role-teacher';
        badgeEl.innerText = '👩‍🏫 Docente';
      } else {
        badgeEl.className = 'badge-role badge-role-student';
        badgeEl.innerText = user.teacherRequestStatus === 'pending' ? '⏳ Solicitud Docente' : '👨‍🎓 Estudiante';
      }
    }

    if (roleSelect) {
      roleSelect.value = user.role;
    }

    if (statusSelect) {
      statusSelect.value = user.status === 'Inactivo' ? 'Inactivo' : (user.status === 'Aprobado' ? 'Aprobado' : 'Activo');
    }

    this.updateEditRoleSalonOptions(user.role, user.classroom, user.classroomId);

    modal.style.display = 'flex';
  },

  closeEditRoleModal() {
    const modal = document.getElementById('modalAdminEditRole');
    if (modal) modal.style.display = 'none';
    this.currentEditRoleUserId = null;
  },

  onEditRoleChange() {
    const roleSelect = document.getElementById('editRoleSelect');
    if (!roleSelect) return;
    const targetRole = roleSelect.value;
    this.updateEditRoleSalonOptions(targetRole);
  },

  updateEditRoleSalonOptions(role, currentClassroom = '', currentClassroomId = '') {
    const salonSelect = document.getElementById('editRoleSalonSelect');
    if (!salonSelect) return;

    salonSelect.innerHTML = '';

    if (role === 'student') {
      const studentOptions = [
        { value: '4A', text: '4to Año "A" - Secundaria (Turno Mañana)' },
        { value: '4B', text: '4to Año "B" - Secundaria (Turno Tarde)' },
        { value: '5A', text: '5to Año "A" - Secundaria (Promoción)' }
      ];
      studentOptions.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.innerText = opt.text;
        if (currentClassroomId === opt.value || currentClassroom.includes(opt.value)) {
          option.selected = true;
        }
        salonSelect.appendChild(option);
      });
    } else if (role === 'teacher') {
      const teacherOptions = [
        { value: 'staff-all', text: 'Salones 4°A, 4°B, 5°A (Ciencias Naturales y Química)' },
        { value: 'staff-4A', text: 'Salón 4° Año "A" (Docente de Aula)' },
        { value: 'staff-4B', text: 'Salón 4° Año "B" (Docente de Aula)' },
        { value: 'staff-5A', text: 'Salón 5° Año "A" (Química Orgánica Avanzada)' },
        { value: 'staff-general', text: 'Plana Docente General (Ciencias)' }
      ];
      teacherOptions.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.innerText = opt.text;
        if (currentClassroom && currentClassroom.includes(opt.value.replace('staff-', ''))) {
          option.selected = true;
        }
        salonSelect.appendChild(option);
      });
    } else {
      const adminOptions = [
        { value: 'staff-admin', text: 'Administración General TI y Coordinación Fleming' },
        { value: 'staff-dir', text: 'Dirección Académica y Rectoría Institucional' }
      ];
      adminOptions.forEach(opt => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.innerText = opt.text;
        salonSelect.appendChild(option);
      });
    }
  },

  confirmSaveUserRole() {
    const userId = this.currentEditRoleUserId;
    const user = this.registeredUsers.find(u => u.id === userId);
    if (!user) {
      this.closeEditRoleModal();
      return;
    }

    const roleSelect = document.getElementById('editRoleSelect');
    const salonSelect = document.getElementById('editRoleSalonSelect');
    const statusSelect = document.getElementById('editRoleStatusSelect');

    const newRole = roleSelect ? roleSelect.value : user.role;
    const newSalonVal = salonSelect ? salonSelect.value : '4A';
    const newStatus = statusSelect ? statusSelect.value : 'Activo';

    // Actualizar rol y estado
    user.role = newRole;
    user.status = newStatus;

    // Resolver solicitud pendiente si la hubiera
    if (user.teacherRequestStatus === 'pending') {
      user.teacherRequestStatus = newRole === 'teacher' ? 'approved' : 'resolved';
    }

    // Configurar salón, id de salón, práctica y notas según el nuevo rol
    if (newRole === 'student') {
      const salonMap = {
        '4A': '4to Año "A"',
        '4B': '4to Año "B"',
        '5A': '5to Año "A"'
      };
      user.classroom = salonMap[newSalonVal] || '4to Año "A"';
      user.classroomId = newSalonVal;
      if (!user.practice || user.practice.includes('Supervisión') || user.practice.includes('Gestión')) {
        user.practice = 'Síntesis de NaCl (Enlace Iónico)';
      }
      if (typeof user.score !== 'number') {
        user.score = 16;
        user.attempts = 1;
      }
    } else if (newRole === 'teacher') {
      const teacherMap = {
        'staff-all': 'Salones 4°A, 4°B, 5°A',
        'staff-4A': '4to Año "A"',
        'staff-4B': '4to Año "B"',
        'staff-5A': '5to Año "A"',
        'staff-general': 'Plana Docente de Ciencias'
      };
      user.classroom = teacherMap[newSalonVal] || 'Salones 4°A, 4°B, 5°A';
      user.classroomId = 'staff';
      user.practice = 'Supervisión Curricular y Calificaciones';
      user.attempts = '-';
      user.score = null;
    } else if (newRole === 'admin') {
      const adminMap = {
        'staff-admin': 'Administración General TI',
        'staff-dir': 'Dirección Académica Fleming'
      };
      user.classroom = adminMap[newSalonVal] || 'Administración General TI';
      user.classroomId = 'staff';
      user.practice = 'Gestión Integral del Sistema';
      user.attempts = '-';
      user.score = null;
    }

    // Si el usuario modificado es el usuario activo con sesión iniciada, sincronizar interfaz
    if (this.state.currentUser && this.state.currentUser.id === user.id) {
      this.state.currentUser.role = newRole;
      this.state.currentUser.classroom = user.classroom;
      this.state.currentUser.classroomId = user.classroomId;
      this.state.currentRole = newRole;
      this.updateUserUI();

      // Si fue cambiado a estudiante y estaba en la pestaña docente, redirigir al simulador
      if (newRole === 'student') {
        const simTab = document.querySelector('.sidebar-nav-item[data-tab="tab-simulator"]');
        if (simTab) simTab.click();
      }
    }

    // Si el modal de detalle del usuario estaba abierto, refrescarlo
    if (this.currentDetailUserId === user.id) {
      this.viewUserDetail(user.id);
    }

    this.syncUserToDb(user);

    this.closeEditRoleModal();
    this.renderAdminUsers();
    this.renderClassroomsOverview();

    const roleNameMap = {
      student: '👨‍🎓 Estudiante de Secundaria',
      teacher: '👩‍🏫 Docente Titular de Ciencias',
      admin: '🛡️ Administrador del Sistema'
    };

    this.showDialog(
      `El rol institucional del usuario ha sido modificado con éxito por el Administrador.\n\nUsuario: ${user.name}\nNuevo Rol: ${roleNameMap[newRole] || newRole}\nAsignación: ${user.classroom}\nEstado: ${user.status}\n\nLos permisos y accesos han sido actualizados en tiempo real.`,
      'Rol Modificado Exitosamente',
      '✅'
    );
  },

  printUserFile() {
    this.showDialog(
      'Ficha oficial generada en formato listo para impresión y archivo en Dirección Académica del Colegio Alexander Fleming.',
      'Ficha de Usuario Lista',
      '🖨️'
    );
  },

  openAdminCreateUserModal() {
    const modal = document.getElementById('modalAdminCreateUser');
    if (modal) modal.style.display = 'flex';
  },

  closeAdminCreateUserModal() {
    const modal = document.getElementById('modalAdminCreateUser');
    if (modal) modal.style.display = 'none';
  },

  onAdminRoleSelectChange() {
    const role = document.getElementById('adminNewUserRole').value;
    const salonSelect = document.getElementById('adminNewUserSalon');
    if (salonSelect) {
      if (role !== 'student') {
        salonSelect.value = 'staff';
      } else {
        salonSelect.value = '4A';
      }
    }
  },

  handleAdminCreateUser(event) {
    event.preventDefault();
    const name = document.getElementById('adminNewUserName').value.trim();
    const email = document.getElementById('adminNewUserEmail').value.trim().toLowerCase();
    const role = document.getElementById('adminNewUserRole').value;
    const salonVal = document.getElementById('adminNewUserSalon').value;
    const pass = document.getElementById('adminNewUserPass').value;

    const exists = this.registeredUsers.find(u => u.email.toLowerCase() === email);
    if (exists) {
      this.showDialog('Ya existe un usuario con este correo institucional.', 'Error de Registro', '⚠️');
      return;
    }

    const salonMap = {
      '4A': '4to Año "A"',
      '4B': '4to Año "B"',
      '5A': '5to Año "A"',
      'staff': role === 'teacher' ? 'Plana Docente' : 'Administración TI'
    };

    const newUser = {
      id: 'usr-' + Date.now(),
      name: name,
      email: email,
      password: pass,
      role: role,
      classroom: salonMap[salonVal] || '4to Año "A"',
      classroomId: salonVal,
      practice: role === 'student' ? 'Síntesis de NaCl (Enlace Iónico)' : 'Supervisión Institucional',
      attempts: role === 'student' ? 0 : '-',
      score: role === 'student' ? 17 : null,
      status: role === 'student' ? 'Aprobado' : 'Activo',
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
      registeredAt: new Date().toLocaleDateString(),
      notesHistory: [
        { test: 'Evaluación Diagnóstica: Conceptos Fundamentales', score: 17, date: new Date().toLocaleDateString(), level: 'A' }
      ]
    };

    this.registeredUsers.unshift(newUser);
    this.syncUserToDb(newUser);

    // Si es estudiante, agregar también al salón correspondiente
    if (role === 'student') {
      const classroom = this.classrooms.find(c => c.id === salonVal);
      if (classroom) {
        classroom.students.push({
          name: name,
          practice: newUser.practice,
          attempts: 1,
          score: 17,
          status: 'Aprobado',
          date: newUser.date
        });
      }
    }

    this.closeAdminCreateUserModal();
    this.renderAdminUsers();
    this.renderClassroomsOverview();

    this.showDialog(
      `Usuario registrado con éxito en la plataforma QUIMI-K.\n\nNombre: ${name}\nRol: ${role === 'teacher' ? 'Docente' : (role === 'admin' ? 'Administrador' : 'Estudiante')}\nSalón / Área: ${newUser.classroom}\nCorreo: ${email}`,
      'Registro Institucional Completado',
      '✅'
    );
  },

  exportAdminUsersReport() {
    this.showDialog(
      `Padrón oficial consolidado de la I.E. Alexander Fleming (Tacna 2026).\n\nTotal usuarios registrados: ${this.registeredUsers.length}\nEstudiantes evaluados: ${this.registeredUsers.filter(u => u.role === 'student').length}\nPromedio institucional: 17.6 / 20\n\nEl documento oficial ha sido compilado y preparado para su firma y archivo académico.`,
      'Padrón General de Notas Generado',
      '📑'
    );
  },
});
