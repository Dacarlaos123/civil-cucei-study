/* CivilCUCEI Study — Mecánica de Sólidos I (Libro Virtual: 12 capítulos) */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  id: 'solidos',
  codigo: 'IC-201',
  nombre: 'Mecánica de Sólidos I',
  nombreCorto: 'Sólidos I',
  semestre: '3.er – 4.º Semestre · CUCEI',
  color: '#38bdf8',
  icono: 'beam',
  descripcion:
    'Libro virtual completo: carga axial, torsión, diagramas V y M, flexión y cortante, Círculo de Mohr, pandeo, concentración de esfuerzos, efectos térmicos, flexión asimétrica, flujo cortante, energía y deflexiones.',
  bibliografia: [
    'Beer, F. P., Johnston, E. R., DeWolf, J. T. & Mazurek, D. F. — Mecánica de Materiales (McGraw-Hill).',
    'Hibbeler, R. C. — Mecánica de Materiales (Pearson).',
    'Gere, J. M. & Goodno, B. J. — Mecánica de Materiales (Cengage Learning).'
  ],
  temas: [
    /* ===================== CAPÍTULO 1 ===================== */
    {
      id: 'sol-t1',
      numero: 1,
      titulo: 'Esfuerzo y deformación axial, ley de Hooke',
      resumen: 'Relación entre fuerza axial interna, área transversal, deformación unitaria y elasticidad lineal.',
      svg: `<svg viewBox="0 0 380 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barra sometida a tensión axial"><rect x="30" y="30" width="16" height="90" fill="#334155"/><path d="M30 35 L20 45 M30 50 L20 60 M30 65 L20 75 M30 80 L20 90 M30 95 L20 105 M30 110 L20 120" stroke="#64748b" stroke-width="2"/><rect x="46" y="56" width="210" height="38" rx="3" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/><rect x="256" y="56" width="32" height="38" rx="2" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="5 3"/><line x1="288" y1="75" x2="352" y2="75" stroke="#f59e0b" stroke-width="3"/><polygon points="358,75 346,68 346,82" fill="#f59e0b"/><text x="332" y="62" fill="#fbbf24" font-size="13" font-family="monospace" font-weight="700">P</text><line x1="46" y1="118" x2="256" y2="118" stroke="#94a3b8" stroke-width="1.5"/><line x1="46" y1="112" x2="46" y2="124" stroke="#94a3b8" stroke-width="1.5"/><line x1="256" y1="112" x2="256" y2="124" stroke="#94a3b8" stroke-width="1.5"/><text x="145" y="135" fill="#cbd5e1" font-size="12" font-family="monospace">L</text><line x1="256" y1="118" x2="288" y2="118" stroke="#f59e0b" stroke-width="1.5"/><line x1="288" y1="112" x2="288" y2="124" stroke="#f59e0b" stroke-width="1.5"/><text x="267" y="135" fill="#fbbf24" font-size="12" font-family="monospace">δ</text><text x="120" y="79" fill="#bae6fd" font-size="12" font-family="monospace">A, E  →  σ = P/A</text></svg>`,
      pieDiagrama: 'Alargamiento axial elástico δ = PL/(AE) bajo carga de tensión P.',
      teoria: {
        enPalabrasSimples:
          'Imagina un cable de grúa cargando una trabe de concreto: si repartes el mismo peso en un cable más grueso, cada milímetro cuadrado de acero sufre menos. El esfuerzo normal σ mide esa intensidad de fuerza por unidad de área, mientras que la deformación unitaria ε mide qué porcentaje se estira o acorta la pieza respecto a su longitud inicial. Dentro del rango elástico el material se comporta como un resorte lineal (ley de Hooke).',
        formulas: [
          {
            nombre: 'Esfuerzo normal axial y deformación unitaria',
            expresion: 'σ = P / A   |   ε = δ / L',
            variables: 'σ: esfuerzo normal (MPa = N/mm²); P: fuerza axial interna (N); A: área transversal (mm²); ε: deformación unitaria (adim.); δ: alargamiento/acortamiento (mm); L: longitud inicial (mm).',
            equivalenciaIngles: '1 MPa ≈ 145.04 psi · 1 ksi = 6.895 MPa · Acero estructural E ≈ 200 GPa = 29×10⁶ psi.'
          },
          {
            nombre: 'Ley de Hooke y deformación axial total',
            expresion: 'σ = E · ε   |   δ = Σ (P_i · L_i) / (A_i · E_i)',
            variables: 'E: módulo de elasticidad (GPa = 1,000 N/mm²). La sumatoria se aplica en barras escalonadas o de materiales en serie.',
            equivalenciaIngles: 'Relación de Poisson: ε_lat = −ν · ε_long (en acero ν ≈ 0.30).'
          }
        ],
        trampaExamen:
          'Usar la carga externa en lugar de la fuerza interna de cada tramo (hacer corte de cuerpo libre en barras escalonadas es obligatorio) o mezclar metros con milímetros y GPa con MPa.',
        aplicacionLab:
          'En el Laboratorio de Resistencia de Materiales del CUCEI se ensaya una probeta de acero en la máquina universal para trazar la curva σ–ε y determinar Fy, Fu y E.'
      },
      ejemploResuelto: {
        titulo: 'Tensor de acero de una armadura ligera',
        enunciado:
          'Una barra circular de acero de 20 mm de diámetro y 3.0 m de longitud resiste una carga axial de tensión de 62.8 kN. Determina el esfuerzo normal σ y el alargamiento total δ.',
        datos: [
          'P = 62.8 kN = 62,800 N',
          'd = 20 mm  →  A = π(20)²/4 = 314.16 mm²',
          'L = 3.0 m = 3,000 mm',
          'E = 200 GPa = 200,000 N/mm²'
        ],
        pasos: [
          'Convertimos todos los datos a N y mm para trabajar directo en MPa (1 MPa = 1 N/mm²).',
          'Calculamos el área transversal: A = π(20)² / 4 = 314.16 mm².',
          'Obtenemos el esfuerzo axial: σ = P / A = 62,800 / 314.16 = 199.90 MPa (en rango elástico).',
          'Calculamos el alargamiento axial: δ = (P · L) / (A · E) = (62,800 × 3,000) / (314.16 × 200,000) = 2.998 mm.'
        ],
        resultadoFinal: 'σ = 199.9 MPa   |   δ = 3.00 mm'
      },
      ejercicios: [
        {
          id: 'sol-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Alargamiento de tensor de acero',
          enunciado: 'Un tensor cilíndrico macizo de acero estructural sostiene una cubierta metálica y trabaja a tensión pura bajo carga axial constante.',
          datos: ['Carga axial P = 45 kN', 'Diámetro d = 16 mm', 'Longitud L = 2.40 m', 'E = 200 GPa'],
          pregunta: 'Calcula el alargamiento total δ del tensor en milímetros (mm).',
          unidad: 'mm',
          respuestaCorrecta: 2.69,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Ecuación a usar', texto: 'Usa δ = (P · L) / (A · E), con A = (π · d²) / 4.' },
            { nivel: 2, titulo: 'Conversión de unidades', texto: 'P = 45,000 N, L = 2,400 mm, d = 16 mm y E = 200,000 N/mm².' },
            { nivel: 3, titulo: 'Planteamiento numérico', texto: 'A = 201.06 mm² → δ = (45,000 × 2,400) / (201.06 × 200,000).' }
          ],
          solucion: [
            'Convertimos a N y mm: P = 45,000 N, L = 2,400 mm, E = 200,000 N/mm².',
            'Área transversal: A = π(16)² / 4 = 201.062 mm².',
            'δ = (45,000 × 2,400) / (201.062 × 200,000) = 2.686 mm.',
            'Resultado final: δ = 2.69 mm.'
          ]
        },
        {
          id: 'sol-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Columna compuesta en serie (acero + aluminio)',
          enunciado: 'Una columna vertical corta tiene un tramo superior de acero (AB) sobre un tramo inferior de aluminio (BC), comprimidos por P = 120 kN en el extremo superior.',
          datos: ['P = 120 kN', 'Tramo AB (acero): L₁ = 1.50 m, A₁ = 900 mm², E₁ = 200 GPa', 'Tramo BC (aluminio): L₂ = 1.00 m, A₂ = 1,200 mm², E₂ = 70 GPa'],
          pregunta: 'Determina el acortamiento total δ_total de la columna en milímetros (mm).',
          unidad: 'mm',
          respuestaCorrecta: 2.43,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Ecuación a usar', texto: 'Suma los acortamientos de ambos tramos: δ_total = δ₁ + δ₂.' },
            { nivel: 2, titulo: 'Unidades', texto: 'Usa N y mm: P = 120,000 N, L₁ = 1,500 mm, L₂ = 1,000 mm.' },
            { nivel: 3, titulo: 'Planteamiento numérico', texto: 'δ₁ = 1.000 mm y δ₂ = (120,000 × 1,000) / (1,200 × 70,000) = 1.429 mm.' }
          ],
          solucion: [
            'Ambos tramos cargan P = 120,000 N a compresión.',
            'Acero: δ₁ = (120,000 × 1,500) / (900 × 200,000) = 1.000 mm.',
            'Aluminio: δ₂ = (120,000 × 1,000) / (1,200 × 70,000) = 1.429 mm.',
            'Total: δ = 1.000 + 1.429 = 2.43 mm.'
          ]
        },
        {
          id: 'sol-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Factor de seguridad y efecto de Poisson',
          enunciado: 'Un tirante de acero A36 (Fy = 250 MPa, ν = 0.30) soporta tensión axial P = 150 kN con factor de seguridad FS = 1.67 contra fluencia.',
          datos: ['Fy = 250 MPa', 'FS = 1.67', 'P = 150 kN', 'ν = 0.30'],
          pregunta: '¿Qué afirmación describe correctamente el área mínima y el cambio de diámetro?',
          opciones: [
            { id: 'a', texto: 'A_min ≈ 600 mm² y el diámetro aumenta por efecto de Poisson.' },
            { id: 'b', texto: 'A_min ≈ 1,002 mm² y el diámetro se contrae ligeramente (ε_lat = −ν·ε_long).' },
            { id: 'c', texto: 'A_min ≈ 1,002 mm² y el diámetro permanece estrictamente constante.' },
            { id: 'd', texto: 'A_min ≈ 360 mm² porque FS multiplica la resistencia Fy.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Principio clave', texto: 'σ_perm = Fy / FS y A_min = P / σ_perm.' },
            { nivel: 2, titulo: 'Cálculo de σ_perm', texto: '250 / 1.67 = 149.7 MPa → 150,000 / 149.7 = 1,002 mm².' },
            { nivel: 3, titulo: 'Efecto de Poisson', texto: 'Al alargarse axialmente, el material se adelgaza transversalmente.' }
          ],
          solucion: [
            'σ_perm = 250 / 1.67 = 149.70 MPa.',
            'A_min = 150,000 / 149.70 = 1,002 mm².',
            'Al estirarse, ε_lat = −ν·ε_long < 0 (se contrae transversalmente). Opción correcta: (b).'
          ]
        }
      ],
      quiz: [
        { id: 'sol-t1-q1', pregunta: '¿A qué equivale exactamente 1 MPa en Newtons y milímetros?', opciones: ['1 N/mm²', '1000 N/mm²', '0.001 N/mm²', '10 N/cm²'], correcta: 0, explicacion: '1 MPa = 10⁶ N / 10⁶ mm² = 1 N/mm².' },
        { id: 'sol-t1-q2', pregunta: 'La ley de Hooke (σ = E·ε) solo es válida:', opciones: ['Por encima de σ_u.', 'En el rango lineal-elástico.', 'Solo en compresión.', 'En la zona de fractura.'], correcta: 1, explicacion: 'La proporcionalidad σ = E·ε rige únicamente debajo del límite de proporcionalidad.' },
        { id: 'sol-t1-q3', pregunta: 'Si duplicas el diámetro de una barra maciza con P, L y E fijos, su alargamiento δ:', opciones: ['Se reduce a la mitad.', 'Se reduce a una cuarta parte.', 'Se duplica.', 'No cambia.'], correcta: 1, explicacion: 'A es proporcional a d²; duplicar d cuadruplica A y divide δ entre 4.' },
        { id: 'sol-t1-q4', pregunta: 'En un acero dúctil (A36), la fluencia indica:', opciones: ['Fractura súbita frágil.', 'Deformación plástica grande casi sin aumento de carga.', 'E infinito.', 'Contracción nula.'], correcta: 1, explicacion: 'La meseta de fluencia permite grandes deformaciones avisando antes del colapso.' }
      ]
    },

    /* ===================== CAPÍTULO 2 ===================== */
    {
      id: 'sol-t2',
      numero: 2,
      titulo: 'Torsión en ejes circulares',
      resumen: 'Esfuerzo cortante por torsión, momento polar de inercia J y ángulo de giro elástico.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Eje circular bajo torsión pura"><rect x="28" y="34" width="16" height="86" fill="#334155"/><rect x="44" y="54" width="190" height="46" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/><ellipse cx="234" cy="77" rx="14" ry="23" fill="#172554" stroke="#38bdf8" stroke-width="2"/><path d="M234 40 A36 36 0 0 1 258 95" fill="none" stroke="#f59e0b" stroke-width="2.6"/><polygon points="256,100 264,89 252,89" fill="#f59e0b"/><text x="260" y="54" fill="#fbbf24" font-size="13" font-family="monospace" font-weight="700">T</text><line x1="234" y1="77" x2="234" y2="54" stroke="#10b981" stroke-width="2"/><text x="218" y="47" fill="#6ee7b7" font-size="11" font-family="monospace">c</text><circle cx="322" cy="77" r="32" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/><line x1="322" y1="77" x2="322" y2="45" stroke="#94a3b8" stroke-dasharray="3 2"/><polygon points="322,77 354,45 322,45" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/><text x="294" y="128" fill="#cbd5e1" font-size="11" font-family="monospace">τ_max = Tc/J</text><text x="92" y="128" fill="#94a3b8" font-size="11" font-family="monospace">φ = TL / (JG)</text></svg>`,
      pieDiagrama: 'Distribución lineal del cortante τ(r) desde cero en el centro hasta τ_max en r = c.',
      teoria: {
        enPalabrasSimples:
          'Al girar un eje como cuando aprietas un birlo con llave de cruz, aplicas un par torsor T que desliza una rebanada transversal contra la vecina. El esfuerzo cortante es cero en el eje central y máximo en la superficie exterior; por eso los ejes tubulares huecos ofrecen máxima resistencia con mucho menos peso.',
        formulas: [
          {
            nombre: 'Esfuerzo cortante por torsión y momento polar J',
            expresion: 'τ_max = (T · c) / J   |   J_macizo = πd⁴/32   |   J_hueco = (π/32)(D⁴ − d⁴)',
            variables: 'τ_max: cortante máximo (MPa); T: par torsor interno (N·mm); c: radio exterior (mm); J: momento polar de inercia (mm⁴).',
            equivalenciaIngles: '1 kip·in = 112.98 N·m · Con potencia en hp: T(lb·in) = 63,025 · hp / rpm.'
          },
          {
            nombre: 'Ángulo de torsión elástico',
            expresion: 'φ = (T · L) / (J · G)  [rad]   |   φ° = φ · (180 / π)',
            variables: 'L: longitud (mm); G: módulo de rigidez al cortante (acero ≈ 77–80 GPa = 77,000 N/mm²).',
            equivalenciaIngles: 'En SI con potencia P (W) y frecuencia f (Hz): T = P / (2πf).'
          }
        ],
        trampaExamen:
          'Reportar φ en radianes cuando piden grados (°), o escribir J_hueco = π(D − d)⁴/32 en lugar de π(D⁴ − d⁴)/32.',
        aplicacionLab:
          'En laboratorio se ensaya una barra circular en el torsiómetro para graficar T vs. φ y determinar experimentalmente G.'
      },
      ejemploResuelto: {
        titulo: 'Eje sólido de compuerta hidráulica',
        enunciado: 'Un eje circular macizo de acero de 40 mm de diámetro y 1.50 m de longitud recibe un par torsor T = 0.90 kN·m (G = 80 GPa). Calcula τ_max y el ángulo de giro φ en grados.',
        datos: ['T = 0.90 kN·m = 900,000 N·mm', 'd = 40 mm (c = 20 mm)', 'L = 1,500 mm', 'G = 80,000 N/mm²'],
        pasos: [
          'Calculamos el momento polar: J = π(40)⁴ / 32 = 251,327 mm⁴.',
          'Esfuerzo cortante máximo: τ_max = (900,000 × 20) / 251,327 = 71.62 MPa.',
          'Ángulo en radianes: φ = (900,000 × 1,500) / (251,327 × 80,000) = 0.06714 rad.',
          'Convertimos a grados: φ = 0.06714 × (180 / π) = 3.85°.'
        ],
        resultadoFinal: 'τ_max = 71.62 MPa   |   φ = 3.85°'
      },
      ejercicios: [
        {
          id: 'sol-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo cortante en eje circular macizo',
          enunciado: 'Un eje circular macizo de acero de 50 mm de diámetro recibe un par torsor constante de 1.8 kN·m.',
          datos: ['T = 1.8 kN·m', 'd = 50 mm'],
          pregunta: 'Calcula el esfuerzo cortante máximo τ_max en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 73.34,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            { nivel: 1, titulo: 'Ecuación a usar', texto: 'Para eje macizo: τ_max = (16 · T) / (π · d³).' },
            { nivel: 2, titulo: 'Conversión', texto: 'T = 1,800,000 N·mm y d = 50 mm.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'τ_max = (16 × 1,800,000) / (π × 50³).' }
          ],
          solucion: [
            'T = 1,800,000 N·mm, J = π(50)⁴ / 32 = 613,592.3 mm⁴, c = 25 mm.',
            'τ_max = (1,800,000 × 25) / 613,592.3 = 73.34 MPa.'
          ]
        },
        {
          id: 'sol-t2-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Ángulo de giro en eje tubular hueco',
          enunciado: 'Un eje hueco de acero (L = 2.0 m, G = 77 GPa) de D = 80 mm y d = 60 mm transmite T = 3.2 kN·m.',
          datos: ['T = 3.2 kN·m', 'L = 2.0 m', 'D = 80 mm, d = 60 mm', 'G = 77 GPa'],
          pregunta: 'Calcula el ángulo de torsión φ en grados (°).',
          unidad: '°',
          respuestaCorrecta: 1.73,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'J = (π/32)(D⁴ − d⁴) y φ_rad = TL/(JG).' },
            { nivel: 2, titulo: 'Conversión', texto: 'Multiplica los radianes por 180/π al final.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'J = 2,748,894 mm⁴ → φ_rad = 0.03024 rad → 1.73°.' }
          ],
          solucion: [
            'J = (π/32)(80⁴ − 60⁴) = 2,748,893.6 mm⁴.',
            'φ_rad = (3,200,000 × 2,000) / (2,748,893.6 × 77,000) = 0.03024 rad.',
            'φ = 0.03024 × (180/π) = 1.73°.'
          ]
        },
        {
          id: 'sol-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Eficiencia de ejes huecos frente a macizos',
          enunciado: 'Se comparan dos ejes del mismo acero, igual longitud e igual área transversal (igual peso): uno macizo y otro hueco.',
          datos: ['Mismo material (G, τ_perm)', 'A_macizo = A_hueco', 'Mismo par T'],
          pregunta: '¿Qué enunciado es correcto sobre el eje hueco?',
          opciones: [
            { id: 'a', texto: 'El eje macizo siempre resiste mayor par porque no tiene hueco.' },
            { id: 'b', texto: 'El eje hueco tiene mayor J, menor τ_max y menor ángulo de giro φ.' },
            { id: 'c', texto: 'Ambos tienen exactamente el mismo J.' },
            { id: 'd', texto: 'El esfuerzo cortante es constante a lo largo del radio.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Definición de J', texto: 'J = ∫ r² dA crece rápidamente al alejar el material del centro.' },
            { nivel: 2, titulo: 'Perfil de cortante', texto: 'El centro trabaja casi a cero; la periferia soporta el esfuerzo máximo.' },
            { nivel: 3, titulo: 'Resultado', texto: 'Mayor J implica menor τ_max y menor giro φ.' }
          ],
          solucion: [
            'Al ubicar la misma área a un radio mayor, J aumenta sustancialmente.',
            'Por tanto τ_max = Tc/J y φ = TL/(JG) disminuyen en el eje hueco. Opción correcta: (b).'
          ]
        }
      ],
      quiz: [
        { id: 'sol-t2-q1', pregunta: 'En un eje macizo en torsión elástica, τ es máximo:', opciones: ['En r = 0.', 'En r = c/2.', 'En la superficie exterior r = c.', 'Solo en el empotramiento.'], correcta: 2, explicacion: 'τ = Tr/J crece linealmente hasta r = c.' },
        { id: 'sol-t2-q2', pregunta: 'La fórmula τ = Tc/J aplica estrictamente a secciones:', opciones: ['Circulares macizas o huecas concéntricas.', 'Rectangulares.', 'Perfiles I.', 'Triangulares.'], correcta: 0, explicacion: 'Las secciones no circulares sufren alabeo al torsionarse.' },
        { id: 'sol-t2-q3', pregunta: 'Un material frágil (como tiza o hierro fundido) fractura por torsión en un plano a:', opciones: ['0°', '90°', '45° (hélice)', '60°'], correcta: 2, explicacion: 'El cortante puro genera tensión principal máxima a 45°.' },
        { id: 'sol-t2-q4', pregunta: 'Sin pares externos intermedios, el par torsor interno T a lo largo de un eje es:', opciones: ['Lineal.', 'Constante.', 'Cero al centro.', 'Parabólico.'], correcta: 1, explicacion: 'Por equilibrio de momentos, T solo cambia donde se aplica un par externo.' }
      ]
    },

    /* ===================== CAPÍTULO 3 ===================== */
    {
      id: 'sol-t3',
      numero: 3,
      titulo: 'Diagramas de fuerza cortante y momento flexionante',
      resumen: 'Reacciones en apoyos, funciones V(x) y M(x), método de áreas y relaciones diferenciales.',
      svg: `<svg viewBox="0 0 380 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Viga simplemente apoyada con carga distribuida y diagramas V y M"><line x1="40" y1="44" x2="340" y2="44" stroke="#38bdf8" stroke-width="5"/><polygon points="40,47 30,62 50,62" fill="#94a3b8"/><circle cx="340" cy="54" r="7" fill="none" stroke="#94a3b8" stroke-width="2"/><rect x="40" y="18" width="300" height="18" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.2"/><text x="168" y="31" fill="#fbbf24" font-size="11" font-family="monospace">w (kN/m)</text><line x1="40" y1="95" x2="340" y2="95" stroke="#475569" stroke-dasharray="4 3"/><polygon points="40,95 40,74 190,95 340,116 340,95" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/><text x="12" y="99" fill="#7dd3fc" font-size="11" font-family="monospace">V</text><line x1="40" y1="150" x2="340" y2="150" stroke="#475569" stroke-dasharray="4 3"/><path d="M40 150 Q190 105 340 150" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2"/><text x="12" y="152" fill="#6ee7b7" font-size="11" font-family="monospace">M</text><text x="155" y="144" fill="#a7f3d0" font-size="11" font-family="monospace">M_max = wL²/8</text></svg>`,
      pieDiagrama: 'Relación entre carga uniforme w, cortante lineal V(x) y momento parabólico M(x).',
      teoria: {
        enPalabrasSimples:
          'Cuando una trabe sostiene una losa, cada sección desarrolla dos fuerzas internas: el cortante V (que intenta rebanarla como tijeras) y el momento flexionante M (que intenta doblarla). Trazar V(x) y M(x) nos indica dónde colocar más varillas longitudinales y dónde apretar los estribos.',
        formulas: [
          {
            nombre: 'Relaciones diferenciales y método de áreas',
            expresion: 'dV / dx = −w(x)   |   dM / dx = V(x)   |   ΔM = ∫ V dx',
            variables: 'w(x): carga distribuida hacia abajo (kN/m); V(x): cortante (kN); M(x): momento (kN·m).',
            equivalenciaIngles: '1 kip/ft = 14.594 kN/m · 1 kip·ft = 1.356 kN·m.'
          },
          {
            nombre: 'Casos canónicos en viga simplemente apoyada',
            expresion: 'Uniforme w: M_max = wL² / 8   |   Puntual al centro P: M_max = PL / 4',
            variables: 'L: claro entre apoyos (m). En voladizo con carga uniforme: |M_max| = wL² / 2.',
            equivalenciaIngles: 'Donde V(x) cruza por cero ocurre un extremo local de M(x).'
          }
        ],
        trampaExamen:
          'Confundir el signo de un par concentrado (horario salta hacia ARRIBA en M(x) con convención Beer/Hibbeler) o asumir que M_max siempre está en L/2 aunque la carga sea asimétrica.',
        aplicacionLab:
          'En diseño de trabes de concreto reforzado, el diagrama de M define el acero longitudinal y los bastones, mientras V define el espaciamiento de estribos.'
      },
      ejemploResuelto: {
        titulo: 'Viga simplemente apoyada con carga puntual excéntrica',
        enunciado: 'Una viga de claro L = 5.0 m tiene una carga puntual P = 25 kN aplicada a a = 2.0 m del apoyo izquierdo A (y b = 3.0 m de B). Calcula las reacciones y el momento máximo.',
        datos: ['L = 5.0 m', 'P = 25 kN en x = 2.0 m', 'a = 2.0 m, b = 3.0 m'],
        pasos: [
          'Equilibrio de momentos en A: R_B(5) − 25(2) = 0 → R_B = 10 kN.',
          'Equilibrio vertical: R_A = 25 − 10 = 15 kN.',
          'El cortante vale +15 kN de x = 0 a 2 m y cae a −10 kN en x = 2 m (cruce por cero).',
          'Área del cortante hasta x = 2 m: M_max = 15 kN × 2.0 m = 30 kN·m (coincide con P·a·b/L).'
        ],
        resultadoFinal: 'R_A = 15 kN, R_B = 10 kN   |   M_max = 30.0 kN·m'
      },
      ejercicios: [
        {
          id: 'sol-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Viga simplemente apoyada con carga combinada',
          enunciado: 'Una trabe simplemente apoyada de 6.0 m soporta w = 12 kN/m uniforme y una carga puntual P = 20 kN al centro del claro.',
          datos: ['L = 6.0 m', 'w = 12 kN/m', 'P = 20 kN en x = 3.0 m'],
          pregunta: 'Calcula el momento flexionante máximo M_max en kN·m.',
          unidad: 'kN·m',
          respuestaCorrecta: 84,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Por simetría: M_max = wL²/8 + PL/4.' },
            { nivel: 2, titulo: 'Reacciones', texto: 'R_A = R_B = (12×6 + 20)/2 = 46 kN.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'M_max = (12×36)/8 + (20×6)/4 = 54 + 30.' }
          ],
          solucion: ['R_A = 46 kN.', 'M(3) = 46(3) − 12(3)(1.5) = 138 − 54 = 84 kN·m.']
        },
        {
          id: 'sol-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Voladizo con carga triangular',
          enunciado: 'Viga en voladizo de 4.0 m empotrada en A con carga triangular desde 0 en el extremo libre B hasta w₀ = 15 kN/m en el empotramiento A.',
          datos: ['L = 4.0 m', 'w₀ = 15 kN/m en A', 'w = 0 en B'],
          pregunta: 'Calcula la magnitud del momento en el empotramiento |M_A| en kN·m.',
          unidad: 'kN·m',
          respuestaCorrecta: 40,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.4,
          pistas: [
            { nivel: 1, titulo: 'Resultante', texto: 'R = (1/2) · w₀ · L = 30 kN.' },
            { nivel: 2, titulo: 'Centroide', texto: 'El centroide del triángulo está a L/3 desde A.' },
            { nivel: 3, titulo: 'Planteamiento', texto: '|M_A| = 30 × (4/3).' }
          ],
          solucion: ['R = 0.5 × 15 × 4 = 30 kN aplicada a 4/3 m de A.', '|M_A| = 30 × (4/3) = 40 kN·m.']
        },
        {
          id: 'sol-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Relación entre w(x), V(x) y M(x)',
          enunciado: 'En un tramo sin pares concentrados con cargas verticales hacia abajo:',
          datos: ['dV/dx = −w(x)', 'dM/dx = V(x)'],
          pregunta: '¿Qué conclusión es siempre verdadera?',
          opciones: [
            { id: 'a', texto: 'Donde V(x) = 0, M(x) también vale cero.' },
            { id: 'b', texto: 'Donde V(x) cruza de positivo a negativo, M(x) alcanza un máximo local con pendiente cero.' },
            { id: 'c', texto: 'Una carga uniforme produce M lineal.' },
            { id: 'd', texto: 'Si V(x) es constante positivo, M(x) es constante.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Derivada', texto: 'V es la pendiente de M.' },
            { nivel: 2, titulo: 'Máximo local', texto: 'Cruce de + a − en la derivada indica un máximo.' },
            { nivel: 3, titulo: 'Grados', texto: 'w constante → V lineal → M parabólico.' }
          ],
          solucion: ['Como dM/dx = V, un cruce de V de positivo a negativo indica pendiente nula y máximo local de M. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t3-q1', pregunta: 'Con carga distribuida uniforme w hacia abajo, las gráficas de V y M son:', opciones: ['V constante y M lineal.', 'V lineal y M parabólico.', 'V parabólico y M cúbico.', 'Ambas constantes.'], correcta: 1, explicacion: 'Integrar w constante da V lineal; integrar V da M parabólico.' },
        { id: 'sol-t3-q2', pregunta: '¿Qué produce un salto vertical discontinuo en el diagrama M(x)?', opciones: ['Carga puntual P.', 'Momento (par) concentrado M₀.', 'Inicio de carga triangular.', 'Cambio de apoyo.'], correcta: 1, explicacion: 'Un par concentrado salta M(x); una carga puntual salta V(x).' },
        { id: 'sol-t3-q3', pregunta: 'En un extremo libre de voladizo sin cargas puntuales ni pares en la punta:', opciones: ['V y M son máximos.', 'V = 0 y M = 0.', 'V = 0 y M máximo.', 'V máximo y M = 0.'], correcta: 1, explicacion: 'No existen fuerzas ni momentos internos en un extremo libre descargado.' },
        { id: 'sol-t3-q4', pregunta: 'Un punto de inflexión en la elástica corresponde a:', opciones: ['M máximo.', 'V = 0.', 'M = 0.', 'V máximo.'], correcta: 2, explicacion: 'La curvatura M/(EI) cambia de signo cuando M cruza por cero.' }
      ]
    },

    /* ===================== CAPÍTULO 4 ===================== */
    {
      id: 'sol-t4',
      numero: 4,
      titulo: 'Esfuerzos por flexión y cortante en vigas',
      resumen: 'Fórmula de Navier, módulo de sección S, fórmula de Jourawski y perfiles rectangulares e IPR.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Distribución de esfuerzos por flexión y cortante en viga"><path d="M40 24 H108 V40 H82 V116 H108 V132 H40 V116 H66 V40 H40 Z" fill="#172554" stroke="#38bdf8" stroke-width="2"/><line x1="24" y1="78" x2="364" y2="78" stroke="#94a3b8" stroke-dasharray="4 3"/><text x="114" y="73" fill="#94a3b8" font-size="10" font-family="monospace">E.N.</text><polygon points="200,24 156,24 200,78 244,132 200,132" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.8"/><text x="150" y="18" fill="#fbbf24" font-size="11" font-family="monospace">σ_comp</text><text x="206" y="146" fill="#fbbf24" font-size="11" font-family="monospace">σ_tens = Mc/I</text><path d="M292 24 Q356 78 292 132 Z" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="1.8"/><text x="292" y="18" fill="#6ee7b7" font-size="11" font-family="monospace">τ = VQ/(It)</text><text x="328" y="82" fill="#a7f3d0" font-size="10" font-family="monospace">τ_max</text></svg>`,
      pieDiagrama: 'En flexión positiva σ es máximo en patines y cero en E.N.; τ es máximo en E.N. (alma).',
      teoria: {
        enPalabrasSimples:
          'Al doblarse una viga hacia abajo (momento positivo), las fibras superiores se comprimen y las inferiores se tensan; en el eje neutro σ = 0. En contraste, el esfuerzo cortante horizontal que intenta deslizar capas entre sí es cero en los bordes superior/inferior y máximo justo en el eje neutro.',
        formulas: [
          {
            nombre: 'Fórmula de la flexión (Navier)',
            expresion: 'σ = −(M · y) / I   |   σ_max = (M · c) / I = M / S',
            variables: 'M: momento (N·mm); y: distancia al eje neutro (mm); I: inercia centroidal (mm⁴); S = I/c: módulo de sección (mm³).',
            equivalenciaIngles: 'Perfiles AISC: S_x en in³ y M en kip·in → σ en ksi (1 in³ = 16,387 mm³).'
          },
          {
            nombre: 'Esfuerzo cortante transversal (Jourawski)',
            expresion: 'τ = (V · Q) / (I · t)   |   Rectángulo: τ_max = 1.5 · (V / A)',
            variables: 'V: cortante (N); Q = A\'·ȳ\': primer momento de área parcial (mm³); t: ancho en el corte (mm).',
            equivalenciaIngles: 'En perfiles I, aproximación de obra: τ_alma ≈ V / (d · t_w).'
          }
        ],
        trampaExamen:
          'Usar el área total en Q en vez del área PARCIAL arriba/abajo del corte, o olvidar el teorema de Steiner (I = Σ[I_c + A·d²]) en secciones T o I asimétricas.',
        aplicacionLab:
          'En ensayos de flexión en vigas de concreto o madera (módulo de ruptura), la grieta siempre inicia en la fibra extrema de tensión.'
      },
      ejemploResuelto: {
        titulo: 'Viga de madera rectangular a flexión y cortante',
        enunciado: 'Una viga de madera de b = 150 mm y h = 300 mm resiste M = 27 kN·m y V = 60 kN. Calcula σ_max y τ_max.',
        datos: ['b = 150 mm, h = 300 mm', 'M = 27 × 10⁶ N·mm', 'V = 60,000 N'],
        pasos: [
          'Módulo de sección rectangular: S = bh² / 6 = (150 × 300²) / 6 = 2.25 × 10⁶ mm³.',
          'Esfuerzo máximo de flexión: σ_max = M / S = (27 × 10⁶) / (2.25 × 10⁶) = 12.0 MPa.',
          'Área transversal: A = 150 × 300 = 45,000 mm².',
          'Cortante máximo en el eje neutro: τ_max = 1.5 · (V / A) = 1.5 × (60,000 / 45,000) = 2.00 MPa.'
        ],
        resultadoFinal: 'σ_max = 12.0 MPa   |   τ_max = 2.00 MPa'
      },
      ejercicios: [
        {
          id: 'sol-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo máximo de flexión en viga rectangular',
          enunciado: 'Una viga rectangular de b = 200 mm y h = 400 mm resiste M = 64 kN·m.',
          datos: ['b = 200 mm', 'h = 400 mm', 'M = 64 kN·m'],
          pregunta: 'Calcula σ_max por flexión en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 12.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.1,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Para rectángulo: σ_max = 6M / (bh²).' },
            { nivel: 2, titulo: 'Unidades', texto: 'M = 64,000,000 N·mm.' },
            { nivel: 3, titulo: 'Planteamiento', texto: '(6 × 64,000,000) / (200 × 160,000).' }
          ],
          solucion: ['S = bh²/6 = 5.333×10⁶ mm³.', 'σ_max = 64×10⁶ / 5.333×10⁶ = 12.0 MPa.']
        },
        {
          id: 'sol-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Esfuerzo cortante máximo en eje neutro',
          enunciado: 'En la misma viga de 200 mm × 400 mm actúa V = 120 kN junto al apoyo.',
          datos: ['b = 200 mm', 'h = 400 mm', 'V = 120 kN'],
          pregunta: 'Calcula τ_max en el eje neutro en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 2.25,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'τ_max = 1.5 · (V / A).' },
            { nivel: 2, titulo: 'Unidades', texto: 'V = 120,000 N, A = 80,000 mm².' },
            { nivel: 3, titulo: 'Planteamiento', texto: '1.5 × (120,000 / 80,000).' }
          ],
          solucion: ['τ_prom = 120,000 / 80,000 = 1.50 MPa.', 'τ_max = 1.5 × 1.50 = 2.25 MPa.']
        },
        {
          id: 'sol-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Función mecánica de patines y alma en perfil I',
          enunciado: 'Al diseñar una viga metálica IPR sometida a flexión y cortante:',
          datos: ['Patines alejados del E.N.', 'Alma delgada vertical'],
          pregunta: '¿Cómo se reparten los esfuerzos en una viga perfil I?',
          opciones: [
            { id: 'a', texto: 'El alma resiste la flexión y los patines el cortante.' },
            { id: 'b', texto: 'Los patines aportan la mayor inercia para flexión y el alma absorbe casi todo el cortante.' },
            { id: 'c', texto: 'El cortante τ es máximo en el borde exterior de los patines.' },
            { id: 'd', texto: 'Acostar el perfil en H da la misma inercia I.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Flexión', texto: 'Material lejos del E.N. maximiza I y S.' },
            { nivel: 2, titulo: 'Cortante', texto: 'El ancho t cae bruscamente en el alma, elevando τ.' },
            { nivel: 3, titulo: 'Bordes libres', texto: 'En las caras extremas siempre τ = 0.' }
          ],
          solucion: ['Patines resisten el par de flexión y el alma delgada soporta ~90% del cortante. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t4-q1', pregunta: 'Duplicar el peralte h de una viga rectangular multiplica I por:', opciones: ['2', '4', '8', '16'], correcta: 2, explicacion: 'I = bh³/12 → 2³ = 8.' },
        { id: 'sol-t4-q2', pregunta: 'En el eje neutro de una viga simétrica con M y V:', opciones: ['σ máximo y τ = 0.', 'σ = 0 y τ máximo.', 'Ambos cero.', 'Ambos máximos.'], correcta: 1, explicacion: 'En y = 0 se anula σ y Q alcanza su valor máximo.' },
        { id: 'sol-t4-q3', pregunta: 'El eje neutro en flexión elástica pura pasa por:', opciones: ['h/2 siempre.', 'El centroide de la sección.', 'La fibra superior.', 'El punto de carga.'], correcta: 1, explicacion: 'Por equilibrio axial ∫σ dA = 0 → ∫y dA = 0.' },
        { id: 'sol-t4-q4', pregunta: 'En sección rectangular maciza, τ_max equivale a:', opciones: ['V/A', '1.33(V/A)', '1.50(V/A)', '2.00(V/A)'], correcta: 2, explicacion: 'τ_max = 3V/(2A) = 1.5(V/A).' }
      ]
    },

    /* ===================== CAPÍTULO 5 ===================== */
    {
      id: 'sol-t5',
      numero: 5,
      titulo: 'Transformación de esfuerzos y Círculo de Mohr',
      resumen: 'Esfuerzos en planos inclinados, esfuerzos principales, cortante máximo y construcción de Mohr.',
      svg: `<svg viewBox="0 0 380 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Círculo de Mohr para esfuerzo plano"><line x1="30" y1="90" x2="355" y2="90" stroke="#64748b" stroke-width="1.5"/><line x1="120" y1="16" x2="120" y2="154" stroke="#64748b" stroke-width="1.5"/><circle cx="210" cy="90" r="54" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="2.2"/><circle cx="210" cy="90" r="3.5" fill="#fbbf24"/><line x1="210" y1="90" x2="248" y2="52" stroke="#f59e0b" stroke-width="2"/><circle cx="248" cy="52" r="4" fill="#f59e0b"/><circle cx="264" cy="90" r="4" fill="#10b981"/><circle cx="156" cy="90" r="4" fill="#10b981"/><text x="342" y="84" fill="#cbd5e1" font-size="11" font-family="monospace">σ</text><text x="126" y="25" fill="#cbd5e1" font-size="11" font-family="monospace">τ</text><text x="270" y="84" fill="#6ee7b7" font-size="11" font-family="monospace">σ₁</text><text x="134" y="84" fill="#6ee7b7" font-size="11" font-family="monospace">σ₂</text><text x="200" y="30" fill="#bae6fd" font-size="11" font-family="monospace">τ_max = R</text><text x="224" y="70" fill="#fbbf24" font-size="10" font-family="monospace">2θ_p</text></svg>`,
      pieDiagrama: 'Círculo de Mohr: centro σ_prom, radio R = τ_max y extremos σ₁, σ₂ con τ = 0.',
      teoria: {
        enPalabrasSimples:
          'Un mismo punto dentro de una estructura experimenta distintos esfuerzos según el ángulo de corte. El Círculo de Mohr reúne todos los pares (σ, τ) posibles al girar el plano: sus extremos horizontales dan los esfuerzos principales (τ = 0) y su radio da el esfuerzo cortante máximo en el plano.',
        formulas: [
          {
            nombre: 'Centro, radio y esfuerzos principales',
            expresion: 'σ_prom = (σ_x + σ_y)/2   |   R = √[ ((σ_x − σ_y)/2)² + τ_xy² ]   |   σ₁,₂ = σ_prom ± R',
            variables: 'σ_x, σ_y: normales (+ tensión, − compresión); τ_xy: cortante en plano x-y; τ_max = R.',
            equivalenciaIngles: 'Ángulo de planos principales: tan(2θ_p) = 2τ_xy / (σ_x − σ_y). Un giro θ real equivale a 2θ en el círculo.'
          }
        ],
        trampaExamen:
          'Olvidar el signo negativo en compresión o no dividir entre 2 el ángulo 2θ_p obtenido en el Círculo de Mohr.',
        aplicacionLab:
          'Indispensable para interpretar rosetas de galgas extensométricas (strain gauges) y criterios de falla en metales, concreto y suelos.'
      },
      ejemploResuelto: {
        titulo: 'Esfuerzos principales en alma de trabe',
        enunciado: 'Un punto tiene σ_x = 60 MPa, σ_y = 0 y τ_xy = 40 MPa. Determina σ₁, σ₂ y τ_max.',
        datos: ['σ_x = +60 MPa', 'σ_y = 0 MPa', 'τ_xy = 40 MPa'],
        pasos: [
          'Centro del círculo: σ_prom = (60 + 0) / 2 = 30 MPa.',
          'Semidiferencia: (60 − 0) / 2 = 30 MPa.',
          'Radio de Mohr: R = √(30² + 40²) = √2500 = 50.0 MPa = τ_max.',
          'Esfuerzos principales: σ₁ = 30 + 50 = +80 MPa y σ₂ = 30 − 50 = −20 MPa.'
        ],
        resultadoFinal: 'σ₁ = +80 MPa, σ₂ = −20 MPa   |   τ_max = 50 MPa'
      },
      ejercicios: [
        {
          id: 'sol-t5-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo principal máximo con Círculo de Mohr',
          enunciado: 'Un punto en esfuerzo plano presenta σ_x = +80 MPa, σ_y = −20 MPa y τ_xy = 40 MPa.',
          datos: ['σ_x = +80 MPa', 'σ_y = −20 MPa', 'τ_xy = 40 MPa'],
          pregunta: 'Calcula el esfuerzo principal máximo σ₁ en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 94.03,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.25,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'σ₁ = σ_prom + R.' },
            { nivel: 2, titulo: 'Signos', texto: 'σ_x − σ_y = 80 − (−20) = 100 MPa.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'σ_prom = 30, R = √(50² + 40²) = 64.03 → 30 + 64.03.' }
          ],
          solucion: ['σ_prom = (80 − 20)/2 = 30 MPa.', 'R = √(50² + 40²) = 64.03 MPa.', 'σ₁ = 30 + 64.03 = 94.03 MPa.']
        },
        {
          id: 'sol-t5-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Esfuerzo cortante máximo en el plano',
          enunciado: 'Para σ_x = +80 MPa, σ_y = −20 MPa y τ_xy = 40 MPa:',
          datos: ['σ_x = +80 MPa', 'σ_y = −20 MPa', 'τ_xy = 40 MPa'],
          pregunta: 'Calcula τ_max en el plano en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 64.03,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'τ_max es igual al radio R.' },
            { nivel: 2, titulo: 'Semidiferencia', texto: '(80 − (−20))/2 = 50 MPa.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'R = √(50² + 40²) = √4100.' }
          ],
          solucion: ['τ_max = R = √(50² + 40²) = 64.03 MPa.']
        },
        {
          id: 'sol-t5-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Geometría angular del Círculo de Mohr',
          enunciado: 'Respecto a los planos principales y los planos de cortante máximo:',
          datos: ['Planos principales: τ = 0', 'Cortante máximo: τ = ±R'],
          pregunta: '¿Qué relación se cumple siempre en el elemento físico?',
          opciones: [
            { id: 'a', texto: 'Están girados 90° entre sí en el elemento real.' },
            { id: 'b', texto: 'Están girados 45° entre sí y en los de cortante máximo actúa σ = σ_prom.' },
            { id: 'c', texto: 'En los de cortante máximo siempre σ = 0.' },
            { id: 'd', texto: 'σ₁ siempre es igual a σ_x.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Ángulo en Mohr', texto: 'Eje horizontal y vértice superior forman 90° en el círculo.' },
            { nivel: 2, titulo: 'Regla 2θ ↔ θ', texto: '90° en el círculo son 45° en el elemento físico.' },
            { nivel: 3, titulo: 'Abscisa del pico', texto: 'El punto más alto está sobre el centro σ_prom.' }
          ],
          solucion: ['Separación de 90° en Mohr = 45° físicos, con esfuerzo normal σ = σ_prom. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t5-q1', pregunta: 'En los planos principales, el cortante vale:', opciones: ['R', 'τ_xy', 'Cero', 'σ_prom'], correcta: 2, explicacion: 'Los planos principales cruzan el eje σ donde τ = 0.' },
        { id: 'sol-t5-q2', pregunta: '¿Qué magnitud es invariante al rotar los ejes?', opciones: ['σ_x − σ_y', 'σ_x + σ_y', 'τ_xy', 'σ_x·τ_xy'], correcta: 1, explicacion: 'σ_x + σ_y = σ₁ + σ₂ = 2σ_prom es constante.' },
        { id: 'sol-t5-q3', pregunta: 'En cortante puro (σ_x = σ_y = 0, τ_xy = 50 MPa), σ₁ y σ₂ valen:', opciones: ['50 y 50', '+50 y −50 MPa', '100 y 0', '0 y 0'], correcta: 1, explicacion: 'Centro = 0 y R = 50 → ±50 MPa a 45°.' },
        { id: 'sol-t5-q4', pregunta: 'Un giro de 30° en el elemento físico equivale en Mohr a:', opciones: ['15°', '30°', '60°', '90°'], correcta: 2, explicacion: '2θ = 2(30°) = 60°.' }
      ]
    },

    /* ===================== CAPÍTULO 6 ===================== */
    {
      id: 'sol-t6',
      numero: 6,
      titulo: 'Pandeo en columnas (carga crítica de Euler)',
      resumen: 'Inestabilidad elástica de columnas esbeltas, longitud efectiva KL y relación de esbeltez.',
      svg: `<svg viewBox="0 0 380 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pandeo elástico de columnas según condiciones de apoyo"><line x1="85" y1="28" x2="85" y2="140" stroke="#475569" stroke-dasharray="4 3"/><path d="M85 28 Q112 84 85 140" fill="none" stroke="#38bdf8" stroke-width="3"/><circle cx="85" cy="28" r="4" fill="#fbbf24"/><circle cx="85" cy="140" r="4" fill="#fbbf24"/><line x1="85" y1="4" x2="85" y2="20" stroke="#f59e0b" stroke-width="2.5"/><polygon points="85,24 80,15 90,15" fill="#f59e0b"/><text x="58" y="156" fill="#bae6fd" font-size="11" font-family="monospace">K=1.0</text><line x1="200" y1="28" x2="200" y2="140" stroke="#475569" stroke-dasharray="4 3"/><path d="M200 140 Q202 82 232 28" fill="none" stroke="#f59e0b" stroke-width="3"/><rect x="184" y="140" width="32" height="8" fill="#64748b"/><text x="176" y="158" fill="#fcd34d" font-size="11" font-family="monospace">K=2.0</text><line x1="305" y1="28" x2="305" y2="140" stroke="#475569" stroke-dasharray="4 3"/><path d="M305 28 C305 56 325 62 325 84 C325 106 305 112 305 140" fill="none" stroke="#10b981" stroke-width="3"/><rect x="289" y="20" width="32" height="8" fill="#64748b"/><rect x="289" y="140" width="32" height="8" fill="#64748b"/><text x="282" y="158" fill="#6ee7b7" font-size="11" font-family="monospace">K=0.5</text></svg>`,
      pieDiagrama: 'Modos de pandeo de Euler según apoyos: biarticulada (K=1), voladizo (K=2), biempotrada (K=0.5).',
      teoria: {
        enPalabrasSimples:
          'Al comprimir una regla delgada por sus puntas, no se aplasta: se dobla bruscamente hacia un costado. Ese colapso por falta de estabilidad lateral se llama pandeo y depende de la rigidez flexional (E·I_min) y de la longitud efectiva KL, NO de la resistencia a la fluencia Fy.',
        formulas: [
          {
            nombre: 'Carga crítica y esfuerzo crítico de Euler',
            expresion: 'P_cr = (π² · E · I_min) / (K · L)²   |   σ_cr = (π² · E) / (KL / r)²',
            variables: 'I_min: inercia del eje débil (m⁴); K: factor de longitud efectiva (1.0 art-art, 2.0 emp-libre, 0.7 emp-art, 0.5 emp-emp); r = √(I_min/A).',
            equivalenciaIngles: 'Válida mientras σ_cr ≤ σ_p (límite proporcional).'
          }
        ],
        trampaExamen:
          'Tomar I_max en lugar de I_min, o creer que usar acero de mayor Fy incrementa P_cr en pandeo elástico.',
        aplicacionLab:
          'Crítico en puntales metálicos de cimbra y columnas esbeltas: arriostrar a media altura divide L entre 2 y cuadruplica P_cr.'
      },
      ejemploResuelto: {
        titulo: 'Puntal tubular biarticulado de cimbra',
        enunciado: 'Un puntal metálico biarticulado (K = 1.0) de L = 3.0 m, E = 200 GPa e I_min = 1.2×10⁶ mm⁴ trabaja a compresión. Calcula P_cr en kN.',
        datos: ['L = 3.0 m, K = 1.0', 'E = 200×10⁹ N/m²', 'I_min = 1.2×10⁻⁶ m⁴'],
        pasos: [
          'Convertimos I_min = 1.2×10⁶ mm⁴ = 1.2×10⁻⁶ m⁴.',
          'Aplicamos Euler: P_cr = [π² × (200×10⁹) × (1.2×10⁻⁶)] / 3.0².',
          'P_cr = (9.8696 × 240,000) / 9 = 263,189 N = 263.2 kN.'
        ],
        resultadoFinal: 'P_cr = 263.2 kN'
      },
      ejercicios: [
        {
          id: 'sol-t6-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Columna biarticulada de acero',
          enunciado: 'Columna de acero articulada-articulada (K = 1.0), L = 4.0 m, E = 200 GPa, I_min = 4.2×10⁶ mm⁴.',
          datos: ['L = 4.0 m, K = 1.0', 'E = 200 GPa', 'I_min = 4.2×10⁶ mm⁴'],
          pregunta: 'Calcula la carga crítica de Euler P_cr en kN.',
          unidad: 'kN',
          respuestaCorrecta: 518.15,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 2.0,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'P_cr = π²·E·I_min / (KL)².' },
            { nivel: 2, titulo: 'Unidades', texto: 'I_min = 4.2×10⁻⁶ m⁴, E = 200×10⁹ Pa.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'π² × 840,000 / 16 N → divide entre 1000.' }
          ],
          solucion: ['P_cr = [π²(200×10⁹)(4.2×10⁻⁶)] / 16 = 518,154 N = 518.15 kN.']
        },
        {
          id: 'sol-t6-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Poste empotrado-libre de aluminio',
          enunciado: 'Poste cuadrado de aluminio 60×60 mm, L = 2.50 m, E = 70 GPa, empotrado abajo y libre arriba (K = 2.0).',
          datos: ['b = h = 60 mm', 'L = 2.50 m, K = 2.0', 'E = 70 GPa'],
          pregunta: 'Calcula P_cr en kN.',
          unidad: 'kN',
          respuestaCorrecta: 29.85,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.3,
          pistas: [
            { nivel: 1, titulo: 'Inercia', texto: 'I = 60⁴/12 = 1.08×10⁶ mm⁴ = 1.08×10⁻⁶ m⁴.' },
            { nivel: 2, titulo: 'Longitud efectiva', texto: 'KL = 2.0 × 2.50 = 5.0 m.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'π²(70×10⁹)(1.08×10⁻⁶) / 25 N.' }
          ],
          solucion: ['I = 1.08×10⁻⁶ m⁴, KL = 5.0 m.', 'P_cr = 29,846 N = 29.85 kN.']
        },
        {
          id: 'sol-t6-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Cambio de grado de acero ante pandeo elástico',
          enunciado: 'Una columna larga de acero A36 (Fy = 250 MPa) falla por pandeo elástico; se propone cambiarla al mismo perfil pero en acero grado 50 (Fy = 345 MPa).',
          datos: ['Ambos aceros: E = 200 GPa', 'Mismo perfil, L y K'],
          pregunta: '¿Qué sucede con P_cr?',
          opciones: [
            { id: 'a', texto: 'Aumenta 38% proporcional a Fy.' },
            { id: 'b', texto: 'No cambia porque E es idéntico; conviene aumentar I_min o arriostrar a media altura.' },
            { id: 'c', texto: 'Disminuye al subir Fy.' },
            { id: 'd', texto: 'Se duplica.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Variables de Euler', texto: 'Fy no aparece en la fórmula de Euler.' },
            { nivel: 2, titulo: 'Módulo E', texto: 'Todos los aceros estructurales tienen E ≈ 200 GPa.' },
            { nivel: 3, titulo: 'Solución real', texto: 'Aumentar I_min o reducir KL sí incrementa P_cr.' }
          ],
          solucion: ['Como E, I y KL no cambian, P_cr permanece idéntica. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t6-q1', pregunta: 'Arriostrar a media altura una columna biarticulada (L → L/2) multiplica P_cr por:', opciones: ['2', '4', '0.5', '1'], correcta: 1, explicacion: '(L/2)² = L²/4 en el denominador → ×4.' },
        { id: 'sol-t6-q2', pregunta: 'K = 0.5 corresponde a columna:', opciones: ['Art-art', 'Emp-libre', 'Emp-art', 'Emp-emp'], correcta: 3, explicacion: 'Biempotrada tiene puntos de inflexión a L/4 de cada extremo.' },
        { id: 'sol-t6-q3', pregunta: 'Una columna rectangular sin arriostramientos pandea alrededor del eje de:', opciones: ['Mayor I', 'Menor I (eje débil)', '45°', 'Cualquier eje'], correcta: 1, explicacion: 'Siempre cede primero el eje de menor rigidez I_min.' },
        { id: 'sol-t6-q4', pregunta: 'Euler deja de aplicar cuando:', opciones: ['σ_cr supera el límite proporcional/fluencia.', 'L es grande.', 'Es acero.', 'K = 1.'], correcta: 0, explicacion: 'En columnas cortas el material fluye antes de pandear elásticamente.' }
      ]
    },

    /* ===================== CAPÍTULO 7 (EXTRA 1) ===================== */
    {
      id: 'sol-t7',
      numero: 7,
      titulo: 'Concentración de esfuerzos',
      resumen: 'Elevación local de esfuerzos en barrenos, filetes y entallas mediante el factor geométrico Kt.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Placa a tensión con barreno central y pico de esfuerzo"><rect x="65" y="32" width="250" height="90" rx="4" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/><circle cx="190" cy="77" r="22" fill="#0b1120" stroke="#f59e0b" stroke-width="2.2"/><path d="M85 45 H145 Q172 45 190 42 Q208 45 235 45 H295" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4 3"/><path d="M85 109 H145 Q172 109 190 112 Q208 109 235 109 H295" fill="none" stroke="#38bdf8" stroke-width="1.3" stroke-dasharray="4 3"/><line x1="18" y1="77" x2="58" y2="77" stroke="#f59e0b" stroke-width="3"/><polygon points="14,77 25,71 25,83" fill="#f59e0b"/><line x1="322" y1="77" x2="362" y2="77" stroke="#f59e0b" stroke-width="3"/><polygon points="366,77 355,71 355,83" fill="#f59e0b"/><text x="150" y="22" fill="#fbbf24" font-size="11" font-family="monospace">σ_max = Kt · σ_nom</text><text x="158" y="142" fill="#cbd5e1" font-size="11" font-family="monospace">A_net = (w − d)·t</text></svg>`,
      pieDiagrama: 'Flujo de esfuerzos rodeando un barreno: el esfuerzo local se dispara en los bordes del agujero.',
      teoria: {
        enPalabrasSimples:
          'Imagina el tráfico de una autopista de 4 carriles que de golpe encuentra una obra bloqueando 2 carriles al centro: los autos se amontonan justo en los bordes del obstáculo. Igual pasa con las líneas de fuerza en una placa con barreno o esquina afilada: el esfuerzo local puede ser 2 a 3 veces mayor que el esfuerzo promedio en la sección neta.',
        formulas: [
          {
            nombre: 'Esfuerzo máximo con factor de concentración Kt',
            expresion: 'σ_max = K_t · σ_nom   |   σ_nom = P / A_net   |   A_net = (w − d) · t',
            variables: 'K_t: factor geométrico de concentración de esfuerzos (de gráficas experimentales según d/w o r/d); A_net: área mínima neta descontando el barreno (mm²).',
            equivalenciaIngles: 'Para un barreno muy pequeño en placa infinita (d/w → 0), el valor teórico clásico de Kirsch es K_t = 3.0.'
          }
        ],
        trampaExamen:
          'Calcular σ_nom usando el área BRUTA (w·t) en lugar del área NETA ((w − d)·t) —las gráficas de Beer/Hibbeler siempre definen σ_nom sobre la sección mínima reducida.',
        aplicacionLab:
          'En conexiones metálicas atornilladas y placas de puentes se suavizan las esquinas con radios de filete amplios para reducir Kt y prevenir grietas por fatiga.'
      },
      ejemploResuelto: {
        titulo: 'Placa metálica perforada para conexión atornillada',
        enunciado: 'Una placa de acero de ancho w = 100 mm y espesor t = 10 mm tiene un barreno central de diámetro d = 20 mm. Soporta P = 60 kN y la gráfica arroja Kt = 2.50. Calcula σ_max.',
        datos: ['w = 100 mm, t = 10 mm, d = 20 mm', 'P = 60 kN = 60,000 N', 'Kt = 2.50 (para d/w = 0.20)'],
        pasos: [
          'Calculamos el área neta en la sección del barreno: A_net = (100 − 20) × 10 = 800 mm².',
          'Determinamos el esfuerzo nominal promedio: σ_nom = 60,000 / 800 = 75.0 MPa.',
          'Multiplicamos por el factor geométrico: σ_max = 2.50 × 75.0 = 187.5 MPa.'
        ],
        resultadoFinal: 'σ_nom = 75.0 MPa   |   σ_max = 187.5 MPa'
      },
      ejercicios: [
        {
          id: 'sol-t7-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Pico de esfuerzo en placa con barreno',
          enunciado: 'Una placa plana de w = 80 mm y t = 12 mm presenta un barreno central de d = 16 mm (Kt = 2.52) bajo carga axial P = 50 kN.',
          datos: ['w = 80 mm, t = 12 mm', 'd = 16 mm', 'P = 50 kN', 'Kt = 2.52'],
          pregunta: 'Calcula el esfuerzo máximo σ_max en el borde del barreno en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 164.06,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'σ_max = Kt · (P / A_net) con A_net = (w − d) · t.' },
            { nivel: 2, titulo: 'Área neta', texto: 'A_net = (80 − 16) × 12 = 768 mm².' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'σ_nom = 50,000 / 768 = 65.10 MPa → multiplica por 2.52.' }
          ],
          solucion: ['A_net = (80 − 16) × 12 = 768 mm².', 'σ_nom = 50,000 / 768 = 65.104 MPa.', 'σ_max = 2.52 × 65.104 = 164.06 MPa.']
        },
        {
          id: 'sol-t7-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Carga admisible en barra con filete de transición',
          enunciado: 'Una placa escalonada (espesor t = 10 mm) reduce su ancho de 60 mm a 40 mm mediante un filete con Kt = 1.85. El esfuerzo permisible del material es 148 MPa.',
          datos: ['Ancho menor d = 40 mm, espesor t = 10 mm', 'Kt = 1.85', 'σ_perm = 148 MPa'],
          pregunta: 'Calcula la carga axial máxima permisible P_max en kN.',
          unidad: 'kN',
          respuestaCorrecta: 32.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            { nivel: 1, titulo: 'Despeje', texto: 'σ_nom,max = σ_perm / Kt y P_max = σ_nom,max · A_min.' },
            { nivel: 2, titulo: 'Área mínima', texto: 'A_min = 40 × 10 = 400 mm².' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'σ_nom,max = 148 / 1.85 = 80 MPa → P_max = 80 × 400 N.' }
          ],
          solucion: ['σ_nom,max = 148 / 1.85 = 80.0 MPa.', 'P_max = 80.0 × (40 × 10) = 32,000 N = 32.0 kN.']
        },
        {
          id: 'sol-t7-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Materiales dúctiles vs. frágiles ante concentración de esfuerzos',
          enunciado: 'Comparas una placa con barreno de acero dúctil (A36) frente a una de vidrio o hierro fundido frágil bajo carga estática gradual.',
          datos: ['Acero dúctil: gran fluencia plástica', 'Material frágil: fractura sin fluencia'],
          pregunta: '¿Qué comportamiento ocurre al acercarse a la falla estática?',
          opciones: [
            { id: 'a', texto: 'El factor Kt destruye igual a ambos materiales bajo carga estática.' },
            { id: 'b', texto: 'En el acero dúctil, la fluencia local redistribuye esfuerzos suavizando el pico; en el material frágil la grieta se propaga súbitamente al llegar σ_max a σ_u.' },
            { id: 'c', texto: 'Aumentar el radio de filete r aumenta el factor Kt.' },
            { id: 'd', texto: 'Kt solo depende de E y nunca de la geometría.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Redistribución plástica', texto: 'Cuando la fibra del borde fluye en acero dúctil, transfiere carga a las fibras vecinas.' },
            { nivel: 2, titulo: 'Fractura frágil', texto: 'Un material frágil no cede plásticamente: rompe apenas el pico local alcanza σ_u.' },
            { nivel: 3, titulo: 'Geometría', texto: 'Mayor radio de filete suaviza la transición y REDUCE Kt.' }
          ],
          solucion: ['En carga estática, la ductilidad redistribuye esfuerzos tras fluencia local, mientras que los frágiles (y los dúctiles bajo fatiga cíclica) son críticos ante Kt. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t7-q1', pregunta: 'Para reducir Kt en un cambio de sección de una pieza metálica conviene:', opciones: ['Hacer esquina viva a 90°.', 'Aumentar el radio de curvatura del filete r.', 'Hacer un agujero adicional.', 'Disminuir el espesor.'], correcta: 1, explicacion: 'Transiciones más suaves reducen drásticamente el factor Kt.' },
        { id: 'sol-t7-q2', pregunta: 'El esfuerzo nominal σ_nom en una placa con agujero se calcula con:', opciones: ['El área bruta w·t.', 'El área neta (w − d)·t.', 'El área del agujero.', 'El perímetro.'], correcta: 1, explicacion: 'Siempre se divide P entre el área neta resistente mínima.' },
        { id: 'sol-t7-q3', pregunta: '¿De qué depende principalmente el factor Kt en rango elástico?', opciones: ['Del peso específico.', 'Únicamente de la geometría de la discontinuidad y tipo de carga.', 'De la temperatura.', 'Del color del recubrimiento.'], correcta: 1, explicacion: 'Kt es un factor puramente geométrico en elasticidad lineal.' }
      ]
    },

    /* ===================== CAPÍTULO 8 (EXTRA 2) ===================== */
    {
      id: 'sol-t8',
      numero: 8,
      titulo: 'Esfuerzos térmicos y deformación por temperatura',
      resumen: 'Dilatación lineal libre, restricciones hiperestáticas y cálculo de esfuerzos por cambios de temperatura ΔT.',
      svg: `<svg viewBox="0 0 380 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barra restringida sometida a incremento de temperatura"><rect x="30" y="28" width="18" height="94" fill="#334155"/><rect x="332" y="28" width="18" height="94" fill="#334155"/><rect x="48" y="54" width="284" height="42" fill="#0f2942" stroke="#f59e0b" stroke-width="2.2"/><line x1="60" y1="75" x2="105" y2="75" stroke="#fb7185" stroke-width="2.5"/><polygon points="56,75 68,69 68,81" fill="#fb7185"/><line x1="320" y1="75" x2="275" y2="75" stroke="#fb7185" stroke-width="2.5"/><polygon points="324,75 312,69 312,81" fill="#fb7185"/><text x="150" y="79" fill="#fde68a" font-size="12" font-family="monospace">+ΔT  →  σ_T = −EαΔT</text><text x="135" y="132" fill="#94a3b8" font-size="11" font-family="monospace">δ_T + δ_P = 0 (empotrada)</text></svg>`,
      pieDiagrama: 'Al impedir la dilatación libre δ_T = αLΔT aparecen esfuerzos de compresión en la barra.',
      teoria: {
        enPalabrasSimples:
          'Los rieles de tren y los puentes de acero se estiran en días calurosos y se encogen en madrugadas frías. Si el elemento puede expandirse libremente, NO aparece ningún esfuerzo; pero si está atrapado entre dos muros rígidos que le impiden crecer, la barra empuja contra los muros desarrollando enormes esfuerzos de compresión.',
        formulas: [
          {
            nombre: 'Deformación térmica libre y esfuerzo totalmente restringido',
            expresion: 'δ_T = α · L · ΔT   |   σ_T = −E · α · ΔT  (si δ_total = 0)',
            variables: 'α: coeficiente de dilatación térmica (acero ≈ 12×10⁻⁶ /°C; concreto ≈ 10×10⁻⁶ /°C; aluminio ≈ 23×10⁻⁶ /°C); ΔT = T_f − T_0 (°C).',
            equivalenciaIngles: '1 /°C = 1.8 /°F · Si existe holgura inicial Δ₀ < δ_T, la compatibilidad es: α·L·ΔT − (σ·L)/E = Δ₀.'
          }
        ],
        trampaExamen:
          'Creer que el esfuerzo térmico de una barra totalmente empotrada depende de su longitud L o de su área A: en σ_T = −E·α·ΔT tanto L como A se cancelan (aunque la FUERZA P = σ·A sí depende de A).',
        aplicacionLab:
          'Por eso las losas de concreto, banquetas y tableros de puentes llevan juntas de dilatación con neopreno o juntas de corte cada pocos metros.'
      },
      ejemploResuelto: {
        titulo: 'Riel continuo de acero en un día caluroso',
        enunciado: 'Un riel de acero soldado continuamente (sin juntas, E = 200 GPa, α = 11.7×10⁻⁶ /°C) sufre un calentamiento ΔT = +35 °C. Calcula el esfuerzo térmico generado.',
        datos: ['E = 200,000 MPa', 'α = 11.7×10⁻⁶ °C⁻¹', 'ΔT = +35 °C'],
        pasos: [
          'Como el riel no puede dilatarse longitudinalmente, δ_T + δ_P = 0 → α·L·ΔT + (σ·L)/E = 0.',
          'Despejamos σ = −E · α · ΔT.',
          'Sustituimos: σ = −(200,000 MPa) × (11.7×10⁻⁶ /°C) × (35 °C) = −81.9 MPa (compresión).'
        ],
        resultadoFinal: 'σ = −81.9 MPa (compresión)'
      },
      ejercicios: [
        {
          id: 'sol-t8-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Barra de acero empotrada entre muros rígidos',
          enunciado: 'Una barra de acero (L = 3.0 m, E = 200 GPa, α = 12×10⁻⁶ /°C) empotrada entre dos muros rígidos experimenta un incremento de temperatura ΔT = +40 °C.',
          datos: ['E = 200 GPa', 'α = 12×10⁻⁶ /°C', 'ΔT = +40 °C'],
          pregunta: 'Calcula la magnitud del esfuerzo térmico de compresión |σ_T| en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 96.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: '|σ_T| = E · α · ΔT.' },
            { nivel: 2, titulo: 'Unidades', texto: 'Usa E = 200,000 MPa para resultado directo en MPa.' },
            { nivel: 3, titulo: 'Planteamiento', texto: '200,000 × 12×10⁻⁶ × 40.' }
          ],
          solucion: ['|σ_T| = 200,000 × (12×10⁻⁶) × 40 = 96.0 MPa.']
        },
        {
          id: 'sol-t8-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Barra de aluminio con holgura inicial',
          enunciado: 'Una barra de aluminio (L = 2.50 m, E = 70 GPa, α = 23×10⁻⁶ /°C) está fija en un extremo y separada Δ₀ = 1.20 mm de un muro rígido en el otro. La temperatura sube ΔT = +50 °C.',
          datos: ['L = 2,500 mm, Δ₀ = 1.20 mm', 'E = 70,000 MPa', 'α = 23×10⁻⁶ /°C', 'ΔT = +50 °C'],
          pregunta: 'Calcula la magnitud del esfuerzo de compresión generado en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 46.9,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.3,
          pistas: [
            { nivel: 1, titulo: 'Expansión libre', texto: 'δ_T = α·L·ΔT = 23×10⁻⁶ × 2,500 × 50 = 2.875 mm.' },
            { nivel: 2, titulo: 'Deformación impedida', texto: 'El muro bloquea δ_p = δ_T − Δ₀ = 2.875 − 1.20 = 1.675 mm.' },
            { nivel: 3, titulo: 'Esfuerzo', texto: 'σ = E · (δ_p / L) = 70,000 × (1.675 / 2,500).' }
          ],
          solucion: ['δ_T = 2.875 mm > 1.20 mm → la barra sí toca el muro.', 'δ_impedida = 2.875 − 1.20 = 1.675 mm.', 'σ = 70,000 × (1.675 / 2,500) = 46.90 MPa.']
        },
        {
          id: 'sol-t8-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Compatibilidad térmica en estructuras isostáticas',
          enunciado: 'Una viga de puente de acero simplemente apoyada (articulación en un extremo y rodillo libre en el otro) se calienta uniformemente +30 °C.',
          datos: ['Apoyo A: articulado', 'Apoyo B: rodillo con desplazamiento libre'],
          pregunta: '¿Qué ocurre con los esfuerzos térmicos axiales en la viga?',
          opciones: [
            { id: 'a', texto: 'Son iguales a −E·α·ΔT.' },
            { id: 'b', texto: 'Son cero porque el rodillo permite la dilatación libre sin restricción axial.' },
            { id: 'c', texto: 'Son de tensión.' },
            { id: 'd', texto: 'Dependen del cuadrado de la longitud.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Estática', texto: 'La viga es estáticamente determinada (isostática).' },
            { nivel: 2, titulo: 'Condición del rodillo', texto: 'El apoyo móvil deja crecer la longitud ΔL = αLΔT sin oponer reacción horizontal.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Sin restricción al desplazamiento, σ_T = 0.' }
          ],
          solucion: ['En elementos isostáticos con dilatación uniforme libre no surgen esfuerzos térmicos. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t8-q1', pregunta: 'Una barra empotrada en ambos extremos que se ENFRÍA (ΔT < 0) desarrolla esfuerzos de:', opciones: ['Compresión.', 'Tensión.', 'Cortante puro.', 'Cero.'], correcta: 1, explicacion: 'Al intentar acortarse y ser retenida por los apoyos, la barra queda en tensión.' },
        { id: 'sol-t8-q2', pregunta: '¿Por qué el concreto y el acero trabajan tan bien juntos en concreto reforzado frente a cambios de temperatura?', opciones: ['Porque ambos tienen coeficientes α muy parecidos (~10 a 12 × 10⁻⁶ /°C).', 'Porque el concreto no se dilata.', 'Porque el acero tiene α = 0.', 'Porque ambos son líquidos al colarse.'], correcta: 0, explicacion: 'Sus dilataciones térmicas son casi idénticas, evitando que el acero se despegue del concreto.' },
        { id: 'sol-t8-q3', pregunta: 'En una barra completamente empotrada, duplicar su longitud L manteniendo E, α y ΔT constantes:', opciones: ['Duplica el esfuerzo σ_T.', 'No cambia el esfuerzo σ_T.', 'Reduce σ_T a la mitad.', 'Cuadruplica σ_T.'], correcta: 1, explicacion: 'σ_T = −E·α·ΔT es independiente de L.' }
      ]
    },

    /* ===================== CAPÍTULO 9 (EXTRA 3) ===================== */
    {
      id: 'sol-t9',
      numero: 9,
      titulo: 'Flexión asimétrica (flexión biaxial)',
      resumen: 'Superposición de momentos en ambos ejes principales (Mz y My) y orientación del eje neutro.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flexión biaxial y eje neutro inclinado"><rect x="135" y="28" width="110" height="104" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/><line x1="75" y1="80" x2="305" y2="80" stroke="#64748b" stroke-dasharray="4 3"/><line x1="190" y1="12" x2="190" y2="148" stroke="#64748b" stroke-dasharray="4 3"/><line x1="190" y1="80" x2="272" y2="52" stroke="#f59e0b" stroke-width="2.5"/><polygon points="277,50 266,49 270,58" fill="#f59e0b"/><text x="278" y="48" fill="#fbbf24" font-size="11" font-family="monospace">M (θ)</text><line x1="125" y1="136" x2="255" y2="24" stroke="#10b981" stroke-width="2" stroke-dasharray="6 3"/><text x="256" y="24" fill="#6ee7b7" font-size="11" font-family="monospace">E.N. (β)</text><circle cx="245" cy="132" r="4.5" fill="#fb7185"/><text x="253" y="138" fill="#fda4af" font-size="10" font-family="monospace">σ_max</text><text x="310" y="84" fill="#94a3b8" font-size="11" font-family="monospace">z</text><text x="195" y="20" fill="#94a3b8" font-size="11" font-family="monospace">y</text></svg>`,
      pieDiagrama: 'Momento inclinado M descompuesto en Mz y My; el eje neutro gira un ángulo β distinto de θ.',
      teoria: {
        enPalabrasSimples:
          'Piensa en un larguero de techo inclinado en una nave industrial: el peso de la lámina cae verticalmente, pero el perfil está girado con la pendiente del techo. Ese momento inclinado se descompone en dos momentos perpendiculares (Mz en el eje fuerte y My en el eje débil) y sumamos ambos esfuerzos en las esquinas críticas.',
        formulas: [
          {
            nombre: 'Superposición en flexión biaxial (ejes principales y, z)',
            expresion: 'σ = −(M_z · y) / I_z + (M_y · z) / I_y   |   σ_max = |M_z|/S_z + |M_y|/S_y',
            variables: 'M_z = M·cos(θ), M_y = M·sen(θ); S_z = I_z/c_y y S_y = I_y/c_z son los módulos de sección respecto a cada eje principal.',
            equivalenciaIngles: 'Orientación del eje neutro respecto al eje z: tan(β) = (I_z / I_y) · tan(θ).'
          }
        ],
        trampaExamen:
          'Suponer que el eje neutro es perpendicular a la carga (o paralelo al vector M): como I_z suele ser mucho mayor que I_y en vigas altas, un pequeño ángulo θ de inclinación genera un gran esfuerzo en el eje débil y gira fuertemente el eje neutro.',
        aplicacionLab:
          'Esencial en el diseño de polines/largueros de techumbres metálicas inclinadas (canales C y Z) y columnas sometidas a sismo en dos direcciones.'
      },
      ejemploResuelto: {
        titulo: 'Larguero rectangular bajo flexión biaxial',
        enunciado: 'Un larguero de madera de b = 100 mm y h = 200 mm recibe simultáneamente M_z = 8.0 kN·m y M_y = 2.0 kN·m. Calcula el esfuerzo máximo en la esquina crítica.',
        datos: ['b = 100 mm, h = 200 mm', 'M_z = 8.0×10⁶ N·mm', 'M_y = 2.0×10⁶ N·mm'],
        pasos: [
          'Módulo de sección eje fuerte: S_z = b·h²/6 = (100 × 200²)/6 = 666,667 mm³.',
          'Módulo de sección eje débil: S_y = h·b²/6 = (200 × 100²)/6 = 333,333 mm³.',
          'Contribución de cada momento: σ_z = 8×10⁶ / 666,667 = 12.0 MPa; σ_y = 2×10⁶ / 333,333 = 6.0 MPa.',
          'En la esquina crítica donde ambos signos coinciden: σ_max = 12.0 + 6.0 = 18.0 MPa.'
        ],
        resultadoFinal: 'σ_max = 18.0 MPa'
      },
      ejercicios: [
        {
          id: 'sol-t9-e1',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Esfuerzo máximo por momento inclinado 30°',
          enunciado: 'Una viga rectangular de b = 120 mm y h = 240 mm resiste un momento resultante M = 15 kN·m inclinado θ = 30° respecto al eje fuerte z (M_z = M·cos 30°, M_y = M·sen 30°).',
          datos: ['b = 120 mm, h = 240 mm', 'M = 15 kN·m, θ = 30°'],
          pregunta: 'Calcula el esfuerzo normal máximo σ_max en la esquina más esforzada en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 24.3,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            { nivel: 1, titulo: 'Descomposición', texto: 'M_z = 15 cos 30° = 12.99 kN·m; M_y = 15 sen 30° = 7.50 kN·m.' },
            { nivel: 2, titulo: 'Módulos S', texto: 'S_z = 120×240²/6 = 1.152×10⁶ mm³; S_y = 240×120²/6 = 0.576×10⁶ mm³.' },
            { nivel: 3, titulo: 'Suma en esquina', texto: 'σ_max = (12.99/1.152) + (7.50/0.576) = 11.28 + 13.02.' }
          ],
          solucion: ['M_z = 12.990 kN·m, M_y = 7.500 kN·m.', 'σ_z = 11.28 MPa, σ_y = 13.02 MPa.', 'σ_max = 11.28 + 13.02 = 24.30 MPa.']
        },
        {
          id: 'sol-t9-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Ángulo de inclinación del eje neutro',
          enunciado: 'Una sección tiene inercias principales I_z = 64×10⁶ mm⁴ e I_y = 16×10⁶ mm⁴, y recibe un momento inclinado θ = 20° respecto al eje z.',
          datos: ['I_z = 64×10⁶ mm⁴', 'I_y = 16×10⁶ mm⁴', 'θ = 20°'],
          pregunta: 'Calcula el ángulo β del eje neutro respecto al eje z en grados (°).',
          unidad: '°',
          respuestaCorrecta: 55.52,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.4,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'tan(β) = (I_z / I_y) · tan(θ).' },
            { nivel: 2, titulo: 'Evaluación', texto: 'I_z/I_y = 4 y tan(20°) = 0.3640.' },
            { nivel: 3, titulo: 'Arcotangente', texto: 'β = arctan(4 × 0.3640) = arctan(1.4559).' }
          ],
          solucion: ['tan(β) = (64/16)·tan(20°) = 1.4559.', 'β = arctan(1.4559) = 55.52°.']
        },
        {
          id: 'sol-t9-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Coincidencia del eje neutro con el vector momento',
          enunciado: 'Analizas cuándo el eje neutro coincide exactamente con la dirección del momento aplicado M.',
          datos: ['tan(β) = (I_z / I_y) · tan(θ)'],
          pregunta: '¿En qué caso se cumple siempre que β = θ sin importar el ángulo de la carga?',
          opciones: [
            { id: 'a', texto: 'En perfiles I muy peraltados.' },
            { id: 'b', texto: 'Cuando I_z = I_y (por ejemplo, secciones circulares o cuadradas macizas).' },
            { id: 'c', texto: 'Solo en vigas en voladizo.' },
            { id: 'd', texto: 'Nunca ocurre.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Observa la razón I_z/I_y', texto: 'Para que tan(β) = tan(θ) para todo θ, el cociente I_z/I_y debe ser 1.' },
            { nivel: 2, titulo: 'Secciones con I_z = I_y', texto: 'Un círculo o cuadrado tiene la misma inercia en cualquier eje centroidal.' },
            { nivel: 3, titulo: 'Consecuencia', texto: 'En círculos y cuadrados no hay desviación del eje neutro.' }
          ],
          solucion: ['Si I_z = I_y, entonces tan(β) = 1·tan(θ) → β = θ. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t9-q1', pregunta: 'En una viga rectangular con flexión biaxial, los esfuerzos máximos ocurren siempre en:', opciones: ['El centroide.', 'Las esquinas opuestas más alejadas del eje neutro.', 'El eje horizontal.', 'La mitad de la cara lateral.'], correcta: 1, explicacion: 'Las esquinas tienen simultáneamente |y| y |z| máximos.' },
        { id: 'sol-t9-q2', pregunta: '¿Por qué un pequeño momento en el eje débil (My) resulta peligroso en una viga I esbelta?', opciones: ['Porque Sy es muy pequeño comparado con Sx, disparando My/Sy.', 'Porque cambia E.', 'Porque anula la carga vertical.', 'Porque reduce el peso propio.'], correcta: 0, explicacion: 'Al dividir entre un módulo Sy pequeño, incluso un My moderado genera grandes esfuerzos.' },
        { id: 'sol-t9-q3', pregunta: 'El principio que permite sumar σ_z + σ_y en flexión biaxial es:', opciones: ['Conservación de masa.', 'Superposición en rango lineal elástico.', 'Ley de Darcy.', 'Principio de Arquímedes.'], correcta: 1, explicacion: 'En comportamiento lineal-elástico, la respuesta total es la suma de los efectos en cada eje principal.' }
      ]
    },

    /* ===================== CAPÍTULO 10 (EXTRA 4) ===================== */
    {
      id: 'sol-t10',
      numero: 10,
      titulo: 'Flujo cortante en secciones armadas y de pared delgada',
      resumen: 'Fuerza cortante por unidad de longitud q = VQ/I, diseño de espaciamiento de conectores y centro de cortante.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo cortante en viga armada con tornillos"><rect x="35" y="34" width="175" height="22" fill="#172554" stroke="#38bdf8" stroke-width="1.8"/><rect x="35" y="56" width="175" height="58" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><line x1="65" y1="28" x2="65" y2="66" stroke="#f59e0b" stroke-width="2.5"/><line x1="115" y1="28" x2="115" y2="66" stroke="#f59e0b" stroke-width="2.5"/><line x1="165" y1="28" x2="165" y2="66" stroke="#f59e0b" stroke-width="2.5"/><line x1="65" y1="126" x2="115" y2="126" stroke="#fbbf24" stroke-width="1.5"/><text x="86" y="142" fill="#fbbf24" font-size="11" font-family="monospace">s</text><path d="M250 38 H340 V54 H304 V118 H286 V54 H250 Z" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/><line x1="256" y1="46" x2="288" y2="46" stroke="#10b981" stroke-width="2"/><line x1="334" y1="46" x2="302" y2="46" stroke="#10b981" stroke-width="2"/><line x1="295" y1="54" x2="295" y2="108" stroke="#10b981" stroke-width="2.2"/><text x="242" y="140" fill="#6ee7b7" font-size="11" font-family="monospace">q = VQ/I = F/s</text></svg>`,
      pieDiagrama: 'El flujo cortante q fluye a lo largo del perfil y determina la separación s de pernos o soldaduras.',
      teoria: {
        enPalabrasSimples:
          'Si apilas dos tablas sueltas una encima de otra y las doblas como viga, resbalan entre sí. Para que trabajen como una sola viga rígida debemos clavarlas o atornillarlas: el flujo cortante q mide exactamente cuántos Newtons de fuerza horizontal intentan deslizar la junta por cada milímetro de longitud de viga.',
        formulas: [
          {
            nombre: 'Flujo cortante y separación de conectores',
            expresion: 'q = (V · Q) / I   |   F_conector = q · s   ⇒   s = F_conector / q',
            variables: 'q: flujo cortante (N/mm = kN/m); V: cortante vertical (N); Q = A\'·ȳ\': primer momento del elemento unido (mm³); s: espaciamiento entre tornillos/clavos (mm); F_conector: capacidad al corte de cada hilera de conectores (N).',
            equivalenciaIngles: 'Relación con esfuerzo cortante: τ = q / t. Si hay n tornillos por sección transversal, F_fila = n · F_1.'
          }
        ],
        trampaExamen:
          'Confundir el número de filas de tornillos o usar Q de toda la viga en lugar de Q únicamente de la pieza (patín o tabla) que el tornillo está sujetando al resto de la sección.',
        aplicacionLab:
          'Directamente aplicado en el cálculo de pernos de cortante (studs Nelson) en vigas compuestas de acero-concreto y en vigas cajón de puentes.'
      },
      ejemploResuelto: {
        titulo: 'Espaciamiento de clavos en viga T armada de madera',
        enunciado: 'El patín superior (150×30 mm, centroide a ȳ\' = 95 mm del E.N.) se clava al alma de una viga con I = 54×10⁶ mm⁴ bajo V = 12 kN. Si cada clavo resiste 2.85 kN, halla q y el espaciamiento s.',
        datos: ['A\' = 150 × 30 = 4,500 mm², ȳ\' = 95 mm', 'I = 54×10⁶ mm⁴, V = 12,000 N', 'F_clavo = 2,850 N'],
        pasos: [
          'Primer momento del patín sujeto: Q = 4,500 × 95 = 427,500 mm³.',
          'Flujo cortante en la unión: q = (12,000 × 427,500) / (54×10⁶) = 95.0 N/mm (95 kN/m).',
          'Separación máxima entre clavos: s = F_clavo / q = 2,850 / 95.0 = 30.0 mm.'
        ],
        resultadoFinal: 'q = 95.0 kN/m   |   s = 30.0 mm'
      },
      ejercicios: [
        {
          id: 'sol-t10-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Flujo cortante en unión patín-alma',
          enunciado: 'Una viga metálica armada tiene un patín de área A\' = 3,000 mm² con centroide a ȳ\' = 120 mm del eje neutro, I = 72×10⁶ mm⁴ y cortante V = 18 kN.',
          datos: ['A\' = 3,000 mm², ȳ\' = 120 mm', 'I = 72×10⁶ mm⁴', 'V = 18 kN'],
          pregunta: 'Calcula el flujo cortante q en la unión en kN/m (equivalente a N/mm).',
          unidad: 'kN/m',
          respuestaCorrecta: 90.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'q = V·Q / I con Q = A\'·ȳ\'.' },
            { nivel: 2, titulo: 'Cálculo de Q', texto: 'Q = 3,000 × 120 = 360,000 mm³.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 'q = (18,000 × 360,000) / 72,000,000 N/mm.' }
          ],
          solucion: ['Q = 360,000 mm³.', 'q = (18,000 × 360,000) / (72×10⁶) = 90.0 N/mm = 90.0 kN/m.']
        },
        {
          id: 'sol-t10-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Espaciamiento máximo de tornillos de cortante',
          enunciado: 'En la unión anterior con q = 90 kN/m (90 N/mm), se coloca una hilera de tornillos de alta resistencia cuya capacidad individual al corte es F = 13.5 kN.',
          datos: ['q = 90 N/mm', 'F_tornillo = 13.5 kN = 13,500 N'],
          pregunta: 'Calcula el espaciamiento máximo s entre tornillos en milímetros (mm).',
          unidad: 'mm',
          respuestaCorrecta: 150.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 's = F_tornillo / q.' },
            { nivel: 2, titulo: 'Unidades', texto: 'Divide 13,500 N entre 90 N/mm para obtener mm.' },
            { nivel: 3, titulo: 'Planteamiento', texto: 's = 13,500 / 90.' }
          ],
          solucion: ['s = 13,500 N / 90 N/mm = 150.0 mm.']
        },
        {
          id: 'sol-t10-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Centro de cortante en perfiles abiertos tipo canal C',
          enunciado: 'Aplicas una carga vertical hacia abajo en una viga canal C de pared delgada.',
          datos: ['Sección canal C con eje de simetría horizontal', 'Flujo cortante horizontal opuesto en patín superior e inferior'],
          pregunta: '¿Por dónde debe pasar la línea de acción de la carga vertical para que el canal flexione SIN torcerse?',
          opciones: [
            { id: 'a', texto: 'Exactamente por el centroide geométrico del canal.' },
            { id: 'b', texto: 'Por el centro de cortante (ubicado fuera de la espalda del alma en un canal C).' },
            { id: 'c', texto: 'Por el borde libre de los patines.' },
            { id: 'd', texto: 'Cualquier línea vertical produce flexión sin torsión.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Par interno', texto: 'Los flujos cortantes en los patines forman un par de torsión alrededor del alma.' },
            { nivel: 2, titulo: 'Equilibrio', texto: 'Para anular ese par, la carga vertical debe pasar por el centro de cortante.' },
            { nivel: 3, titulo: 'Ubicación en canal C', texto: 'En canales C queda del lado externo del alma, opuesto a los patines.' }
          ],
          solucion: ['La carga transversal debe pasar por el centro de cortante para evitar torsión acoplada a la flexión. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t10-q1', pregunta: '¿Qué unidades tiene el flujo cortante q en el SI?', opciones: ['N/m² (Pa)', 'N/m o kN/m (fuerza por unidad de longitud)', 'N·m', 'm⁴'], correcta: 1, explicacion: 'q = τ·t = (N/m²)·m = N/m.' },
        { id: 'sol-t10-q2', pregunta: 'Si duplicas el número de hileras de tornillos (2 tornillos por corte en vez de 1) manteniendo el mismo q:', opciones: ['El espaciamiento s permitido se duplica.', 's se reduce a la mitad.', 's no cambia.', 'q se vuelve cero.'], correcta: 0, explicacion: 'F_fila = 2·F_1 → s = 2·F_1 / q.' },
        { id: 'sol-t10-q3', pregunta: 'En una viga armada, los conectores deben espaciarse más cerca en las zonas donde:', opciones: ['M es máximo y V = 0.', 'La fuerza cortante V es máxima (junto a apoyos).', 'La deflexión es máxima.', 'No hay carga.'], correcta: 1, explicacion: 'q es proporcional a V, por lo que mayor V exige menor espaciamiento s.' }
      ]
    },

    /* ===================== CAPÍTULO 11 (EXTRA 5) ===================== */
    {
      id: 'sol-t11',
      numero: 11,
      titulo: 'Energía de deformación elástica',
      resumen: 'Trabajo externo y energía interna almacenada en carga axial, flexión y torsión; densidad de energía y resiliencia.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Área bajo la curva fuerza-desplazamiento igual a energía elástica"><line x1="60" y1="128" x2="325" y2="128" stroke="#64748b" stroke-width="1.8"/><line x1="60" y1="22" x2="60" y2="128" stroke="#64748b" stroke-width="1.8"/><polygon points="60,128 245,38 245,128" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="2.2"/><text x="42" y="34" fill="#cbd5e1" font-size="12" font-family="monospace">P</text><text x="315" y="144" fill="#cbd5e1" font-size="12" font-family="monospace">δ</text><text x="152" y="106" fill="#bae6fd" font-size="12" font-family="monospace" font-weight="700">U = ½ P·δ</text><text x="255" y="60" fill="#fbbf24" font-size="11" font-family="monospace">Axial: P²L/(2AE)</text><text x="255" y="80" fill="#6ee7b7" font-size="11" font-family="monospace">Flex.: ∫M²dx/(2EI)</text><text x="255" y="100" fill="#cbd5e1" font-size="11" font-family="monospace">Tors.: T²L/(2JG)</text></svg>`,
      pieDiagrama: 'En un sólido elástico lineal, la energía almacenada U es el área triangular bajo la recta P–δ.',
      teoria: {
        enPalabrasSimples:
          'Cuando tensas un arco o cargas una viga elástica, el trabajo que haces se guarda adentro del material como energía potencial elástica (igual que un resorte comprimido). Si retiras la carga, esa energía devuelve la estructura a su forma original; esta herramienta energética es la llave maestra para hallar deflexiones complejas.',
        formulas: [
          {
            nombre: 'Energía de deformación elástica (axial, flexión y torsión)',
            expresion: 'U_axial = P²L / (2AE)   |   U_flex = ∫ [M(x)² / (2EI)] dx   |   U_tors = T²L / (2JG)',
            variables: 'U: energía almacenada en Joules (1 J = 1 N·m). Todas las expresiones son cuadráticas respecto a la carga interna.',
            equivalenciaIngles: 'Módulo de resiliencia (energía elástica máxima por unidad de volumen): u_r = σ_y² / (2E).'
          }
        ],
        trampaExamen:
          'Sumar energías de dos cargas por separado (U_total ≠ U₁ + U₂): como U depende del CUADRADO de las cargas, debes sumar primero los momentos o fuerzas (M₁ + M₂) y luego elevar al cuadrado.',
        aplicacionLab:
          'Base del diseño sísmico por desempeño (capacidad de absorción de energía elástica y tenacidad plástica de marcos estructurales).'
      },
      ejemploResuelto: {
        titulo: 'Energía elástica en barra de acero a tensión',
        enunciado: 'Una barra de acero de L = 2.0 m, A = 400 mm² y E = 200 GPa se carga gradualmente con P = 80 kN. Calcula la energía de deformación U en Joules.',
        datos: ['P = 80,000 N', 'L = 2.0 m', 'A = 400×10⁻⁶ m²', 'E = 200×10⁹ N/m²'],
        pasos: [
          'Convertimos todo a Newtons y metros para obtener Joules (N·m) directamente.',
          'Denominador: 2·A·E = 2 × (4×10⁻⁴) × (200×10⁹) = 1.60 × 10⁸ N.',
          'Numerador: P²·L = (80,000)² × 2.0 = 1.28 × 10¹⁰ N²·m.',
          'Dividimos: U = (1.28×10¹⁰) / (1.60×10⁸) = 80.0 J.'
        ],
        resultadoFinal: 'U = 80.0 J'
      },
      ejercicios: [
        {
          id: 'sol-t11-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Energía elástica en tensor de acero',
          enunciado: 'Un tensor de acero de L = 3.0 m, A = 500 mm² y E = 200 GPa resiste una carga axial P = 100 kN.',
          datos: ['P = 100 kN', 'L = 3.0 m', 'A = 500 mm²', 'E = 200 GPa'],
          pregunta: 'Calcula la energía de deformación almacenada U en Joules (J).',
          unidad: 'J',
          respuestaCorrecta: 150.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'U = P²·L / (2·A·E).' },
            { nivel: 2, titulo: 'Unidades SI base', texto: 'P = 100,000 N, L = 3.0 m, A = 5×10⁻⁴ m², E = 200×10⁹ N/m².' },
            { nivel: 3, titulo: 'Planteamiento', texto: '(10¹⁰ × 3) / (2 × 5×10⁻⁴ × 200×10⁹) = 3×10¹⁰ / 2×10⁸.' }
          ],
          solucion: ['U = (100,000² × 3.0) / (2 × 5×10⁻⁴ × 200×10⁹) = 150.0 J.']
        },
        {
          id: 'sol-t11-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Energía de flexión en voladizo con par constante',
          enunciado: 'Una viga en voladizo de L = 3.0 m y EI = 9.0×10⁶ N·m² recibe un momento constante M₀ = 18 kN·m en su extremo libre.',
          datos: ['L = 3.0 m', 'EI = 9.0×10⁶ N·m²', 'M(x) = 18,000 N·m constante'],
          pregunta: 'Calcula la energía de deformación por flexión U en Joules (J).',
          unidad: 'J',
          respuestaCorrecta: 54.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Como M₀ es constante, U = M₀² · L / (2 · EI).' },
            { nivel: 2, titulo: 'Unidades', texto: 'Usa M₀ = 18,000 N·m y EI en N·m².' },
            { nivel: 3, titulo: 'Planteamiento', texto: '(18,000² × 3) / (2 × 9×10⁶) = 972×10⁶ / 18×10⁶.' }
          ],
          solucion: ['U = (18,000² × 3.0) / (2 × 9.0×10⁶) = 54.0 J.']
        },
        {
          id: 'sol-t11-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'No superposición de energías y módulo de resiliencia',
          enunciado: 'Una barra soporta primero P₁ y almacena energía U₁; luego se añade P₂ = P₁ en la misma dirección (carga total 2P₁).',
          datos: ['U(P) = P²L / (2AE)'],
          pregunta: '¿Cuánta energía almacena con la carga combinada 2P₁?',
          opciones: [
            { id: 'a', texto: '2 · U₁ (por superposición lineal).' },
            { id: 'b', texto: '4 · U₁ (porque la energía es cuadrática respecto a la carga).' },
            { id: 'c', texto: 'U₁ / 2.' },
            { id: 'd', texto: 'No depende de P.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Dependencia en P', texto: 'U es proporcional a P².' },
            { nivel: 2, titulo: 'Evalúa 2P₁', texto: '(2P₁)² = 4·P₁².' },
            { nivel: 3, titulo: 'Conclusión', texto: 'La energía NO es superponible linealmente.' }
          ],
          solucion: ['Al duplicar la carga elástica, tanto la fuerza como el desplazamiento se duplican, cuadruplicando el área U = ½Pδ. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t11-q1', pregunta: 'La energía elástica almacenada por unidad de volumen hasta la fluencia se llama:', opciones: ['Módulo de resiliencia u_r.', 'Módulo de Poisson.', 'Factor de seguridad.', 'Radio de giro.'], correcta: 0, explicacion: 'u_r = σ_y²/(2E) mide cuánta energía elástica absorbe el material sin deformarse permanentemente.' },
        { id: 'sol-t11-q2', pregunta: 'En una viga larga esbelta, ¿qué término suele dominar más del 95% de la energía de deformación total?', opciones: ['La flexión.', 'El cortante.', 'La torsión.', 'El peso del aire.'], correcta: 0, explicacion: 'En vigas esbeltas (L/h > 8) la energía por flexión domina ampliamente sobre la de cortante.' },
        { id: 'sol-t11-q3', pregunta: '1 Joule equivale en unidades mecánicas a:', opciones: ['1 N/m', '1 N·m', '1 N/m²', '1 kg/m³'], correcta: 1, explicacion: 'Trabajo = fuerza × desplazamiento = N·m = J.' }
      ]
    },

    /* ===================== CAPÍTULO 12 (EXTRA 6) ===================== */
    {
      id: 'sol-t12',
      numero: 12,
      titulo: 'Métodos energéticos y deflexiones en vigas',
      resumen: 'Ecuación de la elástica, segundo teorema de Castigliano, fórmulas estándar de flechas y control de servicio.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva elástica y flecha máxima en viga simplemente apoyada"><line x1="40" y1="54" x2="340" y2="54" stroke="#475569" stroke-width="2" stroke-dasharray="5 4"/><path d="M40 54 Q190 124 340 54" fill="none" stroke="#38bdf8" stroke-width="3"/><polygon points="40,56 31,70 49,70" fill="#94a3b8"/><circle cx="340" cy="63" r="6" fill="none" stroke="#94a3b8" stroke-width="2"/><line x1="190" y1="16" x2="190" y2="48" stroke="#f59e0b" stroke-width="3"/><polygon points="190,53 184,42 196,42" fill="#f59e0b"/><text x="198" y="34" fill="#fbbf24" font-size="12" font-family="monospace" font-weight="700">P</text><line x1="190" y1="54" x2="190" y2="89" stroke="#10b981" stroke-width="2"/><text x="198" y="80" fill="#6ee7b7" font-size="12" font-family="monospace">δ_max = PL³/(48EI)</text><text x="128" y="138" fill="#cbd5e1" font-size="11" font-family="monospace">Castigliano: δ_i = ∂U / ∂P_i</text></svg>`,
      pieDiagrama: 'Elástica deformada de una viga y cálculo de flecha máxima por integración o Castigliano.',
      teoria: {
        enPalabrasSimples:
          'Una trabe puede ser suficientemente fuerte para no romperse, pero si cuelga demasiado (flecha excesiva) agrietará los muros divisorios y hará vibrar el piso al caminar. El segundo teorema de Castigliano (derivar la energía U respecto a la carga P) y la ecuación de la elástica nos permiten calcular exactamente cuántos milímetros bajará cualquier punto de la viga.',
        formulas: [
          {
            nombre: 'Ecuación de la elástica y Segundo Teorema de Castigliano',
            expresion: 'EI · (d²v / dx²) = M(x)   |   δ_i = ∂U / ∂P_i = ∫ [M · (∂M/∂P_i) / (EI)] dx',
            variables: 'v(x): deflexión vertical (m); EI: rigidez flexional (N·m²); δ_i: desplazamiento en dirección de P_i (o giro θ_i si se deriva respecto a un par M_i).',
            equivalenciaIngles: 'Flechas clásicas: Apoyada puntual al centro: PL³/(48EI); Apoyada uniforme: 5wL⁴/(384EI); Voladizo puntual: PL³/(3EI); Voladizo uniforme: wL⁴/(8EI).'
          }
        ],
        trampaExamen:
          'Olvidar elevar el claro L al cubo (L³ en puntual) o a la cuarta potencia (L⁴ en distribuida), o no convertir el resultado de metros a milímetros (×1,000) para compararlo contra el límite normativo L/240 o L/360.',
        aplicacionLab:
          'En diseño estructural de edificios, muchas vigas de claros grandes quedan regidas por estado límite de servicio (flecha ≤ L/240 o L/480) antes que por resistencia última.'
      },
      ejemploResuelto: {
        titulo: 'Deflexión en la punta de un voladizo por Castigliano',
        enunciado: 'Un voladizo de L = 3.0 m y EI = 1.8×10⁷ N·m² carga P = 20 kN en su extremo libre. Calcula la flecha δ en milímetros.',
        datos: ['L = 3.0 m', 'P = 20,000 N', 'EI = 1.8×10⁷ N·m²'],
        pasos: [
          'Momento interno midiendo x desde el extremo libre: M(x) = −P·x → ∂M/∂P = −x.',
          'Por Castigliano: δ = ∫₀ᴸ [(-Px)(-x)/(EI)] dx = (P/EI) · [x³/3]₀ᴸ = PL³ / (3EI).',
          'Sustituimos: δ = (20,000 × 3.0³) / (3 × 1.8×10⁷) = 540,000 / 54,000,000 = 0.010 m = 10.0 mm.'
        ],
        resultadoFinal: 'δ = 10.0 mm'
      },
      ejercicios: [
        {
          id: 'sol-t12-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Flecha al centro de viga simplemente apoyada',
          enunciado: 'Una viga simplemente apoyada de L = 6.0 m y rigidez EI = 1.5×10⁷ N·m² soporta P = 30 kN al centro del claro.',
          datos: ['L = 6.0 m', 'P = 30 kN = 30,000 N', 'EI = 1.5×10⁷ N·m²'],
          pregunta: 'Calcula la deflexión máxima δ_max al centro del claro en milímetros (mm).',
          unidad: 'mm',
          respuestaCorrecta: 9.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.15,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'δ_max = P·L³ / (48·EI).' },
            { nivel: 2, titulo: 'Unidades', texto: 'Usa N y m para obtener metros, y multiplica por 1,000 para pasar a mm.' },
            { nivel: 3, titulo: 'Planteamiento', texto: '(30,000 × 216) / (48 × 1.5×10⁷) = 0.009 m.' }
          ],
          solucion: ['δ_max = (30,000 × 6³) / (48 × 1.5×10⁷) = 0.0090 m = 9.0 mm.']
        },
        {
          id: 'sol-t12-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Flecha de voladizo con carga distribuida',
          enunciado: 'Un voladizo de L = 4.0 m y EI = 2.0×10⁷ N·m² soporta una carga uniforme w = 10 kN/m en toda su longitud.',
          datos: ['L = 4.0 m', 'w = 10 kN/m = 10,000 N/m', 'EI = 2.0×10⁷ N·m²'],
          pregunta: 'Calcula la deflexión en el extremo libre δ_B en milímetros (mm).',
          unidad: 'mm',
          respuestaCorrecta: 16.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'δ_B = w·L⁴ / (8·EI).' },
            { nivel: 2, titulo: 'Potencia de L', texto: 'L⁴ = 4⁴ = 256 m⁴.' },
            { nivel: 3, titulo: 'Planteamiento', texto: '(10,000 × 256) / (8 × 2.0×10⁷) = 0.016 m → 16.0 mm.' }
          ],
          solucion: ['δ_B = (10,000 × 256) / (1.6×10⁸) = 0.016 m = 16.0 mm.']
        },
        {
          id: 'sol-t12-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Carga ficticia en el teorema de Castigliano',
          enunciado: 'Deseas calcular con Castigliano la deflexión vertical en el punto C de una viga donde NO actúa ninguna carga puntual real.',
          datos: ['δ_C = ∂U / ∂Q evaluado en Q = 0'],
          pregunta: '¿Cuál es el procedimiento correcto del método de Castigliano?',
          opciones: [
            { id: 'a', texto: 'Castigliano no puede calcular desplazamientos en puntos descargados.' },
            { id: 'b', texto: 'Se aplica una carga ficticia Q en C, se deriva ∂M/∂Q antes de igualar Q = 0 y luego se integra con Q = 0.' },
            { id: 'c', texto: 'Se iguala Q = 0 antes de derivar M respecto a Q.' },
            { id: 'd', texto: 'Se divide la carga distribuida entre cero.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Orden de operaciones', texto: 'Si pones Q = 0 antes de derivar, ∂M/∂Q se pierde.' },
            { nivel: 2, titulo: 'Simplificación limpia', texto: 'Deriva primero ∂M/∂Q y luego sustituye Q = 0 dentro de M(x) antes de integrar.' },
            { nivel: 3, titulo: 'Para giros', texto: 'Para calcular un giro θ_C se aplica un par ficticio M_0.' }
          ],
          solucion: ['Se coloca una carga ficticia Q en el punto y dirección deseados, se calcula ∂M/∂Q y después se sustituye Q = 0 antes de integrar. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sol-t12-q1', pregunta: 'Si duplicas el claro L de una viga con carga uniformemente distribuida w, su flecha máxima:', opciones: ['Se duplica.', 'Aumenta 4 veces.', 'Aumenta 8 veces.', 'Aumenta 16 veces (L⁴).'], correcta: 3, explicacion: 'δ es proporcional a L⁴ en cargas distribuidas: 2⁴ = 16.' },
        { id: 'sol-t12-q2', pregunta: 'En un apoyo empotrado, las condiciones de frontera de la elástica son:', opciones: ['v = 0 y v\' = 0 (flecha y pendiente nulas).', 'v = 0 y M = 0.', 'v máximo y v\' = 0.', 'Solo v = 0.'], correcta: 0, explicacion: 'El empotramiento impide tanto el desplazamiento vertical como la rotación.' },
        { id: 'sol-t12-q3', pregunta: 'El producto EI en el denominador de todas las fórmulas de deflexión se conoce como:', opciones: ['Módulo de sección.', 'Rigidez a la flexión.', 'Energía potencial.', 'Flujo cortante.'], correcta: 1, explicacion: 'EI controla qué tanto se opone la viga a curvarse bajo un momento M.' }
      ]
    }
  ]
});
