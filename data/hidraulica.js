/* CivilCUCEI Study — Hidráulica I (Libro Virtual: 11 capítulos — Teoría CUCEI ampliada) */
window.CURSOS = window.CURSOS || [];

window.CURSOS.push({
  "id": "hidraulica",
  "codigo": "IC-204",
  "nombre": "Hidráulica I",
  "nombreCorto": "Hidráulica I",
  "semestre": "4.º – 5.º Semestre · CUCEI",
  "color": "#0ea5e9",
  "icono": "water",
  "descripcion": "Libro virtual completo: hidrostática, continuidad, Bernoulli y energía, pérdidas en tuberías, canales abiertos, orificios y vertedores, aforos, redes serie/paralelo, golpe de ariete, bombeo y curvas de remanso.",
  "bibliografia": [
    "Sotelo Ávila, G. — Hidráulica General, Vol. 1: Fundamentos (Limusa).",
    "Chow, Ven Te — Hidráulica de Canales Abiertos (McGraw-Hill).",
    "Streeter, V. L., Wylie, E. B. & Bedford, K. W. — Mecánica de Fluidos (McGraw-Hill)."
  ],
  "temas": [
    {
      "id": "hid-t1",
      "numero": 1,
      "titulo": "Propiedades de los fluidos e hidrostática",
      "resumen": "Peso específico, presión hidrostática, manometría diferencial y empuje sobre superficies planas y curvas.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Compuerta sumergida y prisma de presiones hidrostáticas\"><rect x=\"35\" y=\"28\" width=\"165\" height=\"114\" fill=\"rgba(14,165,233,0.16)\"/><line x1=\"35\" y1=\"28\" x2=\"200\" y2=\"28\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><polygon points=\"56,28 50,20 62,20\" fill=\"#38bdf8\"/><rect x=\"200\" y=\"20\" width=\"10\" height=\"122\" fill=\"#475569\"/><rect x=\"200\" y=\"64\" width=\"10\" height=\"66\" fill=\"#f59e0b\"/><polygon points=\"200,64 164,64 128,130 200,130\" fill=\"rgba(56,189,248,0.28)\" stroke=\"#38bdf8\" stroke-width=\"1.6\"/><line x1=\"120\" y1=\"104\" x2=\"193\" y2=\"104\" stroke=\"#f59e0b\" stroke-width=\"3\"/><polygon points=\"199,104 188,98 188,110\" fill=\"#f59e0b\"/><text x=\"90\" y=\"108\" fill=\"#fbbf24\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">F_R</text><circle cx=\"205\" cy=\"97\" r=\"3\" fill=\"#10b981\"/><text x=\"220\" y=\"96\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">h_cg (centroide)</text><text x=\"220\" y=\"114\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">y_p (debajo de h_cg)</text><text x=\"220\" y=\"52\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">F_R = γ · h_cg · A</text></svg>",
      "pieDiagrama": "Distribución trapecial de presión hidrostática sobre compuerta vertical sumergida.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nUn fluido (líquido o gas) es toda sustancia que se deforma continuamente bajo la acción de un esfuerzo cortante por pequeño que sea. En HIDROSTÁTICA el fluido está en reposo (v = 0), por lo que los esfuerzos cortantes desaparecen (τ = 0) y el único esfuerzo presente es la presión normal isotrópica P (igual en todas direcciones en un punto, Ley de Pascal). Cuando un líquido descansa contra el paramento de una presa, una compuerta o una cisterna, la presión crece linealmente con la profundidad h y genera un empuje resultante F_R cuya línea de acción pasa SIEMPRE por debajo del centroide (centro de presiones).\n• ρ (rho): densidad o masa por unidad de volumen [kg/m³]; agua dulce estándar a 4 °C: ρ = 1000 kg/m³ (a 20 °C ≈ 998 kg/m³).\n• γ = ρ·g: peso específico del fluido [N/m³ o kN/m³]; agua estándar γ = 9810 N/m³ = 9.81 kN/m³.\n• S (o SG): densidad relativa o gravedad específica = ρ_fluido / ρ_agua = γ_fluido / γ_agua (adimensional; mercurio S = 13.6, aceite ≈ 0.85, agua de mar ≈ 1.025).\n• μ y ν = μ/ρ: viscosidad dinámica [Pa·s = N·s/m²] y viscosidad cinemática [m²/s; agua a 20 °C: ν ≈ 1.004×10⁻⁶ m²/s].\n• P: presión hidrostática [Pa = N/m² o kPa]; puede expresarse como presión manométrica (relativa a la atmosférica local P_atm) o absoluta (P_abs = P_man + P_atm).\n• h: profundidad vertical medida desde la superficie libre del líquido hasta el punto considerado [m].\n• h_cg, y_cg: profundidad vertical y distancia inclinada a lo largo del plano de la compuerta desde la superficie libre hasta el centroide (CG) del área sumergida A [m].\n• y_p: distancia inclinada hasta el centro de presiones (CP), punto de aplicación de la fuerza resultante F_R [m].\n• I_xc: momento de inercia del área sumergida A respecto a su propio eje horizontal centroidal [m⁴].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEquilibrio de un prisma fluido diferencial en reposo: ΣF_z = 0 ⇒ dP/dz = −ρ·g (con z positiva hacia arriba). Para un fluido incompresible (ρ = cte) integrando desde la superficie libre (h = 0, P = P_0) hasta profundidad h resulta la ley fundamental de la hidrostática: P = P_0 + γ·h.\nFuerza sobre superficies planas sumergidas inclinadas un ángulo θ: en un diferencial de área dA a distancia inclinada y, la profundidad es h = y·senθ y dF = γ·y·senθ·dA. Integrando sobre A: F_R = γ·senθ·∫ y dA = γ·(y_cg·senθ)·A = γ·h_cg·A. Tomando momentos respecto al eje de intersección con la superficie libre: y_p·F_R = ∫ y·dF = γ·senθ·∫ y² dA = γ·senθ·(I_xc + y_cg²·A) ⇒ y_p = y_cg + I_xc / (y_cg·A).\nEn superficies CURVAS sumergidas: la componente horizontal F_H es igual a la fuerza hidrostática sobre la proyección vertical plana de la superficie curva, y la componente vertical F_V es igual al peso del volumen de líquido real o imaginario situado verticalmente encima de la superficie curva hasta la superficie libre.\nHipótesis obligatorias:\n• Fluido continuo en reposo absoluto (sin aceleración ni viscosidad actuante) y densidad constante (líquido incompresible).\n• Campo gravitatorio uniforme g = 9.81 m/s².\nCuándo falla el modelo: en gases a grandes cambios de elevación (ρ depende de P y T), en tanques con aceleración lineal/rotacional (la superficie libre se inclina) o cuando el flujo está en movimiento rápido (debe usarse Bernoulli y cantidad de movimiento).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Regla práctica de manometría: al descender una distancia vertical Δh dentro de un fluido continuo en reposo, la presión SUMA (+γ·Δh); al ascender, RESTA (−γ·Δh). Nunca saltes a través de una interfaz entre dos fluidos distintos sin detenerte en la frontera horizontal de igual presión!\n• Presión manométrica vs. absoluta: P_man = 0 en una superficie abierta a la atmósfera; P_man puede ser negativa (vacío), pero P_abs NUNCA puede ser menor que cero (y en líquidos no baja de la presión de vapor P_v sin cavitar).\n• El centro de presiones y_p SIEMPRE está más profundo que el centroide (y_p > y_cg), acercándose a y_cg conforme aumenta la profundidad de inmersión; para compuertas verticales rectangulares que inician en la superficie libre (h_0 = 0), F_R = ½·γ·b·H² y actúa exactamente a H/3 desde el fondo (2H/3 desde la superficie).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica si las presiones pedidas son manométricas (lo estándar en compuertas abiertas al aire por el otro lado, pues P_atm se cancela) o absolutas (necesarias en tanques presurizados o cavitación).\n2) En manómetros en U, traza un recorrido continuo desde el punto A hasta el punto B sumando +γ_i·Δh al bajar y restando −γ_i·Δh al subir en cada fluido homogéneo.\n3) En compuertas planas, prolonga el plano de la compuerta hasta cortar la superficie libre (ese es el origen y = 0), determina h_cg = y_cg·senθ y calcula I_xc = b·L³/12 (si es rectangular de ancho b y largo inclinado L).\n4) Calcula primero F_R = γ·h_cg·A y luego y_p = y_cg + I_xc/(y_cg·A) antes de tomar momentos respecto a la bisagra o tope.\n5) Verifica unidades: γ en kN/m³, h en m y A en m² dan directamente F_R en kN y P en kPa.",
        "formulas": [
          {
            "nombre": "Ecuación fundamental de la hidrostática, presión absoluta y manometría",
            "expresion": "P = P₀ + γ · h = P₀ + ρ · g · h   |   P_abs = P_man + P_atm   |   γ = S · γ_agua   |   P_B = P_A + Σ(γ_i · Δh_baja) − Σ(γ_j · Δh_sube)",
            "variables": "P: presión [Pa o kPa]; γ: peso específico [N/m³ o kN/m³; agua = 9.81 kN/m³]; ρ: densidad [kg/m³]; g = 9.81 m/s²; S: densidad relativa [adim.]; h: profundidad vertical [m]; P_atm: presión atmosférica (nivel del mar = 101.325 kPa; Guadalajara a 1560 msnm ≈ 84.4 kPa).",
            "equivalenciaIngles": "γ_agua = 62.4 lb/ft³ (pcf); ρ_agua = 1.94 slug/ft³; g = 32.174 ft/s²; P en psf (lb/ft²) o psi (1 psi = 144 psf = 6.8948 kPa); P_atm nivel del mar = 14.7 psi."
          },
          {
            "nombre": "Empuje hidrostático y centro de presiones (superficie plana y curva)",
            "expresion": "F_R = γ · h_cg · A   |   y_p = y_cg + I_xc / (y_cg · A)   |   h_cg = y_cg · sen(θ)\nSuperficie curva: F_H = γ · h_cg,proy · A_proy   |   F_V = γ · ∀_fluido   |   F_R = √(F_H² + F_V²)",
            "variables": "F_R: fuerza resultante normal a la superficie plana [kN]; h_cg: profundidad vertical del centroide [m]; y_cg, y_p: distancias sobre el plano inclinado desde la superficie libre al centroide y al centro de presiones [m]; A: área mojada [m²]; I_xc: momento de inercia centroidal [m⁴]; ∀_fluido: volumen de agua encima de la superficie curva [m³].",
            "equivalenciaIngles": "γ en lb/ft³, h_cg y y_cg en ft, A en ft², I_xc en ft⁴ ⇒ F_R en lb (÷ 1000 para kip) y y_p en ft."
          }
        ],
        "trampaExamen": "• Aplicar F_R en el centroide (y_cg) en lugar del centro de presiones (y_p) al calcular el momento sobre una bisagra: subestima el torque necesario para mantener cerrada la compuerta.\n• Confundir h_cg (profundidad VERTICAL) con y_cg (distancia INCLINADA a lo largo de la compuerta): en la fórmula de y_p = y_cg + I_xc/(y_cg·A) se usa y_cg, NO h_cg (solo coinciden si θ = 90°).\n• Usar la distancia inclinada en manometría: la presión hidrostática depende ÚNICAMENTE de la altura vertical Δh, jamás de la longitud inclinada ni del diámetro del tubo.\n• Olvidar restar P_atm o mezclar presión manométrica con absoluta al calcular fuerzas en tanques cerrados con aire presurizado arriba del agua.\n• En compuertas con agua a ambos lados, olvidar que los empujes se restan vectorialmente y cada uno tiene su propio centro de presiones.",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI se realizan prácticas con el aparato de presión hidrostática sobre superficies planas (cuadrante sumergido con contrapesos para verificar experimentalmente F_R y y_p), bancos de manómetros diferenciales agua-mercurio y medición de densidad/viscosidad. En obra civil rige el diseño estructural de presas de gravedad, cisternas, tanques elevados de agua potable, muros de contención con nivel freático y compuertas de presas (CONAGUA / CFE). Bibliografía: Sotelo Ávila (Vol. 1, Caps. 1–2), Streeter & Wylie (Caps. 1–2), Mott (Caps. 1–4)."
      },
      "ejemploResuelto": {
        "titulo": "Compuerta vertical al ras de la superficie libre",
        "enunciado": "Una compuerta rectangular vertical de 1.50 m de ancho y 2.00 m de alto tiene su borde superior exactamente al ras del agua. Calcula F_R y la profundidad del centro de presiones y_p.",
        "datos": [
          "b = 1.50 m, h = 2.00 m",
          "Borde superior en superficie: s = 0 m",
          "γ = 9.81 kN/m³"
        ],
        "pasos": [
          "Área mojada: A = 1.50 × 2.00 = 3.00 m².",
          "Profundidad del centroide: h_cg = 0 + 2.00/2 = 1.00 m.",
          "Empuje resultante: F_R = 9.81 × 1.00 × 3.00 = 29.43 kN.",
          "Como el prisma de presiones es triangular, y_p = (2/3)h = 1.33 m debajo de la superficie."
        ],
        "resultadoFinal": "F_R = 29.43 kN   |   y_p = 1.33 m"
      },
      "ejercicios": [
        {
          "id": "hid-t1-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Empuje hidrostático en compuerta sumergida",
          "enunciado": "Una compuerta rectangular vertical de b = 2.0 m y h = 3.0 m tiene su borde superior a 1.50 m debajo de la superficie libre del agua.",
          "datos": [
            "b = 2.0 m, h = 3.0 m",
            "s = 1.50 m",
            "γ = 9.81 kN/m³"
          ],
          "pregunta": "Calcula la magnitud del empuje hidrostático F_R en kN.",
          "unidad": "kN",
          "respuestaCorrecta": 176.58,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "F_R = γ · h_cg · A."
            },
            {
              "nivel": 2,
              "titulo": "Centroide",
              "texto": "h_cg = 1.50 + 3.0/2 = 3.00 m."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "9.81 × 3.00 × (2.0 × 3.0)."
            }
          ],
          "solucion": [
            "A = 6.0 m², h_cg = 3.00 m.",
            "F_R = 9.81 × 3.00 × 6.0 = 176.58 kN."
          ]
        },
        {
          "id": "hid-t1-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Manómetro en U con mercurio",
          "enunciado": "Un manómetro en U con mercurio (S = 13.6) mide agua en una tubería: la interfaz agua-Hg está 0.40 m debajo del centro de la tubería y el mercurio sube 0.25 m en la rama abierta.",
          "datos": [
            "γ_w = 9.81 kN/m³, S_Hg = 13.6",
            "h₁ = 0.40 m (agua bajando)",
            "h₂ = 0.25 m (Hg subiendo)"
          ],
          "pregunta": "Calcula la presión manométrica P_A en la tubería en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 29.43,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Recorrido",
              "texto": "P_A + γ_w(0.40) − 13.6·γ_w(0.25) = 0."
            },
            {
              "nivel": 2,
              "titulo": "Despeje",
              "texto": "P_A = 9.81 × (13.6×0.25 − 0.40)."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "9.81 × (3.40 − 0.40) = 9.81 × 3.0."
            }
          ],
          "solucion": [
            "P_A = 9.81 × (3.40 − 0.40) = 29.43 kPa."
          ]
        },
        {
          "id": "hid-t1-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Centro de presiones a gran profundidad",
          "enunciado": "Una compuerta vertical completamente sumergida se profundiza más al subir el nivel del embalse.",
          "datos": [
            "e = y_p − y_cg = I_xc / (y_cg · A)"
          ],
          "pregunta": "¿Qué ocurre con F_R y con la excentricidad e = y_p − y_cg?",
          "opciones": [
            {
              "id": "a",
              "texto": "F_R aumenta y el centro de presiones se acerca al centroide (sin subir arriba de él)."
            },
            {
              "id": "b",
              "texto": "F_R aumenta y el centro de presiones se aleja hacia abajo."
            },
            {
              "id": "c",
              "texto": "F_R permanece constante."
            },
            {
              "id": "d",
              "texto": "El centro de presiones sube arriba del centroide."
            }
          ],
          "respuestaCorrecta": "a",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Analiza e",
              "texto": "y_cg está en el denominador de e = I_xc / (y_cg·A)."
            },
            {
              "nivel": 2,
              "titulo": "Tendencia",
              "texto": "A mayor profundidad, e disminuye pero sigue siendo positiva."
            },
            {
              "nivel": 3,
              "titulo": "Empuje",
              "texto": "F_R crece linealmente con h_cg."
            }
          ],
          "solucion": [
            "F_R crece y la excentricidad e = I_xc/(y_cg·A) tiende a cero desde abajo. Opción correcta: (a)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t1-q1",
          "pregunta": "La presión hidrostática en el fondo de un recipiente abierto depende solo de:",
          "opciones": [
            "El volumen total.",
            "La forma de las paredes.",
            "Profundidad vertical h y peso específico γ.",
            "El área del fondo."
          ],
          "correcta": 2,
          "explicacion": "P = γ·h (paradoja hidrostática)."
        },
        {
          "id": "hid-t1-q2",
          "pregunta": "Compuerta vertical de altura H al ras del agua tiene su centro de presiones a:",
          "opciones": [
            "H/2",
            "H/3",
            "2H/3",
            "3H/4"
          ],
          "correcta": 2,
          "explicacion": "Centroide del triángulo de presiones desde arriba: 2H/3."
        },
        {
          "id": "hid-t1-q3",
          "pregunta": "En una superficie curva sumergida, la fuerza vertical F_V equivale a:",
          "opciones": [
            "Presión inferior por área.",
            "Peso del volumen de fluido sobre la curva hasta la superficie libre.",
            "Siempre cero.",
            "El doble de F_H."
          ],
          "correcta": 1,
          "explicacion": "Equilibrio del bloque de líquido encima de la curva."
        },
        {
          "id": "hid-t1-q4",
          "pregunta": "98.1 kPa equivalen aproximadamente a:",
          "opciones": [
            "1 mca",
            "10 mca",
            "100 mca",
            "0.1 mca"
          ],
          "correcta": 1,
          "explicacion": "98.1 / 9.81 = 10.0 m de columna de agua."
        }
      ]
    },
    {
      "id": "hid-t2",
      "numero": 2,
      "titulo": "Cinemática de fluidos y ecuación de continuidad",
      "resumen": "Gasto volumétrico Q, flujo permanente/uniforme y conservación de masa en reducciones y nodos.",
      "svg": "<svg viewBox=\"0 0 380 150\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Reducción de tubería mostrando ecuación de continuidad\"><path d=\"M25 32 H140 L225 56 H355 V94 H225 L140 118 H25 Z\" fill=\"rgba(14,165,233,0.16)\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><line x1=\"48\" y1=\"75\" x2=\"105\" y2=\"75\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><polygon points=\"111,75 100,69 100,81\" fill=\"#f59e0b\"/><line x1=\"245\" y1=\"75\" x2=\"332\" y2=\"75\" stroke=\"#10b981\" stroke-width=\"3\"/><polygon points=\"340,75 327,68 327,82\" fill=\"#10b981\"/><text x=\"54\" y=\"62\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">D₁, v₁</text><text x=\"260\" y=\"48\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">D₂, v₂ = v₁(D₁/D₂)²</text><text x=\"122\" y=\"138\" fill=\"#bae6fd\" font-size=\"12\" font-family=\"monospace\">Q = A₁·v₁ = A₂·v₂</text></svg>",
      "pieDiagrama": "Al disminuir el diámetro de D₁ a D₂, la velocidad crece con el cuadrado de la relación de diámetros.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa cinemática de fluidos describe el movimiento del agua sin estudiar aún las fuerzas que lo provocan, utilizando dos enfoques: el lagrangiano (seguir una partícula individual) y el euleriano (observar la velocidad en puntos fijos de un volumen de control). Su ley central es la ECUACIÓN DE CONTINUIDAD, que expresa la conservación de la masa: en flujo permanente de un líquido incompresible (agua), todo el volumen de agua que entra por segundo a una tubería, reducción o bifurcación debe salir exactamente al mismo ritmo por las salidas.\n• Q: gasto o caudal volumétrico (volumen de fluido que atraviesa una sección transversal por unidad de tiempo) [m³/s; en ingeniería sanitaria y agrícola también L/s donde 1 m³/s = 1000 L/s].\n• ṁ = ρ·Q: flujo másico [kg/s].\n• A: área transversal de flujo perpendicular al vector velocidad [m²]; en tubería llena circular A = π·D²/4 = π·r².\n• v (o V): velocidad media en la sección transversal = (1/A)·∫ v_local dA [m/s].\n• D: diámetro interior de la tubería [m].\n• Re = (v·D)/ν = (ρ·v·D)/μ: número de Reynolds (adimensional), cociente entre fuerzas inerciales y viscosas que clasifica el régimen de flujo en tuberías: laminar (Re < 2000–2300), transición (2300 ≤ Re ≤ 4000) o turbulento (Re > 4000).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nPartiendo del Teorema del Transporte de Reynolds aplicado a la masa M de un sistema cerrado (dM/dt = 0): ∂/∂t ∫_{VC} ρ d∀ + ∫_{SC} ρ·(v⃗ · n̂) dA = 0.\n(a) Si el flujo es PERMANENTE (estacionario, ∂/∂t = 0), la masa almacenada dentro del volumen de control no cambia: Σ(ρ_i·A_i·v_i)_ent = Σ(ρ_j·A_j·v_j)_sal.\n(b) Si además el fluido es INCOMPRESIBLE (ρ = cte, excelente para agua en tuberías y canales), ρ se cancela y queda ΣQ_ent = ΣQ_sal, o en un conducto sin derivaciones: Q = A₁·v₁ = A₂·v₂.\nEn tuberías circulares llenas, sustituyendo A = πD²/4 se obtiene la relación inversa cuadrática: v₂ = v₁·(D₁/D₂)² (si el diámetro se reduce a la mitad, la velocidad se CUADRUPLICA!).\nHipótesis obligatorias:\n• Flujo permanente (caudal constante en el tiempo; si un tanque se llena o vacía, ∂∀/∂t = Q_ent − Q_sal ≠ 0).\n• Fluido incompresible (ρ constante, válido para líquidos y gases con Mach < 0.3).\n• Flujo unidimensional promedio en las secciones de entrada y salida (velocidad normal a A) sin fugas ni almacenamiento en el tramo.\nCuándo falla el modelo: en flujo no permanente (llenado/vaciado de tanques, propagación de avenidas o golpe de ariete donde hay almacenamiento ∂∀/∂t ≠ 0), o en flujo compresible de gases a alta velocidad (donde debe conservarse ṁ = ρAv, no Q).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• En el balance nodal (nudos de redes de tuberías): gastos que ENTRAN al volumen de control se toman positivos (+) y gastos que SALEN negativos (−), cumpliendo ΣQ_ent = ΣQ_sal (análogo a la ley de corrientes de Kirchhoff).\n• Restricciones prácticas de velocidad en redes de agua potable (CONAGUA / SIAPA): v_min ≈ 0.3–0.6 m/s (para evitar sedimentación) y v_max ≈ 2.5–3.0 m/s (para evitar erosión, ruido y golpe de ariete excesivo).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Dibuja el volumen de control señalando claramente todas las secciones de entrada y salida, indicando si el conducto fluye lleno (tubería a presión) o con superficie libre (canal).\n2) Convierte de inmediato TODOS los diámetros de mm o pulgadas a metros (1 in = 0.0254 m) y los caudales de L/s o m³/h a m³/s (divide L/s entre 1000; divide m³/h entre 3600).\n3) Verifica si el flujo es permanente (ΣQ_ent = ΣQ_sal) o transitorio de llenado/vaciado (d∀/dt = Q_ent − Q_sal).\n4) Usa el atajo de diámetros v₂ = v₁·(D₁/D₂)² cuando solo cambia la sección circular (ahorra calcular π/4 dos veces y evita errores de redondeo).\n5) Calcula Re = v·D/ν si el problema requiere identificar régimen laminar o turbulento.",
        "formulas": [
          {
            "nombre": "Ecuación de continuidad (flujo permanente incompresible y nodos)",
            "expresion": "Q = A · v = A₁ · v₁ = A₂ · v₂   |   v₂ = v₁ · (D₁ / D₂)²   |   Σ Q_ent = Σ Q_sal",
            "variables": "Q: gasto volumétrico [m³/s; 1 m³/s = 1000 L/s]; A: área transversal [m²; círculo A = πD²/4]; v: velocidad media [m/s]; D₁, D₂: diámetros interiores [m]. En transitorio (tanque): A_tanque · (dh/dt) = Q_ent − Q_sal.",
            "equivalenciaIngles": "Q en cfs (ft³/s) o gpm (galones/min; 1 cfs = 448.83 gpm = 28.317 L/s); A en ft²; v en ft/s; D en ft o in (1 ft = 12 in = 0.3048 m)."
          },
          {
            "nombre": "Flujo másico, flujo en peso y Número de Reynolds",
            "expresion": "ṁ = ρ · Q   [kg/s]   |   Ẇ = γ · Q   [N/s]   |   Re = (v · D) / ν = (ρ · v · D) / μ",
            "variables": "ṁ: gasto másico [kg/s]; Ẇ: gasto en peso [N/s]; Re: número de Reynolds [adim.]; ν: viscosidad cinemática [m²/s; agua 20 °C: 1.004×10⁻⁶ m²/s]; μ: viscosidad dinámica [Pa·s]. Régimen en tuberías: Re < 2300 laminar, Re > 4000 turbulento.",
            "equivalenciaIngles": "ṁ en slug/s; Ẇ en lb/s; ν en ft²/s (agua 68 °F ≈ 1.08×10⁻⁵ ft²/s); Re es adimensional."
          }
        ],
        "trampaExamen": "• Usar L/s directamente como si fueran m³/s (error de factor 1000 en la velocidad y el diámetro!).\n• Confundir diámetro nominal comercial con diámetro interior real, o meter el diámetro en mm sin dividir entre 1000 (en A = πD²/4 genera un error de 10⁶).\n• Creer que si el diámetro se duplica la velocidad baja a la mitad: en realidad baja a la CUARTA parte porque A es proporcional a D².\n• Olvidar sumar TODAS las ramas de salida en una bifurcación (Y o T) y aplicar v₁A₁ = v₂A₂ a una sola rama.\n• Usar viscosidad dinámica μ en lugar de cinemática ν en Re = vD/ν (falta multiplicar por ρ).",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI se visualiza el régimen laminar y turbulento en el aparato de Osborne Reynolds (inyección de colorante para medir Re crítico) y se comprueba la ecuación de continuidad en el banco hidráulico midiendo simultáneamente el caudal volumétrico y las velocidades en reducciones Venturi. En proyectos de agua potable y alcantarillado (CONAGUA MAPAS / SIAPA), continuidad determina los diámetros mínimos de líneas de conducción, redes de distribución y colectores pluviales. Bibliografía: Sotelo Ávila (Vol. 1, Cap. 3), Streeter & Wylie (Cap. 3), Mott (Cap. 6)."
      },
      "ejemploResuelto": {
        "titulo": "Velocidad en tubería principal de agua potable",
        "enunciado": "Una tubería de 250 mm de diámetro conduce un gasto Q = 75 L/s. Calcula la velocidad media del agua v.",
        "datos": [
          "Q = 75 L/s = 0.075 m³/s",
          "D = 250 mm = 0.25 m"
        ],
        "pasos": [
          "Convertimos Q = 75 / 1,000 = 0.075 m³/s.",
          "Calculamos el área transversal: A = π(0.25)² / 4 = 0.04909 m².",
          "Despejamos la velocidad: v = Q / A = 0.075 / 0.04909 = 1.53 m/s (dentro del rango económico 0.6–2.5 m/s)."
        ],
        "resultadoFinal": "v = 1.53 m/s"
      },
      "ejercicios": [
        {
          "id": "hid-t2-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Reducción concéntrica de tubería",
          "enunciado": "Por una tubería de D₁ = 200 mm fluye agua a v₁ = 1.80 m/s y luego se reduce a D₂ = 100 mm.",
          "datos": [
            "D₁ = 200 mm, v₁ = 1.80 m/s",
            "D₂ = 100 mm"
          ],
          "pregunta": "Calcula la velocidad v₂ en el tramo reducido en m/s.",
          "unidad": "m/s",
          "respuestaCorrecta": 7.2,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "v₂ = v₁ · (D₁/D₂)²."
            },
            {
              "nivel": 2,
              "titulo": "Razón",
              "texto": "(200/100)² = 4."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "1.80 × 4 = 7.20 m/s."
            }
          ],
          "solucion": [
            "v₂ = 1.80 × (200/100)² = 7.20 m/s."
          ]
        },
        {
          "id": "hid-t2-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Bifurcación en red de distribución",
          "enunciado": "Una tubería conduce Q = 45 L/s y se bifurca en ramal 1 (D₁ = 150 mm, v₁ = 1.50 m/s) y ramal 2 (D₂ = 100 mm).",
          "datos": [
            "Q = 0.045 m³/s",
            "Ramal 1: D₁ = 0.15 m, v₁ = 1.50 m/s",
            "Ramal 2: D₂ = 0.10 m"
          ],
          "pregunta": "Calcula la velocidad media v₂ en el ramal 2 en m/s.",
          "unidad": "m/s",
          "respuestaCorrecta": 2.35,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Balance",
              "texto": "Q₂ = Q − A₁v₁ y v₂ = Q₂/A₂."
            },
            {
              "nivel": 2,
              "titulo": "Gasto 1",
              "texto": "A₁ = 0.01767 m² → Q₁ = 0.02651 m³/s."
            },
            {
              "nivel": 3,
              "titulo": "Gasto 2",
              "texto": "Q₂ = 0.01849 m³/s dividido entre A₂ = 0.007854 m²."
            }
          ],
          "solucion": [
            "Q₁ = 0.02651 m³/s; Q₂ = 0.045 − 0.02651 = 0.01849 m³/s.",
            "v₂ = 0.01849 / 0.007854 = 2.35 m/s."
          ]
        },
        {
          "id": "hid-t2-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Clasificación cinemática en una tobera convergente",
          "enunciado": "Agua fluye por una reducción cónica con gasto estrictamente constante Q = 25 L/s.",
          "datos": [
            "∂v/∂t = 0",
            "∂v/∂s ≠ 0"
          ],
          "pregunta": "¿Cómo se clasifica el flujo dentro de la reducción?",
          "opciones": [
            {
              "id": "a",
              "texto": "Permanente y uniforme."
            },
            {
              "id": "b",
              "texto": "No permanente y uniforme."
            },
            {
              "id": "c",
              "texto": "Permanente y espacialmente variado (no uniforme)."
            },
            {
              "id": "d",
              "texto": "No permanente y variado."
            }
          ],
          "respuestaCorrecta": "c",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Tiempo",
              "texto": "Q constante en el tiempo → permanente."
            },
            {
              "nivel": 2,
              "titulo": "Espacio",
              "texto": "El diámetro cambia con la posición → variado."
            },
            {
              "nivel": 3,
              "titulo": "Aceleración",
              "texto": "Existe aceleración convectiva aunque no haya aceleración local."
            }
          ],
          "solucion": [
            "Permanente en el tiempo y variado en el espacio. Opción correcta: (c)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t2-q1",
          "pregunta": "125 L/s equivalen a:",
          "opciones": [
            "1.25 m³/s",
            "0.125 m³/s",
            "0.0125 m³/s",
            "12.5 m³/s"
          ],
          "correcta": 1,
          "explicacion": "125 / 1,000 = 0.125 m³/s."
        },
        {
          "id": "hid-t2-q2",
          "pregunta": "El vaciado de un tanque por un orificio en el fondo es flujo:",
          "opciones": [
            "Permanente.",
            "No permanente (transitorio).",
            "Estático.",
            "Uniforme."
          ],
          "correcta": 1,
          "explicacion": "Al descender el nivel, v y Q varían con el tiempo."
        },
        {
          "id": "hid-t2-q3",
          "pregunta": "Si D se duplica manteniendo Q constante, la velocidad v:",
          "opciones": [
            "Se divide entre 2.",
            "Se divide entre 4.",
            "Se duplica.",
            "Se cuadruplica."
          ],
          "correcta": 1,
          "explicacion": "A se cuadruplica, así que v baja a la cuarta parte."
        }
      ]
    },
    {
      "id": "hid-t3",
      "numero": 3,
      "titulo": "Ecuación de Bernoulli y ecuación general de la energía",
      "resumen": "Cargas de posición, presión y velocidad, potencia de bombas y turbinas, y líneas LE/LP.",
      "svg": "<svg viewBox=\"0 0 380 160\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Línea de energía y línea piezométrica en conducción con bomba\"><line x1=\"25\" y1=\"142\" x2=\"355\" y2=\"142\" stroke=\"#475569\" stroke-dasharray=\"4 3\"/><text x=\"28\" y=\"136\" fill=\"#64748b\" font-size=\"10\" font-family=\"monospace\">Plano ref. z=0</text><path d=\"M40 112 H155 L200 72 H335\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"155\" cy=\"112\" r=\"14\" fill=\"#0f172a\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/><text x=\"150\" y=\"116\" fill=\"#fbbf24\" font-size=\"12\" font-family=\"monospace\" font-weight=\"700\">B</text><path d=\"M40 86 H142 L166 26 L335 44\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"2.2\"/><path d=\"M40 96 H142 L166 38 L335 56\" fill=\"none\" stroke=\"#fbbf24\" stroke-width=\"1.8\" stroke-dasharray=\"5 3\"/><text x=\"178\" y=\"24\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">LE (z + P/γ + v²/2g)</text><text x=\"225\" y=\"68\" fill=\"#fcd34d\" font-size=\"10.5\" font-family=\"monospace\">LP (z + P/γ)</text><text x=\"115\" y=\"54\" fill=\"#f59e0b\" font-size=\"11\" font-family=\"monospace\">+H_B</text></svg>",
      "pieDiagrama": "Una bomba eleva bruscamente la Línea de Energía (+H_B); aguas abajo LE cae por pérdidas h_L.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLa ecuación de Bernoulli y su extensión real —la Ecuación General de la Energía— expresan el principio de conservación de la energía mecánica por unidad de peso de fluido (en metros de columna de fluido, llamados \"cargas\" o \"alturas\"). A lo largo de una conducción, la energía total del agua se reparte en tres formas intercambiables: energía potencial de posición (z), energía de flujo o presión (P/γ) y energía cinética (v²/2g), pudiendo ganar energía mediante bombas (+H_B) y perderla mediante turbinas (−H_T) o fricción y turbulencia (−h_L).\n• z: carga de elevación o cota geométrica respecto a un plano horizontal de referencia arbitrario (datum) [m].\n• P/γ: carga de presión (altura de columna de fluido equivalente a la presión P) [m].\n• v²/(2g): carga de velocidad (energía cinética por unidad de peso) [m]; en flujos no uniformes se multiplica por el coeficiente de Coriolis α (≈ 1.0 en turbulento, 2.0 en laminar).\n• H = z + P/γ + v²/(2g): carga total o altura de la Línea de Energía (LE / EGL) [m].\n• z + P/γ: carga piezométrica o altura de la Línea Piezométrica (LP / HGL) [m].\n• H_B: carga dinámica total (TDH) suministrada al fluido por una bomba [m].\n• H_T: carga extraída del fluido por una turbina hidráulica [m].\n• h_L = h_f + Σh_m: pérdidas totales de energía (primarias por fricción + secundarias por accesorios) entre la sección 1 y la sección 2 [m].\n• η (eta): eficiencia electromecánica de la bomba o turbina (adimensional, 0 < η < 1; típico 0.65–0.85).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nBernoulli ideal se deduce integrando la ecuación de movimiento de Euler a lo largo de una línea de corriente: dP/ρ + v·dv + g·dz = 0 ⇒ z₁ + P₁/γ + v₁²/(2g) = z₂ + P₂/γ + v₂²/(2g) = cte. Al incorporar el Primer Principio de la Termodinámica sobre un volumen de control con máquinas hidráulicas y disipación viscosa irreversible (pérdida de carga h_L) se obtiene la Ecuación General de la Energía: z₁ + P₁/γ + v₁²/(2g) + H_B = z₂ + P₂/γ + v₂²/(2g) + H_T + h_L.\nHipótesis de Bernoulli IDEAL (sin H_B, H_T, h_L):\n• Flujo permanente, incompresible, NO viscoso (sin fricción), sin transferencia de calor ni trabajo de eje, evaluado entre dos puntos sobre la MISMA línea de corriente.\nCuándo falla Bernoulli ideal (y por qué usamos la Ecuación General): en tuberías largas, codos, válvulas, bombas o resaltos hidráulicos donde la disipación h_L es grande y NO puede despreciarse; tampoco aplica en flujos compresibles de gases a alta velocidad ni en flujos no permanentes.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Sentido del flujo OBLIGATORIO: siempre escribe la ecuación DESDE el punto aguas arriba (1) HACIA el punto aguas abajo (2). Así, H_B entra sumando del lado izquierdo (+H_B) y las pérdidas h_L y la turbina H_T aparecen sumando del lado derecho (restan a la energía disponible en 2).\n• La Línea de Energía (EGL) SIEMPRE desciende en la dirección del flujo (salvo en una bomba donde salta +H_B hacia arriba); la Línea Piezométrica (HGL) siempre queda v²/(2g) por debajo de la EGL y puede subir en un ensanchamiento donde baja la velocidad.\n• Condiciones de borde rápidas: en la superficie libre de un tanque grande abierto al aire, P_man = 0 y v ≈ 0; en un chorro libre que descarga a la atmósfera, P_man = 0 pero v ≠ 0!\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Elige inteligentemente los puntos 1 (aguas arriba) y 2 (aguas abajo) en lugares donde conozcas la mayoría de datos (superficies libres de tanques, chorros libres o donde haya un manómetro).\n2) Fija un plano de referencia horizontal (z = 0) en el punto más bajo para evitar cotas negativas.\n3) Aplica continuidad (Q = A₁v₁ = A₂v₂) para relacionar v₁ y v₂ antes de escribir la ecuación de energía.\n4) Escribe la ecuación general término por término en metros de columna de fluido, cancela los términos nulos justificando por qué (ej. P₁ = 0 man., v₁ ≈ 0 tanque grande) y despeja la incógnita.\n5) Para potencia de bomba, recuerda que la potencia al eje SIEMPRE es MAYOR que la hidráulica (se divide entre η: P_eje = γ·Q·H_B / η); en turbinas la potencia entregada es MENOR (se multiplica por η: P_turb = γ·Q·H_T·η).",
        "formulas": [
          {
            "nombre": "Ecuación general de la energía (de sección 1 aguas arriba a sección 2 aguas abajo)",
            "expresion": "z₁ + P₁/γ + v₁²/(2g) + H_B = z₂ + P₂/γ + v₂²/(2g) + H_T + h_L",
            "variables": "z₁, z₂: elevaciones [m]; P₁, P₂: presiones manométricas consistentes [Pa o kPa]; γ: peso específico [N/m³ o kN/m³]; v₁, v₂: velocidades medias [m/s]; g = 9.81 m/s²; H_B: carga de bomba [m]; H_T: carga de turbina [m]; h_L: pérdidas totales [m]. Todos los términos están en metros [m].",
            "equivalenciaIngles": "z, H_B, H_T, h_L en ft; P en psf (¡convierte psi × 144 = psf!); γ = 62.4 lb/ft³; v en ft/s; g = 32.174 ft/s²."
          },
          {
            "nombre": "Potencia hidráulica, potencia al eje de bomba y de turbina",
            "expresion": "P_hid = γ · Q · H_B  [W]   |   P_eje,bomba = (γ · Q · H_B) / η   |   P_eje,turbina = γ · Q · H_T · η",
            "variables": "P_hid: potencia entregada al fluido [W si γ en N/m³; kW si γ en kN/m³]; Q: gasto [m³/s]; H_B, H_T: carga [m]; η: eficiencia [0 < η ≤ 1]. Conversión: 1 HP = 745.7 W = 0.7457 kW.",
            "equivalenciaIngles": "HP_hid = (γ · Q · H_B) / 550 (con γ [lb/ft³], Q [ft³/s], H_B [ft]); HP_eje = HP_hid / η."
          }
        ],
        "trampaExamen": "• Invertir el sentido del flujo (poner h_L del lado de aguas arriba o con signo incorrecto), lo que hace que la energía crezca mágicamente con la fricción.\n• Anular la velocidad v₂ en un chorro que descarga libremente a la atmósfera: ahí P₂ = 0 manométrica, pero v₂ = Q/A₂ NO ES CERO!\n• Multiplicar por η en lugar de dividir entre η al calcular la potencia eléctrica/eje que requiere una bomba (una bomba con 75% de eficiencia consume MÁS potencia de la red que la hidráulica útil).\n• Mezclar P en kPa con γ en N/m³ (error de factor 1000: usa kPa con kN/m³ o Pa con N/m³).\n• Evaluar presiones absolutas en un extremo y manométricas en el otro.",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI se ensaya el teorema de Bernoulli en un tubo Venturi con batería de piezómetros (trazando experimentalmente la Línea Piezométrica HGL y la Línea de Energía EGL) y se determina la eficiencia real de bombas centrífugas midiendo caudal, presión de succión/descarga y potencia eléctrica. En Ingeniería Civil sustenta el diseño de líneas de bombeo municipal, sifones invertidos, plantas hidroeléctricas y redes presurizadas (CONAGUA). Bibliografía: Sotelo Ávila (Vol. 1, Cap. 4), Streeter & Wylie (Cap. 3), Mott (Cap. 7)."
      },
      "ejemploResuelto": {
        "titulo": "Descarga libre desde un tanque por gravedad (Torricelli)",
        "enunciado": "Un tanque grande abierto tiene su nivel de agua a 8.0 m sobre una válvula de descarga libre al aire. Si las pérdidas totales son h_L = 1.20 m, calcula la velocidad de salida v₂.",
        "datos": [
          "z₁ = 8.0 m, z₂ = 0 m",
          "P₁ = P₂ = 0 (atm), v₁ ≈ 0",
          "h_L = 1.20 m, g = 9.81 m/s²"
        ],
        "pasos": [
          "Ecuación de energía entre superficie libre (1) y chorro (2): z₁ = v₂²/(2g) + h_L.",
          "Despejamos v₂²/(2g) = 8.0 − 1.20 = 6.80 m.",
          "Calculamos v₂ = √(2 × 9.81 × 6.80) = √133.42 = 11.55 m/s."
        ],
        "resultadoFinal": "v₂ = 11.55 m/s"
      },
      "ejercicios": [
        {
          "id": "hid-t3-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Caída de presión en contracción horizontal",
          "enunciado": "Tubería horizontal sin pérdidas: en sección 1 (D₁ = 200 mm) P₁ = 240 kPa y v₁ = 2.0 m/s; se reduce a D₂ = 100 mm.",
          "datos": [
            "z₁ = z₂, h_L = 0",
            "D₁ = 200 mm, P₁ = 240 kPa, v₁ = 2.0 m/s",
            "D₂ = 100 mm"
          ],
          "pregunta": "Calcula P₂ en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 210,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Continuidad",
              "texto": "v₂ = 2.0 × (200/100)² = 8.0 m/s."
            },
            {
              "nivel": 2,
              "titulo": "Bernoulli",
              "texto": "P₂ = P₁ + (ρ/2)(v₁² − v₂²)."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "240 + 0.5(4 − 64) = 240 − 30."
            }
          ],
          "solucion": [
            "v₂ = 8.0 m/s.",
            "P₂ = 240 + 0.5(1,000)(4 − 64)/1,000 = 210.0 kPa."
          ]
        },
        {
          "id": "hid-t3-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Potencia en eje de bomba hacia tanque elevado",
          "enunciado": "Una bomba eleva Q = 30 L/s un desnivel Δz = 22.0 m venciendo pérdidas h_L = 5.5 m, con eficiencia η = 75%.",
          "datos": [
            "Q = 0.030 m³/s",
            "Δz = 22.0 m, h_L = 5.5 m",
            "η = 0.75, γ = 9.81 kN/m³"
          ],
          "pregunta": "Calcula la potencia requerida en el eje P_eje en kW.",
          "unidad": "kW",
          "respuestaCorrecta": 10.79,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.15,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Carga dinámica",
              "texto": "H_B = 22.0 + 5.5 = 27.5 m."
            },
            {
              "nivel": 2,
              "titulo": "Potencia hidráulica",
              "texto": "P_hid = 9.81 × 0.030 × 27.5 = 8.093 kW."
            },
            {
              "nivel": 3,
              "titulo": "Eficiencia",
              "texto": "Divide 8.093 / 0.75."
            }
          ],
          "solucion": [
            "H_B = 27.5 m; P_hid = 8.093 kW; P_eje = 8.093 / 0.75 = 10.79 kW."
          ]
        },
        {
          "id": "hid-t3-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Comportamiento de LE y LP por gravedad",
          "enunciado": "En una tubería por gravedad sin bombas:",
          "datos": [
            "LE = z + P/γ + v²/(2g)",
            "LP = z + P/γ"
          ],
          "pregunta": "¿Qué comportamiento es físicamente imposible?",
          "opciones": [
            {
              "id": "a",
              "texto": "Que la LP suba en una expansión gradual."
            },
            {
              "id": "b",
              "texto": "Que LE − LP = v²/(2g)."
            },
            {
              "id": "c",
              "texto": "Que la Línea de Energía (LE) suba en sentido del flujo sin bomba."
            },
            {
              "id": "d",
              "texto": "Que la LP quede debajo del tubo en una loma."
            }
          ],
          "respuestaCorrecta": "c",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Fricción real",
              "texto": "La energía total solo puede disminuir por fricción sin aporte de bomba."
            },
            {
              "nivel": 2,
              "titulo": "LP en expansión",
              "texto": "Al bajar v, la energía cinética se recupera como presión y LP sí puede subir."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "LE jamás asciende sola."
            }
          ],
          "solucion": [
            "Sin bomba, LE siempre desciende por pérdidas irreversibles h_L > 0. Opción correcta: (c)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t3-q1",
          "pregunta": "La distancia vertical entre LE y LP equivale a:",
          "opciones": [
            "P/γ",
            "v²/(2g)",
            "z",
            "h_L"
          ],
          "correcta": 1,
          "explicacion": "LE − LP = carga de velocidad v²/(2g)."
        },
        {
          "id": "hid-t3-q2",
          "pregunta": "En un chorro libre descargando al aire, la presión manométrica vale:",
          "opciones": [
            "γ·h",
            "Cero",
            "Negativa",
            "Máxima"
          ],
          "correcta": 1,
          "explicacion": "Todo chorro libre está rodeado por presión atmosférica (P_man = 0)."
        },
        {
          "id": "hid-t3-q3",
          "pregunta": "Para una turbina de eficiencia η, la potencia útil entregada es:",
          "opciones": [
            "η · γ · Q · H_T",
            "(γ·Q·H_T)/η",
            "γ·Q·H_T",
            "(1−η)γQH_T"
          ],
          "correcta": 0,
          "explicacion": "La turbina aprovecha una fracción η de la potencia del fluido."
        }
      ]
    },
    {
      "id": "hid-t4",
      "numero": 4,
      "titulo": "Pérdidas primarias y secundarias en tuberías",
      "resumen": "Reynolds, diagrama de Moody, Darcy-Weisbach, Hazen-Williams y pérdidas locales en accesorios.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Pérdida de carga por fricción a lo largo de tubería\"><rect x=\"35\" y=\"74\" width=\"310\" height=\"36\" fill=\"rgba(14,165,233,0.16)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"35\" y1=\"26\" x2=\"345\" y2=\"58\" stroke=\"#f59e0b\" stroke-width=\"2.4\"/><line x1=\"35\" y1=\"26\" x2=\"345\" y2=\"26\" stroke=\"#64748b\" stroke-dasharray=\"4 3\"/><line x1=\"335\" y1=\"26\" x2=\"335\" y2=\"57\" stroke=\"#fb7185\" stroke-width=\"2.2\"/><text x=\"342\" y=\"46\" fill=\"#fda4af\" font-size=\"11\" font-family=\"monospace\" font-weight=\"700\">h_f</text><text x=\"115\" y=\"96\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">L, D, f (o C)   →   v</text><text x=\"48\" y=\"138\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">Darcy: h_f = f(L/D)(v²/2g)   |   Locales: h_m = K(v²/2g)</text></svg>",
      "pieDiagrama": "Caída continua de energía h_f por fricción a lo largo de una tubería de longitud L.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEn todo flujo real dentro de tuberías a presión, la viscosidad del agua y los remolinos turbulentos disipan irreversiblemente parte de la energía mecánica en forma de calor. Esta caída de la Línea de Energía (h_L) se clasifica en dos componentes: pérdidas PRIMARIAS o por fricción (h_f), distribuidas a lo largo de la longitud recta de la tubería por el rozamiento contra las paredes, y pérdidas SECUNDARIAS o locales (h_m), concentradas en cambios geométricos (entradas, salidas, codos, válvulas, reducciones) donde se separa la capa límite y se generan vórtices.\n• h_f: pérdida de carga primaria por fricción continua [m].\n• f: factor de fricción de Darcy (adimensional); depende del régimen Re y de la rugosidad relativa ε/D.\n• ε (o k_s): rugosidad absoluta promedio de la pared interna del tubo [m o mm] (PVC/PEAD ≈ 0.0015 mm; acero comercial ≈ 0.045 mm; concreto ≈ 0.3–3.0 mm; hierro fundido ≈ 0.26 mm).\n• L, D: longitud total del tramo de tubería y su diámetro interior [m].\n• h_m: pérdida de carga secundaria (local) en un accesorio [m].\n• K: coeficiente adimensional de pérdida menor del accesorio (ej. entrada de borde agudo K = 0.5, salida a tanque K = 1.0, codo 90° estándar K ≈ 0.9, válvula compuerta abierta K ≈ 0.15–0.20).\n• C: coeficiente de rugosidad de Hazen-Williams (adimensional; a MAYOR C, tubo MÁS liso: PVC ≈ 140–150, acero nuevo ≈ 120–130, hierro viejo ≈ 80–100).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nDarcy-Weisbach se deduce mediante análisis dimensional (Teorema Pi de Buckingham) y equilibrio de esfuerzos cortantes en la pared τ_0 = (γ·D·h_f)/(4L), definiendo f = 8·τ_0/(ρv²) ⇒ h_f = f·(L/D)·(v²/2g).\n• En flujo LAMINAR (Re < 2300, ecuación exacta de Hagen-Poiseuille): f = 64 / Re (¡no depende en absoluto de la rugosidad de la pared!).\n• En flujo TURBULENTO (Re > 4000): f se obtiene implícitamente con la ecuación de Colebrook-White (o gráficamente en el Diagrama de Moody) o explícitamente con la aproximación de Swamee-Jain (error < 1%).\nHazen-Williams es una fórmula EMPÍRICA de amplio uso en redes de agua potable porque evita iterar f, pero tiene fuertes límites de validez.\nHipótesis y límites:\n• Darcy-Weisbach es físicamente universal: válida para CUALQUIER fluido newtoniano (agua, aceite, gasolina), cualquier temperatura y cualquier régimen (laminar o turbulento).\n• Hazen-Williams SOLO es válida para AGUA fría (~15–20 °C), flujo turbulento, tuberías con D ≥ 50 mm (2\") y velocidades v ≤ 3 m/s.\nCuándo falla el modelo: usar Hazen-Williams para aceites viscosos, agua muy caliente o diámetros capilares produce errores graves; en tuberías muy cortas (L/D < 1000) despreciar las pérdidas locales Σh_m subestima fuertemente la pérdida total.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Tanto h_f como h_m son SIEMPRE positivas en magnitud y siempre representan una DISMINUCIÓN de energía total en el sentido del flujo (h_L = h_f + Σh_m ≥ 0).\n• En la pérdida de salida de una tubería sumergida que descarga a un depósito grande, toda la carga de velocidad se disipa en turbulencia, por lo que K_salida = 1.0 exactamente (independiente de si el borde es redondeado o agudo).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Verifica qué método pide el problema: Darcy-Weisbach (universal, requiere ν y ε) o Hazen-Williams (solo agua potable, requiere C).\n2) Convierte D a metros, L a metros y Q a m³/s; calcula A = πD²/4 y v = Q/A.\n3) Si usas Darcy-Weisbach: calcula Re = v·D/ν y la rugosidad relativa ε/D (ambos en mm o ambos en m!). Si Re < 2300 ⇒ f = 64/Re; si Re > 4000 ⇒ entra al Diagrama de Moody o aplica Swamee-Jain / Colebrook-White.\n4) Suma todos los coeficientes K de los accesorios de ese mismo diámetro (si hay diámetros distintos, cada K multiplica a la v²/(2g) de SU propia tubería o de la tubería menor en reducciones/ampliaciones).\n5) Calcula h_L = [f·(L/D) + ΣK] · v²/(2g) y sustitúyelo en la Ecuación General de la Energía.",
        "formulas": [
          {
            "nombre": "Ecuación de Darcy-Weisbach, pérdidas menores y factor f (laminar / Swamee-Jain)",
            "expresion": "h_f = f · (L / D) · (v² / 2g)   |   h_m = K · (v² / 2g)   |   h_L = [ f·(L/D) + ΣK ] · (v² / 2g)\nLaminar (Re < 2300): f = 64 / Re   |   Turbulento (Swamee-Jain): f = 0.25 / [ log₁₀( ε/(3.7D) + 5.74/Re^0.9 ) ]²",
            "variables": "h_f, h_m: pérdidas primaria y secundaria [m]; f: factor de fricción de Darcy [adim.]; L, D: longitud y diámetro interior [m]; v: velocidad media [m/s]; K: coeficiente de pérdida local [adim.]; ε/D: rugosidad relativa [adim.]; Re = vD/ν [adim.].",
            "equivalenciaIngles": "Darcy-Weisbach y f son idénticos en forma (adimensionales); con L, D en ft, v en ft/s y g = 32.174 ft/s² ⇒ h_f y h_m en pies [ft]."
          },
          {
            "nombre": "Fórmula empírica de Hazen-Williams (exclusiva para agua fría)",
            "expresion": "SI: h_f = 10.674 · L · Q^1.852 / ( C^1.852 · D^4.87 )   |   v = 0.8492 · C · R_h^0.63 · S_f^0.54",
            "variables": "h_f: pérdida por fricción [m]; L: longitud [m]; Q: gasto [m³/s]; C: coeficiente de Hazen-Williams [adim., típico 100–150]; D: diámetro interior [m]; R_h = D/4: radio hidráulico [m]; S_f = h_f/L: pendiente de fricción [m/m].",
            "equivalenciaIngles": "Sistema Inglés (Q en ft³/s, L y D en ft): h_f = 4.73 · L · Q^1.852 / (C^1.852 · D^4.87) [ft]; v = 1.318 · C · R_h^0.63 · S_f^0.54 [ft/s]."
          }
        ],
        "trampaExamen": "• Meter ε en milímetros y D en metros al calcular la rugosidad relativa ε/D (error de factor 1000 que manda f a un valor absurdo).\n• Usar Hazen-Williams con Q en L/s en lugar de m³/s (con el exponente 1.852 provoca un error de más de 350,000 veces!).\n• Confundir el coeficiente C de Hazen-Williams (mayor C = menos pérdida) con el factor f de Darcy o n de Manning (mayor f o n = más pérdida).\n• Olvidar que el factor de fricción f de Darcy es 4 veces el coeficiente de fricción de Fanning (en ingeniería civil siempre usamos Darcy-Weisbach con f = 64/Re en laminar).\n• En problemas donde no se conoce Q (Diseño Tipo II), olvidar que se debe iterar suponiendo inicialmente un valor de f (zona totalmente turbulenta) y verificando Re después.",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI se opera el banco de pérdidas en tuberías y accesorios, midiendo caídas de presión con manómetros diferenciales para construir curvas experimentales de f vs. Re y calibrar valores K de codos, válvulas de globo, compuerta y bola. En Ingeniería Civil municipal (Manuales MAPAS de CONAGUA y software EPANET), Darcy-Weisbach y Hazen-Williams son el núcleo del cálculo de acueductos, redes contra incendio y líneas de conducción. Bibliografía: Sotelo Ávila (Vol. 1, Cap. 8), Streeter & Wylie (Cap. 8), Mott (Caps. 8–10)."
      },
      "ejemploResuelto": {
        "titulo": "Pérdida combinada (fricción + accesorios) en tramo corto",
        "enunciado": "Una tubería de D = 100 mm y L = 80 m conduce agua a v = 2.0 m/s con f = 0.022 y suma de coeficientes locales ΣK = 4.4. Calcula la pérdida total h_L.",
        "datos": [
          "L = 80 m, D = 0.10 m, f = 0.022",
          "v = 2.0 m/s → v²/(2g) = 0.2039 m",
          "ΣK = 4.4"
        ],
        "pasos": [
          "Carga de velocidad: v²/(2g) = 4 / 19.62 = 0.2039 m.",
          "Factor de fricción acumulado: f·(L/D) = 0.022 × (80 / 0.10) = 17.6.",
          "Pérdida total: h_L = [f(L/D) + ΣK] · v²/(2g) = (17.6 + 4.4) × 0.2039 = 22.0 × 0.2039 = 4.49 m."
        ],
        "resultadoFinal": "h_L = 4.49 m"
      },
      "ejercicios": [
        {
          "id": "hid-t4-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Pérdida por fricción con Darcy-Weisbach",
          "enunciado": "Tubería de acero de L = 350 m, D = 150 mm, v = 2.20 m/s y f = 0.021.",
          "datos": [
            "L = 350 m, D = 0.15 m",
            "v = 2.20 m/s, f = 0.021",
            "g = 9.81 m/s²"
          ],
          "pregunta": "Calcula h_f en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 12.09,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.15,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "h_f = f·(L/D)·(v²/2g)."
            },
            {
              "nivel": 2,
              "titulo": "L/D",
              "texto": "350 / 0.15 = 2,333.33."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "0.021 × 2,333.33 × (4.84 / 19.62)."
            }
          ],
          "solucion": [
            "h_f = 0.021 × (350/0.15) × (2.2²/19.62) = 12.09 m."
          ]
        },
        {
          "id": "hid-t4-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Pérdida en línea de PVC con Hazen-Williams",
          "enunciado": "Tubería de PVC (C = 140), L = 500 m, D = 200 mm, gasto Q = 40 L/s.",
          "datos": [
            "L = 500 m, D = 0.20 m",
            "Q = 0.040 m³/s, C = 140"
          ],
          "pregunta": "Calcula h_f en metros usando Hazen-Williams.",
          "unidad": "m",
          "respuestaCorrecta": 3.7,
          "toleranciaPorcentaje": 2.5,
          "toleranciaAbsoluta": 0.08,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "h_f = 10.674 · L · Q^1.852 / (C^1.852 · D^4.87)."
            },
            {
              "nivel": 2,
              "titulo": "Unidades SI",
              "texto": "Q = 0.040 m³/s y D = 0.20 m."
            },
            {
              "nivel": 3,
              "titulo": "Potencias",
              "texto": "0.04^1.852 = 0.002576; 140^1.852 = 9,432.6; 0.20^4.87 = 0.0003945."
            }
          ],
          "solucion": [
            "h_f = (10.674 × 500 × 0.0025764) / (9,432.56 × 0.00039447) = 3.70 m."
          ]
        },
        {
          "id": "hid-t4-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Diagrama de Moody: laminar vs. totalmente rugoso",
          "enunciado": "Comparas un flujo laminar (Re = 1,200) contra uno turbulento totalmente rugoso (Re = 2×10⁶).",
          "datos": [
            "Re = 1,200",
            "Re = 2×10⁶ zona rugosa"
          ],
          "pregunta": "¿De qué depende el factor de fricción f en cada caso?",
          "opciones": [
            {
              "id": "a",
              "texto": "En laminar depende de ε/D; en rugoso depende de Re."
            },
            {
              "id": "b",
              "texto": "En laminar f = 64/Re (no depende de ε/D); en turbulento totalmente rugoso depende solo de ε/D."
            },
            {
              "id": "c",
              "texto": "En ambos vale 0.02."
            },
            {
              "id": "d",
              "texto": "Las pérdidas locales siempre superan la fricción si L/D > 1,000."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Laminar",
              "texto": "f = 64/Re, independiente de la rugosidad."
            },
            {
              "nivel": 2,
              "titulo": "Derecha de Moody",
              "texto": "Las líneas se vuelven horizontales: solo importa ε/D."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "Laminar: f = 64/Re; turbulento rugoso: f depende solo de ε/D. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t4-q1",
          "pregunta": "Para Re = 1,600 en tubería circular, f vale:",
          "opciones": [
            "0.020",
            "0.040",
            "0.064",
            "Falta ε/D"
          ],
          "correcta": 1,
          "explicacion": "Laminar: f = 64/1,600 = 0.040."
        },
        {
          "id": "hid-t4-q2",
          "pregunta": "En Hazen-Williams, mayor coeficiente C indica tubería:",
          "opciones": [
            "Más lisa (menores pérdidas).",
            "Más rugosa.",
            "De menor diámetro.",
            "Sin presión."
          ],
          "correcta": 0,
          "explicacion": "C está en el denominador de h_f."
        },
        {
          "id": "hid-t4-q3",
          "pregunta": "Duplicar Q en Darcy-Weisbach con f constante multiplica h_f por:",
          "opciones": [
            "2",
            "4",
            "8",
            "1"
          ],
          "correcta": 1,
          "explicacion": "h_f ∝ v² ∝ Q² → ×4."
        }
      ]
    },
    {
      "id": "hid-t5",
      "numero": 5,
      "titulo": "Flujo en canales abiertos (ecuación de Manning)",
      "resumen": "Geometría hidráulica (A, P, Rh), flujo uniforme con Manning y número de Froude.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Sección trapecial de canal abierto con parámetros b, y, z\"><polygon points=\"62,48 318,48 262,120 118,120\" fill=\"rgba(14,165,233,0.22)\"/><polyline points=\"46,28 118,120 262,120 334,28\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"3\"/><line x1=\"62\" y1=\"48\" x2=\"318\" y2=\"48\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><line x1=\"190\" y1=\"48\" x2=\"190\" y2=\"120\" stroke=\"#f59e0b\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><text x=\"196\" y=\"88\" fill=\"#fbbf24\" font-size=\"12\" font-family=\"monospace\">y</text><line x1=\"118\" y1=\"134\" x2=\"262\" y2=\"134\" stroke=\"#6ee7b7\" stroke-width=\"1.6\"/><text x=\"184\" y=\"148\" fill=\"#6ee7b7\" font-size=\"12\" font-family=\"monospace\">b</text><text x=\"292\" y=\"96\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">zH:1V</text><text x=\"112\" y=\"34\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">T (espejo)   |   R_h = A / P</text></svg>",
      "pieDiagrama": "Sección trapecial: el perímetro mojado P incluye plantilla y taludes, nunca el espejo de agua T.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nA diferencia de las tuberías a presión, un CANAL ABIERTO (río, canal de riego, cuneta vial, alcantarilla pluvial funcionando parcialmente llena) transporta agua con una SUPERFICIE LIBRE expuesta a la presión atmosférica (P_man = 0). El motor del flujo ya no es un gradiente de presión de una bomba, sino la componente del peso del agua a lo largo de la pendiente del fondo S₀. Cuando el flujo es UNIFORME (tirante y velocidad constantes a lo largo del canal), la componente gravitacional se equilibra exactamente con la fricción del perímetro mojado, gobernada por la ecuación de Manning.\n• y (o y_n): tirante o profundidad normal del flujo medida desde la plantilla del canal hasta la superficie libre [m].\n• b: ancho de plantilla (fondo) del canal [m]; T: ancho superficial (espejo de agua) [m]; z (o m): talud lateral (horizontal z : 1 vertical).\n• A: área hidráulica de la sección transversal mojada [m²] (rectangular: b·y; trapecial: (b + z·y)·y).\n• P: perímetro mojado (longitud del contorno sólido en contacto con el agua; NO incluye el espejo libre del aire!) [m] (rectangular: b + 2y; trapecial: b + 2y·√(1 + z²)).\n• R_h = A / P: radio hidráulico [m]; mide la eficiencia hidráulica de la sección (cuanta más área por unidad de perímetro con fricción, mayor R_h y mayor velocidad).\n• D_h = A / T: profundidad hidráulica [m], usada en el Número de Froude (en canales rectangulares D_h = y; en trapeciales/circulares D_h ≠ y).\n• n: coeficiente de rugosidad de Manning [s/m^(1/3)] (concreto pulido ≈ 0.013–0.015, mampostería ≈ 0.020–0.025, tierra limpia ≈ 0.022–0.025, río natural con maleza ≈ 0.035–0.050).\n• S₀: pendiente longitudinal del fondo del canal (adimensional [m/m], caída vertical dividida entre distancia horizontal).\n• Fr = v / √(g·D_h): número de Froude (adimensional), cociente entre fuerzas inerciales y gravitacionales; clasifica el flujo en subcrítico (Fr < 1, tranquilo), crítico (Fr = 1) o supercrítico (Fr > 1, rápido/torrencial).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEquilibrio de fuerzas en un prisma de agua de longitud L en flujo uniforme: la componente del peso a favor del flujo (γ·A·L·senθ ≈ γ·A·L·S₀ para pendientes pequeñas) se iguala a la fuerza de fricción en las paredes (τ₀·P·L), resultando τ₀ = γ·R_h·S₀. Combinando con τ₀ = c_f·ρ·v² se obtiene la fórmula de Chézy: v = C_chezy·√(R_h·S₀). Robert Manning (1889) ajustó empíricamente C_chezy = (1/n)·R_h^(1/6) en SI, llegando a la ecuación universal de canales abiertos: v = (1/n)·R_h^(2/3)·S₀^(1/2) y Q = (1/n)·A·R_h^(2/3)·S₀^(1/2).\nHipótesis obligatorias:\n• Flujo PERMANENTE y UNIFORME (la pendiente de la superficie libre y la de la línea de energía S_f son paralelas a la pendiente del fondo S₀).\n• Flujo completamente turbulento rugoso de agua a temperatura ambiental y pendiente del fondo pequeña (S₀ < 0.10, donde cosθ ≈ 1 y la distribución de presiones es hidrostática).\nCuándo falla el modelo: en zonas de flujo gradualmente variado (curvas de remanso cerca de presas, compuertas o cambios de pendiente, donde debe usarse S_f en vez de S₀), en resaltos hidráulicos (flujo rápidamente variado) o en fluidos distintos del agua.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• S₀ > 0 indica pendiente descendente en el sentido del flujo (en canales horizontales S₀ = 0 o adversos S₀ < 0 no existe tirante normal uniforme).\n• Régimen por Froude: Fr < 1 (subcrítico, las ondas viajan aguas arriba, control desde aguas abajo); Fr = 1 (crítico, energía específica mínima); Fr > 1 (supercrítico, las perturbaciones solo viajan aguas abajo, control desde aguas arriba).\n• Sección de máxima eficiencia hidráulica (mínimo perímetro P para un área A dada): en canal rectangular ocurre cuando b = 2·y (y R_h = y/2); en canal trapecial cuando el talud óptimo es 60° (medio hexágono regular) y R_h = y/2.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Dibuja la sección transversal (rectangular, trapecial, triangular o circular parcial) con todas sus cotas y verifica que S₀ esté en formato decimal adimensional (ej. 0.2% = 0.002 m/m).\n2) Escribe las expresiones geométricas de A, P, R_h = A/P y T (asegurándote de NO sumar el ancho superficial T dentro del perímetro mojado P).\n3) Si te dan y y buscan Q (problema directo): evalúa A, P, R_h y sustituye directamente en Q = (1/n)·A·R_h^(2/3)·S₀^(1/2).\n4) Si te dan Q y buscan el tirante normal y_n (problema inverso): despeja el factor de sección A·R_h^(2/3) = (Q·n)/√S₀ y resuelve por tanteos / iteración (Newton-Raphson o bisección) hasta igualar ambos lados.\n5) Calcula siempre v = Q/A y Fr = v/√(g·D_h) para verificar el régimen del flujo y comprobar que v no erosione el revestimiento ni sedimente azolve.",
        "formulas": [
          {
            "nombre": "Ecuación de Manning (Sistema Internacional) y geometría de canal trapecial",
            "expresion": "v = (1 / n) · R_h^(2/3) · S₀^(1/2)   |   Q = (1 / n) · A · R_h^(2/3) · S₀^(1/2)   |   R_h = A / P\nTrapecial (talud z:1): A = (b + z·y)·y   |   P = b + 2·y·√(1 + z²)   |   T = b + 2·z·y",
            "variables": "v: velocidad media [m/s]; Q: gasto [m³/s]; n: coeficiente de rugosidad de Manning [s/m^(1/3)]; R_h: radio hidráulico [m]; S₀: pendiente del fondo [m/m]; A: área hidráulica [m²]; P: perímetro mojado [m]; b: plantilla [m]; y: tirante [m]; z: talud horizontal por 1 vertical [adim.; rectangular z = 0].",
            "equivalenciaIngles": "¡Factor obligatorio 1.486 en Sistema Inglés! Con A [ft²], P y R_h [ft]: v = (1.486 / n) · R_h^(2/3) · S₀^(1/2) [ft/s] y Q = (1.486 / n) · A · R_h^(2/3) · S₀^(1/2) [cfs]. El valor numérico de n es el MISMO en ambos sistemas."
          },
          {
            "nombre": "Número de Froude y profundidad hidráulica D_h",
            "expresion": "Fr = v / √(g · D_h)   |   D_h = A / T   (rectangular: D_h = y)",
            "variables": "Fr: número de Froude [adim.] (< 1 subcrítico, = 1 crítico, > 1 supercrítico); v: velocidad media [m/s]; g = 9.81 m/s²; D_h: profundidad hidráulica [m]; T: espejo de agua [m].",
            "equivalenciaIngles": "Con v [ft/s], D_h [ft], g = 32.174 ft/s² ⇒ Fr es adimensional."
          }
        ],
        "trampaExamen": "• Incluir el espejo de agua T dentro del perímetro mojado P: el aire no genera fricción de pared; en un rectángulo P = b + 2y (NO 2b + 2y).\n• Meter la pendiente en porcentaje (ej. 0.5%) directamente como S₀ = 0.5 en lugar de S₀ = 0.005 (multiplica el caudal por 10!).\n• Confundir el radio hidráulico R_h = A/P con la profundidad hidráulica D_h = A/T al calcular el Número de Froude en canales trapeciales o triangulares.\n• Olvidar el factor 1.486 al resolver un problema en pies/segundos (o poner 1.486 por error en un problema en SI!).\n• En tuberías de alcantarillado fluyendo a sección llena, olvidar que R_h = D/4 (no D/2) y que el gasto máximo en un tubo circular ocurre al ~94% del diámetro, no al 100%.",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI se opera el canal de pendiente variable para medir tirantes normales, calibrar la rugosidad n de Manning y provocar flujos subcríticos, supercríticos y resaltos hidráulicos. En Ingeniería Civil en México se aplica en canales de riego, cunetas y alcantarillas carreteras (SICT), drenaje pluvial urbano (SIAPA) y encauzamiento de arroyos (CONAGUA). Bibliografía: Ven Te Chow (Caps. 1–6), Sotelo Ávila (Vol. 2), Streeter & Wylie (Cap. 10)."
      },
      "ejemploResuelto": {
        "titulo": "Canal rectangular revestido de concreto",
        "enunciado": "Un canal rectangular de concreto (n = 0.014) con b = 2.0 m, y = 1.0 m y pendiente S₀ = 0.0016 conduce flujo uniforme. Calcula v y Q.",
        "datos": [
          "b = 2.0 m, y = 1.0 m",
          "n = 0.014, S₀ = 0.0016"
        ],
        "pasos": [
          "Área A = 2.0 × 1.0 = 2.00 m²; perímetro mojado P = 2.0 + 2(1.0) = 4.00 m.",
          "Radio hidráulico: R_h = 2.00 / 4.00 = 0.50 m → R_h^(2/3) = 0.6300.",
          "Velocidad: v = (1 / 0.014) × 0.6300 × √0.0016 = 71.43 × 0.6300 × 0.04 = 1.80 m/s.",
          "Gasto: Q = A · v = 2.00 × 1.80 = 3.60 m³/s."
        ],
        "resultadoFinal": "v = 1.80 m/s   |   Q = 3.60 m³/s"
      },
      "ejercicios": [
        {
          "id": "hid-t5-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Gasto en canal rectangular revestido",
          "enunciado": "Canal rectangular de concreto (n = 0.015), b = 2.50 m, y = 1.20 m y S₀ = 0.0009.",
          "datos": [
            "b = 2.50 m, y = 1.20 m",
            "S₀ = 0.0009, n = 0.015"
          ],
          "pregunta": "Calcula el gasto Q en m³/s.",
          "unidad": "m³/s",
          "respuestaCorrecta": 4.33,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.08,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Geometría",
              "texto": "A = 3.0 m², P = 4.9 m, R_h = 0.6122 m."
            },
            {
              "nivel": 2,
              "titulo": "Potencias",
              "texto": "R_h^(2/3) = 0.7210; √0.0009 = 0.03."
            },
            {
              "nivel": 3,
              "titulo": "Manning",
              "texto": "(1/0.015) × 3.0 × 0.7210 × 0.03."
            }
          ],
          "solucion": [
            "Q = (1/0.015) × 3.0 × 0.7210 × 0.03 = 4.33 m³/s."
          ]
        },
        {
          "id": "hid-t5-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Velocidad media en canal trapecial",
          "enunciado": "Canal trapecial en tierra (n = 0.025), b = 3.0 m, talud z = 1.5, tirante y = 1.0 m y S₀ = 0.0004.",
          "datos": [
            "b = 3.0 m, z = 1.5, y = 1.0 m",
            "S₀ = 0.0004, n = 0.025"
          ],
          "pregunta": "Calcula la velocidad media v en m/s.",
          "unidad": "m/s",
          "respuestaCorrecta": 0.62,
          "toleranciaPorcentaje": 2.5,
          "toleranciaAbsoluta": 0.03,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Trapecio",
              "texto": "A = 4.5 m²; P = 3.0 + 2√3.25 = 6.6056 m."
            },
            {
              "nivel": 2,
              "titulo": "R_h",
              "texto": "R_h = 0.6812 m → R_h^(2/3) = 0.7742."
            },
            {
              "nivel": 3,
              "titulo": "Manning",
              "texto": "(1/0.025) × 0.7742 × 0.02."
            }
          ],
          "solucion": [
            "v = 40 × 0.7742 × 0.02 = 0.62 m/s."
          ]
        },
        {
          "id": "hid-t5-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Número de Froude y salto hidráulico",
          "enunciado": "Aguas abajo de una compuerta de fondo se mide Fr₁ = 3.4.",
          "datos": [
            "Fr₁ = 3.4 > 1"
          ],
          "pregunta": "¿Qué régimen presenta el flujo y cómo pasa a subcrítico aguas abajo?",
          "opciones": [
            {
              "id": "a",
              "texto": "Subcrítico con aceleración gradual."
            },
            {
              "id": "b",
              "texto": "Supercrítico y pasa a subcrítico mediante un salto hidráulico con fuerte disipación de energía."
            },
            {
              "id": "c",
              "texto": "Flujo laminar viscoso."
            },
            {
              "id": "d",
              "texto": "Crítico de energía máxima."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Froude",
              "texto": "Fr > 1 es supercrítico."
            },
            {
              "nivel": 2,
              "titulo": "Salto hidráulico",
              "texto": "El paso supercrítico → subcrítico siempre es brusco."
            },
            {
              "nivel": 3,
              "titulo": "Energía",
              "texto": "El salto disipa gran energía y protege el cauce aguas abajo."
            }
          ],
          "solucion": [
            "Fr > 1 es supercrítico y transita a subcrítico por salto hidráulico. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t5-q1",
          "pregunta": "En un canal rectangular muy ancho (b >> y), R_h tiende a:",
          "opciones": [
            "b/2",
            "y",
            "2y",
            "b·y"
          ],
          "correcta": 1,
          "explicacion": "R_h = by/(b+2y) ≈ y."
        },
        {
          "id": "hid-t5-q2",
          "pregunta": "La sección hidráulica óptima para área fija minimiza:",
          "opciones": [
            "El radio hidráulico.",
            "El perímetro mojado P.",
            "La pendiente.",
            "El gasto."
          ],
          "correcta": 1,
          "explicacion": "Menor perímetro P significa menos fricción y máximo gasto Q."
        },
        {
          "id": "hid-t5-q3",
          "pregunta": "Si crece maleza en un canal (sube n) con Q y S₀ constantes:",
          "opciones": [
            "v sube y y baja.",
            "v baja y el tirante normal y sube.",
            "No cambia nada.",
            "El canal se presuriza."
          ],
          "correcta": 1,
          "explicacion": "Al frenarse el agua se necesita más área (mayor tirante) para conducir el mismo Q."
        }
      ]
    },
    {
      "id": "hid-t6",
      "numero": 6,
      "titulo": "Orificios y vertedores",
      "resumen": "Descarga por orificios de pared delgada (Cd, Cc, Cv) y vertedores rectangulares y triangulares.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Vertedor de pared delgada y orificio de descarga\"><rect x=\"25\" y=\"34\" width=\"145\" height=\"106\" fill=\"rgba(14,165,233,0.18)\"/><line x1=\"25\" y1=\"34\" x2=\"170\" y2=\"34\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"170\" y=\"64\" width=\"10\" height=\"76\" fill=\"#64748b\"/><path d=\"M170 34 Q212 34 246 138\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"4\"/><path d=\"M180 64 Q205 68 228 138\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2\"/><line x1=\"145\" y1=\"34\" x2=\"145\" y2=\"64\" stroke=\"#f59e0b\" stroke-width=\"2\"/><text x=\"128\" y=\"53\" fill=\"#fbbf24\" font-size=\"12\" font-family=\"monospace\">H</text><text x=\"225\" y=\"42\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">Vertedor Francis:</text><text x=\"225\" y=\"58\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">Q = 1.84·L·H^(3/2)</text><text x=\"225\" y=\"92\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">Orificio:</text><text x=\"225\" y=\"108\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\">Q = Cd·A·√(2gH)</text></svg>",
      "pieDiagrama": "Vertedor de pared delgada con lámina vertiente aireada bajo carga H sobre la cresta.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLos ORIFICIOS (aberturas sumergidas practicadas en la pared o fondo de un depósito, como desagües de tanques o compuertas de fondo) y los VERTEDORES (escotaduras o barreras sobre cuya cresta desborda el agua en un canal abierto, como el vertedor de demasías de una presa o aforadores de campo) son estructuras hidráulicas fundamentales para controlar niveles y medir caudales con alta precisión relacionando el gasto Q directamente con la carga hidráulica H.\n• H: carga hidráulica sobre el centro del orificio (o altura de la superficie libre aguas arriba medida por encima de la cresta del vertedor, lejos del abatimiento, a ≥ 3H–4H) [m].\n• A: área geométrica del orificio [m²].\n• C_c = A_c / A: coeficiente de contracción (relación entre el área mínima del chorro en la vena contracta y el área del orificio; pared delgada ≈ 0.61–0.64).\n• C_v = v_real / √(2gH): coeficiente de velocidad (toma en cuenta pérdidas viscosas; pared delgada ≈ 0.97–0.98).\n• C_d = C_c · C_v: coeficiente de descarga global (típico ≈ 0.60–0.62 en orificios de pared delgada).\n• L: longitud (ancho) de la cresta de un vertedor rectangular [m].\n• θ: ángulo de la escotadura de un vertedor triangular (V-notch, el más común es θ = 90°).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nOrificios (Teorema de Torricelli): aplicando Bernoulli entre la superficie libre del tanque (v₁ ≈ 0, P₁ = 0, z₁ = H) y la vena contracta del chorro libre (P₂ = 0, z₂ = 0) se obtiene la velocidad teórica v_teo = √(2gH). Como las líneas de corriente se curvan al salir (contracción A_c = C_c·A) y existe ligera fricción (v_real = C_v·v_teo), el gasto real es Q = A_c·v_real = (C_c·C_v)·A·√(2gH) = C_d·A·√(2gH). Si el orificio descarga SUMERGIDO bajo otro nivel de agua, H se sustituye por la diferencia de niveles ΔH = H₁ − H₂.\nVertedores de pared delgada: dividiendo el flujo sobre la cresta en franjas horizontales de espesor dh a profundidad h (velocidad elemental √(2gh)), al integrar dQ = C_d·L·√(2gh) dh desde h = 0 hasta H resulta Q_rect = (2/3)·C_d·√(2g)·L·H^(3/2); con C_d ≈ 0.62 en SI el coeficiente (2/3)·C_d·√(2g) vale ≈ 1.84 (Fórmula de Francis: Q = 1.84·L·H^(3/2)). Para un vertedor triangular de ángulo θ, el ancho a profundidad h es 2(H−h)·tan(θ/2); integrando resulta Q_tri = (8/15)·C_d·√(2g)·tan(θ/2)·H^(5/2), que para θ = 90° y C_d ≈ 0.59–0.60 en SI da la Fórmula de Thomson: Q ≈ 1.40·H^(5/2).\nHipótesis obligatorias:\n• Orificio pequeño (diámetro d << H, práctico H ≥ 4d; si es grande debe integrarse la variación de presión) y pared delgada (espesor e < d/2) con descarga libre ventilada.\n• En vertedores: cresta delgada afilada, lámina vertiente aireada por debajo (sin vacío bajo la napa), velocidad de llegada despreciable (o incluir +v₀²/2g en H) y medición de H suficientemente aguas arriba de la caída superficial.\nCuándo falla el modelo: si el vertedor se ahoga por el nivel aguas abajo (descarga sumergida, requiere factor de reducción de Villemonte), si la napa se pega a la pared (aumenta el gasto de forma inestable) o si hay contracciones laterales no corregidas (L_ef = L − 0.1·n_c·H en Francis).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• En orificios sumergidos o vaciado de tanques, H o ΔH siempre es la diferencia vertical positiva de niveles piezométricos entre aguas arriba y aguas abajo.\n• Elección del tipo de vertedor: el vertedor TRIANGULAR (Q ∝ H^(5/2)) es mucho más preciso para gastos PEQUEÑOS porque pequeños cambios de Q producen variaciones de H fácilmente medibles; el RECTANGULAR (Q ∝ H^(3/2)) se emplea para gastos medianos y grandes.\n• Tiempo de vaciado de un tanque prismático de área A_T a través de un orificio (de H₁ a H₂): t = [2·A_T / (C_d·A·√(2g))] · (√H₁ − √H₂).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica si es orificio (descarga libre o sumergida) o vertedor (rectangular sin/con contracciones laterales o triangular de 90°).\n2) Verifica exactamente dónde se mide H: en orificios es al CENTROIDE del orificio (o ΔH entre niveles si está sumergido); en vertedores es desde la CRESTA hasta el nivel aguas arriba (NO hasta el fondo del canal!).\n3) Si es vertedor rectangular con contracciones laterales (n_c = 1 o 2), corrige la longitud efectiva L_ef = L − 0.1·n_c·H antes de calcular Q.\n4) Convierte L, H y D a metros (en Francis 1.84 y Thomson 1.40 las unidades son ESTRICTAMENTE metros y m³/s!).\n5) Verifica que el exponente de H sea el correcto (H^(1/2) en orificios, H^(3/2) en vertedor rectangular, H^(5/2) en vertedor triangular).",
        "formulas": [
          {
            "nombre": "Orificios de pared delgada y tiempo de vaciado de tanque prismático",
            "expresion": "Q = C_d · A · √(2 · g · H)   |   C_d = C_c · C_v\nSumergido: H = ΔH = H₁ − H₂   |   Vaciado (H₁ → H₂): t = [ 2 · A_tanque / (C_d · A · √(2g)) ] · (√H₁ − √H₂)",
            "variables": "Q: gasto [m³/s]; C_d: coeficiente de descarga [adim., ≈ 0.60–0.62]; C_c: contracción; C_v: velocidad; A: área del orificio [m²]; H: carga sobre el centroide [m]; g = 9.81 m/s²; A_tanque: área horizontal constante del depósito [m²]; t: tiempo de vaciado [s].",
            "equivalenciaIngles": "Con A [ft²], H [ft], g = 32.174 ft/s² ⇒ Q en ft³/s (cfs) y t en segundos."
          },
          {
            "nombre": "Vertedores de pared delgada (Francis rectangular y Thomson triangular 90°)",
            "expresion": "Rectangular (SI): Q = (2/3)·C_d·√(2g)·L·H^(3/2) ≈ 1.84 · L_ef · H^(3/2)   (L_ef = L − 0.1·n_c·H)\nTriangular (SI): Q = (8/15)·C_d·√(2g)·tan(θ/2)·H^(5/2)   |   θ = 90°: Q ≈ 1.40 · H^(5/2)",
            "variables": "Q: gasto [m³/s]; L: longitud de cresta [m]; n_c: número de contracciones laterales (0, 1 o 2); H: carga medida desde la cresta hacia arriba [m]; θ: ángulo de la escotadura triangular [°].",
            "equivalenciaIngles": "¡Las constantes cambian en Sistema Inglés (L y H en ft, Q en cfs)! Rectangular Francis: Q = 3.33 · L_ef · H^(3/2) [cfs]; Triangular 90°: Q = 2.50 · H^(5/2) [cfs]."
          }
        ],
        "trampaExamen": "• Medir H desde el fondo del canal en vez de desde la CRESTA del vertedor (error enorme porque incluye la altura de la placa P_cresta).\n• Usar la constante 1.84 o 1.40 con H en centímetros en lugar de metros (como H está elevado a 3/2 o 5/2, genera errores de 1000× o 100,000×!).\n• Mezclar constantes del Sistema Inglés (3.33 y 2.50) con datos en metros, o usar 1.84 y 1.40 con datos en pies.\n• Calcular el tiempo de vaciado de un tanque como t = Volumen / Q_inicial: FALSO porque conforme baja el nivel H, la velocidad y el gasto disminuyen (el tiempo real de vaciado completo es el DOBLE que si Q fuera constante!).\n• Olvidar que un orificio sumergido usa ΔH = H₁ − H₂ y no la profundidad total H₁.",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI una de las prácticas centrales consiste en calibrar experimentalmente un orificio de pared delgada (midiendo trayectoria del chorro para hallar C_v y aforo volumétrico para C_d) y vertedores rectangular y triangular de 90° en el canal de pruebas. En obra civil son esenciales en obras de excedencias (vertedores tipo Creager en presas), plantas de tratamiento de aguas residuales (vertedores de salida en sedimentadores) y redes de riego agrícola (CONAGUA). Bibliografía: Sotelo Ávila (Vol. 1, Caps. 6–7), Ven Te Chow (Cap. 4), Streeter & Wylie (Cap. 8)."
      },
      "ejemploResuelto": {
        "titulo": "Gasto por orificio circular de pared delgada",
        "enunciado": "Un tanque mantiene una carga constante H = 4.0 m sobre un orificio circular de d = 50 mm con C_d = 0.62. Calcula Q en L/s.",
        "datos": [
          "d = 0.05 m → A = 0.0019635 m²",
          "H = 4.0 m, C_d = 0.62",
          "g = 9.81 m/s²"
        ],
        "pasos": [
          "Velocidad teórica de Torricelli: √(2gH) = √(2 × 9.81 × 4.0) = 8.859 m/s.",
          "Gasto real: Q = 0.62 × 0.0019635 × 8.859 = 0.010785 m³/s.",
          "Multiplicamos por 1,000 para L/s: Q = 10.79 L/s."
        ],
        "resultadoFinal": "Q = 10.79 L/s"
      },
      "ejercicios": [
        {
          "id": "hid-t6-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Descarga por orificio circular en pared de tanque",
          "enunciado": "Un orificio circular de pared delgada de d = 80 mm (C_d = 0.61) opera bajo carga constante H = 3.20 m.",
          "datos": [
            "d = 80 mm = 0.08 m",
            "H = 3.20 m, C_d = 0.61",
            "g = 9.81 m/s²"
          ],
          "pregunta": "Calcula el gasto descargado Q en L/s.",
          "unidad": "L/s",
          "respuestaCorrecta": 24.3,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.3,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Q = C_d · A · √(2gH)."
            },
            {
              "nivel": 2,
              "titulo": "Área y velocidad",
              "texto": "A = π(0.08)²/4 = 0.005027 m²; √(2×9.81×3.20) = 7.924 m/s."
            },
            {
              "nivel": 3,
              "titulo": "Planteamiento",
              "texto": "0.61 × 0.005027 × 7.924 = 0.02430 m³/s → ×1,000."
            }
          ],
          "solucion": [
            "A = 0.005027 m², √(2gH) = 7.924 m/s.",
            "Q = 0.61 × 0.005027 × 7.924 = 0.02430 m³/s = 24.30 L/s."
          ]
        },
        {
          "id": "hid-t6-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Aforo con vertedor rectangular de Francis",
          "enunciado": "Un vertedor rectangular sin contracciones de longitud L = 1.80 m opera con una carga H = 0.25 m sobre la cresta.",
          "datos": [
            "L = 1.80 m",
            "H = 0.25 m",
            "Francis (SI): Q = 1.84 · L · H^(3/2)"
          ],
          "pregunta": "Calcula el gasto Q en m³/s.",
          "unidad": "m³/s",
          "respuestaCorrecta": 0.414,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.01,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Q = 1.84 · L · H^(1.5)."
            },
            {
              "nivel": 2,
              "titulo": "Potencia 3/2",
              "texto": "0.25^(1.5) = 0.25 × √0.25 = 0.25 × 0.5 = 0.125."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "1.84 × 1.80 × 0.125."
            }
          ],
          "solucion": [
            "H^(3/2) = 0.125; Q = 1.84 × 1.80 × 0.125 = 0.414 m³/s."
          ]
        },
        {
          "id": "hid-t6-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Elección entre vertedor triangular y rectangular",
          "enunciado": "Debes aforar con buena precisión un canal pequeño cuyo caudal varía entre 2 L/s y 25 L/s.",
          "datos": [
            "Triangular 90°: Q ∝ H^(5/2)",
            "Rectangular: Q ∝ H^(3/2)"
          ],
          "pregunta": "¿Por qué conviene instalar un vertedor triangular (V-notch) para caudales bajos?",
          "opciones": [
            {
              "id": "a",
              "texto": "Porque da cargas H mayores y fáciles de leer con menor error relativo que una lámina muy delgada en un vertedor rectangular."
            },
            {
              "id": "b",
              "texto": "Porque no requiere medir H."
            },
            {
              "id": "c",
              "texto": "Porque el triangular funciona solo a presión."
            },
            {
              "id": "d",
              "texto": "Porque tiene coeficiente Cd = 1.0."
            }
          ],
          "respuestaCorrecta": "a",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ancho variable",
              "texto": "En el vértice de la V el ancho es pequeño, obligando al agua a subir una altura H medible."
            },
            {
              "nivel": 2,
              "titulo": "Problema del rectangular",
              "texto": "En caudales pequeños, un vertedor rectangular produce una lámina tan delgada que se pega a la placa."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (a)."
            }
          ],
          "solucion": [
            "El vertedor triangular genera cargas H mayores para gastos pequeños, evitando adherencia de lámina y mejorando la precisión. Opción correcta: (a)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t6-q1",
          "pregunta": "¿Qué es la vena contracta en un orificio de pared delgada?",
          "opciones": [
            "La sección mínima del chorro justo fuera del orificio donde las líneas de corriente se vuelven paralelas.",
            "El fondo del tanque.",
            "Un tipo de válvula.",
            "La carga de velocidad."
          ],
          "correcta": 0,
          "explicacion": "La convergencia de líneas de corriente estrecha el chorro hasta A_c = C_c · A."
        },
        {
          "id": "hid-t6-q2",
          "pregunta": "¿Dónde debe medirse la carga H en un vertedor?",
          "opciones": [
            "Justo encima de la cresta.",
            "Aguas arriba a una distancia de 3H a 4H antes de la cresta.",
            "En el chorro que cae.",
            "En el fondo del canal."
          ],
          "correcta": 1,
          "explicacion": "Aguas arriba se evita el abatimiento de la superficie libre sobre la cresta."
        },
        {
          "id": "hid-t6-q3",
          "pregunta": "Si se cuadruplica la carga H sobre un orificio, su gasto Q:",
          "opciones": [
            "Se duplica.",
            "Se cuadruplica.",
            "Aumenta 8 veces.",
            "No cambia."
          ],
          "correcta": 0,
          "explicacion": "Q ∝ √H → √4 = 2."
        }
      ]
    },
    {
      "id": "hid-t7",
      "numero": 7,
      "titulo": "Aforos y medición de gasto",
      "resumen": "Aforo volumétrico, método sección-velocidad con molinete (0.2y/0.8y y 0.6y) y tubo Venturi.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Aforo de río por método sección-velocidad en dovelas\"><path d=\"M25 46 Q95 128 190 132 Q285 128 355 46\" fill=\"rgba(14,165,233,0.18)\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><line x1=\"25\" y1=\"46\" x2=\"355\" y2=\"46\" stroke=\"#38bdf8\" stroke-width=\"2.2\"/><line x1=\"110\" y1=\"46\" x2=\"110\" y2=\"112\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/><line x1=\"190\" y1=\"46\" x2=\"190\" y2=\"132\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/><line x1=\"270\" y1=\"46\" x2=\"270\" y2=\"112\" stroke=\"#64748b\" stroke-dasharray=\"3 3\"/><circle cx=\"190\" cy=\"64\" r=\"4\" fill=\"#f59e0b\"/><circle cx=\"190\" cy=\"114\" r=\"4\" fill=\"#f59e0b\"/><text x=\"197\" y=\"68\" fill=\"#fbbf24\" font-size=\"10\" font-family=\"monospace\">0.2y</text><text x=\"197\" y=\"118\" fill=\"#fbbf24\" font-size=\"10\" font-family=\"monospace\">0.8y</text><text x=\"64\" y=\"82\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">A₁·v₁</text><text x=\"142\" y=\"92\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">A₂·v₂</text><text x=\"222\" y=\"82\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">A₃·v₃</text><text x=\"108\" y=\"28\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\">Q = Σ (A_i · v_i)</text></svg>",
      "pieDiagrama": "División de un cauce natural en dovelas verticales con medición de molinete a 0.2y y 0.8y.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nAforar significa medir directamente en campo o laboratorio el gasto Q (volumen por segundo) que circula por un conducto, arroyo o río. Como la velocidad del agua NO es uniforme en la sección transversal (es nula en las paredes y el fondo por condición de no deslizamiento, y máxima cerca de la superficie en el centro), existen distintos métodos según la magnitud del caudal: aforo volumétrico directo (gastos pequeños), tubos de Pitot/Venturi/placas de orificio (tuberías cerradas) y método área-velocidad con molinete hidrométrico o ADCP (ríos y canales).\n• Q: caudal o gasto total aforado [m³/s o L/s].\n• ∀ (o V_vol) y t: volumen captado en un recipiente calibrado [m³ o L] y tiempo cronometrado de llenado [s].\n• A_i, b_i, y_i: área, ancho y profundidad de la dovela o franja vertical i en que se subdivide la sección transversal de un río/canal [m², m, m].\n• v_0.2y, v_0.6y, v_0.8y: velocidades puntuales medidas con molinete a 20%, 60% y 80% de la profundidad medida DESDE LA SUPERFICIE LIBRE hacia abajo [m/s].\n• v_m: velocidad media en una vertical; para perfiles logarítmicos de flujo turbulento en canales abiertos, el promedio (v_0.2y + v_0.8y)/2 o una lectura única en v_0.6y aproximan con gran precisión la velocidad media real de la vertical.\n• Δh_man: deflexión manométrica en un medidor diferencial (Venturi o placa de orificio) [m].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nMétodo volumétrico: definición directa de gasto Q = d∀/dt = ∀/t (exactitud altísima si el tiempo de llenado es ≥ 10–15 s para minimizar error humano del cronómetro).\nMétodo área-velocidad (sección media / mid-section): en un perfil vertical turbulento logarítmico (Prandtl-von Kármán), la integración de v(y) desde el fondo hasta la superficie demuestra analíticamente que la velocidad media de la vertical ocurre alrededor de 0.60·y de profundidad y coincide casi exactamente con la media aritmética (v_0.2y + v_0.8y)/2. Dividiendo el espejo de agua en N franjas (dovelas) de ancho b_i, el gasto total es la suma discreta de Riemann: Q = Σ (A_i · v_m,i).\nMedidores diferenciales (Venturi / placa de orificio): combinando continuidad (v₁ = v₂·(A₂/A₁)) y Bernoulli entre sección 1 (tubería) y sección 2 (garganta) resulta Q = C_d · A₂ · √[ 2·g·Δh_equiv / (1 − (D₂/D₁)⁴) ], donde Δh_equiv = Δh_man·(S_man/S_fluido − 1) si se usa manómetro diferencial en U.\nHipótesis obligatorias:\n• Flujo permanente durante el tiempo que dura el aforo (sin variación brusca de tirante o avenida súbita).\n• En el método del molinete: tramo de río recto, sección estable sin remolinos ni vegetación excesiva, y al menos 15–20 verticales en ríos anchos (ninguna dovela debe llevar > 10% del gasto total según normas ISO 748 / USGS).\nCuándo falla el modelo: el método de flotadores superficiales (v_m ≈ 0.80–0.85·v_sup) es solo estimativo y falla con viento fuerte; el aforo volumétrico es impráctico para gastos grandes (> 20–30 L/s); los medidores de garganta fallan si hay cavitación o flujo con aire atrapado.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Las profundidades de colocación del molinete (0.2y, 0.6y, 0.8y) se miden SIEMPRE desde la SUPERFICIE DEL AGUA hacia el fondo (0.2y está cerca de la superficie donde el agua va más rápido; 0.8y está cerca del fondo donde el agua es más lenta).\n• Regla de selección en cada vertical (norma CONAGUA / USGS): si y < 0.60 m usar 1 punto a 0.6y (v_m = v_0.6y); si y ≥ 0.60 m usar 2 puntos a 0.2y y 0.8y (v_m = (v_0.2y + v_0.8y)/2); si el perfil es irregular usar 3 puntos: v_m = (v_0.2y + 2·v_0.6y + v_0.8y)/4.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica el método de aforo del enunciado: volumétrico, sección-velocidad con molinete, flotador o medidor diferencial (Venturi/Pitot).\n2) En aforo con molinete, arma una tabla por dovela/franja: calcula primero el ancho efectivo b_i y el área A_i de cada franja (revisa si las orillas son triángulos o trapecios y si aplican método de sección media o sección promedio).\n3) Calcula la velocidad media v_m,i en cada vertical con la regla de 1, 2 o 3 puntos (si te dan revoluciones por segundo n del molinete, aplica primero su ecuación de calibración v = a·n + b).\n4) Multiplica q_i = A_i · v_m,i para cada franja y suma Q_total = Σ q_i; halla también la velocidad media global V_glob = Q_total / A_total.\n5) En Venturi o Pitot con manómetro de mercurio (S_Hg = 13.6), convierte la lectura Δh_Hg a metros de columna de agua usando Δh_agua = Δh_Hg · (13.6 − 1) = 12.6 · Δh_Hg.",
        "formulas": [
          {
            "nombre": "Aforo volumétrico y método sección-velocidad (molinete hidrométrico)",
            "expresion": "Volumétrico: Q = ∀ / t\nSección-velocidad: Q = Σ (A_i · v_m,i)   |   2 pts: v_m = (v_0.2y + v_0.8y) / 2   |   1 pt: v_m = v_0.6y\nCalibración molinete: v = a · n_rev + b",
            "variables": "Q: gasto total [m³/s]; ∀: volumen recolectado [m³]; t: tiempo [s]; A_i: área de la dovela i [m²]; v_m,i: velocidad media en la vertical i [m/s]; n_rev: revoluciones por segundo de la hélice [rev/s]; a, b: constantes de calibración del molinete.",
            "equivalenciaIngles": "∀ en ft³ o galones (1 ft³ = 7.4805 gal); A_i en ft²; v_m en ft/s ⇒ Q en cfs (ft³/s) o gpm."
          },
          {
            "nombre": "Tubo de Pitot y medidor Venturi / Placa de orificio",
            "expresion": "Pitot: v = √(2 · g · Δh_agua)   |   Venturi: Q = C_d · A₂ · √[ 2·g·Δh_equiv / (1 − β⁴) ]   (β = D₂ / D₁)\nManómetro diferencial: Δh_equiv = Δh_man · (S_man / S_fluido − 1)",
            "variables": "C_d: coeficiente de descarga (Venturi ≈ 0.96–0.98; placa de orificio ≈ 0.60–0.62); A₂: área de la garganta [m²]; β = D₂/D₁: relación de diámetros [adim.]; Δh_man: deflexión del manómetro diferencial [m]; S_man: densidad relativa del líquido manométrico (Hg = 13.6).",
            "equivalenciaIngles": "A₂ en ft², Δh en ft, g = 32.174 ft/s² ⇒ v en ft/s y Q en cfs."
          }
        ],
        "trampaExamen": "• Multiplicar el área total A_total por el promedio aritmético simple de las velocidades en vez de sumar Σ(A_i · v_m,i): cada dovela tiene un área diferente y pondera distinto en el caudal!\n• Medir 0.2y y 0.8y desde el fondo en lugar de desde la superficie libre del agua.\n• En un manómetro diferencial agua-mercurio, usar S_Hg = 13.6 directamente en lugar de (S_Hg − 1) = 12.6 (se olvida la columna de agua del otro brazo del tubo en U!).\n• En el método de flotadores, usar la velocidad superficial directamente como velocidad media sin aplicar el factor de corrección (0.80–0.85), sobrestimando el caudal hasta en 20%.\n• Olvidar el término denominador √(1 − (D₂/D₁)⁴) en un tubo Venturi cuando la garganta no es despreciable frente a la tubería.",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI el aforo volumétrico (tanque pesador/volumétrico + cronómetro) es la referencia patrón para calibrar rotámetros, tubos Venturi, placas de orificio y vertedores. En hidrología e ingeniería hidráulica de campo en México (CONAGUA — estaciones hidrométricas en ríos como el Santiago o Lerma), los aforos con molinete y perfiladores acústicos Doppler (ADCP) bajo normas NMX-AA-179-SCFI e ISO 748 construyen las curvas elevación-gasto esenciales para diseño de puentes y control de inundaciones. Bibliografía: Sotelo Ávila (Vol. 1, Cap. 6), Ven Te Chow (Cap. 4), Streeter & Wylie (Cap. 8)."
      },
      "ejemploResuelto": {
        "titulo": "Aforo volumétrico de descarga de pozo",
        "enunciado": "Un pozo agrícola llena un tanque calibrado de 1,500 litros en 25 segundos. Calcula el gasto en L/s y en m³/s.",
        "datos": [
          "V = 1,500 L",
          "t = 25 s"
        ],
        "pasos": [
          "Dividimos volumen entre tiempo: Q = 1,500 L / 25 s = 60.0 L/s.",
          "Convertimos a m³/s dividiendo entre 1,000: Q = 0.060 m³/s."
        ],
        "resultadoFinal": "Q = 60.0 L/s = 0.060 m³/s"
      },
      "ejercicios": [
        {
          "id": "hid-t7-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Aforo por método sección-velocidad en 3 franjas",
          "enunciado": "Un arroyo se divide en 3 franjas verticales con áreas y velocidades medias medidas con molinete.",
          "datos": [
            "Franja 1: A₁ = 0.60 m², v₁ = 0.50 m/s",
            "Franja 2: A₂ = 1.20 m², v₂ = 0.85 m/s",
            "Franja 3: A₃ = 0.50 m², v₃ = 0.44 m/s"
          ],
          "pregunta": "Calcula el gasto total Q del arroyo en m³/s.",
          "unidad": "m³/s",
          "respuestaCorrecta": 1.54,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.03,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Q = A₁v₁ + A₂v₂ + A₃v₃."
            },
            {
              "nivel": 2,
              "titulo": "Sub-gastos",
              "texto": "Q₁ = 0.30, Q₂ = 1.02, Q₃ = 0.22 m³/s."
            },
            {
              "nivel": 3,
              "titulo": "Suma",
              "texto": "0.30 + 1.02 + 0.22."
            }
          ],
          "solucion": [
            "Q = 0.30 + 1.02 + 0.22 = 1.54 m³/s."
          ]
        },
        {
          "id": "hid-t7-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Velocidad media vertical con molinete (dos puntos)",
          "enunciado": "En una vertical de tirante y = 1.40 m, el molinete registra v = 1.18 m/s a 0.2y de la superficie y v = 0.74 m/s a 0.8y de la superficie.",
          "datos": [
            "v_0.2y = 1.18 m/s",
            "v_0.8y = 0.74 m/s"
          ],
          "pregunta": "Calcula la velocidad media v_m en esa vertical en m/s.",
          "unidad": "m/s",
          "respuestaCorrecta": 0.96,
          "toleranciaPorcentaje": 1.5,
          "toleranciaAbsoluta": 0.02,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "v_m = (v_0.2y + v_0.8y) / 2."
            },
            {
              "nivel": 2,
              "titulo": "Suma",
              "texto": "1.18 + 0.74 = 1.92."
            },
            {
              "nivel": 3,
              "titulo": "Promedio",
              "texto": "1.92 / 2."
            }
          ],
          "solucion": [
            "v_m = (1.18 + 0.74) / 2 = 0.96 m/s."
          ]
        },
        {
          "id": "hid-t7-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Ubicación de la velocidad media en un perfil de río",
          "enunciado": "Al realizar un aforo con molinete en un canal poco profundo (y = 0.45 m), solo es práctico tomar una lectura puntual por vertical.",
          "datos": [
            "Perfil logarítmico de velocidades en flujo turbulento"
          ],
          "pregunta": "¿A qué profundidad medida desde la superficie libre se ubica aproximadamente la velocidad media v_m?",
          "opciones": [
            {
              "id": "a",
              "texto": "Exactamente en la superficie libre (0.0y)."
            },
            {
              "id": "b",
              "texto": "A 0.60·y debajo de la superficie libre."
            },
            {
              "id": "c",
              "texto": "Pegado al fondo (1.0y)."
            },
            {
              "id": "d",
              "texto": "A 0.10·y debajo de la superficie."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Perfil de velocidades",
              "texto": "La velocidad máxima suele estar cerca de 0.1y–0.2y y cae a cero en el fondo."
            },
            {
              "nivel": 2,
              "titulo": "Regla hidrométrica",
              "texto": "Al integrar el perfil logarítmico, el valor medio ocurre a 0.6y desde la superficie."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (b)."
            }
          ],
          "solucion": [
            "El método de un punto coloca el molinete a 0.6y desde la superficie libre. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t7-q1",
          "pregunta": "El método de aforo volumétrico (recipiente + cronómetro) es ideal para:",
          "opciones": [
            "Ríos navegables.",
            "Gastos pequeños y descargas libres accesibles (manantiales, laboratorio).",
            "Tuberías enterradas sin descarga.",
            "Presas hidroeléctricas."
          ],
          "correcta": 1,
          "explicacion": "Es el método más exacto para gastos pequeños captables en un volumen conocido."
        },
        {
          "id": "hid-t7-q2",
          "pregunta": "Al estimar Q en un canal con un flotador superficial, la velocidad media se obtiene multiplicando v_sup por aproximadamente:",
          "opciones": [
            "1.50",
            "0.80 a 0.85",
            "0.20",
            "2.00"
          ],
          "correcta": 1,
          "explicacion": "La velocidad en superficie es mayor que el promedio de toda la sección."
        },
        {
          "id": "hid-t7-q3",
          "pregunta": "¿Qué principio utiliza un medidor Venturi en una tubería a presión?",
          "opciones": [
            "Empuje de Arquímedes.",
            "Continuidad + Bernoulli (mide ΔP entre entrada y garganta).",
            "Ley de Hooke.",
            "Manning."
          ],
          "correcta": 1,
          "explicacion": "La caída de presión hacia la garganta permite calcular Q con mínima pérdida permanente."
        }
      ]
    },
    {
      "id": "hid-t8",
      "numero": 8,
      "titulo": "Tuberías en serie y en paralelo",
      "resumen": "Leyes de conservación de gasto y carga en sistemas en serie, ramales en paralelo y tubería equivalente.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Comparación de tuberías en serie y en paralelo\"><text x=\"34\" y=\"24\" fill=\"#fbbf24\" font-size=\"11\" font-family=\"monospace\" font-weight=\"700\">SERIE: Q₁=Q₂, h_f=h₁+h₂</text><rect x=\"34\" y=\"34\" width=\"130\" height=\"22\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><rect x=\"164\" y=\"39\" width=\"175\" height=\"12\" fill=\"#0f2942\" stroke=\"#38bdf8\" stroke-width=\"1.8\"/><text x=\"34\" y=\"84\" fill=\"#6ee7b7\" font-size=\"11\" font-family=\"monospace\" font-weight=\"700\">PARALELO: h₁=h₂, Q=Q₁+Q₂</text><line x1=\"34\" y1=\"116\" x2=\"90\" y2=\"116\" stroke=\"#38bdf8\" stroke-width=\"4\"/><path d=\"M90 116 L118 96 H262 L290 116\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\"/><path d=\"M90 116 L118 136 H262 L290 116\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"3\"/><line x1=\"290\" y1=\"116\" x2=\"346\" y2=\"116\" stroke=\"#38bdf8\" stroke-width=\"4\"/><circle cx=\"90\" cy=\"116\" r=\"4\" fill=\"#fbbf24\"/><circle cx=\"290\" cy=\"116\" r=\"4\" fill=\"#fbbf24\"/><text x=\"178\" y=\"92\" fill=\"#bae6fd\" font-size=\"10\" font-family=\"monospace\">Q₁</text><text x=\"178\" y=\"148\" fill=\"#a7f3d0\" font-size=\"10\" font-family=\"monospace\">Q₂</text></svg>",
      "pieDiagrama": "Analogía con circuitos: en serie se suman pérdidas; en paralelo se suman gastos con igual Δh.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nLas redes reales de agua potable e instalaciones industriales rara vez consisten en un solo tubo aislado: combinan tramos conectados uno tras otro de distinto diámetro o material (TUBERÍAS EN SERIE) y ramales que salen de un mismo nodo A y vuelven a unirse en un nodo B para repartir caudal o reforzar capacidad (TUBERÍAS EN PARALELO). Analizar estos sistemas aplicando una resistencia hidráulica equivalente K_i permite calcular la pérdida total o el reparto exacto de caudales sin ambigüedad.\n• K_i: coeficiente de resistencia hidráulica del tramo i tal que la pérdida de carga se expresa como h_f,i = K_i · Q_i² (en Darcy-Weisbach: K_i = [8·f_i·L_i / (π²·g·D_i⁵)] + [8·ΣK_m / (π²·g·D_i⁴)]) [s²/m⁵].\n• Q_tot: gasto total que entra y sale del sistema [m³/s].\n• Q_1, Q_2, ..., Q_n: gastos individuales que circulan por cada tramo o rama [m³/s].\n• h_f,tot: pérdida de carga total entre los nodos extremos A y B [m].\n• K_eq: resistencia hidráulica equivalente que reemplaza todo el conjunto por una sola tubería ficticia equivalente [s²/m⁵].\n• L_eq, D_eq: longitud y diámetro de una tubería equivalente que produciría la misma pérdida h_f con el mismo caudal Q_tot.\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nExpresando la velocidad en Darcy-Weisbach como v = 4Q/(πD²) se obtiene h_f = [8·f·L / (π²·g·D⁵)]·Q² = K·Q² (nota: 8/(π²·g) ≈ 0.08263 en SI).\n(a) Sistema en SERIE (analogía directa con resistencias eléctricas en serie): por continuidad el gasto es IDÉNTICO en todos los tramos (Q_tot = Q₁ = Q₂ = ... = Q_n) y por conservación de energía la pérdida total es la SUMA de las pérdidas de cada tramo: h_f,tot = h_f1 + h_f2 + ... = (K₁ + K₂ + ...)·Q_tot² ⇒ K_eq = Σ K_i.\n(b) Sistema en PARALELO (analogía con resistencias eléctricas en paralelo, pero NO lineal por el exponente 2): la carga piezométrica en el nodo inicial A y en el nodo final B es única para todas las ramas, por lo que TODAS las ramas tienen EXACTAMENTE LA MISMA pérdida de carga (h_f1 = h_f2 = ... = h_f,AB), mientras que por continuidad los caudales se SUMAN: Q_tot = Q₁ + Q₂ + ... = Σ √(h_f,AB / K_i) = √h_f,AB · Σ(1/√K_i). De aquí resulta la resistencia equivalente en paralelo: 1/√K_eq = Σ (1 / √K_i).\nHipótesis obligatorias:\n• Flujo permanente incompresible sin tomas ni fugas intermedias a lo largo de los tramos.\n• Resistencias K_i constantes (factores f conocidos o iterados en zona turbulenta) y sin bombas/turbinas dentro de las ramas puras (si hay bomba en una rama, se incluye en la ecuación de energía de esa rama).\nCuándo falla el modelo: si los factores f varían significativamente con el caudal (flujo en transición), debe iterarse una segunda vuelta actualizando Re_i y f_i tras hallar los primeros Q_i; en redes cerradas con mallas múltiples se requiere el método de Hardy Cross o Newton-Raphson (EPANET).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• En paralelo, la rama con MENOR resistencia K_i (diámetro mayor o longitud menor) siempre conduce el MAYOR caudal: Q₁ / Q₂ = √(K₂ / K₁).\n• Sensibilidad extrema al diámetro: como K ∝ 1/D⁵, duplicar el diámetro de una tubería reduce su resistencia hidráulica K por un factor de 2⁵ = 32 veces (aumentando drásticamente su participación en paralelo).\n• En Hazen-Williams la pérdida es h_f = K_HW · Q^1.852, por lo que en paralelo se cumple 1 / K_eq^(1/1.852) = Σ [ 1 / K_i^(1/1.852) ].\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Dibuja el esquema identificando qué tramos están en serie (mismo Q, se suman h_f) y cuáles en paralelo (misma h_f, se suman Q).\n2) Calcula la resistencia hidráulica K_i = 0.08263 · f_i · L_i / D_i⁵ (más accesorios si se indican) para cada tramo en unidades SI estrictas (m, m³/s).\n3) Si es SERIE: suma K_eq = Σ K_i y halla h_f,tot = K_eq·Q² (o Q = √(h_f,tot/K_eq)).\n4) Si es PARALELO y conoces h_f,AB: calcula directamente cada Q_i = √(h_f,AB / K_i) y suma Q_tot = Σ Q_i. Si conoces Q_tot y te piden h_f,AB y el reparto de caudales: halla 1/√K_eq = Σ(1/√K_i), calcula h_f,AB = K_eq·Q_tot² y finalmente despeja cada Q_i = √(h_f,AB/K_i).\n5) Comprueba que ΣQ_i = Q_tot y que K_i·Q_i² dé exactamente el mismo valor h_f,AB en todas las ramas paralelas!",
        "formulas": [
          {
            "nombre": "Resistencia hidráulica K en Darcy-Weisbach y sistemas en serie",
            "expresion": "h_f = K · Q²   |   K_i = [ 8 / (π² · g) ] · [ f_i · (L_i / D_i⁵) + ΣK_m / D_i⁴ ] ≈ 0.08263 · f_i · L_i / D_i⁵\nSerie: Q_tot = Q₁ = Q₂   |   h_f,tot = Σ h_f,i   |   K_eq = Σ K_i",
            "variables": "h_f: pérdida por fricción [m]; K_i: resistencia hidráulica del tramo i [s²/m⁵]; Q: caudal [m³/s]; f_i: factor de Darcy [adim.]; L_i, D_i: longitud y diámetro interior [m]; g = 9.81 m/s².",
            "equivalenciaIngles": "Con L_i, D_i en ft, Q en ft³/s (cfs) y g = 32.174 ft/s²: 8/(π²·g) = 0.02519 ⇒ K_i ≈ 0.02519 · f_i · L_i / D_i⁵ [s²/ft⁵] y h_f en ft."
          },
          {
            "nombre": "Sistemas de tuberías en paralelo y razón de caudales",
            "expresion": "Paralelo: h_f1 = h_f2 = h_f,AB   |   Q_tot = Σ Q_i   |   Q_i = √(h_f,AB / K_i)\n1 / √K_eq = Σ (1 / √K_i)   |   Q₁ / Q₂ = √(K₂ / K₁)",
            "variables": "h_f,AB: pérdida idéntica entre los nodos A y B para todas las ramas [m]; Q_tot: gasto total que llega al nodo A [m³/s]; K_eq: resistencia equivalente del conjunto paralelo [s²/m⁵].",
            "equivalenciaIngles": "Fórmulas idénticas en estructura con Q en cfs, h_f en ft y K_i en s²/ft⁵."
          }
        ],
        "trampaExamen": "• Usar la fórmula lineal de resistencias eléctricas en paralelo (1/K_eq = 1/K₁ + 1/K₂) SIN RAÍZ CUADRADA: en hidráulica la pérdida es cuadrática (h_f = K·Q²), por lo que la fórmula correcta lleva raíz: 1/√K_eq = 1/√K₁ + 1/√K₂!\n• Creer que en paralelo los caudales se reparten por igual (Q_tot/2) cuando los diámetros o longitudes son distintos.\n• Elevar D al cuadrado o a la cuarta en vez de a la QUINTA potencia (D⁵) en K_i = 0.08263·f·L/D⁵.\n• Olvidar que en un sistema mixto (ej. dos ramas en paralelo seguidas de un tramo en serie) primero se reduce el paralelo a K_par y luego se suma en serie con el resto (K_tot = K_par + K_serie).\n• No comprobar al final que K₁·Q₁² = K₂·Q₂² (verificación instantánea en examen).",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI el banco de tuberías en serie y paralelo permite abrir/cerrar válvulas de ramas paralelas y medir cómo disminuye la pérdida total h_f y cómo se redistribuye el gasto según el diámetro de cada ramal. En ingeniería municipal mexicana es la técnica básica para diseñar reforzamientos de acueductos existentes mediante \"tuberías gemelas\" (loops en paralelo), redes cerradas de agua potable y circuitos de enfriamiento industrial (CONAGUA MAPAS / EPANET). Bibliografía: Sotelo Ávila (Vol. 1, Cap. 9), Streeter & Wylie (Cap. 11), Mott (Cap. 12)."
      },
      "ejemploResuelto": {
        "titulo": "Reparto de caudal en dos ramales en paralelo",
        "enunciado": "Dos tuberías en paralelo tienen K₁ = 4,000 s²/m⁵ y K₂ = 1,000 s²/m⁵ con pérdida común h_f = 4.0 m. Calcula Q₁, Q₂ y Q_total.",
        "datos": [
          "h_f = 4.0 m",
          "K₁ = 4,000 s²/m⁵, K₂ = 1,000 s²/m⁵"
        ],
        "pasos": [
          "En paralelo h_f = K₁Q₁² = K₂Q₂² = 4.0 m.",
          "Ramal 1: Q₁ = √(4.0 / 4,000) = √0.001 = 0.0316 m³/s = 31.6 L/s.",
          "Ramal 2: Q₂ = √(4.0 / 1,000) = √0.004 = 0.0632 m³/s = 63.2 L/s (el doble que Q₁ por tener 4 veces menos resistencia).",
          "Gasto total: Q_total = 31.6 + 63.2 = 94.8 L/s."
        ],
        "resultadoFinal": "Q₁ = 31.6 L/s, Q₂ = 63.2 L/s   |   Q_total = 94.8 L/s"
      },
      "ejercicios": [
        {
          "id": "hid-t8-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Pérdida total en dos tramos en serie",
          "enunciado": "Dos tramos de tubería en serie con resistencias K₁ = 1,200 s²/m⁵ y K₂ = 2,800 s²/m⁵ conducen Q = 50 L/s.",
          "datos": [
            "K₁ = 1,200 s²/m⁵, K₂ = 2,800 s²/m⁵",
            "Q = 50 L/s = 0.050 m³/s"
          ],
          "pregunta": "Calcula la pérdida de carga total h_f en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 10,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "En serie K_eq = K₁ + K₂ y h_f = K_eq · Q²."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "Usa Q = 0.050 m³/s → Q² = 0.0025."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(1,200 + 2,800) × 0.0025."
            }
          ],
          "solucion": [
            "K_eq = 4,000 s²/m⁵; h_f = 4,000 × (0.050)² = 10.0 m."
          ]
        },
        {
          "id": "hid-t8-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Caudal total en dos tuberías en paralelo",
          "enunciado": "Dos tuberías en paralelo conectan los nodos A y B con pérdida común h_f = 9.0 m. Sus resistencias son K₁ = 10,000 s²/m⁵ y K₂ = 2,500 s²/m⁵.",
          "datos": [
            "h_f = 9.0 m",
            "K₁ = 10,000 s²/m⁵",
            "K₂ = 2,500 s²/m⁵"
          ],
          "pregunta": "Calcula el gasto total Q_total = Q₁ + Q₂ en L/s.",
          "unidad": "L/s",
          "respuestaCorrecta": 90,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "Q_i = √(h_f / K_i) y suma Q₁ + Q₂."
            },
            {
              "nivel": 2,
              "titulo": "Cálculo por ramal",
              "texto": "Q₁ = √(9/10,000) = 0.030 m³/s; Q₂ = √(9/2,500) = 0.060 m³/s."
            },
            {
              "nivel": 3,
              "titulo": "Conversión",
              "texto": "0.030 + 0.060 = 0.090 m³/s = 90 L/s."
            }
          ],
          "solucion": [
            "Q₁ = 30 L/s, Q₂ = 60 L/s → Q_total = 90.0 L/s."
          ]
        },
        {
          "id": "hid-t8-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Leyes de nodos y mallas en redes hidráulicas",
          "enunciado": "En un circuito cerrado de dos tuberías en paralelo entre A y B (sin bombas intermedias):",
          "datos": [
            "Ramal 1: diámetro mayor (menor K)",
            "Ramal 2: diámetro menor (mayor K)"
          ],
          "pregunta": "¿Qué condición se cumple necesariamente entre ambos ramales?",
          "opciones": [
            {
              "id": "a",
              "texto": "Tienen exactamente la misma pérdida de carga h_f1 = h_f2, pero conduce mayor caudal el de menor resistencia K."
            },
            {
              "id": "b",
              "texto": "Conducen exactamente el mismo caudal Q₁ = Q₂."
            },
            {
              "id": "c",
              "texto": "La pérdida total es h_f1 + h_f2."
            },
            {
              "id": "d",
              "texto": "El ramal más estrecho siempre lleva más agua."
            }
          ],
          "respuestaCorrecta": "a",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Energía entre nodos",
              "texto": "Como ambos inician en A y terminan en B, la caída H_A − H_B es idéntica."
            },
            {
              "nivel": 2,
              "titulo": "Reparto de caudal",
              "texto": "Menor K → mayor Q."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Opción (a)."
            }
          ],
          "solucion": [
            "Todos los ramales en paralelo comparten la misma caída de carga h_f = H_A − H_B. Opción correcta: (a)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t8-q1",
          "pregunta": "En una tubería en serie sin derivaciones intermedias:",
          "opciones": [
            "El gasto Q es igual en todos los tramos y las pérdidas se suman.",
            "Las pérdidas son iguales en cada tramo.",
            "La velocidad es igual aunque cambie D.",
            "Q se suma tramo a tramo."
          ],
          "correcta": 0,
          "explicacion": "Por continuidad Q es único y las pérdidas se acumulan."
        },
        {
          "id": "hid-t8-q2",
          "pregunta": "Al instalar una segunda tubería idéntica en paralelo a una existente manteniendo el mismo Q total, la pérdida de carga:",
          "opciones": [
            "Se duplica.",
            "Se reduce a una cuarta parte.",
            "No cambia.",
            "Se reduce a la mitad."
          ],
          "correcta": 1,
          "explicacion": "Cada tubo lleva Q/2, y como h_f ∝ Q², (1/2)² = 1/4."
        },
        {
          "id": "hid-t8-q3",
          "pregunta": "¿Qué es una tubería equivalente?",
          "opciones": [
            "Una sola tubería ficticia que produce la misma pérdida h_f para el mismo gasto Q que el sistema real.",
            "Una tubería de acero inoxidable.",
            "Un medidor de presión.",
            "Un canal abierto."
          ],
          "correcta": 0,
          "explicacion": "Simplifica sistemas serie/paralelo en una sola resistencia K_eq."
        }
      ]
    },
    {
      "id": "hid-t9",
      "numero": 9,
      "titulo": "Golpe de ariete básico",
      "resumen": "Transitorios hidráulicos, celeridad de onda a, tiempo crítico de cierre y fórmula de Joukowsky.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Onda de sobrepresión por golpe de ariete al cerrar válvula\"><rect x=\"28\" y=\"34\" width=\"38\" height=\"76\" fill=\"rgba(14,165,233,0.22)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"66\" y=\"64\" width=\"234\" height=\"26\" fill=\"rgba(14,165,233,0.16)\" stroke=\"#38bdf8\" stroke-width=\"2\"/><rect x=\"300\" y=\"54\" width=\"16\" height=\"46\" rx=\"2\" fill=\"#f59e0b\"/><text x=\"292\" y=\"46\" fill=\"#fbbf24\" font-size=\"10.5\" font-family=\"monospace\">Válvula</text><path d=\"M294 77 L235 77\" stroke=\"#fb7185\" stroke-width=\"3\"/><polygon points=\"228,77 240,70 240,84\" fill=\"#fb7185\"/><text x=\"150\" y=\"54\" fill=\"#fda4af\" font-size=\"11\" font-family=\"monospace\">Onda ← celeridad a</text><text x=\"86\" y=\"128\" fill=\"#bae6fd\" font-size=\"11\" font-family=\"monospace\">ΔP = ρ·a·v₀   |   T_c = 2L / a</text></svg>",
      "pieDiagrama": "Un cierre rápido (t_c ≤ 2L/a) frena bruscamente la columna de agua generando una onda ΔP = ρav₀.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEl GOLPE DE ARIETE (transitorio hidráulico) es el choque violento de presión que ocurre cuando una columna de agua en movimiento dentro de una tubería se frena bruscamente (por el cierre rápido de una válvula o un corte súbito de electricidad en una bomba). La energía cinética del agua se convierte casi instantáneamente en energía elástica de compresión del líquido y dilatación radial de la pared del tubo, generando una onda de sobrepresión +ΔP (y luego una onda de depresión −ΔP que puede causar cavitación y colapso por aplastamiento) que viaja ida y vuelta a gran velocidad (celeridad a).\n• v₀: velocidad media inicial del agua en la tubería antes de la maniobra [m/s].\n• ΔP: incremento máximo de presión por golpe de ariete (sobrepresión de Joukowsky) [Pa o kPa]; se SUMA a la presión estática/operación normal P₀.\n• ΔH = ΔP/γ = (a·v₀)/g: sobrepresión expresada en metros de columna de agua [m].\n• a (o c): celeridad o velocidad de propagación de la onda elástica de presión a lo largo de la tubería [m/s] (en agua libre ≈ 1425 m/s; en tuberías de acero ≈ 900–1200 m/s; en PVC/PEAD flexibles baja a ≈ 250–450 m/s, reduciendo enormemente el golpe de ariete!).\n• K_agua: módulo de elasticidad volumétrica (compresibilidad) del agua [Pa; ≈ 2.15–2.2×10⁹ Pa].\n• E, D, e: módulo de elasticidad de la pared del tubo [Pa], diámetro interior [m] y espesor de pared [m].\n• L: longitud de la tubería desde el depósito/fuente hasta la válvula [m].\n• T_c = 2·L / a: tiempo crítico o fase de la tubería (tiempo que tarda la onda de presión en ir desde la válvula hasta el tanque y regresar reflejada a la válvula) [s].\n• t_c: tiempo real de cierre de la válvula [s].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nAplicando la conservación de cantidad de movimiento a un frente de onda que avanza aguas arriba con celeridad a frenando el agua de velocidad v₀ a 0: la fuerza neta −ΔP·A iguala la tasa de cambio de momentum −(ρ·A·a)·v₀ ⇒ ΔP = ρ·a·v₀ (ecuación de Joukowsky-Allievi, 1898), o en carga ΔH = a·v₀/g. Considerando simultáneamente la compresibilidad del agua (K_agua) y el estiramiento circunferencial elástico de la pared del tubo (E, D, e) se deduce la celeridad: a = √(K_agua/ρ) / √[1 + (K_agua/E)·(D/e)·c₁], donde c₁ ≈ 1 (o 1 − ν² según anclaje).\nClasificación del cierre:\n• Cierre RÁPIDO o BRUSCO (t_c ≤ T_c = 2L/a): la válvula termina de cerrarse antes de que regrese la onda negativa de alivio desde el tanque, por lo que se desarrolla el 100% de la sobrepresión máxima de Joukowsky ΔH_max = a·v₀/g.\n• Cierre LENTO (t_c > T_c = 2L/a): la onda reflejada alivia parcialmente la presión mientras la válvula aún se está cerrando; una estimación clásica preliminar es la fórmula de Michaud: ΔH_lento ≈ (2·L·v₀) / (g·t_c) = ΔH_max · (T_c / t_c).\nHipótesis obligatorias:\n• Comportamiento elástico lineal de la tubería y del fluido, sin separación de columna (cavitación) y fricción despreciable en el cálculo básico de Joukowsky.\n• Cierre lineal efectivo de la válvula (en la práctica, la mayoría del caudal se corta en el último 20% de carrera de la válvula!).\nCuándo falla el modelo: si la onda de depresión negativa cae por debajo de la presión de vapor P_v (separación de columna líquida y colapso violento que supera Joukowsky), o en redes complejas ramificadas/bombeo con inercia rotacional (requieren método de las características en software transitorio).\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• La presión MÁXIMA total de diseño de la tubería es P_max = P_operacion + ΔP (y carga máxima H_max = H_est + ΔH); la presión MÍNIMA de la onda de retorno es P_min = P_operacion − ΔP (si cae por debajo de P_v hay riesgo de colapso por vacío en tuberías de pared delgada!).\n• Regla de oro en diseño: NUNCA sobrepases velocidades v₀ > 2.0–2.5 m/s en líneas largas de conducción, porque ΔH es directamente proporcional a v₀ (bajar v₀ a la mitad reduce el golpe de ariete a la mitad).\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Extrae L, D, e, v₀ (o calcula v₀ = Q/A) y el tiempo de cierre real t_c de la válvula.\n2) Si no te dan la celeridad a directamente, calcúlala con a = √(K_agua/ρ) / √[1 + (K_agua/E)·(D/e)] (asegurando K_agua y E en las mismas unidades, ej. GPa/GPa, y D y e en las mismas unidades, ej. mm/mm).\n3) Calcula el tiempo crítico T_c = 2L/a y COMPÁRALO con t_c:\n   - Si t_c ≤ T_c ⇒ cierre RÁPIDO ⇒ ΔH = (a·v₀)/g y ΔP = ρ·a·v₀.\n   - Si t_c > T_c ⇒ cierre LENTO ⇒ usa Michaud ΔH = (2·L·v₀)/(g·t_c).\n4) Suma ΔP (o ΔH) a la presión estática/inicial P₀ para obtener la presión TOTAL que debe resistir la tubería (clase de tubo RD o PN).\n5) Revisa también P_min = P₀ − ΔP para detectar riesgo de vacío/cavitación.",
        "formulas": [
          {
            "nombre": "Ecuación de Joukowsky (cierre rápido), tiempo crítico y fórmula de Michaud (cierre lento)",
            "expresion": "ΔP = ρ · a · v₀  [Pa]   |   ΔH = (a · v₀) / g  [m]   |   T_c = (2 · L) / a  [s]\nSi t_c ≤ T_c (rápido): ΔH = a·v₀/g   |   Si t_c > T_c (lento, Michaud): ΔH ≈ (2 · L · v₀) / (g · t_c)",
            "variables": "ΔP: sobrepresión [Pa; ÷1000 para kPa]; ΔH: sobrepresión en carga de agua [m]; ρ = 1000 kg/m³; a: celeridad de onda [m/s]; v₀: velocidad inicial [m/s]; g = 9.81 m/s²; L: longitud de la conducción [m]; T_c: tiempo crítico [s]; t_c: tiempo real de cierre [s].",
            "equivalenciaIngles": "ρ = 1.94 slug/ft³; a y v₀ en ft/s; g = 32.174 ft/s²; L en ft ⇒ ΔH en ft y ΔP = ρ·a·v₀ en psf (÷144 para psi)."
          },
          {
            "nombre": "Celeridad de onda elástica en tubería (fórmula de Allievi / Korteweg)",
            "expresion": "a = a₀ / √[ 1 + (K_agua / E) · (D / e) ]   |   a₀ = √(K_agua / ρ) ≈ 1425–1480 m/s",
            "variables": "a: celeridad real en la tubería [m/s]; a₀: velocidad del sonido en agua sin confinar [m/s]; K_agua ≈ 2.15 GPa; E: módulo de elasticidad del tubo [GPa; acero ≈ 200, hierro dúctil ≈ 170, concreto ≈ 25, PVC ≈ 2.8–3.0]; D/e: relación diámetro interior a espesor de pared [adim.].",
            "equivalenciaIngles": "a₀ ≈ 4,720 ft/s; K_agua ≈ 315,000 psi; E en psi; D y e en in ⇒ a en ft/s."
          }
        ],
        "trampaExamen": "• Aplicar Joukowsky sin comparar t_c contra T_c = 2L/a (o olvidar el factor 2 en T_c = 2L/a, que corresponde a ida Y vuelta de la onda).\n• Reportar ΔP como la presión total en la tubería olvidando SUMAR la presión inicial de operación P₀ (P_max = P₀ + ΔP).\n• Confundir la velocidad del agua v₀ (~1–3 m/s) con la celeridad de la onda a (~300–1200 m/s): ¡la onda viaja cientos de veces más rápido que el agua!\n• Mezclar unidades en K_agua/E (Pa vs GPa) o en D/e (m vs mm) al calcular la celeridad a.\n• Pensar que una tubería de acero más rígida reduce el golpe de ariete: al contrario, mayor E hace crecer a y AUMENTA la sobrepresión ΔP (aunque el acero también resiste mayor presión interna).",
        "aplicacionLab": "El golpe de ariete es una de las principales causas de rotura de líneas de conducción de agua potable y plantas de bombeo en México (CONAGUA Manual MAPAS de Transitorios Hidráulicos). En obra civil se mitiga instalando válvulas de cierre lento, válvulas de alivio rápido, cámaras de aire (tanques hidroneumáticos), torres de oscilación (chimeneas de equilibrio en hidroeléctricas) y válvulas admisoras/expulsoras de aire para evitar colapso por depresión. En el Laboratorio de Hidráulica del CUCEI se registra el pulso transitorio de presión mediante transductores piezoeléctricos al cerrar una válvula solenoide. Bibliografía: Sotelo Ávila (Vol. 1, Cap. 10), Streeter & Wylie (Cap. 12), Mott (Cap. 12)."
      },
      "ejemploResuelto": {
        "titulo": "Sobrepresión máxima en tubería de acero",
        "enunciado": "Una tubería de acero (a = 1,000 m/s) conduce agua a v₀ = 1.50 m/s y sufre un cierre instantáneo de válvula. Calcula ΔP (kPa) y ΔH (mca).",
        "datos": [
          "ρ = 1,000 kg/m³",
          "a = 1,000 m/s",
          "v₀ = 1.50 m/s, g = 9.81 m/s²"
        ],
        "pasos": [
          "Sobrepresión en Pascales: ΔP = ρ · a · v₀ = 1,000 × 1,000 × 1.50 = 1,500,000 Pa = 1,500 kPa.",
          "Equivalente en columna de agua: ΔH = (1,000 × 1.50) / 9.81 = 152.9 mca (¡más de 15 atmósferas extra!)."
        ],
        "resultadoFinal": "ΔP = 1,500 kPa   |   ΔH = 152.9 mca"
      },
      "ejercicios": [
        {
          "id": "hid-t9-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Sobrepresión de Joukowsky en tubería de PVC",
          "enunciado": "Por una línea de PVC (a = 420 m/s) circula agua a v₀ = 2.0 m/s y se produce un cierre rápido de válvula.",
          "datos": [
            "ρ = 1,000 kg/m³",
            "a = 420 m/s",
            "v₀ = 2.0 m/s"
          ],
          "pregunta": "Calcula la sobrepresión de Joukowsky ΔP en kPa.",
          "unidad": "kPa",
          "respuestaCorrecta": 840,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 5,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "ΔP = ρ · a · v₀."
            },
            {
              "nivel": 2,
              "titulo": "Unidades",
              "texto": "Con ρ = 1,000 kg/m³ resulta en Pa; divide entre 1,000 para kPa."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "1,000 × 420 × 2.0 / 1,000 = 840 kPa."
            }
          ],
          "solucion": [
            "ΔP = 1,000 × 420 × 2.0 = 840,000 Pa = 840.0 kPa."
          ]
        },
        {
          "id": "hid-t9-e2",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Tiempo crítico de cierre de válvula",
          "enunciado": "Una conducción de L = 1,200 m tiene una celeridad de onda de presión a = 800 m/s.",
          "datos": [
            "L = 1,200 m",
            "a = 800 m/s"
          ],
          "pregunta": "Calcula el tiempo crítico de cierre T_c en segundos (s).",
          "unidad": "s",
          "respuestaCorrecta": 3,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.05,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "T_c = 2·L / a."
            },
            {
              "nivel": 2,
              "titulo": "Sentido físico",
              "texto": "Es el tiempo de ida y vuelta de la onda entre válvula y depósito."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "2 × 1,200 / 800."
            }
          ],
          "solucion": [
            "T_c = (2 × 1,200) / 800 = 3.0 s."
          ]
        },
        {
          "id": "hid-t9-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Control práctico del golpe de ariete",
          "enunciado": "En una línea de conducción de acero de 1.5 km con velocidades altas se detecta riesgo severo de golpe de ariete al apagarse la bomba o cerrarse una válvula.",
          "datos": [
            "ΔP = ρ · a · v₀",
            "Cierre rápido si t_c ≤ 2L/a"
          ],
          "pregunta": "¿Qué medidas reducen efectivamente la sobrepresión del golpe de ariete?",
          "opciones": [
            {
              "id": "a",
              "texto": "Cerrar la válvula lo más rápido posible (en menos de 0.5 s)."
            },
            {
              "id": "b",
              "texto": "Aumentar el tiempo de cierre t_c >> 2L/a, limitar v₀, usar tuberías más flexibles o instalar cámara de aire / válvula de alivio."
            },
            {
              "id": "c",
              "texto": "Reducir el diámetro para aumentar v₀."
            },
            {
              "id": "d",
              "texto": "Aumentar la rigidez de las paredes para elevar a."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Variables clave",
              "texto": "Menor v₀ y menor a reducen ΔP directamente."
            },
            {
              "nivel": 2,
              "titulo": "Maniobra lenta",
              "texto": "Un cierre lento (t_c > 2L/a) evita que se acumule toda la onda máxima."
            },
            {
              "nivel": 3,
              "titulo": "Protección",
              "texto": "Cámaras hidroneumáticas y válvulas de alivio amortiguan el pico."
            }
          ],
          "solucion": [
            "Cerrar lentamente (t_c > 2L/a), controlar v₀ e instalar dispositivos amortiguadores mitigan el golpe de ariete. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t9-q1",
          "pregunta": "Entre acero rígido y PVC flexible con la misma velocidad v₀, ¿en cuál es MENOR la sobrepresión de Joukowsky?",
          "opciones": [
            "En PVC, porque su elasticidad reduce la celeridad a.",
            "En acero.",
            "En ambos es idéntica.",
            "No depende del material del tubo."
          ],
          "correcta": 0,
          "explicacion": "Las paredes elásticas del PVC absorben parte de la onda, bajando la celeridad a."
        },
        {
          "id": "hid-t9-q2",
          "pregunta": "Un cierre se clasifica como \"rápido\" (sobrepresión total) cuando el tiempo de cierre t_c cumple:",
          "opciones": [
            "t_c ≤ 2L/a",
            "t_c > 10L/a",
            "t_c = L/v₀",
            "t_c > 60 s"
          ],
          "correcta": 0,
          "explicacion": "Si la válvula se cierra antes de que vuelva la onda reflejada (2L/a), se alcanza el pico máximo."
        },
        {
          "id": "hid-t9-q3",
          "pregunta": "Además de sobrepresiones positivas, el golpe de ariete también puede generar:",
          "opciones": [
            "Presiones subatmosféricas (depresión/vacío) capaces de colapsar el tubo.",
            "Aumento de gravedad.",
            "Cambio de viscosidad a cero.",
            "Congelamiento instantáneo."
          ],
          "correcta": 0,
          "explicacion": "La onda negativa tras un paro de bomba puede provocar cavitación y aplastamiento de la tubería."
        }
      ]
    },
    {
      "id": "hid-t10",
      "numero": 10,
      "titulo": "Bombeo básico (curva del sistema y NPSH)",
      "resumen": "Curva característica bomba vs. sistema, punto de operación, cavitación y carga neta positiva de succión (NPSH).",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Curva de bomba y curva del sistema con punto de operación\"><line x1=\"55\" y1=\"130\" x2=\"345\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><line x1=\"55\" y1=\"18\" x2=\"55\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.8\"/><path d=\"M55 34 Q185 38 308 118\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"2.6\"/><path d=\"M55 96 Q175 94 318 26\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.6\"/><circle cx=\"215\" cy=\"70\" r=\"5\" fill=\"#10b981\"/><line x1=\"215\" y1=\"70\" x2=\"215\" y2=\"130\" stroke=\"#10b981\" stroke-dasharray=\"4 3\"/><line x1=\"55\" y1=\"70\" x2=\"215\" y2=\"70\" stroke=\"#10b981\" stroke-dasharray=\"4 3\"/><text x=\"38\" y=\"26\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">H</text><text x=\"335\" y=\"144\" fill=\"#cbd5e1\" font-size=\"11\" font-family=\"monospace\">Q</text><text x=\"64\" y=\"34\" fill=\"#7dd3fc\" font-size=\"10\" font-family=\"monospace\">Curva Bomba</text><text x=\"234\" y=\"34\" fill=\"#fcd34d\" font-size=\"10\" font-family=\"monospace\">Curva Sistema</text><text x=\"224\" y=\"76\" fill=\"#6ee7b7\" font-size=\"10.5\" font-family=\"monospace\">Punto Operación</text><text x=\"62\" y=\"108\" fill=\"#fbbf24\" font-size=\"10\" font-family=\"monospace\">H_est</text></svg>",
      "pieDiagrama": "El punto de operación (Q_op, H_op) es la intersección entre la curva de la bomba y la del sistema.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nSeleccionar una bomba centrífuga para abastecer un edificio, un tanque elevado o un acueducto exige emparejar dos realidades físicas: lo que el sistema de tuberías DEMANDA (la Curva del Sistema H_sist vs. Q) y lo que la bomba ENTREGA (la Curva Característica H_B vs. Q proporcionada por el fabricante). El punto donde ambas curvas se cruzan es el PUNTO DE OPERACIÓN real (Q_op, H_op). Además, en el lado de SUCCIÓN debe verificarse obligatoriamente la condición contra CAVITACIÓN (NPSH): si la presión absoluta en el ojo del impulsor cae hasta la presión de vapor del agua P_v, el agua \"hierve\" en frío formando burbujas que al implosionar destruyen el impulsor metálico.\n• H_est = z₂ − z₁: carga estática total (desnivel geométrico neto que debe vencerse entre el nivel de agua de succión y el de descarga, más (P₂−P₁)/γ si hay tanques presurizados) [m].\n• H_sist(Q) = H_est + K·Q²: carga dinámica total que requiere la tubería para transportar un gasto Q (parábola que arranca en H_est cuando Q = 0) [m].\n• NPSH_d (o CNPA_disponible): Carga Neta Positiva de Succión DISPONIBLE, energía absoluta por encima de la presión de vapor que llega realmente al ojo de succión de la bomba [m].\n• NPSH_r (o CNPA_requerido): valor mínimo exigido por el diseño interno de la bomba (dado por el fabricante en sus curvas) [m].\n• P_atm / γ: carga atmosférica local [m] (¡en Guadalajara a 1,560 msnm vale solo ~8.60 m, NO 10.33 m del nivel del mar!).\n• P_v / γ: carga de presión de vapor del agua según su temperatura [m] (a 20 °C ≈ 0.24 m; a 60 °C ≈ 2.03 m; a 80 °C ≈ 4.83 m).\n• h_s: altura geométrica de succión (distancia vertical entre el nivel del agua en el cárcamo y el eje de la bomba) [m].\n• h_fs: pérdidas totales (primarias + pichancha/check + codos) EXCLUSIVAMENTE en la tubería de SUCCIÓN [m].\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nCurva del sistema: despejando H_B de la Ecuación General de la Energía entre los depósitos 1 y 2 (con v₁ ≈ v₂ ≈ 0): H_B = (z₂ − z₁) + (P₂ − P₁)/γ + h_L(Q) = H_est + K·Q², donde K engloba fricción y accesorios de succión y descarga.\nFórmula de NPSH_d: aplicando la Ecuación de la Energía en presiones ABSOLUTAS entre la superficie libre del cárcamo de succión (P_abs = P_atm, v ≈ 0) y la brida de succión de la bomba (z = ±h_s, pérdida h_fs), y restando la carga de presión de vapor P_v/γ resulta: NPSH_d = (P_atm/γ) ± h_s − h_fs − (P_v/γ).\nPara evitar cavitación DEBE cumplirse estrictamente: NPSH_d > NPSH_r (en práctica de ingeniería civil se exige un margen de seguridad: NPSH_d ≥ NPSH_r + 0.5 a 1.0 m).\nBombas múltiples: dos bombas idénticas en PARALELO suman sus caudales a la misma carga (2Q a igual H_B); en SERIE suman sus cargas al mismo caudal (2H_B a igual Q).\nHipótesis obligatorias:\n• Operación en régimen permanente, líquido homogéneo libre de aire disuelto excesivo y temperatura uniforme.\n• Leyes de afinidad (si varía la velocidad N o el diámetro del impulsor): Q ∝ N, H ∝ N², P_eje ∝ N³.\nCuándo falla el modelo: si el agua bombea a alta temperatura (P_v se dispara), si hay obstrucción parcial en la pichancha/colador (h_fs crece y detona cavitación), o si se opera muy lejos del Punto de Mejor Eficiencia (BEP), generando recirculación y vibración.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Signo de h_s en NPSH_d (¡CRÍTICO!):\n  - Succión NEGATIVA (bomba ARRIBA del nivel del agua, aspirando hacia arriba): se RESTA (−h_s), reduciendo peligrosamente el NPSH_d.\n  - Succión POSITIVA o AHOGADA (bomba ABAJO del nivel del agua del cárcamo): se SUMA (+h_s), protegiendo contra cavitación!\n• Altura máxima teórica de aspiración en Guadalajara (~1,560 msnm): incluso sin pérdidas ni vapor sería ~8.6 m, y en práctica nunca conviene superar 3–4 m de succión negativa.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Identifica si te piden (a) punto de operación / potencia de bombeo o (b) verificación contra cavitación (NPSH_d vs. NPSH_r) / altura máxima de succión h_s,max.\n2) Para la curva del sistema, separa cuidadosamente H_est (desnivel geométrico) de K·Q² (pérdidas totales de succión + descarga) y encuentra el cruce con la curva H_B(Q) de la bomba.\n3) Para NPSH_d, verifica la ALTITUD del sitio (nivel del mar P_atm/γ = 10.33 m vs. Guadalajara ≈ 8.60 m) y la TEMPERATURA del agua para usar el P_v/γ correcto.\n4) Determina con un croquis si la bomba está ARRIBA del nivel del agua (−h_s) o ABAJO del nivel del agua (+h_s), y asegúrate de incluir SOLO las pérdidas del tramo de SUCCIÓN h_fs (jamás las de descarga!).\n5) Verifica NPSH_d > NPSH_r (o despeja h_s,max = P_atm/γ − h_fs − P_v/γ − NPSH_r).",
        "formulas": [
          {
            "nombre": "Curva del sistema, punto de operación y potencia de bombeo",
            "expresion": "H_sist(Q) = H_est + K · Q²   |   En operación: H_B(Q_op) = H_sist(Q_op)   |   P_eje = (γ · Q_op · H_op) / η",
            "variables": "H_est: carga estática neta [m]; K: resistencia hidráulica total (succión + descarga) [s²/m⁵]; Q_op: caudal real de operación [m³/s]; H_op: carga dinámica total (CDT/TDH) [m]; η: eficiencia de la bomba en Q_op [0 < η < 1].",
            "equivalenciaIngles": "H en ft, Q en gpm o cfs; HP_eje = (Q_gpm · H_ft · S) / (3960 · η)."
          },
          {
            "nombre": "Condición contra cavitación (NPSH disponible vs. requerido) y altura máxima de succión",
            "expresion": "NPSH_d = (P_atm / γ) ± h_s − h_fs − (P_v / γ) > NPSH_r\nSucción negativa máxima: h_s,max = (P_atm / γ) − h_fs − (P_v / γ) − NPSH_r",
            "variables": "NPSH_d, NPSH_r: carga neta positiva de succión disponible y requerida [m]; P_atm/γ: carga atmosférica local [m; 10.33 m a 0 msnm, ~8.60 m en Guadalajara]; +h_s si bomba ahogada (bajo el agua), −h_s si bomba arriba del agua [m]; h_fs: pérdidas SOLO en la succión [m]; P_v/γ: carga de presión de vapor [m].",
            "equivalenciaIngles": "Todos los términos en pies [ft] (P_atm/γ ≈ 33.9 ft a nivel del mar; P_v/γ ≈ 0.78 ft a 68 °F)."
          }
        ],
        "trampaExamen": "• Poner signo +h_s cuando la bomba está ARRIBA del nivel del cárcamo (succión negativa): en ese caso el signo es −h_s porque el agua debe subir perdiendo presión!\n• Incluir las pérdidas de la tubería de DESCARGA dentro de h_fs al calcular NPSH_d: la cavitación ocurre en la entrada (succión), así que solo cuentan las pérdidas h_fs antes de la bomba!\n• Usar P_atm/γ = 10.33 m (nivel del mar) cuando el problema especifica una ciudad de altitud como Guadalajara (1560 msnm, ~8.6 m) o CDMX (2240 msnm, ~7.9 m).\n• Pensar que poner dos bombas en paralelo duplica el gasto real en la tubería: como la curva del sistema sube cuadráticamente (K·Q²), el nuevo punto de operación da menos de 2Q_op!\n• Confundir presión de vapor con presión manométrica (NPSH trabaja obligatoriamente en términos absolutos).",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI se levantan las curvas reales H-Q, potencia y eficiencia de bombas centrífugas trabajando individualmente, en serie y en paralelo, y se observa el inicio acústico y visual de cavitación al estrangular la válvula de succión. En Ingeniería Civil se aplica directamente en diseño de cárcamos de bombeo de agua potable y cárcamos de tormenta (SIAPA / CONAGUA MAPAS), donde colocar bombas sumergibles o ahogadas (+h_s) y tuberías de succión cortas y de diámetro mayor que la descarga evita fallas prematuras por cavitación. Bibliografía: Sotelo Ávila (Vol. 1, Cap. 11), Streeter & Wylie (Cap. 9), Mott (Cap. 13)."
      },
      "ejemploResuelto": {
        "titulo": "Carga del sistema a un gasto de diseño",
        "enunciado": "Un sistema eleva agua un desnivel estático H_est = 18.0 m con pérdidas h_L = 4,000·Q² (Q en m³/s). Calcula la carga dinámica total requerida para Q = 40 L/s.",
        "datos": [
          "H_est = 18.0 m",
          "K = 4,000 s²/m⁵",
          "Q = 40 L/s = 0.040 m³/s"
        ],
        "pasos": [
          "Evaluamos las pérdidas dinámicas: h_L = 4,000 × (0.040)² = 4,000 × 0.0016 = 6.40 m.",
          "Sumamos la carga estática: H_sist = 18.0 + 6.40 = 24.40 m."
        ],
        "resultadoFinal": "H_sist = 24.40 m"
      },
      "ejercicios": [
        {
          "id": "hid-t10-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Punto sobre la curva del sistema",
          "enunciado": "Un bombeo tiene H_est = 20.0 m y pérdidas h_L = 5,000·Q² (Q en m³/s).",
          "datos": [
            "H_est = 20.0 m",
            "K = 5,000 s²/m⁵",
            "Q = 40 L/s = 0.040 m³/s"
          ],
          "pregunta": "Calcula la carga total del sistema H_sist en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 28,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.2,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "H_sist = H_est + K·Q²."
            },
            {
              "nivel": 2,
              "titulo": "Q²",
              "texto": "(0.040)² = 0.0016."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "20.0 + 5,000 × 0.0016 = 20.0 + 8.0."
            }
          ],
          "solucion": [
            "h_L = 5,000 × 0.0016 = 8.0 m; H_sist = 20.0 + 8.0 = 28.0 m."
          ]
        },
        {
          "id": "hid-t10-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "NPSH disponible en Guadalajara (altitud 1,560 msnm)",
          "enunciado": "Una bomba en Guadalajara (P_atm/γ = 8.65 m) succiona agua a 20 °C (P_v/γ = 0.24 m) ubicada h_s = 2.50 m arriba del espejo del cárcamo, con pérdidas en succión h_fs = 0.91 m.",
          "datos": [
            "P_atm/γ = 8.65 m",
            "h_s = 2.50 m (succión negativa)",
            "h_fs = 0.91 m",
            "P_v/γ = 0.24 m"
          ],
          "pregunta": "Calcula el NPSH disponible (NPSH_d) en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 5,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.1,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Ecuación",
              "texto": "NPSH_d = P_atm/γ − h_s − h_fs − P_v/γ."
            },
            {
              "nivel": 2,
              "titulo": "Signo de h_s",
              "texto": "Como la bomba está arriba del nivel de agua, h_s se RESTA."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "8.65 − 2.50 − 0.91 − 0.24."
            }
          ],
          "solucion": [
            "NPSH_d = 8.65 − 2.50 − 0.91 − 0.24 = 5.00 m."
          ]
        },
        {
          "id": "hid-t10-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Prevención de cavitación en estaciones de bombeo",
          "enunciado": "Una bomba recién instalada en obra vibra fuertemente y suena como si pasara grava por el impulsor (cavitación severa).",
          "datos": [
            "Condición segura: NPSH_d > NPSH_r"
          ],
          "pregunta": "¿Qué acción física incrementa el NPSH disponible y elimina la cavitación?",
          "opciones": [
            {
              "id": "a",
              "texto": "Colocar la bomba más arriba respecto al espejo del cárcamo."
            },
            {
              "id": "b",
              "texto": "Bajar la bomba (trabajar en succión ahogada), ampliar diámetro de succión y reducir codos/pérdidas en la línea de succión."
            },
            {
              "id": "c",
              "texto": "Calentar el agua para elevar P_v."
            },
            {
              "id": "d",
              "texto": "Estrangular parcialmente una válvula en la tubería de succión."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Efecto de altura",
              "texto": "Reducir h_s (o hacerla positiva sumergiendo la bomba) aumenta NPSH_d."
            },
            {
              "nivel": 2,
              "titulo": "Pérdidas h_fs",
              "texto": "Tubos cortos, anchos y sin estrangulamientos minimizan h_fs."
            },
            {
              "nivel": 3,
              "titulo": "Temperatura",
              "texto": "Agua más caliente aumenta P_v y EMPEORA la cavitación."
            }
          ],
          "solucion": [
            "Bajar el nivel de instalación de la bomba y minimizar pérdidas en succión aumentan NPSH_d. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t10-q1",
          "pregunta": "¿Qué sucede si conectas dos bombas idénticas en PARALELO?",
          "opciones": [
            "Para igual carga H, se duplica el caudal disponible.",
            "Se duplica la carga máxima con igual caudal.",
            "Se cancela el flujo.",
            "Baja la presión atmosférica."
          ],
          "correcta": 0,
          "explicacion": "Bombas en paralelo suman caudales (Q); bombas en serie suman cargas (H)."
        },
        {
          "id": "hid-t10-q2",
          "pregunta": "¿Por qué nunca debe regularse el caudal cerrando parcialmente una válvula en la tubería de SUCCIÓN?",
          "opciones": [
            "Porque incrementa h_fs, desploma NPSH_d y provoca cavitación.",
            "Porque aumenta demasiado la eficiencia.",
            "Porque reduce el peso del agua.",
            "No tiene ningún efecto."
          ],
          "correcta": 0,
          "explicacion": "La regulación de caudal siempre se hace del lado de la DESCARGA (o con variador de frecuencia)."
        },
        {
          "id": "hid-t10-q3",
          "pregunta": "Al aumentar la altitud sobre el nivel del mar (por ejemplo, de Puerto Vallarta a Guadalajara), el NPSH disponible:",
          "opciones": [
            "Aumenta.",
            "Disminuye al bajar la presión atmosférica.",
            "No cambia.",
            "Se vuelve infinito."
          ],
          "correcta": 1,
          "explicacion": "Menor presión atmosférica reduce el término P_atm/γ."
        }
      ]
    },
    {
      "id": "hid-t11",
      "numero": 11,
      "titulo": "Curvas de remanso y transiciones en canales abiertos",
      "resumen": "Energía específica E, tirante crítico yc, perfiles de flujo gradualmente variado (M1, M2, S1, S2) y transiciones.",
      "svg": "<svg viewBox=\"0 0 380 155\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"Curva de remanso M1 aguas arriba de un vertedor en canal suave\"><line x1=\"25\" y1=\"120\" x2=\"325\" y2=\"132\" stroke=\"#94a3b8\" stroke-width=\"3\"/><line x1=\"25\" y1=\"74\" x2=\"310\" y2=\"86\" stroke=\"#38bdf8\" stroke-dasharray=\"5 3\" stroke-width=\"1.6\"/><line x1=\"25\" y1=\"98\" x2=\"310\" y2=\"110\" stroke=\"#f59e0b\" stroke-dasharray=\"4 3\" stroke-width=\"1.6\"/><path d=\"M25 74 Q190 74 312 42\" fill=\"none\" stroke=\"#10b981\" stroke-width=\"3\"/><rect x=\"312\" y=\"54\" width=\"14\" height=\"78\" fill=\"#64748b\"/><text x=\"34\" y=\"68\" fill=\"#7dd3fc\" font-size=\"10.5\" font-family=\"monospace\">y_n (normal)</text><text x=\"34\" y=\"94\" fill=\"#fcd34d\" font-size=\"10.5\" font-family=\"monospace\">y_c (crítico)</text><text x=\"195\" y=\"52\" fill=\"#6ee7b7\" font-size=\"11.5\" font-family=\"monospace\" font-weight=\"700\">Curva M1 (remanso)</text><text x=\"298\" y=\"34\" fill=\"#cbd5e1\" font-size=\"10\" font-family=\"monospace\">Presa</text></svg>",
      "pieDiagrama": "Perfil de remanso M1 en pendiente suave (y_n > y_c): el tirante crece suavemente al acercarse al obstáculo.",
      "teoria": {
        "enPalabrasSimples": "1. DEFINICIÓN FÍSICA EXACTA Y SIGNIFICADO DE CADA TÉRMINO:\nEn canales abiertos reales, la profundidad del agua y casi nunca permanece constante: al acercarse a una presa, un escalón en el fondo, un estrechamiento de pilares de puente o un cambio de pendiente, el tirante cambia progresivamente formando una CURVA DE REMANSO (Flujo Gradualmente Variado, FGV) o bruscamente en un RESALTO HIDRÁULICO (Flujo Rápidamente Variado, FRV). La herramienta clave para entender estas transiciones es la ENERGÍA ESPECÍFICA E, que mide la energía mecánica del flujo referida al FONDO del canal en vez de a un plano horizontal fijo.\n• E = y + v²/(2g): energía específica en una sección del canal [m], suma del tirante y (energía potencial respecto al fondo) más la carga de velocidad v²/(2g).\n• q = Q / b: gasto unitario (caudal por unidad de ancho en un canal rectangular) [m²/s = m³/(s·m)].\n• y_c: tirante crítico [m], profundidad a la cual la energía específica es MÍNIMA (E_min) para un gasto dado (equivale exactamente a Fr = 1). En canal rectangular: y_c = (q²/g)^(1/3) y E_min = 1.5·y_c.\n• y₁, y₂ (tirantes alternos): los DOS tirantes distintos que tienen exactamente la MISMA energía específica E > E_min (uno subcrítico y₁ > y_c y otro supercrítico y₂ < y_c).\n• y₁, y₂ (tirantes conjugados o secuentes): tirantes antes (supercrítico) y después (subcrítico) de un RESALTO HIDRÁULICO, ligados por conservación de fuerza específica (momentum), NO de energía (en un resalto se pierde energía ΔE = (y₂−y₁)³ / (4·y₁·y₂)!).\n• S₀ y S_f: pendiente del fondo del canal y pendiente de la línea de energía (fricción calculada con Manning para el tirante local y) [m/m].\n• dy/dx: tasa de variación del tirante a lo largo del canal [m/m] (si dy/dx > 0 el agua se remansa/sube; si dy/dx < 0 se abate/baja).\n\n2. DEDUCCIÓN / ORIGEN DEL MODELO, HIPÓTESIS Y LÍMITES DE VALIDEZ:\nEnergía específica mínima (flujo crítico): derivando E(y) = y + Q²/(2gA²) respecto a y usando dA/dy = T e igualando dE/dy = 0 se obtiene 1 − Q²·T/(g·A³) = 0 ⇒ Fr² = Q²·T/(g·A³) = 1. En canal rectangular (A = b·y, T = b, q = Q/b) se despeja directamente y_c = (q²/g)^(1/3) y E_min = y_c + y_c/2 = 1.5·y_c.\nEcuación dinámica del Flujo Gradualmente Variado (curvas de remanso): derivando la carga total H = z + y + v²/(2g) respecto a x, con dH/dx = −S_f, dz/dx = −S₀ y dE/dx = (1 − Fr²)·(dy/dx), se obtiene la EDO fundamental de remanso: dy/dx = (S₀ − S_f) / (1 − Fr²).\nClasificación de perfiles (Ven Te Chow): comparando el tirante normal y_n con y_c se clasifica la pendiente del canal: Suave M (y_n > y_c), Crítica C (y_n = y_c), Fuerte S (y_n < y_c), Horizontal H (S₀ = 0) y Adversa A (S₀ < 0). Según la zona en que cae el tirante real y (Zona 1: arriba de ambos; Zona 2: entre y_n y y_c; Zona 3: debajo de ambos) se determina el signo de dy/dx (ej. curva M1 detrás de una presa tiene y > y_n > y_c ⇒ dy/dx > 0, remanso ascendente asintótico a la horizontal).\nResalto hidráulico (ecuación de Bélanger en canal rectangular): igualando fuerza específica M = Q²/(gA) + ȳ·A antes y después resulta y₂/y₁ = ½·[√(1 + 8·Fr₁²) − 1].\nHipótesis obligatorias:\n• En transiciones cortas sin resalto (escalones suaves Δz o estrechamientos graduales): pérdidas despreciables (E₁ = E₂ + Δz) y distribución hidrostática de presiones.\n• En curvas de remanso: variación gradual de y (líneas de corriente casi paralelas) y fórmula de Manning válida localmente para evaluar S_f.\nCuándo falla el modelo: en un escalón demasiado alto (Δz > E₁ − E_min) o estrechamiento excesivo, el flujo se AHOGA (choking): no existe solución con el E₁ original y el nivel aguas arriba DEBE remansarse para aportar la energía faltante; en resaltos hidráulicos JAMÁS puede usarse E₁ = E₂ porque hay enorme disipación turbulenta.\n\n3. CONVENCIÓN DE SIGNOS Y RESTRICCIONES DE APLICACIÓN:\n• Transición de fondo con escalón Δz: si el fondo SUBE (+Δz), la energía específica disponible DISMINUYE (E₂ = E₁ − Δz); sorprendentemente, en flujo SUBCRÍTICO (Fr < 1) el nivel de agua BAJA sobre un escalón ascendente, mientras que en flujo SUPERCRÍTICO (Fr > 1) el nivel SUBE!\n• Dirección de cálculo de curvas de remanso (regla de control hidráulico): los perfiles SUBCRÍTICOS (ej. M1, M2) se calculan SIEMPRE de AGUAS ABAJO hacia AGUAS ARRIBA; los perfiles SUPERCRÍTICOS (ej. S2, S3, M3) se calculan SIEMPRE de AGUAS ARRIBA hacia AGUAS ABAJO.\n\n4. CÓMO LEER Y PLANTEAR EL PROBLEMA ANTES DE SUSTITUIR NÚMEROS:\n1) Calcula primero el gasto unitario q = Q/b (si es rectangular), el tirante crítico y_c = (q²/g)^(1/3), E_min = 1.5·y_c y el tirante normal y_n (con Manning) para saber si la pendiente es M (suave) o S (fuerte).\n2) Determina el régimen inicial comparando y₁ con y_c (o calculando Fr₁): y₁ > y_c es subcrítico, y₁ < y_c es supercrítico.\n3) Para un escalón Δz o cambio de ancho: calcula E₁ = y₁ + v₁²/(2g), obtén E₂ = E₁ − Δz y VERIFICA PRIMERO si E₂ ≥ E_min (si E₂ < E_min hay ahogamiento y se produce flujo crítico sobre el escalón). Luego elige la raíz de E₂ = y₂ + q²/(2gy₂²) en la MISMA rama (subcrítica o supercrítica) que el flujo de llegada.\n4) Para un resalto hidráulico: verifica Fr₁ > 1, calcula y₂ con Bélanger y luego la energía disipada ΔE = E₁ − E₂ = (y₂−y₁)³/(4·y₁·y₂).\n5) Para identificar un perfil de remanso (M1, M2, S1, etc.), ubica y respecto a y_n y y_c y comprueba el signo del numerador (S₀ − S_f) y del denominador (1 − Fr²) en dy/dx.",
        "formulas": [
          {
            "nombre": "Energía específica, tirante crítico y escalón de fondo (canal rectangular)",
            "expresion": "E = y + v² / (2g) = y + q² / (2·g·y²)   |   q = Q / b   |   y_c = (q² / g)^(1/3)   |   E_min = (3/2) · y_c\nTransición suave (sin pérdidas): E₁ = E₂ + Δz   |   Δz_max = E₁ − E_min",
            "variables": "E: energía específica [m]; y: tirante [m]; q: gasto unitario [m²/s]; y_c: tirante crítico [m]; E_min: energía específica mínima [m]; Δz: altura del escalón (+ si sube el fondo, − si baja) [m]; Δz_max: altura máxima antes de provocar ahogamiento [m].",
            "equivalenciaIngles": "q en ft²/s (cfs/ft); y, y_c, E, Δz en ft; g = 32.174 ft/s²."
          },
          {
            "nombre": "Ecuación dinámica del Flujo Gradualmente Variado (remanso) y Resalto Hidráulico",
            "expresion": "dy / dx = (S₀ − S_f) / (1 − Fr²)   |   S_f = [ (n · Q) / (A · R_h^(2/3)) ]²\nResalto (Bélanger): y₂ / y₁ = (1/2) · [ √(1 + 8 · Fr₁²) − 1 ]   |   ΔE = (y₂ − y₁)³ / (4 · y₁ · y₂)",
            "variables": "dy/dx: pendiente del perfil superficial respecto al fondo [m/m]; S₀: pendiente del fondo [m/m]; S_f: pendiente de fricción local [m/m]; Fr₁: Froude aguas arriba del resalto (> 1); y₁, y₂: tirantes conjugados [m]; ΔE: pérdida de energía disipada en el resalto [m].",
            "equivalenciaIngles": "S_f en Sistema Inglés usa n/1.486: S_f = [(n·Q)/(1.486·A·R_h^(2/3))]²; y₁, y₂, ΔE en ft."
          }
        ],
        "trampaExamen": "• Aplicar conservación de energía (E₁ = E₂) a través de un resalto hidráulico: ¡ERROR GRAVÍSIMO! El resalto disipa muchísima energía y se resuelve por cantidad de movimiento (Bélanger), NO por Bernoulli.\n• Elegir la raíz equivocada de la ecuación cúbica E₂ = y₂ + q²/(2gy₂²): sin un control crítico intermedio, un flujo subcrítico sobre un escalón suave sigue siendo subcrítico (y₂ > y_c, que además BAJA de tirante al subir el fondo!).\n• Usar y_c = (q²/g)^(1/3) en un canal TRAPECIAL o TRIANGULAR: esa fórmula simplificada es exclusiva de sección rectangular (en otras secciones se resuelve Q²·T/(g·A³) = 1).\n• Confundir tirantes alternos (misma energía E) con tirantes conjugados/secuentes (misma fuerza específica M en resalto).\n• Integrar una curva de remanso subcrítica (M1/M2) de aguas arriba hacia aguas abajo (el control está aguas abajo!).",
        "aplicacionLab": "En el Laboratorio de Hidráulica del CUCEI se generan perfiles M1 (compuerta/vertedor), M2 (caída libre), M3 y resaltos hidráulicos dentro del canal transparente de pendiente variable para medir y₁, y₂, longitud del resalto y disipación ΔE. En Ingeniería Civil mexicana es indispensable para diseñar tanques amortiguadores al pie de presas, modelar niveles de inundación en arroyos urbanos con HEC-RAS (curvas de remanso ante puentes y alcantarillas) y revisar socavación en pilas (CONAGUA / SICT). Bibliografía: Ven Te Chow (Caps. 3, 9, 10 y 15), Sotelo Ávila (Vol. 2), Streeter & Wylie (Cap. 10)."
      },
      "ejemploResuelto": {
        "titulo": "Tirante crítico y energía mínima en canal rectangular",
        "enunciado": "Un canal rectangular de b = 2.0 m conduce Q = 4.0 m³/s. Calcula el gasto unitario q, el tirante crítico y_c y la energía específica mínima E_min.",
        "datos": [
          "b = 2.0 m, Q = 4.0 m³/s",
          "g = 9.81 m/s²"
        ],
        "pasos": [
          "Gasto unitario: q = Q / b = 4.0 / 2.0 = 2.0 m²/s.",
          "Tirante crítico: y_c = (q² / g)^(1/3) = (2.0² / 9.81)^(1/3) = (0.4077)^(1/3) = 0.742 m.",
          "Energía específica mínima (canal rectangular): E_min = 1.5 · y_c = 1.5 × 0.742 = 1.113 m."
        ],
        "resultadoFinal": "y_c = 0.74 m   |   E_min = 1.11 m"
      },
      "ejercicios": [
        {
          "id": "hid-t11-e1",
          "tipo": "numerico",
          "dificultad": "Básico",
          "titulo": "Tirante crítico en canal rectangular",
          "enunciado": "Un canal rectangular de ancho b = 3.0 m transporta un gasto Q = 9.0 m³/s.",
          "datos": [
            "b = 3.0 m",
            "Q = 9.0 m³/s",
            "g = 9.81 m/s²"
          ],
          "pregunta": "Calcula el tirante crítico y_c en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 0.97,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.02,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Gasto unitario",
              "texto": "q = Q / b = 9.0 / 3.0 = 3.0 m²/s."
            },
            {
              "nivel": 2,
              "titulo": "Ecuación",
              "texto": "y_c = (q² / g)^(1/3)."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "(9.0 / 9.81)^(1/3) = (0.9174)^(1/3)."
            }
          ],
          "solucion": [
            "q = 3.0 m²/s; y_c = (9 / 9.81)^(1/3) = 0.972 m ≈ 0.97 m."
          ]
        },
        {
          "id": "hid-t11-e2",
          "tipo": "numerico",
          "dificultad": "Intermedio",
          "titulo": "Energía específica en flujo subcrítico",
          "enunciado": "El mismo canal rectangular (q = 3.0 m²/s) circula con tirante normal y = 1.50 m.",
          "datos": [
            "q = 3.0 m²/s",
            "y = 1.50 m",
            "g = 9.81 m/s²"
          ],
          "pregunta": "Calcula la energía específica E del flujo en metros (m).",
          "unidad": "m",
          "respuestaCorrecta": 1.7,
          "toleranciaPorcentaje": 2,
          "toleranciaAbsoluta": 0.03,
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Velocidad",
              "texto": "v = q / y = 3.0 / 1.50 = 2.0 m/s."
            },
            {
              "nivel": 2,
              "titulo": "Ecuación",
              "texto": "E = y + v²/(2g)."
            },
            {
              "nivel": 3,
              "titulo": "Cálculo",
              "texto": "1.50 + 4 / 19.62 = 1.50 + 0.204."
            }
          ],
          "solucion": [
            "v = 2.0 m/s; E = 1.50 + 2.0²/(2×9.81) = 1.704 m ≈ 1.70 m."
          ]
        },
        {
          "id": "hid-t11-e3",
          "tipo": "criterio",
          "dificultad": "Examen",
          "titulo": "Identificación de perfiles M1 y M2 en pendiente suave",
          "enunciado": "Un canal largo de pendiente suave (y_n > y_c) termina en una caída libre hacia un arroyo mucho más bajo.",
          "datos": [
            "Pendiente suave M: y_n > y_c",
            "Caída libre fuerza al flujo a pasar cerca de y_c al borde"
          ],
          "pregunta": "¿Qué perfil de flujo gradualmente variado se forma aguas arriba de la caída libre?",
          "opciones": [
            {
              "id": "a",
              "texto": "Perfil M1 (remanso creciente con y > y_n > y_c)."
            },
            {
              "id": "b",
              "texto": "Perfil M2 (curva de abatimiento descendente con y_n > y > y_c)."
            },
            {
              "id": "c",
              "texto": "Perfil S1 (pendiente fuerte)."
            },
            {
              "id": "d",
              "texto": "Flujo uniforme sin cambio de tirante."
            }
          ],
          "respuestaCorrecta": "b",
          "pistas": [
            {
              "nivel": 1,
              "titulo": "Tipo de pendiente",
              "texto": "y_n > y_c corresponde a la familia M (Mild)."
            },
            {
              "nivel": 2,
              "titulo": "Zona de tirante",
              "texto": "El tirante baja desde y_n hacia y_c (zona 2: entre y_n y y_c)."
            },
            {
              "nivel": 3,
              "titulo": "Conclusión",
              "texto": "Es una curva de abatimiento M2."
            }
          ],
          "solucion": [
            "En pendiente suave (M), el descenso del tirante entre y_n y y_c hacia una caída libre es un perfil M2. Opción correcta: (b)."
          ]
        }
      ],
      "quiz": [
        {
          "id": "hid-t11-q1",
          "pregunta": "¿Qué letra identifica a los perfiles de flujo gradualmente variado en un canal de pendiente suave (y_n > y_c)?",
          "opciones": [
            "S (Steep)",
            "M (Mild)",
            "C (Critical)",
            "A (Adverse)"
          ],
          "correcta": 1,
          "explicacion": "M = pendiente suave (Mild), S = fuerte (Steep), H = horizontal, A = adversa."
        },
        {
          "id": "hid-t11-q2",
          "pregunta": "En un flujo subcrítico (Fr < 1), el cálculo paso a paso de una curva de remanso debe iniciarse desde:",
          "opciones": [
            "Aguas abajo hacia aguas arriba.",
            "Aguas arriba hacia aguas abajo.",
            "Desde el centro del canal.",
            "Cualquier dirección indistintamente."
          ],
          "correcta": 0,
          "explicacion": "En régimen subcrítico las ondas viajan aguas arriba, por lo que la sección de control está aguas abajo."
        },
        {
          "id": "hid-t11-q3",
          "pregunta": "En un canal rectangular con flujo subcrítico que pasa sobre un pequeño escalón elevado en el fondo (Δz > 0), la superficie libre del agua:",
          "opciones": [
            "Sube.",
            "Desciende ligeramente (se abate para conservar E − Δz).",
            "Se detiene completamente.",
            "Desaparece."
          ],
          "correcta": 1,
          "explicacion": "En la rama subcrítica de la curva E–y, reducir la energía disponible E₂ = E₁ − Δz disminuye el tirante y₂."
        }
      ]
    }
  ]
});
