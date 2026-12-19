/* CivilCUCEI Study — Construcciones I (Libro Virtual: 10 capítulos — Teoría CUCEI ampliada) */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  "id": "construcciones",
  "codigo": "IC-210",
  "nombre": "Construcciones I",
  "nombreCorto": "Construcciones I",
  "semestre": "3.er – 4.º Semestre · CUCEI",
  "color": "#10b981",
  "icono": "building",
  "descripcion": "Libro virtual completo de obra civil: preliminares y trazo, cimentaciones superficiales, mampostería confinada, colados y cuantificación, excavaciones profundas y ademado, cimbras y descimbrado, recubrimientos y juntas, albañilería reforzada, acabados y rendimientos/destajos.",
  "bibliografia": [
    "IMCYC — Procedimientos Generales de Construcción y Manual del Concreto en Obra.",
    "Normas Técnicas Complementarias para Diseño y Construcción de Estructuras de Mampostería y de Concreto.",
    "Suárez Salazar, C. — Costo y Tiempo en Edificación / Administración de Empresas Constructoras (Limusa)."
  ],
  "temas": [
    {
      "id": "con-t1",
      "numero": 1,
      "titulo": "Preliminares, trazo, nivelación y excavaciones (cubicación y taludes)",
      "resumen": "Limpieza, despalme, bancos de nivel, trazo con puentes/niveletas, cubicación de cepas y abundamiento.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sección trapecial de excavación de zanja con puentes de trazo\"><line x1=\"20\" y1=\"48\" x2=\"105\" y2=\"48\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"275\" y1=\"48\" x2=\"360\" y2=\"48\" stroke=\"#94a3b8\" stroke-width=\"2\"/><polyline points=\"105,48 145,122 235,122 275,48\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#f59e0b\" stroke-width=\"2.4\"/><line x1=\"56\" y1=\"26\" x2=\"56\" y2=\"48\" stroke=\"#cbd5e1\" stroke-width=\"3\"/><line x1=\"324\" y1=\"26\" x2=\"324\" y2=\"48\" stroke=\"#cbd5e1\" stroke-width=\"3\"/><line x1=\"56\" y1=\"30\" x2=\"324\" y2=\"30\" stroke=\"#38bdf8\" stroke-dasharray=\"5 3\" stroke-width=\"1.6\"/><text x=\"150\" y=\"24\" fill=\"#7dd3fc\" font-size=\"10.5\" font-family=\"monospace\">Hilo de eje (puentes)</text><line x1=\"190\" y1=\"48\" x2=\"190\" y2=\"122\" stroke=\"#10b981\" stroke-dasharray=\"4 3\" stroke-width=\"1.8\"/><text x=\"196\" y=\"88\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">h</text><text x=\"180\" y=\"138\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">b</text><text x=\"160\" y=\"64\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">B (ancho sup.)</text><text x=\"275\" y=\"96\" fill=\"#fde68a\" font-size=\"10\" font-family=\"monospace\">Talud</text></svg>",
      "pieDiagrama": "Zanja ataludada con puentes de trazo retirados del borde y verificación de volumen suelto por abundamiento.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLas obras preliminares son los trabajos iniciales que preparan el terreno y trasladan con precisión milimétrica los ejes, linderos y niveles de los planos arquitectónicos y estructurales al sitio real antes de excavar un solo centímetro. Incluyen limpieza, despalme (retiro de capa vegetal orgánica de 15–30 cm), trazo con estacas, puentes/niveletas e hilos (verificando escuadras a 90° con el triángulo 3-4-5 o estación total), nivelación topográfica referida a un Banco de Nivel (BN) fijo y excavación de cepas con control de taludes y volumen de acarreo.\n• BN (Banco de Nivel): punto físico inamovible de cota conocida (ej. guarnición de banqueta = +0.00 m o cota topográfica oficial) que sirve de referencia única de alturas para toda la obra [m].\n• HI (Altura del Instrumento): cota de la línea visual horizontal del nivel óptico/láser = Cota_BN + Lec_Atrás [m].\n• Lec_Atrás (+): lectura tomada en el estadal colocado sobre un punto de cota CONOCIDA (BN o punto de liga) [m].\n• Lec_Adelante (−): lectura tomada en el estadal sobre el punto cuya cota se DESEA conocer (fondo de cepa, desplante, plantilla) [m].\n• V_banco: volumen geométrico de tierra medido en estado natural in situ (en corte, antes de excavar) [m³]; es el volumen con el que normalmente se paga la excavación en presupuestos de obra!\n• %Abund (factor de abundamiento o esponjamiento): incremento porcentual de volumen que sufre el suelo al excavarse y desintegrarse por entrada de aire (típico: arena/grava 10–15%, tierra común/limo 20–25%, arcilla 25–35%, tepetate/roca fracturada 35–50%).\n• V_suelto = V_banco · (1 + %Abund): volumen real que ocupa el material excavado suelto al cargarse en camiones de volteo [m³].\n• Talud (k:1 o H:V): inclinación de la pared excavada expresada como unidades horizontales H por cada 1 unidad vertical V (ej. talud 0.5:1 significa 0.5 m de retiro horizontal por cada 1.0 m de profundidad).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nNivelación diferencial: como el telescopio del nivel define un plano horizontal de elevación constante HI, cualquier punto P bajo esa visual tiene elevación Cota_P = HI − Lec_Adelante. El cierre de nivelación de ida y vuelta verifica el error topográfico admisible (en edificación ≤ ±3–5 mm).\nCubicación de cepas con taludes: una zanja de profundidad h, ancho de fondo b y taludes simétricos k:1 tiene sección transversal trapecial con ancho superior B_sup = b + 2·k·h, cuya área es A = [(B_sup + b)/2]·h = (b + k·h)·h y volumen en banco V_banco = A·L. Para cortes de sección variable entre dos estaciones separadas d, el volumen se aproxima por áreas medias V = [(A₁ + A₂)/2]·d (o fórmula del prismoide V = (d/6)·(A₁ + 4·A_m + A₂) cuando A₁ y A₂ difieren mucho).\nVolumen de acarreo y relleno: al pasar de banco a camión se multiplica por (1 + %Abund); inversamente, al compactar tierra suelta en un relleno, el volumen SE REDUCE según el factor de contracción/compactación (típico 0.80–0.90 del volumen en banco).\nHipótesis y límites:\n• Las cepas sin ademe solo pueden excavarse con paredes verticales hasta una profundidad segura según el tipo de suelo y NOM-031-STPS (en suelos cohesivos firmes máx. ~1.20–1.50 m; en suelos sueltos o con vibración/agua cercana DEBE darse talud estable o ademarse!).\nCuándo falla el modelo: si se olvidan los sobreanchos de trabajo (0.20–0.40 m a cada lado para cimbrar zapatas y drenes) o si aparece nivel freático que vuelve inestable el talud calculado en seco.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Niveles de obra: el Nivel de Piso Terminado (NPT) de planta baja suele fijarse como +0.00 m (o +0.15/+0.20 m sobre banqueta); todo desplante de cimentación se indica con signo negativo (ej. N.F.E. = −1.40 m).\n• Regla de lectura del estadal: a MAYOR lectura en el estadal, el punto está MÁS BAJO (más profundo)!\n• En el cálculo de viajes de camión de volteo (capacidad común 7 m³ o 14 m³), el número de viajes SIEMPRE se redondea al entero SUPERIOR (función techo ⌈ ⌉), porque no se puede contratar medio viaje de camión.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) En nivelación óptica: ubica primero el BN de cota conocida, suma su lectura atrás para obtener HI = Cota_BN + Lec_Atrás, y resta cada lectura adelante para hallar la cota de cada punto (comprobando el signo negativo si queda bajo 0.00).\n2) En cubicación de excavaciones: dibuja la sección transversal (rectangular si es corte vertical, trapecial si tiene talud k:1) y calcula primero V_banco en m³ (no olvides descontar intersecciones de zanjas en T o en L para no duplicar el volumen en las esquinas!).\n3) Distingue si te piden volumen de EXCAVACIÓN (se cuantifica en V_banco) o volumen de ACARREO EN CAMIÓN (debes multiplicar por (1 + %Abund) para obtener V_suelto).\n4) Si hay relleno compactado posterior con producto de la misma excavación, descuenta el volumen de la cimentación que quedará enterrada y aplica el factor de contracción antes de calcular el sobrante a retirar.\n5) Divide V_suelto entre la capacidad útil del camión (ej. 7 m³) y redondea hacia ARRIBA.",
        "formulas": [
          {
            "nombre": "Nivelación óptica diferencial y verificación de escuadras",
            "expresion": "HI = Cota_BN + Lec_Atrás   |   Cota_P = HI − Lec_Adelante\nEscuadra 90° (Pitágoras): 3² + 4² = 5²  (múltiplos: 3 m, 4 m, diagonal 5 m)",
            "variables": "HI: altura de la línea visual del instrumento [m]; Cota_BN: elevación del banco de nivel [m]; Lec_Atrás, Lec_Adelante: lecturas en el estadal [m]; Cota_P: elevación del punto visado [m].",
            "equivalenciaIngles": "En EUA se nivelan cotas en pies decimales [ft] (1 m = 3.2808 ft; 1 ft = 0.3048 m)."
          },
          {
            "nombre": "Cubicación de excavaciones con talud, abundamiento y viajes de acarreo",
            "expresion": "Trapecial (talud k:1 H:V):  B_sup = b + 2·k·h   |   V_banco = [ (B_sup + b) / 2 ] · h · L = (b + k·h) · h · L\nV_suelto = V_banco · (1 + %Abund)   |   Viajes = ⌈ V_suelto / Cap_camión ⌉",
            "variables": "b: ancho de fondo de zanja [m]; B_sup: ancho en superficie [m]; h: profundidad de excavación [m]; k: talud horizontal por 1 vertical [adim.]; L: longitud neta [m]; V_banco: volumen in situ [m³]; %Abund: factor de abundamiento [decimal]; V_suelto: volumen esponjado [m³]; Cap_camión: capacidad del volteo [m³, común 7 o 14 m³].",
            "equivalenciaIngles": "1 m³ = 1.30795 yd³ (yardas cúbicas, BCY en banco y LCY en suelto); 1 m = 3.2808 ft."
          }
        ],
        "trampaExamen": "• Invertir el orden de suma/resta en nivelación (restar Lec_Atrás o sumar Lec_Adelante): recuerda siempre \"Atrás SUMA para subir al telescopio, Adelante RESTA para bajar al punto\".\n• Olvidar multiplicar por (1 + %Abund) al calcular los viajes de camión de volteo (causando desfase de 20–35% en el costo real de acarreos en obra).\n• Confundir la nomenclatura del talud H:V con V:H (un talud 0.5:1 significa 0.5 horizontal por 1 vertical, NO 0.5 vertical por 1 horizontal!).\n• Contar dos veces el volumen de los cruces (esquinas e intersecciones en T) al sumar longitudes de ejes de cepas de cimentación.\n• Redondear el número de viajes de volteo hacia abajo (ej. 8.2 viajes ⇒ se requieren 9 viajes reales).",
        "aplicacionLab": "En las prácticas de campo de Topografía y Construcciones del CUCEI se maneja el nivel automático óptico, estadal milimétrico y estación total para establecer bancos de nivel, trazar ejes con cal y puentes de madera, y nivelar fondos de cepas. En obra civil en México rigen las especificaciones de excavaciones de la SICT, los reglamentos municipales de construcción (Guadalajara/Zapopan) y la norma NOM-031-STPS-2011 de seguridad y salud en el trabajo para excavaciones y taludes. Bibliografía: Procedimientos Generales de Construcción (Arnal & Betancourt), Suárez Salazar (Costo y Tiempo en Edificación), Manuales IMCYC."
      },
      "ejemploResuelto": {
        "titulo": "Cubicación de cepa rectangular para zapata corrida",
        "enunciado": "Una cepa en suelo cohesivo firme mide 18.0 m de largo, 0.90 m de ancho y 1.10 m de profundidad, con 25% de abundamiento. Calcula V_banco, V_suelto y viajes en camión de 7 m³.",
        "datos": [
          "L = 18.0 m, b = 0.90 m, h = 1.10 m",
          "Abundamiento = 25% (1.25)",
          "Capacidad de volteo = 7 m³"
        ],
        "pasos": [
          "Volumen en banco: V_banco = 18.0 × 0.90 × 1.10 = 17.82 m³.",
          "Volumen suelto: V_suelto = 17.82 × 1.25 = 22.28 m³.",
          "Viajes de camión: 22.28 / 7 = 3.18 → Se requieren 4 viajes (o 3 llenos + 1 parcial)."
        ],
        "resultadoFinal": "V_banco = 17.82 m³   |   V_suelto = 22.28 m³ (4 viajes de 7 m³)"
      },
      "ejercicios": [
        {
          "id": "con-t1-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Cubicación de zanja ataludada con abundamiento",
          "enunciado": "Zanja de L = 30.0 m, h = 2.0 m, plantilla b = 1.0 m y ancho superior B = 3.0 m, con abundamiento del 25%.",
          "datos": [
            "L = 30.0 m, h = 2.0 m",
            "b = 1.0 m, B = 3.0 m",
            "Abundamiento = 25%"
          ],
          "pregunta": "Calcula el volumen de material suelto a retirar en m³.",
          "unidad": "m³",
          "respuestaCorrecta": 150,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Trapecio",
              "texto": "A = ((3.0 + 1.0)/2) × 2.0 = 4.0 m²."
            },
            {
              "nivel": 2,
              "titulo": "Banco",
              "texto": "V_banco = 4.0 × 30 = 120 m³."
            },
            {
              "nivel": 3,
              "titulo": "Abundamiento",
              "texto": "120 × 1.25."
            }
          ],
          "solucion": [
            "A = 4.0 m²; V_banco = 120 m³; V_suelto = 120 × 1.25 = 150.0 m³."
          ]
        },
        {
          "id": "con-t1-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Nivelación diferencial con nivel óptico",
          "enunciado": "Desde BN = 100.000 m se lee lectura atrás = 1.425 m y lectura adelante en estaca P1 = 2.180 m.",
          "datos": [
            "BN = 100.000 m",
            "Lec_Atrás (+) = 1.425 m",
            "Lec_Adelante (−) = 2.180 m"
          ],
          "pregunta": "Calcula la cota de P1 en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 99.245,
          "toleranciaPorcentaje": 0.2,
          "toleranciaAbsoluta": 0.01,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "HI",
              "texto": "HI = 100.000 + 1.425 = 101.425 m."
            },
            {
              "nivel": 2,
              "titulo": "Cota P1",
              "texto": "101.425 − 2.180."
            },
            {
              "nivel": 3,
              "titulo": "Verificación",
              "texto": "Lectura mayor significa terreno más bajo que el BN."
            }
          ],
          "solucion": [
            "HI = 101.425 m → Cota_P1 = 101.425 − 2.180 = 99.245 m."
          ]
        },
        {
          "id": "con-t1-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Buenas prácticas en trazo y seguridad de zanjas",
          "enunciado": "Inicias trazo y excavación de cepas de 1.80 m en arena suelta.",
          "datos": [
            "h = 1.80 m en suelo arenoso suelto"
          ],
          "pregunta": "¿Qué procedimiento constructivo es correcto y seguro?",
          "opciones": [
            {
              "id": "a",
              "texto": "Clavar los puentes al borde y excavar vertical sin ademe."
            },
            {
              "id": "b",
              "texto": "Retirar los puentes fuera de la cepa, revisar escuadras (3-4-5 o diagonales) y ataludar o ademar las paredes."
            },
            {
              "id": "c",
              "texto": "Apilar tierra excavada justo al filo de la cepa."
            },
            {
              "id": "d",
              "texto": "Omitir el despalme."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Puentes",
              "texto": "Siempre fuera del paño para no derrumbarlos."
            },
            {
              "nivel": 2,
              "titulo": "Seguridad",
              "texto": "Más de 1.2–1.5 m en arena suelta exige talud o ademe."
            },
            {
              "nivel": 3,
              "titulo": "Sobrecarga",
              "texto": "Retirar material excavado al menos 0.6–1.0 m del borde."
            }
          ],
          "solucion": [
            "Puentes fuera del paño, escuadras verificadas y protección contra derrumbe son obligatorios. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t1-q1",
          "pregunta": "El despalme consiste en:",
          "opciones": [
            "Pintar con cal.",
            "Retirar la capa superficial de tierra vegetal y materia orgánica.",
            "Colar la losa.",
            "Habilitar varillas."
          ],
          "correcta": 1,
          "explicacion": "La tierra vegetal es compresible y putrescible."
        },
        {
          "id": "con-t1-q2",
          "pregunta": "Para comprobar que un rectángulo trazado está exactamente a 90° se verifica que:",
          "opciones": [
            "Sus dos diagonales sean iguales.",
            "Solo los lados cortos coincidan.",
            "Tenga estacas azules.",
            "Mida múltiplos de 5."
          ],
          "correcta": 0,
          "explicacion": "Diagonales iguales garantizan ortogonalidad perfecta."
        },
        {
          "id": "con-t1-q3",
          "pregunta": "100 m³ en banco con 30% de abundamiento ocupan en camión:",
          "opciones": [
            "70 m³",
            "100 m³",
            "130 m³",
            "160 m³"
          ],
          "correcta": 2,
          "explicacion": "100 × 1.30 = 130 m³."
        }
      ]
    },
    {
      "id": "con-t2",
      "numero": 2,
      "titulo": "Cimentaciones superficiales (mampostería, zapatas, anclajes)",
      "resumen": "Cimientos de piedra braza, zapatas aisladas/corridas, plantilla pobre y anclaje de castillos.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Zapata aislada con plantilla y cimiento de piedra braza\"><rect x=\"34\" y=\"128\" width=\"136\" height=\"10\" fill=\"#475569\"/><path d=\"M34 128 H170 V106 L116 92 V32 H88 V92 L34 106 Z\" fill=\"#1e293b\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"44\" y1=\"118\" x2=\"160\" y2=\"118\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><polyline points=\"94,30 94,116 74,116\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.2\"/><polyline points=\"110,30 110,116 130,116\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.2\"/><text x=\"48\" y=\"152\" fill=\"#bae6fd\" font-size=\"10.5\" font-family=\"monospace\">Zapata + plantilla 5cm</text><polygon points=\"236,128 344,128 312,56 268,56\" fill=\"#334155\" stroke=\"#f59e0b\" stroke-width=\"2\"/><rect x=\"268\" y=\"40\" width=\"44\" height=\"16\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><rect x=\"236\" y=\"128\" width=\"108\" height=\"10\" fill=\"#475569\"/><text x=\"234\" y=\"152\" fill=\"#fcd34d\" font-size=\"10.5\" font-family=\"monospace\">Piedra braza + dala</text><text x=\"278\" y=\"34\" fill=\"#7dd3fc\" font-size=\"9.5\" font-family=\"monospace\">Dala</text></svg>",
      "pieDiagrama": "Izquierda: zapata aislada con plantilla y anclajes a 90°. Derecha: cimiento trapecial de piedra braza + dala.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa cimentación superficial es la subestructura encargada de recibir las cargas verticales y momentos de muros y columnas y distribuirlas sobre un área suficientemente amplia de suelo firme para que la presión transmitida NO supere la capacidad de carga admisible q_adm del terreno ni produzca asentamientos diferenciales que agrieten la edificación. En vivienda y edificación ligera en México predominan dos sistemas: zapatas corridas de mampostería de piedra braza (para muros de carga sobre suelo firme somero) y zapatas aisladas o corridas de concreto reforzado (para columnas y cargas mayores).\n• P_serv (o P_baj): carga vertical de servicio (muerta + viva) que baja por la columna o por metro lineal de muro [kN o t; también kgf].\n• q_adm: capacidad de carga admisible del terreno al nivel de desplante [kPa = kN/m² o t/m²; 1 t/m² = 9.81 kPa ≈ 10 kPa].\n• A_req = P_serv / q_adm: área mínima requerida de contacto de la zapata con el suelo [m²] (suele incrementarse ~10% si se incluye el peso propio de la zapata y relleno encima cuando no viene sumado en P_serv).\n• B, b, h: en mampostería de piedra braza, ancho de BASE inferior B (típico 0.60–1.00 m), ancho de CORONA superior b (mínimo 0.30 m para recibir la dala de desplante) y altura h [m]; el ángulo de inclinación del escarpio respecto a la horizontal debe ser ≥ 60° (para que la piedra trabaje en compresión y no se rompa por flexotensión!).\n• Plantilla de concreto pobre (f'c = 100 kg/cm², espesor 5 cm): capa de nivelación indispensable sobre el suelo compactado que evita que la tierra contamine el concreto estructural y absorba el agua de la mezcla.\n• Dala de desplante / cadena de cimentación: viga de concreto reforzado colocada sobre la corona del cimiento que liga toda la cimentación, reparte cargas de muros y recibe el anclaje de castillos.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nDimensionamiento en planta (equilibrio vertical): para que la presión actuante bajo carga centrada σ = P_total / A_zap ≤ q_adm, el área mínima es A_req = P_total / q_adm; si es zapata cuadrada B = √A_req; si es corrida bajo muro con carga lineal w [kN/m], el ancho mínimo es B = w / q_adm.\nGeometría de mampostería de piedra braza (NTC-Mampostería): como la piedra + mortero casi no resiste tensión, las cargas deben bajarse dentro de un cono de compresión con ángulo ≥ 60° respecto a la horizontal (tan 60° = 1.732 ⇒ por cada 10 cm de vuelo lateral de cada lado, la altura debe crecer al menos ~17.3 cm, es decir h ≥ 1.5·(B − b)/2 en cimiento central y h ≥ 1.5·(B − b) en cimiento de colindancia/lindero!). El volumen de mampostería es el área trapecial por la longitud: V_mamp = [(B + b)/2]·h·L.\nAnclaje de castillos y columnas: las varillas verticales de castillos y columnas deben bajar hasta el lecho inferior de la zapata (o penetrar en la mampostería al menos 40 cm / longitud de desarrollo l_d) terminando en escuadra/doblez estándar a 90° hacia adentro para garantizar transferencia de tracción y evitar arrancamiento sísmico.\nHipótesis y límites:\n• Distribución uniforme de presión de contacto (carga centrada y zapata suficientemente rígida); si existe momento M o excentricidad e = M/P > B/6 aparece despegue parcial y debe usarse presión trapecial σ = P/A ± M·c/I.\n• En colindancia (zapata excéntrica de lindero): la carga no está centrada y tiende a girar la zapata hacia afuera; DEBE amarrarse obligatoriamente con una trabe de liga (contratrabe) hacia una zapata interior!\nCuándo falla el modelo: usar piedra braza en suelos muy blandos/expansivos o con nivel freático alto (exige losa de cimentación, pilotes o zapatas de concreto armado con vigas de liga).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Recubrimiento mínimo libre de concreto en zapatas coladas contra el terreno (ACI 318 / NTC-Concreto): r_min = 7.5 cm (75 mm) en el lecho inferior si se cuela directo sobre suelo, o 5.0 cm (50 mm) si se coloca sobre plantilla de concreto pobre.\n• Cimiento de piedra braza: corona mínima b ≥ 30 cm; mortero cemento-arena típico 1:5 (NTC-Mampostería); proporción en volumen aproximada dentro de 1 m³ de mampostería terminada ≈ 70–75% piedra braza (más ~30% desperdicio/huecos al comprar piedra en camión) y 25–30% mortero.\n• Dimensiones constructivas: redondea SIEMPRE B hacia arriba a múltiplos de 5 cm o 10 cm (ej. B_calc = 1.63 m ⇒ construir 1.65 m o 1.70 m).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica si el problema pide dimensionamiento de zapata de concreto (aislada/corrida) o cubicación de cimiento de mampostería de piedra braza (central o de colindancia).\n2) Verifica las unidades de P_serv y q_adm (kN con kPa = kN/m²; o toneladas con t/m²; 1 t = 9.81 kN; 1 kg/cm² = 10 t/m² = 98.1 kPa). Revisa si debes añadir un % por peso propio de la zapata y relleno (típico 10% si no está incluido en P_serv).\n3) Calcula A_req = P_tot / q_adm, halla B (√A_req en cuadrada, P_lin/q_adm en corrida) y redondea constructivamente hacia arriba.\n4) En mampostería de piedra braza: verifica el ángulo mínimo de escarpio ≥ 60°, calcula V_mamp = [(B + b)/2]·h·L (descontando cruces), y si piden materiales separa ~30% de mortero y ~1.0–1.05 m³ de piedra bruta por cada m³ de mampostería.\n5) Verifica los mínimos normativos de obra: plantilla de 5 cm (f'c = 100 kg/cm²), recubrimiento de 5–7.5 cm y anclaje de varillas con escuadra a 90°.",
        "formulas": [
          {
            "nombre": "Predimensionamiento en planta de zapatas (aislada cuadrada y corrida)",
            "expresion": "A_req = P_tot / q_adm   |   Cuadrada: B = √A_req   |   Corrida (muro): B = w_muro / q_adm\nCon momento (sin despegue, e = M/P ≤ B/6):  σ_max,min = (P / A) · (1 ± 6·e / B) ≤ q_adm",
            "variables": "A_req: área mínima de desplante [m²]; P_tot: carga de servicio incluyendo peso propio [kN o t]; w_muro: carga lineal del muro [kN/m o t/m]; q_adm: capacidad admisible del suelo [kPa o t/m²]; B: ancho de zapata [m]; e = M/P: excentricidad [m].",
            "equivalenciaIngles": "P en kip; q_adm en ksf o psf (1 t/m² ≈ 205 psf; 1 kg/cm² ≈ 2.05 ksf); A_req en ft²; B en ft."
          },
          {
            "nombre": "Cubicación y geometría de cimiento de mampostería de piedra braza",
            "expresion": "V_mamp = [ (B + b) / 2 ] · h · L   |   Escarpio mínimo 60°:  h_min = 1.5 · (B − b) / 2  (central)  |  h_min = 1.5 · (B − b)  (colindancia)",
            "variables": "V_mamp: volumen de mampostería [m³]; B: base inferior [m]; b: corona superior (≥ 0.30 m) [m]; h: altura [m]; L: longitud neta del cimiento [m]. Consumo típico por m³: ~0.28–0.30 m³ mortero 1:5 + ~1.0–1.1 m³ piedra braza en camión.",
            "equivalenciaIngles": "1 m³ = 1.308 yd³; corona mínima 30 cm ≈ 12 in."
          }
        ],
        "trampaExamen": "• Usar cargas FACTORIZADAS (últimas, 1.3 CM + 1.5 CV) en vez de cargas de SERVICIO (sin factorizar) al dividir entre q_adm del estudio de mecánica de suelos: ¡el área en planta siempre se dimensiona con cargas de SERVICIO; las cargas factorizadas se usan después para diseñar el acero y cortante del concreto!\n• Confundir q_adm en kg/cm² con t/m²: 1 kg/cm² = 10 t/m² = 98.1 kPa (factor de 10!).\n• Olvidar que un cimiento de colindancia (lindero) tiene el escarpio de un solo lado (vertical en el límite de propiedad), por lo que requiere casi el doble de altura h para mantener el ángulo ≥ 60° y necesita trabe de liga obligatoria.\n• Colar zapatas de concreto reforzado directamente sobre tierra suelta sin plantilla de concreto pobre (el suelo absorbe el agua del cemento y corroe las varillas inferiores).\n• Redondear B hacia abajo (ej. 1.42 m → 1.40 m viola σ ≤ q_adm!).",
        "aplicacionLab": "En obra real en Guadalajara y todo México, el desplante de cimentaciones se verifica conjuntamente con el geotecnista (revisando la resistencia real del estrato expuesto al abrir cepa), se cuela plantilla de concreto pobre f'c = 100 kg/cm² y se muestrean cilindros de concreto de las zapatas (f'c ≥ 200–250 kg/cm² bajo NMX-C-159 y NMX-C-083 en la prensa del Laboratorio de Materiales del CUCEI). Normatividad aplicable: NTC-Cimentaciones y NTC-Mampostería CDMX, ACI 318 Cap. 13, Manuales IMCYC. Bibliografía: IMCYC (Manual de Mampostería y Concreto), Procedimientos Generales de Construcción, Suárez Salazar."
      },
      "ejemploResuelto": {
        "titulo": "Zapata cuadrada con capacidad admisible en t/m²",
        "enunciado": "Una columna baja una carga total de servicio de 48 toneladas sobre un suelo con q_adm = 12 t/m². Determina el lado B de la zapata cuadrada.",
        "datos": [
          "P_serv = 48 t",
          "q_adm = 12 t/m²"
        ],
        "pasos": [
          "Área mínima en planta: A_req = P_serv / q_adm = 48 t / 12 t/m² = 4.00 m².",
          "Lado de zapata cuadrada: B = √4.00 = 2.00 m (zapata de 2.00 × 2.00 m)."
        ],
        "resultadoFinal": "Zapata de 2.00 m × 2.00 m"
      },
      "ejercicios": [
        {
          "id": "con-t2-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Cubicación de cimiento de piedra braza",
          "enunciado": "Cimiento corrido trapecial de piedra braza: B = 0.90 m, b = 0.30 m, h = 0.80 m y longitud L = 25.0 m.",
          "datos": [
            "B = 0.90 m, b = 0.30 m, h = 0.80 m",
            "L = 25.0 m"
          ],
          "pregunta": "Calcula el volumen total de mampostería en m³.",
          "unidad": "m³",
          "respuestaCorrecta": 12,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.15,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Trapecio",
              "texto": "A = ((0.90 + 0.30)/2) × 0.80 = 0.48 m²."
            },
            {
              "nivel": 2,
              "titulo": "Volumen",
              "texto": "0.48 × 25.0."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "12.0 m³."
            }
          ],
          "solucion": [
            "A = 0.48 m² → V = 0.48 × 25.0 = 12.0 m³."
          ]
        },
        {
          "id": "con-t2-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Predimensionamiento de zapata aislada cuadrada",
          "enunciado": "Columna con carga de servicio P = 360 kN sobre tepetate con q_adm = 160 kPa.",
          "datos": [
            "P = 360 kN",
            "q_adm = 160 kPa"
          ],
          "pregunta": "Calcula el lado mínimo B de la zapata cuadrada en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 1.5,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.03,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Área",
              "texto": "A_req = 360 / 160 = 2.25 m²."
            },
            {
              "nivel": 2,
              "titulo": "Raíz",
              "texto": "B = √2.25."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "1.50 m."
            }
          ],
          "solucion": [
            "A_req = 2.25 m² → B = 1.50 m."
          ]
        },
        {
          "id": "con-t2-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Inspección previa al colado de zapata",
          "enunciado": "Supervisas el armado de una zapata corrida de concreto reforzado antes de colar.",
          "datos": [
            "Plantilla 5 cm f'c = 100 kg/cm²",
            "Parrilla inferior + arranques de castillos"
          ],
          "pregunta": "¿Qué es obligatorio verificar antes de vaciar el concreto?",
          "opciones": [
            {
              "id": "a",
              "texto": "Apoyar varillas directamente sobre la tierra."
            },
            {
              "id": "b",
              "texto": "Plantilla limpia, calzas para recubrimiento (5–7.5 cm) y castillos anclados abajo con escuadra a 90°."
            },
            {
              "id": "c",
              "texto": "Sembrar castillos solo 5 cm en la superficie fresca."
            },
            {
              "id": "d",
              "texto": "Poner el acero principal arriba."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Corrosión",
              "texto": "Nunca madera ni tierra en contacto con varillas."
            },
            {
              "nivel": 2,
              "titulo": "Anclaje",
              "texto": "Escuadra a 90° apoyada en la parrilla inferior."
            },
            {
              "nivel": 3,
              "titulo": "Flexión",
              "texto": "El empuje del suelo genera tensión en el lecho inferior."
            }
          ],
          "solucion": [
            "Plantilla, calzas de recubrimiento y escuadras de anclaje son indispensables. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t2-q1",
          "pregunta": "¿Para qué sirve la cadena (dala) de desplante sobre un cimiento de piedra?",
          "opciones": [
            "Solo adorno.",
            "Repartir cargas, ligar el perímetro, recibir impermeabilización y anclar castillos.",
            "Sustituir la zapata.",
            "Eliminar mortero."
          ],
          "correcta": 1,
          "explicacion": "Uniformiza cargas y confina la base del muro."
        },
        {
          "id": "con-t2-q2",
          "pregunta": "Recubrimiento libre mínimo en concreto colado directo contra el suelo:",
          "opciones": [
            "1.5 cm",
            "2.5 cm",
            "5.0 cm",
            "7.5 cm"
          ],
          "correcta": 3,
          "explicacion": "Norma ACI/NTC exige 7.5 cm contra terreno sin cimbra."
        },
        {
          "id": "con-t2-q3",
          "pregunta": "En una zapata de colindancia excéntrica, ¿qué elemento evita el volteo?",
          "opciones": [
            "Trabe de liga conectada a una zapata interior.",
            "Quitar plantilla.",
            "Poner menos acero.",
            "Usar tabique."
          ],
          "correcta": 0,
          "explicacion": "La trabe de liga toma el momento por excentricidad."
        }
      ]
    },
    {
      "id": "con-t3",
      "numero": 3,
      "titulo": "Muros, castillos, dalas y cerramientos (aparejos y confinamiento)",
      "resumen": "Mampostería confinada, cuatrapeo, dentado, cuantificación de tabique y separación NTC de castillos.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Muro de mampostería confinada con castillos, dalas y aparejo cuatrapeado\"><rect x=\"36\" y=\"20\" width=\"308\" height=\"16\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"36\" y=\"122\" width=\"308\" height=\"16\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"36\" y=\"36\" width=\"22\" height=\"86\" fill=\"#172554\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"179\" y=\"36\" width=\"22\" height=\"86\" fill=\"#172554\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"322\" y=\"36\" width=\"22\" height=\"86\" fill=\"#172554\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"58\" y=\"36\" width=\"121\" height=\"86\" fill=\"rgba(245,158,11,0.16)\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/><rect x=\"201\" y=\"36\" width=\"121\" height=\"86\" fill=\"rgba(245,158,11,0.16)\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"58\" x2=\"179\" y2=\"58\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"58\" y1=\"80\" x2=\"179\" y2=\"80\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"58\" y1=\"102\" x2=\"179\" y2=\"102\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"98\" y1=\"36\" x2=\"98\" y2=\"58\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"138\" y1=\"36\" x2=\"138\" y2=\"58\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"78\" y1=\"58\" x2=\"78\" y2=\"80\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"118\" y1=\"58\" x2=\"118\" y2=\"80\" stroke=\"#f59e0b\" stroke-width=\"1\"/><line x1=\"158\" y1=\"58\" x2=\"158\" y2=\"80\" stroke=\"#f59e0b\" stroke-width=\"1\"/><text x=\"148\" y=\"14\" fill=\"#7dd3fc\" font-size=\"10\" font-family=\"monospace\">Dala de cerramiento</text><text x=\"206\" y=\"84\" fill=\"#fde68a\" font-size=\"10.5\" font-family=\"monospace\">S ≤ mín(1.5H, 4m)</text><text x=\"150\" y=\"151\" fill=\"#6ee7b7\" font-size=\"10\" font-family=\"monospace\">Dala de desplante</text></svg>",
      "pieDiagrama": "Mampostería confinada: castillos colados contra bordes dentados después de levantar el muro cuatrapeado.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEn México, la gran mayoría de las viviendas y edificios de baja altura se construyen con MAMPOSTERÍA CONFINADA: muros de tabique rojo recocido o block de concreto rodeados perimetralmente por elementos esbeltos de concreto reforzado —CASTILLOS verticales y DALAS (cadenas) horizontales— colados DESPUÉS de levantar el muro para que el concreto abrace el dentado de las piezas y trabaje en conjunto ante sismos. El aparejo (forma de acomodar las piezas con juntas alternadas o \"cuatrapeadas\" de 1.0 a 1.5 cm de mortero) impide planos continuos de agrietamiento vertical.\n• L_pza, H_pza, E_pza: largo, altura y espesor nominales de la pieza (ej. tabique rojo típico 7×14×28 cm o 6×12×24 cm; block hueco estándar 15×20×40 cm) [m o cm].\n• j: espesor de la junta de mortero horizontal y vertical (normativo NTC: mínimo 6 mm, típico 10–12 mm = 0.01 m; máximo 15 mm) [m].\n• Pzas/m² = 1 / [(L_pza + j)·(H_pza + j)]: rendimiento geométrico teórico de piezas por cada metro cuadrado de muro (sin desperdicio; en obra siempre se agrega 5–8% de desperdicio por cortes y roturas).\n• A_neta: área real de mampostería del muro DESCONTANDO vanos de puertas, ventanas y el área frontal ocupada por castillos y dalas [m²].\n• S_castillos: separación libre máxima centro a centro entre castillos verticales de confinamiento [m].\n• S_dalas: separación vertical máxima entre dalas horizontales (desplante, cerramiento/enrase y entrepiso) [m].\n• Cerramiento: viga o dala horizontal colocada directamente encima de vanos de puertas y ventanas para trasladar la carga del muro superior hacia las jambas/castillos laterales.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nCuantificación geométrica de piezas y mortero: cada pieza instalada ocupa en el plano del muro un módulo rectangular efectivo de base (L_pza + j) y altura (H_pza + j). El número de piezas en 1.0 m² es el recíproco de esa área modular: Pzas/m² = 1 / [(L_pza + j)·(H_pza + j)]. El volumen de mortero por m² de muro es la diferencia entre el volumen total de 1 m² de muro de espesor E_pza y el volumen ocupado por las piezas sólidas: V_mort/m² = 1·E_pza − (Pzas/m²)·(L_pza·H_pza·E_pza) (al cual se suma 15–25% de desperdicio en obra por caída y penetración en huecos!).\nReglas sísmicas de confinamiento (NTC-Mampostería CDMX, referencia nacional también en zona sísmica de Jalisco):\n• Castillos obligatorios en: TODOS los extremos libres de muros, TODAS las intersecciones de muros, ambos lados de aberturas importantes (vanos > 1.5 m o altura completa) y a una separación máxima S_cast ≤ mín(1.5·H, 4.0 m).\n• Dalas obligatorias en: el desplante, en todo extremo superior horizontal del muro (remate/cerramiento), y a una separación vertical máxima S_dalas ≤ 3.0 m.\n• Dimensión mínima de castillos y dalas: ancho igual al espesor del muro (mínimo 12–15 cm), f'c ≥ 150 kg/cm² (recomendable 200 kg/cm² en zona sísmica), refuerzo longitudinal mínimo 3 o 4 varillas #3 (3/8\") y estribos #2 (alambrón 1/4\") espaciados a ≤ mín(1.5·t, 20 cm).\nCuándo falla el modelo: si los castillos se cuelan ANTES de levantar el muro (rompiendo el dentado/adherencia), si se usan juntas excesivamente gruesas (> 2 cm, debilitan el muro a compresión), o si no se humedece el tabique rojo antes de pegarlo (absorbe el agua del mortero y \"quema\" la junta dejándola sin adherencia!).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla del aparejo (cuatrapeo): las juntas verticales entre hiladas consecutivas deben desfasarse al menos 1/4 a 1/2 de la longitud de la pieza (nunca coincidir dos juntas verticales en línea, salvo que haya refuerzo estructural diseñado como albañilería reforzada).\n• Desperdicios típicos en obra: tabique rojo cocido 7–10%, block de concreto 5%, mortero de junteo 20–25%.\n• Mortero para mampostería estructural (NTC): Tipo I (cemento-arena 1:3, f*_j ≥ 125 kg/cm²) o Tipo II (1:4 o cemento-cal-arena 1:½:4.5, f*_j ≥ 75 kg/cm²).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Calcula primero el área NETA del muro: A_neta = A_bruta − A_puertas − A_ventanas − (A_castillos + A_dalas si el enunciado pide descontarlos).\n2) Convierte TODAS las dimensiones de la pieza (L_pza, H_pza, E_pza) y el espesor de junta j a METROS antes de calcular Pzas/m² = 1 / [(L_pza + j)·(H_pza + j)].\n3) Multiplica Pzas_tot = A_neta · (Pzas/m²) · (1 + %Desp) y redondea al entero superior.\n4) Para el mortero de pega, calcula V_mort/m² = E_pza · [1 − (Pzas/m²)·L_pza·H_pza], multiplica por A_neta y por (1 + %Desp_mort) para obtener los m³ reales de mortero.\n5) Para revisar o diseñar el confinamiento de un muro de largo L y altura H, verifica simultáneamente S_cast ≤ mín(1.5·H, 4.0 m) y S_dalas ≤ 3.0 m, ubicando castillos primero en extremos e intersecciones y luego repartiendo tramos intermedios iguales.",
        "formulas": [
          {
            "nombre": "Cuantificación de piezas de mampostería y volumen de mortero de junteo",
            "expresion": "Pzas/m² = 1 / [ (L_pza + j) · (H_pza + j) ]   |   Pzas_compra = ⌈ A_neta · (Pzas/m²) · (1 + %Desp) ⌉\nV_mort/m² = E_pza · [ 1 − (Pzas/m²) · L_pza · H_pza ]   |   V_mort_tot = A_neta · (V_mort/m²) · (1 + %Desp_mort)",
            "variables": "L_pza, H_pza, E_pza: largo, alto y espesor de la pieza [m]; j: espesor de junta [m, típico 0.01–0.015 m]; A_neta: área efectiva de muro descontando vanos [m²]; %Desp: desperdicio de piezas [0.05–0.10] y mortero [0.15–0.25].",
            "equivalenciaIngles": "1 m² = 10.764 ft²; junta estándar en EUA = 3/8 in (9.5 mm); CMU estándar = 8\"×8\"×16\" (20×20×40 cm nominal)."
          },
          {
            "nombre": "Reglas de confinamiento mínimo para mampostería confinada (NTC-Mampostería)",
            "expresion": "S_castillos ≤ mín(1.5 · H, 4.0 m)   |   S_dalas ≤ 3.0 m   |   A_s,min_cast = 0.2 · (f'c / f_y) · t²",
            "variables": "S_castillos: separación libre máxima entre castillos [m]; H: altura del muro [m]; S_dalas: separación vertical máxima entre dalas [m]; t: espesor del muro [cm]; f'c: resistencia del concreto del castillo [≥ 150 kg/cm²]; f_y: fluencia del acero [4200 kg/cm²].",
            "equivalenciaIngles": "4.0 m ≈ 13.1 ft; 3.0 m ≈ 9.8 ft; f'c = 150 kg/cm² ≈ 2,133 psi; f_y = 4,200 kg/cm² ≈ 60 ksi (Grado 60)."
          }
        ],
        "trampaExamen": "• Olvidar sumar el espesor de la junta j a L_pza y H_pza al calcular piezas por m² (ej. block de 19×39 cm con junta de 1 cm mide 0.20×0.40 m ⇒ exactamente 12.5 pzas/m²; sin sumar j da 13.5 pzas/m²!).\n• No descontar puertas y ventanas del área bruta del muro, inflando artificialmente el presupuesto de tabique y mortero.\n• Mezclar dimensiones en cm con j en mm o m dentro del mismo paréntesis.\n• Colocar castillos cada 4.0 m en un muro de altura H = 2.40 m sin verificar el primer criterio 1.5·H = 1.5×2.40 = 3.60 m (gobierna el MENOR: 3.60 m!).\n• Omitir el porcentaje de desperdicio en el volumen de mortero (el mortero en obra real tiene desperdicios altos del 20–25%).",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI se ensayan piezas de tabique y block a compresión y absorción inicial de agua (NMX-C-404 / NMX-C-036), pilas de mampostería (f*_m) y muretes a compresión diagonal (v*_m) para validar las resistencias de diseño exigidas por las NTC-Mampostería CDMX e IMCYC. En obra civil en Guadalajara (zona sísmica C según CFE), respetar el cuatrapeo, la saturación previa del tabique rojo y el colado posterior de castillos con vibrado adecuado es la diferencia entre un muro seguro y un colapso frágil en sismo. Bibliografía: NTC-Mampostería CDMX, Manual de Construcción de Mampostería (IMCYC), Arnal & Betancourt."
      },
      "ejemploResuelto": {
        "titulo": "Rendimiento teórico por m² de tabique rojo",
        "enunciado": "Un tabique rojo mide 24 cm de largo por 6 cm de alto (espesor 12 cm) y se asienta con junta de mortero j = 1.2 cm. Calcula cuántas piezas entran por m².",
        "datos": [
          "L_pza = 0.24 m, H_pza = 0.06 m",
          "Junta j = 0.012 m"
        ],
        "pasos": [
          "Dimensiones efectivas con junta: L_ef = 0.24 + 0.012 = 0.252 m; H_ef = 0.06 + 0.012 = 0.072 m.",
          "Área de una pieza + junta: 0.252 × 0.072 = 0.018144 m².",
          "Piezas por m²: 1 / 0.018144 = 55.1 piezas/m²."
        ],
        "resultadoFinal": "55.1 piezas/m² (sin desperdicio)"
      },
      "ejercicios": [
        {
          "id": "con-t3-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Cuantificación de tabique rojo con ventana",
          "enunciado": "Muro de 6.0 m × 2.80 m con vano de ventana de 1.50 m × 1.20 m, rendimiento 52 pzas/m² y 5% de desperdicio.",
          "datos": [
            "Muro 6.0 × 2.80 m",
            "Vano 1.50 × 1.20 m",
            "52 pzas/m², 5% desperdicio"
          ],
          "pregunta": "Calcula el total de tabiques a comprar (piezas).",
          "unidad": "piezas",
          "respuestaCorrecta": 819,
          "toleranciaPorcentaje": 1.5,
          "toleranciaAbsoluta": 5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Área neta",
              "texto": "16.80 − 1.80 = 15.0 m²."
            },
            {
              "nivel": 2,
              "titulo": "Netas",
              "texto": "15.0 × 52 = 780 piezas."
            },
            {
              "nivel": 3,
              "titulo": "Desperdicio",
              "texto": "780 × 1.05."
            }
          ],
          "solucion": [
            "A_neta = 15.0 m²; 15 × 52 × 1.05 = 819 piezas."
          ]
        },
        {
          "id": "con-t3-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Separación máxima normativa entre castillos",
          "enunciado": "Muro estructural de altura H = 2.40 m y longitud 10.80 m bajo criterio NTC: S_max = mín(1.5·H, 4.0 m).",
          "datos": [
            "H = 2.40 m",
            "Tope absoluto = 4.0 m"
          ],
          "pregunta": "Calcula la separación máxima permitida entre castillos en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 3.6,
          "toleranciaPorcentaje": 1.5,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Fórmula",
              "texto": "1.5 × 2.40 = 3.60 m."
            },
            {
              "nivel": 2,
              "titulo": "Comparación",
              "texto": "mín(3.60, 4.00) = 3.60 m."
            },
            {
              "nivel": 3,
              "titulo": "Paños",
              "texto": "10.80 / 3.60 = 3 paños exactos."
            }
          ],
          "solucion": [
            "S_max = mín(1.5×2.40, 4.0) = 3.60 m."
          ]
        },
        {
          "id": "con-t3-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Secuencia correcta de mampostería confinada",
          "enunciado": "Supervisas el levantamiento de muros de carga de tabique rojo en zona sísmica.",
          "datos": [
            "Mampostería confinada (NTC)"
          ],
          "pregunta": "¿Qué práctica constructiva es correcta?",
          "opciones": [
            {
              "id": "a",
              "texto": "Colar castillos primero y luego rellenar con tabique a tope liso."
            },
            {
              "id": "b",
              "texto": "Levantar el muro cuatrapeado humedeciendo tabiques, dejar dentado hacia los castillos y colar los castillos después."
            },
            {
              "id": "c",
              "texto": "Alinear todas las juntas verticales."
            },
            {
              "id": "d",
              "texto": "Hacer juntas de 3.5 cm."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Orden",
              "texto": "Muro primero (dentado) → castillo después."
            },
            {
              "nivel": 2,
              "titulo": "Cuatrapeo",
              "texto": "Evita grietas verticales continuas."
            },
            {
              "nivel": 3,
              "titulo": "Humedecido",
              "texto": "Barro seco quema el mortero."
            }
          ],
          "solucion": [
            "Muro cuatrapeado, humedecido y dentado antes de colar castillos. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t3-q1",
          "pregunta": "¿Qué espesor de junta de mortero es el ideal en muros estructurales?",
          "opciones": [
            "2 mm",
            "10 a 12 mm (máx. 15 mm)",
            "35 mm",
            "50 mm"
          ],
          "correcta": 1,
          "explicacion": "Juntas mayores a 15 mm reducen drásticamente la resistencia a compresión."
        },
        {
          "id": "con-t3-q2",
          "pregunta": "¿Por qué NO debe empaparse el block de concreto antes de pegarlo?",
          "opciones": [
            "Sufre contracción al secarse y agrieta el muro.",
            "Se derrite.",
            "Cambia de peso a cero.",
            "No absorbe cemento."
          ],
          "correcta": 0,
          "explicacion": "A diferencia del barro rojo, el block de concreto se expande húmedo y se fisura al secar."
        },
        {
          "id": "con-t3-q3",
          "pregunta": "Aparejo cuatrapeado significa:",
          "opciones": [
            "Juntas verticales desfasadas entre hiladas.",
            "Piezas a 45°.",
            "Muro de 4 m.",
            "Cuatro morteros distintos."
          ],
          "correcta": 0,
          "explicacion": "Desfasar las juntas verticales traba mecánicamente el muro."
        }
      ]
    },
    {
      "id": "con-t4",
      "numero": 4,
      "titulo": "Cimbras, habilitado de acero, colados, curado y cuantificación",
      "resumen": "Varillas corrugadas, ley de Abrams (a/c), revenimiento, vibrado, curado y cuantificación de concreto y acero.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sección armada de losa y trabe con varillas, estribos y cimbra\"><rect x=\"35\" y=\"28\" width=\"310\" height=\"32\" fill=\"rgba(56,189,248,0.18)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"145\" y=\"60\" width=\"90\" height=\"58\" fill=\"rgba(56,189,248,0.18)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"155\" y=\"38\" width=\"70\" height=\"70\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" rx=\"4\"/><circle cx=\"163\" cy=\"100\" r=\"4\" fill=\"#f59e0b\"/><circle cx=\"190\" cy=\"100\" r=\"4\" fill=\"#f59e0b\"/><circle cx=\"217\" cy=\"100\" r=\"4\" fill=\"#f59e0b\"/><circle cx=\"163\" cy=\"46\" r=\"3.5\" fill=\"#f59e0b\"/><circle cx=\"217\" cy=\"46\" r=\"3.5\" fill=\"#f59e0b\"/><rect x=\"35\" y=\"60\" width=\"110\" height=\"8\" fill=\"#78350f\" stroke=\"#d97706\"/><rect x=\"235\" y=\"60\" width=\"110\" height=\"8\" fill=\"#78350f\" stroke=\"#d97706\"/><rect x=\"145\" y=\"118\" width=\"90\" height=\"8\" fill=\"#78350f\" stroke=\"#d97706\"/><text x=\"44\" y=\"96\" fill=\"#fde68a\" font-size=\"10.5\" font-family=\"monospace\">Cimbra + desmoldante</text><text x=\"244\" y=\"96\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">Estribos y varillas</text><text x=\"96\" y=\"146\" fill=\"#bae6fd\" font-size=\"10.5\" font-family=\"monospace\">Menor a/c ⇒ Mayor f'c   |   Curado ≥ 7 días</text></svg>",
      "pieDiagrama": "Corte transversal de losa-trabe cimbrada con acero longitudinal inferior/superior y estribos cerrados.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa fabricación y colocación de concreto reforzado en obra involucra cuatro procesos encadenados que determinan directamente la resistencia f'c real y la durabilidad de la estructura: (1) CIMBRADO (molde hermético y apuntalado), (2) HABILITADO DE ACERO (corte, doblado con radios normativos, traslapes y amarre de varillas), (3) COLADO Y VIBRADO (colocación sin segregación ni caída libre > 1.5 m, compactando con vibrador de inmersión para expulsar aire atrapado) y (4) CURADO (mantener humedad y temperatura adecuadas los primeros 7–14 días para que el cemento hidrate completamente y no se fisure por contracción plástica).\n• f'c: resistencia especificada a la compresión del concreto a los 28 días de edad, medida en cilindros estándar de 15×30 cm [kg/cm² o MPa; 1 MPa ≈ 10.2 kg/cm²; f'c 200 kg/cm² ≈ 20 MPa, 250 kg/cm² ≈ 25 MPa].\n• a/c (relación agua/cemento en peso): parámetro maestro de la tecnología del concreto (Ley de Abrams); a MENOR a/c, MAYOR resistencia f'c y MENOR permeabilidad (típico 0.45–0.58; añadir agua extra en la olla destruye f'c!).\n• Revenimiento (slump): medida de trabajabilidad/fluidez del concreto fresco con el Cono de Abrams [cm] (zapatas/muros 8–10 cm, trabes/columnas/losas 10–14 cm, concreto bombeado 14–18 cm).\n• V_neto y V_compra: volumen geométrico exacto del elemento según planos [m³] y volumen a pedir/dosificar incluyendo desperdicio (típico 5–8% en premezclado, 8–10% en hecho en obra).\n• Bulto de cemento en México: saco estándar de 50 kg (volumen suelto aproximado ≈ 35–40 L, equivalente a ~2 botes alcoholeros de 19 L).\n• w_nom: peso lineal nominal por metro de varilla corrugada grado 42 (f_y = 4200 kg/cm²) según su número en octavos de pulgada (#3 = 3/8\" = 0.560 kg/m; #4 = 1/2\" = 0.994 kg/m; #5 = 5/8\" = 1.552 kg/m; #6 = 3/4\" = 2.235 kg/m; #8 = 1\" = 3.973 kg/m) [kg/m].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nCuantificación de materiales de concreto (hecho en obra vs. premezclado): por dosificación en peso o volumen absoluto (IMCYC / ACI 211), cada resistencia f'c requiere una masa específica de cemento por m³ (valores orientativos estándar con grava 3/4\" y revenimiento 10 cm: f'c 150 ≈ 280–300 kg/m³ [~6 bultos]; f'c 200 ≈ 340–360 kg/m³ [~7 bultos]; f'c 250 ≈ 380–420 kg/m³ [~8 bultos]; además ~0.50–0.55 m³ de arena y ~0.65–0.70 m³ de grava por m³ de concreto terminado, ya que la arena y la pasta rellenan los vacíos entre la grava!).\nCuantificación de acero de refuerzo: el peso lineal de una varilla de diámetro d [mm] viene de la densidad del acero (7850 kg/m³) por su área circular: w_nom [kg/m] = (π·d²/4)·7850×10⁻⁶ ≈ 0.006165 · d² (ej. #4: d = 12.7 mm ⇒ 0.006165 × 12.7² = 0.994 kg/m!). Al peso teórico L_tot·w_nom se le añade el desperdicio por cortes, traslapes (típico 40·d_b a 50·d_b en zona de tracción) y ganchos (típico 7–10% en presupuesto).\nHipótesis y límites:\n• Las tablas de botes (19 L) por bulto de cemento son válidas únicamente para agregados limpios con humedad controlada; en elementos estructurales importantes (f'c ≥ 250 kg/cm²) debe dosificarse en peso (planta de premezclado) y verificarse con pruebas de laboratorio.\n• Un concreto sin curado adecuado puede perder hasta 30–40% de su resistencia potencial a 28 días y sufrir agrietamiento severo.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Numeración de varillas (México / EUA): el número #N indica el diámetro en OCTAVOS DE PULGADA (N/8\"): #2 = 2/8\" (1/4\" alambrón liso, 0.251 kg/m), #3 = 3/8\" (9.5 mm), #4 = 4/8\" = 1/2\" (12.7 mm), #5 = 5/8\" (15.9 mm), #6 = 6/8\" = 3/4\" (19.1 mm), #8 = 8/8\" = 1\" (25.4 mm).\n• Largo comercial estándar de varilla en México: 12.0 m (se compra por tonelada o kg, no por metro).\n• Alambre recocido calibre 18 para amarres: consumo estimado práctico ≈ 35–45 kg por cada tonelada de acero habilitado.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Para concreto: calcula el volumen geométrico neto V_neto (largo × ancho × peralte, descontando huecos/casetones en losas aligeradas) y aplica el desperdicio: V_compra = V_neto · (1 + %Desp).\n2) Multiplica V_compra por la dosificación de cemento [kg/m³] y divide entre 50 kg/bulto (redondeando bultos hacia ARRIBA!). Haz lo mismo para arena y grava [m³/m³].\n3) Para acero longitudinal: suma la longitud de cada barra incluyendo ganchos/escuadras en extremos y traslapes si la longitud supera 12 m.\n4) Para estribos: calcula el número de piezas N_est = ⌊ L_libre / s ⌋ + 1 (sumando 1 pieza de cierre!) y el desarrollo de un estribo = 2·(b − 2r) + 2·(h − 2r) + 2·ganchos a 135° (cada gancho ≥ máx(6·d_b, 7.5 cm)).\n5) Multiplica L_total [m] de cada calibre por su w_nom [kg/m] y por (1 + %Desp_acero), y divide entre 1000 si te piden toneladas.",
        "formulas": [
          {
            "nombre": "Cuantificación de concreto, cemento (bultos de 50 kg) y agregados",
            "expresion": "V_compra = V_neto · (1 + %Desp)   |   Bultos_50kg = ⌈ (V_compra · Dosis_cemento) / 50 ⌉\nV_arena = V_compra · d_arena   |   V_grava = V_compra · d_grava",
            "variables": "V_neto: volumen geométrico de planos [m³]; %Desp: desperdicio [0.05–0.10]; Dosis_cemento: kg de cemento por m³ de concreto [kg/m³]; d_arena (~0.50–0.55) y d_grava (~0.65–0.70): m³ de agregado por m³ de concreto.",
            "equivalenciaIngles": "1 m³ = 1.308 yd³; saco de cemento en EUA = 94 lb (42.6 kg, 1 ft³); f'c 200 kg/cm² ≈ 2,845 psi; f'c 250 kg/cm² ≈ 3,556 psi."
          },
          {
            "nombre": "Peso nominal de varillas de refuerzo y cuantificación total de acero",
            "expresion": "w_nom [kg/m] = 0.006165 · d_mm²   |   Peso_acero [kg] = Σ (L_tot,i · w_nom,i) · (1 + %Desp)\nEstribos: N_est = ⌊ L_tramo / s ⌋ + 1   |   Pesos clave: #3 = 0.560, #4 = 0.994, #5 = 1.552, #6 = 2.235, #8 = 3.973 kg/m",
            "variables": "d_mm: diámetro nominal de la varilla [mm]; w_nom: masa por metro lineal [kg/m]; L_tot,i: longitud total incluyendo traslapes y ganchos [m]; s: separación entre estribos [m]; %Desp: desperdicio de acero [0.05–0.10].",
            "equivalenciaIngles": "Peso en EUA [lb/ft]: #3 = 0.376, #4 = 0.668, #5 = 1.043, #6 = 1.502, #8 = 2.670 lb/ft (1 lb/ft = 1.4882 kg/m)."
          }
        ],
        "trampaExamen": "• Pensar que para hacer 1 m³ de concreto la suma de volúmenes de cemento + arena + grava + agua debe dar 1.0 m³: ¡FALSO! Como los finos y el agua llenan los huecos de la grava, se requieren ~1.4–1.5 m³ de insumos sueltos para obtener 1.0 m³ de concreto compactado!\n• Olvidar el \"+1\" al contar el número de estribos o varillas repartidas en un claro (N = L/s + 1) o descontar mal los recubrimientos al calcular el perímetro del estribo.\n• Confundir el peso del bulto de cemento mexicano (50 kg) con el estadounidense (94 lb ≈ 42.6 kg).\n• Usar el número de la varilla como diámetro en milímetros (#4 NO es 4 mm, es 4/8\" = 1/2\" = 12.7 mm!).\n• Autorizar añadir agua a la olla revolvedora en obra para \"hacerla más aguada\": eleva la relación a/c y desploma la resistencia f'c (debe usarse aditivo fluidificante!).",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI los estudiantes practican diseño de mezclas ACI 211 / IMCYC, prueba de revenimiento con el Cono de Abrams (NMX-C-156 / ASTM C143), elaboración y curado húmedo de cilindros de 15×30 cm (NMX-C-159), cabeceo con azufre/neopreno y ensaye a compresión axial en prensa hidráulica a 7, 14 y 28 días (NMX-C-083 / ASTM C39), así como prueba de tensión y doblado en varillas corrugadas (NMX-B-506). Normatividad: NTC-Concreto CDMX, ACI 318, Manuales IMCYC. Bibliografía: IMCYC (El Concreto en la Obra), Kosmatka & Wilson (Diseño y Control de Mezclas de Concreto), Suárez Salazar."
      },
      "ejemploResuelto": {
        "titulo": "Volumen de concreto para 6 columnas rectangulares",
        "enunciado": "Se colarán 6 columnas de 0.30 m × 0.40 m y 3.20 m de altura con 5% de desperdicio. Calcula el volumen total de concreto premezclado a pedir.",
        "datos": [
          "6 columnas: 0.30 × 0.40 × 3.20 m",
          "Desperdicio = 5% (1.05)"
        ],
        "pasos": [
          "Volumen de 1 columna: 0.30 × 0.40 × 3.20 = 0.384 m³.",
          "Volumen neto de 6 columnas: 6 × 0.384 = 2.304 m³.",
          "Con 5% de desperdicio: 2.304 × 1.05 = 2.419 m³ (se piden 2.5 m³ en planta)."
        ],
        "resultadoFinal": "V_compra = 2.42 m³ (pedido comercial: 2.5 m³)"
      },
      "ejercicios": [
        {
          "id": "con-t4-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Bultos de cemento para losa maciza",
          "enunciado": "Losa de 8.0 m × 5.0 m, espesor 12 cm, 5% desperdicio y dosificación de 360 kg de cemento/m³.",
          "datos": [
            "8.0 × 5.0 × 0.12 m",
            "5% desperdicio",
            "360 kg/m³, bultos de 50 kg"
          ],
          "pregunta": "Calcula los bultos de cemento de 50 kg necesarios.",
          "unidad": "bultos",
          "respuestaCorrecta": 36.3,
          "toleranciaPorcentaje": 2.5,
          "toleranciaAbsoluta": 0.8,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Volumen",
              "texto": "V_neto = 4.80 m³; V_compra = 4.80 × 1.05 = 5.04 m³."
            },
            {
              "nivel": 2,
              "titulo": "Cemento",
              "texto": "5.04 × 360 = 1,814.4 kg."
            },
            {
              "nivel": 3,
              "titulo": "Bultos",
              "texto": "1,814.4 / 50 = 36.29 (37 comerciales)."
            }
          ],
          "solucion": [
            "V_compra = 5.04 m³ → 1,814.4 kg / 50 = 36.29 bultos (37 bultos de compra)."
          ]
        },
        {
          "id": "con-t4-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Cuantificación de acero corrugado del #4",
          "enunciado": "Una trabe lleva 8 varillas #4 (0.994 kg/m) de 6.50 m cada una, más 7% por traslapes/desperdicio.",
          "datos": [
            "8 varillas × 6.50 m",
            "Peso nominal #4 = 0.994 kg/m",
            "7% desperdicio"
          ],
          "pregunta": "Calcula el peso total de acero #4 en kg.",
          "unidad": "kg",
          "respuestaCorrecta": 55.31,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.4,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Longitud",
              "texto": "8 × 6.50 = 52.0 m."
            },
            {
              "nivel": 2,
              "titulo": "Peso neto",
              "texto": "52.0 × 0.994 = 51.69 kg."
            },
            {
              "nivel": 3,
              "titulo": "Total",
              "texto": "51.69 × 1.07."
            }
          ],
          "solucion": [
            "52.0 × 0.994 × 1.07 = 55.31 kg."
          ]
        },
        {
          "id": "con-t4-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Agua extra en olla y curado húmedo",
          "enunciado": "Piden agregar 3 cubetas de agua a una olla premezclada f'c = 250 kg/cm² en obra y omitir el curado al día siguiente.",
          "datos": [
            "Ley de Abrams: ↑a/c ⇒ ↓f'c",
            "Hidratación requiere humedad"
          ],
          "pregunta": "¿Cuál es la decisión correcta como residente?",
          "opciones": [
            {
              "id": "a",
              "texto": "Autorizar el agua porque se evapora rápido."
            },
            {
              "id": "b",
              "texto": "Rechazar el agua extra (sube a/c y desploma f'c), exigir vibrado breve sin segregar y curado húmedo continuo al menos 7 días."
            },
            {
              "id": "c",
              "texto": "Secar al sol para descimbrar en 24 h."
            },
            {
              "id": "d",
              "texto": "Vibrar 5 minutos fijos en el mismo sitio."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ley de Abrams",
              "texto": "Agua extra sin cemento destruye resistencia."
            },
            {
              "nivel": 2,
              "titulo": "Curado",
              "texto": "El concreto fragua por hidratación química, no por secado."
            },
            {
              "nivel": 3,
              "titulo": "Vibrado",
              "texto": "Solo 5–15 s por inserción para evitar segregación."
            }
          ],
          "solucion": [
            "Prohibido agregar agua en obra; el curado húmedo ≥ 7 días es indispensable. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t4-q1",
          "pregunta": "La varilla corrugada #4 tiene un diámetro nominal de:",
          "opciones": [
            "4 mm",
            "1/2\" (12.7 mm)",
            "3/8\" (9.5 mm)",
            "5/8\""
          ],
          "correcta": 1,
          "explicacion": "4/8\" = 1/2\" = 12.7 mm."
        },
        {
          "id": "con-t4-q2",
          "pregunta": "El Cono de Abrams evalúa en obra:",
          "opciones": [
            "Resistencia a 28 días.",
            "Trabajabilidad / revenimiento del concreto fresco.",
            "Módulo E.",
            "Humedad del suelo."
          ],
          "correcta": 1,
          "explicacion": "Mide la consistencia y fluidez del concreto fresco."
        },
        {
          "id": "con-t4-q3",
          "pregunta": "El tiempo típico mínimo de descimbrado de fondos de losas y trabes (cemento normal) es:",
          "opciones": [
            "12 h",
            "2 días",
            "14 a 21 días",
            "60 días"
          ],
          "correcta": 2,
          "explicacion": "Los costados salen a 24–48 h, pero fondos requieren ≥14 días o verificación de f'c."
        }
      ]
    },
    {
      "id": "con-t5",
      "numero": 5,
      "titulo": "Excavaciones profundas y ademado",
      "resumen": "Estabilidad de cortes profundos, ademes de madera/metálicos, troqueles, muro Berlín, muro Milán y bombeo de achique.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Excavación profunda ademada con puntales horizontales (troqueles)\"><rect x=\"20\" y=\"26\" width=\"76\" height=\"114\" fill=\"rgba(245,158,11,0.16)\"/><rect x=\"284\" y=\"26\" width=\"76\" height=\"114\" fill=\"rgba(245,158,11,0.16)\"/><rect x=\"96\" y=\"20\" width=\"12\" height=\"122\" fill=\"#64748b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><rect x=\"272\" y=\"20\" width=\"12\" height=\"122\" fill=\"#64748b\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><rect x=\"108\" y=\"48\" width=\"164\" height=\"10\" fill=\"#f59e0b\"/><rect x=\"108\" y=\"92\" width=\"164\" height=\"10\" fill=\"#f59e0b\"/><line x1=\"20\" y1=\"26\" x2=\"96\" y2=\"26\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"284\" y1=\"26\" x2=\"360\" y2=\"26\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"108\" y1=\"128\" x2=\"272\" y2=\"128\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"150\" y=\"42\" fill=\"#fbbf24\" font-size=\"10.5\" font-family=\"monospace\">Troquel (puntal)</text><text x=\"150\" y=\"122\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">Fondo excavación</text><text x=\"30\" y=\"84\" fill=\"#fde68a\" font-size=\"10\" font-family=\"monospace\">Empuje →</text><text x=\"292\" y=\"84\" fill=\"#fde68a\" font-size=\"10\" font-family=\"monospace\">← Empuje</text></svg>",
      "pieDiagrama": "Ademe perimetral (tablestaca o muro Berlín) apuntalado con troqueles horizontales contra el empuje de tierras.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nCuando se excava para construir sótanos de estacionamiento, cisternas enterradas o zanjas profundas de drenaje (> 1.5 m) en entornos urbanos con construcciones colindantes o calles transitadas, NO existe espacio físico para abrir taludes inclinados. Es obligatorio realizar cortes verticales protegidos por un sistema de contención temporal llamado ADEMADO o ENTIBACIÓN (tableros de madera o acero, largueros horizontales y troqueles/puntales transversales, o muros milán / pilas secantes con anclas en sótanos profundos) que absorba el empuje lateral del suelo y evite derrumbes mortales y asentamientos de vecinos.\n• H_ademe (o H_exc): profundidad vertical protegida por el sistema de ademado [m].\n• P_corte: perímetro total de las paredes verticales de la excavación que requieren ademe [m] (en una zanja lineal de largo L con dos caras verticales: P_corte = 2·L; en una cepa rectangular B×L: P_corte = 2·(B + L)).\n• A_ademe = P_corte · H_ademe: superficie total de contacto ademada (unidad usual de pago y presupuesto: m² de ademe) [m²].\n• Largueros (vigas madrina) y troqueles (puntales transversales): los tableros verticales reciben el empuje del terreno y lo transfieren a los largueros horizontales, los cuales son apuntalados de lado a lado por los troqueles trabajando a compresión axial (¡deben revisarse contra pandeo!).\n• Ataguía / tablestacado: pantalla continua hincada (acero o concreto) usada cuando además de suelo inestable existe Nivel Freático (NAF) y se requiere controlar la filtración de agua al fondo de la excavación.\n• Bombeo de achique / wellpoints: sistema de pozos punta o cárcamos con bombas para abatir temporalmente el NAF por debajo del fondo de excavación.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nA diferencia de un muro de contención libre que gira desde la base (diagrama triangular de Rankine), una excavación ademada con puntales se construye de ARRIBA hacia ABAJO (el puntal superior se coloca primero y restringe el movimiento superior, mientras el fondo cede conforme baja la excavación). Por esta cinemática, Terzaghi y Peck (1967) demostraron a partir de mediciones instrumentadas en obras reales que el empuje sobre ademes apuntalados sigue ENVOLVENTES DE PRESIÓN APARENTE (rectangulares en arenas: p_a = 0.65·K_a·γ·H; trapeciales en arcillas) en lugar de un triángulo simple!\nAdemás, en excavaciones profundas en arcilla blanda debe revisarse la ESTABILIDAD DE FONDO (falla por bufamiento o levantamiento del fondo cuando el peso de los bloques laterales supera la resistencia al corte no drenada N_c·s_u), y en arenas bajo el NAF la falla por SUBPRESIÓN / SIFONAMIENTO.\nHipótesis y límites:\n• Las envolventes de Terzaghi-Peck NO representan la distribución real en un solo instante, sino la máxima carga posible sobre cada nivel de puntal para diseñarlos con seguridad.\n• En colindancias urbanas, excavar por franjas alternas (bataches) limita la longitud libre expuesta y reduce el asentamiento de edificaciones vecinas.\nCuándo falla el modelo: si se acumula material excavado (escombro) o maquinaria pesada al borde de la zanja (¡regla NOM-031-STPS: mantener material y equipos alejados al menos 1.0–2.0 m o 0.5·H del borde!), o si se bombea agua arrastrando partículas finas del subsuelo vecino (tubificación).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• NOM-031-STPS-2011 (obligatoria en todo México): toda zanja o excavación con profundidad ≥ 1.50 m requiere estudio/plan de estabilización (talud seguro o ademe), escaleras de acceso/evacuación cada ≤ 7.0 m de recorrido horizontal (sobresaliendo ≥ 0.90 m del borde), señalización perimetral y revisión diaria tras lluvias.\n• En cortes verticales rectangulares (sin talud), V_banco = B·L·H_exc, pero el volumen para acarreo en camiones sigue multiplicándose por (1 + %Abund)!\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica la geometría exacta de la excavación: ¿zanja lineal (ademe en ambas caras ⇒ P_corte = 2·L) o cepa cerrada rectangular (P_corte = 2·(B + L))?\n2) Calcula el área de ademado A_ademe = P_corte · H_ademe [m²]; si el ademe es discontinuo (espaciado con claros entre tablas en suelo semicohesivo), revisa el % de cobertura indicado.\n3) Calcula V_banco = Área_planta · H_exc y luego V_suelto = V_banco · (1 + %Abund) para obtener los viajes de camión ⌈ V_suelto / Cap_camión ⌉.\n4) Si te piden la carga sobre un troquel/puntal en arena, calcula primero la presión aparente rectangular p_a = 0.65·K_a·γ·H (más sobrecarga K_a·q si hay calle/edificio junto!) y multiplica por el área tributaria de ese puntal (espaciamiento horizontal s_H × altura tributaria s_V).\n5) Revisa siempre las medidas de seguridad normativas (distancia de acopio del borde, drenaje de agua pluvial y escaleras de salida).",
        "formulas": [
          {
            "nombre": "Cuantificación de superficie de ademado, excavación vertical y acarreos",
            "expresion": "A_ademe = P_corte · H_ademe   (zanja: P_corte = 2·L; cepa: P_corte = 2·(B+L))\nV_banco = A_planta · H_exc   |   V_suelto = V_banco · (1 + %Abund)   |   Viajes = ⌈ V_suelto / Cap_camión ⌉",
            "variables": "A_ademe: área total de entibación/ademe [m²]; P_corte: perímetro vertical ademado [m]; H_ademe: altura ademada [m]; V_banco, V_suelto: volúmenes in situ y esponjado [m³]; Cap_camión: capacidad del volteo [m³].",
            "equivalenciaIngles": "A_ademe en ft² (1 m² = 10.764 ft²); V en yd³ (1 m³ = 1.308 yd³); OSHA exige protección en zanjas ≥ 5 ft (1.52 m)."
          },
          {
            "nombre": "Presión lateral aparente sobre ademes apuntalados (Terzaghi-Peck, arena)",
            "expresion": "p_a = 0.65 · K_a · γ · H   |   P_troquel = p_a · s_H · s_V   (K_a = tan²(45° − φ'/2))",
            "variables": "p_a: presión horizontal aparente uniforme en arena [kPa]; K_a: coeficiente activo de Rankine; γ: peso específico del suelo [kN/m³]; H: profundidad total de corte [m]; P_troquel: carga axial de compresión en el puntal [kN]; s_H, s_V: separaciones horizontal y vertical entre troqueles [m].",
            "equivalenciaIngles": "p_a en psf; s_H, s_V en ft ⇒ P_troquel en lb o kip."
          }
        ],
        "trampaExamen": "• En una zanja lineal de drenaje de largo L, calcular A_ademe = L·H olvidando multiplicar por 2 (¡una zanja tiene DOS paredes verticales opuestas que deben ademarse!).\n• Confundir el volumen en banco (usado para pago de excavación) con el volumen suelto (usado para calcular viajes de camión).\n• Aplicar la fórmula triangular de Rankine directamente a los puntales superiores de una excavación ademada: los puntales superiores reciben mucha más carga de lo que predice el triángulo (por eso se usa la envolvente rectangular de Terzaghi-Peck).\n• Apilar la tierra excavada justo al ras del borde de la zanja: esa sobrecarga q aumenta lateralmente el empuje y provoca derrumbes súbitos.\n• Ignorar el límite de 1.50 m de la NOM-031-STPS para exigir protección obligatoria en zanjas.",
        "aplicacionLab": "Las excavaciones profundas con muros milán, pilas secantes, anclas postensadas y tablestacados metálicos son críticas en la construcción de torres con 2 a 5 niveles de sótano en zonas urbanas de Guadalajara (Providencia, Puerta de Hierro, Chapultepec, Andares) y en las estaciones subterráneas de la Línea 3 del Tren Ligero. Se instrumentan con inclinómetros, bancos de nivel topográficos en edificios vecinos y celdas de carga en troqueles/anclas bajo NTC-Cimentaciones CDMX y NOM-031-STPS-2011. Bibliografía: Manuales de Cimentaciones Profundas (SMIG), Braja M. Das, Procedimientos Generales de Construcción (Arnal & Betancourt)."
      },
      "ejemploResuelto": {
        "titulo": "Ademado y número de troqueles en zanja de colector",
        "enunciado": "Una zanja profunda de L = 20.0 m y H = 3.0 m lleva ademe cerrado en ambas paredes y 2 niveles verticales de troqueles espaciados cada 2.0 m longitudinalmente. Calcula el área de ademe y total de troqueles.",
        "datos": [
          "L = 20.0 m, H = 3.0 m (2 caras)",
          "Espaciamiento troqueles = 2.0 m, 2 niveles"
        ],
        "pasos": [
          "Área total de ademado (2 paredes): A = 2 × 20.0 × 3.0 = 120.0 m².",
          "Estaciones longitudinales de troqueles: (20 / 2) + 1 = 11 ejes.",
          "Total de troqueles en 2 niveles: 11 × 2 = 22 troqueles."
        ],
        "resultadoFinal": "A_ademe = 120.0 m²   |   22 troqueles"
      },
      "ejercicios": [
        {
          "id": "con-t5-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Área de ademado en zanja profunda de drenaje",
          "enunciado": "Una zanja de colector pluvial mide L = 40.0 m y H = 3.50 m de profundidad, ademada en ambas caras laterales.",
          "datos": [
            "L = 40.0 m, H = 3.50 m",
            "2 paredes laterales ademadas"
          ],
          "pregunta": "Calcula el área total de ademado en m².",
          "unidad": "m²",
          "respuestaCorrecta": 280,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "A = 2 × L × H."
            },
            {
              "nivel": 2,
              "titulo": "Sustitución",
              "texto": "2 × 40.0 × 3.50."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "280.0 m²."
            }
          ],
          "solucion": [
            "A_ademe = 2 × 40.0 × 3.50 = 280.0 m²."
          ]
        },
        {
          "id": "con-t5-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Viajes de camión en excavación vertical de sótano",
          "enunciado": "Se excava un sótano ademado verticalmente de 24.0 m × 15.0 m y 4.0 m de profundidad. El abundamiento es 30% y se usan camiones de 14 m³.",
          "datos": [
            "24.0 × 15.0 × 4.0 m",
            "Abundamiento = 30% (1.30)",
            "Camión = 14 m³"
          ],
          "pregunta": "Calcula el número de viajes completos de camión requeridos (redondeado arriba).",
          "unidad": "viajes",
          "respuestaCorrecta": 134,
          "toleranciaPorcentaje": 1.5,
          "toleranciaAbsoluta": 1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Volumen banco",
              "texto": "24 × 15 × 4 = 1,440 m³."
            },
            {
              "nivel": 2,
              "titulo": "Volumen suelto",
              "texto": "1,440 × 1.30 = 1,872 m³."
            },
            {
              "nivel": 3,
              "titulo": "Viajes",
              "texto": "1,872 / 14 = 133.71 → 134 viajes."
            }
          ],
          "solucion": [
            "V_suelto = 1,440 × 1.30 = 1,872 m³ → 1,872 / 14 = 133.71 → 134 viajes."
          ]
        },
        {
          "id": "con-t5-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Muro Milán vs. Muro Berlín con presencia de nivel freático",
          "enunciado": "Excavas 3 niveles de sótano (10 m) en zona urbana con nivel freático alto y edificios colindantes sensibles a asentamientos.",
          "datos": [
            "Profundidad = 10 m",
            "NAF a 3 m de profundidad",
            "Colindancias urbanas rígidas"
          ],
          "pregunta": "¿Qué sistema constructivo ofrece mayor rigidez y estanqueidad contra el agua freática?",
          "opciones": [
            {
              "id": "a",
              "texto": "Talud libre sin protección."
            },
            {
              "id": "b",
              "texto": "Muro Milán (pantalla continua de concreto armado colada in situ con lodo bentonítico) o pilas secantes con anclas/troqueles."
            },
            {
              "id": "c",
              "texto": "Estacas de madera clavadas a mano."
            },
            {
              "id": "d",
              "texto": "Mampostería de piedra braza sin mortero."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Estanqueidad",
              "texto": "El muro Berlín con tablones deja pasar agua; el muro Milán forma una pantalla continua impermeable."
            },
            {
              "nivel": 2,
              "titulo": "Lodo bentonítico",
              "texto": "Estabiliza la zanja durante la excavación y el colado con tubería tremie."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "El muro Milán o pilas secantes brindan alta rigidez lateral y control de filtraciones en sótanos profundos urbanos. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t5-q1",
          "pregunta": "¿Para qué sirve el lodo bentonítico durante la excavación de un Muro Milán?",
          "opciones": [
            "Para lubricar la grúa.",
            "Para ejercer presión hidrostática que sostiene las paredes de la zanja sin derrumbarse hasta vaciar el concreto.",
            "Para pintar el concreto.",
            "Para acelerar el fraguado."
          ],
          "correcta": 1,
          "explicacion": "Su densidad mayor que el agua y la formación de \"cake\" estabilizan las paredes."
        },
        {
          "id": "con-t5-q2",
          "pregunta": "¿Cuál es el riesgo de acumular maquinaria pesada o tierra excavada pegada al borde de una excavación profunda?",
          "opciones": [
            "Ninguno.",
            "Aumenta la sobrecarga lateral pudiendo detonar la falla del ademe o talud.",
            "Compacta el fondo.",
            "Reduce el empuje activo."
          ],
          "correcta": 1,
          "explicacion": "Las sobrecargas en superficie se transmiten como empuje horizontal adicional."
        },
        {
          "id": "con-t5-q3",
          "pregunta": "¿Qué ventaja tienen las anclas postensadas frente a los troqueles horizontales en un sótano amplio?",
          "opciones": [
            "Dejan el espacio interior libre de obstáculos para maniobrar maquinaria y colar la estructura.",
            "No requieren permiso de colindancia.",
            "Son de madera.",
            "No resisten tensión."
          ],
          "correcta": 0,
          "explicacion": "Eliminan los puntales cruzando la excavación (siempre que se cuente con permiso de anclaje en el subsuelo vecino)."
        }
      ]
    },
    {
      "id": "con-t6",
      "numero": 6,
      "titulo": "Cimbras y descimbrado (puntales, cargas y tiempos)",
      "resumen": "Cimbra de contacto y obra falsa, carga viva de colado, carga por puntal, cuantificación de triplay y secuencia de descimbrado.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sistema de cimbra con triplay, madrinas, puntales y contraventeo\"><rect x=\"34\" y=\"24\" width=\"312\" height=\"22\" fill=\"rgba(56,189,248,0.22)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"34\" y=\"46\" width=\"312\" height=\"7\" fill=\"#d97706\"/><rect x=\"34\" y=\"53\" width=\"312\" height=\"10\" fill=\"#92400e\"/><line x1=\"72\" y1=\"63\" x2=\"72\" y2=\"132\" stroke=\"#cbd5e1\" stroke-width=\"5\"/><line x1=\"190\" y1=\"63\" x2=\"190\" y2=\"132\" stroke=\"#cbd5e1\" stroke-width=\"5\"/><line x1=\"308\" y1=\"63\" x2=\"308\" y2=\"132\" stroke=\"#cbd5e1\" stroke-width=\"5\"/><line x1=\"72\" y1=\"74\" x2=\"190\" y2=\"122\" stroke=\"#10b981\" stroke-width=\"2\" stroke-dasharray=\"4 2\"/><line x1=\"190\" y1=\"74\" x2=\"308\" y2=\"122\" stroke=\"#10b981\" stroke-width=\"2\" stroke-dasharray=\"4 2\"/><line x1=\"25\" y1=\"132\" x2=\"355\" y2=\"132\" stroke=\"#64748b\" stroke-width=\"3\"/><text x=\"128\" y=\"39\" fill=\"#bae6fd\" font-size=\"10.5\" font-family=\"monospace\">Concreto fresco + carga viva</text><text x=\"86\" y=\"148\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">Puntales verticales + contraventeo lateral</text></svg>",
      "pieDiagrama": "Cimbra de losa: triplay de contacto, vigas madrinas/polines, puntales a plomo y arriostramiento diagonal.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa CIMBRA es una estructura temporal (madera, triplay fenólico, acero o aluminio) diseñada para dar forma, sostener y mantener alineado el concreto fresco hasta que este alcance suficiente resistencia propia para autosoportarse sin deformarse ni agrietarse. En obra civil, la cimbra representa a menudo entre el 25% y el 40% del costo total de la estructura de concreto y es responsable de la mayoría de los colapsos durante la etapa constructiva cuando falla por pandeo de puntales, falta de contraventeo horizontal o DESCIMBRADO PREMATURO.\n• Cimbra de contacto: superficie que toca directamente el concreto (triplay de 16–19 mm, duela o paneles metálicos) y define el acabado aparente o común.\n• Obra falsa (apuntalamiento): conjunto de madrinas (vigas secundarias), cargadores (vigas principales), puntales verticales (pies derechos de madera 4\"×4\" o puntales telescópicos metálicos), cuñas de nivelación y contravientos en X que bajan las cargas hasta el firme o losa inferior.\n• γ_c: peso volumétrico del concreto fresco reforzado (estándar ACI 347 / NTC: γ_c = 2,400 kg/m³ = 24 kN/m³).\n• q_tot: carga vertical total de diseño por m² de cimbra de losa = peso propio del concreto (γ_c·e) + peso propio de la cimbra (q_cimbra ≈ 50 kg/m² = 0.5 kN/m²) + carga viva constructiva de trabajadores, vibradores y carretillas (ACI 347: q_viva ≥ 250 kg/m² = 2.4 kN/m², o 365 kg/m² = 3.6 kN/m² si hay equipo motorizado!).\n• A_trib = s_x · s_y: área tributaria de losa que descarga sobre UN solo puntal [m²].\n• P_puntal = q_tot · A_trib: carga axial de compresión que debe resistir cada puntal (siempre ≤ P_adm del puntal, cuidando su altura libre por pandeo!).\n• Hoja estándar de triplay comercial (México / EUA): 1.22 m × 2.44 m (4 ft × 8 ft) ⇒ área exacta = 2.9768 m² (≈ 2.98 m²).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nAnálisis de cargas en cimbra horizontal (ACI 347R): la presión vertical sobre la cimbra de una losa maciza de espesor e es la suma de cargas muertas y vivas de colado: q_tot = γ_c·e + q_cimbra + q_viva. Cada puntal soporta el rectángulo de influencia delimitado por la mitad de las distancias a los puntales adyacentes (A_trib = s_x·s_y), generando P_puntal = q_tot·A_trib.\nPresión lateral del concreto fresco en columnas y muros: mientras está fluido, el concreto empuja lateralmente las caras de la cimbra con presión hidrostática P_lat = γ_c·h hasta que inicia el fraguado (en colados rápidos de columnas la presión puede llegar a 60–100 kPa, exigiendo yugos/moños tensores bien cerrados para no \"reventar\" la cimbra!).\nTiempos mínimos de descimbrado (NTC-Concreto / IMCYC con cemento CPO normal sin acelerantes, a temperatura > 15 °C):\n• Costados (caras verticales) de columnas, muros y laterales de trabes: 24 a 48 horas (solo soportan empuje lateral, ya no fluido).\n• Fondos de losas macizas/aligeradas (claros ≤ 4–5 m): 14 días (dejando puntales de reapuntalamiento hasta 21–28 días si se apoyan pisos superiores!).\n• Fondos de trabes, claros grandes (> 6 m) y voladizos: 21 a 28 días (o cuando los cilindros curados en obra alcancen ≥ 75–80% de f'c, verificado por el estructurista!).\nHipótesis y límites:\n• Los puntales deben descansar sobre superficies niveladas y rígidas (con arrastraderas/tablones de reparto sobre suelo) y SIEMPRE arriostrados lateralmente en dos direcciones si H > 3.0 m para reducir su longitud efectiva de pandeo.\nCuándo falla el modelo: al acumular concreto en montones localizados al descargar con bomba o cubeta (genera picos > 2×q_tot), al apoyar puntales sobre tierra húmeda sin tablón de base o al quitar todos los puntales de una losa joven sin dejar reapuntalamiento (\"reshoring\").\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Contraflecha constructiva: en losas y trabes de claros grandes o voladizos se da una elevación intencional hacia arriba en el centro de la cimbra (típico L/400 a L/500) para compensar la deflexión inicial al descimbrar.\n• Desperdicio y usos de la cimbra: el triplay fenólico suele rendir 4 a 6 usos (con desmoldante/aceite quemado prohibido en aparente; usar desmoldante químico), por lo que en presupuestos el costo de la madera se divide entre el número de usos, pero en la compra inicial SIEMPRE se adquieren hojas enteras con 10–15% de desperdicio por cortes.\n• Unidad tradicional de madera en México: 1 Pie Tablón (pt) = 1\" × 12\" × 12\" (= 1\" × 1 ft × 1 ft ≈ 0.00236 m³); fórmula práctica: pt = (espesor[\"] × ancho[\"] × largo[ft]) / 12.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Convierte el espesor de losa e a metros y unifica todas las cargas en kg/m² o en kN/m² (recuerda 1 kN/m² ≈ 102 kg/m²; γ_c = 24 kN/m³ = 2,400 kg/m³).\n2) Suma q_tot = γ_c·e + q_cimbra + q_viva (no olvides incluir la carga viva constructiva!).\n3) Calcula P_puntal = q_tot · (s_x · s_y) y compáralo contra la capacidad admisible del puntal (o despeja A_trib,max = P_adm / q_tot para hallar la separación máxima entre puntales).\n4) Para cuantificar hojas de triplay: divide el área de contacto A_cimbra entre 2.977 m²/hoja, multiplica por (1 + %Desp) y redondea al entero SUPERIOR.\n5) Si la pregunta es de descimbrado, verifica el tipo de elemento (costado vertical vs. fondo de losa vs. fondo de trabe/voladizo) y el criterio de % de f'c en cilindros curados en obra.",
        "formulas": [
          {
            "nombre": "Carga vertical de diseño en cimbras horizontales y carga por puntal",
            "expresion": "q_tot = (γ_c · e) + q_cimbra + q_viva   |   A_trib = s_x · s_y   |   P_puntal = q_tot · A_trib ≤ P_adm",
            "variables": "q_tot: carga vertical total de diseño [kN/m² o kg/m²]; γ_c = 24 kN/m³ (2400 kg/m³); e: espesor de losa [m]; q_cimbra: peso propio de cimbra [~0.5 kN/m²]; q_viva: carga viva de colado [≥ 2.4 kN/m² = 250 kg/m²]; s_x, s_y: espaciamiento entre puntales [m]; P_puntal: carga axial por puntal [kN o kg].",
            "equivalenciaIngles": "γ_c = 150 pcf (lb/ft³); q_viva ≥ 50 psf (75 psf con carretillas motorizadas, ACI 347); A_trib en ft² ⇒ P_puntal en lb."
          },
          {
            "nombre": "Cuantificación de triplay (1.22 × 2.44 m) y Pie Tablón (madera de obra)",
            "expresion": "Hojas_triplay = ⌈ (A_cimbra / 2.977) · (1 + %Desp) ⌉   |   Pie Tablón (pt) = (Espesor[\"] · Ancho[\"] · Largo[ft]) / 12",
            "variables": "A_cimbra: área total de contacto [m²]; 2.977 m²: área de una hoja estándar de 1.22×2.44 m; %Desp: desperdicio por cortes [0.10–0.15]; pt: pies tablón de polines/barrotes/duela.",
            "equivalenciaIngles": "Hoja estándar = 4 ft × 8 ft = 32 ft² (2.973–2.977 m²); 1 board foot (bf) = 1 pt = 144 in³."
          }
        ],
        "trampaExamen": "• Calcular P_puntal usando solo el peso del concreto (γ_c·e) y olvidar sumar la carga viva de cuadrilla/vibradores (≥ 250 kg/m²) y el peso propio de la cimbra: ¡subestima la carga real en más del 35% en losas delgadas!\n• Descimbrar el fondo de una trabe o voladizo a las 48 horas porque \"ya endureció al tacto\": a las 48 h solo se retiran los COSTADOS verticales; el fondo de trabes y voladizos requiere 21–28 días (o ≥ 75–80% de f'c verificado).\n• Mezclar γ_c en kg/m³ (2400) con q_viva en kN/m² (2.4) sin convertir unidades.\n• No redondear hacia arriba el número de hojas de triplay ni añadir desperdicio en obra.\n• Olvidar el contraventeo horizontal en puntales altos (> 3 m), donde la falla real ocurre por pandeo de Euler antes de alcanzar la resistencia a compresión de la madera.",
        "aplicacionLab": "El control del descimbrado seguro en obra se vincula directamente con el Laboratorio de Materiales del CUCEI mediante el ensaye a compresión de cilindros de concreto \"testigos\" curados en las mismas condiciones de la obra (NMX-C-159 / NMX-C-083) a 3, 7 y 14 días para autorizar técnicamente el retiro de puntales con respaldo de f'c. Rigen las recomendaciones del ACI 347R (Guide to Formwork for Concrete), NTC-Concreto CDMX y los Manuales de Cimbras del IMCYC. Bibliografía: IMCYC (Cimbras para Concreto), ACI 347R, Suárez Salazar."
      },
      "ejemploResuelto": {
        "titulo": "Carga por puntal en losa maciza de 15 cm",
        "enunciado": "Losa maciza e = 15 cm (360 kg/m²), cimbra 40 kg/m², carga viva 250 kg/m², con puntales en retícula de 1.20 × 1.20 m. Calcula la carga sobre cada puntal.",
        "datos": [
          "q_conc = 2,400 × 0.15 = 360 kg/m²",
          "q_cimbra = 40 kg/m², q_viva = 250 kg/m²",
          "A_trib = 1.20 × 1.20 = 1.44 m²"
        ],
        "pasos": [
          "Carga total distribuida: q_tot = 360 + 40 + 250 = 650 kg/m².",
          "Carga por puntal: P = 650 × 1.44 = 936 kg (se revisa contra capacidad segura del puntal metálico o polín de madera)."
        ],
        "resultadoFinal": "P_puntal = 936 kg"
      },
      "ejercicios": [
        {
          "id": "con-t6-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Carga de servicio en puntal de cimbra",
          "enunciado": "Losa maciza de e = 15 cm (concreto 360 kg/m², cimbra 40 kg/m², carga viva 250 kg/m²) con puntales espaciados cada 1.20 m × 1.50 m.",
          "datos": [
            "q_tot = 360 + 40 + 250 = 650 kg/m²",
            "A_trib = 1.20 × 1.50 m"
          ],
          "pregunta": "Calcula la carga vertical que soporta cada puntal en kilogramos (kg).",
          "unidad": "kg",
          "respuestaCorrecta": 1170,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 10,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Área tributaria",
              "texto": "1.20 × 1.50 = 1.80 m²."
            },
            {
              "nivel": 2,
              "titulo": "Carga total",
              "texto": "650 kg/m² × 1.80 m²."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "1,170 kg."
            }
          ],
          "solucion": [
            "q_tot = 650 kg/m², A_trib = 1.80 m² → P = 1,170 kg."
          ]
        },
        {
          "id": "con-t6-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Cuantificación de hojas de triplay para cimbra de losa",
          "enunciado": "Se cimbra una losa de 12.0 m × 8.0 m con hojas de triplay de 1.22 m × 2.44 m (2.9768 m²/hoja) más 8% de desperdicio por cortes.",
          "datos": [
            "A_losa = 12.0 × 8.0 = 96.0 m²",
            "Área por hoja = 2.9768 m²",
            "Desperdicio = 8% (1.08)"
          ],
          "pregunta": "Calcula el número de hojas de triplay requeridas (valor exacto o redondeado arriba).",
          "unidad": "hojas",
          "respuestaCorrecta": 35,
          "toleranciaPorcentaje": 2.5,
          "toleranciaAbsoluta": 0.8,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Hojas netas",
              "texto": "96.0 / 2.9768 = 32.25 hojas."
            },
            {
              "nivel": 2,
              "titulo": "Desperdicio",
              "texto": "32.25 × 1.08 = 34.83 hojas."
            },
            {
              "nivel": 3,
              "titulo": "Compra",
              "texto": "Se solicitan 35 hojas."
            }
          ],
          "solucion": [
            "(96 / 2.9768) × 1.08 = 34.83 → 35 hojas de triplay."
          ]
        },
        {
          "id": "con-t6-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Secuencia correcta de descimbrado en vigas y voladizos",
          "enunciado": "Al cumplirse el tiempo y resistencia de descimbrado, instruyes a los carpinteros de obra negra el orden para aflojar los puntales.",
          "datos": [
            "Viga simplemente apoyada: flexión máxima al centro",
            "Voladizo: empotramiento en apoyo, punta libre"
          ],
          "pregunta": "¿Qué secuencia de descimbrado evita grietas y sobre-esfuerzos bruscos?",
          "opciones": [
            {
              "id": "a",
              "texto": "Quitar primero los puntales pegados al apoyo en un voladizo."
            },
            {
              "id": "b",
              "texto": "En vigas apoyadas, aflojar del centro del claro hacia los apoyos; en voladizos, de la punta libre hacia el empotramiento."
            },
            {
              "id": "c",
              "texto": "Golpear violentamente todos los puntales a la vez."
            },
            {
              "id": "d",
              "texto": "No importa el orden si el concreto tiene 7 días."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Entrada gradual en carga",
              "texto": "La estructura debe tomar su peso propio conforme a su diagrama natural de flexión."
            },
            {
              "nivel": 2,
              "titulo": "Voladizo",
              "texto": "Si dejas apoyada la punta y quitas el apoyo interior, inviertes el momento del voladizo y lo agrietas."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "Descimbrar del centro hacia apoyos en claros normales y desde la punta hacia el apoyo en voladizos permite que trabajen con su signo de momento de diseño. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t6-q1",
          "pregunta": "¿Para qué sirve dejar \"contraflecha\" en la cimbra de trabes o losas de claros grandes?",
          "opciones": [
            "Para compensar la deformación elástica y diferida hacia abajo cuando se descimbre.",
            "Para gastar más concreto.",
            "Para que escurra agua al centro.",
            "Solo estética."
          ],
          "correcta": 0,
          "explicacion": "Al descimbrar la viga baja ligeramente y queda horizontal."
        },
        {
          "id": "con-t6-q2",
          "pregunta": "¿Por qué es peligroso calzar puntales sobre tabiques rojos sueltos?",
          "opciones": [
            "Porque el tabique es frágil y puede aplastarse súbitamente provocando el colapso de toda la cimbra durante el colado.",
            "Porque absorben aceite.",
            "Porque manchan el piso.",
            "No es peligroso."
          ],
          "correcta": 0,
          "explicacion": "Siempre deben usarse cuñas y arrastres de madera sana o placas metálicas."
        },
        {
          "id": "con-t6-q3",
          "pregunta": "En un edificio de varios niveles en construcción, ¿por qué se dejan puntales de reapuntalamiento en 1 o 2 pisos inferiores al colar una losa nueva?",
          "opciones": [
            "Para repartir el peso de la losa fresca entre varias losas ya endurecidas sin sobrecargar la inmediatamente inferior.",
            "Para guardar los puntales.",
            "Para reducir altura libre.",
            "Para secar el concreto."
          ],
          "correcta": 0,
          "explicacion": "Una losa joven por sí sola no soporta el peso total de una losa fresca encima más cargas de colado."
        }
      ]
    },
    {
      "id": "con-t7",
      "numero": 7,
      "titulo": "Recubrimientos y juntas constructivas",
      "resumen": "Protección del acero (recubrimientos NTC/ACI), peralte efectivo d, juntas frías, de contracción y de dilatación.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Junta de contracción en piso y recubrimiento en viga\"><rect x=\"26\" y=\"42\" width=\"154\" height=\"54\" fill=\"rgba(56,189,248,0.18)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"100\" y=\"42\" width=\"6\" height=\"18\" fill=\"#0b1120\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><path d=\"M103 60 L100 74 L105 84 L102 96\" fill=\"none\" stroke=\"#fb7185\" stroke-width=\"1.8\" stroke-dasharray=\"3 2\"/><text x=\"34\" y=\"34\" fill=\"#fbbf24\" font-size=\"10.5\" font-family=\"monospace\">Corte e/4 (control)</text><text x=\"34\" y=\"114\" fill=\"#cbd5e1\" font-size=\"10\" font-family=\"monospace\">Sep. S ≤ 24–30·e</text><rect x=\"224\" y=\"24\" width=\"126\" height=\"106\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"242\" y=\"42\" width=\"90\" height=\"70\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" rx=\"3\"/><circle cx=\"252\" cy=\"102\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"287\" cy=\"102\" r=\"5\" fill=\"#f59e0b\"/><circle cx=\"322\" cy=\"102\" r=\"5\" fill=\"#f59e0b\"/><line x1=\"212\" y1=\"24\" x2=\"212\" y2=\"102\" stroke=\"#6ee7b7\" stroke-width=\"1.8\"/><text x=\"200\" y=\"68\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">d</text><text x=\"244\" y=\"144\" fill=\"#fbbf24\" font-size=\"10.5\" font-family=\"monospace\">Recubrimiento libre r</text></svg>",
      "pieDiagrama": "Izquierda: junta de contracción aserrada a e/4 induciendo grieta controlada. Derecha: recubrimiento libre y peralte efectivo d.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nDos detalles constructivos de bajo costo definen si una estructura de concreto durará 50 años intacta o comenzará a oxidarse y agrietarse en pocos meses: los RECUBRIMIENTOS DE CONCRETO y las JUNTAS CONSTRUCTIVAS. El recubrimiento libre r es la barrera física y química alcalina (pH ≈ 12.5–13) que envuelve el acero de refuerzo para protegerlo contra la corrosión (carbonatación, humedad, cloruros), el fuego y garantizar la adherencia mecánica. Por su parte, las juntas son planos diseñados deliberadamente para controlar dónde se fisure el concreto al contraerse al secarse, absorber expansiones térmicas o unir correctamente dos etapas de colado.\n• r (recubrimiento libre): distancia mínima medida desde la cara exterior del concreto hasta la cara exterior del acero MÁS CERCANO a la superficie (¡en trabes y columnas es el ESTRIBO, NO la varilla longitudinal!) [cm o mm].\n• d (peralte efectivo estructural): distancia desde la fibra extrema en compresión hasta el CENTROIDE del acero longitudinal en tensión: d = h − r − d_estribo − (d_varilla / 2) [cm o mm].\n• h: peralte total (altura total) de la viga, trabe o losa [cm o mm].\n• Junta de CONTRACCIÓN (o de control): corte aserrado o ranurado a una profundidad ≥ e/4 (25% del espesor de la losa o piso) hecho en las primeras 6–18 horas del colado para inducir una grieta recta oculta y controlada donde nosotros queremos, evitando grietas aleatorias tipo mapa.\n• Junta de DILATACIÓN (o expansión / sísmica): separación completa de todo el espesor rellena con material compresible (poliestireno/celotex + sellador elastomérico) que permite el libre movimiento térmico o sísmico entre cuerpos independientes sin golpearse.\n• Junta FRÍA (o de construcción): plano donde se detiene un colado y se reanuda horas o días después (cuando el concreto previo ya fraguó); debe ubicarse SIEMPRE en zonas de CORTANTE MÍNIMO (típico cerca del tercio medio del claro de vigas y losas, nunca junto a los apoyos!), limpiarse, escarificarse y tratarse con puente de adherencia epóxico o lechada.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nGeometría del peralte efectivo d: en el diseño por flexión de vigas de concreto reforzado, el brazo de palanca resistente depende de d (NO de h!). Al colocar el acero dentro del estribo y respetar el recubrimiento libre r por fuera del estribo, el centroide de la primera cama de varillas queda a una distancia d' = r + d_estribo + d_varilla/2 desde la cara inferior ⇒ d = h − r − d_estribo − d_varilla/2. Si un recubrimiento se hace excesivo sin justificación (o si las varillas bajan sin silletas/calzas), se reduce d y cae la capacidad a flexión (M_R ∝ d)!\nEspaciamiento de juntas de contracción en pisos/firmes (ACI 302 / IMCYC): al perder agua de evaporación, el concreto se contrae ~0.4–0.6 mm/m; la fricción contra la subbase genera esfuerzos de tensión que agrietan la losa cada cierta distancia crítica. Empíricamente, para mantener el agrietamiento controlado dentro de las ranuras, la separación entre juntas debe cumplir S_juntas ≤ (24 a 30)·e (ej. para piso de e = 10 cm ⇒ S ≤ 2.40–3.00 m), formando tableros lo más cuadrados posible (relación largo/ancho ≤ 1.5) y con corte de profundidad ≥ e/4 (mínimo 2.5 cm).\nRecubrimientos libres mínimos normativos (ACI 318 Tabla 20.5.1.3.1 / NTC-Concreto):\n• Colado directo contra el suelo (zapatas sin plantilla): r ≥ 7.5 cm (75 mm).\n• Expuesto a intemperie o en contacto con suelo (con cimbra o plantilla): r ≥ 5.0 cm (varillas ≥ #6) o 4.0 cm (varillas ≤ #5).\n• Interiores protegidos de la intemperie: losas y muros r ≥ 2.0 cm; vigas y columnas r ≥ 4.0 cm (al estribo).\nCuándo falla el modelo: si los cortes de contracción se hacen demasiado tarde (> 24 h, cuando el concreto ya se agrietó espontáneamente) o demasiado superficiales (< e/4), o si se omiten calzas/separadores plásticos dejando las varillas pegadas a la cimbra o al suelo (corrosión expansiva que revienta el concreto —spalling—).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla de oro en obra: NUNCA uses pedazos de tabique rojo ni madera como calzas/separadores para dar recubrimiento (el tabique absorbe humedad y crea un túnel directo de corrosión hacia la varilla!); usa siempre silletas de plástico o \"pollos\" de mortero rico bien curado.\n• En juntas sísmicas entre edificios colindantes (NTC-Sismo / Reglamento Guadalajara), la separación debe ser suficiente para evitar el choque (\"pounding\") por desplazamientos laterales sísmicos (nunca < 5 cm y creciente con la altura).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Para peralte efectivo d: convierte todas las medidas (h, r, d_estribo, d_varilla) a la MISMA unidad (cm o mm; recuerda #3 = 0.95 cm, #4 = 1.27 cm, #5 = 1.59 cm, #6 = 1.91 cm, #8 = 2.54 cm).\n2) Aplica d = h − r − d_estribo − (d_varilla / 2) si es una sola cama de acero en tensión (si hay 2 camas separadas verticalmente por s_v, el centroide sube hasta la mitad entre ambas camas!).\n3) Para juntas de contracción en pisos industriales o pavimentos: multiplica el espesor e por 24 a 30 para hallar el espaciamiento máximo S_max, ajusta la modulación al claro real manteniendo proporción de tableros ≤ 1.5:1, y especifica profundidad de corte ≥ e/4 (mín. 2.5 cm).\n4) Para ubicación de juntas frías de colado: localiza siempre el tercio medio del claro de losas y vigas (donde el cortante V es mínimo) y nunca en nudos viga-columna ni apoyos.\n5) Verifica el ambiente de exposición del elemento (interior, intemperie, contacto con suelo o ambiente marino) para elegir el recubrimiento mínimo r normativo.",
        "formulas": [
          {
            "nombre": "Peralte efectivo d en elementos de concreto reforzado (una cama de varillas)",
            "expresion": "d = h − r − d_estribo − (d_varilla / 2)\nRecubrimientos mínimos (ACI 318 / NTC): Suelo directo ≥ 7.5 cm | Vigas/Col. interior ≥ 4.0 cm | Losas/Muros interior ≥ 2.0 cm",
            "variables": "d: peralte efectivo [cm o mm]; h: peralte total de la sección [cm o mm]; r: recubrimiento libre medido hasta el borde exterior del estribo [cm o mm]; d_estribo: diámetro del estribo [cm o mm]; d_varilla: diámetro de la varilla longitudinal principal [cm o mm].",
            "equivalenciaIngles": "ACI 318 estándar: suelo directo = 3 in (75 mm); intemperie/suelo con cimbra = 2 in (50 mm) o 1.5 in (40 mm); vigas/col. interior = 1.5 in (40 mm); losas interior = 3/4 in (20 mm)."
          },
          {
            "nombre": "Diseño práctico de juntas de contracción en pisos y losas sobre terreno (IMCYC / ACI 302)",
            "expresion": "Profundidad de corte ≥ e / 4  (mín. 2.5 cm)   |   S_juntas ≤ (24 a 30) · e   |   Relación de tablero: L / B ≤ 1.5",
            "variables": "e: espesor del piso o firme de concreto [cm]; S_juntas: separación máxima entre juntas de contracción [m o cm]; L, B: largo y ancho de cada tablero modulado [m].",
            "equivalenciaIngles": "Regla rápida EUA: separación en pies ≈ 2 a 2.5 veces el espesor en pulgadas (ej. losa de 4\" ⇒ juntas cada 8–10 ft; corte ≥ 1\")."
          }
        ],
        "trampaExamen": "• Restar únicamente r y d_varilla/2 olvidando el diámetro del ESTRIBO (d_estribo) al calcular el peralte efectivo d de una trabe o columna (en una losa sin estribos no existe d_estribo, pero en trabes y columnas SÍ!).\n• Confundir recubrimiento libre r (al borde exterior del estribo) con recubrimiento al centroide d' (d' = h − d).\n• Ubicar una junta fría de colado junto a la columna o apoyo (donde el cortante V es máximo!) en lugar de hacerlo en el tercio medio del claro.\n• Cortar las juntas de contracción de un piso industrial a 1 cm de profundidad en una losa de 15 cm (debe ser ≥ 15/4 = 3.75 cm) o esperar 3 días para aserrar cuando el concreto ya se fisuró solo.\n• Diseñar tableros muy alargados (ej. 1.5 m × 4.5 m, relación 3:1): inevitablemente se partirán con una grieta transversal a la mitad.",
        "aplicacionLab": "En inspección de obra y control de calidad (NTC-Concreto CDMX, ACI 318 Cap. 20, ACI 302.1R y manuales del IMCYC) se verifica el recubrimiento real antes del colado con flexómetro y silletas homologadas, y en estructuras existentes con pachómetro (detector magnético de varillas) y pruebas de carbonatación con fenolftaleína en el Laboratorio de Materiales del CUCEI. En naves industriales y pavimentos rígidos de Guadalajara, el aserrado oportuno de juntas de contracción y el sellado elastomérico evitan el desportillamiento por tráfico de montacargas. Bibliografía: IMCYC (Pisos de Concreto / Manual de Construcción), ACI 318 y ACI 302, Arnal & Betancourt."
      },
      "ejemploResuelto": {
        "titulo": "Diseño de juntas de control en piso industrial de 12 cm",
        "enunciado": "Un almacén lleva un piso de concreto de e = 12 cm. Determina la profundidad mínima del corte de sierra y la separación máxima típica (25·e).",
        "datos": [
          "Espesor e = 12 cm = 0.12 m",
          "Regla: corte ≥ e/4; separación ≈ 25·e"
        ],
        "pasos": [
          "Profundidad mínima de corte con disco: e / 4 = 12 / 4 = 3.0 cm.",
          "Separación máxima entre juntas: 25 × 0.12 m = 3.00 m (paños de 3.0 × 3.0 m)."
        ],
        "resultadoFinal": "Corte = 3.0 cm   |   Paños de 3.00 m × 3.00 m"
      },
      "ejercicios": [
        {
          "id": "con-t7-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Separación máxima de juntas de contracción en firme",
          "enunciado": "Un pavimento interior de concreto tiene espesor e = 15 cm. Usando el criterio ACI conservador S_max = 24·e:",
          "datos": [
            "e = 15 cm = 0.15 m",
            "Criterio: S_max = 24 · e"
          ],
          "pregunta": "Calcula la separación máxima recomendada entre juntas de contracción en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 3.6,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Conversión",
              "texto": "e = 0.15 m."
            },
            {
              "nivel": 2,
              "titulo": "Fórmula",
              "texto": "24 × 0.15."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "3.60 m (con corte de al menos 3.75 cm)."
            }
          ],
          "solucion": [
            "S_max = 24 × 0.15 m = 3.60 m."
          ]
        },
        {
          "id": "con-t7-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Cálculo del peralte efectivo d en trabe armada",
          "enunciado": "Una trabe de b = 25 cm y h = 50 cm tiene recubrimiento libre r = 3.0 cm, estribos #3 (d_e = 0.95 cm) y varillas inferiores #6 (d_b = 1.91 cm).",
          "datos": [
            "h = 50.0 cm, r = 3.0 cm",
            "d_e = 0.95 cm, d_b = 1.91 cm"
          ],
          "pregunta": "Calcula el peralte efectivo d en centímetros (cm).",
          "unidad": "cm",
          "respuestaCorrecta": 45.1,
          "toleranciaPorcentaje": 1,
          "toleranciaAbsoluta": 0.15,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "d = h − r − d_e − d_b/2."
            },
            {
              "nivel": 2,
              "titulo": "Mitad de varilla",
              "texto": "1.91 / 2 = 0.955 cm."
            },
            {
              "nivel": 3,
              "titulo": "Resta",
              "texto": "50 − 3.0 − 0.95 − 0.955."
            }
          ],
          "solucion": [
            "d = 50.0 − 3.0 − 0.95 − 0.955 = 45.10 cm."
          ]
        },
        {
          "id": "con-t7-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Ubicación segura de una junta fría de colado",
          "enunciado": "Por falla del camión revolvedor debes suspender el colado de una losa y trabes antes de terminar.",
          "datos": [
            "Cortante V mínimo en el tercio central del claro",
            "Cortante V máximo junto a columnas/apoyos"
          ],
          "pregunta": "¿Dónde debe ubicarse y cómo debe tratarse la junta fría (de construcción)?",
          "opciones": [
            {
              "id": "a",
              "texto": "Exactamente pegada a la cara de la columna."
            },
            {
              "id": "b",
              "texto": "En el tercio medio del claro (zona de cortante mínimo), con corte perpendicular al eje, superficie rugosa limpia y puente de adherencia al reanudar."
            },
            {
              "id": "c",
              "texto": "En diagonal a 20° dejando la mezcla escurrir libremente."
            },
            {
              "id": "d",
              "texto": "Sobre el nudo viga-columna."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Esfuerzo crítico",
              "texto": "Una junta fría es débil al cortante; colócala donde V ≈ 0."
            },
            {
              "nivel": 2,
              "titulo": "Geometría",
              "texto": "Corte vertical limpio con cimbra tope (nunca talud escurrido)."
            },
            {
              "nivel": 3,
              "titulo": "Adherencia",
              "texto": "Limpieza, saturado superficial o epóxico antes del nuevo concreto."
            }
          ],
          "solucion": [
            "La junta de construcción se ubica en el tercio medio (V mínimo) con superficie rugosa preparada. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t7-q1",
          "pregunta": "¿Qué diferencia a una junta de DILATACIÓN de una junta de CONTRACCIÓN?",
          "opciones": [
            "La de dilatación atraviesa todo el espesor separando completamente las estructuras para permitir expansión térmica; la de contracción es un corte parcial (e/4).",
            "Son idénticas.",
            "La de dilatación solo va en techos.",
            "La de contracción usa neopreno de 5 cm."
          ],
          "correcta": 0,
          "explicacion": "La junta de dilatación (o sísmica) aísla totalmente dos cuerpos; la de contracción solo induce una fisura controlada."
        },
        {
          "id": "con-t7-q2",
          "pregunta": "Además de proteger contra corrosión, el recubrimiento de concreto brinda al acero protección contra:",
          "opciones": [
            "El fuego (aislamiento térmico) y asegura la adherencia concreto-varilla.",
            "El viento únicamente.",
            "La gravedad.",
            "El costo del cemento."
          ],
          "correcta": 0,
          "explicacion": "El concreto retarda el calentamiento crítico del acero en incendio y permite transmitir esfuerzos de adherencia."
        },
        {
          "id": "con-t7-q3",
          "pregunta": "¿Cuál es el riesgo de reducir el recubrimiento por debajo de lo especificado en zonas costeras (ej. Puerto Vallarta)?",
          "opciones": [
            "Entrada rápida de cloruros, oxidación expansiva de varillas y desprendimiento del concreto.",
            "Mayor resistencia.",
            "Menor peso.",
            "Ninguno."
          ],
          "correcta": 0,
          "explicacion": "En ambiente marino se exigen mayores recubrimientos y menor relación a/c."
        }
      ]
    },
    {
      "id": "con-t8",
      "numero": 8,
      "titulo": "Albañilería reforzada y castillos ahogados",
      "resumen": "Muros de block hueco reforzados interiormente, colado de celdas con grout, refuerzo horizontal y control de obra.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Planta de block hueco con celdas coladas de grout y varillas verticales\"><rect x=\"34\" y=\"42\" width=\"102\" height=\"58\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"46\" y=\"54\" width=\"32\" height=\"34\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><circle cx=\"62\" cy=\"71\" r=\"5\" fill=\"#f59e0b\"/><rect x=\"92\" y=\"54\" width=\"32\" height=\"34\" fill=\"#0b1120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><rect x=\"142\" y=\"42\" width=\"102\" height=\"58\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"154\" y=\"54\" width=\"32\" height=\"34\" fill=\"#0b1120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><rect x=\"200\" y=\"54\" width=\"32\" height=\"34\" fill=\"#0b1120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><rect x=\"250\" y=\"42\" width=\"102\" height=\"58\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"262\" y=\"54\" width=\"32\" height=\"34\" fill=\"#0b1120\" stroke=\"#64748b\" stroke-width=\"1.2\"/><rect x=\"308\" y=\"54\" width=\"32\" height=\"34\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><circle cx=\"324\" cy=\"71\" r=\"5\" fill=\"#f59e0b\"/><line x1=\"34\" y1=\"112\" x2=\"352\" y2=\"112\" stroke=\"#10b981\" stroke-width=\"2\" stroke-dasharray=\"6 3\"/><text x=\"44\" y=\"30\" fill=\"#fbbf24\" font-size=\"10.5\" font-family=\"monospace\">Celda colada (grout + varilla)</text><text x=\"116\" y=\"136\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">Refuerzo horizontal en juntas (escalerilla)</text></svg>",
      "pieDiagrama": "Mampostería reforzada interiormente: varillas verticales ahogadas en celdas con concreto fluido (grout) y acero horizontal.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa ALBAÑILERÍA REFORZADA INTERIORMENTE (muros de block hueco con CASTILLOS AHOGADOS) es un sistema constructivo limpio y rápido muy utilizado en vivienda en serie, bardas, edificios modulares y obras con acabado aparente: en lugar de cimbrar castillos externos de concreto que interrumpen el muro, las varillas verticales de refuerzo se introducen directamente por los huecos (celdas) continuos del block estructural y se rellenan con un concreto muy fluido de agregado fino llamado GROUT, complementado con refuerzo horizontal en las juntas (escalerillas electrosoldadas o varillas en bloques tipo U / dalas ahogadas).\n• Block hueco estructural (estándar en México: 12×20×40, 15×20×40 o 20×20×40 cm nominales; reales 11.5/14.5/19.5 × 19 × 39 cm): con junta de 1 cm mide exactamente 0.20×0.40 m ⇒ rendimiento exacto de 12.5 blocks/m²!\n• Castillo ahogado: celda (o par de celdas) de block alineada verticalmente con al menos 1 varilla #3 o #4 (o 2 varillas según cálculo sísmico) colada con grout fluido a toda la altura del muro.\n• Grout (concreto de relleno fluido): mezcla de cemento, arena, gravilla (tamaño máx. ≤ 10 mm / 3/8\") y agua/aditivo con revenimiento ALTO (20–25 cm, consistencia fluida sin segregarse) y resistencia mínima f'c ≥ 125–150 kg/cm² (NTC: f'c ≥ 125 kg/cm², recomendado 200 kg/cm²) para llenar por completo cada celda y abrazar la varilla sin dejar oquedades (\"cangrejeras\").\n• Refuerzo horizontal: escalerilla de alambre laminado en frío (típico calibre 10 o 1/4\") colocada dentro de la junta de mortero cada 2 o 3 hiladas (≤ 40–60 cm) para resistir fuerza cortante sísmica en el plano del muro.\n• N_celdas: número total de celdas individuales que serán rellenadas con grout a lo largo del muro (depende del espaciamiento de castillos ahogados, extremos e intersecciones).\n• a_celda × b_celda: dimensiones interiores netas de cada celda hueca del block (ej. en block de 15×20×40 cm, cada celda mide típicamente ~9×13 cm o ~10×14 cm) [m].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nCuantificación de block hueco: con dimensiones modulares de 0.20 m × 0.40 m (incluyendo junta de 1 cm), cada block cubre 0.08 m² ⇒ 1 / 0.08 = 12.50 blocks/m². Multiplicando por el área neta de muro (descontando vanos, ¡SIN descontar castillos porque los castillos van DENTRO del mismo block!) y por (1 + %Desp) resulta Blocks = ⌈ A_neta · 12.5 · (1 + %Desp) ⌉.\nCuantificación de grout: cada celda continua de altura H tiene volumen prismático V_1celda = a_celda · b_celda · H. Multiplicando por el número total de celdas coladas N_celdas (más 10–15% de desperdicio por derrame y penetración en juntas) resulta V_grout = N_celdas · (a_celda · b_celda · H) · (1 + %Desp_grout).\nRequisitos estructurales NTC-Mampostería para mampostería reforzada interiormente:\n• Separación máxima de acero vertical (castillos ahogados): S_v ≤ mín(6·t, 80 cm) para muros estructurales en zona sísmica (en muros no estructurales o bardas suele usarse 80–120 cm; en extremos de muros y bordes de aberturas siempre van celdas reforzadas!).\n• Separación máxima de acero horizontal: S_h ≤ mín(6·t, 60 cm).\n• Limpieza obligatoria del fondo de cada celda (ventanas de registro en la primera hilada) para retirar rebabas de mortero caídas antes de colar el grout; si queda mortero suelto en el fondo se crea una junta débil fatal en la base del muro!\nCuándo falla el modelo: si se cuela concreto normal de grava gruesa (3/4\") en vez de grout fluido (se atora en la varilla dejando celdas huecas!), si se vibra en exceso reventando las paredes delgadas del block, o si no se alinea perfectamente la verticalidad de los huecos hilada tras hilada.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Diferencia clave al cuantificar frente a mampostería confinada: en mampostería CONFINADA los castillos ocupan espacio de muro y se descuentan del área de tabique; en albañilería REFORZADA CON CASTILLOS AHOGADOS el block cubre el 100% del área neta (¡NO se descuentan castillos!).\n• Altura máxima de colado continuo de grout por etapa: máximo 1.50 m (aprox. 7–8 hiladas) por vaciado con varillado/vibrado suave para evitar segregación y reventamiento de juntas frescas.\n• Dimensión mínima de celda para alojar refuerzo (NTC): área interior ≥ 50 cm² y dimensión mínima ≥ 5 cm (preferible ≥ 7–8 cm) para que el grout rodee completamente la varilla.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Calcula el área NETA del muro descontando únicamente puertas y ventanas (y dalas de remate si fueran de concreto cimbrado), sin descontar castillos ahogados.\n2) Verifica las medidas del block (el estándar 15×20×40 o 12×20×40 con junta de 1 cm rinde exactamente 12.5 blocks/m²) y multiplica por (1 + %Desp, típico 5%).\n3) Cuenta cuidadosamente el número de celdas coladas N_celdas: ubica celdas en extremos, intersecciones, bordes de vanos y celdas intermedias cada S_v (ej. en un muro de largo L con castillos cada s: N_pos = ⌊L/s⌋ + 1, multiplicado por 1 o 2 celdas según pida el plano).\n4) Convierte a_celda y b_celda de cm a METROS y calcula V_grout = N_celdas · a_celda · b_celda · H · (1 + %Desp_grout).\n5) Si piden cuantificar acero vertical y escalerilla horizontal, suma longitud de varillas verticales (con anclaje en cimentación + traslapes) y metros lineales de escalerilla (N_hiladas_ref × L_neto).",
        "formulas": [
          {
            "nombre": "Cuantificación de block hueco estándar (20×40 cm) y volumen de grout en castillos ahogados",
            "expresion": "Blocks = ⌈ A_neta · 12.5 · (1 + %Desp) ⌉   |   V_grout = N_celdas · (a_celda · b_celda · H) · (1 + %Desp_grout)",
            "variables": "A_neta: área de muro descontando vanos [m²]; 12.5: blocks/m² para pieza de 19×39 cm + junta de 1 cm; %Desp: desperdicio de block [~0.05]; N_celdas: total de huecos verticales colados; a_celda, b_celda: ancho y largo interior de cada celda [m]; H: altura colada [m]; %Desp_grout: desperdicio de grout [~0.10–0.15].",
            "equivalenciaIngles": "Block CMU estándar EUA = 8\"×8\"×16\" ⇒ 1.125 blocks/ft² (12.11/m²); grout especificado bajo ASTM C476 (revenimiento 8\"–11\")."
          },
          {
            "nombre": "Separaciones máximas normativas de refuerzo interior (NTC-Mampostería)",
            "expresion": "Refuerzo vertical: S_v ≤ mín(6 · t, 0.80 m)   |   Refuerzo horizontal: S_h ≤ mín(6 · t, 0.60 m)\nCuantía mínima total (vertical + horizontal): p_v + p_h ≥ 0.002  (con p_v ≥ 0.0007 y p_h ≥ 0.0007)",
            "variables": "S_v, S_h: separaciones máximas centro a centro del acero vertical y horizontal [m]; t: espesor del muro [m]; p_v, p_h: cuantías de acero vertical y horizontal respecto al área bruta del muro [adim.].",
            "equivalenciaIngles": "TMS 402 / ACI 530 fija criterios análogos para mampostería reforzada en zonas sísmicas (S_max ≤ 32\"–48\")."
          }
        ],
        "trampaExamen": "• Descontar el ancho de los castillos del área de muro al cuantificar blocks: en castillos ahogados el concreto va DENTRO del block, así que NO se resta área de muro!\n• Meter a_celda y b_celda en centímetros (ej. 9 × 13) con H en metros sin dividir entre 10,000 (da 10,000 veces más concreto!).\n• Especificar grava de 3/4\" (19 mm) o revenimiento de 10 cm para colar castillos ahogados: el concreto se atasca en los huecos dejando vacíos invisibles que arruinan la capacidad sísmica (debe ser grout fluido revenimiento 20–25 cm con gravilla ≤ 10 mm!).\n• Olvidar dejar \"ventanas de limpieza\" en la primera hilada de las celdas reforzadas para sacar el mortero caído antes de vaciar el grout.\n• No sumar el desperdicio (5% blocks, 10–15% grout) o contar mal el número de castillos en los extremos de un muro (siempre lleva uno al inicio y uno al final: +1!).",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI se ensayan bloques huecos de concreto a compresión sobre área bruta y neta (NMX-C-404), prismas rellenos de grout (ASTM C1314) y especímenes de grout moldeados en cajas absorbentes (ASTM C1019) para confirmar que el grout no pierda resistencia al perder agua contra las paredes secas del block. Es el sistema constructivo más extendido en desarrollos habitacionales, naves comerciales y bardas perimetrales de Jalisco bajo NTC-Mampostería CDMX y manuales del IMCYC. Bibliografía: NTC-Mampostería CDMX, Manual de Mampostería Reforzada (IMCYC), Procedimientos Generales de Construcción."
      },
      "ejemploResuelto": {
        "titulo": "Block y grout en muro aparente de 5.0 m",
        "enunciado": "Un muro de block hueco (12.5 pzas/m²) mide 5.0 m × 2.60 m (5% desperdicio) y lleva 7 celdas coladas de 0.10 × 0.12 m. Calcula blocks y litros de grout.",
        "datos": [
          "A = 5.0 × 2.60 = 13.0 m²",
          "12.5 pzas/m², 5% desp.",
          "7 celdas de 0.10 × 0.12 × 2.60 m"
        ],
        "pasos": [
          "Blocks: 13.0 × 12.5 × 1.05 = 170.6 → 171 blocks.",
          "Volumen por celda: 0.10 × 0.12 × 2.60 = 0.0312 m³ = 31.2 L.",
          "Volumen de 7 celdas: 7 × 31.2 = 218.4 L (0.218 m³ de grout)."
        ],
        "resultadoFinal": "171 blocks   |   218.4 L de grout"
      },
      "ejercicios": [
        {
          "id": "con-t8-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Cuantificación de block hueco estructural",
          "enunciado": "Muro de block hueco (12.5 pzas/m²) de 8.0 m × 3.0 m sin vanos, con 6% de desperdicio.",
          "datos": [
            "L = 8.0 m, H = 3.0 m",
            "12.5 pzas/m², 6% desperdicio"
          ],
          "pregunta": "Calcula el total de blocks a comprar (piezas).",
          "unidad": "piezas",
          "respuestaCorrecta": 318,
          "toleranciaPorcentaje": 1.5,
          "toleranciaAbsoluta": 2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Área",
              "texto": "8.0 × 3.0 = 24.0 m²."
            },
            {
              "nivel": 2,
              "titulo": "Netas",
              "texto": "24.0 × 12.5 = 300 blocks."
            },
            {
              "nivel": 3,
              "titulo": "Desperdicio",
              "texto": "300 × 1.06."
            }
          ],
          "solucion": [
            "24.0 × 12.5 × 1.06 = 318 piezas."
          ]
        },
        {
          "id": "con-t8-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Volumen de concreto fluido (grout) en castillos ahogados",
          "enunciado": "En un muro de 8.0 m × 3.0 m se cuelan 11 celdas verticales (cada 80 cm incluyendo extremos) de sección útil 10 cm × 12 cm.",
          "datos": [
            "11 celdas verticales",
            "Sección útil = 0.10 × 0.12 m",
            "Altura H = 3.0 m"
          ],
          "pregunta": "Calcula el volumen neto de grout necesario en litros (L).",
          "unidad": "L",
          "respuestaCorrecta": 396,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 4,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "1 celda",
              "texto": "0.10 × 0.12 × 3.0 = 0.036 m³ = 36 L."
            },
            {
              "nivel": 2,
              "titulo": "11 celdas",
              "texto": "11 × 36 L."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "396 L."
            }
          ],
          "solucion": [
            "V = 11 × (0.10 × 0.12 × 3.0) × 1,000 = 396.0 L."
          ]
        },
        {
          "id": "con-t8-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Control de colado en mampostería reforzada interiormente",
          "enunciado": "Supervisas un muro de block hueco reforzado interiormente listo para colar sus celdas verticales.",
          "datos": [
            "Celdas angostas de ~10×12 cm",
            "Varillas verticales continuas"
          ],
          "pregunta": "¿Qué medidas garantizan un colado monolítico sin oquedades?",
          "opciones": [
            {
              "id": "a",
              "texto": "Usar concreto seco con grava de 1\" y no revisar el fondo."
            },
            {
              "id": "b",
              "texto": "Abrir ventanas de registro en la primera hilada para limpiar rebabas de mortero, verificar la varilla centrada y colar con grout fluido (revenimiento 20–25 cm, gravilla ≤ 3/8\") picado o vibrado."
            },
            {
              "id": "c",
              "texto": "Omitir el refuerzo horizontal en juntas."
            },
            {
              "id": "d",
              "texto": "Llenar las celdas con arena seca."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Rebabas",
              "texto": "El mortero que cae al pegar blocks bloquea la base de la celda si no se limpia."
            },
            {
              "nivel": 2,
              "titulo": "Fluidez",
              "texto": "El grout debe fluir libremente alrededor de la varilla sin atorarse."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "Ventanas de limpieza, varillas limpias/centradas y grout fluido con agregado fino garantizan continuidad estructural. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t8-q1",
          "pregunta": "¿Qué función cumple la escalerilla o refuerzo horizontal colocado cada 2–3 hiladas en muros de block?",
          "opciones": [
            "Controlar agrietamiento por contracción y aumentar la resistencia al cortante sísmico.",
            "Decorar la junta.",
            "Reemplazar la cimentación.",
            "Bajar la altura del muro."
          ],
          "correcta": 0,
          "explicacion": "El acero horizontal cose grietas diagonales por sismo y contracción."
        },
        {
          "id": "con-t8-q2",
          "pregunta": "El rendimiento estándar por m² de block hueco de 15×20×40 cm (con junta de 1 cm) es:",
          "opciones": [
            "55 pzas/m²",
            "12.5 pzas/m²",
            "25 pzas/m²",
            "6 pzas/m²"
          ],
          "correcta": 1,
          "explicacion": "1 / (0.40 × 0.20) = 12.5 piezas/m²."
        },
        {
          "id": "con-t8-q3",
          "pregunta": "¿Qué tamaño máximo de agregado grueso debe usarse en el concreto fluido (grout) para celdas de block?",
          "opciones": [
            "1 ½\"",
            "3/4\"",
            "3/8\" (10 mm) o mortero fluido según ancho de celda.",
            "Piedra bola de 3\"."
          ],
          "correcta": 2,
          "explicacion": "Agregados mayores se atoran en la varilla dejando huecos peligrosos."
        }
      ]
    },
    {
      "id": "con-t9",
      "numero": 9,
      "titulo": "Acabados y pisos (aplanados, firmes y recubrimientos)",
      "resumen": "Zarpeo y afine en muros, maestras de plomo, firmes nivelados, pendientes hacia coladera y cuantificación de piso cerámico.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Capas de piso terminado y aplanado en muro\"><rect x=\"30\" y=\"106\" width=\"320\" height=\"24\" fill=\"rgba(245,158,11,0.2)\" stroke=\"#f59e0b\" stroke-width=\"1.4\"/><rect x=\"30\" y=\"76\" width=\"320\" height=\"30\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><rect x=\"30\" y=\"64\" width=\"320\" height=\"12\" fill=\"rgba(16,185,129,0.28)\" stroke=\"#10b981\" stroke-width=\"1.4\"/><rect x=\"30\" y=\"46\" width=\"104\" height=\"18\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"138\" y=\"46\" width=\"104\" height=\"18\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"246\" y=\"46\" width=\"104\" height=\"18\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><text x=\"40\" y=\"34\" fill=\"#7dd3fc\" font-size=\"10.5\" font-family=\"monospace\">Loseta / Porcelanato + boquilla</text><text x=\"120\" y=\"74\" fill=\"#a7f3d0\" font-size=\"9.5\" font-family=\"monospace\">Adhesivo (doble encolado)</text><text x=\"132\" y=\"95\" fill=\"#e2e8f0\" font-size=\"10\" font-family=\"monospace\">Firme de concreto (8–10 cm)</text><text x=\"120\" y=\"122\" fill=\"#fde68a\" font-size=\"10\" font-family=\"monospace\">Terreno compactado + polietileno</text></svg>",
      "pieDiagrama": "Capas de un piso de edificación: subrasante compactada, firme nivelado, adhesivo y loseta cerámica.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLos acabados y pisos (firmes de concreto, aplanados/repellados de mortero, pastas, losetas cerámicas y porcelanatos) son la capa visible que protege los elementos estructurales de la intemperie, da nivelación, confort térmico/acústico e higiene, y representa entre el 30% y el 45% del presupuesto total de una edificación. Aunque no cargan la estructura principal, una mala cuantificación o una ejecución deficiente (morteros muy ricos que se agrietan, firmes sin compactar que se hunden o losetas mal niveladas que se despegan) genera sobrecostos graves y reclamaciones de garantía.\n• Firme de concreto: losa delgada no estructural colada sobre terreno compactado (espesor típico 8–10 cm, f'c = 150 kg/cm², reforzada con malla electrosoldada 6-6/10-10 contra agrietamiento por temperatura) que sirve de base rígida para recibir pisos.\n• Aplanado (repellado / zarpeo + afine): revestimiento de mortero cemento-arena (proporción típica 1:4 o 1:5; o cemento-cal-arena 1:1:6 para mayor plasticidad y menos fisuración) aplicado a plomo y regla sobre muros y plafones con espesor promedio e_prom = 1.5 a 2.5 cm.\n• A_aplanar: superficie neta de muro o plafón a revestir (en muros interiores con aplanado por AMBAS caras se multiplica por 2; se descuentan vanos grandes y se suman boquillas/derrames de puertas y ventanas!) [m²].\n• V_mortero = A_aplanar · e_prom · (1 + %Desp): volumen total de mortero necesario [m³] (desperdicio típico de aplanado manual: 15–20% por rebote y desplomes del muro).\n• m²_por_caja: rendimiento exacto de cobertura que trae impresa cada caja comercial de piso cerámico o porcelanato (típico 1.44, 1.50, 1.62 o 2.00 m²/caja; ¡siempre se compran cajas completas!).\n• Adhesivo (pegazulejo) y boquilla: consumo promedio de adhesivo en polvo (sacos de 20 kg) ≈ 4–6 kg/m² (rinde ~3.5–4.5 m² por saco con llana dentada según formato de pieza); porcentaje de desperdicio en pisos: 5–8% en colocación ortogonal (a hueso/cuadrícula) y 10–15% en colocación diagonal (45°)!\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nCuantificación de aplanados: el volumen geométrico del revestimiento es un prisma delgado A_aplanar × e_prom. En obra real, los muros de tabique presentan desplomes e irregularidades de ±0.5 a 1.0 cm, por lo que el espesor real promedio suele ser 2.0 cm (0.02 m) aunque en plano se especifique 1.5 cm; además el rebote al lanzar la mezcla exige un factor de desperdicio (15–20%). Con mortero cemento-arena 1:4, cada m³ de mortero consume aproximadamente 360–400 kg de cemento (~7.5–8 bultos de 50 kg) y ~1.10 m³ de arena cernida.\nCuantificación de pisos cerámicos: el área neta de piso A_piso (descontando huellas de muros pero incluyendo clósets/recovecos y zoclos si salen de la misma pieza!) se incrementa por desperdicio de cortes perimetrales (%Desp) y se divide entre el rendimiento de la caja: Cajas = ⌈ [A_piso · (1 + %Desp)] / m²_por_caja ⌉.\nHipótesis y límites:\n• Un aplanado con espesor > 2.5–3.0 cm aplicado en una sola capa se cuelga y se agrieta por peso propio y contracción: debe aplicarse en dos capas (zarpeo + afinado) o con malla de gallinero en zonas gruesas.\n• En pisos de gran formato (60×60 cm o 60×120 cm) es obligatorio el doble encolado (adhesivo en el firme Y en el reverso de la pieza) y uso de adhesivo polimérico modificado para evitar desprendimiento por huecos de aire.\nCuándo falla el modelo: si se coloca piso cerámico sobre un firme recién colado sin esperar al menos 14–28 días de secado/contracción, si se omiten juntas perimetrales de dilatación contra los muros (las losetas se \"levantan en carpa\" por dilatación térmica!), o si se usa arena con arcilla/limo en aplanados (fisuración severa).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla de vanos y boquillas en estimaciones de obra: en presupuestos tradicionales mexicanos, vanos pequeños (< 1 m²) a veces se cobran \"a cinta corrida\" para compensar el trabajo artesanal de formar las aristas/boquillas; en cuantificación exacta de materiales SIEMPRE descuenta los vanos y suma el desarrollo real de las boquillas!\n• En compras de pisos cerámicos, pide siempre 1 o 2 cajas extra del MISMO LOTE Y TONO para futuras reparaciones (lotes posteriores cambian ligeramente de color y calibre).\n• Pendiente mínima de pisos en zonas húmedas (baños, patios, azoteas hacia coladeras): 1.5% a 2.0% (1.5–2 cm de desnivel por cada metro).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) En aplanados: verifica si el muro se aplana por UNA cara (fachada/colindancia) o por AMBAS caras (×2), descuenta vanos de puertas y ventanas y convierte el espesor promedio e_prom a METROS (ej. 2 cm = 0.02 m!).\n2) Calcula V_mortero = A_aplanar · e_prom · (1 + %Desp) y, si piden insumos, multiplica por la dosificación por m³ de mortero (cemento en bultos de 50 kg redondeados arriba y arena en m³).\n3) En firmes de concreto: calcula V_firme = A_firme · e_firme · (1 + %Desp) y verifica área de malla electrosoldada (considerando 10–15% de traslapes entre rollos/hojas).\n4) En pisos cerámicos: calcula A_piso (y suma el equivalente en m² del zoclo si se corta de la misma loseta: L_perímetro × altura_zoclo), aplica %Desp (5–10% recto, 12–15% diagonal), divide entre m²_por_caja y redondea con techo ⌈ ⌉ al número entero de cajas.\n5) Calcula también los sacos de adhesivo (⌈ A_piso / rend_saco ⌉) y boquilla si el ejercicio lo solicita.",
        "formulas": [
          {
            "nombre": "Cuantificación de mortero en aplanados y concreto en firmes",
            "expresion": "V_mortero = A_aplanar · e_prom · (1 + %Desp)   |   V_firme = A_piso · e_firme · (1 + %Desp)\nMortero 1:4 aprox.: ~7.5–8 bultos cemento (50 kg) + 1.10 m³ arena por m³ de mortero",
            "variables": "V_mortero: volumen total de mortero para aplanado [m³]; A_aplanar: superficie neta de muros/plafones [m²]; e_prom: espesor promedio [m, típico 0.015–0.025 m]; V_firme: volumen de concreto para firme [m³]; e_firme: espesor de firme [m, típico 0.08–0.10 m]; %Desp: desperdicio [0.15–0.20 en aplanados, 0.05–0.08 en firmes].",
            "equivalenciaIngles": "1 m² = 10.764 ft²; espesor de aplanado 2 cm ≈ 3/4 in; firme 10 cm ≈ 4 in; 1 m³ = 1.308 yd³."
          },
          {
            "nombre": "Cuantificación de pisos cerámicos (cajas completas), zoclo y adhesivo",
            "expresion": "Cajas = ⌈ [ A_piso · (1 + %Desp) ] / m²_por_caja ⌉   |   Sacos_adhesivo = ⌈ A_piso / Rend_saco ⌉",
            "variables": "A_piso: área neta de piso a cubrir (más área de zoclo si aplica) [m²]; %Desp: 0.05–0.10 (colocación recta) o 0.12–0.15 (diagonal); m²_por_caja: cobertura por caja [m²/caja]; Rend_saco: rendimiento de 1 saco de 20 kg de adhesivo [~3.5–4.5 m²/saco].",
            "equivalenciaIngles": "En EUA las cajas se venden en sq ft (ft²/box, típico 15–16 ft²/caja ≈ 1.40–1.50 m²)."
          }
        ],
        "trampaExamen": "• Meter el espesor de aplanado en centímetros (ej. 2 cm) en lugar de metros (0.02 m): multiplica el volumen de mortero y el presupuesto por 100!\n• Olvidar multiplicar por 2 cuando un muro interior se aplana por AMBAS caras, o olvidar descontar vanos grandes.\n• Reportar cajas de piso con decimales (ej. 24.3 cajas): las tiendas venden únicamente CAJAS ENTERAS, por lo que SIEMPRE se redondea al entero superior (25 cajas).\n• Usar solo 5% de desperdicio cuando el piso se instala en diagonal a 45° (en diagonal los recortes perimetrales suben el desperdicio a 12–15%).\n• Olvidar la junta perimetral de dilatación (5–8 mm oculta bajo el zoclo) y juntas de movimiento cada 4–5 m en pisos grandes, provocando levantamiento de losetas.",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI se evalúa la resistencia a compresión en cubos de mortero de 5×5×5 cm (NMX-C-061), la granulometría de arena para aplanados y la resistencia al desgaste/absorción de losetas cerámicas (NMX-C-422). En obra civil mexicana, el control de plomos con maestras, curado húmedo de aplanados durante 3 días, verificación de compactación de base antes del firme y nivelación con crucetas/niveladores define la calidad final entregada al cliente. Bibliografía: IMCYC (Manual de Morteros y Acabados), Suárez Salazar (Costo y Tiempo en Edificación), Catálogos de Precios Unitarios (Neodata / Opus / CMIC)."
      },
      "ejemploResuelto": {
        "titulo": "Mortero para aplanado de una fachada",
        "enunciado": "Se aplana una fachada de 50 m² netos con espesor promedio e = 2.0 cm y 15% de desperdicio. Calcula el volumen de mortero en m³.",
        "datos": [
          "A = 50 m², e = 0.02 m",
          "Desperdicio = 15% (1.15)"
        ],
        "pasos": [
          "Volumen neto: 50 × 0.02 = 1.00 m³.",
          "Con 15% de desperdicio: 1.00 × 1.15 = 1.15 m³ de mortero."
        ],
        "resultadoFinal": "V_mortero = 1.15 m³"
      },
      "ejercicios": [
        {
          "id": "con-t9-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Volumen de mortero para aplanado en ambas caras",
          "enunciado": "Muro de 10.0 m × 3.0 m (sin vanos) que se aplana por AMBAS caras con espesor promedio e = 2.0 cm y 15% de desperdicio.",
          "datos": [
            "2 caras de 10.0 × 3.0 m",
            "e = 2.0 cm = 0.02 m",
            "Desperdicio = 15%"
          ],
          "pregunta": "Calcula el volumen total de mortero en m³.",
          "unidad": "m³",
          "respuestaCorrecta": 1.38,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.03,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Área total",
              "texto": "2 × 10 × 3 = 60.0 m²."
            },
            {
              "nivel": 2,
              "titulo": "Neto",
              "texto": "60 × 0.02 = 1.20 m³."
            },
            {
              "nivel": 3,
              "titulo": "Desperdicio",
              "texto": "1.20 × 1.15."
            }
          ],
          "solucion": [
            "A = 60 m² → V = 60 × 0.02 × 1.15 = 1.38 m³."
          ]
        },
        {
          "id": "con-t9-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Cajas de porcelanato 60×60 cm para una estancia",
          "enunciado": "Estancia de 7.20 m × 5.00 m con porcelanato en cajas de 1.44 m²/caja, considerando 10% de desperdicio por cortes y zoclo.",
          "datos": [
            "7.20 × 5.00 m = 36.0 m²",
            "1.44 m²/caja",
            "10% desperdicio"
          ],
          "pregunta": "Calcula el número de cajas a comprar (exacto o redondeado arriba).",
          "unidad": "cajas",
          "respuestaCorrecta": 28,
          "toleranciaPorcentaje": 2.5,
          "toleranciaAbsoluta": 0.6,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Área con desp.",
              "texto": "36.0 × 1.10 = 39.60 m²."
            },
            {
              "nivel": 2,
              "titulo": "División",
              "texto": "39.60 / 1.44 = 27.5 cajas."
            },
            {
              "nivel": 3,
              "titulo": "Compra",
              "texto": "Se piden 28 cajas del mismo lote/tono."
            }
          ],
          "solucion": [
            "(36.0 × 1.10) / 1.44 = 27.5 → 28 cajas."
          ]
        },
        {
          "id": "con-t9-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Prevención de levantamiento (\"tronado\") de pisos cerámicos",
          "enunciado": "Un piso porcelanato de gran formato (60×60 cm) colocado a hueso (sin junta) sobre una terraza soleada se levanta en forma de carpa meses después.",
          "datos": [
            "Dilatación térmica en terraza",
            "Gran formato 60×60 cm"
          ],
          "pregunta": "¿Qué prácticas evitan el levantamiento y desprendimiento del porcelanato?",
          "opciones": [
            {
              "id": "a",
              "texto": "Pegarlo solo con 4 \"tortas\" de cemento en las esquinas sin junta."
            },
            {
              "id": "b",
              "texto": "Usar adhesivo flexible para porcelanato con llana dentada (doble encolado), respetar juntas entre piezas (≥ 2–3 mm) y dejar juntas perimetrales de dilatación."
            },
            {
              "id": "c",
              "texto": "Colocarlo sobre tierra suelta."
            },
            {
              "id": "d",
              "texto": "Quitar el firme de concreto."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Dilatación",
              "texto": "Sin juntas ni holgura perimetral, el piso choca contra los muros y se levanta."
            },
            {
              "nivel": 2,
              "titulo": "Adherencia",
              "texto": "El porcelanato tiene absorción casi nula (< 0.5%): exige adhesivo especializado y doble encolado."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "Adhesivo adecuado con doble encolado, boquillas y juntas de movimiento absorben dilataciones y aseguran adherencia. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t9-q1",
          "pregunta": "¿Para qué se colocan \"maestras\" de mortero antes de aplanar un muro?",
          "opciones": [
            "Para definir el plano vertical a plomo y el espesor uniforme donde correrá la regla.",
            "Para pintar el muro.",
            "Para ahorrar arena.",
            "Para sostener el techo."
          ],
          "correcta": 0,
          "explicacion": "Las maestras garantizan verticalidad y espesor constante."
        },
        {
          "id": "con-t9-q2",
          "pregunta": "¿Qué pendiente mínima se recomienda en pisos de regaderas y patios exteriores hacia las coladeras?",
          "opciones": [
            "0%",
            "1% a 2%",
            "15%",
            "30%"
          ],
          "correcta": 1,
          "explicacion": "1–2% asegura escurrimiento sin encharcamientos ni incomodidad al caminar."
        },
        {
          "id": "con-t9-q3",
          "pregunta": "¿Qué desperdicio suele ser MAYOR al colocar piso cerámico?",
          "opciones": [
            "Colocación en diagonal (45°).",
            "Colocación ortogonal (a escuadra).",
            "Ambos dan 0%.",
            "Depende del color."
          ],
          "correcta": 0,
          "explicacion": "Los cortes triangulares en todos los bordes elevan el desperdicio a 12–15%."
        }
      ]
    },
    {
      "id": "con-t10",
      "numero": 10,
      "titulo": "Rendimientos y destajos (programación y mano de obra)",
      "resumen": "Rendimientos por cuadrilla, cálculo de duración de partidas, salario real (FASAR) y control de destajos.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Gráfica de avance de obra y rendimientos de cuadrillas\"><line x1=\"48\" y1=\"122\" x2=\"348\" y2=\"122\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"48\" y1=\"22\" x2=\"48\" y2=\"122\" stroke=\"#64748b\" stroke-width=\"1.8\"/><rect x=\"64\" y=\"34\" width=\"90\" height=\"18\" rx=\"4\" fill=\"#38bdf8\"/><rect x=\"134\" y=\"60\" width=\"118\" height=\"18\" rx=\"4\" fill=\"#f59e0b\"/><rect x=\"230\" y=\"86\" width=\"96\" height=\"18\" rx=\"4\" fill=\"#10b981\"/><text x=\"70\" y=\"47\" fill=\"#082f49\" font-size=\"10\" font-family=\"monospace\" font-weight=\"700\">Cimentación</text><text x=\"142\" y=\"73\" fill=\"#0f172a\" font-size=\"10\" font-family=\"monospace\" font-weight=\"700\">Muros (m²/jor)</text><text x=\"238\" y=\"99\" fill=\"#022c22\" font-size=\"10\" font-family=\"monospace\" font-weight=\"700\">Acabados</text><text x=\"64\" y=\"142\" fill=\"#bae6fd\" font-size=\"10.5\" font-family=\"monospace\">Duración = Cantidad / (N_cuadrillas · Rendimiento)</text></svg>",
      "pieDiagrama": "Relación entre volumen de obra, rendimiento por cuadrilla, número de frentes y duración en programa de obra.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nTerminar una obra a tiempo y dentro del presupuesto depende de dominar los RENDIMIENTOS DE MANO DE OBRA, los costos unitarios de cuadrillas y los DESTAJOS. Un rendimiento indica cuánta cantidad de obra (m², m³, kg, ml) ejecuta una cuadrilla típica en una jornada laboral estándar de 8 horas (1 jornal). A partir del rendimiento se calculan tanto la duración real de cada actividad en el programa de obra (ruta crítica / Gantt) como el costo directo de mano de obra por unidad de concepto y el pago semanal justo a los trabajadores por obra ejecutada (destajo).\n• Rend (R): rendimiento de producción de una cuadrilla en 1 jornada de 8 horas [m²/jor, m³/jor, kg/jor o ml/jor] (ejemplos orientativos en México: excavación a mano en terreno tipo II ≈ 3.0–4.0 m³/jor por peón; muro de tabique rojo 14 cm ≈ 8–10 m²/jor por 1 oficial albañil + 1 peón; aplanado fino ≈ 12–15 m²/jor por oficial + peón; habilitado y armado de acero ≈ 180–250 kg/jor por fierrero + ayudante).\n• Cuadrilla: equipo estándar de trabajo (ej. Cuadrilla 1: 1 Oficial Albañil + 1 Peón + fracción de Cabo de oficios, típico 0.10 Cabo).\n• Salario Real (SR) = Salario Base (SB) × FASAR: costo diario REAL que paga la empresa por cada trabajador, incluyendo prestaciones de ley (IMSS, INFONAVIT, aguinaldo, prima vacacional, días festivos/domingos no laborados; en México el Factor de Salario Real FASAR oscila típicamente entre 1.65 y 1.85!).\n• Costo_cuadrilla: suma de los salarios reales diarios de todos los integrantes de la cuadrilla (más herramienta menor, típico 3% de MO, y equipo de seguridad, típico 2%) [$/jor].\n• Duración = Volumen / (N_cuadrillas · Rend): días hábiles necesarios para concluir el concepto [días].\n• Costo_MO_unit = Costo_cuadrilla / Rend: costo directo de mano de obra por cada unidad de trabajo (ej. $/m², $/m³, $/kg).\n• Destajo: modalidad de pago por unidad de obra realmente ejecutada y recibida a satisfacción (Destajo = Vol_ejecutado × Tarifa_destajo), en vez de pago fijo por día trabajado.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nAnálisis de Precios Unitarios (Suárez Salazar / Ley de Obras Públicas y Servicios Relacionados con las Mismas, LOPSRM):\n• El costo directo de un concepto es CD = Materiales + Mano de Obra + Maquinaria/Equipo.\n• La cantidad de jornales de cuadrilla requeridos por cada unidad de obra es el recíproco del rendimiento: Cantidad_MO = 1 / Rend [jor/unidad]. Multiplicando por el costo diario de la cuadrilla se obtiene Costo_MO_unit = Costo_cuadrilla × (1 / Rend) = Costo_cuadrilla / Rend.\n• Programación (tiempo de ejecución): si 1 cuadrilla produce Rend unidades por día, N cuadrillas trabajando simultáneamente producen N·Rend unidades por día ⇒ Duración [días] = Volumen_total / (N_cuadrillas · Rend). Inversamente, para cumplir una fecha límite fija D_max, el número mínimo de cuadrillas es N_req = ⌈ Volumen / (D_max · Rend) ⌉.\nHipótesis y límites:\n• El rendimiento lineal (N cuadrillas = N × producción) solo se cumple mientras exista suficiente FRENTE DE TRABAJO libre; meter demasiadas cuadrillas en un espacio reducido provoca hacinamiento y desploma el rendimiento real!\n• Los rendimientos disminuyen notablemente con la altura del edificio (acarreos verticales), climas extremos (lluvias o calor intenso), geometrías muy recortadas (muchas boquillas/esquinas) o falta de abastecimiento oportuno de materiales al pie del tajo.\nCuándo falla el modelo: presupuestar con Salario Base (nominal) sin aplicar FASAR genera pérdidas directas de 65–85% en la partida de mano de obra y problemas legales con el IMSS/LFT; pagar destajos sin verificar calidad (plomos, niveles, recubrimientos) incentiva la prisa y el retrabajo.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla de días calendario vs. días hábiles: una semana laboral mexicana estándar en obra tiene 5.5 días efectivos (lunes a viernes 8 h + sábado medio día) o 6 días según contrato; ¡verifica si el programa pide días laborables o semanas calendario!\n• El número de cuadrillas N_req para cumplir un plazo SIEMPRE se redondea al entero SUPERIOR (⌈ ⌉), y la duración de obra suele expresarse en jornadas completas o medias jornadas.\n• En estimaciones de destajo semanal, el residente de obra mide físicamente en campo (generadores de obra) lo realmente terminado y aprobado, y suele retener un fondo de garantía o descontar vicios ocultos hasta entrega limpia.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica las unidades exactas del volumen de obra (m², m³, kg, ml) y confirma que coincidan exactamente con las del rendimiento Rend (m²/jor, etc.).\n2) Determina primero el costo diario de la cuadrilla completa (sumando oficial + ayudante/peón + mando intermedio si aplica, verificando si los salarios dados ya incluyen FASAR o si debes multiplicarlos por FASAR).\n3) Calcula Costo_MO_unit = Costo_cuadrilla / Rend [$/unidad] y Costo_MO_total = Volumen × Costo_MO_unit.\n4) Para programación: calcula Duración = Volumen / (N_cuadrillas · Rend) [días] o despeja N_cuadrillas = ⌈ Volumen / (Duración_objetivo · Rend) ⌉ (comprobando si hay límite de frente de trabajo).\n5) Para nómina a destajo: multiplica el volumen medido y aprobado en generadores por la tarifa pactada por unidad, y compáralo contra el salario mínimo garantizado por ley (LFT).",
        "formulas": [
          {
            "nombre": "Duración de actividades, número de cuadrillas y costo unitario de mano de obra",
            "expresion": "Duración [días] = Volumen / (N_cuadrillas · Rend)   |   N_cuadrillas = ⌈ Volumen / (Duración_meta · Rend) ⌉\nCosto_MO_unit = Costo_cuadrilla / Rend   |   Costo_MO_tot = Volumen · Costo_MO_unit",
            "variables": "Volumen: cantidad total del concepto [m², m³, kg, ml]; N_cuadrillas: número de cuadrillas simultáneas [entero ≥ 1]; Rend: rendimiento diario de una cuadrilla [unid./jor]; Costo_cuadrilla: salario real diario de la cuadrilla [$/jor]; Costo_MO_unit: costo de mano de obra por unidad [$/unid.].",
            "equivalenciaIngles": "En EUA se expresa frecuentemente en man-hours/unit (horas-hombre por unidad, RSMeans: ej. labor-hours/SF o CY): Duración = (Vol · MH/unid) / (N_trabajadores · 8 h)."
          },
          {
            "nombre": "Salario Real con FASAR y cálculo de pago a destajo",
            "expresion": "SR = SB · FASAR   (FASAR típico México ≈ 1.65–1.85)   |   Pago_Destajo = Vol_ejecutado · Tarifa_destajo",
            "variables": "SR: salario real diario integrado con cargas sociales [$/día]; SB: salario base nominal [$/día]; FASAR: factor de salario real conforme a LFT, IMSS e INFONAVIT [adim.]; Vol_ejecutado: obra medida en generadores; Tarifa_destajo: precio pactado por unidad ejecutada [$/unid.].",
            "equivalenciaIngles": "Análogo al Labor Burden Rate en EUA (típico 1.35–1.55 sobre el salario por hora) y Piecework Rate."
          }
        ],
        "trampaExamen": "• Multiplicar el Costo_cuadrilla por el rendimiento Rend en lugar de DIVIDIRLO entre Rend: a MAYOR rendimiento (trabajan más rápido), el costo unitario por m² debe ser MENOR (Costo_MO_unit = Costo_cuadrilla / Rend)!\n• Presupuestar con Salario Base sin aplicar FASAR (y sin incluir la mano de obra del ayudante/peón junto con el oficial): deja un hueco financiero enorme en la obra real.\n• Dividir entre el número de trabajadores individuales cuando el rendimiento dado ya corresponde a la CUADRILLA completa (oficial + peón).\n• Olvidar redondear hacia ARRIBA el número de cuadrillas necesarias para terminar antes de una fecha contractual límite.\n• Ignorar el límite físico de espacio (frente de trabajo): duplicar cuadrillas indefinidamente en un cuarto pequeño NO reduce la duración a la mitad.",
        "aplicacionLab": "Esta unidad enlaza Construcciones I con Costos, Presupuestos y Administración de Obras en el plan de estudios de Ingeniería Civil del CUCEI (análisis de Precios Unitarios en Opus / Neodata, catálogos de la CMIC, programación en MS Project / ruta crítica CPM). En obra pública y privada en México se rige por la Ley Federal del Trabajo (LFT), el Reglamento de la LOPSRM (cálculo obligatorio de FASAR y análisis de precios unitarios) y el control semanal en bitácora y generadores de obra. Bibliografía: Suárez Salazar (Costo y Tiempo en Edificación, Limusa), Manual de Costos CMIC, Varela Alonso (Ingeniería de Costos)."
      },
      "ejemploResuelto": {
        "titulo": "Costo unitario y duración de muro de tabique",
        "enunciado": "Se ejecutarán 120 m² de muro de tabique. Una cuadrilla (1 oficial + 1 ayudante) cuesta $1,350 MXN/jornada (salario real) y rinde 10 m²/jornada. Calcula el costo unitario de MO y la duración con 2 cuadrillas.",
        "datos": [
          "Volumen = 120 m²",
          "Rendimiento = 10 m²/jor",
          "Costo cuadrilla = $1,350 / jor",
          "N = 2 cuadrillas"
        ],
        "pasos": [
          "Costo unitario de mano de obra: $1,350 / 10 m² = $135.00 MXN/m².",
          "Costo total de mano de obra: 120 × $135 = $16,200 MXN.",
          "Duración con 2 cuadrillas: 120 / (2 × 10) = 6.0 días laborales."
        ],
        "resultadoFinal": "MO = $135/m² ($16,200 total)   |   Duración = 6.0 días"
      },
      "ejercicios": [
        {
          "id": "con-t10-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Duración de partida con múltiples cuadrillas",
          "enunciado": "Se deben levantar 240 m² de muro de block. Cada cuadrilla rinde 12 m²/día y se asignan 4 cuadrillas en paralelo.",
          "datos": [
            "Volumen = 240 m²",
            "Rendimiento = 12 m²/día por cuadrilla",
            "N = 4 cuadrillas"
          ],
          "pregunta": "Calcula cuántos días laborales tomará concluir los muros.",
          "unidad": "días",
          "respuestaCorrecta": 5,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Producción diaria",
              "texto": "4 cuadrillas × 12 m²/día = 48 m²/día."
            },
            {
              "nivel": 2,
              "titulo": "Duración",
              "texto": "240 / 48."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "5.0 días."
            }
          ],
          "solucion": [
            "Producción = 48 m²/día → Duración = 240 / 48 = 5.0 días."
          ]
        },
        {
          "id": "con-t10-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Liquidación de destajo semanal",
          "enunciado": "El destajo pactado para aplanado de muros es de 95 MXN/m². En la semana se midieron en generadores 148 m² ejecutados y aprobados.",
          "datos": [
            "Tarifa destajo = 95 MXN/m²",
            "Volumen verificado = 148 m²"
          ],
          "pregunta": "Calcula el importe bruto a pagar en pesos MXN.",
          "unidad": "MXN",
          "respuestaCorrecta": 14060,
          "toleranciaPorcentaje": 1,
          "toleranciaAbsoluta": 10,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Importe = Volumen × Tarifa."
            },
            {
              "nivel": 2,
              "titulo": "Cálculo",
              "texto": "148 × 95."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "14,060 MXN."
            }
          ],
          "solucion": [
            "148 m² × 95 MXN/m² = 14,060 MXN."
          ]
        },
        {
          "id": "con-t10-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Control técnico del destajo y el FASAR",
          "enunciado": "Un contratista decide pagar a destajo para acelerar la obra, pero omite revisar calidad antes de autorizar la lista de raya del sábado.",
          "datos": [
            "Destajo: pago por unidad ejecutada",
            "FASAR: obligaciones patronales reales"
          ],
          "pregunta": "¿Cuál es la regla profesional para administrar destajos en obra?",
          "opciones": [
            {
              "id": "a",
              "texto": "Pagar por adelantado el 100% antes de que trabajen."
            },
            {
              "id": "b",
              "texto": "Autorizar destajos únicamente sobre volumen medido en generadores y trabajos que cumplan plomo, nivel y calidad especificados."
            },
            {
              "id": "c",
              "texto": "El destajo exime al patrón de cumplir seguridad y prestaciones de ley."
            },
            {
              "id": "d",
              "texto": "Meter 20 cuadrillas en un cuarto de 12 m² para terminar en 1 hora."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Riesgo del destajo",
              "texto": "Al querer producir rápido, puede descuidarse la calidad si no se supervisa."
            },
            {
              "nivel": 2,
              "titulo": "Generadores",
              "texto": "Todo pago se respalda con croquis y medidas reales."
            },
            {
              "nivel": 3,
              "titulo": "Hacinamiento",
              "texto": "Saturar un frente pequeño desploma el rendimiento por estorbo."
            }
          ],
          "solucion": [
            "El destajo acelera productividad solo si se vincula a recepción de calidad y generadores medidos. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "con-t10-q1",
          "pregunta": "¿Qué contempla el Factor de Salario Real (FASAR) en análisis de precios unitarios en México?",
          "opciones": [
            "Solo el salario diario en efectivo.",
            "Prestaciones de ley (aguinaldo, vacaciones, primas), cuotas patronales IMSS/INFONAVIT y días no trabajados pagados.",
            "El precio del cemento.",
            "El IVA de los materiales."
          ],
          "correcta": 1,
          "explicacion": "El FASAR convierte el salario nominal en el costo real diario para la empresa."
        },
        {
          "id": "con-t10-q2",
          "pregunta": "¿Qué son los \"números generadores\" en obra?",
          "opciones": [
            "El respaldo aritmético y croquis detallado que cuantifica el volumen real ejecutado para cobrar estimaciones o pagar destajos.",
            "Los teléfonos de proveedores.",
            "El código postal del predio.",
            "Las claves de las varillas."
          ],
          "correcta": 0,
          "explicacion": "Documentan con trazabilidad cada m², m³ o kg ejecutado."
        },
        {
          "id": "con-t10-q3",
          "pregunta": "Si el rendimiento real de una cuadrilla cae por debajo del presupuestado pagando por jornada fija, el costo unitario de mano de obra:",
          "opciones": [
            "Disminuye.",
            "Aumenta (pérdida para la obra).",
            "No cambia.",
            "Se vuelve cero."
          ],
          "correcta": 1,
          "explicacion": "Costo unitario = Costo cuadrilla / Rendimiento: menor rendimiento sube el costo por unidad."
        }
      ]
    }
  ]
});
