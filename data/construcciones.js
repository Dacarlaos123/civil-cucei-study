/* CivilCUCEI Study — Construcciones I (Libro Virtual: 10 capítulos) */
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
    'Libro virtual completo de obra civil: preliminares y trazo, cimentaciones superficiales, mampostería confinada, colados y cuantificación, excavaciones profundas y ademado, cimbras y descimbrado, recubrimientos y juntas, albañilería reforzada, acabados y rendimientos/destajos.',
  bibliografia: [
    'IMCYC — Procedimientos Generales de Construcción y Manual del Concreto en Obra.',
    'Normas Técnicas Complementarias para Diseño y Construcción de Estructuras de Mampostería y de Concreto.',
    'Suárez Salazar, C. — Costo y Tiempo en Edificación / Administración de Empresas Constructoras (Limusa).'
  ],
  temas: [
    /* ===================== CAPÍTULO 1 ===================== */
    {
      id: 'con-t1',
      numero: 1,
      titulo: 'Preliminares, trazo, nivelación y excavaciones (cubicación y taludes)',
      resumen: 'Limpieza, despalme, bancos de nivel, trazo con puentes/niveletas, cubicación de cepas y abundamiento.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sección trapecial de excavación de zanja con puentes de trazo"><line x1="20" y1="48" x2="105" y2="48" stroke="#94a3b8" stroke-width="2"/><line x1="275" y1="48" x2="360" y2="48" stroke="#94a3b8" stroke-width="2"/><polyline points="105,48 145,122 235,122 275,48" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="2.4"/><line x1="56" y1="26" x2="56" y2="48" stroke="#cbd5e1" stroke-width="3"/><line x1="324" y1="26" x2="324" y2="48" stroke="#cbd5e1" stroke-width="3"/><line x1="56" y1="30" x2="324" y2="30" stroke="#38bdf8" stroke-dasharray="5 3" stroke-width="1.6"/><text x="150" y="24" fill="#7dd3fc" font-size="10.5" font-family="monospace">Hilo de eje (puentes)</text><line x1="190" y1="48" x2="190" y2="122" stroke="#10b981" stroke-dasharray="4 3" stroke-width="1.8"/><text x="196" y="88" fill="#6ee7b7" font-size="11" font-family="monospace">h</text><text x="180" y="138" fill="#fbbf24" font-size="11" font-family="monospace">b</text><text x="160" y="64" fill="#cbd5e1" font-size="10.5" font-family="monospace">B (ancho sup.)</text><text x="275" y="96" fill="#fde68a" font-size="10" font-family="monospace">Talud</text></svg>`,
      pieDiagrama: 'Zanja ataludada con puentes de trazo retirados del borde y verificación de volumen suelto por abundamiento.',
      teoria: {
        enPalabrasSimples:
          'Antes de colar un solo metro de cimentación se limpia y despalma el terreno (retirando capa vegetal blanda) y se "dibuja" el plano a tamaño real usando puentes de madera e hilos a escuadra. Al excavar, el terreno natural se esponja (abundamiento), por lo que el volumen que acarrean los camiones siempre es mayor al hueco excavado.',
        formulas: [
          {
            nombre: 'Nivelación óptica y cubicación con abundamiento',
            expresion: 'HI = Cota_BN + Lec_Atrás   |   Cota_P = HI − Lec_Adelante   |   V_suelto = V_banco · (1 + %Abund)',
            variables: 'V_banco = [(B + b)/2] · h · L (m³); %Abund: típico 20%–35%. Camión de volteo estándar: 7 m³ o 14 m³.',
            equivalenciaIngles: 'Escuadra de obra 3-4-5: lados 3 m, 4 m y diagonal 5 m garantizan ángulo exacto de 90°.'
          }
        ],
        trampaExamen:
          'Pagar acarreos con el volumen en banco sin multiplicar por (1 + %Abund) o invertir signos de lectura atrás (+) y adelante (−).',
        aplicacionLab:
          'Fijar un Banco de Nivel (BN) inamovible y colocar los puentes al menos 1.0 m fuera del paño de excavación evita perder los ejes.'
      },
      ejemploResuelto: {
        titulo: 'Cubicación de cepa rectangular para zapata corrida',
        enunciado: 'Una cepa en suelo cohesivo firme mide 18.0 m de largo, 0.90 m de ancho y 1.10 m de profundidad, con 25% de abundamiento. Calcula V_banco, V_suelto y viajes en camión de 7 m³.',
        datos: ['L = 18.0 m, b = 0.90 m, h = 1.10 m', 'Abundamiento = 25% (1.25)', 'Capacidad de volteo = 7 m³'],
        pasos: [
          'Volumen en banco: V_banco = 18.0 × 0.90 × 1.10 = 17.82 m³.',
          'Volumen suelto: V_suelto = 17.82 × 1.25 = 22.28 m³.',
          'Viajes de camión: 22.28 / 7 = 3.18 → Se requieren 4 viajes (o 3 llenos + 1 parcial).'
        ],
        resultadoFinal: 'V_banco = 17.82 m³   |   V_suelto = 22.28 m³ (4 viajes de 7 m³)'
      },
      ejercicios: [
        {
          id: 'con-t1-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cubicación de zanja ataludada con abundamiento',
          enunciado: 'Zanja de L = 30.0 m, h = 2.0 m, plantilla b = 1.0 m y ancho superior B = 3.0 m, con abundamiento del 25%.',
          datos: ['L = 30.0 m, h = 2.0 m', 'b = 1.0 m, B = 3.0 m', 'Abundamiento = 25%'],
          pregunta: 'Calcula el volumen de material suelto a retirar en m³.',
          unidad: 'm³',
          respuestaCorrecta: 150.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 1.0,
          pistas: [
            { nivel: 1, titulo: 'Trapecio', texto: 'A = ((3.0 + 1.0)/2) × 2.0 = 4.0 m².' },
            { nivel: 2, titulo: 'Banco', texto: 'V_banco = 4.0 × 30 = 120 m³.' },
            { nivel: 3, titulo: 'Abundamiento', texto: '120 × 1.25.' }
          ],
          solucion: ['A = 4.0 m²; V_banco = 120 m³; V_suelto = 120 × 1.25 = 150.0 m³.']
        },
        {
          id: 'con-t1-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Nivelación diferencial con nivel óptico',
          enunciado: 'Desde BN = 100.000 m se lee lectura atrás = 1.425 m y lectura adelante en estaca P1 = 2.180 m.',
          datos: ['BN = 100.000 m', 'Lec_Atrás (+) = 1.425 m', 'Lec_Adelante (−) = 2.180 m'],
          pregunta: 'Calcula la cota de P1 en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 99.245,
          toleranciaPorcentaje: 0.2,
          toleranciaAbsoluta: 0.01,
          pistas: [
            { nivel: 1, titulo: 'HI', texto: 'HI = 100.000 + 1.425 = 101.425 m.' },
            { nivel: 2, titulo: 'Cota P1', texto: '101.425 − 2.180.' },
            { nivel: 3, titulo: 'Verificación', texto: 'Lectura mayor significa terreno más bajo que el BN.' }
          ],
          solucion: ['HI = 101.425 m → Cota_P1 = 101.425 − 2.180 = 99.245 m.']
        },
        {
          id: 'con-t1-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Buenas prácticas en trazo y seguridad de zanjas',
          enunciado: 'Inicias trazo y excavación de cepas de 1.80 m en arena suelta.',
          datos: ['h = 1.80 m en suelo arenoso suelto'],
          pregunta: '¿Qué procedimiento constructivo es correcto y seguro?',
          opciones: [
            { id: 'a', texto: 'Clavar los puentes al borde y excavar vertical sin ademe.' },
            { id: 'b', texto: 'Retirar los puentes fuera de la cepa, revisar escuadras (3-4-5 o diagonales) y ataludar o ademar las paredes.' },
            { id: 'c', texto: 'Apilar tierra excavada justo al filo de la cepa.' },
            { id: 'd', texto: 'Omitir el despalme.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Puentes', texto: 'Siempre fuera del paño para no derrumbarlos.' },
            { nivel: 2, titulo: 'Seguridad', texto: 'Más de 1.2–1.5 m en arena suelta exige talud o ademe.' },
            { nivel: 3, titulo: 'Sobrecarga', texto: 'Retirar material excavado al menos 0.6–1.0 m del borde.' }
          ],
          solucion: ['Puentes fuera del paño, escuadras verificadas y protección contra derrumbe son obligatorios. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t1-q1', pregunta: 'El despalme consiste en:', opciones: ['Pintar con cal.', 'Retirar la capa superficial de tierra vegetal y materia orgánica.', 'Colar la losa.', 'Habilitar varillas.'], correcta: 1, explicacion: 'La tierra vegetal es compresible y putrescible.' },
        { id: 'con-t1-q2', pregunta: 'Para comprobar que un rectángulo trazado está exactamente a 90° se verifica que:', opciones: ['Sus dos diagonales sean iguales.', 'Solo los lados cortos coincidan.', 'Tenga estacas azules.', 'Mida múltiplos de 5.'], correcta: 0, explicacion: 'Diagonales iguales garantizan ortogonalidad perfecta.' },
        { id: 'con-t1-q3', pregunta: '100 m³ en banco con 30% de abundamiento ocupan en camión:', opciones: ['70 m³', '100 m³', '130 m³', '160 m³'], correcta: 2, explicacion: '100 × 1.30 = 130 m³.' }
      ]
    },

    /* ===================== CAPÍTULO 2 ===================== */
    {
      id: 'con-t2',
      numero: 2,
      titulo: 'Cimentaciones superficiales (mampostería, zapatas, anclajes)',
      resumen: 'Cimientos de piedra braza, zapatas aisladas/corridas, plantilla pobre y anclaje de castillos.',
      svg: `<svg viewBox="0 0 380 160" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zapata aislada con plantilla y cimiento de piedra braza"><rect x="34" y="128" width="136" height="10" fill="#475569"/><path d="M34 128 H170 V106 L116 92 V32 H88 V92 L34 106 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><line x1="44" y1="118" x2="160" y2="118" stroke="#f59e0b" stroke-width="2.5"/><polyline points="94,30 94,116 74,116" fill="none" stroke="#10b981" stroke-width="2.2"/><polyline points="110,30 110,116 130,116" fill="none" stroke="#10b981" stroke-width="2.2"/><text x="48" y="152" fill="#bae6fd" font-size="10.5" font-family="monospace">Zapata + plantilla 5cm</text><polygon points="236,128 344,128 312,56 268,56" fill="#334155" stroke="#f59e0b" stroke-width="2"/><rect x="268" y="40" width="44" height="16" fill="#0f2942" stroke="#38bdf8" stroke-width="1.6"/><rect x="236" y="128" width="108" height="10" fill="#475569"/><text x="234" y="152" fill="#fcd34d" font-size="10.5" font-family="monospace">Piedra braza + dala</text><text x="278" y="34" fill="#7dd3fc" font-size="9.5" font-family="monospace">Dala</text></svg>`,
      pieDiagrama: 'Izquierda: zapata aislada con plantilla y anclajes a 90°. Derecha: cimiento trapecial de piedra braza + dala.',
      teoria: {
        enPalabrasSimples:
          'La cimentación es el "calzado" del edificio que reparte el peso sobre un área amplia del suelo. En vivienda tradicional se usan cimientos trapeciales de piedra braza con cadena de desplante o zapatas corridas; en edificios con columnas se usan zapatas aisladas, siempre sobre una plantilla de concreto pobre que mantiene limpio y protegido el acero.',
        formulas: [
          {
            nombre: 'Área de zapata aislada y cubicación de piedra braza',
            expresion: 'A_req = P_serv / q_adm   |   B = √A_req   |   V_mamp = [(B + b)/2] · h · L',
            variables: 'q_adm: capacidad admisible del suelo (kPa; 1 kg/cm² = 10 t/m² ≈ 98.1 kPa); recubrimiento libre contra terreno: 7.5 cm (5 cm sobre plantilla).',
            equivalenciaIngles: 'Proporción típica en mampostería de piedra braza: ~70–75% piedra sana cuatrapeada y 25–30% mortero.'
          }
        ],
        trampaExamen:
          'Colar zapatas directo sobre tierra sin plantilla pobre (f\'c = 100 kg/cm², 5 cm) o no dejar ganchos a 90° en los arranques de castillos y columnas.',
        aplicacionLab:
          'Antes de colar cimentación se revisan niveles de plantilla, calzas de recubrimiento, escuadras de castillos y limpieza del fondo de cepa.'
      },
      ejemploResuelto: {
        titulo: 'Zapata cuadrada con capacidad admisible en t/m²',
        enunciado: 'Una columna baja una carga total de servicio de 48 toneladas sobre un suelo con q_adm = 12 t/m². Determina el lado B de la zapata cuadrada.',
        datos: ['P_serv = 48 t', 'q_adm = 12 t/m²'],
        pasos: [
          'Área mínima en planta: A_req = P_serv / q_adm = 48 t / 12 t/m² = 4.00 m².',
          'Lado de zapata cuadrada: B = √4.00 = 2.00 m (zapata de 2.00 × 2.00 m).'
        ],
        resultadoFinal: 'Zapata de 2.00 m × 2.00 m'
      },
      ejercicios: [
        {
          id: 'con-t2-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cubicación de cimiento de piedra braza',
          enunciado: 'Cimiento corrido trapecial de piedra braza: B = 0.90 m, b = 0.30 m, h = 0.80 m y longitud L = 25.0 m.',
          datos: ['B = 0.90 m, b = 0.30 m, h = 0.80 m', 'L = 25.0 m'],
          pregunta: 'Calcula el volumen total de mampostería en m³.',
          unidad: 'm³',
          respuestaCorrecta: 12.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.15,
          pistas: [
            { nivel: 1, titulo: 'Trapecio', texto: 'A = ((0.90 + 0.30)/2) × 0.80 = 0.48 m².' },
            { nivel: 2, titulo: 'Volumen', texto: '0.48 × 25.0.' },
            { nivel: 3, titulo: 'Resultado', texto: '12.0 m³.' }
          ],
          solucion: ['A = 0.48 m² → V = 0.48 × 25.0 = 12.0 m³.']
        },
        {
          id: 'con-t2-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Predimensionamiento de zapata aislada cuadrada',
          enunciado: 'Columna con carga de servicio P = 360 kN sobre tepetate con q_adm = 160 kPa.',
          datos: ['P = 360 kN', 'q_adm = 160 kPa'],
          pregunta: 'Calcula el lado mínimo B de la zapata cuadrada en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 1.5,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.03,
          pistas: [
            { nivel: 1, titulo: 'Área', texto: 'A_req = 360 / 160 = 2.25 m².' },
            { nivel: 2, titulo: 'Raíz', texto: 'B = √2.25.' },
            { nivel: 3, titulo: 'Resultado', texto: '1.50 m.' }
          ],
          solucion: ['A_req = 2.25 m² → B = 1.50 m.']
        },
        {
          id: 'con-t2-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Inspección previa al colado de zapata',
          enunciado: 'Supervisas el armado de una zapata corrida de concreto reforzado antes de colar.',
          datos: ['Plantilla 5 cm f\'c = 100 kg/cm²', 'Parrilla inferior + arranques de castillos'],
          pregunta: '¿Qué es obligatorio verificar antes de vaciar el concreto?',
          opciones: [
            { id: 'a', texto: 'Apoyar varillas directamente sobre la tierra.' },
            { id: 'b', texto: 'Plantilla limpia, calzas para recubrimiento (5–7.5 cm) y castillos anclados abajo con escuadra a 90°.' },
            { id: 'c', texto: 'Sembrar castillos solo 5 cm en la superficie fresca.' },
            { id: 'd', texto: 'Poner el acero principal arriba.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Corrosión', texto: 'Nunca madera ni tierra en contacto con varillas.' },
            { nivel: 2, titulo: 'Anclaje', texto: 'Escuadra a 90° apoyada en la parrilla inferior.' },
            { nivel: 3, titulo: 'Flexión', texto: 'El empuje del suelo genera tensión en el lecho inferior.' }
          ],
          solucion: ['Plantilla, calzas de recubrimiento y escuadras de anclaje son indispensables. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t2-q1', pregunta: '¿Para qué sirve la cadena (dala) de desplante sobre un cimiento de piedra?', opciones: ['Solo adorno.', 'Repartir cargas, ligar el perímetro, recibir impermeabilización y anclar castillos.', 'Sustituir la zapata.', 'Eliminar mortero.'], correcta: 1, explicacion: 'Uniformiza cargas y confina la base del muro.' },
        { id: 'con-t2-q2', pregunta: 'Recubrimiento libre mínimo en concreto colado directo contra el suelo:', opciones: ['1.5 cm', '2.5 cm', '5.0 cm', '7.5 cm'], correcta: 3, explicacion: 'Norma ACI/NTC exige 7.5 cm contra terreno sin cimbra.' },
        { id: 'con-t2-q3', pregunta: 'En una zapata de colindancia excéntrica, ¿qué elemento evita el volteo?', opciones: ['Trabe de liga conectada a una zapata interior.', 'Quitar plantilla.', 'Poner menos acero.', 'Usar tabique.'], correcta: 0, explicacion: 'La trabe de liga toma el momento por excentricidad.' }
      ]
    },

    /* ===================== CAPÍTULO 3 ===================== */
    {
      id: 'con-t3',
      numero: 3,
      titulo: 'Muros, castillos, dalas y cerramientos (aparejos y confinamiento)',
      resumen: 'Mampostería confinada, cuatrapeo, dentado, cuantificación de tabique y separación NTC de castillos.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Muro de mampostería confinada con castillos, dalas y aparejo cuatrapeado"><rect x="36" y="20" width="308" height="16" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><rect x="36" y="122" width="308" height="16" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><rect x="36" y="36" width="22" height="86" fill="#172554" stroke="#38bdf8" stroke-width="1.8"/><rect x="179" y="36" width="22" height="86" fill="#172554" stroke="#38bdf8" stroke-width="1.8"/><rect x="322" y="36" width="22" height="86" fill="#172554" stroke="#38bdf8" stroke-width="1.8"/><rect x="58" y="36" width="121" height="86" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.2"/><rect x="201" y="36" width="121" height="86" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.2"/><line x1="58" y1="58" x2="179" y2="58" stroke="#f59e0b" stroke-width="1"/><line x1="58" y1="80" x2="179" y2="80" stroke="#f59e0b" stroke-width="1"/><line x1="58" y1="102" x2="179" y2="102" stroke="#f59e0b" stroke-width="1"/><line x1="98" y1="36" x2="98" y2="58" stroke="#f59e0b" stroke-width="1"/><line x1="138" y1="36" x2="138" y2="58" stroke="#f59e0b" stroke-width="1"/><line x1="78" y1="58" x2="78" y2="80" stroke="#f59e0b" stroke-width="1"/><line x1="118" y1="58" x2="118" y2="80" stroke="#f59e0b" stroke-width="1"/><line x1="158" y1="58" x2="158" y2="80" stroke="#f59e0b" stroke-width="1"/><text x="148" y="14" fill="#7dd3fc" font-size="10" font-family="monospace">Dala de cerramiento</text><text x="206" y="84" fill="#fde68a" font-size="10.5" font-family="monospace">S ≤ mín(1.5H, 4m)</text><text x="150" y="151" fill="#6ee7b7" font-size="10" font-family="monospace">Dala de desplante</text></svg>`,
      pieDiagrama: 'Mampostería confinada: castillos colados contra bordes dentados después de levantar el muro cuatrapeado.',
      teoria: {
        enPalabrasSimples:
          'Un muro de tabique suelto se agrieta en un sismo; al encerrarlo con castillos verticales y dalas horizontales colados DESPUÉS de levantar el muro con bordes dentados, el concreto abraza la mampostería para trabajar en equipo y resistir fuerzas sísmicas.',
        formulas: [
          {
            nombre: 'Cuantificación de piezas y separación de castillos (NTC)',
            expresion: 'Pzas/m² = 1 / [(L_pza + j)(H_pza + j)]   |   S_castillos ≤ mín(1.5·H, 4.0 m)   |   S_dalas ≤ 3.0 m',
            variables: 'j: junta de mortero (1.0–1.2 cm, máx. 1.5 cm); H: altura libre del muro (m). Desperdicio típico de tabique: 5–7%.',
            equivalenciaIngles: 'Tabique rojo recocido ≈ 50–56 pzas/m²; block hueco 15×20×40 cm ≈ 12.5 pzas/m².'
          }
        ],
        trampaExamen:
          'Colar castillos antes de levantar el muro (sin dentado ni adherencia) o no humedecer el tabique de barro rojo antes de pegarlo.',
        aplicacionLab:
          'Humedecer tabique de barro evita que absorba agua del mortero; en cambio el block de concreto NO debe empaparse para evitar grietas por contracción.'
      },
      ejemploResuelto: {
        titulo: 'Rendimiento teórico por m² de tabique rojo',
        enunciado: 'Un tabique rojo mide 24 cm de largo por 6 cm de alto (espesor 12 cm) y se asienta con junta de mortero j = 1.2 cm. Calcula cuántas piezas entran por m².',
        datos: ['L_pza = 0.24 m, H_pza = 0.06 m', 'Junta j = 0.012 m'],
        pasos: [
          'Dimensiones efectivas con junta: L_ef = 0.24 + 0.012 = 0.252 m; H_ef = 0.06 + 0.012 = 0.072 m.',
          'Área de una pieza + junta: 0.252 × 0.072 = 0.018144 m².',
          'Piezas por m²: 1 / 0.018144 = 55.1 piezas/m².'
        ],
        resultadoFinal: '55.1 piezas/m² (sin desperdicio)'
      },
      ejercicios: [
        {
          id: 'con-t3-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cuantificación de tabique rojo con ventana',
          enunciado: 'Muro de 6.0 m × 2.80 m con vano de ventana de 1.50 m × 1.20 m, rendimiento 52 pzas/m² y 5% de desperdicio.',
          datos: ['Muro 6.0 × 2.80 m', 'Vano 1.50 × 1.20 m', '52 pzas/m², 5% desperdicio'],
          pregunta: 'Calcula el total de tabiques a comprar (piezas).',
          unidad: 'piezas',
          respuestaCorrecta: 819,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 5,
          pistas: [
            { nivel: 1, titulo: 'Área neta', texto: '16.80 − 1.80 = 15.0 m².' },
            { nivel: 2, titulo: 'Netas', texto: '15.0 × 52 = 780 piezas.' },
            { nivel: 3, titulo: 'Desperdicio', texto: '780 × 1.05.' }
          ],
          solucion: ['A_neta = 15.0 m²; 15 × 52 × 1.05 = 819 piezas.']
        },
        {
          id: 'con-t3-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Separación máxima normativa entre castillos',
          enunciado: 'Muro estructural de altura H = 2.40 m y longitud 10.80 m bajo criterio NTC: S_max = mín(1.5·H, 4.0 m).',
          datos: ['H = 2.40 m', 'Tope absoluto = 4.0 m'],
          pregunta: 'Calcula la separación máxima permitida entre castillos en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 3.6,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Fórmula', texto: '1.5 × 2.40 = 3.60 m.' },
            { nivel: 2, titulo: 'Comparación', texto: 'mín(3.60, 4.00) = 3.60 m.' },
            { nivel: 3, titulo: 'Paños', texto: '10.80 / 3.60 = 3 paños exactos.' }
          ],
          solucion: ['S_max = mín(1.5×2.40, 4.0) = 3.60 m.']
        },
        {
          id: 'con-t3-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Secuencia correcta de mampostería confinada',
          enunciado: 'Supervisas el levantamiento de muros de carga de tabique rojo en zona sísmica.',
          datos: ['Mampostería confinada (NTC)'],
          pregunta: '¿Qué práctica constructiva es correcta?',
          opciones: [
            { id: 'a', texto: 'Colar castillos primero y luego rellenar con tabique a tope liso.' },
            { id: 'b', texto: 'Levantar el muro cuatrapeado humedeciendo tabiques, dejar dentado hacia los castillos y colar los castillos después.' },
            { id: 'c', texto: 'Alinear todas las juntas verticales.' },
            { id: 'd', texto: 'Hacer juntas de 3.5 cm.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Orden', texto: 'Muro primero (dentado) → castillo después.' },
            { nivel: 2, titulo: 'Cuatrapeo', texto: 'Evita grietas verticales continuas.' },
            { nivel: 3, titulo: 'Humedecido', texto: 'Barro seco quema el mortero.' }
          ],
          solucion: ['Muro cuatrapeado, humedecido y dentado antes de colar castillos. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t3-q1', pregunta: '¿Qué espesor de junta de mortero es el ideal en muros estructurales?', opciones: ['2 mm', '10 a 12 mm (máx. 15 mm)', '35 mm', '50 mm'], correcta: 1, explicacion: 'Juntas mayores a 15 mm reducen drásticamente la resistencia a compresión.' },
        { id: 'con-t3-q2', pregunta: '¿Por qué NO debe empaparse el block de concreto antes de pegarlo?', opciones: ['Sufre contracción al secarse y agrieta el muro.', 'Se derrite.', 'Cambia de peso a cero.', 'No absorbe cemento.'], correcta: 0, explicacion: 'A diferencia del barro rojo, el block de concreto se expande húmedo y se fisura al secar.' },
        { id: 'con-t3-q3', pregunta: 'Aparejo cuatrapeado significa:', opciones: ['Juntas verticales desfasadas entre hiladas.', 'Piezas a 45°.', 'Muro de 4 m.', 'Cuatro morteros distintos.'], correcta: 0, explicacion: 'Desfasar las juntas verticales traba mecánicamente el muro.' }
      ]
    },

    /* ===================== CAPÍTULO 4 ===================== */
    {
      id: 'con-t4',
      numero: 4,
      titulo: 'Cimbras, habilitado de acero, colados, curado y cuantificación',
      resumen: 'Varillas corrugadas, ley de Abrams (a/c), revenimiento, vibrado, curado y cuantificación de concreto y acero.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sección armada de losa y trabe con varillas, estribos y cimbra"><rect x="35" y="28" width="310" height="32" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/><rect x="145" y="60" width="90" height="58" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/><rect x="155" y="38" width="70" height="70" fill="none" stroke="#10b981" stroke-width="2" rx="4"/><circle cx="163" cy="100" r="4" fill="#f59e0b"/><circle cx="190" cy="100" r="4" fill="#f59e0b"/><circle cx="217" cy="100" r="4" fill="#f59e0b"/><circle cx="163" cy="46" r="3.5" fill="#f59e0b"/><circle cx="217" cy="46" r="3.5" fill="#f59e0b"/><rect x="35" y="60" width="110" height="8" fill="#78350f" stroke="#d97706"/><rect x="235" y="60" width="110" height="8" fill="#78350f" stroke="#d97706"/><rect x="145" y="118" width="90" height="8" fill="#78350f" stroke="#d97706"/><text x="44" y="96" fill="#fde68a" font-size="10.5" font-family="monospace">Cimbra + desmoldante</text><text x="244" y="96" fill="#6ee7b7" font-size="10.5" font-family="monospace">Estribos y varillas</text><text x="96" y="146" fill="#bae6fd" font-size="10.5" font-family="monospace">Menor a/c ⇒ Mayor f\'c   |   Curado ≥ 7 días</text></svg>`,
      pieDiagrama: 'Corte transversal de losa-trabe cimbrada con acero longitudinal inferior/superior y estribos cerrados.',
      teoria: {
        enPalabrasSimples:
          'El concreto resiste compresión y la varilla corrugada resiste tensión. La cimbra sostiene el conjunto hasta que endurece; si en obra le echan agua extra para que "corra" o no lo curan con humedad los primeros 7 días, su resistencia f\'c se desploma y aparecen grietas.',
        formulas: [
          {
            nombre: 'Cuantificación de concreto, cemento y acero',
            expresion: 'V_compra = V_neto · (1 + %Desp)   |   Bultos = (V_compra · kg/m³) / 50   |   Peso_acero = L_tot · w_nom · (1 + %Desp)',
            variables: 'Peso nominal de varillas: #3 (3/8") = 0.560 kg/m; #4 (1/2") = 0.994 kg/m; #5 (5/8") = 1.552 kg/m; #6 (3/4") = 2.235 kg/m.',
            equivalenciaIngles: 'El número de varilla indica octavos de pulgada: #4 = 4/8" = 1/2" = 12.7 mm.'
          }
        ],
        trampaExamen:
          'Confundir el # de varilla con milímetros (#4 = 12.7 mm, NO 4 mm), o permitir agregar agua a la olla en obra en vez de aditivo fluidizante.',
        aplicacionLab:
          'En obra se controla el revenimiento con cono de Abrams (10±2 cm típico) y se moldean cilindros de 15×30 cm para ensayar f\'c a 7, 14 y 28 días.'
      },
      ejemploResuelto: {
        titulo: 'Volumen de concreto para 6 columnas rectangulares',
        enunciado: 'Se colarán 6 columnas de 0.30 m × 0.40 m y 3.20 m de altura con 5% de desperdicio. Calcula el volumen total de concreto premezclado a pedir.',
        datos: ['6 columnas: 0.30 × 0.40 × 3.20 m', 'Desperdicio = 5% (1.05)'],
        pasos: [
          'Volumen de 1 columna: 0.30 × 0.40 × 3.20 = 0.384 m³.',
          'Volumen neto de 6 columnas: 6 × 0.384 = 2.304 m³.',
          'Con 5% de desperdicio: 2.304 × 1.05 = 2.419 m³ (se piden 2.5 m³ en planta).'
        ],
        resultadoFinal: 'V_compra = 2.42 m³ (pedido comercial: 2.5 m³)'
      },
      ejercicios: [
        {
          id: 'con-t4-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Bultos de cemento para losa maciza',
          enunciado: 'Losa de 8.0 m × 5.0 m, espesor 12 cm, 5% desperdicio y dosificación de 360 kg de cemento/m³.',
          datos: ['8.0 × 5.0 × 0.12 m', '5% desperdicio', '360 kg/m³, bultos de 50 kg'],
          pregunta: 'Calcula los bultos de cemento de 50 kg necesarios.',
          unidad: 'bultos',
          respuestaCorrecta: 36.3,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.8,
          pistas: [
            { nivel: 1, titulo: 'Volumen', texto: 'V_neto = 4.80 m³; V_compra = 4.80 × 1.05 = 5.04 m³.' },
            { nivel: 2, titulo: 'Cemento', texto: '5.04 × 360 = 1,814.4 kg.' },
            { nivel: 3, titulo: 'Bultos', texto: '1,814.4 / 50 = 36.29 (37 comerciales).' }
          ],
          solucion: ['V_compra = 5.04 m³ → 1,814.4 kg / 50 = 36.29 bultos (37 bultos de compra).']
        },
        {
          id: 'con-t4-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Cuantificación de acero corrugado del #4',
          enunciado: 'Una trabe lleva 8 varillas #4 (0.994 kg/m) de 6.50 m cada una, más 7% por traslapes/desperdicio.',
          datos: ['8 varillas × 6.50 m', 'Peso nominal #4 = 0.994 kg/m', '7% desperdicio'],
          pregunta: 'Calcula el peso total de acero #4 en kg.',
          unidad: 'kg',
          respuestaCorrecta: 55.31,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.4,
          pistas: [
            { nivel: 1, titulo: 'Longitud', texto: '8 × 6.50 = 52.0 m.' },
            { nivel: 2, titulo: 'Peso neto', texto: '52.0 × 0.994 = 51.69 kg.' },
            { nivel: 3, titulo: 'Total', texto: '51.69 × 1.07.' }
          ],
          solucion: ['52.0 × 0.994 × 1.07 = 55.31 kg.']
        },
        {
          id: 'con-t4-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Agua extra en olla y curado húmedo',
          enunciado: 'Piden agregar 3 cubetas de agua a una olla premezclada f\'c = 250 kg/cm² en obra y omitir el curado al día siguiente.',
          datos: ['Ley de Abrams: ↑a/c ⇒ ↓f\'c', 'Hidratación requiere humedad'],
          pregunta: '¿Cuál es la decisión correcta como residente?',
          opciones: [
            { id: 'a', texto: 'Autorizar el agua porque se evapora rápido.' },
            { id: 'b', texto: 'Rechazar el agua extra (sube a/c y desploma f\'c), exigir vibrado breve sin segregar y curado húmedo continuo al menos 7 días.' },
            { id: 'c', texto: 'Secar al sol para descimbrar en 24 h.' },
            { id: 'd', texto: 'Vibrar 5 minutos fijos en el mismo sitio.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Ley de Abrams', texto: 'Agua extra sin cemento destruye resistencia.' },
            { nivel: 2, titulo: 'Curado', texto: 'El concreto fragua por hidratación química, no por secado.' },
            { nivel: 3, titulo: 'Vibrado', texto: 'Solo 5–15 s por inserción para evitar segregación.' }
          ],
          solucion: ['Prohibido agregar agua en obra; el curado húmedo ≥ 7 días es indispensable. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t4-q1', pregunta: 'La varilla corrugada #4 tiene un diámetro nominal de:', opciones: ['4 mm', '1/2" (12.7 mm)', '3/8" (9.5 mm)', '5/8"'], correcta: 1, explicacion: '4/8" = 1/2" = 12.7 mm.' },
        { id: 'con-t4-q2', pregunta: 'El Cono de Abrams evalúa en obra:', opciones: ['Resistencia a 28 días.', 'Trabajabilidad / revenimiento del concreto fresco.', 'Módulo E.', 'Humedad del suelo.'], correcta: 1, explicacion: 'Mide la consistencia y fluidez del concreto fresco.' },
        { id: 'con-t4-q3', pregunta: 'El tiempo típico mínimo de descimbrado de fondos de losas y trabes (cemento normal) es:', opciones: ['12 h', '2 días', '14 a 21 días', '60 días'], correcta: 2, explicacion: 'Los costados salen a 24–48 h, pero fondos requieren ≥14 días o verificación de f\'c.' }
      ]
    },

    /* ===================== CAPÍTULO 5 (EXTRA 1) ===================== */
    {
      id: 'con-t5',
      numero: 5,
      titulo: 'Excavaciones profundas y ademado',
      resumen: 'Estabilidad de cortes profundos, ademes de madera/metálicos, troqueles, muro Berlín, muro Milán y bombeo de achique.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Excavación profunda ademada con puntales horizontales (troqueles)"><rect x="20" y="26" width="76" height="114" fill="rgba(245,158,11,0.16)"/><rect x="284" y="26" width="76" height="114" fill="rgba(245,158,11,0.16)"/><rect x="96" y="20" width="12" height="122" fill="#64748b" stroke="#38bdf8" stroke-width="1.5"/><rect x="272" y="20" width="12" height="122" fill="#64748b" stroke="#38bdf8" stroke-width="1.5"/><rect x="108" y="48" width="164" height="10" fill="#f59e0b"/><rect x="108" y="92" width="164" height="10" fill="#f59e0b"/><line x1="20" y1="26" x2="96" y2="26" stroke="#94a3b8" stroke-width="2"/><line x1="284" y1="26" x2="360" y2="26" stroke="#94a3b8" stroke-width="2"/><line x1="108" y1="128" x2="272" y2="128" stroke="#10b981" stroke-width="2"/><text x="150" y="42" fill="#fbbf24" font-size="10.5" font-family="monospace">Troquel (puntal)</text><text x="150" y="122" fill="#6ee7b7" font-size="10.5" font-family="monospace">Fondo excavación</text><text x="30" y="84" fill="#fde68a" font-size="10" font-family="monospace">Empuje →</text><text x="292" y="84" fill="#fde68a" font-size="10" font-family="monospace">← Empuje</text></svg>`,
      pieDiagrama: 'Ademe perimetral (tablestaca o muro Berlín) apuntalado con troqueles horizontales contra el empuje de tierras.',
      teoria: {
        enPalabrasSimples:
          'Cuando excavas sótanos de 4 a 15 metros junto a edificios vecinos en la ciudad, no hay espacio para abrir taludes inclinados: necesitas muros temporales o definitivos que sostengan la tierra (ademes, tablestacas, muro Berlín con vigas H y tablones, o muro Milán colado en zanja con lodo bentonítico) apuntalados con troqueles o anclas postensadas.',
        formulas: [
          {
            nombre: 'Cuantificación de ademado y acarreos en corte vertical',
            expresion: 'A_ademe = P_corte · H_ademe   |   Viajes = ⌈ (V_banco · (1 + %Abund)) / Cap_camión ⌉',
            variables: 'P_corte: perímetro o longitud de caras ademadas (en zanja = 2·L); H_ademe: altura protegida (m).',
            equivalenciaIngles: 'Norma de seguridad (STPS NOM-031): excavaciones ≥ 1.50 m requieren ademe/talud, escalera de salida cada 7 m y vigilancia del borde.'
          }
        ],
        trampaExamen:
          'Excavar por debajo del Nivel Freático (NAF) sin sistema de abatimiento (wellpoints o cárcamos de bombeo): la presión del agua puede provocar falla de fondo (ebullición) y colapso de edificios colindantes.',
        aplicacionLab:
          'En edificios de sótanos en Guadalajara (suelo jal/arena pumítica) es común usar pilas secantes, anclas activas o muro Berlín con concreto lanzado (shotcrete).'
      },
      ejemploResuelto: {
        titulo: 'Ademado y número de troqueles en zanja de colector',
        enunciado: 'Una zanja profunda de L = 20.0 m y H = 3.0 m lleva ademe cerrado en ambas paredes y 2 niveles verticales de troqueles espaciados cada 2.0 m longitudinalmente. Calcula el área de ademe y total de troqueles.',
        datos: ['L = 20.0 m, H = 3.0 m (2 caras)', 'Espaciamiento troqueles = 2.0 m, 2 niveles'],
        pasos: [
          'Área total de ademado (2 paredes): A = 2 × 20.0 × 3.0 = 120.0 m².',
          'Estaciones longitudinales de troqueles: (20 / 2) + 1 = 11 ejes.',
          'Total de troqueles en 2 niveles: 11 × 2 = 22 troqueles.'
        ],
        resultadoFinal: 'A_ademe = 120.0 m²   |   22 troqueles'
      },
      ejercicios: [
        {
          id: 'con-t5-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Área de ademado en zanja profunda de drenaje',
          enunciado: 'Una zanja de colector pluvial mide L = 40.0 m y H = 3.50 m de profundidad, ademada en ambas caras laterales.',
          datos: ['L = 40.0 m, H = 3.50 m', '2 paredes laterales ademadas'],
          pregunta: 'Calcula el área total de ademado en m².',
          unidad: 'm²',
          respuestaCorrecta: 280.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 2.0,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'A = 2 × L × H.' },
            { nivel: 2, titulo: 'Sustitución', texto: '2 × 40.0 × 3.50.' },
            { nivel: 3, titulo: 'Resultado', texto: '280.0 m².' }
          ],
          solucion: ['A_ademe = 2 × 40.0 × 3.50 = 280.0 m².']
        },
        {
          id: 'con-t5-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Viajes de camión en excavación vertical de sótano',
          enunciado: 'Se excava un sótano ademado verticalmente de 24.0 m × 15.0 m y 4.0 m de profundidad. El abundamiento es 30% y se usan camiones de 14 m³.',
          datos: ['24.0 × 15.0 × 4.0 m', 'Abundamiento = 30% (1.30)', 'Camión = 14 m³'],
          pregunta: 'Calcula el número de viajes completos de camión requeridos (redondeado arriba).',
          unidad: 'viajes',
          respuestaCorrecta: 134,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 1,
          pistas: [
            { nivel: 1, titulo: 'Volumen banco', texto: '24 × 15 × 4 = 1,440 m³.' },
            { nivel: 2, titulo: 'Volumen suelto', texto: '1,440 × 1.30 = 1,872 m³.' },
            { nivel: 3, titulo: 'Viajes', texto: '1,872 / 14 = 133.71 → 134 viajes.' }
          ],
          solucion: ['V_suelto = 1,440 × 1.30 = 1,872 m³ → 1,872 / 14 = 133.71 → 134 viajes.']
        },
        {
          id: 'con-t5-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Muro Milán vs. Muro Berlín con presencia de nivel freático',
          enunciado: 'Excavas 3 niveles de sótano (10 m) en zona urbana con nivel freático alto y edificios colindantes sensibles a asentamientos.',
          datos: ['Profundidad = 10 m', 'NAF a 3 m de profundidad', 'Colindancias urbanas rígidas'],
          pregunta: '¿Qué sistema constructivo ofrece mayor rigidez y estanqueidad contra el agua freática?',
          opciones: [
            { id: 'a', texto: 'Talud libre sin protección.' },
            { id: 'b', texto: 'Muro Milán (pantalla continua de concreto armado colada in situ con lodo bentonítico) o pilas secantes con anclas/troqueles.' },
            { id: 'c', texto: 'Estacas de madera clavadas a mano.' },
            { id: 'd', texto: 'Mampostería de piedra braza sin mortero.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Estanqueidad', texto: 'El muro Berlín con tablones deja pasar agua; el muro Milán forma una pantalla continua impermeable.' },
            { nivel: 2, titulo: 'Lodo bentonítico', texto: 'Estabiliza la zanja durante la excavación y el colado con tubería tremie.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['El muro Milán o pilas secantes brindan alta rigidez lateral y control de filtraciones en sótanos profundos urbanos. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t5-q1', pregunta: '¿Para qué sirve el lodo bentonítico durante la excavación de un Muro Milán?', opciones: ['Para lubricar la grúa.', 'Para ejercer presión hidrostática que sostiene las paredes de la zanja sin derrumbarse hasta vaciar el concreto.', 'Para pintar el concreto.', 'Para acelerar el fraguado.'], correcta: 1, explicacion: 'Su densidad mayor que el agua y la formación de "cake" estabilizan las paredes.' },
        { id: 'con-t5-q2', pregunta: '¿Cuál es el riesgo de acumular maquinaria pesada o tierra excavada pegada al borde de una excavación profunda?', opciones: ['Ninguno.', 'Aumenta la sobrecarga lateral pudiendo detonar la falla del ademe o talud.', 'Compacta el fondo.', 'Reduce el empuje activo.'], correcta: 1, explicacion: 'Las sobrecargas en superficie se transmiten como empuje horizontal adicional.' },
        { id: 'con-t5-q3', pregunta: '¿Qué ventaja tienen las anclas postensadas frente a los troqueles horizontales en un sótano amplio?', opciones: ['Dejan el espacio interior libre de obstáculos para maniobrar maquinaria y colar la estructura.', 'No requieren permiso de colindancia.', 'Son de madera.', 'No resisten tensión.'], correcta: 0, explicacion: 'Eliminan los puntales cruzando la excavación (siempre que se cuente con permiso de anclaje en el subsuelo vecino).' }
      ]
    },

    /* ===================== CAPÍTULO 6 (EXTRA 2) ===================== */
    {
      id: 'con-t6',
      numero: 6,
      titulo: 'Cimbras y descimbrado (puntales, cargas y tiempos)',
      resumen: 'Cimbra de contacto y obra falsa, carga viva de colado, carga por puntal, cuantificación de triplay y secuencia de descimbrado.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sistema de cimbra con triplay, madrinas, puntales y contraventeo"><rect x="34" y="24" width="312" height="22" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/><rect x="34" y="46" width="312" height="7" fill="#d97706"/><rect x="34" y="53" width="312" height="10" fill="#92400e"/><line x1="72" y1="63" x2="72" y2="132" stroke="#cbd5e1" stroke-width="5"/><line x1="190" y1="63" x2="190" y2="132" stroke="#cbd5e1" stroke-width="5"/><line x1="308" y1="63" x2="308" y2="132" stroke="#cbd5e1" stroke-width="5"/><line x1="72" y1="74" x2="190" y2="122" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2"/><line x1="190" y1="74" x2="308" y2="122" stroke="#10b981" stroke-width="2" stroke-dasharray="4 2"/><line x1="25" y1="132" x2="355" y2="132" stroke="#64748b" stroke-width="3"/><text x="128" y="39" fill="#bae6fd" font-size="10.5" font-family="monospace">Concreto fresco + carga viva</text><text x="86" y="148" fill="#6ee7b7" font-size="10.5" font-family="monospace">Puntales verticales + contraventeo lateral</text></svg>`,
      pieDiagrama: 'Cimbra de losa: triplay de contacto, vigas madrinas/polines, puntales a plomo y arriostramiento diagonal.',
      teoria: {
        enPalabrasSimples:
          'Una cimbra es en realidad una estructura temporal completa: debe cargar no solo el peso del concreto fresco (2.4 toneladas por m³), sino también a los trabajadores, carretillas, manguera de bomba y el impacto del vibrador, sin pandearse ni abrirse. Al retirar los puntales (descimbrado), el orden importa tanto como el tiempo de espera.',
        formulas: [
          {
            nombre: 'Carga vertical sobre puntal y cuantificación de triplay',
            expresion: 'q_tot = (γ_c · e) + q_cimbra + q_viva   |   P_puntal = q_tot · A_trib   |   Hojas = [A_losa / 2.977] · (1 + %Desp)',
            variables: 'γ_c = 2,400 kg/m³; q_viva de colado (ACI 347): mínimo 245–250 kg/m² (365 kg/m² con carretillas motorizadas); hoja comercial de triplay 1.22×2.44 m = 2.9768 m².',
            equivalenciaIngles: 'Tiempos mínimos típicos sin acelerante: costados de muros/columnas 24–48 h; fondos de losas y trabes 14–21 días (o al alcanzar ≥ 75–85% f\'c).'
          }
        ],
        trampaExamen:
          'Olvidar la carga viva de colado y el peso de la cimbra al revisar la capacidad de los puntales, o descimbrar un voladizo desde el empotramiento hacia la punta (¡siempre se empieza desde la punta libre hacia el apoyo!).',
        aplicacionLab:
          'En obra se verifica que los puntales descansen sobre arrastres (tablas repartidoras) y cuñas, nunca sobre tabiques sueltos apilados, y que lleven contraventeo en X.'
      },
      ejemploResuelto: {
        titulo: 'Carga por puntal en losa maciza de 15 cm',
        enunciado: 'Losa maciza e = 15 cm (360 kg/m²), cimbra 40 kg/m², carga viva 250 kg/m², con puntales en retícula de 1.20 × 1.20 m. Calcula la carga sobre cada puntal.',
        datos: ['q_conc = 2,400 × 0.15 = 360 kg/m²', 'q_cimbra = 40 kg/m², q_viva = 250 kg/m²', 'A_trib = 1.20 × 1.20 = 1.44 m²'],
        pasos: [
          'Carga total distribuida: q_tot = 360 + 40 + 250 = 650 kg/m².',
          'Carga por puntal: P = 650 × 1.44 = 936 kg (se revisa contra capacidad segura del puntal metálico o polín de madera).'
        ],
        resultadoFinal: 'P_puntal = 936 kg'
      },
      ejercicios: [
        {
          id: 'con-t6-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Carga de servicio en puntal de cimbra',
          enunciado: 'Losa maciza de e = 15 cm (concreto 360 kg/m², cimbra 40 kg/m², carga viva 250 kg/m²) con puntales espaciados cada 1.20 m × 1.50 m.',
          datos: ['q_tot = 360 + 40 + 250 = 650 kg/m²', 'A_trib = 1.20 × 1.50 m'],
          pregunta: 'Calcula la carga vertical que soporta cada puntal en kilogramos (kg).',
          unidad: 'kg',
          respuestaCorrecta: 1170,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 10,
          pistas: [
            { nivel: 1, titulo: 'Área tributaria', texto: '1.20 × 1.50 = 1.80 m².' },
            { nivel: 2, titulo: 'Carga total', texto: '650 kg/m² × 1.80 m².' },
            { nivel: 3, titulo: 'Resultado', texto: '1,170 kg.' }
          ],
          solucion: ['q_tot = 650 kg/m², A_trib = 1.80 m² → P = 1,170 kg.']
        },
        {
          id: 'con-t6-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Cuantificación de hojas de triplay para cimbra de losa',
          enunciado: 'Se cimbra una losa de 12.0 m × 8.0 m con hojas de triplay de 1.22 m × 2.44 m (2.9768 m²/hoja) más 8% de desperdicio por cortes.',
          datos: ['A_losa = 12.0 × 8.0 = 96.0 m²', 'Área por hoja = 2.9768 m²', 'Desperdicio = 8% (1.08)'],
          pregunta: 'Calcula el número de hojas de triplay requeridas (valor exacto o redondeado arriba).',
          unidad: 'hojas',
          respuestaCorrecta: 35,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.8,
          pistas: [
            { nivel: 1, titulo: 'Hojas netas', texto: '96.0 / 2.9768 = 32.25 hojas.' },
            { nivel: 2, titulo: 'Desperdicio', texto: '32.25 × 1.08 = 34.83 hojas.' },
            { nivel: 3, titulo: 'Compra', texto: 'Se solicitan 35 hojas.' }
          ],
          solucion: ['(96 / 2.9768) × 1.08 = 34.83 → 35 hojas de triplay.']
        },
        {
          id: 'con-t6-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Secuencia correcta de descimbrado en vigas y voladizos',
          enunciado: 'Al cumplirse el tiempo y resistencia de descimbrado, instruyes a los carpinteros de obra negra el orden para aflojar los puntales.',
          datos: ['Viga simplemente apoyada: flexión máxima al centro', 'Voladizo: empotramiento en apoyo, punta libre'],
          pregunta: '¿Qué secuencia de descimbrado evita grietas y sobre-esfuerzos bruscos?',
          opciones: [
            { id: 'a', texto: 'Quitar primero los puntales pegados al apoyo en un voladizo.' },
            { id: 'b', texto: 'En vigas apoyadas, aflojar del centro del claro hacia los apoyos; en voladizos, de la punta libre hacia el empotramiento.' },
            { id: 'c', texto: 'Golpear violentamente todos los puntales a la vez.' },
            { id: 'd', texto: 'No importa el orden si el concreto tiene 7 días.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Entrada gradual en carga', texto: 'La estructura debe tomar su peso propio conforme a su diagrama natural de flexión.' },
            { nivel: 2, titulo: 'Voladizo', texto: 'Si dejas apoyada la punta y quitas el apoyo interior, inviertes el momento del voladizo y lo agrietas.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['Descimbrar del centro hacia apoyos en claros normales y desde la punta hacia el apoyo en voladizos permite que trabajen con su signo de momento de diseño. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t6-q1', pregunta: '¿Para qué sirve dejar "contraflecha" en la cimbra de trabes o losas de claros grandes?', opciones: ['Para compensar la deformación elástica y diferida hacia abajo cuando se descimbre.', 'Para gastar más concreto.', 'Para que escurra agua al centro.', 'Solo estética.'], correcta: 0, explicacion: 'Al descimbrar la viga baja ligeramente y queda horizontal.' },
        { id: 'con-t6-q2', pregunta: '¿Por qué es peligroso calzar puntales sobre tabiques rojos sueltos?', opciones: ['Porque el tabique es frágil y puede aplastarse súbitamente provocando el colapso de toda la cimbra durante el colado.', 'Porque absorben aceite.', 'Porque manchan el piso.', 'No es peligroso.'], correcta: 0, explicacion: 'Siempre deben usarse cuñas y arrastres de madera sana o placas metálicas.' },
        { id: 'con-t6-q3', pregunta: 'En un edificio de varios niveles en construcción, ¿por qué se dejan puntales de reapuntalamiento en 1 o 2 pisos inferiores al colar una losa nueva?', opciones: ['Para repartir el peso de la losa fresca entre varias losas ya endurecidas sin sobrecargar la inmediatamente inferior.', 'Para guardar los puntales.', 'Para reducir altura libre.', 'Para secar el concreto.'], correcta: 0, explicacion: 'Una losa joven por sí sola no soporta el peso total de una losa fresca encima más cargas de colado.' }
      ]
    },

    /* ===================== CAPÍTULO 7 (EXTRA 3) ===================== */
    {
      id: 'con-t7',
      numero: 7,
      titulo: 'Recubrimientos y juntas constructivas',
      resumen: 'Protección del acero (recubrimientos NTC/ACI), peralte efectivo d, juntas frías, de contracción y de dilatación.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Junta de contracción en piso y recubrimiento en viga"><rect x="26" y="42" width="154" height="54" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/><rect x="100" y="42" width="6" height="18" fill="#0b1120" stroke="#f59e0b" stroke-width="1.5"/><path d="M103 60 L100 74 L105 84 L102 96" fill="none" stroke="#fb7185" stroke-width="1.8" stroke-dasharray="3 2"/><text x="34" y="34" fill="#fbbf24" font-size="10.5" font-family="monospace">Corte e/4 (control)</text><text x="34" y="114" fill="#cbd5e1" font-size="10" font-family="monospace">Sep. S ≤ 24–30·e</text><rect x="224" y="24" width="126" height="106" fill="#0f2942" stroke="#38bdf8" stroke-width="2"/><rect x="242" y="42" width="90" height="70" fill="none" stroke="#10b981" stroke-width="2" rx="3"/><circle cx="252" cy="102" r="5" fill="#f59e0b"/><circle cx="287" cy="102" r="5" fill="#f59e0b"/><circle cx="322" cy="102" r="5" fill="#f59e0b"/><line x1="212" y1="24" x2="212" y2="102" stroke="#6ee7b7" stroke-width="1.8"/><text x="200" y="68" fill="#6ee7b7" font-size="11" font-family="monospace">d</text><text x="244" y="144" fill="#fbbf24" font-size="10.5" font-family="monospace">Recubrimiento libre r</text></svg>`,
      pieDiagrama: 'Izquierda: junta de contracción aserrada a e/4 induciendo grieta controlada. Derecha: recubrimiento libre y peralte efectivo d.',
      teoria: {
        enPalabrasSimples:
          'El concreto se encoge inevitablemente al secarse y cambia de tamaño con el calor: si no le dices dónde agrietarse con cortes rectos a tiempo (juntas de contracción), se agrietará de forma fea y aleatoria. Además, la capa de concreto entre la superficie y las varillas (recubrimiento) actúa como escudo alcalino contra el oxígeno, la humedad y el fuego.',
        formulas: [
          {
            nombre: 'Peralte efectivo y reglas prácticas de juntas en pisos',
            expresion: 'd = h − r − d_estribo − (d_varilla / 2)   |   Prof. corte ≥ e / 4   |   S_juntas ≤ (24 a 30) · e',
            variables: 'r: recubrimiento libre (losa interior ≥ 2.0 cm; viga/columna interior ≥ 2.5–4.0 cm; contra suelo ≥ 7.5 cm); e: espesor de losa/piso.',
            equivalenciaIngles: 'Los paneles entre juntas en pisos deben ser casi cuadrados (relación largo/ancho ≤ 1.5) y cortarse entre 4 y 12 h tras el colado.'
          }
        ],
        trampaExamen:
          'Dejar una junta fría (interrupción de colado) pegada al apoyo donde el cortante V es máximo, o tardar más de 24 horas en aserrar las juntas de contracción de un piso industrial.',
        aplicacionLab:
          'En juntas frías inevitables se corta verticalmente en el tercio medio del claro, se pica/limpia dejando agregado expuesto y se aplica adhesivo epóxico o lechada antes de reanudar.'
      },
      ejemploResuelto: {
        titulo: 'Diseño de juntas de control en piso industrial de 12 cm',
        enunciado: 'Un almacén lleva un piso de concreto de e = 12 cm. Determina la profundidad mínima del corte de sierra y la separación máxima típica (25·e).',
        datos: ['Espesor e = 12 cm = 0.12 m', 'Regla: corte ≥ e/4; separación ≈ 25·e'],
        pasos: [
          'Profundidad mínima de corte con disco: e / 4 = 12 / 4 = 3.0 cm.',
          'Separación máxima entre juntas: 25 × 0.12 m = 3.00 m (paños de 3.0 × 3.0 m).'
        ],
        resultadoFinal: 'Corte = 3.0 cm   |   Paños de 3.00 m × 3.00 m'
      },
      ejercicios: [
        {
          id: 'con-t7-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Separación máxima de juntas de contracción en firme',
          enunciado: 'Un pavimento interior de concreto tiene espesor e = 15 cm. Usando el criterio ACI conservador S_max = 24·e:',
          datos: ['e = 15 cm = 0.15 m', 'Criterio: S_max = 24 · e'],
          pregunta: 'Calcula la separación máxima recomendada entre juntas de contracción en metros (m).',
          unidad: 'm',
          respuestaCorrecta: 3.6,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.05,
          pistas: [
            { nivel: 1, titulo: 'Conversión', texto: 'e = 0.15 m.' },
            { nivel: 2, titulo: 'Fórmula', texto: '24 × 0.15.' },
            { nivel: 3, titulo: 'Resultado', texto: '3.60 m (con corte de al menos 3.75 cm).' }
          ],
          solucion: ['S_max = 24 × 0.15 m = 3.60 m.']
        },
        {
          id: 'con-t7-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Cálculo del peralte efectivo d en trabe armada',
          enunciado: 'Una trabe de b = 25 cm y h = 50 cm tiene recubrimiento libre r = 3.0 cm, estribos #3 (d_e = 0.95 cm) y varillas inferiores #6 (d_b = 1.91 cm).',
          datos: ['h = 50.0 cm, r = 3.0 cm', 'd_e = 0.95 cm, d_b = 1.91 cm'],
          pregunta: 'Calcula el peralte efectivo d en centímetros (cm).',
          unidad: 'cm',
          respuestaCorrecta: 45.1,
          toleranciaPorcentaje: 1,
          toleranciaAbsoluta: 0.15,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'd = h − r − d_e − d_b/2.' },
            { nivel: 2, titulo: 'Mitad de varilla', texto: '1.91 / 2 = 0.955 cm.' },
            { nivel: 3, titulo: 'Resta', texto: '50 − 3.0 − 0.95 − 0.955.' }
          ],
          solucion: ['d = 50.0 − 3.0 − 0.95 − 0.955 = 45.10 cm.']
        },
        {
          id: 'con-t7-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Ubicación segura de una junta fría de colado',
          enunciado: 'Por falla del camión revolvedor debes suspender el colado de una losa y trabes antes de terminar.',
          datos: ['Cortante V mínimo en el tercio central del claro', 'Cortante V máximo junto a columnas/apoyos'],
          pregunta: '¿Dónde debe ubicarse y cómo debe tratarse la junta fría (de construcción)?',
          opciones: [
            { id: 'a', texto: 'Exactamente pegada a la cara de la columna.' },
            { id: 'b', texto: 'En el tercio medio del claro (zona de cortante mínimo), con corte perpendicular al eje, superficie rugosa limpia y puente de adherencia al reanudar.' },
            { id: 'c', texto: 'En diagonal a 20° dejando la mezcla escurrir libremente.' },
            { id: 'd', texto: 'Sobre el nudo viga-columna.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Esfuerzo crítico', texto: 'Una junta fría es débil al cortante; colócala donde V ≈ 0.' },
            { nivel: 2, titulo: 'Geometría', texto: 'Corte vertical limpio con cimbra tope (nunca talud escurrido).' },
            { nivel: 3, titulo: 'Adherencia', texto: 'Limpieza, saturado superficial o epóxico antes del nuevo concreto.' }
          ],
          solucion: ['La junta de construcción se ubica en el tercio medio (V mínimo) con superficie rugosa preparada. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t7-q1', pregunta: '¿Qué diferencia a una junta de DILATACIÓN de una junta de CONTRACCIÓN?', opciones: ['La de dilatación atraviesa todo el espesor separando completamente las estructuras para permitir expansión térmica; la de contracción es un corte parcial (e/4).', 'Son idénticas.', 'La de dilatación solo va en techos.', 'La de contracción usa neopreno de 5 cm.'], correcta: 0, explicacion: 'La junta de dilatación (o sísmica) aísla totalmente dos cuerpos; la de contracción solo induce una fisura controlada.' },
        { id: 'con-t7-q2', pregunta: 'Además de proteger contra corrosión, el recubrimiento de concreto brinda al acero protección contra:', opciones: ['El fuego (aislamiento térmico) y asegura la adherencia concreto-varilla.', 'El viento únicamente.', 'La gravedad.', 'El costo del cemento.'], correcta: 0, explicacion: 'El concreto retarda el calentamiento crítico del acero en incendio y permite transmitir esfuerzos de adherencia.' },
        { id: 'con-t7-q3', pregunta: '¿Cuál es el riesgo de reducir el recubrimiento por debajo de lo especificado en zonas costeras (ej. Puerto Vallarta)?', opciones: ['Entrada rápida de cloruros, oxidación expansiva de varillas y desprendimiento del concreto.', 'Mayor resistencia.', 'Menor peso.', 'Ninguno.'], correcta: 0, explicacion: 'En ambiente marino se exigen mayores recubrimientos y menor relación a/c.' }
      ]
    },

    /* ===================== CAPÍTULO 8 (EXTRA 4) ===================== */
    {
      id: 'con-t8',
      numero: 8,
      titulo: 'Albañilería reforzada y castillos ahogados',
      resumen: 'Muros de block hueco reforzados interiormente, colado de celdas con grout, refuerzo horizontal y control de obra.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Planta de block hueco con celdas coladas de grout y varillas verticales"><rect x="34" y="42" width="102" height="58" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><rect x="46" y="54" width="32" height="34" fill="#0f2942" stroke="#38bdf8" stroke-width="1.6"/><circle cx="62" cy="71" r="5" fill="#f59e0b"/><rect x="92" y="54" width="32" height="34" fill="#0b1120" stroke="#64748b" stroke-width="1.2"/><rect x="142" y="42" width="102" height="58" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><rect x="154" y="54" width="32" height="34" fill="#0b1120" stroke="#64748b" stroke-width="1.2"/><rect x="200" y="54" width="32" height="34" fill="#0b1120" stroke="#64748b" stroke-width="1.2"/><rect x="250" y="42" width="102" height="58" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><rect x="262" y="54" width="32" height="34" fill="#0b1120" stroke="#64748b" stroke-width="1.2"/><rect x="308" y="54" width="32" height="34" fill="#0f2942" stroke="#38bdf8" stroke-width="1.6"/><circle cx="324" cy="71" r="5" fill="#f59e0b"/><line x1="34" y1="112" x2="352" y2="112" stroke="#10b981" stroke-width="2" stroke-dasharray="6 3"/><text x="44" y="30" fill="#fbbf24" font-size="10.5" font-family="monospace">Celda colada (grout + varilla)</text><text x="116" y="136" fill="#6ee7b7" font-size="10.5" font-family="monospace">Refuerzo horizontal en juntas (escalerilla)</text></svg>`,
      pieDiagrama: 'Mampostería reforzada interiormente: varillas verticales ahogadas en celdas con concreto fluido (grout) y acero horizontal.',
      teoria: {
        enPalabrasSimples:
          'En lugar de interrumpir el muro para cimbrar y colar castillos externos visibles, la albañilería reforzada interiormente aprovecha los huecos verticales del block estructural: pasa varillas de acero por dentro de las celdas alineadas, coloca acero horizontal en las juntas cada 2 o 3 hiladas y rellena esas celdas con concreto fluido (grout) para lograr un muro limpio y muy resistente.',
        formulas: [
          {
            nombre: 'Cuantificación de block hueco y volumen de concreto fluido (grout)',
            expresion: 'Blocks = A_neta · 12.5 · (1 + %Desp)   |   V_grout = N_celdas · (a_celda · b_celda · H)',
            variables: 'Block estándar 15×20×40 cm → 12.5 pzas/m² (con junta de 1 cm). N_celdas = ⌊L / S_celda⌋ + 1; 1 m³ = 1,000 litros.',
            equivalenciaIngles: 'NTC Mampostería reforzada: separación máxima entre celdas reforzadas ≤ 6·t o 80 cm (típicamente cada 60–80 cm) y ventanas de registro en la base para limpiar rebabas.'
          }
        ],
        trampaExamen:
          'Colar las celdas llenas de rebabas de mortero caídas en el fondo (creando oquedades sin acero recubierto) por no dejar ventanas de limpieza en la primera hilada, o usar concreto con grava gruesa de 3/4" que se atora en la celda (se usa gravilla ≤ 3/8" o grout fluido).',
        aplicacionLab:
          'Sistema muy usado en naves industriales, vivienda en serie y muros aparentes en Jalisco por su rapidez y ahorro de cimbra de castillos.'
      },
      ejemploResuelto: {
        titulo: 'Block y grout en muro aparente de 5.0 m',
        enunciado: 'Un muro de block hueco (12.5 pzas/m²) mide 5.0 m × 2.60 m (5% desperdicio) y lleva 7 celdas coladas de 0.10 × 0.12 m. Calcula blocks y litros de grout.',
        datos: ['A = 5.0 × 2.60 = 13.0 m²', '12.5 pzas/m², 5% desp.', '7 celdas de 0.10 × 0.12 × 2.60 m'],
        pasos: [
          'Blocks: 13.0 × 12.5 × 1.05 = 170.6 → 171 blocks.',
          'Volumen por celda: 0.10 × 0.12 × 2.60 = 0.0312 m³ = 31.2 L.',
          'Volumen de 7 celdas: 7 × 31.2 = 218.4 L (0.218 m³ de grout).'
        ],
        resultadoFinal: '171 blocks   |   218.4 L de grout'
      },
      ejercicios: [
        {
          id: 'con-t8-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Cuantificación de block hueco estructural',
          enunciado: 'Muro de block hueco (12.5 pzas/m²) de 8.0 m × 3.0 m sin vanos, con 6% de desperdicio.',
          datos: ['L = 8.0 m, H = 3.0 m', '12.5 pzas/m², 6% desperdicio'],
          pregunta: 'Calcula el total de blocks a comprar (piezas).',
          unidad: 'piezas',
          respuestaCorrecta: 318,
          toleranciaPorcentaje: 1.5,
          toleranciaAbsoluta: 2,
          pistas: [
            { nivel: 1, titulo: 'Área', texto: '8.0 × 3.0 = 24.0 m².' },
            { nivel: 2, titulo: 'Netas', texto: '24.0 × 12.5 = 300 blocks.' },
            { nivel: 3, titulo: 'Desperdicio', texto: '300 × 1.06.' }
          ],
          solucion: ['24.0 × 12.5 × 1.06 = 318 piezas.']
        },
        {
          id: 'con-t8-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Volumen de concreto fluido (grout) en castillos ahogados',
          enunciado: 'En un muro de 8.0 m × 3.0 m se cuelan 11 celdas verticales (cada 80 cm incluyendo extremos) de sección útil 10 cm × 12 cm.',
          datos: ['11 celdas verticales', 'Sección útil = 0.10 × 0.12 m', 'Altura H = 3.0 m'],
          pregunta: 'Calcula el volumen neto de grout necesario en litros (L).',
          unidad: 'L',
          respuestaCorrecta: 396.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 4.0,
          pistas: [
            { nivel: 1, titulo: '1 celda', texto: '0.10 × 0.12 × 3.0 = 0.036 m³ = 36 L.' },
            { nivel: 2, titulo: '11 celdas', texto: '11 × 36 L.' },
            { nivel: 3, titulo: 'Resultado', texto: '396 L.' }
          ],
          solucion: ['V = 11 × (0.10 × 0.12 × 3.0) × 1,000 = 396.0 L.']
        },
        {
          id: 'con-t8-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Control de colado en mampostería reforzada interiormente',
          enunciado: 'Supervisas un muro de block hueco reforzado interiormente listo para colar sus celdas verticales.',
          datos: ['Celdas angostas de ~10×12 cm', 'Varillas verticales continuas'],
          pregunta: '¿Qué medidas garantizan un colado monolítico sin oquedades?',
          opciones: [
            { id: 'a', texto: 'Usar concreto seco con grava de 1" y no revisar el fondo.' },
            { id: 'b', texto: 'Abrir ventanas de registro en la primera hilada para limpiar rebabas de mortero, verificar la varilla centrada y colar con grout fluido (revenimiento 20–25 cm, gravilla ≤ 3/8") picado o vibrado.' },
            { id: 'c', texto: 'Omitir el refuerzo horizontal en juntas.' },
            { id: 'd', texto: 'Llenar las celdas con arena seca.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Rebabas', texto: 'El mortero que cae al pegar blocks bloquea la base de la celda si no se limpia.' },
            { nivel: 2, titulo: 'Fluidez', texto: 'El grout debe fluir libremente alrededor de la varilla sin atorarse.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['Ventanas de limpieza, varillas limpias/centradas y grout fluido con agregado fino garantizan continuidad estructural. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t8-q1', pregunta: '¿Qué función cumple la escalerilla o refuerzo horizontal colocado cada 2–3 hiladas en muros de block?', opciones: ['Controlar agrietamiento por contracción y aumentar la resistencia al cortante sísmico.', 'Decorar la junta.', 'Reemplazar la cimentación.', 'Bajar la altura del muro.'], correcta: 0, explicacion: 'El acero horizontal cose grietas diagonales por sismo y contracción.' },
        { id: 'con-t8-q2', pregunta: 'El rendimiento estándar por m² de block hueco de 15×20×40 cm (con junta de 1 cm) es:', opciones: ['55 pzas/m²', '12.5 pzas/m²', '25 pzas/m²', '6 pzas/m²'], correcta: 1, explicacion: '1 / (0.40 × 0.20) = 12.5 piezas/m².' },
        { id: 'con-t8-q3', pregunta: '¿Qué tamaño máximo de agregado grueso debe usarse en el concreto fluido (grout) para celdas de block?', opciones: ['1 ½"', '3/4"', '3/8" (10 mm) o mortero fluido según ancho de celda.', 'Piedra bola de 3".'], correcta: 2, explicacion: 'Agregados mayores se atoran en la varilla dejando huecos peligrosos.' }
      ]
    },

    /* ===================== CAPÍTULO 9 (EXTRA 5) ===================== */
    {
      id: 'con-t9',
      numero: 9,
      titulo: 'Acabados y pisos (aplanados, firmes y recubrimientos)',
      resumen: 'Zarpeo y afine en muros, maestras de plomo, firmes nivelados, pendientes hacia coladera y cuantificación de piso cerámico.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Capas de piso terminado y aplanado en muro"><rect x="30" y="106" width="320" height="24" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="1.4"/><rect x="30" y="76" width="320" height="30" fill="#1e293b" stroke="#94a3b8" stroke-width="1.6"/><rect x="30" y="64" width="320" height="12" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="1.4"/><rect x="30" y="46" width="104" height="18" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><rect x="138" y="46" width="104" height="18" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><rect x="246" y="46" width="104" height="18" fill="#0f2942" stroke="#38bdf8" stroke-width="1.8"/><text x="40" y="34" fill="#7dd3fc" font-size="10.5" font-family="monospace">Loseta / Porcelanato + boquilla</text><text x="120" y="74" fill="#a7f3d0" font-size="9.5" font-family="monospace">Adhesivo (doble encolado)</text><text x="132" y="95" fill="#e2e8f0" font-size="10" font-family="monospace">Firme de concreto (8–10 cm)</text><text x="120" y="122" fill="#fde68a" font-size="10" font-family="monospace">Terreno compactado + polietileno</text></svg>`,
      pieDiagrama: 'Capas de un piso de edificación: subrasante compactada, firme nivelado, adhesivo y loseta cerámica.',
      teoria: {
        enPalabrasSimples:
          'Los acabados son la cara visible de la obra y representan gran parte del presupuesto. Un buen aplanado nace desde las maestras a plomo e hilo (primero zarpeo para adherencia, luego afine); un buen piso requiere firme bien nivelado (o con pendiente 1–2% hacia coladeras en áreas húmedas), juntas perimetrales para que no se "bote" con el calor y doble encolado en formatos grandes.',
        formulas: [
          {
            nombre: 'Cuantificación de mortero en aplanados y cajas de piso',
            expresion: 'V_mortero = A_aplanar · e_prom · (1 + %Desp)   |   Cajas = ⌈ [A_piso · (1 + %Desp)] / m²_por_caja ⌉',
            variables: 'e_prom en aplanado: 1.5–2.5 cm (desperdicio 12–15%); desperdicio en loseta: 7–10% en colocación ortogonal y 12–15% a 45° (diagonal).',
            equivalenciaIngles: 'Pendiente mínima en pisos de baño, regadera o patio: 1% a 2% (1 a 2 cm de caída por metro lineal).'
          }
        ],
        trampaExamen:
          'Olvidar multiplicar por 2 cuando el aplanado aplica a AMBAS caras del muro, o comprar piso justo por m² neto sin desperdicio (si falta 1 caja después, el lote cambia de tono!).',
        aplicacionLab:
          'En obra se golpea suavemente con nudillo o mazo de goma las losetas colocadas: un sonido hueco indica mala adherencia (falta de adhesivo) y riesgo de fractura.'
      },
      ejemploResuelto: {
        titulo: 'Mortero para aplanado de una fachada',
        enunciado: 'Se aplana una fachada de 50 m² netos con espesor promedio e = 2.0 cm y 15% de desperdicio. Calcula el volumen de mortero en m³.',
        datos: ['A = 50 m², e = 0.02 m', 'Desperdicio = 15% (1.15)'],
        pasos: [
          'Volumen neto: 50 × 0.02 = 1.00 m³.',
          'Con 15% de desperdicio: 1.00 × 1.15 = 1.15 m³ de mortero.'
        ],
        resultadoFinal: 'V_mortero = 1.15 m³'
      },
      ejercicios: [
        {
          id: 'con-t9-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Volumen de mortero para aplanado en ambas caras',
          enunciado: 'Muro de 10.0 m × 3.0 m (sin vanos) que se aplana por AMBAS caras con espesor promedio e = 2.0 cm y 15% de desperdicio.',
          datos: ['2 caras de 10.0 × 3.0 m', 'e = 2.0 cm = 0.02 m', 'Desperdicio = 15%'],
          pregunta: 'Calcula el volumen total de mortero en m³.',
          unidad: 'm³',
          respuestaCorrecta: 1.38,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.03,
          pistas: [
            { nivel: 1, titulo: 'Área total', texto: '2 × 10 × 3 = 60.0 m².' },
            { nivel: 2, titulo: 'Neto', texto: '60 × 0.02 = 1.20 m³.' },
            { nivel: 3, titulo: 'Desperdicio', texto: '1.20 × 1.15.' }
          ],
          solucion: ['A = 60 m² → V = 60 × 0.02 × 1.15 = 1.38 m³.']
        },
        {
          id: 'con-t9-e2',
          tipo: 'numerico',
          dificultad: 'Intermedio',
          titulo: 'Cajas de porcelanato 60×60 cm para una estancia',
          enunciado: 'Estancia de 7.20 m × 5.00 m con porcelanato en cajas de 1.44 m²/caja, considerando 10% de desperdicio por cortes y zoclo.',
          datos: ['7.20 × 5.00 m = 36.0 m²', '1.44 m²/caja', '10% desperdicio'],
          pregunta: 'Calcula el número de cajas a comprar (exacto o redondeado arriba).',
          unidad: 'cajas',
          respuestaCorrecta: 28,
          toleranciaPorcentaje: 2.5,
          toleranciaAbsoluta: 0.6,
          pistas: [
            { nivel: 1, titulo: 'Área con desp.', texto: '36.0 × 1.10 = 39.60 m².' },
            { nivel: 2, titulo: 'División', texto: '39.60 / 1.44 = 27.5 cajas.' },
            { nivel: 3, titulo: 'Compra', texto: 'Se piden 28 cajas del mismo lote/tono.' }
          ],
          solucion: ['(36.0 × 1.10) / 1.44 = 27.5 → 28 cajas.']
        },
        {
          id: 'con-t9-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Prevención de levantamiento ("tronado") de pisos cerámicos',
          enunciado: 'Un piso porcelanato de gran formato (60×60 cm) colocado a hueso (sin junta) sobre una terraza soleada se levanta en forma de carpa meses después.',
          datos: ['Dilatación térmica en terraza', 'Gran formato 60×60 cm'],
          pregunta: '¿Qué prácticas evitan el levantamiento y desprendimiento del porcelanato?',
          opciones: [
            { id: 'a', texto: 'Pegarlo solo con 4 "tortas" de cemento en las esquinas sin junta.' },
            { id: 'b', texto: 'Usar adhesivo flexible para porcelanato con llana dentada (doble encolado), respetar juntas entre piezas (≥ 2–3 mm) y dejar juntas perimetrales de dilatación.' },
            { id: 'c', texto: 'Colocarlo sobre tierra suelta.' },
            { id: 'd', texto: 'Quitar el firme de concreto.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Dilatación', texto: 'Sin juntas ni holgura perimetral, el piso choca contra los muros y se levanta.' },
            { nivel: 2, titulo: 'Adherencia', texto: 'El porcelanato tiene absorción casi nula (< 0.5%): exige adhesivo especializado y doble encolado.' },
            { nivel: 3, titulo: 'Conclusión', texto: 'Opción (b).' }
          ],
          solucion: ['Adhesivo adecuado con doble encolado, boquillas y juntas de movimiento absorben dilataciones y aseguran adherencia. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t9-q1', pregunta: '¿Para qué se colocan "maestras" de mortero antes de aplanar un muro?', opciones: ['Para definir el plano vertical a plomo y el espesor uniforme donde correrá la regla.', 'Para pintar el muro.', 'Para ahorrar arena.', 'Para sostener el techo.'], correcta: 0, explicacion: 'Las maestras garantizan verticalidad y espesor constante.' },
        { id: 'con-t9-q2', pregunta: '¿Qué pendiente mínima se recomienda en pisos de regaderas y patios exteriores hacia las coladeras?', opciones: ['0%', '1% a 2%', '15%', '30%'], correcta: 1, explicacion: '1–2% asegura escurrimiento sin encharcamientos ni incomodidad al caminar.' },
        { id: 'con-t9-q3', pregunta: '¿Qué desperdicio suele ser MAYOR al colocar piso cerámico?', opciones: ['Colocación en diagonal (45°).', 'Colocación ortogonal (a escuadra).', 'Ambos dan 0%.', 'Depende del color.'], correcta: 0, explicacion: 'Los cortes triangulares en todos los bordes elevan el desperdicio a 12–15%.' }
      ]
    },

    /* ===================== CAPÍTULO 10 (EXTRA 6) ===================== */
    {
      id: 'con-t10',
      numero: 10,
      titulo: 'Rendimientos y destajos (programación y mano de obra)',
      resumen: 'Rendimientos por cuadrilla, cálculo de duración de partidas, salario real (FASAR) y control de destajos.',
      svg: `<svg viewBox="0 0 380 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfica de avance de obra y rendimientos de cuadrillas"><line x1="48" y1="122" x2="348" y2="122" stroke="#64748b" stroke-width="1.8"/><line x1="48" y1="22" x2="48" y2="122" stroke="#64748b" stroke-width="1.8"/><rect x="64" y="34" width="90" height="18" rx="4" fill="#38bdf8"/><rect x="134" y="60" width="118" height="18" rx="4" fill="#f59e0b"/><rect x="230" y="86" width="96" height="18" rx="4" fill="#10b981"/><text x="70" y="47" fill="#082f49" font-size="10" font-family="monospace" font-weight="700">Cimentación</text><text x="142" y="73" fill="#0f172a" font-size="10" font-family="monospace" font-weight="700">Muros (m²/jor)</text><text x="238" y="99" fill="#022c22" font-size="10" font-family="monospace" font-weight="700">Acabados</text><text x="64" y="142" fill="#bae6fd" font-size="10.5" font-family="monospace">Duración = Cantidad / (N_cuadrillas · Rendimiento)</text></svg>`,
      pieDiagrama: 'Relación entre volumen de obra, rendimiento por cuadrilla, número de frentes y duración en programa de obra.',
      teoria: {
        enPalabrasSimples:
          'Saber cuánto concreto lleva una obra no basta para terminarla a tiempo ni dentro del presupuesto: hay que medir cuánto avanza una cuadrilla por día (rendimiento, por ejemplo 10–12 m² de muro por jornada). Con eso calculas cuántas cuadrillas meter para cumplir la fecha de entrega y controlas los pagos semanales por destajo (pago por obra realmente ejecutada y recibida).',
        formulas: [
          {
            nombre: 'Duración de actividad, costo unitario MO y pago a destajo',
            expresion: 'Duración (días) = Volumen / (N_cuadrillas · Rend)   |   Costo_MO_unit = Costo_cuadrilla / Rend   |   Destajo = Vol_ejecutado · Tarifa',
            variables: 'Rend: unidades ejecutadas por cuadrilla en 1 jornada de 8 h (ej. m²/jor, m³/jor, kg/jor); Costo_cuadrilla incluye salario real (salario nominal × FASAR).',
            equivalenciaIngles: 'FASAR (Factor de Salario Real en México): suele rondar 1.65 a 1.85 veces el salario base al integrar IMSS, INFONAVIT, aguinaldo, prima vacacional y días no laborados.'
          }
        ],
        trampaExamen:
          'Presupuestar mano de obra con el salario nominal en efectivo sin aplicar el FASAR (provocando pérdidas en licitaciones y obra formal), o pagar destajos por avance "estimado a ojo" sin generadores medidos y revisión de plomo/calidad.',
        aplicacionLab:
          'El residente de obra levanta cada semana números generadores de obra ejecutada para autorizar la nómina o destajo y comparar el avance real contra el programa (Gantt).'
      },
      ejemploResuelto: {
        titulo: 'Costo unitario y duración de muro de tabique',
        enunciado: 'Se ejecutarán 120 m² de muro de tabique. Una cuadrilla (1 oficial + 1 ayudante) cuesta $1,350 MXN/jornada (salario real) y rinde 10 m²/jornada. Calcula el costo unitario de MO y la duración con 2 cuadrillas.',
        datos: ['Volumen = 120 m²', 'Rendimiento = 10 m²/jor', 'Costo cuadrilla = $1,350 / jor', 'N = 2 cuadrillas'],
        pasos: [
          'Costo unitario de mano de obra: $1,350 / 10 m² = $135.00 MXN/m².',
          'Costo total de mano de obra: 120 × $135 = $16,200 MXN.',
          'Duración con 2 cuadrillas: 120 / (2 × 10) = 6.0 días laborales.'
        ],
        resultadoFinal: 'MO = $135/m² ($16,200 total)   |   Duración = 6.0 días'
      },
      ejercicios: [
        {
          id: 'con-t10-e1',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Duración de partida con múltiples cuadrillas',
          enunciado: 'Se deben levantar 240 m² de muro de block. Cada cuadrilla rinde 12 m²/día y se asignan 4 cuadrillas en paralelo.',
          datos: ['Volumen = 240 m²', 'Rendimiento = 12 m²/día por cuadrilla', 'N = 4 cuadrillas'],
          pregunta: 'Calcula cuántos días laborales tomará concluir los muros.',
          unidad: 'días',
          respuestaCorrecta: 5.0,
          toleranciaPorcentaje: 2,
          toleranciaAbsoluta: 0.1,
          pistas: [
            { nivel: 1, titulo: 'Producción diaria', texto: '4 cuadrillas × 12 m²/día = 48 m²/día.' },
            { nivel: 2, titulo: 'Duración', texto: '240 / 48.' },
            { nivel: 3, titulo: 'Resultado', texto: '5.0 días.' }
          ],
          solucion: ['Producción = 48 m²/día → Duración = 240 / 48 = 5.0 días.']
        },
        {
          id: 'con-t10-e2',
          tipo: 'numerico',
          dificultad: 'Básico',
          titulo: 'Liquidación de destajo semanal',
          enunciado: 'El destajo pactado para aplanado de muros es de 95 MXN/m². En la semana se midieron en generadores 148 m² ejecutados y aprobados.',
          datos: ['Tarifa destajo = 95 MXN/m²', 'Volumen verificado = 148 m²'],
          pregunta: 'Calcula el importe bruto a pagar en pesos MXN.',
          unidad: 'MXN',
          respuestaCorrecta: 14060,
          toleranciaPorcentaje: 1,
          toleranciaAbsoluta: 10,
          pistas: [
            { nivel: 1, titulo: 'Ecuación', texto: 'Importe = Volumen × Tarifa.' },
            { nivel: 2, titulo: 'Cálculo', texto: '148 × 95.' },
            { nivel: 3, titulo: 'Resultado', texto: '14,060 MXN.' }
          ],
          solucion: ['148 m² × 95 MXN/m² = 14,060 MXN.']
        },
        {
          id: 'con-t10-e3',
          tipo: 'criterio',
          dificultad: 'Examen',
          titulo: 'Control técnico del destajo y el FASAR',
          enunciado: 'Un contratista decide pagar a destajo para acelerar la obra, pero omite revisar calidad antes de autorizar la lista de raya del sábado.',
          datos: ['Destajo: pago por unidad ejecutada', 'FASAR: obligaciones patronales reales'],
          pregunta: '¿Cuál es la regla profesional para administrar destajos en obra?',
          opciones: [
            { id: 'a', texto: 'Pagar por adelantado el 100% antes de que trabajen.' },
            { id: 'b', texto: 'Autorizar destajos únicamente sobre volumen medido en generadores y trabajos que cumplan plomo, nivel y calidad especificados.' },
            { id: 'c', texto: 'El destajo exime al patrón de cumplir seguridad y prestaciones de ley.' },
            { id: 'd', texto: 'Meter 20 cuadrillas en un cuarto de 12 m² para terminar en 1 hora.' }
          ],
          respuestaCorrecta: 'b',
          pistas: [
            { nivel: 1, titulo: 'Riesgo del destajo', texto: 'Al querer producir rápido, puede descuidarse la calidad si no se supervisa.' },
            { nivel: 2, titulo: 'Generadores', texto: 'Todo pago se respalda con croquis y medidas reales.' },
            { nivel: 3, titulo: 'Hacinamiento', texto: 'Saturar un frente pequeño desploma el rendimiento por estorbo.' }
          ],
          solucion: ['El destajo acelera productividad solo si se vincula a recepción de calidad y generadores medidos. Opción correcta: (b).']
        }
      ],
      quiz: [
        { id: 'con-t10-q1', pregunta: '¿Qué contempla el Factor de Salario Real (FASAR) en análisis de precios unitarios en México?', opciones: ['Solo el salario diario en efectivo.', 'Prestaciones de ley (aguinaldo, vacaciones, primas), cuotas patronales IMSS/INFONAVIT y días no trabajados pagados.', 'El precio del cemento.', 'El IVA de los materiales.'], correcta: 1, explicacion: 'El FASAR convierte el salario nominal en el costo real diario para la empresa.' },
        { id: 'con-t10-q2', pregunta: '¿Qué son los "números generadores" en obra?', opciones: ['El respaldo aritmético y croquis detallado que cuantifica el volumen real ejecutado para cobrar estimaciones o pagar destajos.', 'Los teléfonos de proveedores.', 'El código postal del predio.', 'Las claves de las varillas.'], correcta: 0, explicacion: 'Documentan con trazabilidad cada m², m³ o kg ejecutado.' },
        { id: 'con-t10-q3', pregunta: 'Si el rendimiento real de una cuadrilla cae por debajo del presupuestado pagando por jornada fija, el costo unitario de mano de obra:', opciones: ['Disminuye.', 'Aumenta (pérdida para la obra).', 'No cambia.', 'Se vuelve cero.'], correcta: 1, explicacion: 'Costo unitario = Costo cuadrilla / Rendimiento: menor rendimiento sube el costo por unidad.' }
      ]
    }
  ]
});
