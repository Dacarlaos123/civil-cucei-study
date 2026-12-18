/* CivilCUCEI Study — Construcciones I */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  id: 'construcciones',
  codigo: 'IC-210',
  nombre: 'Construcciones I',
  nombreCorto: 'Construcciones I',
  semestre: '3.er – 4.º Semestre · CUCEI',
  color: '#10b981',
  icono: 'building',
  descripcion:
    'Procedimientos constructivos de edificación: preliminares, trazo, excavaciones, cimentaciones superficiales, mampostería confinada, cimbras, acero, concreto y cuantificación de obra.',
  bibliografia: [
    'IMCYC — Procedimientos Generales de Construcción y Manual del Concreto en Obra.',
    'Normas Técnicas Complementarias para Diseño y Construcción de Estructuras de Mampostería y de Concreto.',
    'Suárez Salazar, C. — Costo y Tiempo en Edificación / Manual práctico de procedimientos constructivos (Limusa).'
  ],
  temas: [
    {
      id: 'con-t1',
      numero: 1,
      titulo: 'Preliminares, trazo, nivelación y excavaciones (cubicación y taludes)',
      resumen: 'Limpieza, despalme, bancos de nivel, trazo con puentes/niveletas, cubicación de cepas y abundamiento.',
      teoria: {
        enPalabrasSimples:
          'Antes de colar un solo metro cúbico de concreto, el terreno debe limpiarse, despalmarse (retirar la capa vegetal blanda) y "dibujarse" a escala 1:1 usando estacas, puentes de madera e hilos tensados a escuadra. Al excavar, la tierra compacta natural se esponja al soltarse (abundamiento), por lo que el volumen que se llevan los camiones de volteo siempre es mayor que el volumen geométrico del hueco.',
        formulas: [
          {
            nombre: 'Nivelación diferencial y cubicación con abundamiento',
            expresion: 'HI = Cota_BN + Lec_Atrás   |   Cota_P = HI − Lec_Adelante',
            variables: 'HI: altura del instrumento óptico (m); Lec_Atrás (+): lectura sobre banco de nivel conocido; Lec_Adelante (−): lectura sobre el punto a nivelar.',
            equivalenciaIngles: 'Escuadra de obra 3-4-5: un triángulo de lados 3 m, 4 m y 5 m garantiza exactamente 90° (Teorema de Pitágoras).'
          },
          {
            nombre: 'Volumen en banco y volumen suelto (abundamiento)',
            expresion: 'V_banco = [(B + b) / 2] · h · L   |   V_suelto = V_banco · (1 + %Abund)',
            variables: 'B: ancho superior de zanja (m); b: ancho de plantilla (m); h: profundidad (m); L: longitud (m); %Abund: factor de abundamiento (típico 20%–35% según el tipo de suelo).',
            equivalenciaIngles: 'Un camión de volteo estándar en obra mexicana carga típicamente 7 m³ o 14 m³ de material suelto.'
          }
        ],
        trampaExamen:
          'Pagar el acarreo en camión usando el volumen en banco (geométrico) sin multiplicar por el factor de abundamiento, o invertir los signos de lectura atrás (+) y lectura adelante (−) en una tabla de nivelación.',
        aplicacionLab:
          'En obra real siempre se fija un Banco de Nivel (BN) inamovible en guarnición o poste cercano y se colocan los puentes de trazo al menos 1.0 m fuera del paño de excavación para no derrumbarlos al excavar.'
      },
      ejercicios: [
        {
          id: 'con-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cubicación de zanja ataludada con abundamiento',
          enunciado:
            'Se excava una zanja de drenaje de 30.0 m de longitud y 2.0 m de profundidad, con ancho de plantilla inferior b = 1.0 m y taludes laterales estables 0.5H:1V en ambos lados (ancho superior B = 3.0 m). El suelo presenta un abundamiento del 25%.',
          datos: [
            'Longitud L = 30.0 m',
            'Profundidad h = 2.0 m',
            'Ancho inferior b = 1.0 m; ancho superior B = 3.0 m',
            'Factor de abundamiento = 25% (1.25)'
          ],
          pregunta: 'Calcula el volumen de material suelto a retirar en camiones de volteo en m³.',
          unidad: 'm³',
          respuestaCorrecta: 150.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula el área trapecial A = ((B + b)/2)·h, multiplica por L para V_banco y finalmente multiplica por (1 + 0.25).'
            },
            {
              nivel: 2,
              titulo: 'Verificación del ancho superior',
              texto: 'Con talud 0.5H:1V y h = 2.0 m, cada lado abre 0.5 × 2.0 = 1.0 m, así que B = 1.0 + 1.0 + 1.0 = 3.0 m.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A = ((3.0 + 1.0)/2) × 2.0 = 4.0 m²; V_banco = 4.0 × 30 = 120 m³; V_suelto = 120 × 1.25.'
            }
          ],
          solucion: [
            'Paso 1: Área transversal de la zanja: A = [(3.0 + 1.0) / 2] × 2.0 = 4.00 m².',
            'Paso 2: Volumen excavado en banco: V_banco = 4.00 × 30.0 = 120.0 m³.',
            'Paso 3: Volumen suelto para acarreo (25% abundamiento): V_suelto = 120.0 × 1.25 = 150.0 m³.',
            'Resultado final: V_suelto = 150.0 m³.'
          ]
        },
        {
          id: 'con-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Cálculo de cota con nivel óptico',
          enunciado:
            'Durante el trazo de niveles de desplante se estaciona un nivel óptico tomando referencia en un Banco de Nivel BN = 100.000 m. La lectura atrás sobre el BN es 1.425 m y la lectura adelante sobre la estaca P1 es 2.180 m.',
          datos: [
            'Cota del Banco de Nivel BN = 100.000 m',
            'Lectura atrás (+) en BN = 1.425 m',
            'Lectura adelante (−) en P1 = 2.180 m'
          ],
          pregunta: 'Calcula la elevación (cota) de la estaca P1 en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 99.245,
          toleranciaPorcentaje: 0.2,
          toleranciaAbsoluta: 0.01,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'HI = Cota_BN + Lectura_Atrás; luego Cota_P1 = HI − Lectura_Adelante.'
            },
            {
              nivel: 2,
              titulo: 'Sentido físico',
              texto: 'Una lectura mayor en el estadal significa que el terreno está MÁS BAJO (el estadal baja más respecto a la línea horizontal visual).'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'HI = 100.000 + 1.425 = 101.425 m; Cota_P1 = 101.425 − 2.180.'
            }
          ],
          solucion: [
            'Paso 1: Altura del instrumento (plano visual horizontal): HI = 100.000 + 1.425 = 101.425 m.',
            'Paso 2: Cota del punto P1: Cota_P1 = 101.425 − 2.180 = 99.245 m.',
            'Resultado final: Cota_P1 = 99.245 m.'
          ]
        },
        {
          id: 'con-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Buenas prácticas en trazo y seguridad de excavaciones',
          enunciado:
            'Vas a iniciar el trazo de ejes y la excavación de cepas de 1.80 m de profundidad en un suelo arenoso suelto para una vivienda urbana.',
          datos: [
            'Profundidad de cepa = 1.80 m',
            'Suelo arenoso de baja cohesión',
            'Se colocarán puentes de madera (niveletas) para ejes'
          ],
          pregunta: '¿Qué procedimiento constructivo es correcto y obligatorio en obra?',
          opciones: [
            { id: 'a', texto: 'Clavar los puentes justo al borde de la zanja y excavar cortes estrictamente verticales sin ademe.' },
            { id: 'b', texto: 'Colocar los puentes retirados fuera del área de excavación, verificar escuadras (3-4-5 o diagonales iguales) y proteger las paredes con talud o ademe.' },
            { id: 'c', texto: 'Acumular el producto de excavación justo al filo de la cepa para ahorrar traspaleo.' },
            { id: 'd', texto: 'Omitir el despalme si el terreno tiene pasto corto.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Estabilidad de puentes',
              texto: 'Si clavas las estacas al borde de la cepa, se caerán al excavar y perderás los ejes del proyecto.'
            },
            {
              nivel: 2,
              titulo: 'Seguridad contra derrumbes',
              texto: 'En excavaciones mayores a 1.20–1.50 m en suelos no cohesivos es indispensable ataludar o ademar, y mantener el material excavado retirado del borde.'
            },
            {
              nivel: 3,
              titulo: 'Despalme obligatorio',
              texto: 'Toda capa vegetal orgánica es altamente compresible y siempre debe retirarse antes de desplante o rellenos.'
            }
          ],
          solucion: [
            'Paso 1: Los puentes de trazo deben ubicarse fuera del paño de excavación para conservar intactos los ejes durante toda la cimentación.',
            'Paso 2: A 1.80 m de profundidad en arena suelta existe alto riesgo de derrumbe mortal: se requiere talud seguro o ademe y retirar sobrecargas del borde.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'con-t1-q1',
          pregunta: '¿Cuál es el objetivo principal del despalme en los trabajos preliminares?',
          opciones: [
            'Pintar los ejes con cal.',
            'Retirar la capa superficial de tierra vegetal, raíces y materia orgánica no apta para soportar cargas.',
            'Compactar la losa de azotea.',
            'Colocar la cimbra de columnas.'
          ],
          correcta: 1,
          explicacion: 'La tierra vegetal se pudre y se deforma excesivamente; debe retirarse antes de cimentar o rellenar.'
        },
        {
          id: 'con-t1-q2',
          pregunta: 'Para comprobar que un rectángulo trazado en obra está perfectamente a escuadra (90°), se mide que:',
          opciones: [
            'Sus dos diagonales midan exactamente lo mismo.',
            'Solo sus lados cortos sean iguales.',
            'El perímetro sea múltiplo de 10.',
            'La cal tenga 5 cm de ancho.'
          ],
          correcta: 0,
          explicacion: 'Un paralelogramo con lados opuestos iguales es rectángulo exacto si y solo si sus dos diagonales tienen la misma longitud.'
        },
        {
          id: 'con-t1-q3',
          pregunta: 'Un volumen en banco de 100 m³ de arcilla con 30% de abundamiento ocupa en camiones un volumen suelto de:',
          opciones: ['70 m³', '100 m³', '130 m³', '160 m³'],
          correcta: 2,
          explicacion: 'V_suelto = 100 × (1 + 0.30) = 130 m³.'
        },
        {
          id: 'con-t1-q4',
          pregunta: '¿Con qué herramienta manual sencilla se corren niveles de referencia en obra pequeña (por ejemplo, altura de 1.00 m sobre piso terminado)?',
          opciones: ['Plomada de hilo.', 'Manguera transparente de nivel llena de agua sin burbujas.', 'Reventón seco.', 'Cinta métrica únicamente.'],
          correcta: 1,
          explicacion: 'Por el principio de vasos comunicantes, los dos meniscos de agua en una manguera sin burbujas quedan al mismo nivel horizontal.'
        }
      ]
    },
    {
      id: 'con-t2',
      numero: 2,
      titulo: 'Cimentaciones superficiales (mampostería, zapatas, anclajes)',
      resumen: 'Cimientos de piedra braza, zapatas aisladas y corridas, plantilla de concreto pobre y anclaje de castillos.',
      teoria: {
        enPalabrasSimples:
          'La cimentación es el "calzado" del edificio: ensancha el apoyo de muros y columnas para repartir el peso sobre un área grande de suelo sin que éste se hunda. En vivienda ligera suele usarse mampostería de piedra braza con cadena de desplante o zapatas corridas; en marcos de columnas se usan zapatas aisladas. Siempre se coloca abajo una plantilla de concreto pobre para trabajar limpio y proteger el acero.',
        formulas: [
          {
            nombre: 'Predimensionamiento de zapata aislada por carga axial de servicio',
            expresion: 'A_req = P_serv / q_adm   |   Zapata cuadrada: B = √(A_req)',
            variables: 'A_req: área mínima de contacto en planta (m²); P_serv: carga vertical de servicio incluyendo peso propio estimado (kN); q_adm: capacidad de carga admisible del suelo (kPa = kN/m²); B: lado de la zapata (m).',
            equivalenciaIngles: '1 kg/cm² = 10 t/m² ≈ 98.1 kPa (en estudios geotécnicos mexicanos q_adm suele reportarse en t/m², por ejemplo 15 t/m² ≈ 147 kPa).'
          },
          {
            nombre: 'Cubicación de cimiento trapecial de mampostería de piedra braza',
            expresion: 'V_mamp = [(B + b) / 2] · h · L',
            variables: 'B: base inferior (≥ 60 cm); b: corona superior (≥ 30 cm); h: altura del cimiento (m); L: longitud total (m). Ángulo de escarpio típico ≥ 60° con la horizontal.',
            equivalenciaIngles: 'Recubrimiento libre mínimo del acero de refuerzo colado contra suelo o plantilla (NTC/ACI): 7.5 cm (3 pulgadas).'
          }
        ],
        trampaExamen:
          'Desplantar una zapata directamente sobre tierra suelta sin plantilla de concreto pobre (f\'c = 100 kg/cm², 5 cm) o usar el recubrimiento de vigas aéreas (2.5 cm) en lugar del recubrimiento de cimentación (7.5 cm), lo que oxida y revienta las varillas.',
        aplicacionLab:
          'En obra se verifica que las varillas de castillos y columnas bajen hasta el lecho inferior de la zapata o cimiento con escuadra (gancho a 90°) debidamente amarrada antes del colado.'
      },
      ejercicios: [
        {
          id: 'con-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cubicación de cimiento de piedra braza',
          enunciado:
            'Una casa habitación lleva 25.0 m lineales de cimiento corrido de mampostería de piedra braza con sección trapecial: base inferior B = 0.90 m, corona b = 0.30 m y altura h = 0.80 m.',
          datos: [
            'Base inferior B = 0.90 m',
            'Corona superior b = 0.30 m',
            'Altura h = 0.80 m',
            'Longitud total L = 25.0 m'
          ],
          pregunta: 'Calcula el volumen total de mampostería de piedra braza en m³.',
          unidad: 'm³',
          respuestaCorrecta: 12.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.15,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula el área del trapecio A = ((B + b)/2) · h y multiplica por la longitud L.'
            },
            {
              nivel: 2,
              titulo: 'Unidades',
              texto: 'Todas las dimensiones ya están en metros, por lo que el volumen resulta directo en m³.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A = ((0.90 + 0.30)/2) × 0.80 = 0.48 m²; V = 0.48 × 25.0.'
            }
          ],
          solucion: [
            'Paso 1: Área transversal del cimiento trapecial: A = [(0.90 + 0.30) / 2] × 0.80 = 0.60 × 0.80 = 0.48 m².',
            'Paso 2: Volumen total: V = 0.48 m² × 25.0 m = 12.00 m³.',
            'Resultado final: V = 12.0 m³.'
          ]
        },
        {
          id: 'con-t2-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Predimensionamiento en planta de zapata aislada cuadrada',
          enunciado:
            'Una columna de concreto transmite una carga axial vertical total de servicio P = 360 kN (incluyendo peso propio estimado de zapata y relleno) a un suelo tepetatoso con capacidad de carga admisible q_adm = 160 kPa.',
          datos: [
            'Carga vertical de servicio P = 360 kN',
            'Capacidad admisible del terreno q_adm = 160 kPa (160 kN/m²)'
          ],
          pregunta: 'Calcula el lado mínimo B de una zapata aislada cuadrada en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 1.5,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.03,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'A_req = P / q_adm, y para zapata cuadrada B = √A_req.'
            },
            {
              nivel: 2,
              titulo: 'Verificación de unidades',
              texto: 'kN dividido entre kN/m² (kPa) da directamente m².'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A_req = 360 / 160 = 2.25 m²; saca la raíz cuadrada √2.25.'
            }
          ],
          solucion: [
            'Paso 1: Área mínima requerida en contacto con el suelo: A_req = 360 kN / 160 kN/m² = 2.25 m².',
            'Paso 2: Dimensión de zapata cuadrada: B = √2.25 = 1.50 m (zapata de 1.50 m × 1.50 m).',
            'Resultado final: B = 1.50 m.'
          ]
        },
        {
          id: 'con-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Plantilla, recubrimiento y anclaje de castillos en cimentación',
          enunciado:
            'Supervisas el armado de una zapata corrida de concreto reforzado antes de autorizar el colado.',
          datos: [
            'Plantilla de concreto pobre f\'c = 100 kg/cm², espesor 5 cm',
            'Parrilla de acero inferior y arranques de castillos'
          ],
          pregunta: '¿Qué condición es indispensable verificar ANTES de vaciar el concreto de la zapata?',
          opciones: [
            { id: 'a', texto: 'Apoyar la parrilla directamente sobre la tierra natural para que no se mueva.' },
            { id: 'b', texto: 'Verificar plantilla limpia, calzas/silletas que garanticen recubrimiento inferior ≥ 5–7.5 cm y castillos anclados desde abajo con escuadra a 90°.' },
            { id: 'c', texto: 'Dejar los castillos "sembrados" solo 5 cm en la superficie fresca al terminar el colado.' },
            { id: 'd', texto: 'Colocar el acero principal en la cara superior porque la zapata no tiene flexión abajo.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Protección contra corrosión',
              texto: 'El contacto con humedad del suelo exige plantilla y recubrimiento mínimo generoso (calzas de concreto, nunca madera ni tabique poroso).'
            },
            {
              nivel: 2,
              titulo: 'Continuidad estructural',
              texto: 'Los castillos y columnas deben anclarse con gancho a 90° apoyado en la parrilla inferior para transmitir tensión sísmica.'
            },
            {
              nivel: 3,
              titulo: 'Flexión en zapatas',
              texto: 'La reacción del suelo empuja la zapata hacia arriba (voladizo invertido), generando tensión en el lecho INFERIOR.'
            }
          ],
          solucion: [
            'Paso 1: La plantilla evita que la tierra contamine el concreto y que el suelo absorba el agua de la mezcla.',
            'Paso 2: Las calzas garantizan el recubrimiento reglamentario contra corrosión y las escuadras a 90° aseguran el anclaje de castillos desde el desplante.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'con-t2-q1',
          pregunta: 'En un cimiento de mampostería de piedra braza, ¿qué porcentaje aproximado de mortero y piedra debe respetarse para buena calidad?',
          opciones: [
            '70% mortero y 30% piedra.',
            'Aproximadamente 70%–75% piedra braza sana y 25%–30% mortero (sin huecos).',
            '100% piedra acomodada en seco.',
            '50% arena suelta y 50% grava.'
          ],
          correcta: 1,
          explicacion: 'La piedra braza proporciona la resistencia a compresión y debe cuatrapearse bien junteada, con el mortero llenando todos los huecos (~25%–30%).'
        },
        {
          id: 'con-t2-q2',
          pregunta: '¿Para qué sirve la cadena (dala) de desplante colada sobre la corona de un cimiento de mampostería?',
          opciones: [
            'Solo como adorno perimetral.',
            'Repartir uniformemente la carga del muro, ligar la cimentación, recibir impermeabilización y anclar castillos.',
            'Sustituir completamente al cimiento de piedra.',
            'Evitar el uso de mortero en el muro.'
          ],
          correcta: 1,
          explicacion: 'La dala de desplante liga el perímetro, uniformiza cargas y constituye el primer elemento de confinamiento del muro.'
        },
        {
          id: 'con-t2-q3',
          pregunta: '¿Cuál es el recubrimiento libre mínimo reglamentario del acero de refuerzo en concreto colado directamente contra el suelo (sin cimbra)?',
          opciones: ['1.5 cm', '2.5 cm', '5.0 cm', '7.5 cm'],
          correcta: 3,
          explicacion: 'Tanto ACI 318 como las NTC exigen 7.5 cm (3") de recubrimiento cuando el concreto se cuela contra el terreno (5 cm sobre plantilla bien nivelada).'
        },
        {
          id: 'con-t2-q4',
          pregunta: 'En una zapata de colindancia (excéntrica junto al vecino), ¿qué elemento suele emplearse para evitar el volteo de la zapata?',
          opciones: [
            'Una trabe de liga (viga de cimentación) conectada a una zapata interior.',
            'Quitar la plantilla de concreto pobre.',
            'Usar tabique rojo en vez de concreto.',
            'Hacer la zapata más angosta.'
          ],
          correcta: 0,
          explicacion: 'La trabe de liga absorbe el momento producido por la excentricidad entre la carga de la columna y la reacción del suelo.'
        }
      ]
    },
    {
      id: 'con-t3',
      numero: 3,
      titulo: 'Muros, castillos, dalas y cerramientos (aparejos y confinamiento)',
      resumen: 'Mampostería confinada, aparejo cuatrapeado, juntas, cuantificación de piezas y separación normativa de castillos.',
      teoria: {
        enPalabrasSimples:
          'Un muro de tabique o block sin marcos de concreto se agrieta fácilmente durante un sismo como los de la costa de Jalisco. Al encerrar el paño de mampostería con castillos verticales y dalas horizontales (mampostería confinada), colados después de levantar el muro con bordes dentados, el concreto "abraza" los tabiques para que trabajen en equipo y disipen energía sin colapsar.',
        formulas: [
          {
            nombre: 'Cuantificación de piezas de mampostería en muro',
            expresion: 'Pzas/m² = 1 / [ (L_pza + j) · (H_pza + j) ]   |   Total = A_neta · (Pzas/m²) · (1 + %Desp)',
            variables: 'L_pza, H_pza: largo y alto de la pieza en la cara del muro (m); j: espesor de junta de mortero (1.0 a 1.5 cm); A_neta: área total menos vanos de puertas y ventanas (m²).',
            equivalenciaIngles: 'Valores típicos de obra: tabique rojo recocido (7×14×28 cm o 6×12×24 cm) ≈ 50–56 pzas/m²; block hueco (15×20×40 cm) ≈ 12.5 pzas/m².'
          },
          {
            nombre: 'Separación máxima de castillos y dalas (NTC Mampostería)',
            expresion: 'S_castillos ≤ mín(1.5 · H, 4.0 m)   |   S_dalas ≤ 3.0 m',
            variables: 'H: altura libre del muro (m). Además siempre debe colocarse castillo en extremos de muro, intersecciones y bordes de aberturas importantes.',
            equivalenciaIngles: 'Espesor mínimo de junta horizontal/vertical: ≥ 6 mm y ≤ 15 mm (ideal 10–12 mm). Desperdicio típico de tabique: 5% a 7%.'
          }
        ],
        trampaExamen:
          'Olvidar restar los vanos de puertas y ventanas al cuantificar tabique (o descontar vanos muy pequeños sin considerar el remate), o colar los castillos ANTES de levantar el muro (perdiendo la adherencia y el dentado del confinamiento).',
        aplicacionLab:
          'En obra siempre deben humedecerse los tabiques de barro rojo antes de pegarlos para evitar que "roben" el agua del mortero, y revisar plomo e hilo en cada hilada.'
      },
      ejercicios: [
        {
          id: 'con-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cuantificación de tabique rojo en muro con ventana',
          enunciado:
            'Se construirá un muro de tabique rojo recocido de 6.00 m de longitud y 2.80 m de altura, el cual contiene un vano de ventana de 1.50 m de ancho por 1.20 m de alto. El rendimiento real considerando juntas es de 52 piezas/m² y se estima un 5% de desperdicio.',
          datos: [
            'Muro: L = 6.00 m, H = 2.80 m',
            'Vano de ventana: 1.50 m × 1.20 m',
            'Rendimiento = 52 piezas/m²',
            'Desperdicio = 5% (factor 1.05)'
          ],
          pregunta: 'Calcula la cantidad total de tabiques a solicitar en obra (piezas).',
          unidad: 'piezas',
          respuestaCorrecta: 819,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 5,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'A_neta = A_bruta − A_vano; Piezas = A_neta × rendimiento × (1 + desperdicio).'
            },
            {
              nivel: 2,
              titulo: 'Cálculo de áreas',
              texto: 'A_bruta = 6.00 × 2.80 = 16.80 m²; A_vano = 1.50 × 1.20 = 1.80 m².'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'A_neta = 15.0 m²; piezas netas = 15.0 × 52 = 780. Multiplica 780 × 1.05.'
            }
          ],
          solucion: [
            'Paso 1: Área bruta del muro: 6.00 × 2.80 = 16.80 m².',
            'Paso 2: Descontamos el vano de ventana: A_neta = 16.80 − (1.50 × 1.20) = 16.80 − 1.80 = 15.00 m².',
            'Paso 3: Piezas netas: 15.00 × 52 = 780 piezas.',
            'Paso 4: Con 5% de desperdicio: 780 × 1.05 = 819 piezas.',
            'Resultado final: 819 piezas.'
          ]
        },
        {
          id: 'con-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Separación máxima normativa entre castillos',
          enunciado:
            'Diseñas el confinamiento de un muro estructural de mampostería de 2.40 m de altura libre y 10.80 m de longitud continua (sin aberturas) siguiendo el criterio NTC: la separación máxima entre castillos es el menor entre 1.5·H y 4.0 m.',
          datos: [
            'Altura del muro H = 2.40 m',
            'Longitud total del muro L = 10.80 m',
            'Regla NTC: S_max = mín(1.5 · H, 4.0 m)'
          ],
          pregunta: 'Calcula la separación máxima permitida entre castillos S_max en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 3.6,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 0.05,
          pistas: [
            {
              nivel: 1,
              titulo: 'Criterio normativo',
              texto: 'Evalúa 1.5 · H y compáralo con el tope absoluto de 4.0 m; elige el MENOR.'
            },
            {
              nivel: 2,
              titulo: 'Verificación de tramos',
              texto: 'Con L = 10.80 m, observa cuántos paños iguales caben exactamente con ese espaciamiento.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: '1.5 × 2.40 = 3.60 m. Como 3.60 m < 4.00 m, rige 3.60 m (3 paños exactos de 3.60 m = 10.80 m, es decir 4 castillos en total).'
            }
          ],
          solucion: [
            'Paso 1: Evaluamos el límite por altura: 1.5 × H = 1.5 × 2.40 = 3.60 m.',
            'Paso 2: Comparamos con el límite absoluto de 4.00 m: mín(3.60, 4.00) = 3.60 m.',
            'Paso 3: En el muro de 10.80 m se requieren 3 paños de 3.60 m (4 castillos incluyendo ambos extremos).',
            'Resultado final: S_max = 3.60 m.'
          ]
        },
        {
          id: 'con-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Proceso constructivo correcto de mampostería confinada',
          enunciado:
            'Al supervisar una cuadrilla de albañilería levantando muros de carga con tabique rojo recocido en zona sísmica, detectas varias prácticas en obra.',
          datos: [
            'Mampostería confinada (muros + castillos + dalas)',
            'Piezas de barro rojo recocido'
          ],
          pregunta: '¿Qué combinación de prácticas constructivas cumple correctamente las normas de mampostería confinada?',
          opciones: [
            { id: 'a', texto: 'Colar primero todos los castillos como columnas aisladas y después rellenar con tabique pegado a tope liso.' },
            { id: 'b', texto: 'Levantar primero el muro con aparejo cuatrapeado, humedeciendo los tabiques, dejar borde dentado hacia los castillos y después colar los castillos.' },
            { id: 'c', texto: 'Alinear todas las juntas verticales una encima de otra para que el muro se vea más estético.' },
            { id: 'd', texto: 'Colocar juntas de mortero de 3.5 cm de espesor para ahorrar tabique.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Secuencia muro → castillo',
              texto: 'En mampostería confinada el concreto del castillo se cuela contra la mampostería ya levantada y dentada para crear trabazón mecánica.'
            },
            {
              nivel: 2,
              titulo: 'Cuatrapeo y juntas',
              texto: 'Las juntas verticales deben ir alternadas (cuatrapeadas) para evitar líneas continuas de falla; el espesor ideal de junta es 1.0–1.2 cm.'
            },
            {
              nivel: 3,
              titulo: 'Humedecido del barro',
              texto: 'El tabique de barro seco absorbe el agua del mortero y lo "quema" (pierde resistencia), por eso debe humedecerse antes de asentarlo.'
            }
          ],
          solucion: [
            'Paso 1: Levantar el muro con aparejo cuatrapeado y extremos dentados antes de colar el castillo asegura una unión monolítica que evita que el muro se separe en un sismo.',
            'Paso 2: Humedecer el tabique de barro evita la pérdida prematura de agua del mortero y mejora la adherencia.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'con-t3-q1',
          pregunta: '¿Por qué es importante saturar o humedecer el tabique rojo recocido antes de pegarlo, pero NO empapar el block de concreto?',
          opciones: [
            'Porque el barro recocido absorbe mucha agua del mortero, mientras que el block de concreto al mojarse se expande y al secar se agrieta por contracción.',
            'Ambos deben sumergirse 24 horas en agua.',
            'Ninguno debe humedecerse jamás.',
            'Para cambiar el color del muro.'
          ],
          correcta: 0,
          explicacion: 'El barro rojo tiene alta absorción inicial y deshidrata el mortero; en cambio el block de concreto sufre fuerte contracción por secado si se moja en exceso.'
        },
        {
          id: 'con-t3-q2',
          pregunta: '¿Qué espesor de junta de mortero se recomienda típicamente en muros de mampostería estructural?',
          opciones: ['2 mm', '10 a 12 mm (máx. 15 mm)', '30 a 40 mm', '50 mm'],
          correcta: 1,
          explicacion: 'Juntas demasiado gruesas (> 15 mm) reducen drásticamente la resistencia a compresión del muro.'
        },
        {
          id: 'con-t3-q3',
          pregunta: '¿Qué función cumple la dala de cerramiento situada en la parte superior del muro (o sobre vanos de puertas/ventanas)?',
          opciones: [
            'Confinar superiormente el muro, distribuir las cargas de la losa y puentear los vanos.',
            'Reemplazar los estribos de los castillos.',
            'Aumentar el peso innecesario del muro.',
            'Permitir eliminar los castillos en esquinas.'
          ],
          correcta: 0,
          explicacion: 'La dala de cerramiento cierra el marco de confinamiento horizontal y recibe de forma uniforme la losa o techo.'
        },
        {
          id: 'con-t3-q4',
          pregunta: 'En mampostería, el término "aparejo cuatrapeado" significa que:',
          opciones: [
            'Las piezas se colocan en diagonal a 45°.',
            'Las juntas verticales de una hilada quedan desfasadas (traslapadas) respecto a la hilada inferior.',
            'Se usan cuatro tipos distintos de mortero.',
            'El muro tiene cuatro metros de altura.'
          ],
          correcta: 1,
          explicacion: 'El cuatrapeo (traslape mínimo típico de 1/4 a 1/2 pieza) evita planos verticales débiles de agrietamiento.'
        }
      ]
    },
    {
      id: 'con-t4',
      numero: 4,
      titulo: 'Cimbras, habilitado de acero, colados, curado y cuantificación',
      resumen: 'Cimbra y descimbrado, varillas corrugadas y traslapes, relación agua/cemento, vibrado, curado y volumen de concreto.',
      teoria: {
        enPalabrasSimples:
          'El concreto reforzado es una sociedad: el concreto resiste muy bien la compresión y el acero corrugado resiste la tensión. La cimbra es el molde temporal que sostiene todo hasta que el concreto endurece; si en obra le echan agua extra para que "corra fácil" o se olvidan de regarlo durante los primeros días (curado), el concreto pierde gran parte de su resistencia de diseño y se fisura.',
        formulas: [
          {
            nombre: 'Cuantificación de volumen de concreto y cemento',
            expresion: 'V_compra = (L · B · e) · (1 + %Desp)   |   Bultos = (V_compra · Consumo_kg/m³) / 50',
            variables: 'L, B, e: dimensiones del elemento (m); %Desp: desperdicio típico 5%–7%; Consumo_kg/m³: dosificación de cemento (f\'c = 200 ≈ 310–330 kg/m³; f\'c = 250 ≈ 350–380 kg/m³).',
            equivalenciaIngles: 'Peso nominal de varilla corrugada: #3 (3/8") = 0.560 kg/m; #4 (1/2") = 0.994 kg/m; #5 (5/8") = 1.552 kg/m; #6 (3/4") = 2.235 kg/m.'
          },
          {
            nombre: 'Ley de Abrams (relación agua/cemento)',
            expresion: 'Menor relación (a / c)  ⇒  Mayor resistencia f\'c y mayor durabilidad',
            variables: 'a/c: cociente en peso entre agua y cemento (típico 0.45 a 0.60 para concreto estructural).',
            equivalenciaIngles: 'Revenimiento típico en cono de Abrams: losas y trabes 10 ± 2 cm; concreto bombeable 14 ± 2 cm (usando aditivo fluidizante, NO agua extra).'
          }
        ],
        trampaExamen:
          'Confundir el número de varilla con milímetros (la varilla #4 es 4/8" = 1/2" = 12.7 mm, NO 4 mm), o descimbrar losas y trabes a los 3 días en lugar de esperar al menos 14 días (o comprobar f\'c con cilindros).',
        aplicacionLab:
          'En el Laboratorio de Materiales del CUCEI se mide el revenimiento con el cono de Abrams y se ensayan cilindros estándar de 15 × 30 cm a compresión a 7, 14 y 28 días.'
      },
      ejercicios: [
        {
          id: 'con-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cálculo de bultos de cemento para una losa maciza',
          enunciado:
            'Se colará una losa maciza de concreto f\'c = 250 kg/cm² de 8.0 m × 5.0 m y 12 cm de espesor, considerando un 5% de desperdicio. La dosificación aprobada requiere 360 kg de cemento por cada m³ de concreto.',
          datos: [
            'Losa: 8.0 m × 5.0 m, espesor e = 12 cm = 0.12 m',
            'Desperdicio = 5% (factor 1.05)',
            'Consumo de cemento = 360 kg/m³',
            'Presentación comercial = bultos de 50 kg'
          ],
          pregunta: 'Calcula los bultos de cemento de 50 kg necesarios (puedes ingresar el valor con decimal o redondeado hacia arriba al entero).',
          unidad: 'bultos',
          respuestaCorrecta: 36.3,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.8,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Calcula V_neto = L·B·e, aplica V_compra = V_neto × 1.05, multiplica por 360 kg/m³ y divide entre 50 kg/bulto.'
            },
            {
              nivel: 2,
              titulo: 'Conversión de espesor',
              texto: 'Convierte 12 cm a metros: e = 0.12 m.'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'V_neto = 8 × 5 × 0.12 = 4.80 m³; V_compra = 4.80 × 1.05 = 5.04 m³; Cemento = 5.04 × 360 = 1,814.4 kg. Divide entre 50.'
            }
          ],
          solucion: [
            'Paso 1: Volumen neto de la losa: V_neto = 8.0 × 5.0 × 0.12 = 4.80 m³.',
            'Paso 2: Volumen con 5% de desperdicio: V_compra = 4.80 × 1.05 = 5.04 m³.',
            'Paso 3: Kilogramos de cemento: 5.04 m³ × 360 kg/m³ = 1,814.4 kg.',
            'Paso 4: Bultos de 50 kg: 1,814.4 / 50 = 36.29 bultos (en ferretería se ordenan 37 bultos cerrados).',
            'Resultado final: 36.3 bultos (37 bultos de compra).'
          ]
        },
        {
          id: 'con-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Cuantificación de acero corrugado del #4',
          enunciado:
            'Una trabe armada requiere 8 varillas longitudinales del #4 (1/2", peso nominal 0.994 kg/m), cada una con una longitud habilitada de 6.50 m (ya incluye ganchos). Considera 7% adicional por traslapes y desperdicios.',
          datos: [
            'Cantidad = 8 varillas del #4',
            'Longitud individual = 6.50 m',
            'Peso nominal varilla #4 = 0.994 kg/m',
            'Desperdicio y traslapes = 7% (factor 1.07)'
          ],
          pregunta: 'Calcula el peso total de acero del #4 requerido en kilogramos (kg).',
          unidad: 'kg',
          respuestaCorrecta: 55.31,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.4,
          pistas: [
            {
              nivel: 1,
              titulo: 'Ecuación a usar',
              texto: 'Peso total = (Número de varillas × longitud individual) × peso nominal × (1 + %desp).'
            },
            {
              nivel: 2,
              titulo: 'Unidades',
              texto: 'Metros multiplicados por kg/m dan directamente kilogramos (kg).'
            },
            {
              nivel: 3,
              titulo: 'Planteamiento numérico',
              texto: 'L_total = 8 × 6.50 = 52.0 m; Peso neto = 52.0 × 0.994 = 51.69 kg; multiplica por 1.07.'
            }
          ],
          solucion: [
            'Paso 1: Longitud neta de varilla #4: 8 × 6.50 = 52.00 m.',
            'Paso 2: Peso neto de acero: 52.00 m × 0.994 kg/m = 51.688 kg.',
            'Paso 3: Peso total con 7% de traslapes y desperdicio: 51.688 × 1.07 = 55.306 kg.',
            'Resultado final: 55.31 kg.'
          ]
        },
        {
          id: 'con-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Adición de agua en obra, vibrado y curado del concreto',
          enunciado:
            'Llega una olla de concreto premezclado f\'c = 250 kg/cm² a tu obra con revenimiento correcto de 10 cm, pero el maestro albañil pide agregar 3 cubetas de agua a la olla "para que corra más rápido en la losa" y además sugiere no regar la losa al día siguiente porque ya fraguó.',
          datos: [
            'Ley de Abrams: resistencia inversamente proporcional a relación a/c',
            'Hidratación del cemento requiere humedad continua durante los primeros días'
          ],
          pregunta: 'Como residente de obra, ¿cuál es la decisión técnica correcta y su justificación?',
          opciones: [
            { id: 'a', texto: 'Autorizar el agua extra porque el agua se evapora rápido y no afecta la resistencia.' },
            { id: 'b', texto: 'Rechazar el agua extra (eleva a/c, desploma f\'c y aumenta fisuración), exigir vibrado controlado sin segregación y curado húmedo continuo al menos 7 días.' },
            { id: 'c', texto: 'Dejar que se seque al sol sin curar para acelerar el descimbrado a las 24 horas.' },
            { id: 'd', texto: 'Vibrar 5 minutos continuos en un mismo punto para licuar la mezcla.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            {
              nivel: 1,
              titulo: 'Efecto del agua extra',
              texto: 'Agregar agua sin cemento sube la relación a/c, deja poros capilares al evaporarse y puede bajar f\'c hasta 25%–35%.'
            },
            {
              nivel: 2,
              titulo: 'Vibrado correcto',
              texto: 'El vibrador se introduce verticalmente por lapsos breves (5–15 s) para sacar aire sin segregar la grava al fondo.'
            },
            {
              nivel: 3,
              titulo: 'Importancia del curado',
              texto: 'El concreto endurece por reacción química (hidratación), NO por secado; si pierde agua pronto se detiene la ganancia de f\'c.'
            }
          ],
          solucion: [
            'Paso 1: Prohibido agregar agua en obra: aumenta la relación a/c, disminuye drásticamente f\'c y multiplica las grietas por contracción plástica. Si se requiere fluidez, se solicita aditivo fluidizante desde planta.',
            'Paso 2: El curado húmedo mínimo de 7 días (riego, membrana o costales húmedos) mantiene el agua necesaria para la hidratación del cemento.',
            'Conclusión: La opción correcta es (b).'
          ]
        }
      ],
      quiz: [
        {
          id: 'con-t4-q1',
          pregunta: '¿Qué diámetro nominal en pulgadas y milímetros corresponde a una varilla corrugada del número #4?',
          opciones: ['4 mm (1/8")', '1/2" (12.7 mm)', '3/8" (9.5 mm)', '5/8" (15.9 mm)'],
          correcta: 1,
          explicacion: 'El número de varilla indica octavos de pulgada: #4 = 4/8" = 1/2" = 12.7 mm.'
        },
        {
          id: 'con-t4-q2',
          pregunta: '¿Qué mide el ensayo del Cono de Abrams en concreto fresco?',
          opciones: [
            'La resistencia final a 28 días.',
            'La trabajabilidad o consistencia (revenimiento en cm).',
            'El módulo de elasticidad del acero.',
            'El contenido de arcilla en la arena.'
          ],
          correcta: 1,
          explicacion: 'El revenimiento evalúa la fluidez y trabajabilidad del concreto fresco antes de colar.'
        },
        {
          id: 'con-t4-q3',
          pregunta: '¿Por qué debe aplicarse aceite desmoldante (o diésel ecológico/desmoldante comercial) a la cimbra de madera antes de armar y colar?',
          opciones: [
            'Para aumentar la resistencia del cemento.',
            'Para impedir que la madera absorba agua del concreto y facilitar el descimbrado sin dañar aristas ni la cimbra.',
            'Para oxidar ligeramente las varillas.',
            'Para reemplazar el vibrador de inmersión.'
          ],
          correcta: 1,
          explicacion: 'El desmoldante sella la madera y evita adherencia, cuidando el acabado del concreto y permitiendo más usos de la cimbra.'
        },
        {
          id: 'con-t4-q4',
          pregunta: '¿Cuál es el tiempo mínimo típico de descimbrado para fondos de trabes y losas con cemento normal (sin aditivo acelerante)?',
          opciones: ['12 horas.', '2 días.', '14 a 21 días (dejando puntales de reapuntalamiento según claro).', '60 días.'],
          correcta: 2,
          explicacion: 'Mientras los costados de columnas y trabes pueden retirarse a las 24–48 h, los fondos de losas y trabes requieren al menos 14 días (o verificación con cilindros).'
        }
      ]
    }
  ]
});
