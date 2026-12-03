/**
 * QUIMI-K: núcleo de la aplicación.
 * Define App (estado, arranque, diálogos y navegación). Los módulos de js/ le agregan el resto,
 * por eso este archivo se carga antes que ellos en index.html.
 */

const App = {
  // Estado actual del sistema
  state: {
    currentUser: null, // Inicia sin sesión para exigir el login al ingresar
    currentRole: 'guest',
    currentPracticeIndex: 0,
    currentStepIndex: 0,
    simulationActive: false,
    heatActive: false,
    particles: [],
    selectedTool: null,
    quizScore: null
  },

  activeClassroomId: null,

  activePracticalExam: null,

  evalFilter: 'all',

  activeTakingQuizType: 'practice',

  init() {
    // Sobrescribir alert del navegador con el diálogo cuadrado centrado
    window.alert = (msg) => this.showDialog(msg);

    // Cargar inmediatamente desde almacenamiento local permanente
    this.loadLocalState();

    this.setupNavigation();
    this.setupCanvas();
    this.renderCurrentPracticeSteps();
    this.renderGuideEntries();
    this.populateQuizSelector();
    this.renderQuiz();
    this.renderClassroomsOverview();
    this.renderEvaluations();
    this.initIntegratedSimulator();
    this.startCanvasAnimation();
    this.updateReactionAnalysis();
    this.renderMolecularMechanismStages();
    this.updateMolecularTelemetry();
    this.updateUserUI();
    // Exigir Login al entrar a la página
    this.openAuthModal('login');

    // Cargar y sincronizar con PostgreSQL 16 / Backend
    this.initDatabase();

    console.log('QUIMI-K Inicializado con éxito con gestión de salones y creador de evaluaciones.');
  },

  // ================= DIÁLOGO CUADRADO CENTRADO (REEMPLAZO DE ALERT NATIVO) =================
  showDialog(message, title = 'Aviso del Sistema', icon = 'ℹ️') {
    const backdrop = document.getElementById('customDialogBackdrop');
    const msgEl = document.getElementById('customDialogMessage');
    const titleEl = document.getElementById('customDialogTitle');
    const iconEl = document.getElementById('customDialogIcon');

    if (msgEl) msgEl.innerText = message;
    if (titleEl) titleEl.innerText = title;
    if (iconEl) iconEl.innerText = icon;
    if (backdrop) {
      if (!backdrop.classList.contains('open')) this.dialogReturnFocus = document.activeElement;
      backdrop.classList.add('open');
      const button = document.getElementById('customDialogBtn');
      if (button && typeof button.focus === 'function') button.focus();
    }
  },

  closeDialog() {
    const backdrop = document.getElementById('customDialogBackdrop');
    if (backdrop) backdrop.classList.remove('open');
    const previous = this.dialogReturnFocus;
    this.dialogReturnFocus = null;
    const target = previous && previous.isConnected && previous.getClientRects().length
      ? previous : document.querySelector('.nav-tab.active');
    if (target && typeof target.focus === 'function') target.focus();
  },

  handleDialogKeydown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      this.closeDialog();
    } else if (event.key === 'Tab') {
      // Este aviso solo tiene un control: Aceptar.
      event.preventDefault();
      document.getElementById('customDialogBtn').focus();
    }
  },

  updateUserUI() {
    const user = this.state.currentUser;
    const nameEl = document.getElementById('userFullName');
    const roleEl = document.getElementById('userRoleBadge');
    const avatarEl = document.getElementById('userAvatar');

    if (user) {
      if (nameEl) nameEl.innerText = user.name;
      if (roleEl) roleEl.innerText = user.role === 'teacher' ? 'Docente' : (user.role === 'admin' ? 'Administrador' : 'Estudiante');
      if (avatarEl) avatarEl.innerText = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
      const chip = document.getElementById('userProfileChip');
      if (chip) chip.style.opacity = '1';
    } else {
      if (nameEl) nameEl.innerText = 'Invitado (Sin sesión)';
      if (roleEl) roleEl.innerText = 'No Autenticado';
      if (avatarEl) avatarEl.innerText = '👤';
      const chip = document.getElementById('userProfileChip');
      if (chip) chip.style.opacity = '0.6';
    }

    // Control de visibilidad del botón en la barra lateral izquierda según el ROL
    const navTeacher = document.getElementById('navSidebarTeacher') || document.querySelector('.sidebar-nav-item[data-tab="tab-teacher"]');
    const navTeacherLabel = document.getElementById('navTeacherLabel');
    const navTeacherIcon = document.getElementById('navTeacherIcon');
    const navTeacherHint = document.getElementById('navTeacherHint');
    const btnSubnavAdmin = document.getElementById('btnSubnavAdmin');

    const isStudent = !user || user.role === 'student';
    const isTeacher = user && user.role === 'teacher';
    const isAdmin = user && user.role === 'admin';

    const navStudentSalon = document.getElementById('navSidebarStudentSalon');
    const navSimulator = document.getElementById('navSidebarSimulator');
    const navStudentSalonHint = document.getElementById('navStudentSalonHint');

    if (navStudentSalon) {
      navStudentSalon.style.display = isStudent ? 'flex' : 'none';
      if (isStudent && user) {
        if (navStudentSalonHint) {
          navStudentSalonHint.innerText = user.classroom || 'Aula Autorizada';
        }
      }
    }

    if (navSimulator) {
      if (isStudent) {
        navSimulator.classList.add('sidebar-nav-subitem');
      } else {
        navSimulator.classList.remove('sidebar-nav-subitem');
      }
    }

    if (navTeacher) {
      if (isStudent) {
        // EL ESTUDIANTE NO DEBE VER EL PANEL DE DOCENTE
        navTeacher.style.display = 'none';

        // Si el estudiante tenía activa la pestaña tab-teacher, redirigir inmediatamente a mesa de trabajo
        const currentActive = document.querySelector('.sidebar-nav-item.active');
        if (currentActive && typeof currentActive.getAttribute === 'function' && currentActive.getAttribute('data-tab') === 'tab-teacher') {
          const salonTab = document.querySelector('.sidebar-nav-item[data-tab="tab-student-salon"]');
          if (salonTab) salonTab.click();
        }
      } else if (isTeacher) {
        navTeacher.style.display = 'flex';
        if (navTeacherIcon) navTeacherIcon.innerText = '👨‍🏫';
        if (navTeacherLabel) navTeacherLabel.innerText = 'Panel Docente';
        if (navTeacherHint) {
          navTeacherHint.innerText = '';
          navTeacherHint.style.display = 'none';
        }
        if (btnSubnavAdmin) btnSubnavAdmin.style.display = 'none';
      } else if (isAdmin) {
        navTeacher.style.display = 'flex';
        if (navTeacherIcon) navTeacherIcon.innerText = '🛡️';
        if (navTeacherLabel) navTeacherLabel.innerText = 'Panel de Administración';
        if (navTeacherHint) navTeacherHint.innerText = 'Usuarios, Notas & Salones';
        if (btnSubnavAdmin) btnSubnavAdmin.style.display = 'inline-flex';
      }
    }

    // Control interno de acceso en el panel de tab-teacher
    const isTeacherOrAdmin = user && (user.role === 'teacher' || user.role === 'admin');
    const restrictedEl = document.getElementById('teacherContentRestricted');
    const authorizedEl = document.getElementById('teacherContentAuthorized');

    if (restrictedEl && authorizedEl) {
      restrictedEl.style.display = isTeacherOrAdmin ? 'none' : 'block';
      authorizedEl.style.display = isTeacherOrAdmin ? 'block' : 'none';
    }

    // Si es administrador, renderizar el padrón de usuarios y notas
    if (isAdmin) {
      this.renderAdminUsers();
    }
  },

  switchTabTo(tabId) {
    const tab = document.querySelector(`.sidebar-nav-item[data-tab="${tabId}"]`) || document.querySelector(`[data-tab="${tabId}"]`);
    if (tab) {
      tab.click();
    } else {
      document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
      const pane = document.getElementById(tabId);
      if (pane) pane.classList.add('active');
    }
    this.updateRobotFlowAdvisorVisibility();
  },

  // Configurar la navegación de la barra lateral izquierda y vistas
  setupNavigation() {
    const tabs = document.querySelectorAll('.nav-tab, .sidebar-nav-item');
    const titleMap = {
      'tab-student-salon': '🏫 Salón de Clases • Aula Asignada',
      'tab-simulator': '⚗️ Mesa de Laboratorio 2D',
      'tab-molecular-3d': '🌐 Visor Molecular & Reacciones 3D',
      'tab-assistant': '🤖 Asistente Virtual "Quimi" (IA & Reglas)',
      'tab-guide': '📖 Libro Guía Digital & Enciclopedia',
      'tab-quiz': '📝 Evaluación & Reporte de Práctica',
      'tab-teacher': '👨‍🏫 Panel Docente',
      'tab-infra': '🏗️ Infraestructura de Software (Arquitectura Hexagonal)'
    };

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('data-tab');
        if (!targetId) return;

        if (targetId === 'tab-student-salon') {
          App.renderStudentSalonView();
        }
        if (targetId === 'tab-assistant') {
          App.updateContextualAssistantUI();
        }
        if (targetId === 'tab-simulator') {
          document.body.classList.add('simulator-active');
          const dash = document.querySelector('.dashboard-layout');
          if (dash) dash.classList.add('simulator-active');
          App.initIntegratedSimulator();
        } else if (targetId === 'tab-molecular-3d') {
          document.body.classList.add('simulator-active');
          const dash = document.querySelector('.dashboard-layout');
          if (dash) dash.classList.add('simulator-active');
          App.init3DmolViewer();
          setTimeout(() => {
            App.populateElementDropdowns();
            if (App.currentReactionKey === 'custom' || !App.currentReactionKey) {
              App.evaluateCurrentCustomCombination();
            } else {
              App.onSelectReactionPreset(App.currentReactionKey);
            }
          }, 60);
        } else {
          document.body.classList.remove('simulator-active');
          const dash = document.querySelector('.dashboard-layout');
          if (dash) dash.classList.remove('simulator-active');
        }

        // Desactivar todas las pestañas y paneles
        document.querySelectorAll('.nav-tab, .sidebar-nav-item').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

        // Activar todas las pestañas que apunten a este targetId
        document.querySelectorAll(`[data-tab="${targetId}"]`).forEach(t => t.classList.add('active'));

        const targetPane = document.getElementById(targetId);
        if (targetPane) targetPane.classList.add('active');

        // Actualizar título en barra de contexto superior
        const titleEl = document.getElementById('contextTitleDisplay');
        if (titleEl && titleMap[targetId]) {
          if (targetId === 'tab-teacher' && this.state.currentUser && this.state.currentUser.role === 'admin') {
            titleEl.innerText = '🛡️ Panel de Administración (Padrón de Usuarios, Datos & Notas)';
            this.switchTeacherSubtab('admin');
          } else {
            titleEl.innerText = titleMap[targetId];
          }
        }

        // Si se va a simulador, redimensionar canvas
        if (targetId === 'tab-simulator') {
          setTimeout(() => App.resizeCanvas(), 50);
        }

        // Actualizar visibilidad condicional del botón de Quimi (solo visible en Mesa 2D)
        App.updateRobotFlowAdvisorVisibility();
      });
    });

    // Estado inicial de visibilidad al cargar
    this.updateRobotFlowAdvisorVisibility();
  },

  // Compatibilidad de selector de rol
  handleRoleChange(role) {
    this.quickLogin(role);
  },
};

// Iniciar al cargar el DOM, cuando ya están cargados todos los módulos
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
