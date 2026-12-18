/* CivilCUCEI Study — Mecánica de Suelos I (Libro Virtual: 11 capítulos) */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  id: 'suelos',
  codigo: 'IC-207',
  nombre: 'Mecánica de Suelos I',
  nombreCorto: 'Suelos I',
  semestre: '5.º Semestre · CUCEI',
  color: '#f59e0b',
  icono: 'layers',
  descripcion:
    'Libro virtual completo: relaciones de fases, granulometría y SUCS, compactación y Darcy, esfuerzos efectivos, Boussinesq/Newmark, consolidación primaria y tiempo, triaxial Mohr-Coulomb, empujes de tierras y capacidad de carga.',
  bibliografia: [
    'Juárez Badillo, E. & Rico Rodríguez, A. — Mecánica de Suelos, Tomo 1 y Tomo 2 (Limusa).',
    'Das, Braja M. — Fundamentos de Ingeniería Geotécnica (Cengage Learning).',
    'Lambe, T. W. & Whitman, R. V. — Mecánica de Suelos (Limusa).'
  ],
  temas: [
    /* ===================== CAPÍTULO 1 ===================== */
    {
      id: 'sue-t1',
      numero: 1,
      titulo: 'Fases del suelo y relaciones volumétrico-gravimétricas (e, n, w, S, Gs)',
      resumen: 'Diagrama de tres fases (sólidos, agua y aire), relación de vacíos, porosidad, humedad y saturación.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de tres fases del suelo: aire, agua y sólidos"><rect x="118" y="18" width="144" height="34" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/><rect x="118" y="52" width="144" height="38" fill="rgba(14,165,233,0.28)" stroke="#38bdf8" stroke-width="1.6"/><rect x="118" y="90" width="144" height="54" fill="rgba(245,158,11,0.26)" stroke="#f59e0b" stroke-width="1.6"/><text x="172" y="39" fill="#cbd5e1" font-size="11.5" font-family="monospace">AIRE</text><text x="172" y="75" fill="#bae6fd" font-size="11.5" font-family="monospace">AGUA</text><text x="160" y="121" fill="#fde68a" font-size="11.5" font-family="monospace">SÓLIDOS</text><text x="72" y="39" fill="#94a3b8" font-size="11" font-family="monospace">V_a</text><text x="72" y="75" fill="#7dd3fc" font-size="11" font-family="monospace">V_w</text><text x="72" y="121" fill="#fbbf24" font-size="11" font-family="monospace">V_s</text><path d="M58 18 H48 V90 H58" fill="none" stroke="#38bdf8" stroke-width="1.5"/><text x="18" y="58" fill="#38bdf8" font-size="11" font-family="monospace">V_v</text><text x="276" y="39" fill="#94a3b8" font-size="11" font-family="monospace">W_a = 0</text><text x="276" y="75" fill="#7dd3fc" font-size="11" font-family="monospace">W_w</text><text x="276" y="121" fill="#fbbf24" font-size="11" font-family="monospace">W_s</text><text x="276" y="148" fill="#6ee7b7" font-size="10.5" font-family="monospace">S·e = w·Gs</text></svg>`,
      pieDiagrama: 'Diagrama de tres fases: volúmenes a la izquierda (V_v = V_a + V_w) y pesos a la derecha.',
      teoria: {
        enPalabrasSimples:
          'El suelo natural es como una esponja de granitos minerales (sólidos) cuyos huecos están llenos de agua y aire. Dibujar el diagrama de tres fases (volúmenes a la izquierda, pesos a la derecha) resuelve cualquier problema geotécnico mediante simples proporciones.',
        formulas: [
          {
            nombre: 'Relaciones volumétricas, gravimétricas e identidad fundamental',
            expresion: 'e = V_v / V_s   |   n = e / (1 + e)   |   w = W_w / W_s   |   S·e = w·G_s',
            variables: 'e: relación de vacíos; n: porosidad; w: humedad; S: grado de saturación; G_s: densidad relativa de sólidos (2.60–2.75).',
            equivalenciaIngles: 'γ_d = γ_m / (1 + w) · γ_w = 9.81 kN/m³ = 1.0 g/cm³ = 62.4 lb/ft³.'
          }
        ],
        trampaExamen:
          'Dividir W_w entre el peso húmedo total W_m en lugar del peso SECO W_s, o sustituir w = 24 en vez de 0.24 en γ_d = γ_m/(1+w).',
        aplicacionLab:
          'En el Laboratorio de Geotecnia del CUCEI se mide w secando en horno a 110 ± 5 °C durante 24 h y Gs con picnómetro.'
      },
      ejemploResuelto: {
        titulo: 'Peso volumétrico seco y saturación desde una muestra',
        enunciado: 'Una muestra de suelo húmedo tiene γ_m = 19.2 kN/m³, w = 20% (0.20) y Gs = 2.65. Calcula γ_d, e y S.',
        datos: ['γ_m = 19.2 kN/m³, w = 0.20', 'Gs = 2.65, γ_w = 9.81 kN/m³'],
        pasos: [
          'Peso volumétrico seco: γ_d = γ_m / (1 + w) = 19.2 / 1.20 = 16.00 kN/m³.',
          'Relación de vacíos desde γ_d = Gs·γ_w / (1 + e): 1 + e = (2.65 × 9.81) / 16.00 = 1.625 → e = 0.625.',
          'Grado de saturación: S = (w · Gs) / e = (0.20 × 2.65) / 0.625 = 0.848 = 84.8%.'
        ],
        resultadoFinal: 'γ_d = 16.00 kN/m³   |   e = 0.625   |   S = 84.8%'
      },
      ejercicios: [
        {
          id: 'sue-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Relación de vacíos desde muestra inalterada',
          enunciado: 'Muestra cilíndrica con V_m = 500 cm³, W_m = 920 g, peso seco W_s = 760 g y Gs = 2.68.',
          datos: ['V_m = 500 cm³, W_s = 760 g', 'Gs = 2.68, γ_w = 1.0 g/cm³'],
          pregunta: 'Calcula la relación de vacíos e (adimensional).',
          unidad: 'adim.',
          respuestaCorrecta: 0.76,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.02,
          pistas: [
            { nivel: 1, titulo: 'Volumen sólido', texto: 'V_s = W_s / (Gs · γ_w) = 760 / 2.68 = 283.58 cm³.' },
            { nivel: 2, titulo: 'Vacíos', texto: 'V_v = 500 − 283.58 = 216.42 cm³.' },
            { nivel: 3, titulo: 'División', texto: 'e = 216.42 / 283.58.' }
          ],
          solucion: ['V_s = 283.58 cm³, V_v = 216.42 cm³ → e = 0.763 ≈ 0.76.']
        },
        {
          id: 'sue-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Grado de saturación con S·e = w·Gs',
          enunciado: 'Un limo arenoso tiene e = 0.80, w = 24% y Gs = 2.70.',
          datos: ['e = 0.80', 'w = 24%', 'Gs = 2.70'],
          pregunta: 'Calcula el grado de saturación S en porcentaje (%).',
          unidad: '%',
          respuestaCorrecta: 81.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'S = (w · Gs) / e.' },
            { nivel: 2, titulo: 'Porcentaje', texto: 'Con w = 24%, S sale directo en %.' },
            { nivel: 3, titulo: 'Cálculo', texto: '(24 × 2.70) / 0.80.' }
          ],
          solucion: ['S = (24 × 2.70) / 0.80 = 81.0%.']
        },
        {
          id: 'sue-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Porosidad n frente a relación de vacíos e',
          enunciado: 'Una arcilla lacustre blanda reporta e = 1.40.',
          datos: ['n = e / (1 + e)', 'e = V_v / V_s'],
          pregunta: '¿Es válido e = 1.40 y por qué la geotecnia prefiere usar e?',
          opciones: [
            { id: 'a', texto: 'Es imposible; ambos deben ser < 1.' },
            { id: 'b', texto: 'Sí es válido (equivale a n = 58.3%), y se prefiere e porque su denominador V_s permanece constante al comprimirse el suelo.' },
            { id: 'c', texto: 'Sí, pero n supera 100%.' },
            { id: 'd', texto: 'Solo en suelos secos.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Rango', texto: 'V_v puede superar V_s (e > 1), pero siempre V_v < V_m (n < 1).' },
            { nivel: 2, titulo: 'Porosidad', texto: 'n = 1.40 / 2.40 = 58.3%.' },
            { nivel: 3, titulo: 'Estabilidad de V_s', texto: 'Los granos minerales no cambian de volumen.' }
          ],
          solucion: ['e > 1 es común en arcillas blandas; n = 58.3% < 100% y V_s es constante. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t1-q1', pregunta: 'En un suelo saturado, S vale:', opciones: ['0%', '50%', '100%', 'Gs'], correcta: 2, explicacion: 'Todos los poros contienen agua (V_w = V_v).' },
        { id: 'sue-t1-q2', pregunta: 'Si la porosidad es n = 0.40, la relación de vacíos e vale:', opciones: ['0.40', '0.67', '0.29', '1.50'], correcta: 1, explicacion: 'e = 0.40 / (1 − 0.40) = 0.67.' },
        { id: 'sue-t1-q3', pregunta: '¿Qué peso volumétrico es siempre MENOR en un suelo húmedo?', opciones: ['γ_sat', 'γ_m', 'γ_d (seco)', 'γ_s'], correcta: 2, explicacion: 'γ_d excluye el peso del agua.' }
      ]
    },

    /* ===================== CAPÍTULO 2 ===================== */
    {
      id: 'sue-t2',
      numero: 2,
      titulo: 'Granulometría, límites de Atterberg (LL, LP, IP) y clasificación SUCS',
      resumen: 'Tamizado (mallas #4 y #200), Cu y Cc, consistencia y Carta de Plasticidad de Casagrande.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carta de plasticidad de Casagrande para clasificación SUCS"><line x1="50" y1="134" x2="345" y2="134" stroke="#64748b" stroke-width="1.8"/><line x1="50" y1="18" x2="50" y2="134" stroke="#64748b" stroke-width="1.8"/><line x1="196" y1="18" x2="196" y2="134" stroke="#f59e0b" stroke-dasharray="5 3" stroke-width="1.8"/><line x1="108" y1="134" x2="335" y2="26" stroke="#38bdf8" stroke-width="2.4"/><text x="190" y="150" fill="#fbbf24" font-size="10.5" font-family="monospace">LL=50%</text><text x="315" y="150" fill="#cbd5e1" font-size="10.5" font-family="monospace">LL (%)</text><text x="18" y="28" fill="#cbd5e1" font-size="10.5" font-family="monospace">IP</text><text x="128" y="76" fill="#7dd3fc" font-size="12" font-family="monospace" font-weight="700">CL</text><text x="242" y="48" fill="#7dd3fc" font-size="12" font-family="monospace" font-weight="700">CH</text><text x="148" y="122" fill="#6ee7b7" font-size="12" font-family="monospace" font-weight="700">ML</text><text x="258" y="106" fill="#6ee7b7" font-size="12" font-family="monospace" font-weight="700">MH</text><text x="234" y="74" fill="#38bdf8" font-size="10" font-family="monospace">Línea A: 0.73(LL−20)</text></svg>`,
      pieDiagrama: 'Carta de Plasticidad de Casagrande: la Línea A separa arcillas (C) arriba de limos (M) abajo.',
      teoria: {
        enPalabrasSimples:
          'El sistema SUCS clasifica en dos filtros: si más de la mitad se retiene en la malla #200 (0.075 mm), es suelo grueso (Grava G o Arena S) y revisamos su graduación (Cu y Cc). Si más de la mitad pasa la #200, es suelo fino y usamos LL e IP en la Carta de Plasticidad para distinguir arcillas (C) de limos (M).',
        formulas: [
          {
            nombre: 'Graduación de gruesos y Carta de Plasticidad',
            expresion: 'C_u = D₆₀ / D₁₀   |   C_c = D₃₀² / (D₁₀ · D₆₀)   |   IP = LL − LP   |   IP_A = 0.73(LL − 20)',
            variables: 'Malla #4 = 4.75 mm (G vs S); Malla #200 = 0.075 mm (grueso vs fino). Bien graduado: GW (Cu≥4), SW (Cu≥6) y 1≤Cc≤3.',
            equivalenciaIngles: 'LL ≥ 50%: alta plasticidad (H). LL < 50%: baja plasticidad (L).'
          }
        ],
        trampaExamen:
          'Confundir % retenido con % que pasa las mallas #4 y #200, o declarar un suelo bien graduado (GW/SW) revisando solo Cu sin validar 1 ≤ Cc ≤ 3.',
        aplicacionLab:
          'Se realiza tamizado mecánico, copa de Casagrande (25 golpes para LL) y rollitos de 3 mm de diámetro para LP sobre la fracción que pasa la malla #40.'
      },
      ejemploResuelto: {
        titulo: 'Clasificación SUCS de suelo fino de baja plasticidad',
        enunciado: 'Un suelo inorgánico tiene 65% que pasa la malla #200, LL = 38% y LP = 20%. Clasifícalo según SUCS.',
        datos: ['Pasa #200 = 65% (> 50%)', 'LL = 38% (< 50%)', 'LP = 20%'],
        pasos: [
          'Como 65% > 50% pasa #200, es suelo fino.',
          'Índice de plasticidad: IP = 38 − 20 = 18%.',
          'Evaluamos Línea A: IP_A = 0.73 × (38 − 20) = 13.14%.',
          'Como IP = 18% > 13.14% (arriba de Línea A) y LL = 38% < 50% → Arcilla de baja plasticidad (CL).'
        ],
        resultadoFinal: 'Clasificación SUCS: CL (Arcilla de baja plasticidad)'
      },
      ejercicios: [
        {
          id: 'sue-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Coeficiente de uniformidad Cu',
          enunciado: 'Curva granulométrica de arena limpia: D₁₀ = 0.25 mm, D₃₀ = 0.65 mm, D₆₀ = 1.80 mm.',
          datos: ['D₁₀ = 0.25 mm', 'D₃₀ = 0.65 mm', 'D₆₀ = 1.80 mm'],
          pregunta: 'Calcula el coeficiente de uniformidad Cu (adimensional).',
          unidad: 'adim.',
          respuestaCorrecta: 7.2,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.08,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Cu = D₆₀ / D₁₀.' },
            { nivel: 2, titulo: 'Unidades', texto: 'mm/mm = adimensional.' },
            { nivel: 3, titulo: 'Cálculo', texto: '1.80 / 0.25.' }
          ],
          solucion: ['Cu = 1.80 / 0.25 = 7.20.']
        },
        {
          id: 'sue-t2-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Índice de plasticidad IP',
          enunciado: 'Un suelo fino (72% pasa #200) presenta LL = 58% y LP = 24%.',
          datos: ['LL = 58%', 'LP = 24%'],
          pregunta: 'Calcula el Índice de Plasticidad IP en porcentaje (%).',
          unidad: '%',
          respuestaCorrecta: 34,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'IP = LL − LP.' },
            { nivel: 2, titulo: 'Sustitución', texto: '58 − 24.' },
            { nivel: 3, titulo: 'Resultado', texto: '34%.' }
          ],
          solucion: ['IP = 58 − 24 = 34%.']
        },
        {
          id: 'sue-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Clasificación SUCS en Carta de Plasticidad',
          enunciado: 'Suelo inorgánico con 72% que pasa #200, LL = 58% e IP = 34%.',
          datos: ['Pasa #200 = 72%', 'LL = 58%, IP = 34%', 'IP_A = 0.73(LL − 20)'],
          pregunta: '¿Cuál es su símbolo SUCS?',
          opciones: [
            { id: 'a', texto: 'CL' },
            { id: 'b', texto: 'MH' },
            { id: 'c', texto: 'CH (Arcilla de alta plasticidad)' },
            { id: 'd', texto: 'SC' }
          ],
          respuestaCorrecta: 'c',
          pistas: [
            { nivel: 1, titulo: 'Fino', texto: '72% > 50% → suelo fino.' },
            { nivel: 2, titulo: 'Alta plasticidad', texto: 'LL = 58% ≥ 50% → H.' },
            { nivel: 3, titulo: 'Línea A', texto: '0.73(58−20) = 27.74% < 34% → arriba de Línea A (C).' }
          ],
          solucion: ['Fino, LL ≥ 50% (H) y arriba de Línea A (C) → CH. Opción correcta: (c).']
        }
      ],
      quiz: [
        { id: 'sue-t2-q1', pregunta: '¿Qué malla separa suelos gruesos de finos en SUCS?', opciones: ['#4', '#40', '#100', '#200 (0.075 mm)'], correcta: 3, explicacion: 'La malla #200 define el límite entre gruesos y finos.' },
        { id: 'sue-t2-q2', pregunta: 'Los límites de Atterberg se ejecutan sobre material que pasa la malla:', opciones: ['#4', '#40', '#10', '3/4"'], correcta: 1, explicacion: 'Norma ASTM D4318: fracción pasante de la malla #40.' },
        { id: 'sue-t2-q3', pregunta: 'El símbolo SM en SUCS representa:', opciones: ['Suelo mixto', 'Arena limosa', 'Limo arenoso', 'Grava limpia'], correcta: 1, explicacion: 'S = arena predominante, M = finos limosos.' }
      ]
    },

    /* ===================== CAPÍTULO 3 ===================== */
    {
      id: 'sue-t3',
      numero: 3,
      titulo: 'Compactación (Proctor) y permeabilidad (ley de Darcy)',
      resumen: 'Curva Proctor, control de grado de compactación en obra, curva ZAV y ley de Darcy.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de compactación Proctor y curva ZAV"><line x1="50" y1="130" x2="345" y2="130" stroke="#64748b" stroke-width="1.8"/><line x1="50" y1="18" x2="50" y2="130" stroke="#64748b" stroke-width="1.8"/><path d="M78 110 Q168 20 258 106" fill="none" stroke="#38bdf8" stroke-width="2.6"/><path d="M210 22 Q265 56 322 104" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5 3"/><circle cx="168" cy="65" r="4.5" fill="#f59e0b"/><line x1="168" y1="65" x2="168" y2="130" stroke="#f59e0b" stroke-dasharray="3 3"/><line x1="50" y1="65" x2="168" y2="65" stroke="#f59e0b" stroke-dasharray="3 3"/><text x="20" y="28" fill="#cbd5e1" font-size="10.5" font-family="monospace">γ_d</text><text x="320" y="146" fill="#cbd5e1" font-size="10.5" font-family="monospace">w(%)</text><text x="152" y="145" fill="#fbbf24" font-size="10" font-family="monospace">w_opt</text><text x="56" y="60" fill="#fbbf24" font-size="10" font-family="monospace">γ_d,max</text><text x="255" y="40" fill="#6ee7b7" font-size="10" font-family="monospace">ZAV (S=100%)</text></svg>`,
      pieDiagrama: 'Curva Proctor (γ_d vs. w): el pico define γ_d,max y w_opt, siempre a la izquierda de ZAV.',
      teoria: {
        enPalabrasSimples:
          'Compactar es expulsar aire a golpes o vibración para apretar los granos; el agua lubrica hasta w_opt y después estorba. La ley de Darcy mide la rapidez con que se filtra el agua por esos poros bajo un gradiente hidráulico i = Δh/L.',
        formulas: [
          {
            nombre: 'Control Proctor y Ley de Darcy',
            expresion: 'γ_d = γ_m / (1 + w)   |   GC = (γ_d,campo / γ_d,max) × 100%   |   Q = k · i · A',
            variables: 'GC: grado de compactación (%); k: permeabilidad (cm/s); i = Δh/L: gradiente hidráulico; A: área total.',
            equivalenciaIngles: 'Permeámetro carga constante: k = (V·L)/(A·Δh·t). Velocidad real en poros: v_s = (k·i)/n.'
          }
        ],
        trampaExamen:
          'Comparar γ_m húmedo directo contra γ_d,max del Proctor sin dividir antes entre (1 + w).',
        aplicacionLab:
          'En obra se controla GC con cono de arena o densímetro nuclear (≥ 95% Proctor) y en laboratorio k con permeámetro de carga constante (arenas) o variable (finos).'
      },
      ejemploResuelto: {
        titulo: 'Gasto de filtración bajo una ataguía (Darcy)',
        enunciado: 'Un estrato arenoso (k = 0.02 cm/s = 2×10⁻⁴ m/s) de área transversal A = 12 m² y longitud L = 15 m soporta Δh = 3.0 m. Calcula el gasto de filtración Q en L/s.',
        datos: ['k = 2×10⁻⁴ m/s', 'Δh = 3.0 m, L = 15 m → i = 0.20', 'A = 12 m²'],
        pasos: [
          'Gradiente hidráulico: i = Δh / L = 3.0 / 15 = 0.20.',
          'Ley de Darcy: Q = k · i · A = (2×10⁻⁴) × 0.20 × 12 = 4.80 × 10⁻⁴ m³/s.',
          'Convertimos a L/s (×1,000): Q = 0.48 L/s.'
        ],
        resultadoFinal: 'Q = 0.48 L/s'
      },
      ejercicios: [
        {
          id: 'sue-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Verificación de grado de compactación en obra',
          enunciado: 'Cono de arena reporta γ_m = 19.6 kN/m³ y w = 14.0%. El Proctor Estándar dio γ_d,max = 18.0 kN/m³.',
          datos: ['γ_m = 19.6 kN/m³, w = 0.14', 'γ_d,max = 18.0 kN/m³'],
          pregunta: 'Calcula el grado de compactación GC en porcentaje (%).',
          unidad: '%',
          respuestaCorrecta: 95.52,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 0.3,
          pistas: [
            { nivel: 1, titulo: 'Peso seco', texto: 'γ_d = 19.6 / 1.14 = 17.193 kN/m³.' },
            { nivel: 2, titulo: 'GC', texto: '(17.193 / 18.0) × 100.' },
            { nivel: 3, titulo: 'Resultado', texto: '95.52%.' }
          ],
          solucion: ['γ_d = 17.193 kN/m³ → GC = (17.193/18.0)×100 = 95.52%.']
        },
        {
          id: 'sue-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Permeámetro de carga constante',
          enunciado: 'Muestra de arena L = 20 cm, A = 45 cm², Δh = 30 cm recolecta V = 324 cm³ en t = 120 s.',
          datos: ['L = 20 cm, A = 45 cm², Δh = 30 cm', 'V = 324 cm³, t = 120 s'],
          pregunta: 'Calcula el coeficiente de permeabilidad k en cm/s.',
          unidad: 'cm/s',
          respuestaCorrecta: 0.04,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.002,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'k = (V·L) / (A·Δh·t).' },
            { nivel: 2, titulo: 'Q e i', texto: 'Q = 2.70 cm³/s, i = 1.50.' },
            { nivel: 3, titulo: 'Cálculo', texto: '2.70 / (1.50 × 45).' }
          ],
          solucion: ['k = (324 × 20) / (45 × 30 × 120) = 0.040 cm/s.']
        },
        {
          id: 'sue-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Proctor Modificado vs. Estándar y curva ZAV',
          enunciado: 'Al aumentar la energía de compactación (de Estándar a Modificado) en el mismo suelo:',
          datos: ['Mayor energía mecánica', 'Curva ZAV: S = 100%'],
          pregunta: '¿Hacia dónde se mueve el pico de la curva de compactación?',
          opciones: [
            { id: 'a', texto: 'Sube γ_d,max y sube w_opt, cruzando ZAV.' },
            { id: 'b', texto: 'Sube γ_d,max y baja w_opt (arriba y a la izquierda), sin cruzar jamás la curva ZAV.' },
            { id: 'c', texto: 'Baja γ_d,max.' },
            { id: 'd', texto: 'No se mueve el pico.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Más energía', texto: 'Logra mayor densidad seca con menos agua lubricante.' },
            { nivel: 2, titulo: 'ZAV', texto: 'Es imposible superar S = 100%.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['Mayor energía desplaza el pico arriba-izquierda (↑γ_d,max, ↓w_opt) siempre debajo de ZAV. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t3-q1', pregunta: 'Para medir k en una arcilla se usa preferentemente:', opciones: ['Carga constante.', 'Carga variable (o consolidómetro).', 'Copa de Casagrande.', 'Cono de arena.'], correcta: 1, explicacion: 'El gasto en arcillas es mínimo y requiere tubo delgado de carga variable.' },
        { id: 'sue-t3-q2', pregunta: 'La velocidad real en poros v_s frente a la velocidad de Darcy v es:', opciones: ['Menor.', 'Mayor (v_s = v / n).', 'Igual.', 'Cero.'], correcta: 1, explicacion: 'El agua circula solo por la fracción de poros n < 1.' },
        { id: 'sue-t3-q3', pregunta: 'La compactación reduce el volumen expulsando principalmente:', opciones: ['Aire de forma inmediata.', 'Agua en años.', 'Sólidos.', 'Sales.'], correcta: 0, explicacion: 'Expulsión rápida de aire = compactación; expulsión lenta de agua = consolidación.' }
      ]
    },

    /* ===================== CAPÍTULO 4 ===================== */
    {
      id: 'sue-t4',
      numero: 4,
      titulo: 'Esfuerzos geostáticos y principio de esfuerzos efectivos',
      resumen: 'Esfuerzo total σ, presión de poro u, principio de Terzaghi σ\' = σ − u y efecto del NAF.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perfil estratificado con nivel freático y esfuerzos efectivos"><rect x="28" y="24" width="132" height="46" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.5"/><rect x="28" y="70" width="132" height="72" fill="rgba(14,165,233,0.22)" stroke="#38bdf8" stroke-width="1.5"/><polygon points="146,70 140,60 152,60" fill="#38bdf8"/><text x="38" y="50" fill="#fde68a" font-size="10.5" font-family="monospace">Arena γ₁</text><text x="38" y="110" fill="#bae6fd" font-size="10.5" font-family="monospace">Arcilla γ_sat</text><text x="112" y="66" fill="#38bdf8" font-size="10" font-family="monospace">NAF</text><line x1="205" y1="24" x2="205" y2="142" stroke="#64748b" stroke-width="1.5"/><polyline points="205,24 252,70 335,142" fill="none" stroke="#94a3b8" stroke-width="2"/><polyline points="205,70 258,142" fill="none" stroke="#38bdf8" stroke-width="2"/><polyline points="205,24 252,70 284,142" fill="none" stroke="#10b981" stroke-width="2.6"/><text x="336" y="138" fill="#cbd5e1" font-size="10.5" font-family="monospace">σ</text><text x="252" y="154" fill="#38bdf8" font-size="10.5" font-family="monospace">u</text><text x="286" y="136" fill="#6ee7b7" font-size="11" font-family="monospace" font-weight="700">σ\'=σ−u</text></svg>`,
      pieDiagrama: 'Perfiles de esfuerzo total σ, presión de poro u (desde el NAF) y esfuerzo efectivo σ\' = σ − u.',
      teoria: {
        enPalabrasSimples:
          'Cargar una mochila dentro de una alberca pesa lo mismo (esfuerzo total σ), pero el empuje del agua (presión de poro u) alivia parte del peso sobre tus pies (esfuerzo efectivo σ\'). En geotecnia, SOLO σ\' controla la resistencia al corte y los asentamientos.',
        formulas: [
          {
            nombre: 'Principio de Terzaghi y esfuerzos geostáticos',
            expresion: 'σ\' = σ − u   |   σ = Σ(γ_i · z_i)   |   u = γ_w · h_w   |   γ\' = γ_sat − γ_w',
            variables: 'h_w: profundidad medida DESDE el Nivel de Aguas Freáticas (NAF); γ\': peso volumétrico sumergido (kN/m³).',
            equivalenciaIngles: 'Gradiente hidráulico crítico de ebullición: i_c = γ\' / γ_w ≈ 1.0.'
          }
        ],
        trampaExamen:
          'Calcular u con la profundidad desde la superficie en lugar de desde el NAF.',
        aplicacionLab:
          'Los piezómetros Casagrande en obra miden la posición real del NAF antes de diseñar excavaciones y sótanos.'
      },
      ejemploResuelto: {
        titulo: 'Esfuerzos en un estrato saturado homogéneo',
        enunciado: 'Un terreno homogéneo de arena saturada (γ_sat = 19.81 kN/m³) tiene el NAF en superficie (z = 0). Calcula σ, u y σ\' a 5.0 m.',
        datos: ['z = 5.0 m, NAF en z = 0', 'γ_sat = 19.81 kN/m³, γ_w = 9.81 kN/m³'],
        pasos: [
          'Esfuerzo total: σ = 19.81 × 5.0 = 99.05 kPa.',
          'Presión de poro: u = 9.81 × 5.0 = 49.05 kPa.',
          'Esfuerzo efectivo: σ\' = 99.05 − 49.05 = 50.00 kPa (coincide con γ\'·z = 10.0 × 5.0).'
        ],
        resultadoFinal: 'σ = 99.05 kPa, u = 49.05 kPa   |   σ\' = 50.00 kPa'
      },
      ejercicios: [
        {
          id: 'sue-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo efectivo con NAF a 3.0 m',
          enunciado: 'Estrato 1 (0–3 m): arena γ = 17.5 kN/m³; NAF en z = 3 m; Estrato 2 (3–8 m): arcilla γ_sat = 19.2 kN/m³.',
          datos: ['h₁ = 3.0 m, γ₁ = 17.5 kN/m³', 'h₂ = 5.0 m, γ_sat = 19.2 kN/m³', 'γ_w = 9.81 kN/m³'],
          pregunta: 'Calcula σ\'_v a 8.0 m de profundidad en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 99.45,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Total', texto: 'σ = 17.5(3) + 19.2(5) = 148.5 kPa.' },
            { nivel: 2, titulo: 'Poro', texto: 'u = 9.81 × (8 − 3) = 49.05 kPa.' },
            { nivel: 3, titulo: 'Efectivo', texto: '148.5 − 49.05.' }
          ],
          solucion: ['σ = 148.5 kPa, u = 49.05 kPa → σ\' = 99.45 kPa.']
        },
        {
          id: 'sue-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Ascenso del NAF a la superficie en lluvias',
          enunciado: 'En el mismo perfil, el NAF sube a z = 0 saturando el estrato 1 con γ_sat,1 = 19.0 kN/m³ (estrato 2 sigue 19.2 kN/m³).',
          datos: ['NAF en z = 0', 'γ_sat,1 = 19.0 kN/m³ (3 m)', 'γ_sat,2 = 19.2 kN/m³ (5 m)'],
          pregunta: 'Calcula el nuevo σ\'_v a 8.0 m en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 74.52,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Total', texto: 'σ = 19.0(3) + 19.2(5) = 153.0 kPa.' },
            { nivel: 2, titulo: 'Poro', texto: 'u = 9.81 × 8.0 = 78.48 kPa.' },
            { nivel: 3, titulo: 'Efectivo', texto: '153.0 − 78.48.' }
          ],
          solucion: ['σ\' = 153.0 − 78.48 = 74.52 kPa.']
        },
        {
          id: 'sue-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Fenómeno de ebullición en arenas',
          enunciado: 'Un flujo ascendente en el fondo de una excavación arenosa eleva u hasta igualar σ.',
          datos: ['σ\' = σ − u'],
          pregunta: '¿Qué ocurre en el fondo de la excavación?',
          opciones: [
            { id: 'a', texto: 'σ\' se duplica.' },
            { id: 'b', texto: 'σ\' = 0 y la arena pierde toda su resistencia al corte (ebullición / arenas movedizas).' },
            { id: 'c', texto: 'El agua resiste el cortante.' },
            { id: 'd', texto: 'Se vuelve roca.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Terzaghi', texto: 'u = σ → σ\' = 0.' },
            { nivel: 2, titulo: 'Fricción', texto: 'τ_f = σ\'·tan φ\' = 0.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Colapso por ebullición.' }
          ],
          solucion: ['Al anularse σ\' desaparece la fricción intergranular. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t4-q1', pregunta: 'Si el bombeo hace DESCENDER el NAF 4 m, el esfuerzo efectivo abajo:', opciones: ['Disminuye.', 'Aumenta (provocando asentamientos/subsidencia).', 'No cambia.', 'Es negativo.'], correcta: 1, explicacion: 'Al caer u aumenta σ\' = σ − u.' },
        { id: 'sue-t4-q2', pregunta: 'Si el nivel de agua sobre el fondo de un lago sube 2 m, el esfuerzo efectivo en el fondo:', opciones: ['Sube 19.6 kPa.', 'Baja 19.6 kPa.', 'No cambia (Δσ\' = 0).', 'Se duplica.'], correcta: 2, explicacion: 'σ y u suben exactamente lo mismo (+2γ_w).' },
        { id: 'sue-t4-q3', pregunta: 'En la franja capilar arriba del NAF, la presión de poro u es:', opciones: ['Positiva.', 'Negativa (succión).', 'Cero.', 'Infinita.'], correcta: 1, explicacion: 'El agua capilar en tensión genera u < 0, aumentando temporalmente σ\'.' }
      ]
    },

    /* ===================== CAPÍTULO 5 ===================== */
    {
      id: 'sue-t5',
      numero: 5,
      titulo: 'Introducción a consolidación y resistencia al corte (Mohr-Coulomb)',
      resumen: 'Analogía pistón-resorte de Terzaghi, asentamiento en arcilla NC y envolvente lineal τ_f = c\' + σ\'·tan φ\'.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Envolvente de falla de Mohr-Coulomb"><line x1="48" y1="130" x2="345" y2="130" stroke="#64748b" stroke-width="1.8"/><line x1="48" y1="18" x2="48" y2="130" stroke="#64748b" stroke-width="1.8"/><line x1="48" y1="96" x2="320" y2="24" stroke="#f59e0b" stroke-width="2.5"/><path d="M128 130 A45 45 0 0 1 218 130" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="2"/><path d="M185 130 A62 62 0 0 1 309 130" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="2"/><text x="24" y="28" fill="#cbd5e1" font-size="11" font-family="monospace">τ</text><text x="334" y="146" fill="#cbd5e1" font-size="11" font-family="monospace">σ\'</text><text x="54" y="94" fill="#fbbf24" font-size="11" font-family="monospace">c\'</text><text x="148" y="42" fill="#fcd34d" font-size="11.5" font-family="monospace" font-weight="700">τ_f = c\' + σ\'·tan(φ\')</text></svg>`,
      pieDiagrama: 'Envolvente de resistencia al corte de Mohr-Coulomb tangente a los círculos de falla.',
      teoria: {
        enPalabrasSimples:
          'Una arcilla saturada cargada funciona como una esponja sellada con un poro minúsculo: al inicio el agua atrapada aguanta la sobrecarga (Δu = Δσ) y al drenar lentamente durante meses el suelo se comprime (consolidación). Para saber si un talud o cimiento falla por corte, Mohr-Coulomb suma la cohesión (c\') más la fricción entre granos (σ\'·tan φ\').',
        formulas: [
          {
            nombre: 'Consolidación primaria (NC) y Mohr-Coulomb',
            expresion: 'S_c = [(C_c · H) / (1 + e₀)] · log₁₀((σ\'₀ + Δσ\') / σ\'₀)   |   τ_f = c\' + σ\' · tan(φ\')',
            variables: 'C_c: índice de compresión; c\': cohesión efectiva (kPa); φ\': ángulo de fricción interna (°).',
            equivalenciaIngles: 'Usar SIEMPRE log₁₀ (no ln) en consolidación y grados DEG en tan(φ\').'
          }
        ],
        trampaExamen:
          'Usar ln en vez de log₁₀ en S_c o tener la calculadora en radianes al evaluar tan(φ\').',
        aplicacionLab:
          'Se miden en el laboratorio de geotecnia con odómetro (consolidómetro), corte directo y cámara triaxial.'
      },
      ejemploResuelto: {
        titulo: 'Resistencia al corte de una arcilla limosa drenada',
        enunciado: 'Un suelo con c\' = 20 kPa y φ\' = 25° soporta un esfuerzo normal efectivo σ\' = 100 kPa. Calcula τ_f.',
        datos: ['c\' = 20 kPa', 'φ\' = 25° → tan(25°) = 0.4663', 'σ\' = 100 kPa'],
        pasos: [
          'Evaluamos la componente friccional: σ\'·tan(25°) = 100 × 0.4663 = 46.63 kPa.',
          'Sumamos la cohesión: τ_f = 20 + 46.63 = 66.63 kPa.'
        ],
        resultadoFinal: 'τ_f = 66.63 kPa'
      },
      ejercicios: [
        {
          id: 'sue-t5-e1',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Asentamiento primario en arcilla normalmente consolidada',
          enunciado: 'Estrato NC de H = 4.0 m (400 cm), e₀ = 1.10, Cc = 0.35, σ\'₀ = 80 kPa y Δσ\' = 60 kPa.',
          datos: ['H = 400 cm, e₀ = 1.10, Cc = 0.35', 'σ\'₀ = 80 kPa, Δσ\' = 60 kPa'],
          pregunta: 'Calcula el asentamiento primario S_c en centímetros (cm).',
          unidad: 'cm',
          respuestaCorrecta: 16.2,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.3,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'S_c = [(Cc·H)/(1+e₀)] · log₁₀(140/80).' },
            { nivel: 2, titulo: 'Log₁₀', texto: 'log₁₀(1.75) = 0.24304.' },
            { nivel: 3, titulo: 'Cálculo', texto: '(140/2.10) × 0.24304 = 66.67 × 0.24304.' }
          ],
          solucion: ['S_c = 66.667 × 0.24304 = 16.20 cm.']
        },
        {
          id: 'sue-t5-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Resistencia al corte con Mohr-Coulomb',
          enunciado: 'Arena limosa con c\' = 12 kPa, φ\' = 30° bajo σ\' = 150 kPa.',
          datos: ['c\' = 12 kPa', 'φ\' = 30°', 'σ\' = 150 kPa'],
          pregunta: 'Calcula la resistencia al corte τ_f en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 98.6,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'τ_f = c\' + σ\'·tan(φ\').' },
            { nivel: 2, titulo: 'Tangente', texto: 'tan(30°) = 0.5774.' },
            { nivel: 3, titulo: 'Cálculo', texto: '12 + 150(0.5774).' }
          ],
          solucion: ['τ_f = 12 + 86.60 = 98.60 kPa.']
        },
        {
          id: 'sue-t5-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Transferencia Δu → Δσ\' en consolidación primaria',
          enunciado: 'Al colocar súbitamente una carga Δσ sobre una arcilla saturada:',
          datos: ['t = 0⁺ (inicial)', 't → ∞ (final)'],
          pregunta: '¿Cómo se reparte Δσ entre Δu y Δσ\' al principio y al final?',
          opciones: [
            { id: 'a', texto: 'En t = 0⁺ todo a Δσ\'; al final todo a Δu.' },
            { id: 'b', texto: 'En t = 0⁺ todo a Δu (= Δσ, Δσ\' = 0); al disiparse el agua en t → ∞, Δu = 0 y Δσ\' = Δσ.' },
            { id: 'c', texto: 'Siempre 50% y 50%.' },
            { id: 'd', texto: 'No existe Δu.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Instante inicial', texto: 'El agua incompresible recibe 100% de la carga al inicio.' },
            { nivel: 2, titulo: 'Drenaje', texto: 'Conforme sale agua, la carga pasa al esqueleto sólido.' },
            { nivel: 3, titulo: 'Final', texto: 'Δu = 0 y Δσ\' = Δσ.' }
          ],
          solucion: ['En t = 0⁺, Δu = Δσ; al concluir la consolidación primaria, Δu = 0 y Δσ\' = Δσ. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t5-q1', pregunta: 'Una arena limpia y seca sin cementación tiene aproximadamente:', opciones: ['c\' = 0 y φ\' entre 28° y 40°.', 'φ\' = 0 y c\' grande.', 'c\' = 100 kPa.', 'τ_f constante.'], correcta: 0, explicacion: 'Las arenas son suelos puramente friccionantes.' },
        { id: 'sue-t5-q2', pregunta: 'Las siglas de los tres ensayos triaxiales estándar son:', opciones: ['UU, CU y CD.', 'A, B y C.', 'LL, LP e IP.', 'SW, GW y CL.'], correcta: 0, explicacion: 'Indican si se permite drenaje en consolidación y en corte.' },
        { id: 'sue-t5-q3', pregunta: 'En consolidación con Cc, el logaritmo correcto es:', opciones: ['Logaritmo natural (ln).', 'Logaritmo base 10 (log₁₀).', 'Logaritmo base 2.', 'Sin logaritmo.'], correcta: 1, explicacion: 'Cc es la pendiente de la recta virgen en escala log₁₀.' }
      ]
    },

    /* ===================== CAPÍTULO 6 (EXTRA 1) ===================== */
    {
      id: 'sue-t6',
      numero: 6,
      titulo: 'Esfuerzos inducidos en la masa de suelo (Boussinesq y Newmark)',
      resumen: 'Disipación de esfuerzos con la profundidad: Boussinesq, bulbo de presiones, Carta de Newmark y método 2:1.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bulbo de presiones de Boussinesq y dispersión 2:1 bajo zapata"><line x1="25" y1="36" x2="355" y2="36" stroke="#94a3b8" stroke-width="2"/><rect x="148" y="22" width="84" height="14" fill="#f59e0b"/><text x="176" y="16" fill="#fbbf24" font-size="11" font-family="monospace">q, B</text><ellipse cx="190" cy="68" rx="54" ry="30" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.6"/><ellipse cx="190" cy="88" rx="84" ry="48" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="148" y1="36" x2="96" y2="140" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5 3"/><line x1="232" y1="36" x2="284" y2="140" stroke="#10b981" stroke-width="1.6" stroke-dasharray="5 3"/><text x="172" y="72" fill="#bae6fd" font-size="10" font-family="monospace">0.5q</text><text x="172" y="124" fill="#7dd3fc" font-size="10" font-family="monospace">0.1q</text><text x="275" y="106" fill="#6ee7b7" font-size="10.5" font-family="monospace">2V:1H</text><text x="28" y="152" fill="#cbd5e1" font-size="10.5" font-family="monospace">Boussinesq (r=0): Δσ_z = 3P/(2πz²)   |   Newmark: Δσ_z = I_N·q·N</text></svg>`,
      pieDiagrama: 'Bulbo de presiones (isóbaras) y método aproximado 2:1 de disipación del esfuerzo con la profundidad z.',
      teoria: {
        enPalabrasSimples:
          'Cuando apoyas una zapata sobre el terreno, su presión no baja como una columna rígida hacia el fondo: se abre en forma de campana o "bulbo de presiones", repartiéndose en un área cada vez más grande hasta disiparse casi por completo (~10% de q) a una profundidad de 2B (en zapata cuadrada) o 4B (en zapata corrida).',
        formulas: [
          {
            nombre: 'Boussinesq (carga puntual), Método 2:1 y Carta de Newmark',
            expresion: 'Δσ_z = [3P / (2πz²)] · [1 / (1 + (r/z)²)^(5/2)]   |   2:1: Δσ_z = (q·B·L) / [(B+z)(L+z)]',
            variables: 'P: carga puntual (kN); z: profundidad (m); r: distancia radial horizontal (m); B, L: ancho y largo de zapata (m).',
            equivalenciaIngles: 'Carta de influencia de Newmark: Δσ_z = I_N · q · N (típicamente I_N = 0.005 y N = número de cuadritos cubiertos por la planta dibujada con escala AB = z).'
          }
        ],
        trampaExamen:
          'Olvidar que en el método 2:1 se suma z completa a B y a L (B + z, NO B + 2z, porque cada lado abre z/2), o confundir Δσ_z (esfuerzo inducido por el edificio) con el esfuerzo geostático previo σ\'₀.',
        aplicacionLab:
          'Define la profundidad mínima de exploración geotécnica (sondeos SPT): se perfora al menos hasta donde Δσ_z cae debajo del 10% de la presión neta aplicada (≈ 2B a 3B).'
      },
      ejemploResuelto: {
        titulo: 'Esfuerzo vertical por Boussinesq bajo carga puntual',
        enunciado: 'Una columna transmite P = 200 kN considerada puntual en superficie. Calcula Δσ_z justo debajo de la carga (r = 0) a z = 2.0 m.',
        datos: ['P = 200 kN', 'r = 0 m, z = 2.0 m', 'I_B(r=0) = 3/(2π) = 0.4775'],
        pasos: [
          'En el eje r = 0, la ecuación de Boussinesq se simplifica a Δσ_z = 3P / (2π·z²) = 0.4775 · P / z².',
          'Sustituimos: Δσ_z = 0.4775 × (200 / 2.0²) = 0.4775 × 50 = 23.87 kPa.'
        ],
        resultadoFinal: 'Δσ_z = 23.87 kPa'
      },
      ejercicios: [
        {
          id: 'sue-t6-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Boussinesq bajo el eje de carga puntual',
          enunciado: 'Se aplica una carga puntual P = 500 kN en superficie. Calcula Δσ_z directamente debajo (r = 0) a profundidad z = 2.50 m.',
          datos: ['P = 500 kN', 'r = 0, z = 2.50 m'],
          pregunta: 'Calcula el incremento de esfuerzo Δσ_z en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 38.2,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.4,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Para r = 0: Δσ_z = 3P / (2πz²) = 0.4775 · P / z².' },
            { nivel: 2, titulo: 'Cuadrado', texto: 'z² = 2.50² = 6.25 m².' },
            { nivel: 3, titulo: 'Cálculo', texto: '(3 × 500) / (2π × 6.25) = 1,500 / 39.27.' }
          ],
          solucion: ['Δσ_z = 0.47746 × (500 / 6.25) = 38.20 kPa.']
        },
        {
          id: 'sue-t6-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Dispersión de esfuerzos por método 2:1',
          enunciado: 'Una zapata rectangular de B = 2.0 m por L = 3.0 m aplica una presión uniforme q = 150 kPa.',
          datos: ['B = 2.0 m, L = 3.0 m', 'q = 150 kPa', 'Profundidad z = 2.0 m'],
          pregunta: 'Estima Δσ_z a z = 2.0 m usando el método 2:1 en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 45.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Δσ_z = (q · B · L) / [(B + z)(L + z)].' },
            { nivel: 2, titulo: 'Área dispersa', texto: '(2 + 2)(3 + 2) = 4 × 5 = 20 m².' },
            { nivel: 3, titulo: 'Cálculo', texto: '(150 × 6) / 20 = 900 / 20.' }
          ],
          solucion: ['Δσ_z = (150 × 2.0 × 3.0) / [(2 + 2)(3 + 2)] = 900 / 20 = 45.0 kPa.']
        },
        {
          id: 'sue-t6-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Uso práctico de la Carta de Influencia de Newmark',
          enunciado: 'Debes calcular Δσ_z a z = 4.0 m debajo de una losa de cimentación con planta irregular en forma de "L".',
          datos: ['Carta de Newmark con factor I_N = 0.005', 'Segmento escala AB = z'],
          pregunta: '¿Cómo se utiliza correctamente la Carta de Newmark?',
          opciones: [
            { id: 'a', texto: 'Solo funciona para cargas puntuales.' },
            { id: 'b', texto: 'Se dibuja la planta en L usando la escala AB = z (4 m), se coloca el punto de interés en el centro de la carta, se cuentan las áreas N cubiertas y se multiplica Δσ_z = I_N · q · N.' },
            { id: 'c', texto: 'Se suma el perímetro en metros a q.' },
            { id: 'd', texto: 'Se usa siempre el mismo dibujo sin cambiar escala aunque cambie z.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Ventaja de Newmark', texto: 'Resuelve gráficamente cualquier forma irregular en planta.' },
            { nivel: 2, titulo: 'Escala obligatoria', texto: 'Para cada profundidad z distinta cambia la escala AB = z del dibujo.' },
            { nivel: 3, titulo: 'Fórmula', texto: 'Δσ_z = 0.005 · q · N.' }
          ],
          solucion: ['La planta se dibuja a escala AB = z, se centra sobre el punto de cálculo y se aplica Δσ_z = I_N·q·N. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t6-q1', pregunta: '¿Qué hipótesis fundamental asume la solución elástica de Boussinesq?', opciones: ['Suelo semi-infinito, homogéneo, isótropo y elástico lineal.', 'Suelo plástico fracturado.', 'Roca inclinada.', 'Suelo sin peso ni rigidez.'], correcta: 0, explicacion: 'Boussinesq resolvió un semiespacio elástico lineal homogéneo e isótropo.' },
        { id: 'sue-t6-q2', pregunta: '¿Qué profundidad abarca aproximadamente el bulbo de presiones significativo (0.1q) bajo una zapata cuadrada de lado B?', opciones: ['0.2B', '2.0B', '10B', '0.5B'], correcta: 1, explicacion: 'Bajo zapatas cuadradas el esfuerzo cae al 10% de q aproximadamente a z ≈ 2B.' },
        { id: 'sue-t6-q3', pregunta: 'En la Carta de Newmark (I_N = 0.005), si una cimentación con q = 100 kPa cubre N = 40 elementos de área, Δσ_z vale:', opciones: ['2 kPa', '20 kPa', '40 kPa', '200 kPa'], correcta: 1, explicacion: '0.005 × 100 × 40 = 20 kPa.' }
      ]
    },

    /* ===================== CAPÍTULO 7 (EXTRA 2) ===================== */
    {
      id: 'sue-t7',
      numero: 7,
      titulo: 'Asentamientos por consolidación primaria (NC y OCR)',
      resumen: 'Curva e–log σ\', esfuerzo de preconsolidación σ\'p, razón OCR y cálculo de Sc en 1 o 2 tramos.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de compresibilidad e vs log sigma prima"><line x1="52" y1="130" x2="345" y2="130" stroke="#64748b" stroke-width="1.8"/><line x1="52" y1="18" x2="52" y2="130" stroke="#64748b" stroke-width="1.8"/><polyline points="72,38 192,54 316,116" fill="none" stroke="#38bdf8" stroke-width="2.6"/><circle cx="192" cy="54" r="4.5" fill="#f59e0b"/><line x1="192" y1="54" x2="192" y2="130" stroke="#f59e0b" stroke-dasharray="4 3"/><text x="30" y="28" fill="#cbd5e1" font-size="11" font-family="monospace">e</text><text x="276" y="146" fill="#cbd5e1" font-size="10.5" font-family="monospace">log₁₀(σ\')</text><text x="178" y="145" fill="#fbbf24" font-size="10.5" font-family="monospace">σ\'_p</text><text x="108" y="36" fill="#6ee7b7" font-size="10.5" font-family="monospace">Pendiente C_s</text><text x="250" y="76" fill="#7dd3fc" font-size="10.5" font-family="monospace">Pendiente C_c</text></svg>`,
      pieDiagrama: 'Curva de compresibilidad e–log(σ\'): rama plana de recompresión (Cs) hasta σ\'_p y rama virgen empinada (Cc).',
      teoria: {
        enPalabrasSimples:
          'Una arcilla tiene "memoria geológica": si hace miles de años soportó un cerro que luego se erosionó, guarda en su memoria ese esfuerzo máximo histórico (esfuerzo de preconsolidación σ\'_p). Mientras tu edificio no supere σ\'_p, el suelo apenas se asienta (usa Cs, muy pequeño); si rebasas σ\'_p, entra en la rama virgen (Cc) y los asentamientos se disparan.',
        formulas: [
          {
            nombre: 'Asentamiento en arcilla preconsolidada (OCR = σ\'_p / σ\'₀ > 1)',
            expresion: 'Caso A (σ\'_f ≤ σ\'_p): S_c = [C_s·H/(1+e₀)]·log₁₀(σ\'_f/σ\'₀)   |   Caso B (σ\'_f > σ\'_p): Tramo C_s (σ\'₀→σ\'_p) + Tramo C_c (σ\'_p→σ\'_f)',
            variables: 'σ\'_f = σ\'₀ + Δσ\'; C_s (o C_r): índice de recompresión/expansión (≈ 1/5 a 1/10 de C_c); OCR: razón de preconsolidación.',
            equivalenciaIngles: 'Si OCR = 1 (arcilla normalmente consolidada NC), se usa directamente C_c desde σ\'₀ hasta σ\'_f.'
          }
        ],
        trampaExamen:
          'Aplicar C_c a todo el intervalo cuando σ\'₀ < σ\'_p < σ\'_f (sobresestima enormemente el asentamiento) o aplicar C_s cuando se rebasó σ\'_p.',
        aplicacionLab:
          'En el odómetro se obtiene σ\'_p mediante la construcción gráfica de Casagrande; en Guadalajara las excavaciones compensadas (cajones) buscan evitar superar σ\'_p.'
      },
      ejemploResuelto: {
        titulo: 'Arcilla preconsolidada sin rebasar σ\'_p (Caso A)',
        enunciado: 'Estrato preconsolidado de H = 3.0 m (300 cm), e₀ = 0.90, Cs = 0.06, σ\'₀ = 60 kPa, σ\'_p = 120 kPa. Si Δσ\' = 40 kPa, calcula S_c en cm.',
        datos: ['H = 300 cm, e₀ = 0.90, Cs = 0.06', 'σ\'₀ = 60 kPa, σ\'_p = 120 kPa', 'σ\'_f = 60 + 40 = 100 kPa ≤ 120 kPa'],
        pasos: [
          'Verificamos régimen: σ\'_f = 100 kPa ≤ σ\'_p = 120 kPa → Trabaja solo en recompresión (Cs).',
          'S_c = [(0.06 × 300) / (1 + 0.90)] · log₁₀(100 / 60) = 9.474 × 0.22185 = 2.10 cm.'
        ],
        resultadoFinal: 'S_c = 2.10 cm'
      },
      ejercicios: [
        {
          id: 'sue-t7-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Consolidación en rama de recompresión (σ\'_f < σ\'_p)',
          enunciado: 'Estrato preconsolidado H = 3.50 m (350 cm), e₀ = 0.95, Cs = 0.05, σ\'₀ = 80 kPa, σ\'_p = 160 kPa recibe Δσ\' = 60 kPa.',
          datos: ['H = 350 cm, e₀ = 0.95, Cs = 0.05', 'σ\'₀ = 80 kPa, σ\'_p = 160 kPa', 'σ\'_f = 140 kPa < 160 kPa'],
          pregunta: 'Calcula el asentamiento S_c en centímetros (cm).',
          unidad: 'cm',
          respuestaCorrecta: 2.18,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.08,
          pistas: [
            { nivel: 1, titulo: 'Régimen', texto: '140 < 160 kPa → usa únicamente Cs.' },
            { nivel: 2, titulo: 'Log₁₀', texto: 'log₁₀(140/80) = log₁₀(1.75) = 0.24304.' },
            { nivel: 3, titulo: 'Cálculo', texto: '(0.05 × 350 / 1.95) × 0.24304 = 8.974 × 0.24304.' }
          ],
          solucion: ['S_c = (17.5 / 1.95) × log₁₀(1.75) = 2.18 cm.']
        },
        {
          id: 'sue-t7-e2',
          tipo: 'numerico',
          dificultad: 'Examen',
          titulo: 'Consolidación en dos tramos (rebasando σ\'_p)',
          enunciado: 'Estrato preconsolidado H = 4.0 m (400 cm), e₀ = 1.00, Cs = 0.06, Cc = 0.30, σ\'₀ = 50 kPa y σ\'_p = 100 kPa recibe Δσ\' = 150 kPa (σ\'_f = 200 kPa).',
          datos: ['H = 400 cm, e₀ = 1.00', 'Cs = 0.06, Cc = 0.30', 'σ\'₀ = 50 kPa, σ\'_p = 100 kPa, σ\'_f = 200 kPa'],
          pregunta: 'Calcula el asentamiento total S_c sumando ambos tramos en centímetros (cm).',
          unidad: 'cm',
          respuestaCorrecta: 21.67,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.4,
          pistas: [
            { nivel: 1, titulo: 'Dos tramos', texto: 'Tramo 1 (50→100) con Cs; Tramo 2 (100→200) con Cc.' },
            { nivel: 2, titulo: 'Log₁₀(2)', texto: 'Ambos cocientes valen 2, y log₁₀(2) = 0.30103.' },
            { nivel: 3, titulo: 'Suma', texto: 'S₁ = (24/2)(0.30103) = 3.61 cm; S₂ = (120/2)(0.30103) = 18.06 cm.' }
          ],
          solucion: ['S₁ = 3.612 cm, S₂ = 18.062 cm → S_c = 21.67 cm.']
        },
        {
          id: 'sue-t7-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Interpretación de OCR y cimentaciones compensadas',
          enunciado: 'Un estudio geotécnico indica que una arcilla tiene OCR = 1.0 (normalmente consolidada) frente a otro predio con OCR = 3.5.',
          datos: ['OCR = σ\'_p / σ\'₀', 'C_c >> C_s'],
          pregunta: '¿Qué implica diseñar una cimentación en el predio con OCR = 3.5 manteniendo σ\'_f < σ\'_p?',
          opciones: [
            { id: 'a', texto: 'Los asentamientos serán mucho menores porque la arcilla trabaja en su rama rígida de recompresión Cs.' },
            { id: 'b', texto: 'La arcilla se asentará más que una normalmente consolidada.' },
            { id: 'c', texto: 'OCR > 1 significa que el suelo aún no termina de consolidarse por su propio peso.' },
            { id: 'd', texto: 'El esfuerzo efectivo es cero.' }
          ],
          respuestaCorrecta: 'a',
          pistas: [
            { nivel: 1, titulo: 'Memoria', texto: 'OCR = 3.5 indica que el suelo ya soportó 3.5 veces el esfuerzo actual.' },
            { nivel: 2, titulo: 'Pendiente Cs', texto: 'Mientras σ\'_f ≤ σ\'_p, domina Cs (5 a 10 veces menor que Cc).' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Asentamientos muy controlados.' }
          ],
          solucion: ['Debajo de σ\'_p el suelo es mucho más rígido (Cs << Cc). Opción correcta: (a).']
        }
      ],
      quiz: [
        { id: 'sue-t7-q1', pregunta: 'Una arcilla normalmente consolidada (NC) tiene un valor de OCR igual a:', opciones: ['0', '1.0', '5.0', 'Menor que 0'], correcta: 1, explicacion: 'σ\'_p = σ\'₀ → OCR = 1.' },
        { id: 'sue-t7-q2', pregunta: '¿Qué valor suele tener la relación Cs / Cc en arcillas naturales?', opciones: ['Cs ≈ 5·Cc', 'Cs ≈ 0.10 a 0.20 de Cc', 'Cs = Cc', 'Cs = 0 siempre'], correcta: 1, explicacion: 'La rama de recompresión es mucho más plana que la rama virgen.' },
        { id: 'sue-t7-q3', pregunta: '¿Qué método gráfico se usa en la curva e–log σ\' del odómetro para hallar σ\'_p?', opciones: ['Método de Casagrande.', 'Diagrama de Moody.', 'Método de Francis.', 'Círculo de Euler.'], correcta: 0, explicacion: 'Casagrande propuso trazar tangente, horizontal y bisectriz en el punto de máxima curvatura.' }
      ]
    },

    /* ===================== CAPÍTULO 8 (EXTRA 3) ===================== */
    {
      id: 'sue-t8',
      numero: 8,
      titulo: 'Tasa de consolidación y tiempo (Tv y cv)',
      resumen: 'Teoría unidimensional de Terzaghi, trayectoria de drenaje simple/doble H_dr, factor tiempo Tv y drenes verticales.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparación de drenaje doble vs drenaje simple en consolidación"><rect x="28" y="20" width="142" height="18" fill="rgba(245,158,11,0.28)" stroke="#f59e0b"/><rect x="28" y="38" width="142" height="72" fill="rgba(14,165,233,0.2)" stroke="#38bdf8"/><rect x="28" y="110" width="142" height="18" fill="rgba(245,158,11,0.28)" stroke="#f59e0b"/><line x1="99" y1="74" x2="99" y2="42" stroke="#10b981" stroke-width="2.2"/><line x1="99" y1="74" x2="99" y2="106" stroke="#10b981" stroke-width="2.2"/><text x="34" y="145" fill="#6ee7b7" font-size="10.5" font-family="monospace">Doble: H_dr = H/2 (4× rápido)</text><rect x="210" y="20" width="142" height="18" fill="rgba(245,158,11,0.28)" stroke="#f59e0b"/><rect x="210" y="38" width="142" height="72" fill="rgba(14,165,233,0.2)" stroke="#38bdf8"/><rect x="210" y="110" width="142" height="18" fill="#334155" stroke="#64748b"/><line x1="281" y1="108" x2="281" y2="42" stroke="#f59e0b" stroke-width="2.2"/><text x="216" y="145" fill="#fcd34d" font-size="10.5" font-family="monospace">Simple: H_dr = H (roca abajo)</text><text x="242" y="123" fill="#cbd5e1" font-size="9.5" font-family="monospace">Roca imp.</text></svg>`,
      pieDiagrama: 'El tiempo de consolidación crece con H_dr²: drenar por ambas caras reduce el tiempo a una cuarta parte.',
      teoria: {
        enPalabrasSimples:
          'Saber que un edificio se asentará 15 cm no basta: necesitamos saber si ocurrirá en 6 meses (durante la obra) o en 25 años. El tiempo de consolidación depende del cuadrado de la distancia máxima que recorre una gota de agua para escapar del estrato arcilloso (H_dr²): duplicar el espesor cuadruplica los años de espera.',
        formulas: [
          {
            nombre: 'Factor tiempo de Terzaghi y grado de consolidación promedio U',
            expresion: 'T_v = (c_v · t) / H_dr²   ⇒   t = (T_v · H_dr²) / c_v',
            variables: 'c_v: coeficiente de consolidación (m²/año o cm²/s); H_dr: trayectoria máxima de drenaje (H/2 drenaje doble; H drenaje simple); U: grado de consolidación (%).',
            equivalenciaIngles: 'Valores memorables de Tv: U = 50% → Tv = 0.197; U = 90% → Tv = 0.848. Para U ≤ 60%: Tv ≈ (π/4)·(U/100)².'
          }
        ],
        trampaExamen:
          'Sustituir H completo cuando el estrato tiene arena permeable arriba y abajo (drenaje doble → H_dr = H/2), lo que multiplica por 4 el tiempo calculado.',
        aplicacionLab:
          'Cuando el tiempo natural de consolidación es demasiado largo (ej. aeropuertos o terraplenes costeros), se hincan drenes verticales prefabricados (PVD) con precarga para acortar radicalmente H_dr.'
      },
      ejemploResuelto: {
        titulo: 'Tiempo para alcanzar 50% de consolidación con drenaje doble',
        enunciado: 'Una capa de arcilla de H = 4.0 m entre dos estratos de arena tiene c_v = 0.80 m²/año. Calcula el tiempo para U = 50% (T₅₀ = 0.197).',
        datos: ['H = 4.0 m (drenaje doble → H_dr = 2.0 m)', 'c_v = 0.80 m²/año', 'T₅₀ = 0.197'],
        pasos: [
          'Al existir arena arriba y abajo, el agua escapa por ambas caras: H_dr = 4.0 / 2 = 2.0 m.',
          'Despejamos t = (T₅₀ · H_dr²) / c_v = (0.197 × 2.0²) / 0.80 = 0.788 / 0.80 = 0.985 años (~11.8 meses).'
        ],
        resultadoFinal: 't₅₀ = 0.99 años (~12 meses)'
      },
      ejercicios: [
        {
          id: 'sue-t8-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Tiempo para 50% de consolidación (drenaje doble)',
          enunciado: 'Estrato de arcilla de H = 6.0 m drenando por arriba y por abajo (drenaje doble) con c_v = 1.50 m²/año.',
          datos: ['H = 6.0 m → H_dr = 3.0 m', 'c_v = 1.50 m²/año', 'T₅₀ = 0.197'],
          pregunta: 'Calcula el tiempo t₅₀ para alcanzar U = 50% en años.',
          unidad: 'años',
          respuestaCorrecta: 1.18,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.04,
          pistas: [
            { nivel: 1, titulo: 'H_dr', texto: 'Drenaje doble → H_dr = 6.0 / 2 = 3.0 m.' },
            { nivel: 2, titulo: 'Ecuación', texto: 't = (T₅₀ · H_dr²) / c_v.' },
            { nivel: 3, titulo: 'Cálculo', texto: '(0.197 × 9) / 1.50.' }
          ],
          solucion: ['t₅₀ = (0.197 × 3.0²) / 1.50 = 1.773 / 1.50 = 1.18 años.']
        },
        {
          id: 'sue-t8-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Tiempo para 90% de consolidación (drenaje simple)',
          enunciado: 'Estrato de arcilla de H = 4.0 m apoyado sobre roca impermeable (drena solo hacia arriba) con c_v = 2.0 m²/año.',
          datos: ['H = 4.0 m (drenaje simple → H_dr = 4.0 m)', 'c_v = 2.0 m²/año', 'T₉₀ = 0.848'],
          pregunta: 'Calcula el tiempo t₉₀ para alcanzar U = 90% en años.',
          unidad: 'años',
          respuestaCorrecta: 6.78,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.1,
          pistas: [
            { nivel: 1, titulo: 'H_dr', texto: 'Roca abajo = drenaje simple → H_dr = H = 4.0 m.' },
            { nivel: 2, titulo: 'Ecuación', texto: 't₉₀ = (0.848 × 4.0²) / 2.0.' },
            { nivel: 3, titulo: 'Cálculo', texto: '0.848 × 16 / 2 = 0.848 × 8.' }
          ],
          solucion: ['t₉₀ = (0.848 × 16) / 2.0 = 6.78 años.']
        },
        {
          id: 'sue-t8-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Efecto del espesor y drenes verticales en el tiempo',
          enunciado: 'Un laboratorio mide que una probeta de 2 cm (drenaje doble) tarda 15 minutos en alcanzar U = 50%. En campo la misma arcilla tiene 4 m de espesor (drenaje doble).',
          datos: ['t ∝ H_dr²'],
          pregunta: '¿Por qué tarda años en campo lo que tardó minutos en el laboratorio?',
          opciones: [
            { id: 'a', texto: 'Porque el tiempo crece proporcional al CUADRADO de la trayectoria de drenaje H_dr² (relación 200² = 40,000 veces más lento).' },
            { id: 'b', texto: 'Porque crece linealmente con H_dr.' },
            { id: 'c', texto: 'Porque la gravedad es menor en campo.' },
            { id: 'd', texto: 'Porque Tv cambia entre campo y laboratorio.' }
          ],
          respuestaCorrecta: 'a',
          pistas: [
            { nivel: 1, titulo: 'Escalamiento', texto: 't_campo / t_lab = (H_dr,campo / H_dr,lab)².' },
            { nivel: 2, titulo: 'Razón de espesores', texto: '400 cm / 2 cm = 200 → 200² = 40,000.' },
            { nivel: 3, titulo: 'Aceleración', texto: 'Drenes verticales reducen H_dr horizontal a ~1–2 m.' }
          ],
          solucion: ['La ley cuadrática H_dr² multiplica el tiempo por (200)² = 40,000 (~1.14 años). Opción correcta: (a).']
        }
      ],
      quiz: [
        { id: 'sue-t8-q1', pregunta: 'Para U = 50% y U = 90%, los factores tiempo Tv valen respectivamente:', opciones: ['0.197 y 0.848', '0.50 y 0.90', '1.0 y 2.0', '0.05 y 0.10'], correcta: 0, explicacion: 'Son los dos valores de referencia más usados en exámenes de consolidación.' },
        { id: 'sue-t8-q2', pregunta: 'Si el asentamiento final calculado es Sc = 20 cm, ¿cuánto se habrá asentado al alcanzarse U = 50%?', opciones: ['5 cm', '10 cm', '15 cm', '20 cm'], correcta: 1, explicacion: 'S(t) = U · S_c = 0.50 × 20 = 10 cm.' },
        { id: 'sue-t8-q3', pregunta: '¿Qué parámetro del suelo gobierna qué tan rápido drena durante la consolidación?', opciones: ['El coeficiente de consolidación c_v.', 'Solo el color.', 'El ángulo de fricción φ\'.', 'El peso de la zapata.'], correcta: 0, explicacion: 'c_v = k / (m_v · γ_w) controla directamente la velocidad del proceso.' }
      ]
    },

    /* ===================== CAPÍTULO 9 (EXTRA 4) ===================== */
    {
      id: 'sue-t9',
      numero: 9,
      titulo: 'Prueba triaxial y criterio de Mohr-Coulomb (UU, CU, CD)',
      resumen: 'Cámara triaxial, esfuerzo desviador Δσd, parámetros totales vs. efectivos y selección del ensayo según obra.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Probeta cilíndrica en cámara triaxial bajo sigma 3 y desviador"><rect x="46" y="34" width="66" height="88" rx="4" fill="rgba(245,158,11,0.26)" stroke="#f59e0b" stroke-width="2"/><line x1="79" y1="8" x2="79" y2="30" stroke="#fb7185" stroke-width="3"/><polygon points="79,34 73,24 85,24" fill="#fb7185"/><line x1="20" y1="78" x2="42" y2="78" stroke="#38bdf8" stroke-width="2.2"/><polygon points="45,78 36,73 36,83" fill="#38bdf8"/><line x1="138" y1="78" x2="116" y2="78" stroke="#38bdf8" stroke-width="2.2"/><polygon points="113,78 122,73 122,83" fill="#38bdf8"/><text x="90" y="22" fill="#fda4af" font-size="10.5" font-family="monospace">σ₁=σ₃+Δσ_d</text><text x="16" y="68" fill="#7dd3fc" font-size="10.5" font-family="monospace">σ₃</text><line x1="175" y1="126" x2="355" y2="126" stroke="#64748b" stroke-width="1.6"/><line x1="175" y1="22" x2="175" y2="126" stroke="#64748b" stroke-width="1.6"/><path d="M210 126 A45 45 0 0 1 300 126" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><line x1="175" y1="126" x2="330" y2="36" stroke="#f59e0b" stroke-width="2"/><text x="200" y="142" fill="#cbd5e1" font-size="10" font-family="monospace">σ\'₃</text><text x="292" y="142" fill="#cbd5e1" font-size="10" font-family="monospace">σ\'₁</text><text x="192" y="42" fill="#6ee7b7" font-size="10.5" font-family="monospace">sen φ\' = (σ\'₁−σ\'₃)/(σ\'₁+σ\'₃)</text></svg>`,
      pieDiagrama: 'Probeta en cámara triaxial (confinamiento σ₃ + desviador Δσ_d) y círculo de falla tangente a la envolvente.',
      teoria: {
        enPalabrasSimples:
          'En la cámara triaxial envolvemos una probeta cilíndrica de suelo en una membrana de látex dentro de agua presurizada (σ₃, simulando la profundidad) y luego la aplastamos verticalmente con un pistón (esfuerzo desviador Δσ_d) hasta que falla. Controlando una válvula de drenaje reproducimos si la obra carga rápido (UU) o despacio a largo plazo (CD).',
        formulas: [
          {
            nombre: 'Relaciones triaxiales en la falla (arena c\' = 0 y arcilla UU φ_u = 0)',
            expresion: 'σ₁ = σ₃ + Δσ_d   |   Arena (c\'=0): sen(φ\') = (σ\'₁ − σ\'₃) / (σ\'₁ + σ\'₃)   |   Arcilla UU: s_u = Δσ_d / 2',
            variables: 'σ₃: presión de cámara (confinamiento); Δσ_d: esfuerzo desviador en falla; s_u (c_u): resistencia al corte no drenada (kPa).',
            equivalenciaIngles: 'Ángulo del plano de falla respecto a la horizontal: θ_f = 45° + φ\'/2.'
          }
        ],
        trampaExamen:
          'Usar Δσ_d directamente como σ₁ sin sumarle el confinamiento σ₃ (¡σ₁ = σ₃ + Δσ_d!), o usar parámetros de ensayo UU para estabilidad a largo plazo de un talud excavado.',
        aplicacionLab:
          'UU simula construcción rápida sobre arcilla saturada; CU (con medición de u) obtiene c\' y φ\' en horas sin esperar días; CD simula drenaje total a largo plazo.'
      },
      ejemploResuelto: {
        titulo: 'Ángulo de fricción interna desde triaxial CD en arena',
        enunciado: 'Una arena limpia (c\' = 0) ensayada en triaxial CD con σ\'₃ = 100 kPa falla con Δσ_d = 200 kPa. Calcula σ\'₁ y φ\'.',
        datos: ['c\' = 0, σ\'₃ = 100 kPa', 'Δσ_d = 200 kPa'],
        pasos: [
          'Esfuerzo principal mayor: σ\'₁ = σ\'₃ + Δσ_d = 100 + 200 = 300 kPa.',
          'Aplicamos sen(φ\') = (σ\'₁ − σ\'₃) / (σ\'₁ + σ\'₃) = (300 − 100) / (300 + 100) = 200 / 400 = 0.50.',
          'Arcoseno: φ\' = arcsen(0.50) = 30.0°.'
        ],
        resultadoFinal: 'σ\'₁ = 300 kPa   |   φ\' = 30.0°'
      },
      ejercicios: [
        {
          id: 'sue-t9-e1',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Ángulo φ\' en ensayo triaxial drenado (CD)',
          enunciado: 'Una arena sin cohesión (c\' = 0) con confinamiento σ\'₃ = 120 kPa falla al alcanzar un desviador Δσ_d = 300 kPa.',
          datos: ['c\' = 0', 'σ\'₃ = 120 kPa', 'Δσ_d = 300 kPa'],
          pregunta: 'Calcula el ángulo de fricción interna efectivo φ\' en grados (°).',
          unidad: '°',
          respuestaCorrecta: 33.75,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.3,
          pistas: [
            { nivel: 1, titulo: 'σ\'₁', texto: 'σ\'₁ = 120 + 300 = 420 kPa.' },
            { nivel: 2, titulo: 'Seno', texto: 'sen(φ\') = (420 − 120)/(420 + 120) = 300 / 540 = 0.5556.' },
            { nivel: 3, titulo: 'Arcoseno', texto: 'arcsen(0.5556) en grados.' }
          ],
          solucion: ['σ\'₁ = 420 kPa; sen(φ\') = 300/540 = 0.5556 → φ\' = 33.75°.']
        },
        {
          id: 'sue-t9-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Resistencia no drenada su en ensayo triaxial UU',
          enunciado: 'Una probeta de arcilla saturada en ensayo UU (φ_u = 0) bajo σ₃ = 100 kPa falla con Δσ_d = 90 kPa.',
          datos: ['Arcilla saturada UU (φ_u = 0)', 'σ₃ = 100 kPa', 'Δσ_d = 90 kPa'],
          pregunta: 'Calcula la resistencia al corte no drenada s_u (= c_u) en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 45.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            { nivel: 1, titulo: 'Radio del círculo', texto: 'En envolvente horizontal (φ_u = 0), s_u es igual al radio del círculo de Mohr.' },
            { nivel: 2, titulo: 'Fórmula', texto: 's_u = (σ₁ − σ₃)/2 = Δσ_d / 2.' },
            { nivel: 3, titulo: 'Cálculo', texto: '90 / 2.' }
          ],
          solucion: ['s_u = Δσ_d / 2 = 90 / 2 = 45.0 kPa.']
        },
        {
          id: 'sue-t9-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Selección de ensayo triaxial según condición de obra',
          enunciado: 'Debes evaluar la estabilidad INMEDIATA (corto plazo, al terminar de construir en pocos días) de un terraplén levantado rápidamente sobre una arcilla blanda saturada.',
          datos: ['Carga rápida sobre arcilla saturada de muy baja permeabilidad', 'El agua no tiene tiempo de drenar durante la obra'],
          pregunta: '¿Qué tipo de ensayo triaxial reproduce mejor la condición crítica a corto plazo?',
          opciones: [
            { id: 'a', texto: 'Ensayo CD (consolidado-drenado).' },
            { id: 'b', texto: 'Ensayo UU (no consolidado-no drenado, con parámetro s_u).' },
            { id: 'c', texto: 'Ensayo de tamizado por mallas.' },
            { id: 'd', texto: 'Proctor Modificado.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Drenaje', texto: 'En construcción rápida sobre arcilla saturada no hay consolidación ni drenaje.' },
            { nivel: 2, titulo: 'Parámetro', texto: 'Rige la resistencia no drenada s_u.' },
            { nivel: 3, titulo: 'Largo plazo', texto: 'A largo plazo o en arenas se usan parámetros efectivos (CD o CU con u).' }
          ],
          solucion: ['Sin drenaje durante carga rápida sobre arcilla saturada, corresponde el ensayo UU. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t9-q1', pregunta: '¿Por qué el ensayo CU con medición de presión de poro es tan popular en laboratorios para arcillas?', opciones: ['Permite obtener parámetros efectivos c\' y φ\' mucho más rápido que un ensayo CD.', 'No necesita cámara.', 'Da siempre φ\' = 0.', 'Solo sirve para gravas.'], correcta: 0, explicacion: 'Al medir Δu durante el corte se restan presiones de poro y se grafican círculos efectivos en mucho menos tiempo.' },
        { id: 'sue-t9-q2', pregunta: 'El ángulo que forma el plano de falla respecto al plano principal mayor horizontal en una probeta triaxial es:', opciones: ['45° − φ\'/2', '45° + φ\'/2', '90°', 'φ\''], correcta: 1, explicacion: 'De la geometría del Círculo de Mohr resulta θ_f = 45° + φ\'/2.' },
        { id: 'sue-t9-q3', pregunta: 'La prueba de compresión simple (no confinada, σ₃ = 0) en una arcilla saturada da s_u igual a:', opciones: ['q_u / 2', 'q_u', '2·q_u', '0'], correcta: 0, explicacion: 'Es un caso particular de UU con σ₃ = 0, por lo que s_u = q_u / 2.' }
      ]
    },

    /* ===================== CAPÍTULO 10 (EXTRA 5) ===================== */
    {
      id: 'sue-t10',
      numero: 10,
      titulo: 'Empujes de tierras (Rankine: reposo, activo y pasivo)',
      resumen: 'Coeficientes K0, Ka y Kp, diagramas triangulares de empuje, efecto de sobrecarga y drenaje en muros.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Muro de contención y diagrama triangular de empuje activo Rankine"><polygon points="62,24 90,24 90,124 114,124 114,140 44,140 44,124 62,124" fill="#475569" stroke="#94a3b8" stroke-width="1.6"/><rect x="90" y="24" width="248" height="100" fill="rgba(245,158,11,0.14)"/><line x1="90" y1="24" x2="338" y2="24" stroke="#f59e0b" stroke-width="1.8"/><polygon points="90,24 90,124 196,124" fill="rgba(56,189,248,0.24)" stroke="#38bdf8" stroke-width="2"/><line x1="176" y1="91" x2="98" y2="91" stroke="#fb7185" stroke-width="3"/><polygon points="92,91 104,85 104,97" fill="#fb7185"/><text x="184" y="95" fill="#fda4af" font-size="11.5" font-family="monospace" font-weight="700">P_a = ½·Ka·γ·H²</text><text x="202" y="116" fill="#7dd3fc" font-size="10.5" font-family="monospace">Aplicado a H/3</text><text x="184" y="54" fill="#fde68a" font-size="10.5" font-family="monospace">Ka = tan²(45°−φ\'/2)</text></svg>`,
      pieDiagrama: 'Empuje activo triangular sobre muro vertical liso (c\'=0): resultante P_a aplicada a H/3 desde la base.',
      teoria: {
        enPalabrasSimples:
          'Si un muro de sótano es totalmente rígido y no se mueve ni un milímetro, siente el empuje en reposo (K₀). Si un muro de contención cede ligeramente alejándose del relleno, el suelo se acomoda ayudándose con su fricción interna y empuja menos (empuje activo Ka). Si empujas el muro CONTRA el suelo, éste se defiende con fuerza enorme (empuje pasivo Kp).',
        formulas: [
          {
            nombre: 'Coeficientes de Rankine y Jaky (suelo granular c\' = 0, relleno horizontal)',
            expresion: 'K_a = tan²(45° − φ\'/2) = (1 − sen φ\')/(1 + sen φ\')   |   K_p = 1/K_a   |   K₀ = 1 − sen φ\'',
            variables: 'Empuje total (sin agua ni sobrecarga): P_a = ½ · K_a · γ · H² (kN/m de muro), aplicado a H/3 desde la base.',
            equivalenciaIngles: 'Con sobrecarga uniforme q en superficie, se suma un rectángulo de presión Δσ_h = K_a · q (fuerza K_a·q·H a H/2).'
          }
        ],
        trampaExamen:
          'Olvidar la presión hidrostática del agua cuando no hay drenaje (el agua tiene K = 1.0, NO Ka, así que el agua empuja 3 veces más que una arena seca con φ\' = 30°!).',
        aplicacionLab:
          'En obra es obligatorio colocar lloraderos (barbacanas) y filtro de grava/geotextil tras todo muro de contención para evitar la acumulación de agua.'
      },
      ejemploResuelto: {
        titulo: 'Empuje activo de Rankine en muro de 4.0 m',
        enunciado: 'Un muro vertical liso de H = 4.0 m retiene arena seca (c\' = 0, φ\' = 30°, γ = 18 kN/m³). Calcula Ka, P_a y el momento de volteo en la base.',
        datos: ['H = 4.0 m, γ = 18 kN/m³', 'φ\' = 30°, c\' = 0'],
        pasos: [
          'Coeficiente activo: K_a = (1 − sen 30°) / (1 + sen 30°) = 0.5 / 1.5 = 0.3333.',
          'Empuje activo total: P_a = 0.5 × 0.3333 × 18 × 4.0² = 48.0 kN/m.',
          'Brazo de palanca = H/3 = 1.333 m → Momento de volteo M_v = 48.0 × 1.333 = 64.0 kN·m/m.'
        ],
        resultadoFinal: 'Ka = 0.333   |   P_a = 48.0 kN/m   |   M_v = 64.0 kN·m/m'
      },
      ejercicios: [
        {
          id: 'sue-t10-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Empuje activo en muro de contención de 5.0 m',
          enunciado: 'Muro de contención vertical de H = 5.0 m retiene arena granular seca (c\' = 0, φ\' = 30°, γ = 18.0 kN/m³).',
          datos: ['H = 5.0 m', 'φ\' = 30° → Ka = 1/3', 'γ = 18.0 kN/m³'],
          pregunta: 'Calcula el empuje activo total P_a por metro de muro en kN/m.',
          unidad: 'kN/m',
          respuestaCorrecta: 75.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.8,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'P_a = 0.5 · Ka · γ · H².' },
            { nivel: 2, titulo: 'Ka', texto: 'Para φ\' = 30°, Ka = 1/3 ≈ 0.3333.' },
            { nivel: 3, titulo: 'Cálculo', texto: '0.5 × (1/3) × 18 × 25 = 3 × 25.' }
          ],
          solucion: ['P_a = 0.5 × (1/3) × 18.0 × 5.0² = 75.0 kN/m.']
        },
        {
          id: 'sue-t10-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Empuje en reposo sobre muro de sótano rígido',
          enunciado: 'Un muro rígido de sótano apuntalado de H = 4.0 m retiene arena seca (φ\' = 30°, γ = 18.0 kN/m³). Usa K₀ = 1 − sen φ\'.',
          datos: ['H = 4.0 m, γ = 18.0 kN/m³', 'φ\' = 30° → K₀ = 0.50'],
          pregunta: 'Calcula el empuje total en reposo P₀ en kN/m.',
          unidad: 'kN/m',
          respuestaCorrecta: 72.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.8,
          pistas: [
            { nivel: 1, titulo: 'Jaky', texto: 'K₀ = 1 − sen(30°) = 0.50.' },
            { nivel: 2, titulo: 'Empuje', texto: 'P₀ = 0.5 · K₀ · γ · H².' },
            { nivel: 3, titulo: 'Cálculo', texto: '0.5 × 0.50 × 18.0 × 16.' }
          ],
          solucion: ['K₀ = 0.50; P₀ = 0.5 × 0.50 × 18 × 16 = 72.0 kN/m (50% mayor que el activo).']
        },
        {
          id: 'sue-t10-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Orden de coeficientes y efecto del agua tras el muro',
          enunciado: 'Al comparar los tres estados de empuje lateral de un mismo suelo granular (activo, reposo y pasivo):',
          datos: ['Ka = (1−sen φ)/(1+sen φ)', 'K₀ = 1 − sen φ', 'Kp = 1/Ka'],
          pregunta: '¿Qué desigualdad es siempre verdadera y por qué fallan tantos muros cuando se tapan los drenes?',
          opciones: [
            { id: 'a', texto: 'Kp < K₀ < Ka; el agua reduce el empuje.' },
            { id: 'b', texto: 'Ka < K₀ < Kp; si se acumula agua, la presión hidrostática (con K = 1) más el suelo sumergido elevan drásticamente el empuje total.' },
            { id: 'c', texto: 'Ka = K₀ = Kp = 1.' },
            { id: 'd', texto: 'El agua empuja multiplicada por Ka.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Ejemplo φ=30°', texto: 'Ka = 0.33 < K₀ = 0.50 < Kp = 3.0.' },
            { nivel: 2, titulo: 'Empuje del agua', texto: 'El agua no tiene fricción interna: su coeficiente lateral es siempre 1.0.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['Siempre Ka < K₀ < Kp, y el agua sin drenar ejerce empuje hidrostático completo (K = 1). Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t10-q1', pregunta: 'Para una arena con φ\' = 30°, ¿cuánto vale el coeficiente de empuje PASIVO Kp de Rankine?', opciones: ['0.33', '0.50', '1.00', '3.00'], correcta: 3, explicacion: 'Kp = (1 + sen 30°)/(1 − sen 30°) = 1.5 / 0.5 = 3.0.' },
        { id: 'sue-t10-q2', pregunta: '¿A qué altura desde la base actúa la resultante del empuje activo de un relleno seco sin sobrecarga?', opciones: ['H/2', 'H/3', '2H/3', 'En la corona.'], correcta: 1, explicacion: 'Es el centroide del diagrama triangular de presiones.' },
        { id: 'sue-t10-q3', pregunta: 'En un muro de sótano rígido impedido de girar por las losas de entrepiso, debe diseñarse con:', opciones: ['Empuje activo Ka.', 'Empuje en reposo K₀.', 'Empuje pasivo Kp.', 'Sin empuje.'], correcta: 1, explicacion: 'Sin deformación lateral no se moviliza el estado activo; actúa el estado en reposo.' }
      ]
    },

    /* ===================== CAPÍTULO 11 (EXTRA 6) ===================== */
    {
      id: 'sue-t11',
      numero: 11,
      titulo: 'Capacidad de carga superficial (Terzaghi)',
      resumen: 'Superficies de falla de Terzaghi, factores Nc, Nq y Nγ, factores de forma y capacidad admisible.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zonas de falla por capacidad de carga bajo zapata según Terzaghi"><line x1="25" y1="42" x2="355" y2="42" stroke="#94a3b8" stroke-width="1.8"/><rect x="148" y="64" width="84" height="14" fill="#f59e0b"/><rect x="180" y="22" width="20" height="42" fill="#cbd5e1"/><polygon points="148,78 232,78 190,114" fill="rgba(245,158,11,0.25)" stroke="#f59e0b" stroke-width="1.6"/><path d="M190 114 Q130 132 76 42" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3"/><path d="M190 114 Q250 132 304 42" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3"/><text x="34" y="64" fill="#cbd5e1" font-size="10.5" font-family="monospace">D_f</text><text x="176" y="96" fill="#fde68a" font-size="10" font-family="monospace">Cuña</text><text x="58" y="148" fill="#bae6fd" font-size="11" font-family="monospace">q_u = c\'·Nc + q·Nq + ½·γ·B·Nγ   |   q_adm = q_u / FS</text></svg>`,
      pieDiagrama: 'Mecanismo de falla general de Terzaghi: cuña activa bajo zapata, espiral logarítmica y cuñas pasivas.',
      teoria: {
        enPalabrasSimples:
          'Si pisas lodo con tacón de aguja te hundes, pero con botas anchas caminas firme: al sobrecargar una zapata, el suelo bajo ella empuja hacia abajo una cuña triangular que desplaza al terreno lateral hacia afuera y hacia arriba. Terzaghi sumó tres defensas del suelo: su cohesión (c\'·Nc), el peso del terreno vecino encima del desplante (q·Nq) y el peso de la cuña de falla (½·γ·B·Nγ).',
        formulas: [
          {
            nombre: 'Ecuación de Terzaghi (zapata corrida, cuadrada y circular)',
            expresion: 'Corrida: q_u = c\'·N_c + q·N_q + 0.5·γ·B·N_γ   |   Cuadrada: q_u = 1.3·c\'·N_c + q·N_q + 0.4·γ·B·N_γ',
            variables: 'q = γ·D_f: sobrecarga al nivel de desplante (kPa); B: ancho de zapata (m); N_c, N_q, N_γ: factores adimensionales función solo de φ\'.',
            equivalenciaIngles: 'Capacidad admisible: q_adm = q_u / FS (típico FS = 3.0). Para arcilla saturada UU (φ_u = 0): N_c = 5.7, N_q = 1.0, N_γ = 0.'
          }
        ],
        trampaExamen:
          'Olvidar que en arcillas puras (φ_u = 0) N_γ = 0 (el tercer término desaparece y la capacidad NO aumenta al hacer más ancha la zapata), o no reducir γ a γ\' sumergido cuando el NAF sube al nivel de la zapata.',
        aplicacionLab:
          'En diseño geotécnico de edificios se revisan siempre dos límites: falla por corte (Terzaghi/Meyerhof con FS ≥ 3) y asentamiento tolerable (≤ 2.5 cm en zapatas aisladas).'
      },
      ejemploResuelto: {
        titulo: 'Capacidad última y admisible de zapata corrida',
        enunciado: 'Zapata corrida B = 1.50 m, D_f = 1.0 m en suelo c\' = 15 kPa, φ\' = 25°, γ = 18 kN/m³ (Nc = 25.13, Nq = 12.72, Nγ = 8.34). Halla q_u y q_adm (FS = 3).',
        datos: ['B = 1.50 m, D_f = 1.0 m → q = 18.0 kPa', 'c\' = 15 kPa, γ = 18 kN/m³', 'Nc = 25.13, Nq = 12.72, Nγ = 8.34'],
        pasos: [
          'Término cohesivo: 15 × 25.13 = 376.95 kPa.',
          'Término de sobrecarga: 18.0 × 12.72 = 228.96 kPa.',
          'Término de ancho/peso: 0.5 × 18 × 1.50 × 8.34 = 112.59 kPa.',
          'Suma q_u = 718.50 kPa → Capacidad admisible q_adm = 718.50 / 3 = 239.5 kPa.'
        ],
        resultadoFinal: 'q_u = 718.5 kPa   |   q_adm = 239.5 kPa'
      },
      ejercicios: [
        {
          id: 'sue-t11-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Capacidad de carga última de zapata corrida',
          enunciado: 'Zapata corrida de B = 2.0 m y desplante D_f = 1.20 m sobre arena limosa (γ = 18.0 kN/m³, c\' = 10 kPa; Nc = 30.14, Nq = 18.40, Nγ = 15.67).',
          datos: ['B = 2.0 m, D_f = 1.20 m', 'γ = 18.0 kN/m³, c\' = 10 kPa', 'Nc = 30.14, Nq = 18.40, Nγ = 15.67'],
          pregunta: 'Calcula la capacidad de carga última q_u de Terzaghi en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 980.9,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 5.0,
          pistas: [
            { nivel: 1, titulo: 'Sobrecarga q', texto: 'q = γ·D_f = 18.0 × 1.20 = 21.6 kPa.' },
            { nivel: 2, titulo: 'Tres términos', texto: '10(30.14) + 21.6(18.40) + 0.5(18)(2)(15.67).' },
            { nivel: 3, titulo: 'Suma', texto: '301.4 + 397.44 + 282.06.' }
          ],
          solucion: ['q_u = 301.4 + 397.44 + 282.06 = 980.90 kPa.']
        },
        {
          id: 'sue-t11-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Zapata cuadrada en arcilla saturada (φu = 0)',
          enunciado: 'Zapata cuadrada (B = 2.0 m, D_f = 1.0 m) sobre arcilla saturada en corto plazo (φ_u = 0 → Nc = 5.7, Nq = 1.0, Nγ = 0; c_u = 45 kPa, γ = 18.0 kN/m³). Usa FS = 3.0.',
          datos: ['Cuadrada: q_u = 1.3·c_u·Nc + γ·D_f·Nq', 'c_u = 45 kPa, γ = 18.0 kN/m³, D_f = 1.0 m', 'Nc = 5.7, Nq = 1.0, FS = 3.0'],
          pregunta: 'Calcula la capacidad de carga admisible q_adm = q_u / FS en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 117.15,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            { nivel: 1, titulo: 'Término cohesivo', texto: '1.3 × 45 × 5.7 = 333.45 kPa.' },
            { nivel: 2, titulo: 'q_u total', texto: '333.45 + 18.0(1.0)(1.0) = 351.45 kPa.' },
            { nivel: 3, titulo: 'Admisible', texto: 'Divide 351.45 entre FS = 3.0.' }
          ],
          solucion: ['q_u = 333.45 + 18.0 = 351.45 kPa → q_adm = 351.45 / 3 = 117.15 kPa.']
        },
        {
          id: 'sue-t11-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Efecto del nivel freático en la capacidad de carga',
          enunciado: 'Una zapata sobre arena limpia (c\' = 0) fue calculada en condición seca, pero posteriormente el nivel freático sube hasta el desplante de la zapata.',
          datos: ['Arena limpia: q_u = q·Nq + 0.5·γ·B·Nγ', 'γ\' = γ_sat − γ_w ≈ 0.5·γ'],
          pregunta: '¿Qué le sucede a la capacidad de carga bajo la zapata cuando sube el agua?',
          opciones: [
            { id: 'a', texto: 'Aumenta porque el agua lubrica los granos.' },
            { id: 'b', texto: 'Disminuye significativamente (hasta ~50% en arenas si el NAF llega a superficie) porque debe sustituirse γ por γ\' sumergido.' },
            { id: 'c', texto: 'No cambia.' },
            { id: 'd', texto: 'Se vuelve infinita.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Peso sumergido', texto: 'Debajo del NAF rige γ\' = γ_sat − γ_w ≈ mitad de γ.' },
            { nivel: 2, titulo: 'Impacto en arenas', texto: 'En arenas los términos q·Nq y 0.5·γ·B·Nγ son el 100% de la capacidad.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'El agua reduce drásticamente q_u.' }
          ],
          solucion: ['El empuje del agua reduce γ a γ\', pudiendo cortar a la mitad la capacidad de carga en arenas. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'sue-t11-q1', pregunta: 'Los factores Nc, Nq y Nγ de Terzaghi dependen exclusivamente de:', opciones: ['El ancho B.', 'El ángulo de fricción interna φ\'.', 'El desplante D_f.', 'El factor de seguridad.'], correcta: 1, explicacion: 'Son funciones trigonométricas exclusivas de φ\'.' },
        { id: 'sue-t11-q2', pregunta: '¿Qué tipo de falla ocurre en suelos muy sueltos o arcillas muy blandas donde la zapata se hunde casi verticalmente sin levantar el suelo lateral?', opciones: ['Falla general por corte.', 'Falla por punzonamiento.', 'Falla por pandeo.', 'Falla por torsión.'], correcta: 1, explicacion: 'En suelos muy compresibles la falla se localiza por punzonamiento sin abultamiento en superficie.' },
        { id: 'sue-t11-q3', pregunta: '¿Cuál es el factor de seguridad mínimo habitual contra falla por capacidad de carga en cimentaciones superficiales?', opciones: ['FS = 1.0', 'FS = 1.2', 'FS = 3.0', 'FS = 0.5'], correcta: 2, explicacion: 'Debido a la variabilidad natural del suelo se usa normalmente FS ≥ 3.0.' }
      ]
    }
  ]
});
