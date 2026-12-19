/* CivilCUCEI Study v4.0 — Shell visual y funcional estilo ContaStudy + Motor CUCEI 50/30/20 */
(() => {
  'use strict';

  /* =========================================================================
   * 1. CONSTANTES Y TEMAS POR MATERIA (CUCEI Ingeniería Civil)
   * ========================================================================= */
  const STORAGE_KEY = 'civilcucei_study_state_v1';
  const SCHEMA_VERSION = 4;
  const QUIZ_PASS_SCORE = 70;
  const MAX_HEARTS = 5;
  const WEIGHTS = { EJERCICIOS: 50, TEORIA: 30, QUIZ: 20 };

  const COURSE_THEMES = {
    solidos: {
      color: '#58CC02',
      dark: '#46A302',
      soft: '#D7FFB8',
      ring: 'rgba(88, 204, 2, 0.24)',
      pillClass: 'pill-green',
      btnClass: 'btn-primary',
      shortLabel: 'Sólidos I'
    },
    hidraulica: {
      color: '#1CB0F6',
      dark: '#1899D6',
      soft: '#DDF4FF',
      ring: 'rgba(28, 176, 246, 0.24)',
      pillClass: 'pill-blue',
      btnClass: 'btn-secondary',
      shortLabel: 'Hidráulica I'
    },
    suelos: {
      color: '#D97706',
      dark: '#9A5B00',
      soft: '#FEF3C7',
      ring: 'rgba(217, 119, 6, 0.24)',
      pillClass: 'pill-amber',
      btnClass: 'btn-amber',
      shortLabel: 'Suelos I'
    },
    construcciones: {
      color: '#FF9600',
      dark: '#CC7800',
      soft: '#FFF1DB',
      ring: 'rgba(255, 150, 0, 0.24)',
      pillClass: 'pill-orange',
      btnClass: 'btn-orange',
      shortLabel: 'Construcciones I'
    }
  };

  const PATH_OFFSETS = [0, -46, -64, -38, 0, 46, 64, 38];

  const getTheme = (cursoId) => COURSE_THEMES[cursoId] || COURSE_THEMES.solidos;

  const getTodayStr = () => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const getYesterdayStr = () => {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const escapeHtml = (str) =>
    String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const normalizeText = (str) =>
    String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const shuffle = (arr) => {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  /* =========================================================================
   * 2. PERSISTENCIA AISLADA EN LOCALSTORAGE (compatible con v1/v2/v3)
   * ========================================================================= */
  const createEmptyState = () => ({
    schemaVersion: SCHEMA_VERSION,
    updatedAt: null,
    teoriaComprendida: {},
    ejerciciosResueltos: {},
    quizzes: {},
    errores: {},
    checkpoint: null,
    racha: { actual: 0, mejor: 0, ultimaFecha: null },
    xp: { total: 0, hoy: 0, fechaHoy: getTodayStr() },
    metaDiaria: 50,
    vidasActivas: false,
    corazones: MAX_HEARTS,
    modoLectura: false
  });

  const StorageService = (() => {
    let cloudAdapter = null;
    let bridgeHooks = {
      getState: null,
      applyRemoteState: null,
      notifyCloudStatus: null,
      showToast: null
    };

    const sanitizeState = (raw) => {
      const base = createEmptyState();
      if (!raw || typeof raw !== 'object') return base;

      const prog = raw.progreso && typeof raw.progreso === 'object' ? raw.progreso : {};
      const teoriaRaw = raw.teoriaComprendida || prog.teoriaComprendida;
      const ejRaw = raw.ejerciciosResueltos || prog.ejerciciosResueltos;
      const quizRaw = raw.quizzes || prog.quizzes;

      const today = getTodayStr();
      const rawRacha = raw.racha && typeof raw.racha === 'object' ? raw.racha : {};
      const rawXp = raw.xp && typeof raw.xp === 'object' ? raw.xp : {};
      const sameDay = rawXp.fechaHoy === today;
      const meta = [20, 50, 100].includes(Number(raw.metaDiaria)) ? Number(raw.metaDiaria) : 50;
      const hearts = Number.isFinite(Number(raw.corazones))
        ? Math.max(0, Math.min(MAX_HEARTS, Math.round(Number(raw.corazones))))
        : MAX_HEARTS;

      const readingFromOld =
        typeof raw.modoLectura === 'boolean'
          ? raw.modoLectura
          : raw.modoVista === 'libro';

      // Validar racha si pasaron más de 1 día sin estudiar
      let streakActual = Math.max(0, Number(rawRacha.actual) || 0);
      const lastDate = typeof rawRacha.ultimaFecha === 'string' ? rawRacha.ultimaFecha : null;
      if (lastDate && lastDate !== today && lastDate !== getYesterdayStr()) {
        streakActual = 0;
      }

      return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : null,
        teoriaComprendida:
          teoriaRaw && typeof teoriaRaw === 'object'
            ? { ...teoriaRaw }
            : {},
        ejerciciosResueltos:
          ejRaw && typeof ejRaw === 'object'
            ? { ...ejRaw }
            : {},
        quizzes:
          quizRaw && typeof quizRaw === 'object'
            ? { ...quizRaw }
            : {},
        errores:
          raw.errores && typeof raw.errores === 'object'
            ? { ...raw.errores }
            : {},
        checkpoint:
          raw.checkpoint && typeof raw.checkpoint === 'object'
            ? { ...raw.checkpoint }
            : null,
        racha: {
          actual: streakActual,
          mejor: Math.max(streakActual, Number(rawRacha.mejor) || 0),
          ultimaFecha: lastDate
        },
        xp: {
          total: Math.max(0, Number(rawXp.total) || 0),
          hoy: sameDay ? Math.max(0, Number(rawXp.hoy) || 0) : 0,
          fechaHoy: today
        },
        metaDiaria: meta,
        vidasActivas: Boolean(raw.vidasActivas),
        corazones: hearts,
        modoLectura: Boolean(readingFromOld)
      };
    };

    const hasLocalData = () => {
      try {
        return localStorage.getItem(STORAGE_KEY) !== null;
      } catch (_) {
        return false;
      }
    };

    const load = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return createEmptyState();
        return sanitizeState(JSON.parse(raw));
      } catch (err) {
        console.warn('Error cargando estado de CivilCUCEI:', err);
        return createEmptyState();
      }
    };

    const save = (st, opts = {}) => {
      if (!opts.preserveUpdatedAt || !st.updatedAt) {
        st.updatedAt = new Date().toISOString();
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
      } catch (err) {
        console.error('Error guardando en localStorage:', err);
      }
      if (!opts.skipCloud && cloudAdapter && typeof cloudAdapter.save === 'function') {
        Promise.resolve(cloudAdapter.save(st)).catch((e) =>
          console.warn('Error en cloudAdapter:', e)
        );
      }
    };

    const exportBackup = (st) => {
      const payload = {
        app: 'CivilCUCEI Study',
        exportedAt: new Date().toISOString(),
        schemaVersion: SCHEMA_VERSION,
        data: st
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `civilcucei-respaldo-${getTodayStr()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const parseBackup = (jsonText) => {
      const parsed = JSON.parse(jsonText);
      if (parsed && parsed.app && parsed.app !== 'CivilCUCEI Study') {
        throw new Error('Este respaldo pertenece a otra app, no a CivilCUCEI Study.');
      }
      const candidate =
        parsed && parsed.data && typeof parsed.data === 'object' ? parsed.data : parsed;
      if (!candidate || typeof candidate !== 'object') {
        throw new Error('Estructura JSON inválida.');
      }
      const hasKnownKeys =
        'teoriaComprendida' in candidate ||
        'ejerciciosResueltos' in candidate ||
        'quizzes' in candidate ||
        'errores' in candidate ||
        'progreso' in candidate;
      if (!hasKnownKeys) {
        throw new Error('El archivo no corresponde a un respaldo válido de CivilCUCEI Study.');
      }
      return sanitizeState(candidate);
    };

    const setCloudAdapter = (adapter) => {
      cloudAdapter = adapter;
    };

    const registerBridgeHooks = (hooks) => {
      bridgeHooks = { ...bridgeHooks, ...hooks };
    };

    return {
      load,
      save,
      hasLocalData,
      sanitizeState,
      exportBackup,
      parseBackup,
      setCloudAdapter,
      createEmptyState,
      registerBridgeHooks,
      getState: () => (bridgeHooks.getState ? bridgeHooks.getState() : load()),
      applyRemoteState: (rawRemote) => {
        if (bridgeHooks.applyRemoteState) bridgeHooks.applyRemoteState(rawRemote);
      },
      notifyCloudStatus: (info) => {
        if (bridgeHooks.notifyCloudStatus) bridgeHooks.notifyCloudStatus(info);
      },
      showToast: (msg, type) => {
        if (bridgeHooks.showToast) bridgeHooks.showToast(msg, type);
      }
    };
  })();

  window.CivilCUCEIStorage = StorageService;

  /* =========================================================================
   * 3. CATÁLOGO (consume window.CURSOS sin modificar data/*.js)
   * ========================================================================= */
  const getCursos = () => (Array.isArray(window.CURSOS) ? window.CURSOS : []);
  const findCurso = (cursoId) => getCursos().find((c) => c.id === cursoId) || null;
  const findTema = (cursoId, temaId) => {
    const curso = findCurso(cursoId);
    return curso ? curso.temas.find((t) => t.id === temaId) || null : null;
  };

  const findEjercicioRef = (ejercicioId) => {
    for (const curso of getCursos()) {
      for (const tema of curso.temas) {
        const idx = (tema.ejercicios || []).findIndex((e) => e.id === ejercicioId);
        if (idx !== -1) {
          return { curso, tema, ejercicio: tema.ejercicios[idx], ejercicioIdx: idx };
        }
      }
    }
    return null;
  };

  const searchChapters = (query) => {
    const q = normalizeText(query).trim();
    if (!q) return [];
    const results = [];
    for (const curso of getCursos()) {
      for (const tema of curso.temas || []) {
        const formulasTxt = (tema.teoria && Array.isArray(tema.teoria.formulas))
          ? tema.teoria.formulas.map((f) => `${f.nombre} ${f.expresion}`).join(' ')
          : '';
        const haystack = normalizeText(
          `${curso.nombre} ${curso.codigo} capitulo ${tema.numero} tema ${tema.numero} ${tema.titulo} ${tema.resumen} ${formulasTxt}`
        );
        if (haystack.includes(q)) {
          results.push({ curso, tema });
        }
      }
    }
    return results;
  };

  /* =========================================================================
   * 4. MOTOR DE PROGRESO PONDERADO REAL (50% Ej / 30% Teoría / 20% Quiz)
   * ========================================================================= */
  const isExerciseSolved = (ejId, st) => {
    const rec = st.ejerciciosResueltos[ejId];
    return Boolean(rec === true || (rec && rec.correcto));
  };

  const isQuizPassed = (temaId, st) => {
    const rec = st.quizzes[temaId];
    if (!rec) return false;
    const score = Number(rec.mejorPuntaje ?? rec.score ?? 0);
    return Boolean((rec.aprobado || rec.passed) && score >= QUIZ_PASS_SCORE);
  };

  const calcTemaProgress = (tema, st) => {
    const ejercicios = Array.isArray(tema.ejercicios) ? tema.ejercicios : [];
    const totalEj = ejercicios.length;
    const resueltosEj = ejercicios.filter((e) => isExerciseSolved(e.id, st)).length;
    const teoriaOk = Boolean(st.teoriaComprendida[tema.id]);
    const quizOk = isQuizPassed(tema.id, st);
    const quizRec = st.quizzes[tema.id] || null;

    const ejScore = totalEj > 0 ? (resueltosEj / totalEj) * WEIGHTS.EJERCICIOS : 0;
    const teoriaScore = teoriaOk ? WEIGHTS.TEORIA : 0;
    const quizScore = quizOk ? WEIGHTS.QUIZ : 0;
    const total = Math.round(ejScore + teoriaScore + quizScore);

    return {
      total,
      completado: total >= 100,
      teoriaOk,
      quizOk,
      quizMejor: quizRec ? Number(quizRec.mejorPuntaje ?? quizRec.score ?? 0) : null,
      resueltosEj,
      totalEj,
      ejScore: Math.round(ejScore),
      teoriaScore,
      quizScore
    };
  };

  const calcCursoProgress = (curso, st) => {
    const temas = Array.isArray(curso.temas) ? curso.temas : [];
    if (!temas.length) {
      return {
        total: 0,
        temasCompletados: 0,
        totalTemas: 0,
        teoriasOk: 0,
        ejerciciosOk: 0,
        totalEjercicios: 0,
        quizzesOk: 0
      };
    }

    let sumPct = 0;
    let temasCompletados = 0;
    let teoriasOk = 0;
    let ejerciciosOk = 0;
    let totalEjercicios = 0;
    let quizzesOk = 0;

    for (const tema of temas) {
      const p = calcTemaProgress(tema, st);
      sumPct += p.total;
      if (p.completado) temasCompletados += 1;
      if (p.teoriaOk) teoriasOk += 1;
      ejerciciosOk += p.resueltosEj;
      totalEjercicios += p.totalEj;
      if (p.quizOk) quizzesOk += 1;
    }

    return {
      total: Math.round(sumPct / temas.length),
      temasCompletados,
      totalTemas: temas.length,
      teoriasOk,
      ejerciciosOk,
      totalEjercicios,
      quizzesOk
    };
  };

  const calcGlobalProgress = (st) => {
    const cursos = getCursos();
    let totalTemas = 0;
    let sumPct = 0;
    let temasCompletados = 0;
    let teoriasOk = 0;
    let ejerciciosOk = 0;
    let totalEjercicios = 0;
    let quizzesOk = 0;

    for (const curso of cursos) {
      for (const tema of curso.temas || []) {
        const p = calcTemaProgress(tema, st);
        totalTemas += 1;
        sumPct += p.total;
        if (p.completado) temasCompletados += 1;
        if (p.teoriaOk) teoriasOk += 1;
        ejerciciosOk += p.resueltosEj;
        totalEjercicios += p.totalEj;
        if (p.quizOk) quizzesOk += 1;
      }
    }

    return {
      total: totalTemas > 0 ? Math.round(sumPct / totalTemas) : 0,
      temasCompletados,
      totalTemas,
      teoriasOk,
      ejerciciosOk,
      totalEjercicios,
      quizzesOk
    };
  };

  const getPendingErrors = (st) => {
    const list = [];
    for (const [ejId, rec] of Object.entries(st.errores || {})) {
      if (!rec || rec.resuelto) continue;
      const ref = findEjercicioRef(ejId);
      if (ref) {
        list.push({
          ...ref,
          record: rec
        });
      }
    }
    list.sort((a, b) => {
      const tA = new Date(a.record.ultimoFallo || 0).getTime();
      const tB = new Date(b.record.ultimoFallo || 0).getTime();
      return tB - tA;
    });
    return list;
  };

  /* =========================================================================
   * 5. ESTADO EN MEMORIA Y GAMIFICACIÓN (XP, RACHA, CORAZONES)
   * ========================================================================= */
  let state = StorageService.load();

  const ui = {
    view: 'ruta', // 'ruta' | 'leccion' | 'practica' | 'errores' | 'ajustes'
    selectedCursoId: null,
    selectedTemaId: null,
    searchQuery: '',
    resetArmed: false,
    resetTimer: null,
    session: null, // sesión activa en #practice-overlay
    cloud: {
      status: navigator.onLine ? 'signed_out' : 'offline',
      label: navigator.onLine ? 'Sin sesión' : 'Sin conexión',
      user: null,
      lastSyncedAt: null,
      error: null
    }
  };

  const dom = {
    viewRoot: document.getElementById('view-root'),
    hudStreakVal: document.getElementById('hud-streak-val'),
    hudXpVal: document.getElementById('hud-xp-val'),
    hudHearts: document.getElementById('hud-hearts'),
    hudHeartsVal: document.getElementById('hud-hearts-val'),
    hudSyncBtn: document.getElementById('hud-sync-btn'),
    hudSyncLabel: document.getElementById('hud-sync-label'),
    btnBrandHome: document.getElementById('btn-brand-home'),
    btnReadingMode: document.getElementById('btn-reading-mode'),
    btnHeaderSettings: document.getElementById('btn-header-settings'),
    hudStreakBtn: document.getElementById('hud-streak'),
    hudXpBtn: document.getElementById('hud-xp'),
    hudHeartsBtn: document.getElementById('hud-hearts'),
    navItems: Array.from(document.querySelectorAll('.nav-item[data-nav]')),
    navErrorsBadge: document.getElementById('nav-errors-badge'),
    practiceOverlay: document.getElementById('practice-overlay'),
    practiceCloseBtn: document.getElementById('btn-practice-close'),
    practiceFormulaBtn: document.getElementById('btn-practice-formula'),
    practiceProgressTrack: document.getElementById('practice-progress-track'),
    practiceProgressFill: document.getElementById('practice-progress-fill'),
    practiceCounter: document.getElementById('practice-counter'),
    practiceHearts: document.getElementById('practice-hearts'),
    practiceHeartsVal: document.getElementById('practice-hearts-val'),
    practiceStage: document.getElementById('practice-stage'),
    practiceBanner: document.getElementById('practice-banner'),
    formulaModal: document.getElementById('formula-modal'),
    formulaModalBackdrop: document.getElementById('formula-modal-backdrop'),
    formulaModalClose: document.getElementById('btn-formula-close'),
    formulaModalTitle: document.getElementById('formula-modal-title'),
    formulaModalBody: document.getElementById('formula-modal-body'),
    importInput: document.getElementById('import-json-input'),
    toastContainer: document.getElementById('toast-container')
  };

  const showToast = (msg, type = '') => {
    if (!dom.toastContainer) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`.trim();
    el.textContent = msg;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3000);
  };

  const updateCloudIndicator = () => {
    const c = ui.cloud || { status: 'signed_out', label: 'Sin sesión' };
    if (dom.hudSyncBtn) {
      dom.hudSyncBtn.setAttribute('data-status', c.status || 'signed_out');
      const userHint = c.user && c.user.email ? ` (${c.user.email})` : '';
      dom.hudSyncBtn.title = `Nube: ${c.label}${userHint}`;
    }
    if (dom.hudSyncLabel) {
      dom.hudSyncLabel.textContent = c.label || 'Sin sesión';
    }
  };

  StorageService.registerBridgeHooks({
    getState: () => state,
    applyRemoteState: (rawRemote) => {
      state = StorageService.sanitizeState(rawRemote);
      StorageService.save(state, { skipCloud: true, preserveUpdatedAt: true });
      if (!ui.session) {
        render();
      } else {
        updateHUD();
      }
    },
    notifyCloudStatus: (info) => {
      if (info && typeof info === 'object') {
        ui.cloud = { ...ui.cloud, ...info };
      }
      updateCloudIndicator();
      if (ui.view === 'ajustes' && !ui.session) {
        renderAjustesView();
      }
    },
    showToast
  });

  const touchStudyActivity = () => {
    const today = getTodayStr();
    const yesterday = getYesterdayStr();
    if (state.xp.fechaHoy !== today) {
      state.xp.hoy = 0;
      state.xp.fechaHoy = today;
    }
    if (state.racha.ultimaFecha !== today) {
      if (state.racha.ultimaFecha === yesterday) {
        state.racha.actual += 1;
      } else {
        state.racha.actual = 1;
      }
      state.racha.ultimaFecha = today;
      if (state.racha.actual > state.racha.mejor) {
        state.racha.mejor = state.racha.actual;
      }
    }
  };

  const awardXP = (amount) => {
    const pts = Math.max(0, Math.round(Number(amount) || 0));
    if (pts <= 0) return;
    const prevHoy = state.xp.hoy;
    touchStudyActivity();
    state.xp.total += pts;
    state.xp.hoy += pts;
    StorageService.save(state);
    updateHUD();
    if (prevHoy < state.metaDiaria && state.xp.hoy >= state.metaDiaria) {
      showToast(`¡Meta diaria de ${state.metaDiaria} XP completada!`, 'success');
    }
  };

  const recordCheckpoint = (cursoId, temaId) => {
    state.checkpoint = {
      cursoId,
      temaId,
      updatedAt: new Date().toISOString()
    };
    StorageService.save(state);
  };

  const scrollToTop = () => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  const applyReadingMode = () => {
    document.body.classList.toggle('reading-mode', Boolean(state.modoLectura));
    if (dom.btnReadingMode) {
      dom.btnReadingMode.setAttribute('aria-pressed', state.modoLectura ? 'true' : 'false');
    }
  };

  const updateHUD = () => {
    const today = getTodayStr();
    if (state.xp.fechaHoy !== today) {
      state.xp.hoy = 0;
      state.xp.fechaHoy = today;
    }

    if (dom.hudStreakVal) dom.hudStreakVal.textContent = String(state.racha.actual);
    if (dom.hudXpVal) dom.hudXpVal.textContent = `${state.xp.hoy}/${state.metaDiaria} XP`;

    document.body.classList.toggle('hearts-enabled', Boolean(state.vidasActivas));

    if (dom.hudHearts && dom.hudHeartsVal) {
      dom.hudHearts.classList.toggle('hidden', !state.vidasActivas);
      dom.hudHeartsVal.textContent = String(state.corazones);
    }

    const pendingErrCount = getPendingErrors(state).length;
    if (dom.navErrorsBadge) {
      dom.navErrorsBadge.textContent = String(pendingErrCount);
      dom.navErrorsBadge.classList.toggle('hidden', pendingErrCount === 0);
    }

    dom.navItems.forEach((btn) => {
      const navTarget = btn.getAttribute('data-nav');
      const isActive =
        navTarget === ui.view || (ui.view === 'leccion' && navTarget === 'ruta');
      btn.classList.toggle('active', isActive);
    });

    applyReadingMode();
    updateCloudIndicator();
  };

  /* =========================================================================
   * 6. RENDERIZADO DE APOYOS VISUALES (SVG oscuro técnico + soporte img/)
   * ========================================================================= */
  const renderVisualBlock = ({ svg, imagen, pieDiagrama, altText = 'Diagrama técnico' }) => {
    const hasImg = Boolean(imagen && String(imagen).trim());
    const hasSvg = Boolean(svg && String(svg).trim());
    if (!hasImg && !hasSvg) return '';

    const fallbackId = `vis-fb-${Math.random().toString(36).slice(2, 9)}`;
    let frameHtml = '';

    if (hasImg) {
      frameHtml = `
        <div class="visual-frame">
          <img src="${escapeHtml(imagen)}" alt="${escapeHtml(altText)}" loading="lazy"
               onerror="this.closest('.visual-frame').classList.add('hidden'); const fb=document.getElementById('${fallbackId}'); if(fb) fb.classList.remove('hidden');">
        </div>
        ${hasSvg ? `<div class="visual-frame is-svg hidden" id="${fallbackId}">${svg}</div>` : ''}
      `;
    } else {
      frameHtml = `<div class="visual-frame is-svg">${svg}</div>`;
    }

    const captionHtml = pieDiagrama
      ? `<p class="visual-caption">${escapeHtml(pieDiagrama)}</p>`
      : '';

    return `<div class="visual-card">${frameHtml}${captionHtml}</div>`;
  };

  /* =========================================================================
   * 7. VALIDACIÓN NUMÉRICA CON TOLERANCIA (±% o ±abs)
   * ========================================================================= */
  const parseNumericInput = (raw) => {
    const cleaned = String(raw || '')
      .trim()
      .replace(/\s+/g, '')
      .replace(',', '.');
    if (!cleaned) return NaN;
    return Number(cleaned);
  };

  const evaluateExerciseAnswer = (ejercicio, userValue) => {
    if (ejercicio.tipo === 'criterio') {
      return String(userValue || '').toLowerCase() === String(ejercicio.respuestaCorrecta || '').toLowerCase();
    }
    const num = parseNumericInput(userValue);
    if (!Number.isFinite(num)) return false;

    const expected = Number(ejercicio.respuestaCorrecta);
    const tolPct = Number.isFinite(Number(ejercicio.toleranciaPorcentaje))
      ? Number(ejercicio.toleranciaPorcentaje)
      : 2;
    const tolAbs = Number.isFinite(Number(ejercicio.toleranciaAbsoluta))
      ? Number(ejercicio.toleranciaAbsoluta)
      : 0.05;

    const allowedDelta = Math.max(Math.abs(expected) * (tolPct / 100), tolAbs);
    return Math.abs(num - expected) <= allowedDelta;
  };

  /* =========================================================================
   * 8. RENDERIZADO DE VISTAS PRINCIPALES
   * ========================================================================= */
  const render = () => {
    updateHUD();
    const cursos = getCursos();
    if (!cursos.length) {
      dom.viewRoot.innerHTML = `
        <div class="card">
          <h2 class="section-title">No se cargaron los cursos</h2>
          <p class="section-subtitle">Verifica que los archivos en <code>data/</code> estén disponibles.</p>
        </div>
      `;
      return;
    }

    if (!ui.selectedCursoId || !findCurso(ui.selectedCursoId)) {
      ui.selectedCursoId =
        (state.checkpoint && findCurso(state.checkpoint.cursoId)?.id) || cursos[0].id;
    }

    if (ui.view === 'ruta') renderRutaView();
    else if (ui.view === 'leccion') renderLessonView();
    else if (ui.view === 'practica') renderPracticaHubView();
    else if (ui.view === 'errores') renderErroresView();
    else if (ui.view === 'ajustes') renderAjustesView();
    else renderRutaView();
  };

  /* ---------- VISTA: RUTA DE APRENDIZAJE ---------- */
  const buildRutaMainAreaHtml = (curso) => {
    const theme = getTheme(curso.id);
    const cursoProg = calcCursoProgress(curso, state);
    const trimmedQuery = ui.searchQuery.trim();

    if (trimmedQuery) {
      const matches = searchChapters(trimmedQuery);
      if (!matches.length) {
        return `
          <div class="card" style="text-align:center;">
            <p class="section-title" style="font-size:1.15rem;margin-bottom:6px;">Sin resultados para "${escapeHtml(trimmedQuery)}"</p>
            <p class="section-subtitle">Prueba con palabras como "Mohr", "Bernoulli", "Darcy", "Proctor" o "cimbra".</p>
          </div>
        `;
      }
      return `
        <p class="section-subtitle" style="margin-bottom:10px;">${matches.length} capítulo${matches.length === 1 ? '' : 's'} encontrado${matches.length === 1 ? '' : 's'}</p>
        <div class="search-results-list">
          ${matches
            .map(({ curso: mc, tema: mt }) => {
              const mth = getTheme(mc.id);
              const mp = calcTemaProgress(mt, state);
              return `
                <button type="button" class="search-result-item" data-open-lesson="${escapeHtml(mc.id)}|${escapeHtml(mt.id)}">
                  <div>
                    <div class="lesson-tag-row" style="margin-bottom:4px;">
                      <span class="pill ${mth.pillClass}">${escapeHtml(mth.shortLabel)}</span>
                      <span class="pill">Cap. ${mt.numero}</span>
                    </div>
                    <div class="path-node-title" style="text-align:left;">${escapeHtml(mt.titulo)}</div>
                    <div class="path-node-meta" style="text-align:left;">${mp.total}% ponderado · Teoría ${mp.teoriaOk ? '✓' : '—'} · Ej. ${mp.resueltosEj}/${mp.totalEj} · Quiz ${mp.quizOk ? '✓' : '—'}</div>
                  </div>
                  <span class="pill ${mp.completado ? 'pill-gold' : ''}">${mp.total}%</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    const temas = curso.temas || [];
    let currentIdx = temas.findIndex((t) => !calcTemaProgress(t, state).completado);
    if (currentIdx === -1) currentIdx = temas.length - 1;

    const nodesHtml = temas
      .map((tema, idx) => {
        const p = calcTemaProgress(tema, state);
        const status = p.completado
          ? 'status-completed'
          : idx === currentIdx
            ? 'status-current'
            : 'status-pending';
        const offset = PATH_OFFSETS[idx % PATH_OFFSETS.length];

        const nodeIcon = p.completado
          ? `<svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor" aria-hidden="true"><path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"/></svg>`
          : idx === currentIdx
            ? `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></svg>`
            : `<span style="font-size:1.35rem;font-weight:900;">${tema.numero}</span>`;

        const connector =
          idx > 0
            ? `<div class="path-connector ${calcTemaProgress(temas[idx - 1], state).completado ? 'completed' : ''}" style="--node-color:${theme.color};"></div>`
            : '';

        return `
          ${connector}
          <div class="path-node-wrap" style="--node-offset:${offset}px;">
            <button type="button" class="path-node-btn ${status}"
              style="--node-color:${theme.color};--node-dark:${theme.dark};--node-ring:${theme.ring};"
              data-open-lesson="${escapeHtml(curso.id)}|${escapeHtml(tema.id)}"
              aria-label="Capítulo ${tema.numero}: ${escapeHtml(tema.titulo)} (${p.total}% completado)">
              ${nodeIcon}
              <span class="path-node-badge">C${tema.numero}</span>
            </button>
            <div class="path-node-label">
              <div class="path-node-title">${escapeHtml(tema.titulo)}</div>
              <div class="path-node-meta">${p.total}% · Ej ${p.resueltosEj}/${p.totalEj} · Teoría ${p.teoriaOk ? '✓' : '○'} · Quiz ${p.quizOk ? '✓' : '○'}</div>
            </div>
          </div>
        `;
      })
      .join('');

    const biblioShort = Array.isArray(curso.bibliografia) && curso.bibliografia.length
      ? curso.bibliografia.slice(0, 2).join(' · ')
      : '';

    return `
      <section class="subject-hero" style="--hero-color:${theme.color};--hero-dark:${theme.dark};">
        <div class="subject-hero-info">
          <div class="subject-hero-eyebrow">${escapeHtml(curso.codigo || 'CUCEI')} · ${escapeHtml(curso.semestre || 'Ingeniería Civil')}</div>
          <h1 class="subject-hero-title">${escapeHtml(curso.nombre)}</h1>
          <p class="subject-hero-desc">${escapeHtml(curso.descripcion || biblioShort)}</p>
          <div class="subject-hero-progress">
            <div class="subject-hero-bar">
              <div class="subject-hero-bar-fill" style="width:${cursoProg.total}%"></div>
            </div>
            <div class="subject-hero-meta">
              ${cursoProg.total}% ponderado (50/30/20) · ${cursoProg.temasCompletados}/${cursoProg.totalTemas} capítulos al 100%
            </div>
          </div>
        </div>
        <div class="subject-hero-actions">
          <button type="button" class="btn-3d btn-hero-white btn-sm" data-quick-practice-curso="${escapeHtml(curso.id)}">
            Práctica rápida
          </button>
        </div>
      </section>

      <section class="path-track" aria-label="Ruta vertical de capítulos">
        ${nodesHtml}
      </section>
    `;
  };

  const bindRutaContentEvents = (container) => {
    if (!container) return;
    container.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cursoId, temaId] = btn.getAttribute('data-open-lesson').split('|');
        openLesson(cursoId, temaId);
      });
    });

    container.querySelectorAll('[data-quick-practice-curso]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startCoursePractice(btn.getAttribute('data-quick-practice-curso'));
      });
    });
  };

  const renderRutaView = () => {
    const cursos = getCursos();
    const curso = findCurso(ui.selectedCursoId) || cursos[0];
    const dailyPct = Math.min(100, Math.round((state.xp.hoy / state.metaDiaria) * 100));

    let checkpointHtml = '';
    if (state.checkpoint) {
      const cpCurso = findCurso(state.checkpoint.cursoId);
      const cpTema = cpCurso ? findTema(cpCurso.id, state.checkpoint.temaId) : null;
      if (cpCurso && cpTema) {
        const cpProg = calcTemaProgress(cpTema, state);
        checkpointHtml = `
          <div class="checkpoint-banner">
            <div class="checkpoint-meta">
              <span class="checkpoint-label">Continuar donde me quedé</span>
              <span class="checkpoint-title">${escapeHtml(cpCurso.nombreCorto || cpCurso.nombre)} · Cap. ${cpTema.numero}: ${escapeHtml(cpTema.titulo)} (${cpProg.total}%)</span>
            </div>
            <button type="button" class="btn-3d btn-secondary btn-sm" data-open-lesson="${escapeHtml(cpCurso.id)}|${escapeHtml(cpTema.id)}">
              Continuar
            </button>
          </div>
        `;
      }
    }

    const chipsHtml = cursos
      .map((c) => {
        const th = getTheme(c.id);
        const prog = calcCursoProgress(c, state);
        const active = c.id === curso.id ? 'active' : '';
        return `
          <button type="button" class="subject-chip ${active}" data-select-curso="${escapeHtml(c.id)}"
            style="--chip-color:${th.color};--chip-dark:${th.dark};--chip-soft:${th.soft};">
            <span class="subject-dot"></span>
            <span>${escapeHtml(th.shortLabel)}</span>
            <span class="subject-count">${prog.total}%</span>
          </button>
        `;
      })
      .join('');

    dom.viewRoot.innerHTML = `
      <section class="daily-goal-card">
        <div class="daily-goal-info">
          <div class="daily-goal-top">
            <span>Meta diaria: ${state.xp.hoy} / ${state.metaDiaria} XP</span>
            <span style="color:${dailyPct >= 100 ? 'var(--green-dark)' : 'var(--text-muted)'};">${dailyPct}%</span>
          </div>
          <div class="progress-bar-track">
            <div class="progress-bar-fill ${dailyPct >= 100 ? 'gold' : ''}" style="width:${dailyPct}%"></div>
          </div>
        </div>
        <button type="button" class="btn-3d btn-primary btn-sm" data-quick-practice-global="1">
          Práctica +XP
        </button>
      </section>

      ${checkpointHtml}

      <div class="search-bar-wrap">
        <svg class="search-bar-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
        <input type="search" class="search-input" id="chapter-search-input"
          placeholder="Buscar capítulo o fórmula (44 temas)..."
          value="${escapeHtml(ui.searchQuery)}" aria-label="Buscar capítulos">
        <button type="button" class="search-clear-btn ${ui.searchQuery ? '' : 'hidden'}" id="btn-search-clear" aria-label="Limpiar búsqueda">✕</button>
      </div>

      <div class="subject-strip" role="tablist" aria-label="Cursos de Ingeniería Civil">
        ${chipsHtml}
      </div>

      <div id="ruta-content">
        ${buildRutaMainAreaHtml(curso)}
      </div>
    `;

    bindRutaEvents(curso);
  };

  const bindRutaEvents = (curso) => {
    const searchInput = document.getElementById('chapter-search-input');
    const clearBtn = document.getElementById('btn-search-clear');
    const rutaContent = document.getElementById('ruta-content');

    const updateSearchContent = () => {
      if (clearBtn) clearBtn.classList.toggle('hidden', !ui.searchQuery);
      if (rutaContent) {
        rutaContent.innerHTML = buildRutaMainAreaHtml(curso);
        bindRutaContentEvents(rutaContent);
      }
    };

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        ui.searchQuery = e.target.value;
        updateSearchContent();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        ui.searchQuery = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        updateSearchContent();
      });
    }

    dom.viewRoot.querySelectorAll('[data-select-curso]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.selectedCursoId = btn.getAttribute('data-select-curso');
        ui.searchQuery = '';
        renderRutaView();
      });
    });

    dom.viewRoot.querySelectorAll('.checkpoint-banner [data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cursoId, temaId] = btn.getAttribute('data-open-lesson').split('|');
        openLesson(cursoId, temaId);
      });
    });

    dom.viewRoot.querySelectorAll('[data-quick-practice-global]').forEach((btn) => {
      btn.addEventListener('click', () => startGlobalPractice());
    });

    bindRutaContentEvents(rutaContent);
  };

  /* ---------- VISTA: LECCIÓN / CAPÍTULO (Libro Virtual + Gamificación 50/30/20) ---------- */
  const openLesson = (cursoId, temaId) => {
    const tema = findTema(cursoId, temaId);
    if (!tema) return;
    ui.selectedCursoId = cursoId;
    ui.selectedTemaId = temaId;
    ui.view = 'leccion';
    recordCheckpoint(cursoId, temaId);
    render();
    scrollToTop();
  };

  const renderLessonView = () => {
    const curso = findCurso(ui.selectedCursoId);
    const tema = curso ? findTema(curso.id, ui.selectedTemaId) : null;
    if (!curso || !tema) {
      ui.view = 'ruta';
      renderRutaView();
      return;
    }

    const theme = getTheme(curso.id);
    const prog = calcTemaProgress(tema, state);
    const temas = curso.temas || [];
    const idx = temas.findIndex((t) => t.id === tema.id);
    const prevTema = idx > 0 ? temas[idx - 1] : null;
    const nextTema = idx >= 0 && idx < temas.length - 1 ? temas[idx + 1] : null;

    // 1. Fórmulas de teoría
    const formulas = (tema.teoria && Array.isArray(tema.teoria.formulas)) ? tema.teoria.formulas : [];
    const formulasHtml = formulas
      .map(
        (f) => `
          <div class="formula-box">
            <div class="formula-name">${escapeHtml(f.nombre)}</div>
            <div class="formula-expr">${escapeHtml(f.expresion)}</div>
            ${f.variables ? `<p class="formula-vars">${escapeHtml(f.variables)}</p>` : ''}
            ${f.equivalenciaIngles ? `<p class="formula-eng">Sistema inglés: ${escapeHtml(f.equivalenciaIngles)}</p>` : ''}
          </div>
        `
      )
      .join('');

    // 2. Apoyo visual del tema
    const visualHtml = renderVisualBlock({
      svg: tema.svg,
      imagen: tema.imagen,
      pieDiagrama: tema.pieDiagrama,
      altText: tema.titulo
    });

    // 3. Ejemplo resuelto paso a paso (siempre ANTES de los ejercicios)
    const ejRes = tema.ejemploResuelto;
    let workedHtml = '';
    if (ejRes) {
      const exVis = renderVisualBlock({
        svg: ejRes.svg,
        imagen: ejRes.imagen,
        pieDiagrama: ejRes.pieDiagrama,
        altText: ejRes.titulo || 'Ejemplo resuelto'
      });
      const datosHtml =
        Array.isArray(ejRes.datos) && ejRes.datos.length
          ? `<div class="datos-chip-list">${ejRes.datos.map((d) => `<span class="datos-chip">${escapeHtml(d)}</span>`).join('')}</div>`
          : '';
      const pasosHtml = (ejRes.pasos || [])
        .map(
          (paso, i) => `
            <div class="worked-step-card">
              <span class="worked-step-num">${i + 1}</span>
              <div class="worked-step-body">${escapeHtml(paso)}</div>
            </div>
          `
        )
        .join('');

      workedHtml = `
        <section class="lesson-section worked-example-section">
          <div class="lesson-section-head">
            <span class="step-badge green">3</span>
            <h2 class="lesson-section-title">Ejemplo resuelto: ${escapeHtml(ejRes.titulo || 'Paso a paso')}</h2>
          </div>
          ${exVis ? `<div style="margin-bottom:14px;">${exVis}</div>` : ''}
          <div class="worked-enunciado">${escapeHtml(ejRes.enunciado)}</div>
          ${datosHtml}
          <div class="worked-steps">${pasosHtml}</div>
          <div class="worked-result">Resultado final: ${escapeHtml(ejRes.resultadoFinal)}</div>
        </section>
      `;
    }

    // 4. Ejercicios y Mini-Quiz pills
    const ejercicios = tema.ejercicios || [];
    const ejMiniListHtml = ejercicios
      .map((ej, i) => {
        const solved = isExerciseSolved(ej.id, state);
        return `
          <button type="button" class="exercise-mini-pill ${solved ? 'solved' : ''}" data-start-tema-ej="${i}">
            Ej. ${i + 1} (${ej.tipo === 'numerico' ? 'Numérico' : 'Criterio'}) ${solved ? '✓' : ''}
          </button>
        `;
      })
      .join('');

    const quizCount = (tema.quiz || []).length;
    const quizSubtext = prog.quizOk
      ? `Aprobado con ${prog.quizMejor}% (+20% obtenido). Puedes repetirlo para reforzar.`
      : prog.quizMejor !== null
        ? `Mejor intento: ${prog.quizMejor}%. Necesitas al menos ${QUIZ_PASS_SCORE}% para sumar el 20%.`
        : `${quizCount} preguntas de opción múltiple. Aprueba con ≥${QUIZ_PASS_SCORE}% para sumar 20% al capítulo.`;

    dom.viewRoot.innerHTML = `
      <div class="lesson-back-row">
        <button type="button" class="btn-3d btn-outline btn-sm" id="btn-lesson-back">
          ← Volver a la ruta
        </button>
        <span class="pill ${prog.completado ? 'pill-gold' : theme.pillClass}">
          Progreso real: ${prog.total}%
        </span>
      </div>

      <header class="lesson-header-card">
        <div class="lesson-tag-row">
          <span class="pill ${theme.pillClass}">${escapeHtml(curso.nombre)}</span>
          <span class="pill">Capítulo ${tema.numero} de ${temas.length}</span>
          ${prog.completado ? '<span class="pill pill-gold">★ Completado</span>' : ''}
        </div>
        <h1 class="section-title">${escapeHtml(tema.titulo)}</h1>
        <p class="section-subtitle">${escapeHtml(tema.resumen || '')}</p>

        <div class="weighted-pills" aria-label="Desglose ponderado 50/30/20">
          <span class="pill ${prog.teoriaOk ? 'pill-green' : ''}">Teoría: ${prog.teoriaScore}/30%</span>
          <span class="pill ${prog.resueltosEj === prog.totalEj && prog.totalEj > 0 ? 'pill-green' : ''}">Ejercicios: ${prog.ejScore}/50% (${prog.resueltosEj}/${prog.totalEj})</span>
          <span class="pill ${prog.quizOk ? 'pill-green' : ''}">Mini-Quiz: ${prog.quizScore}/20%</span>
        </div>
      </header>

      <!-- 1. TEORÍA -->
      <section class="lesson-section">
        <div class="lesson-section-head">
          <span class="step-badge">1</span>
          <h2 class="lesson-section-title">Teoría esencial (en palabras simples)</h2>
        </div>

        <p style="font-weight:700;color:var(--text-strong);margin-bottom:10px;">
          ${escapeHtml(tema.teoria?.enPalabrasSimples || '')}
        </p>

        ${formulasHtml ? `<div class="formulas-stack">${formulasHtml}</div>` : ''}

        ${tema.teoria?.trampaExamen ? `
          <div class="trampa-note">
            <strong>Trampa clásica de examen:</strong> ${escapeHtml(tema.teoria.trampaExamen)}
          </div>
        ` : ''}

        ${tema.teoria?.aplicacionLab ? `
          <div class="lab-note">
            <strong>Aplicación / Laboratorio:</strong> ${escapeHtml(tema.teoria.aplicacionLab)}
          </div>
        ` : ''}

        <div class="theory-ack-row">
          <span style="font-size:0.88rem;font-weight:700;color:var(--text-muted);">
            ${prog.teoriaOk ? 'Teoría marcada como comprendida (+30% aplicado).' : 'Marca esta tarjeta cuando domines las fórmulas y unidades.'}
          </span>
          <button type="button" class="btn-3d ${prog.teoriaOk ? 'btn-outline' : 'btn-primary'} btn-sm" id="btn-toggle-teoria">
            ${prog.teoriaOk ? '✓ Comprendido (+30%)' : 'Marcar como Comprendido (+30%)'}
          </button>
        </div>
      </section>

      <!-- 2. APOYO VISUAL -->
      ${visualHtml ? `
        <section class="lesson-section">
          <div class="lesson-section-head">
            <span class="step-badge amber">2</span>
            <h2 class="lesson-section-title">Esquema técnico del capítulo</h2>
          </div>
          ${visualHtml}
        </section>
      ` : ''}

      <!-- 3. EJEMPLO RESUELTO -->
      ${workedHtml}

      <!-- 4. EJERCICIOS Y MINI-QUIZ EN SESIÓN 1 A LA VEZ -->
      <section class="cta-stack">
        <div class="quiz-cta-card">
          <div style="flex:1;min-width:220px;">
            <div class="lesson-section-head" style="margin-bottom:6px;">
              <span class="step-badge green">4</span>
              <h2 class="lesson-section-title">Ejercicios guiados (50%)</h2>
            </div>
            <p class="section-subtitle" style="margin:0;">
              Resuelve 1 ejercicio a la vez con pistas escalonadas, formulario ƒ(x) y validación con tolerancia numérica.
            </p>
            <div class="exercise-mini-list">${ejMiniListHtml}</div>
          </div>
          <button type="button" class="btn-3d ${theme.btnClass}" id="btn-start-tema-ejercicios">
            ${prog.resueltosEj === prog.totalEj ? 'Repasar ejercicios' : 'Practicar ejercicios'}
          </button>
        </div>

        <div class="quiz-cta-card">
          <div style="flex:1;min-width:220px;">
            <div class="lesson-section-head" style="margin-bottom:6px;">
              <span class="step-badge gold">5</span>
              <h2 class="lesson-section-title">Mini-Quiz de cierre (20%)</h2>
            </div>
            <p class="section-subtitle" style="margin:0;">${escapeHtml(quizSubtext)}</p>
          </div>
          <button type="button" class="btn-3d btn-secondary" id="btn-start-tema-quiz">
            ${prog.quizOk ? 'Repetir Mini-Quiz' : 'Iniciar Mini-Quiz'}
          </button>
        </div>
      </section>

      <div class="lesson-nav-footer">
        ${prevTema
          ? `<button type="button" class="btn-3d btn-outline btn-sm" data-open-lesson="${escapeHtml(curso.id)}|${escapeHtml(prevTema.id)}">← Cap. ${prevTema.numero}</button>`
          : '<span></span>'}
        ${nextTema
          ? `<button type="button" class="btn-3d btn-outline btn-sm" data-open-lesson="${escapeHtml(curso.id)}|${escapeHtml(nextTema.id)}">Cap. ${nextTema.numero} →</button>`
          : '<span></span>'}
      </div>
    `;

    // Bind Lesson actions
    document.getElementById('btn-lesson-back')?.addEventListener('click', () => {
      ui.view = 'ruta';
      render();
      scrollToTop();
    });

    document.getElementById('btn-toggle-teoria')?.addEventListener('click', () => {
      const wasOk = Boolean(state.teoriaComprendida[tema.id]);
      if (wasOk) {
        delete state.teoriaComprendida[tema.id];
        StorageService.save(state);
        showToast('Teoría desmarcada.');
      } else {
        state.teoriaComprendida[tema.id] = true;
        awardXP(10);
        showToast('¡Teoría comprendida! +10 XP (+30% del capítulo)', 'success');
      }
      renderLessonView();
      updateHUD();
    });

    document.getElementById('btn-start-tema-ejercicios')?.addEventListener('click', () => {
      startTemaExercises(curso.id, tema.id, 0);
    });

    dom.viewRoot.querySelectorAll('[data-start-tema-ej]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const startIdx = Number(btn.getAttribute('data-start-tema-ej')) || 0;
        startTemaExercises(curso.id, tema.id, startIdx);
      });
    });

    document.getElementById('btn-start-tema-quiz')?.addEventListener('click', () => {
      startTemaQuiz(curso.id, tema.id);
    });

    dom.viewRoot.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cId, tId] = btn.getAttribute('data-open-lesson').split('|');
        openLesson(cId, tId);
      });
    });
  };

  /* ---------- VISTA: PRÁCTICA RÁPIDA HUB ---------- */
  const renderPracticaHubView = () => {
    const cursos = getCursos();
    const pendingErrs = getPendingErrors(state);

    const courseCardsHtml = cursos
      .map((curso) => {
        const th = getTheme(curso.id);
        const prog = calcCursoProgress(curso, state);
        return `
          <div class="quiz-cta-card">
            <div style="flex:1;min-width:210px;">
              <div class="lesson-tag-row" style="margin-bottom:6px;">
                <span class="pill ${th.pillClass}">${escapeHtml(curso.codigo)}</span>
                <span class="pill">${prog.ejerciciosOk}/${prog.totalEjercicios} ejercicios</span>
              </div>
              <h3 class="lesson-section-title">${escapeHtml(curso.nombre)}</h3>
              <p class="section-subtitle" style="margin:4px 0 0;">
                Sesión de 5 ejercicios priorizando los que aún no resuelves.
              </p>
            </div>
            <button type="button" class="btn-3d ${th.btnClass} btn-sm" data-quick-practice-curso="${escapeHtml(curso.id)}">
              Practicar
            </button>
          </div>
        `;
      })
      .join('');

    dom.viewRoot.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Centro de Práctica</h1>
          <p class="section-subtitle">Entrena 1 ejercicio a la vez con pistas escalonadas y formulario ƒ(x).</p>
        </div>
      </div>

      <div class="cta-stack">
        <div class="quiz-cta-card" style="background:var(--green-soft);border-color:var(--green);">
          <div style="flex:1;min-width:220px;">
            <span class="pill pill-green" style="margin-bottom:8px;">Sesión mixta</span>
            <h2 class="lesson-section-title">Práctica relámpago CUCEI (6 ejercicios)</h2>
            <p class="section-subtitle" style="margin:4px 0 0;color:#2B6500;">
              Mezcla de los 4 cursos de Ingeniería Civil para subir tu XP y mantener la racha.
            </p>
          </div>
          <button type="button" class="btn-3d btn-primary" id="btn-hub-global">
            Iniciar ahora
          </button>
        </div>

        ${pendingErrs.length > 0 ? `
          <div class="quiz-cta-card" style="background:var(--red-soft);border-color:var(--red);">
            <div style="flex:1;min-width:220px;">
              <span class="pill pill-red" style="margin-bottom:8px;">Bitácora activa</span>
              <h2 class="lesson-section-title">Práctica focalizada de errores (${pendingErrs.length})</h2>
              <p class="section-subtitle" style="margin:4px 0 0;color:#8F1515;">
                Repasa únicamente los ejercicios que has fallado hasta dominarlos.
              </p>
            </div>
            <button type="button" class="btn-3d btn-danger" id="btn-hub-errors">
              Repasar errores
            </button>
          </div>
        ` : ''}

        ${courseCardsHtml}
      </div>
    `;

    document.getElementById('btn-hub-global')?.addEventListener('click', () => startGlobalPractice());
    document.getElementById('btn-hub-errors')?.addEventListener('click', () => startFocusedErrorsPractice());
    dom.viewRoot.querySelectorAll('[data-quick-practice-curso]').forEach((btn) => {
      btn.addEventListener('click', () => startCoursePractice(btn.getAttribute('data-quick-practice-curso')));
    });
  };

  /* ---------- VISTA: ERRORES (Bitácora automática y Práctica Focalizada) ---------- */
  const renderErroresView = () => {
    const pending = getPendingErrors(state);

    if (!pending.length) {
      dom.viewRoot.innerHTML = `
        <div class="section-header">
          <div>
            <h1 class="section-title">Bitácora de Errores</h1>
            <p class="section-subtitle">Todos los ejercicios fallados se guardan aquí automáticamente.</p>
          </div>
        </div>
        <div class="card" style="text-align:center;padding:34px 20px;">
          <div style="font-size:2.4rem;margin-bottom:8px;">✓</div>
          <h2 class="section-title" style="font-size:1.25rem;margin-bottom:6px;">¡Sin errores pendientes!</h2>
          <p class="section-subtitle" style="margin-bottom:18px;">
            Tu bitácora está limpia. Sigue practicando en la Ruta o inicia una práctica relámpago.
          </p>
          <button type="button" class="btn-3d btn-primary" id="btn-errors-go-practice">
            Ir a practicar
          </button>
        </div>
      `;
      document.getElementById('btn-errors-go-practice')?.addEventListener('click', () => {
        startGlobalPractice();
      });
      return;
    }

    const listHtml = pending
      .map(({ curso, tema, ejercicio, record }) => {
        const th = getTheme(curso.id);
        return `
          <article class="error-item">
            <div style="flex:1;min-width:220px;">
              <div class="lesson-tag-row" style="margin-bottom:6px;">
                <span class="pill ${th.pillClass}">${escapeHtml(th.shortLabel)}</span>
                <span class="pill">Cap. ${tema.numero}</span>
                <span class="pill pill-red">${record.fallos || 1} fallo${(record.fallos || 1) === 1 ? '' : 's'}</span>
              </div>
              <div class="path-node-title" style="text-align:left;margin-bottom:4px;">${escapeHtml(ejercicio.titulo || tema.titulo)}</div>
              <p class="section-subtitle" style="margin:0;font-size:0.88rem;">${escapeHtml(ejercicio.pregunta || ejercicio.enunciado)}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              <button type="button" class="btn-3d btn-primary btn-sm" data-practice-single-err="${escapeHtml(ejercicio.id)}">
                Practicar
              </button>
              <button type="button" class="btn-3d btn-outline btn-sm" data-open-lesson="${escapeHtml(curso.id)}|${escapeHtml(tema.id)}">
                Ver capítulo
              </button>
              <button type="button" class="btn-3d btn-outline btn-sm" data-dismiss-err="${escapeHtml(ejercicio.id)}" title="Quitar de pendientes">
                ✓
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    dom.viewRoot.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Bitácora de Errores (${pending.length})</h1>
          <p class="section-subtitle">Práctica focalizada: resuelve tus ejercicios fallados para sacarlos de la lista.</p>
        </div>
        <button type="button" class="btn-3d btn-danger" id="btn-practice-all-errors">
          Practicar ${pending.length} error${pending.length === 1 ? '' : 'es'}
        </button>
      </div>

      <div class="error-list">${listHtml}</div>
    `;

    document.getElementById('btn-practice-all-errors')?.addEventListener('click', () => {
      startFocusedErrorsPractice();
    });

    dom.viewRoot.querySelectorAll('[data-practice-single-err]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ref = findEjercicioRef(btn.getAttribute('data-practice-single-err'));
        if (!ref) return;
        launchPracticeSession({
          mode: 'errors',
          title: 'Repaso de error',
          items: [{ kind: 'exercise', curso: ref.curso, tema: ref.tema, ejercicio: ref.ejercicio }]
        });
      });
    });

    dom.viewRoot.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [cId, tId] = btn.getAttribute('data-open-lesson').split('|');
        openLesson(cId, tId);
      });
    });

    dom.viewRoot.querySelectorAll('[data-dismiss-err]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ejId = btn.getAttribute('data-dismiss-err');
        if (state.errores[ejId]) {
          state.errores[ejId].resuelto = true;
          StorageService.save(state);
          showToast('Ejercicio marcado como resuelto en la bitácora.', 'success');
          render();
        }
      });
    });
  };

  /* ---------- VISTA: AJUSTES, PROGRESO 50/30/20 Y RESPALDO JSON ---------- */
  const renderAjustesView = () => {
    const cursos = getCursos();
    const globalProg = calcGlobalProgress(state);
    const goals = [
      { xp: 20, label: 'Relajado' },
      { xp: 50, label: 'Constante' },
      { xp: 100, label: 'Intenso' }
    ];

    const goalButtonsHtml = goals
      .map(
        (g) => `
          <button type="button" class="goal-option ${state.metaDiaria === g.xp ? 'selected' : ''}" data-set-goal="${g.xp}">
            <span class="goal-xp">${g.xp} XP</span>
            <span class="goal-desc">${g.label}</span>
          </button>
        `
      )
      .join('');

    const courseStatusHtml = cursos
      .map((curso) => {
        const th = getTheme(curso.id);
        const p = calcCursoProgress(curso, state);
        return `
          <div class="module-status-row">
            <div class="module-status-top">
              <div style="display:flex;align-items:center;gap:8px;font-weight:800;">
                <span class="subject-dot" style="background:${th.color};"></span>
                <span>${escapeHtml(curso.nombre)}</span>
              </div>
              <span class="pill ${th.pillClass}">${p.total}%</span>
            </div>
            <div class="progress-bar-track" style="height:10px;">
              <div class="progress-bar-fill" style="width:${p.total}%;background:${th.color};"></div>
            </div>
            <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);display:flex;flex-wrap:wrap;gap:10px;">
              <span>Capítulos al 100%: ${p.temasCompletados}/${p.totalTemas}</span>
              <span>Teoría: ${p.teoriasOk}/${p.totalTemas}</span>
              <span>Ejercicios: ${p.ejerciciosOk}/${p.totalEjercicios}</span>
              <span>Quizzes: ${p.quizzesOk}/${p.totalTemas}</span>
            </div>
          </div>
        `;
      })
      .join('');

    const cloud = ui.cloud || { status: 'signed_out', label: 'Sin sesión', user: null, lastSyncedAt: null, error: null };
    const cloudPillClass =
      cloud.status === 'synced'
        ? 'pill-green'
        : cloud.status === 'syncing'
          ? 'pill-blue'
          : cloud.status === 'offline'
            ? 'pill-amber'
            : cloud.status === 'error'
              ? 'pill-red'
              : '';
    const lastSyncText = cloud.lastSyncedAt
      ? new Date(cloud.lastSyncedAt).toLocaleString('es-MX', { dateStyle: 'short', timeStyle: 'short' })
      : null;
    const isBusy = cloud.status === 'syncing';
    const userInitial = cloud.user && (cloud.user.displayName || cloud.user.email)
      ? String(cloud.user.displayName || cloud.user.email).trim().charAt(0).toUpperCase()
      : 'G';

    const cloudCardHtml = `
      <section class="card" id="cloud-sync-card">
        <div class="cloud-card-head">
          <h2 class="lesson-section-title">Sincronización en la nube</h2>
          <span class="pill ${cloudPillClass}">${escapeHtml(cloud.label || 'Sin sesión')}</span>
        </div>
        <p class="section-subtitle" style="margin:0;">
          Tu progreso siempre se guarda primero en este dispositivo (<code>localStorage</code>) y se sincroniza automáticamente con Cloud Firestore al iniciar sesión con Google.
        </p>

        ${cloud.user ? `
          <div class="cloud-user-row">
            ${cloud.user.photoURL
              ? `<img src="${escapeHtml(cloud.user.photoURL)}" alt="" class="cloud-avatar" referrerpolicy="no-referrer">`
              : `<span class="cloud-avatar" aria-hidden="true">${escapeHtml(userInitial)}</span>`}
            <div class="cloud-user-meta">
              <div class="cloud-user-name">${escapeHtml(cloud.user.displayName || 'Estudiante CUCEI')}</div>
              <div class="cloud-user-email">${escapeHtml(cloud.user.email || '')}${lastSyncText ? ` · Última sync: ${escapeHtml(lastSyncText)}` : ''}</div>
            </div>
          </div>
          <div class="backup-actions">
            <button type="button" class="btn-3d btn-primary btn-sm" id="btn-cloud-upload" ${isBusy ? 'disabled' : ''}>
              Subir progreso local
            </button>
            <button type="button" class="btn-3d btn-secondary btn-sm" id="btn-cloud-download" ${isBusy ? 'disabled' : ''}>
              Descargar de la nube
            </button>
            <button type="button" class="btn-3d btn-outline btn-sm" id="btn-google-signout" ${isBusy ? 'disabled' : ''}>
              Cerrar sesión
            </button>
          </div>
        ` : `
          <div class="backup-actions">
            <button type="button" class="btn-3d btn-google btn-sm" id="btn-google-signin" ${isBusy ? 'disabled' : ''}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"/>
                <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24Z"/>
                <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1Z"/>
                <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c.9-2.9 3.6-4.9 6.8-4.9Z"/>
              </svg>
              <span>Iniciar sesión con Google</span>
            </button>
          </div>
        `}

        ${cloud.error ? `<p style="margin:10px 0 0;font-size:0.84rem;font-weight:700;color:var(--red-dark);">${escapeHtml(cloud.error)}</p>` : ''}
      </section>
    `;

    dom.viewRoot.innerHTML = `
      <div class="section-header">
        <div>
          <h1 class="section-title">Ajustes y Progreso</h1>
          <p class="section-subtitle">Sincroniza con Google, ajusta tu meta diaria, corazones, modo lectura y respaldos JSON.</p>
        </div>
      </div>

      <div class="settings-stack">
        ${cloudCardHtml}

        <!-- Meta diaria -->
        <section class="card">
          <h2 class="lesson-section-title">Meta diaria de XP</h2>
          <p class="section-subtitle">Hoy llevas <strong>${state.xp.hoy} XP</strong> · Total acumulado: <strong>${state.xp.total} XP</strong> · Mejor racha: <strong>${state.racha.mejor} día${state.racha.mejor === 1 ? '' : 's'}</strong>.</p>
          <div class="goal-grid">${goalButtonsHtml}</div>
        </section>

        <!-- Corazones opcionales & Modo Lectura -->
        <section class="card">
          <div class="setting-row" style="margin-bottom:16px;padding-bottom:16px;border-bottom:2px solid var(--border);">
            <div>
              <h3 class="lesson-section-title" style="font-size:1.05rem;">Corazones opcionales</h3>
              <p class="section-subtitle" style="margin:2px 0 0;font-size:0.88rem;">
                Desactivados por defecto para no bloquear ejercicios. Al activarlos inicias con ${MAX_HEARTS} vidas por sesión.
              </p>
            </div>
            <label class="switch" aria-label="Activar corazones opcionales">
              <input type="checkbox" id="toggle-hearts" ${state.vidasActivas ? 'checked' : ''}>
              <span class="switch-slider"></span>
            </label>
          </div>

          ${state.vidasActivas ? `
            <div class="setting-row" style="margin-bottom:16px;padding-bottom:16px;border-bottom:2px solid var(--border);">
              <span style="font-weight:800;color:var(--red-dark);">Corazones actuales: ${state.corazones} / ${MAX_HEARTS}</span>
              <button type="button" class="btn-3d btn-outline btn-sm" id="btn-refill-hearts">Recargar ${MAX_HEARTS} corazones</button>
            </div>
          ` : ''}

          <div class="setting-row">
            <div>
              <h3 class="lesson-section-title" style="font-size:1.05rem;">Modo Lectura (Libro)</h3>
              <p class="section-subtitle" style="margin:2px 0 0;font-size:0.88rem;">
                Atenúa los contadores, oculta la barra de meta diaria y amplía la tipografía para lectura cómoda.
              </p>
            </div>
            <label class="switch" aria-label="Activar modo lectura">
              <input type="checkbox" id="toggle-reading-mode" ${state.modoLectura ? 'checked' : ''}>
              <span class="switch-slider"></span>
            </label>
          </div>
        </section>

        <!-- Progreso Ponderado 50/30/20 -->
        <section class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:6px;">
            <h2 class="lesson-section-title">Progreso ponderado (50/30/20)</h2>
            <span class="pill pill-green">Global: ${globalProg.total}%</span>
          </div>
          <p class="section-subtitle" style="margin-bottom:10px;">
            50% ejercicios resueltos · 30% teoría marcada como "Comprendido" · 20% mini-quiz aprobado (≥70%).
          </p>
          <div class="progress-bar-track" style="margin-bottom:12px;">
            <div class="progress-bar-fill" style="width:${globalProg.total}%"></div>
          </div>
          <div class="module-status-list">${courseStatusHtml}</div>
        </section>

        <!-- Respaldo y Restauración JSON -->
        <section class="card">
          <h2 class="lesson-section-title">Respaldo offline (.json)</h2>
          <p class="section-subtitle">
            Tu progreso se guarda de forma independiente en este dispositivo bajo <code>${STORAGE_KEY}</code>. Exporta un archivo JSON para respaldarlo o cambiar de celular.
          </p>
          <div class="backup-actions">
            <button type="button" class="btn-3d btn-primary btn-sm" id="btn-export-json">
              Exportar respaldo (.json)
            </button>
            <button type="button" class="btn-3d btn-secondary btn-sm" id="btn-import-json">
              Importar respaldo (.json)
            </button>
            <button type="button" class="btn-3d ${ui.resetArmed ? 'btn-danger' : 'btn-outline'} btn-sm" id="btn-reset-progress">
              ${ui.resetArmed ? 'Confirmar reinicio total' : 'Reiniciar progreso'}
            </button>
          </div>
        </section>
      </div>
    `;

    document.getElementById('btn-google-signin')?.addEventListener('click', () => {
      if (window.CivilCUCEICloud) window.CivilCUCEICloud.signIn();
      else showToast('Módulo de nube aún cargando. Intenta de nuevo en un momento.', 'error');
    });

    document.getElementById('btn-google-signout')?.addEventListener('click', () => {
      if (window.CivilCUCEICloud) window.CivilCUCEICloud.signOut();
    });

    document.getElementById('btn-cloud-upload')?.addEventListener('click', () => {
      if (window.CivilCUCEICloud) window.CivilCUCEICloud.uploadLocal();
    });

    document.getElementById('btn-cloud-download')?.addEventListener('click', () => {
      if (window.CivilCUCEICloud) window.CivilCUCEICloud.downloadCloud();
    });

    dom.viewRoot.querySelectorAll('[data-set-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.metaDiaria = Number(btn.getAttribute('data-set-goal')) || 50;
        StorageService.save(state);
        showToast(`Meta diaria actualizada a ${state.metaDiaria} XP.`, 'success');
        renderAjustesView();
        updateHUD();
      });
    });

    document.getElementById('toggle-hearts')?.addEventListener('change', (e) => {
      state.vidasActivas = Boolean(e.target.checked);
      if (state.vidasActivas && state.corazones <= 0) state.corazones = MAX_HEARTS;
      StorageService.save(state);
      showToast(state.vidasActivas ? 'Corazones activados (5 vidas).' : 'Corazones desactivados.');
      renderAjustesView();
      updateHUD();
    });

    document.getElementById('btn-refill-hearts')?.addEventListener('click', () => {
      state.corazones = MAX_HEARTS;
      StorageService.save(state);
      showToast('Corazones recargados al máximo.', 'success');
      renderAjustesView();
      updateHUD();
    });

    document.getElementById('toggle-reading-mode')?.addEventListener('change', (e) => {
      state.modoLectura = Boolean(e.target.checked);
      StorageService.save(state);
      updateHUD();
      showToast(state.modoLectura ? 'Modo Lectura activado.' : 'Modo Lectura desactivado.');
    });

    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      StorageService.exportBackup(state);
      showToast('Respaldo JSON descargado.', 'success');
    });

    document.getElementById('btn-import-json')?.addEventListener('click', () => {
      if (dom.importInput) {
        dom.importInput.value = '';
        dom.importInput.click();
      }
    });

    document.getElementById('btn-reset-progress')?.addEventListener('click', () => {
      if (!ui.resetArmed) {
        ui.resetArmed = true;
        clearTimeout(ui.resetTimer);
        ui.resetTimer = setTimeout(() => {
          ui.resetArmed = false;
          if (ui.view === 'ajustes') renderAjustesView();
        }, 5000);
        renderAjustesView();
        showToast('Toca nuevamente para confirmar el reinicio total.');
        return;
      }
      clearTimeout(ui.resetTimer);
      ui.resetArmed = false;
      state = StorageService.createEmptyState();
      StorageService.save(state);
      showToast('Progreso reiniciado correctamente.', 'success');
      render();
    });
  };

  /* =========================================================================
   * 9. MOTOR DE SESIÓN DE PRÁCTICA 1 A LA VEZ (#practice-overlay)
   * ========================================================================= */
  const startTemaExercises = (cursoId, temaId, startIdx = 0) => {
    const curso = findCurso(cursoId);
    const tema = curso ? findTema(cursoId, temaId) : null;
    if (!curso || !tema || !tema.ejercicios || !tema.ejercicios.length) return;

    const ordered = tema.ejercicios
      .slice(startIdx)
      .concat(tema.ejercicios.slice(0, startIdx))
      .map((ej) => ({ kind: 'exercise', curso, tema, ejercicio: ej }));

    launchPracticeSession({
      mode: 'tema-exercises',
      title: `Cap. ${tema.numero}: ${tema.titulo}`,
      cursoId,
      temaId,
      items: ordered
    });
  };

  const startTemaQuiz = (cursoId, temaId) => {
    const curso = findCurso(cursoId);
    const tema = curso ? findTema(cursoId, temaId) : null;
    if (!curso || !tema || !tema.quiz || !tema.quiz.length) return;

    const items = tema.quiz.map((q) => ({
      kind: 'quiz',
      curso,
      tema,
      question: q
    }));

    launchPracticeSession({
      mode: 'tema-quiz',
      title: `Mini-Quiz · Cap. ${tema.numero}`,
      cursoId,
      temaId,
      items
    });
  };

  const startCoursePractice = (cursoId) => {
    const curso = findCurso(cursoId);
    if (!curso) return;
    const unsolved = [];
    const solved = [];
    for (const tema of curso.temas || []) {
      for (const ej of tema.ejercicios || []) {
        const entry = { kind: 'exercise', curso, tema, ejercicio: ej };
        if (isExerciseSolved(ej.id, state)) solved.push(entry);
        else unsolved.push(entry);
      }
    }
    const pool = shuffle(unsolved).concat(shuffle(solved)).slice(0, 5);
    if (!pool.length) return;
    launchPracticeSession({
      mode: 'quick-course',
      title: `Práctica rápida · ${curso.nombreCorto || curso.nombre}`,
      cursoId,
      items: pool
    });
  };

  const startGlobalPractice = () => {
    const unsolved = [];
    const solved = [];
    for (const curso of getCursos()) {
      for (const tema of curso.temas || []) {
        for (const ej of tema.ejercicios || []) {
          const entry = { kind: 'exercise', curso, tema, ejercicio: ej };
          if (isExerciseSolved(ej.id, state)) solved.push(entry);
          else unsolved.push(entry);
        }
      }
    }
    const pool = shuffle(unsolved).concat(shuffle(solved)).slice(0, 6);
    if (!pool.length) return;
    launchPracticeSession({
      mode: 'quick-global',
      title: 'Práctica relámpago CUCEI',
      items: pool
    });
  };

  const startFocusedErrorsPractice = () => {
    const pending = getPendingErrors(state);
    if (!pending.length) {
      showToast('No hay errores pendientes por repasar.');
      return;
    }
    const items = pending.map((p) => ({
      kind: 'exercise',
      curso: p.curso,
      tema: p.tema,
      ejercicio: p.ejercicio
    }));
    launchPracticeSession({
      mode: 'errors',
      title: 'Práctica focalizada de errores',
      items
    });
  };

  const launchPracticeSession = ({ mode, title, cursoId = null, temaId = null, items }) => {
    if (!items || !items.length) return;
    ui.session = {
      mode,
      title,
      cursoId,
      temaId,
      items,
      index: 0,
      selectedOption: null,
      numericInput: '',
      revealedHints: 0,
      checked: false,
      isCorrect: false,
      correctCount: 0,
      xpEarned: 0,
      finished: false,
      outOfHearts: false
    };
    dom.practiceOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    renderPracticeStep();
  };

  const closePracticeSession = () => {
    closeFormulaModal();
    ui.session = null;
    dom.practiceOverlay.classList.add('hidden');
    document.body.style.overflow = '';
    render();
  };

  const updatePracticeTopbar = () => {
    const s = ui.session;
    if (!s) return;
    const total = s.items.length;
    const done = s.finished ? total : s.index + (s.checked ? 1 : 0);
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    dom.practiceProgressFill.style.width = `${pct}%`;
    dom.practiceProgressTrack.setAttribute('aria-valuenow', String(pct));
    dom.practiceCounter.textContent = s.finished ? `${total} / ${total}` : `${Math.min(s.index + 1, total)} / ${total}`;

    const showFormulaBtn = !s.finished && !s.outOfHearts;
    dom.practiceFormulaBtn.classList.toggle('hidden', !showFormulaBtn);

    dom.practiceHearts.classList.toggle('hidden', !state.vidasActivas);
    dom.practiceHeartsVal.textContent = String(state.corazones);
  };

  const renderPracticeStep = () => {
    const s = ui.session;
    if (!s) return;
    updatePracticeTopbar();

    // Pantalla sin corazones (si vidasActivas = true)
    if (s.outOfHearts) {
      dom.practiceStage.innerHTML = `
        <div class="summary-card">
          <div style="font-size:2.6rem;color:var(--red);margin-bottom:8px;">♥ 0</div>
          <h2 class="section-title" style="margin-bottom:6px;">Te quedaste sin corazones</h2>
          <p class="section-subtitle" style="margin-bottom:20px;">
            Recarga tus ${MAX_HEARTS} corazones para continuar la sesión o desactiva las vidas para practicar sin límite.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
            <button type="button" class="btn-3d btn-primary" id="btn-session-refill-hearts">
              Recargar ${MAX_HEARTS} corazones y seguir
            </button>
            <button type="button" class="btn-3d btn-outline" id="btn-session-disable-hearts">
              Desactivar corazones
            </button>
          </div>
        </div>
      `;
      dom.practiceBanner.className = 'practice-banner';
      dom.practiceBanner.innerHTML = `
        <div class="practice-banner-inner">
          <span style="font-weight:700;color:var(--text-muted);">Tu progreso en los ejercicios ya resueltos se guardó.</span>
          <button type="button" class="btn-3d btn-outline" id="btn-banner-exit">Salir</button>
        </div>
      `;
      document.getElementById('btn-session-refill-hearts')?.addEventListener('click', () => {
        state.corazones = MAX_HEARTS;
        StorageService.save(state);
        s.outOfHearts = false;
        updateHUD();
        renderPracticeStep();
      });
      document.getElementById('btn-session-disable-hearts')?.addEventListener('click', () => {
        state.vidasActivas = false;
        state.corazones = MAX_HEARTS;
        StorageService.save(state);
        s.outOfHearts = false;
        updateHUD();
        renderPracticeStep();
      });
      document.getElementById('btn-banner-exit')?.addEventListener('click', closePracticeSession);
      return;
    }

    // Pantalla de resumen final de sesión
    if (s.finished) {
      const total = s.items.length;
      const accuracy = total > 0 ? Math.round((s.correctCount / total) * 100) : 0;
      let headline = '¡Sesión completada!';
      let subtitle = 'Tu progreso ponderado (50/30/20) y tu racha ya fueron actualizados.';

      if (s.mode === 'tema-quiz') {
        const passed = accuracy >= QUIZ_PASS_SCORE;
        headline = passed ? '¡Mini-Quiz aprobado! (+20%)' : 'Sigue intentando el Mini-Quiz';
        subtitle = passed
          ? `Obtuviste ${accuracy}% (mínimo ${QUIZ_PASS_SCORE}%). El 20% del capítulo quedó acreditado.`
          : `Obtuviste ${accuracy}%. Necesitas al menos ${QUIZ_PASS_SCORE}% para acreditar el 20% del capítulo.`;
      }

      dom.practiceStage.innerHTML = `
        <div class="summary-card">
          <div style="font-size:2.6rem;margin-bottom:6px;">${accuracy >= QUIZ_PASS_SCORE ? '★' : '⚡'}</div>
          <h2 class="section-title" style="margin-bottom:6px;">${escapeHtml(headline)}</h2>
          <p class="section-subtitle">${escapeHtml(subtitle)}</p>

          <div class="summary-stats-grid">
            <div class="summary-stat">
              <div class="summary-stat-val" style="color:var(--green-dark);">${s.correctCount}/${total}</div>
              <div class="summary-stat-label">Aciertos</div>
            </div>
            <div class="summary-stat">
              <div class="summary-stat-val" style="color:var(--blue-dark);">${accuracy}%</div>
              <div class="summary-stat-label">Precisión</div>
            </div>
            <div class="summary-stat">
              <div class="summary-stat-val" style="color:var(--gold-text);">+${s.xpEarned}</div>
              <div class="summary-stat-label">XP ganados</div>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;">
            <button type="button" class="btn-3d btn-primary" id="btn-summary-done">Continuar</button>
            ${s.mode === 'tema-quiz' && accuracy < QUIZ_PASS_SCORE ? `
              <button type="button" class="btn-3d btn-secondary" id="btn-summary-retry">Reintentar Mini-Quiz</button>
            ` : ''}
          </div>
        </div>
      `;
      dom.practiceBanner.className = 'practice-banner';
      dom.practiceBanner.innerHTML = '';

      document.getElementById('btn-summary-done')?.addEventListener('click', closePracticeSession);
      document.getElementById('btn-summary-retry')?.addEventListener('click', () => {
        startTemaQuiz(s.cursoId, s.temaId);
      });
      return;
    }

    // Ítem actual (ejercicio o pregunta de Mini-Quiz)
    const item = s.items[s.index];
    const th = getTheme(item.curso.id);

    if (item.kind === 'quiz') {
      renderQuizItem(item, th);
    } else {
      renderExerciseItem(item, th);
    }
    renderPracticeBanner();
  };

  const renderExerciseItem = (item, th) => {
    const s = ui.session;
    const { curso, tema, ejercicio } = item;
    const isNum = ejercicio.tipo === 'numerico';

    const visualHtml = renderVisualBlock({
      svg: ejercicio.svg || tema.svg,
      imagen: ejercicio.imagen || (!ejercicio.svg ? tema.imagen : null),
      pieDiagrama: ejercicio.pieDiagrama || (ejercicio.svg ? '' : tema.pieDiagrama),
      altText: ejercicio.titulo || tema.titulo
    });

    const datosHtml =
      Array.isArray(ejercicio.datos) && ejercicio.datos.length
        ? `
          <details class="practice-details" open>
            <summary>Datos del problema (${ejercicio.datos.length}) <span>▾</span></summary>
            <div class="datos-chip-list" style="margin:10px 0 2px;">
              ${ejercicio.datos.map((d) => `<span class="datos-chip">${escapeHtml(d)}</span>`).join('')}
            </div>
          </details>
        `
        : '';

    let interactionHtml = '';
    if (isNum) {
      interactionHtml = `
        <div class="numeric-input-wrap">
          <input type="text" inputmode="decimal" class="numeric-input" id="practice-numeric-input"
            placeholder="Escribe tu resultado..."
            value="${escapeHtml(s.numericInput)}"
            ${s.checked ? 'disabled' : ''} autocomplete="off">
          ${ejercicio.unidad ? `<span class="numeric-unit">${escapeHtml(ejercicio.unidad)}</span>` : ''}
        </div>
        <p style="font-size:0.8rem;font-weight:700;color:var(--text-muted);margin:6px 2px 0;">
          Tolerancia por redondeo: ±${ejercicio.toleranciaPorcentaje ?? 2}% (o ±${ejercicio.toleranciaAbsoluta ?? 0.05}).
        </p>
      `;
    } else {
      const opciones = ejercicio.opciones || [];
      interactionHtml = `
        <div class="options-list">
          ${opciones
            .map((op, i) => {
              let cls = '';
              if (s.checked) {
                if (op.id === ejercicio.respuestaCorrecta) cls = 'correct';
                else if (s.selectedOption === op.id) cls = 'incorrect';
              } else if (s.selectedOption === op.id) {
                cls = 'selected';
              }
              return `
                <button type="button" class="option-card ${cls}" data-select-opt="${escapeHtml(op.id)}" ${s.checked ? 'disabled' : ''}>
                  <span class="option-key">${i + 1}</span>
                  <span>${escapeHtml(op.texto)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    // Pistas escalonadas
    const pistas = Array.isArray(ejercicio.pistas) ? ejercicio.pistas : [];
    const shownHints = pistas.slice(0, s.revealedHints);
    const hintsHtml = pistas.length
      ? `
        <div class="hint-stack">
          ${shownHints
            .map(
              (p, i) => `
                <div class="hint-box">
                  <strong>Pista ${p.nivel || i + 1}${p.titulo ? ` (${escapeHtml(p.titulo)})` : ''}:</strong>
                  ${escapeHtml(p.texto)}
                </div>
              `
            )
            .join('')}
          ${!s.checked && s.revealedHints < pistas.length ? `
            <div>
              <button type="button" class="btn-3d btn-outline btn-sm" id="btn-reveal-hint">
                Ver pista ${s.revealedHints + 1} de ${pistas.length}
              </button>
            </div>
          ` : ''}
        </div>
      `
      : '';

    // Solución paso a paso al comprobar
    const solutionHtml =
      s.checked && Array.isArray(ejercicio.solucion) && ejercicio.solucion.length
        ? `
          <div class="solution-box">
            <strong>Solución paso a paso:</strong>
            <ol>
              ${ejercicio.solucion.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}
            </ol>
          </div>
        `
        : '';

    dom.practiceStage.innerHTML = `
      <div class="question-meta">
        <span class="pill ${th.pillClass}">${escapeHtml(th.shortLabel)}</span>
        <span class="pill">Cap. ${tema.numero}</span>
        <span class="pill">${isNum ? 'Numérico' : 'Criterio'} · ${escapeHtml(ejercicio.dificultad || 'CUCEI')}</span>
      </div>

      ${ejercicio.titulo ? `<h2 class="question-prompt">${escapeHtml(ejercicio.titulo)}</h2>` : ''}

      ${visualHtml ? `<div style="margin-bottom:14px;">${visualHtml}</div>` : ''}

      <div class="question-enunciado">
        <div style="margin-bottom:${ejercicio.pregunta ? '8px' : '0'};">${escapeHtml(ejercicio.enunciado)}</div>
        ${ejercicio.pregunta ? `<div style="color:var(--blue-dark);font-weight:900;">${escapeHtml(ejercicio.pregunta)}</div>` : ''}
      </div>

      ${datosHtml}

      <div style="margin-top:14px;">${interactionHtml}</div>

      ${hintsHtml}
      ${solutionHtml}
    `;

    const numInput = document.getElementById('practice-numeric-input');
    if (numInput) {
      if (!s.checked) numInput.focus();
      numInput.addEventListener('input', (e) => {
        s.numericInput = e.target.value;
        renderPracticeBanner();
      });
    }

    dom.practiceStage.querySelectorAll('[data-select-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.checked) return;
        s.selectedOption = btn.getAttribute('data-select-opt');
        renderPracticeStep();
      });
    });

    document.getElementById('btn-reveal-hint')?.addEventListener('click', () => {
      s.revealedHints += 1;
      renderPracticeStep();
    });
  };

  const renderQuizItem = (item, th) => {
    const s = ui.session;
    const { tema, question } = item;
    const opciones = question.opciones || [];

    const optionsHtml = opciones
      .map((texto, idx) => {
        let cls = '';
        if (s.checked) {
          if (idx === question.correcta) cls = 'correct';
          else if (s.selectedOption === idx) cls = 'incorrect';
        } else if (s.selectedOption === idx) {
          cls = 'selected';
        }
        return `
          <button type="button" class="option-card ${cls}" data-select-quiz-opt="${idx}" ${s.checked ? 'disabled' : ''}>
            <span class="option-key">${idx + 1}</span>
            <span>${escapeHtml(texto)}</span>
          </button>
        `;
      })
      .join('');

    dom.practiceStage.innerHTML = `
      <div class="question-meta">
        <span class="pill ${th.pillClass}">${escapeHtml(th.shortLabel)}</span>
        <span class="pill pill-gold">Mini-Quiz · Cap. ${tema.numero}</span>
      </div>

      <h2 class="question-prompt">${escapeHtml(question.pregunta)}</h2>

      <div class="options-list">${optionsHtml}</div>
    `;

    dom.practiceStage.querySelectorAll('[data-select-quiz-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.checked) return;
        s.selectedOption = Number(btn.getAttribute('data-select-quiz-opt'));
        renderPracticeStep();
      });
    });
  };

  const canCheckCurrent = () => {
    const s = ui.session;
    if (!s || s.checked || s.finished || s.outOfHearts) return false;
    const item = s.items[s.index];
    if (item.kind === 'quiz') return s.selectedOption !== null;
    if (item.ejercicio.tipo === 'numerico') {
      return Number.isFinite(parseNumericInput(s.numericInput));
    }
    return s.selectedOption !== null;
  };

  const renderPracticeBanner = () => {
    const s = ui.session;
    if (!s || s.finished || s.outOfHearts) return;

    const item = s.items[s.index];

    if (!s.checked) {
      dom.practiceBanner.className = 'practice-banner';
      dom.practiceBanner.innerHTML = `
        <div class="practice-banner-inner">
          <button type="button" class="btn-3d btn-outline" id="btn-practice-skip">Saltar</button>
          <button type="button" class="btn-3d btn-primary" id="btn-practice-check" ${canCheckCurrent() ? '' : 'disabled'}>
            Comprobar
          </button>
        </div>
      `;
      document.getElementById('btn-practice-skip')?.addEventListener('click', advancePractice);
      document.getElementById('btn-practice-check')?.addEventListener('click', checkCurrentAnswer);
      return;
    }

    const stateClass = s.isCorrect ? 'state-correct' : 'state-incorrect';
    let detail = '';
    if (item.kind === 'quiz') {
      const correctTxt = item.question.opciones[item.question.correcta];
      detail = s.isCorrect
        ? item.question.explicacion || '¡Excelente dominio conceptual!'
        : `Correcta: ${correctTxt}. ${item.question.explicacion || ''}`;
    } else {
      const ej = item.ejercicio;
      if (s.isCorrect) {
        detail = 'Guardado en tu progreso ponderado (50%). Revisa la solución paso a paso arriba si deseas.';
      } else {
        const expectedLabel =
          ej.tipo === 'numerico'
            ? `${ej.respuestaCorrecta} ${ej.unidad || ''}`.trim()
            : (ej.opciones.find((o) => o.id === ej.respuestaCorrecta)?.texto || ej.respuestaCorrecta);
        const firstHint = ej.pistas && ej.pistas[0] ? ` Pista: ${ej.pistas[0].texto}` : '';
        detail = `Respuesta esperada: ${expectedLabel}.${firstHint} (Guardado en Bitácora de Errores).`;
      }
    }

    dom.practiceBanner.className = `practice-banner ${stateClass}`;
    dom.practiceBanner.innerHTML = `
      <div class="practice-banner-inner">
        <div class="feedback-content">
          <span class="feedback-icon" aria-hidden="true">
            ${s.isCorrect
              ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
              : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`}
          </span>
          <div>
            <div class="feedback-title">${s.isCorrect ? '¡Correcto!' : 'Revisa el planteamiento'}</div>
            <p class="feedback-detail">${escapeHtml(detail)}</p>
          </div>
        </div>
        <button type="button" class="btn-3d ${s.isCorrect ? 'btn-primary' : 'btn-danger'}" id="btn-practice-next">
          ${s.index + 1 >= s.items.length ? 'Ver resumen' : 'Continuar'}
        </button>
      </div>
    `;

    document.getElementById('btn-practice-next')?.addEventListener('click', advancePractice);
  };

  const checkCurrentAnswer = () => {
    const s = ui.session;
    if (!s || s.checked || !canCheckCurrent()) return;

    const item = s.items[s.index];
    let ok = false;

    if (item.kind === 'quiz') {
      ok = s.selectedOption === item.question.correcta;
      if (ok) {
        s.correctCount += 1;
        s.xpEarned += 10;
        awardXP(10);
      }
    } else {
      const ej = item.ejercicio;
      const userVal = ej.tipo === 'numerico' ? s.numericInput : s.selectedOption;
      ok = evaluateExerciseAnswer(ej, userVal);
      if (ok) {
        s.correctCount += 1;
        state.ejerciciosResueltos[ej.id] = {
          correcto: true,
          cursoId: item.curso.id,
          temaId: item.tema.id,
          updatedAt: new Date().toISOString()
        };
        if (state.errores[ej.id]) {
          state.errores[ej.id].resuelto = true;
        }
        s.xpEarned += 15;
        awardXP(15);
      } else {
        const prev = state.errores[ej.id];
        state.errores[ej.id] = {
          ejercicioId: ej.id,
          cursoId: item.curso.id,
          temaId: item.tema.id,
          fallos: (prev?.fallos || 0) + 1,
          ultimoFallo: new Date().toISOString(),
          ultimoValor: String(userVal),
          resuelto: false
        };
        StorageService.save(state);
      }
    }

    if (!ok && state.vidasActivas) {
      state.corazones = Math.max(0, state.corazones - 1);
      StorageService.save(state);
      updateHUD();
    }

    s.checked = true;
    s.isCorrect = ok;
    renderPracticeStep();
  };

  const advancePractice = () => {
    const s = ui.session;
    if (!s) return;

    if (state.vidasActivas && state.corazones <= 0) {
      s.outOfHearts = true;
      renderPracticeStep();
      return;
    }

    if (s.index + 1 >= s.items.length) {
      s.finished = true;
      // Si es Mini-Quiz, persistir puntaje y acreditar 20% si >= 70%
      if (s.mode === 'tema-quiz' && s.temaId) {
        const total = s.items.length;
        const pct = total > 0 ? Math.round((s.correctCount / total) * 100) : 0;
        const passed = pct >= QUIZ_PASS_SCORE;
        const prev = state.quizzes[s.temaId];
        const prevBest = prev ? Number(prev.mejorPuntaje ?? prev.score ?? 0) : 0;
        const wasAlreadyPassed = isQuizPassed(s.temaId, state);

        state.quizzes[s.temaId] = {
          aprobado: wasAlreadyPassed || passed,
          mejorPuntaje: Math.max(prevBest, pct),
          ultimoPuntaje: pct,
          aciertos: s.correctCount,
          total,
          updatedAt: new Date().toISOString()
        };
        StorageService.save(state);

        if (passed && !wasAlreadyPassed) {
          s.xpEarned += 20;
          awardXP(20);
        }
      }
      renderPracticeStep();
      updateHUD();
      return;
    }

    s.index += 1;
    s.selectedOption = null;
    s.numericInput = '';
    s.revealedHints = 0;
    s.checked = false;
    s.isCorrect = false;
    renderPracticeStep();
  };

  /* =========================================================================
   * 10. FORMULARIO RÁPIDO MODAL (ƒ(x) durante ejercicios)
   * ========================================================================= */
  const openFormulaModal = () => {
    const s = ui.session;
    if (!s || s.finished || s.outOfHearts) return;
    const item = s.items[s.index];
    if (!item || !item.tema) return;

    const tema = item.tema;
    const formulas = (tema.teoria && Array.isArray(tema.teoria.formulas)) ? tema.teoria.formulas : [];

    dom.formulaModalTitle.textContent = `Cap. ${tema.numero}: ${tema.titulo}`;
    dom.formulaModalBody.innerHTML = formulas.length
      ? `
        <div class="formulas-stack" style="margin-top:0;">
          ${formulas
            .map(
              (f) => `
                <div class="formula-box">
                  <div class="formula-name">${escapeHtml(f.nombre)}</div>
                  <div class="formula-expr">${escapeHtml(f.expresion)}</div>
                  ${f.variables ? `<p class="formula-vars">${escapeHtml(f.variables)}</p>` : ''}
                  ${f.equivalenciaIngles ? `<p class="formula-eng">Sistema inglés: ${escapeHtml(f.equivalenciaIngles)}</p>` : ''}
                </div>
              `
            )
            .join('')}
        </div>
        ${tema.teoria?.trampaExamen ? `
          <div class="trampa-note">
            <strong>Ojo en examen:</strong> ${escapeHtml(tema.teoria.trampaExamen)}
          </div>
        ` : ''}
      `
      : '<p class="section-subtitle">Este capítulo no tiene fórmulas adicionales registradas.</p>';

    dom.formulaModal.classList.remove('hidden');
  };

  const closeFormulaModal = () => {
    if (dom.formulaModal) dom.formulaModal.classList.add('hidden');
  };

  /* =========================================================================
   * 11. EVENTOS GLOBALES, TECLADO Y SERVICE WORKER
   * ========================================================================= */
  const bindGlobalEvents = () => {
    dom.btnBrandHome?.addEventListener('click', () => {
      ui.view = 'ruta';
      ui.searchQuery = '';
      render();
      scrollToTop();
    });

    dom.btnReadingMode?.addEventListener('click', () => {
      state.modoLectura = !state.modoLectura;
      StorageService.save(state);
      updateHUD();
      showToast(state.modoLectura ? 'Modo Lectura activado.' : 'Modo Lectura desactivado.');
      if (ui.view === 'ajustes') renderAjustesView();
    });

    dom.hudSyncBtn?.addEventListener('click', () => {
      ui.view = 'ajustes';
      render();
      scrollToTop();
    });

    dom.btnHeaderSettings?.addEventListener('click', () => {
      ui.view = 'ajustes';
      render();
      scrollToTop();
    });

    dom.hudStreakBtn?.addEventListener('click', () => {
      showToast(`Racha actual: ${state.racha.actual} día${state.racha.actual === 1 ? '' : 's'} (mejor: ${state.racha.mejor}).`);
    });

    dom.hudXpBtn?.addEventListener('click', () => {
      ui.view = 'ajustes';
      render();
      scrollToTop();
    });

    dom.hudHeartsBtn?.addEventListener('click', () => {
      ui.view = 'ajustes';
      render();
      scrollToTop();
    });

    dom.navItems.forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.view = btn.getAttribute('data-nav');
        render();
        scrollToTop();
      });
    });

    dom.practiceCloseBtn?.addEventListener('click', closePracticeSession);
    dom.practiceFormulaBtn?.addEventListener('click', openFormulaModal);
    dom.formulaModalClose?.addEventListener('click', closeFormulaModal);
    dom.formulaModalBackdrop?.addEventListener('click', closeFormulaModal);

    dom.importInput?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const restored = StorageService.parseBackup(String(reader.result || ''));
          state = restored;
          StorageService.save(state);
          showToast('Respaldo de CivilCUCEI restaurado con éxito.', 'success');
          render();
        } catch (err) {
          showToast(err.message || 'No se pudo importar el respaldo JSON.', 'error');
        }
      };
      reader.readAsText(file);
    });

    // Atajos de teclado dentro de la sesión de práctica
    document.addEventListener('keydown', (e) => {
      if (!ui.session) return;
      if (e.key === 'Escape') {
        if (!dom.formulaModal.classList.contains('hidden')) {
          closeFormulaModal();
        } else {
          closePracticeSession();
        }
        return;
      }

      if (!dom.formulaModal.classList.contains('hidden')) return;
      if (ui.session.finished || ui.session.outOfHearts) return;

      const item = ui.session.items[ui.session.index];
      const activeTag = document.activeElement?.tagName;

      if (e.key === 'Enter') {
        if (ui.session.checked) {
          e.preventDefault();
          advancePractice();
        } else if (canCheckCurrent()) {
          e.preventDefault();
          checkCurrentAnswer();
        }
        return;
      }

      if (!ui.session.checked && activeTag !== 'INPUT' && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (item.kind === 'quiz' && idx < (item.question.opciones || []).length) {
          ui.session.selectedOption = idx;
          renderPracticeStep();
        } else if (
          item.kind === 'exercise' &&
          item.ejercicio.tipo === 'criterio' &&
          idx < (item.ejercicio.opciones || []).length
        ) {
          ui.session.selectedOption = item.ejercicio.opciones[idx].id;
          renderPracticeStep();
        }
      }
    });
  };

  const registerServiceWorker = () => {
    if (!('serviceWorker' in navigator)) return;

    // Si un nuevo Service Worker toma el control tras actualizar, recargar una sola vez
    // para evitar mezclar HTML antiguo con app.js nuevo en dispositivos móviles.
    let reloadedForSw = false;
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!hadController || reloadedForSw) return;
      reloadedForSw = true;
      window.location.reload();
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          reg.update().catch(() => {});
          reg.addEventListener('updatefound', () => {
            const nextWorker = reg.installing;
            if (!nextWorker) return;
            nextWorker.addEventListener('statechange', () => {
              if (nextWorker.state === 'installed' && navigator.serviceWorker.controller) {
                nextWorker.postMessage({ type: 'SKIP_WAITING' });
              }
            });
          });
        })
        .catch((err) => console.warn('SW no registrado:', err));
    });
  };

  const init = () => {
    // Defensa contra caché HTML vieja de v3 en móvil: si falta #view-root, recargar una vez
    if (!dom.viewRoot) {
      if (!sessionStorage.getItem('civilcucei_shell_reload')) {
        sessionStorage.setItem('civilcucei_shell_reload', '1');
        window.location.reload();
      }
      return;
    }
    sessionStorage.removeItem('civilcucei_shell_reload');
    if (window.CivilCUCEICloud && typeof window.CivilCUCEICloud.getStatus === 'function') {
      ui.cloud = { ...ui.cloud, ...window.CivilCUCEICloud.getStatus() };
    }
    bindGlobalEvents();
    render();
    registerServiceWorker();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
