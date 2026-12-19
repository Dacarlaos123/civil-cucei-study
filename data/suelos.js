/* CivilCUCEI Study — Mecánica de Suelos I (Libro Virtual: 11 capítulos — Teoría CUCEI ampliada) */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  "id": "suelos",
  "codigo": "IC-207",
  "nombre": "Mecánica de Suelos I",
  "nombreCorto": "Suelos I",
  "semestre": "5.º Semestre · CUCEI",
  "color": "#f59e0b",
  "icono": "layers",
  "descripcion": "Libro virtual completo: relaciones de fases, granulometría y SUCS, compactación y Darcy, esfuerzos efectivos, Boussinesq/Newmark, consolidación primaria y tiempo, triaxial Mohr-Coulomb, empujes de tierras y capacidad de carga.",
  "bibliografia": [
    "Juárez Badillo, E. & Rico Rodríguez, A. — Mecánica de Suelos, Tomo 1 y Tomo 2 (Limusa).",
    "Das, Braja M. — Fundamentos de Ingeniería Geotécnica (Cengage Learning).",
    "Lambe, T. W. & Whitman, R. V. — Mecánica de Suelos (Limusa)."
  ],
  "temas": [
    {
      "id": "sue-t1",
      "numero": 1,
      "titulo": "Fases del suelo y relaciones volumétrico-gravimétricas (e, n, w, S, Gs)",
      "resumen": "Diagrama de tres fases (sólidos, agua y aire), relación de vacíos, porosidad, humedad y saturación.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Diagrama de tres fases del suelo: aire, agua y sólidos\"><rect x=\"118\" y=\"18\" width=\"144\" height=\"34\" fill=\"#1e293b\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><rect x=\"118\" y=\"52\" width=\"144\" height=\"38\" fill=\"rgba(14,165,233,0.28)\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><rect x=\"118\" y=\"90\" width=\"144\" height=\"54\" fill=\"rgba(245,158,11,0.26)\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><text x=\"172\" y=\"39\" fill=\"#cbd5e1\" font-size=\"11.5\" font-family=\"monospace\">AIRE</text><text x=\"172\" y=\"75\" fill=\"#bae6fd\" font-size=\"11.5\" font-family=\"monospace\">AGUA</text><text x=\"160\" y=\"121\" fill=\"#fde68a\" font-size=\"11.5\" font-family=\"monospace\">SÓLIDOS</text><text x=\"72\" y=\"39\" fill=\"#94a3b8\" font-size=\"11\" font-family=\"monospace\">V_a</text><text x=\"72\" y=\"75\" fill=\"#7dd3fc\" font-size=\"11\" font-family=\"monospace\">V_w</text><text x=\"72\" y=\"121\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">V_s</text><path d=\"M58 18 H48 V90 H58\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><text x=\"18\" y=\"58\" fill=\"#38bdf8\" font-size=\"11\" font-family=\"monospace\">V_v</text><text x=\"276\" y=\"39\" fill=\"#94a3b8\" font-size=\"11\" font-family=\"monospace\">W_a = 0</text><text x=\"276\" y=\"75\" fill=\"#7dd3fc\" font-size=\"11\" font-family=\"monospace\">W_w</text><text x=\"276\" y=\"121\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">W_s</text><text x=\"276\" y=\"148\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">S·e = w·Gs</text></svg>",
      "pieDiagrama": "Diagrama de tres fases: volúmenes a la izquierda (V_v = V_a + V_w) y pesos a la derecha.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nA diferencia del acero o del concreto, un suelo natural es un medio poroso trifásico compuesto por un esqueleto de partículas sólidas minerales (fase sólida, volumen V_s y peso W_s) rodeado de poros o vacíos (volumen V_v) que están parcialmente llenos de agua (V_w, W_w) y parcialmente llenos de aire (V_a, peso despreciable W_a ≈ 0). El diagrama de fases separa idealmente las tres fases para definir parámetros adimensionales y pesos específicos que permiten diagnosticar qué tan suelto, húmedo, denso o compresible es un depósito de suelo.\n• V_t = V_s + V_v = V_s + V_w + V_a: volumen total de la muestra de suelo [m³ o cm³].\n• W_t = W_s + W_w: peso total de la muestra húmeda [kN o gf] (el peso del aire se considera cero).\n• e = V_v / V_s: relación de vacíos (adimensional, decimal); mide el espacio hueco por cada unidad de volumen SÓLIDO (puede superar 1.0 en arcillas muy blandas, ej. CDMX e = 5–10; arenas 0.4–0.9).\n• n = V_v / V_t: porosidad (adimensional o %); fracción del volumen TOTAL ocupada por vacíos (SIEMPRE 0 < n < 1).\n• w = W_w / W_s: contenido de agua o humedad natural (decimal o %); cociente entre el peso del agua y el peso SECO de sólidos (¡puede ser > 100% en arcillas muy húmedas o suelos orgánicos!).\n• S (o G_w) = V_w / V_v: grado de saturación (decimal o %); porcentaje de los vacíos ocupado por agua (0% suelo totalmente seco, 100% suelo totalmente saturado).\n• G_s = γ_s / γ_w = W_s / (V_s · γ_w): densidad relativa (gravedad específica) de los sólidos minerales (adimensional; típica 2.65 en arenas de cuarzo, 2.68–2.75 en arcillas, 2.3–2.5 en tobas pumíticas/\"jal\" de Guadalajara).\n• γ_m (o γ_t) = W_t / V_t: peso específico húmedo o natural [kN/m³].\n• γ_d = W_s / V_t: peso específico seco (peso de sólidos contenido en el volumen total del suelo) [kN/m³].\n• γ_sat: peso específico saturado (cuando S = 100% y V_w = V_v) [kN/m³].\n• γ' = γ_sat − γ_w: peso específico sumergido o boyante debajo del nivel freático [kN/m³].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nTodas las relaciones volumétrico-gravimétricas se deducen por álgebra elemental fijando un volumen de referencia unitario en el diagrama de fases (el truco clásico de Juárez Badillo & Das: suponer V_s = 1, por lo que V_v = e, V_t = 1 + e, W_s = G_s·γ_w y W_w = w·W_s = w·G_s·γ_w; además V_w = W_w/γ_w = w·G_s).\n• Dividiendo V_w / V_v se obtiene la identidad maestra de la geotecnia: S = (w·G_s) / e ⇒ S·e = w·G_s.\n• Relación e–n: n = V_v/V_t = e / (1 + e) y recíprocamente e = n / (1 − n).\n• Peso específico húmedo: γ_m = W_t/V_t = (G_s + S·e)·γ_w / (1 + e) = γ_d·(1 + w), con γ_d = G_s·γ_w / (1 + e).\n• Densidad relativa de arenas D_r = (e_max − e) / (e_max − e_min) mide qué tan compacta está una arena respecto a sus estados más suelto y más denso posibles.\nHipótesis obligatorias:\n• Peso del aire despreciable (W_a = 0) y agua libre con γ_w = 9.81 kN/m³ (o 1.0 g/cm³ = 1.0 t/m³) sin sales disueltas en exceso.\n• Partículas sólidas incompresibles (durante compactación o consolidación, V_s y W_s permanecen INVARIANTES; únicamente cambia V_v y por tanto e).\nCuándo falla el modelo: en suelos con alta materia orgánica o yeso soluble (el secado al horno a 110 °C quema materia orgánica o deshidrata agua estructural, distorsionando W_s y w; debe secarse a 60 °C) o en suelos con poros internos cerrados en partículas volcánicas (como la pómez/\"jal\" de Guadalajara, donde G_s aparente es menor).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Todas las magnitudes de fases son positivas: e > 0; 0 < n < 1 (0% < n < 100%); 0 ≤ S ≤ 1 (0% ≤ S ≤ 100%); w ≥ 0; γ_d ≤ γ_m ≤ γ_sat.\n• Regla de decimales en S·e = w·G_s: si escribes w en decimal (ej. 24% → 0.24), S resulta en decimal (ej. 0.85 → 85%); si escribes ambos en porcentaje también cancela el factor 100, pero NUNCA mezcles uno en % y otro en decimal!\n• En problemas de bancos de préstamo a terraplén: la masa/volumen de SÓLIDOS (W_s y V_s) es lo ÚNICO que se conserva del banco al terraplén (γ_d,banco·V_banco = γ_d,terraplén·V_terraplén).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Dibuja SIEMPRE el bloque de tres fases (Sólidos abajo, Agua en medio, Aire arriba) con volúmenes a la izquierda y pesos a la derecha.\n2) Identifica si el suelo está seco (S = 0, W_w = 0), parcialmente saturado (0 < S < 1) o completamente saturado (S = 1, V_a = 0).\n3) Si no dan ningún volumen o peso absoluto, fija V_s = 1 m³ (o V_t = 1 m³ si dan γ_m y w) para llenar las 6 casillas del diagrama de fases sin memorizar 20 fórmulas!\n4) Aplica S·e = w·G_s y γ_d = γ_m/(1 + w) con w y S en forma decimal.\n5) Comprueba coherencia física del resultado: ¿quedó 0 < S ≤ 100%? ¿γ_d < γ_m ≤ γ_sat? ¿n < e? (Siempre n < e porque n = e/(1+e)).",
        "formulas": [
          {
            "nombre": "Definiciones básicas de fases e identidad fundamental S·e = w·Gs",
            "expresion": "e = V_v / V_s   |   n = V_v / V_t = e / (1 + e)   |   e = n / (1 − n)\nw = W_w / W_s   |   S = V_w / V_v   |   G_s = W_s / (V_s · γ_w)   |   S · e = w · G_s",
            "variables": "V_v, V_s, V_w, V_t: volúmenes de vacíos, sólidos, agua y total [m³ o cm³]; W_w, W_s: pesos de agua y sólidos secos [kN o g]; e: relación de vacíos [adim.]; n: porosidad [0 < n < 1]; w: humedad [decimal]; S: saturación [0 ≤ S ≤ 1]; G_s: densidad relativa de sólidos [adim., ≈ 2.65–2.75].",
            "equivalenciaIngles": "e, n, w, S, G_s son adimensionales (idénticos en SI e Inglés). γ_w = 62.4 lb/ft³ (pcf) en Sistema Inglés; 9.81 kN/m³ = 1.00 g/cm³ = 1.00 t/m³ en SI."
          },
          {
            "nombre": "Pesos específicos (húmedo, seco, saturado y sumergido) y conservación en terraplenes",
            "expresion": "γ_m = [ (G_s + S·e) / (1 + e) ] · γ_w   |   γ_d = γ_m / (1 + w) = (G_s · γ_w) / (1 + e)\nγ_sat = [ (G_s + e) / (1 + e) ] · γ_w   |   γ' = γ_sat − γ_w = [ (G_s − 1) / (1 + e) ] · γ_w\nBanco → Terraplén: V_banco / (1 + e_banco) = V_terr / (1 + e_terr)   ⇔   γ_d,banco · V_banco = γ_d,terr · V_terr",
            "variables": "γ_m: peso específico húmedo [kN/m³]; γ_d: peso específico seco [kN/m³]; γ_sat: saturado [kN/m³]; γ': sumergido [kN/m³]; γ_w = 9.81 kN/m³.",
            "equivalenciaIngles": "1 kN/m³ = 6.3659 lb/ft³ (pcf); 1 t/m³ = 9.81 kN/m³ = 62.43 pcf. Valores típicos: γ_d ≈ 14–20 kN/m³ (90–125 pcf)."
          }
        ],
        "trampaExamen": "• Calcular la humedad w dividiendo W_w entre el peso TOTAL W_t en lugar del peso SECO W_s: w SIEMPRE es W_w / W_s (en mecánica de suelos la referencia invariante son los sólidos!).\n• Mezclar porcentajes con decimales en S·e = w·G_s o en γ_d = γ_m/(1 + w) (ej. escribir 1 + 18 en vez de 1 + 0.18).\n• Confundir porosidad n (denominador V_t) con relación de vacíos e (denominador V_s): recuerda que siempre e > n.\n• Usar γ_m directamente para calcular volumen de excavación en un banco de préstamo sin conservar el peso seco W_s = γ_d·V.\n• Olvidar restar γ_w al calcular γ' debajo del nivel freático o confundir g/cm³ con kN/m³ (multiplica g/cm³ × 9.81 = kN/m³).",
        "aplicacionLab": "En el Laboratorio de Mecánica de Suelos del CUCEI estas son las prácticas fundacionales: determinación del contenido de agua por secado en horno a 110±5 °C (ASTM D2216 / NMX-C-416), peso específico volumétrico con parafina o cilindro calibrado y densidad relativa de sólidos G_s con matraz/picnómetro calibrado (ASTM D854). En obra civil rige el control de bancos de préstamo y terracerías carreteres (SICT), así como la caracterización de los suelos volcánicos arenosos (\"jal\") del Área Metropolitana de Guadalajara. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Cap. 2), Braja M. Das (Cap. 3), Lambe & Whitman (Cap. 3)."
      },
      "ejemploResuelto": {
        "titulo": "Peso volumétrico seco y saturación desde una muestra",
        "enunciado": "Una muestra de suelo húmedo tiene γ_m = 19.2 kN/m³, w = 20% (0.20) y Gs = 2.65. Calcula γ_d, e y S.",
        "datos": [
          "γ_m = 19.2 kN/m³, w = 0.20",
          "Gs = 2.65, γ_w = 9.81 kN/m³"
        ],
        "pasos": [
          "Peso volumétrico seco: γ_d = γ_m / (1 + w) = 19.2 / 1.20 = 16.00 kN/m³.",
          "Relación de vacíos desde γ_d = Gs·γ_w / (1 + e): 1 + e = (2.65 × 9.81) / 16.00 = 1.625 → e = 0.625.",
          "Grado de saturación: S = (w · Gs) / e = (0.20 × 2.65) / 0.625 = 0.848 = 84.8%."
        ],
        "resultadoFinal": "γ_d = 16.00 kN/m³   |   e = 0.625   |   S = 84.8%"
      },
      "ejercicios": [
        {
          "id": "sue-t1-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Relación de vacíos desde muestra inalterada",
          "enunciado": "Muestra cilíndrica con V_m = 500 cm³, W_m = 920 g, peso seco W_s = 760 g y Gs = 2.68.",
          "datos": [
            "V_m = 500 cm³, W_s = 760 g",
            "Gs = 2.68, γ_w = 1.0 g/cm³"
          ],
          "pregunta": "Calcula la relación de vacíos e (adimensional).",
          "unidad": "adim.",
          "respuestaCorrecta": 0.76,
          "toleranciaPorcentaje": 2.5,
          "toleranciaAbsoluta": 0.02,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Volumen sólido",
              "texto": "V_s = W_s / (Gs · γ_w) = 760 / 2.68 = 283.58 cm³."
            },
            {
              "nivel": 2,
              "titulo": "Vacíos",
              "texto": "V_v = 500 − 283.58 = 216.42 cm³."
            },
            {
              "nivel": 3,
              "titulo": "División",
              "texto": "e = 216.42 / 283.58."
            }
          ],
          "solucion": [
            "V_s = 283.58 cm³, V_v = 216.42 cm³ → e = 0.763 ≈ 0.76."
          ]
        },
        {
          "id": "sue-t1-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Grado de saturación con S·e = w·Gs",
          "enunciado": "Un limo arenoso tiene e = 0.80, w = 24% y Gs = 2.70.",
          "datos": [
            "e = 0.80",
            "w = 24%",
            "Gs = 2.70"
          ],
          "pregunta": "Calcula el grado de saturación S en porcentaje (%).",
          "unidad": "%",
          "respuestaCorrecta": 81,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "S = (w · Gs) / e."
            },
            {
              "nivel": 2,
              "titulo": "Porcentaje",
              "texto": "Con w = 24%, S sale directo en %."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(24 × 2.70) / 0.80."
            }
          ],
          "solucion": [
            "S = (24 × 2.70) / 0.80 = 81.0%."
          ]
        },
        {
          "id": "sue-t1-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Porosidad n frente a relación de vacíos e",
          "enunciado": "Una arcilla lacustre blanda reporta e = 1.40.",
          "datos": [
            "n = e / (1 + e)",
            "e = V_v / V_s"
          ],
          "pregunta": "¿Es válido e = 1.40 y por qué la geotecnia prefiere usar e?",
          "opciones": [
            {
              "id": "a",
              "texto": "Es imposible; ambos deben ser < 1."
            },
            {
              "id": "b",
              "texto": "Sí es válido (equivale a n = 58.3%), y se prefiere e porque su denominador V_s permanece constante al comprimirse el suelo."
            },
            {
              "id": "c",
              "texto": "Sí, pero n supera 100%."
            },
            {
              "id": "d",
              "texto": "Solo en suelos secos."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Rango",
              "texto": "V_v puede superar V_s (e > 1), pero siempre V_v < V_m (n < 1)."
            },
            {
              "nivel": 2,
              "titulo": "Porosidad",
              "texto": "n = 1.40 / 2.40 = 58.3%."
            },
            {
              "nivel": 3,
              "titulo": "Estabilidad de V_s",
              "texto": "Los granos minerales no cambian de volumen."
            }
          ],
          "solucion": [
            "e > 1 es común en arcillas blandas; n = 58.3% < 100% y V_s es constante. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t1-q1",
          "pregunta": "En un suelo saturado, S vale:",
          "opciones": [
            "0%",
            "50%",
            "100%",
            "Gs"
          ],
          "correcta": 2,
          "explicacion": "Todos los poros contienen agua (V_w = V_v)."
        },
        {
          "id": "sue-t1-q2",
          "pregunta": "Si la porosidad es n = 0.40, la relación de vacíos e vale:",
          "opciones": [
            "0.40",
            "0.67",
            "0.29",
            "1.50"
          ],
          "correcta": 1,
          "explicacion": "e = 0.40 / (1 − 0.40) = 0.67."
        },
        {
          "id": "sue-t1-q3",
          "pregunta": "¿Qué peso volumétrico es siempre MENOR en un suelo húmedo?",
          "opciones": [
            "γ_sat",
            "γ_m",
            "γ_d (seco)",
            "γ_s"
          ],
          "correcta": 2,
          "explicacion": "γ_d excluye el peso del agua."
        }
      ]
    },
    {
      "id": "sue-t2",
      "numero": 2,
      "titulo": "Granulometría, límites de Atterberg (LL, LP, IP) y clasificación SUCS",
      "resumen": "Tamizado (mallas #4 y #200), Cu y Cc, consistencia y Carta de Plasticidad de Casagrande.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Carta de plasticidad de Casagrande para clasificación SUCS\"><line x1=\"50\" y1=\"134\" x2=\"345\" y2=\"134\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"50\" y1=\"18\" x2=\"50\" y2=\"134\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"196\" y1=\"18\" x2=\"196\" y2=\"134\" stroke=\"#f59e0b\" stroke-dasharray=\"5 3\" stroke-width=\"1.8\"/><line x1=\"108\" y1=\"134\" x2=\"335\" y2=\"26\" stroke=\"#38bdf8\" stroke-width=\"2.4\"/><text x=\"190\" y=\"150\" fill=\"#fbbf24\" font-size=\"10.5\" font-family=\"monospace\">LL=50%</text><text x=\"315\" y=\"150\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">LL (%)</text><text x=\"18\" y=\"28\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">IP</text><text x=\"128\" y=\"76\" fill=\"#7dd3fc\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">CL</text><text x=\"242\" y=\"48\" fill=\"#7dd3fc\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">CH</text><text x=\"148\" y=\"122\" fill=\"#6ee7b7\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">ML</text><text x=\"258\" y=\"106\" fill=\"#6ee7b7\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">MH</text><text x=\"234\" y=\"74\" fill=\"#38bdf8\" font-size=\"10\" font-family=\"monospace\">Línea A: 0.73(LL−20)</text></svg>",
      "pieDiagrama": "Carta de Plasticidad de Casagrande: la Línea A separa arcillas (C) arriba de limos (M) abajo.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nPara comunicar sin ambigüedad el comportamiento ingenieril de un suelo en cualquier proyecto, necesitamos clasificarlo mediante dos ensayos índice: la GRANULOMETRÍA (distribución de tamaños de partículas mediante mallas/tamices e hidrómetro) para suelos gruesos (gravas y arenas), y los LÍMITES DE ATTERBERG o consistencia (LL, LP, IP) para suelos finos (limos y arcillas), cuya conducta depende más de su mineralogía y afinidad con el agua que del tamaño del grano. El sistema universal en ingeniería civil es el SUCS (Sistema Unificado de Clasificación de Suelos, ASTM D2487).\n• Tamiz #4 (4.75 mm): frontera entre GRAVAS (retenidas en #4) y ARENAS (pasan #4 y se retienen en #200).\n• Tamiz #200 (0.075 mm): frontera crítica entre SUELOS GRUESOS (≥ 50% retenido en #200) y SUELOS FINOS (> 50% pasa la #200, limos M y arcillas C).\n• D₁₀, D₃₀, D₆₀: diámetros efectivos de partícula correspondientes al 10%, 30% y 60% que pasa en la curva granulométrica semilogarítmica [mm]; D₁₀ se llama diámetro efectivo de Hazen y controla la permeabilidad.\n• C_u = D₆₀ / D₁₀: coeficiente de uniformidad (adimensional); mide la amplitud de tamaños presentes en la curva.\n• C_c = D₃₀² / (D₁₀ · D₆₀): coeficiente de curvatura (adimensional); mide la suavidad y continuidad de la curva sin saltos de tamaño.\n• LL (Límite Líquido): humedad [%] a la cual un suelo fino pasa de estado plástico a líquido semifluido (25 golpes en la Copa de Casagrande).\n• LP (Límite Plástico): humedad [%] mínima a la que el suelo puede rolarse en cilindros de 3 mm (1/8\") sin agrietarse (frontera plástico–semisólido).\n• IP = LL − LP: índice de plasticidad [%]; amplitud del rango de humedad donde el suelo se comporta plásticamente.\n• Línea A de Casagrande: IP_A = 0.73 · (LL − 20); frontera empírica que separa ARCILLAS inorgánicas (arriba de Línea A: CL, CH) de LIMOS y orgánicos (debajo de Línea A: ML, MH, OL, OH).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEl SUCS fue desarrollado originalmente por Arthur Casagrande (1942) para diseño de aeropistas militares y estandarizado en ASTM D2487. Se basa en que:\n• En suelos GRUESOS (< 5% finos): el comportamiento mecánico (compactación, resistencia, permeabilidad) depende de si hay buena variedad de tamaños que rellenen huecos (Bien graduado W: Gravas GW exigen C_u ≥ 4 y 1 ≤ C_c ≤ 3; Arenas SW exigen C_u ≥ 6 y 1 ≤ C_c ≤ 3; si falla alguno es Mal graduado GP o SP).\n• En suelos GRUESOS con finos: si tienen entre 5% y 12% de finos llevan símbolo DOBLE (ej. SW-SM, GP-GC); si tienen > 12% de finos domina el carácter de los finos (GM, GC, SM, SC según la Carta de Plasticidad).\n• En suelos FINOS (> 50% pasa #200): se clasifican directamente en la Carta de Plasticidad según LL = 50% (baja compresibilidad L si LL < 50; alta compresibilidad H si LL ≥ 50) y su posición respecto a la Línea A (IP_A = 0.73(LL−20)) y la zona rayada (CL-ML cuando 4 ≤ IP ≤ 7 y arriba de Línea A).\nHipótesis y límites:\n• Los ensayos de Atterberg se realizan ÚNICAMENTE sobre la fracción fina que pasa la malla #40 (0.425 mm) en estado remoldeado.\n• Cuándo falla el modelo: la clasificación SUCS describe el suelo remoldeado, pero NO refleja la estructura natural in situ (cementación, sensibilidad de arcillas, grado de compacidad o presencia de nivel freático); además, en suelos con grava volcánica porosa o arcillas expansivas requiere complementarse con límites de contracción (LC) y pruebas de expansión.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla de frontera en tamiz #200: en ASTM D2487, si pasa ≥ 50% por la malla #200 es suelo FINO (si pasa < 50% es GRUESO). Entre los gruesos, compara la fracción de grava (% retenido en #4) contra la fracción de arena (% entre #4 y #200): la que sea mayor define si es G (grava) o S (arena).\n• Límites de validez en Carta de Plasticidad: la Línea U (límite superior empírico: IP_U = 0.9·(LL − 8)) sirve de control de calidad de laboratorio —ningún suelo natural debe caer arriba de la Línea U; si cae ahí, hubo un error en la prueba de LL o LP!\n• Índice de liquidez IL = (w_nat − LP) / IP: si IL < 0 el suelo es duro/semisólido; si 0 < IL < 1 está en estado plástico; si IL > 1 puede licuarse o comportarse como fluido al remoldearse.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Revisa primero el porcentaje que PASA la malla #200 (%F): si %F ≥ 50% ⇒ suelo FINO (ve directo a la Carta de Plasticidad); si %F < 50% ⇒ suelo GRUESO.\n2) Si es GRUESO, calcula %Grava = 100 − (% que pasa #4) y %Arena = (% que pasa #4) − %F. Si %Grava > %Arena ⇒ G; si %Arena ≥ %Grava ⇒ S.\n3) Evalúa el rango de finos %F del suelo grueso:\n   - %F < 5%: calcula C_u = D₆₀/D₁₀ y C_c = D₃₀²/(D₁₀·D₆₀) para decidir W (bien graduado) o P (mal graduado).\n   - 5% ≤ %F ≤ 12%: necesitas AMBOS (graduación W/P Y plasticidad M/C ⇒ símbolo doble, ej. SP-SM).\n   - %F > 12%: ignora C_u y C_c para el símbolo y clasifica la fracción fina en la Carta de Plasticidad (M o C ⇒ GM, GC, SM, SC).\n4) Para la Carta de Plasticidad: calcula IP = LL − LP y compáralo con IP_A = 0.73·(LL − 20). Revisa la franja especial CL-ML (4 ≤ IP ≤ 7 arriba de Línea A) y la frontera LL = 50% (L vs. H).\n5) Reporta el símbolo SUCS exacto y su nombre completo (ej. \"SC — Arena arcillosa\" o \"CH — Arcilla de alta plasticidad\").",
        "formulas": [
          {
            "nombre": "Coeficientes de graduación granulométrica (SUCS para gruesos)",
            "expresion": "C_u = D₆₀ / D₁₀   |   C_c = D₃₀² / (D₁₀ · D₆₀)\nBien graduada (W):  Grava GW ⇒ C_u ≥ 4 y 1 ≤ C_c ≤ 3   |   Arena SW ⇒ C_u ≥ 6 y 1 ≤ C_c ≤ 3",
            "variables": "D₁₀, D₃₀, D₆₀: diámetros correspondientes al 10%, 30% y 60% que pasa en la curva granulométrica [mm]; C_u: coeficiente de uniformidad [adim., ≥ 1]; C_c: coeficiente de curvatura [adim.]. Deben cumplirse AMBAS condiciones simultáneamente para ser W.",
            "equivalenciaIngles": "Tamices estándar ASTM: #4 = 4.75 mm (0.187 in), #40 = 0.425 mm (0.0165 in), #200 = 0.075 mm (0.0029 in). C_u y C_c son adimensionales."
          },
          {
            "nombre": "Límites de Atterberg, Carta de Plasticidad (Línea A) e Índice de Liquidez",
            "expresion": "IP = LL − LP   |   IP_A = 0.73 · (LL − 20)   |   IP_U = 0.9 · (LL − 8)   |   IL = (w_nat − LP) / IP",
            "variables": "LL: límite líquido [%]; LP: límite plástico [%]; IP: índice de plasticidad [%]; IP_A: ordenada de la Línea A [%]; IP_U: límite superior de control (Línea U) [%]; IL: índice de liquidez [adim.]; w_nat: humedad natural [%].",
            "equivalenciaIngles": "Todos los límites de consistencia son porcentajes adimensionales idénticos en SI y ASTM."
          }
        ],
        "trampaExamen": "• Decidir si un suelo grueso es grava o arena mirando solo el % que pasa la #4 sin restar el % de finos: siempre compara %Grava (= 100 − %Pasa#4) contra %Arena (= %Pasa#4 − %Pasa#200).\n• Usar C_u ≥ 4 para arenas (¡error! Gravas exigen C_u ≥ 4, pero ARENAS exigen C_u ≥ 6) o aprobar como W cuando solo cumple C_u pero falla C_c fuera de [1, 3].\n• Olvidar que un suelo con 5% a 12% de finos lleva SÍMBOLO DOBLE obligatorio (ej. SW-SM, GP-GC).\n• Clasificar como CL un suelo con IP = 5 y LL = 24 sin notar que cae en la zona rayada CL-ML (4 ≤ IP ≤ 7 arriba de Línea A).\n• Leer D₁₀, D₃₀, D₆₀ al revés en la gráfica o interpolar linealmente en el eje logarítmico de diámetros sin usar log₁₀(D).",
        "aplicacionLab": "En el Laboratorio de Mecánica de Suelos del CUCEI se ejecuta el análisis granulométrico por lavado y tamizado (ASTM D6913 / NMX-C-416), el hidrómetro para partículas < 0.075 mm (ASTM D7928) y la determinación de Límites de Atterberg con la Copa de Casagrande, ranurador y placa de vidrio (ASTM D4318). En la práctica profesional mexicana (estudios geotécnicos, terracerías SICT N·CMT·1·01 y cimentaciones NTC-CDMX), la clasificación SUCS determina inmediatamente la aptitud de un material para subrasante, base hidráulica o relleno estructural. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Caps. 4–6), Braja M. Das (Caps. 2 y 4–5), Lambe & Whitman (Cap. 3)."
      },
      "ejemploResuelto": {
        "titulo": "Clasificación SUCS de suelo fino de baja plasticidad",
        "enunciado": "Un suelo inorgánico tiene 65% que pasa la malla #200, LL = 38% y LP = 20%. Clasifícalo según SUCS.",
        "datos": [
          "Pasa #200 = 65% (> 50%)",
          "LL = 38% (< 50%)",
          "LP = 20%"
        ],
        "pasos": [
          "Como 65% > 50% pasa #200, es suelo fino.",
          "Índice de plasticidad: IP = 38 − 20 = 18%.",
          "Evaluamos Línea A: IP_A = 0.73 × (38 − 20) = 13.14%.",
          "Como IP = 18% > 13.14% (arriba de Línea A) y LL = 38% < 50% → Arcilla de baja plasticidad (CL)."
        ],
        "resultadoFinal": "Clasificación SUCS: CL (Arcilla de baja plasticidad)"
      },
      "ejercicios": [
        {
          "id": "sue-t2-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Coeficiente de uniformidad Cu",
          "enunciado": "Curva granulométrica de arena limpia: D₁₀ = 0.25 mm, D₃₀ = 0.65 mm, D₆₀ = 1.80 mm.",
          "datos": [
            "D₁₀ = 0.25 mm",
            "D₃₀ = 0.65 mm",
            "D₆₀ = 1.80 mm"
          ],
          "pregunta": "Calcula el coeficiente de uniformidad Cu (adimensional).",
          "unidad": "adim.",
          "respuestaCorrecta": 7.2,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.08,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Cu = D₆₀ / D₁₀."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "mm/mm = adimensional."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "1.80 / 0.25."
            }
          ],
          "solucion": [
            "Cu = 1.80 / 0.25 = 7.20."
          ]
        },
        {
          "id": "sue-t2-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Índice de plasticidad IP",
          "enunciado": "Un suelo fino (72% pasa #200) presenta LL = 58% y LP = 24%.",
          "datos": [
            "LL = 58%",
            "LP = 24%"
          ],
          "pregunta": "Calcula el Índice de Plasticidad IP en porcentaje (%).",
          "unidad": "%",
          "respuestaCorrecta": 34,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "IP = LL − LP."
            },
            {
              "nivel": 2,
              "titulo": "Sustitución",
              "texto": "58 − 24."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "34%."
            }
          ],
          "solucion": [
            "IP = 58 − 24 = 34%."
          ]
        },
        {
          "id": "sue-t2-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Clasificación SUCS en Carta de Plasticidad",
          "enunciado": "Suelo inorgánico con 72% que pasa #200, LL = 58% e IP = 34%.",
          "datos": [
            "Pasa #200 = 72%",
            "LL = 58%, IP = 34%",
            "IP_A = 0.73(LL − 20)"
          ],
          "pregunta": "¿Cuál es su símbolo SUCS?",
          "opciones": [
            {
              "id": "a",
              "texto": "CL"
            },
            {
              "id": "b",
              "texto": "MH"
            },
            {
              "id": "c",
              "texto": "CH (Arcilla de alta plasticidad)"
            },
            {
              "id": "d",
              "texto": "SC"
            }
          ],
          "respuestaCorrecta": "c",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Fino",
              "texto": "72% > 50% → suelo fino."
            },
            {
              "nivel": 2,
              "titulo": "Alta plasticidad",
              "texto": "LL = 58% ≥ 50% → H."
            },
            {
              "nivel": 3,
              "titulo": "Línea A",
              "texto": "0.73(58−20) = 27.74% < 34% → arriba de Línea A (C)."
            }
          ],
          "solucion": [
            "Fino, LL ≥ 50% (H) y arriba de Línea A (C) → CH. Opción correcta: (c)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t2-q1",
          "pregunta": "¿Qué malla separa suelos gruesos de finos en SUCS?",
          "opciones": [
            "#4",
            "#40",
            "#100",
            "#200 (0.075 mm)"
          ],
          "correcta": 3,
          "explicacion": "La malla #200 define el límite entre gruesos y finos."
        },
        {
          "id": "sue-t2-q2",
          "pregunta": "Los límites de Atterberg se ejecutan sobre material que pasa la malla:",
          "opciones": [
            "#4",
            "#40",
            "#10",
            "3/4\""
          ],
          "correcta": 1,
          "explicacion": "Norma ASTM D4318: fracción pasante de la malla #40."
        },
        {
          "id": "sue-t2-q3",
          "pregunta": "El símbolo SM en SUCS representa:",
          "opciones": [
            "Suelo mixto",
            "Arena limosa",
            "Limo arenoso",
            "Grava limpia"
          ],
          "correcta": 1,
          "explicacion": "S = arena predominante, M = finos limosos."
        }
      ]
    },
    {
      "id": "sue-t3",
      "numero": 3,
      "titulo": "Compactación (Proctor) y permeabilidad (ley de Darcy)",
      "resumen": "Curva Proctor, control de grado de compactación en obra, curva ZAV y ley de Darcy.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Curva de compactación Proctor y curva ZAV\"><line x1=\"50\" y1=\"130\" x2=\"345\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"50\" y1=\"18\" x2=\"50\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><path d=\"M78 110 Q168 20 258 106\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.6\"/><path d=\"M210 22 Q265 56 322 104\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><circle cx=\"168\" cy=\"65\" r=\"4.5\" fill=\"#f59e0b\"/><line x1=\"168\" y1=\"65\" x2=\"168\" y2=\"130\" stroke=\"#f59e0b\" stroke-dasharray=\"3 3\"/><line x1=\"50\" y1=\"65\" x2=\"168\" y2=\"65\" stroke=\"#f59e0b\" stroke-dasharray=\"3 3\"/><text x=\"20\" y=\"28\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">γ_d</text><text x=\"320\" y=\"146\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">w(%)</text><text x=\"152\" y=\"145\" fill=\"#fbbf24\" font-size=\"10\" font-family=\"monospace\">w_opt</text><text x=\"56\" y=\"60\" fill=\"#fbbf24\" font-size=\"10\" font-family=\"monospace\">γ_d,max</text><text x=\"255\" y=\"40\" fill=\"#6ee7b7\" font-size=\"10\" font-family=\"monospace\">ZAV (S=100%)</text></svg>",
      "pieDiagrama": "Curva Proctor (γ_d vs. w): el pico define γ_d,max y w_opt, siempre a la izquierda de ZAV.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEste capítulo reúne dos procesos esenciales de la geotecnia aplicada: (A) COMPACTACIÓN (Proctor), que es la densificación mecánica rápida del suelo expulsando AIRE de los poros mediante energía de impacto/vibración para elevar su resistencia, reducir asentamientos y disminuir permeabilidad (no confundir con consolidación, que es lenta y expulsa agua!); y (B) PERMEABILIDAD (Ley de Darcy), que cuantifica la facilidad con que el agua fluye a través de los poros interconectados del suelo bajo un gradiente hidráulico.\n• γ_d: peso específico seco alcanzado por el suelo compactado [kN/m³]; es la variable de control de calidad real porque elimina el efecto variable del agua.\n• γ_d,max y w_opt: peso específico seco MÁXIMO [kN/m³] y humedad ÓPTIMA [%] de la curva de compactación Proctor (pico de la campana γ_d vs. w).\n• γ_zav = (G_s·γ_w) / (1 + w·G_s): curva de Cero Vacíos de Aire (S = 100%), límite teórico inalcanzable por compactación mecánica que sirve de verificación de la curva Proctor.\n• GC = (γ_d,campo / γ_d,max) × 100%: grado de compactación alcanzado en obra [%] (típico exigido: ≥ 90–95% subrasantes y rellenos, ≥ 98–100% bases carreteras).\n• k: coeficiente de permeabilidad o conductividad hidráulica del suelo [cm/s o m/s] (gravas 1–100 cm/s; arenas limpias 10⁻³–1 cm/s; limos 10⁻⁶–10⁻⁴ cm/s; arcillas < 10⁻⁷ cm/s).\n• i = Δh / L: gradiente hidráulico (pérdida de carga piezométrica Δh por unidad de longitud de recorrido del agua L a través del suelo; adimensional).\n• v = k·i: velocidad de descarga o velocidad de Darcy (calculada sobre el área TOTAL A de la muestra, sólidos + vacíos) [cm/s o m/s].\n• v_s = v / n: velocidad real de filtración (infiltración) dentro de los poros [cm/s o m/s], SIEMPRE mayor que v porque el agua solo circula por la fracción porosa n!\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nCompactación (R. R. Proctor, 1933): en la rama seca (w < w_opt), el agua lubrica las partículas y permite que se acomoden más juntas al compactar, subiendo γ_d; al pasar w_opt (rama húmeda), el exceso de agua ocupa volumen de vacíos que ya no puede expulsarse con los golpes, separando las partículas sólidas y haciendo caer γ_d. Mayor energía de compactación (Proctor Modificado ASTM D1557: 2,700 kN·m/m³ frente a Estándar ASTM D698: 600 kN·m/m³) desplaza el pico hacia ARRIBA (mayor γ_d,max) y hacia la IZQUIERDA (menor w_opt).\nLey de Darcy (Henry Darcy, 1856): experimentalmente en filtros de arena demostró que el gasto Q es proporcional al área total A y al gradiente hidráulico i = Δh/L: Q = k·i·A ⇒ v = Q/A = k·i.\n• Permeámetro de carga constante (suelos gruesos, k alto): k = (V_agua · L) / (A · h · t).\n• Permeámetro de carga variable (suelos finos, k bajo): integrando −a·dh = k·(h/L)·A·dt entre h₁ y h₂ resulta k = (a·L / (A·t)) · ln(h₁/h₂) = 2.303·(a·L / (A·t))·log₁₀(h₁/h₂).\n• Suelos estratificados: flujo PARALELO a estratos ⇒ k_H,eq = Σ(k_i·H_i) / ΣH_i; flujo PERPENDICULAR a estratos ⇒ k_V,eq = ΣH_i / Σ(H_i/k_i) (siempre k_H,eq ≥ k_V,eq!).\nHipótesis obligatorias de Darcy:\n• Flujo LAMINAR (Re_poro < 1–10), permanente, suelo completamente saturado y esqueleto rígido.\nCuándo falla el modelo: en gravas gruesas o enrocamientos con flujo turbulento (Re alto, relación no lineal), en arcillas muy densas bajo gradientes diminutos (gradiente umbral) o en suelos parcialmente saturados (donde k cae drásticamente con la succión).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• La curva Proctor experimental JAMÁS puede cruzar ni tocar a la derecha la curva de cero vacíos de aire (S = 100%): si un punto cae a la derecha de γ_zav, hubo error de medición en laboratorio!\n• En permeabilidad, el agua SIEMPRE fluye de MAYOR carga total H = z + P/γ hacia MENOR carga total (NO necesariamente de mayor presión ni de mayor elevación por separado!).\n• Gradiente hidráulico crítico de ebullición / licuación por flujo ascendente: i_cr = γ'/γ_w = (G_s − 1)/(1 + e) ≈ 1.0; si el gradiente ascendente al pie de una ataguía o presa alcanza i_cr, el esfuerzo efectivo se anula (σ' = 0) y el suelo pierde toda resistencia (arena movediza / tubificación).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) En compactación: convierte primero el peso específico húmedo de campo a seco γ_d,campo = γ_m,campo / (1 + w_campo) con w en decimal, y divide entre γ_d,max del Proctor especificado (Estándar o Modificado) para obtener GC%.\n2) Verifica también que la humedad de campo esté dentro de la tolerancia típica (±2% respecto a w_opt) y revisa la curva S = 100% (γ_zav) si piden saturación.\n3) En Ley de Darcy: determina primero la pérdida de carga Δh = H₁ − H₂ (diferencia de niveles piezométricos entre entrada y salida) y la longitud exacta L del recorrido DENTRO del suelo (NO la altura del tubo de agua!).\n4) Homogeniza unidades de longitud y tiempo (todo en cm y s para k en cm/s, o todo en m y s/días para Q en m³/s o m³/día).\n5) Revisa si te piden velocidad de descarga v = k·i o velocidad REAL de infiltración v_s = v/n (dividiendo entre la porosidad n!).",
        "formulas": [
          {
            "nombre": "Control de compactación (Proctor), Grado de Compactación y Curva ZAV (S = 100%)",
            "expresion": "γ_d = γ_m / (1 + w)   |   GC = (γ_d,campo / γ_d,max) × 100%   |   γ_zav = (G_s · γ_w) / (1 + w · G_s)",
            "variables": "γ_d: peso específico seco [kN/m³]; γ_m: peso específico húmedo [kN/m³]; w: contenido de agua [decimal]; GC: grado de compactación [%]; γ_d,max: máximo del ensayo Proctor [kN/m³]; γ_zav: densidad seca teórica al 100% de saturación [kN/m³].",
            "equivalenciaIngles": "γ_d, γ_m, γ_zav en lb/ft³ (pcf); γ_w = 62.4 pcf; Proctor Estándar energía = 12,400 ft·lb/ft³; Modificado = 56,000 ft·lb/ft³."
          },
          {
            "nombre": "Ley de Darcy, velocidad real de filtración y permeámetros (constante / variable)",
            "expresion": "Q = k · i · A   |   i = Δh / L   |   v = k · i   |   v_s = v / n\nCarga constante: k = (V_agua · L) / (A · h · t)   |   Carga variable: k = [ (a · L) / (A · t) ] · ln(h₁ / h₂)",
            "variables": "Q: gasto de filtración [m³/s o cm³/s]; k: conductividad hidráulica [m/s o cm/s]; i: gradiente hidráulico [adim.]; A: área transversal total del suelo [m² o cm²]; v: velocidad de Darcy; v_s: velocidad real en poros; n: porosidad; a: área de la bureta [cm²]; h₁, h₂: cargas inicial y final [cm]; t: tiempo [s].",
            "equivalenciaIngles": "k en ft/s o ft/day (1 cm/s = 0.03281 ft/s = 2,834.6 ft/day); Q en ft³/s (cfs)."
          },
          {
            "nombre": "Permeabilidad equivalente en suelos estratificados y gradiente crítico",
            "expresion": "Paralelo (horiz.): k_H,eq = Σ(k_i · H_i) / ΣH_i   |   Perpendicular (vert.): k_V,eq = ΣH_i / Σ(H_i / k_i)   |   i_cr = γ' / γ_w = (G_s − 1) / (1 + e)",
            "variables": "k_i, H_i: permeabilidad y espesor del estrato i; i_cr: gradiente hidráulico ascendente crítico que produce licuación/tubificación [adim., ≈ 0.9–1.1].",
            "equivalenciaIngles": "Idénticas relaciones con k_i en ft/day y H_i en ft; i_cr es adimensional."
          }
        ],
        "trampaExamen": "• Comparar el peso específico HÚMEDO de campo γ_m directamente contra γ_d,max de laboratorio para calcular el Grado de Compactación: ¡error clásico! Primero SIEMPRE divide entre (1 + w) para hallar γ_d,campo.\n• Confundir la velocidad de descarga v = k·i con la velocidad real v_s = v/n al calcular el tiempo que tarda una partícula de agua o contaminante en atravesar una capa de suelo (t_real = L / v_s = n·L / (k·i)).\n• Usar log₁₀ sin el factor 2.303 en el permeámetro de carga variable (ln(h₁/h₂) = 2.303·log₁₀(h₁/h₂)).\n• Invertir las fórmulas de permeabilidad equivalente: el flujo horizontal (paralelo) está dominado por el estrato MÁS permeable (promedio aritmético), mientras que el flujo vertical (perpendicular) está estrangulado por el estrato MENOS permeable (promedio armónico).\n• Mezclar k en cm/s con A en m² y L en m (recuerda 1 m/s = 100 cm/s).",
        "aplicacionLab": "En el Laboratorio de Mecánica de Suelos del CUCEI se ejecutan las pruebas Proctor Estándar (ASTM D698 / SICT M·MMP·1·09), Proctor Modificado (ASTM D1557), control de compactación en campo por Cono de Arena (ASTM D1556) o densímetro nuclear, y permeámetros de carga constante (arenas, ASTM D2434) y carga variable (limos/arcillas). En obra civil controla terraplenes carreteros, rellenos de cepas, núcleos impermeables de presas de tierra y abatimiento del nivel freático en excavaciones profundas. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Caps. 7 y 10), Braja M. Das (Caps. 6–7), Lambe & Whitman (Caps. 17–19)."
      },
      "ejemploResuelto": {
        "titulo": "Gasto de filtración bajo una ataguía (Darcy)",
        "enunciado": "Un estrato arenoso (k = 0.02 cm/s = 2×10⁻⁴ m/s) de área transversal A = 12 m² y longitud L = 15 m soporta Δh = 3.0 m. Calcula el gasto de filtración Q en L/s.",
        "datos": [
          "k = 2×10⁻⁴ m/s",
          "Δh = 3.0 m, L = 15 m → i = 0.20",
          "A = 12 m²"
        ],
        "pasos": [
          "Gradiente hidráulico: i = Δh / L = 3.0 / 15 = 0.20.",
          "Ley de Darcy: Q = k · i · A = (2×10⁻⁴) × 0.20 × 12 = 4.80 × 10⁻⁴ m³/s.",
          "Convertimos a L/s (×1,000): Q = 0.48 L/s."
        ],
        "resultadoFinal": "Q = 0.48 L/s"
      },
      "ejercicios": [
        {
          "id": "sue-t3-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Verificación de grado de compactación en obra",
          "enunciado": "Cono de arena reporta γ_m = 19.6 kN/m³ y w = 14.0%. El Proctor Estándar dio γ_d,max = 18.0 kN/m³.",
          "datos": [
            "γ_m = 19.6 kN/m³, w = 0.14",
            "γ_d,max = 18.0 kN/m³"
          ],
          "pregunta": "Calcula el grado de compactación GC en porcentaje (%).",
          "unidad": "%",
          "respuestaCorrecta": 95.52,
          "toleranciaPorcentaje": 1.5,
          "toleranciaAbsoluta": 0.3,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Peso seco",
              "texto": "γ_d = 19.6 / 1.14 = 17.193 kN/m³."
            },
            {
              "nivel": 2,
              "titulo": "GC",
              "texto": "(17.193 / 18.0) × 100."
            },
            {
              "nivel": 3,
              "titulo": "Resultado",
              "texto": "95.52%."
            }
          ],
          "solucion": [
            "γ_d = 17.193 kN/m³ → GC = (17.193/18.0)×100 = 95.52%."
          ]
        },
        {
          "id": "sue-t3-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Permeámetro de carga constante",
          "enunciado": "Muestra de arena L = 20 cm, A = 45 cm², Δh = 30 cm recolecta V = 324 cm³ en t = 120 s.",
          "datos": [
            "L = 20 cm, A = 45 cm², Δh = 30 cm",
            "V = 324 cm³, t = 120 s"
          ],
          "pregunta": "Calcula el coeficiente de permeabilidad k en cm/s.",
          "unidad": "cm/s",
          "respuestaCorrecta": 0.04,
          "toleranciaPorcentaje": 2.5,
          "toleranciaAbsoluta": 0.002,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "k = (V·L) / (A·Δh·t)."
            },
            {
              "nivel": 2,
              "titulo": "Q e i",
              "texto": "Q = 2.70 cm³/s, i = 1.50."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "2.70 / (1.50 × 45)."
            }
          ],
          "solucion": [
            "k = (324 × 20) / (45 × 30 × 120) = 0.040 cm/s."
          ]
        },
        {
          "id": "sue-t3-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Proctor Modificado vs. Estándar y curva ZAV",
          "enunciado": "Al aumentar la energía de compactación (de Estándar a Modificado) en el mismo suelo:",
          "datos": [
            "Mayor energía mecánica",
            "Curva ZAV: S = 100%"
          ],
          "pregunta": "¿Hacia dónde se mueve el pico de la curva de compactación?",
          "opciones": [
            {
              "id": "a",
              "texto": "Sube γ_d,max y sube w_opt, cruzando ZAV."
            },
            {
              "id": "b",
              "texto": "Sube γ_d,max y baja w_opt (arriba y a la izquierda), sin cruzar jamás la curva ZAV."
            },
            {
              "id": "c",
              "texto": "Baja γ_d,max."
            },
            {
              "id": "d",
              "texto": "No se mueve el pico."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Más energía",
              "texto": "Logra mayor densidad seca con menos agua lubricante."
            },
            {
              "nivel": 2,
              "titulo": "ZAV",
              "texto": "Es imposible superar S = 100%."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "Mayor energía desplaza el pico arriba-izquierda (↑γ_d,max, ↓w_opt) siempre debajo de ZAV. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t3-q1",
          "pregunta": "Para medir k en una arcilla se usa preferentemente:",
          "opciones": [
            "Carga constante.",
            "Carga variable (o consolidómetro).",
            "Copa de Casagrande.",
            "Cono de arena."
          ],
          "correcta": 1,
          "explicacion": "El gasto en arcillas es mínimo y requiere tubo delgado de carga variable."
        },
        {
          "id": "sue-t3-q2",
          "pregunta": "La velocidad real en poros v_s frente a la velocidad de Darcy v es:",
          "opciones": [
            "Menor.",
            "Mayor (v_s = v / n).",
            "Igual.",
            "Cero."
          ],
          "correcta": 1,
          "explicacion": "El agua circula solo por la fracción de poros n < 1."
        },
        {
          "id": "sue-t3-q3",
          "pregunta": "La compactación reduce el volumen expulsando principalmente:",
          "opciones": [
            "Aire de forma inmediata.",
            "Agua en años.",
            "Sólidos.",
            "Sales."
          ],
          "correcta": 0,
          "explicacion": "Expulsión rápida de aire = compactación; expulsión lenta de agua = consolidación."
        }
      ]
    },
    {
      "id": "sue-t4",
      "numero": 4,
      "titulo": "Esfuerzos geostáticos y principio de esfuerzos efectivos",
      "resumen": "Esfuerzo total σ, presión de poro u, principio de Terzaghi σ' = σ − u y efecto del NAF.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Perfil estratificado con nivel freático y esfuerzos efectivos\"><rect x=\"28\" y=\"24\" width=\"132\" height=\"46\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#f59e0b\" stroke-width=\"1.5\"/><rect x=\"28\" y=\"70\" width=\"132\" height=\"72\" fill=\"rgba(14,165,233,0.22)\" stroke=\"#38bdf8\" stroke-width=\"1.5\"/><polygon points=\"146,70 140,60 152,60\" fill=\"#38bdf8\"/><text x=\"38\" y=\"50\" fill=\"#fde68a\" font-size=\"10.5\" font-family=\"monospace\">Arena γ₁</text><text x=\"38\" y=\"110\" fill=\"#bae6fd\" font-size=\"10.5\" font-family=\"monospace\">Arcilla γ_sat</text><text x=\"112\" y=\"66\" fill=\"#38bdf8\" font-size=\"10\" font-family=\"monospace\">NAF</text><line x1=\"205\" y1=\"24\" x2=\"205\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.5\"/><polyline points=\"205,24 252,70 335,142\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\"/><polyline points=\"205,70 258,142\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/><polyline points=\"205,24 252,70 284,142\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.6\"/><text x=\"336\" y=\"138\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">σ</text><text x=\"252\" y=\"154\" fill=\"#38bdf8\" font-size=\"10.5\" font-family=\"monospace\">u</text><text x=\"286\" y=\"136\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\" font-weight=\"700\">σ'=σ−u</text></svg>",
      "pieDiagrama": "Perfiles de esfuerzo total σ, presión de poro u (desde el NAF) y esfuerzo efectivo σ' = σ − u.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEl PRINCIPIO DE ESFUERZOS EFECTIVOS de Karl Terzaghi (1923) es la ley más importante de toda la Mecánica de Suelos: en un suelo saturado, el peso total de los estratos superiores más las sobrecargas externas (esfuerzo total σ) se reparte entre dos elementos distintos: una parte la carga el AGUA atrapada en los poros (presión de poro u, que actúa igual en todas direcciones pero NO aporta resistencia al corte) y el resto lo transmiten los contactos grano a grano del esqueleto mineral (esfuerzo efectivo σ'). TODO lo que importa en geotecnia —resistencia al corte, compresibilidad, asentamientos y estabilidad de taludes— está controlado EXCLUSIVAMENTE por σ', NO por σ!\n• σ (o σ_v): esfuerzo vertical total geostático a una profundidad z, igual al peso de toda la columna de suelo + agua + sobrecarga superficial q encima del plano z por unidad de área [kPa = kN/m²].\n• u: presión de poro o presión neutra del agua en los vacíos a la profundidad z [kPa]. En condiciones hidrostáticas sin flujo vertical, u = γ_w · h_w (donde h_w es la profundidad debajo del Nivel de Aguas Freáticas, NAF).\n• σ' = σ − u: esfuerzo vertical efectivo (esfuerzo intergranular transmitido por el esqueleto sólido) [kPa].\n• γ_m, γ_sat, γ': peso específico húmedo (arriba del NAF), saturado (debajo del NAF para σ total) y sumergido γ' = γ_sat − γ_w (atajo directo para Δσ' debajo del NAF) [kN/m³].\n• u_cap = −γ_w · h_cap (o −S·γ_w·h_cap): presión de poro NEGATIVA (succión capilar) en la zona de ascenso capilar encima del NAF, la cual AUMENTA el esfuerzo efectivo σ' = σ − (−|u_cap|) = σ + |u_cap| (por eso la arena húmeda de la playa permite hacer castillos y se desmorona al secarse o inundarse!).\n• Δu_flujo = ±i·z·γ_w: exceso o defecto de presión de poro debido a filtración vertical ascendente (+i·z·γ_w, REDUCE σ') o descendente (−i·z·γ_w, AUMENTA σ').\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nCortando un suelo saturado a través de una superficie ondulada que pasa por los puntos de contacto entre granos (área de contacto sólido A_s << A_total), el equilibrio vertical de fuerzas sobre un área unitaria A indica que la carga total σ·A es resistida por la suma de las componentes verticales de fuerzas intergranulares ΣP_v más la presión del agua u actuando sobre el resto del área (A − A_s): σ = ΣP_v/A + u·(1 − A_s/A). Como los granos se tocan casi puntualmente (A_s/A ≈ 0.01–0.03), se simplifica con altísima precisión a σ = σ' + u ⇒ σ' = σ − u.\nEn un perfil estratificado horizontal de capas con espesores z_i y sobrecarga superficial infinita q:\n• σ(z) = q + Σ (γ_i · z_i) (usando γ_m arriba del NAF y γ_sat abajo del NAF).\n• u(z) = γ_w · h_w (cero arriba del NAF si se desprecia capilaridad).\n• σ'(z) = σ(z) − u(z) = q + Σ(γ_m·z_arriba) + Σ(γ'·z_abajo).\nHipótesis obligatorias:\n• Suelo completamente saturado (S = 100%) debajo del NAF, granos minerales mucho más rígidos que el esqueleto poroso y estratos horizontales de gran extensión lateral.\n• Sin flujo vertical (u hidrostática); si existe flujo vertical ascendente o descendente con gradiente i, u DEBE corregirse sumando o restando i·z_flujo·γ_w!\nCuándo falla el modelo: en suelos PARCIALMENTE saturados (donde coexisten presión de aire u_a y presión de agua u_w, requiriendo la ecuación de Bishop σ' = (σ − u_a) + χ(u_a − u_w)) o en rocas cementadas con gran área de contacto entre granos (donde aplica el coeficiente de Biot α < 1).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• En Mecánica de Suelos la COMPRESIÓN es SIEMPRE POSITIVA (+), a diferencia de Mecánica de Sólidos!\n• La profundidad z se mide positiva hacia ABAJO desde la superficie del terreno natural.\n• Efecto del agua libre encima del terreno (lago, río o excavación inundada de tirante H_w): el agua encima del fondo suma +γ_w·H_w a σ Y también suma +γ_w·H_w a u, por lo que su efecto sobre σ' se CANCELA EXACTAMENTE (subir o bajar el nivel de un lago sobre un fondo sumergido NO cambia σ' en el suelo!).\n• En cambio, ABATIR el nivel freático DENTRO del suelo (bombeo profundo) SÍ aumenta σ' en Δσ' = γ_w·Δh_NAF (porque el suelo pierde su empuje de flotación), provocando asentamientos regionales severos (subsidencia)!\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Dibuja el perfil estratigráfico a escala marcando la cota de superficie (z = 0), los cambios de estrato, la posición exacta del NAF y cualquier sobrecarga superficial q o espejo de agua libre.\n2) Identifica TODOS los puntos clave donde cambia la pendiente de los diagramas: superficie, nivel freático (NAF), fronteras entre estratos y profundidad objetivo z.\n3) Calcula en una tabla para cada punto clave las tres columnas: σ (usando γ_m arriba del NAF y γ_sat abajo), u (hidrostática = γ_w·h_w, corrigiendo por flujo vertical si hay gradiente i) y σ' = σ − u.\n4) Verifica el resultado por el método directo de pesos sumergidos: Δσ' debajo del NAF debe coincidir con γ'·Δz = (γ_sat − γ_w)·Δz (en ausencia de flujo).\n5) Si existe flujo vertical ascendente, verifica que σ' > 0 en todo el estrato (si σ' ≤ 0 ocurre ebullición / falla por sifonamiento!).",
        "formulas": [
          {
            "nombre": "Principio de Terzaghi y esfuerzos geostáticos en perfil estratificado",
            "expresion": "σ' = σ − u   |   σ = q + Σ (γ_i · z_i)   |   u = γ_w · h_w   |   γ' = γ_sat − γ_w",
            "variables": "σ: esfuerzo vertical total [kPa]; u: presión de poro [kPa]; σ': esfuerzo vertical efectivo [kPa]; q: sobrecarga superficial uniforme extensa [kPa]; γ_i: peso específico del estrato i (γ_m arriba del NAF, γ_sat abajo) [kN/m³]; z_i: espesor [m]; h_w: profundidad bajo el NAF [m]; γ_w = 9.81 kN/m³.",
            "equivalenciaIngles": "σ, u, σ' en psf (lb/ft²) o ksf (1 kPa = 20.885 psf); γ en pcf (γ_w = 62.4 pcf); z y h_w en ft; también en México se usa t/m² (1 t/m² = 9.81 kPa, γ_w = 1.0 t/m³)."
          },
          {
            "nombre": "Efecto de filtración vertical (flujo ascendente o descendente) y ascenso capilar",
            "expresion": "Con flujo vertical (gradiente i): σ' = γ' · z ∓ i · z · γ_w   (− flujo ascendente, + flujo descendente)\nZona capilar saturada (altura h_c arriba del NAF): u = −γ_w · h_c   ⇒   σ' = σ + γ_w · h_c",
            "variables": "i = Δh/L: gradiente hidráulico vertical [adim.]; z: espesor atravesado por el flujo [m]; h_c: altura por encima del NAF dentro de la franja capilar [m]. Si flujo ascendente tiene i = i_cr = γ'/γ_w ⇒ σ' = 0 (licuación por ebullición).",
            "equivalenciaIngles": "Idéntica estructura en psf, pcf y ft."
          }
        ],
        "trampaExamen": "• Usar γ_sat en lugar de γ' (o restar γ_w dos veces!) al calcular σ' debajo del nivel freático: si ya calculaste σ con γ_sat, restas u = γ_w·h_w; si calculas Δσ' directo con γ', NO vuelvas a restar u!\n• Confundir la profundidad total z desde la superficie con la profundidad h_w medida DESDE EL NAF al calcular u = γ_w·h_w (u = 0 en el NAF, NO en z = 0!).\n• Creer que una lámina de agua libre encima del lecho de un río aumenta el esfuerzo efectivo en el fondo: aumenta σ y u en la misma cantidad, así que σ' NO cambia!\n• Ignorar el signo de la filtración vertical: el flujo ASCENDENTE empuja hacia arriba reduciendo σ' (peligroso!), mientras que el flujo DESCENDENTE empuja los granos hacia abajo aumentando σ'.\n• Olvidar que un descenso del NAF dentro del suelo SÍ incrementa σ' y dispara asentamientos por consolidación en arcillas subyacentes.",
        "aplicacionLab": "El concepto de esfuerzo efectivo se demuestra en el Laboratorio de Mecánica de Suelos del CUCEI mediante tanques de filtración (demostración física de ebullición/arena movediza cuando i → i_cr y σ' → 0) y piezómetros abiertos tipo Casagrande. En geotecnia mexicana es indispensable para evaluar el hundimiento regional por extracción de agua subterránea (CDMX, Valle de Toluca, zonas arcillosas de Jalisco), estabilidad de fondos de excavación contra falla de fondo/subpresión (NTC-Cimentaciones CDMX) y diseño de cimentaciones profundas. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Cap. 11), Braja M. Das (Cap. 9), Lambe & Whitman (Cap. 16)."
      },
      "ejemploResuelto": {
        "titulo": "Esfuerzos en un estrato saturado homogéneo",
        "enunciado": "Un terreno homogéneo de arena saturada (γ_sat = 19.81 kN/m³) tiene el NAF en superficie (z = 0). Calcula σ, u y σ' a 5.0 m.",
        "datos": [
          "z = 5.0 m, NAF en z = 0",
          "γ_sat = 19.81 kN/m³, γ_w = 9.81 kN/m³"
        ],
        "pasos": [
          "Esfuerzo total: σ = 19.81 × 5.0 = 99.05 kPa.",
          "Presión de poro: u = 9.81 × 5.0 = 49.05 kPa.",
          "Esfuerzo efectivo: σ' = 99.05 − 49.05 = 50.00 kPa (coincide con γ'·z = 10.0 × 5.0)."
        ],
        "resultadoFinal": "σ = 99.05 kPa, u = 49.05 kPa   |   σ' = 50.00 kPa"
      },
      "ejercicios": [
        {
          "id": "sue-t4-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Esfuerzo efectivo con NAF a 3.0 m",
          "enunciado": "Estrato 1 (0–3 m): arena γ = 17.5 kN/m³; NAF en z = 3 m; Estrato 2 (3–8 m): arcilla γ_sat = 19.2 kN/m³.",
          "datos": [
            "h₁ = 3.0 m, γ₁ = 17.5 kN/m³",
            "h₂ = 5.0 m, γ_sat = 19.2 kN/m³",
            "γ_w = 9.81 kN/m³"
          ],
          "pregunta": "Calcula σ'_v a 8.0 m de profundidad en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 99.45,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Total",
              "texto": "σ = 17.5(3) + 19.2(5) = 148.5 kPa."
            },
            {
              "nivel": 2,
              "titulo": "Poro",
              "texto": "u = 9.81 × (8 − 3) = 49.05 kPa."
            },
            {
              "nivel": 3,
              "titulo": "Efectivo",
              "texto": "148.5 − 49.05."
            }
          ],
          "solucion": [
            "σ = 148.5 kPa, u = 49.05 kPa → σ' = 99.45 kPa."
          ]
        },
        {
          "id": "sue-t4-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Ascenso del NAF a la superficie en lluvias",
          "enunciado": "En el mismo perfil, el NAF sube a z = 0 saturando el estrato 1 con γ_sat,1 = 19.0 kN/m³ (estrato 2 sigue 19.2 kN/m³).",
          "datos": [
            "NAF en z = 0",
            "γ_sat,1 = 19.0 kN/m³ (3 m)",
            "γ_sat,2 = 19.2 kN/m³ (5 m)"
          ],
          "pregunta": "Calcula el nuevo σ'_v a 8.0 m en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 74.52,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Total",
              "texto": "σ = 19.0(3) + 19.2(5) = 153.0 kPa."
            },
            {
              "nivel": 2,
              "titulo": "Poro",
              "texto": "u = 9.81 × 8.0 = 78.48 kPa."
            },
            {
              "nivel": 3,
              "titulo": "Efectivo",
              "texto": "153.0 − 78.48."
            }
          ],
          "solucion": [
            "σ' = 153.0 − 78.48 = 74.52 kPa."
          ]
        },
        {
          "id": "sue-t4-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Fenómeno de ebullición en arenas",
          "enunciado": "Un flujo ascendente en el fondo de una excavación arenosa eleva u hasta igualar σ.",
          "datos": [
            "σ' = σ − u"
          ],
          "pregunta": "¿Qué ocurre en el fondo de la excavación?",
          "opciones": [
            {
              "id": "a",
              "texto": "σ' se duplica."
            },
            {
              "id": "b",
              "texto": "σ' = 0 y la arena pierde toda su resistencia al corte (ebullición / arenas movedizas)."
            },
            {
              "id": "c",
              "texto": "El agua resiste el cortante."
            },
            {
              "id": "d",
              "texto": "Se vuelve roca."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Terzaghi",
              "texto": "u = σ → σ' = 0."
            },
            {
              "nivel": 2,
              "titulo": "Fricción",
              "texto": "τ_f = σ'·tan φ' = 0."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Colapso por ebullición."
            }
          ],
          "solucion": [
            "Al anularse σ' desaparece la fricción intergranular. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t4-q1",
          "pregunta": "Si el bombeo hace DESCENDER el NAF 4 m, el esfuerzo efectivo abajo:",
          "opciones": [
            "Disminuye.",
            "Aumenta (provocando asentamientos/subsidencia).",
            "No cambia.",
            "Es negativo."
          ],
          "correcta": 1,
          "explicacion": "Al caer u aumenta σ' = σ − u."
        },
        {
          "id": "sue-t4-q2",
          "pregunta": "Si el nivel de agua sobre el fondo de un lago sube 2 m, el esfuerzo efectivo en el fondo:",
          "opciones": [
            "Sube 19.6 kPa.",
            "Baja 19.6 kPa.",
            "No cambia (Δσ' = 0).",
            "Se duplica."
          ],
          "correcta": 2,
          "explicacion": "σ y u suben exactamente lo mismo (+2γ_w)."
        },
        {
          "id": "sue-t4-q3",
          "pregunta": "En la franja capilar arriba del NAF, la presión de poro u es:",
          "opciones": [
            "Positiva.",
            "Negativa (succión).",
            "Cero.",
            "Infinita."
          ],
          "correcta": 1,
          "explicacion": "El agua capilar en tensión genera u < 0, aumentando temporalmente σ'."
        }
      ]
    },
    {
      "id": "sue-t5",
      "numero": 5,
      "titulo": "Introducción a consolidación y resistencia al corte (Mohr-Coulomb)",
      "resumen": "Analogía pistón-resorte de Terzaghi, asentamiento en arcilla NC y envolvente lineal τ_f = c' + σ'·tan φ'.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Envolvente de falla de Mohr-Coulomb\"><line x1=\"48\" y1=\"130\" x2=\"345\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"48\" y1=\"18\" x2=\"48\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"48\" y1=\"96\" x2=\"320\" y2=\"24\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><path d=\"M128 130 A45 45 0 0 1 218 130\" fill=\"rgba(56,189,248,0.18)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><path d=\"M185 130 A62 62 0 0 1 309 130\" fill=\"rgba(16,185,129,0.16)\" stroke=\"#10b981\" stroke-width=\"2\"/><text x=\"24\" y=\"28\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">τ</text><text x=\"334\" y=\"146\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">σ'</text><text x=\"54\" y=\"94\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">c'</text><text x=\"148\" y=\"42\" fill=\"#fcd34d\" font-size=\"11.5\" font-family=\"monospace\" font-weight=\"700\">τ_f = c' + σ'·tan(φ')</text></svg>",
      "pieDiagrama": "Envolvente de resistencia al corte de Mohr-Coulomb tangente a los círculos de falla.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nDos problemas gobiernan prácticamente toda obra geotécnica: cuánto se va a HUNDIR el suelo con el tiempo bajo una estructura (CONSOLIDACIÓN en arcillas saturadas) y cuál es la carga máxima que soporta antes de ROMPERSE por deslizamiento interno (RESISTENCIA AL CORTE según Mohr-Coulomb). La consolidación es la compresión gradual y dependiente del tiempo que ocurre cuando un incremento de carga Δσ sobre una arcilla saturada pasa primero al agua (exceso de presión de poro Δu = Δσ) y lentamente se transfiere al esqueleto sólido conforme el agua drena. Por su parte, la envolvente de Mohr-Coulomb define el esfuerzo cortante máximo τ_f que resiste un plano del suelo en función del esfuerzo normal efectivo σ' que lo aprieta.\n• S_c: asentamiento total por consolidación primaria de un estrato de arcilla de espesor H [m o mm].\n• e₀: relación de vacíos inicial del estrato antes de aplicar la carga [adim.].\n• C_c: índice de compresión (pendiente negativa de la recta virgen en la gráfica e vs. log₁₀ σ'; adimensional, típico 0.15–0.50 en arcillas normales, > 1.0 en arcillas blandas).\n• σ'₀: esfuerzo vertical efectivo inicial en el PUNTO MEDIO del estrato de arcilla antes de la obra [kPa].\n• Δσ': incremento de esfuerzo vertical efectivo producido por la estructura en el punto medio del estrato [kPa].\n• τ_f: esfuerzo cortante de falla (resistencia al corte) sobre el plano de deslizamiento [kPa].\n• c' (o c): cohesión efectiva (intercepto de la envolvente de Mohr-Coulomb en σ' = 0; en arenas limpias c' = 0; en arcillas normalmente consolidadas c' ≈ 0) [kPa].\n• φ' (o φ): ángulo de fricción interna efectivo (pendiente de la envolvente de falla; arenas sueltas 28°–32°, densas 35°–42°, arcillas 18°–30°) [grados].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nConsolidación primaria (estrato normalmente consolidado, NC): en la prueba de consolidación unidimensional (edómetro), al graficar e contra log₁₀(σ'), el tramo de compresión virgen es una línea recta de pendiente −C_c: Δe = −C_c · log₁₀((σ'₀ + Δσ') / σ'₀). Como el asentamiento ocurre sin deformación lateral, la deformación unitaria vertical es ε_v = S_c / H = |Δe| / (1 + e₀), de donde se deduce directamente: S_c = [ (C_c · H) / (1 + e₀) ] · log₁₀( (σ'₀ + Δσ') / σ'₀ ).\nCriterio de falla de Mohr-Coulomb (Coulomb 1776 + Mohr 1900): combina la resistencia friccionante proporcional a la fuerza normal entre granos (σ'·tan φ') con la atracción/cementación independiente del confinamiento (c'): τ_f = c' + σ'·tan φ'. Un suelo falla en el instante en que el Círculo de Mohr de esfuerzos efectivos toca tangencialmente esta recta envolvente; el plano físico de falla se inclina un ángulo α_f = 45° + φ'/2 respecto al plano principal mayor (donde actúa σ'₁).\nHipótesis obligatorias:\n• En la fórmula NC de consolidación: la arcilla debe ser Normalmente Consolidada (nunca estuvo sometida en su historia geológica a un esfuerzo mayor que σ'₀), compresión estrictamente unidimensional (sin desplazamiento lateral) y estrato delgado homogéneo (si H es grande, dividir en subestratos de 2–3 m!).\n• En Mohr-Coulomb: envolvente lineal en el rango de esfuerzos de diseño; usar parámetros efectivos (c', φ') para largo plazo/drenado y parámetros totales (c_u = s_u, φ_u = 0) en arcillas saturadas bajo carga rápida no drenada.\nCuándo falla el modelo: usar C_c directamente en una arcilla PRECONSOLIDADA sobrestima drásticamente el asentamiento (debe usarse C_s hasta σ'_p); la envolvente de Mohr-Coulomb se curva a presiones de confinamiento muy altas (trituración de granos en enrocamientos de presas altas).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Tanto σ' como τ_f se expresan en magnitud positiva (compresión +).\n• El cociente (σ'₀ + Δσ') / σ'₀ es adimensional, por lo que σ'₀ y Δσ' solo necesitan estar en las MISMAS unidades (kPa/kPa o t/m² / t/m²), pero la función DEBE ser logaritmo base 10 (log₁₀), JAMÁS logaritmo natural (ln)!\n• En el criterio de falla, si el punto (σ', τ) de un plano está DEBAJO de la envolvente (τ < τ_f) el suelo es estable (FS = τ_f / τ > 1); si TOCA la recta (τ = τ_f) ocurre falla por corte; ningún estado de esfuerzos real puede existir ARRIBA de la envolvente.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Para consolidación NC: identifica el espesor H del estrato compresible de arcilla y calcula primero el esfuerzo efectivo inicial σ'₀ EXACTAMENTE EN EL CENTRO (H/2) de la capa de arcilla (no en el techo ni en la base!).\n2) Determina Δσ' en ese mismo punto medio (constante si es un relleno extenso o atenuado con Boussinesq/2:1 si es una zapata).\n3) Sustituye en S_c = [C_c·H / (1 + e₀)] · log₁₀((σ'₀ + Δσ') / σ'₀) verificando usar log₁₀ (base 10) y reporta en m o cm/mm según se pida.\n4) Para resistencia al corte (corte directo o plano conocido): identifica primero si hay presión de poro u para calcular σ' = σ − u antes de evaluar τ_f = c' + σ'·tan(φ').\n5) Verifica que la calculadora esté en GRADOS (DEG) al calcular tan(φ').",
        "formulas": [
          {
            "nombre": "Asentamiento por consolidación primaria (arcilla normalmente consolidada, NC)",
            "expresion": "S_c = [ (C_c · H) / (1 + e₀) ] · log₁₀( (σ'₀ + Δσ') / σ'₀ )   |   a_v = −Δe / Δσ'   |   m_v = a_v / (1 + e₀)",
            "variables": "S_c: asentamiento primario total [m]; C_c: índice de compresión [adim.]; H: espesor total de la capa de arcilla [m]; e₀: relación de vacíos inicial [adim.]; σ'₀: esfuerzo efectivo inicial al centro del estrato [kPa]; Δσ': incremento de esfuerzo efectivo al centro [kPa]; m_v: módulo de compresibilidad volumétrica [1/kPa].",
            "equivalenciaIngles": "H y S_c en ft o in; σ'₀ y Δσ' en psf o tsf (el cociente dentro del log₁₀ es adimensional). Correlación de Terzaghi-Peck para arcillas remoldeadas: C_c ≈ 0.009·(LL − 10)."
          },
          {
            "nombre": "Criterio de falla de Mohr-Coulomb y ángulo del plano de falla",
            "expresion": "τ_f = c' + σ' · tan(φ')   (en esfuerzos efectivos)   |   α_f = 45° + φ' / 2   |   FS = τ_f / τ_act",
            "variables": "τ_f: esfuerzo cortante resistente en la falla [kPa]; c': cohesión efectiva [kPa]; σ' = σ − u: esfuerzo normal efectivo sobre el plano de corte [kPa]; φ': ángulo de fricción interna efectivo [°]; α_f: ángulo del plano de falla respecto al plano principal mayor [°].",
            "equivalenciaIngles": "τ_f, c', σ' en psf, psi o tsf (1 tsf ≈ 95.76 kPa); φ' en grados."
          }
        ],
        "trampaExamen": "• Usar logaritmo natural ln en lugar de log₁₀ en la fórmula de consolidación S_c: ¡multiplica el asentamiento por 2.303 (error de más del 130%)!\n• Calcular σ'₀ en la parte superior o en la base del estrato de arcilla en vez de en el PUNTO MEDIO (z_centro = z_techo + H/2).\n• Meter el esfuerzo TOTAL σ en vez del esfuerzo EFECTIVO σ' = σ − u dentro de τ_f = c' + σ'·tan φ' cuando el suelo está saturado con presión de poro u > 0.\n• Olvidar que el denominador es (1 + e₀), NO e₀.\n• Confundir compactación (rápida, expulsa aire) con consolidación (lenta, expulsa agua en arcillas saturadas).",
        "aplicacionLab": "En el Laboratorio de Mecánica de Suelos del CUCEI estas propiedades se miden con el consolidómetro unidimensional / edómetro (ASTM D2435, cargando incrementos duplicados cada 24 h para obtener la curva e vs. log σ' y C_c) y con la máquina de corte directo (ASTM D3080, trazando τ_f vs. σ para hallar c y φ de arenas y arcillas drenadas). En la práctica profesional mexicana controla los asentamientos admisibles de edificios (típico ≤ 2.5–5.0 cm diferenciales en NTC-Cimentaciones CDMX) y la estabilidad de taludes y cimentaciones. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Caps. 12–13), Braja M. Das (Caps. 11–12), Lambe & Whitman (Caps. 11 y 25)."
      },
      "ejemploResuelto": {
        "titulo": "Resistencia al corte de una arcilla limosa drenada",
        "enunciado": "Un suelo con c' = 20 kPa y φ' = 25° soporta un esfuerzo normal efectivo σ' = 100 kPa. Calcula τ_f.",
        "datos": [
          "c' = 20 kPa",
          "φ' = 25° → tan(25°) = 0.4663",
          "σ' = 100 kPa"
        ],
        "pasos": [
          "Evaluamos la componente friccional: σ'·tan(25°) = 100 × 0.4663 = 46.63 kPa.",
          "Sumamos la cohesión: τ_f = 20 + 46.63 = 66.63 kPa."
        ],
        "resultadoFinal": "τ_f = 66.63 kPa"
      },
      "ejercicios": [
        {
          "id": "sue-t5-e1",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Asentamiento primario en arcilla normalmente consolidada",
          "enunciado": "Estrato NC de H = 4.0 m (400 cm), e₀ = 1.10, Cc = 0.35, σ'₀ = 80 kPa y Δσ' = 60 kPa.",
          "datos": [
            "H = 400 cm, e₀ = 1.10, Cc = 0.35",
            "σ'₀ = 80 kPa, Δσ' = 60 kPa"
          ],
          "pregunta": "Calcula el asentamiento primario S_c en centímetros (cm).",
          "unidad": "cm",
          "respuestaCorrecta": 16.2,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.3,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "S_c = [(Cc·H)/(1+e₀)] · log₁₀(140/80)."
            },
            {
              "nivel": 2,
              "titulo": "Log₁₀",
              "texto": "log₁₀(1.75) = 0.24304."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(140/2.10) × 0.24304 = 66.67 × 0.24304."
            }
          ],
          "solucion": [
            "S_c = 66.667 × 0.24304 = 16.20 cm."
          ]
        },
        {
          "id": "sue-t5-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Resistencia al corte con Mohr-Coulomb",
          "enunciado": "Arena limosa con c' = 12 kPa, φ' = 30° bajo σ' = 150 kPa.",
          "datos": [
            "c' = 12 kPa",
            "φ' = 30°",
            "σ' = 150 kPa"
          ],
          "pregunta": "Calcula la resistencia al corte τ_f en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 98.6,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "τ_f = c' + σ'·tan(φ')."
            },
            {
              "nivel": 2,
              "titulo": "Tangente",
              "texto": "tan(30°) = 0.5774."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "12 + 150(0.5774)."
            }
          ],
          "solucion": [
            "τ_f = 12 + 86.60 = 98.60 kPa."
          ]
        },
        {
          "id": "sue-t5-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Transferencia Δu → Δσ' en consolidación primaria",
          "enunciado": "Al colocar súbitamente una carga Δσ sobre una arcilla saturada:",
          "datos": [
            "t = 0⁺ (inicial)",
            "t → ∞ (final)"
          ],
          "pregunta": "¿Cómo se reparte Δσ entre Δu y Δσ' al principio y al final?",
          "opciones": [
            {
              "id": "a",
              "texto": "En t = 0⁺ todo a Δσ'; al final todo a Δu."
            },
            {
              "id": "b",
              "texto": "En t = 0⁺ todo a Δu (= Δσ, Δσ' = 0); al disiparse el agua en t → ∞, Δu = 0 y Δσ' = Δσ."
            },
            {
              "id": "c",
              "texto": "Siempre 50% y 50%."
            },
            {
              "id": "d",
              "texto": "No existe Δu."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Instante inicial",
              "texto": "El agua incompresible recibe 100% de la carga al inicio."
            },
            {
              "nivel": 2,
              "titulo": "Drenaje",
              "texto": "Conforme sale agua, la carga pasa al esqueleto sólido."
            },
            {
              "nivel": 3,
              "titulo": "Final",
              "texto": "Δu = 0 y Δσ' = Δσ."
            }
          ],
          "solucion": [
            "En t = 0⁺, Δu = Δσ; al concluir la consolidación primaria, Δu = 0 y Δσ' = Δσ. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t5-q1",
          "pregunta": "Una arena limpia y seca sin cementación tiene aproximadamente:",
          "opciones": [
            "c' = 0 y φ' entre 28° y 40°.",
            "φ' = 0 y c' grande.",
            "c' = 100 kPa.",
            "τ_f constante."
          ],
          "correcta": 0,
          "explicacion": "Las arenas son suelos puramente friccionantes."
        },
        {
          "id": "sue-t5-q2",
          "pregunta": "Las siglas de los tres ensayos triaxiales estándar son:",
          "opciones": [
            "UU, CU y CD.",
            "A, B y C.",
            "LL, LP e IP.",
            "SW, GW y CL."
          ],
          "correcta": 0,
          "explicacion": "Indican si se permite drenaje en consolidación y en corte."
        },
        {
          "id": "sue-t5-q3",
          "pregunta": "En consolidación con Cc, el logaritmo correcto es:",
          "opciones": [
            "Logaritmo natural (ln).",
            "Logaritmo base 10 (log₁₀).",
            "Logaritmo base 2.",
            "Sin logaritmo."
          ],
          "correcta": 1,
          "explicacion": "Cc es la pendiente de la recta virgen en escala log₁₀."
        }
      ]
    },
    {
      "id": "sue-t6",
      "numero": 6,
      "titulo": "Esfuerzos inducidos en la masa de suelo (Boussinesq y Newmark)",
      "resumen": "Disipación de esfuerzos con la profundidad: Boussinesq, bulbo de presiones, Carta de Newmark y método 2:1.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Bulbo de presiones de Boussinesq y dispersión 2:1 bajo zapata\"><line x1=\"25\" y1=\"36\" x2=\"355\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"2\"/><rect x=\"148\" y=\"22\" width=\"84\" height=\"14\" fill=\"#f59e0b\"/><text x=\"176\" y=\"16\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">q, B</text><ellipse cx=\"190\" cy=\"68\" rx=\"54\" ry=\"30\" fill=\"rgba(56,189,248,0.22)\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><ellipse cx=\"190\" cy=\"88\" rx=\"84\" ry=\"48\" fill=\"rgba(56,189,248,0.1)\" stroke=\"#38bdf8\" stroke-width=\"1.4\" stroke-dasharray=\"4 3\"/><line x1=\"148\" y1=\"36\" x2=\"96\" y2=\"140\" stroke=\"#10b981\" stroke-width=\"1.6\" stroke-dasharray=\"5 3\"/><line x1=\"232\" y1=\"36\" x2=\"284\" y2=\"140\" stroke=\"#10b981\" stroke-width=\"1.6\" stroke-dasharray=\"5 3\"/><text x=\"172\" y=\"72\" fill=\"#bae6fd\" font-size=\"10\" font-family=\"monospace\">0.5q</text><text x=\"172\" y=\"124\" fill=\"#7dd3fc\" font-size=\"10\" font-family=\"monospace\">0.1q</text><text x=\"275\" y=\"106\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">2V:1H</text><text x=\"28\" y=\"152\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">Boussinesq (r=0): Δσ_z = 3P/(2πz²)   |   Newmark: Δσ_z = I_N·q·N</text></svg>",
      "pieDiagrama": "Bulbo de presiones (isóbaras) y método aproximado 2:1 de disipación del esfuerzo con la profundidad z.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nCuando una zapata, columna o terraplén aplica una presión q en la superficie del terreno, ese incremento de esfuerzo Δσ_z NO se mantiene constante hacia abajo (como ocurriría con un relleno infinito): conforme aumenta la profundidad z, la carga se \"abre\" y se dispersa sobre un área horizontal cada vez mayor (como la luz de una linterna), haciendo que Δσ_z disminuya rápidamente con z. Conocer Δσ_z(z) es imprescindible para calcular asentamientos de estratos profundos y verificar si una carga superficial afecta tuberías o cimentaciones vecinas.\n• P: carga vertical puntual concentrada aplicada en la superficie del terreno [kN].\n• q = P / (B·L): presión neta uniforme aplicada en la base de una zapata rectangular de ancho B y largo L [kPa = kN/m²].\n• z: profundidad vertical medida DESDE EL DESPLANTE (base de la zapata o punto de aplicación de P) hacia abajo [m].\n• r: distancia radial horizontal medida desde la línea de acción de la carga puntual P hasta el punto de análisis [m].\n• I_B = (3 / 2π) · [ 1 / (1 + (r/z)²)^(5/2) ]: factor de influencia adimensional de Boussinesq para carga puntual (justo debajo de la carga r = 0 vale I_B = 3/(2π) ≈ 0.4775).\n• Δσ_z: incremento de esfuerzo vertical total inducido exclusivamente por la carga externa a la profundidad z [kPa].\n• I_N: valor de influencia de la Carta de Newmark (típico I_N = 0.005 = 1/200, cuando la carta tiene 20 sectores × 10 anillos); M: número de bloques/cuadrículas de la carta cubiertos por la planta de la zapata dibujada a escala respecto a z.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nSolución de Boussinesq (1885): resolviendo las ecuaciones diferenciales de equilibrio y compatibilidad de la Teoría de la Elasticidad para una fuerza vertical puntual P sobre un semiespacio elástico homogéneo, isótropo y semiinfinito, obtuvo Δσ_z = [3P / (2πz²)] · [1 / (1 + (r/z)²)^(5/2)] (¡notable: Δσ_z es independiente de E y ν del suelo!). Integrando Boussinesq sobre áreas finitas se obtienen:\n• Área circular cargada (radio R, bajo el centro): Δσ_z = q · [ 1 − 1 / (1 + (R/z)²)^(3/2) ].\n• Área rectangular cargada (esquina, método de Fadum / Osterberg): Δσ_z = q · I_f(m, n) con m = B/z y n = L/z; para cualquier punto interior o exterior se usa superposición de rectángulos que compartan esquina en el punto de interés!\n• Carta de Influencia de Newmark (1942): integración gráfica exacta de Boussinesq para CUALQUIER forma irregular (en L, U, losa con huecos): Δσ_z = I_N · q · M, dibujando la planta a escala donde la longitud de la barra patrón AB equivale a la profundidad z.\n• Método aproximado 2:1 (pirámide truncada de distribución): asume que la carga se reparte con pendiente 2 vertical : 1 horizontal, dando un incremento promedio rápido Δσ_z = (q·B·L) / [(B + z)·(L + z)].\nHipótesis obligatorias:\n• Suelo modelado como semiespacio elástico lineal, homogéneo, isótropo, continuo y semiinfinito (sin roca rígida somera que concentre esfuerzos).\n• Carga superficial vertical; para zapatas desplantadas a profundidad D_f se utiliza el incremento NETO q_neto = q_bruto − γ·D_f y z medido desde el desplante.\nCuándo falla el modelo: en suelos fuertemente estratificados donde un estrato rígido superior (losa/grava compacta) descansa sobre arcilla blanda (solución de Burmister o Westergaard en arcillas estratificadas con láminas rígidas), o justo en la singularidad r = 0, z → 0 de la carga puntual ideal.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Δσ_z es siempre positivo en compresión (+); se SUMA al esfuerzo geostático inicial σ'₀ una vez disipado el exceso de presión de poro.\n• Bulbo de presiones (isobaras de 0.1·q): en una zapata cuadrada de ancho B, Δσ_z cae por debajo del 10% de q a una profundidad z ≈ 2B (y en zapata corrida a z ≈ 4B). Esta es la regla práctica para definir la profundidad mínima de los sondeos geotécnicos!\n• El método 2:1 entrega un valor PROMEDIO bajo el área expandida (útil para predimensionamiento rápido, pero NO da el perfil lateral fuera de la huella ni el pico exacto bajo el centro).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica la geometría de la carga (puntual P, circular R, rectangular B×L o irregular) y el método solicitado (Boussinesq exacto, Fadum por superposición, Newmark o método 2:1).\n2) Mide SIEMPRE z desde el nivel de DESPLANTE (fondo de la zapata), NO desde la superficie del terreno si la zapata está enterrada a D_f!\n3) Verifica si necesitas la presión neta q_neto = q_bruto − γ·D_f (cuando la excavación alivia primero el peso del suelo removido).\n4) En Boussinesq puntual calcula primero la razón adimensional r/z; en rectangular por Fadum subdivide la planta en rectángulos que tengan TODOS una esquina exactamente sobre el punto donde calculas Δσ_z (sumando los que cubren la carga y restando los rectángulos vacíos).\n5) Comprueba físicamente que 0 < Δσ_z ≤ q (el incremento en profundidad NUNCA puede superar la presión aplicada q en la superficie!).",
        "formulas": [
          {
            "nombre": "Boussinesq (carga puntual y área circular bajo el centro)",
            "expresion": "Puntual: Δσ_z = [ 3 · P / (2 · π · z²) ] · [ 1 / (1 + (r / z)²)^(5/2) ] = (P / z²) · I_B\nCircular (bajo centro, radio R): Δσ_z = q · [ 1 − ( 1 / (1 + (R / z)²) )^(3/2) ]",
            "variables": "Δσ_z: incremento de esfuerzo vertical [kPa]; P: carga puntual [kN]; q: presión superficial uniforme [kPa]; z: profundidad bajo el plano de carga [m]; r: distancia horizontal desde P [m]; R: radio de la zapata/tanque circular [m]; I_B: factor de influencia de Boussinesq [adim.].",
            "equivalenciaIngles": "P en lb o kip; q en psf o ksf; z, r, R en ft ⇒ Δσ_z en psf o ksf (I_B es adimensional)."
          },
          {
            "nombre": "Método aproximado 2:1 y Carta de Influencia de Newmark (áreas cualesquiera)",
            "expresion": "Método 2:1 (rectangular): Δσ_z = (q · B · L) / [ (B + z) · (L + z) ]   (corrida: q · B / (B + z))\nCarta de Newmark: Δσ_z = I_N · q · M   |   Fadum (esquina): Δσ_z = q · I_f(m = B/z, n = L/z)",
            "variables": "B, L: ancho y largo de la zapata [m]; z: profundidad bajo el desplante [m]; I_N: valor de influencia de la carta (típico 0.005); M: número de elementos de la carta cubiertos por la zapata escalada a z; I_f: factor de Fadum.",
            "equivalenciaIngles": "B, L, z en ft; q en psf o tsf ⇒ Δσ_z en psf o tsf."
          }
        ],
        "trampaExamen": "• Medir z desde la superficie del terreno natural en vez de desde el nivel de desplante de la zapata (z = z_total − D_f): si D_f = 2 m, equivocar z distorsiona por completo Δσ_z.\n• En Boussinesq puntual, olvidar elevar el paréntesis (1 + (r/z)²) a la potencia 5/2 (2.5) y usar 3/2 o 2.\n• Usar la fórmula de Fadum directamente con B y L totales cuando el punto de interés es el CENTRO de la zapata: para el centro debes dividir la zapata en 4 sub-rectángulos de (B/2)×(L/2) y multiplicar 4·q·I_f(B/(2z), L/(2z))!\n• En el método 2:1, multiplicar por (B + 2z) en lugar de (B + z): como la pendiente es 2 vertical : 1 horizontal, cada lado se ensancha z/2, así que entre los dos lados suma z/2 + z/2 = z (NO 2z!).\n• Usar la Carta de Newmark sin volver a escalar el dibujo de la zapata cuando cambia la profundidad z.",
        "aplicacionLab": "La distribución de esfuerzos de Boussinesq/Newmark es el paso obligatorio previo al cálculo de asentamientos elásticos y por consolidación primaria en todo estudio geotécnico profesional (NTC-Cimentaciones CDMX, CFE Manual de Diseño de Obras Civiles). Permite además evaluar el traslape de bulbos de presión entre zapatas vecinas o edificios colindantes en el AMG (efecto de grupo / interferencia de cimentaciones) y definir la profundidad mínima de perforaciones SPT (al menos 2B a 3B bajo la zapata). Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 2, Cap. 1), Braja M. Das (Cap. 10), Lambe & Whitman (Cap. 8)."
      },
      "ejemploResuelto": {
        "titulo": "Esfuerzo vertical por Boussinesq bajo carga puntual",
        "enunciado": "Una columna transmite P = 200 kN considerada puntual en superficie. Calcula Δσ_z justo debajo de la carga (r = 0) a z = 2.0 m.",
        "datos": [
          "P = 200 kN",
          "r = 0 m, z = 2.0 m",
          "I_B(r=0) = 3/(2π) = 0.4775"
        ],
        "pasos": [
          "En el eje r = 0, la ecuación de Boussinesq se simplifica a Δσ_z = 3P / (2π·z²) = 0.4775 · P / z².",
          "Sustituimos: Δσ_z = 0.4775 × (200 / 2.0²) = 0.4775 × 50 = 23.87 kPa."
        ],
        "resultadoFinal": "Δσ_z = 23.87 kPa"
      },
      "ejercicios": [
        {
          "id": "sue-t6-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Boussinesq bajo el eje de carga puntual",
          "enunciado": "Se aplica una carga puntual P = 500 kN en superficie. Calcula Δσ_z directamente debajo (r = 0) a profundidad z = 2.50 m.",
          "datos": [
            "P = 500 kN",
            "r = 0, z = 2.50 m"
          ],
          "pregunta": "Calcula el incremento de esfuerzo Δσ_z en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 38.2,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.4,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Para r = 0: Δσ_z = 3P / (2πz²) = 0.4775 · P / z²."
            },
            {
              "nivel": 2,
              "titulo": "Cuadrado",
              "texto": "z² = 2.50² = 6.25 m²."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(3 × 500) / (2π × 6.25) = 1,500 / 39.27."
            }
          ],
          "solucion": [
            "Δσ_z = 0.47746 × (500 / 6.25) = 38.20 kPa."
          ]
        },
        {
          "id": "sue-t6-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Dispersión de esfuerzos por método 2:1",
          "enunciado": "Una zapata rectangular de B = 2.0 m por L = 3.0 m aplica una presión uniforme q = 150 kPa.",
          "datos": [
            "B = 2.0 m, L = 3.0 m",
            "q = 150 kPa",
            "Profundidad z = 2.0 m"
          ],
          "pregunta": "Estima Δσ_z a z = 2.0 m usando el método 2:1 en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 45,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Δσ_z = (q · B · L) / [(B + z)(L + z)]."
            },
            {
              "nivel": 2,
              "titulo": "Área dispersa",
              "texto": "(2 + 2)(3 + 2) = 4 × 5 = 20 m²."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(150 × 6) / 20 = 900 / 20."
            }
          ],
          "solucion": [
            "Δσ_z = (150 × 2.0 × 3.0) / [(2 + 2)(3 + 2)] = 900 / 20 = 45.0 kPa."
          ]
        },
        {
          "id": "sue-t6-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Uso práctico de la Carta de Influencia de Newmark",
          "enunciado": "Debes calcular Δσ_z a z = 4.0 m debajo de una losa de cimentación con planta irregular en forma de \"L\".",
          "datos": [
            "Carta de Newmark con factor I_N = 0.005",
            "Segmento escala AB = z"
          ],
          "pregunta": "¿Cómo se utiliza correctamente la Carta de Newmark?",
          "opciones": [
            {
              "id": "a",
              "texto": "Solo funciona para cargas puntuales."
            },
            {
              "id": "b",
              "texto": "Se dibuja la planta en L usando la escala AB = z (4 m), se coloca el punto de interés en el centro de la carta, se cuentan las áreas N cubiertas y se multiplica Δσ_z = I_N · q · N."
            },
            {
              "id": "c",
              "texto": "Se suma el perímetro en metros a q."
            },
            {
              "id": "d",
              "texto": "Se usa siempre el mismo dibujo sin cambiar escala aunque cambie z."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ventaja de Newmark",
              "texto": "Resuelve gráficamente cualquier forma irregular en planta."
            },
            {
              "nivel": 2,
              "titulo": "Escala obligatoria",
              "texto": "Para cada profundidad z distinta cambia la escala AB = z del dibujo."
            },
            {
              "nivel": 3,
              "titulo": "Fórmula",
              "texto": "Δσ_z = 0.005 · q · N."
            }
          ],
          "solucion": [
            "La planta se dibuja a escala AB = z, se centra sobre el punto de cálculo y se aplica Δσ_z = I_N·q·N. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t6-q1",
          "pregunta": "¿Qué hipótesis fundamental asume la solución elástica de Boussinesq?",
          "opciones": [
            "Suelo semi-infinito, homogéneo, isótropo y elástico lineal.",
            "Suelo plástico fracturado.",
            "Roca inclinada.",
            "Suelo sin peso ni rigidez."
          ],
          "correcta": 0,
          "explicacion": "Boussinesq resolvió un semiespacio elástico lineal homogéneo e isótropo."
        },
        {
          "id": "sue-t6-q2",
          "pregunta": "¿Qué profundidad abarca aproximadamente el bulbo de presiones significativo (0.1q) bajo una zapata cuadrada de lado B?",
          "opciones": [
            "0.2B",
            "2.0B",
            "10B",
            "0.5B"
          ],
          "correcta": 1,
          "explicacion": "Bajo zapatas cuadradas el esfuerzo cae al 10% de q aproximadamente a z ≈ 2B."
        },
        {
          "id": "sue-t6-q3",
          "pregunta": "En la Carta de Newmark (I_N = 0.005), si una cimentación con q = 100 kPa cubre N = 40 elementos de área, Δσ_z vale:",
          "opciones": [
            "2 kPa",
            "20 kPa",
            "40 kPa",
            "200 kPa"
          ],
          "correcta": 1,
          "explicacion": "0.005 × 100 × 40 = 20 kPa."
        }
      ]
    },
    {
      "id": "sue-t7",
      "numero": 7,
      "titulo": "Asentamientos por consolidación primaria (NC y OCR)",
      "resumen": "Curva e–log σ', esfuerzo de preconsolidación σ'p, razón OCR y cálculo de Sc en 1 o 2 tramos.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Curva de compresibilidad e vs log sigma prima\"><line x1=\"52\" y1=\"130\" x2=\"345\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"52\" y1=\"18\" x2=\"52\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><polyline points=\"72,38 192,54 316,116\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.6\"/><circle cx=\"192\" cy=\"54\" r=\"4.5\" fill=\"#f59e0b\"/><line x1=\"192\" y1=\"54\" x2=\"192\" y2=\"130\" stroke=\"#f59e0b\" stroke-dasharray=\"4 3\"/><text x=\"30\" y=\"28\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">e</text><text x=\"276\" y=\"146\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">log₁₀(σ')</text><text x=\"178\" y=\"145\" fill=\"#fbbf24\" font-size=\"10.5\" font-family=\"monospace\">σ'_p</text><text x=\"108\" y=\"36\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">Pendiente C_s</text><text x=\"250\" y=\"76\" fill=\"#7dd3fc\" font-size=\"10.5\" font-family=\"monospace\">Pendiente C_c</text></svg>",
      "pieDiagrama": "Curva de compresibilidad e–log(σ'): rama plana de recompresión (Cs) hasta σ'_p y rama virgen empinada (Cc).",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nToda arcilla guarda en su estructura microscópica la \"memoria\" del máximo esfuerzo efectivo vertical que soportó en su historia geológica (por erosión de estratos antiguos, desecación superficial o antiguos edificios demolidos): ese esfuerzo histórico máximo se llama ESFUERZO DE PRECONSOLIDACIÓN σ'_p (o σ'_c). Comparar σ'_p contra el esfuerzo efectivo actual σ'₀ define la Relación de Preconsolidación OCR = σ'_p / σ'₀ y determina si el estrato comprimirá muy poco (rama de recompresión, pendiente suave C_s) o mucho (rama virgen, pendiente pronunciada C_c).\n• σ'₀: esfuerzo vertical efectivo actual en el punto medio del estrato de arcilla [kPa].\n• σ'_p (o σ'_c): esfuerzo máximo de preconsolidación histórica del estrato (determinado gráficamente en la curva e vs. log σ' con el método de Casagrande) [kPa].\n• OCR = σ'_p / σ'₀: relación de preconsolidación (Overconsolidation Ratio, adimensional):\n  - OCR = 1 (σ'_p = σ'₀): Arcilla Normalmente Consolidada (NC).\n  - OCR > 1 (σ'_p > σ'₀): Arcilla Preconsolidada o Sobreconsolidada (OC).\n  - OCR < 1 (σ'_p < σ'₀): Arcilla Subconsolidada (aún en proceso de consolidación por su propio peso o relleno reciente).\n• σ'_f = σ'₀ + Δσ': esfuerzo vertical efectivo final tras disiparse el exceso de presión de poro de la obra [kPa].\n• C_c: índice de compresión en la rama virgen (para esfuerzos > σ'_p; adimensional).\n• C_s (o C_r): índice de expansión / recompresión (pendiente de la rama de descarga-recarga para esfuerzos ≤ σ'_p; normalmente C_s ≈ (1/5 a 1/10)·C_c, mucho menor que C_c!).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEn la curva experimental de compresibilidad del edómetro (e vs. log₁₀ σ'), el suelo recorre una recta de pendiente suave −C_s mientras σ' permanezca por debajo de σ'_p (deformación predominantemente elástica de recompresión), y quiebra hacia la recta virgen de pendiente mucho más empinada −C_c en cuanto σ' supera σ'_p (colapso estructural irreversible). Integrando Δe/(1+e₀) surgen los tres casos exactos de consolidación primaria:\n• Caso 1 — Arcilla NC (σ'_p = σ'₀, OCR = 1): todo el incremento ocurre en la rama virgen ⇒ S_c = [C_c·H / (1+e₀)] · log₁₀(σ'_f / σ'₀).\n• Caso 2 — Arcilla OC Caso A (σ'_f = σ'₀ + Δσ' ≤ σ'_p): la carga de la obra NO supera la memoria histórica del suelo; todo ocurre en la rama rígida C_s ⇒ S_c = [C_s·H / (1+e₀)] · log₁₀(σ'_f / σ'₀) (asentamiento pequeño!).\n• Caso 3 — Arcilla OC Caso B (σ'₀ < σ'_p < σ'_f): el incremento CRUZA σ'_p, así que DEBE dividirse obligatoriamente en DOS tramos sumados: recompresión con C_s de σ'₀ hasta σ'_p, MÁS compresión virgen con C_c de σ'_p hasta σ'_f!\nHipótesis obligatorias:\n• Consolidación primaria unidimensional (K₀, sin flujo lateral del esqueleto), capa saturada homogénea (en capas de H > 3–4 m dividir en subcapas para evaluar σ'₀ y Δσ' en cada subcentro).\n• No incluye el asentamiento elástico inmediato S_i ni la consolidación secundaria (creep C_α tras finalizar la primaria).\nCuándo falla el modelo: en suelos orgánicos/turbas donde la compresión secundaria C_α domina, en arcillas muy sensitivas o en cimentaciones pequeñas sobre arcillas muy gruesas donde los efectos 3D (corrección de Skempton-Bjerrum) reducen el asentamiento frente al cálculo 1D.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• S_c siempre es positivo (descenso vertical); si se excavara permanentemente (Δσ' < 0), el suelo sufre EXPANSIÓN elástica controlada por C_s.\n• Principio de cimentación compensada (muy usado en México): si la excavación del sótano retira un peso de suelo tal que σ'_f ≤ σ'_p, mantenemos la arcilla dentro del Caso A (C_s) y reducimos los asentamientos en un 70–85%!\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Calcula σ'₀ en el centro del estrato de arcilla y obtén σ'_f = σ'₀ + Δσ'.\n2) Determina σ'_p (dado directo o calculado como σ'_p = OCR · σ'₀) y calcula OCR = σ'_p / σ'₀.\n3) Haz la prueba lógica OBLIGATORIA antes de escribir cualquier fórmula:\n   - ¿OCR = 1 (σ'_p ≤ σ'₀)? ⇒ Usa solo C_c de σ'₀ a σ'_f.\n   - ¿σ'_f ≤ σ'_p? (Caso A OC) ⇒ Usa SOLO C_s de σ'₀ a σ'_f.\n   - ¿σ'_f > σ'_p? (Caso B OC) ⇒ Suma DOS logaritmos: tramo C_s de σ'₀→σ'_p + tramo C_c de σ'_p→σ'_f.\n4) Verifica que TODOS los logaritmos sean base 10 (log₁₀) y que el denominador sea (1 + e₀).\n5) Si hay múltiples subestratos de arcilla, calcula S_c,i en cada uno y suma S_c,total = Σ S_c,i.",
        "formulas": [
          {
            "nombre": "Relación de preconsolidación (OCR) y Asentamiento en Arcilla Preconsolidada (Casos A y B)",
            "expresion": "OCR = σ'_p / σ'₀   |   σ'_f = σ'₀ + Δσ'\nCaso A (σ'_f ≤ σ'_p): S_c = [ (C_s · H) / (1 + e₀) ] · log₁₀( σ'_f / σ'₀ )\nCaso B (σ'_f > σ'_p): S_c = [ (C_s · H) / (1 + e₀) ] · log₁₀( σ'_p / σ'₀ ) + [ (C_c · H) / (1 + e₀) ] · log₁₀( σ'_f / σ'_p )",
            "variables": "OCR: relación de preconsolidación [adim.]; σ'_p: esfuerzo de preconsolidación [kPa]; σ'₀, σ'_f: esfuerzos efectivos inicial y final al centro del estrato [kPa]; C_s: índice de recompresión/expansión [adim.]; C_c: índice de compresión virgen [adim.]; H: espesor del estrato [m]; e₀: relación de vacíos inicial.",
            "equivalenciaIngles": "H y S_c en ft o in; σ'₀, σ'_p, σ'_f en psf o tsf (cocientes adimensionales)."
          },
          {
            "nombre": "Asentamiento total de una cimentación (inmediato + primario + secundario)",
            "expresion": "S_total = S_i + S_c + S_s   |   S_s = [ (C_α · H) / (1 + e_p) ] · log₁₀( t₂ / t₁ )",
            "variables": "S_i: asentamiento elástico inmediato [m]; S_c: consolidación primaria [m]; S_s: consolidación secundaria (creep a esfuerzo efectivo constante) [m]; C_α: índice de compresión secundaria [adim.]; t₁: fin de primaria; t₂: tiempo futuro analizado.",
            "equivalenciaIngles": "Idéntica forma en pulgadas [in] o pies [ft]."
          }
        ],
        "trampaExamen": "• Usar únicamente C_c en toda la carga cuando la arcilla es preconsolidada (OCR > 1): ¡error gravísimo que puede triplicar el asentamiento calculado!\n• En el Caso B (cuando σ'_f cruza σ'_p), poner σ'₀ en el denominador del segundo logaritmo en lugar de σ'_p (el segundo tramo SIEMPRE va de σ'_p hasta σ'_f: log₁₀(σ'_f / σ'_p)!).\n• Confundir C_s con C_c (siempre C_s << C_c, típicamente C_s ≈ 0.10–0.20·C_c).\n• Olvidar que si una pregunta da OCR = 2.5 y σ'₀ = 60 kPa, entonces σ'_p = 2.5 × 60 = 150 kPa.\n• Usar ln en lugar de log₁₀.",
        "aplicacionLab": "En el Laboratorio de Mecánica de Suelos del CUCEI la prueba de consolidación unidimensional (ASTM D2435) incluye un ciclo de carga, descarga y recarga precisamente para medir C_s (rama de descarga-recarga) y aplicar la construcción geométrica de Casagrande sobre el punto de máxima curvatura de la gráfica e-log σ' para determinar σ'_p y OCR. En ingeniería de cimentaciones en México (NTC-Cimentaciones CDMX), conocer σ'_p permite diseñar cajones de cimentación parcialmente compensados que mantienen el suelo en el rango elástico de recompresión. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Cap. 12), Braja M. Das (Cap. 11), Lambe & Whitman (Cap. 22)."
      },
      "ejemploResuelto": {
        "titulo": "Arcilla preconsolidada sin rebasar σ'_p (Caso A)",
        "enunciado": "Estrato preconsolidado de H = 3.0 m (300 cm), e₀ = 0.90, Cs = 0.06, σ'₀ = 60 kPa, σ'_p = 120 kPa. Si Δσ' = 40 kPa, calcula S_c en cm.",
        "datos": [
          "H = 300 cm, e₀ = 0.90, Cs = 0.06",
          "σ'₀ = 60 kPa, σ'_p = 120 kPa",
          "σ'_f = 60 + 40 = 100 kPa ≤ 120 kPa"
        ],
        "pasos": [
          "Verificamos régimen: σ'_f = 100 kPa ≤ σ'_p = 120 kPa → Trabaja solo en recompresión (Cs).",
          "S_c = [(0.06 × 300) / (1 + 0.90)] · log₁₀(100 / 60) = 9.474 × 0.22185 = 2.10 cm."
        ],
        "resultadoFinal": "S_c = 2.10 cm"
      },
      "ejercicios": [
        {
          "id": "sue-t7-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Consolidación en rama de recompresión (σ'_f < σ'_p)",
          "enunciado": "Estrato preconsolidado H = 3.50 m (350 cm), e₀ = 0.95, Cs = 0.05, σ'₀ = 80 kPa, σ'_p = 160 kPa recibe Δσ' = 60 kPa.",
          "datos": [
            "H = 350 cm, e₀ = 0.95, Cs = 0.05",
            "σ'₀ = 80 kPa, σ'_p = 160 kPa",
            "σ'_f = 140 kPa < 160 kPa"
          ],
          "pregunta": "Calcula el asentamiento S_c en centímetros (cm).",
          "unidad": "cm",
          "respuestaCorrecta": 2.18,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.08,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Régimen",
              "texto": "140 < 160 kPa → usa únicamente Cs."
            },
            {
              "nivel": 2,
              "titulo": "Log₁₀",
              "texto": "log₁₀(140/80) = log₁₀(1.75) = 0.24304."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(0.05 × 350 / 1.95) × 0.24304 = 8.974 × 0.24304."
            }
          ],
          "solucion": [
            "S_c = (17.5 / 1.95) × log₁₀(1.75) = 2.18 cm."
          ]
        },
        {
          "id": "sue-t7-e2",
          "tipo": "numerico",
          "dificultad": "Examen",
          "titulo": "Consolidación en dos tramos (rebasando σ'_p)",
          "enunciado": "Estrato preconsolidado H = 4.0 m (400 cm), e₀ = 1.00, Cs = 0.06, Cc = 0.30, σ'₀ = 50 kPa y σ'_p = 100 kPa recibe Δσ' = 150 kPa (σ'_f = 200 kPa).",
          "datos": [
            "H = 400 cm, e₀ = 1.00",
            "Cs = 0.06, Cc = 0.30",
            "σ'₀ = 50 kPa, σ'_p = 100 kPa, σ'_f = 200 kPa"
          ],
          "pregunta": "Calcula el asentamiento total S_c sumando ambos tramos en centímetros (cm).",
          "unidad": "cm",
          "respuestaCorrecta": 21.67,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.4,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Dos tramos",
              "texto": "Tramo 1 (50→100) con Cs; Tramo 2 (100→200) con Cc."
            },
            {
              "nivel": 2,
              "titulo": "Log₁₀(2)",
              "texto": "Ambos cocientes valen 2, y log₁₀(2) = 0.30103."
            },
            {
              "nivel": 3,
              "titulo": "Suma",
              "texto": "S₁ = (24/2)(0.30103) = 3.61 cm; S₂ = (120/2)(0.30103) = 18.06 cm."
            }
          ],
          "solucion": [
            "S₁ = 3.612 cm, S₂ = 18.062 cm → S_c = 21.67 cm."
          ]
        },
        {
          "id": "sue-t7-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Interpretación de OCR y cimentaciones compensadas",
          "enunciado": "Un estudio geotécnico indica que una arcilla tiene OCR = 1.0 (normalmente consolidada) frente a otro predio con OCR = 3.5.",
          "datos": [
            "OCR = σ'_p / σ'₀",
            "C_c >> C_s"
          ],
          "pregunta": "¿Qué implica diseñar una cimentación en el predio con OCR = 3.5 manteniendo σ'_f < σ'_p?",
          "opciones": [
            {
              "id": "a",
              "texto": "Los asentamientos serán mucho menores porque la arcilla trabaja en su rama rígida de recompresión Cs."
            },
            {
              "id": "b",
              "texto": "La arcilla se asentará más que una normalmente consolidada."
            },
            {
              "id": "c",
              "texto": "OCR > 1 significa que el suelo aún no termina de consolidarse por su propio peso."
            },
            {
              "id": "d",
              "texto": "El esfuerzo efectivo es cero."
            }
          ],
          "respuestaCorrecta": "a",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Memoria",
              "texto": "OCR = 3.5 indica que el suelo ya soportó 3.5 veces el esfuerzo actual."
            },
            {
              "nivel": 2,
              "titulo": "Pendiente Cs",
              "texto": "Mientras σ'_f ≤ σ'_p, domina Cs (5 a 10 veces menor que Cc)."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Asentamientos muy controlados."
            }
          ],
          "solucion": [
            "Debajo de σ'_p el suelo es mucho más rígido (Cs << Cc). Opción correcta: (a)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t7-q1",
          "pregunta": "Una arcilla normalmente consolidada (NC) tiene un valor de OCR igual a:",
          "opciones": [
            "0",
            "1.0",
            "5.0",
            "Menor que 0"
          ],
          "correcta": 1,
          "explicacion": "σ'_p = σ'₀ → OCR = 1."
        },
        {
          "id": "sue-t7-q2",
          "pregunta": "¿Qué valor suele tener la relación Cs / Cc en arcillas naturales?",
          "opciones": [
            "Cs ≈ 5·Cc",
            "Cs ≈ 0.10 a 0.20 de Cc",
            "Cs = Cc",
            "Cs = 0 siempre"
          ],
          "correcta": 1,
          "explicacion": "La rama de recompresión es mucho más plana que la rama virgen."
        },
        {
          "id": "sue-t7-q3",
          "pregunta": "¿Qué método gráfico se usa en la curva e–log σ' del odómetro para hallar σ'_p?",
          "opciones": [
            "Método de Casagrande.",
            "Diagrama de Moody.",
            "Método de Francis.",
            "Círculo de Euler."
          ],
          "correcta": 0,
          "explicacion": "Casagrande propuso trazar tangente, horizontal y bisectriz en el punto de máxima curvatura."
        }
      ]
    },
    {
      "id": "sue-t8",
      "numero": 8,
      "titulo": "Tasa de consolidación y tiempo (Tv y cv)",
      "resumen": "Teoría unidimensional de Terzaghi, trayectoria de drenaje simple/doble H_dr, factor tiempo Tv y drenes verticales.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparación de drenaje doble vs drenaje simple en consolidación\"><rect x=\"28\" y=\"20\" width=\"142\" height=\"18\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#f59e0b\"/><rect x=\"28\" y=\"38\" width=\"142\" height=\"72\" fill=\"rgba(14,165,233,0.2)\" stroke=\"#38bdf8\"/><rect x=\"28\" y=\"110\" width=\"142\" height=\"18\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#f59e0b\"/><line x1=\"99\" y1=\"74\" x2=\"99\" y2=\"42\" stroke=\"#10b981\" stroke-width=\"2.2\"/><line x1=\"99\" y1=\"74\" x2=\"99\" y2=\"106\" stroke=\"#10b981\" stroke-width=\"2.2\"/><text x=\"34\" y=\"145\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">Doble: H_dr = H/2 (4× rápido)</text><rect x=\"210\" y=\"20\" width=\"142\" height=\"18\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#f59e0b\"/><rect x=\"210\" y=\"38\" width=\"142\" height=\"72\" fill=\"rgba(14,165,233,0.2)\" stroke=\"#38bdf8\"/><rect x=\"210\" y=\"110\" width=\"142\" height=\"18\" fill=\"#334155\" stroke=\"#64748b\"/><line x1=\"281\" y1=\"108\" x2=\"281\" y2=\"42\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/><text x=\"216\" y=\"145\" fill=\"#fcd34d\" font-size=\"10.5\" font-family=\"monospace\">Simple: H_dr = H (roca abajo)</text><text x=\"242\" y=\"123\" fill=\"#cbd5e1\" font-size=\"9.5\" font-family=\"monospace\">Roca imp.</text></svg>",
      "pieDiagrama": "El tiempo de consolidación crece con H_dr²: drenar por ambas caras reduce el tiempo a una cuarta parte.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEl capítulo anterior responde CUÁNTO se asentará una arcilla (S_c total al final de la consolidación), pero en ingeniería civil igual de crucial es saber EN CUÁNTO TIEMPO ocurrirá ese asentamiento (¿6 meses, 5 años o 40 años?). Como la arcilla tiene permeabilidad k diminuta, el agua tarda meses o décadas en escapar hacia los estratos permeables (arenas/gravas) adyacentes. La Teoría de Consolidación Unidimensional de Terzaghi relaciona el grado de consolidación promedio U(%) con el tiempo t a través del factor adimensional T_v y la distancia máxima de drenaje H_dr.\n• U (o U_prom): grado de consolidación promedio del estrato en el tiempo t [decimal 0–1 o porcentaje 0–100%]; equivale exactamente a la fracción del asentamiento total ya ocurrida: U = S_c(t) / S_c,total (y también a la fracción promedio del exceso de presión de poro Δu ya disipada).\n• T_v: factor de tiempo adimensional de Terzaghi, función ÚNICA de U (para distribución inicial uniforme de Δu):\n  - Si U ≤ 60% (0.60): T_v = (π / 4) · U² (aproximación excelente con error < 1%).\n  - Si U > 60% (0.60): T_v = 1.781 − 0.933 · log₁₀(100 − U%) (ej. U = 50% ⇒ T_v = 0.197; U = 90% ⇒ T_v = 0.848; U = 95% ⇒ T_v = 1.129).\n• c_v = k / (m_v · γ_w): coeficiente de consolidación del suelo [m²/año, cm²/s o m²/día]; combina permeabilidad y compresibilidad para gobernar la rapidez del drenaje.\n• H_dr: trayectoria máxima de drenaje (distancia más larga que debe recorrer una gota de agua para escapar del estrato de arcilla) [m o cm]:\n  - DRENAJE DOBLE (estrato permeable/arena ARRIBA Y ABAJO de la arcilla): el agua sale por ambas caras ⇒ H_dr = H / 2!\n  - DRENAJE SENCILLO (permeable solo arriba y roca/estrato impermeable abajo, o viceversa): toda el agua debe salir por una sola cara ⇒ H_dr = H!\n• t: tiempo transcurrido desde la aplicación de la carga [s, días o años].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nImponiendo continuidad de flujo vertical de agua (Ley de Darcy) igualado a la velocidad de cambio de volumen de poros (∂e/∂t) bajo carga total constante (∂σ'/∂t = −∂u/∂t), Terzaghi (1925) dedujo la ecuación en derivadas parciales de difusión de la presión de poro: ∂u/∂t = c_v · (∂²u / ∂z²). Resolviéndola por series de Fourier con condiciones de frontera drenantes (u = 0 en caras permeables) y promediando sobre el espesor del estrato se obtiene U(T_v) = 1 − Σ [2/M² · exp(−M²·T_v)] con M = (π/2)(2m+1), donde T_v = (c_v · t) / H_dr².\nConsecuencia geométrica fundamental: t = (T_v · H_dr²) / c_v ⇒ el tiempo de consolidación es proporcional al CUADRADO de H_dr! Pasar de drenaje sencillo (H_dr = H) a drenaje doble (H_dr = H/2) reduce el tiempo de consolidación a la CUARTA PARTE (4 veces más rápido!), razón por la cual se instalan drenes verticales prefabricados (mechas drenantes) en rellenos sobre arcillas blandas.\nHipótesis obligatorias de Terzaghi:\n• Suelo homogéneo, completamente saturado (S = 100%), partículas sólidas y agua incompresibles.\n• Compresión y drenaje estrictamente unidimensionales (verticales); Ley de Darcy válida y c_v constante durante todo el incremento de carga.\n• Carga aplicada instantáneamente (para cargas construidas gradualmente en un tiempo t_c, el tiempo efectivo se corrige aproximadamente a t_c/2).\nCuándo falla el modelo: si hay drenaje radial predominante (drenes verticales, solución de Barron), si k y m_v varían fuertemente durante grandes deformaciones (arcillas muy blandas) o cuando la consolidación secundaria (creep) comienza antes de terminar la primaria.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Al instante t = 0⁺ de aplicar Δσ, el agua toma el 100% de la carga (Δu = Δσ, Δσ' = 0, U = 0%); a t → ∞ el exceso de presión de poro se disipa por completo (Δu = 0, Δσ' = Δσ, U = 100%; en la práctica se toma U = 90% o 95% como referencia porque U = 100% requiere teóricamente t = ∞!).\n• Relación de escala laboratorio → campo (misma arcilla y mismo grado U ⇒ mismo T_v y mismo c_v): t_campo / t_lab = (H_dr,campo / H_dr,lab)².\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica SIEMPRE las fronteras superior e inferior del estrato de arcilla (¿arena/grava permeable o roca/basalto impermeable?) para fijar correctamente H_dr = H/2 (doble drenaje) o H_dr = H (drenaje sencillo).\n2) Verifica las unidades de c_v (ej. cm²/s, m²/día o m²/año) y convierte H_dr y t a esas EXACTAS mismas unidades antes de sustituir (1 año = 365 días = 31,536,000 s; 1 m² = 10,000 cm²).\n3) Si te dan U (o S_c(t)/S_c,tot) y buscan t: calcula primero T_v (usando (π/4)U² si U ≤ 0.60, o 1.781 − 0.933·log₁₀(100−U%) si U > 0.60) y luego despeja t = T_v·H_dr² / c_v.\n4) Si te dan t y buscan S_c(t): calcula T_v = c_v·t / H_dr², despeja U (si T_v ≤ 0.283 ⇒ U = √(4·T_v/π); si T_v > 0.283 ⇒ U% = 100 − 10^((1.781 − T_v)/0.933)) y multiplica S_c(t) = U · S_c,total.\n5) Si te dan datos de una probeta de laboratorio (ej. espesor 2.5 cm con piedras porosas arriba y abajo ⇒ H_dr,lab = 1.25 cm y t_50 o t_90), usa directamente t_campo = t_lab · (H_dr,campo / H_dr,lab)² sin siquiera pasar por c_v!",
        "formulas": [
          {
            "nombre": "Factor de tiempo T_v de Terzaghi, tiempo de consolidación y escala lab-campo",
            "expresion": "T_v = (c_v · t) / H_dr²   ⇒   t = (T_v · H_dr²) / c_v   |   c_v = k / (m_v · γ_w)\nDoble drenaje: H_dr = H / 2   |   Drenaje sencillo: H_dr = H   |   Mismo U: t_campo / t_lab = (H_dr,campo / H_dr,lab)²",
            "variables": "T_v: factor tiempo [adim.]; c_v: coeficiente de consolidación [m²/año o cm²/s]; t: tiempo [años o s]; H_dr: distancia máxima de drenaje [m o cm]; H: espesor total del estrato de arcilla [m].",
            "equivalenciaIngles": "c_v en ft²/day o in²/min (1 cm²/s = 0.0929 ft²/min = 9.30 ft²/day); H_dr en ft o in; T_v es adimensional."
          },
          {
            "nombre": "Relaciones entre Grado de Consolidación U y Factor de Tiempo T_v (Δu uniforme)",
            "expresion": "U ≤ 60% (T_v ≤ 0.283):  T_v = (π / 4) · (U% / 100)²   ⇔   U = √(4 · T_v / π)\nU > 60% (T_v > 0.283):  T_v = 1.781 − 0.933 · log₁₀(100 − U%)   |   S_c(t) = U · S_c,total",
            "variables": "U: grado de consolidación promedio [decimal o %]; valores notables: U=50% ⇒ T_v=0.197; U=70% ⇒ T_v=0.403; U=80% ⇒ T_v=0.567; U=90% ⇒ T_v=0.848; U=95% ⇒ T_v=1.129.",
            "equivalenciaIngles": "U y T_v son completamente adimensionales."
          }
        ],
        "trampaExamen": "• Usar el espesor total H en lugar de H/2 cuando el estrato de arcilla está emparedado entre DOS arenas permeables (doble drenaje): ¡como H_dr está al cuadrado, multiplica el tiempo por 4!\n• Aplicar T_v = (π/4)·U² cuando U > 60% (ej. para U = 90% da 0.636 en vez del valor real 0.848, un error del 25%!).\n• Mezclar unidades de tiempo y longitud en c_v (ej. c_v en cm²/s con H_dr en metros y reportar t en segundos sin convertir a días o años).\n• Olvidar que en el edómetro de laboratorio la probeta tiene piedras porosas ARRIBA y ABAJO (siempre es doble drenaje: H_dr,lab = H_probeta / 2!).\n• Creer que para llegar a U = 100% se sustituye U% = 100 en log₁₀(100 − 100): log₁₀(0) = −∞ porque teóricamente la curva es asintótica.",
        "aplicacionLab": "En el Laboratorio de Mecánica de Suelos del CUCEI (prueba de consolidación ASTM D2435) se registran lecturas de deformímetro contra el tiempo durante 24 horas en cada escalón de carga para determinar experimentalmente c_v mediante el Método del Logaritmo del Tiempo de Casagrande (usando t_50 y T_v = 0.197) y el Método de la Raíz Cuadrada del Tiempo de Taylor (usando t_90 y T_v = 0.848). En obra civil controla el diseño de precargas con drenes verticales prefabricados (PVD) en autopistas, puertos y aeropuertos sobre arcillas blandas para acelerar en meses un asentamiento que tomaría décadas. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Cap. 12), Braja M. Das (Cap. 11), Lambe & Whitman (Cap. 27)."
      },
      "ejemploResuelto": {
        "titulo": "Tiempo para alcanzar 50% de consolidación con drenaje doble",
        "enunciado": "Una capa de arcilla de H = 4.0 m entre dos estratos de arena tiene c_v = 0.80 m²/año. Calcula el tiempo para U = 50% (T₅₀ = 0.197).",
        "datos": [
          "H = 4.0 m (drenaje doble → H_dr = 2.0 m)",
          "c_v = 0.80 m²/año",
          "T₅₀ = 0.197"
        ],
        "pasos": [
          "Al existir arena arriba y abajo, el agua escapa por ambas caras: H_dr = 4.0 / 2 = 2.0 m.",
          "Despejamos t = (T₅₀ · H_dr²) / c_v = (0.197 × 2.0²) / 0.80 = 0.788 / 0.80 = 0.985 años (~11.8 meses)."
        ],
        "resultadoFinal": "t₅₀ = 0.99 años (~12 meses)"
      },
      "ejercicios": [
        {
          "id": "sue-t8-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Tiempo para 50% de consolidación (drenaje doble)",
          "enunciado": "Estrato de arcilla de H = 6.0 m drenando por arriba y por abajo (drenaje doble) con c_v = 1.50 m²/año.",
          "datos": [
            "H = 6.0 m → H_dr = 3.0 m",
            "c_v = 1.50 m²/año",
            "T₅₀ = 0.197"
          ],
          "pregunta": "Calcula el tiempo t₅₀ para alcanzar U = 50% en años.",
          "unidad": "años",
          "respuestaCorrecta": 1.18,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.04,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "H_dr",
              "texto": "Drenaje doble → H_dr = 6.0 / 2 = 3.0 m."
            },
            {
              "nivel": 2,
              "titulo": "Ecuación",
              "texto": "t = (T₅₀ · H_dr²) / c_v."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(0.197 × 9) / 1.50."
            }
          ],
          "solucion": [
            "t₅₀ = (0.197 × 3.0²) / 1.50 = 1.773 / 1.50 = 1.18 años."
          ]
        },
        {
          "id": "sue-t8-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Tiempo para 90% de consolidación (drenaje simple)",
          "enunciado": "Estrato de arcilla de H = 4.0 m apoyado sobre roca impermeable (drena solo hacia arriba) con c_v = 2.0 m²/año.",
          "datos": [
            "H = 4.0 m (drenaje simple → H_dr = 4.0 m)",
            "c_v = 2.0 m²/año",
            "T₉₀ = 0.848"
          ],
          "pregunta": "Calcula el tiempo t₉₀ para alcanzar U = 90% en años.",
          "unidad": "años",
          "respuestaCorrecta": 6.78,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "H_dr",
              "texto": "Roca abajo = drenaje simple → H_dr = H = 4.0 m."
            },
            {
              "nivel": 2,
              "titulo": "Ecuación",
              "texto": "t₉₀ = (0.848 × 4.0²) / 2.0."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "0.848 × 16 / 2 = 0.848 × 8."
            }
          ],
          "solucion": [
            "t₉₀ = (0.848 × 16) / 2.0 = 6.78 años."
          ]
        },
        {
          "id": "sue-t8-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Efecto del espesor y drenes verticales en el tiempo",
          "enunciado": "Un laboratorio mide que una probeta de 2 cm (drenaje doble) tarda 15 minutos en alcanzar U = 50%. En campo la misma arcilla tiene 4 m de espesor (drenaje doble).",
          "datos": [
            "t ∝ H_dr²"
          ],
          "pregunta": "¿Por qué tarda años en campo lo que tardó minutos en el laboratorio?",
          "opciones": [
            {
              "id": "a",
              "texto": "Porque el tiempo crece proporcional al CUADRADO de la trayectoria de drenaje H_dr² (relación 200² = 40,000 veces más lento)."
            },
            {
              "id": "b",
              "texto": "Porque crece linealmente con H_dr."
            },
            {
              "id": "c",
              "texto": "Porque la gravedad es menor en campo."
            },
            {
              "id": "d",
              "texto": "Porque Tv cambia entre campo y laboratorio."
            }
          ],
          "respuestaCorrecta": "a",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Escalamiento",
              "texto": "t_campo / t_lab = (H_dr,campo / H_dr,lab)²."
            },
            {
              "nivel": 2,
              "titulo": "Razón de espesores",
              "texto": "400 cm / 2 cm = 200 → 200² = 40,000."
            },
            {
              "nivel": 3,
              "titulo": "Aceleración",
              "texto": "Drenes verticales reducen H_dr horizontal a ~1–2 m."
            }
          ],
          "solucion": [
            "La ley cuadrática H_dr² multiplica el tiempo por (200)² = 40,000 (~1.14 años). Opción correcta: (a)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t8-q1",
          "pregunta": "Para U = 50% y U = 90%, los factores tiempo Tv valen respectivamente:",
          "opciones": [
            "0.197 y 0.848",
            "0.50 y 0.90",
            "1.0 y 2.0",
            "0.05 y 0.10"
          ],
          "correcta": 0,
          "explicacion": "Son los dos valores de referencia más usados en exámenes de consolidación."
        },
        {
          "id": "sue-t8-q2",
          "pregunta": "Si el asentamiento final calculado es Sc = 20 cm, ¿cuánto se habrá asentado al alcanzarse U = 50%?",
          "opciones": [
            "5 cm",
            "10 cm",
            "15 cm",
            "20 cm"
          ],
          "correcta": 1,
          "explicacion": "S(t) = U · S_c = 0.50 × 20 = 10 cm."
        },
        {
          "id": "sue-t8-q3",
          "pregunta": "¿Qué parámetro del suelo gobierna qué tan rápido drena durante la consolidación?",
          "opciones": [
            "El coeficiente de consolidación c_v.",
            "Solo el color.",
            "El ángulo de fricción φ'.",
            "El peso de la zapata."
          ],
          "correcta": 0,
          "explicacion": "c_v = k / (m_v · γ_w) controla directamente la velocidad del proceso."
        }
      ]
    },
    {
      "id": "sue-t9",
      "numero": 9,
      "titulo": "Prueba triaxial y criterio de Mohr-Coulomb (UU, CU, CD)",
      "resumen": "Cámara triaxial, esfuerzo desviador Δσd, parámetros totales vs. efectivos y selección del ensayo según obra.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Probeta cilíndrica en cámara triaxial bajo sigma 3 y desviador\"><rect x=\"46\" y=\"34\" width=\"66\" height=\"88\" rx=\"4\" fill=\"rgba(245,158,11,0.26)\" stroke=\"#f59e0b\" stroke-width=\"2\"/><line x1=\"79\" y1=\"8\" x2=\"79\" y2=\"30\" stroke=\"#fb7185\" stroke-width=\"3\"/><polygon points=\"79,34 73,24 85,24\" fill=\"#fb7185\"/><line x1=\"20\" y1=\"78\" x2=\"42\" y2=\"78\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><polygon points=\"45,78 36,73 36,83\" fill=\"#38bdf8\"/><line x1=\"138\" y1=\"78\" x2=\"116\" y2=\"78\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><polygon points=\"113,78 122,73 122,83\" fill=\"#38bdf8\"/><text x=\"90\" y=\"22\" fill=\"#fda4af\" font-size=\"10.5\" font-family=\"monospace\">σ₁=σ₃+Δσ_d</text><text x=\"16\" y=\"68\" fill=\"#7dd3fc\" font-size=\"10.5\" font-family=\"monospace\">σ₃</text><line x1=\"175\" y1=\"126\" x2=\"355\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.6\"/><line x1=\"175\" y1=\"22\" x2=\"175\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.6\"/><path d=\"M210 126 A45 45 0 0 1 300 126\" fill=\"rgba(56,189,248,0.2)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"175\" y1=\"126\" x2=\"330\" y2=\"36\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"200\" y=\"142\" fill=\"#cbd5e1\" font-size=\"10\" font-family=\"monospace\">σ'₃</text><text x=\"292\" y=\"142\" fill=\"#cbd5e1\" font-size=\"10\" font-family=\"monospace\">σ'₁</text><text x=\"192\" y=\"42\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">sen φ' = (σ'₁−σ'₃)/(σ'₁+σ'₃)</text></svg>",
      "pieDiagrama": "Probeta en cámara triaxial (confinamiento σ₃ + desviador Δσ_d) y círculo de falla tangente a la envolvente.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa PRUEBA TRIAXIAL es el ensayo de laboratorio más versátil y preciso de la geotecnia para medir la resistencia al corte real de un suelo controlando exactamente el drenaje y la presión de poro. Una probeta cilíndrica recubierta de membrana de látex se confina primero con una presión hidráulica isotrópica σ₃ dentro de una cámara llena de agua (etapa 1: consolidación o confinamiento) y luego se comprime verticalmente con un pistón aplicando un esfuerzo desviador creciente Δσ_d hasta llevarla a la falla (etapa 2: corte). Según se permitan o cierren las válvulas de drenaje en cada etapa existen tres pruebas estándar: UU, CU y CD.\n• σ₃: esfuerzo principal menor (presión de confinamiento de la cámara triaxial) [kPa].\n• Δσ_d = P_pistón / A_corregida: esfuerzo desviador axial aplicado por el pistón en la falla [kPa].\n• σ₁ = σ₃ + Δσ_d: esfuerzo principal mayor total en la falla [kPa].\n• u_f: presión de poro medida en la falla (en pruebas CU con medición de poro; en CD u_f = 0) [kPa].\n• σ'₁ = σ₁ − u_f y σ'₃ = σ₃ − u_f: esfuerzos principales EFECTIVOS en la falla [kPa] (nota crucial: σ'₁ − σ'₃ = σ₁ − σ₃ = Δσ_d, el diámetro del Círculo de Mohr es idéntico en esfuerzos totales y efectivos!).\n• UU (No Consolidada – No Drenada): válvula CERRADA en ambas etapas; modela carga muy rápida al final de la construcción sobre arcillas saturadas; entrega la resistencia al corte no drenada s_u = c_u = Δσ_d / 2 (con φ_u = 0°).\n• CU (Consolidada – No Drenada): válvula ABIERTA en etapa 1 (consolida bajo σ₃) y CERRADA en etapa 2 (corte rápido midiendo u_f); permite trazar tanto la envolvente total (c_cu, φ_cu) como la efectiva (c', φ') mucho más rápido que una CD.\n• CD (Consolidada – Drenada): válvula ABIERTA en ambas etapas con corte muy lento para que Δu = 0 en todo momento; modela condiciones a LARGO PLAZO en estabilidad de taludes y cimentaciones; entrega directamente c' y φ'.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nTrazando el Círculo de Mohr de esfuerzos principales efectivos en la falla (centro C = (σ'₁ + σ'₃)/2 y radio R = (σ'₁ − σ'₃)/2 = Δσ_d/2) y exigiendo tangencia exacta con la envolvente de Mohr-Coulomb τ_f = c' + σ'·tan φ', por trigonometría del triángulo rectángulo formado por el centro, el punto de tangencia y el intercepto c'·cot φ' se deduce la relación general de Mohr-Coulomb en esfuerzos principales:\n• sen(φ') = [ (σ'₁ − σ'₃)/2 ] / [ c'·cot(φ') + (σ'₁ + σ'₃)/2 ]\n• Forma explícita (oblicuidad máxima): σ'₁ = σ'₃ · tan²(45° + φ'/2) + 2·c'·tan(45° + φ'/2).\n• Caso particular arena limpia o arcilla NC (c' = 0): sen(φ') = (σ'₁ − σ'₃) / (σ'₁ + σ'₃) = Δσ_d / (2·σ'₃ + Δσ_d).\n• Caso particular arcilla saturada UU (φ_u = 0°): sin importar cuánto aumentes σ₃, en una arcilla 100% saturada cerrada todo el incremento de σ₃ lo absorbe el agua (Δu = Δσ₃), de modo que σ'₃ NO cambia y TODOS los círculos UU tienen el MISMO diámetro Δσ_d ⇒ envolvente horizontal con s_u = Δσ_d / 2!\n• El caso de compresión no confinada (σ₃ = 0, prueba rápida q_u en arcillas) es una UU particular donde s_u = q_u / 2.\nHipótesis obligatorias:\n• Probeta cilíndrica (esbeltez H/D ≈ 2.0) homogénea, saturación verificada con parámetro de Skempton B = Δu/Δσ₃ ≥ 0.95 (para pruebas CU/CD) y corrección de área transversal durante la deformación axial ε_a: A_corr = A₀ / (1 − ε_a) (a volumen constante en corte no drenado).\nCuándo falla el modelo: si una arcilla está PARCIALMENTE saturada en prueba UU, el aire se comprime y la envolvente UU se curva (φ_u > 0); si se corta demasiado rápido una prueba CD en arcilla, se genera Δu oculto que invalida los parámetros drenados.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Compresión positiva: siempre σ₁ ≥ σ₃ > 0 y Δσ_d > 0.\n• El esfuerzo desviador Δσ_d = σ₁ − σ₃ es el DIÁMETRO del Círculo de Mohr (el radio es Δσ_d / 2).\n• En pruebas CU sobre arcillas NC, durante el corte se genera presión de poro POSITIVA (u_f > 0, contracción), por lo que el círculo efectivo se desplaza a la IZQUIERDA del círculo total y siempre resulta φ' > φ_cu! En arcillas muy preconsolidadas o arenas densas dilatantes puede generarse u_f < 0 (succión).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica el tipo de prueba (UU, CU, CD o compresión simple q_u) y si el suelo es cohesivo (c' ≠ 0) o granular/NC (c' = 0).\n2) Calcula los esfuerzos principales totales: σ₁ = σ₃ + Δσ_d (verifica que no confundas σ₁ con Δσ_d!).\n3) Si piden parámetros efectivos (c', φ') y hay presión de poro u_f, resta SIEMPRE u_f a AMBOS esfuerzos principales: σ'₃ = σ₃ − u_f y σ'₁ = σ₁ − u_f.\n4) Elige la ecuación correcta:\n   - UU saturada (φ_u = 0): s_u = Δσ_d / 2 (= q_u / 2 si σ₃ = 0).\n   - c' = 0 (arena o arcilla NC, 1 prueba basta!): sen(φ') = (σ'₁ − σ'₃) / (σ'₁ + σ'₃).\n   - c' ≠ 0 (2 o más pruebas con distintos σ₃): resuelve el sistema lineal con σ'₁ = σ'₃·N_φ + 2·c'·√N_φ donde N_φ = tan²(45° + φ'/2).\n5) Si te piden los esfuerzos (σ'_f, τ_f) exactamente sobre el plano de falla (α_f = 45° + φ'/2): τ_f = [(σ'₁ − σ'₃)/2]·sen(2α_f) = R·cos(φ') y σ'_f = C − R·sen(φ').",
        "formulas": [
          {
            "nombre": "Esfuerzos principales triaxiales y relación general de Mohr-Coulomb en falla",
            "expresion": "σ₁ = σ₃ + Δσ_d   |   σ'₁ = σ₁ − u_f   |   σ'₃ = σ₃ − u_f\nGeneral: σ'₁ = σ'₃ · tan²(45° + φ'/2) + 2 · c' · tan(45° + φ'/2)",
            "variables": "σ₁, σ₃: esfuerzos principales mayor y menor totales [kPa]; Δσ_d: esfuerzo desviador en la falla [kPa]; u_f: presión de poro en la falla [kPa]; σ'₁, σ'₃: esfuerzos principales efectivos [kPa]; c': cohesión efectiva [kPa]; φ': ángulo de fricción efectivo [°].",
            "equivalenciaIngles": "σ₁, σ₃, Δσ_d, u_f, c' en psi, psf o tsf; φ' en grados."
          },
          {
            "nombre": "Casos clave: Arena / Arcilla NC (c' = 0), Arcilla UU (φ_u = 0) y plano de falla",
            "expresion": "c' = 0: sen(φ') = (σ'₁ − σ'₃) / (σ'₁ + σ'₃)   |   Arcilla UU: s_u = Δσ_d / 2 = q_u / 2\nPlano de falla (α_f = 45° + φ'/2):  τ_f = [ (σ'₁ − σ'₃)/2 ] · cos(φ')   |   σ'_f = (σ'₁ + σ'₃)/2 − [ (σ'₁ − σ'₃)/2 ] · sen(φ')",
            "variables": "s_u: resistencia al corte no drenada [kPa]; q_u: resistencia a compresión simple no confinada [kPa]; τ_f, σ'_f: esfuerzo cortante y normal efectivo en el plano de ruptura [kPa].",
            "equivalenciaIngles": "Mismas relaciones con unidades en psi, psf o tsf."
          }
        ],
        "trampaExamen": "• Sustituir Δσ_d directamente en lugar de σ₁ = σ₃ + Δσ_d: ¡el desviador es SOLO la diferencia (σ₁ − σ₃), NO el esfuerzo principal mayor σ₁!\n• Reportar τ_max = Δσ_d / 2 (el radio R del círculo) como el esfuerzo cortante en el plano de falla τ_f cuando φ' > 0: en realidad τ_f = R·cos(φ') < R, porque el punto de tangencia NO está en la cúspide del círculo sino rotado 90° + φ'!\n• Olvidar restar u_f tanto a σ₁ como a σ₃ al pasar de esfuerzos totales a efectivos en una prueba CU.\n• Pensar que el ángulo del plano de falla es siempre 45°: solo es 45° cuando φ = 0 (arcilla UU); en general es α_f = 45° + φ'/2 (ej. si φ' = 30°, la grieta se inclina a 60° respecto a la horizontal!).\n• Confundir qué prueba aplica en diseño: UU es corto plazo (fin de construcción rápida), CD es largo plazo (drenado permanente).",
        "aplicacionLab": "En el Laboratorio de Mecánica de Suelos del CUCEI las cámaras triaxiales con celdas de carga, transductores de presión de poro y paneles de contrapresión permiten ejecutar pruebas UU (ASTM D2850), CU con medición de presión de poro (ASTM D4767) y CD (ASTM D7181), además de la prensa de compresión simple (ASTM D2166). Sus parámetros (s_u, c', φ') alimentan directamente el cálculo de capacidad de carga, empujes sobre muros de sótano y estabilidad de taludes y presas de tierra (CFE / SICT / NTC-Cimentaciones). Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 1, Cap. 13), Braja M. Das (Cap. 12), Lambe & Whitman (Caps. 11 y 28–30)."
      },
      "ejemploResuelto": {
        "titulo": "Ángulo de fricción interna desde triaxial CD en arena",
        "enunciado": "Una arena limpia (c' = 0) ensayada en triaxial CD con σ'₃ = 100 kPa falla con Δσ_d = 200 kPa. Calcula σ'₁ y φ'.",
        "datos": [
          "c' = 0, σ'₃ = 100 kPa",
          "Δσ_d = 200 kPa"
        ],
        "pasos": [
          "Esfuerzo principal mayor: σ'₁ = σ'₃ + Δσ_d = 100 + 200 = 300 kPa.",
          "Aplicamos sen(φ') = (σ'₁ − σ'₃) / (σ'₁ + σ'₃) = (300 − 100) / (300 + 100) = 200 / 400 = 0.50.",
          "Arcoseno: φ' = arcsen(0.50) = 30.0°."
        ],
        "resultadoFinal": "σ'₁ = 300 kPa   |   φ' = 30.0°"
      },
      "ejercicios": [
        {
          "id": "sue-t9-e1",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Ángulo φ' en ensayo triaxial drenado (CD)",
          "enunciado": "Una arena sin cohesión (c' = 0) con confinamiento σ'₃ = 120 kPa falla al alcanzar un desviador Δσ_d = 300 kPa.",
          "datos": [
            "c' = 0",
            "σ'₃ = 120 kPa",
            "Δσ_d = 300 kPa"
          ],
          "pregunta": "Calcula el ángulo de fricción interna efectivo φ' en grados (°).",
          "unidad": "°",
          "respuestaCorrecta": 33.75,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.3,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "σ'₁",
              "texto": "σ'₁ = 120 + 300 = 420 kPa."
            },
            {
              "nivel": 2,
              "titulo": "Seno",
              "texto": "sen(φ') = (420 − 120)/(420 + 120) = 300 / 540 = 0.5556."
            },
            {
              "nivel": 3,
              "titulo": "Arcoseno",
              "texto": "arcsen(0.5556) en grados."
            }
          ],
          "solucion": [
            "σ'₁ = 420 kPa; sen(φ') = 300/540 = 0.5556 → φ' = 33.75°."
          ]
        },
        {
          "id": "sue-t9-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Resistencia no drenada su en ensayo triaxial UU",
          "enunciado": "Una probeta de arcilla saturada en ensayo UU (φ_u = 0) bajo σ₃ = 100 kPa falla con Δσ_d = 90 kPa.",
          "datos": [
            "Arcilla saturada UU (φ_u = 0)",
            "σ₃ = 100 kPa",
            "Δσ_d = 90 kPa"
          ],
          "pregunta": "Calcula la resistencia al corte no drenada s_u (= c_u) en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 45,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Radio del círculo",
              "texto": "En envolvente horizontal (φ_u = 0), s_u es igual al radio del círculo de Mohr."
            },
            {
              "nivel": 2,
              "titulo": "Fórmula",
              "texto": "s_u = (σ₁ − σ₃)/2 = Δσ_d / 2."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "90 / 2."
            }
          ],
          "solucion": [
            "s_u = Δσ_d / 2 = 90 / 2 = 45.0 kPa."
          ]
        },
        {
          "id": "sue-t9-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Selección de ensayo triaxial según condición de obra",
          "enunciado": "Debes evaluar la estabilidad INMEDIATA (corto plazo, al terminar de construir en pocos días) de un terraplén levantado rápidamente sobre una arcilla blanda saturada.",
          "datos": [
            "Carga rápida sobre arcilla saturada de muy baja permeabilidad",
            "El agua no tiene tiempo de drenar durante la obra"
          ],
          "pregunta": "¿Qué tipo de ensayo triaxial reproduce mejor la condición crítica a corto plazo?",
          "opciones": [
            {
              "id": "a",
              "texto": "Ensayo CD (consolidado-drenado)."
            },
            {
              "id": "b",
              "texto": "Ensayo UU (no consolidado-no drenado, con parámetro s_u)."
            },
            {
              "id": "c",
              "texto": "Ensayo de tamizado por mallas."
            },
            {
              "id": "d",
              "texto": "Proctor Modificado."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Drenaje",
              "texto": "En construcción rápida sobre arcilla saturada no hay consolidación ni drenaje."
            },
            {
              "nivel": 2,
              "titulo": "Parámetro",
              "texto": "Rige la resistencia no drenada s_u."
            },
            {
              "nivel": 3,
              "titulo": "Largo plazo",
              "texto": "A largo plazo o en arenas se usan parámetros efectivos (CD o CU con u)."
            }
          ],
          "solucion": [
            "Sin drenaje durante carga rápida sobre arcilla saturada, corresponde el ensayo UU. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t9-q1",
          "pregunta": "¿Por qué el ensayo CU con medición de presión de poro es tan popular en laboratorios para arcillas?",
          "opciones": [
            "Permite obtener parámetros efectivos c' y φ' mucho más rápido que un ensayo CD.",
            "No necesita cámara.",
            "Da siempre φ' = 0.",
            "Solo sirve para gravas."
          ],
          "correcta": 0,
          "explicacion": "Al medir Δu durante el corte se restan presiones de poro y se grafican círculos efectivos en mucho menos tiempo."
        },
        {
          "id": "sue-t9-q2",
          "pregunta": "El ángulo que forma el plano de falla respecto al plano principal mayor horizontal en una probeta triaxial es:",
          "opciones": [
            "45° − φ'/2",
            "45° + φ'/2",
            "90°",
            "φ'"
          ],
          "correcta": 1,
          "explicacion": "De la geometría del Círculo de Mohr resulta θ_f = 45° + φ'/2."
        },
        {
          "id": "sue-t9-q3",
          "pregunta": "La prueba de compresión simple (no confinada, σ₃ = 0) en una arcilla saturada da s_u igual a:",
          "opciones": [
            "q_u / 2",
            "q_u",
            "2·q_u",
            "0"
          ],
          "correcta": 0,
          "explicacion": "Es un caso particular de UU con σ₃ = 0, por lo que s_u = q_u / 2."
        }
      ]
    },
    {
      "id": "sue-t10",
      "numero": 10,
      "titulo": "Empujes de tierras (Rankine: reposo, activo y pasivo)",
      "resumen": "Coeficientes K0, Ka y Kp, diagramas triangulares de empuje, efecto de sobrecarga y drenaje en muros.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Muro de contención y diagrama triangular de empuje activo Rankine\"><polygon points=\"62,24 90,24 90,124 114,124 114,140 44,140 44,124 62,124\" fill=\"#475569\" stroke=\"#94a3b8\" stroke-width=\"1.6\"/><rect x=\"90\" y=\"24\" width=\"248\" height=\"100\" fill=\"rgba(245,158,11,0.14)\"/><line x1=\"90\" y1=\"24\" x2=\"338\" y2=\"24\" stroke=\"#f59e0b\" stroke-width=\"1.8\"/><polygon points=\"90,24 90,124 196,124\" fill=\"rgba(56,189,248,0.24)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"176\" y1=\"91\" x2=\"98\" y2=\"91\" stroke=\"#fb7185\" stroke-width=\"3\"/><polygon points=\"92,91 104,85 104,97\" fill=\"#fb7185\"/><text x=\"184\" y=\"95\" fill=\"#fda4af\" font-size=\"11.5\" font-family=\"monospace\" font-weight=\"700\">P_a = ½·Ka·γ·H²</text><text x=\"202\" y=\"116\" fill=\"#7dd3fc\" font-size=\"10.5\" font-family=\"monospace\">Aplicado a H/3</text><text x=\"184\" y=\"54\" fill=\"#fde68a\" font-size=\"10.5\" font-family=\"monospace\">Ka = tan²(45°−φ'/2)</text></svg>",
      "pieDiagrama": "Empuje activo triangular sobre muro vertical liso (c'=0): resultante P_a aplicada a H/3 desde la base.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nTodo muro de contención, muro de sótano o estribo de puente debe resistir el empuje horizontal que ejerce la masa de suelo retenida detrás de él. A diferencia del agua (donde la presión horizontal es siempre igual a la vertical, P_h = P_v), en el suelo el esfuerzo horizontal efectivo σ'_h es una fracción o múltiplo del esfuerzo vertical efectivo σ'_v (σ'_h = K · σ'_v), cuyo coeficiente K depende críticamente de hacia dónde se mueve el muro:\n• Empuje EN REPOSO (K₀): el muro es completamente rígido y NO se desplaza (ej. muros de sótano apuntalados por losas); el suelo permanece en condición elástica de deformación lateral nula.\n• Empuje ACTIVO (K_a): el muro cede o gira ligeramente ALEJÁNDOSE del relleno (basta Δ/H ≈ 0.1%–0.5% en arenas); el suelo se expande horizontalmente y moviliza su resistencia al corte para autosostenerse parcialmente, produciendo el MÍNIMO empuje horizontal posible (K_a < K₀).\n• Empuje PASIVO (K_p): el muro es empujado CONTRA el relleno (ej. la puntera enterrada del muro o un bloque de anclaje); el suelo se comprime lateralmente movilizando toda su resistencia para oponerse al movimiento, generando el MÁXIMO empuje posible (K_p >> K₀, aunque requiere grandes desplazamientos Δ/H ≈ 2%–5%).\n• σ'_v, σ'_h: esfuerzos verticales y horizontales efectivos a la profundidad z [kPa].\n• K₀, K_a, K_p: coeficientes adimensionales de empuje lateral en reposo, activo y pasivo.\n• P_a, P_p, P₀: fuerza resultante total del empuje lateral por metro lineal de muro [kN/m].\n• z_c = (2·c') / (γ·√K_a): profundidad de grieta de tensión en suelos cohesivos (c' > 0) en estado activo, donde teóricamente σ'_a ≤ 0 y el suelo tiende a agrietarse separándose del muro.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nTeoría de Rankine (1857): parte del estado de equilibrio plástico límite usando el Círculo de Mohr-Coulomb:\n• Estado ACTIVO: el esfuerzo vertical σ'_v es el esfuerzo principal MAYOR (σ'₁ = σ'_v) y el horizontal σ'_a disminuye hasta ser el principal MENOR (σ'₃ = σ'_a) al tocar la envolvente. Sustituyendo en σ'₁ = σ'₃·tan²(45°+φ'/2) + 2c'·tan(45°+φ'/2) y despejando σ'_a resulta: σ'_a = σ'_v·K_a − 2·c'·√K_a, con K_a = tan²(45° − φ'/2) = (1 − sen φ')/(1 + sen φ'). Las cuñas de falla activas se inclinan a 45° + φ'/2 respecto a la horizontal.\n• Estado PASIVO: el esfuerzo horizontal σ'_p crece hasta superar al vertical y convertirse en el principal MAYOR (σ'₁ = σ'_p, σ'₃ = σ'_v) ⇒ σ'_p = σ'_v·K_p + 2·c'·√K_p, con K_p = tan²(45° + φ'/2) = (1 + sen φ')/(1 − sen φ') = 1 / K_a. Las cuñas pasivas se inclinan a 45° − φ'/2.\n• Estado EN REPOSO (fórmula empírica de Jaky, 1944): para suelos normalmente consolidados K₀ ≈ 1 − sen φ' (en suelos preconsolidados K₀,OC ≈ (1 − sen φ') · OCR^(sen φ')).\nPara un relleno granular seco homogéneo (c' = 0) de altura H sin sobrecarga, el diagrama de σ'_a es un triángulo de base K_a·γ·H ⇒ P_a = ½·K_a·γ·H² actuando a H/3 desde la base. Si existe sobrecarga superficial q, agrega un rectángulo uniforme K_a·q (resultante K_a·q·H actuando a H/2).\nHipótesis obligatorias de Rankine:\n• Respaldo del muro estrictamente VERTICAL y LISO (sin fricción suelo-muro, δ = 0; si hay fricción δ > 0 o respaldo inclinado se usa la Teoría de Coulomb).\n• Superficie del relleno plana (horizontal en la fórmula básica; si está inclinada un ángulo β ≤ φ' existen expresiones de Rankine con cos β) y suelo homogéneo por estratos.\nCuándo falla el modelo: si existe fricción importante muro-suelo en empuje PASIVO (Rankine subestima K_p, pero Coulomb con δ grande sobrestima peligrosamente K_p porque la superficie de falla real es curva —espiral logarítmica— y no plana!), o si el muro no tiene drenaje y se acumula agua detrás.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Orden de magnitud obligatorio: siempre K_a < K₀ < 1 < K_p (ej. para arena con φ' = 30°: K_a = 1/3 = 0.333, K₀ = 0.50, K_p = 3.00!).\n• REGLA SAGRADA DEL AGUA DETRÁS DE MUROS: los coeficientes K_a, K₀ y K_p se multiplican ÚNICAMENTE por el esfuerzo EFECTIVO σ'_v (usando γ' debajo del NAF); la presión hidrostática del agua u = γ_w·h_w actúa con coeficiente K_agua = 1.0 (NUNCA multipliques u por K_a!) y se SUMA por separado al empuje del suelo! Por eso un muro sin lloraderos/drenes duplica fácilmente el empuje y se vuelca en época de lluvias!\n• En suelos cohesivos con grieta de tensión (z_c), NO restes la zona negativa de tensión a la fuerza activa positiva (se asume que la grieta se abre y no puede jalar al muro; además, si se llena de agua de lluvia ejerce empuje hidrostático adicional!).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica el estado de desplazamiento del muro (reposo K₀, activo K_a o pasivo K_p) y calcula el coeficiente para CADA estrato usando su φ' propio.\n2) Dibuja el diagrama de presiones laterales POR SEPARADO: (a) diagrama de presión efectiva del suelo σ'_h(z) = K·σ'_v(z) ± 2c'√K (usando γ_m arriba del NAF y γ' debajo del NAF), y (b) diagrama triangular de presión del agua u(z) = γ_w·h_w (con K = 1!).\n3) Divide el diagrama de presiones en figuras geométricas simples (rectángulos por sobrecarga q o estratos superiores y triángulos por peso propio de cada estrato y por el agua).\n4) Calcula la fuerza resultante de cada figura (área del rectángulo = base×altura; área del triángulo = ½×base×altura) y ubica su brazo de palanca desde la BASE del muro (rectángulo a h/2, triángulo a h/3).\n5) Suma todas las fuerzas P_total = Σ P_i y halla el punto de aplicación resultante ȳ = Σ(P_i·y_i) / P_total para revisar estabilidad al volteo (FS_volteo ≥ 2.0) y deslizamiento (FS_desl ≥ 1.5).",
        "formulas": [
          {
            "nombre": "Coeficientes de empuje lateral de Rankine y Jaky (relleno horizontal)",
            "expresion": "K_a = tan²(45° − φ'/2) = (1 − sen φ') / (1 + sen φ')   |   K_p = tan²(45° + φ'/2) = 1 / K_a\nK₀ = 1 − sen(φ')  (NC)   |   K₀,OC = (1 − sen φ') · OCR^(sen φ')",
            "variables": "K_a: coeficiente activo; K_p: coeficiente pasivo; K₀: coeficiente en reposo [todos adim.]; φ': ángulo de fricción efectivo [°]; OCR: relación de preconsolidación.",
            "equivalenciaIngles": "K_a, K_p, K₀ son adimensionales."
          },
          {
            "nombre": "Presiones laterales de Rankine, fuerza resultante y empuje hidrostático",
            "expresion": "Activo: σ'_a = K_a · σ'_v − 2 · c' · √K_a   |   Grieta tensión: z_c = (2 · c') / (γ · √K_a)\nPasivo: σ'_p = K_p · σ'_v + 2 · c' · √K_p\nGranular seco (c'=0, sobrecarga q): P_a = ½ · K_a · γ · H² + K_a · q · H   |   Con NAF: P_total = P'_suelo + ½ · γ_w · h_w²",
            "variables": "σ'_a, σ'_p: presiones efectivas laterales [kPa]; σ'_v: esfuerzo efectivo vertical [kPa]; P_a, P_total: empuje lateral por metro lineal de muro [kN/m]; H: altura del muro [m]; q: sobrecarga superficial [kPa]; h_w: altura de agua tras el muro [m].",
            "equivalenciaIngles": "σ en psf; γ en pcf (γ_w = 62.4 pcf); H en ft ⇒ P_a en lb/ft (o kip/ft) por pie lineal de muro."
          }
        ],
        "trampaExamen": "• Multiplicar la presión del agua u = γ_w·h_w por K_a: ¡ERROR FATAL! El agua no tiene fricción interna (φ = 0 ⇒ K_agua = 1.0 siempre), por lo que u se suma íntegramente sin multiplicar por K_a.\n• Usar γ_sat en vez de γ' debajo del NAF al calcular el empuje efectivo del suelo (y además sumar el agua), contando el agua dos veces.\n• Confundir K_a con K_p (recuerda: Activo = Abajo/menor = 45° − φ'/2; Pasivo = Pesado/mayor = 45° + φ'/2).\n• Cuando hay un cambio de estrato (de φ'₁ a φ'₂) a profundidad z₁, olvidar que el diagrama de presión lateral presenta un SALTO DISCONTINUO exactamente en la frontera porque σ'_v es el mismo arriba y abajo pero K cambia bruscamente de K_a1 a K_a2!\n• Olvidar el signo MENOS en −2c'√K_a (activo) y el signo MÁS en +2c'√K_p (pasivo).",
        "aplicacionLab": "El diseño de muros de contención en voladizo, muros de mampostería, muros de sótanos de edificios en Guadalajara y estribos de pasos a desnivel (NTC-Cimentaciones CDMX, AASHTO LRFD, SICT) aplica directamente Rankine/Coulomb más empuje sísmico dinámico (Mononobe-Okabe). En campo, la lección más crítica que surge de esta teoría es la colocación obligatoria de filtros de grava, geotextil y tubos lloraderos (drenes) detrás de todo muro de contención para impedir que suba el NAF y dispare el empuje hidrostático. Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 2, Cap. 2), Braja M. Das (Cap. 13), Lambe & Whitman (Cap. 13)."
      },
      "ejemploResuelto": {
        "titulo": "Empuje activo de Rankine en muro de 4.0 m",
        "enunciado": "Un muro vertical liso de H = 4.0 m retiene arena seca (c' = 0, φ' = 30°, γ = 18 kN/m³). Calcula Ka, P_a y el momento de volteo en la base.",
        "datos": [
          "H = 4.0 m, γ = 18 kN/m³",
          "φ' = 30°, c' = 0"
        ],
        "pasos": [
          "Coeficiente activo: K_a = (1 − sen 30°) / (1 + sen 30°) = 0.5 / 1.5 = 0.3333.",
          "Empuje activo total: P_a = 0.5 × 0.3333 × 18 × 4.0² = 48.0 kN/m.",
          "Brazo de palanca = H/3 = 1.333 m → Momento de volteo M_v = 48.0 × 1.333 = 64.0 kN·m/m."
        ],
        "resultadoFinal": "Ka = 0.333   |   P_a = 48.0 kN/m   |   M_v = 64.0 kN·m/m"
      },
      "ejercicios": [
        {
          "id": "sue-t10-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Empuje activo en muro de contención de 5.0 m",
          "enunciado": "Muro de contención vertical de H = 5.0 m retiene arena granular seca (c' = 0, φ' = 30°, γ = 18.0 kN/m³).",
          "datos": [
            "H = 5.0 m",
            "φ' = 30° → Ka = 1/3",
            "γ = 18.0 kN/m³"
          ],
          "pregunta": "Calcula el empuje activo total P_a por metro de muro en kN/m.",
          "unidad": "kN/m",
          "respuestaCorrecta": 75,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.8,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "P_a = 0.5 · Ka · γ · H²."
            },
            {
              "nivel": 2,
              "titulo": "Ka",
              "texto": "Para φ' = 30°, Ka = 1/3 ≈ 0.3333."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "0.5 × (1/3) × 18 × 25 = 3 × 25."
            }
          ],
          "solucion": [
            "P_a = 0.5 × (1/3) × 18.0 × 5.0² = 75.0 kN/m."
          ]
        },
        {
          "id": "sue-t10-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Empuje en reposo sobre muro de sótano rígido",
          "enunciado": "Un muro rígido de sótano apuntalado de H = 4.0 m retiene arena seca (φ' = 30°, γ = 18.0 kN/m³). Usa K₀ = 1 − sen φ'.",
          "datos": [
            "H = 4.0 m, γ = 18.0 kN/m³",
            "φ' = 30° → K₀ = 0.50"
          ],
          "pregunta": "Calcula el empuje total en reposo P₀ en kN/m.",
          "unidad": "kN/m",
          "respuestaCorrecta": 72,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.8,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Jaky",
              "texto": "K₀ = 1 − sen(30°) = 0.50."
            },
            {
              "nivel": 2,
              "titulo": "Empuje",
              "texto": "P₀ = 0.5 · K₀ · γ · H²."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "0.5 × 0.50 × 18.0 × 16."
            }
          ],
          "solucion": [
            "K₀ = 0.50; P₀ = 0.5 × 0.50 × 18 × 16 = 72.0 kN/m (50% mayor que el activo)."
          ]
        },
        {
          "id": "sue-t10-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Orden de coeficientes y efecto del agua tras el muro",
          "enunciado": "Al comparar los tres estados de empuje lateral de un mismo suelo granular (activo, reposo y pasivo):",
          "datos": [
            "Ka = (1−sen φ)/(1+sen φ)",
            "K₀ = 1 − sen φ",
            "Kp = 1/Ka"
          ],
          "pregunta": "¿Qué desigualdad es siempre verdadera y por qué fallan tantos muros cuando se tapan los drenes?",
          "opciones": [
            {
              "id": "a",
              "texto": "Kp < K₀ < Ka; el agua reduce el empuje."
            },
            {
              "id": "b",
              "texto": "Ka < K₀ < Kp; si se acumula agua, la presión hidrostática (con K = 1) más el suelo sumergido elevan drásticamente el empuje total."
            },
            {
              "id": "c",
              "texto": "Ka = K₀ = Kp = 1."
            },
            {
              "id": "d",
              "texto": "El agua empuja multiplicada por Ka."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ejemplo φ=30°",
              "texto": "Ka = 0.33 < K₀ = 0.50 < Kp = 3.0."
            },
            {
              "nivel": 2,
              "titulo": "Empuje del agua",
              "texto": "El agua no tiene fricción interna: su coeficiente lateral es siempre 1.0."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "Siempre Ka < K₀ < Kp, y el agua sin drenar ejerce empuje hidrostático completo (K = 1). Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t10-q1",
          "pregunta": "Para una arena con φ' = 30°, ¿cuánto vale el coeficiente de empuje PASIVO Kp de Rankine?",
          "opciones": [
            "0.33",
            "0.50",
            "1.00",
            "3.00"
          ],
          "correcta": 3,
          "explicacion": "Kp = (1 + sen 30°)/(1 − sen 30°) = 1.5 / 0.5 = 3.0."
        },
        {
          "id": "sue-t10-q2",
          "pregunta": "¿A qué altura desde la base actúa la resultante del empuje activo de un relleno seco sin sobrecarga?",
          "opciones": [
            "H/2",
            "H/3",
            "2H/3",
            "En la corona."
          ],
          "correcta": 1,
          "explicacion": "Es el centroide del diagrama triangular de presiones."
        },
        {
          "id": "sue-t10-q3",
          "pregunta": "En un muro de sótano rígido impedido de girar por las losas de entrepiso, debe diseñarse con:",
          "opciones": [
            "Empuje activo Ka.",
            "Empuje en reposo K₀.",
            "Empuje pasivo Kp.",
            "Sin empuje."
          ],
          "correcta": 1,
          "explicacion": "Sin deformación lateral no se moviliza el estado activo; actúa el estado en reposo."
        }
      ]
    },
    {
      "id": "sue-t11",
      "numero": 11,
      "titulo": "Capacidad de carga superficial (Terzaghi)",
      "resumen": "Superficies de falla de Terzaghi, factores Nc, Nq y Nγ, factores de forma y capacidad admisible.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Zonas de falla por capacidad de carga bajo zapata según Terzaghi\"><line x1=\"25\" y1=\"42\" x2=\"355\" y2=\"42\" stroke=\"#94a3b8\" stroke-width=\"1.8\"/><rect x=\"148\" y=\"64\" width=\"84\" height=\"14\" fill=\"#f59e0b\"/><rect x=\"180\" y=\"22\" width=\"20\" height=\"42\" fill=\"#cbd5e1\"/><polygon points=\"148,78 232,78 190,114\" fill=\"rgba(245,158,11,0.25)\" stroke=\"#f59e0b\" stroke-width=\"1.6\"/><path d=\"M190 114 Q130 132 76 42\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><path d=\"M190 114 Q250 132 304 42\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"34\" y=\"64\" fill=\"#cbd5e1\" font-size=\"10.5\" font-family=\"monospace\">D_f</text><text x=\"176\" y=\"96\" fill=\"#fde68a\" font-size=\"10\" font-family=\"monospace\">Cuña</text><text x=\"58\" y=\"148\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">q_u = c'·Nc + q·Nq + ½·γ·B·Nγ   |   q_adm = q_u / FS</text></svg>",
      "pieDiagrama": "Mecanismo de falla general de Terzaghi: cuña activa bajo zapata, espiral logarítmica y cuñas pasivas.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nToda cimentación superficial (zapata corrida, zapata aislada cuadrada o circular) debe cumplir simultáneamente dos requisitos: no provocar asentamientos excesivos y NO hacer fallar al suelo por corte (hundimiento brusco con levantamiento lateral del terreno). La CAPACIDAD DE CARGA ÚLTIMA q_u es la presión máxima que soporta el suelo en el desplante de la zapata antes de desarrollar una superficie continua de falla por corte; dividiéndola entre un Factor de Seguridad (típico FS = 3.0) se obtiene la capacidad de carga admisible q_adm para dimensionar el área de la zapata.\n• q_u: capacidad de carga última bruta en el nivel de desplante [kPa = kN/m²].\n• q_u,neto = q_u − q: capacidad de carga última neta (por encima de la presión de sobrecarga q que ya existía a nivel de desplante) [kPa].\n• q_adm = q_u / FS (o q_adm,neto = (q_u − q)/FS): capacidad de carga admisible de diseño [kPa].\n• B: ancho MENOR de la zapata (o diámetro en zapata circular) [m].\n• D_f: profundidad de desplante medida desde la superficie del terreno adyacente hasta el fondo de la zapata [m].\n• q = γ_sobrecarga · D_f: esfuerzo vertical efectivo de sobrecarga al nivel de desplante (peso del suelo situado encima del desplante, que confina el terreno e impide que se levante lateralmente) [kPa].\n• c': cohesión efectiva del suelo debajo del desplante [kPa] (en arcillas a corto plazo UU se usa s_u = c_u y φ_u = 0).\n• N_c, N_q, N_γ: factores adimensionales de capacidad de carga de Terzaghi, funciones EXCLUSIVAS del ángulo de fricción φ' (ej. para φ' = 0°: N_c = 5.7, N_q = 1.0, N_γ = 0; para φ' = 30°: N_c = 37.16, N_q = 22.46, N_γ = 19.13 en tablas originales de Terzaghi).\n• γ: peso específico efectivo del suelo DEBAJO de la base de la zapata (en la cuña de falla de profundidad ≈ B) [kN/m³].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nKarl Terzaghi (1943), extendiendo el análisis de plasticidad de Prandtl para punzonamiento en metales, dividió la masa de suelo bajo una zapata corrida rugosa en tres zonas: Zona I (cuña triangular rígida debajo de la zapata que desciende con ella), Zona II (zonas de corte radial con frontera en espiral logarítmica) y Zona III (zonas pasivas de Rankine que son empujadas hacia afuera y arriba). Aplicando equilibrio límite a la cuña rígida, superpuso tres aportaciones resistentes:\n(1) Cohesión del suelo (c'·N_c), (2) Sobrecarga lateral confinante (q·N_q) y (3) Peso propio del suelo dentro de la cuña de falla (0.5·γ·B·N_γ).\nLuego aplicó factores empíricos de forma para zapatas cuadradas (1.3·c'·N_c + q·N_q + 0.4·γ·B·N_γ) y circulares (1.3·c'·N_c + q·N_q + 0.3·γ·B·N_γ). Posteriormente Meyerhof, Hansen y Vesic generalizaron la fórmula con factores de forma (s), profundidad (d) e inclinación de carga (i).\nHipótesis obligatorias de Terzaghi:\n• Cimentación SUPERFICIAL (D_f ≤ B), base horizontal y carga estrictamente VERTICAL y CENTRADA (sin momento ni excentricidad; si hay excentricidad e, usar ancho efectivo B' = B − 2e de Meyerhof).\n• Modo de FALLA GENERAL POR CORTE (suelos densos o arcillas firmes). En arenas sueltas o arcillas blandas ocurre FALLA LOCAL POR CORTE, donde Terzaghi exige reducir los parámetros de resistencia a c*_loc = (2/3)·c' y tan(φ*_loc) = (2/3)·tan(φ') antes de entrar a las tablas!\n• Se desprecia la resistencia al corte del suelo por encima del desplante D_f (se trata solo como sobrecarga q).\nCuándo falla el modelo: en cimentaciones profundas/pilas (D_f >> B), en suelos estratificados con capa blanda subyacente (riesgo de punzonamiento) o bajo cargas muy inclinadas/excéntricas sin corrección de Meyerhof/Vesic.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Corrección OBLIGATORIA por Nivel de Aguas Freáticas (NAF) a profundidad d bajo el terreno o d_w bajo el desplante:\n  - Caso 1 (NAF arriba o en el desplante, z_NAF ≤ D_f): usa γ' en el tercer término (0.5·γ'·B·N_γ) Y calcula la sobrecarga efectiva q = γ_m·z_NAF + γ'·(D_f − z_NAF).\n  - Caso 2 (NAF entre el desplante y profundidad B debajo de la zapata, 0 < d_w < B): q no cambia, pero el peso específico del tercer término se interpola linealmente como γ_prom = γ' + (d_w / B)·(γ_m − γ').\n  - Caso 3 (NAF muy profundo, d_w ≥ B debajo del desplante): el agua NO afecta la zona de falla; se usa γ_m normal en ambos términos!\n• Cuando el NAF sube hasta la superficie en una arena limpia (c' = 0), tanto q como γ pasan a γ' ≈ γ/2, reduciendo la capacidad de carga casi a la MITAD!\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica el tipo de zapata (corrida, cuadrada o circular) y el modo de falla (general vs. local en suelos sueltos/blandos) para elegir la ecuación y los coeficientes de forma (1.0/0.5 corrida, 1.3/0.4 cuadrada, 1.3/0.3 circular).\n2) Verifica la posición exacta del NAF respecto a D_f y respecto a D_f + B (Casos 1, 2 o 3) para determinar correctamente q efectiva y γ efectiva del tercer término.\n3) Obtén N_c, N_q y N_γ de las tablas de Terzaghi para φ' (o usa φ_u = 0 ⇒ N_c = 5.7, N_q = 1.0, N_γ = 0 en arcilla saturada UU).\n4) Calcula q_u sumando los tres términos, aplica el Factor de Seguridad (q_adm = q_u / FS o q_adm,neto = (q_u − q)/FS según pida el problema) y obtén la carga total admisible Q_adm = q_adm · A_zapata.\n5) Si te dan la carga Q_serv y te piden hallar el ancho B de la zapata, recuerda que B aparece tanto en el área A = B² como en el tercer término 0.4·γ·B·N_γ, por lo que deberás resolver una ecuación cúbica/cuadrática o iterar B hasta que q_act = Q_serv/B² ≤ q_adm(B).",
        "formulas": [
          {
            "nombre": "Ecuaciones de capacidad de carga superficial de Terzaghi (falla general)",
            "expresion": "Corrida (L >> B):  q_u = c' · N_c + q · N_q + 0.5 · γ · B · N_γ\nCuadrada (B × B):  q_u = 1.3 · c' · N_c + q · N_q + 0.4 · γ · B · N_γ\nCircular (diám. B): q_u = 1.3 · c' · N_c + q · N_q + 0.3 · γ · B · N_γ",
            "variables": "q_u: capacidad de carga última bruta [kPa]; c': cohesión [kPa]; q = γ_ef·D_f: sobrecarga efectiva al nivel de desplante [kPa]; γ: peso específico efectivo debajo de la zapata (corregido por NAF) [kN/m³]; B: ancho o diámetro [m]; N_c, N_q, N_γ: factores de Terzaghi [adim., función de φ'].",
            "equivalenciaIngles": "q_u, c', q en psf o ksf (o tsf); γ en pcf; B y D_f en ft; N_c, N_q, N_γ son adimensionales."
          },
          {
            "nombre": "Corrección por NAF, falla local y capacidad admisible con Factor de Seguridad",
            "expresion": "NAF a d_w bajo desplante (0 < d_w < B):  γ_ef = γ' + (d_w / B) · (γ_m − γ')\nFalla local: c*_loc = (2/3)·c'   |   φ*_loc = arctan[ (2/3) · tan(φ') ]\nDiseño: q_adm = q_u / FS   |   q_adm,neto = (q_u − q) / FS   |   Q_adm = q_adm · A_zapata",
            "variables": "d_w: profundidad del NAF medida desde el desplante [m]; γ_ef: peso específico para el término N_γ [kN/m³]; FS: factor de seguridad (típico 3.0 en cimentaciones superficiales); Q_adm: carga vertical bruta admisible [kN].",
            "equivalenciaIngles": "Mismas fórmulas en psf, pcf, ft y lb (o kip)."
          }
        ],
        "trampaExamen": "• Olvidar corregir γ por el Nivel Freático (usar γ_sat en vez de γ' cuando el NAF está en el desplante o arriba), sobrestimando la capacidad de carga casi al DOBLE en arenas!\n• Usar factores de forma de zapata corrida (1.0 y 0.5) cuando la zapata es CUADRADA (1.3 y 0.4) o CIRCULAR (1.3 y 0.3).\n• Confundir la profundidad de desplante D_f con el ancho B de la zapata al sustituir en q = γ·D_f y en 0.5·γ·B·N_γ.\n• Mezclar las tablas de factores N_c, N_q, N_γ de Terzaghi con las de Meyerhof o Vesic (son ligeramente distintas; usa siempre la tabla especificada en clase/enunciado; ej. para φ = 0°, Terzaghi usa N_c = 5.7 mientras Meyerhof/Skempton usa 5.14!).\n• Olvidar dividir q_u entre el Factor de Seguridad FS (típico FS = 3) antes de reportar la carga de trabajo admisible.",
        "aplicacionLab": "La capacidad de carga superficial integra todos los parámetros medidos en el Laboratorio de Mecánica de Suelos del CUCEI (pesos específicos γ_m/γ_sat, clasificación SUCS, c' y φ' de triaxial o corte directo, y correlaciones con el número de golpes N del ensayo SPT en campo, ASTM D1586). En México rige el diseño geotécnico de zapatas de edificaciones y puentes bajo las NTC-Cimentaciones CDMX (enfoque de factores de resistencia F_R = 0.35–0.70) y reglamentos locales de Guadalajara/Zapopan, revisando siempre tanto estado límite de falla (Terzaghi/Vesic) como estado límite de servicio (asentamientos). Bibliografía: Juárez Badillo & Rico Rodríguez (Tomo 2, Cap. 3), Braja M. Das (Cap. 16), Lambe & Whitman (Cap. 14)."
      },
      "ejemploResuelto": {
        "titulo": "Capacidad última y admisible de zapata corrida",
        "enunciado": "Zapata corrida B = 1.50 m, D_f = 1.0 m en suelo c' = 15 kPa, φ' = 25°, γ = 18 kN/m³ (Nc = 25.13, Nq = 12.72, Nγ = 8.34). Halla q_u y q_adm (FS = 3).",
        "datos": [
          "B = 1.50 m, D_f = 1.0 m → q = 18.0 kPa",
          "c' = 15 kPa, γ = 18 kN/m³",
          "Nc = 25.13, Nq = 12.72, Nγ = 8.34"
        ],
        "pasos": [
          "Término cohesivo: 15 × 25.13 = 376.95 kPa.",
          "Término de sobrecarga: 18.0 × 12.72 = 228.96 kPa.",
          "Término de ancho/peso: 0.5 × 18 × 1.50 × 8.34 = 112.59 kPa.",
          "Suma q_u = 718.50 kPa → Capacidad admisible q_adm = 718.50 / 3 = 239.5 kPa."
        ],
        "resultadoFinal": "q_u = 718.5 kPa   |   q_adm = 239.5 kPa"
      },
      "ejercicios": [
        {
          "id": "sue-t11-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Capacidad de carga última de zapata corrida",
          "enunciado": "Zapata corrida de B = 2.0 m y desplante D_f = 1.20 m sobre arena limosa (γ = 18.0 kN/m³, c' = 10 kPa; Nc = 30.14, Nq = 18.40, Nγ = 15.67).",
          "datos": [
            "B = 2.0 m, D_f = 1.20 m",
            "γ = 18.0 kN/m³, c' = 10 kPa",
            "Nc = 30.14, Nq = 18.40, Nγ = 15.67"
          ],
          "pregunta": "Calcula la capacidad de carga última q_u de Terzaghi en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 980.9,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Sobrecarga q",
              "texto": "q = γ·D_f = 18.0 × 1.20 = 21.6 kPa."
            },
            {
              "nivel": 2,
              "titulo": "Tres términos",
              "texto": "10(30.14) + 21.6(18.40) + 0.5(18)(2)(15.67)."
            },
            {
              "nivel": 3,
              "titulo": "Suma",
              "texto": "301.4 + 397.44 + 282.06."
            }
          ],
          "solucion": [
            "q_u = 301.4 + 397.44 + 282.06 = 980.90 kPa."
          ]
        },
        {
          "id": "sue-t11-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Zapata cuadrada en arcilla saturada (φu = 0)",
          "enunciado": "Zapata cuadrada (B = 2.0 m, D_f = 1.0 m) sobre arcilla saturada en corto plazo (φ_u = 0 → Nc = 5.7, Nq = 1.0, Nγ = 0; c_u = 45 kPa, γ = 18.0 kN/m³). Usa FS = 3.0.",
          "datos": [
            "Cuadrada: q_u = 1.3·c_u·Nc + γ·D_f·Nq",
            "c_u = 45 kPa, γ = 18.0 kN/m³, D_f = 1.0 m",
            "Nc = 5.7, Nq = 1.0, FS = 3.0"
          ],
          "pregunta": "Calcula la capacidad de carga admisible q_adm = q_u / FS en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 117.15,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Término cohesivo",
              "texto": "1.3 × 45 × 5.7 = 333.45 kPa."
            },
            {
              "nivel": 2,
              "titulo": "q_u total",
              "texto": "333.45 + 18.0(1.0)(1.0) = 351.45 kPa."
            },
            {
              "nivel": 3,
              "titulo": "Admisible",
              "texto": "Divide 351.45 entre FS = 3.0."
            }
          ],
          "solucion": [
            "q_u = 333.45 + 18.0 = 351.45 kPa → q_adm = 351.45 / 3 = 117.15 kPa."
          ]
        },
        {
          "id": "sue-t11-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Efecto del nivel freático en la capacidad de carga",
          "enunciado": "Una zapata sobre arena limpia (c' = 0) fue calculada en condición seca, pero posteriormente el nivel freático sube hasta el desplante de la zapata.",
          "datos": [
            "Arena limpia: q_u = q·Nq + 0.5·γ·B·Nγ",
            "γ' = γ_sat − γ_w ≈ 0.5·γ"
          ],
          "pregunta": "¿Qué le sucede a la capacidad de carga bajo la zapata cuando sube el agua?",
          "opciones": [
            {
              "id": "a",
              "texto": "Aumenta porque el agua lubrica los granos."
            },
            {
              "id": "b",
              "texto": "Disminuye significativamente (hasta ~50% en arenas si el NAF llega a superficie) porque debe sustituirse γ por γ' sumergido."
            },
            {
              "id": "c",
              "texto": "No cambia."
            },
            {
              "id": "d",
              "texto": "Se vuelve infinita."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Peso sumergido",
              "texto": "Debajo del NAF rige γ' = γ_sat − γ_w ≈ mitad de γ."
            },
            {
              "nivel": 2,
              "titulo": "Impacto en arenas",
              "texto": "En arenas los términos q·Nq y 0.5·γ·B·Nγ son el 100% de la capacidad."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "El agua reduce drásticamente q_u."
            }
          ],
          "solucion": [
            "El empuje del agua reduce γ a γ', pudiendo cortar a la mitad la capacidad de carga en arenas. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "sue-t11-q1",
          "pregunta": "Los factores Nc, Nq y Nγ de Terzaghi dependen exclusivamente de:",
          "opciones": [
            "El ancho B.",
            "El ángulo de fricción interna φ'.",
            "El desplante D_f.",
            "El factor de seguridad."
          ],
          "correcta": 1,
          "explicacion": "Son funciones trigonométricas exclusivas de φ'."
        },
        {
          "id": "sue-t11-q2",
          "pregunta": "¿Qué tipo de falla ocurre en suelos muy sueltos o arcillas muy blandas donde la zapata se hunde casi verticalmente sin levantar el suelo lateral?",
          "opciones": [
            "Falla general por corte.",
            "Falla por punzonamiento.",
            "Falla por pandeo.",
            "Falla por torsión."
          ],
          "correcta": 1,
          "explicacion": "En suelos muy compresibles la falla se localiza por punzonamiento sin abultamiento en superficie."
        },
        {
          "id": "sue-t11-q3",
          "pregunta": "¿Cuál es el factor de seguridad mínimo habitual contra falla por capacidad de carga en cimentaciones superficiales?",
          "opciones": [
            "FS = 1.0",
            "FS = 1.2",
            "FS = 3.0",
            "FS = 0.5"
          ],
          "correcta": 2,
          "explicacion": "Debido a la variabilidad natural del suelo se usa normalmente FS ≥ 3.0."
        }
      ]
    }
  ]
});
