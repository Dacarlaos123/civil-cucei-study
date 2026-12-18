/* CivilCUCEI Study — Hidráulica I */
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
    'Hidrostática, manometría, cinemática y continuidad, ecuación de Bernoulli y energía, pérdidas en tuberías y flujo uniforme en canales abiertos.',
  bibliografia: [
    'Sotelo Ávila, G. — Hidráulica General, Vol. 1: Fundamentos (Limusa).',
    'Chow, Ven Te — Hidráulica de Canales Abiertos (McGraw-Hill).',
    'Streeter, V. L., Wylie, E. B. & Bedford, K. W. — Mecánica de Fluidos (McGraw-Hill).'
  ],
  temas: [
    {
      id: 'hid-t1',
      numero: 1,
      titulo: 'Propiedades de los fluidos e hidrostática',
      resumen: 'Peso específico, presión hidrostática, manometría diferencial y empuje sobre superficies planas y curvas.',
      teoria: {
        enPalabrasSimples:
          'Cuando buceas en una alberca, tus oídos sienten más presión conforme bajas sin importar si la alberca es enorme o es un pozo angosto: la presión en reposo solo depende de la profundidad vertical y del peso específico del líquido. Sobre una compuerta plana sumergida, el empuje total equivale a la presión en su centroide multiplicada por su área, pero actúa ligeramente más abajo porque el agua empuja más fuerte en el fondo.',
        formulas: [
          {
            nombre: 'Ley hidrostática y manometría',
            expresion: 'P = γ · h = ρ · g · h   |   γ = S · γ_agua',
            variables: 'P: presión manométrica (Pa o kPa); γ: peso específico (N/m³; agua = 9,810 N/m³ = 9.81 kN/m³); ρ: densidad (1,000 kg/m³); S: densidad relativa o gravedad específica (Hg = 13.6).',
            equivalenciaIngles: 'γ_agua = 62.4 lb/ft³ · 1 psi = 6.895 kPa · 1 atm = 101.325 kPa ≈ 10.33 m de columna de agua (mca).'
          },
          {
            nombre: 'Fuerza hidrostática sobre superficie plana sumergida',
            expresion: 'F_R = γ · h_cg · A   |   y_p = y_cg + I_xc / (y_cg · A)',
            variables: 'h_cg: profundidad vertical al centroide (m); A: área mojada (m²); y_p: ubicación del centro de presiones sobre el plano inclinado; I_xc: momento de inercia centroidal.',
            equivalenciaIngles: 'En superficies curvas: F_H = empuje sobre proyección vertical; F_V = peso del volumen de líquido real o imaginario sobre la curva.'
          }
        ],
        trampaExamen:
          'Usar la profundidad del fondo en vez de la profundidad del centroide (h_cg) para calcular F_R, o colocar la fuerza resultante en el centroide en lugar del centro de presiones (y_p siempre queda debajo de y_cg en compuertas verticales/inclinadas).',
        aplicacionLab:
          'En el Laboratorio de Hidráulica del CUCEI se calibra el banco de empuje hidrostático sobre cuadrante sumergido y se miden diferenciales de presión con manómetros en U.'
      },
      ejercicios: [
        {
          id: 'hid-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Empuje hidrostático en compuerta rectangular vertical',
          enunciado:
            'Una compuerta rectangular vertical de control en un tanque de almacenamiento de agua tiene 2.0 m de ancho y 3.0 m de altura. Su borde superior se encuentra sumergido a 1.50 m debajo de la superficie libre del agua.',
          datos: [
            'Ancho de compuerta b = 2.0 m',
            'Altura de compuerta h = 3.0 m',
            'Profundidad del borde superior s = 1.50 m',
            'Peso específico del agua γ = 9.81 kN/m³'
          ],
          pregunta: 'Calcula la magnitud de la fuerza hidrostática resultante F_R sobre la compuerta en kN.',
          unidad: 'kN',
          respuestaCorrecta: 176.58,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Aplica F_R = γ · h_cg · A.'
            },
            {
              nivel: 2,
              titulo: 'Profundidad del centroide',
              texto: 'El centroide de la compuerta está a la mitad de su altura: h_cg = s + h/2 = 1.50 + 1.50 = 3.00 m.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A = 2.0 × 3.0 = 6.0 m². Multiplica F_R = 9.81 kN/m³ × 3.0 m × 6.0 m².'
            }
          ],
          solucion: [
            'Paso 1: Área mojada de la compuerta: A = b · h = 2.0 × 3.0 = 6.0 m².',
            'Paso 2: Profundidad del centroide desde la superficie libre: h_cg = 1.50 + (3.0 / 2) = 3.00 m.',
            'Paso 3: Empuje hidrostático total: F_R = γ · h_cg · A = 9.81 × 3.00 × 6.0 = 176.58 kN.',
            'Resultado final: F_R = 176.58 kN.'
          ]
        },
        {
          id: 'hid-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Manómetro en U con mercurio',
          enunciado:
            'Un manómetro abierto en U con mercurio está conectado al centro de una tubería horizontal que conduce agua. La interfaz agua-mercurio en la rama izquierda se ubica 0.40 m debajo del centro de la tubería, y la columna de mercurio en la rama abierta sube 0.25 m por encima de dicha interfaz.',
          datos: [
            'Peso específico del agua γ_w = 9.81 kN/m³',
            'Gravedad específica del mercurio S_Hg = 13.6',
            'Altura columna de agua h₁ = 0.40 m (baja desde la tubería)',
            'Desnivel de mercurio h₂ = 0.25 m (sube hacia la rama abierta)'
          ],
          pregunta: 'Calcula la presión manométrica P_A en el centro de la tubería en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 29.43,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.2,
          pistas: [
            {
              nivel: 1,
              titulo: 'Regla de recorrido manométrico',
              texto: 'Parte de P_A: suma γ·h cuando bajas en el fluido y resta γ·h cuando subes, hasta igualar a P_atm = 0 (manométrica).'
            },
            {
              nivel: 2,
              titulo: 'Peso específico del mercurio',
              texto: 'γ_Hg = 13.6 · γ_w. Como γ_w = 9.81 kN/m³, trabajar en kN/m³ y metros da resultado directo en kN/m² = kPa.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'P_A + 9.81(0.40) − 13.6(9.81)(0.25) = 0 → P_A = 9.81 · (13.6 × 0.25 − 0.40).'
            }
          ],
          solucion: [
            'Paso 1: Recorremos el manómetro desde el centro A hasta la rama abierta (P_atm = 0 manométrica): P_A + γ_w·h₁ − γ_Hg·h₂ = 0.',
            'Paso 2: Sustituimos γ_Hg = 13.6 · γ_w: P_A = γ_w · (13.6 × 0.25 − 0.40).',
            'Paso 3: P_A = 9.81 × (3.40 − 0.40) = 9.81 × 3.00 = 29.43 kN/m² = 29.43 kPa.',
            'Resultado final: P_A = 29.43 kPa.'
          ]
        },
        {
          id: 'hid-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Centro de presiones en compuerta sumergida',
          enunciado:
            'Una compuerta rectangular vertical sumergida se profundiza más al subir el nivel de agua del embalse, manteniéndose siempre completamente bajo el agua.',
          datos: [
            'y_p = y_cg + I_xc / (y_cg · A)',
            'I_xc y A permanecen constantes',
            'y_cg aumenta al subir el tirante'
          ],
          pregunta: '¿Qué ocurre con el empuje F_R y con la distancia entre el centro de presiones y el centroide (y_p − y_cg)?',
          opciones: [
            { id: 'a', texto: 'F_R aumenta y el centro de presiones se acerca cada vez más al centroide (sin llegar a estar arriba de él).' },
            { id: 'b', texto: 'F_R aumenta y el centro de presiones se aleja cada vez más hacia abajo del centroide.' },
            { id: 'c', texto: 'F_R permanece constante porque el área de la compuerta no cambia.' },
            { id: 'd', texto: 'El centro de presiones sube por encima del centroide a grandes profundidades.' }
          ],
          respuestaCorrecta: 'a',
          pistas: [
            {
              nivel: 1,
              titulo: 'Analiza la fórmula de y_p',
              texto: 'Observa el término de excentricidad e = y_p − y_cg = I_xc / (y_cg · A).'
            },
            {
              nivel: 2,
              titulo: 'Tendencia al crecer y_cg',
              texto: 'Como y_cg está en el denominador, al aumentar la profundidad la excentricidad e se hace más pequeña (pero siempre positiva).'
            },
            {
              nivel: 3,
              titulo: 'Interpretación física',
              texto: 'A gran profundidad la distribución trapecial de presiones es casi uniforme, acercando el punto de aplicación al centroide.'
            }
          ],
          solucion: [
            'Paso 1: Como F_R = γ · h_cg · A, al aumentar la profundidad h_cg la fuerza resultante F_R crece linealmente.',
            'Paso 2: La distancia debajo del centroide es e = I_xc / (y_cg · A) > 0.',
            'Paso 3: Al aumentar y_cg, el denominador crece y e disminuye, acercando y_p a y_cg sin cruzarlo nunca.',
            'Conclusión: La opción correcta es (a).'
          ]
        }
      ],
      quiz: [
        {
          id: 'hid-t1-q1',
          pregunta: 'La presión hidrostática en el fondo de un recipiente abierto con agua depende de:',
          opciones: [
            'El volumen total de agua almacenado.',
            'La forma de las paredes laterales del tanque.',
            'La profundidad vertical de la columna de líquido y su peso específico.',
            'El área del fondo del recipiente.'
          ],
          correcta: 2,
          explicacion: 'Por la paradoja hidrostática, P = γ·h solo depende de la altura vertical h y de γ.'
        },
        {
          id: 'hid-t1-q2',
          pregunta: 'Para una compuerta rectangular vertical cuyo borde superior coincide con la superficie libre del agua (tirante H), el centro de presiones se ubica a una profundidad de:',
          opciones: ['H / 2', 'H / 3', '2H / 3', '3H / 4'],
          correcta: 2,
          explicacion: 'El prisma de presiones es un triángulo desde la superficie hasta el fondo; su centroide está a 2/3 H desde arriba (1/3 H desde el fondo).'
        },
        {
          id: 'hid-t1-q3',
          pregunta: 'En una superficie curva sumergida, la componente vertical de la fuerza hidrostática equivale a:',
          opciones: [
            'La presión en el punto más bajo por el área curva.',
            'El peso del volumen de líquido situado verticalmente sobre la superficie hasta la superficie libre.',
            'Siempre cero si la superficie es cilíndrica.',
            'El doble de la componente horizontal.'
          ],
          correcta: 1,
          explicacion: 'Por equilibrio del bloque de fluido, F_V es igual al peso del volumen de líquido real o imaginario encima de la superficie curva.'
        },
        {
          id: 'hid-t1-q4',
          pregunta: '¿A cuántos metros de columna de agua (mca) equivale aproximadamente una presión manométrica de 98.1 kPa?',
          opciones: ['1.0 mca', '10.0 mca', '100.0 mca', '9.81 mca'],
          correcta: 1,
          explicacion: 'h = P / γ = 98.1 kPa / 9.81 kN/m³ = 10.0 m.'
        }
      ]
    },
    {
      id: 'hid-t2',
      numero: 2,
      titulo: 'Cinemática de fluidos y ecuación de continuidad',
      resumen: 'Gasto volumétrico, flujo permanente y uniforme, conservación de masa en conducciones y bifurcaciones.',
      teoria: {
        enPalabrasSimples:
          'Piensa cuando aprietas con el pulgar la punta de una manguera de jardín: sale la misma cantidad de agua por segundo, pero como el orificio ahora es más chico, el chorro sale disparado mucho más rápido. Eso es la ecuación de continuidad para fluidos incompresibles: el gasto que entra por un tubo (área por velocidad) debe ser igual al gasto que sale.',
        formulas: [
          {
            nombre: 'Ecuación de continuidad (flujo incompresible permanente)',
            expresion: 'Q = A₁ · v₁ = A₂ · v₂   |   v₂ = v₁ · (D₁ / D₂)²',
            variables: 'Q: gasto o caudal (m³/s; 1 m³/s = 1,000 L/s); A: área transversal (m²); v: velocidad media (m/s); D: diámetro interno (m).',
            equivalenciaIngles: '1 ft³/s (cfs) = 28.317 L/s = 448.83 gpm (galones por minuto).'
          },
          {
            nombre: 'Continuidad en nodos o bifurcaciones',
            expresion: 'Σ Q_entrada = Σ Q_salida',
            variables: 'Balance volumétrico en tees, derivaciones o redes de agua potable.',
            equivalenciaIngles: 'Velocidad económica recomendada en tuberías de agua potable: suele estar entre 0.6 y 2.5 m/s.'
          }
        ],
        trampaExamen:
          'Olvidar que el área depende del CUADRADO del diámetro (si D se reduce a la mitad, v se cuadruplica, no se duplica) y confundir litros por segundo (L/s) con metros cúbicos por segundo (m³/s): divide siempre entre 1,000.',
        aplicacionLab:
          'El aforo volumétrico en laboratorio (tanque aforador + cronómetro) y los medidores tipo Venturi verifican directamente la ecuación de continuidad.'
      },
      ejercicios: [
        {
          id: 'hid-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Reducción concéntrica en tubería de agua',
          enunciado:
            'Por una línea de conducción de 200 mm de diámetro interno circula agua a una velocidad media de 1.80 m/s. Aguas abajo, una reducción concéntrica disminuye el diámetro a 100 mm.',
          datos: [
            'Diámetro inicial D₁ = 200 mm',
            'Velocidad inicial v₁ = 1.80 m/s',
            'Diámetro reducido D₂ = 100 mm'
          ],
          pregunta: 'Calcula la velocidad media v₂ en el tramo reducido en m/s.',
          unidad: 'm/s',
          respuestaCorrecta: 7.2,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Por continuidad en tuberías circulares: A₁·v₁ = A₂·v₂ → v₂ = v₁ · (D₁ / D₂)².'
            },
            {
              nivel: 2,
              titulo: 'Relación de diámetros',
              texto: 'Como es una razón de diámetros, no necesitas convertir mm a m: D₁/D₂ = 200 / 100 = 2.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'v₂ = 1.80 × 2² = 1.80 × 4.'
            }
          ],
          solucion: [
            'Paso 1: Aplicamos continuidad: (πD₁²/4)·v₁ = (πD₂²/4)·v₂.',
            'Paso 2: Despejamos v₂ = v₁ · (D₁/D₂)² = 1.80 × (200 / 100)² = 1.80 × 4 = 7.20 m/s.',
            'Resultado final: v₂ = 7.20 m/s.'
          ]
        },
        {
          id: 'hid-t2-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Bifurcación en red de distribución',
          enunciado:
            'Una tubería principal conduce un caudal de 45 L/s y se divide en dos ramales. El ramal 1 tiene diámetro de 150 mm y registra una velocidad media de 1.50 m/s; el ramal 2 tiene diámetro de 100 mm.',
          datos: [
            'Caudal principal Q = 45 L/s',
            'Ramal 1: D₁ = 150 mm, v₁ = 1.50 m/s',
            'Ramal 2: D₂ = 100 mm'
          ],
          pregunta: 'Calcula la velocidad media v₂ en el ramal 2 en m/s.',
          unidad: 'm/s',
          respuestaCorrecta: 2.35,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Balance en el nodo: Q = Q₁ + Q₂, donde Q₁ = A₁·v₁ y v₂ = Q₂ / A₂.'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Convierte todo a metros y segundos: Q = 0.045 m³/s, D₁ = 0.15 m, D₂ = 0.10 m.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A₁ = π(0.15)²/4 = 0.01767 m² → Q₁ = 0.02651 m³/s → Q₂ = 0.045 − 0.02651 = 0.01849 m³/s. Divide entre A₂ = 0.007854 m².'
            }
          ],
          solucion: [
            'Paso 1: Convertimos Q = 45 L/s = 0.045 m³/s.',
            'Paso 2: Área y gasto del ramal 1: A₁ = π(0.15)²/4 = 0.017671 m²; Q₁ = 0.017671 × 1.50 = 0.026507 m³/s.',
            'Paso 3: Gasto restante para el ramal 2: Q₂ = 0.045 − 0.026507 = 0.018493 m³/s.',
            'Paso 4: Área del ramal 2: A₂ = π(0.10)²/4 = 0.007854 m².',
            'Paso 5: Velocidad en ramal 2: v₂ = 0.018493 / 0.007854 = 2.355 m/s.',
            'Resultado final: v₂ = 2.35 m/s.'
          ]
        },
        {
          id: 'hid-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Clasificación cinemática del flujo',
          enunciado:
            'A través de un reductor cónico (tobera convergente) fluye agua con un gasto estrictamente constante en el tiempo Q = 25 L/s.',
          datos: [
            'Q = 25 L/s = constante respecto al tiempo (∂v/∂t = 0)',
            'El diámetro disminuye a lo largo del eje x (∂v/∂x ≠ 0)'
          ],
          pregunta: '¿Cómo se clasifica correctamente este flujo dentro del reductor cónico?',
          opciones: [
            { id: 'a', texto: 'Flujo permanente y uniforme.' },
            { id: 'b', texto: 'Flujo no permanente y uniforme.' },
            { id: 'c', texto: 'Flujo permanente y espacialmente variado (no uniforme).' },
            { id: 'd', texto: 'Flujo no permanente y variado.' }
          ],
          respuestaCorrecta: 'c',
          pistas: [
            {
              nivel: 1,
              titulo: 'Criterio temporal (permanente)',
              texto: 'Permanente significa que en un punto fijo las propiedades no cambian con el tiempo (∂/∂t = 0).'
            },
            {
              nivel: 2,
              titulo: 'Criterio espacial (uniforme)',
              texto: 'Uniforme significa que en un instante dado la velocidad no cambia de una sección a otra (∂/∂s = 0).'
            },
            {
              nivel: 3,
              titulo: 'Aceleración convectiva',
              texto: 'Aunque Q sea constante, el agua acelera al pasar por la reducción: existe aceleración convectiva (flujo variado).'
            }
          ],
          solucion: [
            'Paso 1: Como el gasto no varía con el tiempo, en cada sección fija la velocidad es constante en el tiempo → Flujo permanente.',
            'Paso 2: Como la sección se estrecha a lo largo del recorrido, la velocidad aumenta con la posición → Flujo variado (no uniforme).',
            'Conclusión: La opción correcta es (c).'
          ]
        }
      ],
      quiz: [
        {
          id: 'hid-t2-q1',
          pregunta: '¿A cuántos metros cúbicos por segundo equivale un gasto de 125 L/s?',
          opciones: ['1.25 m³/s', '0.125 m³/s', '0.0125 m³/s', '12.5 m³/s'],
          correcta: 1,
          explicacion: '1 m³ = 1,000 litros, por lo que 125 / 1,000 = 0.125 m³/s.'
        },
        {
          id: 'hid-t2-q2',
          pregunta: 'El vaciado de un tanque por un orificio en el fondo (mientras baja el nivel de agua) es un ejemplo clásico de flujo:',
          opciones: ['Permanente y uniforme.', 'No permanente (transitorio).', 'Estático.', 'Laminar obligado.'],
          correcta: 1,
          explicacion: 'Al descender el nivel de agua con el tiempo, la velocidad y el gasto cambian en cada instante (∂v/∂t ≠ 0).'
        },
        {
          id: 'hid-t2-q3',
          pregunta: '¿Qué representan las líneas de corriente en un flujo permanente?',
          opciones: [
            'Curvas tangentes al vector velocidad en cada punto, por las cuales no cruza fluido perpendicularmente.',
            'Líneas de igual presión atmosférica.',
            'Líneas de igual elevación topográfica.',
            'Ejes de simetría de la bomba.'
          ],
          correcta: 0,
          explicacion: 'Por definición, el vector velocidad es tangente en todo punto a la línea de corriente, y en flujo permanente coincide con la trayectoria.'
        },
        {
          id: 'hid-t2-q4',
          pregunta: 'Si la velocidad en una tubería de 100 mm es de 2 m/s, ¿qué velocidad tendrá en una expansión a 200 mm con el mismo gasto?',
          opciones: ['1.0 m/s', '0.5 m/s', '4.0 m/s', '8.0 m/s'],
          correcta: 1,
          explicacion: 'Al duplicar el diámetro, el área se cuadruplica y la velocidad se reduce a 2 / 4 = 0.5 m/s.'
        }
      ]
    },
    {
      id: 'hid-t3',
      numero: 3,
      titulo: 'Ecuación de Bernoulli y ecuación general de la energía',
      resumen: 'Cargas de posición, presión y velocidad; inclusión de bombas, turbinas, pérdidas de carga y líneas LE/LP.',
      teoria: {
        enPalabrasSimples:
          'El agua dentro de una tubería lleva su energía repartida en tres "cuentas bancarias" expresadas en metros de altura: elevación (z), presión (P/γ) y velocidad (v²/2g). Sin fricción ni máquinas, el total se conserva (Bernoulli); en la vida real una bomba deposita carga (H_B), una turbina retira carga (H_T) y la fricción con accesorios cobra siempre un peaje irreversible (h_L).',
        formulas: [
          {
            nombre: 'Ecuación general de la energía entre secciones 1 y 2',
            expresion: 'z₁ + P₁/γ + v₁²/(2g) + H_B = z₂ + P₂/γ + v₂²/(2g) + H_T + h_L',
            variables: 'z: carga de posición (m); P/γ: carga de presión (m); v²/(2g): carga de velocidad (m); H_B: carga añadida por bomba (m); H_T: carga extraída por turbina (m); h_L: pérdidas totales de carga (m).',
            equivalenciaIngles: 'g = 9.81 m/s² (32.2 ft/s²). Todas las cargas quedan en metros (o pies) de fluido.'
          },
          {
            nombre: 'Potencia hidráulica y potencia requerida en eje de bomba',
            expresion: 'P_hid = γ · Q · H_B   |   P_eje = P_hid / η',
            variables: 'P_hid: potencia entregada al fluido (W o kW si γ en kN/m³); η: eficiencia de la bomba (0 < η ≤ 1).',
            equivalenciaIngles: '1 HP = 745.7 W = 0.7457 kW · En sistema inglés: HP = (γ·Q·H_B) / 550 (con γ en lb/ft³, Q en ft³/s, H_B en ft).'
          }
        ],
        trampaExamen:
          'Sumar las pérdidas h_L del lado izquierdo (en el punto aguas arriba 1) en lugar del lado derecho (aguas abajo 2), o multiplicar por la eficiencia η en vez de dividir cuando calculas la potencia eléctrica que consume una bomba.',
        aplicacionLab:
          'En obra municipal (SIAPA Guadalajara) la ecuación de energía permite dimensionar equipos de bombeo y verificar que la línea piezométrica jamás caiga por debajo de la tubería para evitar cavitación y succión de contaminantes.'
      },
      ejercicios: [
        {
          id: 'hid-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Caída de presión en contracción horizontal (Bernoulli)',
          enunciado:
            'Por una tubería horizontal sin pérdidas circula agua. En la sección 1 (D₁ = 200 mm) la presión manométrica es de 240 kPa y la velocidad es de 2.0 m/s. En la sección 2 el diámetro se reduce a D₂ = 100 mm.',
          datos: [
            'Tubería horizontal: z₁ = z₂, sin pérdidas (h_L = 0)',
            'D₁ = 200 mm, P₁ = 240 kPa, v₁ = 2.0 m/s',
            'D₂ = 100 mm',
            'Densidad del agua ρ = 1,000 kg/m³ (γ = 9.81 kN/m³)'
          ],
          pregunta: 'Calcula la presión manométrica P₂ en la sección estrecha en kPa.',
          unidad: 'kPa',
          respuestaCorrecta: 210,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuaciones a usar',
              texto: 'Primero halla v₂ por continuidad y luego despeja P₂ de Bernoulli: P₂ = P₁ + (ρ/2)(v₁² − v₂²).'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Si usas ρ = 1,000 kg/m³ y v en m/s, (ρ/2)(v₁² − v₂²) resulta en Pascales (Pa); divide entre 1,000 para sumar con P₁ en kPa.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'v₂ = 2.0 × (200/100)² = 8.0 m/s. Luego ΔP = 0.5 × 1000 × (2² − 8²) = −30,000 Pa = −30 kPa.'
            }
          ],
          solucion: [
            'Paso 1: Continuidad: v₂ = v₁ · (D₁/D₂)² = 2.0 × (200/100)² = 8.0 m/s.',
            'Paso 2: Bernoulli con z₁ = z₂: P₁ + ½ρv₁² = P₂ + ½ρv₂².',
            'Paso 3: P₂ = 240 kPa + [0.5 × 1,000 × (4 − 64)] / 1,000 kPa = 240 − 30 = 210.0 kPa.',
            'Resultado final: P₂ = 210 kPa.'
          ]
        },
        {
          id: 'hid-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Potencia de bomba hacia tanque elevado',
          enunciado:
            'Un sistema de bombeo eleva 30 L/s de agua desde la superficie libre de un cárcamo (z₁ = 0 m) hasta un tanque elevado abierto a la atmósfera (z₂ = 22.0 m). Las pérdidas totales por fricción y accesorios son h_L = 5.5 m y la eficiencia del equipo de bombeo es η = 75%.',
          datos: [
            'Gasto Q = 30 L/s = 0.030 m³/s',
            'Desnivel geométrico Δz = 22.0 m',
            'Pérdidas totales h_L = 5.5 m',
            'Eficiencia de bomba η = 0.75',
            'γ_agua = 9.81 kN/m³'
          ],
          pregunta: 'Calcula la potencia requerida en el eje de la bomba P_eje en kW.',
          unidad: 'kW',
          respuestaCorrecta: 10.79,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.15,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Entre dos superficies libres grandes (P₁ = P₂ = 0 y v₁ ≈ v₂ ≈ 0), la energía da H_B = (z₂ − z₁) + h_L. Luego P_eje = (γ · Q · H_B) / η.'
            },
            {
              nivel: 2,
              titulo: 'Verificación de unidades',
              texto: 'kN/m³ × m³/s × m = kN·m/s = kW directamente. No olvides usar Q en m³/s (0.030) y η en decimal (0.75).'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'H_B = 22 + 5.5 = 27.5 m; P_hid = 9.81 × 0.030 × 27.5 = 8.093 kW; divide entre 0.75.'
            }
          ],
          solucion: [
            'Paso 1: Ecuación de energía entre superficies libres (P₁ = P₂ = 0, v₁ ≈ v₂ ≈ 0): H_B = (22.0 − 0) + 5.5 = 27.5 m.',
            'Paso 2: Potencia hidráulica entregada al agua: P_hid = γ·Q·H_B = 9.81 × 0.030 × 27.5 = 8.093 kW.',
            'Paso 3: Potencia requerida en el eje considerando eficiencia: P_eje = 8.093 / 0.75 = 10.791 kW.',
            'Resultado final: P_eje = 10.79 kW.'
          ]
        },
        {
          id: 'hid-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Interpretación de Línea de Energía (LE) y Línea Piezométrica (LP)',
          enunciado:
            'Revisas el perfil hidráulico de una línea de conducción por gravedad sin bombas, con varios cambios de diámetro y válvulas a lo largo del trazo.',
          datos: [
            'LE = z + P/γ + v²/(2g)',
            'LP = z + P/γ'
          ],
          pregunta: '¿Qué comportamiento es físicamente imposible en este sistema por gravedad?',
          opciones: [
            { id: 'a', texto: 'Que la Línea Piezométrica (LP) suba ligeramente en una ampliación gradual de diámetro.' },
            { id: 'b', texto: 'Que la distancia vertical entre LE y LP sea igual a v²/(2g) en cada punto.' },
            { id: 'c', texto: 'Que la Línea de Energía (LE) ascienda en la dirección del flujo sin ninguna bomba.' },
            { id: 'd', texto: 'Que la LP cruce por debajo del eje de la tubería en una loma alta (zona de presión negativa).' }
          ],
          respuestaCorrecta: 'c',
          pistas: [
            {
              nivel: 1,
              titulo: 'Segunda ley de la termodinámica',
              texto: 'En un flujo real sin aporte mecánico externo, la fricción siempre disipa energía total.'
            },
            {
              nivel: 2,
              titulo: 'Diferencia entre LE y LP',
              texto: 'La LP SÍ puede subir en una expansión (energía cinética se convierte en presión), pero la LE siempre desciende.'
            },
            {
              nivel: 3,
              titulo: 'Presión subatmosférica',
              texto: 'La LP puede quedar debajo del tubo (sifón o succión), lo cual indica P manométrica negativa (riesgo de cavitación).'
            }
          ],
          solucion: [
            'Paso 1: La Línea de Energía (LE) representa la energía mecánica total del fluido; sin una bomba que inyecte energía, siempre debe descender en el sentido del flujo debido a h_L > 0.',
            'Paso 2: En cambio, la Línea Piezométrica (LP) sí puede subir localmente cuando el tubo se ensancha y baja la velocidad.',
            'Conclusión: La opción físicamente imposible es (c).'
          ]
        }
      ],
      quiz: [
        {
          id: 'hid-t3-q1',
          pregunta: '¿Cuál es la distancia vertical exacta entre la Línea de Energía (LE) y la Línea Piezométrica (LP)?',
          opciones: ['La carga de presión P/γ.', 'La carga de velocidad v²/(2g).', 'La elevación z.', 'La pérdida h_L.'],
          correcta: 1,
          explicacion: 'LE = z + P/γ + v²/(2g) y LP = z + P/γ, por lo que LE − LP = v²/(2g).'
        },
        {
          id: 'hid-t3-q2',
          pregunta: '¿Qué condición NO es una suposición de la ecuación clásica de Bernoulli (sin pérdidas)?',
          opciones: [
            'Flujo incompresible.',
            'Flujo permanente.',
            'Fluido sin fricción (no viscoso).',
            'Tubería obligatoriamente horizontal.'
          ],
          correcta: 3,
          explicacion: 'Bernoulli admite cualquier cambio de elevación z₁ ≠ z₂; no requiere que la tubería sea horizontal.'
        },
        {
          id: 'hid-t3-q3',
          pregunta: 'Al aplicar la ecuación de Bernoulli a un chorro libre que descarga al aire desde un tanque, la presión manométrica en el chorro vale:',
          opciones: ['γ·h', 'Cero (presión atmosférica).', 'Negativa.', 'Igual a la presión del fondo.'],
          correcta: 1,
          explicacion: 'Un chorro rodeado por la atmósfera tiene presión manométrica nula en toda su sección.'
        },
        {
          id: 'hid-t3-q4',
          pregunta: 'Si la eficiencia de una turbina es η = 85%, la potencia eléctrica útil que entrega es:',
          opciones: [
            'P_útil = η · γ · Q · H_T',
            'P_útil = (γ · Q · H_T) / η',
            'P_útil = γ · Q · H_T',
            'P_útil = (1 − η) · γ · Q · H_T'
          ],
          correcta: 0,
          explicacion: 'Una turbina aprovecha una fracción η de la potencia del fluido (se multiplica por η), a diferencia de una bomba donde se divide entre η.'
        }
      ]
    },
    {
      id: 'hid-t4',
      numero: 4,
      titulo: 'Pérdidas primarias y secundarias en tuberías',
      resumen: 'Número de Reynolds, diagrama de Moody, ecuación de Darcy-Weisbach, Hazen-Williams y pérdidas locales.',
      teoria: {
        enPalabrasSimples:
          'Al viajar por una tubería larga, el agua roza contra las paredes internas y pierde energía continuamente (pérdidas primarias por fricción); además, cada codo, válvula o reducción genera remolinos adicionales (pérdidas secundarias o locales). Darcy-Weisbach es la fórmula universal basada en física; Hazen-Williams es el atajo empírico favorito en redes de agua potable.',
        formulas: [
          {
            nombre: 'Darcy-Weisbach, Reynolds y pérdidas locales',
            expresion: 'h_f = f · (L / D) · (v² / 2g)   |   h_m = K · (v² / 2g)   |   Re = (v · D) / ν',
            variables: 'f: factor de fricción de Darcy (adimensional, del diagrama de Moody o Colebrook-White); K: coeficiente de pérdida local; ν: viscosidad cinemática (agua a 20 °C ≈ 1.0×10⁻⁶ m²/s).',
            equivalenciaIngles: 'Flujo laminar: Re < 2,000 → f = 64/Re. Turbulento: Re > 4,000.'
          },
          {
            nombre: 'Hazen-Williams (agua fría, SI)',
            expresion: 'h_f = 10.674 · L · Q^1.852 / (C^1.852 · D^4.87)',
            variables: 'L: longitud (m); Q: gasto (m³/s); D: diámetro interno (m); C: coeficiente de rugosidad (PVC ≈ 140–150, acero nuevo ≈ 120–130, hierro fundido viejo ≈ 80–100).',
            equivalenciaIngles: 'En unidades inglesas (ft, cfs): h_f = 4.73 · L · Q^1.852 / (C^1.852 · D^4.87).'
          }
        ],
        trampaExamen:
          'En Hazen-Williams, meter Q en L/s o D en mm (¡el exponente 4.87 multiplica cualquier error de unidades por un factor astronómico!) o pensar que un C más grande significa tubería más rugosa (al revés: mayor C = tubería más lisa).',
        aplicacionLab:
          'En el banco de pérdidas de tuberías del laboratorio se mide Δh con piezómetros para distintos diámetros y accesorios (codos de 90°, válvulas de compuerta) y se compara contra Moody.'
      },
      ejercicios: [
        {
          id: 'hid-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Pérdida por fricción con Darcy-Weisbach',
          enunciado:
            'Una conducción de acero comercial de 350 m de longitud y 150 mm de diámetro interno conduce agua a una velocidad media de 2.20 m/s. Para las condiciones de flujo se obtiene un factor de fricción f = 0.021.',
          datos: [
            'Longitud L = 350 m',
            'Diámetro interno D = 150 mm = 0.15 m',
            'Velocidad media v = 2.20 m/s',
            'Factor de fricción f = 0.021',
            'g = 9.81 m/s²'
          ],
          pregunta: 'Calcula la pérdida de carga por fricción h_f en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 12.09,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.15,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Aplica directamente Darcy-Weisbach: h_f = f · (L / D) · (v² / (2g)).'
            },
            {
              nivel: 2,
              titulo: 'Conversión de unidades',
              texto: 'Convierte el diámetro a metros: D = 150 mm = 0.15 m.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'L/D = 350 / 0.15 = 2,333.33; v²/(2g) = 2.20² / 19.62 = 0.2467 m. Multiplica 0.021 × 2333.33 × 0.2467.'
            }
          ],
          solucion: [
            'Paso 1: Convertimos D = 0.15 m y calculamos la relación L/D = 350 / 0.15 = 2,333.33.',
            'Paso 2: Carga de velocidad: v²/(2g) = (2.20)² / (2 × 9.81) = 4.84 / 19.62 = 0.24669 m.',
            'Paso 3: Pérdida por fricción: h_f = 0.021 × 2,333.33 × 0.24669 = 12.088 m.',
            'Resultado final: h_f = 12.09 m.'
          ]
        },
        {
          id: 'hid-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Pérdida en línea de PVC con Hazen-Williams',
          enunciado:
            'Una tubería de agua potable de PVC (C = 140) de 500 m de longitud y 200 mm de diámetro interno transporta un gasto de 40 L/s.',
          datos: [
            'Longitud L = 500 m',
            'Diámetro interno D = 200 mm = 0.20 m',
            'Gasto Q = 40 L/s = 0.040 m³/s',
            'Coeficiente Hazen-Williams C = 140'
          ],
          pregunta: 'Calcula la pérdida de carga por fricción h_f en metros usando Hazen-Williams.',
          unidad: 'm',
          respuestaCorrecta: 3.7,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.08,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'h_f = 10.674 · L · Q^1.852 / (C^1.852 · D^4.87).'
            },
            {
              nivel: 2,
              titulo: 'Conversión obligatoria a SI',
              texto: 'Usa Q = 0.040 m³/s y D = 0.20 m. ¡Nunca introduzcas L/s ni mm!'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'Q^1.852 ≈ 0.002576; C^1.852 ≈ 9,432.6; D^4.87 ≈ 0.0003945. Evalúa 10.674 × 500 × 0.002576 / (9432.6 × 0.0003945).'
            }
          ],
          solucion: [
            'Paso 1: Convertimos a unidades SI: Q = 0.040 m³/s, D = 0.20 m, L = 500 m.',
            'Paso 2: Evaluamos potencias: (0.040)^1.852 = 0.0025764; (140)^1.852 = 9,432.56; (0.20)^4.87 = 0.00039447.',
            'Paso 3: h_f = (10.674 × 500 × 0.0025764) / (9,432.56 × 0.00039447) = 13.750 / 3.7209 = 3.695 m.',
            'Resultado final: h_f = 3.70 m.'
          ]
        },
        {
          id: 'hid-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Régimen laminar vs. turbulento en el Diagrama de Moody',
          enunciado:
            'Un estudiante analiza dos escenarios en tuberías a presión: (1) aceite fluyendo a Re = 1,200 y (2) agua fluyendo a Re = 2×10⁶ en zona totalmente turbulenta rugosa.',
          datos: [
            'Escenario 1: Re = 1,200 (laminar)',
            'Escenario 2: Re = 2×10⁶ (turbulento completamente rugoso)'
          ],
          pregunta: '¿De qué depende el factor de fricción f en cada uno de los dos escenarios?',
          opciones: [
            { id: 'a', texto: 'En flujo laminar depende solo de la rugosidad ε/D; en turbulento rugoso depende solo de Re.' },
            { id: 'b', texto: 'En flujo laminar f = 64/Re (independiente de la rugosidad ε/D); en turbulento totalmente rugoso f depende únicamente de ε/D.' },
            { id: 'c', texto: 'En ambos regímenes f es siempre constante igual a 0.02.' },
            { id: 'd', texto: 'Las pérdidas locales son siempre mayores que las de fricción cuando L/D > 1,000.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Zona laminar',
              texto: 'Con Re < 2,000 las láminas de fluido cubren las asperezas de la pared: f = 64/Re.'
            },
            {
              nivel: 2,
              titulo: 'Zona completamente rugosa (derecha de Moody)',
              texto: 'Las curvas en el extremo derecho del diagrama de Moody se vuelven horizontales: f deja de depender de Re y solo depende de ε/D.'
            },
            {
              nivel: 3,
              titulo: 'Tuberías largas',
              texto: 'Cuando L/D > 1,000, las pérdidas locales suelen ser pequeñas frente a las de fricción.'
            }
          ],
          solucion: [
            'Paso 1: En flujo laminar (Re < 2,000), la solución exacta de Hagen-Poiseuille da f = 64/Re, totalmente independiente de la rugosidad de la tubería.',
            'Paso 2: En la zona turbulenta completamente rugosa, la subcapa viscosa es más delgada que la rugosidad ε, de modo que f depende únicamente de la rugosidad relativa ε/D.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'hid-t4-q1',
          pregunta: 'Si un flujo en tubería circular tiene un número de Reynolds Re = 1,600, ¿cuánto vale exactamente el factor de fricción f?',
          opciones: ['0.020', '0.040', '0.064', 'No se puede calcular sin conocer ε/D.'],
          correcta: 1,
          explicacion: 'Al ser flujo laminar (Re < 2,000), f = 64 / 1,600 = 0.040.'
        },
        {
          id: 'hid-t4-q2',
          pregunta: 'En la ecuación de Hazen-Williams, entre una tubería de PVC (C = 150) y una de hierro viejo (C = 90) con igual Q, L y D:',
          opciones: [
            'La de PVC tiene menores pérdidas de carga por ser más lisa.',
            'La de PVC tiene mayores pérdidas de carga.',
            'Ambas pierden exactamente la misma carga.',
            'Hazen-Williams no aplica al PVC.'
          ],
          correcta: 0,
          explicacion: 'C aparece en el denominador de h_f: cuanto mayor es C, más lisa es la pared y menor la pérdida.'
        },
        {
          id: 'hid-t4-q3',
          pregunta: 'Según Darcy-Weisbach, si el gasto Q en una tubería se duplica manteniendo constante el factor f, la pérdida por fricción h_f:',
          opciones: ['Se duplica.', 'Se cuadruplica.', 'Aumenta 8 veces.', 'No varía.'],
          correcta: 1,
          explicacion: 'h_f es proporcional a v² (y por tanto a Q²): duplicar Q cuadruplica las pérdidas.'
        },
        {
          id: 'hid-t4-q4',
          pregunta: '¿Qué parámetro se utiliza para cuantificar pérdidas secundarias (codos, válvulas, entradas)?',
          opciones: [
            'Coeficiente K multiplicado por la carga de velocidad v²/(2g).',
            'Número de Froude.',
            'Módulo de Young.',
            'Peso específico del mercurio.'
          ],
          correcta: 0,
          explicacion: 'Las pérdidas locales se expresan como h_m = K · v²/(2g), o mediante longitud equivalente L_eq.'
        }
      ]
    },
    {
      id: 'hid-t5',
      numero: 5,
      titulo: 'Flujo en canales abiertos (ecuación de Manning)',
      resumen: 'Geometría hidráulica (A, P, R_h), flujo uniforme con Manning, número de Froude y regímenes subcrítico/supercrítico.',
      teoria: {
        enPalabrasSimples:
          'A diferencia de una tubería a presión, en un canal o drenaje pluvial el agua corre "a cielo abierto" bajo presión atmosférica, impulsada únicamente por la pendiente del fondo. La ecuación de Manning relaciona qué tan grande es la sección (A), qué tan poco roza el agua con paredes y fondo (radio hidráulico R_h), qué tan áspero es el revestimiento (n) y qué tan inclinado está el canal (S₀).',
        formulas: [
          {
            nombre: 'Ecuación de Manning (Sistema Internacional)',
            expresion: 'v = (1 / n) · R_h^(2/3) · S₀^(1/2)   |   Q = A · v   |   R_h = A / P',
            variables: 'v: velocidad media (m/s); n: coeficiente de rugosidad de Manning (concreto ≈ 0.013–0.015, tierra ≈ 0.025); A: área hidráulica (m²); P: perímetro mojado (m); R_h: radio hidráulico (m); S₀: pendiente longitudinal (m/m).',
            equivalenciaIngles: 'En sistema inglés (ft, s) aparece el factor 1.486 en el numerador: v = (1.486 / n) · R_h^(2/3) · S₀^(1/2).'
          },
          {
            nombre: 'Sección trapecial y Número de Froude',
            expresion: 'A = (b + z·y)·y   |   P = b + 2·y·√(1 + z²)   |   Fr = v / √(g · D_h)',
            variables: 'b: ancho de plantilla (m); y: tirante (m); z: talud lateral (z horizontal : 1 vertical); D_h = A / T: tirante hidráulico (T = espejo de agua).',
            equivalenciaIngles: 'Fr < 1: flujo subcrítico (lento/tranquilo); Fr = 1: crítico; Fr > 1: supercrítico (rápido/torrencial).'
          }
        ],
        trampaExamen:
          'Incluir el espejo de agua superior (aire) dentro del perímetro mojado P —el perímetro mojado solo cuenta fondo y paredes en contacto con el agua— o introducir el factor inglés 1.486 cuando trabajas en metros.',
        aplicacionLab:
          'En el canal de pendiente variable del laboratorio se observa la transición de flujo subcrítico a supercrítico y la formación del salto hidráulico para disipar energía aguas abajo de vertedores.'
      },
      ejercicios: [
        {
          id: 'hid-t5-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Gasto uniforme en canal rectangular revestido',
          enunciado:
            'Un canal pluvial rectangular revestido de concreto (n = 0.015) tiene una plantilla b = 2.50 m, pendiente longitudinal S₀ = 0.0009 y conduce agua con un tirante uniforme y = 1.20 m.',
          datos: [
            'Plantilla b = 2.50 m',
            'Tirante normal y = 1.20 m',
            'Pendiente S₀ = 0.0009',
            'Rugosidad de Manning n = 0.015'
          ],
          pregunta: 'Calcula el gasto Q que transporta el canal en m³/s.',
          unidad: 'm³/s',
          respuestaCorrecta: 4.33,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.08,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula A = b·y, P = b + 2y, R_h = A/P y aplica Q = (1/n) · A · R_h^(2/3) · S₀^(1/2).'
            },
            {
              nivel: 2,
              titulo: 'Revisión de parámetros',
              texto: 'Como estamos en SI (metros), el numerador es 1/n (NO uses 1.486). Además √0.0009 = 0.03.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A = 3.0 m², P = 4.9 m, R_h = 0.6122 m, R_h^(2/3) = 0.7210. Sustituye Q = (1/0.015) × 3.0 × 0.7210 × 0.03.'
            }
          ],
          solucion: [
            'Paso 1: Área hidráulica: A = 2.50 × 1.20 = 3.00 m².',
            'Paso 2: Perímetro mojado (fondo + dos paredes): P = 2.50 + 2(1.20) = 4.90 m.',
            'Paso 3: Radio hidráulico: R_h = 3.00 / 4.90 = 0.6122 m → R_h^(2/3) = 0.7210.',
            'Paso 4: Ecuación de Manning: Q = (1 / 0.015) × 3.00 × 0.7210 × √0.0009 = 200 × 0.7210 × 0.03 = 4.326 m³/s.',
            'Resultado final: Q = 4.33 m³/s.'
          ]
        },
        {
          id: 'hid-t5-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Velocidad media en canal trapecial de riego',
          enunciado:
            'Un canal agrícola trapecial excavado en tierra (n = 0.025) tiene ancho de plantilla b = 3.0 m, taludes laterales z = 1.5 (1.5H:1V), pendiente S₀ = 0.0004 y trabaja con un tirante de 1.0 m.',
          datos: [
            'Plantilla b = 3.0 m',
            'Talud lateral z = 1.5',
            'Tirante y = 1.0 m',
            'Pendiente S₀ = 0.0004',
            'Rugosidad n = 0.025'
          ],
          pregunta: 'Calcula la velocidad media del flujo v en m/s.',
          unidad: 'm/s',
          respuestaCorrecta: 0.62,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.03,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuaciones trapeciales',
              texto: 'A = (b + z·y)·y; P = b + 2·y·√(1 + z²); R_h = A/P; v = (1/n)·R_h^(2/3)·S₀^(1/2).'
            },
            {
              nivel: 2,
              titulo: 'Cálculo de la hipotenusa del talud',
              texto: '√(1 + 1.5²) = √3.25 = 1.8028. Además √0.0004 = 0.02.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A = 4.50 m², P = 3.0 + 2(1.8028) = 6.6056 m, R_h = 0.6812 m, R_h^(2/3) = 0.7742. Evalúa v = (1/0.025) × 0.7742 × 0.02.'
            }
          ],
          solucion: [
            'Paso 1: Área hidráulica: A = (3.0 + 1.5 × 1.0) × 1.0 = 4.50 m².',
            'Paso 2: Perímetro mojado: P = 3.0 + 2(1.0)√(1 + 1.5²) = 3.0 + 3.6056 = 6.6056 m.',
            'Paso 3: Radio hidráulico: R_h = 4.50 / 6.6056 = 0.6812 m → R_h^(2/3) = 0.7742.',
            'Paso 4: Velocidad de Manning: v = (1 / 0.025) × 0.7742 × 0.02 = 0.6194 m/s.',
            'Resultado final: v = 0.62 m/s.'
          ]
        },
        {
          id: 'hid-t5-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Número de Froude y salto hidráulico',
          enunciado:
            'Aguas abajo de una compuerta de fondo en un canal rectangular se mide un tirante pequeño con gran velocidad, resultando un Número de Froude Fr₁ = 3.4.',
          datos: [
            'Número de Froude aguas arriba Fr₁ = 3.4',
            'Fr = v / √(g · y) en canal rectangular'
          ],
          pregunta: '¿En qué régimen viaja el flujo y qué fenómeno ocurre cuando se encuentra con un flujo subcrítico aguas abajo?',
          opciones: [
            { id: 'a', texto: 'Es flujo subcrítico y acelera suavemente sin pérdida de energía.' },
            { id: 'b', texto: 'Es flujo supercrítico y puede formar un salto hidráulico que pasa a régimen subcrítico con fuerte disipación de energía.' },
            { id: 'c', texto: 'Es flujo laminar controlado por viscosidad.' },
            { id: 'd', texto: 'Es flujo crítico donde la energía específica es máxima.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Clasificación por Froude',
              texto: 'Fr < 1 es subcrítico, Fr = 1 es crítico y Fr > 1 es supercrítico.'
            },
            {
              nivel: 2,
              titulo: 'Transición brusca',
              texto: 'El paso de supercrítico (Fr > 1) a subcrítico (Fr < 1) nunca es gradual: ocurre mediante un salto hidráulico turbulento.'
            },
            {
              nivel: 3,
              titulo: 'Conservación en el salto',
              texto: 'En el salto hidráulico se disipa energía específica (ΔE > 0) pero se conserva la fuerza específica (cantidad de movimiento).'
            }
          ],
          solucion: [
            'Paso 1: Como Fr₁ = 3.4 > 1, el flujo es claramente supercrítico (rápido y controlado desde aguas arriba).',
            'Paso 2: Al pasar a régimen subcrítico aguas abajo, se produce un salto hidráulico con aumento súbito de tirante y alta disipación de energía.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'hid-t5-q1',
          pregunta: 'En un canal rectangular muy ancho (b >> y), el radio hidráulico R_h se aproxima a:',
          opciones: ['b / 2', 'El tirante y', '2 · y', 'b · y'],
          correcta: 1,
          explicacion: 'R_h = (b·y)/(b + 2y); cuando b es mucho mayor que y, el denominador es ≈ b y R_h ≈ y.'
        },
        {
          id: 'hid-t5-q2',
          pregunta: '¿Qué parámetro caracteriza a la sección hidráulica óptima (máxima eficiencia hidráulica) de un canal para un área fija?',
          opciones: [
            'Máximo perímetro mojado.',
            'Mínimo perímetro mojado (y por tanto máximo radio hidráulico).',
            'Tirante igual a cero.',
            'Pendiente S₀ = 0.'
          ],
          correcta: 1,
          explicacion: 'Minimizar P reduce la fricción de contorno y maximiza R_h = A/P, maximizando el gasto Q (en rectángulo: b = 2y).'
        },
        {
          id: 'hid-t5-q3',
          pregunta: 'En el flujo crítico (Fr = 1) para un gasto constante Q, la energía específica E = y + v²/(2g) es:',
          opciones: ['Máxima.', 'Mínima.', 'Igual a cero.', 'Infinita.'],
          correcta: 1,
          explicacion: 'El tirante crítico y_c corresponde exactamente al punto de mínima energía específica para un gasto dado.'
        },
        {
          id: 'hid-t5-q4',
          pregunta: 'Al aumentar la rugosidad de Manning n de un canal (por ejemplo, crecimiento de maleza), manteniendo constante el gasto Q y la pendiente S₀:',
          opciones: [
            'La velocidad aumenta y el tirante disminuye.',
            'La velocidad disminuye y el tirante normal aumenta.',
            'Ni velocidad ni tirante cambian.',
            'El flujo se vuelve presurizado.'
          ],
          correcta: 1,
          explicacion: 'Mayor resistencia al flujo reduce la velocidad, lo cual obliga al canal a requerir mayor área hidráulica (mayor tirante normal).'
        }
      ]
    }
  ]
});
