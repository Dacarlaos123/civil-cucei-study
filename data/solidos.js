/* CivilCUCEI Study — Mecánica de Sólidos I */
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
    'Comportamiento mecánico de cuerpos deformables bajo carga axial, torsión, flexión, cortante, transformación de esfuerzos y pandeo en columnas.',
  bibliografia: [
    'Beer, F. P., Johnston, E. R., DeWolf, J. T. & Mazurek, D. F. — Mecánica de Materiales (McGraw-Hill).',
    'Hibbeler, R. C. — Mecánica de Materiales (Pearson).',
    'Gere, J. M. & Goodno, B. J. — Mecánica de Materiales (Cengage Learning).'
  ],
  temas: [
    {
      id: 'sol-t1',
      numero: 1,
      titulo: 'Esfuerzo y deformación axial, ley de Hooke',
      resumen: 'Relación entre fuerza interna, área transversal, deformación unitaria y elasticidad lineal.',
      teoria: {
        enPalabrasSimples:
          'Imagina un cable de grúa cargando una trabe de concreto: si repartes el mismo peso en un cable más grueso, cada milímetro cuadrado de acero sufre menos. El esfuerzo mide esa intensidad de fuerza por unidad de área, mientras que la deformación unitaria mide qué porcentaje se estira o acorta la pieza respecto a su largo original. Mientras no rebasemos el límite elástico, el material se comporta como un resorte muy rígido.',
        formulas: [
          {
            nombre: 'Esfuerzo normal axial y deformación unitaria',
            expresion: 'σ = P / A   |   ε = δ / L',
            variables: 'σ: esfuerzo normal (Pa = N/m² o MPa = N/mm²); P: fuerza axial interna (N); A: área transversal (m² o mm²); ε: deformación unitaria (adimensional); δ: alargamiento o acortamiento (m o mm); L: longitud inicial (m o mm).',
            equivalenciaIngles: '1 MPa ≈ 145.04 psi · 1 ksi = 6.895 MPa (en Beer/Hibbeler abundan lb/in² = psi y kip/in² = ksi).'
          },
          {
            nombre: 'Ley de Hooke y deformación axial total',
            expresion: 'σ = E · ε   |   δ = (P · L) / (A · E)',
            variables: 'E: módulo de elasticidad o de Young (Pa o GPa; acero ≈ 200 GPa = 29×10⁶ psi).',
            equivalenciaIngles: 'Para convertir al vuelo: N/mm² = MPa y 1 GPa = 1000 N/mm², ideal para evitar errores de potencias de 10.'
          }
        ],
        trampaExamen:
          'Mezclar milímetros con metros o usar la carga externa total en lugar de la fuerza interna de cada tramo (hacer corte de cuerpo libre en barras escalonadas es obligatorio). También olvidar que 1 GPa = 1000 MPa = 1000 N/mm².',
        aplicacionLab:
          'En el Laboratorio de Resistencia de Materiales del CUCEI se ensaya una probeta de acero en la máquina universal para obtener la curva esfuerzo-deformación, el límite de fluencia (Fy) y el módulo E.'
      },
      ejercicios: [
        {
          id: 'sol-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Alargamiento de tensor de acero',
          enunciado:
            'Un tensor cilíndrico macizo de acero estructural sostiene una cubierta metálica y trabaja a tensión pura bajo una carga axial constante.',
          datos: [
            'Carga axial P = 45 kN',
            'Diámetro de la barra d = 16 mm',
            'Longitud inicial L = 2.40 m',
            'Módulo de elasticidad E = 200 GPa'
          ],
          pregunta: 'Calcula el alargamiento total δ del tensor en milímetros (mm).',
          unidad: 'mm',
          respuestaCorrecta: 2.69,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Usa δ = (P · L) / (A · E), donde el área de la sección circular maciza es A = (π · d²) / 4.'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Trabaja todo en Newtons y milímetros: P = 45,000 N, L = 2,400 mm, d = 16 mm y E = 200,000 N/mm².'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'Calcula A = π(16)²/4 = 201.06 mm². Luego sustituye en δ = (45,000 × 2,400) / (201.06 × 200,000).'
            }
          ],
          solucion: [
            'Paso 1: Convertimos a unidades consistentes (N y mm): P = 45,000 N, L = 2,400 mm, E = 200 GPa = 200,000 N/mm².',
            'Paso 2: Calculamos el área transversal: A = (π · 16²) / 4 = 201.062 mm².',
            'Paso 3: Verificamos esfuerzo axial: σ = 45,000 / 201.062 = 223.81 MPa (dentro del rango elástico para acero de alta resistencia o A572).',
            'Paso 4: Calculamos el alargamiento: δ = (45,000 × 2,400) / (201.062 × 200,000) = 108,000,000 / 40,212,386 = 2.686 mm.',
            'Resultado final: δ = 2.69 mm.'
          ]
        },
        {
          id: 'sol-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Columna compuesta en serie (acero + aluminio)',
          enunciado:
            'Una columna vertical corta está formada por un tramo superior de acero (AB) unido rígidamente a un tramo inferior de aluminio (BC). Se aplica una carga axial de compresión de 120 kN en el extremo superior A.',
          datos: [
            'Carga de compresión P = 120 kN',
            'Tramo AB (acero): L₁ = 1.50 m, A₁ = 900 mm², E₁ = 200 GPa',
            'Tramo BC (aluminio): L₂ = 1.00 m, A₂ = 1,200 mm², E₂ = 70 GPa'
          ],
          pregunta: 'Determina el acortamiento total δ_total de la columna en milímetros (mm).',
          unidad: 'mm',
          respuestaCorrecta: 2.43,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'En tramos en serie, la deformación total es la suma algebraica: δ_total = Σ (P_i · L_i) / (A_i · E_i).'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Usa N y mm: P = 120,000 N; L₁ = 1,500 mm; L₂ = 1,000 mm; E₁ = 200,000 N/mm²; E₂ = 70,000 N/mm².'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento por tramo',
              texto: 'Calcula δ₁ = (120,000 × 1,500) / (900 × 200,000) y δ₂ = (120,000 × 1,000) / (1,200 × 70,000), luego súmalos.'
            }
          ],
          solucion: [
            'Paso 1: Ambos tramos transmiten la misma fuerza axial interna de compresión P = 120,000 N.',
            'Paso 2: Acortamiento del tramo de acero AB: δ₁ = (120,000 × 1,500) / (900 × 200,000) = 1.000 mm.',
            'Paso 3: Acortamiento del tramo de aluminio BC: δ₂ = (120,000 × 1,000) / (1,200 × 70,000) = 1.429 mm.',
            'Paso 4: Sumamos ambos acortamientos: δ_total = 1.000 + 1.429 = 2.429 mm.',
            'Resultado final: δ_total = 2.43 mm.'
          ]
        },
        {
          id: 'sol-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Factor de seguridad y efecto de Poisson en barra a tensión',
          enunciado:
            'Se diseña un tirante de acero A36 (Fy = 250 MPa, ν = 0.30) que soporta una carga de tensión axial P = 150 kN con un factor de seguridad contra fluencia FS = 1.67.',
          datos: [
            'Esfuerzo de fluencia Fy = 250 MPa',
            'Factor de seguridad FS = 1.67',
            'Carga axial de tensión P = 150 kN',
            'Relación de Poisson ν = 0.30'
          ],
          pregunta: '¿Qué combinación describe correctamente el área mínima requerida y el comportamiento transversal del tirante?',
          opciones: [
            { id: 'a', texto: 'A_min ≈ 600 mm² y su diámetro aumenta ligeramente por efecto de Poisson.' },
            { id: 'b', texto: 'A_min ≈ 1,002 mm² y su diámetro se contrae ligeramente (ε_lat = −ν·ε_long).' },
            { id: 'c', texto: 'A_min ≈ 1,002 mm² y su diámetro permanece estrictamente constante en el rango elástico.' },
            { id: 'd', texto: 'A_min ≈ 360 mm² porque el factor de seguridad multiplica la resistencia Fy.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Principio clave',
              texto: 'El esfuerzo permisible es σ_perm = Fy / FS, y el área mínima cumple A_min = P / σ_perm.'
            },
            {
              nivel: 2,
              titulo: 'Revisión de unidades',
              texto: 'P = 150,000 N y σ_perm = 250 / 1.67 ≈ 149.7 N/mm². Al dividir N entre N/mm² obtienes mm².'
            },
            {
              nivel: 3,
              titulo: 'Efecto de Poisson',
              texto: 'Cuando un material isótropo se estira longitudinalmente (ε_long > 0), su sección transversal se adelgaza (ε_lat = −ν · ε_long < 0).'
            }
          ],
          solucion: [
            'Paso 1: Esfuerzo permisible: σ_perm = Fy / FS = 250 / 1.67 = 149.70 MPa (N/mm²).',
            'Paso 2: Área mínima requerida: A_min = 150,000 N / 149.70 N/mm² = 1,002.0 mm².',
            'Paso 3: Bajo tensión axial elástica, la barra se alarga y simultáneamente reduce su diámetro según ε_lat = −ν · ε_long.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sol-t1-q1',
          pregunta: '¿A qué equivale exactamente 1 MPa en unidades de Newtons y milímetros?',
          opciones: ['1 N/mm²', '1000 N/mm²', '0.001 N/mm²', '10 N/cm²'],
          correcta: 0,
          explicacion: '1 MPa = 10⁶ N/m² = 10⁶ N / (10⁶ mm²) = 1 N/mm². Esta equivalencia ahorra muchos errores de conversión en exámenes.'
        },
        {
          id: 'sol-t1-q2',
          pregunta: 'La ley de Hooke (σ = E·ε) solo es válida cuando el material trabaja:',
          opciones: [
            'Por encima del esfuerzo último σ_u.',
            'En la zona de endurecimiento por deformación.',
            'Dentro de la región lineal-elástica (debajo del límite de proporcionalidad).',
            'Exclusivamente bajo compresión.'
          ],
          correcta: 2,
          explicacion: 'La proporcionalidad directa entre esfuerzo y deformación se mantiene únicamente hasta el límite de proporcionalidad.'
        },
        {
          id: 'sol-t1-q3',
          pregunta: 'Si duplicas el diámetro de una barra circular maciza manteniendo P, L y E constantes, su alargamiento axial δ:',
          opciones: [
            'Se reduce a la mitad.',
            'Se reduce a una cuarta parte.',
            'Se duplica.',
            'No cambia.'
          ],
          correcta: 1,
          explicacion: 'El área depende del cuadrado del diámetro (A ∝ d²). Al duplicar d, el área se cuadruplica y δ = PL/(AE) se divide entre 4.'
        },
        {
          id: 'sol-t1-q4',
          pregunta: 'En el ensayo de tensión de un acero dúctil (como A36), la fluencia indica que:',
          opciones: [
            'La probeta se fractura de forma frágil sin aviso.',
            'El material sufre deformaciones plásticas permanentes considerables casi sin aumento de carga.',
            'El módulo de elasticidad E se vuelve infinito.',
            'El esfuerzo transversal supera al axial.'
          ],
          correcta: 1,
          explicacion: 'La meseta de fluencia caracteriza a los aceros dúctiles y avisa visualmente antes del colapso estructural.'
        }
      ]
    },
    {
      id: 'sol-t2',
      numero: 2,
      titulo: 'Torsión en ejes circulares',
      resumen: 'Esfuerzo cortante por torsión, momento polar de inercia J y ángulo de giro elástico.',
      teoria: {
        enPalabrasSimples:
          'Piensa en cuando exprimes una toalla mojada o aprietas un tornillo con llave de cruz: aplicas un giro (par torsor T) que intenta deslizar una rebanada transversal respecto a la vecina. En un eje circular el esfuerzo cortante es cero justo en el centro y máximo en la piel exterior; por eso los ejes huecos son tan eficientes, pues quitan material del centro donde casi no trabaja.',
        formulas: [
          {
            nombre: 'Fórmula de la torsión (esfuerzo cortante máximo)',
            expresion: 'τ_max = (T · c) / J   |   J_macizo = (π · d⁴) / 32   |   J_hueco = (π / 32) · (D⁴ − d⁴)',
            variables: 'τ_max: esfuerzo cortante máximo en la fibra exterior (Pa o MPa); T: par torsor interno (N·m o N·mm); c: radio exterior (m o mm); J: momento polar de inercia (m⁴ o mm⁴).',
            equivalenciaIngles: '1 lb·ft = 12 lb·in · 1 kip·in = 112.98 N·m. En sistema inglés suele darse potencia P en hp: T(lb·in) = 63,025 · hp / rpm.'
          },
          {
            nombre: 'Ángulo de torsión elástico',
            expresion: 'φ = (T · L) / (J · G)  [radianes]',
            variables: 'φ: ángulo de giro en radianes (1 rad = 180/π ≈ 57.296°); L: longitud del eje; G: módulo de elasticidad al cortante o rigidez (acero ≈ 77–80 GPa).',
            equivalenciaIngles: 'En SI con potencia en Watts y frecuencia f en Hz: T = P / ω = P / (2πf).'
          }
        ],
        trampaExamen:
          'Reportar el ángulo φ directamente en grados sin multiplicar por (180/π), o calcular J_hueco como π(D − d)⁴/32 en lugar de π(D⁴ − d⁴)/32. ¡La diferencia de cuartas potencias NO es la cuarta potencia de la diferencia!',
        aplicacionLab:
          'En el laboratorio se ensaya una barra de aluminio o acero en el torsiómetro para medir la pendiente T vs. φ y comprobar experimentalmente el módulo de rigidez G.'
      },
      ejercicios: [
        {
          id: 'sol-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo cortante en eje circular macizo',
          enunciado:
            'Un eje de transmisión circular macizo de acero de una compuerta mecánica recibe un par torsor constante de 1.8 kN·m.',
          datos: [
            'Par torsor T = 1.8 kN·m',
            'Diámetro macizo d = 50 mm'
          ],
          pregunta: 'Calcula el esfuerzo cortante máximo τ_max en la superficie exterior del eje en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 73.34,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Usa τ_max = (T · c) / J. Para un eje circular macizo esto simplifica a τ_max = (16 · T) / (π · d³).'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Convierte T = 1.8 kN·m = 1,800 N·m = 1,800,000 N·mm para que el resultado salga directo en N/mm² = MPa.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'Sustituye τ_max = (16 × 1,800,000) / (π × 50³) = 28,800,000 / (125,000 · π).'
            }
          ],
          solucion: [
            'Paso 1: Convertimos el par torsor: T = 1.8 kN·m = 1,800,000 N·mm. Radio c = 25 mm.',
            'Paso 2: Momento polar de inercia: J = π(50)⁴ / 32 = 613,592.3 mm⁴.',
            'Paso 3: Esfuerzo cortante máximo: τ_max = (1,800,000 × 25) / 613,592.3 = 73.339 MPa.',
            'Resultado final: τ_max = 73.34 MPa.'
          ]
        },
        {
          id: 'sol-t2-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Ángulo de giro en eje tubular hueco',
          enunciado:
            'Un eje hueco de acero estructural de 2.0 m de longitud transmite un par torsor uniforme de 3.2 kN·m entre dos acoplamientos.',
          datos: [
            'Par torsor T = 3.2 kN·m',
            'Longitud L = 2.0 m',
            'Diámetro exterior D = 80 mm',
            'Diámetro interior d = 60 mm',
            'Módulo de rigidez G = 77 GPa'
          ],
          pregunta: 'Calcula el ángulo total de torsión φ del eje expresado en grados (°).',
          unidad: '°',
          respuestaCorrecta: 1.73,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula primero J = (π/32)(D⁴ − d⁴) y luego φ = (T · L) / (J · G) en radianes.'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Usa N y mm: T = 3,200,000 N·mm, L = 2,000 mm, G = 77,000 N/mm². Al final convierte radianes a grados multiplicando por 180/π.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'J = (π/32)(80⁴ − 60⁴) = 2,748,893.6 mm⁴. Luego φ_rad = (3,200,000 × 2,000) / (2,748,893.6 × 77,000).'
            }
          ],
          solucion: [
            'Paso 1: Momento polar hueco: J = (π/32)(80⁴ − 60⁴) = (π/32)(40,960,000 − 12,960,000) = 2,748,893.6 mm⁴.',
            'Paso 2: Unidades consistentes: T = 3,200,000 N·mm, L = 2,000 mm, G = 77,000 N/mm².',
            'Paso 3: Ángulo en radianes: φ = (3,200,000 × 2,000) / (2,748,893.6 × 77,000) = 0.03024 rad.',
            'Paso 4: Conversión a grados: φ = 0.03024 × (180 / π) = 1.732°.',
            'Resultado final: φ = 1.73°.'
          ]
        },
        {
          id: 'sol-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Eficiencia de ejes huecos frente a ejes macizos',
          enunciado:
            'Se comparan dos ejes circulares del mismo acero, misma longitud y exactamente la misma área transversal (mismo peso): uno es macizo y el otro es tubular hueco.',
          datos: [
            'Mismo material (G y τ_perm idénticos)',
            'Misma área de sección transversal A_macizo = A_hueco',
            'Sometidos al mismo par torsor T'
          ],
          pregunta: '¿Cuál afirmación es físicamente correcta sobre el eje tubular hueco?',
          opciones: [
            { id: 'a', texto: 'El eje macizo siempre resiste mayor par torsor porque no tiene vacío interior.' },
            { id: 'b', texto: 'El eje hueco posee mayor momento polar J, por lo que desarrolla menor τ_max y menor ángulo de giro φ.' },
            { id: 'c', texto: 'Ambos ejes tienen el mismo momento polar J porque su área transversal es idéntica.' },
            { id: 'd', texto: 'El esfuerzo cortante es uniforme en todo el radio del eje macizo.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Principio clave',
              texto: 'El momento polar de inercia es J = ∫ r² dA, por lo que alejar el área del eje centroidal aumenta enormemente J.'
            },
            {
              nivel: 2,
              titulo: 'Distribución de esfuerzo',
              texto: 'En torsión elástica τ(r) = (T·r)/J es nulo en el centro y máximo en el borde exterior.'
            },
            {
              nivel: 3,
              titulo: 'Conclusión mecánica',
              texto: 'Con igual área, el tubo ubica toda su masa a radios mayores, incrementando J y reduciendo tanto τ_max como φ.'
            }
          ],
          solucion: [
            'Paso 1: El esfuerzo cortante por torsión crece linealmente con la distancia radial r desde el centro.',
            'Paso 2: Al distribuir la misma área transversal a un radio mayor (sección tubular), J = ∫ r² dA crece sustancialmente.',
            'Paso 3: Con un J mayor, tanto el ángulo de torsión φ = TL/(JG) como el esfuerzo máximo τ_max = Tc/J son menores que en la barra maciza de igual peso.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sol-t2-q1',
          pregunta: 'En un eje circular macizo sometido a torsión pura elástica, ¿dónde se presenta el esfuerzo cortante máximo?',
          opciones: [
            'En el centro geométrico (r = 0).',
            'A la mitad del radio (r = c/2).',
            'En toda la superficie exterior (r = c).',
            'Únicamente en el plano de apoyo.'
          ],
          correcta: 2,
          explicacion: 'Como τ = T·r/J, el esfuerzo cortante crece linealmente desde cero en el centro hasta su valor máximo en r = c.'
        },
        {
          id: 'sol-t2-q2',
          pregunta: 'La fórmula τ = Tc/J es estrictamente aplicable a secciones transversales:',
          opciones: [
            'Circulares macizas o circulares huecas concéntricas.',
            'Rectangulares esbeltas.',
            'Cualquier perfil metálico en I o canal C.',
            'Secciones triangulares macizas.'
          ],
          correcta: 0,
          explicacion: 'Solo las secciones circulares permanecen planas sin alabeo al torsionarse; secciones no circulares sufren alabeo y usan otras expresiones.'
        },
        {
          id: 'sol-t2-q3',
          pregunta: 'Un eje de acero fracturado por torsión en un material frágil (como hierro fundido o tiza) rompe formando una hélice a:',
          opciones: ['0° respecto al eje longitudinal.', '90° (corte plano transversal).', '45° respecto al eje longitudinal.', '60° respecto al eje longitudinal.'],
          correcta: 2,
          explicacion: 'El cortante puro genera esfuerzos principales de tensión a 45°; los materiales frágiles fallan por tensión a lo largo de ese plano helicoidal.'
        },
        {
          id: 'sol-t2-q4',
          pregunta: 'Si en un eje en serie no hay pares externos intermedios, el par torsor interno T a lo largo del eje es:',
          opciones: ['Linealmente creciente.', 'Constante.', 'Igual a cero en el centro.', 'Inversamente proporcional al diámetro.'],
          correcta: 1,
          explicacion: 'Por equilibrio de momentos alrededor del eje longitudinal, el par interno solo cambia donde existe un par torsor externo aplicado.'
        }
      ]
    },
    {
      id: 'sol-t3',
      numero: 3,
      titulo: 'Diagramas de fuerza cortante y momento flexionante',
      resumen: 'Cálculo de reacciones, funciones V(x) y M(x), método de áreas y relaciones diferenciales.',
      teoria: {
        enPalabrasSimples:
          'Cuando una trabe soporta losas y muros, en cada sección transversal aparecen dos "defensas" internas: la fuerza cortante V, que intenta rebanar la viga verticalmente como unas tijeras, y el momento flexionante M, que intenta doblarla como una regla de plástico. Graficar V(x) y M(x) nos revela exactamente en qué metro debemos poner más varillas longitudinales y dónde cerrar los estribos.',
        formulas: [
          {
            nombre: 'Relaciones diferenciales de equilibrio en vigas',
            expresion: 'dV / dx = −w(x)   |   dM / dx = V(x)',
            variables: 'w(x): carga distribuida hacia abajo (kN/m); V(x): fuerza cortante interna (kN); M(x): momento flexionante interno (kN·m).',
            equivalenciaIngles: '1 kip/ft = 14.594 kN/m · 1 kip·ft = 1.3558 kN·m. En libros estadounidenses w suele darse en lb/ft o klf.'
          },
          {
            nombre: 'Casos canónicos de verificación rápida',
            expresion: 'Simplemente apoyada (w unif.): M_max = wL² / 8   |   Puntual al centro: M_max = PL / 4',
            variables: 'L: claro libre entre apoyos (m); P: carga puntual (kN); w: carga distribuida uniforme (kN/m).',
            equivalenciaIngles: 'Método de áreas: ΔV = −∫w dx y ΔM = ∫V dx (el cambio de momento es el área bajo el diagrama de cortante).'
          }
        ],
        trampaExamen:
          'Confundir el signo de un momento puntual aplicado (un par horario produce un salto HACIA ARRIBA en el diagrama M(x) con la convención estándar de Beer/Hibbeler) o asumir que el momento máximo siempre ocurre al centro aunque la carga sea asimétrica.',
        aplicacionLab:
          'En diseño estructural de trabes de concreto reforzado, el diagrama de M define el acero longitudinal (tensión abajo en zona positiva y arriba sobre apoyos continuos) y el de V define el espaciamiento de estribos.'
      },
      ejercicios: [
        {
          id: 'sol-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Viga simplemente apoyada con carga combinada',
          enunciado:
            'Una trabe simplemente apoyada de 6.0 m de claro soporta una carga muerta uniformemente distribuida de 12 kN/m en toda su longitud y además una columna apeada al centro del claro transmite una carga puntual de 20 kN.',
          datos: [
            'Claro L = 6.0 m',
            'Carga distribuida uniforme w = 12 kN/m',
            'Carga puntual al centro (x = 3.0 m) P = 20 kN'
          ],
          pregunta: 'Calcula el momento flexionante máximo M_max de la viga en kN·m.',
          unidad: 'kN·m',
          respuestaCorrecta: 84,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.5,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Por simetría, ambos efectos tienen su máximo al centro del claro (x = L/2): M_max = wL²/8 + PL/4.'
            },
            {
              nivel: 2,
              titulo: 'Verificación por reacciones',
              texto: 'La carga total es 12×6 + 20 = 92 kN, así que cada reacción vale R_A = R_B = 46 kN.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'M_max = (12 × 6²)/8 + (20 × 6)/4, o integrando desde A hasta x = 3 m: M = 46(3) − 12(3)(1.5).'
            }
          ],
          solucion: [
            'Paso 1: Por simetría, la carga total es W_total = 12(6) + 20 = 92 kN, por lo que R_A = R_B = 46 kN.',
            'Paso 2: El cortante cruza por cero exactamente al centro del claro (x = 3.0 m).',
            'Paso 3: Cortando justo antes del centro: M(3) = R_A(3) − w(3)(3/2) = 46(3) − 12(4.5) = 138 − 54 = 84 kN·m.',
            'Paso 4: Verificación por superposición: wL²/8 + PL/4 = 54 + 30 = 84 kN·m.',
            'Resultado final: M_max = 84 kN·m.'
          ]
        },
        {
          id: 'sol-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Voladizo con carga triangular',
          enunciado:
            'Una viga en voladizo de 4.0 m está empotrada en el extremo izquierdo A y libre en B. Soporta una carga distribuida triangular que vale 0 en el extremo libre B y crece linealmente hasta w₀ = 15 kN/m en el empotramiento A.',
          datos: [
            'Longitud del voladizo L = 4.0 m',
            'Intensidad máxima en el empotramiento A: w₀ = 15 kN/m',
            'Intensidad en el extremo libre B: 0 kN/m'
          ],
          pregunta: 'Calcula la magnitud del momento flexionante en el empotramiento |M_A| en kN·m.',
          unidad: 'kN·m',
          respuestaCorrecta: 40,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.4,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Reemplaza la carga triangular por su fuerza resultante R = (1/2)·w₀·L aplicada en el centroide del triángulo.'
            },
            {
              nivel: 2,
              titulo: 'Ubicación del centroide',
              texto: 'El centroide de un triángulo rectángulo está a L/3 medido desde el lado de mayor altura (empotramiento A).'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'R = 0.5 × 15 × 4 = 30 kN; brazo de palanca d = 4/3 m. Multiplica |M_A| = R · d.'
            }
          ],
          solucion: [
            'Paso 1: Fuerza equivalente de la carga triangular: R = (1/2) · w₀ · L = 0.5 × 15 × 4 = 30 kN.',
            'Paso 2: El centroide del triángulo se ubica a x̄ = L/3 = 4/3 m medido desde el empotramiento A (donde la carga es máxima).',
            'Paso 3: Por equilibrio de momentos en A: |M_A| = R · (L/3) = 30 × (4/3) = 40 kN·m (momento negativo interno M_A = −40 kN·m).',
            'Resultado final: |M_A| = 40 kN·m.'
          ]
        },
        {
          id: 'sol-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Lectura crítica de relaciones entre w, V y M',
          enunciado:
            'Analizas el diagrama de fuerza cortante V(x) de una viga sin momentos concentrados externos en un tramo donde actúan solo cargas verticales distribuidas hacia abajo.',
          datos: [
            'dV/dx = −w(x)',
            'dM/dx = V(x)',
            'No hay pares concentrados en el interior del tramo'
          ],
          pregunta: '¿Qué conclusión es siempre verdadera al pasar del diagrama de cortante al de momento?',
          opciones: [
            { id: 'a', texto: 'Donde V(x) = 0, el momento flexionante M(x) también vale cero.' },
            { id: 'b', texto: 'Donde V(x) cruza de positivo a negativo, M(x) alcanza un máximo local y su pendiente vale cero.' },
            { id: 'c', texto: 'Una carga uniformemente distribuida produce un diagrama de momentos lineal.' },
            { id: 'd', texto: 'Si V(x) es constante y positivo, el momento flexionante M(x) es constante.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Principio clave',
              texto: 'Recuerda de cálculo diferencial: dM/dx = V(x), así que V(x) ES la pendiente de la curva M(x).'
            },
            {
              nivel: 2,
              titulo: 'Criterio de la primera derivada',
              texto: 'Si la derivada (V) pasa de positiva a negativa al cruzar cero, la función (M) sube y luego baja: alcanza un máximo local.'
            },
            {
              nivel: 3,
              titulo: 'Grado polinomial',
              texto: 'Carga constante (grado 0) → V lineal (grado 1) → M parabólico (grado 2).'
            }
          ],
          solucion: [
            'Paso 1: Como dM/dx = V(x), un cruce de V(x) de positivo a negativo implica que M(x) pasa de crecer a decrecer.',
            'Paso 2: Por tanto, en ese punto existe un máximo local de momento flexionante con tangente horizontal (pendiente cero).',
            'Paso 3: Las demás opciones son falsas: w constante da M parabólico, y V constante positivo da M lineal creciente.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sol-t3-q1',
          pregunta: 'En una viga sometida únicamente a carga distribuida uniforme w hacia abajo, ¿qué forma tienen los diagramas de V(x) y M(x)?',
          opciones: [
            'V constante y M lineal.',
            'V lineal inclinado y M parabólico de segundo grado.',
            'V parabólico y M cúbico.',
            'Ambos son escalonados constantes.'
          ],
          correcta: 1,
          explicacion: 'Al integrar una carga constante w una vez se obtiene V lineal; al integrar V se obtiene M parabólico.'
        },
        {
          id: 'sol-t3-q2',
          pregunta: '¿Qué provoca un salto vertical discontinuo en el diagrama de momento flexionante M(x)?',
          opciones: [
            'Una carga puntual vertical P.',
            'Un momento (par) concentrado M₀ aplicado en ese punto.',
            'El inicio de una carga triangular.',
            'Un cambio de sección de la viga.'
          ],
          correcta: 1,
          explicacion: 'Una carga puntual provoca salto en V(x); un par concentrado M₀ provoca salto en M(x).'
        },
        {
          id: 'sol-t3-q3',
          pregunta: 'En un extremo libre de una viga en voladizo (sin cargas puntuales ni pares aplicados en la punta), ¿cuánto valen V y M?',
          opciones: ['V máximo y M máximo.', 'V = 0 y M = 0.', 'V = 0 y M máximo.', 'V máximo y M = 0.'],
          correcta: 1,
          explicacion: 'En la punta libre sin cargas concentradas no existe fuerza ni momento interno que equilibrar, por lo que ambos son cero.'
        },
        {
          id: 'sol-t3-q4',
          pregunta: 'Un punto de inflexión en la elástica de una viga (donde cambia de concavidad) corresponde en el diagrama de momentos a:',
          opciones: ['M máximo.', 'V = 0.', 'M = 0 (cruce por cero de momento).', 'V máximo.'],
          correcta: 2,
          explicacion: 'La curvatura es proporcional a M/(EI); cuando M cambia de signo pasando por cero, la curvatura cambia de concavidad.'
        }
      ]
    },
    {
      id: 'sol-t4',
      numero: 4,
      titulo: 'Esfuerzos por flexión y cortante en vigas',
      resumen: 'Fórmula de la escuadría (Navier), módulo de sección S, fórmula de Jourawski y secciones rectangulares o perfil I.',
      teoria: {
        enPalabrasSimples:
          'Al doblar una viga hacia abajo (momento positivo), las fibras de arriba se aplastan (compresión) y las de abajo se estiran (tensión); justo a la mitad, en el eje neutro, no hay ni compresión ni tensión. En cambio, el esfuerzo cortante que intenta deslizar horizontalmente unas capas de la viga sobre otras es cero en los bordes superior e inferior y máximo justo en el eje neutro.',
        formulas: [
          {
            nombre: 'Fórmula de la flexión (Navier)',
            expresion: 'σ = −(M · y) / I   |   σ_max = (M · c) / I = M / S',
            variables: 'σ: esfuerzo normal por flexión (MPa); M: momento flexionante (N·mm); y: distancia desde el eje neutro (mm); c: distancia a la fibra extrema (mm); I: momento de inercia respecto al eje neutro (mm⁴); S = I/c: módulo de sección (mm³).',
            equivalenciaIngles: 'En perfiles AISC (sistema inglés), S_x viene en in³ y M en kip·in para obtener σ en ksi (1 in³ = 16,387 mm³).'
          },
          {
            nombre: 'Esfuerzo cortante transversal (Jourawski)',
            expresion: 'τ = (V · Q) / (I · t)   |   Rectángulo: τ_max = (3 · V) / (2 · A)',
            variables: 'V: fuerza cortante (N); Q = A\'·ȳ\': primer momento de área arriba/abajo del corte (mm³); t: ancho de la sección en el corte (mm).',
            equivalenciaIngles: 'Para perfiles I, una aproximación rápida de obra es τ_alma ≈ V / (d · t_w).'
          }
        ],
        trampaExamen:
          'Usar el centroide geométrico del total para Q en lugar del área PARCIAL por encima (o por debajo) del plano donde calculas τ, o olvidar aplicar el teorema de Steiner (I = Σ[I_c + A·d²]) en secciones compuestas T o I asimétricas.',
        aplicacionLab:
          'En ensayos de vigas de madera o concreto a flexión en tres o cuatro puntos (módulo de ruptura), la falla por flexión inicia siempre en la fibra inferior más alejada del eje neutro.'
      },
      ejercicios: [
        {
          id: 'sol-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo máximo de flexión en viga rectangular',
          enunciado:
            'Una viga de sección rectangular maciza de 200 mm de base y 400 mm de peralte resiste un momento flexionante positivo de 64 kN·m en el centro del claro.',
          datos: [
            'Base b = 200 mm',
            'Peralte h = 400 mm',
            'Momento flexionante M = 64 kN·m'
          ],
          pregunta: 'Calcula el esfuerzo normal máximo por flexión σ_max en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 12.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.1,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Usa σ_max = (M · c) / I, con I = b·h³/12 y c = h/2. Para un rectángulo esto simplifica a σ_max = 6M / (b·h²).'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Convierte M = 64 kN·m = 64,000,000 N·mm y conserva b y h en mm para obtener N/mm² = MPa.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'σ_max = (6 × 64,000,000) / (200 × 400²) = 384,000,000 / 32,000,000.'
            }
          ],
          solucion: [
            'Paso 1: Momento de inercia: I = b·h³/12 = 200 × 400³ / 12 = 1.0667 × 10⁹ mm⁴.',
            'Paso 2: Distancia a la fibra extrema: c = h/2 = 200 mm. Módulo de sección: S = I/c = b·h²/6 = 5.3333 × 10⁶ mm³.',
            'Paso 3: Convertimos M = 64 kN·m = 64 × 10⁶ N·mm.',
            'Paso 4: σ_max = M / S = (64 × 10⁶) / (5.3333 × 10⁶) = 12.00 MPa.',
            'Resultado final: σ_max = 12.0 MPa.'
          ]
        },
        {
          id: 'sol-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Esfuerzo cortante máximo en el eje neutro',
          enunciado:
            'La misma viga rectangular de 200 mm × 400 mm experimenta una fuerza cortante máxima V = 120 kN junto a uno de sus apoyos.',
          datos: [
            'Base b = 200 mm',
            'Peralte h = 400 mm',
            'Fuerza cortante V = 120 kN'
          ],
          pregunta: 'Calcula el esfuerzo cortante máximo transversal τ_max en el eje neutro en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 2.25,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'De la fórmula general τ = VQ/(It), para toda sección rectangular maciza resulta τ_max = 1.5 · (V / A).'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'V = 120,000 N y A = 200 × 400 = 80,000 mm². El cociente N/mm² ya está en MPa.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'τ_prom = 120,000 / 80,000 = 1.50 MPa; luego multiplica por 3/2 (1.5).'
            }
          ],
          solucion: [
            'Paso 1: Área transversal A = 200 × 400 = 80,000 mm².',
            'Paso 2: Esfuerzo cortante promedio: τ_prom = V / A = 120,000 N / 80,000 mm² = 1.50 MPa.',
            'Paso 3: En una sección rectangular la distribución de τ es parabólica con pico en el eje neutro igual a 3/2 del promedio: τ_max = 1.5 × 1.50 = 2.25 MPa.',
            'Resultado final: τ_max = 2.25 MPa.'
          ]
        },
        {
          id: 'sol-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Trabajo estructural en vigas perfil IPR (perfil I)',
          enunciado:
            'Al diseñar una viga metálica de acero con perfil I (IPR) sometida a cargas gravitacionales de un entrepiso, debes decidir la función mecánica de los patines y del alma.',
          datos: [
            'Patines: placas horizontales alejadas del eje neutro',
            'Alma: placa vertical central que une ambos patines'
          ],
          pregunta: '¿Qué enunciado describe con precisión cómo se reparten los esfuerzos en una viga perfil I?',
          opciones: [
            { id: 'a', texto: 'El alma resiste casi toda la flexión y los patines resisten el cortante.' },
            { id: 'b', texto: 'Los patines aportan la mayor parte de I para resistir la flexión, mientras que el alma absorbe casi todo el esfuerzo cortante.' },
            { id: 'c', texto: 'El esfuerzo cortante τ es máximo en los bordes exteriores de los patines.' },
            { id: 'd', texto: 'Colocar el perfil acostado (forma de H) brinda exactamente la misma resistencia a flexión.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Principio clave',
              texto: 'Recuerda σ = My/I: colocar masa lejos del eje neutro (patines) maximiza I y S.'
            },
            {
              nivel: 2,
              titulo: 'Distribución del cortante',
              texto: 'Al pasar del patín ancho al alma delgada, t disminuye bruscamente y τ = VQ/(It) da un salto grande en el alma.'
            },
            {
              nivel: 3,
              titulo: 'Orientación del perfil',
              texto: 'La inercia I_x (perfil vertical en I) es muchas veces mayor que I_y (acostado en H).'
            }
          ],
          solucion: [
            'Paso 1: Los patines están a la máxima distancia y del eje neutro, generando la mayor contribución al momento de inercia I_x y absorbiendo las fuerzas principales de flexión.',
            'Paso 2: El alma tiene espesor pequeño t_w y se ubica cerca del eje neutro, donde Q es máximo; por ello soporta alrededor del 90% de la fuerza cortante V.',
            'Paso 3: En las superficies exteriores superior e inferior siempre se cumple τ = 0.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sol-t4-q1',
          pregunta: 'Si aumentas al doble el peralte h de una viga rectangular (manteniendo constante la base b), su momento de inercia I:',
          opciones: ['Se duplica.', 'Se cuadruplica.', 'Aumenta 8 veces.', 'Aumenta 16 veces.'],
          correcta: 2,
          explicacion: 'Como I = b·h³/12, al duplicar h el factor es 2³ = 8 veces mayor rigidez a flexión.'
        },
        {
          id: 'sol-t4-q2',
          pregunta: 'En el eje neutro de una viga sometida a flexión y cortante simultáneos:',
          opciones: [
            'σ es máximo y τ = 0.',
            'σ = 0 y τ es máximo (en secciones simétricas estándar).',
            'Tanto σ como τ valen cero.',
            'Tanto σ como τ son máximos.'
          ],
          correcta: 1,
          explicacion: 'En y = 0, σ = −My/I = 0, mientras que Q alcanza su valor máximo en el eje neutro.'
        },
        {
          id: 'sol-t4-q3',
          pregunta: 'El eje neutro en flexión elástica pura pasa siempre por:',
          opciones: [
            'La mitad exacta de la altura total sin importar la forma.',
            'El centroide del área de la sección transversal.',
            'La fibra de mayor compresión.',
            'El punto de aplicación de la carga.'
          ],
          correcta: 1,
          explicacion: 'Del equilibrio horizontal ∫σ dA = 0 se deduce que ∫y dA = 0, es decir, el eje neutro pasa por el centroide.'
        },
        {
          id: 'sol-t4-q4',
          pregunta: 'En una viga rectangular maciza, el esfuerzo cortante máximo es igual a:',
          opciones: ['V / A', '1.33 · (V / A)', '1.50 · (V / A)', '2.00 · (V / A)'],
          correcta: 2,
          explicacion: 'Para un rectángulo, τ_max = 3V / (2A) = 1.5 · (V/A).'
        }
      ]
    },
    {
      id: 'sol-t5',
      numero: 5,
      titulo: 'Transformación de esfuerzos y Círculo de Mohr',
      resumen: 'Esfuerzos en planos inclinados, esfuerzos principales, cortante máximo y representación gráfica de Mohr.',
      teoria: {
        enPalabrasSimples:
          'Un mismo punto dentro de una viga o presa siente esfuerzos diferentes según el ángulo con el que lo "cortes". El Círculo de Mohr es un mapa geométrico que reúne todos los posibles pares (σ, τ) al girar el plano de corte 360°: los extremos izquierdo y derecho del círculo te dan los esfuerzos principales (máxima tensión y compresión con cortante cero), y el punto más alto te da el cortante máximo.',
        formulas: [
          {
            nombre: 'Centro y radio del Círculo de Mohr (esfuerzo plano)',
            expresion: 'σ_prom = (σ_x + σ_y) / 2   |   R = √[ ((σ_x − σ_y)/2)² + τ_xy² ]',
            variables: 'σ_x, σ_y: esfuerzos normales (positivos en tensión, negativos en compresión); τ_xy: esfuerzo cortante en el plano (MPa).',
            equivalenciaIngles: 'Las fórmulas son independientes del sistema de unidades siempre que σ_x, σ_y y τ_xy estén todos en MPa o todos en ksi/psi.'
          },
          {
            nombre: 'Esfuerzos principales y cortante máximo en el plano',
            expresion: 'σ₁,₂ = σ_prom ± R   |   τ_max = R   |   tan(2θ_p) = 2·τ_xy / (σ_x − σ_y)',
            variables: 'σ₁: esfuerzo principal máximo; σ₂: esfuerzo principal mínimo; θ_p: ángulo real de los planos principales respecto al eje x.',
            equivalenciaIngles: 'Regla de oro: un ángulo θ en el elemento físico equivale a 2θ en el Círculo de Mohr.'
          }
        ],
        trampaExamen:
          'Olvidar el signo negativo en esfuerzos de compresión (¡si σ_y es compresión va con menos!) o no dividir entre 2 el ángulo leído en el Círculo de Mohr (2θ_p) al rotar el elemento físico.',
        aplicacionLab:
          'Se usa al interpretar rosetas de galgas extensométricas (strain gauges) pegadas a elementos reales y como base directa del criterio de falla de suelos y concreto.'
      },
      ejercicios: [
        {
          id: 'sol-t5-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Esfuerzo principal máximo con Círculo de Mohr',
          enunciado:
            'Un punto crítico en el alma de una viga metálica presenta el siguiente estado de esfuerzo plano.',
          datos: [
            'σ_x = +80 MPa (tensión)',
            'σ_y = −20 MPa (compresión)',
            'τ_xy = 40 MPa'
          ],
          pregunta: 'Calcula el esfuerzo principal máximo σ₁ en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 94.03,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.25,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula el centro σ_prom = (σ_x + σ_y)/2, el radio R = √[((σ_x − σ_y)/2)² + τ_xy²] y luego σ₁ = σ_prom + R.'
            },
            {
              nivel: 2,
              titulo: 'Cuidado con los signos',
              texto: 'σ_y es compresión, así que σ_y = −20 MPa. Entonces σ_x − σ_y = 80 − (−20) = 100 MPa.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'σ_prom = (80 − 20)/2 = 30 MPa; R = √(50² + 40²) = √4100 ≈ 64.03 MPa. Suma 30 + R.'
            }
          ],
          solucion: [
            'Paso 1: Centro del círculo: σ_prom = (80 + (−20)) / 2 = 30.0 MPa.',
            'Paso 2: Semidiferencia: (σ_x − σ_y)/2 = (80 − (−20)) / 2 = 50.0 MPa.',
            'Paso 3: Radio de Mohr: R = √(50² + 40²) = √(2500 + 1600) = √4100 = 64.031 MPa.',
            'Paso 4: Esfuerzo principal máximo: σ₁ = σ_prom + R = 30.0 + 64.031 = 94.03 MPa (y σ₂ = 30 − 64.03 = −34.03 MPa).',
            'Resultado final: σ₁ = 94.03 MPa.'
          ]
        },
        {
          id: 'sol-t5-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Esfuerzo cortante máximo en el plano',
          enunciado:
            'Para el mismo estado de esfuerzo plano del ejercicio anterior (σ_x = +80 MPa, σ_y = −20 MPa, τ_xy = 40 MPa), se requiere revisar la fluencia por cortante en el plano.',
          datos: [
            'σ_x = +80 MPa',
            'σ_y = −20 MPa',
            'τ_xy = 40 MPa'
          ],
          pregunta: 'Calcula el esfuerzo cortante máximo en el plano τ_max en MPa.',
          unidad: 'MPa',
          respuestaCorrecta: 64.03,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'En el Círculo de Mohr, el esfuerzo cortante máximo en el plano coincide exactamente con el radio R.'
            },
            {
              nivel: 2,
              titulo: 'Cuidado con los signos',
              texto: 'Sustituye (σ_x − σ_y)/2 = [80 − (−20)] / 2 = 50 MPa.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'τ_max = R = √(50² + 40²) = √4100.'
            }
          ],
          solucion: [
            'Paso 1: El valor máximo de ordenada τ en el Círculo de Mohr es igual a su radio R.',
            'Paso 2: R = √[((80 − (−20))/2)² + 40²] = √(50² + 40²) = √4100 = 64.031 MPa.',
            'Paso 3: Además, sobre estos planos de cortante máximo actúa un esfuerzo normal igual a σ_prom = 30 MPa.',
            'Resultado final: τ_max = 64.03 MPa.'
          ]
        },
        {
          id: 'sol-t5-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Geometría de ángulos en el Círculo de Mohr',
          enunciado:
            'Al trazar el Círculo de Mohr para un estado de esfuerzo plano general, identificas los planos principales y los planos de esfuerzo cortante máximo en el plano.',
          datos: [
            'Planos principales: τ = 0',
            'Planos de cortante máximo: τ = ±R'
          ],
          pregunta: '¿Qué relación angular y de esfuerzos se cumple siempre en el elemento físico real?',
          opciones: [
            { id: 'a', texto: 'Los planos de cortante máximo están girados 90° respecto a los planos principales.' },
            { id: 'b', texto: 'Los planos de cortante máximo están girados 45° respecto a los planos principales, y en ellos actúa σ = σ_prom.' },
            { id: 'c', texto: 'En los planos de cortante máximo el esfuerzo normal siempre es cero.' },
            { id: 'd', texto: 'El esfuerzo principal σ₁ siempre es igual a σ_x.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Geometría del círculo',
              texto: 'En el Círculo de Mohr, el eje horizontal (planos principales) y la cima vertical (cortante máximo) forman 90°.'
            },
            {
              nivel: 2,
              titulo: 'Relación 2θ ↔ θ',
              texto: 'Si en el círculo hay 90° de separación (2θ = 90°), en el elemento físico real la separación es θ = 45°.'
            },
            {
              nivel: 3,
              titulo: 'Esfuerzo normal asociado',
              texto: 'El punto más alto del círculo tiene abscisa igual al centro: σ = σ_prom.'
            }
          ],
          solucion: [
            'Paso 1: En el Círculo de Mohr, los planos principales (eje horizontal) y los planos de cortante máximo (vertical por el centro) están separados 90°.',
            'Paso 2: Como los ángulos en el círculo son el doble que en el elemento real, en el cuerpo físico están separados 45°.',
            'Paso 3: La coordenada horizontal en el punto de τ_max es el centro del círculo, σ_prom = (σ_x + σ_y)/2 (no necesariamente cero).',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sol-t5-q1',
          pregunta: 'En los planos donde actúan los esfuerzos principales σ₁ y σ₂, el esfuerzo cortante vale:',
          opciones: ['Igual al radio R.', 'Igual a τ_xy.', 'Cero.', 'Igual a σ_prom.'],
          correcta: 2,
          explicacion: 'Por definición, los planos principales son aquellos donde τ = 0 (intersecciones del círculo con el eje σ).'
        },
        {
          id: 'sol-t5-q2',
          pregunta: '¿Qué magnitud permanece invariante (constante) sin importar cuánto gires los ejes x-y?',
          opciones: ['σ_x − σ_y', 'σ_x + σ_y', 'τ_xy', 'σ_x · τ_xy'],
          correcta: 1,
          explicacion: 'La suma σ_x + σ_y = σ₁ + σ₂ = 2·σ_prom es el primer invariante de esfuerzos planos.'
        },
        {
          id: 'sol-t5-q3',
          pregunta: 'Si un elemento está en cortante puro (σ_x = 0, σ_y = 0, τ_xy = 50 MPa), ¿cuánto valen los esfuerzos principales?',
          opciones: ['σ₁ = 50 MPa, σ₂ = 50 MPa', 'σ₁ = +50 MPa, σ₂ = −50 MPa', 'σ₁ = 100 MPa, σ₂ = 0', 'σ₁ = 0, σ₂ = 0'],
          correcta: 1,
          explicacion: 'El centro es 0 y el radio es R = 50 MPa, así que σ₁ = +50 MPa y σ₂ = −50 MPa a 45°.'
        },
        {
          id: 'sol-t5-q4',
          pregunta: 'En el Círculo de Mohr, un giro de 30° en el elemento físico se representa como un giro de:',
          opciones: ['15°', '30°', '60°', '90°'],
          correcta: 2,
          explicacion: 'Las ecuaciones de transformación dependen de 2θ, por lo que 30° físicos equivalen a 60° en el círculo.'
        }
      ]
    },
    {
      id: 'sol-t6',
      numero: 6,
      titulo: 'Pandeo en columnas (carga crítica de Euler)',
      resumen: 'Inestabilidad elástica de elementos esbeltos a compresión, longitud efectiva KL y relación de esbeltez.',
      teoria: {
        enPalabrasSimples:
          'Si presionas una regla de plástico verticalmente por sus extremos, no se aplasta el plástico: de pronto se dobla hacia un lado de manera súbita. Eso es el pandeo. Ocurre en columnas esbeltas mucho antes de que el material llegue a su resistencia de aplastamiento, y depende de la rigidez geométrica (E·I) y de qué tan bien estén restringidos sus apoyos (factor K).',
        formulas: [
          {
            nombre: 'Carga crítica de pandeo elástico de Euler',
            expresion: 'P_cr = (π² · E · I_min) / (K · L)²',
            variables: 'P_cr: carga crítica de pandeo (N); E: módulo de elasticidad (Pa); I_min: momento de inercia mínimo de la sección (m⁴); L: longitud sin arriostrar (m); K: factor de longitud efectiva.',
            equivalenciaIngles: 'Valores teóricos de K: articulada-articulada = 1.0; empotrada-libre = 2.0; empotrada-articulada = 0.7; empotrada-empotrada = 0.5.'
          },
          {
            nombre: 'Esfuerzo crítico y relación de esbeltez',
            expresion: 'σ_cr = (π² · E) / (KL / r)²   |   r = √(I_min / A)',
            variables: 'r: radio de giro mínimo (m o mm); KL/r: relación de esbeltez (adimensional). Solo aplica si σ_cr ≤ σ_p (límite proporcional).',
            equivalenciaIngles: 'En acero estructural AISC/NTC, si KL/r es bajo gobierna pandeo inelástico o fluencia, no Euler puro.'
          }
        ],
        trampaExamen:
          'Usar el momento de inercia fuerte (I_max) en lugar del eje débil (I_min) cuando la columna no está arriostrada lateralmente, o creer que cambiar acero A36 por acero grado 50 (mayor Fy) aumentará P_cr en una columna larga elástica (ambos tienen el mismo E = 200 GPa).',
        aplicacionLab:
          'En obra es crítico verificar el pandeo de puntales metálicos de cimbra y columnas esbeltas de acero; un arriostramiento intermedio reduce L a la mitad y cuadruplica la carga crítica de Euler.'
      },
      ejercicios: [
        {
          id: 'sol-t6-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Columna biarticulada de acero',
          enunciado:
            'Una columna metálica de acero estructural de 4.0 m de altura está articulada en ambos extremos y carece de arriostramiento lateral intermedio.',
          datos: [
            'Longitud L = 4.0 m',
            'Condición de apoyo: articulada-articulada (K = 1.0)',
            'Módulo de elasticidad E = 200 GPa',
            'Momento de inercia mínimo I_min = 4.2 × 10⁶ mm⁴'
          ],
          pregunta: 'Calcula la carga crítica de pandeo de Euler P_cr en kN.',
          unidad: 'kN',
          respuestaCorrecta: 518.15,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 2.0,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Aplica P_cr = (π² · E · I_min) / (K · L)².'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Convierte todo a N y m (o N y mm): I_min = 4.2 × 10⁻⁶ m⁴, E = 200 × 10⁹ N/m², KL = 4.0 m.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'P_cr = π² × (200×10⁹) × (4.2×10⁻⁶) / 4² = (9.8696 × 840,000) / 16 N. Divide entre 1000 para pasar a kN.'
            }
          ],
          solucion: [
            'Paso 1: Convertimos a unidades SI base: E = 200 × 10⁹ N/m², I_min = 4.2 × 10⁻⁶ m⁴, L_e = K·L = 1.0 × 4.0 = 4.0 m.',
            'Paso 2: Aplicamos Euler: P_cr = [π² × (200 × 10⁹) × (4.2 × 10⁻⁶)] / (4.0)².',
            'Paso 3: P_cr = (9.8696 × 840,000) / 16 = 8,290,468 / 16 = 518,154 N.',
            'Paso 4: Dividimos entre 1,000 para expresar en kN: P_cr = 518.15 kN.',
            'Resultado final: P_cr = 518.15 kN.'
          ]
        },
        {
          id: 'sol-t6-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Columna en voladizo (asta/poste) de aluminio',
          enunciado:
            'Un poste cuadrado macizo de aluminio de 60 mm × 60 mm y 2.50 m de altura está empotrado en su zapata y completamente libre en su extremo superior.',
          datos: [
            'Sección cuadrada: b = h = 60 mm',
            'Altura L = 2.50 m',
            'Apoyo empotrado-libre: K = 2.0',
            'Módulo de elasticidad E = 70 GPa'
          ],
          pregunta: 'Determina la carga crítica elástica de Euler P_cr en kN.',
          unidad: 'kN',
          respuestaCorrecta: 29.85,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.3,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula primero I = b⁴ / 12 para la sección cuadrada y usa KL = 2.0 · L en la fórmula de Euler.'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'I = 60⁴ / 12 = 1,080,000 mm⁴ = 1.08 × 10⁻⁶ m⁴; E = 70 × 10⁹ N/m²; KL = 5.0 m.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'P_cr = π² × (70×10⁹) × (1.08×10⁻⁶) / 5² N, y convierte a kN dividiendo entre 1,000.'
            }
          ],
          solucion: [
            'Paso 1: Momento de inercia de la sección cuadrada: I = 60⁴ / 12 = 1,080,000 mm⁴ = 1.08 × 10⁻⁶ m⁴.',
            'Paso 2: Longitud efectiva para empotrada-libre: L_e = K·L = 2.0 × 2.50 = 5.0 m.',
            'Paso 3: P_cr = [π² × (70 × 10⁹) × (1.08 × 10⁻⁶)] / 25 = 746,142 / 25 = 29,845.7 N.',
            'Paso 4: En kilonewtons: P_cr = 29.85 kN.',
            'Resultado final: P_cr = 29.85 kN.'
          ]
        },
        {
          id: 'sol-t6-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Decisión de diseño ante pandeo elástico',
          enunciado:
            'Una columna larga de acero A36 (E = 200 GPa, Fy = 250 MPa) presenta falla por pandeo elástico de Euler antes de llegar a la fluencia. Un compañero propone sustituirla por el mismo perfil exactamente igual pero en acero de alta resistencia grado 50 (E = 200 GPa, Fy = 345 MPa).',
          datos: [
            'Acero A36: E = 200 GPa, Fy = 250 MPa',
            'Acero A572 Gr. 50: E = 200 GPa, Fy = 345 MPa',
            'Mismo perfil, misma longitud L y mismos apoyos K'
          ],
          pregunta: '¿Qué sucederá con la carga crítica de pandeo elástico P_cr y cuál es la mejor medida para incrementarla?',
          opciones: [
            { id: 'a', texto: 'P_cr aumenta en 38% porque Fy subió de 250 a 345 MPa.' },
            { id: 'b', texto: 'P_cr NO cambia porque depende de E, I y KL (y E es igual en ambos aceros); conviene aumentar I_min o arriostrar a media altura.' },
            { id: 'c', texto: 'P_cr disminuye porque el acero más resistente es más rígido.' },
            { id: 'd', texto: 'P_cr se duplica solo por cambiar los pernos de la base.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Revisa las variables de Euler',
              texto: 'Observa P_cr = π²·E·I_min / (KL)²: ¿aparece el esfuerzo de fluencia Fy en algún lugar de la fórmula?'
            },
            {
              nivel: 2,
              titulo: 'Módulo E de los aceros',
              texto: 'Todos los aceros estructurales comparten prácticamente el mismo módulo elástico E ≈ 200 GPa.'
            },
            {
              nivel: 3,
              titulo: 'Cómo ganar capacidad real',
              texto: 'Reducir KL (por ejemplo, arriostrando a la mitad cuadruplica P_cr) o elegir un perfil con mayor I_min (como un tubo cuadrado HSS) sí aumenta P_cr.'
            }
          ],
          solucion: [
            'Paso 1: En columnas esbeltas gobernadas por pandeo elástico, P_cr = π²·E·I_min / (KL)² no depende de Fy.',
            'Paso 2: Como el acero grado 50 tiene el mismo módulo de elasticidad E = 200 GPa que el A36, la columna se pandeará exactamente a la misma carga.',
            'Paso 3: Para incrementar P_cr se debe aumentar I_min (mejor distribución de área) o reducir la longitud efectiva KL mediante arriostramientos o empotramientos.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'sol-t6-q1',
          pregunta: 'Si colocas un arriostramiento lateral en el punto medio de una columna articulada-articulada (reduciendo L a L/2 en ese plano), la carga crítica de Euler en ese plano:',
          opciones: ['Se duplica (×2).', 'Se cuadruplica (×4).', 'Se reduce a la mitad.', 'No cambia.'],
          correcta: 1,
          explicacion: 'Como L está al cuadrado en el denominador, reducir L a L/2 multiplica P_cr por 4.'
        },
        {
          id: 'sol-t6-q2',
          pregunta: '¿Qué condición de apoyos corresponde al factor teórico de longitud efectiva K = 0.5?',
          opciones: [
            'Articulada – articulada.',
            'Empotrada – libre.',
            'Empotrada – articulada.',
            'Empotrada – empotrada.'
          ],
          correcta: 3,
          explicacion: 'Una columna empotrada en ambos extremos presenta puntos de inflexión a L/4 de cada extremo, dejando una longitud efectiva de 0.5·L.'
        },
        {
          id: 'sol-t6-q3',
          pregunta: 'Sin arriostramientos distintos por eje, una columna de sección rectangular b × h (con b < h) se pandeará siempre alrededor del eje:',
          opciones: [
            'De mayor momento de inercia.',
            'De menor momento de inercia (eje débil).',
            'Diagonal a 45°.',
            'Solo depende del área A.'
          ],
          correcta: 1,
          explicacion: 'El pandeo ocurre hacia el lado de menor rigidez flexional, gobernado por I_min (radio de giro mínimo r_min).'
        },
        {
          id: 'sol-t6-q4',
          pregunta: '¿Cuándo deja de ser válida la fórmula elástica de Euler en una columna?',
          opciones: [
            'Cuando el esfuerzo crítico calculado σ_cr supera el límite de proporcionalidad o fluencia del material.',
            'Cuando la columna es muy larga y delgada.',
            'Cuando el material es acero.',
            'Cuando K = 1.0.'
          ],
          correcta: 0,
          explicacion: 'Euler supone comportamiento elástico lineal; si σ_cr > σ_p (columnas cortas o intermedias), el material fluye antes del pandeo elástico.'
        }
      ]
    }
  ]
});
