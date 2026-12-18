/* CivilCUCEI Study — Motor principal de la PWA (sin dependencias ni bundlers) */
(() => {
  'use strict';

  const STORAGE_KEY = 'civilcucei_study_state_v1';
  const SCHEMA_VERSION = 1;
  const QUIZ_PASS_SCORE = 70;
  const WEIGHTS = {
    EJERCICIOS: 50,
    TEORIA: 30,
    QUIZ: 20
  };

  /* =========================================================================
   * 1. CAPA DE PERSISTENCIA MODULAR (localStorage listo para Firebase Firestore)
   * ========================================================================= */
  const createEmptyState = () => ({
    schemaVersion: SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    teoriaComprendida: {},    // { [temaId]: true }
    ejerciciosResueltos: {},  // { [ejId]: { correcto: true, intentos, ultimaRespuesta, fecha } }
    quizzes: {},              // { [temaId]: { mejorPuntaje, aprobado, intentos, ultimoPuntaje, fecha } }
    errores: {},              // { [ejId]: { cursoId, temaId, ejercicioId, fallos, ultimaRespuesta, fechaUltimoFallo, resueltoDespues } }
    checkpoint: null          // { cursoId, temaId, subtab: 'teoria'|'ejercicios'|'quiz', ejercicioIdx: 0, fecha }
  });

  const StorageService = (() => {
    let cloudAdapter = null; // Gancho para inyectar Firebase Cloud Firestore en el futuro

    const sanitizeState = (raw) => {
      const base = createEmptyState();
      if (!raw || typeof raw !== 'object') return base;
      return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt,
        teoriaComprendida: raw.teoriaComprendida && typeof raw.teoriaComprendida === 'object' ? { ...raw.teoriaComprendida } : {},
        ejerciciosResueltos: raw.ejerciciosResueltos && typeof raw.ejerciciosResueltos === 'object' ? { ...raw.ejerciciosResueltos } : {},
        quizzes: raw.quizzes && typeof raw.quizzes === 'object' ? { ...raw.quizzes } : {},
        errores: raw.errores && typeof raw.errores === 'object' ? { ...raw.errores } : {},
        checkpoint: raw.checkpoint && typeof raw.checkpoint === 'object' ? { ...raw.checkpoint } : null
      };
    };

    const load = () => {
      try {
        const serialized = localStorage.getItem(STORAGE_KEY);
        if (!serialized) return createEmptyState();
        return sanitizeState(JSON.parse(serialized));
      } catch (err) {
        console.warn('Error al leer localStorage, se usará estado limpio:', err);
        return createEmptyState();
      }
    };

    const save = (state) => {
      state.updatedAt = new Date().toISOString();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.error('No se pudo guardar en localStorage:', err);
      }
      if (cloudAdapter && typeof cloudAdapter.save === 'function') {
        Promise.resolve(cloudAdapter.save(state)).catch((e) =>
          console.warn('Error sincronizando con adaptador cloud:', e)
        );
      }
    };

    const exportBackup = (state) => {
      const payload = {
        app: 'CivilCUCEI Study',
        exportedAt: new Date().toISOString(),
        schemaVersion: SCHEMA_VERSION,
        data: state
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const dateStr = new Date().toISOString().slice(0, 10);
      const a = document.createElement('a');
      a.href = url;
      a.download = `civilcucei-respaldo-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const parseBackup = (jsonText) => {
      const parsed = JSON.parse(jsonText);
      const candidate = parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (!candidate || typeof candidate !== 'object') {
        throw new Error('Estructura JSON inválida.');
      }
      const hasKnownKeys =
        'teoriaComprendida' in candidate ||
        'ejerciciosResueltos' in candidate ||
        'quizzes' in candidate ||
        'errores' in candidate;
      if (!hasKnownKeys) {
        throw new Error('El archivo no corresponde a un respaldo de CivilCUCEI Study.');
      }
      return sanitizeState(candidate);
    };

    const setCloudAdapter = (adapter) => {
      cloudAdapter = adapter;
    };

    return { load, save, exportBackup, parseBackup, setCloudAdapter, createEmptyState };
  })();

  // Exponer gancho limpio para futura integración con Firebase Cloud Firestore
  window.CivilCUCEIStorage = StorageService;

  /* =========================================================================
   * 2. CATÁLOGO Y BÚSQUEDA DE CURSOS / TEMAS / EJERCICIOS
   * ========================================================================= */
  const getCursos = () => (Array.isArray(window.CURSOS) ? window.CURSOS : []);

  const findCurso = (cursoId) => getCursos().find((c) => c.id === cursoId) || null;

  const findTema = (cursoId, temaId) => {
    const curso = findCurso(cursoId);
    if (!curso) return null;
    return curso.temas.find((t) => t.id === temaId) || null;
  };

  const findEjercicioRef = (ejercicioId) => {
    for (const curso of getCursos()) {
      for (const tema of curso.temas) {
        const idx = tema.ejercicios.findIndex((e) => e.id === ejercicioId);
        if (idx !== -1) {
          return { curso, tema, ejercicio: tema.ejercicios[idx], ejercicioIdx: idx };
        }
      }
    }
    return null;
  };

  /* =========================================================================
   * 3. MOTOR DE PROGRESO PONDERADO REAL (50% Ejercicios / 30% Teoría / 20% Quiz)
   * ========================================================================= */
  const ProgressEngine = {
    calcTema(tema, state) {
      const totalEj = tema.ejercicios.length;
      const resueltosEj = tema.ejercicios.filter((e) => Boolean(state.ejerciciosResueltos[e.id]?.correcto)).length;
      const teoriaOk = Boolean(state.teoriaComprendida[tema.id]);
      const quizRec = state.quizzes[tema.id];
      const quizOk = Boolean(quizRec && quizRec.aprobado && quizRec.mejorPuntaje >= QUIZ_PASS_SCORE);

      const ejScore = totalEj > 0 ? (resueltosEj / totalEj) * WEIGHTS.EJERCICIOS : 0;
      const teoriaScore = teoriaOk ? WEIGHTS.TEORIA : 0;
      const quizScore = quizOk ? WEIGHTS.QUIZ : 0;
      const total = Math.round(ejScore + teoriaScore + quizScore);

      return {
        total,
        resueltosEj,
        totalEj,
        teoriaOk,
        quizOk,
        mejorPuntajeQuiz: quizRec ? quizRec.mejorPuntaje : null,
        ejScore,
        teoriaScore,
        quizScore
      };
    },

    calcCurso(curso, state) {
      const totalTemas = curso.temas.length;
      let totalEj = 0;
      let resueltosEj = 0;
      let teoriaOkCount = 0;
      let quizOkCount = 0;

      for (const tema of curso.temas) {
        totalEj += tema.ejercicios.length;
        resueltosEj += tema.ejercicios.filter((e) => Boolean(state.ejerciciosResueltos[e.id]?.correcto)).length;
        if (state.teoriaComprendida[tema.id]) teoriaOkCount += 1;
        if (state.quizzes[tema.id]?.aprobado) quizOkCount += 1;
      }

      const ejScore = totalEj > 0 ? (resueltosEj / totalEj) * WEIGHTS.EJERCICIOS : 0;
      const teoriaScore = totalTemas > 0 ? (teoriaOkCount / totalTemas) * WEIGHTS.TEORIA : 0;
      const quizScore = totalTemas > 0 ? (quizOkCount / totalTemas) * WEIGHTS.QUIZ : 0;
      const total = Math.round(ejScore + teoriaScore + quizScore);

      return {
        total,
        totalTemas,
        totalEj,
        resueltosEj,
        teoriaOkCount,
        quizOkCount,
        ejScore: Math.round(ejScore * 10) / 10,
        teoriaScore: Math.round(teoriaScore * 10) / 10,
        quizScore: Math.round(quizScore * 10) / 10
      };
    },

    calcGlobal(state) {
      const cursos = getCursos();
      let totalTemas = 0;
      let totalEj = 0;
      let resueltosEj = 0;
      let teoriaOkCount = 0;
      let quizOkCount = 0;

      for (const curso of cursos) {
        const c = this.calcCurso(curso, state);
        totalTemas += c.totalTemas;
        totalEj += c.totalEj;
        resueltosEj += c.resueltosEj;
        teoriaOkCount += c.teoriaOkCount;
        quizOkCount += c.quizOkCount;
      }

      const ejScore = totalEj > 0 ? (resueltosEj / totalEj) * WEIGHTS.EJERCICIOS : 0;
      const teoriaScore = totalTemas > 0 ? (teoriaOkCount / totalTemas) * WEIGHTS.TEORIA : 0;
      const quizScore = totalTemas > 0 ? (quizOkCount / totalTemas) * WEIGHTS.QUIZ : 0;
      const total = Math.round(ejScore + teoriaScore + quizScore);

      return {
        total,
        totalTemas,
        totalEj,
        resueltosEj,
        teoriaOkCount,
        quizOkCount,
        ejScore: Math.round(ejScore * 10) / 10,
        teoriaScore: Math.round(teoriaScore * 10) / 10,
        quizScore: Math.round(quizScore * 10) / 10
      };
    },

    getPendingErrorCount(state) {
      return Object.values(state.errores).filter((e) => !e.resueltoDespues).length;
    }
  };

  /* =========================================================================
   * 4. ESTADO EN MEMORIA Y ENRUTAMIENTO INTERNO
   * ========================================================================= */
  let appState = StorageService.load();

  // Estado transitorio de interfaz (no persistido)
  const ui = {
    view: 'home',            // 'home' | 'cursos' | 'curso' | 'tema' | 'errores' | 'progreso'
    cursoId: null,
    temaId: null,
    subtab: 'teoria',        // 'teoria' | 'ejercicios' | 'quiz'
    errorFilter: 'pendientes', // 'pendientes' | 'superados' | 'todos'
    activeErrorPracticeId: null,
    hintLevels: {},          // { [ejId]: 0..3 } pistas reveladas por ejercicio
    draftAnswers: {},        // { [ejId]: string } borrador actual del usuario
    lastFeedback: {},        // { [ejId]: { ok: boolean, message: string, submittedVal: string } }
    quizSelections: {},      // { [temaId]: { [qId]: number } }
    quizResult: {}           // { [temaId]: { puntaje, aciertos, total, aprobado, detalles } }
  };

  const mainEl = document.getElementById('app-main');
  const toastContainer = document.getElementById('toast-container');
  const errorBadgeEl = document.getElementById('nav-error-badge');

  /* =========================================================================
   * 5. UTILIDADES (escape HTML, fechas, íconos, toast, evaluación numérica)
   * ========================================================================= */
  const escapeHtml = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const formatRelativeDate = (iso) => {
    if (!iso) return 'Reciente';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return 'Reciente';
    const diffMin = Math.floor((Date.now() - d.getTime()) / 60000);
    if (diffMin < 1) return 'Hace un momento';
    if (diffMin < 60) return `Hace ${diffMin} min`;
    const diffH = Math.floor(diffMin / 60);
    if (diffH < 24) return `Hace ${diffH} h`;
    return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });
  };

  const showToast = (message, type = 'info') => {
    if (!toastContainer) return;
    const el = document.createElement('div');
    el.className = `toast-msg ${
      type === 'success'
        ? 'toast-success'
        : type === 'warning'
        ? 'toast-warning'
        : type === 'error'
        ? 'toast-error'
        : ''
    }`;
    el.textContent = message;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 200ms ease';
      setTimeout(() => el.remove(), 220);
    }, 3000);
  };

  const getCourseIconSvg = (key) => {
    const icons = {
      beam: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16M4 19h16M12 5v14M7 5v3M17 5v3M7 16v3M17 16v3"/></svg>`,
      water: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7 6.3 9.2a7 7 0 1 0 11.4 0L12 2.7z"/><path d="M9 15a3 3 0 0 0 3 2"/></svg>`,
      layers: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 2 8 12 13 22 8 12 3"/><polyline points="2 13 12 18 22 13"/><polyline points="2 17.5 12 22.5 22 17.5"/></svg>`,
      building: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/></svg>`
    };
    return icons[key] || icons.beam;
  };

  const chevronSvg = `<svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;

  const parseNumericInput = (raw) => {
    if (typeof raw !== 'string' && typeof raw !== 'number') return NaN;
    const cleaned = String(raw)
      .trim()
      .replace(/,/g, '.')
      .replace(/\s+/g, '')
      .replace(/[^0-9eE.+-]/g, '');
    if (!cleaned || cleaned === '.' || cleaned === '-' || cleaned === '+') return NaN;
    return Number(cleaned);
  };

  const evaluateExercise = (ejercicio, rawAnswer) => {
    if (ejercicio.tipo === 'criterio') {
      const selected = String(rawAnswer || '').trim().toLowerCase();
      if (!selected) {
        return { valid: false, message: 'Selecciona una opción antes de comprobar.' };
      }
      const ok = selected === String(ejercicio.respuestaCorrecta).toLowerCase();
      return {
        valid: true,
        ok,
        submittedVal: selected.toUpperCase(),
        message: ok
          ? '¡Correcto! Aplicaste bien el criterio técnico.'
          : `Incorrecto (elegiste ${selected.toUpperCase()}). Revisa la solución paso a paso y el ejercicio quedó guardado en Repaso.`
      };
    }

    // Numérico con tolerancia por redondeo (±% o ±absoluta)
    const val = parseNumericInput(rawAnswer);
    if (Number.isNaN(val)) {
      return { valid: false, message: 'Ingresa un valor numérico válido (puedes usar punto o coma decimal).' };
    }
    const expected = Number(ejercicio.respuestaCorrecta);
    const pctTol = Number(ejercicio.toleranciaPorcentaje ?? 2);
    const absTol = Number(ejercicio.toleranciaAbsoluta ?? 0.05);
    const allowedDiff = Math.max(Math.abs(expected) * (pctTol / 100), absTol);
    const diff = Math.abs(val - expected);
    const ok = diff <= allowedDiff + 1e-9;

    return {
      valid: true,
      ok,
      submittedVal: `${val} ${ejercicio.unidad || ''}`.trim(),
      message: ok
        ? `¡Correcto! Tu resultado (${val} ${ejercicio.unidad}) está dentro de la tolerancia de redondeo (esperado: ${expected} ${ejercicio.unidad}).`
        : `No coincide (${val} ${ejercicio.unidad}). El valor esperado es ${expected} ${ejercicio.unidad} (±${pctTol}%). Se registró en tu Bitácora de Errores para repasar.`
    };
  };

  /* =========================================================================
   * 6. ACCIONES DE ESTADO (Checkpoint, Teoría, Ejercicios, Quiz, Errores)
   * ========================================================================= */
  const saveCheckpoint = (cursoId, temaId, subtab = 'teoria', ejercicioIdx = 0) => {
    appState.checkpoint = {
      cursoId,
      temaId,
      subtab,
      ejercicioIdx,
      fecha: new Date().toISOString()
    };
    StorageService.save(appState);
  };

  const toggleTeoriaComprendida = (temaId) => {
    const next = !appState.teoriaComprendida[temaId];
    if (next) {
      appState.teoriaComprendida[temaId] = true;
      showToast('Teoría marcada como Comprendido (+30% del tema).', 'success');
    } else {
      delete appState.teoriaComprendida[temaId];
      showToast('Marca de teoría retirada.', 'info');
    }
    StorageService.save(appState);
    render();
  };

  const submitExerciseAnswer = (cursoId, temaId, ejercicio, rawAnswer) => {
    const res = evaluateExercise(ejercicio, rawAnswer);
    if (!res.valid) {
      showToast(res.message, 'warning');
      return;
    }

    const prev = appState.ejerciciosResueltos[ejercicio.id];
    const intentos = (prev?.intentos || 0) + 1;

    if (res.ok) {
      appState.ejerciciosResueltos[ejercicio.id] = {
        correcto: true,
        intentos,
        ultimaRespuesta: res.submittedVal,
        fecha: new Date().toISOString()
      };
      if (appState.errores[ejercicio.id]) {
        appState.errores[ejercicio.id].resueltoDespues = true;
        appState.errores[ejercicio.id].fechaSuperado = new Date().toISOString();
      }
      showToast('¡Ejercicio resuelto correctamente!', 'success');
    } else {
      // No sobreescribe si ya había sido resuelto antes, pero sí registra el fallo en bitácora
      if (!prev?.correcto) {
        appState.ejerciciosResueltos[ejercicio.id] = {
          correcto: false,
          intentos,
          ultimaRespuesta: res.submittedVal,
          fecha: new Date().toISOString()
        };
      }
      const errPrev = appState.errores[ejercicio.id];
      appState.errores[ejercicio.id] = {
        cursoId,
        temaId,
        ejercicioId: ejercicio.id,
        fallos: (errPrev?.fallos || 0) + 1,
        ultimaRespuesta: res.submittedVal,
        fechaUltimoFallo: new Date().toISOString(),
        resueltoDespues: false
      };
      showToast('Respuesta incorrecta. Guardado en tu Bitácora de Errores.', 'error');
    }

    ui.lastFeedback[ejercicio.id] = {
      ok: res.ok,
      message: res.message,
      submittedVal: res.submittedVal,
      justSubmitted: true
    };

    StorageService.save(appState);
    render();
  };

  const submitQuiz = (tema) => {
    const selections = ui.quizSelections[tema.id] || {};
    const total = tema.quiz.length;
    const answered = tema.quiz.filter((q) => typeof selections[q.id] === 'number').length;

    if (answered < total) {
      showToast(`Responde las ${total} preguntas antes de calificar (llevas ${answered}/${total}).`, 'warning');
      return;
    }

    let aciertos = 0;
    const detalles = tema.quiz.map((q) => {
      const elegida = selections[q.id];
      const ok = elegida === q.correcta;
      if (ok) aciertos += 1;
      return { id: q.id, elegida, correcta: q.correcta, ok };
    });

    const puntaje = Math.round((aciertos / total) * 100);
    const aprobadoAhora = puntaje >= QUIZ_PASS_SCORE;
    const prev = appState.quizzes[tema.id];
    const mejorPuntaje = Math.max(puntaje, prev?.mejorPuntaje || 0);
    const aprobado = Boolean(prev?.aprobado || aprobadoAhora);

    appState.quizzes[tema.id] = {
      mejorPuntaje,
      ultimoPuntaje: puntaje,
      aprobado,
      intentos: (prev?.intentos || 0) + 1,
      fecha: new Date().toISOString()
    };

    ui.quizResult[tema.id] = { puntaje, aciertos, total, aprobado: aprobadoAhora, detalles };
    StorageService.save(appState);

    if (aprobadoAhora) {
      showToast(`¡Mini-quiz aprobado con ${puntaje}%! (+20% del tema).`, 'success');
    } else {
      showToast(`Obtuviste ${puntaje}%. Necesitas al menos ${QUIZ_PASS_SCORE}% para aprobar.`, 'warning');
    }
    render();
  };

  const removeErrorEntry = (ejercicioId) => {
    delete appState.errores[ejercicioId];
    if (ui.activeErrorPracticeId === ejercicioId) {
      ui.activeErrorPracticeId = null;
    }
    StorageService.save(appState);
    showToast('Registro eliminado de la bitácora.', 'info');
    render();
  };

  /* =========================================================================
   * 7. NAVEGACIÓN
   * ========================================================================= */
  const navigate = (view, params = {}) => {
    ui.view = view;
    if ('cursoId' in params) ui.cursoId = params.cursoId;
    if ('temaId' in params) ui.temaId = params.temaId;
    if ('subtab' in params) ui.subtab = params.subtab;

    if (view === 'tema' && ui.cursoId && ui.temaId) {
      saveCheckpoint(ui.cursoId, ui.temaId, ui.subtab || 'teoria', params.ejercicioIdx || 0);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const updateBottomNav = () => {
    const activeTab =
      ui.view === 'curso' || ui.view === 'tema' ? 'cursos' : ui.view;

    document.querySelectorAll('#bottom-nav [data-nav]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-nav') === activeTab;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    const pendingErrs = ProgressEngine.getPendingErrorCount(appState);
    if (errorBadgeEl) {
      if (pendingErrs > 0) {
        errorBadgeEl.textContent = pendingErrs > 99 ? '99+' : String(pendingErrs);
        errorBadgeEl.classList.remove('hidden');
      } else {
        errorBadgeEl.classList.add('hidden');
      }
    }
  };

  /* =========================================================================
   * 8. COMPONENTES REUTILIZABLES (Tarjeta de Ejercicio con colapsables)
   * ========================================================================= */
  const renderExerciseCard = (cursoId, temaId, ej, index, contextPrefix = 'topic') => {
    const solvedRec = appState.ejerciciosResueltos[ej.id];
    const isSolved = Boolean(solvedRec?.correcto);
    const hasPendingError = Boolean(appState.errores[ej.id] && !appState.errores[ej.id].resueltoDespues);
    const revealedHints = ui.hintLevels[ej.id] || 0;
    const draft = ui.draftAnswers[ej.id] ?? '';
    const feedback = ui.lastFeedback[ej.id];
    const shouldOpenSolution = Boolean(feedback?.justSubmitted || isSolved);

    const diffTagClass =
      ej.dificultad === 'Examen'
        ? 'tag-amber'
        : ej.dificultad === 'Intermedio'
        ? 'tag-blue'
        : '';

    const statusBadge = isSolved
      ? `<span class="tag-chip tag-green">✓ Resuelto</span>`
      : hasPendingError
      ? `<span class="tag-chip tag-rose">En repaso</span>`
      : `<span class="tag-chip">Pendiente</span>`;

    const hintsHtml = ej.pistas
      .map((p, idx) => {
        const unlocked = idx < revealedHints;
        if (!unlocked) return '';
        return `
          <div class="rounded-xl bg-slate-900/90 border border-slate-700/60 p-3 mt-2">
            <div class="text-xs font-bold text-amber-400 uppercase tracking-wide mb-1">Pista ${p.nivel} · ${escapeHtml(p.titulo)}</div>
            <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(p.texto)}</p>
          </div>
        `;
      })
      .join('');

    const inputBlock =
      ej.tipo === 'numerico'
        ? `
          <div class="mt-4">
            <label for="input-${contextPrefix}-${ej.id}" class="block text-xs font-semibold uppercase tracking-wide text-slate-300 mb-2">
              Tu respuesta (${escapeHtml(ej.unidad)})
            </label>
            <div class="flex gap-2 items-stretch">
              <div class="relative flex-1">
                <input
                  id="input-${contextPrefix}-${ej.id}"
                  type="text"
                  inputmode="decimal"
                  autocomplete="off"
                  data-exercise-input="${ej.id}"
                  value="${escapeHtml(draft)}"
                  placeholder="Ej. ${escapeHtml(String(Math.round(ej.respuestaCorrecta * 10) / 10).replace(/\d/g, '0'))}"
                  class="eng-input pr-16"
                />
                <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-semibold text-slate-400 pointer-events-none">
                  ${escapeHtml(ej.unidad)}
                </span>
              </div>
              <button
                type="button"
                class="btn-touch btn-primary shrink-0 px-5"
                data-action="submit-exercise"
                data-curso-id="${cursoId}"
                data-tema-id="${temaId}"
                data-ej-id="${ej.id}"
              >
                Comprobar
              </button>
            </div>
            <p class="text-[11px] text-slate-400 mt-1.5">
              Tolerancia automática por redondeo: ±${ej.toleranciaPorcentaje ?? 2}% (o ±${ej.toleranciaAbsoluta ?? 0.05} ${escapeHtml(ej.unidad)}).
            </p>
          </div>
        `
        : `
          <div class="mt-4 space-y-2.5" role="radiogroup" aria-label="Opciones del ejercicio">
            ${ej.opciones
              .map((op) => {
                const isSelected = String(draft).toLowerCase() === op.id.toLowerCase();
                let extraClass = isSelected ? 'is-selected' : '';
                if (feedback) {
                  if (op.id === ej.respuestaCorrecta && (feedback.ok || feedback.justSubmitted)) {
                    extraClass = 'is-correct';
                  } else if (isSelected && !feedback.ok) {
                    extraClass = 'is-wrong';
                  }
                }
                return `
                  <button
                    type="button"
                    class="choice-option ${extraClass}"
                    data-action="select-criteria"
                    data-ej-id="${ej.id}"
                    data-option-id="${op.id}"
                  >
                    <span class="inline-flex items-center justify-center w-6 h-6 rounded-md bg-slate-800 border border-slate-600 text-xs font-bold uppercase shrink-0 mt-0.5">
                      ${escapeHtml(op.id)}
                    </span>
                    <span>${escapeHtml(op.texto)}</span>
                  </button>
                `;
              })
              .join('')}
            <button
              type="button"
              class="btn-touch btn-primary w-full mt-2"
              data-action="submit-exercise"
              data-curso-id="${cursoId}"
              data-tema-id="${temaId}"
              data-ej-id="${ej.id}"
            >
              Comprobar respuesta
            </button>
          </div>
        `;

    const feedbackBanner = feedback
      ? `
        <div class="mt-3 rounded-xl p-3 text-sm leading-relaxed border ${
          feedback.ok
            ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-100'
            : 'bg-rose-950/60 border-rose-500/40 text-rose-100'
        }">
          <div class="font-bold mb-0.5">${feedback.ok ? 'Resultado correcto' : 'Revisa tu planteamiento'}</div>
          <div>${escapeHtml(feedback.message)}</div>
        </div>
      `
      : '';

    return `
      <article class="card-surface p-4 sm:p-5 space-y-3.5" data-exercise-card="${ej.id}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="tag-chip tag-blue">Ejercicio ${index + 1}</span>
            <span class="tag-chip ${diffTagClass}">${escapeHtml(ej.dificultad)}</span>
            <span class="tag-chip">${ej.tipo === 'numerico' ? 'Numérico' : 'Criterio'}</span>
          </div>
          ${statusBadge}
        </div>

        <div>
          <h3 class="text-base font-bold text-slate-50">${escapeHtml(ej.titulo)}</h3>
          <p class="text-sm text-slate-300 leading-relaxed mt-1.5">${escapeHtml(ej.enunciado)}</p>
          <p class="text-sm font-semibold text-sky-200 mt-2.5">${escapeHtml(ej.pregunta)}</p>
        </div>

        <!-- Colapsable: Datos -->
        <details class="accordion-box" open>
          <summary>
            <span>Datos del problema (${ej.datos.length})</span>
            ${chevronSvg}
          </summary>
          <div class="accordion-body pt-2.5">
            <ul class="space-y-1.5 text-sm text-slate-200 font-mono">
              ${ej.datos
                .map(
                  (d) =>
                    `<li class="flex items-start gap-2"><span class="text-sky-400">•</span><span>${escapeHtml(d)}</span></li>`
                )
                .join('')}
            </ul>
          </div>
        </details>

        <!-- Colapsable: Pistas escalonadas -->
        <details class="accordion-box" ${revealedHints > 0 ? 'open' : ''}>
          <summary>
            <span>Pistas escalonadas (${revealedHints}/${ej.pistas.length} reveladas)</span>
            ${chevronSvg}
          </summary>
          <div class="accordion-body pt-3">
            ${
              revealedHints === 0
                ? `<p class="text-xs text-slate-400 mb-2.5">Desbloquea una pista a la vez para avanzar sin revelar la solución completa.</p>`
                : hintsHtml
            }
            <div class="flex flex-wrap gap-2 mt-3">
              ${
                revealedHints < ej.pistas.length
                  ? `
                    <button
                      type="button"
                      class="btn-touch btn-secondary flex-1 text-xs"
                      data-action="reveal-hint"
                      data-ej-id="${ej.id}"
                      data-max-hints="${ej.pistas.length}"
                    >
                      Mostrar pista ${revealedHints + 1} de ${ej.pistas.length}
                    </button>
                  `
                  : `<span class="text-xs text-amber-300 font-medium">Todas las pistas están visibles.</span>`
              }
            </div>
          </div>
        </details>

        ${inputBlock}
        ${feedbackBanner}

        <!-- Colapsable: Solución detallada paso a paso -->
        <details class="accordion-box" ${shouldOpenSolution ? 'open' : ''}>
          <summary>
            <span>Solución paso a paso</span>
            ${chevronSvg}
          </summary>
          <div class="accordion-body pt-3">
            <ol class="space-y-2 text-sm text-slate-200 leading-relaxed">
              ${ej.solucion
                .map(
                  (paso, idx) => `
                  <li class="flex items-start gap-2.5">
                    <span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 text-[11px] font-bold shrink-0 mt-0.5">${idx + 1}</span>
                    <span>${escapeHtml(paso)}</span>
                  </li>
                `
                )
                .join('')}
            </ol>
          </div>
        </details>
      </article>
    `;
  };

  /* =========================================================================
   * 9. VISTAS PRINCIPALES
   * ========================================================================= */

  // --- VISTA: INICIO ---
  const renderHomeView = () => {
    const globalProg = ProgressEngine.calcGlobal(appState);
    const pendingErrors = ProgressEngine.getPendingErrorCount(appState);
    const cursos = getCursos();

    // Construir bloque "Continuar donde me quedé"
    let checkpointHtml = '';
    const cp = appState.checkpoint;
    const cpCurso = cp ? findCurso(cp.cursoId) : null;
    const cpTema = cp && cpCurso ? findTema(cp.cursoId, cp.temaId) : null;
    const subtabLabel = {
      teoria: 'Micro-teoría',
      ejercicios: 'Ejercicios',
      quiz: 'Mini-quiz'
    };

    if (cpCurso && cpTema) {
      checkpointHtml = `
        <section class="card-elevated p-4 sm:p-5 space-y-3" aria-label="Continuar estudio">
          <div class="flex items-center justify-between gap-2">
            <span class="tag-chip tag-amber">Última sesión · ${escapeHtml(formatRelativeDate(cp.fecha))}</span>
            <span class="text-xs font-mono text-slate-400">${escapeHtml(cpCurso.codigo)}</span>
          </div>
          <div>
            <div class="text-xs font-semibold uppercase tracking-wide text-sky-400">${escapeHtml(cpCurso.nombre)}</div>
            <h2 class="text-base font-bold text-slate-50 mt-0.5">Tema ${cpTema.numero}: ${escapeHtml(cpTema.titulo)}</h2>
            <p class="text-xs text-slate-400 mt-1">Sección abierta: ${escapeHtml(subtabLabel[cp.subtab] || 'Micro-teoría')}</p>
          </div>
          <button
            id="btn-continue-checkpoint"
            type="button"
            class="btn-touch btn-amber w-full"
            data-action="resume-checkpoint"
          >
            Continuar donde me quedé →
          </button>
        </section>
      `;
    } else if (cursos.length > 0 && cursos[0].temas.length > 0) {
      const firstC = cursos[0];
      const firstT = firstC.temas[0];
      checkpointHtml = `
        <section class="card-elevated p-4 sm:p-5 space-y-3" aria-label="Comenzar estudio">
          <span class="tag-chip tag-blue">Listo para empezar · Offline-first</span>
          <div>
            <h2 class="text-base font-bold text-slate-50">Inicia tu ruta de estudio CUCEI</h2>
            <p class="text-sm text-slate-300 mt-1">
              Empieza con <strong>${escapeHtml(firstC.nombre)}</strong> — Tema 1: ${escapeHtml(firstT.titulo)}.
            </p>
          </div>
          <button
            id="btn-start-first"
            type="button"
            class="btn-touch btn-amber w-full"
            data-action="open-tema"
            data-curso-id="${firstC.id}"
            data-tema-id="${firstT.id}"
            data-subtab="teoria"
          >
            Comenzar primer tema →
          </button>
        </section>
      `;
    }

    return `
      <div class="view-enter space-y-5">
        <!-- Hero compacto + Progreso global -->
        <section class="card-surface p-5 space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h1 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-50">
                Tu estudio de Ingeniería Civil
              </h1>
              <p class="text-sm text-slate-400 mt-1">
                4 materias clave del CUCEI · 100% funcional sin internet.
              </p>
            </div>
            <div class="text-right shrink-0">
              <div class="text-3xl font-extrabold font-mono text-sky-400 leading-none">${globalProg.total}%</div>
              <div class="text-[11px] text-slate-400 mt-1">Avance global</div>
            </div>
          </div>

          <div class="progress-track" role="progressbar" aria-valuenow="${globalProg.total}" aria-valuemin="0" aria-valuemax="100">
            <div class="progress-fill" style="width: ${globalProg.total}%"></div>
          </div>

          <div class="grid grid-cols-3 gap-2 pt-1 text-center">
            <div class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
              <div class="text-sm font-bold font-mono text-slate-100">${globalProg.resueltosEj}/${globalProg.totalEj}</div>
              <div class="text-[11px] text-slate-400">Ejercicios (50%)</div>
            </div>
            <div class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
              <div class="text-sm font-bold font-mono text-slate-100">${globalProg.teoriaOkCount}/${globalProg.totalTemas}</div>
              <div class="text-[11px] text-slate-400">Teoría (30%)</div>
            </div>
            <div class="rounded-xl bg-slate-900/75 border border-slate-800 p-2.5">
              <div class="text-sm font-bold font-mono text-slate-100">${globalProg.quizOkCount}/${globalProg.totalTemas}</div>
              <div class="text-[11px] text-slate-400">Quizzes (20%)</div>
            </div>
          </div>
        </section>

        ${checkpointHtml}

        ${
          pendingErrors > 0
            ? `
            <section class="trap-callout flex items-center justify-between gap-3">
              <div>
                <div class="text-sm font-bold text-amber-300">Tienes ${pendingErrors} ${pendingErrors === 1 ? 'ejercicio' : 'ejercicios'} en Bitácora de Errores</div>
                <p class="text-xs text-slate-300 mt-0.5">Practicar tus fallos es la forma más rápida de subir calificación.</p>
              </div>
              <button
                type="button"
                class="btn-touch btn-secondary shrink-0 px-3.5 text-xs"
                data-action="go-nav"
                data-nav="errores"
              >
                Repasar
              </button>
            </section>
          `
            : ''
        }

        <!-- Acceso rápido a los 4 cursos -->
        <section class="space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">Tus 4 cursos CUCEI</h2>
            <button type="button" class="text-xs font-semibold text-sky-400 hover:text-sky-300" data-action="go-nav" data-nav="cursos">
              Ver detalle
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${cursos
              .map((curso) => {
                const prog = ProgressEngine.calcCurso(curso, appState);
                return `
                  <button
                    type="button"
                    class="card-surface card-interactive p-4 text-left space-y-3 w-full"
                    data-action="open-curso"
                    data-curso-id="${curso.id}"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span class="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-slate-800 text-sky-400" style="color:${escapeHtml(curso.color)}">
                        ${getCourseIconSvg(curso.icono)}
                      </span>
                      <span class="text-xs font-mono font-bold text-slate-200">${prog.total}%</span>
                    </div>
                    <div>
                      <div class="text-[11px] font-mono text-slate-400">${escapeHtml(curso.codigo)} · ${curso.temas.length} temas</div>
                      <div class="text-base font-bold text-slate-50 mt-0.5">${escapeHtml(curso.nombre)}</div>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${prog.total}%; background:${escapeHtml(curso.color)}"></div>
                    </div>
                  </button>
                `;
              })
              .join('')}
          </div>
        </section>
      </div>
    `;
  };

  // --- VISTA: LISTA DE CURSOS ---
  const renderCursosView = () => {
    const cursos = getCursos();
    return `
      <div class="view-enter space-y-4">
        <div>
          <h1 class="text-xl font-extrabold tracking-tight text-slate-50">Cursos de Ingeniería Civil</h1>
          <p class="text-sm text-slate-400 mt-1">
            Temarios alineados a la bibliografía oficial del CUCEI (UdeG). Selecciona una materia para estudiar.
          </p>
        </div>

        <div class="space-y-3.5">
          ${cursos
            .map((curso) => {
              const p = ProgressEngine.calcCurso(curso, appState);
              return `
                <article class="card-surface p-4 sm:p-5 space-y-3.5">
                  <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-3">
                      <span class="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-slate-800 shrink-0" style="color:${escapeHtml(curso.color)}">
                        ${getCourseIconSvg(curso.icono)}
                      </span>
                      <div>
                        <div class="text-xs font-mono text-slate-400">${escapeHtml(curso.codigo)} · ${escapeHtml(curso.semestre)}</div>
                        <h2 class="text-lg font-bold text-slate-50">${escapeHtml(curso.nombre)}</h2>
                      </div>
                    </div>
                    <span class="text-base font-extrabold font-mono text-sky-400">${p.total}%</span>
                  </div>

                  <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(curso.descripcion)}</p>

                  <div class="progress-track">
                    <div class="progress-fill" style="width:${p.total}%; background:${escapeHtml(curso.color)}"></div>
                  </div>

                  <div class="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                    <span class="tag-chip">${p.resueltosEj}/${p.totalEj} ejercicios</span>
                    <span class="tag-chip">${p.teoriaOkCount}/${p.totalTemas} teorías</span>
                    <span class="tag-chip">${p.quizOkCount}/${p.totalTemas} quizzes</span>
                  </div>

                  <button
                    type="button"
                    class="btn-touch btn-primary w-full"
                    data-action="open-curso"
                    data-curso-id="${curso.id}"
                  >
                    Entrar a ${escapeHtml(curso.nombreCorto)} (${curso.temas.length} temas)
                  </button>
                </article>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  };

  // --- VISTA: DETALLE DE CURSO (Lista de temas + bibliografía) ---
  const renderCursoDetailView = () => {
    const curso = findCurso(ui.cursoId);
    if (!curso) return renderCursosView();
    const prog = ProgressEngine.calcCurso(curso, appState);

    return `
      <div class="view-enter space-y-4">
        <button
          type="button"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 py-1"
          data-action="go-nav"
          data-nav="cursos"
        >
          ← Todos los cursos
        </button>

        <section class="card-surface p-4 sm:p-5 space-y-3">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="text-xs font-mono text-slate-400">${escapeHtml(curso.codigo)} · ${escapeHtml(curso.semestre)}</div>
              <h1 class="text-xl font-extrabold text-slate-50 mt-0.5">${escapeHtml(curso.nombre)}</h1>
            </div>
            <div class="text-right">
              <div class="text-2xl font-extrabold font-mono text-sky-400">${prog.total}%</div>
              <div class="text-[11px] text-slate-400">Ponderado</div>
            </div>
          </div>

          <div class="progress-track">
            <div class="progress-fill" style="width:${prog.total}%; background:${escapeHtml(curso.color)}"></div>
          </div>

          <details class="accordion-box">
            <summary>
              <span>Bibliografía oficial CUCEI (${curso.bibliografia.length})</span>
              ${chevronSvg}
            </summary>
            <div class="accordion-body pt-2.5">
              <ul class="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                ${curso.bibliografia
                  .map((b) => `<li class="flex items-start gap-2"><span class="text-amber-400">•</span><span>${escapeHtml(b)}</span></li>`)
                  .join('')}
              </ul>
            </div>
          </details>
        </section>

        <section class="space-y-3">
          <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">Temario (${curso.temas.length} unidades)</h2>
          ${curso.temas
            .map((tema) => {
              const tp = ProgressEngine.calcTema(tema, appState);
              return `
                <button
                  type="button"
                  class="card-surface card-interactive p-4 text-left w-full space-y-2.5"
                  data-action="open-tema"
                  data-curso-id="${curso.id}"
                  data-tema-id="${tema.id}"
                  data-subtab="teoria"
                >
                  <div class="flex items-start justify-between gap-3">
                    <div>
                      <div class="text-xs font-mono text-sky-400">Tema ${tema.numero}</div>
                      <h3 class="text-base font-bold text-slate-50 mt-0.5">${escapeHtml(tema.titulo)}</h3>
                    </div>
                    <span class="text-sm font-extrabold font-mono ${tp.total === 100 ? 'text-emerald-400' : 'text-slate-200'} shrink-0">
                      ${tp.total}%
                    </span>
                  </div>

                  <p class="text-xs text-slate-400 leading-relaxed">${escapeHtml(tema.resumen)}</p>

                  <div class="progress-track">
                    <div class="progress-fill ${tp.total === 100 ? 'progress-fill-green' : ''}" style="width:${tp.total}%"></div>
                  </div>

                  <div class="flex flex-wrap gap-1.5 pt-0.5">
                    <span class="tag-chip ${tp.teoriaOk ? 'tag-green' : ''}">
                      ${tp.teoriaOk ? '✓ Teoría' : 'Teoría'}
                    </span>
                    <span class="tag-chip ${tp.resueltosEj === tp.totalEj ? 'tag-green' : ''}">
                      Ejercicios ${tp.resueltosEj}/${tp.totalEj}
                    </span>
                    <span class="tag-chip ${tp.quizOk ? 'tag-green' : ''}">
                      ${tp.quizOk ? `✓ Quiz ${tp.mejorPuntajeQuiz}%` : tp.mejorPuntajeQuiz !== null ? `Quiz ${tp.mejorPuntajeQuiz}%` : 'Mini-quiz'}
                    </span>
                  </div>
                </button>
              `;
            })
            .join('')}
        </section>
      </div>
    `;
  };

  // --- VISTA: ESPACIO DE ESTUDIO DEL TEMA (Teoría / Ejercicios / Mini-Quiz) ---
  const renderTemaView = () => {
    const curso = findCurso(ui.cursoId);
    const tema = curso ? findTema(ui.cursoId, ui.temaId) : null;
    if (!curso || !tema) return renderCursosView();

    const tp = ProgressEngine.calcTema(tema, appState);
    const temaIndex = curso.temas.findIndex((t) => t.id === tema.id);
    const nextTema = temaIndex >= 0 && temaIndex < curso.temas.length - 1 ? curso.temas[temaIndex + 1] : null;

    let subtabContent = '';

    // 1. Subpestaña: MICRO-TEORÍA
    if (ui.subtab === 'teoria') {
      const t = tema.teoria;
      subtabContent = `
        <div class="space-y-4">
          <section class="card-surface p-4 sm:p-5 space-y-2">
            <div class="text-xs font-bold uppercase tracking-wider text-sky-400">En palabras simples</div>
            <p class="text-sm sm:text-[15px] text-slate-200 leading-relaxed">${escapeHtml(t.enPalabrasSimples)}</p>
          </section>

          <section class="card-surface p-4 sm:p-5 space-y-3">
            <div class="text-xs font-bold uppercase tracking-wider text-sky-400">Fórmulas y unidades (SI / Equivalencias)</div>
            <div class="space-y-3">
              ${t.formulas
                .map(
                  (f) => `
                  <div class="formula-box space-y-1.5">
                    <div class="text-xs font-semibold text-slate-300">${escapeHtml(f.nombre)}</div>
                    <div class="formula-expr">${escapeHtml(f.expresion)}</div>
                    <p class="text-xs text-slate-300 leading-relaxed">${escapeHtml(f.variables)}</p>
                    ${
                      f.equivalenciaIngles
                        ? `<p class="text-xs text-amber-300/90 leading-relaxed pt-1 border-t border-slate-800">${escapeHtml(f.equivalenciaIngles)}</p>`
                        : ''
                    }
                  </div>
                `
                )
                .join('')}
            </div>
          </section>

          <section class="trap-callout space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-400">⚠ Trampa clásica de examen</div>
            <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(t.trampaExamen)}</p>
          </section>

          <section class="card-surface p-4 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-emerald-400">Aplicación en obra / Laboratorio</div>
            <p class="text-sm text-slate-200 leading-relaxed">${escapeHtml(t.aplicacionLab)}</p>
          </section>

          <!-- Acción explícita para marcar teoría como comprendida (30% del tema) -->
          <section class="card-elevated p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs text-slate-300">Aporte al progreso del tema: <strong class="text-slate-100">30%</strong></span>
              <span class="tag-chip ${tp.teoriaOk ? 'tag-green' : ''}">${tp.teoriaOk ? 'Comprendido' : 'Sin marcar'}</span>
            </div>
            <button
              id="btn-toggle-teoria"
              type="button"
              class="btn-touch w-full ${tp.teoriaOk ? 'btn-success' : 'btn-primary'}"
              data-action="toggle-teoria"
              data-tema-id="${tema.id}"
            >
              ${tp.teoriaOk ? '✓ Teoría marcada como Comprendido (tocar para desmarcar)' : 'Marcar teoría como Comprendido'}
            </button>
            <button
              type="button"
              class="btn-touch btn-secondary w-full"
              data-action="switch-subtab"
              data-subtab="ejercicios"
            >
              Ir a Ejercicios guiados (${tema.ejercicios.length}) →
            </button>
          </section>
        </div>
      `;
    }

    // 2. Subpestaña: EJERCICIOS
    if (ui.subtab === 'ejercicios') {
      subtabContent = `
        <div class="space-y-4">
          <div class="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>Resueltos correctamente: <strong class="text-slate-100">${tp.resueltosEj}/${tp.totalEj}</strong></span>
            <span>Valor total: <strong class="text-sky-400">50% del tema</strong></span>
          </div>
          ${tema.ejercicios
            .map((ej, idx) => renderExerciseCard(curso.id, tema.id, ej, idx, 'topic'))
            .join('')}
          <button
            type="button"
            class="btn-touch btn-amber w-full"
            data-action="switch-subtab"
            data-subtab="quiz"
          >
            Continuar al Mini-Quiz de evaluación →
          </button>
        </div>
      `;
    }

    // 3. Subpestaña: MINI-QUIZ
    if (ui.subtab === 'quiz') {
      const selections = ui.quizSelections[tema.id] || {};
      const result = ui.quizResult[tema.id];
      const savedQuiz = appState.quizzes[tema.id];

      subtabContent = `
        <div class="space-y-4">
          <div class="card-surface p-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-sm font-bold text-slate-100">Mini-Quiz de comprensión (${tema.quiz.length} preguntas)</div>
              <p class="text-xs text-slate-400 mt-0.5">Se aprueba con mínimo ${QUIZ_PASS_SCORE}% (aporta 20% al tema).</p>
            </div>
            ${
              savedQuiz
                ? `<span class="tag-chip ${savedQuiz.aprobado ? 'tag-green' : 'tag-amber'}">Mejor: ${savedQuiz.mejorPuntaje}%</span>`
                : `<span class="tag-chip">Sin intentos</span>`
            }
          </div>

          ${
            result
              ? `
              <div class="rounded-2xl p-4 border ${
                result.aprobado
                  ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-100'
                  : 'bg-amber-950/60 border-amber-500/40 text-amber-100'
              }">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-base font-extrabold">
                    ${result.aprobado ? '¡Mini-Quiz aprobado!' : 'Aún no alcanzas el 70%'}
                  </div>
                  <div class="text-xl font-mono font-extrabold">${result.puntaje}%</div>
                </div>
                <p class="text-xs mt-1 opacity-90">
                  Aciertos: ${result.aciertos} de ${result.total}. Revisa las explicaciones debajo.
                </p>
              </div>
            `
              : ''
          }

          ${tema.quiz
            .map((q, qIdx) => {
              const chosen = selections[q.id];
              const detail = result ? result.detalles.find((d) => d.id === q.id) : null;
              return `
                <article class="card-surface p-4 space-y-3">
                  <div class="flex items-start justify-between gap-2">
                    <span class="tag-chip tag-blue">Pregunta ${qIdx + 1}</span>
                    ${
                      detail
                        ? `<span class="tag-chip ${detail.ok ? 'tag-green' : 'tag-rose'}">${detail.ok ? '✓ Correcta' : '✗ Incorrecta'}</span>`
                        : ''
                    }
                  </div>
                  <h3 class="text-sm sm:text-[15px] font-semibold text-slate-100 leading-snug">${escapeHtml(q.pregunta)}</h3>
                  <div class="space-y-2">
                    ${q.opciones
                      .map((optText, oIdx) => {
                        let cls = chosen === oIdx ? 'is-selected' : '';
                        if (detail) {
                          if (oIdx === q.correcta) cls = 'is-correct';
                          else if (chosen === oIdx && !detail.ok) cls = 'is-wrong';
                        }
                        const letter = String.fromCharCode(65 + oIdx);
                        return `
                          <button
                            type="button"
                            class="choice-option ${cls}"
                            data-action="select-quiz-option"
                            data-tema-id="${tema.id}"
                            data-q-id="${q.id}"
                            data-opt-idx="${oIdx}"
                          >
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-md bg-slate-800 border border-slate-600 text-xs font-bold shrink-0 mt-0.5">${letter}</span>
                            <span>${escapeHtml(optText)}</span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                  ${
                    detail
                      ? `
                      <div class="rounded-xl bg-slate-900/90 border border-slate-700/60 p-3 text-xs text-slate-200 leading-relaxed">
                        <strong class="text-sky-300">Explicación:</strong> ${escapeHtml(q.explicacion)}
                      </div>
                    `
                      : ''
                  }
                </article>
              `;
            })
            .join('')}

          <div class="flex flex-col sm:flex-row gap-2.5">
            <button
              id="btn-submit-quiz"
              type="button"
              class="btn-touch btn-primary flex-1"
              data-action="submit-quiz"
              data-tema-id="${tema.id}"
            >
              ${result ? 'Volver a calificar' : 'Calificar Mini-Quiz'}
            </button>
            ${
              result
                ? `
                <button
                  type="button"
                  class="btn-touch btn-secondary"
                  data-action="reset-quiz"
                  data-tema-id="${tema.id}"
                >
                  Limpiar respuestas
                </button>
              `
                : ''
            }
          </div>

          ${
            nextTema
              ? `
              <button
                type="button"
                class="btn-touch btn-secondary w-full"
                data-action="open-tema"
                data-curso-id="${curso.id}"
                data-tema-id="${nextTema.id}"
                data-subtab="teoria"
              >
                Siguiente tema: ${nextTema.numero}. ${escapeHtml(nextTema.titulo)} →
              </button>
            `
              : ''
          }
        </div>
      `;
    }

    return `
      <div class="view-enter space-y-4">
        <div class="flex items-center justify-between gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400 hover:text-sky-300 py-1"
            data-action="open-curso"
            data-curso-id="${curso.id}"
          >
            ← ${escapeHtml(curso.nombreCorto)}
          </button>
          <span class="text-xs font-mono font-bold text-slate-300">Tema ${tema.numero} · ${tp.total}%</span>
        </div>

        <section class="card-surface p-4 space-y-3">
          <div>
            <div class="text-[11px] font-mono uppercase tracking-wider text-slate-400">${escapeHtml(curso.nombre)}</div>
            <h1 class="text-lg sm:text-xl font-extrabold text-slate-50 mt-0.5">${escapeHtml(tema.titulo)}</h1>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${tp.total === 100 ? 'progress-fill-green' : ''}" style="width:${tp.total}%"></div>
          </div>

          <!-- Navegación segmentada del tema -->
          <div class="segmented-bar" role="tablist" aria-label="Secciones del tema">
            <button
              type="button"
              role="tab"
              aria-selected="${ui.subtab === 'teoria'}"
              class="segmented-btn ${ui.subtab === 'teoria' ? 'is-active' : ''}"
              data-action="switch-subtab"
              data-subtab="teoria"
            >
              Teoría ${tp.teoriaOk ? '✓' : ''}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${ui.subtab === 'ejercicios'}"
              class="segmented-btn ${ui.subtab === 'ejercicios' ? 'is-active' : ''}"
              data-action="switch-subtab"
              data-subtab="ejercicios"
            >
              Ejercicios (${tp.resueltosEj}/${tp.totalEj})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${ui.subtab === 'quiz'}"
              class="segmented-btn ${ui.subtab === 'quiz' ? 'is-active' : ''}"
              data-action="switch-subtab"
              data-subtab="quiz"
            >
              Quiz ${tp.quizOk ? '✓' : ''}
            </button>
          </div>
        </section>

        ${subtabContent}
      </div>
    `;
  };

  // --- VISTA: REPASO / BITÁCORA DE ERRORES ---
  const renderErroresView = () => {
    const allErrors = Object.values(appState.errores).sort(
      (a, b) => new Date(b.fechaUltimoFallo).getTime() - new Date(a.fechaUltimoFallo).getTime()
    );
    const pendingList = allErrors.filter((e) => !e.resueltoDespues);
    const masteredList = allErrors.filter((e) => e.resueltoDespues);

    const visible =
      ui.errorFilter === 'pendientes'
        ? pendingList
        : ui.errorFilter === 'superados'
        ? masteredList
        : allErrors;

    return `
      <div class="view-enter space-y-4">
        <div>
          <h1 class="text-xl font-extrabold tracking-tight text-slate-50">Bitácora de Errores y Repaso</h1>
          <p class="text-sm text-slate-400 mt-1">
            Cada ejercicio que fallas se guarda automáticamente aquí para que vuelvas a resolverlo sin buscarlo.
          </p>
        </div>

        <div class="segmented-bar">
          <button
            type="button"
            class="segmented-btn ${ui.errorFilter === 'pendientes' ? 'is-active' : ''}"
            data-action="set-error-filter"
            data-filter="pendientes"
          >
            Pendientes (${pendingList.length})
          </button>
          <button
            type="button"
            class="segmented-btn ${ui.errorFilter === 'superados' ? 'is-active' : ''}"
            data-action="set-error-filter"
            data-filter="superados"
          >
            Superados (${masteredList.length})
          </button>
          <button
            type="button"
            class="segmented-btn ${ui.errorFilter === 'todos' ? 'is-active' : ''}"
            data-action="set-error-filter"
            data-filter="todos"
          >
            Todos (${allErrors.length})
          </button>
        </div>

        ${
          visible.length === 0
            ? `
            <section class="card-surface p-6 text-center space-y-3">
              <div class="text-base font-bold text-slate-100">
                ${
                  ui.errorFilter === 'pendientes'
                    ? 'Sin errores pendientes por repasar'
                    : 'No hay registros en esta categoría'
                }
              </div>
              <p class="text-sm text-slate-400">
                ${
                  allErrors.length === 0
                    ? 'Cuando cometas un error en algún ejercicio de los cursos, aparecerá automáticamente en esta bitácora.'
                    : 'Excelente trabajo. Sigue practicando los ejercicios de tus cursos.'
                }
              </p>
              <button type="button" class="btn-touch btn-primary" data-action="go-nav" data-nav="cursos">
                Ir a practicar cursos
              </button>
            </section>
          `
            : `
            <div class="space-y-3.5">
              ${visible
                .map((entry) => {
                  const ref = findEjercicioRef(entry.ejercicioId);
                  if (!ref) return '';
                  const isOpen = ui.activeErrorPracticeId === entry.ejercicioId;
                  return `
                    <div class="space-y-2.5">
                      <article class="card-surface p-4 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="text-xs font-mono text-sky-400">
                            ${escapeHtml(ref.curso.nombreCorto)} · Tema ${ref.tema.numero}
                          </span>
                          <span class="tag-chip ${entry.resueltoDespues ? 'tag-green' : 'tag-rose'}">
                            ${entry.resueltoDespues ? '✓ Superado' : `${entry.fallos} ${entry.fallos === 1 ? 'fallo' : 'fallos'}`}
                          </span>
                        </div>
                        <div>
                          <h2 class="text-base font-bold text-slate-50">${escapeHtml(ref.ejercicio.titulo)}</h2>
                          <p class="text-xs text-slate-400 mt-1">
                            Último fallo (${escapeHtml(formatRelativeDate(entry.fechaUltimoFallo))}): respuesta enviada <span class="font-mono text-slate-200">${escapeHtml(entry.ultimaRespuesta)}</span>
                          </p>
                        </div>
                        <div class="flex flex-wrap gap-2">
                          <button
                            type="button"
                            class="btn-touch btn-amber flex-1 text-xs"
                            data-action="toggle-error-practice"
                            data-ej-id="${entry.ejercicioId}"
                          >
                            ${isOpen ? 'Ocultar práctica' : 'Practicar aquí'}
                          </button>
                          <button
                            type="button"
                            class="btn-touch btn-secondary text-xs px-3.5"
                            data-action="open-tema"
                            data-curso-id="${ref.curso.id}"
                            data-tema-id="${ref.tema.id}"
                            data-subtab="ejercicios"
                          >
                            Ir al tema
                          </button>
                          <button
                            type="button"
                            class="btn-touch btn-danger-ghost text-xs px-3"
                            data-action="delete-error"
                            data-ej-id="${entry.ejercicioId}"
                            aria-label="Quitar de bitácora"
                          >
                            Quitar
                          </button>
                        </div>
                      </article>
                      ${
                        isOpen
                          ? renderExerciseCard(ref.curso.id, ref.tema.id, ref.ejercicio, ref.ejercicioIdx, 'error')
                          : ''
                      }
                    </div>
                  `;
                })
                .join('')}
            </div>
          `
        }
      </div>
    `;
  };

  // --- VISTA: PROGRESO Y RESPALDO ---
  const renderProgresoView = () => {
    const g = ProgressEngine.calcGlobal(appState);
    const cursos = getCursos();
    const pendingErrors = ProgressEngine.getPendingErrorCount(appState);

    return `
      <div class="view-enter space-y-5">
        <div>
          <h1 class="text-xl font-extrabold tracking-tight text-slate-50">Progreso y Respaldo</h1>
          <p class="text-sm text-slate-400 mt-1">
            Ponderación real: 50% ejercicios resueltos, 30% teoría comprendida y 20% mini-quizzes aprobados (≥70%).
          </p>
        </div>

        <!-- Resumen ponderado global -->
        <section class="card-surface p-5 space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-xs font-semibold uppercase tracking-wider text-slate-400">Progreso global ponderado</div>
              <div class="text-3xl font-extrabold font-mono text-sky-400 mt-1">${g.total}%</div>
            </div>
            <div class="text-right text-xs text-slate-400">
              <div>Guardado automático</div>
              <div class="font-mono text-slate-300 mt-0.5">${escapeHtml(formatRelativeDate(appState.updatedAt))}</div>
            </div>
          </div>

          <div class="progress-track">
            <div class="progress-fill" style="width:${g.total}%"></div>
          </div>

          <div class="space-y-2.5 pt-1 text-xs">
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-slate-300">Ejercicios resueltos (${g.resueltosEj}/${g.totalEj})</span>
                <span class="font-mono text-sky-300">${g.ejScore} / 50 pts</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${(g.ejScore / 50) * 100}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-slate-300">Teorías comprendidas (${g.teoriaOkCount}/${g.totalTemas})</span>
                <span class="font-mono text-amber-300">${g.teoriaScore} / 30 pts</span>
              </div>
              <div class="progress-track"><div class="progress-fill progress-fill-amber" style="width:${(g.teoriaScore / 30) * 100}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between mb-1">
                <span class="text-slate-300">Mini-quizzes aprobados (${g.quizOkCount}/${g.totalTemas})</span>
                <span class="font-mono text-emerald-300">${g.quizScore} / 20 pts</span>
              </div>
              <div class="progress-track"><div class="progress-fill progress-fill-green" style="width:${(g.quizScore / 20) * 100}%"></div></div>
            </div>
          </div>
        </section>

        <!-- Desglose por materia -->
        <section class="card-surface p-4 sm:p-5 space-y-3.5">
          <h2 class="text-sm font-bold uppercase tracking-wider text-slate-400">Avance por curso</h2>
          <div class="space-y-3.5">
            ${cursos
              .map((c) => {
                const p = ProgressEngine.calcCurso(c, appState);
                return `
                  <div class="space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        class="text-sm font-bold text-slate-100 hover:text-sky-300 text-left"
                        data-action="open-curso"
                        data-curso-id="${c.id}"
                      >
                        ${escapeHtml(c.nombre)}
                      </button>
                      <span class="text-sm font-mono font-bold text-slate-200">${p.total}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${p.total}%; background:${escapeHtml(c.color)}"></div>
                    </div>
                    <div class="text-[11px] text-slate-400 flex flex-wrap gap-x-3 gap-y-1">
                      <span>Ejercicios: ${p.resueltosEj}/${p.totalEj}</span>
                      <span>Teoría: ${p.teoriaOkCount}/${p.totalTemas}</span>
                      <span>Quizzes ≥70%: ${p.quizOkCount}/${p.totalTemas}</span>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <!-- Respaldo JSON offline-first -->
        <section class="card-elevated p-4 sm:p-5 space-y-3.5">
          <div>
            <h2 class="text-base font-bold text-slate-50">Respaldo local (.json)</h2>
            <p class="text-xs text-slate-300 leading-relaxed mt-1">
              Tu avance se guarda automáticamente en este dispositivo (<code class="font-mono text-sky-300">localStorage</code>) sin conexión. Exporta un archivo <code class="font-mono text-amber-300">.json</code> para mover tu progreso entre celular y computadora.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              id="btn-export-backup"
              type="button"
              class="btn-touch btn-primary w-full"
              data-action="export-backup"
            >
              Exportar respaldo (.json)
            </button>
            <button
              id="btn-import-backup"
              type="button"
              class="btn-touch btn-secondary w-full"
              data-action="import-backup"
            >
              Importar respaldo (.json)
            </button>
          </div>

          <div class="pt-3 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-2">
            <div class="text-xs text-slate-400">
              Errores pendientes en bitácora: <strong class="text-slate-200">${pendingErrors}</strong>
            </div>
            <button
              id="btn-reset-progress"
              type="button"
              class="btn-touch btn-danger-ghost text-xs px-3.5 min-h-[40px]"
              data-action="reset-all"
            >
              Reiniciar progreso
            </button>
          </div>
        </section>
      </div>
    `;
  };

  /* =========================================================================
   * 10. RENDERIZADO PRINCIPAL Y DELEGACIÓN DE EVENTOS
   * ========================================================================= */
  const render = () => {
    if (!mainEl) return;

    switch (ui.view) {
      case 'cursos':
        mainEl.innerHTML = renderCursosView();
        break;
      case 'curso':
        mainEl.innerHTML = renderCursoDetailView();
        break;
      case 'tema':
        mainEl.innerHTML = renderTemaView();
        break;
      case 'errores':
        mainEl.innerHTML = renderErroresView();
        break;
      case 'progreso':
        mainEl.innerHTML = renderProgresoView();
        break;
      case 'home':
      default:
        mainEl.innerHTML = renderHomeView();
        break;
    }

    // Limpiar bandera de recién enviado para que no fuerce apertura tras cambiar vista
    Object.values(ui.lastFeedback).forEach((fb) => {
      if (fb) fb.justSubmitted = false;
    });

    updateBottomNav();
  };

  // Delegación global de clics dentro de <main>
  mainEl?.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;

    const action = target.getAttribute('data-action');

    switch (action) {
      case 'go-nav': {
        const nav = target.getAttribute('data-nav');
        navigate(nav || 'home');
        break;
      }
      case 'open-curso': {
        const cursoId = target.getAttribute('data-curso-id');
        navigate('curso', { cursoId });
        break;
      }
      case 'open-tema': {
        const cursoId = target.getAttribute('data-curso-id');
        const temaId = target.getAttribute('data-tema-id');
        const subtab = target.getAttribute('data-subtab') || 'teoria';
        navigate('tema', { cursoId, temaId, subtab });
        break;
      }
      case 'resume-checkpoint': {
        const cp = appState.checkpoint;
        if (cp && findTema(cp.cursoId, cp.temaId)) {
          navigate('tema', { cursoId: cp.cursoId, temaId: cp.temaId, subtab: cp.subtab || 'teoria' });
        } else {
          navigate('cursos');
        }
        break;
      }
      case 'switch-subtab': {
        const subtab = target.getAttribute('data-subtab');
        if (subtab && ui.cursoId && ui.temaId) {
          ui.subtab = subtab;
          saveCheckpoint(ui.cursoId, ui.temaId, subtab, 0);
          render();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        break;
      }
      case 'toggle-teoria': {
        const temaId = target.getAttribute('data-tema-id');
        if (temaId) toggleTeoriaComprendida(temaId);
        break;
      }
      case 'reveal-hint': {
        const ejId = target.getAttribute('data-ej-id');
        const maxHints = Number(target.getAttribute('data-max-hints') || 3);
        const current = ui.hintLevels[ejId] || 0;
        if (current < maxHints) {
          ui.hintLevels[ejId] = current + 1;
          render();
        }
        break;
      }
      case 'select-criteria': {
        const ejId = target.getAttribute('data-ej-id');
        const optId = target.getAttribute('data-option-id');
        ui.draftAnswers[ejId] = optId;
        render();
        break;
      }
      case 'submit-exercise': {
        const cursoId = target.getAttribute('data-curso-id');
        const temaId = target.getAttribute('data-tema-id');
        const ejId = target.getAttribute('data-ej-id');
        const ref = findEjercicioRef(ejId);
        if (!ref) break;
        let rawAnswer = ui.draftAnswers[ejId] ?? '';
        if (ref.ejercicio.tipo === 'numerico') {
          const card = target.closest('[data-exercise-card]');
          const inputEl = card ? card.querySelector(`[data-exercise-input="${ejId}"]`) : null;
          if (inputEl) {
            rawAnswer = inputEl.value;
            ui.draftAnswers[ejId] = rawAnswer;
          }
        }
        submitExerciseAnswer(cursoId, temaId, ref.ejercicio, rawAnswer);
        break;
      }
      case 'select-quiz-option': {
        const temaId = target.getAttribute('data-tema-id');
        const qId = target.getAttribute('data-q-id');
        const optIdx = Number(target.getAttribute('data-opt-idx'));
        if (!ui.quizSelections[temaId]) ui.quizSelections[temaId] = {};
        ui.quizSelections[temaId][qId] = optIdx;
        render();
        break;
      }
      case 'submit-quiz': {
        const temaId = target.getAttribute('data-tema-id');
        const tema = findTema(ui.cursoId, temaId);
        if (tema) submitQuiz(tema);
        break;
      }
      case 'reset-quiz': {
        const temaId = target.getAttribute('data-tema-id');
        delete ui.quizSelections[temaId];
        delete ui.quizResult[temaId];
        render();
        break;
      }
      case 'set-error-filter': {
        ui.errorFilter = target.getAttribute('data-filter') || 'pendientes';
        render();
        break;
      }
      case 'toggle-error-practice': {
        const ejId = target.getAttribute('data-ej-id');
        ui.activeErrorPracticeId = ui.activeErrorPracticeId === ejId ? null : ejId;
        render();
        break;
      }
      case 'delete-error': {
        const ejId = target.getAttribute('data-ej-id');
        if (ejId) removeErrorEntry(ejId);
        break;
      }
      case 'export-backup': {
        StorageService.exportBackup(appState);
        showToast('Respaldo .json descargado correctamente.', 'success');
        break;
      }
      case 'import-backup': {
        const inputFile = document.getElementById('input-import-json');
        if (inputFile) {
          inputFile.value = '';
          inputFile.click();
        }
        break;
      }
      case 'reset-all': {
        const confirmed = window.confirm(
          '¿Seguro que deseas borrar todo tu progreso local? Recomendamos exportar un respaldo .json antes de continuar.'
        );
        if (confirmed) {
          appState = StorageService.createEmptyState();
          StorageService.save(appState);
          ui.hintLevels = {};
          ui.draftAnswers = {};
          ui.lastFeedback = {};
          ui.quizSelections = {};
          ui.quizResult = {};
          ui.activeErrorPracticeId = null;
          showToast('Progreso reiniciado a cero.', 'info');
          render();
        }
        break;
      }
      default:
        break;
    }
  });

  // Guardar borrador de inputs numéricos al escribir y permitir enviar con Enter
  mainEl?.addEventListener('input', (event) => {
    const inputEl = event.target.closest('[data-exercise-input]');
    if (!inputEl) return;
    const ejId = inputEl.getAttribute('data-exercise-input');
    ui.draftAnswers[ejId] = inputEl.value;
  });

  mainEl?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const inputEl = event.target.closest('[data-exercise-input]');
    if (!inputEl) return;
    event.preventDefault();
    const card = inputEl.closest('[data-exercise-card]');
    const submitBtn = card?.querySelector('[data-action="submit-exercise"]');
    submitBtn?.click();
  });

  // Navegación inferior fija y botón de marca
  document.querySelectorAll('#bottom-nav [data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetView = btn.getAttribute('data-nav');
      navigate(targetView || 'home');
    });
  });

  document.getElementById('btn-brand-home')?.addEventListener('click', () => navigate('home'));

  // Importación de archivo JSON
  document.getElementById('input-import-json')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = StorageService.parseBackup(String(reader.result || ''));
        appState = imported;
        StorageService.save(appState);
        ui.lastFeedback = {};
        ui.quizResult = {};
        showToast('Respaldo importado y aplicado correctamente.', 'success');
        render();
      } catch (err) {
        showToast(err.message || 'No se pudo importar el archivo JSON.', 'error');
      }
    };
    reader.readAsText(file);
  });

  /* =========================================================================
   * 11. ESTADO OFFLINE / ONLINE E INSTALACIÓN PWA
   * ========================================================================= */
  const syncNetworkBadge = () => {
    const badge = document.getElementById('network-badge');
    const text = document.getElementById('network-badge-text');
    if (!badge || !text) return;
    const online = navigator.onLine;
    badge.classList.toggle('is-offline', !online);
    text.textContent = online ? 'En línea' : 'Sin conexión';
  };

  window.addEventListener('online', () => {
    syncNetworkBadge();
    showToast('Conexión restaurada.', 'success');
  });
  window.addEventListener('offline', () => {
    syncNetworkBadge();
    showToast('Modo sin conexión activo. Tu progreso sigue guardándose localmente.', 'warning');
  });

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    if (installBtn) {
      installBtn.classList.remove('hidden');
      installBtn.classList.add('inline-flex');
    }
  });

  installBtn?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      showToast('CivilCUCEI Study instalada en tu dispositivo.', 'success');
    }
    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
    installBtn.classList.remove('inline-flex');
  });

  // Inicialización
  syncNetworkBadge();
  render();
})();
