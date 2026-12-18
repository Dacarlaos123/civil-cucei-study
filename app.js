/* CivilCUCEI Study v3.0 — Motor gamificado tipo Duolingo + Modo Libro (sin dependencias ni bundlers) */
(() => {
  'use strict';

  const STORAGE_KEY = 'civilcucei_study_state_v1';
  const SCHEMA_VERSION = 3;
  const QUIZ_PASS_SCORE = 70;
  const MAX_HEARTS = 5;
  const WEIGHTS = { EJERCICIOS: 50, TEORIA: 30, QUIZ: 20 };

  // Paleta oficial v3.0 por curso (sin modificar data/*.js)
  const COURSE_THEMES = {
    solidos: {
      color: '#58CC02',
      shadow: '#46A302',
      soft: '#D7FFB8',
      text: '#3A8600',
      btnClass: 'btn-duo-green',
      tagClass: 'tag-green'
    },
    hidraulica: {
      color: '#1CB0F6',
      shadow: '#148CC7',
      soft: '#DDF4FF',
      text: '#0369A1',
      btnClass: 'btn-duo-blue',
      tagClass: 'tag-blue'
    },
    suelos: {
      color: '#C97A00',
      shadow: '#9A5B00',
      soft: '#FEF3C7',
      text: '#92400E',
      btnClass: 'btn-duo-amber',
      tagClass: 'tag-amber'
    },
    construcciones: {
      color: '#FF9600',
      shadow: '#CC7700',
      soft: '#FFF0D6',
      text: '#C2410C',
      btnClass: 'btn-duo-orange',
      tagClass: 'tag-orange'
    }
  };

  const getCourseTheme = (cursoId) => COURSE_THEMES[cursoId] || COURSE_THEMES.solidos;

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

  /* =========================================================================
   * 1. PERSISTENCIA LOCALSTORAGE (compatible con v1/v2 + campos gamificados v3)
   * ========================================================================= */
  const createEmptyState = () => ({
    schemaVersion: SCHEMA_VERSION,
    updatedAt: new Date().toISOString(),
    teoriaComprendida: {},
    ejerciciosResueltos: {},
    quizzes: {},
    errores: {},
    checkpoint: null,
    // Nuevos campos v3.0
    racha: { actual: 0, mejor: 0, ultimaFecha: null },
    xp: { total: 0, hoy: 0, fechaHoy: getTodayStr() },
    metaDiaria: 50,
    vidasActivas: false,
    modoVista: 'ruta' // 'ruta' | 'libro'
  });

  const StorageService = (() => {
    let cloudAdapter = null;

    const sanitizeState = (raw) => {
      const base = createEmptyState();
      if (!raw || typeof raw !== 'object') return base;
      const today = getTodayStr();
      const rawRacha = raw.racha && typeof raw.racha === 'object' ? raw.racha : {};
      const rawXp = raw.xp && typeof raw.xp === 'object' ? raw.xp : {};
      const sameDay = rawXp.fechaHoy === today;

      const meta = [20, 50, 100].includes(Number(raw.metaDiaria)) ? Number(raw.metaDiaria) : 50;

      return {
        schemaVersion: SCHEMA_VERSION,
        updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : base.updatedAt,
        teoriaComprendida: raw.teoriaComprendida && typeof raw.teoriaComprendida === 'object' ? { ...raw.teoriaComprendida } : {},
        ejerciciosResueltos: raw.ejerciciosResueltos && typeof raw.ejerciciosResueltos === 'object' ? { ...raw.ejerciciosResueltos } : {},
        quizzes: raw.quizzes && typeof raw.quizzes === 'object' ? { ...raw.quizzes } : {},
        errores: raw.errores && typeof raw.errores === 'object' ? { ...raw.errores } : {},
        checkpoint: raw.checkpoint && typeof raw.checkpoint === 'object' ? { ...raw.checkpoint } : null,
        racha: {
          actual: Math.max(0, Number(rawRacha.actual) || 0),
          mejor: Math.max(0, Number(rawRacha.mejor) || 0),
          ultimaFecha: typeof rawRacha.ultimaFecha === 'string' ? rawRacha.ultimaFecha : null
        },
        xp: {
          total: Math.max(0, Number(rawXp.total) || 0),
          hoy: sameDay ? Math.max(0, Number(rawXp.hoy) || 0) : 0,
          fechaHoy: today
        },
        metaDiaria: meta,
        vidasActivas: Boolean(raw.vidasActivas),
        modoVista: raw.modoVista === 'libro' ? 'libro' : 'ruta'
      };
    };

    const load = () => {
      try {
        const serialized = localStorage.getItem(STORAGE_KEY);
        if (!serialized) return createEmptyState();
        return sanitizeState(JSON.parse(serialized));
      } catch (err) {
        console.warn('Error leyendo localStorage:', err);
        return createEmptyState();
      }
    };

    const save = (state) => {
      state.updatedAt = new Date().toISOString();
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.error('Error guardando en localStorage:', err);
      }
      if (cloudAdapter && typeof cloudAdapter.save === 'function') {
        Promise.resolve(cloudAdapter.save(state)).catch((e) =>
          console.warn('Error sincronizando con cloudAdapter:', e)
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

  window.CivilCUCEIStorage = StorageService;

  /* =========================================================================
   * 2. CATÁLOGO Y BÚSQUEDA (consume window.CURSOS sin modificar data/*.js)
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
        const idx = tema.ejercicios.findIndex((e) => e.id === ejercicioId);
        if (idx !== -1) {
          return { curso, tema, ejercicio: tema.ejercicios[idx], ejercicioIdx: idx };
        }
      }
    }
    return null;
  };

  const normalizeText = (str) =>
    String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const searchChapters = (query, filterCursoId = null) => {
    const q = normalizeText(query).trim();
    const cursos = filterCursoId ? [findCurso(filterCursoId)].filter(Boolean) : getCursos();
    const results = [];
    for (const curso of cursos) {
      for (const tema of curso.temas) {
        if (!q) {
          results.push({ curso, tema });
          continue;
        }
        const hay = normalizeText(
          `${curso.nombre} ${curso.codigo} capitulo ${tema.numero} tema ${tema.numero} ${tema.titulo} ${tema.resumen} ${(tema.teoria?.formulas || []).map((f) => f.nombre).join(' ')}`
        );
        if (hay.includes(q)) results.push({ curso, tema });
      }
    }
    return results;
  };

  /* =========================================================================
   * 3. PROGRESO PONDERADO REAL (50% Ejercicios / 30% Teoría / 20% Quiz)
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
      let totalTemas = 0;
      let totalEj = 0;
      let resueltosEj = 0;
      let teoriaOkCount = 0;
      let quizOkCount = 0;

      for (const curso of getCursos()) {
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
   * 4. MOTOR DE GAMIFICACIÓN (Racha diaria, XP, Meta diaria, Corazones)
   * ========================================================================= */
  const Gamification = {
    refreshDaily(state) {
      const today = getTodayStr();
      if (state.xp.fechaHoy !== today) {
        state.xp.hoy = 0;
        state.xp.fechaHoy = today;
      }
      // Verificar si la racha expiró (más de 1 día sin actividad)
      if (state.racha.ultimaFecha && state.racha.ultimaFecha !== today && state.racha.ultimaFecha !== getYesterdayStr()) {
        state.racha.actual = 0;
      }
    },

    awardXP(state, amount) {
      if (!amount || amount <= 0) return { crossedGoal: false };
      this.refreshDaily(state);
      const prevHoy = state.xp.hoy;
      state.xp.total += amount;
      state.xp.hoy += amount;

      const today = getTodayStr();
      const yesterday = getYesterdayStr();
      if (state.racha.ultimaFecha !== today) {
        if (state.racha.ultimaFecha === yesterday) {
          state.racha.actual = (state.racha.actual || 0) + 1;
        } else {
          state.racha.actual = 1;
        }
        state.racha.ultimaFecha = today;
        if (state.racha.actual > state.racha.mejor) {
          state.racha.mejor = state.racha.actual;
        }
      }

      const crossedGoal = prevHoy < state.metaDiaria && state.xp.hoy >= state.metaDiaria;
      return { crossedGoal };
    }
  };

  /* =========================================================================
   * 5. ESTADO EN MEMORIA Y REFERENCIAS DOM
   * ========================================================================= */
  let appState = StorageService.load();
  Gamification.refreshDaily(appState);

  const ui = {
    view: 'home',              // 'home' | 'cursos' | 'curso' | 'tema' | 'practica' | 'errores' | 'progreso'
    cursoId: null,
    temaId: null,
    subtab: 'teoria',          // 'teoria' | 'ejemplo' | 'ejercicios' | 'quiz'
    focusMode: false,
    globalSearch: '',
    courseSearch: '',
    errorFilter: 'pendientes',
    activeErrorPracticeId: null,
    hintLevels: {},
    draftAnswers: {},
    lastFeedback: {},
    quizSelections: {},
    quizResult: {},
    // Estado de Sesión de Práctica Rápida (1 ejercicio a la vez)
    practice: null
  };

  const mainEl = document.getElementById('app-main');
  const toastContainer = document.getElementById('toast-container');
  const errorBadgeEl = document.getElementById('nav-error-badge');
  const readingBarEl = document.getElementById('reading-bar');
  const readingBarTitleEl = document.getElementById('reading-bar-title');
  const readingBarPctEl = document.getElementById('reading-bar-pct');
  const readingBarFillEl = document.getElementById('reading-bar-fill');
  const focusBtnEl = document.getElementById('btn-focus-mode');
  const focusLabelEl = document.getElementById('btn-focus-label');
  const exitFocusFabEl = document.getElementById('btn-exit-focus-fab');
  const hudStreakValEl = document.getElementById('hud-streak-val');
  const hudXpValEl = document.getElementById('hud-xp-val');
  const hudHeartsEl = document.getElementById('hud-hearts');
  const hudHeartsValEl = document.getElementById('hud-hearts-val');
  const navCursosLabelEl = document.getElementById('nav-cursos-label');
  const formulaModalEl = document.getElementById('formula-modal');
  const formulaModalTitleEl = document.getElementById('formula-modal-title');
  const formulaModalBodyEl = document.getElementById('formula-modal-body');

  /* =========================================================================
   * 6. UTILIDADES (escapeHtml, visuales, evaluación numérica, formulario modal)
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
    }, 2800);
  };

  const getCourseIconSvg = (key) => {
    const icons = {
      beam: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16M4 19h16M12 5v14M7 5v3M17 5v3M7 16v3M17 16v3"/></svg>`,
      water: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7 6.3 9.2a7 7 0 1 0 11.4 0L12 2.7z"/><path d="M9 15a3 3 0 0 0 3 2"/></svg>`,
      layers: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 2 8 12 13 22 8 12 3"/><polyline points="2 13 12 18 22 13"/><polyline points="2 17.5 12 22.5 22 17.5"/></svg>`,
      building: `<svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/></svg>`
    };
    return icons[key] || icons.beam;
  };

  const chevronSvg = `<svg class="accordion-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;

  const renderVisualAid = ({ svg, imagen, caption, alt = 'Diagrama técnico de ingeniería civil' }) => {
    if (!svg && !imagen) return '';
    let mediaHtml = '';
    if (imagen) {
      const cleanSrc = imagen.startsWith('./') || imagen.startsWith('http') ? imagen : `./${imagen}`;
      mediaHtml = `
        <img
          src="${escapeHtml(cleanSrc)}"
          alt="${escapeHtml(alt)}"
          loading="lazy"
          onerror="this.style.display='none'; if (this.nextElementSibling) this.nextElementSibling.style.display='block';"
        />
        ${svg ? `<div style="display:none">${svg}</div>` : ''}
      `;
    } else if (svg) {
      mediaHtml = svg;
    }

    return `
      <figure class="diagram-frame">
        ${mediaHtml}
        ${caption ? `<figcaption class="diagram-caption">${escapeHtml(caption)}</figcaption>` : ''}
      </figure>
    `;
  };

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
          ? '¡Excelente criterio técnico!'
          : `Elegiste (${selected.toUpperCase()}), la opción correcta era (${String(ejercicio.respuestaCorrecta).toUpperCase()}).`
      };
    }

    const val = parseNumericInput(rawAnswer);
    if (Number.isNaN(val)) {
      return { valid: false, message: 'Escribe un número válido (acepta punto o coma decimal).' };
    }
    const expected = Number(ejercicio.respuestaCorrecta);
    const pctTol = Number(ejercicio.toleranciaPorcentaje ?? 2);
    const absTol = Number(ejercicio.toleranciaAbsoluta ?? 0.05);
    const allowedDiff = Math.max(Math.abs(expected) * (pctTol / 100), absTol);
    const ok = Math.abs(val - expected) <= allowedDiff + 1e-9;

    return {
      valid: true,
      ok,
      submittedVal: `${val} ${ejercicio.unidad || ''}`.trim(),
      message: ok
        ? `Tu valor (${val} ${ejercicio.unidad}) está dentro de la tolerancia (esperado: ${expected} ${ejercicio.unidad}).`
        : `Ingresaste ${val} ${ejercicio.unidad}. Esperado: ${expected} ${ejercicio.unidad} (±${pctTol}%).`
    };
  };

  // Modal discreto de Formulario Rápido (fórmulas del capítulo + conversiones SI/Inglés)
  const openFormulaModal = (cursoId, temaId) => {
    const curso = findCurso(cursoId);
    const tema = findTema(cursoId, temaId);
    if (!formulaModalEl || !formulaModalBodyEl) return;

    const theme = getCourseTheme(cursoId);
    if (formulaModalTitleEl) {
      formulaModalTitleEl.textContent = tema
        ? `Cap. ${tema.numero}: ${tema.titulo}`
        : 'Conversiones rápidas de Ingeniería Civil';
    }

    const formulasHtml =
      tema && tema.teoria?.formulas?.length
        ? tema.teoria.formulas
            .map(
              (f) => `
              <div class="formula-box space-y-1" style="--course-color:${theme.color}">
                <div class="text-xs font-extrabold text-slate-700">${escapeHtml(f.nombre)}</div>
                <div class="formula-expr">${escapeHtml(f.expresion)}</div>
                <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(f.variables)}</p>
                ${
                  f.equivalenciaIngles
                    ? `<p class="text-[11px] font-semibold text-amber-700 pt-1 border-t border-slate-100">${escapeHtml(f.equivalenciaIngles)}</p>`
                    : ''
                }
              </div>
            `
            )
            .join('')
        : '';

    const quickConv = `
      <div class="card-duo p-3.5 space-y-2">
        <div class="text-xs font-extrabold uppercase tracking-wider text-slate-500">Conversiones rápidas CUCEI</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs font-mono text-slate-700">
          <div>• 1 MPa = 1 N/mm² = 145.04 psi</div>
          <div>• 1 GPa = 1,000 MPa = 10³ N/mm²</div>
          <div>• 1 kN = 1,000 N · 1 t ≈ 9.81 kN</div>
          <div>• 1 kg/cm² = 10 t/m² ≈ 98.1 kPa</div>
          <div>• g = 9.81 m/s² · γ_w = 9.81 kN/m³</div>
          <div>• 1 m³ = 1,000 L · 1 rad = 57.296°</div>
        </div>
      </div>
    `;

    formulaModalBodyEl.innerHTML = `${formulasHtml}${quickConv}`;
    formulaModalEl.classList.remove('hidden');
  };

  const closeFormulaModal = () => {
    formulaModalEl?.classList.add('hidden');
  };

  /* =========================================================================
   * 7. MODO ENFOQUE, HUD Y BARRA SUPERIOR
   * ========================================================================= */
  const setFocusMode = (enabled) => {
    ui.focusMode = Boolean(enabled);
    document.body.classList.toggle('focus-mode', ui.focusMode);
    if (focusBtnEl) {
      focusBtnEl.setAttribute('aria-pressed', String(ui.focusMode));
      focusBtnEl.classList.toggle('bg-[#DDF4FF]', ui.focusMode);
      focusBtnEl.classList.toggle('border-[#1CB0F6]', ui.focusMode);
    }
    if (focusLabelEl) focusLabelEl.textContent = ui.focusMode ? 'Normal' : 'Enfoque';
    if (exitFocusFabEl) exitFocusFabEl.classList.toggle('hidden', !ui.focusMode);
  };

  const syncHudAndBars = () => {
    Gamification.refreshDaily(appState);

    if (hudStreakValEl) hudStreakValEl.textContent = String(appState.racha.actual);
    if (hudXpValEl) hudXpValEl.textContent = `${appState.xp.hoy}/${appState.metaDiaria}`;

    if (hudHeartsEl) {
      hudHeartsEl.classList.toggle('hidden', !appState.vidasActivas);
      if (hudHeartsValEl) {
        const currentHearts = ui.practice ? ui.practice.hearts : MAX_HEARTS;
        hudHeartsValEl.textContent = String(currentHearts);
      }
    }

    if (navCursosLabelEl) {
      navCursosLabelEl.textContent = appState.modoVista === 'libro' ? 'Libros' : 'Ruta';
    }

    const inPractice = ui.view === 'practica' && Boolean(ui.practice);
    document.body.classList.toggle('practice-active', inPractice);

    const inTema = ui.view === 'tema' && ui.cursoId && ui.temaId;
    if (focusBtnEl) {
      const showFocus = inTema && appState.modoVista === 'libro';
      focusBtnEl.classList.toggle('hidden', !showFocus);
      focusBtnEl.classList.toggle('inline-flex', showFocus);
    }

    if (!inTema) {
      if (ui.focusMode) setFocusMode(false);
      readingBarEl?.classList.add('hidden');
      return;
    }

    const curso = findCurso(ui.cursoId);
    const tema = findTema(ui.cursoId, ui.temaId);
    if (!curso || !tema) {
      readingBarEl?.classList.add('hidden');
      return;
    }

    const tp = ProgressEngine.calcTema(tema, appState);
    const theme = getCourseTheme(curso.id);
    if (readingBarEl) readingBarEl.classList.remove('hidden');
    if (readingBarTitleEl) {
      readingBarTitleEl.textContent = `${curso.nombreCorto} · Cap. ${tema.numero}/${curso.temas.length}: ${tema.titulo}`;
    }
    if (readingBarPctEl) readingBarPctEl.textContent = `${tp.total}%`;
    if (readingBarFillEl) {
      readingBarFillEl.style.width = `${tp.total}%`;
      readingBarFillEl.style.background = theme.color;
    }
  };

  /* =========================================================================
   * 8. ACCIONES DE ESTADO (Progreso, XP, Racha, Errores, Práctica Rápida)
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
      const { crossedGoal } = Gamification.awardXP(appState, 10);
      showToast(
        crossedGoal
          ? '¡Meta diaria alcanzada! +10 XP y teoría comprendida (+30%).'
          : '¡Teoría comprendida! +10 XP (+30% del tema).',
        'success'
      );
    } else {
      delete appState.teoriaComprendida[temaId];
      showToast('Marca de teoría retirada.', 'info');
    }
    StorageService.save(appState);
    render();
  };

  const recordExerciseOutcome = (cursoId, temaId, ejercicio, res) => {
    const prev = appState.ejerciciosResueltos[ejercicio.id];
    const intentos = (prev?.intentos || 0) + 1;
    let earnedXp = 0;
    let crossedGoal = false;

    if (res.ok) {
      const firstSolve = !prev?.correcto;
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
      earnedXp = firstSolve ? 15 : 5;
      crossedGoal = Gamification.awardXP(appState, earnedXp).crossedGoal;
    } else {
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
    }

    StorageService.save(appState);
    return { earnedXp, crossedGoal };
  };

  const submitExerciseAnswer = (cursoId, temaId, ejercicio, rawAnswer) => {
    const res = evaluateExercise(ejercicio, rawAnswer);
    if (!res.valid) {
      showToast(res.message, 'warning');
      return;
    }

    const { earnedXp, crossedGoal } = recordExerciseOutcome(cursoId, temaId, ejercicio, res);

    ui.lastFeedback[ejercicio.id] = {
      ok: res.ok,
      message: res.message,
      submittedVal: res.submittedVal,
      earnedXp,
      justSubmitted: true
    };

    if (res.ok) {
      showToast(
        crossedGoal ? `¡Meta diaria cumplida! +${earnedXp} XP` : `¡Correcto! +${earnedXp} XP`,
        'success'
      );
    } else {
      showToast('Guardado en Bitácora de Errores para Práctica focalizada.', 'error');
    }
    render();
  };

  const submitQuiz = (tema) => {
    const selections = ui.quizSelections[tema.id] || {};
    const total = tema.quiz.length;
    const answered = tema.quiz.filter((q) => typeof selections[q.id] === 'number').length;

    if (answered < total) {
      showToast(`Responde las ${total} preguntas antes de calificar (${answered}/${total}).`, 'warning');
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
    const firstPass = aprobadoAhora && !prev?.aprobado;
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

    if (aprobadoAhora) {
      const xpGain = firstPass ? 20 : 10;
      const { crossedGoal } = Gamification.awardXP(appState, xpGain);
      showToast(
        crossedGoal
          ? `¡Quiz aprobado (${puntaje}%) y meta diaria cumplida! +${xpGain} XP`
          : `¡Mini-quiz aprobado con ${puntaje}%! +${xpGain} XP`,
        'success'
      );
    } else {
      showToast(`Obtuviste ${puntaje}%. Necesitas al menos ${QUIZ_PASS_SCORE}% para aprobar.`, 'warning');
    }

    StorageService.save(appState);
    render();
  };

  /* =========================================================================
   * 9. MOTOR DE SESIÓN DE PRÁCTICA RÁPIDA Y PRÁCTICA FOCALIZADA
   * ========================================================================= */
  const startPracticeSession = ({ mode, title, items, returnView, returnParams = {} }) => {
    if (!items || items.length === 0) {
      showToast('No hay ejercicios disponibles para esta sesión.', 'warning');
      return;
    }
    ui.practice = {
      mode, // 'tema' | 'curso' | 'rapida' | 'focalizada'
      title,
      items, // [{ cursoId, temaId, ejercicioId }]
      index: 0,
      hearts: MAX_HEARTS,
      correctCount: 0,
      xpEarned: 0,
      draft: '',
      hintRevealed: 0,
      feedback: null, // { ok, message, earnedXp, autoHint }
      finished: false,
      returnView,
      returnParams
    };
    ui.view = 'practica';
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const launchTopicPractice = (cursoId, temaId) => {
    const tema = findTema(cursoId, temaId);
    if (!tema) return;
    const items = tema.ejercicios.map((e) => ({ cursoId, temaId, ejercicioId: e.id }));
    startPracticeSession({
      mode: 'tema',
      title: `Práctica rápida · Cap. ${tema.numero}`,
      items,
      returnView: 'tema',
      returnParams: { cursoId, temaId, subtab: 'ejercicios' }
    });
  };

  const launchCoursePractice = (cursoId) => {
    const curso = findCurso(cursoId);
    if (!curso) return;
    const all = [];
    for (const t of curso.temas) {
      for (const e of t.ejercicios) {
        all.push({
          cursoId: curso.id,
          temaId: t.id,
          ejercicioId: e.id,
          solved: Boolean(appState.ejerciciosResueltos[e.id]?.correcto)
        });
      }
    }
    const unsolved = all.filter((x) => !x.solved);
    const pool = (unsolved.length >= 4 ? unsolved : all).slice(0, 5);
    startPracticeSession({
      mode: 'curso',
      title: `Práctica rápida · ${curso.nombreCorto}`,
      items: pool,
      returnView: 'curso',
      returnParams: { cursoId }
    });
  };

  const launchGlobalQuickPractice = () => {
    // Prioriza el curso del checkpoint actual o toma 1 ejercicio pendiente por curso
    if (appState.checkpoint && findCurso(appState.checkpoint.cursoId)) {
      launchCoursePractice(appState.checkpoint.cursoId);
      return;
    }
    const picks = [];
    for (const c of getCursos()) {
      for (const t of c.temas) {
        const pending = t.ejercicios.find((e) => !appState.ejerciciosResueltos[e.id]?.correcto);
        if (pending) {
          picks.push({ cursoId: c.id, temaId: t.id, ejercicioId: pending.id });
          break;
        }
      }
    }
    if (picks.length === 0 && getCursos()[0]?.temas[0]) {
      const c0 = getCursos()[0];
      picks.push({ cursoId: c0.id, temaId: c0.temas[0].id, ejercicioId: c0.temas[0].ejercicios[0].id });
    }
    startPracticeSession({
      mode: 'rapida',
      title: 'Práctica rápida CUCEI',
      items: picks.slice(0, 5),
      returnView: 'home'
    });
  };

  const launchFocusedErrorPractice = (returnView = 'errores') => {
    const pendingErrors = Object.values(appState.errores)
      .filter((e) => !e.resueltoDespues)
      .sort((a, b) => new Date(b.fechaUltimoFallo).getTime() - new Date(a.fechaUltimoFallo).getTime());

    if (pendingErrors.length === 0) {
      showToast('No tienes errores pendientes en la bitácora. ¡Excelente!', 'success');
      return;
    }

    const items = pendingErrors
      .map((err) => {
        const ref = findEjercicioRef(err.ejercicioId);
        return ref ? { cursoId: ref.curso.id, temaId: ref.tema.id, ejercicioId: ref.ejercicio.id } : null;
      })
      .filter(Boolean);

    startPracticeSession({
      mode: 'focalizada',
      title: 'Práctica focalizada · Errores',
      items,
      returnView
    });
  };

  const submitPracticeAnswer = () => {
    const p = ui.practice;
    if (!p || p.finished || p.feedback) return;
    const item = p.items[p.index];
    const ref = findEjercicioRef(item.ejercicioId);
    if (!ref) return;

    let rawAnswer = p.draft;
    if (ref.ejercicio.tipo === 'numerico') {
      const inputEl = document.getElementById('practice-numeric-input');
      if (inputEl) {
        rawAnswer = inputEl.value;
        p.draft = rawAnswer;
      }
    }

    const res = evaluateExercise(ref.ejercicio, rawAnswer);
    if (!res.valid) {
      showToast(res.message, 'warning');
      return;
    }

    const { earnedXp } = recordExerciseOutcome(ref.curso.id, ref.tema.id, ref.ejercicio, res);

    if (res.ok) {
      p.correctCount += 1;
      p.xpEarned += earnedXp;
      p.feedback = { ok: true, message: res.message, earnedXp, autoHint: null };
    } else {
      if (appState.vidasActivas) {
        p.hearts = Math.max(0, p.hearts - 1);
      }
      const nextHintIdx = Math.min(p.hintRevealed, ref.ejercicio.pistas.length - 1);
      const autoHint = ref.ejercicio.pistas[nextHintIdx] || null;
      p.feedback = { ok: false, message: res.message, earnedXp: 0, autoHint };
    }

    render();
  };

  const advancePracticeStep = () => {
    const p = ui.practice;
    if (!p) return;
    if (p.index + 1 >= p.items.length) {
      // Bonus por completar la sesión
      const bonus = p.correctCount > 0 ? 10 : 0;
      if (bonus > 0) {
        Gamification.awardXP(appState, bonus);
        p.xpEarned += bonus;
        StorageService.save(appState);
      }
      p.finished = true;
      p.feedback = null;
      render();
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    p.index += 1;
    p.draft = '';
    p.hintRevealed = 0;
    p.feedback = null;
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const exitPracticeSession = () => {
    const p = ui.practice;
    ui.practice = null;
    if (p && p.returnView) {
      navigate(p.returnView, p.returnParams || {});
    } else {
      navigate('home');
    }
  };

  /* =========================================================================
   * 10. NAVEGACIÓN
   * ========================================================================= */
  const navigate = (view, params = {}) => {
    if (view !== 'practica') ui.practice = null;
    ui.view = view;
    if ('cursoId' in params) {
      if (ui.cursoId !== params.cursoId) ui.courseSearch = '';
      ui.cursoId = params.cursoId;
    }
    if ('temaId' in params) ui.temaId = params.temaId;
    if ('subtab' in params) ui.subtab = params.subtab;

    if (view === 'tema' && ui.cursoId && ui.temaId) {
      saveCheckpoint(ui.cursoId, ui.temaId, ui.subtab || 'teoria', params.ejercicioIdx || 0);
    }

    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const updateBottomNav = () => {
    const activeTab = ui.view === 'curso' || ui.view === 'tema' ? 'cursos' : ui.view;
    document.querySelectorAll('#bottom-nav [data-nav]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-nav') === activeTab;
      btn.classList.toggle('is-active', isCurrent);
      if (isCurrent) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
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
   * 11. COMPONENTES REUTILIZABLES (Tarjetas de capítulo y ejercicios)
   * ========================================================================= */
  const renderChapterCard = (curso, tema, showCourseLabel = false) => {
    const tp = ProgressEngine.calcTema(tema, appState);
    const theme = getCourseTheme(curso.id);
    return `
      <button
        type="button"
        class="card-pressable p-4 text-left w-full space-y-2.5"
        data-action="open-tema"
        data-curso-id="${curso.id}"
        data-tema-id="${tema.id}"
        data-subtab="teoria"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-xs font-extrabold uppercase tracking-wide" style="color:${theme.text}">
              ${showCourseLabel ? `${escapeHtml(curso.nombreCorto)} · ` : ''}Capítulo ${tema.numero}
            </div>
            <h3 class="text-base font-extrabold text-slate-800 mt-0.5">${escapeHtml(tema.titulo)}</h3>
          </div>
          <span class="tag-chip ${tp.total === 100 ? 'tag-green' : theme.tagClass} shrink-0">
            ${tp.total === 100 ? '★ 100%' : `${tp.total}%`}
          </span>
        </div>

        <p class="text-xs text-slate-500 leading-relaxed">${escapeHtml(tema.resumen)}</p>

        <div class="progress-track">
          <div class="progress-fill" style="width:${tp.total}%; background:${theme.color}"></div>
        </div>

        <div class="flex flex-wrap gap-1.5 pt-0.5">
          <span class="tag-chip ${tp.teoriaOk ? 'tag-green' : ''}">${tp.teoriaOk ? '✓ Teoría' : 'Teoría'}</span>
          <span class="tag-chip tag-blue">Ejemplo</span>
          <span class="tag-chip ${tp.resueltosEj === tp.totalEj ? 'tag-green' : ''}">Ejerc. ${tp.resueltosEj}/${tp.totalEj}</span>
          <span class="tag-chip ${tp.quizOk ? 'tag-green' : ''}">
            ${tp.quizOk ? `✓ Quiz ${tp.mejorPuntajeQuiz}%` : tp.mejorPuntajeQuiz !== null ? `Quiz ${tp.mejorPuntajeQuiz}%` : 'Quiz'}
          </span>
        </div>
      </button>
    `;
  };

  const renderExerciseCard = (cursoId, temaId, ej, index, contextPrefix = 'topic', fallbackSvg = null) => {
    const theme = getCourseTheme(cursoId);
    const solvedRec = appState.ejerciciosResueltos[ej.id];
    const isSolved = Boolean(solvedRec?.correcto);
    const hasPendingError = Boolean(appState.errores[ej.id] && !appState.errores[ej.id].resueltoDespues);
    const revealedHints = ui.hintLevels[ej.id] || 0;
    const draft = ui.draftAnswers[ej.id] ?? '';
    const feedback = ui.lastFeedback[ej.id];
    const shouldOpenSolution = Boolean(feedback?.justSubmitted || isSolved);

    const statusBadge = isSolved
      ? `<span class="tag-chip tag-green">✓ Resuelto</span>`
      : hasPendingError
      ? `<span class="tag-chip tag-rose">En repaso</span>`
      : `<span class="tag-chip">Pendiente</span>`;

    const visualHtml = renderVisualAid({
      svg: ej.svg || fallbackSvg,
      imagen: ej.imagen,
      caption: ej.pieDiagrama || (ej.svg || ej.imagen ? `Diagrama técnico · ${ej.titulo}` : ''),
      alt: `Diagrama de ${ej.titulo}`
    });

    const hintsHtml = ej.pistas
      .map((p, idx) => {
        if (idx >= revealedHints) return '';
        return `
          <div class="rounded-xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-3 mt-2">
            <div class="text-xs font-extrabold text-amber-800 uppercase tracking-wide mb-1">Pista ${p.nivel} · ${escapeHtml(p.titulo)}</div>
            <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(p.texto)}</p>
          </div>
        `;
      })
      .join('');

    const inputBlock =
      ej.tipo === 'numerico'
        ? `
          <div class="mt-4">
            <label for="input-${contextPrefix}-${ej.id}" class="block text-xs font-extrabold uppercase tracking-wide text-slate-500 mb-2">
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
                  placeholder="Ingresa resultado..."
                  class="eng-input pr-16"
                />
                <span class="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-400 pointer-events-none">
                  ${escapeHtml(ej.unidad)}
                </span>
              </div>
              <button
                type="button"
                class="btn-duo ${theme.btnClass} shrink-0 px-5"
                data-action="submit-exercise"
                data-curso-id="${cursoId}"
                data-tema-id="${temaId}"
                data-ej-id="${ej.id}"
              >
                Comprobar
              </button>
            </div>
            <p class="text-[11px] text-slate-500 mt-1.5">
              Tolerancia automática: ±${ej.toleranciaPorcentaje ?? 2}% (o ±${ej.toleranciaAbsoluta ?? 0.05} ${escapeHtml(ej.unidad)}).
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
                    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#F7F7F7] border-2 border-[#E5E5E5] text-xs font-extrabold uppercase shrink-0">
                      ${escapeHtml(op.id)}
                    </span>
                    <span>${escapeHtml(op.texto)}</span>
                  </button>
                `;
              })
              .join('')}
            <button
              type="button"
              class="btn-duo ${theme.btnClass} w-full mt-2"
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
        <div class="mt-3 rounded-2xl p-3.5 text-sm leading-relaxed border-2 ${
          feedback.ok
            ? 'bg-[#D7FFB8] border-[#58CC02] text-[#14532D]'
            : 'bg-[#FFDFE0] border-[#FF4B4B] text-[#7F1D1D]'
        }">
          <div class="font-extrabold mb-0.5">
            ${feedback.ok ? `¡Correcto! +${feedback.earnedXp || 5} XP` : 'Respuesta incorrecta (guardado en Repaso)'}
          </div>
          <div>${escapeHtml(feedback.message)}</div>
        </div>
      `
      : '';

    return `
      <article class="card-duo p-4 sm:p-5 space-y-3.5" data-exercise-card="${ej.id}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <span class="tag-chip ${theme.tagClass}">Ejercicio ${index + 1}</span>
            <span class="tag-chip">${escapeHtml(ej.dificultad)}</span>
            <button
              type="button"
              class="btn-formula-chip min-h-[28px] py-0.5 px-2 text-[11px]"
              data-action="open-formula-modal"
              data-curso-id="${cursoId}"
              data-tema-id="${temaId}"
              title="Ver fórmulas del capítulo"
            >
              ƒ(x) Fórmulas
            </button>
          </div>
          ${statusBadge}
        </div>

        ${visualHtml}

        <div>
          <h3 class="text-base font-extrabold text-slate-800">${escapeHtml(ej.titulo)}</h3>
          <p class="text-sm text-slate-600 leading-relaxed mt-1.5">${escapeHtml(ej.enunciado)}</p>
          <p class="text-sm font-bold text-slate-900 mt-2.5">${escapeHtml(ej.pregunta)}</p>
        </div>

        <details class="accordion-box" open>
          <summary>
            <span>Datos del problema (${ej.datos.length})</span>
            ${chevronSvg}
          </summary>
          <div class="accordion-body pt-2.5">
            <ul class="space-y-1.5 text-sm text-slate-700 font-mono">
              ${ej.datos
                .map((d) => `<li class="flex items-start gap-2"><span style="color:${theme.color}">•</span><span>${escapeHtml(d)}</span></li>`)
                .join('')}
            </ul>
          </div>
        </details>

        <details class="accordion-box" ${revealedHints > 0 ? 'open' : ''}>
          <summary>
            <span>Pistas escalonadas (${revealedHints}/${ej.pistas.length})</span>
            ${chevronSvg}
          </summary>
          <div class="accordion-body pt-3">
            ${
              revealedHints === 0
                ? `<p class="text-xs text-slate-500 mb-2.5">Desbloquea una pista a la vez antes de ver la solución.</p>`
                : hintsHtml
            }
            <div class="mt-3">
              ${
                revealedHints < ej.pistas.length
                  ? `
                    <button
                      type="button"
                      class="btn-duo btn-duo-white w-full text-xs"
                      data-action="reveal-hint"
                      data-ej-id="${ej.id}"
                      data-max-hints="${ej.pistas.length}"
                    >
                      Mostrar pista ${revealedHints + 1} de ${ej.pistas.length}
                    </button>
                  `
                  : `<span class="text-xs text-amber-700 font-bold">Todas las pistas están abiertas.</span>`
              }
            </div>
          </div>
        </details>

        ${inputBlock}
        ${feedbackBanner}

        <details class="accordion-box" ${shouldOpenSolution ? 'open' : ''}>
          <summary>
            <span>Solución paso a paso</span>
            ${chevronSvg}
          </summary>
          <div class="accordion-body pt-3">
            <ol class="space-y-2 text-sm text-slate-700 leading-relaxed">
              ${ej.solucion
                .map(
                  (paso, idx) => `
                  <li class="flex items-start gap-2.5">
                    <span class="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-extrabold shrink-0 mt-0.5" style="background:${theme.soft}; color:${theme.text}">${idx + 1}</span>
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
   * 12. VISTAS PRINCIPALES (Inicio, Ruta/Cursos, Curso, Capítulo, Práctica, Repaso, Ajustes)
   * ========================================================================= */

  // --- VISTA: INICIO ---
  const renderHomeView = () => {
    const globalProg = ProgressEngine.calcGlobal(appState);
    const pendingErrors = ProgressEngine.getPendingErrorCount(appState);
    const cursos = getCursos();
    const xpPct = Math.min(100, Math.round((appState.xp.hoy / appState.metaDiaria) * 100));
    const goalMet = appState.xp.hoy >= appState.metaDiaria;

    const cp = appState.checkpoint;
    const cpCurso = cp ? findCurso(cp.cursoId) : null;
    const cpTema = cp && cpCurso ? findTema(cp.cursoId, cp.temaId) : null;
    const subtabLabel = { teoria: 'Teoría', ejemplo: 'Ejemplo resuelto', ejercicios: 'Ejercicios', quiz: 'Mini-quiz' };

    const continueCard =
      cpCurso && cpTema
        ? (() => {
            const theme = getCourseTheme(cpCurso.id);
            return `
              <section class="card-white p-4 sm:p-5 space-y-3" style="border-color:${theme.color}">
                <div class="flex items-center justify-between gap-2">
                  <span class="tag-chip ${theme.tagClass}">Última sesión · ${escapeHtml(formatRelativeDate(cp.fecha))}</span>
                  <span class="text-xs font-mono font-bold text-slate-400">${escapeHtml(cpCurso.codigo)}</span>
                </div>
                <div>
                  <div class="text-xs font-extrabold uppercase tracking-wide" style="color:${theme.text}">${escapeHtml(cpCurso.nombre)}</div>
                  <h2 class="text-base font-black text-slate-800 mt-0.5">Cap. ${cpTema.numero}: ${escapeHtml(cpTema.titulo)}</h2>
                  <p class="text-xs text-slate-500 mt-0.5">Pestaña abierta: ${escapeHtml(subtabLabel[cp.subtab] || 'Teoría')}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button id="btn-continue-checkpoint" type="button" class="btn-duo ${theme.btnClass} w-full" data-action="resume-checkpoint">
                    Continuar donde me quedé →
                  </button>
                  <button id="btn-quick-practice-home" type="button" class="btn-duo btn-duo-white w-full" data-action="start-quick-practice">
                    ⚡ Práctica rápida
                  </button>
                </div>
              </section>
            `;
          })()
        : `
          <section class="card-white p-4 sm:p-5 space-y-3">
            <span class="tag-chip tag-green">¡Empieza tu racha hoy!</span>
            <div>
              <h2 class="text-lg font-black text-slate-800">Tu ruta de Ingeniería Civil CUCEI</h2>
              <p class="text-sm text-slate-600 mt-1">
                4 materias oficiales · ${globalProg.totalTemas} capítulos con diagramas, ejemplos resueltos y sesiones rápidas.
              </p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button id="btn-start-first" type="button" class="btn-duo btn-duo-green w-full" data-action="open-curso" data-curso-id="${cursos[0]?.id || 'solidos'}">
                Abrir primera ruta →
              </button>
              <button id="btn-quick-practice-home" type="button" class="btn-duo btn-duo-blue w-full" data-action="start-quick-practice">
                ⚡ Práctica rápida
              </button>
            </div>
          </section>
        `;

    return `
      <div class="view-enter space-y-5">
        <!-- Tarjeta de Meta Diaria, Racha y Avance Global -->
        <section class="card-duo p-4 sm:p-5 space-y-4">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h1 class="text-xl sm:text-2xl font-black tracking-tight text-slate-800">
                ¡A darle, futuro Ingeniero Civil!
              </h1>
              <p class="text-xs sm:text-sm text-slate-500 mt-0.5">
                ${goalMet ? '🎉 ¡Meta diaria cumplida! Sigue sumando XP.' : `Te faltan ${appState.metaDiaria - appState.xp.hoy} XP para tu meta de hoy.`}
              </p>
            </div>
            <div class="text-right shrink-0">
              <div class="text-2xl font-black font-mono text-[#58CC02] leading-none">${globalProg.total}%</div>
              <div class="text-[11px] font-bold text-slate-400 mt-1">Avance global</div>
            </div>
          </div>

          <!-- Meta diaria XP -->
          <div class="card-white p-3.5 space-y-2">
            <div class="flex items-center justify-between text-xs font-extrabold">
              <span class="text-slate-700">⚡ Meta diaria: ${appState.xp.hoy} / ${appState.metaDiaria} XP</span>
              <span class="text-[#EA580C]">🔥 Racha: ${appState.racha.actual} ${appState.racha.actual === 1 ? 'día' : 'días'}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${goalMet ? '' : 'progress-fill-blue'}" style="width:${xpPct}%"></div>
            </div>
          </div>

          <div class="grid grid-cols-3 gap-2 text-center">
            <div class="card-white p-2.5">
              <div class="text-sm font-black font-mono text-slate-800">${globalProg.resueltosEj}/${globalProg.totalEj}</div>
              <div class="text-[11px] font-bold text-slate-400">Ejerc. (50%)</div>
            </div>
            <div class="card-white p-2.5">
              <div class="text-sm font-black font-mono text-slate-800">${globalProg.teoriaOkCount}/${globalProg.totalTemas}</div>
              <div class="text-[11px] font-bold text-slate-400">Teoría (30%)</div>
            </div>
            <div class="card-white p-2.5">
              <div class="text-sm font-black font-mono text-slate-800">${globalProg.quizOkCount}/${globalProg.totalTemas}</div>
              <div class="text-[11px] font-bold text-slate-400">Quizzes (20%)</div>
            </div>
          </div>
        </section>

        ${continueCard}

        ${
          pendingErrors > 0
            ? `
            <section class="rounded-2xl bg-[#FFDFE0] border-2 border-[#FFB8B8] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div class="text-sm font-black text-[#B91C1C]">🎯 ${pendingErrors} ${pendingErrors === 1 ? 'ejercicio fallado pendiente' : 'ejercicios fallados pendientes'}</div>
                <p class="text-xs text-[#7F1D1D] mt-0.5">Entrena solo tus errores con una sesión de Práctica focalizada.</p>
              </div>
              <button
                id="btn-focused-home"
                type="button"
                class="btn-duo btn-duo-red shrink-0 px-4 text-xs"
                data-action="start-focused-practice"
                data-return-view="home"
              >
                Práctica focalizada 🎯
              </button>
            </section>
          `
            : ''
        }

        <!-- Los 4 Cursos con su color oficial -->
        <section class="space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-black uppercase tracking-wider text-slate-500">Tus 4 materias CUCEI</h2>
            <button type="button" class="text-xs font-extrabold text-[#1CB0F6] hover:underline" data-action="go-nav" data-nav="cursos">
              Buscar capítulos
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${cursos
              .map((curso) => {
                const prog = ProgressEngine.calcCurso(curso, appState);
                const theme = getCourseTheme(curso.id);
                return `
                  <button
                    type="button"
                    class="card-pressable p-4 text-left space-y-3 w-full"
                    data-action="open-curso"
                    data-curso-id="${curso.id}"
                  >
                    <div class="flex items-center justify-between gap-2">
                      <span class="inline-flex items-center justify-center w-10 h-10 rounded-xl font-bold" style="background:${theme.soft}; color:${theme.text}">
                        ${getCourseIconSvg(curso.icono)}
                      </span>
                      <span class="tag-chip ${theme.tagClass}">${prog.total}%</span>
                    </div>
                    <div>
                      <div class="text-[11px] font-mono font-bold text-slate-400">${escapeHtml(curso.codigo)} · ${curso.temas.length} capítulos</div>
                      <div class="text-base font-black text-slate-800 mt-0.5">${escapeHtml(curso.nombre)}</div>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${prog.total}%; background:${theme.color}"></div>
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

  // --- VISTA: TODOS LOS CURSOS + BUSCADOR ---
  const renderCursosListBody = () => {
    const query = ui.globalSearch.trim();
    if (query) {
      const matches = searchChapters(query);
      if (matches.length === 0) {
        return `
          <div class="card-duo p-6 text-center space-y-2">
            <div class="text-sm font-extrabold text-slate-700">Sin capítulos para "${escapeHtml(query)}"</div>
            <p class="text-xs text-slate-500">Prueba con Mohr, Manning, Boussinesq, Darcy, pandeo o cimbra.</p>
          </div>
        `;
      }
      return `
        <div class="space-y-3">
          <div class="text-xs font-extrabold text-slate-500">${matches.length} ${matches.length === 1 ? 'capítulo encontrado' : 'capítulos encontrados'}</div>
          ${matches.map(({ curso, tema }) => renderChapterCard(curso, tema, true)).join('')}
        </div>
      `;
    }

    return `
      <div class="space-y-3.5">
        ${getCursos()
          .map((curso) => {
            const p = ProgressEngine.calcCurso(curso, appState);
            const theme = getCourseTheme(curso.id);
            return `
              <article class="card-duo p-4 sm:p-5 space-y-3.5">
                <div class="flex items-start justify-between gap-3">
                  <div class="flex items-start gap-3">
                    <span class="inline-flex items-center justify-center w-12 h-12 rounded-2xl shrink-0" style="background:${theme.soft}; color:${theme.text}">
                      ${getCourseIconSvg(curso.icono)}
                    </span>
                    <div>
                      <div class="text-xs font-mono font-bold text-slate-400">${escapeHtml(curso.codigo)} · ${escapeHtml(curso.semestre)}</div>
                      <h2 class="text-lg font-black text-slate-800">${escapeHtml(curso.nombre)}</h2>
                    </div>
                  </div>
                  <span class="tag-chip ${theme.tagClass} text-xs">${p.total}%</span>
                </div>

                <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(curso.descripcion)}</p>

                <div class="progress-track">
                  <div class="progress-fill" style="width:${p.total}%; background:${theme.color}"></div>
                </div>

                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="tag-chip">${p.totalTemas} capítulos</span>
                  <span class="tag-chip">${p.resueltosEj}/${p.totalEj} ejerc.</span>
                  <span class="tag-chip">${p.teoriaOkCount}/${p.totalTemas} teorías</span>
                  <span class="tag-chip">${p.quizOkCount}/${p.totalTemas} quizzes</span>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    class="btn-duo ${theme.btnClass} w-full"
                    data-action="open-curso"
                    data-curso-id="${curso.id}"
                  >
                    ${appState.modoVista === 'libro' ? 'Abrir libro' : 'Abrir ruta'} (${curso.temas.length})
                  </button>
                  <button
                    type="button"
                    class="btn-duo btn-duo-white w-full"
                    data-action="start-course-practice"
                    data-curso-id="${curso.id}"
                  >
                    ⚡ Práctica rápida
                  </button>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  };

  const renderCursosView = () => `
    <div class="view-enter space-y-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h1 class="text-xl font-black tracking-tight text-slate-800">
            ${appState.modoVista === 'libro' ? 'Biblioteca CUCEI (Modo Libro)' : 'Rutas de Aprendizaje CUCEI'}
          </h1>
          <p class="text-sm text-slate-500 mt-0.5">
            Elige una materia o busca cualquiera de los 44 capítulos.
          </p>
        </div>
        <button
          type="button"
          class="btn-formula-chip shrink-0"
          data-action="toggle-view-mode"
          title="Alternar entre Ruta gamificada y Modo Libro"
        >
          ${appState.modoVista === 'libro' ? '🗺️ Ruta' : '📖 Libro'}
        </button>
      </div>

      <div class="search-input-wrap">
        <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          id="input-global-search"
          type="search"
          class="search-input"
          placeholder="Buscar capítulo (ej. Mohr, Manning, Boussinesq, cimbra)..."
          value="${escapeHtml(ui.globalSearch)}"
          data-search-scope="global"
        />
        ${
          ui.globalSearch
            ? `<button type="button" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 px-2 py-1" data-action="clear-search" data-scope="global">✕</button>`
            : ''
        }
      </div>

      <div id="global-cursos-results">${renderCursosListBody()}</div>
    </div>
  `;

  // --- VISTA: DETALLE DE CURSO (RUTA VERTICAL DE NODOS O MODO LIBRO) ---
  const renderCourseChaptersBody = (curso) => {
    const theme = getCourseTheme(curso.id);
    const filtering = ui.courseSearch.trim().length > 0;
    const matches = searchChapters(ui.courseSearch, curso.id);

    if (matches.length === 0) {
      return `
        <div class="card-duo p-5 text-center space-y-2">
          <div class="text-sm font-extrabold text-slate-700">No hay capítulos con "${escapeHtml(ui.courseSearch)}"</div>
          <p class="text-xs text-slate-500">Borra el filtro para ver los ${curso.temas.length} capítulos.</p>
        </div>
      `;
    }

    // Modo Libro o búsqueda activa -> lista editorial de tarjetas
    if (appState.modoVista === 'libro' || filtering) {
      return `<div class="space-y-3">${matches.map(({ tema }) => renderChapterCard(curso, tema, false)).join('')}</div>`;
    }

    // Modo Ruta Gamificada -> sendero vertical de nodos conectados tipo Duolingo
    const firstIncompleteIdx = curso.temas.findIndex((t) => ProgressEngine.calcTema(t, appState).total < 100);
    const activeIdx = firstIncompleteIdx === -1 ? curso.temas.length - 1 : firstIncompleteIdx;

    return `
      <div class="learning-path" style="--course-color:${theme.color}; --course-shadow:${theme.shadow}; --course-soft:${theme.soft};">
        ${curso.temas
          .map((tema, idx) => {
            const tp = ProgressEngine.calcTema(tema, appState);
            const isDone = tp.total === 100;
            const isCurrent = !isDone && idx === activeIdx;
            const stateClass = isDone ? 'state-done' : isCurrent ? 'state-current' : 'state-pending';
            const offsetClass = `path-offset-${idx % 4}`;
            const prevDone = idx > 0 && ProgressEngine.calcTema(curso.temas[idx - 1], appState).total === 100;

            return `
              <div class="path-step">
                ${idx > 0 ? `<div class="path-connector ${prevDone ? 'is-done' : ''}" aria-hidden="true"></div>` : ''}
                <div class="path-node-wrap ${offsetClass}">
                  ${
                    isCurrent
                      ? `<div class="path-node-callout">${tp.total > 0 ? `CONTINUAR · ${tp.total}%` : '¡EMPEZAR!'}</div>`
                      : ''
                  }
                  <button
                    type="button"
                    class="path-node-btn ${stateClass}"
                    data-action="open-tema"
                    data-curso-id="${curso.id}"
                    data-tema-id="${tema.id}"
                    data-subtab="teoria"
                    aria-label="Capítulo ${tema.numero}: ${escapeHtml(tema.titulo)} (${tp.total}%)"
                  >
                    <span>${isDone ? '★' : tema.numero}</span>
                  </button>
                  <button
                    type="button"
                    class="path-node-label hover:border-slate-300 transition"
                    data-action="open-tema"
                    data-curso-id="${curso.id}"
                    data-tema-id="${tema.id}"
                    data-subtab="teoria"
                  >
                    <div class="text-[11px] font-extrabold" style="color:${isDone ? '#B45309' : isCurrent ? theme.text : '#6B7280'}">
                      Cap. ${tema.numero} · ${isDone ? 'Completado' : isCurrent ? `Actual (${tp.total}%)` : `${tp.total}%`}
                    </div>
                    <div class="text-xs font-bold text-slate-800 leading-snug mt-0.5">${escapeHtml(tema.titulo)}</div>
                  </button>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;
  };

  const renderCursoDetailView = () => {
    const curso = findCurso(ui.cursoId);
    if (!curso) return renderCursosView();
    const prog = ProgressEngine.calcCurso(curso, appState);
    const theme = getCourseTheme(curso.id);

    return `
      <div class="view-enter space-y-4" style="--course-color:${theme.color}; --course-shadow:${theme.shadow}; --course-soft:${theme.soft}">
        <div class="flex items-center justify-between gap-2">
          <button type="button" class="inline-flex items-center gap-1 text-sm font-extrabold text-slate-600 hover:text-slate-900 py-1" data-action="go-nav" data-nav="cursos">
            ← Todas las materias
          </button>
          <button type="button" class="btn-formula-chip" data-action="toggle-view-mode">
            ${appState.modoVista === 'libro' ? '🗺️ Ver Ruta' : '📖 Modo Libro'}
          </button>
        </div>

        <!-- Banner de curso con color oficial -->
        <section class="rounded-2xl p-5 text-white space-y-3" style="background:${theme.color}; border-bottom:5px solid ${theme.shadow}">
          <div class="flex items-start justify-between gap-3">
            <div>
              <div class="text-xs font-mono font-bold opacity-90">${escapeHtml(curso.codigo)} · ${escapeHtml(curso.semestre)}</div>
              <h1 class="text-xl sm:text-2xl font-black mt-0.5">${escapeHtml(curso.nombre)}</h1>
            </div>
            <div class="px-3 py-1 rounded-xl bg-white/20 text-sm font-black font-mono shrink-0">
              ${prog.total}%
            </div>
          </div>

          <div class="w-full h-3 rounded-full bg-black/15 overflow-hidden">
            <div class="h-full rounded-full bg-white transition-all duration-300" style="width:${prog.total}%"></div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div class="text-xs font-bold opacity-95">
              ${prog.resueltosEj}/${prog.totalEj} ejercicios · ${prog.teoriaOkCount}/${prog.totalTemas} teorías · ${prog.quizOkCount}/${prog.totalTemas} quizzes
            </div>
            <button
              type="button"
              class="px-3.5 py-2 rounded-xl bg-white text-slate-800 text-xs font-black shadow-sm active:translate-y-0.5 transition"
              data-action="start-course-practice"
              data-curso-id="${curso.id}"
            >
              ⚡ Práctica rápida
            </button>
          </div>
        </section>

        <details class="accordion-box">
          <summary>
            <span>Bibliografía oficial CUCEI (${curso.bibliografia.length})</span>
            ${chevronSvg}
          </summary>
          <div class="accordion-body pt-2.5">
            <ul class="space-y-1.5 text-xs text-slate-600 leading-relaxed">
              ${curso.bibliografia
                .map((b) => `<li class="flex items-start gap-2"><span style="color:${theme.color}">•</span><span>${escapeHtml(b)}</span></li>`)
                .join('')}
            </ul>
          </div>
        </details>

        <div class="search-input-wrap">
          <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            id="input-course-search"
            type="search"
            class="search-input"
            placeholder="Filtrar capítulos en ${escapeHtml(curso.nombreCorto)}..."
            value="${escapeHtml(ui.courseSearch)}"
            data-search-scope="course"
          />
          ${
            ui.courseSearch
              ? `<button type="button" class="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500 px-2 py-1" data-action="clear-search" data-scope="course">✕</button>`
              : ''
          }
        </div>

        <section>
          <div id="course-chapters-results">${renderCourseChaptersBody(curso)}</div>
        </section>
      </div>
    `;
  };

  // --- VISTA: CAPÍTULO (Teoría / Ejemplo resuelto / Ejercicios / Mini-Quiz) ---
  const renderTemaView = () => {
    const curso = findCurso(ui.cursoId);
    const tema = curso ? findTema(ui.cursoId, ui.temaId) : null;
    if (!curso || !tema) return renderCursosView();

    const tp = ProgressEngine.calcTema(tema, appState);
    const theme = getCourseTheme(curso.id);
    const temaIndex = curso.temas.findIndex((t) => t.id === tema.id);
    const prevTema = temaIndex > 0 ? curso.temas[temaIndex - 1] : null;
    const nextTema = temaIndex >= 0 && temaIndex < curso.temas.length - 1 ? curso.temas[temaIndex + 1] : null;

    let subtabContent = '';

    // 1. TEORÍA
    if (ui.subtab === 'teoria') {
      const t = tema.teoria;
      const teoriaVisual = renderVisualAid({
        svg: tema.svg || t.svg,
        imagen: tema.imagen || t.imagen,
        caption: tema.pieDiagrama || t.pieDiagrama || `Esquema técnico · Cap. ${tema.numero}: ${tema.titulo}`,
        alt: `Diagrama técnico de ${tema.titulo}`
      });

      subtabContent = `
        <div class="space-y-4">
          <section class="card-duo p-4 sm:p-5 space-y-2">
            <div class="text-xs font-black uppercase tracking-wider" style="color:${theme.text}">En palabras simples</div>
            <p class="text-sm sm:text-[15px] text-slate-700 leading-relaxed">${escapeHtml(t.enPalabrasSimples)}</p>
          </section>

          ${teoriaVisual}

          <section class="card-duo p-4 sm:p-5 space-y-3">
            <div class="text-xs font-black uppercase tracking-wider" style="color:${theme.text}">Fórmulas y unidades (SI / Inglés)</div>
            <div class="space-y-3">
              ${t.formulas
                .map(
                  (f) => `
                  <div class="formula-box space-y-1.5" style="--course-color:${theme.color}">
                    <div class="text-xs font-extrabold text-slate-700">${escapeHtml(f.nombre)}</div>
                    <div class="formula-expr">${escapeHtml(f.expresion)}</div>
                    <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(f.variables)}</p>
                    ${
                      f.equivalenciaIngles
                        ? `<p class="text-xs font-semibold text-amber-700 leading-relaxed pt-1 border-t border-slate-100">${escapeHtml(f.equivalenciaIngles)}</p>`
                        : ''
                    }
                  </div>
                `
                )
                .join('')}
            </div>
          </section>

          <section class="trap-callout space-y-1">
            <div class="text-xs font-black uppercase tracking-wider text-amber-800">⚠ Trampa clásica de examen</div>
            <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(t.trampaExamen)}</p>
          </section>

          <section class="card-duo p-4 space-y-1">
            <div class="text-xs font-black uppercase tracking-wider text-emerald-700">Aplicación en obra / Laboratorio</div>
            <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(t.aplicacionLab)}</p>
          </section>

          <section class="card-white p-4 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-slate-500">Valor en progreso del tema: <strong class="text-slate-800">30% (+10 XP)</strong></span>
              <span class="tag-chip ${tp.teoriaOk ? 'tag-green' : ''}">${tp.teoriaOk ? '✓ Comprendido' : 'Sin marcar'}</span>
            </div>
            <button
              id="btn-toggle-teoria"
              type="button"
              class="btn-duo w-full ${tp.teoriaOk ? 'btn-duo-green' : theme.btnClass}"
              data-action="toggle-teoria"
              data-tema-id="${tema.id}"
            >
              ${tp.teoriaOk ? '✓ Teoría comprendida (tocar para desmarcar)' : 'Marcar teoría como Comprendido'}
            </button>
            <button
              type="button"
              class="btn-duo btn-duo-white w-full"
              data-action="switch-subtab"
              data-subtab="ejemplo"
            >
              Ver Ejemplo resuelto paso a paso →
            </button>
          </section>
        </div>
      `;
    }

    // 2. EJEMPLO RESUELTO
    if (ui.subtab === 'ejemplo') {
      const ex = tema.ejemploResuelto;
      if (ex) {
        const exVisual = renderVisualAid({
          svg: ex.svg || tema.svg,
          imagen: ex.imagen || tema.imagen,
          caption: ex.pieDiagrama || `Diagrama del ejemplo resuelto · ${ex.titulo}`,
          alt: `Diagrama de ${ex.titulo}`
        });

        subtabContent = `
          <div class="space-y-4">
            <article class="card-duo p-4 sm:p-5 space-y-4">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="tag-chip tag-amber">Ejemplo resuelto guiado</span>
                <span class="text-xs font-bold text-slate-400">Antes de los ejercicios</span>
              </div>

              <div>
                <h2 class="text-base sm:text-lg font-black text-slate-800">${escapeHtml(ex.titulo)}</h2>
                <p class="text-sm text-slate-700 leading-relaxed mt-1.5">${escapeHtml(ex.enunciado)}</p>
              </div>

              ${exVisual}

              <div class="card-white p-3.5 space-y-2">
                <div class="text-xs font-black uppercase tracking-wider text-slate-500">Datos conocidos</div>
                <ul class="space-y-1.5 text-sm text-slate-700 font-mono">
                  ${ex.datos
                    .map((d) => `<li class="flex items-start gap-2"><span style="color:${theme.color}">•</span><span>${escapeHtml(d)}</span></li>`)
                    .join('')}
                </ul>
              </div>

              <div class="space-y-2">
                <div class="text-xs font-black uppercase tracking-wider text-slate-500">Desarrollo paso a paso</div>
                <ol class="space-y-2 text-sm text-slate-700 leading-relaxed">
                  ${ex.pasos
                    .map(
                      (paso, idx) => `
                      <li class="flex items-start gap-2.5 card-white p-3">
                        <span class="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black shrink-0 mt-0.5" style="background:${theme.soft}; color:${theme.text}">${idx + 1}</span>
                        <span>${escapeHtml(paso)}</span>
                      </li>
                    `
                    )
                    .join('')}
                </ol>
              </div>

              <div class="result-highlight">
                <div class="text-[11px] font-black uppercase tracking-wider text-[#3A8600]">Resultado final</div>
                <div class="text-sm sm:text-base font-mono font-bold mt-0.5">${escapeHtml(ex.resultadoFinal)}</div>
              </div>
            </article>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                class="btn-duo ${theme.btnClass} w-full"
                data-action="start-topic-practice"
                data-curso-id="${curso.id}"
                data-tema-id="${tema.id}"
              >
                ⚡ Sesión práctica rápida
              </button>
              <button
                type="button"
                class="btn-duo btn-duo-white w-full"
                data-action="switch-subtab"
                data-subtab="ejercicios"
              >
                Ver todos los ejercicios (${tema.ejercicios.length})
              </button>
            </div>
          </div>
        `;
      }
    }

    // 3. EJERCICIOS
    if (ui.subtab === 'ejercicios') {
      subtabContent = `
        <div class="space-y-4">
          <div class="card-white p-3.5 flex flex-wrap items-center justify-between gap-2.5">
            <div class="text-xs text-slate-600">
              <strong class="text-slate-800">${tp.resueltosEj}/${tp.totalEj}</strong> resueltos · <span class="font-bold" style="color:${theme.text}">50% del capítulo</span>
            </div>
            <div class="flex items-center gap-2">
              <button
                type="button"
                class="btn-formula-chip"
                data-action="open-formula-modal"
                data-curso-id="${curso.id}"
                data-tema-id="${tema.id}"
              >
                ƒ(x) Fórmulas
              </button>
              <button
                id="btn-topic-quick-practice"
                type="button"
                class="btn-duo ${theme.btnClass} min-h-[38px] px-3.5 text-xs"
                data-action="start-topic-practice"
                data-curso-id="${curso.id}"
                data-tema-id="${tema.id}"
              >
                ⚡ Práctica 1 a 1
              </button>
            </div>
          </div>

          ${tema.ejercicios
            .map((ej, idx) => renderExerciseCard(curso.id, tema.id, ej, idx, 'topic', tema.svg))
            .join('')}

          <button
            type="button"
            class="btn-duo btn-duo-blue w-full"
            data-action="switch-subtab"
            data-subtab="quiz"
          >
            Cerrar capítulo con el Mini-Quiz →
          </button>
        </div>
      `;
    }

    // 4. MINI-QUIZ
    if (ui.subtab === 'quiz') {
      const selections = ui.quizSelections[tema.id] || {};
      const result = ui.quizResult[tema.id];
      const savedQuiz = appState.quizzes[tema.id];

      subtabContent = `
        <div class="space-y-4">
          <div class="card-duo p-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-sm font-black text-slate-800">Mini-Quiz de cierre (${tema.quiz.length} preguntas)</div>
              <p class="text-xs text-slate-500 mt-0.5">Apruebas con ≥${QUIZ_PASS_SCORE}% (20% del tema + 20 XP).</p>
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
              <div class="rounded-2xl p-4 border-2 ${
                result.aprobado
                  ? 'bg-[#D7FFB8] border-[#58CC02] text-[#14532D]'
                  : 'bg-[#FFFBEB] border-[#F59E0B] text-[#78350F]'
              }">
                <div class="flex items-center justify-between gap-2">
                  <div class="text-base font-black">${result.aprobado ? '¡Mini-Quiz aprobado!' : 'Sigue practicando (<70%)'}</div>
                  <div class="text-xl font-mono font-black">${result.puntaje}%</div>
                </div>
                <p class="text-xs font-semibold mt-1">Aciertos: ${result.aciertos} de ${result.total}.</p>
              </div>
            `
              : ''
          }

          ${tema.quiz
            .map((q, qIdx) => {
              const chosen = selections[q.id];
              const detail = result ? result.detalles.find((d) => d.id === q.id) : null;
              return `
                <article class="card-duo p-4 space-y-3">
                  <div class="flex items-start justify-between gap-2">
                    <span class="tag-chip ${theme.tagClass}">Pregunta ${qIdx + 1}</span>
                    ${
                      detail
                        ? `<span class="tag-chip ${detail.ok ? 'tag-green' : 'tag-rose'}">${detail.ok ? '✓ Correcta' : '✗ Incorrecta'}</span>`
                        : ''
                    }
                  </div>
                  <h3 class="text-sm sm:text-[15px] font-bold text-slate-800 leading-snug">${escapeHtml(q.pregunta)}</h3>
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
                            <span class="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#F7F7F7] border-2 border-[#E5E5E5] text-xs font-extrabold shrink-0 mt-0.5">${letter}</span>
                            <span>${escapeHtml(optText)}</span>
                          </button>
                        `;
                      })
                      .join('')}
                  </div>
                  ${
                    detail
                      ? `
                      <div class="card-white p-3 text-xs text-slate-700 leading-relaxed">
                        <strong class="text-slate-900">Explicación:</strong> ${escapeHtml(q.explicacion)}
                      </div>
                    `
                      : ''
                  }
                </article>
              `;
            })
            .join('')}

          <div class="flex flex-col sm:flex-row gap-2.5">
            <button id="btn-submit-quiz" type="button" class="btn-duo ${theme.btnClass} flex-1" data-action="submit-quiz" data-tema-id="${tema.id}">
              ${result ? 'Volver a calificar' : 'Calificar Mini-Quiz'}
            </button>
            ${
              result
                ? `<button type="button" class="btn-duo btn-duo-white" data-action="reset-quiz" data-tema-id="${tema.id}">Limpiar</button>`
                : ''
            }
          </div>
        </div>
      `;
    }

    const chapterNavFooter = `
      <nav class="card-duo p-3 grid grid-cols-2 gap-2.5" aria-label="Navegación entre capítulos">
        ${
          prevTema
            ? `
            <button id="btn-prev-chapter" type="button" class="btn-duo btn-duo-white flex-col items-start py-2 px-3 text-left min-h-[56px]" data-action="open-tema" data-curso-id="${curso.id}" data-tema-id="${prevTema.id}" data-subtab="teoria">
              <span class="text-[10px] uppercase tracking-wider text-slate-400">← Cap. anterior</span>
              <span class="text-xs font-extrabold text-slate-800 truncate w-full">${prevTema.numero}. ${escapeHtml(prevTema.titulo)}</span>
            </button>
          `
            : `
            <button type="button" class="btn-duo btn-duo-white flex-col items-start py-2 px-3 text-left min-h-[56px]" data-action="open-curso" data-curso-id="${curso.id}">
              <span class="text-[10px] uppercase tracking-wider text-slate-400">← Volver</span>
              <span class="text-xs font-extrabold text-slate-800 truncate w-full">${escapeHtml(curso.nombreCorto)}</span>
            </button>
          `
        }
        ${
          nextTema
            ? `
            <button id="btn-next-chapter" type="button" class="btn-duo btn-duo-white flex-col items-end py-2 px-3 text-right min-h-[56px]" data-action="open-tema" data-curso-id="${curso.id}" data-tema-id="${nextTema.id}" data-subtab="teoria">
              <span class="text-[10px] uppercase tracking-wider" style="color:${theme.text}">Cap. siguiente →</span>
              <span class="text-xs font-extrabold text-slate-800 truncate w-full">${nextTema.numero}. ${escapeHtml(nextTema.titulo)}</span>
            </button>
          `
            : `
            <button type="button" class="btn-duo btn-duo-white flex-col items-end py-2 px-3 text-right min-h-[56px]" data-action="open-curso" data-curso-id="${curso.id}">
              <span class="text-[10px] uppercase tracking-wider text-[#3A8600]">Fin del curso ★</span>
              <span class="text-xs font-extrabold text-slate-800 truncate w-full">Volver a la ruta</span>
            </button>
          `
        }
      </nav>
    `;

    return `
      <div class="view-enter space-y-4" style="--course-color:${theme.color}; --course-shadow:${theme.shadow}; --course-soft:${theme.soft}">
        <div class="flex items-center justify-between gap-2 focus-hide">
          <button type="button" class="inline-flex items-center gap-1 text-sm font-extrabold text-slate-600 hover:text-slate-900 py-1" data-action="open-curso" data-curso-id="${curso.id}">
            ← ${appState.modoVista === 'libro' ? 'Índice' : 'Ruta'} de ${escapeHtml(curso.nombreCorto)}
          </button>
          <span class="tag-chip ${theme.tagClass}">Cap. ${tema.numero}/${curso.temas.length} · ${tp.total}%</span>
        </div>

        <section class="card-white p-4 space-y-3">
          <div>
            <div class="text-[11px] font-black uppercase tracking-wider" style="color:${theme.text}">${escapeHtml(curso.nombre)} · Capítulo ${tema.numero}</div>
            <h1 class="text-lg sm:text-xl font-black text-slate-800 mt-0.5">${escapeHtml(tema.titulo)}</h1>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${tp.total}%; background:${theme.color}"></div>
          </div>

          <div class="segmented-bar segmented-bar-4" role="tablist" aria-label="Secciones del capítulo">
            <button type="button" role="tab" aria-selected="${ui.subtab === 'teoria'}" class="segmented-btn ${ui.subtab === 'teoria' ? 'is-active' : ''}" data-action="switch-subtab" data-subtab="teoria">
              Teoría ${tp.teoriaOk ? '✓' : ''}
            </button>
            <button type="button" role="tab" aria-selected="${ui.subtab === 'ejemplo'}" class="segmented-btn ${ui.subtab === 'ejemplo' ? 'is-active' : ''}" data-action="switch-subtab" data-subtab="ejemplo">
              Ejemplo
            </button>
            <button type="button" role="tab" aria-selected="${ui.subtab === 'ejercicios'}" class="segmented-btn ${ui.subtab === 'ejercicios' ? 'is-active' : ''}" data-action="switch-subtab" data-subtab="ejercicios">
              Ejerc. ${tp.resueltosEj}/${tp.totalEj}
            </button>
            <button type="button" role="tab" aria-selected="${ui.subtab === 'quiz'}" class="segmented-btn ${ui.subtab === 'quiz' ? 'is-active' : ''}" data-action="switch-subtab" data-subtab="quiz">
              Quiz ${tp.quizOk ? '✓' : ''}
            </button>
          </div>
        </section>

        ${subtabContent}

        ${chapterNavFooter}
      </div>
    `;
  };

  // --- VISTA: SESIÓN DE PRÁCTICA RÁPIDA / FOCALIZADA (1 EJERCICIO A LA VEZ TIPO DUOLINGO) ---
  const renderPracticeView = () => {
    const p = ui.practice;
    if (!p) return renderHomeView();

    // Pantalla de celebración al finalizar la sesión
    if (p.finished) {
      const pct = p.items.length > 0 ? Math.round((p.correctCount / p.items.length) * 100) : 0;
      return `
        <div class="view-enter min-h-[82dvh] flex flex-col items-center justify-center text-center py-8 space-y-6">
          <div class="w-24 h-24 rounded-full bg-[#FEF9C3] border-4 border-[#FFC800] flex items-center justify-center text-5xl shadow-sm">
            🏆
          </div>
          <div class="space-y-1">
            <h1 class="text-2xl sm:text-3xl font-black text-slate-800">¡Sesión completada!</h1>
            <p class="text-sm text-slate-500">${escapeHtml(p.title)}</p>
          </div>

          <div class="grid grid-cols-3 gap-3 w-full max-w-md">
            <div class="card-white p-3.5 border-[#FFC800]">
              <div class="text-xs font-extrabold uppercase text-amber-600">XP ganados</div>
              <div class="text-2xl font-black font-mono text-slate-800 mt-1">+${p.xpEarned}</div>
            </div>
            <div class="card-white p-3.5 border-[#58CC02]">
              <div class="text-xs font-extrabold uppercase text-[#3A8600]">Precisión</div>
              <div class="text-2xl font-black font-mono text-slate-800 mt-1">${pct}%</div>
            </div>
            <div class="card-white p-3.5 border-[#FF9600]">
              <div class="text-xs font-extrabold uppercase text-[#EA580C]">Racha</div>
              <div class="text-2xl font-black font-mono text-slate-800 mt-1">🔥 ${appState.racha.actual}</div>
            </div>
          </div>

          <button id="btn-finish-practice" type="button" class="btn-duo btn-duo-green w-full max-w-md" data-action="exit-practice">
            CONTINUAR
          </button>
        </div>
      `;
    }

    // Pantalla de recuperación amistosa si el usuario activó corazones y llegó a 0
    if (appState.vidasActivas && p.hearts <= 0 && !p.feedback) {
      return `
        <div class="view-enter min-h-[80dvh] flex flex-col items-center justify-center text-center py-8 space-y-5">
          <div class="text-5xl">💔</div>
          <div class="space-y-1.5 max-w-sm">
            <h1 class="text-2xl font-black text-slate-800">Te quedaste sin corazones</h1>
            <p class="text-sm text-slate-600">
              Los corazones son opcionales en CivilCUCEI Study para que nunca te quedes bloqueado antes de un examen.
            </p>
          </div>
          <div class="w-full max-w-sm space-y-2.5">
            <button type="button" class="btn-duo btn-duo-green w-full" data-action="refill-hearts">
              ❤️ Recuperar 5 corazones y seguir
            </button>
            <button type="button" class="btn-duo btn-duo-white w-full" data-action="disable-hearts-now">
              Desactivar corazones en Ajustes
            </button>
            <button type="button" class="btn-duo btn-duo-white w-full" data-action="exit-practice">
              Salir de la sesión
            </button>
          </div>
        </div>
      `;
    }

    const currentItem = p.items[p.index];
    const ref = findEjercicioRef(currentItem.ejercicioId);
    if (!ref) {
      exitPracticeSession();
      return '';
    }

    const { curso, tema, ejercicio: ej } = ref;
    const theme = getCourseTheme(curso.id);
    const barPct = Math.round(((p.index + (p.feedback ? 1 : 0)) / p.items.length) * 100);
    const visualHtml = renderVisualAid({
      svg: ej.svg || tema.svg,
      imagen: ej.imagen,
      caption: ej.pieDiagrama || `${curso.nombreCorto} · Cap. ${tema.numero}`,
      alt: `Diagrama de ${ej.titulo}`
    });

    const revealedHints = ej.pistas.slice(0, p.hintRevealed);

    const answerInputHtml =
      ej.tipo === 'numerico'
        ? `
          <div class="space-y-2">
            <label for="practice-numeric-input" class="block text-xs font-extrabold uppercase tracking-wider text-slate-500">
              Respuesta en ${escapeHtml(ej.unidad)}
            </label>
            <div class="relative">
              <input
                id="practice-numeric-input"
                type="text"
                inputmode="decimal"
                autocomplete="off"
                data-practice-input="true"
                value="${escapeHtml(p.draft)}"
                ${p.feedback ? 'disabled' : ''}
                placeholder="Escribe tu resultado..."
                class="eng-input pr-16"
              />
              <span class="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-400">
                ${escapeHtml(ej.unidad)}
              </span>
            </div>
            <p class="text-[11px] text-slate-500">Tolerancia por redondeo: ±${ej.toleranciaPorcentaje ?? 2}%.</p>
          </div>
        `
        : `
          <div class="space-y-2.5" role="radiogroup" aria-label="Opciones del ejercicio">
            ${ej.opciones
              .map((op) => {
                const isSelected = String(p.draft).toLowerCase() === op.id.toLowerCase();
                let cls = isSelected ? 'is-selected' : '';
                if (p.feedback) {
                  if (op.id === ej.respuestaCorrecta) cls = 'is-correct';
                  else if (isSelected && !p.feedback.ok) cls = 'is-wrong';
                }
                return `
                  <button
                    type="button"
                    class="choice-option ${cls}"
                    ${p.feedback ? 'disabled' : ''}
                    data-action="practice-select-option"
                    data-option-id="${op.id}"
                  >
                    <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#F7F7F7] border-2 border-[#E5E5E5] text-xs font-extrabold uppercase shrink-0">${escapeHtml(op.id)}</span>
                    <span>${escapeHtml(op.texto)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
        `;

    // Barra inferior fija: Botón COMPROBAR o Banner Verde/Rojo de Duolingo
    let bottomDockHtml = '';
    if (!p.feedback) {
      bottomDockHtml = `
        <div class="practice-bottom-dock">
          <div class="app-shell flex items-center gap-2.5">
            ${
              p.hintRevealed < ej.pistas.length
                ? `
                <button
                  id="btn-practice-hint"
                  type="button"
                  class="btn-duo btn-duo-white px-4 shrink-0 text-xs"
                  data-action="practice-reveal-hint"
                >
                  💡 Pista (${p.hintRevealed}/${ej.pistas.length})
                </button>
              `
                : ''
            }
            <button
              id="btn-practice-check"
              type="button"
              class="btn-duo ${theme.btnClass} flex-1 uppercase"
              data-action="practice-submit"
            >
              Comprobar
            </button>
          </div>
        </div>
      `;
    } else if (p.feedback.ok) {
      bottomDockHtml = `
        <div class="practice-bottom-dock is-correct" id="practice-feedback-banner">
          <div class="app-shell space-y-3">
            <div class="flex items-start justify-between gap-3">
              <div>
                <div class="text-base font-black text-[#3A8600]">✓ ¡Correcto! +${p.feedback.earnedXp} XP</div>
                <p class="text-xs sm:text-sm font-semibold text-[#14532D] mt-0.5">${escapeHtml(p.feedback.message)}</p>
              </div>
            </div>
            <details class="accordion-box">
              <summary class="py-2 min-h-[38px] text-xs"><span>Ver solución paso a paso</span>${chevronSvg}</summary>
              <div class="accordion-body pt-2 text-xs text-slate-700 space-y-1">
                ${ej.solucion.map((s) => `<p>• ${escapeHtml(s)}</p>`).join('')}
              </div>
            </details>
            <button id="btn-practice-next" type="button" class="btn-duo btn-duo-green w-full uppercase" data-action="practice-next">
              ${p.index + 1 >= p.items.length ? 'Ver resumen' : 'Continuar'}
            </button>
          </div>
        </div>
      `;
    } else {
      bottomDockHtml = `
        <div class="practice-bottom-dock is-wrong" id="practice-feedback-banner">
          <div class="app-shell space-y-3">
            <div>
              <div class="text-base font-black text-[#DC2626]">✕ Respuesta incorrecta · Guardado en Bitácora</div>
              <p class="text-xs sm:text-sm font-semibold text-[#7F1D1D] mt-0.5">${escapeHtml(p.feedback.message)}</p>
              ${
                p.feedback.autoHint
                  ? `<p class="text-xs text-[#7F1D1D] mt-1.5 bg-white/75 rounded-xl p-2 border border-[#FCA5A5]"><strong>💡 Pista:</strong> ${escapeHtml(p.feedback.autoHint.texto)}</p>`
                  : ''
              }
            </div>
            <details class="accordion-box">
              <summary class="py-2 min-h-[38px] text-xs"><span>Ver solución paso a paso</span>${chevronSvg}</summary>
              <div class="accordion-body pt-2 text-xs text-slate-700 space-y-1">
                ${ej.solucion.map((s) => `<p>• ${escapeHtml(s)}</p>`).join('')}
              </div>
            </details>
            <button id="btn-practice-next" type="button" class="btn-duo btn-duo-red w-full uppercase" data-action="practice-next">
              ${p.index + 1 >= p.items.length ? 'Ver resumen' : 'Entendido · Continuar'}
            </button>
          </div>
        </div>
      `;
    }

    return `
      <div class="view-enter -mx-4">
        <!-- Barra superior de sesión -->
        <div class="practice-topbar">
          <div class="app-shell flex items-center gap-3">
            <button
              id="btn-exit-practice"
              type="button"
              class="w-9 h-9 rounded-xl bg-[#F7F7F7] border-2 border-[#E5E5E5] text-slate-600 font-black flex items-center justify-center shrink-0"
              data-action="exit-practice"
              aria-label="Salir de la práctica"
            >
              ✕
            </button>

            <div class="flex-1 space-y-1">
              <div class="progress-track">
                <div class="progress-fill" style="width:${Math.max(8, barPct)}%; background:${theme.color}"></div>
              </div>
            </div>

            <span class="text-xs font-mono font-extrabold text-slate-500 shrink-0">${p.index + 1}/${p.items.length}</span>

            ${
              appState.vidasActivas
                ? `<span class="hud-pill hud-hearts min-h-[32px] px-2 text-xs shrink-0">❤️ ${p.hearts}</span>`
                : ''
            }

            <button
              id="btn-practice-formula"
              type="button"
              class="btn-formula-chip shrink-0"
              data-action="open-formula-modal"
              data-curso-id="${curso.id}"
              data-tema-id="${tema.id}"
              title="Formulario rápido del capítulo"
            >
              ƒ(x)
            </button>
          </div>
        </div>

        <!-- Cuerpo del ejercicio actual -->
        <div class="app-shell px-4 pt-4 pb-24 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="tag-chip ${theme.tagClass}">${escapeHtml(curso.nombreCorto)} · Cap. ${tema.numero}</span>
            <span class="tag-chip">${p.mode === 'focalizada' ? '🎯 Práctica focalizada' : escapeHtml(ej.dificultad)}</span>
          </div>

          <div>
            <h1 class="text-lg sm:text-xl font-black text-slate-800">${escapeHtml(ej.titulo)}</h1>
            <p class="text-sm text-slate-600 leading-relaxed mt-1">${escapeHtml(ej.enunciado)}</p>
            <p class="text-sm sm:text-base font-bold text-slate-900 mt-2">${escapeHtml(ej.pregunta)}</p>
          </div>

          ${visualHtml}

          <details class="accordion-box" open>
            <summary><span>Datos del problema (${ej.datos.length})</span>${chevronSvg}</summary>
            <div class="accordion-body pt-2.5">
              <ul class="space-y-1 text-sm text-slate-700 font-mono">
                ${ej.datos.map((d) => `<li><span style="color:${theme.color}">•</span> ${escapeHtml(d)}</li>`).join('')}
              </ul>
            </div>
          </details>

          ${
            revealedHints.length > 0
              ? `
              <div class="space-y-2">
                ${revealedHints
                  .map(
                    (h) => `
                    <div class="rounded-xl bg-[#FFFBEB] border-2 border-[#FDE68A] p-3">
                      <div class="text-xs font-extrabold text-amber-800">💡 Pista ${h.nivel}: ${escapeHtml(h.titulo)}</div>
                      <p class="text-xs sm:text-sm text-slate-700 mt-0.5">${escapeHtml(h.texto)}</p>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            `
              : ''
          }

          ${answerInputHtml}
        </div>

        ${bottomDockHtml}
      </div>
    `;
  };

  // --- VISTA: REPASO / BITÁCORA DE ERRORES + PRÁCTICA FOCALIZADA ---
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
          <h1 class="text-xl font-black tracking-tight text-slate-800">Bitácora de Errores y Repaso</h1>
          <p class="text-sm text-slate-500 mt-0.5">
            Cada ejercicio que fallas se guarda aquí para dominarlo con Práctica focalizada.
          </p>
        </div>

        ${
          pendingList.length > 0
            ? `
            <button
              id="btn-start-focused-repaso"
              type="button"
              class="btn-duo btn-duo-red w-full"
              data-action="start-focused-practice"
              data-return-view="errores"
            >
              🎯 Iniciar Práctica focalizada (${pendingList.length} ${pendingList.length === 1 ? 'pendiente' : 'pendientes'})
            </button>
          `
            : ''
        }

        <div class="segmented-bar">
          <button type="button" class="segmented-btn ${ui.errorFilter === 'pendientes' ? 'is-active' : ''}" data-action="set-error-filter" data-filter="pendientes">
            Pendientes (${pendingList.length})
          </button>
          <button type="button" class="segmented-btn ${ui.errorFilter === 'superados' ? 'is-active' : ''}" data-action="set-error-filter" data-filter="superados">
            Superados (${masteredList.length})
          </button>
          <button type="button" class="segmented-btn ${ui.errorFilter === 'todos' ? 'is-active' : ''}" data-action="set-error-filter" data-filter="todos">
            Todos (${allErrors.length})
          </button>
        </div>

        ${
          visible.length === 0
            ? `
            <section class="card-duo p-6 text-center space-y-3">
              <div class="text-3xl">🎯</div>
              <div class="text-base font-black text-slate-800">
                ${ui.errorFilter === 'pendientes' ? '¡Sin errores pendientes!' : 'No hay registros en esta pestaña'}
              </div>
              <p class="text-sm text-slate-500">
                Cuando cometas algún error en un ejercicio, aparecerá aquí automáticamente para repasarlo.
              </p>
              <button type="button" class="btn-duo btn-duo-green" data-action="go-nav" data-nav="cursos">
                Ir a practicar
              </button>
            </section>
          `
            : `
            <div class="space-y-3">
              ${visible
                .map((entry) => {
                  const ref = findEjercicioRef(entry.ejercicioId);
                  if (!ref) return '';
                  const theme = getCourseTheme(ref.curso.id);
                  const isOpen = ui.activeErrorPracticeId === entry.ejercicioId;
                  return `
                    <div class="space-y-2.5">
                      <article class="card-white p-4 space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                          <span class="tag-chip ${theme.tagClass}">${escapeHtml(ref.curso.nombreCorto)} · Cap. ${ref.tema.numero}</span>
                          <span class="tag-chip ${entry.resueltoDespues ? 'tag-green' : 'tag-rose'}">
                            ${entry.resueltoDespues ? '✓ Superado' : `${entry.fallos} ${entry.fallos === 1 ? 'fallo' : 'fallos'}`}
                          </span>
                        </div>
                        <div>
                          <h2 class="text-base font-extrabold text-slate-800">${escapeHtml(ref.ejercicio.titulo)}</h2>
                          <p class="text-xs text-slate-500 mt-0.5">
                            Último fallo (${escapeHtml(formatRelativeDate(entry.fechaUltimoFallo))}): <span class="font-mono font-bold text-slate-700">${escapeHtml(entry.ultimaRespuesta)}</span>
                          </p>
                        </div>
                        <div class="flex flex-wrap gap-2">
                          <button type="button" class="btn-duo ${theme.btnClass} flex-1 text-xs min-h-[42px]" data-action="toggle-error-practice" data-ej-id="${entry.ejercicioId}">
                            ${isOpen ? 'Ocultar' : 'Resolver aquí'}
                          </button>
                          <button type="button" class="btn-duo btn-duo-white text-xs px-3 min-h-[42px]" data-action="open-tema" data-curso-id="${ref.curso.id}" data-tema-id="${ref.tema.id}" data-subtab="ejercicios">
                            Ir al capítulo
                          </button>
                          <button type="button" class="btn-duo btn-duo-danger-outline text-xs px-3 min-h-[42px]" data-action="delete-error" data-ej-id="${entry.ejercicioId}">
                            Quitar
                          </button>
                        </div>
                      </article>
                      ${
                        isOpen
                          ? renderExerciseCard(ref.curso.id, ref.tema.id, ref.ejercicio, ref.ejercicioIdx, 'error', ref.tema.svg)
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

  // --- VISTA: PROGRESO, AJUSTES Y RESPALDO ---
  const renderProgresoView = () => {
    const g = ProgressEngine.calcGlobal(appState);
    const cursos = getCursos();
    const pendingErrors = ProgressEngine.getPendingErrorCount(appState);

    return `
      <div class="view-enter space-y-5">
        <div>
          <h1 class="text-xl font-black tracking-tight text-slate-800">Progreso y Ajustes</h1>
          <p class="text-sm text-slate-500 mt-0.5">
            Configura tu meta diaria, corazones opcionales, Modo Libro y respalda tu progreso.
          </p>
        </div>

        <!-- Estadísticas gamificadas -->
        <section class="grid grid-cols-3 gap-2.5 text-center">
          <div class="card-white p-3.5 border-[#FED7AA]">
            <div class="text-xl font-black font-mono text-[#EA580C]">🔥 ${appState.racha.actual}</div>
            <div class="text-[11px] font-bold text-slate-500 mt-0.5">Racha (mejor: ${appState.racha.mejor})</div>
          </div>
          <div class="card-white p-3.5 border-[#BAE6FD]">
            <div class="text-xl font-black font-mono text-[#0284C7]">⚡ ${appState.xp.total}</div>
            <div class="text-[11px] font-bold text-slate-500 mt-0.5">XP totales</div>
          </div>
          <div class="card-white p-3.5 border-[#B8F28B]">
            <div class="text-xl font-black font-mono text-[#3A8600]">${g.total}%</div>
            <div class="text-[11px] font-bold text-slate-500 mt-0.5">Avance ponderado</div>
          </div>
        </section>

        <!-- Panel de AJUSTES (Meta diaria, Corazones opcionales, Modo Libro) -->
        <section class="card-duo p-4 sm:p-5 space-y-4">
          <h2 class="text-sm font-black uppercase tracking-wider text-slate-500">Ajustes de aprendizaje</h2>

          <!-- Meta diaria XP -->
          <div class="space-y-2">
            <div class="text-sm font-extrabold text-slate-800">Meta diaria de XP</div>
            <div class="grid grid-cols-3 gap-2">
              ${[
                { xp: 20, label: 'Relajado' },
                { xp: 50, label: 'Normal' },
                { xp: 100, label: 'Examen' }
              ]
                .map((opt) => {
                  const active = appState.metaDiaria === opt.xp;
                  return `
                    <button
                      type="button"
                      class="btn-duo flex-col py-2 px-2 min-h-[58px] ${active ? 'btn-duo-blue' : 'btn-duo-white'}"
                      data-action="set-daily-goal"
                      data-goal="${opt.xp}"
                    >
                      <span class="text-sm font-black">${opt.xp} XP</span>
                      <span class="text-[10px] opacity-85">${opt.label}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          </div>

          <!-- Switch: Corazones opcionales -->
          <div class="card-white p-3.5 flex items-center justify-between gap-3">
            <div>
              <div class="text-sm font-extrabold text-slate-800">❤️ Corazones opcionales</div>
              <p class="text-xs text-slate-500 mt-0.5">
                Desactivados por defecto para practicar libremente; actívalos si deseas reto de 5 vidas por sesión.
              </p>
            </div>
            <button
              id="switch-hearts"
              type="button"
              role="switch"
              aria-checked="${appState.vidasActivas}"
              class="duo-switch"
              data-action="toggle-hearts"
              aria-label="Activar o desactivar corazones opcionales"
            ></button>
          </div>

          <!-- Switch: Modo Libro vs Ruta gamificada -->
          <div class="card-white p-3.5 flex items-center justify-between gap-3">
            <div>
              <div class="text-sm font-extrabold text-slate-800">📖 Vista Modo Libro</div>
              <p class="text-xs text-slate-500 mt-0.5">
                Cambia la ruta de nodos verticales por el índice editorial de capítulos con Modo Enfoque.
              </p>
            </div>
            <button
              id="switch-book-mode"
              type="button"
              role="switch"
              aria-checked="${appState.modoVista === 'libro'}"
              class="duo-switch"
              data-action="toggle-view-mode"
              aria-label="Alternar entre Modo Libro y Ruta gamificada"
            ></button>
          </div>
        </section>

        <!-- Desglose ponderado real 50/30/20 -->
        <section class="card-duo p-4 sm:p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-sm font-black uppercase tracking-wider text-slate-500">Progreso ponderado (50/30/20)</h2>
            <span class="text-xs font-mono text-slate-400">${escapeHtml(formatRelativeDate(appState.updatedAt))}</span>
          </div>

          <div class="space-y-2.5 text-xs">
            <div>
              <div class="flex justify-between font-bold mb-1">
                <span class="text-slate-700">Ejercicios resueltos (${g.resueltosEj}/${g.totalEj})</span>
                <span class="font-mono text-[#3A8600]">${g.ejScore} / 50 pts</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${(g.ejScore / 50) * 100}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between font-bold mb-1">
                <span class="text-slate-700">Teorías comprendidas (${g.teoriaOkCount}/${g.totalTemas})</span>
                <span class="font-mono text-[#0369A1]">${g.teoriaScore} / 30 pts</span>
              </div>
              <div class="progress-track"><div class="progress-fill progress-fill-blue" style="width:${(g.teoriaScore / 30) * 100}%"></div></div>
            </div>
            <div>
              <div class="flex justify-between font-bold mb-1">
                <span class="text-slate-700">Mini-quizzes aprobados (${g.quizOkCount}/${g.totalTemas})</span>
                <span class="font-mono text-[#C2410C]">${g.quizScore} / 20 pts</span>
              </div>
              <div class="progress-track"><div class="progress-fill progress-fill-orange" style="width:${(g.quizScore / 20) * 100}%"></div></div>
            </div>
          </div>

          <div class="pt-3 border-t-2 border-[#E5E5E5] space-y-3">
            ${cursos
              .map((c) => {
                const p = ProgressEngine.calcCurso(c, appState);
                const theme = getCourseTheme(c.id);
                return `
                  <div class="space-y-1">
                    <div class="flex items-center justify-between text-sm">
                      <button type="button" class="font-extrabold text-slate-800 hover:underline text-left" data-action="open-curso" data-curso-id="${c.id}">
                        ${escapeHtml(c.nombre)}
                      </button>
                      <span class="font-mono font-black" style="color:${theme.text}">${p.total}%</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${p.total}%; background:${theme.color}"></div>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <!-- Respaldo JSON -->
        <section class="card-white p-4 sm:p-5 space-y-3">
          <div>
            <h2 class="text-base font-black text-slate-800">Respaldo offline (.json)</h2>
            <p class="text-xs text-slate-500 mt-0.5">
              Incluye progreso, racha, XP, bitácora de errores y ajustes en <code class="font-mono">localStorage</code>.
            </p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button id="btn-export-backup" type="button" class="btn-duo btn-duo-blue w-full" data-action="export-backup">
              Exportar respaldo (.json)
            </button>
            <button id="btn-import-backup" type="button" class="btn-duo btn-duo-white w-full" data-action="import-backup">
              Importar respaldo (.json)
            </button>
          </div>
          <div class="pt-2 border-t-2 border-[#F0F0F0] flex flex-wrap items-center justify-between gap-2">
            <span class="text-xs text-slate-500">Errores pendientes: <strong class="text-slate-800">${pendingErrors}</strong></span>
            <button id="btn-reset-progress" type="button" class="btn-duo btn-duo-danger-outline text-xs px-3.5 min-h-[40px]" data-action="reset-all">
              Reiniciar progreso
            </button>
          </div>
        </section>
      </div>
    `;
  };

  /* =========================================================================
   * 13. RENDER PRINCIPAL Y EVENTOS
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
      case 'practica':
        mainEl.innerHTML = renderPracticeView();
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

    Object.values(ui.lastFeedback).forEach((fb) => {
      if (fb) fb.justSubmitted = false;
    });

    updateBottomNav();
    syncHudAndBars();
  };

  // Delegación global de clics dentro de <main>
  mainEl?.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const action = target.getAttribute('data-action');

    switch (action) {
      case 'go-nav':
        navigate(target.getAttribute('data-nav') || 'home');
        break;
      case 'open-curso':
        navigate('curso', { cursoId: target.getAttribute('data-curso-id') });
        break;
      case 'open-tema':
        navigate('tema', {
          cursoId: target.getAttribute('data-curso-id'),
          temaId: target.getAttribute('data-tema-id'),
          subtab: target.getAttribute('data-subtab') || 'teoria'
        });
        break;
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
      case 'clear-search': {
        const scope = target.getAttribute('data-scope');
        if (scope === 'global') ui.globalSearch = '';
        if (scope === 'course') ui.courseSearch = '';
        render();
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
        const cur = ui.hintLevels[ejId] || 0;
        if (cur < maxHints) {
          ui.hintLevels[ejId] = cur + 1;
          render();
        }
        break;
      }
      case 'select-criteria': {
        ui.draftAnswers[target.getAttribute('data-ej-id')] = target.getAttribute('data-option-id');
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
          const inputEl = card?.querySelector(`[data-exercise-input="${ejId}"]`);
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
        const tema = findTema(ui.cursoId, target.getAttribute('data-tema-id'));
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
      // Acciones de Práctica Rápida y Focalizada
      case 'start-quick-practice':
        launchGlobalQuickPractice();
        break;
      case 'start-course-practice':
        launchCoursePractice(target.getAttribute('data-curso-id'));
        break;
      case 'start-topic-practice':
        launchTopicPractice(target.getAttribute('data-curso-id'), target.getAttribute('data-tema-id'));
        break;
      case 'start-focused-practice':
        launchFocusedErrorPractice(target.getAttribute('data-return-view') || 'errores');
        break;
      case 'practice-select-option':
        if (ui.practice && !ui.practice.feedback) {
          ui.practice.draft = target.getAttribute('data-option-id');
          render();
        }
        break;
      case 'practice-reveal-hint':
        if (ui.practice && !ui.practice.feedback) {
          ui.practice.hintRevealed += 1;
          render();
        }
        break;
      case 'practice-submit':
        submitPracticeAnswer();
        break;
      case 'practice-next':
        advancePracticeStep();
        break;
      case 'exit-practice':
        exitPracticeSession();
        break;
      case 'refill-hearts':
        if (ui.practice) {
          ui.practice.hearts = MAX_HEARTS;
          showToast('❤️ 5 corazones restaurados.', 'success');
          render();
        }
        break;
      case 'disable-hearts-now':
        appState.vidasActivas = false;
        StorageService.save(appState);
        showToast('Corazones desactivados. Practica sin límites.', 'info');
        render();
        break;
      // Formulario rápido
      case 'open-formula-modal':
        openFormulaModal(target.getAttribute('data-curso-id'), target.getAttribute('data-tema-id'));
        break;
      // Bitácora de errores
      case 'set-error-filter':
        ui.errorFilter = target.getAttribute('data-filter') || 'pendientes';
        render();
        break;
      case 'toggle-error-practice': {
        const ejId = target.getAttribute('data-ej-id');
        ui.activeErrorPracticeId = ui.activeErrorPracticeId === ejId ? null : ejId;
        render();
        break;
      }
      case 'delete-error': {
        const ejId = target.getAttribute('data-ej-id');
        delete appState.errores[ejId];
        if (ui.activeErrorPracticeId === ejId) ui.activeErrorPracticeId = null;
        StorageService.save(appState);
        showToast('Registro eliminado de la bitácora.', 'info');
        render();
        break;
      }
      // Ajustes v3.0
      case 'set-daily-goal': {
        const goal = Number(target.getAttribute('data-goal'));
        if ([20, 50, 100].includes(goal)) {
          appState.metaDiaria = goal;
          StorageService.save(appState);
          showToast(`Meta diaria actualizada a ${goal} XP.`, 'success');
          render();
        }
        break;
      }
      case 'toggle-hearts':
        appState.vidasActivas = !appState.vidasActivas;
        StorageService.save(appState);
        showToast(
          appState.vidasActivas ? 'Corazones activados (5 ❤️ por sesión).' : 'Corazones desactivados.',
          'info'
        );
        render();
        break;
      case 'toggle-view-mode':
        appState.modoVista = appState.modoVista === 'libro' ? 'ruta' : 'libro';
        StorageService.save(appState);
        showToast(
          appState.modoVista === 'libro' ? 'Vista cambiada a Modo Libro 📖.' : 'Vista cambiada a Ruta gamificada 🗺️.',
          'info'
        );
        render();
        break;
      // Respaldo JSON
      case 'export-backup':
        StorageService.exportBackup(appState);
        showToast('Respaldo .json descargado.', 'success');
        break;
      case 'import-backup': {
        const inputFile = document.getElementById('input-import-json');
        if (inputFile) {
          inputFile.value = '';
          inputFile.click();
        }
        break;
      }
      case 'reset-all': {
        if (window.confirm('¿Borrar todo tu progreso, racha y XP locales? Exporta un respaldo .json antes si deseas conservarlo.')) {
          appState = StorageService.createEmptyState();
          StorageService.save(appState);
          ui.hintLevels = {};
          ui.draftAnswers = {};
          ui.lastFeedback = {};
          ui.quizSelections = {};
          ui.quizResult = {};
          ui.activeErrorPracticeId = null;
          showToast('Progreso reiniciado.', 'info');
          render();
        }
        break;
      }
      default:
        break;
    }
  });

  // Búsqueda en vivo sin perder foco + inputs de ejercicios y práctica rápida
  mainEl?.addEventListener('input', (event) => {
    const searchEl = event.target.closest('[data-search-scope]');
    if (searchEl) {
      const scope = searchEl.getAttribute('data-search-scope');
      if (scope === 'global') {
        ui.globalSearch = searchEl.value;
        const container = document.getElementById('global-cursos-results');
        if (container) container.innerHTML = renderCursosListBody();
      } else if (scope === 'course') {
        ui.courseSearch = searchEl.value;
        const curso = findCurso(ui.cursoId);
        const container = document.getElementById('course-chapters-results');
        if (container && curso) container.innerHTML = renderCourseChaptersBody(curso);
      }
      return;
    }

    const practiceInput = event.target.closest('[data-practice-input]');
    if (practiceInput && ui.practice) {
      ui.practice.draft = practiceInput.value;
      return;
    }

    const inputEl = event.target.closest('[data-exercise-input]');
    if (inputEl) {
      ui.draftAnswers[inputEl.getAttribute('data-exercise-input')] = inputEl.value;
    }
  });

  mainEl?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    if (event.target.closest('[data-practice-input]')) {
      event.preventDefault();
      submitPracticeAnswer();
      return;
    }
    const inputEl = event.target.closest('[data-exercise-input]');
    if (inputEl) {
      event.preventDefault();
      inputEl.closest('[data-exercise-card]')?.querySelector('[data-action="submit-exercise"]')?.click();
    }
  });

  // Eventos del Modal de Formulario Rápido
  formulaModalEl?.addEventListener('click', (event) => {
    if (event.target.closest('[data-action="close-formula-modal"]')) {
      closeFormulaModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && formulaModalEl && !formulaModalEl.classList.contains('hidden')) {
      closeFormulaModal();
    }
  });

  // Navegación inferior, marca, HUD y Modo Enfoque
  document.querySelectorAll('#bottom-nav [data-nav]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.getAttribute('data-nav') || 'home'));
  });
  document.getElementById('btn-brand-home')?.addEventListener('click', () => navigate('home'));
  document.getElementById('hud-streak')?.addEventListener('click', () => navigate('progreso'));
  document.getElementById('hud-xp')?.addEventListener('click', () => navigate('progreso'));
  document.getElementById('hud-hearts')?.addEventListener('click', () => navigate('progreso'));

  focusBtnEl?.addEventListener('click', () => {
    setFocusMode(!ui.focusMode);
    showToast(ui.focusMode ? 'Modo enfoque activado.' : 'Modo enfoque desactivado.', 'info');
  });
  exitFocusFabEl?.addEventListener('click', () => setFocusMode(false));

  // Importación de respaldo JSON
  document.getElementById('input-import-json')?.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        appState = StorageService.parseBackup(String(reader.result || ''));
        StorageService.save(appState);
        ui.lastFeedback = {};
        ui.quizResult = {};
        showToast('Respaldo importado correctamente.', 'success');
        render();
      } catch (err) {
        showToast(err.message || 'No se pudo importar el respaldo JSON.', 'error');
      }
    };
    reader.readAsText(file);
  });

  /* =========================================================================
   * 14. ESTADO DE RED, INSTALACIÓN PWA Y ACTUALIZACIÓN SW v3
   * ========================================================================= */
  const syncNetworkBadge = () => {
    const badge = document.getElementById('network-badge');
    const text = document.getElementById('network-badge-text');
    if (!badge || !text) return;
    const online = navigator.onLine;
    badge.classList.toggle('is-offline', !online);
    text.textContent = online ? 'En línea' : 'Offline';
  };

  window.addEventListener('online', () => {
    syncNetworkBadge();
    showToast('Conexión restaurada.', 'success');
  });
  window.addEventListener('offline', () => {
    syncNetworkBadge();
    showToast('Modo offline activo. Tu racha y XP siguen guardándose.', 'warning');
  });

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById('btn-install-pwa');
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installBtn?.classList.remove('hidden');
    installBtn?.classList.add('inline-flex');
  });
  installBtn?.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const { outcome } = await deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') showToast('CivilCUCEI Study instalada.', 'success');
    deferredInstallPrompt = null;
    installBtn.classList.add('hidden');
    installBtn.classList.remove('inline-flex');
  });

  let pendingSwReg = null;
  window.addEventListener('civilcucei:sw-update', (event) => {
    pendingSwReg = event.detail;
    document.getElementById('sw-update-banner')?.classList.remove('hidden');
  });
  document.getElementById('btn-sw-reload')?.addEventListener('click', () => {
    if (pendingSwReg && pendingSwReg.waiting) {
      pendingSwReg.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    window.location.reload();
  });

  // Inicialización
  syncNetworkBadge();
  render();
})();
