/**
 * QUIMI-K · Inicio de sesión, registro y recuperación de contraseña.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= GESTIÓN DE USUARIOS Y AUTENTICACIÓN =================
  openAuthModal(tab = 'login') {
    const loginView = document.getElementById('fullscreenLoginView');
    const appWrapper = document.getElementById('appMainWrapper');
    if (loginView) loginView.style.display = 'flex';
    if (appWrapper) appWrapper.style.display = 'none';
    this.switchAuthTab(tab);
  },

  closeAuthModal() {
    if (!this.state.currentUser) {
      this.showDialog('Debe iniciar sesión para ingresar al simulador. Se iniciará sesión con el perfil demo de Estudiante (Juan Pérez).', 'Ingreso Requerido', '🔒');
      this.quickLogin('student');
      return;
    }
    const loginView = document.getElementById('fullscreenLoginView');
    const appWrapper = document.getElementById('appMainWrapper');
    if (loginView) loginView.style.display = 'none';
    if (appWrapper) appWrapper.style.display = 'flex';
    setTimeout(() => this.resizeCanvas(), 100);
  },

  switchAuthTab(tab) {
    const isLogin = tab === 'login';
    const paneLogin = document.getElementById('authPaneLogin');
    const paneReg = document.getElementById('authPaneRegister');
    const btnLogin = document.getElementById('tabBtnLogin');
    const btnReg = document.getElementById('tabBtnRegister');

    if (paneLogin) paneLogin.style.display = isLogin ? 'block' : 'none';
    if (paneReg) paneReg.style.display = isLogin ? 'none' : 'block';
    if (btnLogin) btnLogin.className = `auth-tab-btn ${isLogin ? 'active' : ''}`;
    if (btnReg) btnReg.className = `auth-tab-btn ${!isLogin ? 'active' : ''}`;
  },

  handleLoginForm(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const pass = document.getElementById('loginPassword').value;

    const user = this.registeredUsers.find(u => u.email.toLowerCase() === email && u.password === pass);
    if (user) {
      this.loginUser(user);
      this.showDialog(`¡Bienvenido/a, ${user.name}!\nAutenticación correcta en el rol de: ${user.role === 'teacher' ? 'Docente' : (user.role === 'admin' ? 'Administrador' : 'Estudiante')}.`, 'Inicio de Sesión Exitoso', '✅');
    } else {
      this.showDialog('Credenciales no válidas. Ingrese un correo registrado o utilice el bloque de Acceso Rápido por Rol.', 'Error de Acceso', '⚠️');
    }
  },

  onRegisterRoleChange() {
    const role = document.getElementById('regRole').value;
    const notice = document.getElementById('teacherRequestNotice');
    if (notice) {
      notice.style.display = role === 'teacher' ? 'block' : 'none';
    }
  },

  handleRegisterForm(event) {
    event.preventDefault();
    const name = document.getElementById('regFullName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const role = document.getElementById('regRole').value;
    const pass = document.getElementById('regPassword').value;

    // Validación de dominio de correo: permitido institucional @fleming.edu.pe o personal @gmail.com
    const isFlemingEmail = email.endsWith('@fleming.edu.pe');
    const isGmail = email.endsWith('@gmail.com');
    if (!isFlemingEmail && !isGmail) {
      this.showDialog(
        'El correo debe pertenecer al dominio institucional (@fleming.edu.pe) o ser una cuenta Gmail (@gmail.com).',
        'Dominio de Correo no Permitido',
        '⚠️'
      );
      return;
    }

    const exists = this.registeredUsers.find(u => u.email.toLowerCase() === email);
    if (exists) {
      this.showDialog('Ya existe una cuenta registrada con este correo electrónico.', 'Aviso', '⚠️');
      return;
    }

    const isTeacherRequest = role === 'teacher';
    // Todo usuario registrado ingresa por defecto con el rol de Estudiante.
    // Si envía solicitud, al ser aceptada ingresa también por defecto como Estudiante y luego el Admin puede cambiar su rol en la columna Rol.
    const newUser = {
      id: 'usr-' + Date.now(),
      name,
      email,
      password: pass,
      role: 'student',
      requestedRole: isTeacherRequest ? 'teacher' : null,
      teacherRequestStatus: isTeacherRequest ? 'pending' : 'none',
      teacherRequestDate: isTeacherRequest ? new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5) : null,
      classroom: '4to Año "A"',
      classroomId: '4A',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 0,
      score: 18,
      status: isTeacherRequest ? 'Solicitud Pendiente' : 'Aprobado',
      date: new Date().toLocaleDateString() + ' ' + new Date().toLocaleTimeString().slice(0, 5),
      registeredAt: new Date().toLocaleDateString(),
      notesHistory: []
    };

    this.registeredUsers.unshift(newUser);
    this.syncUserToDb(newUser);

    const c = this.classrooms.find(cl => cl.id === '4A');
    if (c) {
      c.students.unshift({
        id: newUser.id,
        name: name,
        practice: newUser.practice,
        attempts: 1,
        score: 18,
        status: 'Aprobado',
        date: newUser.date
      });
      this.syncClassroomToDb(c);
    }

    this.loginUser(newUser);
    if (isTeacherRequest) {
      this.showDialog(
        `¡Registro completado!\n\nBienvenido/a, ${name}.\nTu cuenta se ha creado por defecto con el rol de Estudiante y se ha enviado tu solicitud al Administrador.\n\nCuando el Administrador acepte la solicitud, quedarás habilitado por defecto como Estudiante y el Administrador podrá cambiar tu rol entre Estudiante y Docente en el Padrón Oficial.`,
        'Solicitud Enviada (Rol Inicial: Estudiante)',
        '⏳'
      );
    } else {
      this.showDialog(
        `¡Cuenta registrada con éxito!\n\nBienvenido/a, ${name}.\nSe te ha asignado por defecto el rol de Estudiante.`,
        'Registro Exitoso (Rol por Defecto: Estudiante)',
        '✅'
      );
    }
  },

  quickLogin(role) {
    const user = this.registeredUsers.find(u => u.role === role) || {
      name: role === 'teacher' ? 'Prof. Midori Judith Castillo Peralta' : (role === 'admin' ? 'Soporte TI Fleming' : 'Juan Pérez'),
      email: role === 'teacher' ? 'docente@fleming.edu.pe' : (role === 'admin' ? 'admin@fleming.edu.pe' : 'estudiante@fleming.edu.pe'),
      role: role
    };

    this.loginUser(user);
    this.showDialog(
      `Sesión cambiada a perfil: ${user.name} (${user.role === 'teacher' ? 'Docente' : (user.role === 'admin' ? 'Administrador' : 'Estudiante')}).\nLas vistas y permisos se han adaptado a este rol.`,
      'Perfil Actualizado',
      '👤'
    );

    if (role === 'teacher') {
      const teacherTab = document.querySelector('[data-tab="tab-teacher"]');
      if (teacherTab) teacherTab.click();
      this.switchTeacherSubtab('salones');
    } else if (role === 'admin') {
      const teacherTab = document.querySelector('[data-tab="tab-teacher"]');
      if (teacherTab) teacherTab.click();
      this.switchTeacherSubtab('admin');
    } else if (role === 'student') {
      const simTab = document.querySelector('[data-tab="tab-simulator"]');
      if (simTab) simTab.click();
    }
  },

  // ================= RECUPERACIÓN DE CONTRASEÑA =================
  recoverPassword() {
    this.openPasswordRecoveryModal();
  },

  openPasswordRecoveryModal() {
    const modal = document.getElementById('modalPasswordRecovery');
    if (!modal) return;

    this.recoveryState = {
      step: 1,
      email: '',
      code: '',
      user: null
    };

    // Prellenar con el correo de login si existe
    const loginEmailInput = document.getElementById('loginEmail');
    const recEmailInput = document.getElementById('recoveryEmailInput');
    if (recEmailInput) {
      recEmailInput.value = (loginEmailInput && loginEmailInput.value) ? loginEmailInput.value.trim() : '';
    }

    this.setRecoveryStep(1);
    modal.style.display = 'flex';
  },

  closePasswordRecoveryModal() {
    const modal = document.getElementById('modalPasswordRecovery');
    if (modal) modal.style.display = 'none';
    this.recoveryState = null;
  },

  setRecoveryStep(step) {
    const step1 = document.getElementById('recoveryStep1');
    const step2 = document.getElementById('recoveryStep2');
    const step3 = document.getElementById('recoveryStep3');

    if (step1) step1.style.display = step === 1 ? 'block' : 'none';
    if (step2) step2.style.display = step === 2 ? 'block' : 'none';
    if (step3) step3.style.display = step === 3 ? 'block' : 'none';

    if (this.recoveryState) this.recoveryState.step = step;
  },

  backToRecoveryStep1() {
    this.setRecoveryStep(1);
  },

  handleSendRecoveryCode(event) {
    if (event) event.preventDefault();

    const emailInput = document.getElementById('recoveryEmailInput');
    const email = emailInput ? emailInput.value.trim().toLowerCase() : '';

    if (!email) {
      this.showDialog('Por favor ingrese su correo electrónico registrado.', 'Campo Requerido', '⚠️');
      return;
    }

    // Validación de dominio permitido (@fleming.edu.pe o @gmail.com)
    const isFlemingEmail = email.endsWith('@fleming.edu.pe');
    const isGmail = email.endsWith('@gmail.com');
    if (!isFlemingEmail && !isGmail) {
      this.showDialog(
        'El correo debe pertenecer al dominio institucional (@fleming.edu.pe) o ser una cuenta Gmail (@gmail.com).',
        'Dominio no Permitido',
        '⚠️'
      );
      return;
    }

    // Buscar si el usuario existe en el padrón
    const user = this.registeredUsers.find(u => u.email.toLowerCase() === email);
    if (!user) {
      this.showDialog(
        `No encontramos ninguna cuenta registrada con el correo:\n${email}\n\nPor favor revise la dirección ingresada o regístrese como nuevo usuario.`,
        'Usuario no Encontrado',
        '⚠️'
      );
      return;
    }

    // Generar código de 6 dígitos aleatorio
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    this.recoveryState = {
      step: 2,
      email: email,
      code: verificationCode,
      user: user,
      timestamp: Date.now()
    };

    // Actualizar vista del Paso 2
    const targetDisplay = document.getElementById('recoveryEmailTargetDisplay');
    const simCodeValue = document.getElementById('recoverySimulatedCodeValue');
    const codeInput = document.getElementById('recoveryCodeInput');

    if (targetDisplay) targetDisplay.innerText = email;
    if (simCodeValue) simCodeValue.innerText = verificationCode;
    if (codeInput) {
      codeInput.value = '';
      setTimeout(() => codeInput.focus(), 100);
    }

    this.setRecoveryStep(2);

    // Despacho real de correo electrónico a la bandeja de entrada
    fetch('/api/send-recovery-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email,
        code: verificationCode,
        name: user.name
      })
    })
    .then(r => r.json())
    .then(res => {
      console.log('Respuesta envío correo real:', res);
    })
    .catch(err => {
      console.warn('Error llamando API de correo:', err);
    });

    this.showDialog(
      `¡Código de verificación enviado!\n\nSe ha emitido un correo electrónico oficial a:\n${email}\n\nRevisa tu bandeja de entrada (o carpeta de spam) para copiar tu código de 6 dígitos e ingresarlo en pantalla.`,
      'Correo Enviado a tu Bandeja',
      '📧'
    );
  },

  resendRecoveryCode() {
    if (!this.recoveryState || !this.recoveryState.email) return;

    const newCode = Math.floor(100000 + Math.random() * 900000).toString();
    this.recoveryState.code = newCode;

    const simCodeValue = document.getElementById('recoverySimulatedCodeValue');
    if (simCodeValue) simCodeValue.innerText = newCode;

    // Despacho real del nuevo código
    fetch('/api/send-recovery-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: this.recoveryState.email,
        code: newCode,
        name: this.recoveryState.user ? this.recoveryState.user.name : 'Usuario'
      })
    })
    .then(r => r.json())
    .catch(err => console.warn(err));

    this.showDialog(
      `Se ha reenviado un nuevo correo electrónico a ${this.recoveryState.email} con tu código de seguridad.`,
      'Correo Reenviado',
      '🔄'
    );
  },

  handleVerifyRecoveryCode(event) {
    if (event) event.preventDefault();

    const codeInput = document.getElementById('recoveryCodeInput');
    const enteredCode = codeInput ? codeInput.value.trim() : '';

    if (!this.recoveryState || !this.recoveryState.code) {
      this.showDialog('La sesión de recuperación ha expirado. Por favor solicite un nuevo código.', 'Sesión Expirada', '⚠️');
      this.setRecoveryStep(1);
      return;
    }

    if (enteredCode !== this.recoveryState.code) {
      this.showDialog(
        'El código de verificación ingresado no es válido.\n\nPor favor revise el código de 6 dígitos que se le envió por correo electrónico.',
        'Código Incorrecto',
        '❌'
      );
      if (codeInput) {
        codeInput.focus();
        codeInput.select();
      }
      return;
    }

    // Código válido -> Avanzar al Paso 3 (Formulario de nueva contraseña)
    const userDisplay = document.getElementById('recoveryValidatedUserDisplay');
    const newPassInput = document.getElementById('recoveryNewPassword');
    const confPassInput = document.getElementById('recoveryConfirmPassword');

    if (userDisplay && this.recoveryState.user) {
      userDisplay.innerText = `${this.recoveryState.user.name} (${this.recoveryState.email})`;
    }

    if (newPassInput) newPassInput.value = '';
    if (confPassInput) confPassInput.value = '';

    this.setRecoveryStep(3);
    setTimeout(() => {
      if (newPassInput) newPassInput.focus();
    }, 100);
  },

  handleResetPasswordForm(event) {
    if (event) event.preventDefault();

    const newPassInput = document.getElementById('recoveryNewPassword');
    const confPassInput = document.getElementById('recoveryConfirmPassword');

    const pass1 = newPassInput ? newPassInput.value : '';
    const pass2 = confPassInput ? confPassInput.value : '';

    if (pass1.length < 6) {
      this.showDialog('La nueva contraseña debe contener al menos 6 caracteres.', 'Contraseña Insegura', '⚠️');
      return;
    }

    if (pass1 !== pass2) {
      this.showDialog(
        'Las contraseñas ingresadas no coinciden.\n\nPor favor asegúrese de que el campo "Nueva Contraseña" y "Repetir la Contraseña" contengan exactamente los mismos caracteres.',
        'Contraseñas no Coinciden',
        '⚠️'
      );
      if (confPassInput) confPassInput.focus();
      return;
    }

    if (!this.recoveryState || !this.recoveryState.user) {
      this.showDialog('Ocurrió un error al procesar la cuenta. Intente nuevamente.', 'Error', '⚠️');
      this.closePasswordRecoveryModal();
      return;
    }

    // Actualizar la contraseña del usuario en el padrón
    const user = this.recoveryState.user;
    user.password = pass1;

    const emailSaved = this.recoveryState.email;

    // Cerrar modal de recuperación
    this.closePasswordRecoveryModal();

    // Regresar al Login y prellenar credenciales
    this.switchAuthTab('login');
    const loginEmailInput = document.getElementById('loginEmail');
    const loginPassInput = document.getElementById('loginPassword');

    if (loginEmailInput) loginEmailInput.value = emailSaved;
    if (loginPassInput) {
      loginPassInput.value = '';
      setTimeout(() => loginPassInput.focus(), 200);
    }

    this.showDialog(
      `¡Contraseña actualizada con éxito!\n\nUsuario: ${user.name}\nCorreo: ${emailSaved}\n\nTu nueva contraseña ha sido establecida en el sistema. Ya puedes iniciar sesión con tu nueva clave.`,
      'Contraseña Restablecida',
      '✅'
    );
  },

  logout() {
    this.state.currentUser = null;
    this.state.currentRole = 'guest';
    this.updateUserUI();
    this.openAuthModal('login');
  },

  loginUser(user) {
    this.state.currentUser = user;
    this.state.currentRole = user.role;
    this.updateUserUI();
    const loginView = document.getElementById('fullscreenLoginView');
    const appWrapper = document.getElementById('appMainWrapper');
    if (loginView) loginView.style.display = 'none';
    if (appWrapper) appWrapper.style.display = 'flex';

    // Prioridad de vista inicial según el rol
    if (user.role === 'admin') {
      const adminNavTab = document.querySelector('.sidebar-nav-item[data-tab="tab-teacher"]');
      if (adminNavTab) adminNavTab.click();
      this.switchTeacherSubtab('admin');
    } else if (user.role === 'teacher') {
      const teacherNavTab = document.querySelector('.sidebar-nav-item[data-tab="tab-teacher"]');
      if (teacherNavTab) teacherNavTab.click();
      this.switchTeacherSubtab('salones');
    } else {
      const salonTab = document.querySelector('.sidebar-nav-item[data-tab="tab-student-salon"]') || document.querySelector('.sidebar-nav-item[data-tab="tab-simulator"]');
      if (salonTab) salonTab.click();
      this.renderStudentSalonView();
    }

    setTimeout(() => this.resizeCanvas(), 100);
  },
});
