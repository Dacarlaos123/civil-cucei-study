/* CivilCUCEI Study — Mecánica de Suelos I */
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
    'Relaciones volumétrico-gravimétricas, granulometría, límites de Atterberg, clasificación SUCS, compactación, permeabilidad, esfuerzos efectivos, consolidación y resistencia al corte.',
  bibliografia: [
    'Juárez Badillo, E. & Rico Rodríguez, A. — Mecánica de Suelos, Tomo 1: Fundamentos de la Mecánica de Suelos (Limusa).',
    'Das, Braja M. — Fundamentos de Ingeniería Geotécnica (Cengage Learning).',
    'Lambe, T. W. & Whitman, R. V. — Mecánica de Suelos (Limusa).'
  ],
  temas: [
    {
      id: 'sue-t1',
      numero: 1,
      titulo: 'Fases del suelo y relaciones volumétrico-gravimétricas (e, n, w, S, Gs)',
      resumen: 'Diagrama de tres fases (sólidos, agua y aire), relación de vacíos, porosidad, humedad y saturación.',
      teoria: {
        enPalabrasSimples:
          'Un puño de suelo natural no es un bloque macizo: es como una esponja llena de granitos minerales (sólidos) cuyos huecos están parcialmente ocupados por agua y aire. Dibujar el diagrama de tres fases separando volúmenes a la izquierda y pesos a la derecha convierte cualquier problema geotécnico en simples sumas, restas y reglas de tres.',
        formulas: [
          {
            nombre: 'Relaciones básicas de volumen y peso',
            expresion: 'e = V_v / V_s   |   n = V_v / V_m = e / (1 + e)   |   w = (W_w / W_s) × 100%   |   S = (V_w / V_v) × 100%',
            variables: 'V_v: volumen de vacíos; V_s: volumen de sólidos; V_m: volumen total; W_w: peso del agua; W_s: peso de sólidos secos; e: relación de vacíos; n: porosidad; w: contenido de agua; S: grado de saturación.',
            equivalenciaIngles: 'γ_w = 9.81 kN/m³ = 1.0 g/cm³ = 62.4 lb/ft³ · 1 t/m³ ≈ 9.81 kN/m³ (en Juárez Badillo es muy común usar g/cm³ y t/m³).'
          },
          {
            nombre: 'Identidad fundamental y pesos volumétricos',
            expresion: 'S · e = w · G_s   |   γ_d = γ_m / (1 + w)   |   V_s = W_s / (G_s · γ_w)',
            variables: 'G_s: densidad relativa de sólidos (suele estar entre 2.60 y 2.75); γ_m: peso volumétrico húmedo (W_m/V_m); γ_d: peso volumétrico seco (W_s/V_m).',
            equivalenciaIngles: 'En S·e = w·G_s, tanto S como w deben usarse en forma decimal (o ambos en porcentaje).'
          }
        ],
        trampaExamen:
          'Calcular el contenido de agua dividiendo W_w entre el peso húmedo total W_m en lugar del peso SECO W_s, o sustituir w = 24 en lugar de 0.24 dentro de γ_d = γ_m / (1 + w).',
        aplicacionLab:
          'En el Laboratorio de Geotecnia del CUCEI se determina w por secado en horno a 110 ± 5 °C durante 24 horas y G_s mediante el picnómetro calibrado (matraz aforado).'
      },
      ejercicios: [
        {
          id: 'sue-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Relación de vacíos desde una muestra inalterada',
          enunciado:
            'Una muestra cilíndrica inalterada de suelo húmedo extraída de un pozo a cielo abierto tiene un volumen total de 500 cm³ y pesa 920 g en estado natural. Tras secarla en horno a 110 °C, su peso seco es de 760 g. La densidad relativa de sólidos es Gs = 2.68.',
          datos: [
            'Volumen total V_m = 500 cm³',
            'Peso húmedo W_m = 920 g',
            'Peso seco W_s = 760 g',
            'Densidad relativa de sólidos Gs = 2.68',
            'Peso específico del agua γ_w = 1.0 g/cm³'
          ],
          pregunta: 'Calcula la relación de vacíos e del suelo (adimensional).',
          unidad: 'adim.',
          respuestaCorrecta: 0.76,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.02,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Halla primero V_s = W_s / (Gs · γ_w), luego V_v = V_m − V_s y finalmente e = V_v / V_s.'
            },
            {
              nivel: 2,
              titulo: 'Unidades consistentes',
              texto: 'Con W en gramos, V en cm³ y γ_w = 1.0 g/cm³ no requieres ninguna conversión adicional.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'V_s = 760 / 2.68 = 283.58 cm³; V_v = 500 − 283.58 = 216.42 cm³. Divide V_v / V_s.'
            }
          ],
          solucion: [
            'Paso 1: Volumen de la fase sólida: V_s = W_s / (Gs · γ_w) = 760 / (2.68 × 1.0) = 283.58 cm³.',
            'Paso 2: Volumen total de vacíos: V_v = V_m − V_s = 500 − 283.58 = 216.42 cm³.',
            'Paso 3: Relación de vacíos: e = V_v / V_s = 216.42 / 283.58 = 0.763.',
            'Resultado final: e = 0.76.'
          ]
        },
        {
          id: 'sue-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Grado de saturación con la relación S·e = w·Gs',
          enunciado:
            'Un estrato de limo arenoso presenta una relación de vacíos e = 0.80, contenido natural de agua w = 24% y densidad relativa de sólidos Gs = 2.70.',
          datos: [
            'Relación de vacíos e = 0.80',
            'Contenido de agua w = 24% (0.24)',
            'Densidad relativa de sólidos Gs = 2.70'
          ],
          pregunta: 'Calcula el grado de saturación S del suelo expresado en porcentaje (%).',
          unidad: '%',
          respuestaCorrecta: 81.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Utiliza la identidad fundamental de tres fases: S · e = w · Gs.'
            },
            {
              nivel: 2,
              titulo: 'Manejo de porcentajes',
              texto: 'Si dejas w = 24 (en %), el despeje S = (w · Gs) / e te entrega S directamente en porcentaje.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'S = (24 × 2.70) / 0.80 = 64.8 / 0.80.'
            }
          ],
          solucion: [
            'Paso 1: Partimos de la identidad fundamental: S · e = w · Gs.',
            'Paso 2: Despejamos S = (w · Gs) / e = (24% × 2.70) / 0.80 = 64.8% / 0.80 = 81.0%.',
            'Resultado final: S = 81.0%.'
          ]
        },
        {
          id: 'sue-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Porosidad n frente a relación de vacíos e',
          enunciado:
            'Al analizar un suelo arcilloso blando de origen lacustre, un reporte geotécnico indica una relación de vacíos e = 1.40.',
          datos: [
            'n = V_v / V_m = e / (1 + e)',
            'e = V_v / V_s'
          ],
          pregunta: '¿Es físicamente posible tener e = 1.40 y por qué la geotecnia prefiere usar e en lugar de n al calcular asentamientos?',
          opciones: [
            { id: 'a', texto: 'Es imposible; tanto e como n deben ser siempre menores que 1.0.' },
            { id: 'b', texto: 'Sí es posible (equivale a n ≈ 58.3%), y se prefiere e porque su denominador V_s permanece constante cuando el suelo se comprime.' },
            { id: 'c', texto: 'Sí es posible, pero implica que la porosidad n también supera el 100%.' },
            { id: 'd', texto: 'Solo es posible en suelos completamente secos (S = 0%).' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Rango matemático de e y n',
              texto: 'En suelos muy porosos el volumen de huecos V_v puede superar al de sólidos V_s (e > 1), mientras que V_v siempre es menor que V_m = V_v + V_s (n < 1).'
            },
            {
              nivel: 2,
              titulo: 'Cálculo de n',
              texto: 'n = 1.40 / (1 + 1.40) = 1.40 / 2.40 = 0.5833 (58.3%).'
            },
            {
              nivel: 3,
              titulo: 'Referencia constante',
              texto: 'Al comprimir un suelo cambia V_v y cambia V_m, pero V_s (los granos minerales) no cambia.'
            }
          ],
          solucion: [
            'Paso 1: e > 1 significa simplemente que hay más volumen de huecos que de granos sólidos (común en arcillas blandas y pómez/jal de Guadalajara).',
            'Paso 2: La porosidad correspondiente es n = e/(1+e) = 1.40/2.40 = 58.3%, siempre menor al 100%.',
            'Paso 3: En cálculos de deformación se prefiere e porque su denominador (V_s) permanece invariable al consolidarse el suelo.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sue-t1-q1',
          pregunta: 'Cuando un suelo está completamente saturado, ¿cuánto vale su grado de saturación S?',
          opciones: ['0%', '50%', '100% (1.0)', 'Igual a Gs.'],
          correcta: 2,
          explicacion: 'Un suelo saturado tiene todos sus vacíos ocupados por agua (V_w = V_v), por lo tanto S = 100%.'
        },
        {
          id: 'sue-t1-q2',
          pregunta: '¿Puede el contenido de agua w de una arcilla muy blanda superar el 100%?',
          opciones: [
            'No, jamás puede pasar de 100%.',
            'Sí, porque w = W_w / W_s y el peso del agua puede superar al peso de los sólidos secos.',
            'Solo si Gs < 1.0.',
            'Únicamente en gravas limpias.'
          ],
          correcta: 1,
          explicacion: 'En arcillas lacustres muy compresibles (como la Ciudad de México) w alcanza frecuentemente 200%–400%.'
        },
        {
          id: 'sue-t1-q3',
          pregunta: 'Si un suelo tiene porosidad n = 0.40 (40%), ¿cuánto vale su relación de vacíos e?',
          opciones: ['0.40', '0.67', '0.29', '1.50'],
          correcta: 1,
          explicacion: 'e = n / (1 − n) = 0.40 / 0.60 = 0.667 ≈ 0.67.'
        },
        {
          id: 'sue-t1-q4',
          pregunta: '¿Qué peso volumétrico es siempre MENOR en un mismo suelo parcialmente saturado?',
          opciones: ['γ_sat', 'γ_m (húmedo)', 'γ_d (seco)', 'γ_s (de sólidos)'],
          correcta: 2,
          explicacion: 'Al eliminar el peso del agua manteniendo el mismo volumen total, γ_d = W_s / V_m es menor que γ_m y γ_sat.'
        }
      ]
    },
    {
      id: 'sue-t2',
      numero: 2,
      titulo: 'Granulometría, límites de Atterberg (LL, LP, IP) y clasificación SUCS',
      resumen: 'Tamizado (mallas #4 y #200), coeficientes Cu y Cc, consistencia de suelos finos y Carta de Plasticidad.',
      teoria: {
        enPalabrasSimples:
          'Clasificar un suelo con el sistema SUCS es como pasar un filtro en dos preguntas: primero, ¿más de la mitad del suelo se queda atrapada en la malla #200 (0.075 mm)? Si sí, es suelo grueso (grava G o arena S) y miramos qué tan bien mezclados están sus tamaños (Cu y Cc). Si más de la mitad pasa la malla #200, es suelo fino (limo M o arcilla C) y lo clasificamos según cuánta agua necesita para pasar de sólido a plástico y a líquido (Atterberg).',
        formulas: [
          {
            nombre: 'Coeficientes de uniformidad y curvatura (suelos gruesos)',
            expresion: 'C_u = D₆₀ / D₁₀   |   C_c = (D₃₀)² / (D₁₀ · D₆₀)',
            variables: 'D₁₀, D₃₀, D₆₀: diámetros de partícula por debajo de los cuales pasa el 10%, 30% y 60% del peso seco (mm).',
            equivalenciaIngles: 'Bien graduado (W): Grava GW requiere Cu ≥ 4 y 1 ≤ Cc ≤ 3; Arena SW requiere Cu ≥ 6 y 1 ≤ Cc ≤ 3.'
          },
          {
            nombre: 'Índice de plasticidad y Línea A de Casagrande',
            expresion: 'IP = LL − LP   |   IP_LíneaA = 0.73 · (LL − 20)',
            variables: 'LL: Límite Líquido (%); LP: Límite Plástico (%); IP: Índice de Plasticidad (%).',
            equivalenciaIngles: 'Malla #4 = 4.75 mm (separa grava de arena); Malla #200 = 0.075 mm (separa gruesos de finos). LL ≥ 50% = alta plasticidad (H), LL < 50% = baja plasticidad (L).'
          }
        ],
        trampaExamen:
          'Confundir el porcentaje que PASA con el porcentaje RETENIDO en las mallas #4 y #200, o clasificar un suelo como "bien graduado" (GW/SW) revisando solo Cu sin comprobar que Cc esté entre 1 y 3.',
        aplicacionLab:
          'En el laboratorio de suelos se corre la serie de mallas vibratorias, la copa de Casagrande (25 golpes para LL) y los rollitos de 3 mm de diámetro para determinar LP.'
      },
      ejercicios: [
        {
          id: 'sue-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Coeficiente de uniformidad Cu en una arena',
          enunciado:
            'El análisis granulométrico por mallas de un banco de arena limpia (solo 3% pasa la malla #200) arroja los siguientes diámetros característicos.',
          datos: [
            'D₁₀ = 0.25 mm',
            'D₃₀ = 0.65 mm',
            'D₆₀ = 1.80 mm'
          ],
          pregunta: 'Calcula el coeficiente de uniformidad Cu (adimensional).',
          unidad: 'adim.',
          respuestaCorrecta: 7.2,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.08,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'El coeficiente de uniformidad se define como Cu = D₆₀ / D₁₀.'
            },
            {
              nivel: 2,
              titulo: 'Unidades',
              texto: 'Ambos diámetros están en milímetros, así que se cancelan y Cu resulta adimensional.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'Cu = 1.80 / 0.25. (Como verificación extra, Cc = 0.65² / (0.25 × 1.80) = 0.94 < 1, por lo que esta arena sería SP).'
            }
          ],
          solucion: [
            'Paso 1: Aplicamos Cu = D₆₀ / D₁₀ = 1.80 / 0.25 = 7.20.',
            'Paso 2: Nota de clasificación SUCS: aunque Cu = 7.2 ≥ 6, Cc = 0.65² / (0.25 × 1.80) = 0.94 (fuera de [1, 3]), por lo que clasifica como arena mal graduada (SP).',
            'Resultado final: Cu = 7.20.'
          ]
        },
        {
          id: 'sue-t2-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Índice de plasticidad IP de un suelo fino',
          enunciado:
            'A la fracción fina que pasa la malla #40 de un suelo arcilloso (72% pasa la malla #200) se le realizan pruebas de Atterberg, obteniendo un límite líquido LL = 58% y un límite plástico LP = 24%.',
          datos: [
            'Porcentaje que pasa malla #200 = 72%',
            'Límite Líquido LL = 58%',
            'Límite Plástico LP = 24%'
          ],
          pregunta: 'Calcula el Índice de Plasticidad IP en porcentaje (%).',
          unidad: '%',
          respuestaCorrecta: 34,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'IP = LL − LP.'
            },
            {
              nivel: 2,
              titulo: 'Interpretación física',
              texto: 'IP mide la amplitud del rango de humedades en el cual el suelo se comporta de manera plástica moldeable.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'IP = 58% − 24%.'
            }
          ],
          solucion: [
            'Paso 1: Restamos LP a LL: IP = 58% − 24% = 34%.',
            'Paso 2: Este IP alto indica un suelo con presencia importante de minerales arcillosos susceptibles a cambios volumétricos.',
            'Resultado final: IP = 34%.'
          ]
        },
        {
          id: 'sue-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Clasificación SUCS en Carta de Plasticidad',
          enunciado:
            'Con los datos del suelo del ejercicio anterior: 72% pasa la malla #200, LL = 58% e IP = 34% (suelo inorgánico).',
          datos: [
            'Pasa #200 = 72% (> 50%)',
            'LL = 58% (≥ 50%)',
            'IP = 34%',
            'Línea A: IP_A = 0.73 · (LL − 20)'
          ],
          pregunta: '¿Cuál es el símbolo de clasificación SUCS correcto para este suelo?',
          opciones: [
            { id: 'a', texto: 'CL (Arcilla de baja plasticidad)' },
            { id: 'b', texto: 'MH (Limo de alta compresibilidad)' },
            { id: 'c', texto: 'CH (Arcilla de alta plasticidad)' },
            { id: 'd', texto: 'SC (Arena arcillosa)' }
          ],
          respuestaCorrecta: 'c',
          pistas: [
            {
              nivel: 1,
              titulo: 'Grueso vs. Fino',
              texto: 'Como 72% > 50% pasa la malla #200, es un suelo fino (se descartan S y G).'
            },
            {
              nivel: 2,
              titulo: 'Alta vs. Baja plasticidad',
              texto: 'Como LL = 58% ≥ 50%, la segunda letra es H (High plasticity).'
            },
            {
              nivel: 3,
              titulo: 'Arriba o abajo de la Línea A',
              texto: 'Calcula IP_A = 0.73 × (58 − 20) = 27.74%. Como IP = 34% > 27.74%, el punto cae ARRIBA de la Línea A → Arcilla (C).'
            }
          ],
          solucion: [
            'Paso 1: Más del 50% pasa la malla #200 (72%) → Suelo fino.',
            'Paso 2: LL = 58% ≥ 50% → Alta plasticidad (letra H).',
            'Paso 3: Evaluamos la Línea A: IP_A = 0.73 · (58 − 20) = 27.74%. Como IP_suelo = 34% > 27.74%, queda por encima de la Línea A → Arcilla (letra C).',
            'Conclusión: Clasifica como CH. La opción correcta es (c).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sue-t2-q1',
          pregunta: 'En el sistema SUCS, ¿qué malla define la frontera entre suelos gruesos (gravas/arenas) y suelos finos (limos/arcillas)?',
          opciones: ['Malla #4 (4.75 mm)', 'Malla #40 (0.425 mm)', 'Malla #100 (0.150 mm)', 'Malla #200 (0.075 mm)'],
          correcta: 3,
          explicacion: 'La malla #200 (0.075 mm) separa la fracción gruesa retenida de los finos que la atraviesan.'
        },
        {
          id: 'sue-t2-q2',
          pregunta: 'Los ensayos de límites de Atterberg (LL y LP) se realizan sobre la porción del suelo que pasa la malla:',
          opciones: ['Malla #4', 'Malla #40', 'Malla #10', 'Malla 3/4"'],
          correcta: 1,
          explicacion: 'Por norma ASTM D4318, los límites de consistencia se determinan exclusivamente en el material que pasa la malla #40 (0.425 mm).'
        },
        {
          id: 'sue-t2-q3',
          pregunta: 'Una arena limpia (menos del 5% de finos) se clasifica como bien graduada (SW) solo si cumple:',
          opciones: [
            'Cu ≥ 4 y 1 ≤ Cc ≤ 3',
            'Cu ≥ 6 y 1 ≤ Cc ≤ 3',
            'Cu < 2 y Cc > 5',
            'LL < 50%'
          ],
          correcta: 1,
          explicacion: 'Para arena SW se exigen Cu ≥ 6 y 1 ≤ Cc ≤ 3; para grava GW se exigen Cu ≥ 4 y 1 ≤ Cc ≤ 3.'
        },
        {
          id: 'sue-t2-q4',
          pregunta: '¿Qué significa la doble nomenclatura SM en el sistema SUCS?',
          opciones: ['Suelo mixto', 'Arena limosa', 'Limo arenoso', 'Grava mal graduada'],
          correcta: 1,
          explicacion: 'S = Sand (arena, fracción predominante) y M = Mo/Limo (finos no plásticos que acompañan a la arena).'
        }
      ]
    },
    {
      id: 'sue-t3',
      numero: 3,
      titulo: 'Compactación (Proctor) y permeabilidad (ley de Darcy)',
      resumen: 'Curva humedad-peso seco, control de grado de compactación en obra, gradiente hidráulico y ley de Darcy.',
      teoria: {
        enPalabrasSimples:
          'Compactar un suelo es acomodar sus granos a golpes o vibración para expulsar el aire y hacerlo más fuerte y menos deformable; el agua actúa como lubricante hasta un punto óptimo (humedad óptima w_opt), después del cual el exceso de agua estorba y separa los granos. Por su parte, la ley de Darcy mide qué tan rápido se filtra el agua entre esos poros cuando existe una diferencia de altura hidráulica.',
        formulas: [
          {
            nombre: 'Control de compactación en obra',
            expresion: 'γ_d = γ_m / (1 + w)   |   GC = (γ_d,campo / γ_d,max,lab) × 100%',
            variables: 'γ_d: peso volumétrico seco (kN/m³); γ_m: peso volumétrico húmedo en campo; w: humedad decimal; GC: grado de compactación (%).',
            equivalenciaIngles: 'Proctor Estándar (ASTM D698): ~600 kN·m/m³; Proctor Modificado (ASTM D1557): ~2,700 kN·m/m³ (para bases de pavimentos y aeropuertos).'
          },
          {
            nombre: 'Ley de Darcy y permeámetro de carga constante',
            expresion: 'Q = k · i · A   |   i = Δh / L   |   k = (V · L) / (A · Δh · t)',
            variables: 'Q: gasto de filtración (cm³/s); k: coeficiente de permeabilidad o conductividad hidráulica (cm/s); i: gradiente hidráulico (adim.); A: área total transversal; V: volumen recolectado en tiempo t.',
            equivalenciaIngles: 'Órdenes de magnitud de k: gravas > 1 cm/s; arenas 10⁻¹ a 10⁻³ cm/s; limos 10⁻⁴ a 10⁻⁶ cm/s; arcillas < 10⁻⁷ cm/s.'
          }
        ],
        trampaExamen:
          'Comparar el peso volumétrico HÚMEDO de campo directamente contra γ_d,max del Proctor (¡siempre debes dividir γ_m entre (1 + w) antes de calcular GC!) o confundir la velocidad de descarga de Darcy v = k·i con la velocidad real de infiltración v_s = v / n.',
        aplicacionLab:
          'En obra carretera y plataformas urbanas se verifica el GC con cono de arena o densímetro nuclear (típico ≥ 95% Proctor) y en laboratorio se usa permeámetro de carga constante para arenas y de carga variable para suelos finos.'
      },
      ejercicios: [
        {
          id: 'sue-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Verificación de grado de compactación en terracería',
          enunciado:
            'Durante el control de calidad de una plataforma de cimentación, el ensayo de cono de arena reporta un peso volumétrico húmedo de campo γ_m = 19.6 kN/m³ y un contenido de humedad w = 14.0%. La curva Proctor Estándar del laboratorio indicó γ_d,max = 18.0 kN/m³.',
          datos: [
            'Peso volumétrico húmedo de campo γ_m = 19.6 kN/m³',
            'Humedad de campo w = 14.0% (0.14)',
            'Peso volumétrico seco máximo Proctor γ_d,max = 18.0 kN/m³'
          ],
          pregunta: 'Calcula el grado de compactación (GC) alcanzado en campo en porcentaje (%).',
          unidad: '%',
          respuestaCorrecta: 95.52,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 0.3,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Obtén primero γ_d,campo = γ_m / (1 + w) y luego GC = (γ_d,campo / γ_d,max) × 100%.'
            },
            {
              nivel: 2,
              titulo: 'Conversión de porcentaje',
              texto: 'Sustituye w en decimal: 1 + w = 1 + 0.14 = 1.14.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'γ_d,campo = 19.6 / 1.14 = 17.193 kN/m³. Divide entre 18.0 y multiplica por 100.'
            }
          ],
          solucion: [
            'Paso 1: Calculamos el peso volumétrico seco en campo: γ_d,campo = 19.6 / (1 + 0.14) = 17.193 kN/m³.',
            'Paso 2: Calculamos el grado de compactación: GC = (17.193 / 18.0) × 100% = 95.52%.',
            'Paso 3: Como suele exigirse GC ≥ 95%, el tramo cumple la especificación.',
            'Resultado final: GC = 95.52%.'
          ]
        },
        {
          id: 'sue-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Permeámetro de carga constante en arena',
          enunciado:
            'En un permeámetro de carga constante se ensaya una muestra de arena de 20 cm de longitud y 45 cm² de área transversal bajo una diferencia de carga hidráulica Δh = 30 cm. En 120 segundos se recolectan 324 cm³ de agua.',
          datos: [
            'Longitud de muestra L = 20 cm',
            'Área transversal A = 45 cm²',
            'Pérdida de carga Δh = 30 cm',
            'Volumen recolectado V = 324 cm³',
            'Tiempo t = 120 s'
          ],
          pregunta: 'Calcula el coeficiente de permeabilidad k de la arena en cm/s.',
          unidad: 'cm/s',
          respuestaCorrecta: 0.04,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.002,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'De la ley de Darcy Q = k·i·A se obtiene k = (V · L) / (A · Δh · t).'
            },
            {
              nivel: 2,
              titulo: 'Revisión de unidades',
              texto: 'Todas las longitudes están en cm, el área en cm², el volumen en cm³ y el tiempo en segundos: k sale directo en cm/s.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'Q = 324 / 120 = 2.70 cm³/s; i = 30 / 20 = 1.50. Luego k = 2.70 / (1.50 × 45).'
            }
          ],
          solucion: [
            'Paso 1: Gasto volumétrico: Q = V / t = 324 / 120 = 2.70 cm³/s.',
            'Paso 2: Gradiente hidráulico: i = Δh / L = 30 / 20 = 1.50.',
            'Paso 3: Permeabilidad: k = Q / (i · A) = 2.70 / (1.50 × 45) = 2.70 / 67.5 = 0.040 cm/s.',
            'Resultado final: k = 0.04 cm/s.'
          ]
        },
        {
          id: 'sue-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Efecto de la energía de compactación y curva ZAV',
          enunciado:
            'Sobre un mismo banco de tepetate se realizan dos ensayos de laboratorio: Proctor Estándar y Proctor Modificado (mayor energía de compactación).',
          datos: [
            'Energía Proctor Modificado ≈ 4.5 × Energía Proctor Estándar',
            'Curva de cero vacíos de aire (ZAV): S = 100%'
          ],
          pregunta: '¿Cómo cambia el pico de la curva de compactación al aumentar la energía (Proctor Modificado) y qué representa la línea ZAV?',
          opciones: [
            { id: 'a', texto: 'Aumenta γ_d,max y aumenta la humedad óptima w_opt, cruzando la curva ZAV.' },
            { id: 'b', texto: 'Aumenta γ_d,max y disminuye la humedad óptima w_opt; ninguna curva real puede cruzar a la derecha de la curva ZAV (S = 100%).' },
            { id: 'c', texto: 'Disminuye γ_d,max porque el exceso de golpes esponja el suelo.' },
            { id: 'd', texto: 'Ambas curvas tienen exactamente el mismo pico.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Desplazamiento del pico',
              texto: 'Con mayor energía los granos se acomodan más apretados (sube γ_d,max) necesitando menos agua lubricante (baja w_opt).'
            },
            {
              nivel: 2,
              titulo: 'Límite físico de saturación',
              texto: 'ZAV (Zero Air Voids) corresponde a S = 100%. Es físicamente imposible tener S > 100%.'
            },
            {
              nivel: 3,
              titulo: 'Posición gráfica',
              texto: 'Por eso todas las curvas Proctor quedan siempre por debajo/izquierda de la curva ZAV.'
            }
          ],
          solucion: [
            'Paso 1: Al incrementar la energía de compactación, el pico de la curva se desplaza hacia arriba y a la izquierda: mayor γ_d,max y menor humedad óptima w_opt.',
            'Paso 2: La curva de cero vacíos de aire (S = 100%) es el límite teórico superior porque por compactación mecánica nunca se expulsa el 100% del aire atrapado.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sue-t3-q1',
          pregunta: '¿Qué equipo de laboratorio se recomienda para medir la permeabilidad k de una arcilla de muy baja permeabilidad?',
          opciones: [
            'Permeámetro de carga constante.',
            'Permeámetro de carga variable (o ensayo de consolidación).',
            'Copa de Casagrande.',
            'Cono de Abrams.'
          ],
          correcta: 1,
          explicacion: 'En suelos finos el gasto es tan pequeño que se requiere un tubo delgado de carga variable para medir el descenso del agua con precisión.'
        },
        {
          id: 'sue-t3-q2',
          pregunta: 'En la ley de Darcy (v = k·i), la velocidad real del agua dentro de los poros (velocidad de infiltración v_s) comparada con la velocidad de descarga v es:',
          opciones: ['Menor (v_s = v · n).', 'Mayor (v_s = v / n).', 'Exactamente igual.', 'Siempre cero.'],
          correcta: 1,
          explicacion: 'El agua solo circula por el área de poros (n·A < A), así que su velocidad real v_s = v / n es siempre mayor que v.'
        },
        {
          id: 'sue-t3-q3',
          pregunta: 'La compactación del suelo consiste fundamentalmente en la reducción rápida de volumen mediante:',
          opciones: [
            'Expulsión de aire de los vacíos con energía mecánica.',
            'Expulsión lenta de agua en suelos saturados durante años.',
            'Disolución química de los sólidos.',
            'Congelamiento de los poros.'
          ],
          correcta: 0,
          explicacion: 'Compactación expulsa aire de forma inmediata; la expulsión lenta de agua bajo carga sostenida es consolidación.'
        },
        {
          id: 'sue-t3-q4',
          pregunta: 'En la fórmula de la curva de cero vacíos de aire γ_zav = (Gs · γ_w) / (1 + w · Gs), ¿qué valor se asume para S?',
          opciones: ['S = 0%', 'S = 50%', 'S = 100% (1.0)', 'S = 85%'],
          correcta: 2,
          explicacion: 'Cero vacíos de aire significa que el 100% de los vacíos están ocupados por agua (S = 1).'
        }
      ]
    },
    {
      id: 'sue-t4',
      numero: 4,
      titulo: 'Esfuerzos geostáticos y principio de esfuerzos efectivos',
      resumen: 'Esfuerzo vertical total σ, presión de poro u, esfuerzo efectivo de Terzaghi σ\' y efecto del nivel freático.',
      teoria: {
        enPalabrasSimples:
          'Imagina cargar una mochila pesada mientras estás sumergido hasta el cuello en una alberca: la mochila pesa igual (esfuerzo total σ), pero el empuje del agua (presión de poro u) alivia parte del peso que realmente sienten tus pies en el fondo (esfuerzo efectivo σ\'). En los suelos, solo el esfuerzo efectivo que pasa de grano en grano controla la resistencia al corte y los asentamientos.',
        formulas: [
          {
            nombre: 'Principio de Terzaghi y esfuerzos geostáticos',
            expresion: 'σ\' = σ − u   |   σ = Σ (γ_i · z_i)   |   u = γ_w · h_w',
            variables: 'σ: esfuerzo vertical total (kPa); u: presión de poro hidrostática (kPa); σ\': esfuerzo vertical efectivo (kPa); h_w: profundidad vertical debajo del Nivel de Aguas Freáticas (NAF).',
            equivalenciaIngles: 'Peso volumétrico sumergido (boyante): γ\' = γ_sat − γ_w. Debajo del NAF en condiciones hidrostáticas, Δσ\' = γ\' · Δz.'
          }
        ],
        trampaExamen:
          'Usar el peso volumétrico saturado γ_sat sin restar u (o restar u usando la profundidad total desde la superficie en lugar de la profundidad DESDE el nivel freático NAF).',
        aplicacionLab:
          'En obra se instalan piezómetros de tubo abierto (Casagrande) para conocer el NAF real antes de excavar sótanos y evitar fallas de fondo por subpresión o ebullición.'
      },
      ejercicios: [
        {
          id: 'sue-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo efectivo en perfil estratificado con NAF',
          enunciado:
            'Un perfil de suelo consta de un estrato superior de arena húmeda de 3.0 m de espesor (γ = 17.5 kN/m³) sobre un estrato de arcilla saturada de 5.0 m de espesor (γ_sat = 19.2 kN/m³). El nivel freático (NAF) coincide con la frontera a 3.0 m de profundidad.',
          datos: [
            'Estrato 1 (0 a 3.0 m): arena húmeda, γ₁ = 17.5 kN/m³',
            'Nivel freático (NAF) a z = 3.0 m',
            'Estrato 2 (3.0 a 8.0 m): arcilla saturada, γ_sat = 19.2 kN/m³',
            'γ_w = 9.81 kN/m³'
          ],
          pregunta: 'Calcula el esfuerzo vertical efectivo σ\'_v a 8.0 m de profundidad en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 99.45,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuaciones a usar',
              texto: 'Calcula σ = γ₁·h₁ + γ_sat·h₂, luego u = γ_w·h_w y resta σ\' = σ − u.'
            },
            {
              nivel: 2,
              titulo: 'Altura de agua h_w',
              texto: 'Como el NAF está a 3.0 m, a 8.0 m la columna de agua sobre el punto mide h_w = 8.0 − 3.0 = 5.0 m (NO 8.0 m).'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'σ = 17.5(3) + 19.2(5) = 148.5 kPa; u = 9.81(5) = 49.05 kPa. Resta σ − u.'
            }
          ],
          solucion: [
            'Paso 1: Esfuerzo vertical total a 8.0 m: σ = (17.5 × 3.0) + (19.2 × 5.0) = 52.5 + 96.0 = 148.50 kPa.',
            'Paso 2: Presión de poro (h_w = 5.0 m debajo del NAF): u = 9.81 × 5.0 = 49.05 kPa.',
            'Paso 3: Esfuerzo efectivo vertical: σ\' = σ − u = 148.50 − 49.05 = 99.45 kPa.',
            'Resultado final: σ\'_v = 99.45 kPa.'
          ]
        },
        {
          id: 'sue-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Efecto del ascenso del nivel freático en lluvias',
          enunciado:
            'En el mismo sitio del problema anterior, durante la temporada de lluvias el nivel freático asciende hasta la superficie del terreno (z = 0 m), saturando el estrato superior de 3.0 m con γ_sat,1 = 19.0 kN/m³ (el estrato inferior sigue con γ_sat,2 = 19.2 kN/m³).',
          datos: [
            'NAF en superficie (z = 0 m)',
            'Estrato 1 (0 a 3.0 m): γ_sat,1 = 19.0 kN/m³',
            'Estrato 2 (3.0 a 8.0 m): γ_sat,2 = 19.2 kN/m³',
            'γ_w = 9.81 kN/m³'
          ],
          pregunta: 'Calcula el nuevo esfuerzo efectivo σ\'_v a 8.0 m de profundidad en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 74.52,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula el nuevo esfuerzo total σ y la nueva presión de poro u con h_w = 8.0 m.'
            },
            {
              nivel: 2,
              titulo: 'Atajo con peso sumergido',
              texto: 'También puedes usar σ\' = (19.0 − 9.81)(3.0) + (19.2 − 9.81)(5.0).'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'σ = 19.0(3) + 19.2(5) = 153.0 kPa; u = 9.81(8) = 78.48 kPa. Resta 153.0 − 78.48.'
            }
          ],
          solucion: [
            'Paso 1: Nuevo esfuerzo total a 8.0 m: σ = (19.0 × 3.0) + (19.2 × 5.0) = 57.0 + 96.0 = 153.00 kPa.',
            'Paso 2: Nueva presión de poro con NAF en superficie (h_w = 8.0 m): u = 9.81 × 8.0 = 78.48 kPa.',
            'Paso 3: Nuevo esfuerzo efectivo: σ\' = 153.00 − 78.48 = 74.52 kPa (cayó ~25 kPa respecto al caso seco).',
            'Resultado final: σ\'_v = 74.52 kPa.'
          ]
        },
        {
          id: 'sue-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Ebullición en arena y pérdida de esfuerzo efectivo',
          enunciado:
            'Al excavar una zanja por debajo del nivel freático en una arena fina sin tablestacado adecuado, un flujo ascendente de agua incrementa la presión de poro u en el fondo hasta igualar el esfuerzo total σ.',
          datos: [
            'σ\' = σ − u',
            'Flujo ascendente con gradiente crítico i_c = γ\' / γ_w'
          ],
          pregunta: '¿Qué ocurre mecánicamente en el fondo de la arena cuando u = σ?',
          opciones: [
            { id: 'a', texto: 'El esfuerzo efectivo σ\' se duplica y el suelo se vuelve más rígido.' },
            { id: 'b', texto: 'El esfuerzo efectivo σ\' se hace cero y la arena pierde toda su resistencia al corte (ebullición / arenas movedizas).' },
            { id: 'c', texto: 'La arena se convierte en arcilla cohesiva.' },
            { id: 'd', texto: 'El agua asume todo el esfuerzo cortante del suelo.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Sustituye u = σ en Terzaghi',
              texto: 'Si u = σ, entonces σ\' = σ − σ = 0.'
            },
            {
              nivel: 2,
              titulo: 'Resistencia de arenas limpias',
              texto: 'Una arena limpia (c\' = 0) tiene resistencia al corte τ_f = σ\' · tan(φ\').'
            },
            {
              nivel: 3,
              titulo: 'Consecuencia física',
              texto: 'Con σ\' = 0, la fricción entre granos desaparece y el suelo se comporta momentáneamente como un líquido denso.'
            }
          ],
          solucion: [
            'Paso 1: Por el principio de Terzaghi, si u alcanza el valor de σ, el esfuerzo intergranular efectivo se anula (σ\' = 0).',
            'Paso 2: Como el agua no resiste esfuerzo cortante y las arenas dependen de la fricción entre granos (σ\'·tan φ\'), el suelo colapsa en condición de ebullición (piping/licuación).',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sue-t4-q1',
          pregunta: 'Si en un terreno horizontal se extrae agua por bombeo y el nivel freático (NAF) DESCIENDE 4 metros, el esfuerzo efectivo σ\' en los estratos inferiores:',
          opciones: [
            'Disminuye (provocando expansión).',
            'Aumenta (pudiendo provocar hundimientos o subsidencia regional).',
            'Permanece exactamente igual.',
            'Se vuelve negativo.'
          ],
          correcta: 1,
          explicacion: 'Al bajar el NAF disminuye la presión de poro u; por σ\' = σ − u, el esfuerzo efectivo aumenta y consolida los estratos blandos (causa clásica de hundimiento en ciudades).'
        },
        {
          id: 'sue-t4-q2',
          pregunta: '¿Qué componente de esfuerzo controla directamente el cambio de volumen y la resistencia al corte de un suelo?',
          opciones: ['El esfuerzo total σ.', 'La presión de poro u.', 'El esfuerzo efectivo σ\'.', 'La presión atmosférica.'],
          correcta: 2,
          explicacion: 'Es el postulado central de la mecánica de suelos moderna formulado por Karl Terzaghi.'
        },
        {
          id: 'sue-t4-q3',
          pregunta: 'Si un lago de 5 m de profundidad sube repentinamente 2 m más su tirante de agua sobre un fondo de arena saturada, ¿cuánto cambia el esfuerzo efectivo σ\' en la arena?',
          opciones: ['Aumenta 19.62 kPa.', 'Disminuye 19.62 kPa.', 'No cambia (Δσ\' = 0).', 'Se duplica.'],
          correcta: 2,
          explicacion: 'El agua extra arriba del fondo aumenta σ en +2γ_w y aumenta u en exactamente +2γ_w, por lo que Δσ\' = Δσ − Δu = 0.'
        },
        {
          id: 'sue-t4-q4',
          pregunta: 'En la zona de ascensión capilar justo arriba del nivel freático, la presión de poro u es:',
          opciones: ['Positiva mayor a γ_w·h.', 'Negativa (succión), lo que incrementa temporalmente σ\'.', 'Estrictamente cero.', 'Infinita.'],
          correcta: 1,
          explicacion: 'El agua capilar está a tensión (u < 0), por lo que σ\' = σ − (−|u|) = σ + |u| aumenta (cohesión aparente de arena húmeda).'
        }
      ]
    },
    {
      id: 'sue-t5',
      numero: 5,
      titulo: 'Introducción a consolidación y resistencia al corte (Mohr-Coulomb)',
      resumen: 'Asentamiento primario en arcillas (Cc), grado de consolidación y criterio de falla de Mohr-Coulomb.',
      teoria: {
        enPalabrasSimples:
          'Piensa en una esponja empapada dentro de una bolsa con un alfilerazo: al ponerle un ladrillo encima, al principio toda la carga la aguanta el agua atrapada (exceso de presión de poro Δu), y poco a poco el agua escapa mientras la esponja se aplasta durante meses o años (consolidación). Por otro lado, para saber si un talud o una zapata van a resbalar, usamos la recta de Mohr-Coulomb: la resistencia del suelo suma su "pegamento" (cohesión c\') más su "fricción" (σ\'·tan φ\').',
        formulas: [
          {
            nombre: 'Asentamiento por consolidación primaria (arcilla normalmente consolidada)',
            expresion: 'S_c = [ (C_c · H) / (1 + e₀) ] · log₁₀( (σ\'₀ + Δσ\') / σ\'₀ )',
            variables: 'S_c: asentamiento final (m o cm según H); C_c: índice de compresión (adim.); H: espesor del estrato compresible; e₀: relación de vacíos inicial; σ\'₀: esfuerzo efectivo inicial al centro del estrato; Δσ\': incremento de esfuerzo.',
            equivalenciaIngles: 'Factor tiempo de Terzaghi: T_v = (c_v · t) / H_dr² (H_dr = H/2 si drena por arriba y abajo; H_dr = H si drena por una sola cara).'
          },
          {
            nombre: 'Criterio de falla de Mohr-Coulomb',
            expresion: 'τ_f = c\' + σ\' · tan(φ\')',
            variables: 'τ_f: resistencia al esfuerzo cortante en el plano de falla (kPa); c\': cohesión efectiva (kPa); σ\': esfuerzo normal efectivo (kPa); φ\': ángulo de fricción interna efectivo (°).',
            equivalenciaIngles: 'En arenas limpias c\' = 0; en arcillas saturadas bajo carga rápida no drenada (UU), φ_u ≈ 0 y τ_f = s_u (resistencia no drenada).'
          }
        ],
        trampaExamen:
          'Usar logaritmo natural (ln) en lugar de logaritmo base 10 (log₁₀) en la fórmula de consolidación con Cc, o tener la calculadora en radianes al evaluar tan(φ\') en Mohr-Coulomb.',
        aplicacionLab:
          'En el laboratorio de geotecnia se determina Cc y cv mediante el consolidómetro (odómetro) y los parámetros c\' y φ\' con los ensayos de corte directo y cámara triaxial (UU, CU, CD).'
      },
      ejercicios: [
        {
          id: 'sue-t5-e1',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Asentamiento primario de un estrato de arcilla',
          enunciado:
            'Un edificio transmite un incremento de esfuerzo vertical Δσ\' = 60 kPa al centro de un estrato de arcilla normalmente consolidada de 4.0 m de espesor.',
          datos: [
            'Espesor del estrato H = 4.0 m = 400 cm',
            'Relación de vacíos inicial e₀ = 1.10',
            'Índice de compresión Cc = 0.35',
            'Esfuerzo efectivo inicial al centro σ\'₀ = 80 kPa',
            'Incremento de esfuerzo Δσ\' = 60 kPa'
          ],
          pregunta: 'Calcula el asentamiento total por consolidación primaria S_c en centímetros (cm).',
          unidad: 'cm',
          respuestaCorrecta: 16.2,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.3,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'S_c = [(Cc · H) / (1 + e₀)] · log₁₀((σ\'₀ + Δσ\') / σ\'₀).'
            },
            {
              nivel: 2,
              titulo: 'Cuidado con el logaritmo y unidades',
              texto: 'Usa log₁₀ (NO ln). Si sustituyes H = 400 cm, S_c saldrá directamente en cm.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: '(0.35 × 400) / 2.10 = 66.67 cm; log₁₀(140 / 80) = log₁₀(1.75) = 0.24304. Multiplica ambos valores.'
            }
          ],
          solucion: [
            'Paso 1: Convertimos H = 4.0 m = 400 cm y sumamos σ\'_f = 80 + 60 = 140 kPa.',
            'Paso 2: Coeficiente de compresibilidad: (Cc · H) / (1 + e₀) = (0.35 × 400) / (1 + 1.10) = 140 / 2.10 = 66.667 cm.',
            'Paso 3: Logaritmo base 10: log₁₀(140 / 80) = log₁₀(1.75) = 0.24304.',
            'Paso 4: Asentamiento primario: S_c = 66.667 × 0.24304 = 16.20 cm.',
            'Resultado final: S_c = 16.20 cm.'
          ]
        },
        {
          id: 'sue-t5-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Resistencia al esfuerzo cortante con Mohr-Coulomb',
          enunciado:
            'Un ensayo de corte directo drenado en una arena limosa compacta determinó una cohesión efectiva c\' = 12 kPa y un ángulo de fricción interna efectivo φ\' = 30°.',
          datos: [
            'Cohesión efectiva c\' = 12 kPa',
            'Ángulo de fricción interna efectivo φ\' = 30°',
            'Esfuerzo normal efectivo en el plano de falla σ\' = 150 kPa'
          ],
          pregunta: 'Calcula la resistencia al esfuerzo cortante τ_f del suelo en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 98.6,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Aplica la envolvente lineal de Mohr-Coulomb: τ_f = c\' + σ\' · tan(φ\').'
            },
            {
              nivel: 2,
              titulo: 'Modo de calculadora',
              texto: 'Verifica que tu calculadora esté en grados (DEG): tan(30°) ≈ 0.5774.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'τ_f = 12 + 150 × 0.57735.'
            }
          ],
          solucion: [
            'Paso 1: Evaluamos tan(30°) = 0.57735.',
            'Paso 2: Aplicamos Mohr-Coulomb: τ_f = 12 + 150 × 0.57735 = 12 + 86.60 = 98.60 kPa.',
            'Resultado final: τ_f = 98.60 kPa.'
          ]
        },
        {
          id: 'sue-t5-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Transferencia de carga en consolidación primaria (Terzaghi)',
          enunciado:
            'Se coloca repentinamente un terraplén extenso sobre un estrato grueso de arcilla saturada de muy baja permeabilidad, aplicando un incremento total Δσ.',
          datos: [
            't = 0⁺: instante inmediato tras aplicar la carga',
            't → ∞: fin de la consolidación primaria (U = 100%)'
          ],
          pregunta: '¿Cómo se reparte el incremento de esfuerzo Δσ entre el agua (Δu) y el esqueleto sólido (Δσ\') en t = 0⁺ y en t → ∞?',
          opciones: [
            { id: 'a', texto: 'En t = 0⁺ todo lo toma el esqueleto (Δσ\' = Δσ); en t → ∞ pasa todo al agua.' },
            { id: 'b', texto: 'En t = 0⁺ todo lo toma el exceso de presión de poro (Δu = Δσ, Δσ\' = 0); conforme drena el agua hasta t → ∞, Δu se disipa a 0 y Δσ\' alcanza Δσ.' },
            { id: 'c', texto: 'Siempre se reparte 50% al agua y 50% a los sólidos.' },
            { id: 'd', texto: 'En arcillas saturadas nunca se genera exceso de presión de poro.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Analogía del pistón con resorte',
              texto: 'Al instante t = 0⁺ la válvula apenas se abre: el agua incompresible soporta todo el peso (Δu = Δσ) y el resorte (sólidos) aún no se deforma.'
            },
            {
              nivel: 2,
              titulo: 'Evolución en el tiempo',
              texto: 'Al salir el agua lentamente, la presión Δu cae y el resorte se comprime tomando cada vez más carga (Δσ\' sube).'
            },
            {
              nivel: 3,
              titulo: 'Fin de consolidación primaria',
              texto: 'Cuando termina de disiparse el exceso de presión de poro (Δu = 0), todo el incremento recae en el esfuerzo efectivo (Δσ\' = Δσ).'
            }
          ],
          solucion: [
            'Paso 1: En t = 0⁺ el agua no ha tenido tiempo de drenar y absorbe el 100% de la sobrecarga: Δu = Δσ y Δσ\' = 0.',
            'Paso 2: Con el tiempo el agua fluye hacia las fronteras drenantes, reduciendo Δu y transfiriendo progresivamente la carga a los granos (Δσ\' aumenta y el estrato se asienta).',
            'Paso 3: Al final de la consolidación primaria (U = 100%), Δu = 0 y Δσ\' = Δσ.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sue-t5-q1',
          pregunta: 'Si un estrato de arcilla tiene capas permeables de arena tanto arriba como abajo (drenaje doble), su trayectoria máxima de drenaje H_dr es:',
          opciones: ['2 · H', 'H', 'H / 2', 'H / 4'],
          correcta: 2,
          explicacion: 'El agua desde el centro solo recorre media altura hacia arriba o hacia abajo (H_dr = H/2), reduciendo el tiempo de consolidación a una cuarta parte.'
        },
        {
          id: 'sue-t5-q2',
          pregunta: 'Un suelo arcilloso que en su historia geológica soportó un esfuerzo efectivo mayor que el actual (OCR > 1) se denomina:',
          opciones: ['Normalmente consolidado.', 'Preconsolidado (o sobreconsolidado).', 'Subconsolidado.', 'Licuable.'],
          correcta: 1,
          explicacion: 'Cuando el esfuerzo de preconsolidación σ\'_p supera a σ\'₀ (OCR = σ\'_p/σ\'₀ > 1), el suelo es preconsolidado y se asienta mucho menos.'
        },
        {
          id: 'sue-t5-q3',
          pregunta: '¿Qué significan las siglas de los tres ensayos triaxiales estándar en mecánica de suelos?',
          opciones: [
            'UU (no consolidado-no drenado), CU (consolidado-no drenado) y CD (consolidado-drenado).',
            'Uniforme, Curvo y Directo.',
            'Único, Compuesto y Doble.',
            'Uniaxial, Cortante y Dinámico.'
          ],
          correcta: 0,
          explicacion: 'Las siglas indican si se permite drenaje en la etapa de consolidación isotrópica y luego durante la etapa de falla al corte.'
        },
        {
          id: 'sue-t5-q4',
          pregunta: 'En el criterio de Mohr-Coulomb, una arena limpia y seca sin cementación tiene aproximadamente:',
          opciones: ['φ\' = 0 y c\' > 0', 'c\' = 0 y φ\' entre 28° y 40°', 'c\' = 100 kPa y φ\' = 0', 'τ_f independiente de σ\''],
          correcta: 1,
          explicacion: 'Las arenas limpias son suelos friccionantes (no cohesivos): su resistencia proviene únicamente del contacto friccional entre granos.'
        }
      ]
    }
  ]
});
