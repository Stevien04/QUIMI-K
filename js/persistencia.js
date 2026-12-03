/**
 * QUIMI-K · Guardado en el navegador y comunicación con server.py.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // Inicialización de la aplicación
  // ================= PERSISTENCIA LOCAL Y BASE DE DATOS =================
  saveEvaluationsLocally() {
    try {
      localStorage.setItem('quimik_evaluations', JSON.stringify(this.evaluations));
    } catch (e) {
      console.warn('Error guardando evaluaciones en localStorage:', e);
    }
  },

  saveUsersLocally() {
    try {
      localStorage.setItem('quimik_registered_users', JSON.stringify(this.registeredUsers));
    } catch (e) {
      console.warn('Error guardando usuarios en localStorage:', e);
    }
  },

  saveClassroomsLocally() {
    try {
      localStorage.setItem('quimik_classrooms', JSON.stringify(this.classrooms));
    } catch (e) {
      console.warn('Error guardando salones en localStorage:', e);
    }
  },

  loadLocalState() {
    try {
      // 1. Cargar evaluaciones guardadas localmente
      const evRaw = localStorage.getItem('quimik_evaluations');
      if (evRaw) {
        const parsed = JSON.parse(evRaw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Fusionar con las evaluaciones existentes asegurando que los exámenes creados prevalezcan
          const existingIds = new Set(parsed.map(p => p.id));
          const defaults = this.evaluations.filter(d => !existingIds.has(d.id));
          this.evaluations = [...parsed, ...defaults];
        }
      }

      // 2. Cargar usuarios guardados localmente
      const uRaw = localStorage.getItem('quimik_registered_users');
      if (uRaw) {
        const parsed = JSON.parse(uRaw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.registeredUsers = parsed;
        }
      }

      // 3. Cargar salones guardados localmente
      const clRaw = localStorage.getItem('quimik_classrooms');
      if (clRaw) {
        const parsed = JSON.parse(clRaw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.classrooms = parsed;
        }
      }
    } catch (err) {
      console.warn('Aviso al cargar estado de localStorage:', err);
    }
  },

  // ================= CONEXIÓN PERSISTENTE A POSTGRESQL 16 =================
  async initDatabase() {
    try {
      const res = await fetch('/api/db/data');
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (Array.isArray(json.data.users) && json.data.users.length > 0) {
            // Combinar notas y usuarios
            this.registeredUsers = json.data.users;
            this.saveUsersLocally();
          }
          if (Array.isArray(json.data.classrooms) && json.data.classrooms.length > 0) {
            this.classrooms = json.data.classrooms;
            this.saveClassroomsLocally();
          }
          if (Array.isArray(json.data.evaluations) && json.data.evaluations.length > 0) {
            // Fusionar con exámenes locales para no perder creaciones recientes
            const dbIds = new Set(json.data.evaluations.map(e => e.id));
            const localOnly = this.evaluations.filter(e => !dbIds.has(e.id));
            this.evaluations = [...localOnly, ...json.data.evaluations];
            this.saveEvaluationsLocally();
          }
          console.log('[Base de Datos] Datos sincronizados con éxito:', {
            usuarios: this.registeredUsers.length,
            salones: this.classrooms.length,
            evaluaciones: this.evaluations.length
          });
          this.renderClassroomsOverview();
          this.renderEvaluations();
          this.renderAdminUsers();
          if (this.state.currentUser && this.state.currentUser.role === 'student') {
            this.renderStudentSalonView();
          }
        }
      }
    } catch (err) {
      console.warn('[Base de Datos] Modo offline o fallback local:', err);
    }
  },

  async syncClassroomToDb(classroom) {
    this.saveClassroomsLocally();
    try {
      await fetch('/api/db/save-classroom', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(classroom)
      });
      console.log(`[Base de Datos] Salón '${classroom.name}' sincronizado con éxito.`);
    } catch (err) {
      console.warn('[Base de Datos] Fallo al sincronizar salón:', err);
    }
  },

  async syncUserToDb(user) {
    this.saveUsersLocally();
    try {
      await fetch('/api/db/save-user', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
      });
      console.log(`[Base de Datos] Usuario '${user.name}' sincronizado con éxito.`);
    } catch (err) {
      console.warn('[Base de Datos] Fallo al sincronizar usuario:', err);
    }
  },

  async syncEvaluationToDb(evaluation) {
    this.saveEvaluationsLocally();
    try {
      await fetch('/api/db/save-evaluation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(evaluation)
      });
      console.log(`[Base de Datos] Evaluación '${evaluation.title}' sincronizada con éxito.`);
    } catch (err) {
      console.warn('[Base de Datos] Fallo al sincronizar evaluación:', err);
    }
  },

  async deleteEvaluationFromDb(evalId) {
    this.saveEvaluationsLocally();
    try {
      await fetch('/api/db/delete-evaluation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: evalId })
      });
      console.log(`[Base de Datos] Evaluación '${evalId}' eliminada en servidor.`);
    } catch (err) {
      console.warn('[Base de Datos] Fallo al eliminar evaluación en servidor:', err);
    }
  },

  async syncScoreToDb(scorePayload) {
    this.saveUsersLocally();
    this.saveClassroomsLocally();
    try {
      await fetch('/api/db/save-score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(scorePayload)
      });
      console.log(`[Base de Datos] Calificación guardada:`, scorePayload);
    } catch (err) {
      console.warn('[Base de Datos] Fallo al sincronizar nota:', err);
    }
  },
});
