/* CivilCUCEI Study — Mecánica de Sólidos I (Libro Virtual: 12 capítulos — Teoría CUCEI ampliada) */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  "id": "solidos",
  "codigo": "IC-201",
  "nombre": "Mecánica de Sólidos I",
  "nombreCorto": "Sólidos I",
  "semestre": "3.er – 4.º Semestre · CUCEI",
  "color": "#38bdf8",
  "icono": "beam",
  "descripcion": "Libro virtual completo: carga axial, torsión, diagramas V y M, flexión y cortante, Círculo de Mohr, pandeo, concentración de esfuerzos, efectos térmicos, flexión asimétrica, flujo cortante, energía y deflexiones.",
  "bibliografia": [
    "Beer, F. P., Johnston, E. R., DeWolf, J. T. & Mazurek, D. F. — Mecánica de Materiales (McGraw-Hill).",
    "Hibbeler, R. C. — Mecánica de Materiales (Pearson).",
    "Gere, J. M. & Goodno, B. J. — Mecánica de Materiales (Cengage Learning)."
  ],
  "temas": [
    {
      "id": "sol-t1",
      "numero": 1,
      "titulo": "Esfuerzo y deformación axial, ley de Hooke",
      "resumen": "Relación entre fuerza axial interna, área transversal, deformación unitaria y elasticidad lineal.",
      "svg": "<svg viewBox=\"0 0 380 150\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Barra sometida a tensión axial\"><rect x=\"30\" y=\"30\" width=\"16\" height=\"90\" fill=\"#334155\"/><path d=\"M30 35 L20 45 M30 50 L20 60 M30 65 L20 75 M30 80 L20 90 M30 95 L20 105 M30 110 L20 120\" stroke=\"#64748b\" stroke-width=\"2\"/><rect x=\"46\" y=\"56\" width=\"210\" height=\"38\" rx=\"3\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"256\" y=\"56\" width=\"32\" height=\"38\" rx=\"2\" fill=\"rgba(245,158,11,0.18)\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"5 3\"/><line x1=\"288\" y1=\"75\" x2=\"352\" y2=\"75\" stroke=\"#f59e0b\" stroke-width=\"3\"/><polygon points=\"358,75 346,68 346,82\" fill=\"#f59e0b\"/><text x=\"332\" y=\"62\" fill=\"#fbbf24\" font-size=\"13\" font-family=\"monospace\" font-weight=\"700\">P</text><line x1=\"46\" y1=\"118\" x2=\"256\" y2=\"118\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"46\" y1=\"112\" x2=\"46\" y2=\"124\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><line x1=\"256\" y1=\"112\" x2=\"256\" y2=\"124\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/><text x=\"145\" y=\"135\" fill=\"#cbd5e1\" font-size=\"12\" font-family=\"monospace\">L</text><line x1=\"256\" y1=\"118\" x2=\"288\" y2=\"118\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><line x1=\"288\" y1=\"112\" x2=\"288\" y2=\"124\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"267\" y=\"135\" fill=\"#fbbf24\" font-size=\"12\" font-family=\"monospace\">δ</text><text x=\"120\" y=\"79\" fill=\"#bae6fd\" font-size=\"12\" font-family=\"monospace\">A, E  →  σ = P/A</text></svg>",
      "pieDiagrama": "Alargamiento axial elástico δ = PL/(AE) bajo carga de tensión P.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nCuando una barra prismática (tirante, puntal, columna corta o cable) soporta una carga externa aplicada a lo largo de su eje centroidal, el material desarrolla una fuerza interna normal N (o P) que mantiene el equilibrio. Sin embargo, la resistencia no depende solo de la fuerza total, sino de cuánto se concentra sobre cada unidad de área transversal: eso es el esfuerzo normal promedio σ = P/A. Físicamente, σ mide la intensidad de las fuerzas interatómicas perpendiculares al plano de corte.\n• P (o N): fuerza axial interna resultante que actúa perpendicular a la sección transversal y pasa por su centroide [N o kN].\n• A: área de la sección transversal perpendicular al eje de la barra [m² o mm²].\n• σ (sigma): esfuerzo normal promedio en la sección [Pa = N/m²; en ingeniería civil se usa MPa = N/mm² = 10⁶ Pa].\n• δ (delta): alargamiento o acortamiento total acumulado a lo largo de la barra [m o mm].\n• L: longitud inicial no deformada del tramo analizado [m o mm].\n• ε (épsilon): deformación unitaria longitudinal (cambio de longitud por unidad de longitud original, adimensional [m/m o mm/mm]).\n• E: módulo de elasticidad longitudinal o módulo de Young del material [Pa o GPa], que representa la pendiente de la recta esfuerzo-deformación en zona elástica; cuantifica la rigidez intrínseca del material (ej. acero estructural E ≈ 200 GPa, aluminio ≈ 70 GPa, concreto normal ≈ 20–30 GPa).\n• ν (nu): relación de Poisson = −ε_lat / ε_long (adimensional, 0.25–0.33 en metales, ~0.15–0.20 en concreto), que expresa cuánto se adelgaza la barra al estirarse.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEl modelo axial elástico combina tres pilares de la Mecánica de Sólidos: (a) Equilibrio estático en un corte perpendicular al eje: ∫ σ dA = P; si σ es uniforme, σ·A = P ⇒ σ = P/A. (b) Cinemática (compatibilidad geométrica): para deformación homogénea a lo largo de L, ε = dδ/dx = δ/L. (c) Ley constitutiva de Hooke (observación experimental en zona lineal-elástica): σ = E·ε. Al integrar dδ = (N(x) / [A(x)·E(x)]) dx entre x = 0 y x = L se obtiene δ = ∫ [N(x)/(A(x)E(x))] dx, que para tramos discretos con N, A y E constantes se reduce a δ = Σ (P_i·L_i)/(A_i·E_i).\nHipótesis obligatorias:\n• Material homogéneo, isótropo y con comportamiento elástico lineal (σ ≤ σ_pl, límite de proporcionalidad o fluencia σ_y).\n• Carga axial estrictamente centroidal (sin excentricidad que introduzca flexión M = P·e).\n• Deformaciones pequeñas (ε << 1) y secciones planas que permanecen planas y paralelas (Principio de Saint-Venant: la distribución uniforme solo es válida a una distancia ≥ al ancho mayor de la barra respecto al punto de aplicación de la carga o cambio brusco de sección).\n• Barra estable en compresión (sin pandeo global ni local).\nCuándo falla el modelo: si σ supera el esfuerzo de fluencia σ_y (entra a plasticidad y quedan deformaciones permanentes), si la barra es esbelta en compresión (pandeo de Euler antes de fluir), o en zonas inmediatas a barrenos, mordazas y filetes (concentración de esfuerzos).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Tensión (tracción / alargamiento): P > 0, σ > 0, ε > 0, δ > 0.\n• Compresión (aplastamiento / acortamiento): P < 0, σ < 0, ε < 0, δ < 0.\n• Restricciones: válido únicamente mientras |σ| ≤ σ_y (o σ_adm = σ_y / FS en diseño por esfuerzos permisibles). En elementos estáticamente indeterminados (barras empotradas en ambos extremos o ensamblajes en paralelo), el equilibrio no basta y debe imponerse una ecuación de compatibilidad de desplazamientos (ej. δ_total = 0 o δ_1 = δ_2).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica si la barra es de un solo tramo o compuesta por varios segmentos (cambios de sección A_i, material E_i o cargas intermedias).\n2) Traza el Diagrama de Cuerpo Libre (DCL) completo, calcula reacciones externas si la barra es isostática y haz un corte imaginario en CADA tramo entre cargas para hallar la fuerza interna N_i con su signo (+ tensión, − compresión). Nunca uses directamente una carga externa sin verificar qué se acumula en el corte.\n3) Homogeniza unidades antes de operar: usa el atajo consistente del SI (N y mm ⇒ esfuerzo directo en MPa y δ en mm, porque 1 N/mm² = 1 MPa y 1 GPa = 1000 MPa) o bien todo en N, m y Pa.\n4) Verifica validez: revisa que |σ_max| < σ_y y que en compresión no haya pandeo.\n5) Si hay múltiples apoyos o barras paralelas (hiperestático), plantea primero ΣF = 0 y luego la ecuación de compatibilidad geométrica δ_A/B = 0 antes de resolver el sistema.",
        "formulas": [
          {
            "nombre": "Esfuerzo normal promedio, deformación unitaria y relación de Poisson",
            "expresion": "σ = P / A   |   ε = δ / L   |   ν = −ε_lat / ε_long   |   FS = σ_falla / σ_adm",
            "variables": "σ: esfuerzo normal [Pa o MPa]; P: fuerza axial interna [N]; A: área transversal perpendicular al eje [m² o mm²]; ε: deformación unitaria longitudinal [adim.]; δ: cambio de longitud [m o mm]; L: longitud original [m o mm]; ν: relación de Poisson [0 < ν < 0.5]; FS: factor de seguridad [adim., ≥ 1]. Signo: (+) tensión, (−) compresión.",
            "equivalenciaIngles": "P en lb o kip (1 kip = 1,000 lb = 4.4482 kN); A en in² (1 in² = 645.16 mm²); σ en psi (lb/in²) o ksi (kip/in²); 1 MPa = 145.038 psi; 1 ksi = 6.8948 MPa; δ y L en in o ft."
          },
          {
            "nombre": "Ley de Hooke y desplazamiento axial (tramos discretos y sección variable)",
            "expresion": "σ = E · ε   |   δ = (P · L) / (A · E)   |   δ_total = Σ [ (P_i · L_i) / (A_i · E_i) ]   |   δ = ∫₀ᴸ [ N(x) / (A(x)·E) ] dx",
            "variables": "E: módulo de Young [GPa o MPa; 1 GPa = 10³ MPa = 10⁹ Pa]; P_i: fuerza interna en el tramo i con signo [N]; L_i: longitud del tramo i [mm o m]; A_i: área del tramo i [mm² o m²]; k = AE/L: rigidez axial [N/m]. Válido solo en zona elástica lineal (|σ| ≤ σ_pl).",
            "equivalenciaIngles": "E en psi o ksi (acero estructural E = 29×10⁶ psi = 29,000 ksi ≈ 200 GPa; aluminio ≈ 10×10⁶ psi). Con P [kip], L [in], A [in²], E [ksi] ⇒ δ resulta directamente en pulgadas [in]."
          },
          {
            "nombre": "Esfuerzo cortante promedio en pernos y aplastamiento en conexiones",
            "expresion": "τ_prom = V / A_v  (cortante simple: A_v = A_perno; cortante doble: A_v = 2·A_perno)   |   σ_b = P / (d · t)",
            "variables": "τ_prom: esfuerzo cortante promedio en el conector [MPa]; V: fuerza cortante en el plano de corte [N]; A_v: área total resistente al corte [mm²]; σ_b: esfuerzo de aplastamiento (bearing) [MPa]; d: diámetro del perno [mm]; t: espesor de la placa [mm].",
            "equivalenciaIngles": "V y P en lb o kip; d y t en in (ej. perno Ø 3/4\" = 19.05 mm); τ_prom y σ_b en psi o ksi."
          }
        ],
        "trampaExamen": "• Confundir carga externa aplicada en un nodo con la fuerza interna N_i de cada tramo: siempre haz un corte en cada segmento y suma fuerzas hacia un extremo libre.\n• Mezclar unidades (kN con m y GPa con mm): convierte todo a N, mm y MPa (recuerda 1 kN = 10³ N, 1 m = 10³ mm, 1 GPa = 10³ MPa y 1 N/mm² = 1 MPa).\n• Usar el diámetro d en lugar del radio r al calcular el área circular (A = π·r² = π·d²/4, un error de factor 4) o usar área bruta cuando hay barrenos en tensión (debe revisarse el área neta A_net).\n• Olvidar el signo negativo en tramos en compresión al sumar δ_total = Σ δ_i, o aplicar δ = PL/(AE) cuando σ ya superó la fluencia σ_y.\n• En conexiones de doble placa (horquilla), olvidar dividir el cortante entre 2 planos de corte (cortante doble).",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI (Máquina Universal de Ensayos) se ensayan probetas estandarizadas de varilla corrugada y acero estructural bajo ASTM E8 / ASTM A370 / NMX-B-506 con extensómetro para trazar la curva σ-ε real e ingenieril, determinar el módulo de Young E (pendiente inicial), esfuerzo de fluencia Fy, resistencia última Fu y porcentaje de elongación. En obra civil rige el diseño de tensores de armaduras metálicas, anclajes postensados, puntales y columnas cortas según AISC 360 y NTC-CDMX (Acero y Concreto). Bibliografía: Beer & Johnston (Caps. 1–2), Hibbeler (Caps. 1–4), Gere & Goodno (Caps. 1–2)."
      },
      "ejemploResuelto": {
        "titulo": "Tensor de acero de una armadura ligera",
        "enunciado": "Una barra circular de acero de 20 mm de diámetro y 3.0 m de longitud resiste una carga axial de tensión de 62.8 kN. Determina el esfuerzo normal σ y el alargamiento total δ.",
        "datos": [
          "P = 62.8 kN = 62,800 N",
          "d = 20 mm  →  A = π(20)²/4 = 314.16 mm²",
          "L = 3.0 m = 3,000 mm",
          "E = 200 GPa = 200,000 N/mm²"
        ],
        "pasos": [
          "Convertimos todos los datos a N y mm para trabajar directo en MPa (1 MPa = 1 N/mm²).",
          "Calculamos el área transversal: A = π(20)² / 4 = 314.16 mm².",
          "Obtenemos el esfuerzo axial: σ = P / A = 62,800 / 314.16 = 199.90 MPa (en rango elástico).",
          "Calculamos el alargamiento axial: δ = (P · L) / (A · E) = (62,800 × 3,000) / (314.16 × 200,000) = 2.998 mm."
        ],
        "resultadoFinal": "σ = 199.9 MPa   |   δ = 3.00 mm"
      },
      "ejercicios": [
        {
          "id": "sol-t1-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Alargamiento de tensor de acero",
          "enunciado": "Un tensor cilíndrico macizo de acero estructural sostiene una cubierta metálica y trabaja a tensión pura bajo carga axial constante.",
          "datos": [
            "Carga axial P = 45 kN",
            "Diámetro d = 16 mm",
            "Longitud L = 2.40 m",
            "E = 200 GPa"
          ],
          "pregunta": "Calcula el alargamiento total δ del tensor en milímetros (mm).",
          "unidad": "mm",
          "respuestaCorrecta": 2.69,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación a usar",
              "texto": "Usa δ = (P · L) / (A · E), con A = (π · d²) / 4."
            },
            {
              "nivel": 2,
              "titulo": "Conversión de unidades",
              "texto": "P = 45,000 N, L = 2,400 mm, d = 16 mm y E = 200,000 N/mm²."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento numérico",
              "texto": "A = 201.06 mm² → δ = (45,000 × 2,400) / (201.06 × 200,000)."
            }
          ],
          "solucion": [
            "Convertimos a N y mm: P = 45,000 N, L = 2,400 mm, E = 200,000 N/mm².",
            "Área transversal: A = π(16)² / 4 = 201.062 mm².",
            "δ = (45,000 × 2,400) / (201.062 × 200,000) = 2.686 mm.",
            "Resultado final: δ = 2.69 mm."
          ]
        },
        {
          "id": "sol-t1-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Columna compuesta en serie (acero + aluminio)",
          "enunciado": "Una columna vertical corta tiene un tramo superior de acero (AB) sobre un tramo inferior de aluminio (BC), comprimidos por P = 120 kN en el extremo superior.",
          "datos": [
            "P = 120 kN",
            "Tramo AB (acero): L₁ = 1.50 m, A₁ = 900 mm², E₁ = 200 GPa",
            "Tramo BC (aluminio): L₂ = 1.00 m, A₂ = 1,200 mm², E₂ = 70 GPa"
          ],
          "pregunta": "Determina el acortamiento total δ_total de la columna en milímetros (mm).",
          "unidad": "mm",
          "respuestaCorrecta": 2.43,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación a usar",
              "texto": "Suma los acortamientos de ambos tramos: δ_total = δ₁ + δ₂."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "Usa N y mm: P = 120,000 N, L₁ = 1,500 mm, L₂ = 1,000 mm."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento numérico",
              "texto": "δ₁ = 1.000 mm y δ₂ = (120,000 × 1,000) / (1,200 × 70,000) = 1.429 mm."
            }
          ],
          "solucion": [
            "Ambos tramos cargan P = 120,000 N a compresión.",
            "Acero: δ₁ = (120,000 × 1,500) / (900 × 200,000) = 1.000 mm.",
            "Aluminio: δ₂ = (120,000 × 1,000) / (1,200 × 70,000) = 1.429 mm.",
            "Total: δ = 1.000 + 1.429 = 2.43 mm."
          ]
        },
        {
          "id": "sol-t1-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Factor de seguridad y efecto de Poisson",
          "enunciado": "Un tirante de acero A36 (Fy = 250 MPa, ν = 0.30) soporta tensión axial P = 150 kN con factor de seguridad FS = 1.67 contra fluencia.",
          "datos": [
            "Fy = 250 MPa",
            "FS = 1.67",
            "P = 150 kN",
            "ν = 0.30"
          ],
          "pregunta": "¿Qué afirmación describe correctamente el área mínima y el cambio de diámetro?",
          "opciones": [
            {
              "id": "a",
              "texto": "A_min ≈ 600 mm² y el diámetro aumenta por efecto de Poisson."
            },
            {
              "id": "b",
              "texto": "A_min ≈ 1,002 mm² y el diámetro se contrae ligeramente (ε_lat = −ν·ε_long)."
            },
            {
              "id": "c",
              "texto": "A_min ≈ 1,002 mm² y el diámetro permanece estrictamente constante."
            },
            {
              "id": "d",
              "texto": "A_min ≈ 360 mm² porque FS multiplica la resistencia Fy."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Principio clave",
              "texto": "σ_perm = Fy / FS y A_min = P / σ_perm."
            },
            {
              "nivel": 2,
              "titulo": "Cálculo de σ_perm",
              "texto": "250 / 1.67 = 149.7 MPa → 150,000 / 149.7 = 1,002 mm²."
            },
            {
              "nivel": 3,
              "titulo": "Efecto de Poisson",
              "texto": "Al alargarse axialmente, el material se adelgaza transversalmente."
            }
          ],
          "solucion": [
            "σ_perm = 250 / 1.67 = 149.70 MPa.",
            "A_min = 150,000 / 149.70 = 1,002 mm².",
            "Al estirarse, ε_lat = −ν·ε_long < 0 (se contrae transversalmente). Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t1-q1",
          "pregunta": "¿A qué equivale exactamente 1 MPa en Newtons y milímetros?",
          "opciones": [
            "1 N/mm²",
            "1000 N/mm²",
            "0.001 N/mm²",
            "10 N/cm²"
          ],
          "correcta": 0,
          "explicacion": "1 MPa = 10⁶ N / 10⁶ mm² = 1 N/mm²."
        },
        {
          "id": "sol-t1-q2",
          "pregunta": "La ley de Hooke (σ = E·ε) solo es válida:",
          "opciones": [
            "Por encima de σ_u.",
            "En el rango lineal-elástico.",
            "Solo en compresión.",
            "En la zona de fractura."
          ],
          "correcta": 1,
          "explicacion": "La proporcionalidad σ = E·ε rige únicamente debajo del límite de proporcionalidad."
        },
        {
          "id": "sol-t1-q3",
          "pregunta": "Si duplicas el diámetro de una barra maciza con P, L y E fijos, su alargamiento δ:",
          "opciones": [
            "Se reduce a la mitad.",
            "Se reduce a una cuarta parte.",
            "Se duplica.",
            "No cambia."
          ],
          "correcta": 1,
          "explicacion": "A es proporcional a d²; duplicar d cuadruplica A y divide δ entre 4."
        },
        {
          "id": "sol-t1-q4",
          "pregunta": "En un acero dúctil (A36), la fluencia indica:",
          "opciones": [
            "Fractura súbita frágil.",
            "Deformación plástica grande casi sin aumento de carga.",
            "E infinito.",
            "Contracción nula."
          ],
          "correcta": 1,
          "explicacion": "La meseta de fluencia permite grandes deformaciones avisando antes del colapso."
        }
      ]
    },
    {
      "id": "sol-t2",
      "numero": 2,
      "titulo": "Torsión en ejes circulares",
      "resumen": "Esfuerzo cortante por torsión, momento polar de inercia J y ángulo de giro elástico.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Eje circular bajo torsión pura\"><rect x=\"28\" y=\"34\" width=\"16\" height=\"86\" fill=\"#334155\"/><rect x=\"44\" y=\"54\" width=\"190\" height=\"46\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/><ellipse cx=\"234\" cy=\"77\" rx=\"14\" ry=\"23\" fill=\"#172554\" stroke=\"#38bdf8\" stroke-width=\"2\"/><path d=\"M234 40 A36 36 0 0 1 258 95\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.6\"/><polygon points=\"256,100 264,89 252,89\" fill=\"#f59e0b\"/><text x=\"260\" y=\"54\" fill=\"#fbbf24\" font-size=\"13\" font-family=\"monospace\" font-weight=\"700\">T</text><line x1=\"234\" y1=\"77\" x2=\"234\" y2=\"54\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"218\" y=\"47\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">c</text><circle cx=\"322\" cy=\"77\" r=\"32\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"322\" y1=\"77\" x2=\"322\" y2=\"45\" stroke=\"#94a3b8\" stroke-dasharray=\"3 2\"/><polygon points=\"322,77 354,45 322,45\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><text x=\"294\" y=\"128\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">τ_max = Tc/J</text><text x=\"92\" y=\"128\" fill=\"#94a3b8\" font-size=\"11\" font-family=\"monospace\">φ = TL / (JG)</text></svg>",
      "pieDiagrama": "Distribución lineal del cortante τ(r) desde cero en el centro hasta τ_max en r = c.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa torsión ocurre cuando un par de momentos (par torsor o torque T) actúa alrededor del eje longitudinal de una barra (eje motriz, flecha de bomba, viga de borde sometida a torsión). En un eje de sección circular, las secciones transversales giran como discos rígidos una respecto a otra, deslizando cada anillo concéntrico sobre el adyacente y generando esfuerzo cortante puro τ tangente a las circunferencias concéntricas.\n• T: par torsor interno que actúa en la sección transversal analizada [N·m o N·mm].\n• ρ (rho): distancia radial medida desde el centroide (eje longitudinal) hasta el punto donde se evalúa el esfuerzo cortante [m o mm]; va desde ρ = 0 en el centro hasta ρ = c (radio exterior) en la superficie.\n• c (o r_ext): radio exterior de la sección circular (d_ext / 2) [m o mm], donde siempre se presenta el esfuerzo cortante máximo τ_max.\n• J: momento polar de inercia del área transversal respecto al centroide [m⁴ o mm⁴]; mide la resistencia geométrica de la sección circular a girar por torsión.\n• τ (tau): esfuerzo cortante torsional en el plano de la sección transversal [Pa o MPa].\n• γ (gamma): distorsión angular o deformación unitaria por cortante [radianes, adimensional].\n• φ (phi): ángulo total de giro relativo entre dos secciones separadas una longitud L [SIEMPRE en radianes al usar la fórmula].\n• G: módulo de elasticidad al cortante o módulo de rigidez del material [Pa o GPa], relacionado con E y ν en materiales isótropos por G = E / [2(1 + ν)].\n• P_pot y ω (o f): potencia mecánica transmitida [W = N·m/s] y velocidad angular [rad/s; ω = 2πf = 2π·RPM/60].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nPor simetría axial de una sección circular, las secciones planas permanecen planas y sin alabeo, y los radios permanecen rectos durante el giro. (a) Cinemática: un arco de longitud ρ·dφ en un diferencial dx produce distorsión γ = ρ·(dφ/dx), por lo que γ varía linealmente con ρ (cero en el eje, máximo en la periferia). (b) Ley de Hooke en cortante: τ = G·γ = G·ρ·(dφ/dx). (c) Equilibrio de momentos respecto al eje: T = ∫ ρ·τ dA = G·(dφ/dx)·∫ ρ² dA. Definiendo J = ∫ ρ² dA se despeja dφ/dx = T/(J·G) y, sustituyendo, τ = (T·ρ)/J. Integrando a lo largo de L resulta φ = Σ (T_i·L_i)/(J_i·G_i).\nHipótesis obligatorias:\n• Sección estrictamente CIRCULAR (maciza o tubular concéntrica).\n• Material homogéneo, isótropo y elástico lineal (τ_max ≤ τ_y).\n• Deformaciones y ángulos de giro unitarios pequeños; torsión pura lejos de apoyos o cambios de diámetro (Saint-Venant).\nCuándo falla el modelo: NUNCA es válido para secciones rectangulares, perfiles I o ángulos (esas secciones sufren alabeo fuera del plano y requieren teoría de torsión de Saint-Venant o flujo cortante en pared delgada de Bredt). Tampoco aplica si τ_max excede el esfuerzo cortante de fluencia τ_y (torsión elastoplástica).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla de la mano derecha: un par torsor interno T se considera positivo (+) cuando el pulgar apunta saliendo de la cara cortada de la sección (el vector doble flecha apunta hacia afuera). Por consistencia, φ > 0 sigue el mismo sentido de giro que T > 0.\n• Distribución de esfuerzos: τ = 0 en el centro (ρ = 0) y τ = τ_max = T·c/J en ρ = c; en ejes huecos el esfuerzo mínimo interior es τ_min = τ_max·(r_int / r_ext).\n• Restricción de eficiencia: como el núcleo central trabaja a esfuerzos casi nulos, un tubo hueco aprovecha mejor el material que una barra maciza de igual área, siempre que la relación diámetro/espesor no provoque pandeo local torsional de la pared.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Si el dato es potencia (kW o HP) y revoluciones (RPM o Hz), calcula primero el torque T = P_pot / ω antes de hacer el diagrama de pares.\n2) Traza el DCL y haz cortes en CADA tramo entre poleas, engranes o empotramientos para obtener el diagrama de par torsor interno T(x) con signos por regla de la mano derecha.\n3) Identifica si cada tramo es macizo (J = π·d⁴/32 = π·c⁴/2) o hueco (J = π·(D⁴ − d⁴)/32), verificando si el enunciado da radio o diámetro y si da espesor t (entonces d_int = D_ext − 2t).\n4) Homogeniza unidades: N·mm, mm y MPa (1 N·m = 1000 N·mm; 1 GPa = 1000 MPa) para obtener τ directamente en MPa y φ en radianes.\n5) Si te piden φ en grados sexagesimales, multiplica por 180/π SOLO al final. En ejes doblemente empotrados (estáticamente indeterminados), impone φ_total = Σ T_i·L_i/(J_i·G_i) = 0.",
        "formulas": [
          {
            "nombre": "Fórmula de la torsión elástica y momento polar de inercia J",
            "expresion": "τ = (T · ρ) / J   |   τ_max = (T · c) / J   |   J_macizo = (π · d⁴) / 32 = (π · c⁴) / 2   |   J_hueco = (π / 32) · (D⁴ − d⁴)",
            "variables": "τ: esfuerzo cortante a radio ρ [Pa o MPa]; T: par torsor interno [N·m o N·mm]; ρ: distancia radial [0 ≤ ρ ≤ c]; c = D/2: radio exterior [m o mm]; J: momento polar de inercia [m⁴ o mm⁴]; D: diámetro exterior; d: diámetro interior (en eje hueco, d = D − 2t).",
            "equivalenciaIngles": "T en lb·in o lb·ft (1 lb·ft = 12 lb·in = 1.3558 N·m); c, D, d en in; J en in⁴ (1 in⁴ = 416,231 mm⁴); τ en psi o ksi."
          },
          {
            "nombre": "Ángulo de torsión elástico y relación entre constantes elásticas",
            "expresion": "φ = Σ [ (T_i · L_i) / (J_i · G_i) ]  [rad]   |   φ° = φ · (180 / π)   |   G = E / [ 2 · (1 + ν) ]",
            "variables": "φ: ángulo de giro relativo [rad]; T_i: torque interno con signo [N·mm]; L_i: longitud del tramo [mm]; J_i: momento polar [mm⁴]; G_i: módulo de rigidez [MPa; acero ≈ 77–80 GPa, aluminio ≈ 26–28 GPa]; ν: relación de Poisson.",
            "equivalenciaIngles": "T en lb·in, L en in, J en in⁴, G en psi (acero G ≈ 11.2×10⁶ psi = 11,200 ksi) ⇒ φ resulta en radianes."
          },
          {
            "nombre": "Transmisión de potencia mecánica en ejes rotatorios",
            "expresion": "P_pot = T · ω = 2 · π · f · T   ⇒   T = P_pot / ω   (ω = 2 · π · N_RPM / 60)",
            "variables": "P_pot: potencia [W = J/s = N·m/s; 1 kW = 1000 W]; T: par torsor [N·m]; ω: velocidad angular [rad/s]; f: frecuencia [Hz = rev/s]; N_RPM: revoluciones por minuto [rev/min].",
            "equivalenciaIngles": "1 HP = 550 lb·ft/s = 6,600 lb·in/s = 745.7 W; T [lb·in] = 63,025 · HP / N_RPM."
          }
        ],
        "trampaExamen": "• Usar J = π·d⁴/64 (que es el momento de inercia de flexión I, NO el polar J = π·d⁴/32): duplica erróneamente τ_max y φ.\n• Calcular J de un eje hueco como π·(D − d)⁴/32 en lugar de π·(D⁴ − d⁴)/32: error algebraico gravísimo.\n• Olvidar que un espesor de pared t resta 2t al diámetro exterior (d_int = D_ext − 2t, NO D_ext − t).\n• Reportar φ en radianes cuando el problema pregunta grados (o viceversa), o meter T en N·m con L y c en mm (factor de error de 1000).\n• Aplicar τ = Tc/J a una viga de sección rectangular o perfil I (donde es completamente inválido por alabeo de la sección).",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI se emplea la máquina de torsión sobre probetas cilíndricas de acero dúctil y fundición frágil para medir la curva T vs. φ, obtener G experimental y observar los planos de fractura: falla dúctil por corte en un plano transversal (90° respecto al eje) frente a falla frágil por tensión diagonal en hélice a 45° (explicada por el Círculo de Mohr en corte puro). En obras de Ingeniería Civil aparece en flechas de estaciones de bombeo, trabes de borde con losas en voladizo y pilas excéntricas de puentes (ACI 318 / NTC-Concreto). Bibliografía: Beer & Johnston (Cap. 3), Hibbeler (Cap. 5), Gere & Goodno (Cap. 3)."
      },
      "ejemploResuelto": {
        "titulo": "Eje sólido de compuerta hidráulica",
        "enunciado": "Un eje circular macizo de acero de 40 mm de diámetro y 1.50 m de longitud recibe un par torsor T = 0.90 kN·m (G = 80 GPa). Calcula τ_max y el ángulo de giro φ en grados.",
        "datos": [
          "T = 0.90 kN·m = 900,000 N·mm",
          "d = 40 mm (c = 20 mm)",
          "L = 1,500 mm",
          "G = 80,000 N/mm²"
        ],
        "pasos": [
          "Calculamos el momento polar: J = π(40)⁴ / 32 = 251,327 mm⁴.",
          "Esfuerzo cortante máximo: τ_max = (900,000 × 20) / 251,327 = 71.62 MPa.",
          "Ángulo en radianes: φ = (900,000 × 1,500) / (251,327 × 80,000) = 0.06714 rad.",
          "Convertimos a grados: φ = 0.06714 × (180 / π) = 3.85°."
        ],
        "resultadoFinal": "τ_max = 71.62 MPa   |   φ = 3.85°"
      },
      "ejercicios": [
        {
          "id": "sol-t2-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Esfuerzo cortante en eje circular macizo",
          "enunciado": "Un eje circular macizo de acero de 50 mm de diámetro recibe un par torsor constante de 1.8 kN·m.",
          "datos": [
            "T = 1.8 kN·m",
            "d = 50 mm"
          ],
          "pregunta": "Calcula el esfuerzo cortante máximo τ_max en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 73.34,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación a usar",
              "texto": "Para eje macizo: τ_max = (16 · T) / (π · d³)."
            },
            {
              "nivel": 2,
              "titulo": "Conversión",
              "texto": "T = 1,800,000 N·mm y d = 50 mm."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "τ_max = (16 × 1,800,000) / (π × 50³)."
            }
          ],
          "solucion": [
            "T = 1,800,000 N·mm, J = π(50)⁴ / 32 = 613,592.3 mm⁴, c = 25 mm.",
            "τ_max = (1,800,000 × 25) / 613,592.3 = 73.34 MPa."
          ]
        },
        {
          "id": "sol-t2-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Ángulo de giro en eje tubular hueco",
          "enunciado": "Un eje hueco de acero (L = 2.0 m, G = 77 GPa) de D = 80 mm y d = 60 mm transmite T = 3.2 kN·m.",
          "datos": [
            "T = 3.2 kN·m",
            "L = 2.0 m",
            "D = 80 mm, d = 60 mm",
            "G = 77 GPa"
          ],
          "pregunta": "Calcula el ángulo de torsión φ en grados (°).",
          "unidad": "°",
          "respuestaCorrecta": 1.73,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "J = (π/32)(D⁴ − d⁴) y φ_rad = TL/(JG)."
            },
            {
              "nivel": 2,
              "titulo": "Conversión",
              "texto": "Multiplica los radianes por 180/π al final."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "J = 2,748,894 mm⁴ → φ_rad = 0.03024 rad → 1.73°."
            }
          ],
          "solucion": [
            "J = (π/32)(80⁴ − 60⁴) = 2,748,893.6 mm⁴.",
            "φ_rad = (3,200,000 × 2,000) / (2,748,893.6 × 77,000) = 0.03024 rad.",
            "φ = 0.03024 × (180/π) = 1.73°."
          ]
        },
        {
          "id": "sol-t2-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Eficiencia de ejes huecos frente a macizos",
          "enunciado": "Se comparan dos ejes del mismo acero, igual longitud e igual área transversal (igual peso): uno macizo y otro hueco.",
          "datos": [
            "Mismo material (G, τ_perm)",
            "A_macizo = A_hueco",
            "Mismo par T"
          ],
          "pregunta": "¿Qué enunciado es correcto sobre el eje hueco?",
          "opciones": [
            {
              "id": "a",
              "texto": "El eje macizo siempre resiste mayor par porque no tiene hueco."
            },
            {
              "id": "b",
              "texto": "El eje hueco tiene mayor J, menor τ_max y menor ángulo de giro φ."
            },
            {
              "id": "c",
              "texto": "Ambos tienen exactamente el mismo J."
            },
            {
              "id": "d",
              "texto": "El esfuerzo cortante es constante a lo largo del radio."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Definición de J",
              "texto": "J = ∫ r² dA crece rápidamente al alejar el material del centro."
            },
            {
              "nivel": 2,
              "titulo": "Perfil de cortante",
              "texto": "El centro trabaja casi a cero; la periferia soporta el esfuerzo máximo."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "Mayor J implica menor τ_max y menor giro φ."
            }
          ],
          "solucion": [
            "Al ubicar la misma área a un radio mayor, J aumenta sustancialmente.",
            "Por tanto τ_max = Tc/J y φ = TL/(JG) disminuyen en el eje hueco. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t2-q1",
          "pregunta": "En un eje macizo en torsión elástica, τ es máximo:",
          "opciones": [
            "En r = 0.",
            "En r = c/2.",
            "En la superficie exterior r = c.",
            "Solo en el empotramiento."
          ],
          "correcta": 2,
          "explicacion": "τ = Tr/J crece linealmente hasta r = c."
        },
        {
          "id": "sol-t2-q2",
          "pregunta": "La fórmula τ = Tc/J aplica estrictamente a secciones:",
          "opciones": [
            "Circulares macizas o huecas concéntricas.",
            "Rectangulares.",
            "Perfiles I.",
            "Triangulares."
          ],
          "correcta": 0,
          "explicacion": "Las secciones no circulares sufren alabeo al torsionarse."
        },
        {
          "id": "sol-t2-q3",
          "pregunta": "Un material frágil (como tiza o hierro fundido) fractura por torsión en un plano a:",
          "opciones": [
            "0°",
            "90°",
            "45° (hélice)",
            "60°"
          ],
          "correcta": 2,
          "explicacion": "El cortante puro genera tensión principal máxima a 45°."
        },
        {
          "id": "sol-t2-q4",
          "pregunta": "Sin pares externos intermedios, el par torsor interno T a lo largo de un eje es:",
          "opciones": [
            "Lineal.",
            "Constante.",
            "Cero al centro.",
            "Parabólico."
          ],
          "correcta": 1,
          "explicacion": "Por equilibrio de momentos, T solo cambia donde se aplica un par externo."
        }
      ]
    },
    {
      "id": "sol-t3",
      "numero": 3,
      "titulo": "Diagramas de fuerza cortante y momento flexionante",
      "resumen": "Reacciones en apoyos, funciones V(x) y M(x), método de áreas y relaciones diferenciales.",
      "svg": "<svg viewBox=\"0 0 380 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Viga simplemente apoyada con carga distribuida y diagramas V y M\"><line x1=\"40\" y1=\"44\" x2=\"340\" y2=\"44\" stroke=\"#38bdf8\" stroke-width=\"5\"/><polygon points=\"40,47 30,62 50,62\" fill=\"#94a3b8\"/><circle cx=\"340\" cy=\"54\" r=\"7\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"40\" y=\"18\" width=\"300\" height=\"18\" fill=\"rgba(245,158,11,0.16)\" stroke=\"#f59e0b\" stroke-width=\"1.2\"/><text x=\"168\" y=\"31\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">w (kN/m)</text><line x1=\"40\" y1=\"95\" x2=\"340\" y2=\"95\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/><polygon points=\"40,95 40,74 190,95 340,116 340,95\" fill=\"rgba(56,189,248,0.22)\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><text x=\"12\" y=\"99\" fill=\"#7dd3fc\" font-size=\"11\" font-family=\"monospace\">V</text><line x1=\"40\" y1=\"150\" x2=\"340\" y2=\"150\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/><path d=\"M40 150 Q190 105 340 150\" fill=\"rgba(16,185,129,0.2)\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"12\" y=\"152\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">M</text><text x=\"155\" y=\"144\" fill=\"#a7f3d0\" font-size=\"11\" font-family=\"monospace\">M_max = wL²/8</text></svg>",
      "pieDiagrama": "Relación entre carga uniforme w, cortante lineal V(x) y momento parabólico M(x).",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nCuando una viga soporta cargas transversales (peso propio, muros, tráfico vehicular o cargas puntuales), en cualquier sección transversal interna aparecen dos acciones dominantes que mantienen el equilibrio de los dos segmentos: la fuerza cortante interna V(x), que intenta deslizar una rebanada de viga verticalmente respecto a la contigua, y el momento flexionante interno M(x), que intenta curvar la viga generando compresión en una fibra extrema y tensión en la opuesta. Los diagramas V(x) y M(x) grafican cómo varían ambas acciones a lo largo de la coordenada longitudinal x para localizar las secciones críticas de diseño.\n• x: coordenada longitudinal medida normalmente desde el extremo izquierdo de la viga [m].\n• w(x): intensidad de la carga distribuida transversal por unidad de longitud [kN/m o N/m].\n• V(x): fuerza cortante interna en la sección x [kN o N].\n• M(x): momento flexionante interno en la sección x [kN·m o N·m].\n• R_A, R_B, M_A: reacciones externas en apoyos (rodillo: 1 incógnita; articulación/perno: 2; empotramiento: 3).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nAislando un elemento diferencial de viga de longitud dx con carga distribuida w(x) dirigida hacia abajo, fuerza cortante V a la izquierda y V + dV a la derecha, y momento M a la izquierda y M + dM a la derecha:\n(a) Equilibrio vertical ΣF_y = 0: V − w(x)·dx − (V + dV) = 0 ⇒ dV/dx = −w(x). Integrando entre x₁ y x₂: ΔV = V₂ − V₁ = −∫ w(x) dx (el cambio en el cortante es igual al negativo del área bajo el diagrama de carga distribuida).\n(b) Equilibrio de momentos ΣM = 0 respecto al borde derecho: −M − V·dx + w(x)·dx·(dx/2) + (M + dM) = 0; despreciando el infinitésimo de segundo orden (dx)² queda dM/dx = V(x). Integrando: ΔM = M₂ − M₁ = ∫ V(x) dx (el cambio en el momento flexionante es igual al área bajo el diagrama de cortante).\nHipótesis obligatorias:\n• Equilibrio estático en configuración no deformada (teoría de primer orden, deflexiones pequeñas).\n• Viga esbelta unidimensional con eje recto y cargas coplanares contenidas en un plano de simetría.\n• Las relaciones diferenciales dV/dx = −w y dM/dx = V son válidas únicamente en tramos continuos (donde NO haya cargas puntuales ni momentos concentrados; en esos puntos aparecen saltos discontinuos).\nCuándo falla el modelo: en vigas de gran peralte (L/h < 4, donde domina el efecto arco y deben usarse modelos puntal-tensor) o en análisis de segundo orden con cargas axiales elevadas (efecto P-Δ).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Convención estándar de diseño estructural (Beer, Hibbeler, Gere):\n  - Cortante V positivo (+): tiende a girar el elemento diferencial en sentido HORARIO (en un corte visto desde la izquierda, V apunta hacia ABAJO; visto desde la derecha, hacia ARRIBA).\n  - Momento M positivo (+): flexiona la viga con concavidad hacia ARRIBA (\"carita feliz\"): comprime las fibras superiores y tensiona las fibras inferiores. Momento negativo (−) tensiona las fibras superiores (típico en voladizos y apoyos interiores de vigas continuas).\n• Reglas de saltos: una carga puntual P hacia abajo produce un salto brusco −P en V(x) y un quiebre en la pendiente de M(x); un par concentrado M₀ horario produce un salto brusco +M₀ en M(x) (y antihorario −M₀) sin alterar V(x).\n• Puntos críticos: donde V(x) = 0 o cruza el eje horizontal existe un máximo o mínimo local de M(x).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Traza el DCL completo de la viga, sustituye cada apoyo por sus reacciones y reemplaza temporalmente cargas distribuidas por sus resultantes en su centroide SOLO para calcular reacciones globales (ΣM = 0 y ΣF_y = 0). Luego restaura la carga distribuida original.\n2) Identifica todos los puntos de discontinuidad (apoyos, cargas puntuales, inicio/fin de cargas distribuidas, pares concentrados y articulaciones internas donde M = 0).\n3) Dibuja V(x) de izquierda a derecha aplicando los saltos de cargas puntuales y restando el área de w(x); verifica que cierre exactamente en cero en el extremo derecho libre/articulado.\n4) Localiza el punto x₀ donde V(x) = 0 (usando triángulos semejantes x₀ = V_izq / w en carga uniforme) antes de calcular áreas.\n5) Dibuja M(x) acumulando las áreas con signo del diagrama V(x), respetando la curvatura (carga w constante ⇒ V lineal ⇒ M parabólico; carga triangular ⇒ V parabólico ⇒ M cúbico) y comprobando el cierre en cero en extremos libres o articulados.",
        "formulas": [
          {
            "nombre": "Relaciones diferenciales e integrales entre carga, cortante y momento",
            "expresion": "dV / dx = −w(x)   ⇒   V₂ − V₁ = −∫ w(x) dx\ndM / dx = V(x)    ⇒   M₂ − M₁ = +∫ V(x) dx",
            "variables": "w(x): carga distribuida positiva hacia abajo [kN/m]; V(x): fuerza cortante interna [kN]; M(x): momento flexionante interno [kN·m]; x: posición longitudinal [m]. Donde V(x) = 0 ⇒ dM/dx = 0 (extremo relativo de M).",
            "equivalenciaIngles": "w en lb/ft o kip/ft (klf); V en lb o kip; M en lb·ft o kip·ft (1 kip·ft = 1.3558 kN·m); L en ft."
          },
          {
            "nombre": "Casos canónicos de vigas isostáticas (referencia rápida CUCEI)",
            "expresion": "Simplemente apoyada + uniforme w:  R = wL/2   |   M_max = w·L² / 8\nSimplemente apoyada + puntual P al centro:  R = P/2   |   M_max = P·L / 4\nVoladizo + uniforme w:  V_max = w·L   |   M_max = −w·L² / 2\nVoladizo + puntual P en extremo:  V_max = P   |   M_max = −P·L",
            "variables": "L: claro libre entre apoyos o longitud del voladizo [m]; w: carga distribuida uniforme [kN/m]; P: carga puntual [kN]; R: reacción vertical [kN]; M_max: momento máximo en el centro (viga apoyada) o empotramiento (voladizo) [kN·m].",
            "equivalenciaIngles": "Mismas expresiones adimensionales en forma; con w [kip/ft] y L [ft] ⇒ M_max [kip·ft]."
          }
        ],
        "trampaExamen": "• Dejar la resultante equivalente de una carga distribuida fija al hacer cortes internos: la resultante solo sirve para hallar reacciones externas; al cortar en x, únicamente entra la porción de carga w que queda dentro del segmento aislado.\n• Equivocar el signo del salto en M(x) por un momento concentrado M₀: recuerda que un par aplicado en sentido HORARIO salta hacia ARRIBA (+M₀) en el diagrama de momentos al recorrer de izquierda a derecha, y uno antihorario salta hacia ABAJO (−M₀).\n• Olvidar localizar el punto de cortante nulo V(x) = 0 y evaluar M solo en los extremos o bajo cargas puntuales, perdiendo el M_max verdadero dentro del tramo parabólico.\n• Confundir un empotramiento (donde M ≠ 0) con un apoyo simple (donde M = 0), o no verificar el cierre final de los diagramas V y M (el cierre en cero es la mejor prueba anti-error en examen).",
        "aplicacionLab": "En el diseño estructural de trabes de concreto reforzado y acero (CUCEI y práctica profesional bajo NTC-CDMX / ACI 318 / AISC 360), el diagrama de momentos M(x) dicta directamente dónde colocar el acero longitudinal a tensión (lecho inferior en zonas de M+, lecho superior en zonas de M− y voladizos) y los puntos de corte/bastones, mientras que el diagrama V(x) determina la separación de estribos cerca de los apoyos donde el cortante es máximo. En laboratorio se valida mediante vigas instrumentadas con celdas de carga y galgas. Bibliografía: Beer & Johnston (Cap. 5), Hibbeler (Cap. 6), Gere & Goodno (Cap. 4)."
      },
      "ejemploResuelto": {
        "titulo": "Viga simplemente apoyada con carga puntual excéntrica",
        "enunciado": "Una viga de claro L = 5.0 m tiene una carga puntual P = 25 kN aplicada a a = 2.0 m del apoyo izquierdo A (y b = 3.0 m de B). Calcula las reacciones y el momento máximo.",
        "datos": [
          "L = 5.0 m",
          "P = 25 kN en x = 2.0 m",
          "a = 2.0 m, b = 3.0 m"
        ],
        "pasos": [
          "Equilibrio de momentos en A: R_B(5) − 25(2) = 0 → R_B = 10 kN.",
          "Equilibrio vertical: R_A = 25 − 10 = 15 kN.",
          "El cortante vale +15 kN de x = 0 a 2 m y cae a −10 kN en x = 2 m (cruce por cero).",
          "Área del cortante hasta x = 2 m: M_max = 15 kN × 2.0 m = 30 kN·m (coincide con P·a·b/L)."
        ],
        "resultadoFinal": "R_A = 15 kN, R_B = 10 kN   |   M_max = 30.0 kN·m"
      },
      "ejercicios": [
        {
          "id": "sol-t3-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Viga simplemente apoyada con carga combinada",
          "enunciado": "Una trabe simplemente apoyada de 6.0 m soporta w = 12 kN/m uniforme y una carga puntual P = 20 kN al centro del claro.",
          "datos": [
            "L = 6.0 m",
            "w = 12 kN/m",
            "P = 20 kN en x = 3.0 m"
          ],
          "pregunta": "Calcula el momento flexionante máximo M_max en kN·m.",
          "unidad": "kN·m",
          "respuestaCorrecta": 84,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Por simetría: M_max = wL²/8 + PL/4."
            },
            {
              "nivel": 2,
              "titulo": "Reacciones",
              "texto": "R_A = R_B = (12×6 + 20)/2 = 46 kN."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "M_max = (12×36)/8 + (20×6)/4 = 54 + 30."
            }
          ],
          "solucion": [
            "R_A = 46 kN.",
            "M(3) = 46(3) − 12(3)(1.5) = 138 − 54 = 84 kN·m."
          ]
        },
        {
          "id": "sol-t3-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Voladizo con carga triangular",
          "enunciado": "Viga en voladizo de 4.0 m empotrada en A con carga triangular desde 0 en el extremo libre B hasta w₀ = 15 kN/m en el empotramiento A.",
          "datos": [
            "L = 4.0 m",
            "w₀ = 15 kN/m en A",
            "w = 0 en B"
          ],
          "pregunta": "Calcula la magnitud del momento en el empotramiento |M_A| en kN·m.",
          "unidad": "kN·m",
          "respuestaCorrecta": 40,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.4,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Resultante",
              "texto": "R = (1/2) · w₀ · L = 30 kN."
            },
            {
              "nivel": 2,
              "titulo": "Centroide",
              "texto": "El centroide del triángulo está a L/3 desde A."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "|M_A| = 30 × (4/3)."
            }
          ],
          "solucion": [
            "R = 0.5 × 15 × 4 = 30 kN aplicada a 4/3 m de A.",
            "|M_A| = 30 × (4/3) = 40 kN·m."
          ]
        },
        {
          "id": "sol-t3-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Relación entre w(x), V(x) y M(x)",
          "enunciado": "En un tramo sin pares concentrados con cargas verticales hacia abajo:",
          "datos": [
            "dV/dx = −w(x)",
            "dM/dx = V(x)"
          ],
          "pregunta": "¿Qué conclusión es siempre verdadera?",
          "opciones": [
            {
              "id": "a",
              "texto": "Donde V(x) = 0, M(x) también vale cero."
            },
            {
              "id": "b",
              "texto": "Donde V(x) cruza de positivo a negativo, M(x) alcanza un máximo local con pendiente cero."
            },
            {
              "id": "c",
              "texto": "Una carga uniforme produce M lineal."
            },
            {
              "id": "d",
              "texto": "Si V(x) es constante positivo, M(x) es constante."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Derivada",
              "texto": "V es la pendiente de M."
            },
            {
              "nivel": 2,
              "titulo": "Máximo local",
              "texto": "Cruce de + a − en la derivada indica un máximo."
            },
            {
              "nivel": 3,
              "titulo": "Grados",
              "texto": "w constante → V lineal → M parabólico."
            }
          ],
          "solucion": [
            "Como dM/dx = V, un cruce de V de positivo a negativo indica pendiente nula y máximo local de M. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t3-q1",
          "pregunta": "Con carga distribuida uniforme w hacia abajo, las gráficas de V y M son:",
          "opciones": [
            "V constante y M lineal.",
            "V lineal y M parabólico.",
            "V parabólico y M cúbico.",
            "Ambas constantes."
          ],
          "correcta": 1,
          "explicacion": "Integrar w constante da V lineal; integrar V da M parabólico."
        },
        {
          "id": "sol-t3-q2",
          "pregunta": "¿Qué produce un salto vertical discontinuo en el diagrama M(x)?",
          "opciones": [
            "Carga puntual P.",
            "Momento (par) concentrado M₀.",
            "Inicio de carga triangular.",
            "Cambio de apoyo."
          ],
          "correcta": 1,
          "explicacion": "Un par concentrado salta M(x); una carga puntual salta V(x)."
        },
        {
          "id": "sol-t3-q3",
          "pregunta": "En un extremo libre de voladizo sin cargas puntuales ni pares en la punta:",
          "opciones": [
            "V y M son máximos.",
            "V = 0 y M = 0.",
            "V = 0 y M máximo.",
            "V máximo y M = 0."
          ],
          "correcta": 1,
          "explicacion": "No existen fuerzas ni momentos internos en un extremo libre descargado."
        },
        {
          "id": "sol-t3-q4",
          "pregunta": "Un punto de inflexión en la elástica corresponde a:",
          "opciones": [
            "M máximo.",
            "V = 0.",
            "M = 0.",
            "V máximo."
          ],
          "correcta": 2,
          "explicacion": "La curvatura M/(EI) cambia de signo cuando M cruza por cero."
        }
      ]
    },
    {
      "id": "sol-t4",
      "numero": 4,
      "titulo": "Esfuerzos por flexión y cortante en vigas",
      "resumen": "Fórmula de Navier, módulo de sección S, fórmula de Jourawski y perfiles rectangulares e IPR.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Distribución de esfuerzos por flexión y cortante en viga\"><path d=\"M40 24 H108 V40 H82 V116 H108 V132 H40 V116 H66 V40 H40 Z\" fill=\"#172554\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"24\" y1=\"78\" x2=\"364\" y2=\"78\" stroke=\"#94a3b8\" stroke-dasharray=\"4 3\"/><text x=\"114\" y=\"73\" fill=\"#94a3b8\" font-size=\"10\" font-family=\"monospace\">E.N.</text><polygon points=\"200,24 156,24 200,78 244,132 200,132\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/><text x=\"150\" y=\"18\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">σ_comp</text><text x=\"206\" y=\"146\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">σ_tens = Mc/I</text><path d=\"M292 24 Q356 78 292 132 Z\" fill=\"rgba(16,185,129,0.22)\" stroke=\"#10b981\" stroke-width=\"1.8\"/><text x=\"292\" y=\"18\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">τ = VQ/(It)</text><text x=\"328\" y=\"82\" fill=\"#a7f3d0\" font-size=\"10\" font-family=\"monospace\">τ_max</text></svg>",
      "pieDiagrama": "En flexión positiva σ es máximo en patines y cero en E.N.; τ es máximo en E.N. (alma).",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLos diagramas V(x) y M(x) indican las fuerzas internas globales en una sección de la viga, pero para saber si la viga resiste o falla hay que convertirlas en esfuerzos locales dentro de la sección transversal. El momento flexionante M genera esfuerzos normales σ perpendiculares a la sección (compresión de un lado del eje neutro y tensión del otro), mientras que la fuerza cortante V genera esfuerzos cortantes transversales τ (y longitudinales horizontales iguales por reciprocidad de Cauchy) paralelos a la sección.\n• M: momento flexionante interno en la sección estudiada [N·m o N·mm].\n• y: distancia perpendicular medida desde el eje neutro (eje centroidal de la sección) hasta la fibra donde se calcula σ [m o mm].\n• c: distancia desde el eje neutro hasta la fibra extrema más alejada (en secciones asimétricas como T o L existen dos valores distintos: c_sup y c_inf) [m o mm].\n• I: momento de inercia del área transversal respecto al eje neutro (I = ∫ y² dA; para secciones compuestas usar Teorema de Steiner I = Σ(I_i + A_i·d_i²)) [m⁴ o mm⁴].\n• S = I / c: módulo de sección elástico [m³ o mm³], propiedad tabulada en manuales de acero (IMCA/AISC).\n• V: fuerza cortante interna en la sección [N o kN].\n• Q = A'·ȳ': primer momento de área respecto al eje neutro de la porción de sección A' que queda por encima (o por debajo) del nivel y₁ donde se evalúa el cortante [m³ o mm³]; ȳ' es la distancia del centroide de esa porción A' al eje neutro.\n• t (o b): ancho efectivo de la sección medido precisamente al nivel y₁ donde se calcula τ [m o mm].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nFórmula de Navier (flexión): (a) Hipótesis cinemática de Euler-Bernoulli: las secciones transversales planas y perpendiculares al eje permanecen planas y perpendiculares tras la flexión, lo cual implica ε_x = −y/ρ (variación lineal con y, nula en el eje neutro). (b) Ley de Hooke: σ = E·ε_x = −(E/ρ)·y. (c) Equilibrio axial ∫ σ dA = 0 obliga a ∫ y dA = 0, demostrando que el eje neutro pasa exactamente por el CENTROIDE de la sección (en material homogéneo). (d) Equilibrio de momentos M = −∫ y·σ dA = (E/ρ)·I ⇒ 1/ρ = M/(EI) ⇒ σ = −(M·y)/I.\nFórmula de Jourawski (cortante): aislando una rebanada superior A' de un elemento diferencial dx donde el momento varía de M a M + dM, el desequilibrio de fuerzas normales longitudinales dH = (dM/I)·∫_{A'} y dA = (dM/I)·Q debe ser equilibrado por la fuerza cortante horizontal τ·t·dx. Dividiendo entre t·dx y usando dM/dx = V se obtiene τ = (V·Q)/(I·t).\nHipótesis obligatorias:\n• Material homogéneo, isótropo y elástico lineal con igual E en tensión y compresión (si hay dos materiales, usar método de la sección transformada).\n• Flexión simétrica respecto a un plano principal de inercia (sin torsión ni flexión desviada).\n• Viga prismática esbelta (L/h ≥ 8–10); en vigas muy cortas las deformaciones por cortante invalidan la hipótesis de secciones planas.\nCuándo falla el modelo: si σ supera σ_y (entra a flexión plástica, donde el esfuerzo deja de ser triangular y tiende al bloque plástico M_p = Z·σ_y), en secciones con almas muy delgadas que pandean localmente, o en concreto agrietado (donde el concreto no trabaja en tensión y el eje neutro se desplaza).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• En σ = −(M·y)/I con y positivo hacia ARRIBA del eje neutro: si M > 0 (concavidad arriba), las fibras superiores (y > 0) tienen σ < 0 (COMPRESIÓN) y las fibras inferiores (y < 0) tienen σ > 0 (TENSIÓN). Si M < 0 (voladizo), se invierte: tensión arriba, compresión abajo.\n• Distribución de τ: es CERO en las fibras extremas superior e inferior (donde A' = 0 ⇒ Q = 0) y alcanza su MÁXIMO en el eje neutro (en rectángulos τ_max = 1.5·V/A, distribución parabólica; en perfiles I el alma absorbe ~90–95% del cortante con saltos bruscos al cambiar t del patín al alma).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Obtén V_max y M_max (tanto M+ como M− si la sección no es simétrica o el material tiene distinta resistencia a tensión y compresión, como concreto o hierro fundido).\n2) Calcula el centroide ȳ de la sección compuesta y luego el momento de inercia total I respecto al eje neutro usando el Teorema de los Ejes Paralelos (Steiner): I = Σ(b_i·h_i³/12 + A_i·d_i²).\n3) Para flexión, identifica c_sup y c_inf y verifica el signo (tensión vs. compresión) físicamente según la concavidad de la viga.\n4) Para cortante en un nivel y₁, sombrea la porción A' desde y₁ hasta el borde exterior más cercano, halla su centroide ȳ' respecto al eje neutro global, calcula Q = A'·ȳ' y verifica el ancho t exacto en ese corte (en uniones patín-alma evalúa ambos anchos si te piden el salto).\n5) Revisa unidades: N, mm, mm³, mm⁴ producen σ y τ directamente en MPa.",
        "formulas": [
          {
            "nombre": "Fórmula de la flexión (Navier) y propiedades de sección",
            "expresion": "σ = −(M · y) / I   |   σ_max = (|M| · c) / I = |M| / S   |   I_rect = (b · h³) / 12   |   I = Σ (I_i + A_i · d_i²)",
            "variables": "σ: esfuerzo normal de flexión [MPa]; M: momento flexionante [N·mm]; y: ordenada desde el eje neutro (+ arriba) [mm]; c: distancia a la fibra extrema [mm]; I: momento de inercia respecto al eje neutro [mm⁴]; S = I/c: módulo de sección [mm³]; d_i: distancia entre el centroide de cada subárea A_i y el eje neutro global [mm].",
            "equivalenciaIngles": "M en lb·in o kip·in (multiplica kip·ft × 12); y, c en in; I en in⁴; S en in³; σ en psi o ksi."
          },
          {
            "nombre": "Fórmula del cortante transversal (Jourawski) y casos típicos",
            "expresion": "τ = (V · Q) / (I · t)   |   Q = Σ (A'_i · ȳ'_i)\nRectángulo: τ_max = (3/2)·(V / A)   |   Círculo macizo: τ_max = (4/3)·(V / A)   |   Perfil I aprox.: τ_alma ≈ V / (d_alma · t_w)",
            "variables": "τ: esfuerzo cortante horizontal y vertical a la altura y₁ [MPa]; V: fuerza cortante interna [N]; Q: primer momento del área A' arriba o abajo del corte respecto al eje neutro [mm³]; I: inercia total [mm⁴]; t: espesor/ancho de la sección en el nivel del corte [mm].",
            "equivalenciaIngles": "V en lb o kip; Q en in³; I en in⁴; t en in ⇒ τ en psi o ksi."
          }
        ],
        "trampaExamen": "• Calcular Q usando el área debajo del corte respecto al centroide local de A' en vez del eje neutro GLOBAL de toda la sección (ȳ' siempre se mide al eje neutro total).\n• Confundir b y h en I = b·h³/12: la dimensión elevada al CUBO siempre es la paralela al plano de carga (peralte h), nunca el ancho b.\n• Usar el ancho del patín en lugar del espesor del alma t_w al evaluar τ en el eje neutro de un perfil I o T.\n• En secciones T o L sometidas a M+ y M−, revisar solo un borde y olvidar que σ_max en tensión puede ocurrir en la fibra más lejana aunque |M| sea menor, especialmente en materiales frágiles.\n• Mezclar M en kN·m con I en mm⁴ sin multiplicar por 10⁶ (1 kN·m = 10⁶ N·mm).",
        "aplicacionLab": "En el Laboratorio de Estructuras del CUCEI se ensayan vigas de acero, madera y concreto en flexión de 3 y 4 puntos (norma ASTM C78 / NMX-C-191 para módulo de ruptura del concreto), instrumentadas con galgas en fibras extremas para comprobar la linealidad de Navier y la falla por cortante diagonal cerca de apoyos. En ingeniería estructural define el dimensionamiento de perfiles IR/IPR (manual IMCA / AISC 360) y trabes de madera laminada. Bibliografía: Beer & Johnston (Caps. 4 y 6), Hibbeler (Caps. 6 y 7), Gere & Goodno (Cap. 5)."
      },
      "ejemploResuelto": {
        "titulo": "Viga de madera rectangular a flexión y cortante",
        "enunciado": "Una viga de madera de b = 150 mm y h = 300 mm resiste M = 27 kN·m y V = 60 kN. Calcula σ_max y τ_max.",
        "datos": [
          "b = 150 mm, h = 300 mm",
          "M = 27 × 10⁶ N·mm",
          "V = 60,000 N"
        ],
        "pasos": [
          "Módulo de sección rectangular: S = bh² / 6 = (150 × 300²) / 6 = 2.25 × 10⁶ mm³.",
          "Esfuerzo máximo de flexión: σ_max = M / S = (27 × 10⁶) / (2.25 × 10⁶) = 12.0 MPa.",
          "Área transversal: A = 150 × 300 = 45,000 mm².",
          "Cortante máximo en el eje neutro: τ_max = 1.5 · (V / A) = 1.5 × (60,000 / 45,000) = 2.00 MPa."
        ],
        "resultadoFinal": "σ_max = 12.0 MPa   |   τ_max = 2.00 MPa"
      },
      "ejercicios": [
        {
          "id": "sol-t4-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Esfuerzo máximo de flexión en viga rectangular",
          "enunciado": "Una viga rectangular de b = 200 mm y h = 400 mm resiste M = 64 kN·m.",
          "datos": [
            "b = 200 mm",
            "h = 400 mm",
            "M = 64 kN·m"
          ],
          "pregunta": "Calcula σ_max por flexión en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 12,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Para rectángulo: σ_max = 6M / (bh²)."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "M = 64,000,000 N·mm."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "(6 × 64,000,000) / (200 × 160,000)."
            }
          ],
          "solucion": [
            "S = bh²/6 = 5.333×10⁶ mm³.",
            "σ_max = 64×10⁶ / 5.333×10⁶ = 12.0 MPa."
          ]
        },
        {
          "id": "sol-t4-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Esfuerzo cortante máximo en eje neutro",
          "enunciado": "En la misma viga de 200 mm × 400 mm actúa V = 120 kN junto al apoyo.",
          "datos": [
            "b = 200 mm",
            "h = 400 mm",
            "V = 120 kN"
          ],
          "pregunta": "Calcula τ_max en el eje neutro en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 2.25,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "τ_max = 1.5 · (V / A)."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "V = 120,000 N, A = 80,000 mm²."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "1.5 × (120,000 / 80,000)."
            }
          ],
          "solucion": [
            "τ_prom = 120,000 / 80,000 = 1.50 MPa.",
            "τ_max = 1.5 × 1.50 = 2.25 MPa."
          ]
        },
        {
          "id": "sol-t4-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Función mecánica de patines y alma en perfil I",
          "enunciado": "Al diseñar una viga metálica IPR sometida a flexión y cortante:",
          "datos": [
            "Patines alejados del E.N.",
            "Alma delgada vertical"
          ],
          "pregunta": "¿Cómo se reparten los esfuerzos en una viga perfil I?",
          "opciones": [
            {
              "id": "a",
              "texto": "El alma resiste la flexión y los patines el cortante."
            },
            {
              "id": "b",
              "texto": "Los patines aportan la mayor inercia para flexión y el alma absorbe casi todo el cortante."
            },
            {
              "id": "c",
              "texto": "El cortante τ es máximo en el borde exterior de los patines."
            },
            {
              "id": "d",
              "texto": "Acostar el perfil en H da la misma inercia I."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Flexión",
              "texto": "Material lejos del E.N. maximiza I y S."
            },
            {
              "nivel": 2,
              "titulo": "Cortante",
              "texto": "El ancho t cae bruscamente en el alma, elevando τ."
            },
            {
              "nivel": 3,
              "titulo": "Bordes libres",
              "texto": "En las caras extremas siempre τ = 0."
            }
          ],
          "solucion": [
            "Patines resisten el par de flexión y el alma delgada soporta ~90% del cortante. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t4-q1",
          "pregunta": "Duplicar el peralte h de una viga rectangular multiplica I por:",
          "opciones": [
            "2",
            "4",
            "8",
            "16"
          ],
          "correcta": 2,
          "explicacion": "I = bh³/12 → 2³ = 8."
        },
        {
          "id": "sol-t4-q2",
          "pregunta": "En el eje neutro de una viga simétrica con M y V:",
          "opciones": [
            "σ máximo y τ = 0.",
            "σ = 0 y τ máximo.",
            "Ambos cero.",
            "Ambos máximos."
          ],
          "correcta": 1,
          "explicacion": "En y = 0 se anula σ y Q alcanza su valor máximo."
        },
        {
          "id": "sol-t4-q3",
          "pregunta": "El eje neutro en flexión elástica pura pasa por:",
          "opciones": [
            "h/2 siempre.",
            "El centroide de la sección.",
            "La fibra superior.",
            "El punto de carga."
          ],
          "correcta": 1,
          "explicacion": "Por equilibrio axial ∫σ dA = 0 → ∫y dA = 0."
        },
        {
          "id": "sol-t4-q4",
          "pregunta": "En sección rectangular maciza, τ_max equivale a:",
          "opciones": [
            "V/A",
            "1.33(V/A)",
            "1.50(V/A)",
            "2.00(V/A)"
          ],
          "correcta": 2,
          "explicacion": "τ_max = 3V/(2A) = 1.5(V/A)."
        }
      ]
    },
    {
      "id": "sol-t5",
      "numero": 5,
      "titulo": "Transformación de esfuerzos y Círculo de Mohr",
      "resumen": "Esfuerzos en planos inclinados, esfuerzos principales, cortante máximo y construcción de Mohr.",
      "svg": "<svg viewBox=\"0 0 380 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Círculo de Mohr para esfuerzo plano\"><line x1=\"30\" y1=\"90\" x2=\"355\" y2=\"90\" stroke=\"#64748b\" stroke-width=\"1.5\"/><line x1=\"120\" y1=\"16\" x2=\"120\" y2=\"154\" stroke=\"#64748b\" stroke-width=\"1.5\"/><circle cx=\"210\" cy=\"90\" r=\"54\" fill=\"rgba(56,189,248,0.12)\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><circle cx=\"210\" cy=\"90\" r=\"3.5\" fill=\"#fbbf24\"/><line x1=\"210\" y1=\"90\" x2=\"248\" y2=\"52\" stroke=\"#f59e0b\" stroke-width=\"2\"/><circle cx=\"248\" cy=\"52\" r=\"4\" fill=\"#f59e0b\"/><circle cx=\"264\" cy=\"90\" r=\"4\" fill=\"#10b981\"/><circle cx=\"156\" cy=\"90\" r=\"4\" fill=\"#10b981\"/><text x=\"342\" y=\"84\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">σ</text><text x=\"126\" y=\"25\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">τ</text><text x=\"270\" y=\"84\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">σ₁</text><text x=\"134\" y=\"84\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">σ₂</text><text x=\"200\" y=\"30\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">τ_max = R</text><text x=\"224\" y=\"70\" fill=\"#fbbf24\" font-size=\"10\" font-family=\"monospace\">2θ_p</text></svg>",
      "pieDiagrama": "Círculo de Mohr: centro σ_prom, radio R = τ_max y extremos σ₁, σ₂ con τ = 0.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEn un punto interno de una estructura (como el alma de una viga cerca de un apoyo o un eje sometido a flexión y torsión combinadas), el estado de esfuerzos depende de la orientación del plano de corte que elijamos. Aunque las cargas externas no cambien, girar el elemento diferencial un ángulo θ cambia las componentes normal y cortante (σ_x', σ_y', τ_x'y'). La transformación de esfuerzos y el Círculo de Mohr permiten hallar los esfuerzos extremos que realmente sufre el material —los esfuerzos principales σ₁, σ₂ y el cortante máximo τ_max— y los ángulos exactos de los planos donde ocurren.\n• σ_x, σ_y: esfuerzos normales iniciales que actúan sobre las caras perpendiculares a los ejes x y y [MPa].\n• τ_xy: esfuerzo cortante en el plano xy (por equilibrio de momentos τ_xy = τ_yx) [MPa].\n• θ (theta): ángulo de rotación física del eje x' respecto al eje x [grados o radianes]; en el Círculo de Mohr equivale a un giro de 2θ.\n• σ_prom (centro C): esfuerzo normal promedio = (σ_x + σ_y)/2 [MPa], invariante ante cualquier rotación en el plano (σ_x' + σ_y' = σ_x + σ_y).\n• R: radio del Círculo de Mohr = √[((σ_x − σ_y)/2)² + τ_xy²] [MPa]; representa el esfuerzo cortante máximo EN EL PLANO.\n• σ₁, σ₂: esfuerzos principales en el plano (σ₁ ≥ σ₂), actuando sobre planos principales donde el cortante es estrictamente CERO (τ = 0).\n• τ_max,abs: esfuerzo cortante máximo ABSOLUTO en 3D = (σ_max − σ_min)/2 considerando también el tercer esfuerzo principal σ₃ = 0 en esfuerzo plano.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nSe corta el elemento de esfuerzo plano mediante una cuña triangular inclinada un ángulo θ con área oblicua dA, cara vertical dA·cosθ y cara horizontal dA·senθ. Al imponer equilibrio de fuerzas ΣF_x' = 0 y ΣF_y' = 0 y aplicar identidades de ángulo doble (cos²θ = (1+cos2θ)/2, senθ·cosθ = (sen2θ)/2), se obtienen las ecuaciones paramétricas de transformación. Al eliminar el parámetro 2θ elevando al cuadrado y sumando (σ_x' − σ_prom)² + τ_x'y'² = R², se descubre que el lugar geométrico de todos los posibles pares (σ, τ) es exactamente una circunferencia de centro C(σ_prom, 0) y radio R: el Círculo de Mohr (Otto Mohr, 1882).\nHipótesis obligatorias:\n• Estado de esfuerzo plano (σ_z = τ_xz = τ_yz = 0) en un punto del sólido continuo (elemento infinitesimal sin gradientes internos).\n• Equilibrio estático local (simetría del tensor de esfuerzos: τ_xy = τ_yx).\n• Importante: las ecuaciones de transformación y el Círculo de Mohr son PURAMENTE DE EQUILIBRIO; por lo tanto, son válidas incluso si el material es no lineal, anisótropo o plástico (no dependen de la ley de Hooke).\nCuándo falla o requiere cuidado: si el estado es verdaderamente tridimensional (σ_z ≠ 0) se requieren los tres círculos de Mohr en 3D; además, en esfuerzo plano cuando σ₁ y σ₂ tienen el MISMO signo (ambos en tensión o ambos en compresión), el cortante máximo absoluto NO es R sino σ₁/2 (o |σ₂|/2) fuera del plano.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Esfuerzos normales: tensión (+) y compresión (−).\n• Esfuerzo cortante τ_xy: positivo (+) cuando en la cara +x apunta en dirección +y (y en la cara +y apunta hacia +x).\n• Convención gráfica de Mohr (Beer / Hibbeler): eje horizontal σ (+ derecha) y eje vertical τ (+ HACIA ABAJO para que los giros en el círculo tengan el MISMO sentido antihorario que los giros físicos θ; o si τ se grafica hacia arriba, un par horario en la cara se plotea arriba). Para evitar cualquier confusión, verifica siempre en qué cuadrante está el punto X(σ_x, τ_xy) y gira 2θ en el mismo sentido físico si usas τ+ hacia abajo.\n• Los planos de cortante máximo en el plano están siempre a 45° físicos (90° en Mohr) de los planos principales, y sobre ellos el esfuerzo normal NO es cero sino σ_prom.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Extrae del croquis del elemento diferencial los valores con signo de σ_x, σ_y y τ_xy (verifica cuidadosamente si las flechas en la cara derecha apuntan hacia arriba [+τ_xy] o hacia abajo [−τ_xy]).\n2) Calcula el centro C = σ_prom = (σ_x + σ_y)/2 y el radio R = √[((σ_x − σ_y)/2)² + τ_xy²].\n3) Obtén de inmediato los esfuerzos principales en el plano σ₁ = C + R y σ₂ = C − R, y compara sus signos para verificar si τ_max,abs = R (cuando σ₁ y σ₂ tienen signos opuestos) o τ_max,abs = máx(|σ₁|, |σ₂|)/2 (cuando tienen igual signo).\n4) Para hallar un plano inclinado θ o el ángulo principal θ_p, recuerda SIEMPRE multiplicar por 2 al pasar del elemento físico al Círculo de Mohr (2θ) y dividir entre 2 al regresar del círculo al plano físico.\n5) Comprueba la invariancia: σ_x' + σ_y' debe ser exactamente igual a σ_x + σ_y = σ₁ + σ₂.",
        "formulas": [
          {
            "nombre": "Ecuaciones de transformación de esfuerzo plano",
            "expresion": "σ_x' = (σ_x + σ_y)/2 + [(σ_x − σ_y)/2]·cos(2θ) + τ_xy·sen(2θ)\nτ_x'y' = −[(σ_x − σ_y)/2]·sen(2θ) + τ_xy·cos(2θ)",
            "variables": "σ_x, σ_y, τ_xy: estado inicial de esfuerzos [MPa]; θ: ángulo de giro del plano (+ antihorario desde eje x) [° o rad]; σ_x', τ_x'y': esfuerzos en la cara rotada [MPa]. Invariante: σ_x' + σ_y' = σ_x + σ_y.",
            "equivalenciaIngles": "Idénticas en psi o ksi (1 ksi = 6.8948 MPa); los ángulos son independientes del sistema de unidades."
          },
          {
            "nombre": "Círculo de Mohr: centro, radio, esfuerzos principales y ángulos",
            "expresion": "σ_prom = (σ_x + σ_y) / 2   |   R = √[ ((σ_x − σ_y)/2)² + τ_xy² ]\nσ₁,₂ = σ_prom ± R   |   tan(2θ_p) = (2 · τ_xy) / (σ_x − σ_y)   |   τ_max,plano = R",
            "variables": "σ_prom: abscisa del centro C [MPa]; R: radio del círculo = τ_max en el plano [MPa]; σ₁ ≥ σ₂: esfuerzos principales (τ = 0) [MPa]; θ_p: orientación de planos principales; θ_s = θ_p ± 45°: orientación de planos de cortante máximo en el plano.",
            "equivalenciaIngles": "σ_prom, R, σ₁, σ₂ en psi o ksi. Para 3D (esfuerzo plano con σ₃ = 0): τ_max,abs = máx( |σ₁−σ₂|/2, |σ₁|/2, |σ₂|/2 )."
          }
        ],
        "trampaExamen": "• Olvidar el factor 2 en los ángulos: usar θ en vez de 2θ en el Círculo de Mohr (o no dividir 2θ_p entre 2 al reportar el ángulo físico del plano principal).\n• Omitir el signo negativo de un esfuerzo de compresión (ej. meter σ_y = +40 en lugar de −40 MPa), lo que distorsiona completamente C y R.\n• Confundir τ_max en el plano (R) con τ_max absoluto en 3D cuando σ₁ y σ₂ son ambos positivos o ambos negativos (en ese caso σ₃ = 0 genera un círculo mayor con τ_max,abs = σ₁/2).\n• Suponer que en el plano de esfuerzo cortante máximo el esfuerzo normal es cero: en realidad vale σ_prom y solo es nulo en cortante puro.\n• Usar calculadora en radianes cuando θ está escrito en grados sexagesimales.",
        "aplicacionLab": "El Círculo de Mohr es el puente directo entre el análisis de esfuerzos y las teorías de falla (Tresca, Von Mises para acero dúctil y Mohr-Coulomb para concreto, roca y suelos). En el Laboratorio de Materiales del CUCEI se aplica con rosetas de galgas extensométricas (0°-45°-90°) para transformar deformaciones medidas en esfuerzos principales reales sobre placas, vigas y recipientes a presión, y explica por qué las grietas de cortante en trabes de concreto se inclinan a 45° (tracción diagonal σ₁). Bibliografía: Beer & Johnston (Cap. 7), Hibbeler (Cap. 9), Gere & Goodno (Cap. 7)."
      },
      "ejemploResuelto": {
        "titulo": "Esfuerzos principales en alma de trabe",
        "enunciado": "Un punto tiene σ_x = 60 MPa, σ_y = 0 y τ_xy = 40 MPa. Determina σ₁, σ₂ y τ_max.",
        "datos": [
          "σ_x = +60 MPa",
          "σ_y = 0 MPa",
          "τ_xy = 40 MPa"
        ],
        "pasos": [
          "Centro del círculo: σ_prom = (60 + 0) / 2 = 30 MPa.",
          "Semidiferencia: (60 − 0) / 2 = 30 MPa.",
          "Radio de Mohr: R = √(30² + 40²) = √2500 = 50.0 MPa = τ_max.",
          "Esfuerzos principales: σ₁ = 30 + 50 = +80 MPa y σ₂ = 30 − 50 = −20 MPa."
        ],
        "resultadoFinal": "σ₁ = +80 MPa, σ₂ = −20 MPa   |   τ_max = 50 MPa"
      },
      "ejercicios": [
        {
          "id": "sol-t5-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Esfuerzo principal máximo con Círculo de Mohr",
          "enunciado": "Un punto en esfuerzo plano presenta σ_x = +80 MPa, σ_y = −20 MPa y τ_xy = 40 MPa.",
          "datos": [
            "σ_x = +80 MPa",
            "σ_y = −20 MPa",
            "τ_xy = 40 MPa"
          ],
          "pregunta": "Calcula el esfuerzo principal máximo σ₁ en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 94.03,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.25,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "σ₁ = σ_prom + R."
            },
            {
              "nivel": 2,
              "titulo": "Signos",
              "texto": "σ_x − σ_y = 80 − (−20) = 100 MPa."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "σ_prom = 30, R = √(50² + 40²) = 64.03 → 30 + 64.03."
            }
          ],
          "solucion": [
            "σ_prom = (80 − 20)/2 = 30 MPa.",
            "R = √(50² + 40²) = 64.03 MPa.",
            "σ₁ = 30 + 64.03 = 94.03 MPa."
          ]
        },
        {
          "id": "sol-t5-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Esfuerzo cortante máximo en el plano",
          "enunciado": "Para σ_x = +80 MPa, σ_y = −20 MPa y τ_xy = 40 MPa:",
          "datos": [
            "σ_x = +80 MPa",
            "σ_y = −20 MPa",
            "τ_xy = 40 MPa"
          ],
          "pregunta": "Calcula τ_max en el plano en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 64.03,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "τ_max es igual al radio R."
            },
            {
              "nivel": 2,
              "titulo": "Semidiferencia",
              "texto": "(80 − (−20))/2 = 50 MPa."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "R = √(50² + 40²) = √4100."
            }
          ],
          "solucion": [
            "τ_max = R = √(50² + 40²) = 64.03 MPa."
          ]
        },
        {
          "id": "sol-t5-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Geometría angular del Círculo de Mohr",
          "enunciado": "Respecto a los planos principales y los planos de cortante máximo:",
          "datos": [
            "Planos principales: τ = 0",
            "Cortante máximo: τ = ±R"
          ],
          "pregunta": "¿Qué relación se cumple siempre en el elemento físico?",
          "opciones": [
            {
              "id": "a",
              "texto": "Están girados 90° entre sí en el elemento real."
            },
            {
              "id": "b",
              "texto": "Están girados 45° entre sí y en los de cortante máximo actúa σ = σ_prom."
            },
            {
              "id": "c",
              "texto": "En los de cortante máximo siempre σ = 0."
            },
            {
              "id": "d",
              "texto": "σ₁ siempre es igual a σ_x."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ángulo en Mohr",
              "texto": "Eje horizontal y vértice superior forman 90° en el círculo."
            },
            {
              "nivel": 2,
              "titulo": "Regla 2θ ↔ θ",
              "texto": "90° en el círculo son 45° en el elemento físico."
            },
            {
              "nivel": 3,
              "titulo": "Abscisa del pico",
              "texto": "El punto más alto está sobre el centro σ_prom."
            }
          ],
          "solucion": [
            "Separación de 90° en Mohr = 45° físicos, con esfuerzo normal σ = σ_prom. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t5-q1",
          "pregunta": "En los planos principales, el cortante vale:",
          "opciones": [
            "R",
            "τ_xy",
            "Cero",
            "σ_prom"
          ],
          "correcta": 2,
          "explicacion": "Los planos principales cruzan el eje σ donde τ = 0."
        },
        {
          "id": "sol-t5-q2",
          "pregunta": "¿Qué magnitud es invariante al rotar los ejes?",
          "opciones": [
            "σ_x − σ_y",
            "σ_x + σ_y",
            "τ_xy",
            "σ_x·τ_xy"
          ],
          "correcta": 1,
          "explicacion": "σ_x + σ_y = σ₁ + σ₂ = 2σ_prom es constante."
        },
        {
          "id": "sol-t5-q3",
          "pregunta": "En cortante puro (σ_x = σ_y = 0, τ_xy = 50 MPa), σ₁ y σ₂ valen:",
          "opciones": [
            "50 y 50",
            "+50 y −50 MPa",
            "100 y 0",
            "0 y 0"
          ],
          "correcta": 1,
          "explicacion": "Centro = 0 y R = 50 → ±50 MPa a 45°."
        },
        {
          "id": "sol-t5-q4",
          "pregunta": "Un giro de 30° en el elemento físico equivale en Mohr a:",
          "opciones": [
            "15°",
            "30°",
            "60°",
            "90°"
          ],
          "correcta": 2,
          "explicacion": "2θ = 2(30°) = 60°."
        }
      ]
    },
    {
      "id": "sol-t6",
      "numero": 6,
      "titulo": "Pandeo en columnas (carga crítica de Euler)",
      "resumen": "Inestabilidad elástica de columnas esbeltas, longitud efectiva KL y relación de esbeltez.",
      "svg": "<svg viewBox=\"0 0 380 165\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pandeo elástico de columnas según condiciones de apoyo\"><line x1=\"85\" y1=\"28\" x2=\"85\" y2=\"140\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/><path d=\"M85 28 Q112 84 85 140\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/><circle cx=\"85\" cy=\"28\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"85\" cy=\"140\" r=\"4\" fill=\"#fbbf24\"/><line x1=\"85\" y1=\"4\" x2=\"85\" y2=\"20\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><polygon points=\"85,24 80,15 90,15\" fill=\"#f59e0b\"/><text x=\"58\" y=\"156\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">K=1.0</text><line x1=\"200\" y1=\"28\" x2=\"200\" y2=\"140\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/><path d=\"M200 140 Q202 82 232 28\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/><rect x=\"184\" y=\"140\" width=\"32\" height=\"8\" fill=\"#64748b\"/><text x=\"176\" y=\"158\" fill=\"#fcd34d\" font-size=\"11\" font-family=\"monospace\">K=2.0</text><line x1=\"305\" y1=\"28\" x2=\"305\" y2=\"140\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/><path d=\"M305 28 C305 56 325 62 325 84 C325 106 305 112 305 140\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"3\"/><rect x=\"289\" y=\"20\" width=\"32\" height=\"8\" fill=\"#64748b\"/><rect x=\"289\" y=\"140\" width=\"32\" height=\"8\" fill=\"#64748b\"/><text x=\"282\" y=\"158\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">K=0.5</text></svg>",
      "pieDiagrama": "Modos de pandeo de Euler según apoyos: biarticulada (K=1), voladizo (K=2), biempotrada (K=0.5).",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nUna columna esbelta sometida a compresión axial no suele fallar por aplastamiento del material (fluencia σ_y), sino por una inestabilidad geométrica repentina llamada PANDEO: al alcanzar la carga crítica de Euler P_cr, la columna se curva lateralmente de manera súbita y colapsa aunque el esfuerzo axial promedio σ_cr = P_cr/A esté muy por debajo de σ_y. Es el mismo fenómeno que ocurre al comprimir una regla de plástico entre tus manos.\n• P_cr: carga axial crítica de pandeo elástico de Euler [N o kN], máxima fuerza de compresión que la columna mantiene en equilibrio recto estable.\n• E: módulo de elasticidad longitudinal del material [Pa o MPa]. Nota crucial: el pandeo elástico depende de la RIGIDEZ E, NO de la resistencia σ_y.\n• I_min: momento de inercia MÍNIMO de la sección transversal respecto a sus ejes principales centroidales [m⁴ o mm⁴] (a menos que haya arriostramientos laterales distintos en cada eje, la columna siempre pandea alrededor del eje débil de menor I).\n• L: longitud real no arriostrada de la columna entre apoyos [m o mm].\n• K: factor de longitud efectiva (adimensional) que depende de las condiciones de apoyo en los extremos: articulada-articulada K = 1.0; empotrada-libre (asta) K = 2.0; empotrada-articulada K = 0.7 (teórico 0.699); empotrada-empotrada K = 0.5.\n• L_e = K·L: longitud efectiva de pandeo (distancia entre dos puntos de inflexión consecutivos de la curva pandeada) [m o mm].\n• r = √(I / A): radio de giro de la sección transversal [m o mm].\n• λ = K·L / r: relación de esbeltez efectiva (adimensional); a mayor esbeltez, menor es el esfuerzo crítico σ_cr.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nConsiderando una columna biarticulada ligeramente flexionada con desplazamiento lateral v(x) bajo una carga axial P, el momento flexionante de segundo orden en la sección x es M(x) = −P·v(x). Sustituyendo en la ecuación diferencial de la elástica EI·v''(x) = M(x) se obtiene la EDO homogénea v''(x) + (P/EI)·v(x) = 0, cuya solución general es v(x) = C₁·sen(kx) + C₂·cos(kx) con k = √(P/EI). Al aplicar condiciones de frontera v(0) = 0 ⇒ C₂ = 0 y v(L) = 0 ⇒ C₁·sen(kL) = 0; para solución no trivial (pandeo, C₁ ≠ 0) se exige kL = n·π. El primer modo (menor carga, n = 1) da P_cr = π²·E·I / L². Generalizando con L_e = K·L y dividiendo entre A = I/r² se llega a σ_cr = π²·E / (KL/r)².\nHipótesis obligatorias:\n• Columna perfectamente recta, prismática y con carga estrictamente centroidal (sin excentricidad inicial ni imperfecciones geométricas).\n• Material homogéneo, isótropo y elástico lineal: σ_cr = P_cr/A DEBE ser menor o igual al límite de proporcionalidad/fluencia σ_y (pandeo elástico).\n• Apoyos ideales sin fricción y sin pandeo local de placas/patines.\nCuándo falla el modelo: si la columna es corta o intermedia (KL/r < λ_c = √(π²·E / σ_y), donde la fórmula de Euler predice σ_cr > σ_y), la columna fluye o sufre pandeo INELÁSTICO (módulo tangente E_t) antes de alcanzar la carga de Euler; en ese rango se usan curvas de diseño normativas (AISC 360 / NTC-Acero) o la fórmula de la secante si hay excentricidad.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• P_cr y σ_cr representan magnitudes de COMPRESIÓN (un tirante en tensión nunca pandea).\n• Eje crítico con arriostramientos diferentes: si existen distintos factores K_x·L_x y K_y·L_y en los planos principales, debe calcularse la esbeltez efectiva en AMBOS ejes, (K_x·L_x/r_x) y (K_y·L_y/r_y); gobierna la MAYOR relación de esbeltez (que produce el menor σ_cr).\n• Restricción de esbeltez crítica: verificar siempre σ_cr ≤ σ_y; el límite elástico ocurre en (KL/r)_crit = π·√(E/σ_y) (para acero A36 con E = 200 GPa y σ_y = 250 MPa, λ_crit ≈ 89).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica las condiciones de apoyo en ambos extremos para CADA plano principal (x y y) y asigna los factores K (1.0, 2.0, 0.7 o 0.5).\n2) Calcula A, I_x, I_y y los radios de giro r_x = √(I_x/A) y r_y = √(I_y/A); si los apoyos son iguales en ambos planos, usa directamente I_min.\n3) Evalúa la relación de esbeltez máxima λ_max = máx(K_x·L_x/r_x, K_y·L_y/r_y).\n4) Calcula σ_cr = π²·E / λ_max² y VERIFICA si σ_cr ≤ σ_y; si resulta mayor que σ_y, el pandeo elástico de Euler no gobierna (falla por fluencia/pandeo inelástico).\n5) Obtén P_cr = σ_cr·A (o P_cr = π²·E·I/(KL)²) y aplica el factor de seguridad FS si se pide carga permisible P_adm = P_cr / FS.",
        "formulas": [
          {
            "nombre": "Carga crítica y esfuerzo crítico de pandeo elástico de Euler",
            "expresion": "P_cr = (π² · E · I) / (K · L)²   |   σ_cr = P_cr / A = (π² · E) / (K · L / r)²   |   r = √(I / A)",
            "variables": "P_cr: carga crítica de pandeo [N]; E: módulo de Young [MPa = N/mm²]; I: momento de inercia del eje crítico [mm⁴]; K: factor de longitud efectiva (1.0 biarticulada, 2.0 voladizo, 0.7 empotrada-articulada, 0.5 biempotrada); L: longitud no arriostrada [mm]; r: radio de giro [mm]; KL/r: relación de esbeltez [adim.].",
            "equivalenciaIngles": "E en ksi (29,000 ksi acero); I en in⁴; L en in (NO en ft); r en in ⇒ P_cr en kip y σ_cr en ksi."
          },
          {
            "nombre": "Límite de esbeltez elástica y carga admisible",
            "expresion": "(KL / r)_crit = π · √(E / σ_y)   |   P_adm = P_cr / FS   (válido si σ_cr ≤ σ_y)",
            "variables": "(KL/r)_crit: esbeltez mínima para pandeo puramente elástico [adim.]; σ_y: esfuerzo de fluencia [MPa]; FS: factor de seguridad [adim., típico 1.67–2.5]; P_adm: carga axial permisible en compresión [N o kN].",
            "equivalenciaIngles": "Con E = 29,000 ksi y F_y = 36 ksi ⇒ λ_crit ≈ 89.2; con F_y = 50 ksi ⇒ λ_crit ≈ 75.7."
          }
        ],
        "trampaExamen": "• Usar I_max en lugar de I_min en una sección rectangular o perfil I sin arriostramiento intermedio (el pandeo siempre busca el camino de menor rigidez).\n• Olvidar elevar al cuadrado el factor K en el denominador (K·L)²: en una columna empotrada-libre (K = 2), K² = 4 reduce P_cr a la cuarta parte; en una biempotrada (K = 0.5), K² = 0.25 multiplica P_cr por 4.\n• Aceptar un resultado de Euler con σ_cr > σ_y sin advertir que el material fluye antes de pandear elásticamente.\n• Creer que cambiar acero A36 por acero de alta resistencia (mayor σ_y pero igual E = 200 GPa) aumenta la carga crítica de Euler en columnas muy esbeltas: NO cambia P_cr porque E es prácticamente idéntico.\n• Mezclar L en metros con I en mm⁴ (recuerda 1 m = 1000 mm, y al cuadrado es 10⁶).",
        "aplicacionLab": "En el Laboratorio de Estructuras del CUCEI se ensayan puntales esbeltos de acero y aluminio con distintos apoyos (cuchillas para K = 1, mordazas rígidas para K = 0.5) registrando la carga de bifurcación y el desplazamiento lateral con deformímetros. En diseño profesional, las normas AISC 360 (Cap. E) y NTC-CDMX Acero utilizan directamente el esfuerzo elástico de Euler F_e = π²E/(KL/r)² como base para la curva de pandeo flexional y el diseño de columnas, contravientos y puntales de cimbra. Bibliografía: Beer & Johnston (Cap. 10), Hibbeler (Cap. 13), Gere & Goodno (Cap. 11)."
      },
      "ejemploResuelto": {
        "titulo": "Puntal tubular biarticulado de cimbra",
        "enunciado": "Un puntal metálico biarticulado (K = 1.0) de L = 3.0 m, E = 200 GPa e I_min = 1.2×10⁶ mm⁴ trabaja a compresión. Calcula P_cr en kN.",
        "datos": [
          "L = 3.0 m, K = 1.0",
          "E = 200×10⁹ N/m²",
          "I_min = 1.2×10⁻⁶ m⁴"
        ],
        "pasos": [
          "Convertimos I_min = 1.2×10⁶ mm⁴ = 1.2×10⁻⁶ m⁴.",
          "Aplicamos Euler: P_cr = [π² × (200×10⁹) × (1.2×10⁻⁶)] / 3.0².",
          "P_cr = (9.8696 × 240,000) / 9 = 263,189 N = 263.2 kN."
        ],
        "resultadoFinal": "P_cr = 263.2 kN"
      },
      "ejercicios": [
        {
          "id": "sol-t6-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Columna biarticulada de acero",
          "enunciado": "Columna de acero articulada-articulada (K = 1.0), L = 4.0 m, E = 200 GPa, I_min = 4.2×10⁶ mm⁴.",
          "datos": [
            "L = 4.0 m, K = 1.0",
            "E = 200 GPa",
            "I_min = 4.2×10⁶ mm⁴"
          ],
          "pregunta": "Calcula la carga crítica de Euler P_cr en kN.",
          "unidad": "kN",
          "respuestaCorrecta": 518.15,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "P_cr = π²·E·I_min / (KL)²."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "I_min = 4.2×10⁻⁶ m⁴, E = 200×10⁹ Pa."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "π² × 840,000 / 16 N → divide entre 1000."
            }
          ],
          "solucion": [
            "P_cr = [π²(200×10⁹)(4.2×10⁻⁶)] / 16 = 518,154 N = 518.15 kN."
          ]
        },
        {
          "id": "sol-t6-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Poste empotrado-libre de aluminio",
          "enunciado": "Poste cuadrado de aluminio 60×60 mm, L = 2.50 m, E = 70 GPa, empotrado abajo y libre arriba (K = 2.0).",
          "datos": [
            "b = h = 60 mm",
            "L = 2.50 m, K = 2.0",
            "E = 70 GPa"
          ],
          "pregunta": "Calcula P_cr en kN.",
          "unidad": "kN",
          "respuestaCorrecta": 29.85,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.3,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Inercia",
              "texto": "I = 60⁴/12 = 1.08×10⁶ mm⁴ = 1.08×10⁻⁶ m⁴."
            },
            {
              "nivel": 2,
              "titulo": "Longitud efectiva",
              "texto": "KL = 2.0 × 2.50 = 5.0 m."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "π²(70×10⁹)(1.08×10⁻⁶) / 25 N."
            }
          ],
          "solucion": [
            "I = 1.08×10⁻⁶ m⁴, KL = 5.0 m.",
            "P_cr = 29,846 N = 29.85 kN."
          ]
        },
        {
          "id": "sol-t6-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Cambio de grado de acero ante pandeo elástico",
          "enunciado": "Una columna larga de acero A36 (Fy = 250 MPa) falla por pandeo elástico; se propone cambiarla al mismo perfil pero en acero grado 50 (Fy = 345 MPa).",
          "datos": [
            "Ambos aceros: E = 200 GPa",
            "Mismo perfil, L y K"
          ],
          "pregunta": "¿Qué sucede con P_cr?",
          "opciones": [
            {
              "id": "a",
              "texto": "Aumenta 38% proporcional a Fy."
            },
            {
              "id": "b",
              "texto": "No cambia porque E es idéntico; conviene aumentar I_min o arriostrar a media altura."
            },
            {
              "id": "c",
              "texto": "Disminuye al subir Fy."
            },
            {
              "id": "d",
              "texto": "Se duplica."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Variables de Euler",
              "texto": "Fy no aparece en la fórmula de Euler."
            },
            {
              "nivel": 2,
              "titulo": "Módulo E",
              "texto": "Todos los aceros estructurales tienen E ≈ 200 GPa."
            },
            {
              "nivel": 3,
              "titulo": "Solución real",
              "texto": "Aumentar I_min o reducir KL sí incrementa P_cr."
            }
          ],
          "solucion": [
            "Como E, I y KL no cambian, P_cr permanece idéntica. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t6-q1",
          "pregunta": "Arriostrar a media altura una columna biarticulada (L → L/2) multiplica P_cr por:",
          "opciones": [
            "2",
            "4",
            "0.5",
            "1"
          ],
          "correcta": 1,
          "explicacion": "(L/2)² = L²/4 en el denominador → ×4."
        },
        {
          "id": "sol-t6-q2",
          "pregunta": "K = 0.5 corresponde a columna:",
          "opciones": [
            "Art-art",
            "Emp-libre",
            "Emp-art",
            "Emp-emp"
          ],
          "correcta": 3,
          "explicacion": "Biempotrada tiene puntos de inflexión a L/4 de cada extremo."
        },
        {
          "id": "sol-t6-q3",
          "pregunta": "Una columna rectangular sin arriostramientos pandea alrededor del eje de:",
          "opciones": [
            "Mayor I",
            "Menor I (eje débil)",
            "45°",
            "Cualquier eje"
          ],
          "correcta": 1,
          "explicacion": "Siempre cede primero el eje de menor rigidez I_min."
        },
        {
          "id": "sol-t6-q4",
          "pregunta": "Euler deja de aplicar cuando:",
          "opciones": [
            "σ_cr supera el límite proporcional/fluencia.",
            "L es grande.",
            "Es acero.",
            "K = 1."
          ],
          "correcta": 0,
          "explicacion": "En columnas cortas el material fluye antes de pandear elásticamente."
        }
      ]
    },
    {
      "id": "sol-t7",
      "numero": 7,
      "titulo": "Concentración de esfuerzos",
      "resumen": "Elevación local de esfuerzos en barrenos, filetes y entallas mediante el factor geométrico Kt.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Placa a tensión con barreno central y pico de esfuerzo\"><rect x=\"65\" y=\"32\" width=\"250\" height=\"90\" rx=\"4\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/><circle cx=\"190\" cy=\"77\" r=\"22\" fill=\"#0b1120\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/><path d=\"M85 45 H145 Q172 45 190 42 Q208 45 235 45 H295\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/><path d=\"M85 109 H145 Q172 109 190 112 Q208 109 235 109 H295\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.3\" stroke-dasharray=\"4 3\"/><line x1=\"18\" y1=\"77\" x2=\"58\" y2=\"77\" stroke=\"#f59e0b\" stroke-width=\"3\"/><polygon points=\"14,77 25,71 25,83\" fill=\"#f59e0b\"/><line x1=\"322\" y1=\"77\" x2=\"362\" y2=\"77\" stroke=\"#f59e0b\" stroke-width=\"3\"/><polygon points=\"366,77 355,71 355,83\" fill=\"#f59e0b\"/><text x=\"150\" y=\"22\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">σ_max = Kt · σ_nom</text><text x=\"158\" y=\"142\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">A_net = (w − d)·t</text></svg>",
      "pieDiagrama": "Flujo de esfuerzos rodeando un barreno: el esfuerzo local se dispara en los bordes del agujero.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLas fórmulas elementales σ = P/A, τ = Tc/J y σ = Mc/I asumen que el esfuerzo se distribuye suavemente en barras prismáticas uniformes. Sin embargo, toda pieza real tiene discontinuidades geométricas (barrenos para tornillos, ranuras, muescas, cuñeros o cambios bruscos de ancho con filetes). Al pasar por un estrechamiento abrupto, las \"líneas de flujo de fuerza\" se apiñan en el borde de la discontinuidad, disparando un pico localizado de esfuerzo σ_max mucho mayor que el esfuerzo promedio en la sección reducida σ_nom.\n• σ_nom: esfuerzo nominal calculado con las fórmulas elementales usando la sección NETA o reducida en la zona de la discontinuidad [MPa].\n• σ_max: esfuerzo pico real localizado en el borde del barreno, muesca o filete [MPa].\n• K_t: factor teórico (geométrico) de concentración de esfuerzos = σ_max / σ_nom (adimensional, siempre K_t ≥ 1.0). Depende ÚNICAMENTE de las relaciones geométricas (r/d, d/w, D/d) y del tipo de carga (axial, flexión o torsión), NO del material ni de las unidades.\n• A_net: área transversal neta descontando el orificio o reducción (ej. en placa plana con barreno central de diámetro d, ancho w y espesor t: A_net = (w − d)·t) [mm²].\n• r: radio de filete o radio de la muesca/barreno [mm]; cuanto menor es r (esquina más afilada), mayor es K_t (en una grieta aguda r → 0, K_t → ∞ teóricamente).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEl factor K_t proviene de soluciones exactas de la Teoría Matemática de la Elasticidad (ej. solución de Kirsch para un orificio circular en placa infinita sometida a tensión uniaxial, donde en el borde del barreno σ_max = 3·σ_∞ ⇒ K_t = 3.0), análisis fotoelástico y simulaciones por Elementos Finitos (MEF). Las gráficas experimentales (Peterson, Beer, Hibbeler) condensan K_t en curvas adimensionales según r/d y w/d.\nHipótesis obligatorias:\n• Comportamiento estrictamente ELÁSTICO LINEAL (σ_max ≤ σ_y) en todo el entorno de la discontinuidad.\n• Carga estática o cíclica en régimen elástico; geometría exactamente coincidente con la gráfica empleada.\nCuándo falla el modelo (y distinción dúctil vs. frágil):\n• En materiales FRÁGILES (hierro fundido, vidrio, concreto sin reforzar) y en materiales DÚCTILES bajo CARGA CÍCLICA / FATIGA, el pico K_t·σ_nom controla directamente la fractura y JAMÁS puede ignorarse.\n• En materiales DÚCTILES bajo carga ESTÁTICA creciente, cuando el pico alcanza σ_y se produce fluencia localizada y redistribución plástica del esfuerzo hacia el resto de la sección neta, suavizando el efecto de K_t hasta que toda el área neta fluye (por eso en diseño estático dúctil suele revisarse P_y = σ_y·A_net, aunque para servicio/fatiga siempre se aplica K_t).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• K_t es siempre positivo y ≥ 1.0; conserva el signo de σ_nom (+ tensión, − compresión).\n• REGLA CRÍTICA DE DEFINICIÓN DE σ_nom: cada gráfica de K_t especifica en su propio recuadro con qué sección está definido σ_nom (normalmente la sección NETA o menor: A_net = (w−d)·t en barra con barreno, d·t en placa con filetes, h_net en viga con muescas). Nunca mezcles un K_t basado en área neta con un σ_nom calculado con área bruta.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica el tipo de solicitación (axial, flexión o torsión) y la geometría exacta de la discontinuidad (barreno, filete, ranura).\n2) Calcula las razones geométricas adimensionales requeridas por la gráfica (ej. r/d y D/d o d/w) verificando que todas las dimensiones estén en las mismas unidades (mm/mm).\n3) Lee K_t en la gráfica o tabla correspondiente (interpolando si es necesario).\n4) Calcula σ_nom usando EXACTAMENTE la fórmula de sección reducida/neta indicada para esa gráfica (A_net, S_net o J_net).\n5) Multiplica σ_max = K_t · σ_nom y compáralo con σ_adm o σ_y; si σ_max > σ_y en material dúctil bajo carga estática, indica que existe fluencia localizada en el borde.",
        "formulas": [
          {
            "nombre": "Factor de concentración de esfuerzos (axial, flexión y torsión)",
            "expresion": "σ_max = K_t · σ_nom   |   τ_max = K_ts · τ_nom\nPlaca con barreno (axial): A_net = (w − d) · t   ⇒   σ_nom = P / [(w − d) · t]",
            "variables": "σ_max, τ_max: esfuerzo pico en la discontinuidad [MPa]; K_t, K_ts: factor geométrico de concentración de esfuerzos [adim., ≥ 1]; σ_nom, τ_nom: esfuerzo nominal en la sección reducida [MPa]; w: ancho total [mm]; d: diámetro del barreno o ancho menor [mm]; t: espesor [mm].",
            "equivalenciaIngles": "K_t es adimensional (idéntico en SI e Inglés). Con P [lb o kip], w, d, t [in] ⇒ σ_nom y σ_max en psi o ksi."
          },
          {
            "nombre": "Esfuerzo nominal en cambios de sección (flexión y torsión con filetes)",
            "expresion": "Flexión placa con filetes: σ_nom = (6 · M) / (t · d²)   |   Torsión eje escalonado: τ_nom = (16 · T) / (π · d³)",
            "variables": "M: momento flexionante [N·mm]; T: torque interno [N·mm]; d: peralte o diámetro de la sección MENOR junto al filete [mm]; t: espesor de la placa [mm]; r: radio del filete usado para entrar a la gráfica de K_t con r/d y D/d.",
            "equivalenciaIngles": "M en lb·in, T en lb·in, d y t en in ⇒ σ_nom, τ_nom en psi."
          }
        ],
        "trampaExamen": "• Calcular σ_nom con el área bruta A_bruta = w·t en vez del área neta A_net = (w − d)·t: subestima gravemente σ_max y contradice la definición de la gráfica.\n• Confundir el diámetro del barreno d con su radio r al formar la relación r/d o d/w para entrar a las tablas de K_t.\n• Usar la dimensión mayor D en lugar de la menor d en el denominador de σ_nom en barras o ejes con filetes.\n• Ignorar el factor K_t en elementos sometidos a vibración o fatiga (puentes metálicos, flechas de bombas, grúas) asumiendo que por ser acero dúctil no importa: en fatiga las grietas nacen exactamente en el punto K_t·σ_nom.",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI y en análisis experimental se visualiza la concentración de esfuerzos mediante fotoelasticidad (franjas isocromáticas alrededor de barrenos y muescas) y galgas en probetas ranuradas. En obras civiles es fundamental en conexiones atornilladas de puentes metálicos sometidos a fatiga vehicular (AASHTO / AISC 360 Apéndice 3), aberturas en vigas de acero, marcos con esquinas reentrantes y diseño de transiciones suaves con radios de filete amplios para reducir K_t. Bibliografía: Beer & Johnston (Caps. 2, 3 y 4), Hibbeler (Caps. 4, 5 y 6), Gere & Goodno (Caps. 2 y 5)."
      },
      "ejemploResuelto": {
        "titulo": "Placa metálica perforada para conexión atornillada",
        "enunciado": "Una placa de acero de ancho w = 100 mm y espesor t = 10 mm tiene un barreno central de diámetro d = 20 mm. Soporta P = 60 kN y la gráfica arroja Kt = 2.50. Calcula σ_max.",
        "datos": [
          "w = 100 mm, t = 10 mm, d = 20 mm",
          "P = 60 kN = 60,000 N",
          "Kt = 2.50 (para d/w = 0.20)"
        ],
        "pasos": [
          "Calculamos el área neta en la sección del barreno: A_net = (100 − 20) × 10 = 800 mm².",
          "Determinamos el esfuerzo nominal promedio: σ_nom = 60,000 / 800 = 75.0 MPa.",
          "Multiplicamos por el factor geométrico: σ_max = 2.50 × 75.0 = 187.5 MPa."
        ],
        "resultadoFinal": "σ_nom = 75.0 MPa   |   σ_max = 187.5 MPa"
      },
      "ejercicios": [
        {
          "id": "sol-t7-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Pico de esfuerzo en placa con barreno",
          "enunciado": "Una placa plana de w = 80 mm y t = 12 mm presenta un barreno central de d = 16 mm (Kt = 2.52) bajo carga axial P = 50 kN.",
          "datos": [
            "w = 80 mm, t = 12 mm",
            "d = 16 mm",
            "P = 50 kN",
            "Kt = 2.52"
          ],
          "pregunta": "Calcula el esfuerzo máximo σ_max en el borde del barreno en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 164.06,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "σ_max = Kt · (P / A_net) con A_net = (w − d) · t."
            },
            {
              "nivel": 2,
              "titulo": "Área neta",
              "texto": "A_net = (80 − 16) × 12 = 768 mm²."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "σ_nom = 50,000 / 768 = 65.10 MPa → multiplica por 2.52."
            }
          ],
          "solucion": [
            "A_net = (80 − 16) × 12 = 768 mm².",
            "σ_nom = 50,000 / 768 = 65.104 MPa.",
            "σ_max = 2.52 × 65.104 = 164.06 MPa."
          ]
        },
        {
          "id": "sol-t7-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Carga admisible en barra con filete de transición",
          "enunciado": "Una placa escalonada (espesor t = 10 mm) reduce su ancho de 60 mm a 40 mm mediante un filete con Kt = 1.85. El esfuerzo permisible del material es 148 MPa.",
          "datos": [
            "Ancho menor d = 40 mm, espesor t = 10 mm",
            "Kt = 1.85",
            "σ_perm = 148 MPa"
          ],
          "pregunta": "Calcula la carga axial máxima permisible P_max en kN.",
          "unidad": "kN",
          "respuestaCorrecta": 32,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Despeje",
              "texto": "σ_nom,max = σ_perm / Kt y P_max = σ_nom,max · A_min."
            },
            {
              "nivel": 2,
              "titulo": "Área mínima",
              "texto": "A_min = 40 × 10 = 400 mm²."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "σ_nom,max = 148 / 1.85 = 80 MPa → P_max = 80 × 400 N."
            }
          ],
          "solucion": [
            "σ_nom,max = 148 / 1.85 = 80.0 MPa.",
            "P_max = 80.0 × (40 × 10) = 32,000 N = 32.0 kN."
          ]
        },
        {
          "id": "sol-t7-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Materiales dúctiles vs. frágiles ante concentración de esfuerzos",
          "enunciado": "Comparas una placa con barreno de acero dúctil (A36) frente a una de vidrio o hierro fundido frágil bajo carga estática gradual.",
          "datos": [
            "Acero dúctil: gran fluencia plástica",
            "Material frágil: fractura sin fluencia"
          ],
          "pregunta": "¿Qué comportamiento ocurre al acercarse a la falla estática?",
          "opciones": [
            {
              "id": "a",
              "texto": "El factor Kt destruye igual a ambos materiales bajo carga estática."
            },
            {
              "id": "b",
              "texto": "En el acero dúctil, la fluencia local redistribuye esfuerzos suavizando el pico; en el material frágil la grieta se propaga súbitamente al llegar σ_max a σ_u."
            },
            {
              "id": "c",
              "texto": "Aumentar el radio de filete r aumenta el factor Kt."
            },
            {
              "id": "d",
              "texto": "Kt solo depende de E y nunca de la geometría."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Redistribución plástica",
              "texto": "Cuando la fibra del borde fluye en acero dúctil, transfiere carga a las fibras vecinas."
            },
            {
              "nivel": 2,
              "titulo": "Fractura frágil",
              "texto": "Un material frágil no cede plásticamente: rompe apenas el pico local alcanza σ_u."
            },
            {
              "nivel": 3,
              "titulo": "Geometría",
              "texto": "Mayor radio de filete suaviza la transición y REDUCE Kt."
            }
          ],
          "solucion": [
            "En carga estática, la ductilidad redistribuye esfuerzos tras fluencia local, mientras que los frágiles (y los dúctiles bajo fatiga cíclica) son críticos ante Kt. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t7-q1",
          "pregunta": "Para reducir Kt en un cambio de sección de una pieza metálica conviene:",
          "opciones": [
            "Hacer esquina viva a 90°.",
            "Aumentar el radio de curvatura del filete r.",
            "Hacer un agujero adicional.",
            "Disminuir el espesor."
          ],
          "correcta": 1,
          "explicacion": "Transiciones más suaves reducen drásticamente el factor Kt."
        },
        {
          "id": "sol-t7-q2",
          "pregunta": "El esfuerzo nominal σ_nom en una placa con agujero se calcula con:",
          "opciones": [
            "El área bruta w·t.",
            "El área neta (w − d)·t.",
            "El área del agujero.",
            "El perímetro."
          ],
          "correcta": 1,
          "explicacion": "Siempre se divide P entre el área neta resistente mínima."
        },
        {
          "id": "sol-t7-q3",
          "pregunta": "¿De qué depende principalmente el factor Kt en rango elástico?",
          "opciones": [
            "Del peso específico.",
            "Únicamente de la geometría de la discontinuidad y tipo de carga.",
            "De la temperatura.",
            "Del color del recubrimiento."
          ],
          "correcta": 1,
          "explicacion": "Kt es un factor puramente geométrico en elasticidad lineal."
        }
      ]
    },
    {
      "id": "sol-t8",
      "numero": 8,
      "titulo": "Esfuerzos térmicos y deformación por temperatura",
      "resumen": "Dilatación lineal libre, restricciones hiperestáticas y cálculo de esfuerzos por cambios de temperatura ΔT.",
      "svg": "<svg viewBox=\"0 0 380 150\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Barra restringida sometida a incremento de temperatura\"><rect x=\"30\" y=\"28\" width=\"18\" height=\"94\" fill=\"#334155\"/><rect x=\"332\" y=\"28\" width=\"18\" height=\"94\" fill=\"#334155\"/><rect x=\"48\" y=\"54\" width=\"284\" height=\"42\" fill=\"#0f2942\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/><line x1=\"60\" y1=\"75\" x2=\"105\" y2=\"75\" stroke=\"#fb7185\" stroke-width=\"2.5\"/><polygon points=\"56,75 68,69 68,81\" fill=\"#fb7185\"/><line x1=\"320\" y1=\"75\" x2=\"275\" y2=\"75\" stroke=\"#fb7185\" stroke-width=\"2.5\"/><polygon points=\"324,75 312,69 312,81\" fill=\"#fb7185\"/><text x=\"150\" y=\"79\" fill=\"#fde68a\" font-size=\"12\" font-family=\"monospace\">+ΔT  →  σ_T = −EαΔT</text><text x=\"135\" y=\"132\" fill=\"#94a3b8\" font-size=\"11\" font-family=\"monospace\">δ_T + δ_P = 0 (empotrada)</text></svg>",
      "pieDiagrama": "Al impedir la dilatación libre δ_T = αLΔT aparecen esfuerzos de compresión en la barra.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nCuando cambia la temperatura de un sólido estructural (ej. un puente de acero o losa de concreto entre la madrugada fría y el mediodía soleado), la agitación térmica de sus átomos provoca expansión al calentarse o contracción al enfriarse. Si el elemento puede moverse libremente (apoyos deslizantes o juntas de dilatación), cambia de longitud sin generar ningún esfuerzo interno. Pero si sus extremos están restringidos (empotramientos, rieles continuos o elementos de distinto material unidos entre sí), la deformación impedida se transforma en esfuerzos térmicos muy elevados que pueden pandear o fisurar la estructura.\n• ΔT = T_final − T_inicial: cambio de temperatura respecto a la temperatura de montaje/referencia [°C o K; recuerda que 1 Δ°C = 1 ΔK].\n• α (alfa): coeficiente lineal de dilatación térmica del material [1/°C o °C⁻¹]; indica cuánta deformación unitaria ocurre por cada grado Celsius de incremento (acero estructural α ≈ 11.7–12×10⁻⁶ /°C; concreto normal α ≈ 10–11×10⁻⁶ /°C; aluminio α ≈ 23×10⁻⁶ /°C).\n• ε_T = α·ΔT: deformación unitaria térmica libre (adimensional).\n• δ_T = α·L·ΔT: alargamiento o acortamiento térmico libre que tendría la barra sin restricciones [m o mm].\n• δ_P = (P·L)/(A·E): deformación elástica debida a la fuerza de reacción mecánica P ejercida por los apoyos [m o mm].\n• g (o holgura): claro o junta libre inicial antes de que la barra haga contacto con un tope rígido [m o mm].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nPor el principio de superposición lineal (pequeñas deformaciones elásticas), la deformación unitaria total es la suma de la componente térmica y la mecánica: ε_total = ε_T + ε_mec = α·ΔT + σ/E. Multiplicando por L se obtiene la ecuación de compatibilidad fundamental: δ_total = δ_T + δ_P = α·L·ΔT + (P·L)/(A·E).\n• Caso 1 (barra libre): P = 0 ⇒ σ_T = 0 y δ_total = α·L·ΔT.\n• Caso 2 (empotramiento rígido total, δ_total = 0): α·L·ΔT + (P·L)/(A·E) = 0 ⇒ σ_T = P/A = −E·α·ΔT (¡notable: independiente de la longitud L y del área A!).\n• Caso 3 (tope con holgura inicial g): si δ_T ≤ g, no hay contacto y σ = 0; si δ_T > g, entonces δ_total = g ⇒ α·L·ΔT + (P·L)/(A·E) = g.\nHipótesis obligatorias:\n• Cambio de temperatura ΔT uniforme en la sección transversal (si existe gradiente térmico entre cara superior e inferior, aparece curvatura por flexión térmica).\n• Propiedades E y α constantes en el rango de temperatura analizado y comportamiento elástico lineal (|σ_T| ≤ σ_y).\n• Apoyos rígidos (si el apoyo es elástico con rigidez k_apoyo, incluir su desplazamiento P/k_apoyo en la compatibilidad).\nCuándo falla el modelo: en incendios severos (> 400 °C en acero) donde E y σ_y caen drásticamente, o si el esfuerzo térmico en compresión supera la carga crítica de pandeo de Euler (típico en vías férreas y pavimentos rígidos sin juntas).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Calentamiento (ΔT > 0): δ_T > 0 (expansión libre); si se restringe, el apoyo empuja hacia adentro ⇒ fuerza de COMPRESIÓN (P < 0, σ_T < 0).\n• Enfriamiento (ΔT < 0): δ_T < 0 (contracción libre); si se restringe, el apoyo jala para evitar que se acorte ⇒ fuerza de TENSIÓN (P > 0, σ_T > 0).\n• En barras compuestas en serie (dos materiales unidos extremo con extremo entre muros rígidos): la fuerza interna P es la MISMA en ambos tramos (equilibrio), y la compatibilidad exige (α₁L₁ + α₂L₂)ΔT + P·(L₁/(A₁E₁) + L₂/(A₂E₂)) = 0.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Determina el signo de ΔT = T_f − T_i (positivo si se calienta, negativo si se enfría).\n2) Verifica si el sistema es estáticamente determinado (libre de expandirse ⇒ σ = 0 siempre!) o indeterminado (restringido o con holgura g).\n3) Aplica el método de superposición: primero \"libera\" imaginariamente un apoyo y calcula la expansión térmica libre δ_T = Σ α_i·L_i·ΔT.\n4) Si existe una holgura g, compara primero |δ_T| contra g: si δ_T ≤ g, la barra ni siquiera toca el tope y la respuesta es σ = 0.\n5) Si hay contacto o restricción, impone δ_T + δ_P = δ_permitido (0 o g), despeja la reacción P con su signo y finalmente calcula σ_i = P/A_i (y verifica |σ_i| ≤ σ_y).",
        "formulas": [
          {
            "nombre": "Deformación térmica libre y esfuerzo térmico en barra totalmente restringida",
            "expresion": "δ_T = α · L · ΔT   |   ε_T = α · ΔT   |   σ_T = −E · α · ΔT  (cuando δ_total = 0)",
            "variables": "δ_T: cambio de longitud libre [mm o m]; α: coeficiente de expansión térmica [1/°C]; L: longitud inicial [mm o m]; ΔT = T_f − T_i: variación de temperatura [°C]; E: módulo de Young [MPa]; σ_T: esfuerzo normal restringido [MPa] (− compresión al calentar, + tensión al enfriar).",
            "equivalenciaIngles": "ΔT en °F (ΔT_°F = 1.8·ΔT_°C); α en 1/°F (acero α ≈ 6.5×10⁻⁶ /°F; concreto ≈ 5.5×10⁻⁶ /°F); E en psi o ksi ⇒ σ_T en psi o ksi."
          },
          {
            "nombre": "Compatibilidad general (holgura g o barras en serie entre muros rígidos)",
            "expresion": "Σ (α_i · L_i · ΔT) + P · Σ [ L_i / (A_i · E_i) ] = g   ⇒   σ_i = P / A_i",
            "variables": "g: desplazamiento total permitido o holgura inicial antes del contacto [mm] (g = 0 si está empotrada sin juego); P: fuerza axial interna hiperestática [N]; A_i, E_i, L_i: propiedades de cada tramo [mm², MPa, mm].",
            "equivalenciaIngles": "L_i y g en in; A_i en in²; E_i en ksi; α_i en 1/°F; ΔT en °F ⇒ P en kip y σ_i en ksi."
          }
        ],
        "trampaExamen": "• Usar T_final en lugar del CAMBIO de temperatura ΔT = T_final − T_inicial (ej. si sube de 15 °C a 45 °C, ΔT = +30 °C, NO 45 °C).\n• Olvidar que con un aumento de temperatura en una barra libre (isostática) el esfuerzo térmico es CERO (solo hay deformación δ_T).\n• Sustituir directamente σ = −E·α·ΔT cuando existe una holgura g > 0 o cuando hay dos materiales distintos en serie (en esos casos DEBE usarse la ecuación de compatibilidad completa).\n• Equivocar el signo de σ_T: calentar con restricción SIEMPRE comprime (−), enfriar con restricción SIEMPRE tensiona (+).\n• Confundir α en 1/°C con 1/°F (α_°C = 1.8 · α_°F).",
        "aplicacionLab": "La proximidad numérica entre los coeficientes de dilatación térmica del acero (α ≈ 12×10⁻⁶ /°C) y del concreto (α ≈ 10–11×10⁻⁶ /°C) es lo que hace posible que el concreto reforzado trabaje en conjunto sin despegarse por cambios de temperatura ambiente. En obras civiles de Guadalajara y México (oscilaciones térmicas diarias de 20–25 °C), controla el cálculo de juntas de dilatación en puentes, losas de azotea, pisos industriales, tuberías de acero y rieles de tren ligero (AASHTO, ACI 318, NTC-Concreto). Bibliografía: Beer & Johnston (Cap. 2), Hibbeler (Cap. 4), Gere & Goodno (Cap. 2)."
      },
      "ejemploResuelto": {
        "titulo": "Riel continuo de acero en un día caluroso",
        "enunciado": "Un riel de acero soldado continuamente (sin juntas, E = 200 GPa, α = 11.7×10⁻⁶ /°C) sufre un calentamiento ΔT = +35 °C. Calcula el esfuerzo térmico generado.",
        "datos": [
          "E = 200,000 MPa",
          "α = 11.7×10⁻⁶ °C⁻¹",
          "ΔT = +35 °C"
        ],
        "pasos": [
          "Como el riel no puede dilatarse longitudinalmente, δ_T + δ_P = 0 → α·L·ΔT + (σ·L)/E = 0.",
          "Despejamos σ = −E · α · ΔT.",
          "Sustituimos: σ = −(200,000 MPa) × (11.7×10⁻⁶ /°C) × (35 °C) = −81.9 MPa (compresión)."
        ],
        "resultadoFinal": "σ = −81.9 MPa (compresión)"
      },
      "ejercicios": [
        {
          "id": "sol-t8-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Barra de acero empotrada entre muros rígidos",
          "enunciado": "Una barra de acero (L = 3.0 m, E = 200 GPa, α = 12×10⁻⁶ /°C) empotrada entre dos muros rígidos experimenta un incremento de temperatura ΔT = +40 °C.",
          "datos": [
            "E = 200 GPa",
            "α = 12×10⁻⁶ /°C",
            "ΔT = +40 °C"
          ],
          "pregunta": "Calcula la magnitud del esfuerzo térmico de compresión |σ_T| en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 96,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "|σ_T| = E · α · ΔT."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "Usa E = 200,000 MPa para resultado directo en MPa."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "200,000 × 12×10⁻⁶ × 40."
            }
          ],
          "solucion": [
            "|σ_T| = 200,000 × (12×10⁻⁶) × 40 = 96.0 MPa."
          ]
        },
        {
          "id": "sol-t8-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Barra de aluminio con holgura inicial",
          "enunciado": "Una barra de aluminio (L = 2.50 m, E = 70 GPa, α = 23×10⁻⁶ /°C) está fija en un extremo y separada Δ₀ = 1.20 mm de un muro rígido en el otro. La temperatura sube ΔT = +50 °C.",
          "datos": [
            "L = 2,500 mm, Δ₀ = 1.20 mm",
            "E = 70,000 MPa",
            "α = 23×10⁻⁶ /°C",
            "ΔT = +50 °C"
          ],
          "pregunta": "Calcula la magnitud del esfuerzo de compresión generado en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 46.9,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.3,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Expansión libre",
              "texto": "δ_T = α·L·ΔT = 23×10⁻⁶ × 2,500 × 50 = 2.875 mm."
            },
            {
              "nivel": 2,
              "titulo": "Deformación impedida",
              "texto": "El muro bloquea δ_p = δ_T − Δ₀ = 2.875 − 1.20 = 1.675 mm."
            },
            {
              "nivel": 3,
              "titulo": "Esfuerzo",
              "texto": "σ = E · (δ_p / L) = 70,000 × (1.675 / 2,500)."
            }
          ],
          "solucion": [
            "δ_T = 2.875 mm > 1.20 mm → la barra sí toca el muro.",
            "δ_impedida = 2.875 − 1.20 = 1.675 mm.",
            "σ = 70,000 × (1.675 / 2,500) = 46.90 MPa."
          ]
        },
        {
          "id": "sol-t8-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Compatibilidad térmica en estructuras isostáticas",
          "enunciado": "Una viga de puente de acero simplemente apoyada (articulación en un extremo y rodillo libre en el otro) se calienta uniformemente +30 °C.",
          "datos": [
            "Apoyo A: articulado",
            "Apoyo B: rodillo con desplazamiento libre"
          ],
          "pregunta": "¿Qué ocurre con los esfuerzos térmicos axiales en la viga?",
          "opciones": [
            {
              "id": "a",
              "texto": "Son iguales a −E·α·ΔT."
            },
            {
              "id": "b",
              "texto": "Son cero porque el rodillo permite la dilatación libre sin restricción axial."
            },
            {
              "id": "c",
              "texto": "Son de tensión."
            },
            {
              "id": "d",
              "texto": "Dependen del cuadrado de la longitud."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Estática",
              "texto": "La viga es estáticamente determinada (isostática)."
            },
            {
              "nivel": 2,
              "titulo": "Condición del rodillo",
              "texto": "El apoyo móvil deja crecer la longitud ΔL = αLΔT sin oponer reacción horizontal."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Sin restricción al desplazamiento, σ_T = 0."
            }
          ],
          "solucion": [
            "En elementos isostáticos con dilatación uniforme libre no surgen esfuerzos térmicos. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t8-q1",
          "pregunta": "Una barra empotrada en ambos extremos que se ENFRÍA (ΔT < 0) desarrolla esfuerzos de:",
          "opciones": [
            "Compresión.",
            "Tensión.",
            "Cortante puro.",
            "Cero."
          ],
          "correcta": 1,
          "explicacion": "Al intentar acortarse y ser retenida por los apoyos, la barra queda en tensión."
        },
        {
          "id": "sol-t8-q2",
          "pregunta": "¿Por qué el concreto y el acero trabajan tan bien juntos en concreto reforzado frente a cambios de temperatura?",
          "opciones": [
            "Porque ambos tienen coeficientes α muy parecidos (~10 a 12 × 10⁻⁶ /°C).",
            "Porque el concreto no se dilata.",
            "Porque el acero tiene α = 0.",
            "Porque ambos son líquidos al colarse."
          ],
          "correcta": 0,
          "explicacion": "Sus dilataciones térmicas son casi idénticas, evitando que el acero se despegue del concreto."
        },
        {
          "id": "sol-t8-q3",
          "pregunta": "En una barra completamente empotrada, duplicar su longitud L manteniendo E, α y ΔT constantes:",
          "opciones": [
            "Duplica el esfuerzo σ_T.",
            "No cambia el esfuerzo σ_T.",
            "Reduce σ_T a la mitad.",
            "Cuadruplica σ_T."
          ],
          "correcta": 1,
          "explicacion": "σ_T = −E·α·ΔT es independiente de L."
        }
      ]
    },
    {
      "id": "sol-t9",
      "numero": 9,
      "titulo": "Flexión asimétrica (flexión biaxial)",
      "resumen": "Superposición de momentos en ambos ejes principales (Mz y My) y orientación del eje neutro.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Flexión biaxial y eje neutro inclinado\"><rect x=\"135\" y=\"28\" width=\"110\" height=\"104\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"75\" y1=\"80\" x2=\"305\" y2=\"80\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/><line x1=\"190\" y1=\"12\" x2=\"190\" y2=\"148\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/><line x1=\"190\" y1=\"80\" x2=\"272\" y2=\"52\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><polygon points=\"277,50 266,49 270,58\" fill=\"#f59e0b\"/><text x=\"278\" y=\"48\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">M (θ)</text><line x1=\"125\" y1=\"136\" x2=\"255\" y2=\"24\" stroke=\"#10b981\" stroke-width=\"2\" stroke-dasharray=\"6 3\"/><text x=\"256\" y=\"24\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">E.N. (β)</text><circle cx=\"245\" cy=\"132\" r=\"4.5\" fill=\"#fb7185\"/><text x=\"253\" y=\"138\" fill=\"#fda4af\" font-size=\"10\" font-family=\"monospace\">σ_max</text><text x=\"310\" y=\"84\" fill=\"#94a3b8\" font-size=\"11\" font-family=\"monospace\">z</text><text x=\"195\" y=\"20\" fill=\"#94a3b8\" font-size=\"11\" font-family=\"monospace\">y</text></svg>",
      "pieDiagrama": "Momento inclinado M descompuesto en Mz y My; el eje neutro gira un ángulo β distinto de θ.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEn la flexión simétrica simple, la carga actúa exactamente sobre un eje de simetría de la sección transversal. Sin embargo, en largueros de cubiertas inclinadas, vigas de esquina o columnas con momentos en dos direcciones (sismo en X y en Y simultáneamente), el vector de momento flexionante M NO coincide con ninguno de los ejes principales de inercia (y, z) de la sección. Esto se conoce como FLEXIÓN ASIMÉTRICA o FLEXIÓN BIAXIAL: el momento se descompone en dos flexiones simultáneas ortogonales y el eje neutro se INCLINA respecto a la dirección del momento aplicado.\n• M: vector de momento flexionante resultante en la sección [N·m o N·mm], formando un ángulo θ con el eje principal z.\n• M_z = M·cosθ y M_y = M·senθ: componentes del momento flexionante alrededor de los ejes principales centroidales z (eje fuerte) y y (eje débil) [N·mm].\n• I_z, I_y: momentos principales de inercia respecto a los ejes principales centroidales z y y (donde el producto de inercia I_yz = 0) [mm⁴].\n• y, z: coordenadas de cualquier punto (esquina o fibra) de la sección transversal medidas desde el centroide a lo largo de los ejes principales [mm].\n• β (beta): ángulo de inclinación del eje neutro respecto al eje principal z (tan β = (I_z / I_y)·tan θ); en general β ≠ θ salvo si I_z = I_y (sección cuadrada o circular).\n• S_z, S_y: módulos de sección elásticos respecto a ambos ejes principales [mm³].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nSiempre que los ejes y, z sean EJES PRINCIPALES DE INERCIA (es decir, producto de inercia I_yz = ∫ y·z dA = 0, lo que ocurre automáticamente si al menos uno es eje de simetría) y el material sea elástico lineal, es válido aplicar el principio de superposición sumando el esfuerzo normal de la flexión alrededor de z con el de la flexión alrededor de y: σ(y, z) = −(M_z·y)/I_z + (M_y·z)/I_y (los signos dependen del sentido positivo elegido para M_y y M_z; lo más seguro es evaluar la magnitud de cada término y asignar + tensión / − compresión por inspección física de cada flexión!). Igualando σ(y, z) = 0 se obtiene la ecuación recta del eje neutro: y = (M_y·I_z)/(M_z·I_y)·z ⇒ tan β = (I_z/I_y)·tan θ.\nHipótesis obligatorias:\n• Material elástico lineal (|σ_max| ≤ σ_y) y pequeñas deformaciones (superposición válida).\n• La carga pasa por el CENTRO DE CORTANTE de la sección (de lo contrario, además de flexión biaxial aparece torsión!).\n• Los ejes y, z utilizados en la fórmula DEBEN ser ejes principales centroidales (I_yz = 0); si la sección es un ángulo de lados desiguales o una Z sin simetría, primero hay que rotar los ejes a los ejes principales (Círculo de Mohr de inercias) o usar la fórmula general con I_yz ≠ 0.\nCuándo falla el modelo: si hay pandeo lateral-torsional (muy común en perfiles I esbeltos flexionados biaxialmente) o fluencia en las esquinas críticas.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla práctica infalible (evita errores de mano derecha): dibuja la sección transversal y marca por separado qué zona comprime (−) y qué zona tensiona (+) M_z, y luego qué zona comprime (−) y tensiona (+) M_y. En las dos esquinas opuestas donde ambos signos coinciden (compresión + compresión y tensión + tensión) ocurren los esfuerzos máximos absolutos!\n• Desviación del eje neutro: como normalmente I_z >> I_y (ej. un larguero canal o perfil I es mucho más rígido en su eje fuerte), aunque θ sea pequeño (10°–20°), el cociente I_z/I_y amplifica enormemente tan β y el eje neutro gira dramáticamente hacia el eje débil, generando esfuerzos muy altos en la esquina crítica.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Verifica que los ejes y, z sean ejes principales de inercia (en rectángulos, perfiles I, canales y T, los ejes horizontal y vertical centroidales siempre son principales porque al menos uno es eje de simetría).\n2) Descompone la carga o momento inclinado en sus componentes paralelas a los ejes principales (M_z y M_y), revisando cuidadosamente con qué eje se mide el ángulo θ.\n3) Calcula I_z e I_y (en un rectángulo b×h: I_z = b·h³/12 e I_y = h·b³/12).\n4) Evalúa el signo (+ tensión / − compresión) de cada componente en las 4 esquinas de la sección y suma algebraicamente σ = ±(|M_z|·y)/I_z ± (|M_y|·z)/I_y.\n5) Si te piden la orientación del eje neutro, calcula tan β = (I_z/I_y)·tan θ y verifica que pase por el centroide y separe los cuadrantes en tensión de los cuadrantes en compresión.",
        "formulas": [
          {
            "nombre": "Fórmula de superposición en flexión biaxial (ejes principales)",
            "expresion": "σ(y, z) = −(M_z · y) / I_z + (M_y · z) / I_y\nEn secciones doblemente simétricas (esquinas extremas): σ_max = ± ( |M_z| / S_z + |M_y| / S_y )",
            "variables": "σ(y, z): esfuerzo normal en el punto (y, z) [MPa]; M_z, M_y: momentos flexionantes respecto a ejes principales centroidales z y y [N·mm]; I_z, I_y: momentos principales de inercia [mm⁴]; S_z = I_z/c_y, S_y = I_y/c_z: módulos de sección [mm³].",
            "equivalenciaIngles": "M_z, M_y en lb·in o kip·in; I_z, I_y en in⁴; S_z, S_y en in³ ⇒ σ en psi o ksi."
          },
          {
            "nombre": "Descomposición del momento y ángulo del eje neutro",
            "expresion": "M_z = M · cos(θ)   |   M_y = M · sen(θ)   |   tan(β) = (I_z / I_y) · tan(θ)",
            "variables": "M: momento resultante [N·mm]; θ: ángulo del vector M medido desde el eje principal z [°]; β: ángulo del eje neutro medido desde el eje principal z [°]. Nota: β = θ únicamente si I_z = I_y o si θ = 0° o 90°.",
            "equivalenciaIngles": "Relaciones trigonométricas independientes del sistema de unidades."
          }
        ],
        "trampaExamen": "• Invertir b y h al calcular I_z e I_y: el momento respecto al eje horizontal z usa h³ (I_z = b·h³/12), mientras que el momento respecto al eje vertical y usa b³ (I_y = h·b³/12).\n• Suponer que el eje neutro es perpendicular al plano de carga (es decir, asumir β = θ): falso siempre que I_z ≠ I_y!\n• Equivocar el signo de la aportación de M_y en cada esquina por usar mecánicamente una fórmula sin dibujar qué cuadrante se comprime y cuál se tensiona.\n• Aplicar la fórmula directamente a una sección Z o ángulo desigual en ejes horizontales/verticales sin rotar primero a ejes principales (donde I_yz = 0).\n• Olvidar que un larguero de techo con pendiente α descompone su carga vertical w en w·cosα (eje fuerte) y w·senα (eje débil), y ese pequeño componente w·senα suele dominar el esfuerzo por tener S_y muy pequeño.",
        "aplicacionLab": "Es la situación cotidiana de largueros (polines tipo C o Z) en techumbres inclinadas de naves industriales, vigas de fachada sometidas a peso propio + empuje de viento lateral, y columnas de edificios en zonas sísmicas (como Guadalajara) diseñadas ante flexocompresión biaxial con el criterio de interacción AISC 360 Cap. H (M_ux/φM_nx + M_uy/φM_ny ≤ 1.0) y NTC-CDMX. En el Laboratorio de Estructuras del CUCEI se verifica midiendo deformaciones en las 4 aristas de una viga rotada para trazar experimentalmente la inclinación β del eje neutro. Bibliografía: Beer & Johnston (Cap. 4), Hibbeler (Cap. 6), Gere & Goodno (Cap. 6)."
      },
      "ejemploResuelto": {
        "titulo": "Larguero rectangular bajo flexión biaxial",
        "enunciado": "Un larguero de madera de b = 100 mm y h = 200 mm recibe simultáneamente M_z = 8.0 kN·m y M_y = 2.0 kN·m. Calcula el esfuerzo máximo en la esquina crítica.",
        "datos": [
          "b = 100 mm, h = 200 mm",
          "M_z = 8.0×10⁶ N·mm",
          "M_y = 2.0×10⁶ N·mm"
        ],
        "pasos": [
          "Módulo de sección eje fuerte: S_z = b·h²/6 = (100 × 200²)/6 = 666,667 mm³.",
          "Módulo de sección eje débil: S_y = h·b²/6 = (200 × 100²)/6 = 333,333 mm³.",
          "Contribución de cada momento: σ_z = 8×10⁶ / 666,667 = 12.0 MPa; σ_y = 2×10⁶ / 333,333 = 6.0 MPa.",
          "En la esquina crítica donde ambos signos coinciden: σ_max = 12.0 + 6.0 = 18.0 MPa."
        ],
        "resultadoFinal": "σ_max = 18.0 MPa"
      },
      "ejercicios": [
        {
          "id": "sol-t9-e1",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Esfuerzo máximo por momento inclinado 30°",
          "enunciado": "Una viga rectangular de b = 120 mm y h = 240 mm resiste un momento resultante M = 15 kN·m inclinado θ = 30° respecto al eje fuerte z (M_z = M·cos 30°, M_y = M·sen 30°).",
          "datos": [
            "b = 120 mm, h = 240 mm",
            "M = 15 kN·m, θ = 30°"
          ],
          "pregunta": "Calcula el esfuerzo normal máximo σ_max en la esquina más esforzada en MPa.",
          "unidad": "MPa",
          "respuestaCorrecta": 24.3,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Descomposición",
              "texto": "M_z = 15 cos 30° = 12.99 kN·m; M_y = 15 sen 30° = 7.50 kN·m."
            },
            {
              "nivel": 2,
              "titulo": "Módulos S",
              "texto": "S_z = 120×240²/6 = 1.152×10⁶ mm³; S_y = 240×120²/6 = 0.576×10⁶ mm³."
            },
            {
              "nivel": 3,
              "titulo": "Suma en esquina",
              "texto": "σ_max = (12.99/1.152) + (7.50/0.576) = 11.28 + 13.02."
            }
          ],
          "solucion": [
            "M_z = 12.990 kN·m, M_y = 7.500 kN·m.",
            "σ_z = 11.28 MPa, σ_y = 13.02 MPa.",
            "σ_max = 11.28 + 13.02 = 24.30 MPa."
          ]
        },
        {
          "id": "sol-t9-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Ángulo de inclinación del eje neutro",
          "enunciado": "Una sección tiene inercias principales I_z = 64×10⁶ mm⁴ e I_y = 16×10⁶ mm⁴, y recibe un momento inclinado θ = 20° respecto al eje z.",
          "datos": [
            "I_z = 64×10⁶ mm⁴",
            "I_y = 16×10⁶ mm⁴",
            "θ = 20°"
          ],
          "pregunta": "Calcula el ángulo β del eje neutro respecto al eje z en grados (°).",
          "unidad": "°",
          "respuestaCorrecta": 55.52,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.4,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "tan(β) = (I_z / I_y) · tan(θ)."
            },
            {
              "nivel": 2,
              "titulo": "Evaluación",
              "texto": "I_z/I_y = 4 y tan(20°) = 0.3640."
            },
            {
              "nivel": 3,
              "titulo": "Arcotangente",
              "texto": "β = arctan(4 × 0.3640) = arctan(1.4559)."
            }
          ],
          "solucion": [
            "tan(β) = (64/16)·tan(20°) = 1.4559.",
            "β = arctan(1.4559) = 55.52°."
          ]
        },
        {
          "id": "sol-t9-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Coincidencia del eje neutro con el vector momento",
          "enunciado": "Analizas cuándo el eje neutro coincide exactamente con la dirección del momento aplicado M.",
          "datos": [
            "tan(β) = (I_z / I_y) · tan(θ)"
          ],
          "pregunta": "¿En qué caso se cumple siempre que β = θ sin importar el ángulo de la carga?",
          "opciones": [
            {
              "id": "a",
              "texto": "En perfiles I muy peraltados."
            },
            {
              "id": "b",
              "texto": "Cuando I_z = I_y (por ejemplo, secciones circulares o cuadradas macizas)."
            },
            {
              "id": "c",
              "texto": "Solo en vigas en voladizo."
            },
            {
              "id": "d",
              "texto": "Nunca ocurre."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Observa la razón I_z/I_y",
              "texto": "Para que tan(β) = tan(θ) para todo θ, el cociente I_z/I_y debe ser 1."
            },
            {
              "nivel": 2,
              "titulo": "Secciones con I_z = I_y",
              "texto": "Un círculo o cuadrado tiene la misma inercia en cualquier eje centroidal."
            },
            {
              "nivel": 3,
              "titulo": "Consecuencia",
              "texto": "En círculos y cuadrados no hay desviación del eje neutro."
            }
          ],
          "solucion": [
            "Si I_z = I_y, entonces tan(β) = 1·tan(θ) → β = θ. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t9-q1",
          "pregunta": "En una viga rectangular con flexión biaxial, los esfuerzos máximos ocurren siempre en:",
          "opciones": [
            "El centroide.",
            "Las esquinas opuestas más alejadas del eje neutro.",
            "El eje horizontal.",
            "La mitad de la cara lateral."
          ],
          "correcta": 1,
          "explicacion": "Las esquinas tienen simultáneamente |y| y |z| máximos."
        },
        {
          "id": "sol-t9-q2",
          "pregunta": "¿Por qué un pequeño momento en el eje débil (My) resulta peligroso en una viga I esbelta?",
          "opciones": [
            "Porque Sy es muy pequeño comparado con Sx, disparando My/Sy.",
            "Porque cambia E.",
            "Porque anula la carga vertical.",
            "Porque reduce el peso propio."
          ],
          "correcta": 0,
          "explicacion": "Al dividir entre un módulo Sy pequeño, incluso un My moderado genera grandes esfuerzos."
        },
        {
          "id": "sol-t9-q3",
          "pregunta": "El principio que permite sumar σ_z + σ_y en flexión biaxial es:",
          "opciones": [
            "Conservación de masa.",
            "Superposición en rango lineal elástico.",
            "Ley de Darcy.",
            "Principio de Arquímedes."
          ],
          "correcta": 1,
          "explicacion": "En comportamiento lineal-elástico, la respuesta total es la suma de los efectos en cada eje principal."
        }
      ]
    },
    {
      "id": "sol-t10",
      "numero": 10,
      "titulo": "Flujo cortante en secciones armadas y de pared delgada",
      "resumen": "Fuerza cortante por unidad de longitud q = VQ/I, diseño de espaciamiento de conectores y centro de cortante.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Flujo cortante en viga armada con tornillos\"><rect x=\"35\" y=\"34\" width=\"175\" height=\"22\" fill=\"#172554\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"56\" width=\"175\" height=\"58\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><line x1=\"65\" y1=\"28\" x2=\"65\" y2=\"66\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><line x1=\"115\" y1=\"28\" x2=\"115\" y2=\"66\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><line x1=\"165\" y1=\"28\" x2=\"165\" y2=\"66\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><line x1=\"65\" y1=\"126\" x2=\"115\" y2=\"126\" stroke=\"#fbbf24\" stroke-width=\"1.5\"/><text x=\"86\" y=\"142\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">s</text><path d=\"M250 38 H340 V54 H304 V118 H286 V54 H250 Z\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"256\" y1=\"46\" x2=\"288\" y2=\"46\" stroke=\"#10b981\" stroke-width=\"2\"/><line x1=\"334\" y1=\"46\" x2=\"302\" y2=\"46\" stroke=\"#10b981\" stroke-width=\"2\"/><line x1=\"295\" y1=\"54\" x2=\"295\" y2=\"108\" stroke=\"#10b981\" stroke-width=\"2.2\"/><text x=\"242\" y=\"140\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">q = VQ/I = F/s</text></svg>",
      "pieDiagrama": "El flujo cortante q fluye a lo largo del perfil y determina la separación s de pernos o soldaduras.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nCuando se fabrica una viga armada uniendo tablas de madera con clavos/tornillos, o placas de acero con pernos o cordones de soldadura (ej. una trabe cajón o viga I armada), la flexión intenta que una pieza resbale longitudinalmente sobre la otra (como las hojas de un libro al doblarlo). En lugar de preguntar el esfuerzo por unidad de área τ, en vigas armadas y perfiles de pared delgada interesa saber cuánta fuerza cortante longitudinal se transmite por CADA UNIDAD DE LONGITUD de la viga: esa magnitud se llama FLUJO CORTANTE q.\n• q: flujo cortante longitudinal (fuerza cortante por unidad de longitud de la viga) [N/m, kN/m o N/mm]. Relación directa con el esfuerzo cortante: q = τ · t.\n• V: fuerza cortante transversal interna en la sección analizada [N o kN].\n• Q = A'·ȳ': primer momento de área respecto al eje neutro de la pieza (tabla, patín o placa) que los conectores deben sujetar para que no se deslice [m³ o mm³].\n• I: momento de inercia total de la sección compuesta completa respecto al eje neutro [m⁴ o mm⁴].\n• s: separación (espaciamiento longitudinal) entre conectores (clavos, pernos o soldaduras intermitentes) a lo largo de la viga [m o mm].\n• F_conector (o R_v): fuerza cortante admisible que resiste UN solo conector (o la suma de los n_f conectores colocados en la misma fila transversal si hay varias hileras sujetando el mismo plano de corte) [N o kN].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nPartiendo de la deducción de Jourawski para un segmento longitudinal dx de la pieza aislada A', el desequilibrio de fuerza normal por flexión entre las caras x y x + dx es dF = (dM/I)·Q. Esta fuerza debe ser resistida por los planos de unión a lo largo de dx. Dividiendo dF entre dx y usando dM/dx = V resulta el flujo cortante q = dF/dx = (V·Q)/I. En una distancia igual al espaciamiento s entre conectores, la fuerza total que deben resistir los conectores de esa sección es F_total = q·s. Por equilibrio y seguridad: q·s ≤ n_f·F_conector ⇒ s_max = (n_f·F_conector)/q.\nEn secciones de pared delgada abiertas (perfiles I, C, T), q fluye continuamente a lo largo de la línea media de las paredes (desde los bordes libres donde q = 0 hacia el alma), lo que permite encontrar el CENTRO DE CORTANTE (punto por donde debe pasar V para flexionar el perfil SIN torcerlo).\nHipótesis obligatorias:\n• Comportamiento elástico lineal y acción compuesta completa (sin deslizamiento apreciable entre piezas; los conectores trabajan en conjunto).\n• En secciones de pared delgada, el espesor t es pequeño frente al peralte (t << h), de modo que el esfuerzo cortante τ = q/t se considera uniforme a través del espesor y paralelo a las paredes.\nCuándo falla el modelo: si los conectores están demasiado espaciados y permiten pandeo local de las placas en compresión, si se deslizan en exceso (acción parcialmente compuesta) o si el perfil abierto se carga fuera de su centro de cortante sin restricción torsional.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• q es una magnitud positiva en el diseño de conectores (se usa |V|); en secciones de pared delgada tiene dirección y sentido a lo largo de la línea media (en patines entra o sale simétricamente y desciende por el alma en el sentido de V).\n• Planos de corte múltiples: si una tabla superior está sujeta por DOS filas paralelas de clavos (o una tabla está conectada a dos almas laterales formando una viga cajón), el flujo total q calculado con el Q de esa tabla se REPARTE entre el número de filas/planos n_f que sujetan exactamente esa pieza: q_por_fila = q / n_f ⇒ s = (n_f · F_conector) / q.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Calcula el centroide y el momento de inercia global I de TODA la sección armada (usando Steiner).\n2) Identifica exactamente QUÉ pieza o tabla se desprendería si fallaran los conectores que estás diseñando, y calcula su primer momento de área Q = A_pieza · ȳ_pieza respecto al eje neutro global.\n3) Calcula el flujo cortante total q = (V · Q) / I en N/mm (o kN/m).\n4) Cuenta cuántos conectores (n_f) actúan simultáneamente en una misma sección transversal sujetando esa pieza (ej. 1 fila central ⇒ n_f = 1; 2 filas simétricas o 2 costados de viga cajón ⇒ n_f = 2).\n5) Despeja el espaciamiento máximo s = (n_f · F_conector) / q y REDONDEA SIEMPRE HACIA ABAJO al múltiplo constructivo más práctico (reducir s es del lado de la seguridad; aumentarlo viola la resistencia).",
        "formulas": [
          {
            "nombre": "Flujo cortante longitudinal y espaciamiento de conectores",
            "expresion": "q = (V · Q) / I   [N/mm o kN/m]   |   F_req = q · s   ⇒   s_max = (n_f · F_conector) / q",
            "variables": "q: flujo cortante total en la unión de la pieza aislada [N/mm]; V: cortante interno [N]; Q = A_pieza·ȳ_pieza: primer momento de área de la pieza sujeta por los conectores [mm³]; I: inercia total de la sección armada [mm⁴]; s_max: separación longitudinal máxima entre conectores [mm]; n_f: número de conectores/planos simultáneos por sección que sujetan esa pieza; F_conector: resistencia al corte de un conector [N].",
            "equivalenciaIngles": "V en lb o kip; Q en in³; I en in⁴ ⇒ q en lb/in o kip/in; con F_conector en lb o kip ⇒ s en pulgadas [in]."
          },
          {
            "nombre": "Flujo cortante en secciones de pared delgada y soldadura de filete",
            "expresion": "τ = q / t   |   Soldadura continua (2 cordones): q_cordón = q / 2 ≤ R_soldadura [N/mm]",
            "variables": "τ: esfuerzo cortante promedio en la pared delgada [MPa]; t: espesor de la pared [mm]; q_cordón: flujo demandado por cada cordón longitudinal de soldadura [N/mm]; R_soldadura: resistencia de diseño por milímetro de cordón [N/mm].",
            "equivalenciaIngles": "q en kip/in; R_soldadura en kip/in (ej. electrodo E70XX: 0.928 kip/in por cada 1/16\" de tamaño de filete en ASD)."
          }
        ],
        "trampaExamen": "• Olvidar el número de filas de conectores n_f (por ejemplo, una viga cajón con un clavo a cada lado tiene n_f = 2, por lo que s = 2·F_conector / q; si olvidas el 2, pones el doble de clavos o fallas el valor esperado).\n• Calcular Q usando el área de la mitad completa de la viga en lugar de SOLO la tabla o placa que realmente sujetan los conectores evaluados (si los conectores están entre el patín y el alma, Q es únicamente el del patín!).\n• Confundir flujo cortante q [N/mm] con esfuerzo cortante τ [N/mm² = MPa]: q NO se divide entre el espesor t.\n• Redondear el espaciamiento s hacia arriba en obra o examen: un espaciamiento mayor que s_max sobrecarga los conectores; siempre se redondea hacia abajo.\n• En vigas donde V varía a lo largo del claro, usar un único espaciamiento basado en el cortante del centro (donde V suele ser mínimo) en vez de los apoyos (donde V es máximo).",
        "aplicacionLab": "Es el principio exacto con el que se diseñan los conectores de cortante (pernos Nelson / stud connectors) en vigas compuestas acero-concreto de puentes y estacionamientos, las soldaduras patín-alma de trabes armadas de placa (AISC 360 Cap. I y Cap. J; NTC-Acero CDMX), y las vigas cajón de madera contrachapada. En el Laboratorio de Estructuras del CUCEI se ensayan probetas \"push-out\" para determinar la capacidad F_conector real de pernos de cortante embebidos en concreto. Bibliografía: Beer & Johnston (Cap. 6), Hibbeler (Cap. 7), Gere & Goodno (Cap. 5)."
      },
      "ejemploResuelto": {
        "titulo": "Espaciamiento de clavos en viga T armada de madera",
        "enunciado": "El patín superior (150×30 mm, centroide a ȳ' = 95 mm del E.N.) se clava al alma de una viga con I = 54×10⁶ mm⁴ bajo V = 12 kN. Si cada clavo resiste 2.85 kN, halla q y el espaciamiento s.",
        "datos": [
          "A' = 150 × 30 = 4,500 mm², ȳ' = 95 mm",
          "I = 54×10⁶ mm⁴, V = 12,000 N",
          "F_clavo = 2,850 N"
        ],
        "pasos": [
          "Primer momento del patín sujeto: Q = 4,500 × 95 = 427,500 mm³.",
          "Flujo cortante en la unión: q = (12,000 × 427,500) / (54×10⁶) = 95.0 N/mm (95 kN/m).",
          "Separación máxima entre clavos: s = F_clavo / q = 2,850 / 95.0 = 30.0 mm."
        ],
        "resultadoFinal": "q = 95.0 kN/m   |   s = 30.0 mm"
      },
      "ejercicios": [
        {
          "id": "sol-t10-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Flujo cortante en unión patín-alma",
          "enunciado": "Una viga metálica armada tiene un patín de área A' = 3,000 mm² con centroide a ȳ' = 120 mm del eje neutro, I = 72×10⁶ mm⁴ y cortante V = 18 kN.",
          "datos": [
            "A' = 3,000 mm², ȳ' = 120 mm",
            "I = 72×10⁶ mm⁴",
            "V = 18 kN"
          ],
          "pregunta": "Calcula el flujo cortante q en la unión en kN/m (equivalente a N/mm).",
          "unidad": "kN/m",
          "respuestaCorrecta": 90,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "q = V·Q / I con Q = A'·ȳ'."
            },
            {
              "nivel": 2,
              "titulo": "Cálculo de Q",
              "texto": "Q = 3,000 × 120 = 360,000 mm³."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "q = (18,000 × 360,000) / 72,000,000 N/mm."
            }
          ],
          "solucion": [
            "Q = 360,000 mm³.",
            "q = (18,000 × 360,000) / (72×10⁶) = 90.0 N/mm = 90.0 kN/m."
          ]
        },
        {
          "id": "sol-t10-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Espaciamiento máximo de tornillos de cortante",
          "enunciado": "En la unión anterior con q = 90 kN/m (90 N/mm), se coloca una hilera de tornillos de alta resistencia cuya capacidad individual al corte es F = 13.5 kN.",
          "datos": [
            "q = 90 N/mm",
            "F_tornillo = 13.5 kN = 13,500 N"
          ],
          "pregunta": "Calcula el espaciamiento máximo s entre tornillos en milímetros (mm).",
          "unidad": "mm",
          "respuestaCorrecta": 150,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "s = F_tornillo / q."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "Divide 13,500 N entre 90 N/mm para obtener mm."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "s = 13,500 / 90."
            }
          ],
          "solucion": [
            "s = 13,500 N / 90 N/mm = 150.0 mm."
          ]
        },
        {
          "id": "sol-t10-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Centro de cortante en perfiles abiertos tipo canal C",
          "enunciado": "Aplicas una carga vertical hacia abajo en una viga canal C de pared delgada.",
          "datos": [
            "Sección canal C con eje de simetría horizontal",
            "Flujo cortante horizontal opuesto en patín superior e inferior"
          ],
          "pregunta": "¿Por dónde debe pasar la línea de acción de la carga vertical para que el canal flexione SIN torcerse?",
          "opciones": [
            {
              "id": "a",
              "texto": "Exactamente por el centroide geométrico del canal."
            },
            {
              "id": "b",
              "texto": "Por el centro de cortante (ubicado fuera de la espalda del alma en un canal C)."
            },
            {
              "id": "c",
              "texto": "Por el borde libre de los patines."
            },
            {
              "id": "d",
              "texto": "Cualquier línea vertical produce flexión sin torsión."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Par interno",
              "texto": "Los flujos cortantes en los patines forman un par de torsión alrededor del alma."
            },
            {
              "nivel": 2,
              "titulo": "Equilibrio",
              "texto": "Para anular ese par, la carga vertical debe pasar por el centro de cortante."
            },
            {
              "nivel": 3,
              "titulo": "Ubicación en canal C",
              "texto": "En canales C queda del lado externo del alma, opuesto a los patines."
            }
          ],
          "solucion": [
            "La carga transversal debe pasar por el centro de cortante para evitar torsión acoplada a la flexión. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t10-q1",
          "pregunta": "¿Qué unidades tiene el flujo cortante q en el SI?",
          "opciones": [
            "N/m² (Pa)",
            "N/m o kN/m (fuerza por unidad de longitud)",
            "N·m",
            "m⁴"
          ],
          "correcta": 1,
          "explicacion": "q = τ·t = (N/m²)·m = N/m."
        },
        {
          "id": "sol-t10-q2",
          "pregunta": "Si duplicas el número de hileras de tornillos (2 tornillos por corte en vez de 1) manteniendo el mismo q:",
          "opciones": [
            "El espaciamiento s permitido se duplica.",
            "s se reduce a la mitad.",
            "s no cambia.",
            "q se vuelve cero."
          ],
          "correcta": 0,
          "explicacion": "F_fila = 2·F_1 → s = 2·F_1 / q."
        },
        {
          "id": "sol-t10-q3",
          "pregunta": "En una viga armada, los conectores deben espaciarse más cerca en las zonas donde:",
          "opciones": [
            "M es máximo y V = 0.",
            "La fuerza cortante V es máxima (junto a apoyos).",
            "La deflexión es máxima.",
            "No hay carga."
          ],
          "correcta": 1,
          "explicacion": "q es proporcional a V, por lo que mayor V exige menor espaciamiento s."
        }
      ]
    },
    {
      "id": "sol-t11",
      "numero": 11,
      "titulo": "Energía de deformación elástica",
      "resumen": "Trabajo externo y energía interna almacenada en carga axial, flexión y torsión; densidad de energía y resiliencia.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Área bajo la curva fuerza-desplazamiento igual a energía elástica\"><line x1=\"60\" y1=\"128\" x2=\"325\" y2=\"128\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"60\" y1=\"22\" x2=\"60\" y2=\"128\" stroke=\"#64748b\" stroke-width=\"1.8\"/><polygon points=\"60,128 245,38 245,128\" fill=\"rgba(56,189,248,0.22)\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><text x=\"42\" y=\"34\" fill=\"#cbd5e1\" font-size=\"12\" font-family=\"monospace\">P</text><text x=\"315\" y=\"144\" fill=\"#cbd5e1\" font-size=\"12\" font-family=\"monospace\">δ</text><text x=\"152\" y=\"106\" fill=\"#bae6fd\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">U = ½ P·δ</text><text x=\"255\" y=\"60\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">Axial: P²L/(2AE)</text><text x=\"255\" y=\"80\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">Flex.: ∫M²dx/(2EI)</text><text x=\"255\" y=\"100\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">Tors.: T²L/(2JG)</text></svg>",
      "pieDiagrama": "En un sólido elástico lineal, la energía almacenada U es el área triangular bajo la recta P–δ.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nCuando aplicamos lentamente una carga a una estructura elástica, el trabajo externo W_e realizado por la fuerza al desplazar su punto de aplicación no desaparece: se almacena reversiblemente en los enlaces interatómicos del material como ENERGÍA DE DEFORMACIÓN ELÁSTICA U (como un resorte comprimido). Si se retira la carga sin haber superado el límite elástico, esa energía se recupera íntegramente. En ingeniería civil, U permite calcular deflexiones, evaluar resistencia ante cargas de impacto (choques, caída de objetos) y formular los métodos energéticos y de elementos finitos.\n• U: energía total de deformación elástica almacenada en todo el volumen del sólido [J = N·m; o N·mm donde 1000 N·mm = 1 J].\n• u = dU/dV: densidad de energía de deformación (energía por unidad de volumen) [J/m³ = N/m² = Pa]; geométricamente es el área bajo la curva σ-ε.\n• u_r = σ_pl² / (2E): módulo de resiliencia [J/m³ o MPa], máxima energía por unidad de volumen que absorbe un material SIN deformación permanente.\n• u_t: módulo de tenacidad [J/m³], área total bajo la curva σ-ε hasta la fractura (mide resistencia al impacto antes de romperse).\n• W_e: trabajo externo realizado por una carga aplicada gradualmente (W_e = ½·P·δ en sistema lineal; por conservación de energía W_e = U).\n• FI (factor de impacto): cociente entre el esfuerzo o deflexión máxima por impacto y su valor estático (para caída libre desde altura h sobre resorte elástico: FI = 1 + √(1 + 2h / δ_est)).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEn un volumen elemental dV = dx·dy·dz sometido a esfuerzo normal uniaxial σ, el incremento de trabajo al aumentar la deformación en dε es du = σ·dε. En régimen elástico lineal (σ = E·ε), integrando de 0 a ε resulta u = ½·σ·ε = σ²/(2E) = ½·E·ε². Integrando sobre todo el volumen de cada tipo de elemento estructural:\n• Barra axial (σ = N/A): U_axial = ∫₀ᴸ [N(x)² / (2·A·E)] dx (= P²L/(2AE) si es constante).\n• Viga en flexión (σ = −My/I, usando ∫ y² dA = I): U_flex = ∫₀ᴸ [M(x)² / (2·E·I)] dx.\n• Eje circular en torsión (τ = Tρ/J, usando ∫ ρ² dA = J): U_tors = ∫₀ᴸ [T(x)² / (2·J·G)] dx.\n• Energía de impacto (conservación de energía mecánica): al caer una masa m desde altura h sobre una barra/viga con deflexión máxima δ_max, la pérdida de energía potencial gravitacional mg(h + δ_max) se iguala a la energía elástica almacenada ½·k·δ_max², originando la ecuación cuadrática cuya solución da δ_max = δ_est·[1 + √(1 + 2h/δ_est)].\nHipótesis obligatorias:\n• Material estrictamente elástico lineal y carga aplicada cuasiestáticamente (sin pérdida por calor o vibración, salvo en el modelo ideal de impacto sin amortiguamiento).\n• Pequeñas deformaciones (en el impacto ideal se desprecia la masa propia de la viga/barra y la energía disipada por sonido/deformación local en el choque).\nCuándo falla el modelo: si el impacto o la carga sobrepasa σ_y (hay disipación plástica y la energía ya no es recuperable) o si la energía de cortante no es despreciable (vigas cortas y peraltadas donde debe sumarse U_cort = ∫ f_s·V²/(2GA) dx).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• La energía de deformación U es SIEMPRE POSITIVA (U ≥ 0), porque las fuerzas internas N, M, T y V aparecen ELEVADAS AL CUADRADO; tanto tensión como compresión almacenan energía positiva.\n• ADVERTENCIA CRÍTICA DE SUPERPOSICIÓN: la energía de deformación NO ES LINEAL en las cargas! Para dos cargas P₁ y P₂ actuando juntas, U(P₁ + P₂) ≠ U(P₁) + U(P₂) porque (P₁ + P₂)² = P₁² + 2P₁P₂ + P₂² incluye el término cruzado. Siempre suma primero las fuerzas internas totales N_tot, M_tot y luego eleva al cuadrado!\n• Carga súbita (h = 0, soltar un peso justo tocando la viga): FI = 1 + √(1 + 0) = 2 (duplica instantáneamente el esfuerzo y la deflexión estática!).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica qué acciones internas actúan en cada tramo (axial N, flexión M, torsión T) y escribe sus expresiones en función de x con TODAS las cargas aplicadas simultáneamente.\n2) Elige unidades coherentes para energía: en SI trabaja todo en N, m y Pa (1 N·m = 1 Joule [J]), o si trabajas en N, mm y MPa recuerda dividir entre 1000 al final para pasar de N·mm a Joules.\n3) Integra U = Σ ∫ [fuerza_interna² / (2·rigidez)] dx tramo por tramo.\n4) Si hay UNA sola carga puntual P y te piden el desplazamiento δ en su punto y dirección de aplicación, iguala directamente W_e = ½·P·δ = U y despeja δ = 2U/P.\n5) Si es un problema de impacto con altura h, calcula primero el desplazamiento estático δ_est = W/k (con W = m·g), luego FI = 1 + √(1 + 2h/δ_est) y finalmente δ_max = FI·δ_est y σ_max = FI·σ_est (verificando σ_max ≤ σ_y).",
        "formulas": [
          {
            "nombre": "Energía de deformación elástica (axial, flexión, torsión y cortante)",
            "expresion": "U_axial = ∫ [ N(x)² / (2·A·E) ] dx   (constante: P²·L / 2AE)\nU_flex  = ∫ [ M(x)² / (2·E·I) ] dx\nU_tors  = ∫ [ T(x)² / (2·J·G) ] dx   (constante: T²·L / 2JG)",
            "variables": "U: energía de deformación elástica [J = N·m]; N(x): fuerza axial [N]; M(x): momento flexionante [N·m]; T(x): torque [N·m]; A: área [m²]; I: momento de inercia [m⁴]; J: momento polar [m⁴]; E, G: módulos elásticos [Pa = N/m²]; L: longitud [m]. Siempre U ≥ 0.",
            "equivalenciaIngles": "Con fuerzas en lb, longitudes en in, áreas en in², inercias en in⁴ y E, G en psi ⇒ U resulta en lb·in (1 lb·ft = 12 lb·in = 1.3558 J)."
          },
          {
            "nombre": "Densidad de energía, resiliencia y factor de impacto elástico",
            "expresion": "u = σ² / (2·E) + τ² / (2·G)   |   u_r = σ_pl² / (2·E)\nImpacto elástico (altura h): FI = 1 + √(1 + 2·h / δ_est)   |   δ_max = FI · δ_est   |   σ_max = FI · σ_est",
            "variables": "u: densidad de energía [J/m³ = Pa]; u_r: módulo de resiliencia [J/m³]; h: altura de caída libre [m o mm]; δ_est: deflexión estática producida por el peso W = m·g [m o mm]; FI: factor de amplificación dinámica por impacto [adim., ≥ 2 para carga súbita h = 0].",
            "equivalenciaIngles": "u y u_r en lb·in/in³ (= psi); h y δ_est en pulgadas [in]; FI es adimensional."
          }
        ],
        "trampaExamen": "• Intentar sumar energías calculadas por separado para dos cargas (U₁ + U₂) en vez de sumar las fuerzas internas antes de elevar al cuadrado: error conceptual muy penalizado en exámenes.\n• Confundir unidades de energía al trabajar en N, mm y MPa: el resultado sale en N·mm (= mJ), por lo que debe dividirse entre 1000 para reportarlo en Joules (J = N·m).\n• En problemas de impacto con carga aplicada súbitamente (h = 0), olvidar que FI = 2 (esfuerzo doble) y usar erróneamente FI = 1.\n• Olvidar que al calcular δ_est para un impacto se usa el PESO W = m·g [N], NO la masa m [kg].\n• Usar W_e = ½·P·δ = U cuando hay dos o más cargas externas activas al mismo tiempo (con múltiples cargas se debe usar Castigliano o trabajo virtual).",
        "aplicacionLab": "En el Laboratorio de Materiales del CUCEI, las pruebas de impacto Charpy (ASTM E23) evalúan la tenacidad (energía absorbida hasta la fractura) de aceros estructurales y soldaduras. En Ingeniería Civil sísmica y de puentes, la energía de deformación es la base física de los amortiguadores/disipadores de energía, la protección de pilas contra impactos vehiculares, y la formulación matricial de rigidez del Método de los Elementos Finitos (SAP2000, ETABS). Bibliografía: Beer & Johnston (Cap. 11), Hibbeler (Cap. 14), Gere & Goodno (Caps. 2 y 9)."
      },
      "ejemploResuelto": {
        "titulo": "Energía elástica en barra de acero a tensión",
        "enunciado": "Una barra de acero de L = 2.0 m, A = 400 mm² y E = 200 GPa se carga gradualmente con P = 80 kN. Calcula la energía de deformación U en Joules.",
        "datos": [
          "P = 80,000 N",
          "L = 2.0 m",
          "A = 400×10⁻⁶ m²",
          "E = 200×10⁹ N/m²"
        ],
        "pasos": [
          "Convertimos todo a Newtons y metros para obtener Joules (N·m) directamente.",
          "Denominador: 2·A·E = 2 × (4×10⁻⁴) × (200×10⁹) = 1.60 × 10⁸ N.",
          "Numerador: P²·L = (80,000)² × 2.0 = 1.28 × 10¹⁰ N²·m.",
          "Dividimos: U = (1.28×10¹⁰) / (1.60×10⁸) = 80.0 J."
        ],
        "resultadoFinal": "U = 80.0 J"
      },
      "ejercicios": [
        {
          "id": "sol-t11-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Energía elástica en tensor de acero",
          "enunciado": "Un tensor de acero de L = 3.0 m, A = 500 mm² y E = 200 GPa resiste una carga axial P = 100 kN.",
          "datos": [
            "P = 100 kN",
            "L = 3.0 m",
            "A = 500 mm²",
            "E = 200 GPa"
          ],
          "pregunta": "Calcula la energía de deformación almacenada U en Joules (J).",
          "unidad": "J",
          "respuestaCorrecta": 150,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "U = P²·L / (2·A·E)."
            },
            {
              "nivel": 2,
              "titulo": "Unidades SI base",
              "texto": "P = 100,000 N, L = 3.0 m, A = 5×10⁻⁴ m², E = 200×10⁹ N/m²."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "(10¹⁰ × 3) / (2 × 5×10⁻⁴ × 200×10⁹) = 3×10¹⁰ / 2×10⁸."
            }
          ],
          "solucion": [
            "U = (100,000² × 3.0) / (2 × 5×10⁻⁴ × 200×10⁹) = 150.0 J."
          ]
        },
        {
          "id": "sol-t11-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Energía de flexión en voladizo con par constante",
          "enunciado": "Una viga en voladizo de L = 3.0 m y EI = 9.0×10⁶ N·m² recibe un momento constante M₀ = 18 kN·m en su extremo libre.",
          "datos": [
            "L = 3.0 m",
            "EI = 9.0×10⁶ N·m²",
            "M(x) = 18,000 N·m constante"
          ],
          "pregunta": "Calcula la energía de deformación por flexión U en Joules (J).",
          "unidad": "J",
          "respuestaCorrecta": 54,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Como M₀ es constante, U = M₀² · L / (2 · EI)."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "Usa M₀ = 18,000 N·m y EI en N·m²."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "(18,000² × 3) / (2 × 9×10⁶) = 972×10⁶ / 18×10⁶."
            }
          ],
          "solucion": [
            "U = (18,000² × 3.0) / (2 × 9.0×10⁶) = 54.0 J."
          ]
        },
        {
          "id": "sol-t11-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "No superposición de energías y módulo de resiliencia",
          "enunciado": "Una barra soporta primero P₁ y almacena energía U₁; luego se añade P₂ = P₁ en la misma dirección (carga total 2P₁).",
          "datos": [
            "U(P) = P²L / (2AE)"
          ],
          "pregunta": "¿Cuánta energía almacena con la carga combinada 2P₁?",
          "opciones": [
            {
              "id": "a",
              "texto": "2 · U₁ (por superposición lineal)."
            },
            {
              "id": "b",
              "texto": "4 · U₁ (porque la energía es cuadrática respecto a la carga)."
            },
            {
              "id": "c",
              "texto": "U₁ / 2."
            },
            {
              "id": "d",
              "texto": "No depende de P."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Dependencia en P",
              "texto": "U es proporcional a P²."
            },
            {
              "nivel": 2,
              "titulo": "Evalúa 2P₁",
              "texto": "(2P₁)² = 4·P₁²."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "La energía NO es superponible linealmente."
            }
          ],
          "solucion": [
            "Al duplicar la carga elástica, tanto la fuerza como el desplazamiento se duplican, cuadruplicando el área U = ½Pδ. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t11-q1",
          "pregunta": "La energía elástica almacenada por unidad de volumen hasta la fluencia se llama:",
          "opciones": [
            "Módulo de resiliencia u_r.",
            "Módulo de Poisson.",
            "Factor de seguridad.",
            "Radio de giro."
          ],
          "correcta": 0,
          "explicacion": "u_r = σ_y²/(2E) mide cuánta energía elástica absorbe el material sin deformarse permanentemente."
        },
        {
          "id": "sol-t11-q2",
          "pregunta": "En una viga larga esbelta, ¿qué término suele dominar más del 95% de la energía de deformación total?",
          "opciones": [
            "La flexión.",
            "El cortante.",
            "La torsión.",
            "El peso del aire."
          ],
          "correcta": 0,
          "explicacion": "En vigas esbeltas (L/h > 8) la energía por flexión domina ampliamente sobre la de cortante."
        },
        {
          "id": "sol-t11-q3",
          "pregunta": "1 Joule equivale en unidades mecánicas a:",
          "opciones": [
            "1 N/m",
            "1 N·m",
            "1 N/m²",
            "1 kg/m³"
          ],
          "correcta": 1,
          "explicacion": "Trabajo = fuerza × desplazamiento = N·m = J."
        }
      ]
    },
    {
      "id": "sol-t12",
      "numero": 12,
      "titulo": "Métodos energéticos y deflexiones en vigas",
      "resumen": "Ecuación de la elástica, segundo teorema de Castigliano, fórmulas estándar de flechas y control de servicio.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Curva elástica y flecha máxima en viga simplemente apoyada\"><line x1=\"40\" y1=\"54\" x2=\"340\" y2=\"54\" stroke=\"#475569\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><path d=\"M40 54 Q190 124 340 54\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/><polygon points=\"40,56 31,70 49,70\" fill=\"#94a3b8\"/><circle cx=\"340\" cy=\"63\" r=\"6\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><line x1=\"190\" y1=\"16\" x2=\"190\" y2=\"48\" stroke=\"#f59e0b\" stroke-width=\"3\"/><polygon points=\"190,53 184,42 196,42\" fill=\"#f59e0b\"/><text x=\"198\" y=\"34\" fill=\"#fbbf24\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">P</text><line x1=\"190\" y1=\"54\" x2=\"190\" y2=\"89\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"198\" y=\"80\" fill=\"#6ee7b7\" font-size=\"12\" font-family=\"monospace\">δ_max = PL³/(48EI)</text><text x=\"128\" y=\"138\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">Castigliano: δ_i = ∂U / ∂P_i</text></svg>",
      "pieDiagrama": "Elástica deformada de una viga y cálculo de flecha máxima por integración o Castigliano.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nAdemás de verificar que una viga o armadura NO se rompa (estado límite de resistencia), el ingeniero civil debe garantizar que NO se deforme en exceso (estado límite de servicio: evitar pisos que vibren, muros divisorios agrietados, cancelería atorada o estancamiento de agua en azoteas). Para calcular deflexiones verticales v(x) y giros (pendientes) θ(x) en cualquier punto se usan tanto la integración directa de la ecuación de la elástica como los métodos energéticos (Segundo Teorema de Castigliano y Trabajo Virtual / Carga Unitaria).\n• v(x) (o y(x)): deflexión o flecha vertical del eje neutro de la viga en la posición x [m o mm].\n• θ(x) = dv/dx: pendiente o ángulo de rotación de la tangente a la curva elástica [radianes].\n• EI: rigidez a flexión de la viga [N·m² o N·mm²]; cuanto mayor es EI, menor es la deflexión.\n• δ_i: desplazamiento generalizado (flecha lineal en m/mm o giro angular en rad) en el punto y dirección de la fuerza P_i (o par M_i).\n• Q (o P_ficticia): carga puntual ficticia (o carga unitaria virtual = 1) colocada exactamente en el punto y dirección donde se desea calcular la deflexión cuando no existe una carga real ahí; se hace Q → 0 después de derivar.\n• ∂M/∂P_i (o m(x)): derivada parcial del momento flexionante respecto a P_i, físicamente idéntica al momento flexionante m(x) producido por una carga unitaria virtual aplicada en ese punto.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEcuación de la elástica: de la curvatura geométrica exacta 1/ρ = v'' / [1 + (v')²]^(3/2) y la relación momento-curvatura de Navier 1/ρ = M/(EI), asumiendo pendientes pequeñas (v' << 1 ⇒ (v')² ≈ 0), queda la EDO lineal de segundo orden EI·(d²v/dx²) = M(x). Integrando dos veces se obtienen θ(x) y v(x) con dos constantes C₁, C₂ determinadas por las condiciones de frontera (apoyo simple v = 0; empotramiento v = 0 y v' = 0).\nSegundo Teorema de Castigliano (1879): para una estructura elástica lineal donde U es función de las cargas externas P₁, P₂, ..., P_n, un incremento dP_i cambia la energía en dU = (∂U/∂P_i)·dP_i; igualando el incremento de trabajo externo demuestra que δ_i = ∂U/∂P_i. Derivando dentro de la integral (regla de Leibniz) se evita elevar M(x) al cuadrado:\n• Vigas: δ_i = ∫₀ᴸ [ M(x) · (∂M/∂P_i) / (EI) ] dx (para giro θ_i se aplica un par M_i y se deriva ∂M/∂M_i).\n• Armaduras: δ_i = Σ [ (N_k · (∂N_k/∂P_i) · L_k) / (A_k · E_k) ] (equivale exactamente al Método de Trabajo Virtual Σ n_k·N_k·L_k/(A_k·E_k)).\nHipótesis obligatorias:\n• Material elástico lineal (relación fuerza-desplazamiento lineal), pequeñas deformaciones y temperatura constante.\n• Apoyos rígidos (sin asentamientos elásticos desconocidos) y deflexión por cortante despreciable (vigas esbeltas L/h ≥ 10).\nCuándo falla el modelo: en materiales no lineales (el Teorema de Castigliano requiere energía complementaria U*, no U), en concreto reforzado agrietado (donde se debe usar inercia efectiva I_e de Branson y considerar flujo plástico a largo plazo) o en vigas muy peraltadas.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• En EI·v'' = M(x): con x hacia la derecha y v positivo hacia ARRIBA, M > 0 produce curvatura positiva (concavidad arriba) y las flechas hacia abajo resultan negativas (v < 0).\n• En Castigliano / Carga Unitaria: el signo de δ_i indica si el desplazamiento ocurre en el MISMO sentido supuesto para P_i (δ_i > 0) o en sentido OPUESTO (δ_i < 0). Si supones P_i hacia abajo y obtienes δ_i > 0, la viga baja.\n• Límites de servicio habituales en México (NTC-CDMX / ACI 318): flecha máxima por carga viva ≤ L/360 en entrepisos (L/240 total o L/480 si soporta muros frágiles).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Decide el método más eficiente: usa integración de EI·v'' = M(x) o superposición de tablas cuando buscas la ecuación completa v(x) o la flecha máxima en un caso simple; usa Castigliano / Carga Unitaria cuando buscas la deflexión o giro en UN punto específico o en armaduras/marcos.\n2) Si usas Castigliano y NO hay una carga real en el punto y dirección buscados, coloca ahí una carga ficticia Q (o par M₀ para giro).\n3) Escribe las expresiones M(x) para cada tramo en función de las cargas reales y de Q, deriva ∂M/∂Q ANTES de integrar, y luego evalúa Q = 0 en M(x) para simplificar drásticamente la integral!\n4) Si usas integración directa, define claramente todas las condiciones de frontera (v = 0 en apoyos, v' = 0 en empotramientos) y condiciones de continuidad entre tramos (v_izq = v_der y v'_izq = v'_der).\n5) Revisa unidades con rigor extremo: EI en N·m² con L en m y P en N da δ en metros (multiplica por 1000 para mm); o usa N, mm y MPa desde el inicio.",
        "formulas": [
          {
            "nombre": "Ecuación diferencial de la elástica y casos canónicos de deflexión",
            "expresion": "EI · (d²v / dx²) = M(x)   |   θ(x) = dv / dx\nApoyada + uniforme w: δ_max = (5 · w · L⁴) / (384 · E · I)   |   Apoyada + puntual P centro: δ_max = (P · L³) / (48 · E · I)\nVoladizo + puntual P extremo: δ_max = (P · L³) / (3 · E · I)  |  Voladizo + uniforme w: δ_max = (w · L⁴) / (8 · E · I)",
            "variables": "v(x): deflexión vertical [m o mm]; θ(x): giro [rad]; E: módulo de Young [Pa o MPa]; I: momento de inercia [m⁴ o mm⁴]; w: carga distribuida [N/m o N/mm]; P: carga puntual [N]; L: claro o longitud del voladizo [m o mm].",
            "equivalenciaIngles": "Con P [kip], L [in] (¡L en pulgadas, NO en pies!), E [ksi], I [in⁴] ⇒ δ en pulgadas [in]. Con w [kip/ft] divide entre 12 para pasar a kip/in."
          },
          {
            "nombre": "Segundo Teorema de Castigliano (vigas y armaduras)",
            "expresion": "Vigas (flexión): δ_i = ∂U / ∂P_i = ∫₀ᴸ [ M(x) · (∂M / ∂P_i) / (E · I) ] dx   |   θ_i = ∫₀ᴸ [ M(x) · (∂M / ∂M_i) / (E · I) ] dx\nArmaduras: δ_i = Σ [ (N_k · (∂N_k / ∂P_i) · L_k) / (A_k · E_k) ]",
            "variables": "δ_i: desplazamiento en el punto y sentido de P_i [m]; θ_i: rotación en el punto y sentido de M_i [rad]; M(x): momento interno [N·m]; N_k: fuerza axial en la barra k [N]; L_k, A_k, E_k: longitud, área y módulo de la barra k.",
            "equivalenciaIngles": "Mismas expresiones; usando kip, in, in², in⁴, ksi ⇒ δ_i en in y θ_i en rad."
          }
        ],
        "trampaExamen": "• Sustituir Q = 0 en M(x) ANTES de calcular la derivada parcial ∂M/∂Q (eso anula la derivada y da cero!): primero se deriva ∂M/∂Q y SOLO DESPUÉS se iguala Q = 0 en M(x).\n• En las fórmulas canónicas con L³ o L⁴, mezclar L en metros con I en mm⁴ o cm⁴: un error de 10³ en L elevado a la cuarta potencia produce un error de 10¹²!\n• Olvidar que el giro θ resultante de Castigliano o de EI·v' = ∫ M dx está en RADIANES (si se piden grados, multiplicar por 180/π).\n• Aplicar v' = 0 en el centro de una viga simplemente apoyada cuando la carga es ASIMÉTRICA: la deflexión máxima solo ocurre en L/2 si la viga y las cargas son simétricas.\n• En vigas con carga puntual en un extremo de voladizo o cambio de rigidez EI, olvidar dividir la integral en dos tramos con sus respectivos límites.",
        "aplicacionLab": "El control de deflexiones suele gobernar el peralte de trabes metálicas de claros grandes, losas aligeradas y puentes peatonales del Área Metropolitana de Guadalajara (NTC-CDMX Diseño de Estructuras de Concreto y Acero, ACI 318 Tabla 24.2.2, AISC 360 Cap. L). En el Laboratorio de Estructuras del CUCEI se mide la flecha en el centro del claro con comparadores de carátula (deformímetros) y sensores LVDT al incrementar la carga, verificando experimentalmente la rigidez EI real de la viga y la exactitud de Castigliano. Bibliografía: Beer & Johnston (Caps. 9 y 11), Hibbeler (Caps. 12 y 14), Gere & Goodno (Cap. 9)."
      },
      "ejemploResuelto": {
        "titulo": "Deflexión en la punta de un voladizo por Castigliano",
        "enunciado": "Un voladizo de L = 3.0 m y EI = 1.8×10⁷ N·m² carga P = 20 kN en su extremo libre. Calcula la flecha δ en milímetros.",
        "datos": [
          "L = 3.0 m",
          "P = 20,000 N",
          "EI = 1.8×10⁷ N·m²"
        ],
        "pasos": [
          "Momento interno midiendo x desde el extremo libre: M(x) = −P·x → ∂M/∂P = −x.",
          "Por Castigliano: δ = ∫₀ᴸ [(-Px)(-x)/(EI)] dx = (P/EI) · [x³/3]₀ᴸ = PL³ / (3EI).",
          "Sustituimos: δ = (20,000 × 3.0³) / (3 × 1.8×10⁷) = 540,000 / 54,000,000 = 0.010 m = 10.0 mm."
        ],
        "resultadoFinal": "δ = 10.0 mm"
      },
      "ejercicios": [
        {
          "id": "sol-t12-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Flecha al centro de viga simplemente apoyada",
          "enunciado": "Una viga simplemente apoyada de L = 6.0 m y rigidez EI = 1.5×10⁷ N·m² soporta P = 30 kN al centro del claro.",
          "datos": [
            "L = 6.0 m",
            "P = 30 kN = 30,000 N",
            "EI = 1.5×10⁷ N·m²"
          ],
          "pregunta": "Calcula la deflexión máxima δ_max al centro del claro en milímetros (mm).",
          "unidad": "mm",
          "respuestaCorrecta": 9,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.15,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "δ_max = P·L³ / (48·EI)."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "Usa N y m para obtener metros, y multiplica por 1,000 para pasar a mm."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "(30,000 × 216) / (48 × 1.5×10⁷) = 0.009 m."
            }
          ],
          "solucion": [
            "δ_max = (30,000 × 6³) / (48 × 1.5×10⁷) = 0.0090 m = 9.0 mm."
          ]
        },
        {
          "id": "sol-t12-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Flecha de voladizo con carga distribuida",
          "enunciado": "Un voladizo de L = 4.0 m y EI = 2.0×10⁷ N·m² soporta una carga uniforme w = 10 kN/m en toda su longitud.",
          "datos": [
            "L = 4.0 m",
            "w = 10 kN/m = 10,000 N/m",
            "EI = 2.0×10⁷ N·m²"
          ],
          "pregunta": "Calcula la deflexión en el extremo libre δ_B en milímetros (mm).",
          "unidad": "mm",
          "respuestaCorrecta": 16,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "δ_B = w·L⁴ / (8·EI)."
            },
            {
              "nivel": 2,
              "titulo": "Potencia de L",
              "texto": "L⁴ = 4⁴ = 256 m⁴."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "(10,000 × 256) / (8 × 2.0×10⁷) = 0.016 m → 16.0 mm."
            }
          ],
          "solucion": [
            "δ_B = (10,000 × 256) / (1.6×10⁸) = 0.016 m = 16.0 mm."
          ]
        },
        {
          "id": "sol-t12-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Carga ficticia en el teorema de Castigliano",
          "enunciado": "Deseas calcular con Castigliano la deflexión vertical en el punto C de una viga donde NO actúa ninguna carga puntual real.",
          "datos": [
            "δ_C = ∂U / ∂Q evaluado en Q = 0"
          ],
          "pregunta": "¿Cuál es el procedimiento correcto del método de Castigliano?",
          "opciones": [
            {
              "id": "a",
              "texto": "Castigliano no puede calcular desplazamientos en puntos descargados."
            },
            {
              "id": "b",
              "texto": "Se aplica una carga ficticia Q en C, se deriva ∂M/∂Q antes de igualar Q = 0 y luego se integra con Q = 0."
            },
            {
              "id": "c",
              "texto": "Se iguala Q = 0 antes de derivar M respecto a Q."
            },
            {
              "id": "d",
              "texto": "Se divide la carga distribuida entre cero."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Orden de operaciones",
              "texto": "Si pones Q = 0 antes de derivar, ∂M/∂Q se pierde."
            },
            {
              "nivel": 2,
              "titulo": "Simplificación limpia",
              "texto": "Deriva primero ∂M/∂Q y luego sustituye Q = 0 dentro de M(x) antes de integrar."
            },
            {
              "nivel": 3,
              "titulo": "Para giros",
              "texto": "Para calcular un giro θ_C se aplica un par ficticio M_0."
            }
          ],
          "solucion": [
            "Se coloca una carga ficticia Q en el punto y dirección deseados, se calcula ∂M/∂Q y después se sustituye Q = 0 antes de integrar. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sol-t12-q1",
          "pregunta": "Si duplicas el claro L de una viga con carga uniformemente distribuida w, su flecha máxima:",
          "opciones": [
            "Se duplica.",
            "Aumenta 4 veces.",
            "Aumenta 8 veces.",
            "Aumenta 16 veces (L⁴)."
          ],
          "correcta": 3,
          "explicacion": "δ es proporcional a L⁴ en cargas distribuidas: 2⁴ = 16."
        },
        {
          "id": "sol-t12-q2",
          "pregunta": "En un apoyo empotrado, las condiciones de frontera de la elástica son:",
          "opciones": [
            "v = 0 y v' = 0 (flecha y pendiente nulas).",
            "v = 0 y M = 0.",
            "v máximo y v' = 0.",
            "Solo v = 0."
          ],
          "correcta": 0,
          "explicacion": "El empotramiento impide tanto el desplazamiento vertical como la rotación."
        },
        {
          "id": "sol-t12-q3",
          "pregunta": "El producto EI en el denominador de todas las fórmulas de deflexión se conoce como:",
          "opciones": [
            "Módulo de sección.",
            "Rigidez a la flexión.",
            "Energía potencial.",
            "Flujo cortante."
          ],
          "correcta": 1,
          "explicacion": "EI controla qué tanto se opone la viga a curvarse bajo un momento M."
        }
      ]
    }
  ]
});
