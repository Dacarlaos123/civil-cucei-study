/* CivilCUCEI Study — Hidráulica I (Libro Virtual: 11 capítulos) */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  id: 'hidraulica',
  codigo: 'IC-204',
  nombre: 'Hidráulica I',
  nombreCorto: 'Hidráulica I',
  semestre: '4.º – 5.º Semestre · CUCEI',
  color: '#0ea5e9',
  icono: 'water',
  descripcion:
    'Libro virtual completo: hidrostática, continuidad, Bernoulli y energía, pérdidas en tuberías, canales abiertos, orificios y vertedores, aforos, redes serie/paralelo, golpe de ariete, bombeo y curvas de remanso.',
  bibliografia: [
    'Sotelo Ávila, G. — Hidráulica General, Vol. 1: Fundamentos (Limusa).',
    'Chow, Ven Te — Hidráulica de Canales Abiertos (McGraw-Hill).',
    'Streeter, V. L., Wylie, E. B. & Bedford, K. W. — Mecánica de Fluidos (McGraw-Hill).'
  ],
  temas: [
    /* ===================== CAPÍTULO 1 ===================== */
    {
      id: 'hid-t1',
      numero: 1,
      titulo: 'Propiedades de los fluidos e hidrostática',
      resumen: 'Peso específico, presión hidrostática, manometría diferencial y empuje sobre superficies planas y curvas.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Compuerta sumergida y prisma de presiones hidrostáticas"><rect x="35" y="28" width="165" height="114" fill="rgba(14,165,233,0.16)"/><line x1="35" y1="28" x2="200" y2="28" stroke="#38bdf8" stroke-width="2.2"/><polygon points="56,28 50,20 62,20" fill="#38bdf8"/><rect x="200" y="20" width="10" height="122" fill="#475569"/><rect x="200" y="64" width="10" height="66" fill="#f59e0b"/><polygon points="200,64 164,64 128,130 200,130" fill="rgba(56,189,248,0.28)" stroke="#38bdf8" stroke-width="1.6"/><line x1="120" y1="104" x2="193" y2="104" stroke="#f59e0b" stroke-width="3"/><polygon points="199,104 188,98 188,110" fill="#f59e0b"/><text x="90" y="108" fill="#fbbf24" font-size="12" font-family="monospace" font-weight="700">F_R</text><circle cx="205" cy="97" r="3" fill="#10b981"/><text x="220" y="96" fill="#6ee7b7" font-size="11" font-family="monospace">h_cg (centroide)</text><text x="220" y="114" fill="#fbbf24" font-size="11" font-family="monospace">y_p (debajo de h_cg)</text><text x="220" y="52" fill="#bae6fd" font-size="11" font-family="monospace">F_R = γ · h_cg · A</text></svg>`,
      pieDiagrama: 'Distribución trapecial de presión hidrostática sobre compuerta vertical sumergida.',
      teoria: {
        enPalabrasSimples:
          'Al bucear en una alberca, la presión en tus oídos solo depende de la profundidad vertical y del peso específico del líquido, nunca del tamaño del tanque. Sobre una compuerta plana sumergida, el empuje total equivale a la presión en su centroide por su área, pero se aplica ligeramente más abajo (centro de presiones) porque el agua empuja más fuerte en el fondo.',
        formulas: [
          {
            nombre: 'Presión hidrostática y manometría',
            expresion: 'P = γ · h = ρ · g · h   |   γ = S · γ_agua',
            variables: 'P: presión manométrica (kPa); γ_agua = 9.81 kN/m³ (9,810 N/m³); S: densidad relativa (Hg = 13.6).',
            equivalenciaIngles: 'γ_agua = 62.4 lb/ft³ · 1 psi = 6.895 kPa · 1 atm = 101.325 kPa ≈ 10.33 mca.'
          },
          {
            nombre: 'Fuerza hidrostática y centro de presiones',
            expresion: 'F_R = γ · h_cg · A   |   y_p = y_cg + I_xc / (y_cg · A)',
            variables: 'h_cg: profundidad vertical del centroide (m); A: área mojada (m²); I_xc: inercia centroidal.',
            equivalenciaIngles: 'Superficies curvas: F_H = empuje en proyección vertical; F_V = peso del volumen de líquido arriba de la curva.'
          }
        ],
        trampaExamen:
          'Usar la profundidad del fondo en lugar de h_cg para calcular F_R, o situar el empuje en el centroide en lugar de y_p.',
        aplicacionLab:
          'En el Laboratorio de Hidráulica del CUCEI se calibra el empuje hidrostático sobre cuadrante sumergido y se miden presiones diferenciales en manómetros en U.'
      },
      ejemploResuelto: {
        titulo: 'Compuerta vertical al ras de la superficie libre',
        enunciado: 'Una compuerta rectangular vertical de 1.50 m de ancho y 2.00 m de alto tiene su borde superior exactamente al ras del agua. Calcula F_R y la profundidad del centro de presiones y_p.',
        datos: ['b = 1.50 m, h = 2.00 m', 'Borde superior en superficie: s = 0 m', 'γ = 9.81 kN/m³'],
        pasos: [
          'Área mojada: A = 1.50 × 2.00 = 3.00 m².',
          'Profundidad del centroide: h_cg = 0 + 2.00/2 = 1.00 m.',
          'Empuje resultante: F_R = 9.81 × 1.00 × 3.00 = 29.43 kN.',
          'Como el prisma de presiones es triangular, y_p = (2/3)h = 1.33 m debajo de la superficie.'
        ],
        resultadoFinal: 'F_R = 29.43 kN   |   y_p = 1.33 m'
      },
      ejercicios: [
        {
          id: 'hid-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Empuje hidrostático en compuerta sumergida',
          enunciado: 'Una compuerta rectangular vertical de b = 2.0 m y h = 3.0 m tiene su borde superior a 1.50 m debajo de la superficie libre del agua.',
          datos: ['b = 2.0 m, h = 3.0 m', 's = 1.50 m', 'γ = 9.81 kN/m³'],
          pregunta: 'Calcula la magnitud del empuje hidrostático F_R en kN.',
          unidad: 'kN',
          respuestaCorrecta: 176.58,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'F_R = γ · h_cg · A.' },
            { nivel: 2, titulo: 'Centroide', texto: 'h_cg = 1.50 + 3.0/2 = 3.00 m.' },
            { nivel: 3, titulo: 'Planteamiento', texto: '9.81 × 3.00 × (2.0 × 3.0).' }
          ],
          solucion: ['A = 6.0 m², h_cg = 3.00 m.', 'F_R = 9.81 × 3.00 × 6.0 = 176.58 kN.']
        },
        {
          id: 'hid-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Manómetro en U con mercurio',
          enunciado: 'Un manómetro en U con mercurio (S = 13.6) mide agua en una tubería: la interfaz agua-Hg está 0.40 m debajo del centro de la tubería y el mercurio sube 0.25 m en la rama abierta.',
          datos: ['γ_w = 9.81 kN/m³, S_Hg = 13.6', 'h₁ = 0.40 m (agua bajando)', 'h₂ = 0.25 m (Hg subiendo)'],
          pregunta: 'Calcula la presión manométrica P_A en la tubería en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 29.43,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            { nivel: 1, titulo: 'Recorrido', texto: 'P_A + γ_w(0.40) − 13.6·γ_w(0.25) = 0.' },
            { nivel: 2, titulo: 'Despeje', texto: 'P_A = 9.81 × (13.6×0.25 − 0.40).' },
            { nivel: 3, titulo: 'Planteamiento', texto: '9.81 × (3.40 − 0.40) = 9.81 × 3.0.' }
          ],
          solucion: ['P_A = 9.81 × (3.40 − 0.40) = 29.43 kPa.']
        },
        {
          id: 'hid-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Centro de presiones a gran profundidad',
          enunciado: 'Una compuerta vertical completamente sumergida se profundiza más al subir el nivel del embalse.',
          datos: ['e = y_p − y_cg = I_xc / (y_cg · A)'],
          pregunta: '¿Qué ocurre con F_R y con la excentricidad e = y_p − y_cg?',
          opciones: [
            { id: 'a', texto: 'F_R aumenta y el centro de presiones se acerca al centroide (sin subir arriba de él).' },
            { id: 'b', texto: 'F_R aumenta y el centro de presiones se aleja hacia abajo.' },
            { id: 'c', texto: 'F_R permanece constante.' },
            { id: 'd', texto: 'El centro de presiones sube arriba del centroide.' }
          ],
          respuestaCorrecta: 'a',
          pistas: [
            { nivel: 1, titulo: 'Analiza e', texto: 'y_cg está en el denominador de e = I_xc / (y_cg·A).' },
            { nivel: 2, titulo: 'Tendencia', texto: 'A mayor profundidad, e disminuye pero sigue siendo positiva.' },
            { nivel: 3, titulo: 'Empuje', texto: 'F_R crece linealmente con h_cg.' }
          ],
          solucion: ['F_R crece y la excentricidad e = I_xc/(y_cg·A) tiende a cero desde abajo. Opción correcta: (a).']
        }
      ],
      quiz: [
        { id: 'hid-t1-q1', pregunta: 'La presión hidrostática en el fondo de un recipiente abierto depende solo de:', opciones: ['El volumen total.', 'La forma de las paredes.', 'Profundidad vertical h y peso específico γ.', 'El área del fondo.'], correcta: 2, explicacion: 'P = γ·h (paradoja hidrostática).' },
        { id: 'hid-t1-q2', pregunta: 'Compuerta vertical de altura H al ras del agua tiene su centro de presiones a:', opciones: ['H/2', 'H/3', '2H/3', '3H/4'], correcta: 2, explicacion: 'Centroide del triángulo de presiones desde arriba: 2H/3.' },
        { id: 'hid-t1-q3', pregunta: 'En una superficie curva sumergida, la fuerza vertical F_V equivale a:', opciones: ['Presión inferior por área.', 'Peso del volumen de fluido sobre la curva hasta la superficie libre.', 'Siempre cero.', 'El doble de F_H.'], correcta: 1, explicacion: 'Equilibrio del bloque de líquido encima de la curva.' },
        { id: 'hid-t1-q4', pregunta: '98.1 kPa equivalen aproximadamente a:', opciones: ['1 mca', '10 mca', '100 mca', '0.1 mca'], correcta: 1, explicacion: '98.1 / 9.81 = 10.0 m de columna de agua.' }
      ]
    },

    /* ===================== CAPÍTULO 2 ===================== */
    {
      id: 'hid-t2',
      numero: 2,
      titulo: 'Cinemática de fluidos y ecuación de continuidad',
      resumen: 'Gasto volumétrico Q, flujo permanente/uniforme y conservación de masa en reducciones y nodos.',
      svg: `<svg viewBox="0 0 380 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reducción de tubería mostrando ecuación de continuidad"><path d="M25 32 H140 L225 56 H355 V94 H225 L140 118 H25 Z" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" stroke-width="2.2"/><line x1="48" y1="75" x2="105" y2="75" stroke="#f59e0b" stroke-width="2.5"/><polygon points="111,75 100,69 100,81" fill="#f59e0b"/><line x1="245" y1="75" x2="332" y2="75" stroke="#10b981" stroke-width="3"/><polygon points="340,75 327,68 327,82" fill="#10b981"/><text x="54" y="62" fill="#fbbf24" font-size="11" font-family="monospace">D₁, v₁</text><text x="260" y="48" fill="#6ee7b7" font-size="11" font-family="monospace">D₂, v₂ = v₁(D₁/D₂)²</text><text x="122" y="138" fill="#bae6fd" font-size="12" font-family="monospace">Q = A₁·v₁ = A₂·v₂</text></svg>`,
      pieDiagrama: 'Al disminuir el diámetro de D₁ a D₂, la velocidad crece con el cuadrado de la relación de diámetros.',
      teoria: {
        enPalabrasSimples:
          'Cuando aprietas la punta de una manguera sale el mismo volumen de agua por segundo, pero al reducirse el área el chorro se acelera drásticamente. Para fluidos incompresibles en flujo permanente, el gasto Q = A·v se conserva a lo largo de la tubería y la suma de gastos que entran a un nodo iguala la suma de los que salen.',
        formulas: [
          {
            nombre: 'Conservación de masa (continuidad incompresible)',
            expresion: 'Q = A₁ · v₁ = A₂ · v₂   |   v₂ = v₁ · (D₁ / D₂)²   |   ΣQ_ent = ΣQ_sal',
            variables: 'Q: gasto (m³/s; 1 m³/s = 1,000 L/s); A = πD²/4: área (m²); v: velocidad media (m/s).',
            equivalenciaIngles: '1 cfs (ft³/s) = 28.317 L/s = 448.83 gpm.'
          }
        ],
        trampaExamen:
          'Olvidar elevar al cuadrado la razón D₁/D₂ o meter Q en L/s directamente sin dividir entre 1,000.',
        aplicacionLab:
          'El aforo volumétrico y los medidores Venturi en laboratorio comprueban directamente la ecuación de continuidad.'
      },
      ejemploResuelto: {
        titulo: 'Velocidad en tubería principal de agua potable',
        enunciado: 'Una tubería de 250 mm de diámetro conduce un gasto Q = 75 L/s. Calcula la velocidad media del agua v.',
        datos: ['Q = 75 L/s = 0.075 m³/s', 'D = 250 mm = 0.25 m'],
        pasos: [
          'Convertimos Q = 75 / 1,000 = 0.075 m³/s.',
          'Calculamos el área transversal: A = π(0.25)² / 4 = 0.04909 m².',
          'Despejamos la velocidad: v = Q / A = 0.075 / 0.04909 = 1.53 m/s (dentro del rango económico 0.6–2.5 m/s).'
        ],
        resultadoFinal: 'v = 1.53 m/s'
      },
      ejercicios: [
        {
          id: 'hid-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Reducción concéntrica de tubería',
          enunciado: 'Por una tubería de D₁ = 200 mm fluye agua a v₁ = 1.80 m/s y luego se reduce a D₂ = 100 mm.',
          datos: ['D₁ = 200 mm, v₁ = 1.80 m/s', 'D₂ = 100 mm'],
          pregunta: 'Calcula la velocidad v₂ en el tramo reducido en m/s.',
          unidad: 'm/s',
          respuestaCorrecta: 7.2,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'v₂ = v₁ · (D₁/D₂)².' },
            { nivel: 2, titulo: 'Razón', texto: '(200/100)² = 4.' },
            { nivel: 3, titulo: 'Cálculo', texto: '1.80 × 4 = 7.20 m/s.' }
          ],
          solucion: ['v₂ = 1.80 × (200/100)² = 7.20 m/s.']
        },
        {
          id: 'hid-t2-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Bifurcación en red de distribución',
          enunciado: 'Una tubería conduce Q = 45 L/s y se bifurca en ramal 1 (D₁ = 150 mm, v₁ = 1.50 m/s) y ramal 2 (D₂ = 100 mm).',
          datos: ['Q = 0.045 m³/s', 'Ramal 1: D₁ = 0.15 m, v₁ = 1.50 m/s', 'Ramal 2: D₂ = 0.10 m'],
          pregunta: 'Calcula la velocidad media v₂ en el ramal 2 en m/s.',
          unidad: 'm/s',
          respuestaCorrecta: 2.35,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Balance', texto: 'Q₂ = Q − A₁v₁ y v₂ = Q₂/A₂.' },
            { nivel: 2, titulo: 'Gasto 1', texto: 'A₁ = 0.01767 m² → Q₁ = 0.02651 m³/s.' },
            { nivel: 3, titulo: 'Gasto 2', texto: 'Q₂ = 0.01849 m³/s dividido entre A₂ = 0.007854 m².' }
          ],
          solucion: ['Q₁ = 0.02651 m³/s; Q₂ = 0.045 − 0.02651 = 0.01849 m³/s.', 'v₂ = 0.01849 / 0.007854 = 2.35 m/s.']
        },
        {
          id: 'hid-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Clasificación cinemática en una tobera convergente',
          enunciado: 'Agua fluye por una reducción cónica con gasto estrictamente constante Q = 25 L/s.',
          datos: ['∂v/∂t = 0', '∂v/∂s ≠ 0'],
          pregunta: '¿Cómo se clasifica el flujo dentro de la reducción?',
          opciones: [
            { id: 'a', texto: 'Permanente y uniforme.' },
            { id: 'b', texto: 'No permanente y uniforme.' },
            { id: 'c', texto: 'Permanente y espacialmente variado (no uniforme).' },
            { id: 'd', texto: 'No permanente y variado.' }
          ],
          respuestaCorrecta: 'c',
          pistas: [
            { nivel: 1, titulo: 'Tiempo', texto: 'Q constante en el tiempo → permanente.' },
            { nivel: 2, titulo: 'Espacio', texto: 'El diámetro cambia con la posición → variado.' },
            { nivel: 3, titulo: 'Aceleración', texto: 'Existe aceleración convectiva aunque no haya aceleración local.' }
          ],
          solucion: ['Permanente en el tiempo y variado en el espacio. Opción correcta: (c).']
        }
      ],
      quiz: [
        { id: 'hid-t2-q1', pregunta: '125 L/s equivalen a:', opciones: ['1.25 m³/s', '0.125 m³/s', '0.0125 m³/s', '12.5 m³/s'], correcta: 1, explicacion: '125 / 1,000 = 0.125 m³/s.' },
        { id: 'hid-t2-q2', pregunta: 'El vaciado de un tanque por un orificio en el fondo es flujo:', opciones: ['Permanente.', 'No permanente (transitorio).', 'Estático.', 'Uniforme.'], correcta: 1, explicacion: 'Al descender el nivel, v y Q varían con el tiempo.' },
        { id: 'hid-t2-q3', pregunta: 'Si D se duplica manteniendo Q constante, la velocidad v:', opciones: ['Se divide entre 2.', 'Se divide entre 4.', 'Se duplica.', 'Se cuadruplica.'], correcta: 1, explicacion: 'A se cuadruplica, así que v baja a la cuarta parte.' }
      ]
    },

    /* ===================== CAPÍTULO 3 ===================== */
    {
      id: 'hid-t3',
      numero: 3,
      titulo: 'Ecuación de Bernoulli y ecuación general de la energía',
      resumen: 'Cargas de posición, presión y velocidad, potencia de bombas y turbinas, y líneas LE/LP.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Línea de energía y línea piezométrica en conducción con bomba"><line x1="25" y1="142" x2="355" y2="142" stroke="#475569" stroke-dasharray="4 3"/><text x="28" y="136" fill="#64748b" font-size="10" font-family="monospace">Plano ref. z=0</text><path d="M40 112 H155 L200 72 H335" fill="none" stroke="#38bdf8" stroke-width="8" stroke-linecap="round"/><circle cx="155" cy="112" r="14" fill="#0f172a" stroke="#f59e0b" stroke-width="2.5"/><text x="150" y="116" fill="#fbbf24" font-size="12" font-family="monospace" font-weight="700">B</text><path d="M40 86 H142 L166 26 L335 44" fill="none" stroke="#10b981" stroke-width="2.2"/><path d="M40 96 H142 L166 38 L335 56" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="5 3"/><text x="178" y="24" fill="#6ee7b7" font-size="10.5" font-family="monospace">LE (z + P/γ + v²/2g)</text><text x="225" y="68" fill="#fcd34d" font-size="10.5" font-family="monospace">LP (z + P/γ)</text><text x="115" y="54" fill="#f59e0b" font-size="11" font-family="monospace">+H_B</text></svg>`,
      pieDiagrama: 'Una bomba eleva bruscamente la Línea de Energía (+H_B); aguas abajo LE cae por pérdidas h_L.',
      teoria: {
        enPalabrasSimples:
          'El agua lleva su energía mecánica en tres cuentas medidas en metros: elevación (z), presión (P/γ) y velocidad (v²/2g). Sin fricción ni máquinas, la suma es constante (Bernoulli); en sistemas reales una bomba inyecta carga H_B y la fricción cobra un peaje h_L.',
        formulas: [
          {
            nombre: 'Ecuación general de la energía y potencia de bombeo',
            expresion: 'z₁ + P₁/γ + v₁²/(2g) + H_B = z₂ + P₂/γ + v₂²/(2g) + H_T + h_L   |   P_eje = (γ·Q·H_B) / η',
            variables: 'H_B: carga dinámica de bomba (m); h_L: pérdidas totales (m); η: eficiencia de bomba (decimal).',
            equivalenciaIngles: '1 HP = 0.7457 kW · En inglés: HP = γ·Q·H_B / (550·η).'
          }
        ],
        trampaExamen:
          'Sumar h_L en el lado aguas arriba (1) en vez del lado aguas abajo (2), o multiplicar por η en vez de dividir al calcular la potencia del motor de una bomba.',
        aplicacionLab:
          'Permite dimensionar equipos de bombeo y verificar que la Línea Piezométrica (LP) no baje por debajo del tubo para evitar presiones negativas y cavitación.'
      },
      ejemploResuelto: {
        titulo: 'Descarga libre desde un tanque por gravedad (Torricelli)',
        enunciado: 'Un tanque grande abierto tiene su nivel de agua a 8.0 m sobre una válvula de descarga libre al aire. Si las pérdidas totales son h_L = 1.20 m, calcula la velocidad de salida v₂.',
        datos: ['z₁ = 8.0 m, z₂ = 0 m', 'P₁ = P₂ = 0 (atm), v₁ ≈ 0', 'h_L = 1.20 m, g = 9.81 m/s²'],
        pasos: [
          'Ecuación de energía entre superficie libre (1) y chorro (2): z₁ = v₂²/(2g) + h_L.',
          'Despejamos v₂²/(2g) = 8.0 − 1.20 = 6.80 m.',
          'Calculamos v₂ = √(2 × 9.81 × 6.80) = √133.42 = 11.55 m/s.'
        ],
        resultadoFinal: 'v₂ = 11.55 m/s'
      },
      ejercicios: [
        {
          id: 'hid-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Caída de presión en contracción horizontal',
          enunciado: 'Tubería horizontal sin pérdidas: en sección 1 (D₁ = 200 mm) P₁ = 240 kPa y v₁ = 2.0 m/s; se reduce a D₂ = 100 mm.',
          datos: ['z₁ = z₂, h_L = 0', 'D₁ = 200 mm, P₁ = 240 kPa, v₁ = 2.0 m/s', 'D₂ = 100 mm'],
          pregunta: 'Calcula P₂ en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 210,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            { nivel: 1, titulo: 'Continuidad', texto: 'v₂ = 2.0 × (200/100)² = 8.0 m/s.' },
            { nivel: 2, titulo: 'Bernoulli', texto: 'P₂ = P₁ + (ρ/2)(v₁² − v₂²).' },
            { nivel: 3, titulo: 'Cálculo', texto: '240 + 0.5(4 − 64) = 240 − 30.' }
          ],
          solucion: ['v₂ = 8.0 m/s.', 'P₂ = 240 + 0.5(1,000)(4 − 64)/1,000 = 210.0 kPa.']
        },
        {
          id: 'hid-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Potencia en eje de bomba hacia tanque elevado',
          enunciado: 'Una bomba eleva Q = 30 L/s un desnivel Δz = 22.0 m venciendo pérdidas h_L = 5.5 m, con eficiencia η = 75%.',
          datos: ['Q = 0.030 m³/s', 'Δz = 22.0 m, h_L = 5.5 m', 'η = 0.75, γ = 9.81 kN/m³'],
          pregunta: 'Calcula la potencia requerida en el eje P_eje en kW.',
          unidad: 'kW',
          respuestaCorrecta: 10.79,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.15,
          pistas: [
            { nivel: 1, titulo: 'Carga dinámica', texto: 'H_B = 22.0 + 5.5 = 27.5 m.' },
            { nivel: 2, titulo: 'Potencia hidráulica', texto: 'P_hid = 9.81 × 0.030 × 27.5 = 8.093 kW.' },
            { nivel: 3, titulo: 'Eficiencia', texto: 'Divide 8.093 / 0.75.' }
          ],
          solucion: ['H_B = 27.5 m; P_hid = 8.093 kW; P_eje = 8.093 / 0.75 = 10.79 kW.']
        },
        {
          id: 'hid-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Comportamiento de LE y LP por gravedad',
          enunciado: 'En una tubería por gravedad sin bombas:',
          datos: ['LE = z + P/γ + v²/(2g)', 'LP = z + P/γ'],
          pregunta: '¿Qué comportamiento es físicamente imposible?',
          opciones: [
            { id: 'a', texto: 'Que la LP suba en una expansión gradual.' },
            { id: 'b', texto: 'Que LE − LP = v²/(2g).' },
            { id: 'c', texto: 'Que la Línea de Energía (LE) suba en sentido del flujo sin bomba.' },
            { id: 'd', texto: 'Que la LP quede debajo del tubo en una loma.' }
          ],
          respuestaCorrecta: 'c',
          pistas: [
            { nivel: 1, titulo: 'Fricción real', texto: 'La energía total solo puede disminuir por fricción sin aporte de bomba.' },
            { nivel: 2, titulo: 'LP en expansión', texto: 'Al bajar v, la energía cinética se recupera como presión y LP sí puede subir.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'LE jamás asciende sola.' }
          ],
          solucion: ['Sin bomba, LE siempre desciende por pérdidas irreversibles h_L > 0. Opción correcta: (c).']
        }
      ],
      quiz: [
        { id: 'hid-t3-q1', pregunta: 'La distancia vertical entre LE y LP equivale a:', opciones: ['P/γ', 'v²/(2g)', 'z', 'h_L'], correcta: 1, explicacion: 'LE − LP = carga de velocidad v²/(2g).' },
        { id: 'hid-t3-q2', pregunta: 'En un chorro libre descargando al aire, la presión manométrica vale:', opciones: ['γ·h', 'Cero', 'Negativa', 'Máxima'], correcta: 1, explicacion: 'Todo chorro libre está rodeado por presión atmosférica (P_man = 0).' },
        { id: 'hid-t3-q3', pregunta: 'Para una turbina de eficiencia η, la potencia útil entregada es:', opciones: ['η · γ · Q · H_T', '(γ·Q·H_T)/η', 'γ·Q·H_T', '(1−η)γQH_T'], correcta: 0, explicacion: 'La turbina aprovecha una fracción η de la potencia del fluido.' }
      ]
    },

    /* ===================== CAPÍTULO 4 ===================== */
    {
      id: 'hid-t4',
      numero: 4,
      titulo: 'Pérdidas primarias y secundarias en tuberías',
      resumen: 'Reynolds, diagrama de Moody, Darcy-Weisbach, Hazen-Williams y pérdidas locales en accesorios.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pérdida de carga por fricción a lo largo de tubería"><rect x="35" y="74" width="310" height="36" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" stroke-width="2"/><line x1="35" y1="26" x2="345" y2="58" stroke="#f59e0b" stroke-width="2.4"/><line x1="35" y1="26" x2="345" y2="26" stroke="#64748b" stroke-dasharray="4 3"/><line x1="335" y1="26" x2="335" y2="57" stroke="#fb7185" stroke-width="2.2"/><text x="342" y="46" fill="#fda4af" font-size="11" font-family="monospace" font-weight="700">h_f</text><text x="115" y="96" fill="#bae6fd" font-size="11" font-family="monospace">L, D, f (o C)   →   v</text><text x="48" y="138" fill="#cbd5e1" font-size="11" font-family="monospace">Darcy: h_f = f(L/D)(v²/2g)   |   Locales: h_m = K(v²/2g)</text></svg>`,
      pieDiagrama: 'Caída continua de energía h_f por fricción a lo largo de una tubería de longitud L.',
      teoria: {
        enPalabrasSimples:
          'Al viajar por una tubería, el agua pierde energía continuamente contra las paredes rugosas (pérdidas primarias) y en remolinos de codos o válvulas (pérdidas secundarias). Darcy-Weisbach es universal para cualquier fluido; Hazen-Williams es el método rápido estándar para agua potable.',
        formulas: [
          {
            nombre: 'Darcy-Weisbach y pérdidas locales',
            expresion: 'h_f = f · (L/D) · (v²/2g)   |   h_m = K · (v²/2g)   |   Re = v·D / ν',
            variables: 'f: factor de fricción (Moody); K: coeficiente de accesorio; ν_agua(20°C) ≈ 1.0×10⁻⁶ m²/s.',
            equivalenciaIngles: 'Laminar (Re < 2,000): f = 64/Re. Turbulento: Re > 4,000.'
          },
          {
            nombre: 'Hazen-Williams (agua fría, SI)',
            expresion: 'h_f = 10.674 · L · Q^1.852 / (C^1.852 · D^4.87)',
            variables: 'L (m), Q (m³/s), D (m), C: rugosidad (PVC 140–150, acero nuevo 120, hierro viejo 90).',
            equivalenciaIngles: 'En inglés (ft, cfs): factor 4.73 en vez de 10.674.'
          }
        ],
        trampaExamen:
          'Ingresar Q en L/s o D en mm en Hazen-Williams (el exponente 4.87 dispara el error) o pensar que mayor C significa más rugoso.',
        aplicacionLab:
          'En laboratorio se miden caídas Δh en tuberías lisas y rugosas y en codos/válvulas para calibrar f y K.'
      },
      ejemploResuelto: {
        titulo: 'Pérdida combinada (fricción + accesorios) en tramo corto',
        enunciado: 'Una tubería de D = 100 mm y L = 80 m conduce agua a v = 2.0 m/s con f = 0.022 y suma de coeficientes locales ΣK = 4.4. Calcula la pérdida total h_L.',
        datos: ['L = 80 m, D = 0.10 m, f = 0.022', 'v = 2.0 m/s → v²/(2g) = 0.2039 m', 'ΣK = 4.4'],
        pasos: [
          'Carga de velocidad: v²/(2g) = 4 / 19.62 = 0.2039 m.',
          'Factor de fricción acumulado: f·(L/D) = 0.022 × (80 / 0.10) = 17.6.',
          'Pérdida total: h_L = [f(L/D) + ΣK] · v²/(2g) = (17.6 + 4.4) × 0.2039 = 22.0 × 0.2039 = 4.49 m.'
        ],
        resultadoFinal: 'h_L = 4.49 m'
      },
      ejercicios: [
        {
          id: 'hid-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Pérdida por fricción con Darcy-Weisbach',
          enunciado: 'Tubería de acero de L = 350 m, D = 150 mm, v = 2.20 m/s y f = 0.021.',
          datos: ['L = 350 m, D = 0.15 m', 'v = 2.20 m/s, f = 0.021', 'g = 9.81 m/s²'],
          pregunta: 'Calcula h_f en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 12.09,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.15,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'h_f = f·(L/D)·(v²/2g).' },
            { nivel: 2, titulo: 'L/D', texto: '350 / 0.15 = 2,333.33.' },
            { nivel: 3, titulo: 'Cálculo', texto: '0.021 × 2,333.33 × (4.84 / 19.62).' }
          ],
          solucion: ['h_f = 0.021 × (350/0.15) × (2.2²/19.62) = 12.09 m.']
        },
        {
          id: 'hid-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Pérdida en línea de PVC con Hazen-Williams',
          enunciado: 'Tubería de PVC (C = 140), L = 500 m, D = 200 mm, gasto Q = 40 L/s.',
          datos: ['L = 500 m, D = 0.20 m', 'Q = 0.040 m³/s, C = 140'],
          pregunta: 'Calcula h_f en metros usando Hazen-Williams.',
          unidad: 'm',
          respuestaCorrecta: 3.7,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.08,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'h_f = 10.674 · L · Q^1.852 / (C^1.852 · D^4.87).' },
            { nivel: 2, titulo: 'Unidades SI', texto: 'Q = 0.040 m³/s y D = 0.20 m.' },
            { nivel: 3, titulo: 'Potencias', texto: '0.04^1.852 = 0.002576; 140^1.852 = 9,432.6; 0.20^4.87 = 0.0003945.' }
          ],
          solucion: ['h_f = (10.674 × 500 × 0.0025764) / (9,432.56 × 0.00039447) = 3.70 m.']
        },
        {
          id: 'hid-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Diagrama de Moody: laminar vs. totalmente rugoso',
          enunciado: 'Comparas un flujo laminar (Re = 1,200) contra uno turbulento totalmente rugoso (Re = 2×10⁶).',
          datos: ['Re = 1,200', 'Re = 2×10⁶ zona rugosa'],
          pregunta: '¿De qué depende el factor de fricción f en cada caso?',
          opciones: [
            { id: 'a', texto: 'En laminar depende de ε/D; en rugoso depende de Re.' },
            { id: 'b', texto: 'En laminar f = 64/Re (no depende de ε/D); en turbulento totalmente rugoso depende solo de ε/D.' },
            { id: 'c', texto: 'En ambos vale 0.02.' },
            { id: 'd', texto: 'Las pérdidas locales siempre superan la fricción si L/D > 1,000.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Laminar', texto: 'f = 64/Re, independiente de la rugosidad.' },
            { nivel: 2, titulo: 'Derecha de Moody', texto: 'Las líneas se vuelven horizontales: solo importa ε/D.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['Laminar: f = 64/Re; turbulento rugoso: f depende solo de ε/D. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'hid-t4-q1', pregunta: 'Para Re = 1,600 en tubería circular, f vale:', opciones: ['0.020', '0.040', '0.064', 'Falta ε/D'], correcta: 1, explicacion: 'Laminar: f = 64/1,600 = 0.040.' },
        { id: 'hid-t4-q2', pregunta: 'En Hazen-Williams, mayor coeficiente C indica tubería:', opciones: ['Más lisa (menores pérdidas).', 'Más rugosa.', 'De menor diámetro.', 'Sin presión.'], correcta: 0, explicacion: 'C está en el denominador de h_f.' },
        { id: 'hid-t4-q3', pregunta: 'Duplicar Q en Darcy-Weisbach con f constante multiplica h_f por:', opciones: ['2', '4', '8', '1'], correcta: 1, explicacion: 'h_f ∝ v² ∝ Q² → ×4.' }
      ]
    },

    /* ===================== CAPÍTULO 5 ===================== */
    {
      id: 'hid-t5',
      numero: 5,
      titulo: 'Flujo en canales abiertos (ecuación de Manning)',
      resumen: 'Geometría hidráulica (A, P, Rh), flujo uniforme con Manning y número de Froude.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sección trapecial de canal abierto con parámetros b, y, z"><polygon points="62,48 318,48 262,120 118,120" fill="rgba(14,165,233,0.22)"/><polyline points="46,28 118,120 262,120 334,28" fill="none" stroke="#94a3b8" stroke-width="3"/><line x1="62" y1="48" x2="318" y2="48" stroke="#38bdf8" stroke-width="2.2"/><line x1="190" y1="48" x2="190" y2="120" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/><text x="196" y="88" fill="#fbbf24" font-size="12" font-family="monospace">y</text><line x1="118" y1="134" x2="262" y2="134" stroke="#6ee7b7" stroke-width="1.6"/><text x="184" y="148" fill="#6ee7b7" font-size="12" font-family="monospace">b</text><text x="292" y="96" fill="#cbd5e1" font-size="11" font-family="monospace">zH:1V</text><text x="112" y="34" fill="#bae6fd" font-size="11" font-family="monospace">T (espejo)   |   R_h = A / P</text></svg>`,
      pieDiagrama: 'Sección trapecial: el perímetro mojado P incluye plantilla y taludes, nunca el espejo de agua T.',
      teoria: {
        enPalabrasSimples:
          'En un canal o drenaje pluvial el agua circula con superficie libre a presión atmosférica, impulsada por la pendiente del fondo S₀. La ecuación de Manning relaciona sección, perímetro de fricción (R_h = A/P), aspereza (n) y pendiente para obtener velocidad y gasto.',
        formulas: [
          {
            nombre: 'Ecuación de Manning (SI) y Número de Froude',
            expresion: 'v = (1/n) · R_h^(2/3) · S₀^(1/2)   |   Q = A·v   |   Fr = v / √(g · D_h)',
            variables: 'n: rugosidad de Manning (concreto 0.013–0.015, tierra 0.025); R_h = A/P; D_h = A/T.',
            equivalenciaIngles: 'En inglés (ft, s): numerador 1.486/n. Trapecial: A = (b+zy)y, P = b + 2y√(1+z²).'
          }
        ],
        trampaExamen:
          'Sumar el espejo de agua superior al perímetro mojado P, o usar el factor inglés 1.486 cuando trabajas en metros.',
        aplicacionLab:
          'En el canal de pendiente variable del laboratorio se miden perfiles subcríticos, supercríticos y saltos hidráulicos.'
      },
      ejemploResuelto: {
        titulo: 'Canal rectangular revestido de concreto',
        enunciado: 'Un canal rectangular de concreto (n = 0.014) con b = 2.0 m, y = 1.0 m y pendiente S₀ = 0.0016 conduce flujo uniforme. Calcula v y Q.',
        datos: ['b = 2.0 m, y = 1.0 m', 'n = 0.014, S₀ = 0.0016'],
        pasos: [
          'Área A = 2.0 × 1.0 = 2.00 m²; perímetro mojado P = 2.0 + 2(1.0) = 4.00 m.',
          'Radio hidráulico: R_h = 2.00 / 4.00 = 0.50 m → R_h^(2/3) = 0.6300.',
          'Velocidad: v = (1 / 0.014) × 0.6300 × √0.0016 = 71.43 × 0.6300 × 0.04 = 1.80 m/s.',
          'Gasto: Q = A · v = 2.00 × 1.80 = 3.60 m³/s.'
        ],
        resultadoFinal: 'v = 1.80 m/s   |   Q = 3.60 m³/s'
      },
      ejercicios: [
        {
          id: 'hid-t5-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Gasto en canal rectangular revestido',
          enunciado: 'Canal rectangular de concreto (n = 0.015), b = 2.50 m, y = 1.20 m y S₀ = 0.0009.',
          datos: ['b = 2.50 m, y = 1.20 m', 'S₀ = 0.0009, n = 0.015'],
          pregunta: 'Calcula el gasto Q en m³/s.',
          unidad: 'm³/s',
          respuestaCorrecta: 4.33,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.08,
          pistas: [
            { nivel: 1, titulo: 'Geometría', texto: 'A = 3.0 m², P = 4.9 m, R_h = 0.6122 m.' },
            { nivel: 2, titulo: 'Potencias', texto: 'R_h^(2/3) = 0.7210; √0.0009 = 0.03.' },
            { nivel: 3, titulo: 'Manning', texto: '(1/0.015) × 3.0 × 0.7210 × 0.03.' }
          ],
          solucion: ['Q = (1/0.015) × 3.0 × 0.7210 × 0.03 = 4.33 m³/s.']
        },
        {
          id: 'hid-t5-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Velocidad media en canal trapecial',
          enunciado: 'Canal trapecial en tierra (n = 0.025), b = 3.0 m, talud z = 1.5, tirante y = 1.0 m y S₀ = 0.0004.',
          datos: ['b = 3.0 m, z = 1.5, y = 1.0 m', 'S₀ = 0.0004, n = 0.025'],
          pregunta: 'Calcula la velocidad media v en m/s.',
          unidad: 'm/s',
          respuestaCorrecta: 0.62,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.03,
          pistas: [
            { nivel: 1, titulo: 'Trapecio', texto: 'A = 4.5 m²; P = 3.0 + 2√3.25 = 6.6056 m.' },
            { nivel: 2, titulo: 'R_h', texto: 'R_h = 0.6812 m → R_h^(2/3) = 0.7742.' },
            { nivel: 3, titulo: 'Manning', texto: '(1/0.025) × 0.7742 × 0.02.' }
          ],
          solucion: ['v = 40 × 0.7742 × 0.02 = 0.62 m/s.']
        },
        {
          id: 'hid-t5-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Número de Froude y salto hidráulico',
          enunciado: 'Aguas abajo de una compuerta de fondo se mide Fr₁ = 3.4.',
          datos: ['Fr₁ = 3.4 > 1'],
          pregunta: '¿Qué régimen presenta el flujo y cómo pasa a subcrítico aguas abajo?',
          opciones: [
            { id: 'a', texto: 'Subcrítico con aceleración gradual.' },
            { id: 'b', texto: 'Supercrítico y pasa a subcrítico mediante un salto hidráulico con fuerte disipación de energía.' },
            { id: 'c', texto: 'Flujo laminar viscoso.' },
            { id: 'd', texto: 'Crítico de energía máxima.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Froude', texto: 'Fr > 1 es supercrítico.' },
            { nivel: 2, titulo: 'Salto hidráulico', texto: 'El paso supercrítico → subcrítico siempre es brusco.' },
            { nivel: 3, titulo: 'Energía', texto: 'El salto disipa gran energía y protege el cauce aguas abajo.' }
          ],
          solucion: ['Fr > 1 es supercrítico y transita a subcrítico por salto hidráulico. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'hid-t5-q1', pregunta: 'En un canal rectangular muy ancho (b >> y), R_h tiende a:', opciones: ['b/2', 'y', '2y', 'b·y'], correcta: 1, explicacion: 'R_h = by/(b+2y) ≈ y.' },
        { id: 'hid-t5-q2', pregunta: 'La sección hidráulica óptima para área fija minimiza:', opciones: ['El radio hidráulico.', 'El perímetro mojado P.', 'La pendiente.', 'El gasto.'], correcta: 1, explicacion: 'Menor perímetro P significa menos fricción y máximo gasto Q.' },
        { id: 'hid-t5-q3', pregunta: 'Si crece maleza en un canal (sube n) con Q y S₀ constantes:', opciones: ['v sube y y baja.', 'v baja y el tirante normal y sube.', 'No cambia nada.', 'El canal se presuriza.'], correcta: 1, explicacion: 'Al frenarse el agua se necesita más área (mayor tirante) para conducir el mismo Q.' }
      ]
    },

    /* ===================== CAPÍTULO 6 (EXTRA 1) ===================== */
    {
      id: 'hid-t6',
      numero: 6,
      titulo: 'Orificios y vertedores',
      resumen: 'Descarga por orificios de pared delgada (Cd, Cc, Cv) y vertedores rectangulares y triangulares.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Vertedor de pared delgada y orificio de descarga"><rect x="25" y="34" width="145" height="106" fill="rgba(14,165,233,0.18)"/><line x1="25" y1="34" x2="170" y2="34" stroke="#38bdf8" stroke-width="2"/><rect x="170" y="64" width="10" height="76" fill="#64748b"/><path d="M170 34 Q212 34 246 138" fill="none" stroke="#38bdf8" stroke-width="4"/><path d="M180 64 Q205 68 228 138" fill="none" stroke="#38bdf8" stroke-width="2"/><line x1="145" y1="34" x2="145" y2="64" stroke="#f59e0b" stroke-width="2"/><text x="128" y="53" fill="#fbbf24" font-size="12" font-family="monospace">H</text><text x="225" y="42" fill="#bae6fd" font-size="11" font-family="monospace">Vertedor Francis:</text><text x="225" y="58" fill="#6ee7b7" font-size="11" font-family="monospace">Q = 1.84·L·H^(3/2)</text><text x="225" y="92" fill="#bae6fd" font-size="11" font-family="monospace">Orificio:</text><text x="225" y="108" fill="#fbbf24" font-size="11" font-family="monospace">Q = Cd·A·√(2gH)</text></svg>`,
      pieDiagrama: 'Vertedor de pared delgada con lámina vertiente aireada bajo carga H sobre la cresta.',
      teoria: {
        enPalabrasSimples:
          'Un orificio es una perforación sumergida en la pared de un tanque, mientras que un vertedor es una "muesca" abierta arriba por la que rebosa el agua de un canal o presa. Debido a la contracción del chorro (vena contracta) y la fricción, el gasto real es menor al teórico, lo cual se corrige con el coeficiente de descarga Cd.',
        formulas: [
          {
            nombre: 'Orificios de pared delgada',
            expresion: 'Q = C_d · A · √(2·g·H)   |   C_d = C_c · C_v',
            variables: 'A: área geométrica del orificio (m²); H: carga sobre el centro del orificio (m); C_d ≈ 0.60–0.62 en bordes afilados.',
            equivalenciaIngles: 'C_c (contracción ≈ 0.62) y C_v (velocidad ≈ 0.98).'
          },
          {
            nombre: 'Vertedores de pared delgada (SI)',
            expresion: 'Rectangular (Francis): Q = 1.84 · L · H^(3/2)   |   Triangular 90° (Thomson): Q = 1.40 · H^(5/2)',
            variables: 'L: longitud de cresta (m); H: carga vertical medida aguas arriba (3H–4H antes de la cresta) en m.',
            equivalenciaIngles: 'Con n contracciones laterales en Francis: L_ef = L − 0.1·n·H. En inglés: 3.33·L·H^(3/2).'
          }
        ],
        trampaExamen:
          'Medir la carga H justo sobre la cresta del vertedor (donde la lámina ya bajó por curvatura) en lugar de medirla aguas arriba, o usar 3.33 (sistema inglés) trabajando en metros.',
        aplicacionLab:
          'En plantas de tratamiento y canales de laboratorio los vertedores triangulares (90°) y rectangulares son los aforadores permanentes más confiables.'
      },
      ejemploResuelto: {
        titulo: 'Gasto por orificio circular de pared delgada',
        enunciado: 'Un tanque mantiene una carga constante H = 4.0 m sobre un orificio circular de d = 50 mm con C_d = 0.62. Calcula Q en L/s.',
        datos: ['d = 0.05 m → A = 0.0019635 m²', 'H = 4.0 m, C_d = 0.62', 'g = 9.81 m/s²'],
        pasos: [
          'Velocidad teórica de Torricelli: √(2gH) = √(2 × 9.81 × 4.0) = 8.859 m/s.',
          'Gasto real: Q = 0.62 × 0.0019635 × 8.859 = 0.010785 m³/s.',
          'Multiplicamos por 1,000 para L/s: Q = 10.79 L/s.'
        ],
        resultadoFinal: 'Q = 10.79 L/s'
      },
      ejercicios: [
        {
          id: 'hid-t6-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Descarga por orificio circular en pared de tanque',
          enunciado: 'Un orificio circular de pared delgada de d = 80 mm (C_d = 0.61) opera bajo carga constante H = 3.20 m.',
          datos: ['d = 80 mm = 0.08 m', 'H = 3.20 m, C_d = 0.61', 'g = 9.81 m/s²'],
          pregunta: 'Calcula el gasto descargado Q en L/s.',
          unidad: 'L/s',
          respuestaCorrecta: 24.3,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.3,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Q = C_d · A · √(2gH).' },
            { nivel: 2, titulo: 'Área y velocidad', texto: 'A = π(0.08)²/4 = 0.005027 m²; √(2×9.81×3.20) = 7.924 m/s.' },
            { nivel: 3, titulo: 'Planteamiento', texto: '0.61 × 0.005027 × 7.924 = 0.02430 m³/s → ×1,000.' }
          ],
          solucion: ['A = 0.005027 m², √(2gH) = 7.924 m/s.', 'Q = 0.61 × 0.005027 × 7.924 = 0.02430 m³/s = 24.30 L/s.']
        },
        {
          id: 'hid-t6-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Aforo con vertedor rectangular de Francis',
          enunciado: 'Un vertedor rectangular sin contracciones de longitud L = 1.80 m opera con una carga H = 0.25 m sobre la cresta.',
          datos: ['L = 1.80 m', 'H = 0.25 m', 'Francis (SI): Q = 1.84 · L · H^(3/2)'],
          pregunta: 'Calcula el gasto Q en m³/s.',
          unidad: 'm³/s',
          respuestaCorrecta: 0.414,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.01,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Q = 1.84 · L · H^(1.5).' },
            { nivel: 2, titulo: 'Potencia 3/2', texto: '0.25^(1.5) = 0.25 × √0.25 = 0.25 × 0.5 = 0.125.' },
            { nivel: 3, titulo: 'Cálculo', texto: '1.84 × 1.80 × 0.125.' }
          ],
          solucion: ['H^(3/2) = 0.125; Q = 1.84 × 1.80 × 0.125 = 0.414 m³/s.']
        },
        {
          id: 'hid-t6-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Elección entre vertedor triangular y rectangular',
          enunciado: 'Debes aforar con buena precisión un canal pequeño cuyo caudal varía entre 2 L/s y 25 L/s.',
          datos: ['Triangular 90°: Q ∝ H^(5/2)', 'Rectangular: Q ∝ H^(3/2)'],
          pregunta: '¿Por qué conviene instalar un vertedor triangular (V-notch) para caudales bajos?',
          opciones: [
            { id: 'a', texto: 'Porque da cargas H mayores y fáciles de leer con menor error relativo que una lámina muy delgada en un vertedor rectangular.' },
            { id: 'b', texto: 'Porque no requiere medir H.' },
            { id: 'c', texto: 'Porque el triangular funciona solo a presión.' },
            { id: 'd', texto: 'Porque tiene coeficiente Cd = 1.0.' }
          ],
          respuestaCorrecta: 'a',
          pistas: [
            { nivel: 1, titulo: 'Ancho variable', texto: 'En el vértice de la V el ancho es pequeño, obligando al agua a subir una altura H medible.' },
            { nivel: 2, titulo: 'Problema del rectangular', texto: 'En caudales pequeños, un vertedor rectangular produce una lámina tan delgada que se pega a la placa.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (a).' }
          ],
          solucion: ['El vertedor triangular genera cargas H mayores para gastos pequeños, evitando adherencia de lámina y mejorando la precisión. Opción correcta: (a).']
        }
      ],
      quiz: [
        { id: 'hid-t6-q1', pregunta: '¿Qué es la vena contracta en un orificio de pared delgada?', opciones: ['La sección mínima del chorro justo fuera del orificio donde las líneas de corriente se vuelven paralelas.', 'El fondo del tanque.', 'Un tipo de válvula.', 'La carga de velocidad.'], correcta: 0, explicacion: 'La convergencia de líneas de corriente estrecha el chorro hasta A_c = C_c · A.' },
        { id: 'hid-t6-q2', pregunta: '¿Dónde debe medirse la carga H en un vertedor?', opciones: ['Justo encima de la cresta.', 'Aguas arriba a una distancia de 3H a 4H antes de la cresta.', 'En el chorro que cae.', 'En el fondo del canal.'], correcta: 1, explicacion: 'Aguas arriba se evita el abatimiento de la superficie libre sobre la cresta.' },
        { id: 'hid-t6-q3', pregunta: 'Si se cuadruplica la carga H sobre un orificio, su gasto Q:', opciones: ['Se duplica.', 'Se cuadruplica.', 'Aumenta 8 veces.', 'No cambia.'], correcta: 0, explicacion: 'Q ∝ √H → √4 = 2.' }
      ]
    },

    /* ===================== CAPÍTULO 7 (EXTRA 2) ===================== */
    {
      id: 'hid-t7',
      numero: 7,
      titulo: 'Aforos y medición de gasto',
      resumen: 'Aforo volumétrico, método sección-velocidad con molinete (0.2y/0.8y y 0.6y) y tubo Venturi.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aforo de río por método sección-velocidad en dovelas"><path d="M25 46 Q95 128 190 132 Q285 128 355 46" fill="rgba(14,165,233,0.18)" stroke="#94a3b8" stroke-width="2.5"/><line x1="25" y1="46" x2="355" y2="46" stroke="#38bdf8" stroke-width="2.2"/><line x1="110" y1="46" x2="110" y2="112" stroke="#64748b" stroke-dasharray="3 3"/><line x1="190" y1="46" x2="190" y2="132" stroke="#64748b" stroke-dasharray="3 3"/><line x1="270" y1="46" x2="270" y2="112" stroke="#64748b" stroke-dasharray="3 3"/><circle cx="190" cy="64" r="4" fill="#f59e0b"/><circle cx="190" cy="114" r="4" fill="#f59e0b"/><text x="197" y="68" fill="#fbbf24" font-size="10" font-family="monospace">0.2y</text><text x="197" y="118" fill="#fbbf24" font-size="10" font-family="monospace">0.8y</text><text x="64" y="82" fill="#bae6fd" font-size="11" font-family="monospace">A₁·v₁</text><text x="142" y="92" fill="#bae6fd" font-size="11" font-family="monospace">A₂·v₂</text><text x="222" y="82" fill="#bae6fd" font-size="11" font-family="monospace">A₃·v₃</text><text x="108" y="28" fill="#6ee7b7" font-size="11" font-family="monospace">Q = Σ (A_i · v_i)</text></svg>`,
      pieDiagrama: 'División de un cauce natural en dovelas verticales con medición de molinete a 0.2y y 0.8y.',
      teoria: {
        enPalabrasSimples:
          'En un río real el fondo es irregular y el agua corre más rápido cerca de la superficie que rozando las piedras del lecho. Para medir el caudal (aforar) dividimos el río en rebanadas verticales (dovelas), medimos la velocidad media de cada franja con un molinete (hélice calibrada) y sumamos el gasto de todas las rebanadas.',
        formulas: [
          {
            nombre: 'Aforo volumétrico y método sección-velocidad',
            expresion: 'Q = V / t   |   Q = Σ (A_i · v_i)   |   v_m = (v_0.2y + v_0.8y) / 2',
            variables: 'A_i: área de cada dovela (m²); v_i: velocidad media en la vertical (m/s). Para tirantes someros (< 0.60 m) se usa un punto único: v_m ≈ v_0.6y.',
            equivalenciaIngles: 'Método del flotador (estimación rápida): v_media ≈ 0.80 a 0.85 · v_superficial.'
          }
        ],
        trampaExamen:
          'Medir la profundidad 0.2y desde el FONDO en lugar de desde la SUPERFICIE libre del agua, o usar la velocidad superficial del flotador sin multiplicarla por el factor de reducción (~0.85).',
        aplicacionLab:
          'CONAGUA opera estaciones hidrométricas en ríos de Jalisco con molinete o perfiladores acústicos Doppler (ADCP) para calibrar curvas elevación-gasto.'
      },
      ejemploResuelto: {
        titulo: 'Aforo volumétrico de descarga de pozo',
        enunciado: 'Un pozo agrícola llena un tanque calibrado de 1,500 litros en 25 segundos. Calcula el gasto en L/s y en m³/s.',
        datos: ['V = 1,500 L', 't = 25 s'],
        pasos: [
          'Dividimos volumen entre tiempo: Q = 1,500 L / 25 s = 60.0 L/s.',
          'Convertimos a m³/s dividiendo entre 1,000: Q = 0.060 m³/s.'
        ],
        resultadoFinal: 'Q = 60.0 L/s = 0.060 m³/s'
      },
      ejercicios: [
        {
          id: 'hid-t7-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Aforo por método sección-velocidad en 3 franjas',
          enunciado: 'Un arroyo se divide en 3 franjas verticales con áreas y velocidades medias medidas con molinete.',
          datos: ['Franja 1: A₁ = 0.60 m², v₁ = 0.50 m/s', 'Franja 2: A₂ = 1.20 m², v₂ = 0.85 m/s', 'Franja 3: A₃ = 0.50 m², v₃ = 0.44 m/s'],
          pregunta: 'Calcula el gasto total Q del arroyo en m³/s.',
          unidad: 'm³/s',
          respuestaCorrecta: 1.54,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.03,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Q = A₁v₁ + A₂v₂ + A₃v₃.' },
            { nivel: 2, titulo: 'Sub-gastos', texto: 'Q₁ = 0.30, Q₂ = 1.02, Q₃ = 0.22 m³/s.' },
            { nivel: 3, titulo: 'Suma', texto: '0.30 + 1.02 + 0.22.' }
          ],
          solucion: ['Q = 0.30 + 1.02 + 0.22 = 1.54 m³/s.']
        },
        {
          id: 'hid-t7-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Velocidad media vertical con molinete (dos puntos)',
          enunciado: 'En una vertical de tirante y = 1.40 m, el molinete registra v = 1.18 m/s a 0.2y de la superficie y v = 0.74 m/s a 0.8y de la superficie.',
          datos: ['v_0.2y = 1.18 m/s', 'v_0.8y = 0.74 m/s'],
          pregunta: 'Calcula la velocidad media v_m en esa vertical en m/s.',
          unidad: 'm/s',
          respuestaCorrecta: 0.96,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 0.02,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'v_m = (v_0.2y + v_0.8y) / 2.' },
            { nivel: 2, titulo: 'Suma', texto: '1.18 + 0.74 = 1.92.' },
            { nivel: 3, titulo: 'Promedio', texto: '1.92 / 2.' }
          ],
          solucion: ['v_m = (1.18 + 0.74) / 2 = 0.96 m/s.']
        },
        {
          id: 'hid-t7-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Ubicación de la velocidad media en un perfil de río',
          enunciado: 'Al realizar un aforo con molinete en un canal poco profundo (y = 0.45 m), solo es práctico tomar una lectura puntual por vertical.',
          datos: ['Perfil logarítmico de velocidades en flujo turbulento'],
          pregunta: '¿A qué profundidad medida desde la superficie libre se ubica aproximadamente la velocidad media v_m?',
          opciones: [
            { id: 'a', texto: 'Exactamente en la superficie libre (0.0y).' },
            { id: 'b', texto: 'A 0.60·y debajo de la superficie libre.' },
            { id: 'c', texto: 'Pegado al fondo (1.0y).' },
            { id: 'd', texto: 'A 0.10·y debajo de la superficie.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Perfil de velocidades', texto: 'La velocidad máxima suele estar cerca de 0.1y–0.2y y cae a cero en el fondo.' },
            { nivel: 2, titulo: 'Regla hidrométrica', texto: 'Al integrar el perfil logarítmico, el valor medio ocurre a 0.6y desde la superficie.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['El método de un punto coloca el molinete a 0.6y desde la superficie libre. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'hid-t7-q1', pregunta: 'El método de aforo volumétrico (recipiente + cronómetro) es ideal para:', opciones: ['Ríos navegables.', 'Gastos pequeños y descargas libres accesibles (manantiales, laboratorio).', 'Tuberías enterradas sin descarga.', 'Presas hidroeléctricas.'], correcta: 1, explicacion: 'Es el método más exacto para gastos pequeños captables en un volumen conocido.' },
        { id: 'hid-t7-q2', pregunta: 'Al estimar Q en un canal con un flotador superficial, la velocidad media se obtiene multiplicando v_sup por aproximadamente:', opciones: ['1.50', '0.80 a 0.85', '0.20', '2.00'], correcta: 1, explicacion: 'La velocidad en superficie es mayor que el promedio de toda la sección.' },
        { id: 'hid-t7-q3', pregunta: '¿Qué principio utiliza un medidor Venturi en una tubería a presión?', opciones: ['Empuje de Arquímedes.', 'Continuidad + Bernoulli (mide ΔP entre entrada y garganta).', 'Ley de Hooke.', 'Manning.'], correcta: 1, explicacion: 'La caída de presión hacia la garganta permite calcular Q con mínima pérdida permanente.' }
      ]
    },

    /* ===================== CAPÍTULO 8 (EXTRA 3) ===================== */
    {
      id: 'hid-t8',
      numero: 8,
      titulo: 'Tuberías en serie y en paralelo',
      resumen: 'Leyes de conservación de gasto y carga en sistemas en serie, ramales en paralelo y tubería equivalente.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación de tuberías en serie y en paralelo"><text x="34" y="24" fill="#fbbf24" font-size="11" font-family="monospace" font-weight="700">SERIE: Q₁=Q₂, h_f=h₁+h₂</text><rect x="34" y="34" width="130" height="22" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><rect x="164" y="39" width="175" height="12" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><text x="34" y="84" fill="#6ee7b7" font-size="11" font-family="monospace" font-weight="700">PARALELO: h₁=h₂, Q=Q₁+Q₂</text><line x1="34" y1="116" x2="90" y2="116" stroke="#38bdf8" stroke-width="4"/><path d="M90 116 L118 96 H262 L290 116" fill="none" stroke="#38bdf8" stroke-width="3"/><path d="M90 116 L118 136 H262 L290 116" fill="none" stroke="#10b981" stroke-width="3"/><line x1="290" y1="116" x2="346" y2="116" stroke="#38bdf8" stroke-width="4"/><circle cx="90" cy="116" r="4" fill="#fbbf24"/><circle cx="290" cy="116" r="4" fill="#fbbf24"/><text x="178" y="92" fill="#bae6fd" font-size="10" font-family="monospace">Q₁</text><text x="178" y="148" fill="#a7f3d0" font-size="10" font-family="monospace">Q₂</text></svg>`,
      pieDiagrama: 'Analogía con circuitos: en serie se suman pérdidas; en paralelo se suman gastos con igual Δh.',
      teoria: {
        enPalabrasSimples:
          'Piensa en dos carriles de peaje: si un tubo sigue detrás de otro (serie), toda el agua pasa obligatoriamente por ambos y las pérdidas se suman. Si la tubería se divide en dos ramales que luego vuelven a juntarse (paralelo), el agua se reparte eligiendo mayor caudal por el camino de menor resistencia, pero ambos ramales sufren exactamente la misma caída de presión entre los nodos.',
        formulas: [
          {
            nombre: 'Sistema en serie vs. sistema en paralelo (h_f = K · Q²)',
            expresion: 'Serie: Q_tot = Q₁ = Q₂,  K_eq = K₁ + K₂   |   Paralelo: h_f1 = h_f2 = h_f,  Q_tot = Σ √(h_f / K_i)',
            variables: 'K_i = (8·f_i·L_i) / (π²·g·D_i⁵) es el coeficiente de resistencia hidráulica de cada tramo (s²/m⁵).',
            equivalenciaIngles: 'En paralelo: 1/√K_eq = 1/√K₁ + 1/√K₂. Una tubería paralela reduce la pérdida total y aumenta la capacidad.'
          }
        ],
        trampaExamen:
          'Sumar K₁ + K₂ en paralelo (como si fuera serie) o pensar que dos ramales paralelos de distinto diámetro llevan exactamente la mitad del gasto cada uno.',
        aplicacionLab:
          'Base del método de Hardy Cross y software EPANET para reforzar redes de agua potable añadiendo líneas paralelas (refuerzos).'
      },
      ejemploResuelto: {
        titulo: 'Reparto de caudal en dos ramales en paralelo',
        enunciado: 'Dos tuberías en paralelo tienen K₁ = 4,000 s²/m⁵ y K₂ = 1,000 s²/m⁵ con pérdida común h_f = 4.0 m. Calcula Q₁, Q₂ y Q_total.',
        datos: ['h_f = 4.0 m', 'K₁ = 4,000 s²/m⁵, K₂ = 1,000 s²/m⁵'],
        pasos: [
          'En paralelo h_f = K₁Q₁² = K₂Q₂² = 4.0 m.',
          'Ramal 1: Q₁ = √(4.0 / 4,000) = √0.001 = 0.0316 m³/s = 31.6 L/s.',
          'Ramal 2: Q₂ = √(4.0 / 1,000) = √0.004 = 0.0632 m³/s = 63.2 L/s (el doble que Q₁ por tener 4 veces menos resistencia).',
          'Gasto total: Q_total = 31.6 + 63.2 = 94.8 L/s.'
        ],
        resultadoFinal: 'Q₁ = 31.6 L/s, Q₂ = 63.2 L/s   |   Q_total = 94.8 L/s'
      },
      ejercicios: [
        {
          id: 'hid-t8-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Pérdida total en dos tramos en serie',
          enunciado: 'Dos tramos de tubería en serie con resistencias K₁ = 1,200 s²/m⁵ y K₂ = 2,800 s²/m⁵ conducen Q = 50 L/s.',
          datos: ['K₁ = 1,200 s²/m⁵, K₂ = 2,800 s²/m⁵', 'Q = 50 L/s = 0.050 m³/s'],
          pregunta: 'Calcula la pérdida de carga total h_f en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 10.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.1,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'En serie K_eq = K₁ + K₂ y h_f = K_eq · Q².' },
            { nivel: 2, titulo: 'Unidades', texto: 'Usa Q = 0.050 m³/s → Q² = 0.0025.' },
            { nivel: 3, titulo: 'Cálculo', texto: '(1,200 + 2,800) × 0.0025.' }
          ],
          solucion: ['K_eq = 4,000 s²/m⁵; h_f = 4,000 × (0.050)² = 10.0 m.']
        },
        {
          id: 'hid-t8-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Caudal total en dos tuberías en paralelo',
          enunciado: 'Dos tuberías en paralelo conectan los nodos A y B con pérdida común h_f = 9.0 m. Sus resistencias son K₁ = 10,000 s²/m⁵ y K₂ = 2,500 s²/m⁵.',
          datos: ['h_f = 9.0 m', 'K₁ = 10,000 s²/m⁵', 'K₂ = 2,500 s²/m⁵'],
          pregunta: 'Calcula el gasto total Q_total = Q₁ + Q₂ en L/s.',
          unidad: 'L/s',
          respuestaCorrecta: 90.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Q_i = √(h_f / K_i) y suma Q₁ + Q₂.' },
            { nivel: 2, titulo: 'Cálculo por ramal', texto: 'Q₁ = √(9/10,000) = 0.030 m³/s; Q₂ = √(9/2,500) = 0.060 m³/s.' },
            { nivel: 3, titulo: 'Conversión', texto: '0.030 + 0.060 = 0.090 m³/s = 90 L/s.' }
          ],
          solucion: ['Q₁ = 30 L/s, Q₂ = 60 L/s → Q_total = 90.0 L/s.']
        },
        {
          id: 'hid-t8-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Leyes de nodos y mallas en redes hidráulicas',
          enunciado: 'En un circuito cerrado de dos tuberías en paralelo entre A y B (sin bombas intermedias):',
          datos: ['Ramal 1: diámetro mayor (menor K)', 'Ramal 2: diámetro menor (mayor K)'],
          pregunta: '¿Qué condición se cumple necesariamente entre ambos ramales?',
          opciones: [
            { id: 'a', texto: 'Tienen exactamente la misma pérdida de carga h_f1 = h_f2, pero conduce mayor caudal el de menor resistencia K.' },
            { id: 'b', texto: 'Conducen exactamente el mismo caudal Q₁ = Q₂.' },
            { id: 'c', texto: 'La pérdida total es h_f1 + h_f2.' },
            { id: 'd', texto: 'El ramal más estrecho siempre lleva más agua.' }
          ],
          respuestaCorrecta: 'a',
          pistas: [
            { nivel: 1, titulo: 'Energía entre nodos', texto: 'Como ambos inician en A y terminan en B, la caída H_A − H_B es idéntica.' },
            { nivel: 2, titulo: 'Reparto de caudal', texto: 'Menor K → mayor Q.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (a).' }
          ],
          solucion: ['Todos los ramales en paralelo comparten la misma caída de carga h_f = H_A − H_B. Opción correcta: (a).']
        }
      ],
      quiz: [
        { id: 'hid-t8-q1', pregunta: 'En una tubería en serie sin derivaciones intermedias:', opciones: ['El gasto Q es igual en todos los tramos y las pérdidas se suman.', 'Las pérdidas son iguales en cada tramo.', 'La velocidad es igual aunque cambie D.', 'Q se suma tramo a tramo.'], correcta: 0, explicacion: 'Por continuidad Q es único y las pérdidas se acumulan.' },
        { id: 'hid-t8-q2', pregunta: 'Al instalar una segunda tubería idéntica en paralelo a una existente manteniendo el mismo Q total, la pérdida de carga:', opciones: ['Se duplica.', 'Se reduce a una cuarta parte.', 'No cambia.', 'Se reduce a la mitad.'], correcta: 1, explicacion: 'Cada tubo lleva Q/2, y como h_f ∝ Q², (1/2)² = 1/4.' },
        { id: 'hid-t8-q3', pregunta: '¿Qué es una tubería equivalente?', opciones: ['Una sola tubería ficticia que produce la misma pérdida h_f para el mismo gasto Q que el sistema real.', 'Una tubería de acero inoxidable.', 'Un medidor de presión.', 'Un canal abierto.'], correcta: 0, explicacion: 'Simplifica sistemas serie/paralelo en una sola resistencia K_eq.' }
      ]
    },

    /* ===================== CAPÍTULO 9 (EXTRA 4) ===================== */
    {
      id: 'hid-t9',
      numero: 9,
      titulo: 'Golpe de ariete básico',
      resumen: 'Transitorios hidráulicos, celeridad de onda a, tiempo crítico de cierre y fórmula de Joukowsky.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Onda de sobrepresión por golpe de ariete al cerrar válvula"><rect x="28" y="34" width="38" height="76" fill="rgba(14,165,233,0.22)" stroke="#38bdf8" stroke-width="2"/><rect x="66" y="64" width="234" height="26" fill="rgba(14,165,233,0.16)" stroke="#38bdf8" stroke-width="2"/><rect x="300" y="54" width="16" height="46" rx="2" fill="#f59e0b"/><text x="292" y="46" fill="#fbbf24" font-size="10.5" font-family="monospace">Válvula</text><path d="M294 77 L235 77" stroke="#fb7185" stroke-width="3"/><polygon points="228,77 240,70 240,84" fill="#fb7185"/><text x="150" y="54" fill="#fda4af" font-size="11" font-family="monospace">Onda ← celeridad a</text><text x="86" y="128" fill="#bae6fd" font-size="11" font-family="monospace">ΔP = ρ·a·v₀   |   T_c = 2L / a</text></svg>`,
      pieDiagrama: 'Un cierre rápido (t_c ≤ 2L/a) frena bruscamente la columna de agua generando una onda ΔP = ρav₀.',
      teoria: {
        enPalabrasSimples:
          'Si alguna vez cerraste de golpe una llave y escuchaste un martillazo seco en las tuberías de la pared, oíste el golpe de ariete. Al detener instantáneamente miles de litros de agua en movimiento, su energía cinética se transforma en una onda de choque de altísima presión que viaja a cientos de metros por segundo y puede reventar la tubería.',
        formulas: [
          {
            nombre: 'Sobrepresión de Joukowsky y tiempo crítico de cierre',
            expresion: 'ΔP = ρ · a · v₀   |   ΔH = (a · v₀) / g   |   T_c = (2 · L) / a',
            variables: 'ΔP: sobrepresión máxima (Pa); ΔH: sobrepresión en mca; a: celeridad de onda (PVC ≈ 350–450 m/s, acero ≈ 950–1,200 m/s); v₀: velocidad inicial (m/s); T_c: tiempo de viaje ida y vuelta (s).',
            equivalenciaIngles: 'Cierre rápido: t_c ≤ 2L/a (sobrepresión total de Joukowsky). Cierre lento: t_c > 2L/a (sobrepresión reducida, aprox. Michaud: ΔH = 2Lv₀/(g·t_c)).'
          }
        ],
        trampaExamen:
          'Olvidar el factor 2 en el tiempo crítico T_c = 2L/a (la onda debe ir hasta el depósito y regresar a la válvula) o sumar ΔH sin contemplar que además la presión estática ya existía en la tubería.',
        aplicacionLab:
          'En líneas de bombeo largas se protegen las tuberías con válvulas de cierre lento, tanques hidroneumáticos (cámaras de aire), válvulas de alivio o chimeneas de equilibrio.'
      },
      ejemploResuelto: {
        titulo: 'Sobrepresión máxima en tubería de acero',
        enunciado: 'Una tubería de acero (a = 1,000 m/s) conduce agua a v₀ = 1.50 m/s y sufre un cierre instantáneo de válvula. Calcula ΔP (kPa) y ΔH (mca).',
        datos: ['ρ = 1,000 kg/m³', 'a = 1,000 m/s', 'v₀ = 1.50 m/s, g = 9.81 m/s²'],
        pasos: [
          'Sobrepresión en Pascales: ΔP = ρ · a · v₀ = 1,000 × 1,000 × 1.50 = 1,500,000 Pa = 1,500 kPa.',
          'Equivalente en columna de agua: ΔH = (1,000 × 1.50) / 9.81 = 152.9 mca (¡más de 15 atmósferas extra!).'
        ],
        resultadoFinal: 'ΔP = 1,500 kPa   |   ΔH = 152.9 mca'
      },
      ejercicios: [
        {
          id: 'hid-t9-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Sobrepresión de Joukowsky en tubería de PVC',
          enunciado: 'Por una línea de PVC (a = 420 m/s) circula agua a v₀ = 2.0 m/s y se produce un cierre rápido de válvula.',
          datos: ['ρ = 1,000 kg/m³', 'a = 420 m/s', 'v₀ = 2.0 m/s'],
          pregunta: 'Calcula la sobrepresión de Joukowsky ΔP en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 840.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 5.0,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'ΔP = ρ · a · v₀.' },
            { nivel: 2, titulo: 'Unidades', texto: 'Con ρ = 1,000 kg/m³ resulta en Pa; divide entre 1,000 para kPa.' },
            { nivel: 3, titulo: 'Cálculo', texto: '1,000 × 420 × 2.0 / 1,000 = 840 kPa.' }
          ],
          solucion: ['ΔP = 1,000 × 420 × 2.0 = 840,000 Pa = 840.0 kPa.']
        },
        {
          id: 'hid-t9-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Tiempo crítico de cierre de válvula',
          enunciado: 'Una conducción de L = 1,200 m tiene una celeridad de onda de presión a = 800 m/s.',
          datos: ['L = 1,200 m', 'a = 800 m/s'],
          pregunta: 'Calcula el tiempo crítico de cierre T_c en segundos (s).',
          unidad: 's',
          respuestaCorrecta: 3.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'T_c = 2·L / a.' },
            { nivel: 2, titulo: 'Sentido físico', texto: 'Es el tiempo de ida y vuelta de la onda entre válvula y depósito.' },
            { nivel: 3, titulo: 'Cálculo', texto: '2 × 1,200 / 800.' }
          ],
          solucion: ['T_c = (2 × 1,200) / 800 = 3.0 s.']
        },
        {
          id: 'hid-t9-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Control práctico del golpe de ariete',
          enunciado: 'En una línea de conducción de acero de 1.5 km con velocidades altas se detecta riesgo severo de golpe de ariete al apagarse la bomba o cerrarse una válvula.',
          datos: ['ΔP = ρ · a · v₀', 'Cierre rápido si t_c ≤ 2L/a'],
          pregunta: '¿Qué medidas reducen efectivamente la sobrepresión del golpe de ariete?',
          opciones: [
            { id: 'a', texto: 'Cerrar la válvula lo más rápido posible (en menos de 0.5 s).' },
            { id: 'b', texto: 'Aumentar el tiempo de cierre t_c >> 2L/a, limitar v₀, usar tuberías más flexibles o instalar cámara de aire / válvula de alivio.' },
            { id: 'c', texto: 'Reducir el diámetro para aumentar v₀.' },
            { id: 'd', texto: 'Aumentar la rigidez de las paredes para elevar a.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Variables clave', texto: 'Menor v₀ y menor a reducen ΔP directamente.' },
            { nivel: 2, titulo: 'Maniobra lenta', texto: 'Un cierre lento (t_c > 2L/a) evita que se acumule toda la onda máxima.' },
            { nivel: 3, titulo: 'Protección', texto: 'Cámaras hidroneumáticas y válvulas de alivio amortiguan el pico.' }
          ],
          solucion: ['Cerrar lentamente (t_c > 2L/a), controlar v₀ e instalar dispositivos amortiguadores mitigan el golpe de ariete. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'hid-t9-q1', pregunta: 'Entre acero rígido y PVC flexible con la misma velocidad v₀, ¿en cuál es MENOR la sobrepresión de Joukowsky?', opciones: ['En PVC, porque su elasticidad reduce la celeridad a.', 'En acero.', 'En ambos es idéntica.', 'No depende del material del tubo.'], correcta: 0, explicacion: 'Las paredes elásticas del PVC absorben parte de la onda, bajando la celeridad a.' },
        { id: 'hid-t9-q2', pregunta: 'Un cierre se clasifica como "rápido" (sobrepresión total) cuando el tiempo de cierre t_c cumple:', opciones: ['t_c ≤ 2L/a', 't_c > 10L/a', 't_c = L/v₀', 't_c > 60 s'], correcta: 0, explicacion: 'Si la válvula se cierra antes de que vuelva la onda reflejada (2L/a), se alcanza el pico máximo.' },
        { id: 'hid-t9-q3', pregunta: 'Además de sobrepresiones positivas, el golpe de ariete también puede generar:', opciones: ['Presiones subatmosféricas (depresión/vacío) capaces de colapsar el tubo.', 'Aumento de gravedad.', 'Cambio de viscosidad a cero.', 'Congelamiento instantáneo.'], correcta: 0, explicacion: 'La onda negativa tras un paro de bomba puede provocar cavitación y aplastamiento de la tubería.' }
      ]
    },

    /* ===================== CAPÍTULO 10 (EXTRA 5) ===================== */
    {
      id: 'hid-t10',
      numero: 10,
      titulo: 'Bombeo básico (curva del sistema y NPSH)',
      resumen: 'Curva característica bomba vs. sistema, punto de operación, cavitación y carga neta positiva de succión (NPSH).',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de bomba y curva del sistema con punto de operación"><line x1="55" y1="130" x2="345" y2="130" stroke="#64748b" stroke-width="1.8"/><line x1="55" y1="18" x2="55" y2="130" stroke="#64748b" stroke-width="1.8"/><path d="M55 34 Q185 38 308 118" fill="none" stroke="#38bdf8" stroke-width="2.6"/><path d="M55 96 Q175 94 318 26" fill="none" stroke="#f59e0b" stroke-width="2.6"/><circle cx="215" cy="70" r="5" fill="#10b981"/><line x1="215" y1="70" x2="215" y2="130" stroke="#10b981" stroke-dasharray="4 3"/><line x1="55" y1="70" x2="215" y2="70" stroke="#10b981" stroke-dasharray="4 3"/><text x="38" y="26" fill="#cbd5e1" font-size="11" font-family="monospace">H</text><text x="335" y="144" fill="#cbd5e1" font-size="11" font-family="monospace">Q</text><text x="64" y="34" fill="#7dd3fc" font-size="10" font-family="monospace">Curva Bomba</text><text x="234" y="34" fill="#fcd34d" font-size="10" font-family="monospace">Curva Sistema</text><text x="224" y="76" fill="#6ee7b7" font-size="10.5" font-family="monospace">Punto Operación</text><text x="62" y="108" fill="#fbbf24" font-size="10" font-family="monospace">H_est</text></svg>`,
      pieDiagrama: 'El punto de operación (Q_op, H_op) es la intersección entre la curva de la bomba y la del sistema.',
      teoria: {
        enPalabrasSimples:
          'Una bomba centrífuga entrega menos altura conforme le pides más caudal (curva descendente), mientras que tu tubería exige más altura conforme sube el caudal por la fricción (curva ascendente). El sistema trabajará justo donde ambas curvas se cruzan. Además, en la succión debemos vigilar el NPSH para que el agua no hierva en frío (cavitación) y destruya el impulsor.',
        formulas: [
          {
            nombre: 'Curva del sistema y condición contra cavitación (NPSH)',
            expresion: 'H_sist = H_est + K · Q²   |   NPSH_d = (P_atm / γ) ± h_s − h_fs − (P_v / γ) > NPSH_r',
            variables: 'H_est: desnivel geométrico (m); h_s: altura de succión (− si la bomba está arriba del nivel de agua, + si trabaja ahogada); h_fs: pérdidas en succión (m); P_v/γ: presión de vapor (0.24 m a 20 °C).',
            equivalenciaIngles: 'A nivel del mar P_atm/γ ≈ 10.33 m; en Guadalajara (~1,560 msnm) baja a ≈ 8.65 m, reduciendo el margen contra cavitación.'
          }
        ],
        trampaExamen:
          'Usar P_atm/γ = 10.33 m en ciudades altas como Guadalajara o CDMX (lo que sobreestima el NPSH disponible y provoca cavitación en campo) o sumar h_s en vez de restarla cuando la bomba succiona desde arriba.',
        aplicacionLab:
          'Al seleccionar bombas en catálogo se busca que el punto de operación coincida con la zona de máxima eficiencia (BEP) y mantenga NPSH_d ≥ NPSH_r + 0.5 a 1.0 m.'
      },
      ejemploResuelto: {
        titulo: 'Carga del sistema a un gasto de diseño',
        enunciado: 'Un sistema eleva agua un desnivel estático H_est = 18.0 m con pérdidas h_L = 4,000·Q² (Q en m³/s). Calcula la carga dinámica total requerida para Q = 40 L/s.',
        datos: ['H_est = 18.0 m', 'K = 4,000 s²/m⁵', 'Q = 40 L/s = 0.040 m³/s'],
        pasos: [
          'Evaluamos las pérdidas dinámicas: h_L = 4,000 × (0.040)² = 4,000 × 0.0016 = 6.40 m.',
          'Sumamos la carga estática: H_sist = 18.0 + 6.40 = 24.40 m.'
        ],
        resultadoFinal: 'H_sist = 24.40 m'
      },
      ejercicios: [
        {
          id: 'hid-t10-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Punto sobre la curva del sistema',
          enunciado: 'Un bombeo tiene H_est = 20.0 m y pérdidas h_L = 5,000·Q² (Q en m³/s).',
          datos: ['H_est = 20.0 m', 'K = 5,000 s²/m⁵', 'Q = 40 L/s = 0.040 m³/s'],
          pregunta: 'Calcula la carga total del sistema H_sist en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 28.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'H_sist = H_est + K·Q².' },
            { nivel: 2, titulo: 'Q²', texto: '(0.040)² = 0.0016.' },
            { nivel: 3, titulo: 'Cálculo', texto: '20.0 + 5,000 × 0.0016 = 20.0 + 8.0.' }
          ],
          solucion: ['h_L = 5,000 × 0.0016 = 8.0 m; H_sist = 20.0 + 8.0 = 28.0 m.']
        },
        {
          id: 'hid-t10-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'NPSH disponible en Guadalajara (altitud 1,560 msnm)',
          enunciado: 'Una bomba en Guadalajara (P_atm/γ = 8.65 m) succiona agua a 20 °C (P_v/γ = 0.24 m) ubicada h_s = 2.50 m arriba del espejo del cárcamo, con pérdidas en succión h_fs = 0.91 m.',
          datos: ['P_atm/γ = 8.65 m', 'h_s = 2.50 m (succión negativa)', 'h_fs = 0.91 m', 'P_v/γ = 0.24 m'],
          pregunta: 'Calcula el NPSH disponible (NPSH_d) en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 5.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.1,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'NPSH_d = P_atm/γ − h_s − h_fs − P_v/γ.' },
            { nivel: 2, titulo: 'Signo de h_s', texto: 'Como la bomba está arriba del nivel de agua, h_s se RESTA.' },
            { nivel: 3, titulo: 'Cálculo', texto: '8.65 − 2.50 − 0.91 − 0.24.' }
          ],
          solucion: ['NPSH_d = 8.65 − 2.50 − 0.91 − 0.24 = 5.00 m.']
        },
        {
          id: 'hid-t10-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Prevención de cavitación en estaciones de bombeo',
          enunciado: 'Una bomba recién instalada en obra vibra fuertemente y suena como si pasara grava por el impulsor (cavitación severa).',
          datos: ['Condición segura: NPSH_d > NPSH_r'],
          pregunta: '¿Qué acción física incrementa el NPSH disponible y elimina la cavitación?',
          opciones: [
            { id: 'a', texto: 'Colocar la bomba más arriba respecto al espejo del cárcamo.' },
            { id: 'b', texto: 'Bajar la bomba (trabajar en succión ahogada), ampliar diámetro de succión y reducir codos/pérdidas en la línea de succión.' },
            { id: 'c', texto: 'Calentar el agua para elevar P_v.' },
            { id: 'd', texto: 'Estrangular parcialmente una válvula en la tubería de succión.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Efecto de altura', texto: 'Reducir h_s (o hacerla positiva sumergiendo la bomba) aumenta NPSH_d.' },
            { nivel: 2, titulo: 'Pérdidas h_fs', texto: 'Tubos cortos, anchos y sin estrangulamientos minimizan h_fs.' },
            { nivel: 3, titulo: 'Temperatura', texto: 'Agua más caliente aumenta P_v y EMPEORA la cavitación.' }
          ],
          solucion: ['Bajar el nivel de instalación de la bomba y minimizar pérdidas en succión aumentan NPSH_d. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'hid-t10-q1', pregunta: '¿Qué sucede si conectas dos bombas idénticas en PARALELO?', opciones: ['Para igual carga H, se duplica el caudal disponible.', 'Se duplica la carga máxima con igual caudal.', 'Se cancela el flujo.', 'Baja la presión atmosférica.'], correcta: 0, explicacion: 'Bombas en paralelo suman caudales (Q); bombas en serie suman cargas (H).' },
        { id: 'hid-t10-q2', pregunta: '¿Por qué nunca debe regularse el caudal cerrando parcialmente una válvula en la tubería de SUCCIÓN?', opciones: ['Porque incrementa h_fs, desploma NPSH_d y provoca cavitación.', 'Porque aumenta demasiado la eficiencia.', 'Porque reduce el peso del agua.', 'No tiene ningún efecto.'], correcta: 0, explicacion: 'La regulación de caudal siempre se hace del lado de la DESCARGA (o con variador de frecuencia).' },
        { id: 'hid-t10-q3', pregunta: 'Al aumentar la altitud sobre el nivel del mar (por ejemplo, de Puerto Vallarta a Guadalajara), el NPSH disponible:', opciones: ['Aumenta.', 'Disminuye al bajar la presión atmosférica.', 'No cambia.', 'Se vuelve infinito.'], correcta: 1, explicacion: 'Menor presión atmosférica reduce el término P_atm/γ.' }
      ]
    },

    /* ===================== CAPÍTULO 11 (EXTRA 6) ===================== */
    {
      id: 'hid-t11',
      numero: 11,
      titulo: 'Curvas de remanso y transiciones en canales abiertos',
      resumen: 'Energía específica E, tirante crítico yc, perfiles de flujo gradualmente variado (M1, M2, S1, S2) y transiciones.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de remanso M1 aguas arriba de un vertedor en canal suave"><line x1="25" y1="120" x2="325" y2="132" stroke="#94a3b8" stroke-width="3"/><line x1="25" y1="74" x2="310" y2="86" stroke="#38bdf8" stroke-dasharray="5 3" stroke-width="1.6"/><line x1="25" y1="98" x2="310" y2="110" stroke="#f59e0b" stroke-dasharray="4 3" stroke-width="1.6"/><path d="M25 74 Q190 74 312 42" fill="none" stroke="#10b981" stroke-width="3"/><rect x="312" y="54" width="14" height="78" fill="#64748b"/><text x="34" y="68" fill="#7dd3fc" font-size="10.5" font-family="monospace">y_n (normal)</text><text x="34" y="94" fill="#fcd34d" font-size="10.5" font-family="monospace">y_c (crítico)</text><text x="195" y="52" fill="#6ee7b7" font-size="11.5" font-family="monospace" font-weight="700">Curva M1 (remanso)</text><text x="298" y="34" fill="#cbd5e1" font-size="10" font-family="monospace">Presa</text></svg>`,
      pieDiagrama: 'Perfil de remanso M1 en pendiente suave (y_n > y_c): el tirante crece suavemente al acercarse al obstáculo.',
      teoria: {
        enPalabrasSimples:
          'Cuando un río tranquilo llega a una presa o puente angosto, el agua no sube de golpe en un solo punto: se va "estancando" suavemente kilómetros aguas arriba formando una curva llamada remanso (perfil M1). Para predecir si el canal se desbordará, comparamos el tirante real y contra dos líneas guía: el tirante normal y_n (Manning) y el tirante crítico y_c (mínima energía específica).',
        formulas: [
          {
            nombre: 'Energía específica y tirante crítico en canal rectangular',
            expresion: 'E = y + v² / (2g) = y + q² / (2·g·y²)   |   y_c = (q² / g)^(1/3)',
            variables: 'q = Q / b: gasto unitario por metro de ancho (m²/s); y_c: tirante crítico (m); E_min = 1.5 · y_c en canal rectangular.',
            equivalenciaIngles: 'Ecuación dinámica de flujo gradualmente variado: dy/dx = (S₀ − S_f) / (1 − Fr²).'
          }
        ],
        trampaExamen:
          'Confundir pendiente suave M (donde y_n > y_c) con pendiente fuerte S (donde y_n < y_c), o pensar que en un remanso M1 el control hidráulico viene de aguas arriba (en subcrítico el control SIEMPRE viene de aguas abajo).',
        aplicacionLab:
          'Los perfiles M1 y M2 se modelan en HEC-RAS para delimitar zonas inundables de ríos urbanos en Guadalajara y diseñar puentes con gálibo suficiente.'
      },
      ejemploResuelto: {
        titulo: 'Tirante crítico y energía mínima en canal rectangular',
        enunciado: 'Un canal rectangular de b = 2.0 m conduce Q = 4.0 m³/s. Calcula el gasto unitario q, el tirante crítico y_c y la energía específica mínima E_min.',
        datos: ['b = 2.0 m, Q = 4.0 m³/s', 'g = 9.81 m/s²'],
        pasos: [
          'Gasto unitario: q = Q / b = 4.0 / 2.0 = 2.0 m²/s.',
          'Tirante crítico: y_c = (q² / g)^(1/3) = (2.0² / 9.81)^(1/3) = (0.4077)^(1/3) = 0.742 m.',
          'Energía específica mínima (canal rectangular): E_min = 1.5 · y_c = 1.5 × 0.742 = 1.113 m.'
        ],
        resultadoFinal: 'y_c = 0.74 m   |   E_min = 1.11 m'
      },
      ejercicios: [
        {
          id: 'hid-t11-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Tirante crítico en canal rectangular',
          enunciado: 'Un canal rectangular de ancho b = 3.0 m transporta un gasto Q = 9.0 m³/s.',
          datos: ['b = 3.0 m', 'Q = 9.0 m³/s', 'g = 9.81 m/s²'],
          pregunta: 'Calcula el tirante crítico y_c en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 0.97,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.02,
          pistas: [
            { nivel: 1, titulo: 'Gasto unitario', texto: 'q = Q / b = 9.0 / 3.0 = 3.0 m²/s.' },
            { nivel: 2, titulo: 'Ecuación', texto: 'y_c = (q² / g)^(1/3).' },
            { nivel: 3, titulo: 'Cálculo', texto: '(9.0 / 9.81)^(1/3) = (0.9174)^(1/3).' }
          ],
          solucion: ['q = 3.0 m²/s; y_c = (9 / 9.81)^(1/3) = 0.972 m ≈ 0.97 m.']
        },
        {
          id: 'hid-t11-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Energía específica en flujo subcrítico',
          enunciado: 'El mismo canal rectangular (q = 3.0 m²/s) circula con tirante normal y = 1.50 m.',
          datos: ['q = 3.0 m²/s', 'y = 1.50 m', 'g = 9.81 m/s²'],
          pregunta: 'Calcula la energía específica E del flujo en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 1.7,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.03,
          pistas: [
            { nivel: 1, titulo: 'Velocidad', texto: 'v = q / y = 3.0 / 1.50 = 2.0 m/s.' },
            { nivel: 2, titulo: 'Ecuación', texto: 'E = y + v²/(2g).' },
            { nivel: 3, titulo: 'Cálculo', texto: '1.50 + 4 / 19.62 = 1.50 + 0.204.' }
          ],
          solucion: ['v = 2.0 m/s; E = 1.50 + 2.0²/(2×9.81) = 1.704 m ≈ 1.70 m.']
        },
        {
          id: 'hid-t11-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Identificación de perfiles M1 y M2 en pendiente suave',
          enunciado: 'Un canal largo de pendiente suave (y_n > y_c) termina en una caída libre hacia un arroyo mucho más bajo.',
          datos: ['Pendiente suave M: y_n > y_c', 'Caída libre fuerza al flujo a pasar cerca de y_c al borde'],
          pregunta: '¿Qué perfil de flujo gradualmente variado se forma aguas arriba de la caída libre?',
          opciones: [
            { id: 'a', texto: 'Perfil M1 (remanso creciente con y > y_n > y_c).' },
            { id: 'b', texto: 'Perfil M2 (curva de abatimiento descendente con y_n > y > y_c).' },
            { id: 'c', texto: 'Perfil S1 (pendiente fuerte).' },
            { id: 'd', texto: 'Flujo uniforme sin cambio de tirante.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Tipo de pendiente', texto: 'y_n > y_c corresponde a la familia M (Mild).' },
            { nivel: 2, titulo: 'Zona de tirante', texto: 'El tirante baja desde y_n hacia y_c (zona 2: entre y_n y y_c).' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Es una curva de abatimiento M2.' }
          ],
          solucion: ['En pendiente suave (M), el descenso del tirante entre y_n y y_c hacia una caída libre es un perfil M2. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'hid-t11-q1', pregunta: '¿Qué letra identifica a los perfiles de flujo gradualmente variado en un canal de pendiente suave (y_n > y_c)?', opciones: ['S (Steep)', 'M (Mild)', 'C (Critical)', 'A (Adverse)'], correcta: 1, explicacion: 'M = pendiente suave (Mild), S = fuerte (Steep), H = horizontal, A = adversa.' },
        { id: 'hid-t11-q2', pregunta: 'En un flujo subcrítico (Fr < 1), el cálculo paso a paso de una curva de remanso debe iniciarse desde:', opciones: ['Aguas abajo hacia aguas arriba.', 'Aguas arriba hacia aguas abajo.', 'Desde el centro del canal.', 'Cualquier dirección indistintamente.'], correcta: 0, explicacion: 'En régimen subcrítico las ondas viajan aguas arriba, por lo que la sección de control está aguas abajo.' },
        { id: 'hid-t11-q3', pregunta: 'En un canal rectangular con flujo subcrítico que pasa sobre un pequeño escalón elevado en el fondo (Δz > 0), la superficie libre del agua:', opciones: ['Sube.', 'Desciende ligeramente (se abate para conservar E − Δz).', 'Se detiene completamente.', 'Desaparece.'], correcta: 1, explicacion: 'En la rama subcrítica de la curva E–y, reducir la energía disponible E₂ = E₁ − Δz disminuye el tirante y₂.' }
      ]
    }
  ]
});
