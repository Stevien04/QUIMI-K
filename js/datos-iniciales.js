/**
 * QUIMI-K · Datos de ejemplo: usuarios, prácticas, salones, evaluaciones y temas del libro guía.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // Base de datos de usuarios registrados en el sistema (I.E. Alexander Fleming)
  registeredUsers: [
    {
      id: 'usr-razself',
      name: 'Stevie Marca',
      email: 'razself@gmail.com',
      password: '123',
      role: 'student',
      classroom: '4to Año "A"',
      classroomId: '4A',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 1,
      score: 19,
      status: 'Aprobado',
      date: '28/10/2026 12:00',
      registeredAt: '20/10/2026',
      notesHistory: [
        { test: 'Evaluación Diagnóstica: Materia y Enlaces', score: 18, date: '22/10/2026' },
        { test: 'Control 1: Enlaces Iónicos y Lewis', score: 19, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-1',
      name: 'Juan Pérez',
      email: 'estudiante@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "A"',
      classroomId: '4A',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 1,
      score: 18,
      status: 'Aprobado',
      date: '28/10/2026 10:15',
      registeredAt: '20/10/2026',
      notesHistory: [
        { test: 'Evaluación Diagnóstica: Materia y Enlaces', score: 17, date: '22/10/2026' },
        { test: 'Control 1: Enlaces Iónicos y Lewis', score: 18, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-gmail',
      name: 'Carlos Alumno Gmail',
      email: 'carlos.alumno@gmail.com',
      password: '123',
      role: 'student',
      classroom: '4to Año "B"',
      classroomId: '4B',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 1,
      score: 17,
      status: 'Aprobado',
      date: '28/10/2026 11:30',
      registeredAt: '21/10/2026',
      notesHistory: [
        { test: 'Evaluación Diagnóstica: Materia y Enlaces', score: 16, date: '22/10/2026' },
        { test: 'Control 1: Enlaces Iónicos y Lewis', score: 17, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-2',
      name: 'María Gómez',
      email: 'maria.gomez@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "A"',
      classroomId: '4A',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 2,
      score: 19,
      status: 'Aprobado',
      date: '28/10/2026 10:22',
      registeredAt: '20/10/2026',
      notesHistory: [
        { test: 'Evaluación Diagnóstica: Materia y Enlaces', score: 18, date: '22/10/2026' },
        { test: 'Control 1: Enlaces Iónicos y Lewis', score: 19, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-3',
      name: 'Carlos Ramos',
      email: 'carlos.ramos@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "A"',
      classroomId: '4A',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 1,
      score: 16,
      status: 'Aprobado',
      date: '28/10/2026 11:05',
      registeredAt: '21/10/2026',
      notesHistory: [
        { test: 'Control 1: Enlaces Iónicos y Lewis', score: 16, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-4',
      name: 'Diego Mamani',
      email: 'diego.mamani@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "A"',
      classroomId: '4A',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 1,
      score: 17,
      status: 'Aprobado',
      date: '28/10/2026 11:18',
      registeredAt: '21/10/2026',
      notesHistory: [
        { test: 'Control 1: Enlaces Iónicos y Lewis', score: 17, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-5',
      name: 'Camila Torres',
      email: 'camila.torres@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "A"',
      classroomId: '4A',
      practice: 'Síntesis de NaCl (Enlace Iónico)',
      attempts: 2,
      score: 18,
      status: 'Aprobado',
      date: '28/10/2026 11:40',
      registeredAt: '21/10/2026',
      notesHistory: [
        { test: 'Control 1: Enlaces Iónicos y Lewis', score: 18, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-6',
      name: 'Lucía Fernández',
      email: 'lucia.f@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "B"',
      classroomId: '4B',
      practice: 'Formación de Molécula de Agua (H₂O)',
      attempts: 1,
      score: 20,
      status: 'Aprobado',
      date: '28/10/2026 11:30',
      registeredAt: '21/10/2026',
      notesHistory: [
        { test: 'Cuestionario Guía: Polaridad Molecular', score: 20, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-7',
      name: 'Mateo Quispe',
      email: 'mateo.q@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "B"',
      classroomId: '4B',
      practice: 'Formación de Molécula de Agua (H₂O)',
      attempts: 2,
      score: 15,
      status: 'Aprobado',
      date: '28/10/2026 12:10',
      registeredAt: '21/10/2026',
      notesHistory: [
        { test: 'Cuestionario Guía: Polaridad Molecular', score: 15, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-8',
      name: 'Sofía Condori',
      email: 'sofia.c@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "B"',
      classroomId: '4B',
      practice: 'Formación de Molécula de Agua (H₂O)',
      attempts: 1,
      score: 12,
      status: 'Desaprobado',
      date: '28/10/2026 12:45',
      registeredAt: '22/10/2026',
      notesHistory: [
        { test: 'Cuestionario Guía: Polaridad Molecular', score: 12, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-9',
      name: 'Rodrigo Vargas',
      email: 'rodrigo.v@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "B"',
      classroomId: '4B',
      practice: 'Formación de Molécula de Agua (H₂O)',
      attempts: 1,
      score: 16,
      status: 'Aprobado',
      date: '28/10/2026 13:02',
      registeredAt: '22/10/2026',
      notesHistory: [
        { test: 'Cuestionario Guía: Polaridad Molecular', score: 16, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-10',
      name: 'Valeria Castro',
      email: 'valeria.c@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '4to Año "B"',
      classroomId: '4B',
      practice: 'Formación de Molécula de Agua (H₂O)',
      attempts: 1,
      score: 19,
      status: 'Aprobado',
      date: '28/10/2026 13:15',
      registeredAt: '22/10/2026',
      notesHistory: [
        { test: 'Cuestionario Guía: Polaridad Molecular', score: 19, date: '28/10/2026' }
      ]
    },
    {
      id: 'usr-std-11',
      name: 'Alejandro Morales',
      email: 'alejandro.m@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '5to Año "A"',
      classroomId: '5A',
      practice: 'Neutralización Ácido-Base (HCl + NaOH)',
      attempts: 1,
      score: 19,
      status: 'Aprobado',
      date: '29/10/2026 08:30',
      registeredAt: '22/10/2026',
      notesHistory: [
        { test: 'Control de pH y Neutralización', score: 19, date: '29/10/2026' }
      ]
    },
    {
      id: 'usr-std-12',
      name: 'Gabriela Zegarra',
      email: 'gabriela.z@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '5to Año "A"',
      classroomId: '5A',
      practice: 'Neutralización Ácido-Base (HCl + NaOH)',
      attempts: 1,
      score: 20,
      status: 'Aprobado',
      date: '29/10/2026 08:45',
      registeredAt: '22/10/2026',
      notesHistory: [
        { test: 'Control de pH y Neutralización', score: 20, date: '29/10/2026' }
      ]
    },
    {
      id: 'usr-std-13',
      name: 'Sebastián Huanca',
      email: 'sebastian.h@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '5to Año "A"',
      classroomId: '5A',
      practice: 'Neutralización Ácido-Base (HCl + NaOH)',
      attempts: 2,
      score: 17,
      status: 'Aprobado',
      date: '29/10/2026 09:10',
      registeredAt: '22/10/2026',
      notesHistory: [
        { test: 'Control de pH y Neutralización', score: 17, date: '29/10/2026' }
      ]
    },
    {
      id: 'usr-std-14',
      name: 'Daniela Cáceres',
      email: 'daniela.c@fleming.edu.pe',
      password: '123',
      role: 'student',
      classroom: '5to Año "A"',
      classroomId: '5A',
      practice: 'Neutralización Ácido-Base (HCl + NaOH)',
      attempts: 1,
      score: 18,
      status: 'Aprobado',
      date: '29/10/2026 09:25',
      registeredAt: '23/10/2026',
      notesHistory: [
        { test: 'Control de pH y Neutralización', score: 18, date: '29/10/2026' }
      ]
    },
    {
      id: 'usr-tch-1',
      name: 'Prof. Midori Judith Castillo Peralta',
      email: 'docente@fleming.edu.pe',
      password: '123',
      role: 'teacher',
      classroom: 'Salones 4°A, 4°B, 5°A',
      classroomId: 'staff',
      practice: 'Supervisión de 3 Salones',
      attempts: '-',
      score: null,
      status: 'Activo',
      date: '29/10/2026 12:00',
      registeredAt: '15/02/2026',
      notesHistory: []
    },
    {
      id: 'usr-tch-2',
      name: 'Prof. Roberto Quispe',
      email: 'roberto.q@fleming.edu.pe',
      password: '123',
      role: 'teacher',
      classroom: 'Salones 5°B, 5°C',
      classroomId: 'staff',
      practice: 'Supervisión Curricular',
      attempts: '-',
      score: null,
      status: 'Activo',
      date: '29/10/2026 11:30',
      registeredAt: '18/02/2026',
      notesHistory: []
    },
    {
      id: 'usr-adm-1',
      name: 'Soporte TI Fleming',
      email: 'admin@fleming.edu.pe',
      password: '123',
      role: 'admin',
      classroom: 'Coordinación TI Fleming',
      classroomId: 'staff',
      practice: 'Gestión Integral del Sistema',
      attempts: '-',
      score: null,
      status: 'Activo',
      date: '29/10/2026 12:30',
      registeredAt: '10/01/2026',
      notesHistory: []
    },
    {
      id: 'usr-req-1',
      name: 'Lic. Fernando Gutiérrez',
      email: 'fernando.g@fleming.edu.pe',
      password: '123',
      role: 'student', // Permanece como estudiante hasta que el admin le asigne el rol docente
      requestedRole: 'teacher',
      teacherRequestStatus: 'pending',
      teacherRequestDate: '29/10/2026 15:30',
      classroom: 'Pendiente de Asignación Docente',
      classroomId: 'staff',
      practice: 'Solicitud Docente: Química Orgánica',
      attempts: '-',
      score: null,
      status: 'Solicitud Pendiente',
      date: '29/10/2026 15:30',
      registeredAt: '29/10/2026',
      notesHistory: []
    }
  ],

  // Base de datos de prácticas con pasos detallados
  practices: [
    {
      title: 'Síntesis de Cloruro de Sodio (Na + Cl → NaCl)',
      subtext: 'Enlace Iónico mediante transferencia electrónica',
      equation: '2Na(s) + Cl₂(g) → 2NaCl(s)',
      reactant1: 'Na',
      reactant2: 'Cl',
      steps: [
        {
          step: 1,
          name: 'Disponer Matraz y Reactivo A (Sodio)',
          desc: 'Seleccionar el matraz Erlenmeyer y verter una muestra de Sodio metálico (Na).',
          hint: 'Utilice la balanza digital o espátula para añadir Sodio a la cámara de reacción.',
          action: 'add_reagent_1',
          instrument: '⚖️ Balanza Digital & Espátula',
          instrumentId: 'balanza',
          reagentSpec: '2.300 g de Sodio metálico Na(s) (0.10 mol)',
          substeps: [
            '1.1. Tarar el vidrio de reloj en la balanza analítica digital a 0.000 g.',
            '1.2. Extraer con espátula seca una muestra de 2.300 g de Sodio metálico (Na⁰).',
            '1.3. Transferir el Sodio al interior del matraz Erlenmeyer seco en la cámara.'
          ],
          molecularObservation: 'Ingresan átomos neutros de Sodio (Z=11, configuración [Ne] 3s¹) con 1 electrón de valencia débilmente retenido (EN = 0.93).',
          safetyRule: 'Manipular el Sodio en ambiente anhidro con pinzas/espátula; reacciona exotérmicamente con la humedad.'
        },
        {
          step: 2,
          name: 'Inyectar Reactivo B (Gas Cloro)',
          desc: 'Insuflar Gas Cloro (Cl₂) dentro del matraz con el Sodio.',
          hint: 'Observe la difusión de los átomos de Cloro dentro de la cámara.',
          action: 'add_reagent_2',
          instrument: '🧪 Matraz Erlenmeyer (250 mL)',
          instrumentId: 'matraz',
          reagentSpec: '3.545 g de Gas Cloro Cl₂(g) (0.05 mol diatómico)',
          substeps: [
            '2.1. Acoplar el conducto de alimentación de gas Cloro (Cl₂) al cuello del matraz.',
            '2.2. Inyectar de forma controlada el gas amarillo-verdoso dentro de la cámara.',
            '2.3. Verificar la difusión homogénea de las partículas de Cloro junto al Sodio.'
          ],
          molecularObservation: 'Se incorporan átomos de Cloro (Z=17, configuración [Ne] 3s² 3p⁵) con 7 electrones de valencia y alta electronegatividad (EN = 3.16).',
          safetyRule: 'Realizar la inyección en cámara cerrada; el gas Cl₂ es corrosivo e irritante para las vías respiratorias.'
        },
        {
          step: 3,
          name: 'Aplicar Calor con Mechero Bunsen',
          desc: 'Encender el mechero Bunsen para alcanzar la energía de activación.',
          hint: 'El calor acelera la agitación de los átomos hasta provocar la colisión reactiva.',
          action: 'apply_heat',
          instrument: '🔥 Mechero Bunsen & Termómetro',
          instrumentId: 'mechero',
          reagentSpec: 'Llama azul oxidante (≈ 850 °C – 1500 °C)',
          substeps: [
            '3.1. Encender el Mechero Bunsen y abrir el collarín de aire hasta obtener llama azul no luminosa.',
            '3.2. Calentar la base del matraz para suministrar la energía de activación (Ea).',
            '3.3. Monitorear el incremento de velocidad cinética y la frecuencia de choques interatómicos.'
          ],
          molecularObservation: 'El aumento térmico incrementa la energía cinética media; las colisiones superan la barrera de activación e inician el salto de electrones.',
          safetyRule: 'No tocar el cañón metálico del mechero ni acercar materiales inflamables a la zona de llama.'
        },
        {
          step: 4,
          name: 'Formación de Cristales de Sal (NaCl)',
          desc: 'Validar la transferencia de electrones y formación de la red iónica NaCl.',
          hint: 'ΔEN = 2.23 confirma la formación de un enlace iónico estable.',
          action: 'form_product',
          instrument: '🥄 Espátula & Vidrio de Reloj',
          instrumentId: 'espatula',
          reagentSpec: '5.844 g de Cloruro de Sodio cristalino NaCl(s)',
          substeps: [
            '4.1. Observar el destello de síntesis y la transferencia neta de 1e⁻ desde cada Na hacia cada Cl.',
            '4.2. Dejar enfriar el matraz y recolectar con espátula los cristales blancos cúbicos de NaCl.',
            '4.3. Comprobar en el Motor de Reacciones que ΔEN = |3.16 - 0.93| = 2.23 (Enlace Iónico).'
          ],
          molecularObservation: 'El Sodio queda como catión Na⁺ ([Ne]) y el Cloro como anión Cl⁻ ([Ne] 3s² 3p⁶ con octeto completo), unidos por fuerza electrostática.',
          safetyRule: 'Esperar el enfriamiento térmico del vidrio Pyrex antes de retirar la muestra sólida.'
        }
      ],
      quiz: [
        {
          question: '1. Según la escala de Linus Pauling, ¿cuál es el valor de ΔEN para el enlace Na-Cl?',
          options: ['0.40', '1.25', '2.23', '3.16'],
          answer: 2,
          explanation: 'EN(Cl) = 3.16 y EN(Na) = 0.93. Por ende, ΔEN = |3.16 - 0.93| = 2.23.'
        },
        {
          question: '2. Al ser ΔEN ≥ 2.0, ¿qué tipo de enlace químico se produce entre Na y Cl?',
          options: ['Enlace Covalente Polar', 'Enlace Iónico', 'Enlace Covalente Apolar', 'Enlace Metálico puro'],
          answer: 1,
          explanation: 'Valores de ΔEN iguales o mayores a 2.0 se clasifican como enlaces iónicos por transferencia de electrones.'
        },
        {
          question: '3. En esta reacción, ¿qué átomo actúa como catión (+)?',
          options: ['El Sodio (Na⁺)', 'El Cloro (Cl⁻)', 'Ambos neutros', 'El Oxígeno'],
          answer: 0,
          explanation: 'El Sodio posee baja electronegatividad y cede su único electrón de valencia, convirtiéndose en el catión Na⁺.'
        },
        {
          question: '4. ¿Por qué en el Colegio Alexander Fleming se usa el simulador para esta reacción?',
          options: [
            'Porque el gas cloro no existe',
            'Por seguridad: el gas cloro es tóxico y el sodio reacciona violentamente en laboratorios físicos',
            'Porque el colegio prohíbe la química',
            'Para no ensuciar la mesa'
          ],
          answer: 1,
          explanation: 'El simulador virtual previene riesgos por toxicidad de reactivos y quemaduras térmicas.'
        }
      ]
    },
    {
      title: 'Formación de Molécula Polar (2H₂ + O₂ → 2H₂O)',
      subtext: 'Enlace Covalente Polar con densidad electrónica asimétrica',
      equation: '2H₂(g) + O₂(g) → 2H₂O(l)',
      reactant1: 'H',
      reactant2: 'O',
      steps: [
        {
          step: 1,
          name: 'Alimentar Gas Hidrógeno (H₂)',
          desc: 'Cargar moléculas de Hidrógeno gaseoso en la cámara.',
          hint: 'El hidrógeno tiene electronegatividad 2.20.',
          action: 'add_reagent_1',
          instrument: '🧪 Matraz / Cámara de Gases',
          instrumentId: 'matraz',
          reagentSpec: '2 volúmenes de Hidrógeno H₂(g) (Proporción estequiométrica 2:1)',
          substeps: [
            '1.1. Purgar la cámara de reacción y verificar hermeticidad.',
            '1.2. Inyectar 2 volúmenes de gas Hidrógeno (H₂) ultraligero e incoloro.',
            '1.3. Observar en la vista Lewis el electrón de valencia 1s¹ de cada átomo de Hidrógeno.'
          ],
          molecularObservation: 'Ingresan átomos de Hidrógeno (Z=1, 1s¹, EN = 2.20) que requieren compartir 1 electrón para alcanzar el dueto estable del Helio.',
          safetyRule: 'El gas H₂ es altamente inflamable; mantener alejada cualquier fuente de ignición durante la carga inicial.'
        },
        {
          step: 2,
          name: 'Alimentar Gas Oxígeno (O₂)',
          desc: 'Introducir Oxígeno gaseoso en la cámara de reacción.',
          hint: 'El oxígeno tiene electronegatividad 3.44.',
          action: 'add_reagent_2',
          instrument: '💧 Dosificador / Pipeta de Gases',
          instrumentId: 'pipeta',
          reagentSpec: '1 volumen de Oxígeno O₂(g) comburente',
          substeps: [
            '2.1. Dosificar exactamente 1 volumen de gas Oxígeno (O₂) para respetar la relación 2H₂ : 1O₂.',
            '2.2. Permitir la mezcla por difusión gaseosa entre los átomos de H y O.',
            '2.3. Identificar los 6 electrones de valencia ([He] 2s² 2p⁴) en la capa externa del Oxígeno.'
          ],
          molecularObservation: 'Se incorporan átomos de Oxígeno (Z=8, EN = 3.44) con 2 electrones desapareados listos para formar dos enlaces covalentes.',
          safetyRule: 'Controlar la presión parcial de O₂ para garantizar una mezcla estequiométrica sin exceso comburente.'
        },
        {
          step: 3,
          name: 'Ignición / Chispa Energética',
          desc: 'Generar la colisión para romper los enlaces diatómicos iniciales.',
          hint: 'Los átomos se recombinan compartiendo electrones.',
          action: 'apply_heat',
          instrument: '🔥 Mechero Bunsen / Chispa Térmica',
          instrumentId: 'mechero',
          reagentSpec: 'Energía de activación térmica controlada',
          substeps: [
            '3.1. Activar la fuente térmica para suministrar la energía de activación inicial.',
            '3.2. Observar el incremento de velocidad de las partículas y las colisiones efectivas entre H y O.',
            '3.3. Verificar con el termómetro digital la liberación de energía (reacción exotérmica).'
          ],
          molecularObservation: 'Los choques energéticos vencen la repulsión electrónica inicial y permiten el solapamiento de los orbitales 1s del H con los 2p del O.',
          safetyRule: 'Realizar la ignición únicamente dentro de la cámara de simulación blindada.'
        },
        {
          step: 4,
          name: 'Síntesis Molecular de Agua (H₂O)',
          desc: 'Verificar la formación de moléculas de agua con ángulo dipolar.',
          hint: 'ΔEN = 1.24 clasifica el enlace como Covalente Polar.',
          action: 'form_product',
          instrument: '🌡️ Termómetro & Sensor de pH',
          instrumentId: 'termometro',
          reagentSpec: 'Moléculas triatómicas H₂O(l) (Ángulo 104.5° • pH = 7.0)',
          substeps: [
            '4.1. Observar cómo cada átomo de Oxígeno se enlaza simultáneamente con 2 átomos de Hidrógeno.',
            '4.2. Activar la vista "⚡ Cargas & Dipolos" para visualizar las cargas parciales δ⁻ en el Oxígeno y δ⁺ en los Hidrógenos.',
            '4.3. Comprobar el ángulo de enlace de 104.5° y el valor ΔEN = |3.44 - 2.20| = 1.24 (Covalente Polar).'
          ],
          molecularObservation: 'Se sintetizan moléculas angulares de H₂O donde los pares de electrones compartidos se desplazan más cerca del núcleo de Oxígeno.',
          safetyRule: 'El producto final obtenido es agua pura neutra (pH = 7.00), completamente inocua.'
        }
      ],
      quiz: [
        {
          question: '1. ¿Cuál es el cálculo de ΔEN para el enlace H-O en la molécula de agua?',
          options: ['3.44 - 2.20 = 1.24', '3.44 + 2.20 = 5.64', '2.20 - 1.00 = 1.20', '0.00'],
          answer: 0,
          explanation: 'ΔEN = |3.44 - 2.20| = 1.24.'
        },
        {
          question: '2. Con un ΔEN de 1.24, ¿cómo se clasifica el enlace H-O?',
          options: ['Iónico', 'Covalente Polar', 'Covalente No Polar', 'Puente de Hidrógeno puro'],
          answer: 1,
          explanation: 'Al estar entre 0.4 y 2.0, los electrones se comparten de forma asimétrica (Covalente Polar).'
        },
        {
          question: '3. ¿Hacia qué átomo se desplaza la mayor densidad de carga negativa (δ-)?',
          options: ['Hacia el Hidrógeno', 'Hacia el Oxígeno', 'Al centro exacto', 'Hacia el exterior'],
          answer: 1,
          explanation: 'El Oxígeno es más electronegativo (3.44 vs 2.20), atrayendo hacia sí la nube de electrones.'
        },
        {
          question: '4. ¿Qué ventaja ofrece la simulación molecular visual al estudiante?',
          options: [
            'Ver la formación de dipolos en tiempo real',
            'Evitar cálculos matemáticos',
            'Remplazar el examen final',
            'Apagar la computadora rápido'
          ],
          answer: 0,
          explanation: 'Permite comprender el fenómeno microscópico intangible sin requerir equipo de difracción física.'
        }
      ]
    },
    {
      title: 'Neutralización Ácido-Base (HCl + NaOH → NaCl + H₂O)',
      subtext: 'Reacción clásica de titulación con formación de sal neutra',
      equation: 'HCl(ac) + NaOH(ac) → NaCl(ac) + H₂O(l)',
      reactant1: 'Na',
      reactant2: 'Cl',
      steps: [
        {
          step: 1,
          name: 'Colocar Ácido Clorhídrico (HCl)',
          desc: 'Añadir 20 mL de solución ácida en el matraz Erlenmeyer.',
          hint: 'Solución ácida con indicador de pH.',
          action: 'add_reagent_1',
          instrument: '🧪 Matraz Erlenmeyer & Sensor pH',
          instrumentId: 'phmetro',
          reagentSpec: '20.0 mL de HCl(ac) 0.1 M (pH inicial = 1.50 Ácido)',
          substeps: [
            '1.1. Verter 20.0 mL de disolución de Ácido Clorhídrico (HCl 0.1 M) en el matraz Erlenmeyer.',
            '1.2. Introducir el electrodo del Sensor de pH digital y verificar la lectura ácida inicial (pH ≈ 1.50).',
            '1.3. Observar en la cámara la disociación completa del ácido fuerte en iones H⁺ y Cl⁻.'
          ],
          molecularObservation: 'El HCl se disocia totalmente en agua liberando protones libres H⁺ (responsables de la acidez) y aniones cloruro Cl⁻.',
          safetyRule: 'El HCl es corrosivo; usar guantes de nitrilo, gafas de seguridad y nunca pipetear con la boca.'
        },
        {
          step: 2,
          name: 'Titular con Pipeta Hidróxido de Sodio (NaOH)',
          desc: 'Gota a gota añadir NaOH hasta llegar al punto de neutralización.',
          hint: 'Observe el viraje de color hacia pH neutro.',
          action: 'add_reagent_2',
          instrument: '💧 Pipeta Graduada (10 mL)',
          instrumentId: 'pipeta',
          reagentSpec: '20.0 mL de NaOH(ac) 0.1 M (Volumen equimolar)',
          substeps: [
            '2.1. Succionar la solución valorante de Hidróxido de Sodio (NaOH 0.1 M) con la pipeta graduada y enrasar el menisco.',
            '2.2. Dosificar gota a gota el NaOH sobre el matraz que contiene el ácido HCl.',
            '2.3. Observar el ingreso de los iones sodio (Na⁺) e hidroxilo (OH⁻) a la cámara.'
          ],
          molecularObservation: 'La base fuerte NaOH aporta iones hidroxilo OH⁻ (aceptores de protones) y cationes espectadores Na⁺ en proporción 1:1.',
          safetyRule: 'El NaOH es cáustico e irritante para la piel; descargar apoyando la punta de la pipeta a 45° sin salpicar.'
        },
        {
          step: 3,
          name: 'Homogeneizar y Neutralizar la Solución',
          desc: 'Agitar suavemente el matraz para permitir la interacción molecular.',
          hint: 'Los iones H⁺ y OH⁻ forman agua inmediatamente.',
          action: 'apply_heat',
          instrument: '🧪 Matraz Erlenmeyer (Agitación Orbital)',
          instrumentId: 'matraz',
          reagentSpec: 'Agitación orbital continua • Entalpía de neutralización',
          substeps: [
            '3.1. Imprimir un movimiento circular suave al matraz Erlenmeyer para formar un vórtice homogéneo.',
            '3.2. Promover el encuentro y choque efectivo entre todos los iones H⁺ y OH⁻ en el seno del líquido.',
            '3.3. Verificar el ligero incremento térmico propio del calor de neutralización ácido-base.'
          ],
          molecularObservation: 'Los protones H⁺ colisionan de forma inmediata con los iones hidroxilo OH⁻ para combinarse covalentemente.',
          safetyRule: 'Agitar en el plano horizontal sobre la mesa sin golpear las paredes del matraz.'
        },
        {
          step: 4,
          name: 'Punto de Equivalencia y Cristalización (pH 7.0)',
          desc: 'Verificar pH neutro (7.00) y formación de NaCl + H₂O.',
          hint: 'Se obtiene salmuera neutra.',
          action: 'form_product',
          instrument: '📊 Sensor de pH & Espátula',
          instrumentId: 'phmetro',
          reagentSpec: 'NaCl(ac) + H₂O(l) en equilibrio neutro (pH = 7.00)',
          substeps: [
            '4.1. Confirmar en el Sensor de pH Digital que la solución alcanzó exactamente pH = 7.00 (Punto de Equivalencia).',
            '4.2. Observar en la cámara las moléculas de agua neutra (H₂O) formadas junto a los pares iónicos Na⁺Cl⁻.',
            '4.3. Evaporar una alícuota para inspeccionar con espátula los cristales de sal común (NaCl) resultantes.'
          ],
          molecularObservation: 'Cada par H⁺ + OH⁻ se ha transformado en una molécula neutra de H₂O ([H⁺] = [OH⁻] = 10⁻⁷ M) y los iones Na⁺ y Cl⁻ forman sal disuelta.',
          safetyRule: 'La solución neutralizada a pH 7.0 carece de peligrosidad corrosiva.'
        }
      ],
      quiz: [
        {
          question: '1. En una neutralización ácido-base, ¿cuáles son los productos típicos?',
          options: ['Sal y Agua', 'Ácido fuerte y Gas', 'Solo óxidos', 'Metales puros'],
          answer: 0,
          explanation: 'Ácido + Base → Sal + Agua (ej. HCl + NaOH → NaCl + H₂O).'
        },
        {
          question: '2. ¿Qué instrumento se usa convencionalmente para medir volúmenes con precisión en esta titulación?',
          options: ['Pipeta o Bureta', 'Mechero Bunsen', 'Lupa', 'Termómetro únicamente'],
          answer: 0,
          explanation: 'Las pipetas y buretas permiten la dosificación controlada gota a gota.'
        },
        {
          question: '3. ¿Qué pH final se alcanza en la neutralización estequiométrica completa?',
          options: ['pH = 1', 'pH = 7 (Neutro)', 'pH = 14', 'pH = 0'],
          answer: 1,
          explanation: 'La solución resultante de ácido fuerte y base fuerte es neutra con pH cercano a 7.'
        },
        {
          question: '4. ¿Cómo ayuda este simulador al Colegio Fleming?',
          options: [
            'Permite realizar prácticas de titulación sin costo de reactivos ni riesgo de derrames',
            'Descarga juegos',
            'Otorga título universitario directo',
            'Vende reactivos'
          ],
          answer: 0,
          explanation: 'Aporta factibilidad económica y operativa al eliminar reactivos fungibles.'
        }
      ]
    }
  ],

  guideEntries: [
    // UNIDAD 1: CONCEPTOS FUNDAMENTALES Y MATERIA
    {
      id: 'g-quimica-medicion',
      term: 'Química, Ramas y Medición SI',
      category: 'Materia y Medición',
      catKey: 'materia',
      formula: 'SI: kg (masa), m (longitud), K (temp), mol (cantidad)',
      desc: 'La Química estudia la composición, propiedades y transformaciones de la materia. Se divide en Química Orgánica (carbono), Inorgánica, Analítica (cualitativa y cuantitativa) y Fisicoquímica. Aplica el método científico riguroso y emplea el Sistema Internacional (SI).',
      procedure: 'Procedimiento de medición: Calibrar instrumentos antes de registrar valores, respetar las cifras significativas y reportar incertidumbres experimentales.',
      fullContent: `
        <h4>1. Definición y Ramas de la Química</h4>
        <p>La química es la ciencia experimental que estudia la materia, su estructura íntima, sus propiedades y los cambios energéticos que experimenta. Se organiza en cinco ramas principales:</p>
        <ul>
          <li><strong>Química Orgánica:</strong> Estudio de los compuestos covalentes del átomo de carbono (hidrocarburos, glúcidos, proteínas, polímeros).</li>
          <li><strong>Química Inorgánica:</strong> Estudio de los elementos y compuestos minerales que no poseen enlaces carbono-hidrógeno (óxidos, ácidos, sales, metales).</li>
          <li><strong>Química Analítica:</strong> Identificación cualitativa (¿qué hay?) y cuantitativa (¿cuánto hay?) de los componentes de una muestra.</li>
          <li><strong>Fisicoquímica:</strong> Principios físicos que rigen las reacciones químicas, termodinámica y cinética de colisiones.</li>
          <li><strong>Bioquímica:</strong> Procesos químicos que ocurren en los organismos vivos y el metabolismo celular.</li>
        </ul>
        <h4>2. El Método Científico en Ciencias Experimentales</h4>
        <p>Consta de fases ordenadas: <strong>Observación</strong> rigurosa del fenómeno, planteamiento de la <strong>Hipótesis</strong> verificable, <strong>Experimentación</strong> controlada (como en QUIMI-K), análisis de datos y formulación de <strong>Teorías o Leyes</strong> universales.</p>
        <h4>3. Unidades Fundamentales del Sistema Internacional (SI)</h4>
        <p>Masa en kilogramos (kg) o gramos (g), Longitud en metros (m), Tiempo en segundos (s), Temperatura termodinámica en Kelvin (K) donde <em>K = °C + 273.15</em>, y Cantidad de sustancia en moles (mol).</p>
      `
    },
    {
      id: 'g-materia-estados',
      term: 'La Materia y Cambios de Fase',
      category: 'Materia y Medición',
      catKey: 'materia',
      formula: 'Densidad: ρ = m / V | Presión: P = F / A',
      desc: 'Materia es todo aquello que posee masa y ocupa volumen en el espacio. Presenta estados fundamentales: Sólido, Líquido, Gaseoso y Plasma. Los cambios de fase ocurren por absorción o liberación de calor latente sin alterar la identidad química.',
      procedure: 'En el laboratorio: El mechero Bunsen suministra calor para inducir cambios de estado y aportar la energía de activación necesaria.',
      fullContent: `
        <h4>1. Propiedades Generales y Específicas</h4>
        <p><strong>Generales (Extensivas):</strong> Dependen de la cantidad de materia (masa, volumen, inercia, peso).</p>
        <p><strong>Específicas (Intensivas):</strong> No dependen de la cantidad de materia y permiten identificar una sustancia (densidad, punto de fusión, punto de ebullición, dureza, viscosidad).</p>
        <h4>2. Estados de Agregación de la Materia</h4>
        <ul>
          <li><strong>Sólido:</strong> Fuerzas de atracción intermoleculares predominan sobre las de repulsión (Fa > Fr). Forma y volumen constantes, estructura cristalina definida.</li>
          <li><strong>Líquido:</strong> Fuerzas de atracción y repulsión en equilibrio (Fa ≈ Fr). Volumen constante, pero adopta la forma del recipiente que lo contiene. Incompresible.</li>
          <li><strong>Gaseoso:</strong> Fuerzas de repulsión superan a las de atracción (Fr >> Fa). Forma y volumen variables, alta compresibilidad y difusión rápida.</li>
          <li><strong>Plasma:</strong> Gas altamente ionizado a temperaturas extremas compuesto por electrones libres e iones positivos (presente en el Sol y estrellas).</li>
        </ul>
        <h4>3. Cambios de Fase Termodinámicos</h4>
        <p><strong>Progresivos (Absorben calor):</strong> Fusión (sólido a líquido), Evaporación/Ebullición (líquido a gas) y Sublimación directa (sólido a gas).</p>
        <p><strong>Regresivos (Liberan calor):</strong> Solidificación (líquido a sólido), Condensación/Licuación (gas a líquido) y Sublimación inversa o deposición (gas a sólido).</p>
      `
    },
    {
      id: 'g-clasificacion-materia',
      term: 'Clasificación de Materia y Separación de Mezclas',
      category: 'Materia y Medición',
      catKey: 'materia',
      formula: 'Materia = Sustancias Puras (Elementos / Compuestos) + Mezclas',
      desc: 'Las sustancias puras poseen composición fija e invariable: Elementos (átomos iguales) y Compuestos (unión química de dos o más elementos). Las mezclas combinan sustancias sin enlace químico: Homogéneas (una sola fase) y Heterogéneas (fases distinguibles).',
      procedure: 'Procedimiento de filtración: Separar un precipitado insoluble tras una reacción química empleando papel de filtro cónico sobre un embudo de vidrio.',
      fullContent: `
        <h4>1. Sustancias Puras</h4>
        <ul>
          <li><strong>Elementos (Sustancias Simples):</strong> Formados por átomos del mismo número atómico (Z). No se descomponen por métodos químicos ordinarios (ej. Fe, Au, Na, O₂, Cl₂).</li>
          <li><strong>Compuestos (Sustancias Compuestas):</strong> Unión química de dos o más elementos en proporciones fijas definidas (Ley de Proust). Se separan solo por métodos químicos o electrólisis (ej. H₂O, NaCl, CO₂).</li>
        </ul>
        <h4>2. Mezclas</h4>
        <ul>
          <li><strong>Homogéneas (Disoluciones):</strong> Presentan una sola fase visible uniforme. Sus partículas son de tamaño molecular (< 1 nm), como el aire puro, agua potable o aleaciones como el bronce.</li>
          <li><strong>Heterogéneas:</strong> Presentan dos o más fases visibles distintas (suspensiones, emulsiones, coloides como leche o mayonesa).</li>
        </ul>
        <h4>3. Métodos Físicos de Separación de Mezclas</h4>
        <ul>
          <li><strong>Filtración:</strong> Separa sólidos insolubles suspendidos en un líquido mediante medio poroso.</li>
          <li><strong>Decantación:</strong> Separa líquidos inmiscibles de distinta densidad mediante embudo de decantación (ej. agua y aceite).</li>
          <li><strong>Destilación:</strong> Separa líquidos miscibles aprovechando sus diferentes puntos de ebullición.</li>
          <li><strong>Centrifugación:</strong> Acelera la sedimentación de partículas densas mediante fuerza centrífuga.</li>
        </ul>
      `
    },

    // UNIDAD 2: ESTRUCTURA ATÓMICA Y TABLA PERIÓDICA
    {
      id: 'g-atomo-modelos',
      term: 'El Átomo, Modelos y Partículas Subatómicas',
      category: 'Estructura Atómica y Tabla',
      catKey: 'atomo',
      formula: 'A = Z + n° | Carga Neta q = p⁺ - e⁻',
      desc: 'El átomo es la unidad fundamental de los elementos químicos. Está compuesto por un núcleo denso positivo (protones y neutrones) y una nube electrónica circundante (electrones). Núclidos: Isótopos (igual Z), Isóbaros (igual A) e Isótonos (igual n°).',
      procedure: 'En QUIMI-K: El motor molecular visualiza el número atómico Z, masa atómica y radios de Van der Waals obtenidos vía API de PubChem.',
      fullContent: `
        <h4>1. Evolución de los Modelos Atómicos</h4>
        <ul>
          <li><strong>John Dalton (1808):</strong> Esferas indivisibles, macizas e indestructibles.</li>
          <li><strong>J.J. Thomson (1897):</strong> Descubrió el electrón. Modelo del "budín de pasas" con carga positiva difusa y electrones incrustados.</li>
          <li><strong>Ernest Rutherford (1911):</strong> Experimento de la lámina de oro. Descubrió el núcleo atómico positivo diminuto y corteza vacía.</li>
          <li><strong>Niels Bohr (1913):</strong> Los electrones giran en órbitas circulares estacionarias con niveles cuantizados de energía.</li>
          <li><strong>Modelo Mecano-Cuántico (Schrödinger y Heisenberg):</strong> El electrón se describe mediante funciones de onda en regiones de probabilidad orbital.</li>
        </ul>
        <h4>2. Partículas Subatómicas Fundamentales</h4>
        <ul>
          <li><strong>Protón (p⁺):</strong> Carga +1.602 × 10⁻¹⁹ C, masa 1.672 × 10⁻²⁷ kg. Define el Número Atómico (Z) e identidad del elemento.</li>
          <li><strong>Neutrón (n°):</strong> Carga neutra (0), masa 1.674 × 10⁻²⁷ kg. Otorga estabilidad nuclear al reducir repulsión electrostática.</li>
          <li><strong>Electrón (e⁻):</strong> Carga -1.602 × 10⁻¹⁹ C, masa 9.109 × 10⁻³¹ kg (aprox. 1836 veces menor que el protón).</li>
        </ul>
        <h4>3. Tipos de Núclidos</h4>
        <p><strong>Isótopos:</strong> Mismo número atómico Z, diferente número de masa A (ej. Protio ¹H, Deuterio ²H, Tritio ³H).</p>
        <p><strong>Isóbaros:</strong> Mismo número de masa A, diferente Z (ej. ⁴⁰Ca y ⁴⁰Ar).</p>
        <p><strong>Isótonos:</strong> Mismo número de neutrones n° = A - Z.</p>
      `
    },
    {
      id: 'g-configuracion-cuantica',
      term: 'Zona Extranuclear y Números Cuánticos',
      category: 'Estructura Atómica y Tabla',
      catKey: 'atomo',
      formula: 'Regla del Serrucho (Aufbau) | Cuánticos: (n, l, m_l, m_s)',
      desc: 'La distribución de los electrones en los orbitales atómicos obedece a tres principios fundamentales: Principio de Aufbau (menor a mayor energía relativa), Principio de Exclusión de Pauli y Regla de Hund. Los electrones se identifican mediante cuatro números cuánticos.',
      procedure: 'Los electrones del último nivel (electrones de valencia) son los responsables directos de la reactividad y formación de enlaces en el simulador.',
      fullContent: `
        <h4>1. Los Cuatro Números Cuánticos</h4>
        <ul>
          <li><strong>Número Cuántico Principal (n):</strong> Determina el nivel de energía y el tamaño del orbital. Toma valores enteros positivos (n = 1, 2, 3, 4, 5, 6, 7).</li>
          <li><strong>Número Cuántico Secundario o Azimutal (l):</strong> Define la forma geométrica del subnivel u orbital. Toma valores desde 0 hasta n - 1:
            <br>• l = 0: Subnivel <em>s</em> (sharp, esférico, máx. 2 e⁻).
            <br>• l = 1: Subnivel <em>p</em> (principal, bilobular, máx. 6 e⁻).
            <br>• l = 2: Subnivel <em>d</em> (diffuse, tetralobular, máx. 10 e⁻).
            <br>• l = 3: Subnivel <em>f</em> (fundamental, complejo, máx. 14 e⁻).
          </li>
          <li><strong>Número Cuántico Magnético (m_l):</strong> Determina la orientación espacial del orbital ante un campo magnético. Toma valores enteros desde -l hasta +l pasando por 0.</li>
          <li><strong>Número Cuántico de Espín (m_s):</strong> Indica el sentido de rotación intrínseca del electrón sobre su eje. Valores: +1/2 (giro horario ↑) o -1/2 (giro antihorario ↓).</li>
        </ul>
        <h4>2. Principios de Distribución Electrónica</h4>
        <p><strong>Aufbau:</strong> Los electrones ocupan primero los orbitales de menor energía relativa (Er = n + l).</p>
        <p><strong>Exclusión de Pauli:</strong> Dos electrones en un mismo átomo no pueden tener los cuatro números cuánticos idénticos.</p>
        <p><strong>Regla de Hund:</strong> Al llenar orbitales de igual energía, los electrones se distribuyen con espines paralelos antes de aparearse.</p>
      `
    },
    {
      id: 'g-tabla-periodica',
      term: 'Tabla Periódica Moderna y Propiedades Periódicas',
      category: 'Estructura Atómica y Tabla',
      catKey: 'atomo',
      formula: 'Ley de Moseley: Las propiedades son función periódica de Z',
      desc: 'Organizada en 7 periodos horizontales y 18 grupos verticales, divididos en bloques s, p, d y f. Las propiedades periódicas (electronegatividad, radio atómico, energía de ionización y afinidad electrónica) varían sistemáticamente a lo largo de la tabla.',
      procedure: 'En QUIMI-K: La electronegatividad de Linus Pauling permite calcular la diferencia ΔEN en tiempo real para clasificar enlaces.',
      fullContent: `
        <h4>1. Estructura de la Tabla Periódica</h4>
        <p>Diseñada según la Ley de Moseley en base al orden creciente del número atómico (Z). Se compone de:</p>
        <ul>
          <li><strong>7 Periodos:</strong> Filas horizontales que indican el nivel de energía más externo ocupado por los electrones.</li>
          <li><strong>18 Grupos (Columnas):</strong> Elementos con configuraciones de valencia semejantes y propiedades químicas análogas:
            <br>• Grupo 1 (IA): Metales Alcalinos (Li, Na, K...)
            <br>• Grupo 2 (IIA): Metales Alcalinotérreos (Mg, Ca, Ba...)
            <br>• Grupos 3-12: Metales de Transición (bloque d)
            <br>• Grupo 17 (VIIA): Halógenos (F, Cl, Br, I...)
            <br>• Grupo 18 (VIIIA): Gases Nobles con octeto completo (He, Ne, Ar, Kr, Xe).
          </li>
        </ul>
        <h4>2. Propiedades Periódicas Clave</h4>
        <ul>
          <li><strong>Electronegatividad (EN):</strong> Capacidad de atraer el par electrónico enlazante. Crece hacia la derecha en un periodo y hacia arriba en un grupo (Flúor = 3.98, Francio = 0.7).</li>
          <li><strong>Radio Atómico:</strong> Distancia del núcleo al electrón más externo. Crece hacia abajo en un grupo y hacia la izquierda en un periodo.</li>
          <li><strong>Energía de Ionización (EI):</strong> Energía mínima requerida para arrancar el electrón más externo de un átomo gaseoso neutro.</li>
          <li><strong>Carácter Metálico:</strong> Tendencia a perder electrones (oxidación). Crece hacia la izquierda y hacia abajo.</li>
        </ul>
      `
    },

    // UNIDAD 3: ENLACES Y NOMENCLATURA INORGÁNICA
    {
      id: 'g-enlace-quimico',
      term: 'Enlace Químico y Estructuras de Lewis',
      category: 'Enlaces y Nomenclatura',
      catKey: 'enlaces',
      formula: 'ΔEN = |EN₁ - EN₂| | Octeto de Lewis (8 e⁻)',
      desc: 'Fuerzas de atracción que mantienen unidos a los átomos para lograr estabilidad de gas noble. Se clasifican según la diferencia de electronegatividad (ΔEN): Enlace Iónico (ΔEN ≥ 2.0, transferencia completa), Covalente Polar (0.4 < ΔEN < 2.0), Covalente Apolar (ΔEN ≤ 0.4) y Metálico.',
      procedure: 'Procedimiento en el simulador: Observar la transferencia electrónica en NaCl (ΔEN=2.23) vs la compartición con dipolo en H₂O (ΔEN=1.24).',
      fullContent: `
        <h4>1. Regla del Octeto y Estructura de Lewis</h4>
        <p>Propuesta por Gilbert N. Lewis. Los átomos de los grupos representativos transfieren o comparten electrones de valencia hasta completar 8 electrones en su capa exterior, alcanzando la configuración estable de un gas noble (ns² np⁶).</p>
        <h4>2. Clasificación según Linus Pauling</h4>
        <ul>
          <li><strong>Enlace Iónico (Electrovalente) [ΔEN ≥ 2.0]:</strong>
            <br>Ocurre típicamente entre un metal de baja electronegatividad (catión +) y un no metal de alta electronegatividad (anión -). Se genera una red cristalina tridimensional sólida con alto punto de fusión, duros pero quebradizos, y conductores de electricidad fundidos o disueltos en agua.
            <br><em>Ejemplo: Na (0.93) + Cl (3.16) → ΔEN = 2.23 (NaCl).</em>
          </li>
          <li><strong>Enlace Covalente Polar [0.4 < ΔEN < 2.0]:</strong>
            <br>Compartición asimétrica de electrones entre no metales. El átomo más electronegativo adquiere una densidad de carga parcial negativa (δ-) y el menos electronegativo una carga positiva (δ+), generando un momento dipolar neto.
            <br><em>Ejemplo: H (2.20) + O (3.44) → ΔEN = 1.24 (H₂O).</em>
          </li>
          <li><strong>Enlace Covalente Apolar (Puro) [ΔEN ≤ 0.4]:</strong>
            <br>Compartición equitativa y simétrica entre átomos idénticos o de electronegatividades muy similares.
            <br><em>Ejemplo: Cl₂ (ΔEN = 0.0), H₂ (ΔEN = 0.0), CH₄ (ΔEN = 0.35).</em>
          </li>
          <li><strong>Enlace Metálico:</strong>
            <br>Atracción electrostática entre una red fija de cationes metálicos y un "mar" de electrones libres deslocalizados. Explica la alta conductividad térmica, eléctrica, maleabilidad y ductilidad de los metales.
          </li>
        </ul>
      `
    },
    {
      id: 'g-nomenclatura-inorganica',
      term: 'Funciones Químicas Inorgánicas y Nomenclatura',
      category: 'Enlaces y Nomenclatura',
      catKey: 'enlaces',
      formula: 'Óxidos, Hidróxidos, Hidruros, Ácidos y Sales',
      desc: 'Reglas sistemáticas de formulación química según la IUPAC, método Stock y nomenclatura Clásica o Tradicional. Comprende funciones oxigenadas, hidrogenadas y sales provenientes de la neutralización ácido-base.',
      procedure: 'Identificación: La reacción entre un ácido y una base forma siempre una sal inorgánica más agua (ej. HCl + NaOH → NaCl + H₂O).',
      fullContent: `
        <h4>1. Sistemas de Nomenclatura</h4>
        <ul>
          <li><strong>IUPAC (Sistemática):</strong> Emplea prefijos cuantitativos griegos (mono-, di-, tri-, tetra-, penta-) según los subíndices de la fórmula (ej. CO = monóxido de carbono, CO₂ = dióxido de carbono).</li>
          <li><strong>Stock:</strong> Indica el estado de oxidación del elemento central mediante números romanos entre paréntesis (ej. FeO = óxido de hierro (II), Fe₂O₃ = óxido de hierro (III)).</li>
          <li><strong>Clásica (Tradicional):</strong> Usa prefijos y sufijos según el número de valencias: hipo-...-oso, -oso, -ico, per-...-ico.</li>
        </ul>
        <h4>2. Principales Funciones Químicas Inorgánicas</h4>
        <ul>
          <li><strong>Óxidos Básicos:</strong> Metal + Oxígeno (ej. Na₂O, CaO, FeO).</li>
          <li><strong>Óxidos Ácidos (Anhídridos):</strong> No Metal + Oxígeno (ej. SO₃, CO₂, Cl₂O₇).</li>
          <li><strong>Hidróxidos (Bases):</strong> Óxido básico + Agua → Poseen el grupo oxidrilo (OH)⁻ (ej. NaOH, Ca(OH)₂).</li>
          <li><strong>Ácidos Hidrácidos:</strong> No metal de los grupos 16 o 17 + Hidrógeno (ej. HCl(ac) = ácido clorhídrico).</li>
          <li><strong>Ácidos Oxácidos:</strong> Anhídrido + Agua (ej. H₂SO₄ = ácido sulfúrico, HNO₃ = ácido nítrico).</li>
          <li><strong>Sales Haloideas:</strong> Ácido hidrácido + Hidróxido (ej. HCl + NaOH → NaCl + H₂O).</li>
          <li><strong>Sales Oxisales:</strong> Ácido oxácido + Hidróxido (ej. H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O).</li>
        </ul>
      `
    },

    // UNIDAD 4: REACCIONES QUÍMICAS Y ESTEQUIOMETRÍA
    {
      id: 'g-reacciones-balanceo',
      term: 'Transformaciones de la Materia y Balanceo',
      category: 'Reacciones y Estequiometría',
      catKey: 'reacciones',
      formula: 'Ley de Lavoisier: Σ Masa(Reactivos) = Σ Masa(Productos)',
      desc: 'Procesos donde se rompen enlaces iniciales y se reorganizan átomos para formar nuevas sustancias con propiedades distintas. Clasificación: Síntesis, Descomposición, Desplazamiento Simple, Metátesis y Combustión. Métodos de balanceo por tanteo y Redox.',
      procedure: 'Evidencias experimentales: Desprendimiento de gas, formación de precipitado sólido, cambio de coloración y absorción/emisión de calor.',
      fullContent: `
        <h4>1. Evidencias Claras de una Reacción Química</h4>
        <p>Ocurre una reacción química cuando se observa:</p>
        <ul>
          <li>Cambio de color permanente en la disolución.</li>
          <li>Liberación o absorción neta de calor (reacciones exotérmicas vs endotérmicas).</li>
          <li>Desprendimiento de gases (burbujeo o efervescencia).</li>
          <li>Formación de un precipitado sólido insoluble en el fondo del recipiente.</li>
        </ul>
        <h4>2. Tipos de Reacciones Químicas</h4>
        <ul>
          <li><strong>Síntesis o Adición:</strong> Dos o más sustancias forman un solo producto: A + B → AB (ej. 2Na + Cl₂ → 2NaCl).</li>
          <li><strong>Descomposición:</strong> Un reactivo se divide en dos o más sustancias simples: AB → A + B (ej. 2H₂O → 2H₂ + O₂ por electrólisis).</li>
          <li><strong>Desplazamiento Simple:</strong> Un elemento activo desplaza a otro de un compuesto: A + BC → AC + B (ej. Zn + 2HCl → ZnCl₂ + H₂↑).</li>
          <li><strong>Doble Desplazamiento (Metátesis):</strong> Intercambio de iones entre dos compuestos: AB + CD → AD + CB (ej. AgNO₃ + NaCl → AgCl↓ + NaNO₃).</li>
          <li><strong>Combustión:</strong> Hidrocarburo reacciona con O₂ liberando CO₂, H₂O y gran cantidad de calor y luz.</li>
        </ul>
        <h4>3. Métodos de Balanceo de Ecuaciones</h4>
        <p><strong>Método de Tanteo (Inspección Simple):</strong> Se igualan átomos en el orden: Metales → No metales → Hidrógeno → Oxígeno.</p>
        <p><strong>Método Redox:</strong> Basado en la transferencia de electrones entre el agente reductor (se oxida, pierde electrones) y el agente oxidante (se reduce, gana electrones).</p>
      `
    },
    {
      id: 'g-estequiometria-mol',
      term: 'Cálculos Cuantitativos: El Mol y Estequiometría',
      category: 'Reacciones y Estequiometría',
      catKey: 'reacciones',
      formula: 'n = m / M | N_A = 6.022 × 10²³ partículas/mol',
      desc: 'El mol es la unidad básica del SI para medir la cantidad de sustancia. Permite vincular la escala atómica microscópica con la masa en gramos del laboratorio mediante la masa molar. Incluye cálculos de reactivo limitante y rendimiento.',
      procedure: 'Procedimiento de pesada: Utilizar balanza analítica para determinar la masa exacta de reactivo (g) y convertir a moles con n = m/M.',
      fullContent: `
        <h4>1. El Concepto de Mol y el Número de Avogadro</h4>
        <p>Un mol es la cantidad de materia que contiene exactamente tantas entidades elementales (átomos, moléculas, iones) como átomos hay en 12 gramos de Carbono-12 puro.</p>
        <p><strong>Número de Avogadro (N_A):</strong> 6.02214 × 10²³ partículas por mol.</p>
        <h4>2. Relaciones Fundamentales de Conversión</h4>
        <ul>
          <li><strong>Número de moles:</strong> n = m / M (donde m es la masa en gramos y M es la masa molar en g/mol).</li>
          <li><strong>Número de partículas:</strong> N = n × N_A.</li>
          <li><strong>Volumen Molar en C.N. (0 °C y 1 atm):</strong> 1 mol de gas ideal ocupa exactamente 22.4 Litros.</li>
        </ul>
        <h4>3. Leyes Ponderales de la Química</h4>
        <ul>
          <li><strong>Ley de Conservación de la Materia (Lavoisier):</strong> "La masa no se crea ni se destruye, solo se transforma". En una ecuación balanceada, la masa total de reactivos es idéntica a la masa total de productos.</li>
          <li><strong>Ley de las Proporciones Definidas (Proust):</strong> Al combinarse dos o más elementos para dar un compuesto determinado, lo hacen siempre en una relación ponderal constante.</li>
        </ul>
        <h4>4. Reactivo Limitante y Rendimiento</h4>
        <p><strong>Reactivo Limitante:</strong> Aquel reactivo que se consume por completo en primer lugar, deteniendo la reacción y fijando la cantidad máxima de producto posible.</p>
        <p><strong>Porcentaje de Rendimiento:</strong> % Rendimiento = (Masa Real obtenida / Masa Teórica calculada) × 100%.</p>
      `
    },
    {
      id: 'g-soluciones-ph',
      term: 'Sistemas en Disolución, Ácidos-Bases y Escala de pH',
      category: 'Reacciones y Estequiometría',
      catKey: 'reacciones',
      formula: 'M = n / V(L) | pH = -log[H⁺] | pH + pOH = 14',
      desc: 'Las disoluciones son mezclas homogéneas de soluto y solvente. Se cuantifican mediante concentraciones físicas (%m/m, %v/v) y químicas (Molaridad M). La escala de pH mide la acidez o alcalinidad en base a la concentración de iones hidronio H⁺.',
      procedure: 'Práctica 3: En la neutralización HCl + NaOH, el pH pasa de ácido (<7) a neutro (pH = 7.0) con viraje de indicador fenolftaleína.',
      fullContent: `
        <h4>1. Componentes de una Disolución Química</h4>
        <ul>
          <li><strong>Soluto:</strong> Sustancia que se dispersa o disuelve, generalmente en menor proporción.</li>
          <li><strong>Solvente (Disolvente):</strong> Medio dispersante en mayor proporción (el agua es el disolvente universal por excelencia).</li>
        </ul>
        <h4>2. Unidades de Concentración</h4>
        <ul>
          <li><strong>Porcentaje Masa en Masa (% m/m):</strong> (Masa de soluto / Masa total de solución) × 100.</li>
          <li><strong>Porcentaje Masa en Volumen (% m/v):</strong> (Gramos de soluto / mL de solución) × 100.</li>
          <li><strong>Molaridad (M):</strong> Moles de soluto por cada litro de solución: M = n_soluto / V_solución(L).</li>
        </ul>
        <h4>3. Teorías Ácido-Base</h4>
        <ul>
          <li><strong>Arrhenius:</strong> Ácido libera iones H⁺ en agua; Base libera iones OH⁻ en agua.</li>
          <li><strong>Brønsted-Lowry:</strong> Ácido es donador de protones (H⁺); Base es receptora de protones.</li>
          <li><strong>Lewis:</strong> Ácido acepta un par de electrones; Base dona un par de electrones no compartidos.</li>
        </ul>
        <h4>4. Escala de pH y Neutralización</h4>
        <p>El pH mide el potencial de hidrógeno: <strong>pH = -log[H⁺]</strong>.</p>
        <ul>
          <li>pH < 7: Disolución Ácida (alta concentración de protones).</li>
          <li>pH = 7: Disolución Neutra (ej. agua destilada a 25 °C).</li>
          <li>pH > 7: Disolución Alcalina o Básica (predominio de iones hidróxido OH⁻).</li>
        </ul>
      `
    },

    // UNIDAD 5: INTRODUCCIÓN A LA QUÍMICA ORGÁNICA
    {
      id: 'g-carbono-propiedades',
      term: 'El Átomo de Carbono y Concatenación',
      category: 'Química Orgánica',
      catKey: 'organica',
      formula: 'Hibridación: sp³ (109.5°), sp² (120°), sp (180°)',
      desc: 'El Carbono (Z=6) es el pilar de la química orgánica debido a sus propiedades únicas: Tetravalencia (capacidad fija de formar 4 enlaces covalentes) y Autosaturación (capacidad de enlazarse consigo mismo formando cadenas infinitas y anillos).',
      procedure: 'En el modelado molecular: El ángulo tetraédrico de 109.5° es responsable de la estabilidad y empaquetamiento de las macromoléculas.',
      fullContent: `
        <h4>1. Propiedades Singulares del Átomo de Carbono</h4>
        <ul>
          <li><strong>Tetravalencia:</strong> En sus compuestos orgánicos, el carbono siempre comparte 4 electrones de valencia formando cuatro enlaces covalentes estables.</li>
          <li><strong>Autosaturación (Concatenación):</strong> Habilidad excepcional para unirse a otros átomos de carbono mediante enlaces simples, dobles o triples, generando cadenas lineales, ramificadas, ciclos y anillos aromáticos.</li>
          <li><strong>Covalencia:</strong> Se une predominantemente compartiendo electrones con elementos organógenos (H, O, N, S, P).</li>
        </ul>
        <h4>2. Hibridación de Orbitales Atómicos</h4>
        <ul>
          <li><strong>Hibridación sp³ (Enlace Simple C-C):</strong> Geometría tetraédrica con ángulo de 109.5°. Forma 4 enlaces sigma (σ). Típico de los alcanos.</li>
          <li><strong>Hibridación sp² (Enlace Doble C=C):</strong> Geometría trigonal plana con ángulo de 120°. Forma 1 enlace sigma (σ) y 1 enlace pi (π). Típico de alquenos.</li>
          <li><strong>Hibridación sp (Enlace Triple C≡C):</strong> Geometría lineal con ángulo de 180°. Forma 1 enlace sigma (σ) y 2 enlaces pi (π). Típico de alquinos.</li>
        </ul>
        <h4>3. Tipos de Cadenas Carbonadas</h4>
        <p><strong>Abiertas (Acíclicas):</strong> Lineales continuas o ramificadas (con sustituyentes alquilo).</p>
        <p><strong>Cerradas (Cíclicas):</strong> Alicíclicas (cicloalcanos) y Aromáticas (basadas en el anillo bencénico C₆H₆ con resonancia electrónica).</p>
      `
    },
    {
      id: 'g-hidrocarburos-funciones',
      term: 'Hidrocarburos y Grupos Funcionales Orgánicos',
      category: 'Química Orgánica',
      catKey: 'organica',
      formula: 'Alcanos CnH₂n+2 | Alquenos CnH₂n | Alquinos CnH₂n-2',
      desc: 'Nomenclatura básica IUPAC según el número de átomos de carbono. Hidrocarburos alifáticos (alcanos, alquenos, alquinos) y principales familias oxigenadas (alcoholes, aldehídos, cetonas, ácidos carboxílicos) y nitrogenadas (aminas, amidas).',
      procedure: 'Reconocimiento de grupos funcionales: Identificar enlaces múltiples y heteroátomos (O, N) para predecir reactividad y polaridad.',
      fullContent: `
        <h4>1. Nomenclatura IUPAC de Hidrocarburos</h4>
        <p>Prefijos según número de carbonos: 1 = met-, 2 = et-, 3 = prop-, 4 = but-, 5 = pent-, 6 = hex-, 7 = hept-, 8 = oct-, 9 = non-, 10 = dec-.</p>
        <ul>
          <li><strong>Alcanos (Parafinas):</strong> Hidrocarburos saturados con enlaces simples. Fórmula general C_n H_{2n+2} (ej. Metano CH₄, Etano C₂H₆, Propano C₃H₈). Terminación en <em>-ano</em>.</li>
          <li><strong>Alquenos (Olefinas):</strong> Poseen al menos un doble enlace C=C. Fórmula C_n H_{2n} (ej. Eteno C₂H₄, Propeno C₃H₆). Terminación en <em>-eno</em>.</li>
          <li><strong>Alquinos (Acetilenos):</strong> Poseen al menos un triple enlace C≡C. Fórmula C_n H_{2n-2} (ej. Etino o acetileno C₂H₂). Terminación en <em>-ino</em>.</li>
        </ul>
        <h4>2. Familias y Grupos Funcionales Oxigenados</h4>
        <ul>
          <li><strong>Alcoholes (-OH):</strong> Grupo hidroxilo (ej. Etanol CH₃CH₂OH, alcohol antiséptico).</li>
          <li><strong>Aldehídos (-CHO):</strong> Grupo carbonilo en carbono terminal (ej. Metanal o formaldehído HCHO).</li>
          <li><strong>Cetonas (-CO-):</strong> Grupo carbonilo en carbono intermedio (ej. Propanona o acetona CH₃COCH₃).</li>
          <li><strong>Ácidos Carboxílicos (-COOH):</strong> Grupo carboxilo (ej. Ácido etanoico o acético CH₃COOH del vinagre).</li>
          <li><strong>Ésteres (-COO-):</strong> Derivados de ácidos carboxílicos, responsables de fragancias frutales.</li>
        </ul>
        <h4>3. Familias Nitrogenadas</h4>
        <p><strong>Aminas (-NH₂):</strong> Derivados del amoníaco. Carácter básico orgánico.</p>
        <p><strong>Amidas (-CONH₂):</strong> Enlace fundamental en la unión peptídica de las proteínas biológicas.</p>
      `
    },

    // UNIDAD 6: PROCEDIMIENTOS DE LABORATORIO Y BIOSEGURIDAD
    {
      id: 'g-lab-instrumentos-pipeta',
      term: 'Técnica de Pipeteo y Medición Volumétrica',
      category: 'Procedimientos de Laboratorio',
      catKey: 'laboratorio',
      formula: 'Volumen: Ajuste de menisco a ras del aforo óptico',
      desc: 'Protocolo de medición volumétrica de alta precisión. Uso de pipetas graduadas, matraces Erlenmeyer y probetas. Lectura de menisco cóncavo a la altura de los ojos para evitar errores de paralaje en disoluciones acuosas.',
      procedure: 'Paso 1 en mesa QUIMI-K: Presione el instrumento "Pipeta Graduada" para dosificar con exactitud la muestra de reactivo en el matraz.',
      fullContent: `
        <h4>1. Instrumentos Volumétricos de Mesa</h4>
        <ul>
          <li><strong>Pipeta Graduada:</strong> Instrumento de vidrio de alta precisión que permite medir volúmenes variables o transferir alícuotas exactas.</li>
          <li><strong>Matraz Erlenmeyer:</strong> Recipiente cónico con boca estrecha, ideal para mezclar soluciones por agitación manual sin riesgo de salpicaduras y realizar valoraciones.</li>
          <li><strong>Probeta Graduada:</strong> Empleada para medir volúmenes mayores cuando no se requiere extrema precisión analítica.</li>
        </ul>
        <h4>2. Técnica Paso a Paso para Pipeteo Seguro</h4>
        <ol>
          <li>Asegurarse de que la pipeta esté perfectamente limpia y seca o ambientada con la solución a medir.</li>
          <li>Utilizar siempre una <strong>pera de succión o propipeta</strong> de goma. NUNCA pipetear reactivos con la boca.</li>
          <li>Sumergir la punta de la pipeta en el líquido y aspirar suavemente hasta superar 1 o 2 cm por encima de la línea de aforo deseada.</li>
          <li>Retirar la pera y tapar rápidamente la boquilla superior con el dedo índice seco (no el pulgar).</li>
          <li>Sostener la pipeta verticalmente y colocar el aforo a la altura exacta de los ojos. Regular la presión del índice para dejar caer el líquido hasta que la base de la curva del menisco toque la línea de enrase.</li>
          <li>Trasvasar al recipiente receptor apoyando la punta inclinada a 45° contra la pared interna.</li>
        </ol>
      `
    },
    {
      id: 'g-lab-mechero-bunsen',
      term: 'Operación del Mechero Bunsen y Control de Llama',
      category: 'Procedimientos de Laboratorio',
      catKey: 'laboratorio',
      formula: 'Llama no luminosa: Combustión completa azul (≈ 1500 °C)',
      desc: 'Dispositivo estándar de calentamiento rápido en el laboratorio. Controla el flujo de gas y la entrada de aire (oxígeno) para generar una combustión limpia, minimizando el hollín y alcanzando la máxima temperatura en la zona oxidante.',
      procedure: 'Paso 3 en el simulador: Active el mechero Bunsen para entregar calor cinético a los átomos y acelerar la colisión reactiva.',
      fullContent: `
        <h4>1. Partes del Mechero Bunsen</h4>
        <p>Consta de una base pesada de sustentación, tubo vertical de combustión (cañón), entrada de gas con boquilla inyectora y collarín o virola reguladora del paso de aire.</p>
        <h4>2. Tipos de Llama y Zonas de Temperatura</h4>
        <ul>
          <li><strong>Llama Luminosa (Combustión Incompleta):</strong>
            <br>Entrada de aire cerrada. El gas no recibe suficiente oxígeno. Presenta color amarillo brillante, temperatura baja (aprox. 500-600 °C) y produce gran cantidad de hollín (carbón no combustionado que ensucia el instrumental).
          </li>
          <li><strong>Llama No Luminosa Azul (Combustión Completa):</strong>
            <br>Entrada de aire abierta adecuadamente. La combustión es total: Gas + O₂ → CO₂ + H₂O + calor. Presenta cono interno frío azul pálido y cono externo oxidante azul transparente con temperaturas de hasta 1500 °C.
          </li>
        </ul>
        <h4>3. Protocolo de Encendido Seguro</h4>
        <ol>
          <li>Comprobar que las mangueras de conexión de gas no presenten fisuras.</li>
          <li>Cerrar completamente el collarín regulador de aire antes de encender.</li>
          <li>Encender el fósforo o chispero y aproximarlo lateralmente a unos 2 cm de la boca superior del tubo.</li>
          <li>Abrir suavemente la llave de paso de gas. Jamás abrir el gas antes de tener la llama piloto encendida.</li>
          <li>Girar el collarín lentamente hasta obtener la llama azul no luminosa regulada.</li>
        </ol>
      `
    },
    {
      id: 'g-lab-bioseguridad-sga',
      term: 'Normas de Bioseguridad y Pictogramas SGA',
      category: 'Procedimientos de Laboratorio',
      catKey: 'laboratorio',
      formula: 'SGA: Sistema Globalmente Armonizado de Clasificación',
      desc: 'Conjunto de medidas preventivas orientadas a proteger la integridad física de docentes y estudiantes en el laboratorio escolar. Reconocimiento de los 9 pictogramas de peligro del SGA y protocolos de emergencia.',
      procedure: 'Regla de Oro: En disoluciones ácidas, verter SIEMPRE el ácido lentamente sobre el agua y NUNCA el agua sobre el ácido concentrado.',
      fullContent: `
        <h4>1. Equipo de Protección Personal Obligatorio (EPP)</h4>
        <ul>
          <li><strong>Bata Blanca de Algodón:</strong> Manga larga, siempre abotonada para proteger piel y ropa de derrames o salpicaduras.</li>
          <li><strong>Gafas de Seguridad con Protección Lateral:</strong> Uso continuo desde el ingreso al laboratorio hasta la salida.</li>
          <li><strong>Guantes de Nitrilo o Látex:</strong> Uso obligatorio al manipular reactivos corrosivos, cáusticos o solventes orgánicos.</li>
          <li>Calzado cerrado antideslizante y cabello largo recogido.</li>
        </ul>
        <h4>2. Pictogramas de Peligro del Sistema Globalmente Armonizado (SGA)</h4>
        <ul>
          <li><strong>Llama:</strong> Sustancias inflamables (alcoholes, éteres, gas metano).</li>
          <li><strong>Bomba Explotando:</strong> Sustancias explosivas o autorreactivas.</li>
          <li><strong>Corrosión:</strong> Sustancias que destruyen metales y provocan quemaduras dérmicas graves (ácidos como HCl, bases como NaOH).</li>
          <li><strong>Calavera con Tibias:</strong> Toxicidad aguda grave a bajas dosis por ingestión, contacto o inhalación.</li>
          <li><strong>Signo de Exclamación:</strong> Irritante ocular, dérmico o toxicidad leve.</li>
          <li><strong>Medio Ambiente:</strong> Sustancias ecotóxicas para la flora y fauna acuática.</li>
        </ul>
        <h4>3. Reglas Críticas de Convivencia y Bioseguridad</h4>
        <p>• Prohibido comer, beber o masticar chicle en el ambiente de experimentación.</p>
        <p>• No oler reactivos directamente: acercar suavemente los vapores agitando la mano hacia la nariz (abanicado).</p>
        <p>• En caso de derrame sobre la piel, lavar inmediatamente con abundante agua corriente en la pileta o ducha de emergencia por al menos 15 minutos.</p>
      `
    }
  ],

  // Salones de clase asignados al docente (Colegio Alexander Fleming)
  classrooms: [
    {
      id: '4A',
      name: '4to Año "A"',
      level: 'Secundaria - Turno Mañana',
      assignedPractice: 'Síntesis de NaCl (Enlace Iónico)',
      totalCapacity: 15,
      tutor: 'Prof. Midori Judith Castillo Peralta',
      students: [
        { name: 'Juan Pérez (Tú)', practice: 'Síntesis de NaCl', attempts: 1, score: 18, status: 'Aprobado', date: '28/10/2026 10:15' },
        { name: 'María Gómez', practice: 'Síntesis de NaCl', attempts: 2, score: 19, status: 'Aprobado', date: '28/10/2026 10:22' },
        { name: 'Carlos Ramos', practice: 'Síntesis de NaCl', attempts: 1, score: 16, status: 'Aprobado', date: '28/10/2026 11:05' },
        { name: 'Diego Mamani', practice: 'Síntesis de NaCl', attempts: 1, score: 17, status: 'Aprobado', date: '28/10/2026 11:18' },
        { name: 'Camila Torres', practice: 'Síntesis de NaCl', attempts: 2, score: 18, status: 'Aprobado', date: '28/10/2026 11:40' }
      ]
    },
    {
      id: '4B',
      name: '4to Año "B"',
      level: 'Secundaria - Turno Mañana',
      assignedPractice: 'Formación de Molécula de Agua (H₂O)',
      totalCapacity: 15,
      tutor: 'Prof. Midori Judith Castillo Peralta',
      students: [
        { name: 'Lucía Fernández', practice: 'Formación de H₂O', attempts: 1, score: 20, status: 'Aprobado', date: '28/10/2026 11:30' },
        { name: 'Mateo Quispe', practice: 'Formación de H₂O', attempts: 2, score: 15, status: 'Aprobado', date: '28/10/2026 12:10' },
        { name: 'Sofía Condori', practice: 'Formación de H₂O', attempts: 1, score: 12, status: 'Desaprobado', date: '28/10/2026 12:45' },
        { name: 'Rodrigo Vargas', practice: 'Formación de H₂O', attempts: 1, score: 16, status: 'Aprobado', date: '28/10/2026 13:02' },
        { name: 'Valeria Castro', practice: 'Formación de H₂O', attempts: 1, score: 19, status: 'Aprobado', date: '28/10/2026 13:15' }
      ]
    },
    {
      id: '5A',
      name: '5to Año "A"',
      level: 'Secundaria - Turno Tarde',
      assignedPractice: 'Neutralización Ácido-Base (HCl + NaOH)',
      totalCapacity: 12,
      tutor: 'Prof. Midori Judith Castillo Peralta',
      students: [
        { name: 'Alejandro Morales', practice: 'Neutralización Ácido-Base', attempts: 1, score: 19, status: 'Aprobado', date: '29/10/2026 08:30' },
        { name: 'Gabriela Zegarra', practice: 'Neutralización Ácido-Base', attempts: 1, score: 20, status: 'Aprobado', date: '29/10/2026 08:45' },
        { name: 'Sebastián Huanca', practice: 'Neutralización Ácido-Base', attempts: 2, score: 17, status: 'Aprobado', date: '29/10/2026 09:10' },
        { name: 'Daniela Cáceres', practice: 'Neutralización Ácido-Base', attempts: 1, score: 18, status: 'Aprobado', date: '29/10/2026 09:25' }
      ]
    }
  ],

  // Evaluaciones y Cuestionarios diseñados por el docente (con control de salones y bloqueo de edición)
  evaluations: [
    {
      id: 'eval-1',
      title: 'Examen Práctico: Titulación Ácido-Base de HCl con NaOH',
      evalType: 'lab2d',
      topic: 'Neutralización Ácido-Base',
      description: 'Determinar el punto de equivalencia titulando una alícuota de 25 mL de HCl 0.1 M con NaOH 0.1 M usando fenolftaleína. Se debe medir el volumen gastado exacto y alcanzar un pH neutro (~7.00) con viraje de incoloro a rosa persistente.',
      targetClassrooms: ['4A'], // Asignado exclusivamente a 4to Año "A"
      status: 'published', // 'published' = Enviado a Salón (Protegido contra modificaciones)
      createdAt: '28/10/2026 09:30',
      publishedAt: '28/10/2026 10:00',
      allowedInstruments: ['burette', 'erlenmeyer', 'beaker', 'balance', 'ph_meter'],
      allowedReagents: ['h2o', 'hcl', 'naoh', 'phenolphthalein'],
      questions: [],
      submissions: [
        {
          studentId: 'u_student_1',
          studentName: 'Juan Pérez',
          classroomId: '4A',
          classroomName: '4to Año "A"',
          topic: 'Neutralización Ácido-Base',
          problemStatement: 'Determinar el punto de equivalencia titulando una alícuota de 25 mL de HCl 0.1 M con NaOH 0.1 M usando fenolftaleína. Se debe medir el volumen gastado exacto y alcanzar un pH neutro (~7.00) con viraje de incoloro a rosa persistente.',
          score: 18,
          letterGrade: 'AD',
          date: '28/10/2026 10:15',
          finalPh: '7.00',
          volumeAddedMl: '24.8',
          temperature: '24.8 °C',
          reactionEquation: 'HCl + NaOH → NaCl + H₂O',
          phenomenonObservation: 'Viraje persistente a rosa pálido. Solución neutralizada.',
          verdict: '✅ Objetivo cumplido: Neutralización estequiométrica precisa con error relativo < 1%.',
          rubricDetails: [
            { criteria: '1. Neutralización estequiométrica precisa (pH final ~ 7.0)', score: 6, maxScore: 6, feedback: 'Excelente neutralización volumétrica con punto de equivalencia exacto.' },
            { criteria: '2. Volumen titulante empleado (cercanía a 25.0 mL)', score: 5, maxScore: 5, feedback: 'Gasto de 24.8 mL (error relativo < 1%).' },
            { criteria: '3. Reconocimiento de viraje de indicador (Fenolftaleína)', score: 4, maxScore: 5, feedback: 'Detección correcta de cambio rosa pálido persistente.' },
            { criteria: '4. Buenas prácticas de laboratorio y pesaje digital', score: 3, maxScore: 4, feedback: 'Uso de tara y manipulación adecuada de cristalería.' }
          ]
        },
        {
          studentId: 'u_student_2',
          studentName: 'María Gómez',
          classroomId: '4A',
          classroomName: '4to Año "A"',
          topic: 'Neutralización Ácido-Base',
          problemStatement: 'Determinar el punto de equivalencia titulando una alícuota de 25 mL de HCl 0.1 M con NaOH 0.1 M usando fenolftaleína. Se debe medir el volumen gastado exacto y alcanzar un pH neutro (~7.00) con viraje de incoloro a rosa persistente.',
          score: 19,
          letterGrade: 'AD',
          date: '28/10/2026 10:22',
          finalPh: '7.10',
          volumeAddedMl: '25.0',
          temperature: '25.0 °C',
          reactionEquation: 'HCl + NaOH → NaCl + H₂O',
          phenomenonObservation: 'Viraje exacto de incoloro a rosa grosella suave en la gota límite.',
          verdict: '✅ Objetivo cumplido: Volumen estequiométrico ideal y pH neutro alcanzados.',
          rubricDetails: [
            { criteria: '1. Neutralización estequiométrica precisa (pH final ~ 7.0)', score: 6, maxScore: 6, feedback: 'Punto de equivalencia alcanzado con precisión micrométrica.' },
            { criteria: '2. Volumen titulante empleado (cercanía a 25.0 mL)', score: 5, maxScore: 5, feedback: 'Volumen ideal de 25.0 mL vertido exactamente.' },
            { criteria: '3. Reconocimiento de viraje de indicador (Fenolftaleína)', score: 5, maxScore: 5, feedback: 'Viraje perfecto registrado al primer cambio de tonalidad.' },
            { criteria: '4. Buenas prácticas de laboratorio y pesaje digital', score: 3, maxScore: 4, feedback: 'Correcta lectura de menisco inferior.' }
          ]
        }
      ]
    },
    {
      id: 'eval-2',
      title: 'Práctica Calificada: Geometría Molecular y Enlaces en 3D',
      evalType: 'molecular3d',
      topic: 'Formación de Molécula de Agua (H₂O)',
      description: 'Modelar en el visor molecular 3D la unión covalente polar entre 2 átomos de Hidrógeno y 1 de Oxígeno, analizando la diferencia de electronegatividad y la geometría angular resultante.',
      targetClassrooms: ['4B', '5A'], // Asignado a múltiples salones (4to B y 5to A)
      status: 'draft', // 'draft' = Borrador (Permite seguir modificando)
      createdAt: '29/10/2026 11:15',
      publishedAt: null,
      allowedInstruments: ['erlenmeyer', 'beaker'],
      allowedReagents: ['h2o'],
      questions: [],
      submissions: []
    },
    {
      id: 'eval-3',
      title: 'Evaluación Teórica: Enlace Iónico y Síntesis de NaCl',
      evalType: 'quiz',
      topic: 'Síntesis de Cloruro de Sodio (Na + Cl → NaCl)',
      description: 'Cuestionario conceptual sobre transferencia de electrones, regla del octeto y diferencia de electronegatividad de Pauling en la formación de sales iónicas.',
      targetClassrooms: ['4A', '4B'],
      status: 'published',
      createdAt: '30/10/2026 08:30',
      publishedAt: '30/10/2026 08:45',
      allowedInstruments: [],
      allowedReagents: [],
      questions: [
        {
          question: '1. ¿Cuál es la diferencia de electronegatividad (ΔEN) aproximada entre el Sodio (0.93) y el Cloro (3.16) según la escala de Pauling?',
          options: ['0.45 (Covalente Apolar)', '1.24 (Covalente Polar)', '2.23 (Enlace Iónico)', '0.00 (Metálico)'],
          answer: 2
        },
        {
          question: '2. En la formación del NaCl, ¿qué ocurre con el electrón de valencia del átomo de Sodio (Na)?',
          options: ['Se comparte equitativamente con el Cloro', 'Se transfiere completamente hacia el Cloro formando iones Na⁺ y Cl⁻', 'Permanece libre sin interactuar', 'Se destruye al aplicar calor'],
          answer: 1
        },
        {
          question: '3. ¿Cuál es la ecuación química correctamente balanceada para la síntesis de cloruro de sodio?',
          options: ['Na + Cl → NaCl₂', '2Na(s) + Cl₂(g) → 2NaCl(s)', 'Na₂ + Cl → Na₂Cl', 'Na(s) + 2Cl₂(g) → NaCl₄'],
          answer: 1
        },
        {
          question: '4. ¿Qué propiedad física caracteriza al compuesto iónico resultante NaCl a temperatura ambiente?',
          options: ['Es un gas incoloro insoluble', 'Forma una red cristalina sólida de alto punto de fusión', 'Es un líquido volátil a 25 °C', 'No conduce electricidad ni siquiera disuelto en agua'],
          answer: 1
        }
      ],
      submissions: []
    },
    {
      id: 'eval-4',
      title: 'Examen Práctico 2D: Síntesis de Sal Común (Na + Cl)',
      evalType: 'lab2d',
      topic: 'Síntesis de Cloruro de Sodio (Na + Cl → NaCl)',
      description: 'Realizar la reacción controlada entre Sodio metálico y Cloro en la mesa virtual 2D aplicando activación térmica con el Mechero Bunsen y verificando la temperatura.',
      targetClassrooms: ['4A', '4B'],
      status: 'published',
      createdAt: '01/11/2026 09:00',
      publishedAt: '01/11/2026 09:15',
      allowedInstruments: ['beaker', 'bunsen', 'balance', 'spatula', 'thermometer'],
      allowedReagents: ['na', 'cl', 'h2o'],
      questions: [],
      submissions: []
    },
    {
      id: 'eval-5',
      title: 'Evaluación Teórica: Enlace Covalente Polar y Agua (H₂O)',
      evalType: 'quiz',
      topic: 'Formación de Molécula Polar (2H₂ + O₂ → 2H₂O)',
      description: 'Evalúa la comprensión de compartición asimétrica de electrones, dipolos eléctricos y geometría molecular angular del agua.',
      targetClassrooms: ['4B', '5A'],
      status: 'published',
      createdAt: '02/11/2026 10:15',
      publishedAt: '02/11/2026 10:30',
      allowedInstruments: [],
      allowedReagents: [],
      questions: [
        {
          question: '1. ¿Qué tipo de enlace químico une a los átomos de Hidrógeno (EN=2.20) y Oxígeno (EN=3.44) en el H₂O?',
          options: ['Enlace Iónico', 'Enlace Covalente Polar (ΔEN = 1.24)', 'Enlace Covalente Apolar', 'Enlace Metálico'],
          answer: 1
        },
        {
          question: '2. ¿Qué geometría molecular y ángulo de enlace presenta la molécula de agua (H₂O)?',
          options: ['Lineal de 180°', 'Trigonal plana de 120°', 'Angular de aproximadamente 104.5°', 'Tetraédrica perfecta de 109.5°'],
          answer: 2
        },
        {
          question: '3. ¿Por qué la molécula de agua posee un dipolo eléctrico permanente?',
          options: ['Porque el Oxígeno atrae con mayor fuerza los electrones compartidos (δ⁻) que el Hidrógeno (δ⁺)', 'Porque el Hidrógeno es más electronegativo que el Oxígeno', 'Porque no tiene pares de electrones libres', 'Porque es un compuesto iónico puro'],
          answer: 0
        },
        {
          question: '4. ¿Cuál es la ecuación balanceada de síntesis del agua líquida?',
          options: ['H₂ + O₂ → H₂O', '2H₂(g) + O₂(g) → 2H₂O(l)', 'H + O → HO', '2H₂(g) + 2O₂(g) → 2H₂O₂(l)'],
          answer: 1
        }
      ],
      submissions: []
    },
    {
      id: 'eval-6',
      title: 'Evaluación Teórica: Titulación Ácido-Base y Escala de pH',
      evalType: 'quiz',
      topic: 'Neutralización Ácido-Base (HCl + NaOH → NaCl + H₂O)',
      description: 'Cuestionario sobre volumetría, lectura de menisco en bureta, indicador fenolftaleína y cálculo de punto de equivalencia.',
      targetClassrooms: ['4A', '5A'],
      status: 'published',
      createdAt: '03/11/2026 11:00',
      publishedAt: '03/11/2026 11:10',
      allowedInstruments: [],
      allowedReagents: [],
      questions: [
        {
          question: '1. ¿Qué productos se forman al neutralizar ácido clorhídrico (HCl) con hidróxido de sodio (NaOH)?',
          options: ['Cloruro de sodio (NaCl) y agua (H₂O)', 'Gas hidrógeno (H₂) y óxido de sodio', 'Solo agua pura sin sales', 'Ácido carbónico y sodio metálico'],
          answer: 0
        },
        {
          question: '2. ¿Qué cambio de color indica el punto final de la titulación al usar fenolftaleína en medio básico?',
          options: ['De azul a amarillo', 'De incoloro a rosa tenue persistente', 'De rojo intenso a verde', 'No cambia de color nunca'],
          answer: 1
        },
        {
          question: '3. Al titular 25.0 mL de HCl 0.1 M con NaOH 0.1 M, ¿en qué volumen de NaOH se alcanza el punto de equivalencia (pH = 7.0)?',
          options: ['12.5 mL', '25.0 mL', '50.0 mL', '5.0 mL'],
          answer: 1
        },
        {
          question: '4. ¿Cómo se debe leer correctamente el nivel de líquido (menisco) en una bureta graduada?',
          options: ['Por encima de la parte superior del menisco', 'A la altura de los ojos, alineado con la base inferior del menisco', 'Mirando desde arriba en ángulo de 45°', 'Agitando la bureta mientras se lee'],
          answer: 1
        }
      ],
      submissions: []
    },
    {
      id: 'eval-7',
      title: 'Examen Práctico 2D: Punto de Ebullición y Control Térmico',
      evalType: 'lab2d',
      topic: 'Determinación de Punto de Ebullición y Destilación',
      description: 'Calentar una muestra en matraz Erlenmeyer con Mechero Bunsen monitoreando continuamente con el termómetro digital hasta registrar el cambio de fase.',
      targetClassrooms: ['5A'],
      status: 'published',
      createdAt: '04/11/2026 15:00',
      publishedAt: '04/11/2026 15:10',
      allowedInstruments: ['erlenmeyer', 'beaker', 'bunsen', 'thermometer'],
      allowedReagents: ['h2o'],
      questions: [],
      submissions: []
    }
  ],
});
