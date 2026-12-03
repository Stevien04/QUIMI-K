/**
 * QUIMI-K · Instrumentos virtuales y su uso guiado.
 * Agrega sus funciones al objeto App, definido en app.js.
 */
Object.assign(App, {
  // ================= RF008 & RF009: HERRAMIENTAS VIRTUALES Y USO GUIADO =================
  TOOL_GUIDES_DB: {
    burette: {
      id: 'burette',
      name: 'Soporte Universal con Bureta Graduada (50 mL)',
      category: 'Volumétrico de Precisión',
      icon: '💧',
      capacity: '50 mL (Resolución ±0.02 mL)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="44" y="8" width="12" height="70" rx="2" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><rect x="46" y="24" width="8" height="54" fill="#38bdf8" opacity="0.75"/><line x1="52" y1="16" x2="56" y2="16" stroke="#0369a1" stroke-width="1"/><line x1="50" y1="26" x2="56" y2="26" stroke="#0369a1" stroke-width="1.2"/><line x1="52" y1="36" x2="56" y2="36" stroke="#0369a1" stroke-width="1"/><line x1="50" y1="46" x2="56" y2="46" stroke="#0369a1" stroke-width="1.2"/><polygon points="45,78 55,78 52,88 48,88" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/><rect x="41" y="79" width="18" height="4" rx="2" fill="#ef4444"/><circle cx="50" cy="94" r="2" fill="#0284c7"/><rect x="24" y="6" width="5" height="88" fill="#334155"/><rect x="14" y="92" width="36" height="6" rx="2" fill="#1e293b"/><line x1="29" y1="20" x2="44" y2="20" stroke="#475569" stroke-width="2.5"/><line x1="29" y1="60" x2="44" y2="60" stroke="#475569" stroke-width="2.5"/></svg>`,
      correctUsage: [
        'Fijación vertical: Asegurar la bureta con la doble nuez al soporte universal en posición perfectamente vertical.',
        'Purga de burbujas: Llenar por encima del aforo cero y abrir brevemente la llave para expulsar bolsas de aire de la punta.',
        'Enrase del menisco: Ajustar el volumen tangencial inferior de la curva del líquido a la altura de los ojos.',
        'Dispensación controlada: Abrazar el cilindro con la mano no dominante para regular la llave de teflón mientras se agita el matraz.'
      ],
      hazards: [
        'Rotura del tubo de vidrio por exceso de torque en las pinzas metálicas.',
        'Proyecciones de titulante cáustico (NaOH) o ácido concentrado al purgar bruscamente.',
        'Derrame sobre la mesa si se recarga la bureta con la llave de teflón abierta.'
      ],
      sgaCodes: ['SGA05 Corrosivo', 'SGA07 Toxicidad aguda'],
      ppe: ['🥽 Gafas de seguridad', '🧤 Guantes de nitrilo', '🥼 Mandil de laboratorio'],
      goldenRule: 'Nunca fuerce la llave si está trabada y enjuague siempre con agua destilada al finalizar la titulación.'
    },
    erlenmeyer: {
      id: 'erlenmeyer',
      name: 'Matraz Erlenmeyer (250 mL)',
      category: 'Titulación y Reacción',
      icon: '⚗️',
      capacity: '250 mL (Pyrex borosilicato)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="90" rx="35" ry="6" fill="#cbd5e1"/><path d="M44 14 L56 14 L56 38 L80 84 A6 6 0 0 1 75 90 L25 90 A6 6 0 0 1 20 84 L44 38 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><ellipse cx="50" cy="14" rx="7" ry="2.5" fill="#f8fafc" stroke="#0284c7" stroke-width="1.5"/><path d="M28 72 L72 72 L76 86 Q50 92 24 86 Z" fill="#38bdf8" opacity="0.85"/><circle cx="42" cy="78" r="2" fill="#ffffff" opacity="0.8"/><circle cx="58" cy="81" r="2.5" fill="#ffffff" opacity="0.8"/><line x1="54" y1="52" x2="62" y2="52" stroke="#0369a1" stroke-width="1.5"/><line x1="58" y1="65" x2="68" y2="65" stroke="#0369a1" stroke-width="1.5"/></svg>`,
      correctUsage: [
        'Inspección visual: Verificar que la base y cuello del vidrio Pyrex no presenten fisuras antes de verter.',
        'Sujeción correcta: Tomar el matraz por el tercio superior del cuello usando los dedos pulgar e índice.',
        'Agitación orbital: Describir giros suaves de muñeca sin despegar la base para crear un vórtice sin salpicaduras.',
        'Detección de viraje: Colocar sobre fondo o loseta blanca para notar el cambio de color de indicadores.'
      ],
      hazards: [
        'PROHIBIDO calentar cerrado herméticamente con tapón (estallido violento por sobrepresión).',
        'Choque térmico por apoyar el fondo caliente directamente sobre la encimera fría o húmeda.'
      ],
      sgaCodes: ['SGA07 Irritante'],
      ppe: ['🥽 Gafas de seguridad', '🧤 Guantes térmicos (si calienta)', '🥼 Mandil'],
      goldenRule: 'Deje enfriar sobre rejilla con asbesto y nunca apunte la boca abierta hacia el rostro.'
    },
    beaker: {
      id: 'beaker',
      name: 'Vaso de precipitados (250 mL)',
      category: 'Contención y Disolución',
      icon: '🥛',
      capacity: '250 mL (Aproximado ±5%)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="90" rx="30" ry="5" fill="#cbd5e1"/><path d="M24 16 L20 18 L24 20 L24 84 A6 6 0 0 0 30 90 L70 90 A6 6 0 0 0 76 84 L76 16 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><ellipse cx="50" cy="16" rx="26" ry="4" fill="#f8fafc" stroke="#0284c7" stroke-width="1.5"/><rect x="26" y="44" width="48" height="42" rx="4" fill="#60a5fa" opacity="0.85"/><ellipse cx="50" cy="44" rx="24" ry="3.5" fill="#93c5fd"/><line x1="60" y1="36" x2="72" y2="36" stroke="#0369a1" stroke-width="1.5"/><line x1="55" y1="52" x2="72" y2="52" stroke="#ffffff" stroke-width="1.5"/><line x1="55" y1="68" x2="72" y2="68" stroke="#ffffff" stroke-width="1.5"/><line x1="30" y1="10" x2="66" y2="88" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/></svg>`,
      correctUsage: [
        'Disolución: Emplear varilla de vidrio para agitar mezclas sin golpear el fondo del vaso.',
        'Vertido sin derrames: Apoyar la varilla de vidrio en el pico vertedor para guiar el flujo laminar.',
        'Uso no volumétrico: No utilizar las líneas graduadas para mediciones analíticas exactas (error de ±5%).'
      ],
      hazards: [
        'Salpicaduras químicas al verter líquidos rápidamente sin varilla guía.',
        'Ebullición violenta y proyecciones si se calienta sin perlas o núcleos de ebullición.'
      ],
      sgaCodes: ['SGA05 Corrosivo (con ácidos/bases)'],
      ppe: ['🥽 Gafas protectoras', '🧤 Guantes de nitrilo', '🥼 Mandil'],
      goldenRule: 'Nunca añada agua sobre ácido concentrado: vierta siempre ácido sobre agua lentamente.'
    },
    graduated_cylinder: {
      id: 'graduated_cylinder',
      name: 'Probeta graduada (100 mL)',
      category: 'Medición Rápida de Volumen',
      icon: '📏',
      capacity: '100 mL (Resolución ±0.5 mL)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="26,94 74,94 68,88 32,88" fill="#475569"/><rect x="40" y="12" width="20" height="76" rx="2" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/><rect x="42" y="38" width="16" height="50" fill="#38bdf8" opacity="0.8"/><ellipse cx="50" cy="38" rx="8" ry="2" fill="#7dd3fc"/><line x1="48" y1="24" x2="58" y2="24" stroke="#0369a1" stroke-width="1.5"/><line x1="50" y1="34" x2="58" y2="34" stroke="#0369a1" stroke-width="1"/><line x1="48" y1="44" x2="58" y2="44" stroke="#0369a1" stroke-width="1.5"/><line x1="50" y1="54" x2="58" y2="54" stroke="#0369a1" stroke-width="1"/><line x1="48" y1="64" x2="58" y2="64" stroke="#0369a1" stroke-width="1.5"/><line x1="50" y1="74" x2="58" y2="74" stroke="#0369a1" stroke-width="1"/><rect x="36" y="10" width="28" height="4" rx="2" fill="#f87171" opacity="0.85"/></svg>`,
      correctUsage: [
        'Nivelación horizontal: Colocar sobre una mesa firme y horizontal antes de realizar cualquier lectura.',
        'Llenado por pared: Inclinar suavemente y dejar resbalar el líquido para evitar turbulencia y espuma.',
        'Lectura tangencial: Alinear la vista horizontalmente con el menisco cóncavo (evitar error de paralaje).'
      ],
      hazards: [
        'Vuelco y rotura fácil por base estrecha (mantenga el anillo de parachoques cerca de la boca).',
        'PROHIBIDO calentar directamente al mechero (el vidrio grueso se quiebra por choque térmico).'
      ],
      sgaCodes: ['SGA07 Irritante'],
      ppe: ['🥽 Gafas de seguridad', '🥼 Mandil cerrado'],
      goldenRule: 'Nunca prepare reacciones exotérmicas dentro de una probeta graduada.'
    },
    test_tubes: {
      id: 'test_tubes',
      name: 'Tubos de ensayo con gradilla',
      category: 'Microescala y Cualitativo',
      icon: '🧪',
      capacity: '20 mL por tubo',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="78" width="64" height="12" rx="3" fill="#d97706"/><rect x="22" y="44" width="8" height="34" fill="#b45309"/><rect x="70" y="44" width="8" height="34" fill="#b45309"/><rect x="18" y="40" width="64" height="6" rx="2" fill="#d97706"/><rect x="34" y="16" width="12" height="62" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><rect x="35" y="42" width="10" height="32" rx="4" fill="#38bdf8" opacity="0.85"/><rect x="54" y="20" width="12" height="58" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><rect x="55" y="50" width="10" height="24" rx="4" fill="#f59e0b" opacity="0.85"/></svg>`,
      correctUsage: [
        'Soporte en gradilla: Mantener los tubos colocados en los orificios verticales de la gradilla.',
        'Volumen de seguridad: Llenar como máximo un tercio (1/3) de la altura para permitir mezcla adecuada.',
        'Calentamiento con pinza: Usar pinzas de madera en el tercio superior e inclinar a 45° con movimiento continuo.',
        'Orientación de la boca: Apuntar la boca del tubo hacia una pared sin personas presentes.'
      ],
      hazards: [
        'Proyección repentina de líquido hirviendo hacia el rostro ("bumping").',
        'Quemaduras en dedos si se toma con la mano desnuda mientras se calienta.'
      ],
      sgaCodes: ['SGA07 Irritante', 'SGA05 Corrosivo'],
      ppe: ['🥽 Gafas con protección lateral', '🧤 Guantes de nitrilo', '🪵 Pinza de madera'],
      goldenRule: 'Nunca mire directamente al interior de un tubo por su abertura superior.'
    },
    pipette: {
      id: 'pipette',
      name: 'Pipeta graduada con propipeta',
      category: 'Transferencia Exacta',
      icon: '💉',
      capacity: '10 mL (Resolución ±0.05 mL)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="18" r="12" fill="#ef4444" stroke="#b91c1c" stroke-width="1.5"/><rect x="47" y="30" width="6" height="52" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><rect x="48" y="46" width="4" height="36" fill="#38bdf8"/><line x1="49" y1="40" x2="52" y2="40" stroke="#0369a1" stroke-width="1"/><line x1="48" y1="50" x2="52" y2="50" stroke="#dc2626" stroke-width="1.5"/><line x1="49" y1="60" x2="52" y2="60" stroke="#0369a1" stroke-width="1"/><polygon points="47,82 53,82 51,94 49,94" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/><circle cx="50" cy="97" r="1.5" fill="#0284c7"/></svg>`,
      correctUsage: [
        'Ambientación: Enjuagar las paredes internas con una porción pequeña del reactivo a medir.',
        'Succión con propipeta: Emplear la pera de goma de 3 vías (válvulas A, S y E) para aspirar el líquido.',
        'Enrase exacto: Dejar descender el menisco hasta la marca de aforo manteniendo los ojos en línea recta.',
        'Descarga apoyada: Apoyar la punta a 45° sobre la pared del vaso receptor; no soplar la última gota retenida.'
      ],
      hazards: [
        'PROHIBICIÓN ESTRICTA: Jamás succione o aspire con la boca (peligro mortal de intoxicación).',
        'Rotura del vidrio y corte en las manos al insertar la propipeta ejerciendo fuerza indebida.'
      ],
      sgaCodes: ['SGA06 Tóxico', 'SGA05 Corrosivo'],
      ppe: ['🥽 Gafas de seguridad', '🧤 Guantes de nitrilo', '🔴 Propipeta de 3 vías'],
      goldenRule: 'Toda pipeta debe manejarse siempre con dispositivo de succión mecánica o de goma.'
    },
    digital_balance: {
      id: 'digital_balance',
      name: 'Balanza analítica digital',
      category: 'Gravimétrico y Pesaje',
      icon: '⚖️',
      capacity: 'Precisión ±0.01 g',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="48" width="64" height="38" rx="6" fill="#334155" stroke="#1e293b" stroke-width="2"/><ellipse cx="50" cy="44" rx="24" ry="4" fill="#cbd5e1" stroke="#94a3b8" stroke-width="1.5"/><rect x="48" y="44" width="4" height="6" fill="#64748b"/><rect x="28" y="58" width="44" height="16" rx="3" fill="#0f172a"/><text x="50" y="70" font-family="monospace" font-size="9" font-weight="bold" fill="#38bdf8" text-anchor="middle">0.00 g</text><rect x="22" y="77" width="10" height="6" rx="2" fill="#2563eb"/><text x="27" y="82" font-size="4" font-weight="bold" fill="#ffffff" text-anchor="middle">TARA</text></svg>`,
      correctUsage: [
        'Nivelación y encendido: Comprobar la burbuja de nivelación en el centro antes de encender.',
        'Contenedor porta-muestra: Situar un vaso limpio, vidrio de reloj o papel satinado en el centro del plato.',
        'Función TARA: Pulsar [TARA] para restar el peso del recipiente y llevar el visor digital a 0.00 g.',
        'Dosificación con espátula: Añadir el reactivo sólido en porciones milimétricas y cerrar las puertas cortaviento.'
      ],
      hazards: [
        'Corrosión química del sensor si se vierten sales o reactivos directamente en el plato metálico.',
        'Error por corrientes de convección si se pesan recipientes calientes (dejar enfriar primero).'
      ],
      sgaCodes: ['SGA07 Irritante'],
      ppe: ['🥽 Gafas de seguridad', '🧤 Guantes limpios', '🥄 Espátula inoxidable'],
      goldenRule: 'Nunca deposite sustancias químicas sin recipiente y limpie el plato con brocha suave.'
    },
    digital_thermometer: {
      id: 'digital_thermometer',
      name: 'Termómetro digital (-20 a 150 °C)',
      category: 'Medición Física Térmica',
      icon: '🌡️',
      capacity: 'Rango -20 a 150 °C (±0.1 °C)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="36" y="10" width="28" height="42" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/><rect x="42" y="16" width="16" height="12" rx="2" fill="#000000"/><text x="50" y="25" font-family="monospace" font-size="7" font-weight="bold" fill="#f87171" text-anchor="middle">22.5°</text><circle cx="50" cy="38" r="3" fill="#ef4444"/><rect x="48" y="52" width="4" height="38" rx="2" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/><polygon points="48,88 52,88 50,95" fill="#ef4444"/></svg>`,
      correctUsage: [
        'Inmersión suspendida: Sumergir la sonda de acero en el centro del líquido sin tocar el fondo ni las paredes.',
        'Estabilización: Aguardar de 15 a 20 segundos hasta que la lectura digital se estabilice.',
        'Limpieza posterior: Enjuagar la sonda con chorro de agua destilada y secar con papel absorbente.'
      ],
      hazards: [
        'Daño o quiebre si se emplea como varilla de agitación para disolver sólidos.',
        'Fusión de la carcasa de polímero si se coloca demasiado cerca de la llama del mechero.'
      ],
      sgaCodes: ['SGA00 Físico'],
      ppe: ['🥽 Gafas de seguridad', '🧤 Guantes aislantes'],
      goldenRule: 'Use varillas de vidrio para agitar, nunca el sensor del termómetro.'
    },
    ph_meter: {
      id: 'ph_meter',
      name: 'pH-metro digital y tiras reactivas',
      category: 'Análisis Electroquímico',
      icon: '📟',
      capacity: 'Rango 0 - 14 pH (±0.01 pH)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="18" width="30" height="56" rx="5" fill="#1e293b" stroke="#0f172a" stroke-width="1.5"/><rect x="24" y="24" width="22" height="14" rx="2" fill="#000000"/><text x="35" y="34" font-family="monospace" font-size="8" font-weight="bold" fill="#4ade80" text-anchor="middle">7.00</text><path d="M35 74 Q35 88 52 88 T68 70" fill="none" stroke="#475569" stroke-width="2.5"/><rect x="64" y="24" width="8" height="54" rx="2" fill="#e2e8f0" stroke="#334155" stroke-width="1.2"/><circle cx="68" cy="80" r="4" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/></svg>`,
      correctUsage: [
        'Calibración en 2 puntos: Ajustar con tampones buffer patrón pH 7.00 (neutro) y pH 4.00 (ácido).',
        'Enjuague riguroso: Lavar el electrodo con agua destilada entre lecturas y secar tocando suavemente.',
        'Medición en reposo: Sumergir el bulbo en la disolución y esperar a que el sensor fije el valor.',
        'Almacenamiento húmedo: Guardar con el capuchón humedecido en solución electrolítica de KCl 3M.'
      ],
      hazards: [
        'Rotura irreparable de la finísima membrana esférica de vidrio por impactos con vasos.',
        'Pérdida irreversible de la sensibilidad electroquímica si se deja secar al aire libre.'
      ],
      sgaCodes: ['SGA05 Corrosivo'],
      ppe: ['🥽 Gafas de seguridad', '🧤 Guantes de nitrilo', '💦 Frasco lavador con agua destilada'],
      goldenRule: 'Nunca toque ni frote la membrana de vidrio con los dedos o papel tosco.'
    },
    bunsen_burner: {
      id: 'bunsen_burner',
      name: 'Mechero Bunsen regulable',
      category: 'Térmico y Combustión',
      icon: '🔥',
      capacity: 'Llama azul oxidante ~1200 °C',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="88" rx="30" ry="6" fill="#334155" stroke="#0f172a" stroke-width="1.5"/><rect x="45" y="46" width="10" height="38" fill="#d97706" stroke="#92400e" stroke-width="1.2"/><rect x="43" y="70" width="14" height="8" rx="2" fill="#94a3b8"/><circle cx="50" cy="74" r="2" fill="#0f172a"/><path d="M45 46 Q35 24 50 8 Q65 24 55 46 Z" fill="#38bdf8" opacity="0.9"/><path d="M47 46 Q42 30 50 20 Q58 30 53 46 Z" fill="#e0f2fe"/><ellipse cx="50" cy="46" rx="6" ry="2" fill="#475569"/></svg>`,
      correctUsage: [
        'Cierre de collarín: Girar el anillo metálico para cerrar la entrada de aire antes del encendido.',
        'Piloto previo: Acercar el chispero encendido sobre la boca del cañón antes de abrir el gas.',
        'Llama luminosa inicial: Abrir el gas lentamente para encender la llama amarilla de seguridad.',
        'Ajuste a llama oxidante: Abrir gradualmente el aire hasta lograr una llama azul cónica sin humo.'
      ],
      hazards: [
        'Quemaduras térmicas de 2° y 3° grado (el cono azul supera los 1200 °C y es poco visible).',
        'Retorno de llama ("golpe de retroceso") con combustión ruidosa en la base si hay exceso de aire.',
        'Riesgo de deflagración o incendio si hay frascos de alcohol o solventes inflamables cerca.'
      ],
      sgaCodes: ['SGA02 Inflamable', 'SGA04 Gas a presión'],
      ppe: ['🥽 Gafas de seguridad', '💇 Cabello largo recogido', '🚫 Prohibido guantes sintéticos inflamables'],
      goldenRule: 'Nunca deje un mechero encendido sin supervisión y apáguelo cerrando la llave principal de gas.'
    },
    filter_funnel: {
      id: 'filter_funnel',
      name: 'Embudo con papel de filtro',
      category: 'Separación Gravitatoria',
      icon: '🌪️',
      capacity: 'Cono de 60° (Retención de sólidos)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="20,18 80,18 53,58 53,88 47,88 47,58" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/><polygon points="28,20 72,20 50,54" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/><circle cx="48" cy="34" r="3" fill="#f59e0b"/><circle cx="54" cy="38" r="2.5" fill="#f59e0b"/><circle cx="50" cy="94" r="2" fill="#0284c7"/></svg>`,
      correctUsage: [
        'Plegado del filtro: Doblar el disco de papel en cuatro cuartos y abrir un cono simétrico.',
        'Fijación húmeda: Adherir el cono al vidrio mojándolo ligeramente con unas gotas de agua destilada.',
        'Vertido con varilla: Guiar la suspensión con varilla de vidrio sin sobrepasar el borde superior del papel.'
      ],
      hazards: [
        'Desborde de precipitado y contaminación del filtrado por llenado excesivo.',
        'Perforación del papel de filtro si se presiona bruscamente con la varilla de agitación.'
      ],
      sgaCodes: ['SGA07 Irritante'],
      ppe: ['🥽 Gafas de seguridad', '🧤 Guantes de nitrilo', '🥼 Mandil'],
      goldenRule: 'El tallo biselado del embudo debe tocar la pared interna del vaso receptor para evitar salpicaduras.'
    },
    mortar_pestle: {
      id: 'mortar_pestle',
      name: 'Mortero y pistilo de porcelana',
      category: 'Molienda y Pulverización',
      icon: '🥣',
      capacity: 'Porcelana vitrificada resistente',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="82" rx="32" ry="6" fill="#cbd5e1"/><path d="M16 46 Q16 82 50 82 Q84 82 84 46 Q84 40 80 40 L20 40 Q16 40 16 46 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2"/><ellipse cx="50" cy="46" rx="30" ry="7" fill="#e2e8f0"/><g transform="rotate(24 50 50)"><rect x="46" y="16" width="8" height="42" rx="4" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/><ellipse cx="50" cy="58" rx="8" ry="6" fill="#64748b"/></g></svg>`,
      correctUsage: [
        'Carga en el centro: Depositar cristales o terrones sólidos en el fondo cóncavo del mortero.',
        'Trituración rotatoria: Presionar firmemente con la base del pistilo trazando círculos concéntricos.',
        'Recolección limpia: Reunir el polvo fino empleando una espátula de acero inoxidable desengrasada.'
      ],
      hazards: [
        'PROHIBICIÓN: Nunca golpee el pistilo contra el mortero como si fuera un martillo (proyección de esquirlas).',
        'PELIGRO DE EXPLOSIÓN: Jamás triture mezclas de agentes oxidantes (cloratos, nitratos) con reductores o carbón.'
      ],
      sgaCodes: ['SGA01 Explosivo (en mezclas no autorizadas)', 'SGA07 Irritante'],
      ppe: ['🥽 Gafas de seguridad selladas', '🧤 Guantes de protección', '🥼 Mandil'],
      goldenRule: 'Muela mediante fricción suave y circular, jamás mediante impactos violentos.'
    },
    distillation_apparatus: {
      id: 'distillation_apparatus',
      name: 'Equipo de destilación simple',
      category: 'Separación Térmica Fraccionada',
      icon: '🔬',
      capacity: 'Balón 250 mL con refrigerante Liebig',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="28" cy="68" r="16" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><rect x="26" y="34" width="4" height="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><path d="M28 40 L70 65" stroke="#0284c7" stroke-width="2"/><line x1="38" y1="46" x2="64" y2="61" stroke="#38bdf8" stroke-width="8" stroke-linecap="round" opacity="0.4"/><polygon points="70,68 76,86 64,86" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/></svg>`,
      correctUsage: [
        'Armado hermético: Lubricar ligeramente las juntas esmeriladas y fijar con pinzas de plástico Keck.',
        'Contracorriente de refrigeración: Conectar la entrada de agua fría por la boquilla inferior y salida por la superior.',
        'Posición del termómetro: Situar el bulbo sensor a la misma altura que el brazo de desprendimiento de vapores.',
        'Regulación de ebullición: Agregar perlas de ebullición al balón antes de aplicar calor.'
      ],
      hazards: [
        'PELIGRO MORTAL DE EXPLOSIÓN: El sistema de destilación NUNCA debe estar sellado herméticamente.',
        'Incendio por fuga de vapores orgánicos volátiles inflamables en contacto con fuentes térmicas.'
      ],
      sgaCodes: ['SGA02 Inflamable', 'SGA08 Peligro para la salud'],
      ppe: ['🥽 Gafas panorámicas', '🧤 Guantes de aislamiento térmico', '🥼 Mandil'],
      goldenRule: 'Verifique siempre que el sistema tenga desfogue a la atmósfera antes de calentar.'
    },
    centrifuge: {
      id: 'centrifuge',
      name: 'Centrífuga de laboratorio',
      category: 'Separación Centrífuga Acelerada',
      icon: '⚙️',
      capacity: 'Rotor angular (hasta 3000 RPM)',
      svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="50" cy="54" rx="38" ry="34" fill="#334155" stroke="#0f172a" stroke-width="2"/><ellipse cx="50" cy="52" rx="30" ry="26" fill="#1e293b"/><circle cx="50" cy="52" r="8" fill="#64748b"/><g transform="rotate(30 50 52)"><rect x="47" y="30" width="6" height="14" rx="2" fill="#38bdf8"/><rect x="47" y="60" width="6" height="14" rx="2" fill="#38bdf8"/></g><g transform="rotate(-30 50 52)"><rect x="47" y="30" width="6" height="14" rx="2" fill="#e2e8f0"/><rect x="47" y="60" width="6" height="14" rx="2" fill="#e2e8f0"/></g><rect x="36" y="88" width="28" height="8" rx="2" fill="#000000"/><text x="50" y="94" font-family="monospace" font-size="5" font-weight="bold" fill="#22c55e" text-anchor="middle">3000 RPM</text></svg>`,
      correctUsage: [
        'Contrapeso estricto: Pesar y equilibrar los tubos en pares con masas idénticas antes de cargar.',
        'Colocación simétrica: Insertar los tubos en posiciones diametralmente opuestas en el rotor.',
        'Tapa de seguridad cerrada: Bloquear el seguro mecánico de la tapa antes de iniciar la rotación.',
        'Frenado natural: Esperar la detención completa del rotor por inercia; jamás frene con la mano.'
      ],
      hazards: [
        'Desbalance destructivo: Un rotor desequilibrado puede destruirse y eyectar piezas de metal.',
        'Generación de aerosoles tóxicos o infecciosos si se quiebra un tubo dentro de la cámara.'
      ],
      sgaCodes: ['SGA00 Físico mecánico', 'SGA07 Irritante'],
      ppe: ['🥽 Gafas de protección herméticas', '🧤 Guantes de nitrilo', '🥼 Mandil'],
      goldenRule: 'Nunca abra la tapa de la centrífuga mientras el rotor continúe en movimiento.'
    }
  },

  getToolGuide(toolKey) {
    if (!toolKey) return this.TOOL_GUIDES_DB.beaker;
    const k = String(toolKey).toLowerCase().trim();
    const map = {
      burette: 'burette', bureta: 'burette', titration: 'burette',
      erlenmeyer: 'erlenmeyer', matraz: 'erlenmeyer', flask: 'erlenmeyer',
      beaker: 'beaker', vaso: 'beaker',
      graduated_cylinder: 'graduated_cylinder', cylinder: 'graduated_cylinder', probeta: 'graduated_cylinder',
      test_tubes: 'test_tubes', tube: 'test_tubes', tubo: 'test_tubes', tubos: 'test_tubes',
      pipette: 'pipette', pipeta: 'pipette',
      digital_balance: 'digital_balance', balance: 'digital_balance', balanza: 'digital_balance',
      bunsen_burner: 'bunsen_burner', bunsen: 'bunsen_burner', mechero: 'bunsen_burner',
      digital_thermometer: 'digital_thermometer', thermometer: 'digital_thermometer', termometro: 'digital_thermometer',
      ph_meter: 'ph_meter', phmetro: 'ph_meter',
      filter_funnel: 'filter_funnel', funnel: 'filter_funnel', embudo: 'filter_funnel',
      mortar_pestle: 'mortar_pestle', mortar: 'mortar_pestle', mortero: 'mortar_pestle',
      distillation_apparatus: 'distillation_apparatus', distillation: 'distillation_apparatus', destilacion: 'distillation_apparatus',
      centrifuge: 'centrifuge', centrifuga: 'centrifuge'
    };
    const normalized = map[k] || (this.TOOL_GUIDES_DB[k] ? k : 'beaker');
    return this.TOOL_GUIDES_DB[normalized] || this.TOOL_GUIDES_DB.beaker;
  },

  renderToolGuideInline(toolKey) {
    const tool = this.getToolGuide(toolKey);
    return `
      <div class="tool-guide-inline-card">
        <div class="tool-guide-header">
          <div class="tool-guide-header-title">
            <span>💡 Uso Correcto &amp; Bioseguridad</span>
            <span style="font-size: 0.62rem; background: #e0f2fe; color: #0284c7; padding: 0.1rem 0.35rem; border-radius: 4px; font-weight: 800;">RF009</span>
          </div>
          <button type="button" class="btn-card-guide-corner" onclick="App.openToolGuideModal('${tool.id}')" title="Ver guía completa y modo interactivo">
            🔍 Ampliar Guía
          </button>
        </div>
        <div class="tool-guide-body">
          <div class="tool-guide-svg-box" title="${tool.name}">
            ${tool.svg}
          </div>
          <div class="tool-guide-details">
            <div class="tool-guide-section-label">📋 Instrucciones de Uso:</div>
            <ol class="tool-guide-step-list">
              ${tool.correctUsage.map(s => `<li>${s}</li>`).join('')}
            </ol>
            <div class="tool-guide-hazard-box">
              <div class="tool-guide-hazard-title">
                <span>⚠️ Peligros &amp; Advertencias:</span>
              </div>
              <ul style="margin: 0; padding-left: 1rem; font-size: 0.67rem; color: #9f1239; line-height: 1.3;">
                ${tool.hazards.map(h => `<li>${h}</li>`).join('')}
              </ul>
            </div>
            <div class="tool-guide-ppe-row">
              <strong>🛡️ EPP:</strong> ${tool.ppe.join(' • ')}
            </div>
          </div>
        </div>
      </div>
    `;
  },

  openToolGuideModal(toolKey) {
    this.openToolGuide(toolKey);
  },

  openActiveToolGuideModal() {
    let toolId = 'beaker';
    if (this.labBench) {
      if (this.labBench.selectedInstrument) {
        toolId = this.labBench.selectedInstrument;
      } else if (this.labBench.selectedVessel) {
        toolId = this.labBench.selectedVessel.type;
      } else if (this.lastClickedTool) {
        toolId = this.lastClickedTool;
      } else if (this.labBench.vessels && this.labBench.vessels.length > 0) {
        toolId = this.labBench.vessels[0].type;
      }
    }
    this.openToolGuideModal(toolId);
  },

  closeToolGuideModal() {
    this.closeToolGuide();
  },

  toolsDatabase: {
    pipeta: {
      id: 'pipeta',
      icon: '💧',
      title: 'Pipeta Graduada (Volumen 10 mL)',
      type: 'Instrumento Volumétrico de Precisión',
      desc: 'Tubo cilíndrico de vidrio con graduación milimétrica que permite medir y dosificar alícuotas líquidas con máxima exactitud en la cámara.',
      parts: ['Propipeta de 3 vías', 'Línea de enrase (Aforo)', 'Tubo de vidrio borosilicato', 'Escala graduada (mL)', 'Punta capilar cónica'],
      steps: [
        { title: '1. Ambientación de la pipeta', desc: 'Enjuagar las paredes internas de la pipeta con una pequeña porción del reactivo a medir para evitar diluciones indeseadas.' },
        { title: '2. Succión con propipeta', desc: 'Acoplar la propipeta de goma en la boquilla. Sumergir la punta en el reactivo y aspirar líquido hasta superar 1 cm la línea de aforo deseada.' },
        { title: '3. Enrasado del menisco a la vista', desc: 'Colocar la pipeta a la altura exacta de los ojos. Dejar caer el líquido gota a gota hasta que la base cóncava del menisco coincida con la marca de aforo (evita error de paralaje).' },
        { title: '4. Descarga controlada', desc: 'Apoyar la punta inclinada a 45° contra la pared del recipiente receptor y dejar fluir el líquido sin soplar la última gota remanente.' }
      ],
      safety: 'NUNCA pipetee soluciones corrosivas, ácidas o tóxicas aspirando con la boca. Emplee siempre pera de goma o propipeta de tres vías.'
    },
    matraz: {
      id: 'matraz',
      icon: '🧪',
      title: 'Matraz Erlenmeyer (250 mL)',
      type: 'Instrumento de Mezcla y Titulación',
      desc: 'Recipiente cónico de base ancha y cuello estrecho diseñado para contener, disolver y calentar líquidos. Su geometría cónica previene salpicaduras durante la agitación circular.',
      parts: ['Boca esmerilada', 'Cuello estrecho antivuelco', 'Escala volumétrica (mL)', 'Cuerpo cónico Pyrex', 'Fondo plano termo-resistente'],
      steps: [
        { title: '1. Inspección visual previa', desc: 'Comprobar que el fondo y cuello del vidrio Pyrex no presenten fisuras o rajaduras antes de verter líquidos.' },
        { title: '2. Sujeción correcta', desc: 'Sujetar el matraz por la parte superior del cuello utilizando los dedos índice y pulgar de la mano dominante.' },
        { title: '3. Agitación orbital en el plano', desc: 'Imprimir un movimiento circular continuo de la muñeca sin levantar la base de la superficie para inducir un vórtice de mezclado sin derrames.' },
        { title: '4. Detección en valoraciones', desc: 'Colocar una hoja o placa blanca bajo el matraz para observar con claridad el cambio o viraje de color del indicador.' }
      ],
      safety: 'Nunca caliente un matraz Erlenmeyer sellado herméticamente con tapón, ya que la acumulación de presión de vapor provocará una explosión violenta.'
    },
    tubo: {
      id: 'tubo',
      icon: '🧪',
      title: 'Tubo de Ensayo y Gradilla',
      type: 'Instrumento de Micro-reacción Cualitativa',
      desc: 'Tubo cilíndrico de vidrio resistente a choques térmicos. Empleado para ensayos cualitativos a pequeña escala, evaluar precipitaciones y observar desprendimiento de gases con microvolúmenes.',
      parts: ['Boca con reborde labial', 'Pared de vidrio Pyrex', 'Columna de reacción', 'Precipitado insoluble (fondo)', 'Gradilla soporte'],
      steps: [
        { title: '1. Soporte en gradilla', desc: 'Mantener siempre los tubos en posición vertical dentro de los orificios de la gradilla para evitar caídas y roturas.' },
        { title: '2. Volumen seguro', desc: 'No llenar el tubo más de un tercio (1/3) de su capacidad para facilitar la mezcla y evitar proyecciones al ebullir.' },
        { title: '3. Sujeción para calentamiento', desc: 'Sujetar con pinzas de madera en el tercio superior del tubo, nunca con la mano desnuda.' },
        { title: '4. Orientación de la boca', desc: 'Al calentar sobre la llama, incline el tubo a 45° y apunte la boca SIEMPRE hacia una pared vacía, jamás hacia usted o sus compañeros.' }
      ],
      safety: 'Nunca mire directamente por la boca superior de un tubo mientras se calienta o reacciona. Use siempre gafas de seguridad con protección lateral.'
    },
    mechero: {
      id: 'mechero',
      icon: '🔥',
      title: 'Mechero Bunsen',
      type: 'Instrumento Térmico de Combustión',
      desc: 'Dispositivo estándar de calentamiento rápido que mezcla gas hidrocarburo con oxígeno atmosférico para generar una combustión limpia y controlada.',
      parts: ['Base de hierro fundido', 'Tubo conector de gas', 'Collarín regulador de aire (virola)', 'Cañón metálico', 'Cono exterior oxidante (1500 °C)', 'Cono interior reductor'],
      steps: [
        { title: '1. Verificación y collarín cerrado', desc: 'Revisar la manguera de gas y girar el collarín metálico para cerrar la entrada de aire antes de encender.' },
        { title: '2. Encendido del piloto previo', desc: 'Encender el fósforo o chispero y situarlo a 2 cm sobre la boca del cañón antes de girar la llave de paso del gas.' },
        { title: '3. Apertura suave del gas', desc: 'Abrir suavemente el gas: se iniciará una llama amarilla luminosa de combustión incompleta.' },
        { title: '4. Regulación a llama azul', desc: 'Abrir gradualmente el collarín de aire. La llama pasará a color azul transparente no luminoso, alcanzando la máxima temperatura en el cono exterior oxidante (≈ 1500 °C).' }
      ],
      safety: 'La llama azul oxidante puede ser casi invisible a plena luz del día pero supera los 1500 °C. No toque el cañón metálico y recoja siempre el cabello largo.'
    },
    balanza: {
      id: 'balanza',
      icon: '⚖️',
      title: 'Balanza Analítica Digital',
      type: 'Instrumento Gravimétrico de Precisión',
      desc: 'Mide la masa de muestras sólidas y reactivos con resolución de miligramos (0.001 g). Fundamental para cálculos estequiométricos de mol y preparación de soluciones exactas.',
      parts: ['Cabina cortaviento de vidrio', 'Plato de pesaje inoxidable', 'Vidrio de reloj porta-muestras', 'Pantalla digital LCD iluminada', 'Botón TARE / Puesta a Cero'],
      steps: [
        { title: '1. Nivelación y encendido', desc: 'Verificar que la burbuja de nivel de la balanza se encuentre centrada en el círculo indicador y encender el display digital.' },
        { title: '2. Colocación de contenedor', desc: 'Colocar un vidrio de reloj limpio y seco o papel de filtro sobre el centro del plato metálico de pesada.' },
        { title: '3. Función TARE (Puesta a cero)', desc: 'Presionar la tecla "TARE / ZERO" para descontar el peso del contenedor, dejando el display exactamente en 0.000 g.' },
        { title: '4. Dosificación con espátula', desc: 'Añadir el reactivo sólido en pequeñas porciones con la espátula hasta alcanzar la masa exacta requerida.' }
      ],
      safety: 'NUNCA deposite reactivos químicos directamente sobre el plato metálico de la balanza. Limpie cualquier residuo con brocha suave antes de retirarse.'
    },
    termometro: {
      id: 'termometro',
      icon: '🌡️',
      title: 'Termómetro Digital de Inmersión',
      type: 'Instrumento de Monitoreo Térmico',
      desc: 'Mide la energía cinética promedio de las moléculas en grados Celsius (°C). Permite detectar si la reacción es exotérmica (libera calor) o endotérmica (absorbe calor).',
      parts: ['Sonda de acero inoxidable 316', 'Sensor termopar interior', 'Cuerpo hermético ABS', 'Pantalla digital LCD (°C)', 'Punta sensora cónica'],
      steps: [
        { title: '1. Verificación del sensor', desc: 'Comprobar que la sonda metálica esté limpia y encender la pantalla LCD digital en escala Celsius (°C).' },
        { title: '2. Inmersión central', desc: 'Sumergir la sonda metálica en el seno de la disolución, asegurándose de que no toque el fondo ni las paredes de vidrio del recipiente.' },
        { title: '3. Espera de equilibrio térmico', desc: 'Sostener durante 15 a 20 segundos hasta que la cifra decimal de temperatura se mantenga estable.' },
        { title: '4. Enjuague posterior', desc: 'Retirar la sonda, lavarla con chorro de agua destilada del frasco lavador y secar con papel absorbente.' }
      ],
      safety: 'Nunca use el termómetro como varilla para agitar líquidos. Los golpes contra el vidrio pueden quebrar o descalibrar el sensor.'
    },
    phmetro: {
      id: 'phmetro',
      icon: '📊',
      title: 'Sensor de pH Digital y Papel Tornasol',
      type: 'Instrumento Electroquímico Analítico',
      desc: 'Determina el potencial de hidrógeno (pH) de la disolución midiendo la actividad de iones H⁺ en escala de 0 a 14 para identificar acidez, neutralidad o alcalinidad.',
      parts: ['Bulbo de vidrio sensible a H⁺', 'Solución de referencia KCl 3M', 'Cuerpo protector de polímero', 'Cable blindado coaxial', 'Display digital de pH'],
      steps: [
        { title: '1. Calibración en dos puntos', desc: 'Calibrar el electrodo con soluciones tampón buffer certificadas de pH 7.00 (neutro) y pH 4.00 (ácido).' },
        { title: '2. Enjuague con agua destilada', desc: 'Enjuagar el bulbo de vidrio sensible con agua destilada y secar con toques suaves de papel tissue sin frotar.' },
        { title: '3. Inmersión en la muestra', desc: 'Sumergir el electrodo en la solución agitada y esperar a que el símbolo de estabilidad aparezca en pantalla.' },
        { title: '4. Almacenamiento en solución KCl', desc: 'Tras la medición, guardar el electrodo en su capuchón protector con solución conservadora de cloruro de potasio (KCl 3M).' }
      ],
      safety: 'La membrana de vidrio del sensor es extremadamente frágil y delgada. Si se deja secar al aire, perderá su sensibilidad química irreversiblemente.'
    },
    espatula: {
      id: 'espatula',
      icon: '🥄',
      title: 'Espátula Acanalada y Vidrio de Reloj',
      type: 'Instrumento de Muestreo y Trasvase',
      desc: 'Herramienta de acero inoxidable con hoja plana y acanalada que permite tomar porciones de reactivos en polvo o cristales sin contaminar los frascos originales.',
      parts: ['Hoja acanalada de acero inox', 'Extremo plano raspador', 'Mango moleteado', 'Vidrio de reloj cóncavo', 'Muestra de cristales (NaCl)'],
      steps: [
        { title: '1. Limpieza rigurosa previa', desc: 'Verificar que la espátula esté libre de óxido, seca y desengrasada con alcohol.' },
        { title: '2. Extracción cuidadosa', desc: 'Introducir la espátula en el frasco reactivo sin tocar los bordes del envase con los dedos.' },
        { title: '3. Trasvase al vidrio de reloj', desc: 'Depositar la muestra sobre el vidrio de reloj para su observación o transporte a la balanza analítica.' },
        { title: '4. Política de no retorno', desc: 'Nunca devuelva reactivo sobrante al frasco original para evitar la contaminación cruzada de todo el lote.' }
      ],
      safety: 'No use espátulas metálicas con ácidos concentrados corrosivos. Descarte cualquier reactivo sobrante en el contenedor de residuos correspondiente.'
    }
  },

  // Variables de estado del instrumental
  instrumentState: {
    scaleGrams: 0.000,
    isScaleTared: true,
    chamberTemp: 21.5,
    chamberPH: 7.0,
    bunsenFlameType: 'blue' // 'yellow' o 'blue'
  },

  openToolGuide(toolKey) {
    const guide = this.getToolGuide(toolKey);
    const existing = this.toolsDatabase[toolKey] || this.toolsDatabase[guide.id];
    const tool = existing || {
      id: guide.id,
      icon: guide.icon,
      title: guide.name,
      type: guide.category,
      desc: guide.desc || `${guide.name} - Instrumento de medición y experimentación para el Laboratorio Virtual QUIMI-K (I.E. Alexander Fleming).`,
      parts: guide.parts || ['Cuerpo principal', 'Escala / Aforo', 'Boquilla / Conexión'],
      steps: guide.correctUsage.map((u, idx) => {
        const colonIdx = u.indexOf(':');
        return {
          title: colonIdx !== -1 ? u.substring(0, colonIdx) : `Paso ${idx + 1}`,
          desc: colonIdx !== -1 ? u.substring(colonIdx + 1).trim() : u
        };
      }),
      safety: `${guide.goldenRule} ${guide.hazards.join(' ')}`
    };

    this.state.selectedTool = tool.id;

    const modal = document.getElementById('modalToolGuide');
    const iconEl = document.getElementById('toolModalIcon');
    const typeEl = document.getElementById('toolModalType');
    const titleEl = document.getElementById('toolModalTitle');
    const descEl = document.getElementById('toolModalDesc');
    const stepsEl = document.getElementById('toolModalSteps');
    const safetyEl = document.getElementById('toolModalSafety');
    const playgroundEl = document.getElementById('toolModalPlayground');
    const model2DEl = document.getElementById('toolModal2DModel');
    const partsListEl = document.getElementById('toolModalPartsList');

    if (!modal) return;

    iconEl.innerText = tool.icon;
    typeEl.innerText = tool.type;
    titleEl.innerText = tool.title;
    descEl.innerText = tool.desc;
    safetyEl.innerHTML = `⚠️ <strong>Bioseguridad &amp; Prevención de Riesgos (RF009):</strong> ${tool.safety}<div style="margin-top: 0.35rem; font-size: 0.74rem; color: #1e3a8a;"><strong>🛡️ Equipo de Protección Personal (EPP):</strong> ${guide.ppe.join(' • ')}</div>`;

    // Renderizar modelo 2D gráfico SVG
    if (model2DEl) {
      model2DEl.innerHTML = this.renderTool2DModel(tool.id);
    }

    // Renderizar lista de partes anatómicas clicables con explicación pedagógica
    if (partsListEl) {
      let partsHtml = '';
      (tool.parts || []).forEach((p, idx) => {
        partsHtml += `<span class="tool-part-tag" style="cursor: pointer; transition: all 0.2s;" onclick="App.inspectToolPart('${toolKey}', ${idx})" title="Haz clic para ver cómo funciona esta parte">🏷️ ${p}</span>`;
      });
      partsListEl.innerHTML = partsHtml;
    }

    const inspectBox = document.getElementById('toolPartInspectBox');
    if (inspectBox) inspectBox.style.display = 'none';

    // Inicializar estado de la mesa interactiva para este instrumento
    this.initInteractiveToolWorkbench(toolKey, false);

    // Renderizar pasos de uso guiado (RF009)
    let stepsHtml = '';
    tool.steps.forEach((s, idx) => {
      stepsHtml += `
        <div class="tool-instruction-step">
          <div class="tool-step-badge">${idx + 1}</div>
          <div class="tool-step-text">
            <strong>${s.title}</strong>
            <span>${s.desc}</span>
          </div>
        </div>
      `;
    });
    stepsEl.innerHTML = stepsHtml;

    // Renderizar controles interactivos en la mesa (RF008)
    playgroundEl.innerHTML = this.renderToolPlayground(toolKey);

    modal.style.display = 'flex';
  },

  closeToolGuide() {
    this.stopContinuousFlow();
    if (this.toolAnimFrame) cancelAnimationFrame(this.toolAnimFrame);
    const modal = document.getElementById('modalToolGuide');
    if (modal) modal.style.display = 'none';
  },

  // ================= SIMULADOR INTERACTIVO 2D FLUIDO EN TIEMPO REAL (60 FPS + VERTIDO POR INCLINACIÓN) =================
  toolInteractiveState: {
    isOpen: false,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    posX: 0,
    posY: 0,
    angle: 0,
    scale: 100,
    sourceVol: 50.0,     // Vaso izquierdo (origen)
    toolVol: 0.0,        // Volumen o carga dentro del instrumento
    targetVol: 0.0,      // Recipiente derecho (destino)
    isMixed: false,
    flameBlue: false,
    waterTemp: 21.5,
    tared: false,
    measuredPH: null
  },

  flowTimer: null,

  tiltPourTimer: null,

  toolAnimFrame: null,

  keyListenerBound: false,

  inspectToolPart(toolKey, partIndex) {
    const tool = this.toolsDatabase[toolKey];
    if (!tool || !tool.parts) return;
    const partName = tool.parts[partIndex] || 'Componente';

    const partDescriptions = {
      'Propipeta de 3 vías': 'Pera de goma de seguridad con válvulas A (aire), S (succión) y E (expulsión) para aspirar reactivos sin usar jamás la boca.',
      'Línea de enrase (Aforo)': 'Marca anular grabada en el vidrio donde debe coincidir la base inferior del menisco cóncavo a la altura de los ojos.',
      'Tubo de vidrio borosilicato': 'Cuerpo cilíndrico transparente de baja dilatación térmica que mantiene constante el volumen calibrado a 20 °C.',
      'Escala graduada (mL)': 'Divisiones milimétricas de 0 a 10 mL que permiten medir y descargar alícuotas variables con exactitud.',
      'Punta capilar cónica': 'Extremo inferior estrecho que regula la salida gota a gota al apoyarse a 45° contra la pared del vaso receptor.'
    };

    const detail = partDescriptions[partName] || `Componente clave de ${tool.title}. Presiona el botón "🖐️ Interactuar con el Instrumento" arriba para usarlo en la mesa 2D.`;
    const box = document.getElementById('toolPartInspectBox');
    if (box) {
      box.style.display = 'block';
      box.innerHTML = `🔍 <strong>${partName}:</strong> ${detail}`;
    }
  },

  getActiveWorkZone() {
    const x = this.toolInteractiveState.posX;
    if (x <= -70) return 'left';
    if (x >= 70) return 'right';
    return 'center';
  },

  bindWorkbenchKeyboard() {
    if (this.keyListenerBound) return;
    this.keyListenerBound = true;
    window.addEventListener('keydown', (e) => {
      const modal = document.getElementById('modalToolGuide');
      if (!modal || modal.style.display === 'none' || !this.toolInteractiveState.isOpen) return;
      if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;

      const st = this.toolInteractiveState;
      let handled = false;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        st.posX = Math.max(-185, st.posX - 12);
        handled = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        st.posX = Math.min(185, st.posX + 12);
        handled = true;
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        st.posY = Math.max(-50, st.posY - 8);
        handled = true;
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        st.posY = Math.min(45, st.posY + 8);
        handled = true;
      } else if (e.key === 'q' || e.key === 'Q') {
        st.angle = Math.max(-80, st.angle - 5);
        const s = document.getElementById('sliderToolAngle');
        if (s) s.value = st.angle;
        handled = true;
      } else if (e.key === 'e' || e.key === 'E') {
        st.angle = Math.min(80, st.angle + 5);
        const s = document.getElementById('sliderToolAngle');
        if (s) s.value = st.angle;
        handled = true;
      }

      if (handled) {
        e.preventDefault();
        const sx = document.getElementById('sliderToolPosX');
        if (sx) sx.value = Math.round(st.posX);
        this.applyInteractiveToolTransform();
        this.checkAutoTiltPour();
      }
    });
  },

  initInteractiveToolWorkbench(toolKey, openDirectly = false) {
    this.stopContinuousFlow();
    this.bindWorkbenchKeyboard();

    this.toolInteractiveState = {
      isOpen: openDirectly,
      isDragging: false,
      dragStartX: 0,
      dragStartY: 0,
      posX: 0,
      posY: 0,
      angle: 0,
      scale: 100,
      sourceVol: toolKey === 'balanza' || toolKey === 'espatula' ? 15.0 : 50.0,
      toolVol: toolKey === 'matraz' ? 100.0 : (toolKey === 'tubo' ? 4.0 : 0.0),
      targetVol: 0.0,
      isMixed: false,
      flameBlue: false,
      waterTemp: 21.5,
      tared: false,
      measuredPH: null
    };

    const staticView = document.getElementById('toolDiagramStaticView');
    const workbench = document.getElementById('toolInteractiveWorkbench');
    const btnToggle = document.getElementById('btnToggleInteractiveTool');

    if (staticView) staticView.style.display = openDirectly ? 'none' : 'block';
    if (workbench) workbench.style.display = openDirectly ? 'block' : 'none';
    if (btnToggle) {
      btnToggle.innerHTML = openDirectly
        ? '📐 Volver al Diagrama Anatómico'
        : '🖐️ Interactuar con el Instrumento (Mover / Girar / Operar)';
    }

    const angleSlider = document.getElementById('sliderToolAngle');
    const scaleSlider = document.getElementById('sliderToolScale');
    const posXSlider = document.getElementById('sliderToolPosX');
    if (angleSlider) angleSlider.value = 0;
    if (scaleSlider) scaleSlider.value = 100;
    if (posXSlider) posXSlider.value = 0;

    this.renderWorkbenchScene();
    this.applyInteractiveToolTransform();
  },

  toggleInteractiveToolSpace() {
    const isNowOpen = !this.toolInteractiveState.isOpen;
    this.toolInteractiveState.isOpen = isNowOpen;

    const staticView = document.getElementById('toolDiagramStaticView');
    const workbench = document.getElementById('toolInteractiveWorkbench');
    const btnToggle = document.getElementById('btnToggleInteractiveTool');

    if (staticView) staticView.style.display = isNowOpen ? 'none' : 'block';
    if (workbench) workbench.style.display = isNowOpen ? 'block' : 'none';
    if (btnToggle) {
      btnToggle.innerHTML = isNowOpen
        ? '📐 Volver al Diagrama Anatómico'
        : '🖐️ Interactuar con el Instrumento (Mover / Girar / Operar)';
    }

    if (isNowOpen) {
      this.renderWorkbenchScene();
      this.applyInteractiveToolTransform();
    } else {
      this.stopContinuousFlow();
    }
  },

  resetInteractiveToolTransform() {
    const toolKey = this.state.selectedTool || 'pipeta';
    this.initInteractiveToolWorkbench(toolKey, true);
  },

  // Animación interpolada suave en vez de teletransportar de golpe
  animateToolTo(targetX, targetY, targetAngle, onComplete = null) {
    if (this.toolAnimFrame) cancelAnimationFrame(this.toolAnimFrame);
    const st = this.toolInteractiveState;
    const startX = st.posX;
    const startY = st.posY;
    const startAngle = st.angle;

    const endX = targetX !== null && targetX !== undefined ? targetX : startX;
    const endY = targetY !== null && targetY !== undefined ? targetY : startY;
    const endAngle = targetAngle !== null && targetAngle !== undefined ? targetAngle : startAngle;

    const duration = 260;
    const startTime = performance.now();

    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3); // Ease-out cubic suave

      st.posX = startX + (endX - startX) * ease;
      st.posY = startY + (endY - startY) * ease;
      st.angle = Math.round(startAngle + (endAngle - startAngle) * ease);

      const angleSlider = document.getElementById('sliderToolAngle');
      const posXSlider = document.getElementById('sliderToolPosX');
      if (angleSlider) angleSlider.value = st.angle;
      if (posXSlider) posXSlider.value = Math.round(st.posX);

      this.applyInteractiveToolTransform();

      if (t < 1) {
        this.toolAnimFrame = requestAnimationFrame(step);
      } else {
        this.toolAnimFrame = null;
        this.checkAutoTiltPour();
        if (typeof onComplete === 'function') onComplete();
      }
    };

    this.toolAnimFrame = requestAnimationFrame(step);
  },

  snapToolToStation(zone) {
    if (zone === 'left') {
      this.animateToolTo(-150, 14, null);
    } else if (zone === 'right') {
      this.animateToolTo(150, 10, null);
    } else {
      this.animateToolTo(0, 0, 0);
    }
  },

  setQuickToolAngle(deg) {
    this.animateToolTo(null, null, deg);
  },

  onSliderPosXChange(val) {
    this.toolInteractiveState.posX = parseFloat(val) || 0;
    this.applyInteractiveToolTransform();
    this.checkAutoTiltPour();
  },

  updateInteractiveToolControl() {
    const angleSlider = document.getElementById('sliderToolAngle');
    const scaleSlider = document.getElementById('sliderToolScale');

    if (angleSlider) this.toolInteractiveState.angle = parseInt(angleSlider.value, 10) || 0;
    if (scaleSlider) this.toolInteractiveState.scale = parseInt(scaleSlider.value, 10) || 100;

    this.applyInteractiveToolTransform();
    this.checkAutoTiltPour();
  },

  // Si el estudiante inclina la pipeta o matraz (>= 30°) sobre el vaso receptor, el agua sale sola de forma fluida
  checkAutoTiltPour() {
    const toolKey = this.state.selectedTool || 'pipeta';
    const st = this.toolInteractiveState;
    const zone = this.getActiveWorkZone();

    if ((toolKey === 'pipeta' || toolKey === 'matraz') && zone === 'right' && Math.abs(st.angle) >= 30 && st.toolVol > 0) {
      if (!this.tiltPourTimer) {
        this.tiltPourTimer = setInterval(() => {
          const currentZone = this.getActiveWorkZone();
          if (currentZone !== 'right' || Math.abs(st.angle) < 30 || st.toolVol <= 0) {
            this.stopTiltPour();
            return;
          }
          const stepVol = toolKey === 'pipeta' ? Math.min(0.2, st.toolVol) : Math.min(5, st.toolVol);
          st.toolVol = parseFloat((st.toolVol - stepVol).toFixed(1));
          st.targetVol = parseFloat((st.targetVol + stepVol).toFixed(1));
          this.showDynamicStream(true, '#38bdf8');
          this.updateLiveLevelsInDOM();
          const coachEl = document.getElementById('interactiveLiveCoaching');
          if (coachEl) {
            coachEl.innerHTML = `🫗 <strong>Vertido por inclinación (${st.angle}°):</strong> El líquido fluye suavemente hacia el Matraz Receptor (Dispensado: <strong>${st.targetVol.toFixed(1)} mL</strong> | Restante: <strong>${st.toolVol.toFixed(1)} mL</strong>). Ponlo en 0° para detener.`;
          }
        }, 90);
      }
    } else {
      this.stopTiltPour();
    }
  },

  stopTiltPour() {
    if (this.tiltPourTimer) {
      clearInterval(this.tiltPourTimer);
      this.tiltPourTimer = null;
      this.showDynamicStream(false);
    }
  },

  // Soporte de arrastrar fluido con Pointer Capture (no se traba aunque el mouse salga rápido)
  startToolDrag(event) {
    if (this.toolAnimFrame) cancelAnimationFrame(this.toolAnimFrame);
    this.toolInteractiveState.isDragging = true;
    this.toolInteractiveState.dragStartX = event.clientX - this.toolInteractiveState.posX;
    this.toolInteractiveState.dragStartY = event.clientY - this.toolInteractiveState.posY;
    const stage = document.getElementById('interactiveToolStage');
    if (stage) {
      stage.style.cursor = 'grabbing';
      if (stage.setPointerCapture && event.pointerId !== undefined) {
        try { stage.setPointerCapture(event.pointerId); } catch (e) {}
      }
    }
  },

  moveToolDrag(event) {
    if (!this.toolInteractiveState.isDragging) return;
    const rawX = event.clientX - this.toolInteractiveState.dragStartX;
    const rawY = event.clientY - this.toolInteractiveState.dragStartY;
    this.toolInteractiveState.posX = Math.max(-185, Math.min(185, rawX));
    this.toolInteractiveState.posY = Math.max(-50, Math.min(45, rawY));

    const posXSlider = document.getElementById('sliderToolPosX');
    if (posXSlider) posXSlider.value = Math.round(this.toolInteractiveState.posX);

    this.applyInteractiveToolTransform();
    this.checkAutoTiltPour();
  },

  endToolDrag(event) {
    if (!this.toolInteractiveState.isDragging) return;
    this.toolInteractiveState.isDragging = false;
    const stage = document.getElementById('interactiveToolStage');
    if (stage) {
      stage.style.cursor = 'grab';
      if (stage.releasePointerCapture && event && event.pointerId !== undefined) {
        try { stage.releasePointerCapture(event.pointerId); } catch (e) {}
      }
    }
  },

  wheelToolZoom(event) {
    event.preventDefault();
    const delta = event.deltaY < 0 ? 5 : -5;
    const nextScale = Math.max(75, Math.min(140, this.toolInteractiveState.scale + delta));
    this.toolInteractiveState.scale = nextScale;
    const scaleSlider = document.getElementById('sliderToolScale');
    if (scaleSlider) scaleSlider.value = nextScale;
    this.applyInteractiveToolTransform();
  },

  // Posiciona el chorro de agua justo debajo de la punta actual de la pipeta/instrumento
  showDynamicStream(visible, color = '#38bdf8') {
    const stream = document.getElementById('workbenchFluidStream');
    if (!stream) return;
    if (!visible) {
      stream.style.display = 'none';
      return;
    }
    const { posX, posY, angle } = this.toolInteractiveState;
    const tipOffsetX = -Math.sin((angle * Math.PI) / 180) * 65;
    stream.style.display = 'block';
    stream.style.background = `linear-gradient(180deg, #bae6fd, ${color})`;
    stream.style.boxShadow = `0 0 10px ${color}`;
    stream.style.left = `calc(50% + ${Math.round(posX + tipOffsetX)}px)`;
    stream.style.bottom = '46px';
    stream.style.height = `${Math.max(45, Math.min(115, 85 - posY))}px`;
  },

  triggerFluidEffect(zone, color = '#38bdf8') {
    this.showDynamicStream(true, color);
    setTimeout(() => {
      if (!this.flowTimer && !this.tiltPourTimer) {
        this.showDynamicStream(false);
      }
    }, 350);
  },

  // Flujo continuo mientras mantiene presionado el botón de Aspirar o Dispensar (sin mover el instrumento de su sitio si ya está en el vaso)
  startContinuousFlow(mode) {
    this.stopContinuousFlow();
    const st = this.toolInteractiveState;
    const zone = this.getActiveWorkZone();

    const executeStep = () => {
      const coachEl = document.getElementById('interactiveLiveCoaching');
      if (mode === 'aspirate') {
        const draw = Math.min(0.4, Math.max(0, 10.0 - st.toolVol), st.sourceVol);
        if (draw > 0) {
          st.sourceVol = parseFloat((st.sourceVol - draw).toFixed(1));
          st.toolVol = parseFloat((st.toolVol + draw).toFixed(1));
          this.showDynamicStream(true, '#38bdf8');
          this.updateLiveLevelsInDOM();
          if (coachEl) {
            coachEl.innerHTML = `💧 <strong>Succionando en flujo continuo:</strong> El agua sube suavemente por la pipeta (<strong>${st.toolVol.toFixed(1)} / 10.0 mL</strong>). Suelta el botón cuando llegues al volumen deseado.`;
          }
        } else {
          this.stopContinuousFlow();
        }
      } else if (mode === 'dispense') {
        if (st.toolVol <= 0) {
          if (coachEl) coachEl.innerHTML = `⚠️ La pipeta está vacía (<strong>0.0 mL</strong>).Primero aspira agua del vaso izquierdo.`;
          this.stopContinuousFlow();
          return;
        }
        const drop = Math.min(0.4, st.toolVol);
        st.toolVol = parseFloat((st.toolVol - drop).toFixed(1));
        st.targetVol = parseFloat((st.targetVol + drop).toFixed(1));
        this.showDynamicStream(true, '#38bdf8');
        this.updateLiveLevelsInDOM();
        if (coachEl) {
          coachEl.innerHTML = `🫗 <strong>Dispensando líquido en vivo:</strong> Cayendo al Matraz Receptor (Dispensado: <strong>${st.targetVol.toFixed(1)} mL</strong> | En pipeta: <strong>${st.toolVol.toFixed(1)} mL</strong>).`;
        }
      }
    };

    // Si no está en la estación correspondiente, primero desliza suavemente y luego inicia el flujo
    if (mode === 'aspirate' && zone !== 'left') {
      this.animateToolTo(-150, 14, 0, () => {
        executeStep();
        this.flowTimer = setInterval(executeStep, 85);
      });
    } else if (mode === 'dispense' && zone !== 'right') {
      this.animateToolTo(150, 10, st.angle === 0 ? 35 : st.angle, () => {
        executeStep();
        this.flowTimer = setInterval(executeStep, 85);
      });
    } else {
      executeStep();
      this.flowTimer = setInterval(executeStep, 85);
    }
  },

  stopContinuousFlow() {
    if (this.flowTimer) {
      clearInterval(this.flowTimer);
      this.flowTimer = null;
    }
    if (!this.tiltPourTimer) {
      this.showDynamicStream(false);
    }
  },

  // Actualiza niveles de agua y textos sin destruir el DOM completo para que sea 100% fluido a 60fps
  updateLiveLevelsInDOM() {
    const st = this.toolInteractiveState;
    const toolKey = this.state.selectedTool || 'pipeta';
    if (toolKey !== 'pipeta') {
      this.renderWorkbenchScene();
      return;
    }

    const readoutEl = document.getElementById('workbenchInstrumentReadout');
    if (readoutEl) readoutEl.innerText = `En Pipeta: ${st.toolVol.toFixed(1)} / 10.0 mL`;

    const srcTitle = document.getElementById('wbLeftBeakerTitle');
    const srcFill = document.getElementById('wbLeftBeakerFill');
    if (srcTitle) srcTitle.innerText = `💧 Vaso de Agua (${st.sourceVol.toFixed(1)} mL)`;
    if (srcFill) srcFill.style.height = `${Math.min(92, Math.max(6, (st.sourceVol / 60) * 100))}%`;

    const dstTitle = document.getElementById('wbRightFlaskTitle');
    const dstFill = document.getElementById('wbRightFlaskFill');
    if (dstTitle) dstTitle.innerText = `🧪 Matraz Receptor (${st.targetVol.toFixed(1)} mL)`;
    if (dstFill) dstFill.style.height = `${Math.min(92, Math.max(4, (st.targetVol / 15) * 100))}%`;

    const liqHeight = Math.round((st.toolVol / 10) * 84);
    const liqY = 148 - liqHeight;
    const pipRect = document.getElementById('wbPipetteLiqRect');
    const pipMeniscus = document.getElementById('wbPipetteMeniscus');
    const pipTipFill = document.getElementById('wbPipetteTipFill');
    const pipLine = document.getElementById('wbPipetteGuideLine');
    const pipText = document.getElementById('wbPipetteGuideText');

    if (pipRect) {
      pipRect.setAttribute('y', liqY);
      pipRect.setAttribute('height', liqHeight);
    }
    if (pipMeniscus) {
      pipMeniscus.setAttribute('d', st.toolVol > 0 ? `M105 ${liqY} Q110 ${liqY + 4} 115 ${liqY}` : '');
    }
    if (pipTipFill) {
      pipTipFill.style.display = st.toolVol > 0 ? 'block' : 'none';
    }
    if (pipLine) {
      pipLine.setAttribute('y1', liqY);
      pipLine.setAttribute('y2', liqY);
    }
    if (pipText) {
      pipText.setAttribute('y', liqY + 3);
      pipText.textContent = `${st.toolVol.toFixed(1)} mL`;
    }
  },

  // Ejecuta acciones puntuales con animación suave
  performWorkbenchAction(action) {
    const toolKey = this.state.selectedTool || 'pipeta';
    const st = this.toolInteractiveState;
    const zone = this.getActiveWorkZone();
    const coachEl = document.getElementById('interactiveLiveCoaching');

    if (toolKey === 'pipeta') {
      if (action === 'meniscus5') {
        const doEnrase = () => {
          const diff = 5.0 - st.toolVol;
          st.sourceVol = parseFloat(Math.max(0, st.sourceVol - diff).toFixed(1));
          st.toolVol = 5.0;
          this.triggerFluidEffect('left', '#38bdf8');
          this.updateLiveLevelsInDOM();
          if (coachEl) {
            coachEl.innerHTML = `🎯 <strong>Enrasado exacto a 5.0 mL (0° Vertical):</strong> El menisco cóncavo quedó al ras del aforo. Ahora arrastra la pipeta hacia el Matraz Receptor derecho e inclínala (o mantén presionado Dispensar).`;
          }
        };
        if (zone !== 'left') {
          this.animateToolTo(-150, 14, 0, doEnrase);
        } else {
          this.animateToolTo(st.posX, st.posY, 0, doEnrase);
        }
      } else if (action === 'dispenseAll') {
        if (st.toolVol <= 0) {
          if (coachEl) coachEl.innerHTML = `⚠️ La pipeta está vacía (<strong>0.0 mL</strong>). Primero aspira agua del vaso izquierdo.`;
          return;
        }
        const startEmpty = () => {
          this.startContinuousFlow('dispense');
        };
        if (zone !== 'right') {
          this.animateToolTo(150, 10, 40, startEmpty);
        } else {
          this.animateToolTo(st.posX, st.posY, 40, startEmpty);
        }
      }
      return;
    }

    if (toolKey === 'matraz') {
      if (action === 'fillSource') {
        this.animateToolTo(-145, 10, 0, () => {
          const add = Math.min(50, st.sourceVol);
          st.sourceVol -= add;
          st.toolVol = Math.min(250, st.toolVol + add);
          this.triggerFluidEffect('left', '#38bdf8');
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `💧 Se trasvasaron <strong>50 mL</strong> desde la Probeta hacia el Matraz Erlenmeyer (Total: <strong>${st.toolVol} mL</strong>).`;
        });
      } else if (action === 'addIndicator') {
        this.animateToolTo(145, 10, 0, () => {
          st.isMixed = true;
          this.triggerFluidEffect('right', '#ec4899');
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `🧪 Se añadieron gotas de Fenolftaleína. Ahora presiona <strong>"🔄 Agitar en Órbita"</strong> para homogenizar.`;
        });
      } else if (action === 'swirl') {
        this.animateToolTo(st.posX, st.posY, st.angle === 18 ? -18 : 18, () => {
          st.isMixed = true;
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `✅ <strong>Agitación orbital completada:</strong> La solución viró a color fucsia homogéneo sin derrames.`;
        });
      } else if (action === 'pourOut') {
        this.animateToolTo(145, 10, 45, () => {
          st.targetVol += st.toolVol;
          st.toolVol = 0;
          this.triggerFluidEffect('right', '#ec4899');
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `🫗 Se trasvasó la mezcla titulada al vaso colector derecho.`;
        });
      }
    } else if (toolKey === 'tubo') {
      if (action === 'fillTube') {
        this.animateToolTo(-145, 10, 0, () => {
          st.toolVol = Math.min(10, st.toolVol + 3);
          this.triggerFluidEffect('left', '#38bdf8');
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `💧 Se cargaron <strong>3 mL</strong> en el Tubo de Ensayo (1/3 de capacidad segura).`;
        });
      } else if (action === 'precipitate') {
        st.isMixed = true;
        this.triggerFluidEffect(zone === 'right' ? 'right' : 'left', '#facc15');
        this.renderWorkbenchScene();
        if (coachEl) coachEl.innerHTML = `✨ <strong>¡Precipitado formado!</strong> Se observa un sólido insoluble amarillo en el fondo del tubo.`;
      } else if (action === 'heatTube') {
        this.animateToolTo(145, 8, 45, () => {
          st.waterTemp = 78.0;
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `🔥 <strong>Calentamiento seguro a 45°:</strong> El tubo está inclinado sobre el mechero (${st.waterTemp} °C).`;
        });
      } else if (action === 'rackTube') {
        this.animateToolTo(0, 0, 0, () => {
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `🧪 Tubo colocado verticalmente en su gradilla de reposo.`;
        });
      }
    } else if (toolKey === 'mechero') {
      if (action === 'igniteYellow') {
        st.toolVol = 1;
        st.flameBlue = false;
        this.renderWorkbenchScene();
        if (coachEl) coachEl.innerHTML = `🟡 <strong>Mechero encendido (Llama Amarilla 600 °C):</strong> Abre la virola de aire para obtener llama azul.`;
      } else if (action === 'openCollarBlue') {
        st.toolVol = 1;
        st.flameBlue = true;
        this.renderWorkbenchScene();
        if (coachEl) coachEl.innerHTML = `🔵 <strong>Llama Azul Oxidante (1500 °C):</strong> Desliza el mechero al Vaso Derecho para calentar el agua.`;
      } else if (action === 'heatBeaker') {
        this.animateToolTo(145, 18, 0, () => {
          st.toolVol = 1;
          st.flameBlue = true;
          st.waterTemp = Math.min(100.0, parseFloat((st.waterTemp + 26.5).toFixed(1)));
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `🌡️ <strong>Calentando Vaso:</strong> Temperatura del agua en <strong>${st.waterTemp.toFixed(1)} °C</strong> ${st.waterTemp >= 95 ? '(¡Hirviendo!)' : ''}.`;
        });
      } else if (action === 'turnOff') {
        st.toolVol = 0;
        this.renderWorkbenchScene();
        if (coachEl) coachEl.innerHTML = `🛑 Paso de gas cerrado. Mechero apagado.`;
      }
    } else if (toolKey === 'balanza' || toolKey === 'espatula') {
      if (action === 'tare') {
        st.tared = true;
        st.targetVol = 0.0;
        this.renderWorkbenchScene();
        if (coachEl) coachEl.innerHTML = `⚖️ <strong>Balanza Tarada (0.000 g):</strong> Ahora extrae sal del frasco izquierdo con la espátula.`;
      } else if (action === 'scoopSalt') {
        this.animateToolTo(-145, 10, -15, () => {
          const scoop = Math.min(1.15, st.sourceVol);
          st.sourceVol = parseFloat((st.sourceVol - scoop).toFixed(2));
          st.toolVol = parseFloat((st.toolVol + scoop).toFixed(2));
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `🥄 <strong>Muestra en la hoja:</strong> Recogiste <strong>${st.toolVol.toFixed(2)} g</strong> de NaCl. Llévala a la balanza (derecha).`;
        });
      } else if (action === 'depositScale') {
        this.animateToolTo(145, 10, 20, () => {
          st.targetVol = parseFloat((st.targetVol + st.toolVol).toFixed(2));
          st.toolVol = 0.0;
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `✅ <strong>Pesaje en vivo:</strong> Lectura en pantalla digital: <strong>${st.targetVol.toFixed(3)} g</strong>.`;
        });
      } else if (action === 'cleanSpatula') {
        this.animateToolTo(0, 0, 0, () => {
          st.toolVol = 0;
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `✨ Espátula limpia y lista.`;
        });
      }
    } else if (toolKey === 'termometro' || toolKey === 'phmetro') {
      if (action === 'dipLeft') {
        this.animateToolTo(-145, 16, 0, () => {
          st.waterTemp = 18.2;
          st.measuredPH = 2.4;
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = toolKey === 'termometro'
            ? `❄️ <strong>Vaso Izquierdo (Baño Frío):</strong> Lectura estabilizada en <strong>18.2 °C</strong>.`
            : `🔴 <strong>Solución Ácida (HCl):</strong> Lectura estabilizada en <strong>pH 2.40</strong>.`;
        });
      } else if (action === 'dipRight') {
        this.animateToolTo(145, 16, 0, () => {
          st.waterTemp = 88.5;
          st.measuredPH = 12.6;
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = toolKey === 'termometro'
            ? `🔥 <strong>Vaso Derecho (Agua Caliente):</strong> Lectura estabilizada en <strong>88.5 °C</strong>.`
            : `🔵 <strong>Solución Alcalina (NaOH):</strong> Lectura estabilizada en <strong>pH 12.60</strong>.`;
        });
      } else if (action === 'rinseProbe') {
        this.animateToolTo(0, 0, 0, () => {
          st.waterTemp = 21.5;
          st.measuredPH = 7.0;
          this.renderWorkbenchScene();
          if (coachEl) coachEl.innerHTML = `🚿 <strong>Sonda enjuagada:</strong> Calibrada en punto neutro (<strong>${toolKey === 'termometro' ? '21.5 °C' : 'pH 7.00'}</strong>).`;
        });
      }
    }
  },

  applyInteractiveToolTransform() {
    const { posX, posY, angle, scale } = this.toolInteractiveState;
    const zone = this.getActiveWorkZone();

    const box = document.getElementById('interactiveToolTransformBox');
    if (box) {
      box.style.transform = `translate3d(${posX}px, ${posY}px, 0) rotate(${angle}deg) scale(${scale / 100})`;
    }

    const lblAngle = document.getElementById('lblToolAngle');
    const lblScale = document.getElementById('lblToolScale');
    const lblPosX = document.getElementById('lblToolPosX');
    const badge = document.getElementById('interactiveStageCoordsBadge');
    const zoneBadge = document.getElementById('interactiveZoneBadge');

    if (lblAngle) lblAngle.innerText = `${angle}°`;
    if (lblScale) lblScale.innerText = `${scale}%`;
    if (lblPosX) {
      lblPosX.innerText = zone === 'left' ? 'Vaso Izquierdo' : (zone === 'right' ? 'Matraz Derecho' : `X: ${Math.round(posX)}`);
    }
    if (badge) {
      badge.innerText = `🖱️ Arrastra libremente | Pos: (${Math.round(posX)}, ${Math.round(posY)}) | Giro: ${angle}° | Zoom: ${scale}%`;
    }
    if (zoneBadge) {
      if (zone === 'left') {
        zoneBadge.innerText = '📍 Sobre Vaso Izquierdo (Listo para Extraer)';
        zoneBadge.style.color = '#38bdf8';
        zoneBadge.style.borderColor = '#0284c7';
      } else if (zone === 'right') {
        zoneBadge.innerText = '📍 Sobre Matraz Derecho (Inclina ≥30° o Dispensa)';
        zoneBadge.style.color = '#4ade80';
        zoneBadge.style.borderColor = '#16a34a';
      } else {
        zoneBadge.innerText = '📍 Zona Central (En Transporte)';
        zoneBadge.style.color = '#fde047';
        zoneBadge.style.borderColor = '#f59e0b';
      }
    }
  },

  // Renderiza los recipientes izquierdo/derecho, los botones de acción continua y el instrumento
  renderWorkbenchScene() {
    const toolKey = this.state.selectedTool || 'pipeta';
    const st = this.toolInteractiveState;

    const leftEl = document.getElementById('workbenchLeftStation');
    const rightEl = document.getElementById('workbenchRightStation');
    const actionsEl = document.getElementById('workbenchActionButtons');
    const readoutEl = document.getElementById('workbenchInstrumentReadout');
    const missionEl = document.getElementById('workbenchMissionText');
    const box = document.getElementById('interactiveToolTransformBox');

    if (!leftEl || !rightEl || !actionsEl || !box) return;

    if (toolKey === 'pipeta') {
      if (missionEl) {
        missionEl.innerText = 'Arrastra la pipeta libremente: 1) Mantén presionado "Aspirar Agua" en el Vaso Izquierdo. 2) Llévala al Matraz Derecho e inclínala (≥ 30°) o mantén presionado "Dispensar" para verter el agua.';
      }
      if (readoutEl) readoutEl.innerText = `En Pipeta: ${st.toolVol.toFixed(1)} / 10.0 mL`;

      const srcPct = Math.min(92, Math.max(6, (st.sourceVol / 60) * 100));
      leftEl.innerHTML = `
        <div id="wbLeftBeakerTitle" style="font-size: 0.72rem; font-weight: 700; color: #38bdf8; margin-bottom: 5px; text-shadow: 0 1px 3px #000;">💧 Vaso de Agua (${st.sourceVol.toFixed(1)} mL)</div>
        <div style="width: 84px; height: 96px; border: 2.5px solid #94a3b8; border-top: none; border-radius: 0 0 10px 10px; margin: 0 auto; position: relative; background: rgba(255,255,255,0.05); overflow: hidden;">
          <div id="wbLeftBeakerFill" style="position: absolute; bottom: 0; left: 0; right: 0; height: ${srcPct}%; background: linear-gradient(180deg, #38bdf8, #0284c7); opacity: 0.88; transition: height 0.08s linear;"></div>
          <div style="position: absolute; right: 5px; top: 14px; font-size: 8.5px; color: #e2e8f0;">50mL</div>
          <div style="position: absolute; right: 5px; top: 50px; font-size: 8.5px; color: #e2e8f0;">25mL</div>
        </div>
      `;

      const dstPct = Math.min(92, Math.max(4, (st.targetVol / 15) * 100));
      rightEl.innerHTML = `
        <div id="wbRightFlaskTitle" style="font-size: 0.72rem; font-weight: 700; color: #4ade80; margin-bottom: 5px; text-shadow: 0 1px 3px #000;">🧪 Matraz Receptor (${st.targetVol.toFixed(1)} mL)</div>
        <div style="width: 86px; height: 96px; border: 2.5px solid #94a3b8; border-top: none; border-radius: 0 0 14px 14px; margin: 0 auto; position: relative; background: rgba(255,255,255,0.05); overflow: hidden;">
          <div id="wbRightFlaskFill" style="position: absolute; bottom: 0; left: 0; right: 0; height: ${dstPct}%; background: linear-gradient(180deg, #22d3ee, #0284c7); opacity: 0.92; transition: height 0.08s linear;"></div>
          <div style="position: absolute; left: 6px; top: 20px; font-size: 8.5px; color: #fde047;">10mL</div>
          <div style="position: absolute; left: 6px; top: 52px; font-size: 8.5px; color: #fde047;">5mL</div>
        </div>
      `;

      actionsEl.innerHTML = `
        <button type="button" class="btn btn-primary" style="font-size: 0.73rem; padding: 0.45rem 0.5rem; justify-content: center; user-select: none;"
          onpointerdown="App.startContinuousFlow('aspirate')" onpointerup="App.stopContinuousFlow()" onpointerleave="App.stopContinuousFlow()">
          💧 1. Mantén para Aspirar Agua
        </button>
        <button type="button" class="btn btn-secondary" style="font-size: 0.73rem; padding: 0.45rem 0.5rem; justify-content: center;"
          onclick="App.performWorkbenchAction('meniscus5')">
          🎯 2. Enrasar Exacto (5.0 mL)
        </button>
        <button type="button" class="btn btn-success" style="font-size: 0.73rem; padding: 0.45rem 0.5rem; justify-content: center; user-select: none;"
          onpointerdown="App.startContinuousFlow('dispense')" onpointerup="App.stopContinuousFlow()" onpointerleave="App.stopContinuousFlow()">
          🫗 3. Mantén para Dispensar
        </button>
        <button type="button" class="btn btn-outline" style="font-size: 0.73rem; padding: 0.45rem 0.5rem; justify-content: center; color: #38bdf8; border-color: #0284c7;"
          onclick="App.performWorkbenchAction('dispenseAll')">
          ⏬ 4. Inclinar 45° y Vaciar
        </button>
      `;

      const liqHeight = Math.round((st.toolVol / 10) * 84);
      const liqY = 148 - liqHeight;
      box.innerHTML = `
        <svg viewBox="0 0 220 180" width="190" height="175" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="110" cy="20" rx="20" ry="14" fill="#ef4444" stroke="#fca5a5" stroke-width="1.5"/>
          <rect x="106" y="32" width="8" height="14" fill="#dc2626"/>
          <rect x="103" y="46" width="14" height="102" rx="3" fill="rgba(224,242,254,0.22)" stroke="#e2e8f0" stroke-width="1.8"/>
          <rect id="wbPipetteLiqRect" x="105" y="${liqY}" width="10" height="${liqHeight}" fill="#38bdf8"/>
          <path id="wbPipetteMeniscus" d="${st.toolVol > 0 ? `M105 ${liqY} Q110 ${liqY + 4} 115 ${liqY}` : ''}" fill="none" stroke="#ffffff" stroke-width="2"/>
          <polygon points="103,148 117,148 112,168 108,168" fill="rgba(224,242,254,0.3)" stroke="#e2e8f0" stroke-width="1.5"/>
          <polygon id="wbPipetteTipFill" points="105,148 115,148 111,166 109,166" fill="#38bdf8" style="display: ${st.toolVol > 0 ? 'block' : 'none'};"/>
          <line x1="96" y1="64" x2="104" y2="64" stroke="#f8fafc" stroke-width="1.5"/><text x="92" y="67" font-size="8.5" fill="#cbd5e1" text-anchor="end">10 mL</text>
          <line x1="95" y1="106" x2="105" y2="106" stroke="#facc15" stroke-width="2"/><text x="92" y="109" font-size="8.5" font-weight="bold" fill="#facc15" text-anchor="end">Aforo 5mL</text>
          <line id="wbPipetteGuideLine" x1="118" y1="${liqY}" x2="148" y2="${liqY}" stroke="#38bdf8" stroke-dasharray="3,2" stroke-width="1.5"/>
          <text id="wbPipetteGuideText" x="152" y="${liqY + 3}" font-size="10" font-weight="bold" fill="#38bdf8">${st.toolVol.toFixed(1)} mL</text>
        </svg>
      `;
      return;
    }

    if (toolKey === 'matraz') {
      if (readoutEl) readoutEl.innerText = `Matraz: ${st.toolVol.toFixed(0)} mL ${st.isMixed ? '(Titulado)' : ''}`;
      leftEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #38bdf8; margin-bottom: 4px;">🧪 Probeta Reactivo (${st.sourceVol} mL)</div>
        <div style="width: 46px; height: 92px; border: 2px solid #94a3b8; border-top: none; margin: 0 auto; position: relative; background: rgba(255,255,255,0.05);">
          <div style="position: absolute; bottom: 0; left: 0; right: 0; height: ${Math.min(95, st.sourceVol * 1.6)}%; background: #38bdf8; opacity: 0.8;"></div>
        </div>
      `;
      rightEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #f472b6; margin-bottom: 4px;">💧 Gotero Fenolftaleína + Vaso (${st.targetVol} mL)</div>
        <div style="width: 72px; height: 85px; border: 2px solid #94a3b8; border-top: none; border-radius: 0 0 8px 8px; margin: 0 auto; position: relative; background: rgba(255,255,255,0.05);">
          <div style="position: absolute; bottom: 0; left: 0; right: 0; height: ${Math.min(90, st.targetVol * 0.45)}%; background: #ec4899; opacity: 0.85;"></div>
        </div>
      `;
      actionsEl.innerHTML = `
        <button type="button" class="btn btn-primary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('fillSource')">💧 1. Cargar 50 mL (Izq)</button>
        <button type="button" class="btn btn-secondary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('addIndicator')">🧪 2. Añadir Indicador (Der)</button>
        <button type="button" class="btn btn-success" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('swirl')">🔄 3. Agitar en Órbita</button>
        <button type="button" class="btn btn-outline" style="font-size: 0.73rem; padding: 0.4rem; color: #f472b6; border-color: #db2777;" onclick="App.performWorkbenchAction('pourOut')">🫗 4. Verter Mezcla</button>
      `;
      const liqColor = st.isMixed ? '#ec4899' : '#38bdf8';
      box.innerHTML = `
        <svg viewBox="0 0 220 180" width="185" height="170">
          <rect x="98" y="22" width="24" height="38" fill="rgba(255,255,255,0.18)" stroke="#e2e8f0" stroke-width="2"/>
          <polygon points="98,60 122,60 162,155 58,155" fill="rgba(255,255,255,0.18)" stroke="#e2e8f0" stroke-width="2"/>
          ${st.toolVol > 0 ? `<polygon points="75,115 145,115 160,153 60,153" fill="${liqColor}" opacity="0.88"/>` : ''}
          <text x="110" y="142" font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">${st.toolVol} mL</text>
        </svg>
      `;
      return;
    }

    if (toolKey === 'mechero') {
      if (readoutEl) readoutEl.innerText = st.toolVol ? (st.flameBlue ? 'Llama Azul (1500 °C)' : 'Llama Amarilla (600 °C)') : 'Mechero Apagado';
      leftEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #fbbf24; margin-bottom: 4px;">🔥 Llave de Gas GLP</div>
        <div style="padding: 1rem 0.5rem; background: #1e293b; border: 2px solid #f59e0b; border-radius: 8px; color: #fde047; font-size: 0.75rem; font-weight: 700;">Válvula Abierta</div>
      `;
      rightEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #38bdf8; margin-bottom: 4px;">🌡️ Vaso en Trípode (${st.waterTemp.toFixed(1)} °C)</div>
        <div style="width: 76px; height: 65px; border: 2px solid #cbd5e1; border-top: none; margin: 0 auto; position: relative; background: rgba(56,189,248,0.2);">
          <div style="position: absolute; bottom: 0; left: 0; right: 0; height: 65%; background: ${st.waterTemp > 60 ? '#ef4444' : '#38bdf8'}; opacity: 0.75;"></div>
        </div>
        <div style="width: 86px; height: 22px; border-top: 3px solid #94a3b8; border-left: 3px solid #94a3b8; border-right: 3px solid #94a3b8; margin: 0 auto;"></div>
      `;
      actionsEl.innerHTML = `
        <button type="button" class="btn btn-secondary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('igniteYellow')">🟡 1. Encender Llama Amarilla</button>
        <button type="button" class="btn btn-primary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('openCollarBlue')">🔵 2. Abrir Virola (Llama Azul)</button>
        <button type="button" class="btn btn-success" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('heatBeaker')">🔥 3. Calentar Vaso (Der)</button>
        <button type="button" class="btn btn-outline" style="font-size: 0.73rem; padding: 0.4rem; color: #f87171; border-color: #ef4444;" onclick="App.performWorkbenchAction('turnOff')">🛑 4. Apagar Mechero</button>
      `;
      const flameColor = st.flameBlue ? '#38bdf8' : '#facc15';
      box.innerHTML = `
        <svg viewBox="0 0 220 180" width="180" height="170">
          ${st.toolVol ? `<path d="M98 78 Q82 32 110 8 Q138 32 122 78 Z" fill="${flameColor}" opacity="0.92"/>` : ''}
          <rect x="101" y="78" width="18" height="72" fill="#d97706" stroke="#fde047" stroke-width="1.5"/>
          <rect x="96" y="125" width="28" height="14" rx="2" fill="#94a3b8"/>
          <ellipse cx="110" cy="158" rx="45" ry="10" fill="#475569" stroke="#cbd5e1" stroke-width="1.5"/>
        </svg>
      `;
      return;
    }

    if (toolKey === 'tubo') {
      if (readoutEl) readoutEl.innerText = `Tubo: ${st.toolVol.toFixed(0)} mL | ${st.waterTemp.toFixed(0)} °C`;
      leftEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #38bdf8; margin-bottom: 4px;">💧 Reactivos A + B</div>
        <div style="width: 68px; height: 80px; border: 2px solid #94a3b8; border-top: none; border-radius: 0 0 8px 8px; margin: 0 auto; background: rgba(56,189,248,0.35);"></div>
      `;
      rightEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #f97316; margin-bottom: 4px;">🔥 Mechero Encendido</div>
        <div style="width: 24px; height: 42px; background: #38bdf8; border-radius: 50% 50% 20% 20%; margin: 0 auto; box-shadow: 0 0 12px #38bdf8;"></div>
        <div style="width: 48px; height: 40px; background: #475569; margin: 0 auto; border-radius: 4px;"></div>
      `;
      actionsEl.innerHTML = `
        <button type="button" class="btn btn-primary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('fillTube')">💧 1. Llenar 1/3 Tubo (Izq)</button>
        <button type="button" class="btn btn-secondary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('precipitate')">✨ 2. Formar Precipitado</button>
        <button type="button" class="btn btn-success" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('heatTube')">🔥 3. Calentar a 45° (Der)</button>
        <button type="button" class="btn btn-outline" style="font-size: 0.73rem; padding: 0.4rem; color: #cbd5e1;" onclick="App.performWorkbenchAction('rackTube')">🧪 4. Poner en Gradilla</button>
      `;
      box.innerHTML = this.renderTool2DModel(toolKey);
      return;
    }

    if (toolKey === 'balanza' || toolKey === 'espatula') {
      if (readoutEl) readoutEl.innerText = `En Espátula: ${st.toolVol.toFixed(2)} g | Balanza: ${st.targetVol.toFixed(3)} g`;
      leftEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #e2e8f0; margin-bottom: 4px;">🧂 Frasco NaCl (${st.sourceVol.toFixed(1)} g)</div>
        <div style="width: 68px; height: 82px; border: 2px solid #cbd5e1; border-radius: 8px; margin: 0 auto; background: rgba(255,255,255,0.12); display: flex; align-items: flex-end; justify-content: center; padding-bottom: 6px;">
          <div style="width: 85%; height: 45%; background: #f8fafc; border-radius: 4px;"></div>
        </div>
      `;
      rightEl.innerHTML = `
        <div style="font-size: 0.7rem; font-weight: 700; color: #4ade80; margin-bottom: 4px;">⚖️ Balanza Digital</div>
        <div style="background: #000; border: 2px solid #22c55e; color: #22c55e; font-family: monospace; font-weight: 800; padding: 0.35rem; border-radius: 6px; font-size: 0.9rem; margin-bottom: 4px;">
          ${st.targetVol.toFixed(3)} g
        </div>
        <div style="width: 90px; height: 18px; background: #64748b; margin: 0 auto; border-radius: 4px;"></div>
      `;
      actionsEl.innerHTML = `
        <button type="button" class="btn btn-secondary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('tare')">🔘 1. Tarar Balanza (0.000 g)</button>
        <button type="button" class="btn btn-primary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('scoopSalt')">🥄 2. Extraer Sal (Izq)</button>
        <button type="button" class="btn btn-success" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('depositScale')">⚖️ 3. Depositar y Pesar (Der)</button>
        <button type="button" class="btn btn-outline" style="font-size: 0.73rem; padding: 0.4rem; color: #cbd5e1;" onclick="App.performWorkbenchAction('cleanSpatula')">✨ 4. Limpiar Espátula</button>
      `;
      box.innerHTML = this.renderTool2DModel(toolKey);
      return;
    }

    // Termómetro y pH-metro
    if (readoutEl) {
      readoutEl.innerText = toolKey === 'termometro'
        ? `Lectura: ${st.waterTemp.toFixed(1)} °C`
        : `Lectura: pH ${(st.measuredPH !== null ? st.measuredPH : 7.0).toFixed(2)}`;
    }
    leftEl.innerHTML = `
      <div style="font-size: 0.7rem; font-weight: 700; color: #f87171; margin-bottom: 4px;">${toolKey === 'termometro' ? '❄️ Vaso Baño Frío (18.2 °C)' : '🔴 Vaso Ácido HCl (pH 2.4)'}</div>
      <div style="width: 74px; height: 82px; border: 2px solid #94a3b8; border-top: none; border-radius: 0 0 10px 10px; margin: 0 auto; background: rgba(239,68,68,0.28);"></div>
    `;
    rightEl.innerHTML = `
      <div style="font-size: 0.7rem; font-weight: 700; color: #38bdf8; margin-bottom: 4px;">${toolKey === 'termometro' ? '🔥 Vaso Agua Caliente (88.5 °C)' : '🔵 Vaso Base NaOH (pH 12.6)'}</div>
      <div style="width: 74px; height: 82px; border: 2px solid #94a3b8; border-top: none; border-radius: 0 0 10px 10px; margin: 0 auto; background: rgba(56,189,248,0.28);"></div>
    `;
    actionsEl.innerHTML = `
      <button type="button" class="btn btn-primary" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('dipLeft')">↙️ 1. Sumergir en Vaso Izq</button>
      <button type="button" class="btn btn-success" style="font-size: 0.73rem; padding: 0.4rem;" onclick="App.performWorkbenchAction('dipRight')">↘️ 2. Sumergir en Vaso Der</button>
      <button type="button" class="btn btn-secondary" style="font-size: 0.73rem; padding: 0.4rem; grid-column: span 2;" onclick="App.performWorkbenchAction('rinseProbe')">🚿 3. Enjuagar Sonda con Agua Destilada (Neutro)</button>
    `;
    box.innerHTML = this.renderTool2DModel(toolKey);
  },

  // ================= GENERADOR DE MODELOS 2D VECTORIALES SVG =================
  renderTool2DModel(toolKey) {
    if (toolKey === 'pipeta') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="pipGlass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.8"/><stop offset="50%" stop-color="#e0f2fe" stop-opacity="0.3"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.2"/></linearGradient>
            <linearGradient id="pipLiquid" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0284c7"/><stop offset="50%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient>
            <linearGradient id="pipBulb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="50%" stop-color="#f87171"/><stop offset="100%" stop-color="#b91c1c"/></linearGradient>
          </defs>
          <ellipse cx="160" cy="22" rx="22" ry="16" fill="url(#pipBulb)" stroke="#991b1b" stroke-width="1.5"/>
          <rect x="156" y="36" width="8" height="12" fill="#ef4444" stroke="#991b1b"/>
          <rect x="154" y="48" width="12" height="100" rx="3" fill="url(#pipGlass)" stroke="#64748b" stroke-width="1.5"/>
          <rect x="156" y="80" width="8" height="68" fill="url(#pipLiquid)"/>
          <path d="M156 80 Q160 83 164 80" fill="none" stroke="#0284c7" stroke-width="1.5" style="animation: meniscusFlow 2s ease-in-out infinite;"/>
          <polygon points="154,148 166,148 162,166 158,166" fill="url(#pipGlass)" stroke="#64748b" stroke-width="1.5"/>
          <polygon points="156,148 164,148 161,164 159,164" fill="url(#pipLiquid)"/>
          <circle cx="160" cy="172" r="3.5" fill="#38bdf8" style="animation: dropFall 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;"/>
          <line x1="150" y1="65" x2="157" y2="65" stroke="#334155" stroke-width="1.5"/><text x="144" y="68" font-size="9" font-family="monospace" font-weight="bold" fill="#0f172a" text-anchor="end">0 mL</text>
          <line x1="152" y1="75" x2="156" y2="75" stroke="#64748b" stroke-width="1"/>
          <line x1="150" y1="85" x2="157" y2="85" stroke="#dc2626" stroke-width="2"/><text x="144" y="88" font-size="9" font-family="monospace" font-weight="bold" fill="#dc2626" text-anchor="end">Aforo 5 mL</text>
          <line x1="152" y1="95" x2="156" y2="95" stroke="#64748b" stroke-width="1"/>
          <line x1="150" y1="105" x2="157" y2="105" stroke="#334155" stroke-width="1.5"/><text x="144" y="108" font-size="9" font-family="monospace" font-weight="bold" fill="#0f172a" text-anchor="end">7 mL</text>
          <line x1="150" y1="125" x2="157" y2="125" stroke="#334155" stroke-width="1.5"/><text x="144" y="128" font-size="9" font-family="monospace" font-weight="bold" fill="#0f172a" text-anchor="end">10 mL</text>
          <line x1="165" y1="80" x2="210" y2="80" stroke="#0284c7" stroke-dasharray="3,3" stroke-width="1.5"/>
          <text x="215" y="83" font-size="10" font-family="sans-serif" font-weight="bold" fill="#0284c7">👁️ Nivel Menisco Cóncavo</text>
        </svg>
      `;
    }

    if (toolKey === 'matraz') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="erlenLiquid" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.85"/><stop offset="50%" stop-color="#0284c7" stop-opacity="0.9"/><stop offset="100%" stop-color="#1d4ed8" stop-opacity="0.95"/></linearGradient>
            <linearGradient id="flaskGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.7"/><stop offset="30%" stop-color="#f8fafc" stop-opacity="0.2"/><stop offset="100%" stop-color="#94a3b8" stop-opacity="0.4"/></linearGradient>
          </defs>
          <ellipse cx="160" cy="165" rx="55" ry="8" fill="#cbd5e1" opacity="0.6"/>
          <rect x="150" y="22" width="20" height="42" fill="url(#flaskGlass)" stroke="#475569" stroke-width="2"/>
          <ellipse cx="160" cy="22" rx="13" ry="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
          <polygon points="150,60 170,60 215,158 105,158" fill="url(#flaskGlass)" stroke="#475569" stroke-width="2"/>
          <ellipse cx="160" cy="158" rx="55" ry="9" fill="url(#flaskGlass)" stroke="#475569" stroke-width="2"/>
          <path d="M125 120 Q145 115 160 120 T195 120 L213 156 Q160 166 107 156 Z" fill="url(#erlenLiquid)" opacity="0.85"/>
          <ellipse cx="160" cy="120" rx="35" ry="6" fill="#7dd3fc" opacity="0.6"/>
          <circle cx="140" cy="138" r="3" fill="#ffffff" opacity="0.7"/>
          <circle cx="170" cy="142" r="4" fill="#ffffff" opacity="0.6"/>
          <circle cx="155" cy="130" r="2.5" fill="#ffffff" opacity="0.8"/>
          <line x1="165" y1="85" x2="178" y2="85" stroke="#334155" stroke-width="1.5"/><text x="182" y="88" font-size="9" font-family="monospace" fill="#334155">250 mL</text>
          <line x1="172" y1="105" x2="187" y2="105" stroke="#334155" stroke-width="1.5"/><text x="191" y="108" font-size="9" font-family="monospace" fill="#334155">150 mL</text>
          <line x1="178" y1="125" x2="197" y2="125" stroke="#334155" stroke-width="1.5"/><text x="201" y="128" font-size="9" font-family="monospace" fill="#334155">50 mL</text>
          <path d="M153 66 L118 148" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
        </svg>
      `;
    }

    if (toolKey === 'tubo') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="tubeLiquid" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#38bdf8" stop-opacity="0.8"/><stop offset="80%" stop-color="#0284c7" stop-opacity="0.9"/><stop offset="100%" stop-color="#f59e0b" stop-opacity="1"/></linearGradient>
          </defs>
          <rect x="70" y="145" width="180" height="16" rx="4" fill="#d97706" stroke="#b45309" stroke-width="1.5"/>
          <rect x="90" y="60" width="14" height="85" fill="#b45309"/>
          <rect x="216" y="60" width="14" height="85" fill="#b45309"/>
          <rect x="70" y="55" width="180" height="12" rx="3" fill="#d97706" stroke="#b45309" stroke-width="1.5"/>
          <rect x="110" y="25" width="22" height="110" rx="11" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" opacity="0.4"/>
          <rect x="149" y="18" width="24" height="126" rx="12" fill="#ffffff" stroke="#334155" stroke-width="2" opacity="0.9"/>
          <ellipse cx="161" cy="18" rx="14" ry="4" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>
          <path d="M151 55 Q161 58 171 55 L171 132 A10 10 0 0 1 151 132 Z" fill="url(#tubeLiquid)"/>
          <path d="M151 126 Q161 129 171 126 L171 132 A10 10 0 0 1 151 132 Z" fill="#f59e0b" stroke="#d97706"/>
          <circle cx="160" cy="70" r="2.5" fill="#ffffff" opacity="0.8"/>
          <circle cx="157" cy="90" r="2" fill="#ffffff" opacity="0.8"/>
          <circle cx="163" cy="105" r="3" fill="#ffffff" opacity="0.8"/>
          <rect x="188" y="25" width="22" height="110" rx="11" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" opacity="0.4"/>
          <line x1="172" y1="130" x2="225" y2="130" stroke="#d97706" stroke-width="1.5" stroke-dasharray="3,3"/>
          <text x="230" y="133" font-size="10" font-family="sans-serif" font-weight="bold" fill="#b45309">Precipitado Insoluble</text>
        </svg>
      `;
    }

    if (toolKey === 'mechero') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="metalBase" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#334155"/><stop offset="50%" stop-color="#64748b"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
            <linearGradient id="brassBarrel" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#d97706"/><stop offset="50%" stop-color="#fbbf24"/><stop offset="100%" stop-color="#92400e"/></linearGradient>
            <linearGradient id="blueFlame" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#1d4ed8" stop-opacity="0.9"/><stop offset="50%" stop-color="#38bdf8" stop-opacity="0.95"/><stop offset="90%" stop-color="#e0f2fe" stop-opacity="0.7"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.9"/></linearGradient>
            <linearGradient id="innerCone" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#38bdf8" stop-opacity="0.3"/></linearGradient>
          </defs>
          <ellipse cx="160" cy="160" rx="55" ry="12" fill="url(#metalBase)" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="160" cy="155" rx="35" ry="6" fill="#475569"/>
          <path d="M125 145 L95 148 L95 156 L125 152 Z" fill="#475569" stroke="#1e293b"/>
          <circle cx="95" cy="152" r="5" fill="#f59e0b"/>
          <rect x="151" y="80" width="18" height="75" fill="url(#brassBarrel)" stroke="#78350f" stroke-width="1.5"/>
          <rect x="148" y="130" width="24" height="15" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
          <ellipse cx="160" cy="137" rx="4" ry="4" fill="#0f172a"/>
          <rect x="149" y="75" width="22" height="6" rx="1" fill="#475569" stroke="#1e293b"/>
          <path d="M150 75 Q135 40 160 12 Q185 40 170 75 Z" fill="url(#blueFlame)" style="transform-origin: 160px 75px; animation: flameFlicker 0.3s infinite alternate; filter: drop-shadow(0 0 10px rgba(56, 189, 248, 0.8));"/>
          <path d="M154 75 Q147 50 160 35 Q173 50 166 75 Z" fill="url(#innerCone)" opacity="0.9"/>
          <line x1="172" y1="25" x2="215" y2="25" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="3,3"/>
          <text x="220" y="28" font-size="10" font-family="sans-serif" font-weight="bold" fill="#0284c7">Zona Oxidante (1500 °C)</text>
          <line x1="168" y1="55" x2="215" y2="55" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>
          <text x="220" y="58" font-size="9" font-family="sans-serif" fill="#64748b">Cono interior (300 °C)</text>
        </svg>
      `;
    }

    if (toolKey === 'balanza') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="scalePan" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="50%" stop-color="#ffffff"/><stop offset="100%" stop-color="#94a3b8"/></linearGradient>
          </defs>
          <rect x="75" y="95" width="170" height="65" rx="10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>
          <rect x="85" y="160" width="16" height="6" rx="2" fill="#334155"/>
          <rect x="219" y="160" width="16" height="6" rx="2" fill="#334155"/>
          <rect x="95" y="30" width="130" height="65" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" opacity="0.5"/>
          <rect x="157" y="70" width="6" height="25" fill="#64748b"/>
          <ellipse cx="160" cy="70" rx="35" ry="6" fill="url(#scalePan)" stroke="#475569" stroke-width="1.5"/>
          <path d="M135 68 Q160 74 185 68" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5" opacity="0.9"/>
          <polygon points="152,66 156,63 160,65 156,68" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8"/>
          <polygon points="158,67 163,64 167,66 162,69" fill="#fef08a" stroke="#ca8a04" stroke-width="0.8"/>
          <polygon points="160,63 164,60 168,62 164,65" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8"/>
          <rect x="115" y="112" width="90" height="26" rx="4" fill="#000000" stroke="#334155" stroke-width="1.5"/>
          <text x="160" y="130" font-family="monospace" font-size="14" font-weight="bold" fill="#22c55e" text-anchor="middle" letter-spacing="1">2.300 g</text>
          <rect x="90" y="116" width="18" height="18" rx="3" fill="#cbd5e1" stroke="#64748b"/>
          <text x="99" y="129" font-size="7" font-weight="bold" fill="#1e293b" text-anchor="middle">ON</text>
          <rect x="212" y="116" width="22" height="18" rx="3" fill="#2563eb" stroke="#1d4ed8"/>
          <text x="223" y="128" font-size="7" font-weight="bold" fill="#ffffff" text-anchor="middle">TARE</text>
        </svg>
      `;
    }

    if (toolKey === 'termometro') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="probeMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#94a3b8"/><stop offset="50%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
          </defs>
          <rect x="135" y="20" width="50" height="75" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <ellipse cx="160" cy="20" rx="20" ry="4" fill="#334155"/>
          <rect x="143" y="32" width="34" height="22" rx="3" fill="#000000" stroke="#475569" stroke-width="1"/>
          <text x="160" y="48" font-family="monospace" font-size="10" font-weight="bold" fill="#38bdf8" text-anchor="middle">86.4°C</text>
          <circle cx="160" cy="68" r="5" fill="#2563eb" stroke="#1d4ed8" stroke-width="1"/>
          <text x="160" y="70" font-size="6" font-weight="bold" fill="#ffffff" text-anchor="middle">°C</text>
          <rect x="158" y="95" width="4" height="65" fill="url(#probeMetal)" stroke="#475569" stroke-width="1"/>
          <polygon points="158,160 162,160 160,170" fill="#dc2626"/>
          <circle cx="160" cy="168" r="8" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="2,2" opacity="0.8"/>
          <line x1="165" y1="130" x2="215" y2="130" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3,3"/>
          <text x="220" y="133" font-size="10" font-family="sans-serif" font-weight="bold" fill="#334155">Sonda de Acero Inox</text>
          <line x1="180" y1="43" x2="215" y2="43" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="3,3"/>
          <text x="220" y="46" font-size="10" font-family="sans-serif" font-weight="bold" fill="#0284c7">Lectura Digital LCD</text>
        </svg>
      `;
    }

    if (toolKey === 'phmetro') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="phRainbow" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ef4444"/><stop offset="50%" stop-color="#22c55e"/><stop offset="100%" stop-color="#3b82f6"/></linearGradient>
          </defs>
          <rect x="75" y="30" width="60" height="95" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <rect x="83" y="40" width="44" height="28" rx="3" fill="#000000" stroke="#334155" stroke-width="1"/>
          <text x="105" y="58" font-family="monospace" font-size="12" font-weight="bold" fill="#22c55e" text-anchor="middle">pH 7.0</text>
          <rect x="83" y="74" width="44" height="5" rx="2" fill="url(#phRainbow)"/>
          <path d="M105 125 Q105 145 130 145 T160 140 T180 120" fill="none" stroke="#475569" stroke-width="3"/>
          <rect x="175" y="25" width="12" height="110" rx="3" fill="#f1f5f9" stroke="#334155" stroke-width="1.5"/>
          <rect x="177" y="35" width="8" height="90" fill="#e0f2fe" opacity="0.6"/>
          <circle cx="181" cy="142" r="7" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5" opacity="0.85"/>
          <path d="M174 135 L174 150 Q181 155 188 150 L188 135" fill="none" stroke="#475569" stroke-width="1.5"/>
          <line x1="190" y1="142" x2="230" y2="142" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="3,3"/>
          <text x="235" y="145" font-size="10" font-family="sans-serif" font-weight="bold" fill="#0369a1">Bulbo de Vidrio Sensor</text>
        </svg>
      `;
    }

    if (toolKey === 'espatula') {
      return `
        <svg viewBox="0 0 320 180" width="100%" height="180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="steelMetal" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#64748b"/><stop offset="50%" stop-color="#f8fafc"/><stop offset="100%" stop-color="#475569"/></linearGradient>
          </defs>
          <ellipse cx="160" cy="145" rx="65" ry="14" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.5" opacity="0.7"/>
          <ellipse cx="160" cy="143" rx="55" ry="9" fill="#ffffff" opacity="0.5"/>
          <g transform="translate(145, 134)">
            <polygon points="10,4 16,1 21,3 15,6" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8"/>
            <polygon points="18,6 24,3 29,5 23,8" fill="#f8fafc" stroke="#94a3b8" stroke-width="0.8"/>
            <polygon points="5,7 11,4 16,6 10,9" fill="#ffffff" stroke="#94a3b8" stroke-width="0.8"/>
            <polygon points="12,8 18,5 23,7 17,10" fill="#f1f5f9" stroke="#94a3b8" stroke-width="0.8"/>
          </g>
          <g transform="rotate(-18 160 90)">
            <rect x="120" y="86" width="80" height="8" rx="2" fill="#475569" stroke="#1e293b"/>
            <rect x="70" y="88" width="50" height="4" fill="url(#steelMetal)"/>
            <polygon points="70,87 60,90 70,93" fill="url(#steelMetal)" stroke="#334155" stroke-width="0.8"/>
            <path d="M200 87 L255 87 Q262 90 255 93 L200 93 Z" fill="url(#steelMetal)" stroke="#334155" stroke-width="1"/>
            <polygon points="248,85 253,82 258,84 253,87" fill="#ffffff" stroke="#38bdf8" stroke-width="0.8"/>
          </g>
          <line x1="225" y1="65" x2="255" y2="45" stroke="#334155" stroke-width="1.5" stroke-dasharray="3,3"/>
          <text x="258" y="48" font-size="10" font-family="sans-serif" font-weight="bold" fill="#1e293b">Hoja Acanalada de Acero</text>
          <line x1="160" y1="150" x2="160" y2="168" stroke="#0284c7" stroke-width="1.5" stroke-dasharray="3,3"/>
          <text x="160" y="178" font-size="10" font-family="sans-serif" font-weight="bold" fill="#0284c7" text-anchor="middle">Vidrio de Reloj con Cristales</text>
        </svg>
      `;
    }

    const g = this.getToolGuide(toolKey);
    if (g && g.svg) {
      return `<div style="display: flex; flex-direction: column; justify-content: center; align-items: center; width: 100%; height: 180px; background: #ffffff; border-radius: 8px;">
        <div style="width: 140px; height: 140px;">${g.svg}</div>
        <div style="font-size: 0.72rem; color: #64748b; font-weight: 700; margin-top: 0.2rem;">${g.name}</div>
      </div>`;
    }

    return '<div style="padding: 2rem; color: #64748b;">Modelo 2D en preparación.</div>';
  },

  renderToolPlayground(toolKey) {
    if (toolKey === 'pipeta') {
      return `
        <div style="text-align: center;">
          <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.75rem;">Seleccione el volumen de reactivo líquido a medir y descargar en la cámara:</p>
          <div style="display: flex; gap: 0.5rem; justify-content: center; margin-bottom: 1rem;">
            <button class="btn btn-outline" style="color: #38bdf8; border-color: #0284c7;" onclick="App.simulatePipetteDose(2)">💧 2.0 mL</button>
            <button class="btn btn-primary" onclick="App.simulatePipetteDose(5)">💧 5.0 mL (Recomendado)</button>
            <button class="btn btn-outline" style="color: #38bdf8; border-color: #0284c7;" onclick="App.simulatePipetteDose(10)">💧 10.0 mL</button>
          </div>
          <div id="pipetteStatusMsg" style="font-size: 0.78rem; color: #a5f3fc;">Listo para aspirar alícuota con enrase a la vista.</div>
        </div>
      `;
    }

    if (toolKey === 'matraz') {
      return `
        <div style="text-align: center;">
          <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.75rem;">Imprima movimiento orbital al Erlenmeyer para acelerar el contacto molecular:</p>
          <button class="tool-action-btn" style="margin: 0 auto;" onclick="App.simulateErlenmeyerShake()">
            🔄 Agitar Matraz con Movimiento Circular
          </button>
          <div id="erlenmeyerStatusMsg" style="font-size: 0.78rem; color: #a5f3fc; margin-top: 0.75rem;">El matraz se encuentra en reposo en la mesa.</div>
        </div>
      `;
    }

    if (toolKey === 'tubo') {
      return `
        <div style="text-align: center;">
          <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.75rem;">Realice una prueba rápida a microescala para comprobar formación de precipitado:</p>
          <button class="tool-action-btn" style="margin: 0 auto; background: #0284c7;" onclick="App.simulateTestTubePrecipitate()">
            🧪 Ensayo de Precipitación en Tubo
          </button>
          <div id="tubeStatusMsg" style="font-size: 0.78rem; color: #a5f3fc; margin-top: 0.75rem;">Tubo limpio colocado en la gradilla.</div>
        </div>
      `;
    }

    if (toolKey === 'mechero') {
      const isHeat = this.state.heatActive;
      return `
        <div>
          <div class="responsive-row" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
            <span style="font-size: 0.85rem; color: #94a3b8;">Tipo de Llama:</span>
            <div style="display: flex; gap: 0.4rem;">
              <button class="btn ${this.instrumentState.bunsenFlameType === 'yellow' ? 'btn-secondary' : 'btn-outline'}" style="font-size: 0.75rem;" onclick="App.setBunsenFlame('yellow')">
                🟡 Llama Incompleta (600 °C)
              </button>
              <button class="btn ${this.instrumentState.bunsenFlameType === 'blue' ? 'btn-primary' : 'btn-outline'}" style="font-size: 0.75rem;" onclick="App.setBunsenFlame('blue')">
                🔵 Llama Azul Oxidante (1500 °C)
              </button>
            </div>
          </div>
          <div style="text-align: center; margin-top: 1rem;">
            <button class="tool-action-btn" style="background: ${isHeat ? '#dc2626' : '#ea580c'}; margin: 0 auto;" onclick="App.simulateBunsenToggle()">
              ${isHeat ? '🔥 Apagar Mechero en la Mesa' : '🔥 Encender Mechero Bunsen'}
            </button>
            <div id="bunsenStatusMsg" style="font-size: 0.78rem; color: #fde047; margin-top: 0.75rem;">
              Estado: ${isHeat ? 'Llama activa • Entregando energía cinética' : 'Apagado • Temperatura ambiente'}
            </div>
          </div>
        </div>
      `;
    }

    if (toolKey === 'balanza') {
      return `
        <div style="text-align: center;">
          <div class="digital-scale-display" id="digitalScaleDisplay">
            ${this.instrumentState.scaleGrams.toFixed(3)} g
          </div>
          <div style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn-secondary" style="font-size: 0.8rem;" onclick="App.simulateTareScale()">
              🔘 TARE / CERO (0.000 g)
            </button>
            <button class="btn btn-primary" style="font-size: 0.8rem;" onclick="App.simulateWeighReagent('Na', 2.300)">
              🧂 Pesar 2.300 g de Sodio (Na)
            </button>
            <button class="btn btn-outline" style="color: #38bdf8; border-color: #0284c7; font-size: 0.8rem;" onclick="App.simulateWeighReagent('NaCl', 5.844)">
              🧂 Pesar 5.844 g de Sal (NaCl)
            </button>
          </div>
          <div id="scaleStatusMsg" style="font-size: 0.78rem; color: #86efac; margin-top: 0.75rem;">Plato de pesaje listo. Tarado en 0.000 g.</div>
        </div>
      `;
    }

    if (toolKey === 'termometro') {
      const temp = this.state.heatActive ? 86.4 : 21.5;
      return `
        <div style="text-align: center;">
          <div class="thermometer-display" id="chamberTempDisplay">
            ${temp.toFixed(1)} °C
          </div>
          <button class="tool-action-btn" style="margin: 0 auto; background: #0284c7;" onclick="App.simulateMeasureTemp()">
            🌡️ Leer Temperatura en Vivo de la Cámara
          </button>
          <div id="tempStatusMsg" style="font-size: 0.78rem; color: #a5f3fc; margin-top: 0.75rem;">
            ${this.state.heatActive ? '🔥 Advertencia: Temperatura elevada por acción del mechero.' : '❄️ Temperatura ambiente estable (21.5 °C).'}
          </div>
        </div>
      `;
    }

    if (toolKey === 'phmetro') {
      const ph = this.state.heatActive ? 7.0 : (this.state.particles.length > 0 ? 8.2 : 7.0);
      return `
        <div style="text-align: center;">
          <div class="ph-gauge-display" id="chamberPhDisplay" style="color: ${ph === 7.0 ? '#22c55e' : (ph < 7 ? '#ef4444' : '#38bdf8')};">
            pH ${ph.toFixed(2)}
          </div>
          <button class="tool-action-btn" style="margin: 0 auto; background: #16a34a;" onclick="App.simulateMeasurePH()">
            📊 Sumergir Electrodo y Medir pH
          </button>
          <div id="phStatusMsg" style="font-size: 0.78rem; color: #86efac; margin-top: 0.75rem;">
            Disolución neutra (pH = 7.00). Iones [H⁺] y [OH⁻] en equilibrio estricto.
          </div>
        </div>
      `;
    }

    if (toolKey === 'espatula') {
      return `
        <div style="text-align: center;">
          <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.75rem;">Tome una muestra de cristales sólidos para inspección morfológica:</p>
          <button class="tool-action-btn" style="margin: 0 auto; background: #64748b;" onclick="App.simulateSpatulaSampling()">
            🥄 Tomar Muestra de Cristales con Espátula
          </button>
          <div id="spatulaStatusMsg" style="font-size: 0.78rem; color: #cbd5e1; margin-top: 0.75rem;">Espátula esterilizada lista para muestreo.</div>
        </div>
      `;
    }

    return `
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 0.85rem; text-align: center;">
        <p style="font-size: 0.82rem; color: #334155; margin: 0 0 0.5rem 0;">
          💡 Este instrumento está completamente integrado y disponible en la <strong>Mesa de Laboratorio 2D</strong>.
        </p>
        <button type="button" class="btn btn-primary btn-sm" onclick="App.closeToolGuide();" style="font-weight: 700; padding: 0.35rem 0.75rem;">
          🧪 Usar Instrumento en la Mesa de Trabajo
        </button>
      </div>
    `;
  },

  // Acciones interactivas simuladas en la mesa (RF008)
  simulatePipetteDose(vol) {
    const p = this.practices[this.state.currentPracticeIndex];
    const elem = ReactionEngine.elements[p.reactant1] || ReactionEngine.elements['Na'];
    this.spawnParticles(elem, 4);

    const msg = `Se dosificaron ${vol}.0 mL de reactivo (${elem.name}) en la cámara de reacción mediante pipeta graduada.`;
    const statusEl = document.getElementById('pipetteStatusMsg');
    if (statusEl) statusEl.innerText = `✅ ${msg}`;

    document.getElementById('chamberSubtext').innerText = `• Dosificados ${vol}.0 mL con pipeta graduada`;
    document.getElementById('labLogText').innerText = msg;
    this.showDialog(msg, 'Pipeta Graduada en Acción', '💧');
  },

  simulateErlenmeyerShake() {
    this.state.particles.forEach(p => {
      p.vx = (Math.random() - 0.5) * 4;
      p.vy = (Math.random() - 0.5) * 4;
    });

    if (this.state.particles.length >= 4) {
      this.synthesizeMolecules();
    }

    const msg = 'Se realizó agitación orbital continua en el matraz Erlenmeyer. Las partículas entraron en contacto homogéneo aumentando la probabilidad de colisión reactiva.';
    const statusEl = document.getElementById('erlenmeyerStatusMsg');
    if (statusEl) statusEl.innerText = `✅ Agitación completada. Vórtice homogéneo.`;

    document.getElementById('chamberSubtext').innerText = '• Mezcla homogenizada por agitación orbital';
    document.getElementById('labLogText').innerText = msg;
    this.showDialog(msg, 'Matraz Erlenmeyer en Acción', '🧪');
  },

  simulateTestTubePrecipitate() {
    const p = this.practices[this.state.currentPracticeIndex];
    const elem2 = ReactionEngine.elements[p.reactant2] || ReactionEngine.elements['Cl'];
    this.spawnParticles(elem2, 3);

    const msg = `Micro-ensayo en tubo de ensayo completado. Se observa cambio de fase y precipitado con reactivo ${elem2.name}.`;
    const statusEl = document.getElementById('tubeStatusMsg');
    if (statusEl) statusEl.innerText = `✅ Precipitado visible en el fondo del tubo de ensayo.`;

    document.getElementById('chamberSubtext').innerText = '• Ensayo cualitativo en tubo completado';
    document.getElementById('labLogText').innerText = msg;
    this.showDialog(msg, 'Tubo de Ensayo en Acción', '🧪');
  },

  setBunsenFlame(type) {
    this.instrumentState.bunsenFlameType = type;
    const msgEl = document.getElementById('bunsenStatusMsg');
    if (msgEl) {
      if (type === 'yellow') {
        msgEl.innerText = '🟡 Llama amarilla regulada (Entrada de aire cerrada • 600 °C con hollín).';
      } else {
        msgEl.innerText = '🔵 Llama azul regulada (Entrada de aire abierta • Combustión completa 1500 °C).';
      }
    }
  },

  simulateBunsenToggle() {
    this.triggerHeat();
    const isHeat = this.state.heatActive;
    const btnText = isHeat ? 'Apagar Mechero en la Mesa' : 'Encender Mechero Bunsen';
    const msgEl = document.getElementById('bunsenStatusMsg');
    if (msgEl) {
      msgEl.innerText = isHeat
        ? '🔥 Mechero encendido: Llama azul oxidante entregando 1500 °C a la cámara.'
        : '• Mechero apagado: Se suspende el calentamiento térmico.';
    }
    this.showDialog(
      isHeat
        ? 'Mechero Bunsen encendido con éxito.\nSe incrementó la energía térmica en la cámara. Observe cómo los átomos aceleran su velocidad de colisión molecular.'
        : 'Mechero Bunsen apagado.\nLa cámara retorna a temperatura ambiente controlada.',
      'Control del Mechero Bunsen',
      '🔥'
    );
  },

  simulateTareScale() {
    this.instrumentState.scaleGrams = 0.000;
    this.instrumentState.isScaleTared = true;
    const disp = document.getElementById('digitalScaleDisplay');
    if (disp) disp.innerText = '0.000 g';
    const statusEl = document.getElementById('scaleStatusMsg');
    if (statusEl) statusEl.innerText = '✅ Balanza tarada a cero exacto (0.000 g) con vidrio de reloj.';
  },

  simulateWeighReagent(symbol, grams) {
    this.instrumentState.scaleGrams = grams;
    const disp = document.getElementById('digitalScaleDisplay');
    if (disp) disp.innerText = `${grams.toFixed(3)} g`;

    const statusEl = document.getElementById('scaleStatusMsg');
    if (statusEl) statusEl.innerText = `✅ Muestra pesada: ${grams.toFixed(3)} g de ${symbol}.`;

    const elem = ReactionEngine.elements[symbol] || ReactionEngine.elements['Na'];
    if (elem) {
      this.spawnParticles(elem, 4);
    }

    const msg = `Se pesaron ${grams.toFixed(3)} g de ${symbol} en la balanza digital y se transfirieron a la cámara para la reacción.`;
    document.getElementById('chamberSubtext').innerText = `• Reactivo ${symbol} pesado y transferido`;
    document.getElementById('labLogText').innerText = msg;
    this.showDialog(msg, 'Balanza Analítica Digital', '⚖️');
  },

  simulateMeasureTemp() {
    const temp = this.state.heatActive ? 86.4 : 21.5;
    const disp = document.getElementById('chamberTempDisplay');
    if (disp) disp.innerText = `${temp.toFixed(1)} °C`;

    const msg = this.state.heatActive
      ? `Temperatura de la cámara: ${temp.toFixed(1)} °C.\nIndica una reacción exotérmica activa potenciada por el mechero Bunsen.`
      : `Temperatura de la cámara: ${temp.toFixed(1)} °C.\nCondiciones isotérmicas estándar de laboratorio escolar.`;

    const statusEl = document.getElementById('tempStatusMsg');
    if (statusEl) statusEl.innerText = `Lectura estabilizada: ${temp.toFixed(1)} °C`;

    this.showDialog(msg, 'Termómetro Digital de Laboratorio', '🌡️');
  },

  simulateMeasurePH() {
    const p = this.practices[this.state.currentPracticeIndex];
    let ph = 7.0;
    if (p.reactant1 === 'Na') ph = 7.0; // Sal neutra
    else if (p.reactant1 === 'H') ph = 7.0; // Agua pura neutra

    const disp = document.getElementById('chamberPhDisplay');
    if (disp) disp.innerText = `pH ${ph.toFixed(2)}`;

    const msg = `Medición potenciométrica de pH: ${ph.toFixed(2)}.\nLa solución se encuentra en equilibrio neutro ([H⁺] = [OH⁻] = 10⁻⁷ M).`;
    const statusEl = document.getElementById('phStatusMsg');
    if (statusEl) statusEl.innerText = `Valor registrado: pH ${ph.toFixed(2)} (Neutralidad)`;

    this.showDialog(msg, 'Sensor de pH Digital', '📊');
  },

  simulateSpatulaSampling() {
    const p = this.practices[this.state.currentPracticeIndex];
    const msg = `Se tomó una alícuota sólida con la espátula acanalada y se depositó en el vidrio de reloj para su observación de red cristalina (${p.equation.split('→')[1] || 'Producto'}).`;
    const statusEl = document.getElementById('spatulaStatusMsg');
    if (statusEl) statusEl.innerText = '✅ Muestra transferida al vidrio de reloj sin contaminación.';

    document.getElementById('labLogText').innerText = msg;
    this.showDialog(msg, 'Espátula & Vidrio de Reloj', '🥄');
  },

  // Compatibilidad hacia atrás de useTool
  useTool(toolName) {
    this.openToolGuide(toolName);
  },
});
