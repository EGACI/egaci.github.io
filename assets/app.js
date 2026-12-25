'use strict';

(() => {
  const LANG_KEY = 'egaci-portal-lang';
  const THEME_KEY = 'egaci-portal-theme';
  const SUPPORTED = ['en', 'ar', 'de'];

  const UI = {
    en: {
      pageTitle: 'EGACI — Industrial AI & Reliability Engineering',
      'nav.systems': 'Systems',
      'nav.capabilities': 'Capabilities',
      'nav.roadmap': 'Evolution',
      'nav.contact': 'Contact',
      'hero.badge': 'Platform v1.0 · Continuous Engineering Evolution',
      'hero.title': 'Industrial AI & Reliability Engineering',
      'hero.lead': 'Designing practical, OT-safe digital systems for modern manufacturing: offline-ready CMMS platforms, reliability & OEE analytics, and multilingual engineering tools deployed independently under egaci.tech.',
      'hero.ctaPrimary': 'Explore Live Systems',
      'hero.ctaSecondary': 'GitHub Profile',
      'metrics.systems': 'Standalone Live Systems',
      'metrics.langs': 'Multilingual Architecture',
      'metrics.otVal': 'Read-Only OT',
      'metrics.otLabel': 'Safety-First AI Boundary',
      'metrics.deploy': 'Isolated Repo Deployments',
      'systems.eyebrow': 'Live Engineering Systems',
      'systems.title': 'Featured Platforms',
      'systems.sub': 'Each system runs in its own isolated repository and deploys directly to its dedicated path under egaci.tech.',
      'systems.loading': 'Loading systems...',
      'filter.all': 'All',
      'filter.cmms': 'CMMS & PWA',
      'filter.reliability': 'Reliability & OEE',
      'filter.tooling': 'Industrial Tooling',
      'status.active': 'Active Platform',
      'status.live': 'Live System',
      'action.launch': 'Launch System',
      'cap.eyebrow': 'Core Engineering Pillars',
      'cap.title': 'How These Systems Are Built',
      'cap.c1Title': 'Reliability & OEE Analytics',
      'cap.c1Desc': 'Turning raw downtime logs, shift alarms, and production schedules into actionable MTTR, MTBF, Pareto fault insights, and structured RCA workflows.',
      'cap.c2Title': 'Offline-First Industrial PWAs',
      'cap.c2Desc': 'Installable maintenance workspaces engineered for factory-floor connectivity gaps with local persistence, JSON backups, and strict role governance.',
      'cap.c3Title': 'OT-Safe Industrial AI',
      'cap.c3Desc': 'Diagnostic assistants and RAG pipelines grounded in OEM manuals with zero autonomous PLC/SCADA write access and mandatory human-in-the-loop review.',
      'cap.c4Title': 'Multilingual Shop-Floor UX',
      'cap.c4Desc': 'Purpose-built interfaces supporting international maintenance teams across English, Arabic (native RTL), German, and technical terminology standards.',
      'road.eyebrow': 'Iterative Platform Roadmap',
      'road.title': 'Development Stages',
      'road.sub': 'This platform is designed to evolve continuously as new industrial AI systems mature.',
      'road.s1Tag': 'Stage 1 · Live',
      'road.s1Title': 'Unified Modular Portal',
      'road.s1Desc': 'Trilingual (EN / AR / DE) hub connecting standalone GitHub Pages deployments for EGACI iCMMS, Reliability Intelligence, and Industrial Glossary.',
      'road.s2Tag': 'Stage 2 · Next',
      'road.s2Title': 'Technical Case Studies & Visuals',
      'road.s2Desc': 'Interactive architecture breakdowns, system screenshots, KPI benchmarks, and downloadable engineering profile documentation.',
      'road.s3Tag': 'Stage 3 · Upcoming',
      'road.s3Title': 'Expanded Industrial AI Suite',
      'road.s3Desc': 'Onboarding RAG Maintenance Copilots (n8n + Qdrant), read-only OPC UA edge prototypes, and additional automation utilities.',
      'footer.tagline': 'Industrial AI, Reliability & Smart Maintenance Systems',
      'footer.glossary': 'Industrial Glossary',
      'footer.note': 'Modular GitHub Pages Architecture',
      empty: 'No systems match this filter yet.',
      error: 'Could not load project catalog. Please refresh.',
    },
    ar: {
      pageTitle: 'EGACI — هندسة الذكاء الاصطناعي الصناعي والموثوقية',
      'nav.systems': 'الأنظمة',
      'nav.capabilities': 'القدرات الهندسية',
      'nav.roadmap': 'مراحل التطوير',
      'nav.contact': 'التواصل',
      'hero.badge': 'الإصدار 1.0 · منصة في تطوير هندسي مستمر',
      'hero.title': 'هندسة الذكاء الاصطناعي الصناعي والموثوقية',
      'hero.lead': 'تصميم وبناء أنظمة رقمية عملية وآمنة لبيئات التصنيع الحديثة: منصات إدارة صيانة تعمل دون إنترنت (CMMS PWA)، تحليلات الموثوقية وـ OEE، وأدوات هندسية متعددة اللغات منشورة بشكل مستقل تحت egaci.tech.',
      'hero.ctaPrimary': 'استعرض الأنظمة المباشرة',
      'hero.ctaSecondary': 'حساب GitHub',
      'metrics.systems': 'أنظمة مستقلة قيد التشغيل',
      'metrics.langs': 'بنية متعددة اللغات',
      'metrics.otVal': 'قراءة فقط OT',
      'metrics.otLabel': 'حاجز أمان للذكاء الاصطناعي',
      'metrics.deploy': 'نشر مستقل لكل مشروع',
      'systems.eyebrow': 'الأنظمة الهندسية المباشرة',
      'systems.title': 'المنصات والمشاريع الرئيسية',
      'systems.sub': 'كل نظام يعمل داخل مستودع مستقل ويُنشر مباشرة على مساره المخصص تحت egaci.tech دون دمج الكود في الصفحة الرئيسية.',
      'systems.loading': 'جاري تحميل الأنظمة...',
      'filter.all': 'الكل',
      'filter.cmms': 'CMMS وتطبيقات PWA',
      'filter.reliability': 'الموثوقية و OEE',
      'filter.tooling': 'أدوات صناعية',
      'status.active': 'منصة نشطة',
      'status.live': 'نظام مباشر',
      'action.launch': 'فتح النظام',
      'cap.eyebrow': 'الركائز الهندسية الأساسية',
      'cap.title': 'كيف تُبنى هذه الأنظمة',
      'cap.c1Title': 'تحليلات الموثوقية وكفاءة المعدات (OEE)',
      'cap.c1Desc': 'تحويل بيانات التوقفات وإنذارات الورديات وجداول الإنتاج إلى مؤشرات MTTR و MTBF وتحليلات الأعطال المتكررة ومسارات RCA منظمة.',
      'cap.c2Title': 'تطبيقات صيانة صناعية تعمل أوفلاين (PWA)',
      'cap.c2Desc': 'مساحات عمل قابلة للتثبيت مصممة لبيئة المصانع مع حفظ محلي ونسخ احتياطي JSON وحوكمة دقيقة للصلاحيات.',
      'cap.c3Title': 'ذكاء اصطناعي صناعي آمن لبيئات OT',
      'cap.c3Desc': 'مساعدات تشخيص وأنظمة RAG مستندة إلى كتالوجات المصنّعين (OEM) بدون أي كتابة تلقائية على PLC/SCADA ومع مراجعة بشرية إلزامية.',
      'cap.c4Title': 'تجربة استخدام متعددة اللغات للمصانع',
      'cap.c4Desc': 'واجهات مصممة لفرق الصيانة الدولية تدعم الإنجليزية والعربية (RTL أصلي) والألمانية ومعايير المصطلحات الفنية.',
      'road.eyebrow': 'خارطة التطوير المرحلية',
      'road.title': 'مراحل تطور المنصة',
      'road.sub': 'تم تصميم هذه البوابة لتنمو على مراحل مع تطور المشاريع والأنظمة الصناعية الجديدة.',
      'road.s1Tag': 'المرحلة 1 · مباشر الآن',
      'road.s1Title': 'بوابة موحدة ومرنة',
      'road.s1Desc': 'منصة ثلاثية اللغات (EN / AR / DE) تربط الأنظمة المستقلة: EGACI iCMMS، منصة الموثوقية RMI، والقاموس الصناعي.',
      'road.s2Tag': 'المرحلة 2 · القادم',
      'road.s2Title': 'دراسات حالة تقنية وصور تفاعلية',
      'road.s2Desc': 'إضافة شروحات معمارية مفصّلة، لقطات من الأنظمة، مؤشرات أداء هندسية، وملف تعريفي قابل للتحميل.',
      'road.s3Tag': 'المرحلة 3 · مستقبلاً',
      'road.s3Title': 'توسيع منظومة الذكاء الاصطناعي الصناعي',
      'road.s3Desc': 'ضمّ مساعدات الصيانة المعتمدة على RAG (n8n + Qdrant)، ونماذج OPC UA للقراءة فقط، وأدوات أتمتة إضافية.',
      'footer.tagline': 'أنظمة الذكاء الاصطناعي الصناعي والموثوقية والصيانة الذكية',
      'footer.glossary': 'القاموس الصناعي',
      'footer.note': 'بنية GitHub Pages معيارية ومستقلة',
      empty: 'لا توجد أنظمة مطابقة لهذا التصنيف حالياً.',
      error: 'تعذّر تحميل قائمة الأنظمة. يرجى إعادة تحديث الصفحة.',
    },
    de: {
      pageTitle: 'EGACI — Industrial AI & Reliability Engineering',
      'nav.systems': 'Systeme',
      'nav.capabilities': 'Kompetenzen',
      'nav.roadmap': 'Ausbaustufen',
      'nav.contact': 'Kontakt',
      'hero.badge': 'Plattform v1.0 · Kontinuierliche Weiterentwicklung',
      'hero.title': 'Industrial AI & Reliability Engineering',
      'hero.lead': 'Entwicklung praxisnaher, OT-sicherer Digitalsysteme für die moderne Fertigung: Offline-fähige CMMS-Plattformen, Zuverlässigkeits- & OEE-Analytik sowie mehrsprachige Engineering-Tools unter egaci.tech.',
      'hero.ctaPrimary': 'Live-Systeme entdecken',
      'hero.ctaSecondary': 'GitHub-Profil',
      'metrics.systems': 'Eigenständige Live-Systeme',
      'metrics.langs': 'Mehrsprachige Architektur',
      'metrics.otVal': 'Read-Only OT',
      'metrics.otLabel': 'Sicherheitsgrenze für KI',
      'metrics.deploy': 'Isolierte Repo-Deployments',
      'systems.eyebrow': 'Produktive Engineering-Systeme',
      'systems.title': 'Ausgewählte Plattformen',
      'systems.sub': 'Jedes System läuft in einem eigenen Repository und wird direkt unter seinem dedizierten Pfad auf egaci.tech bereitgestellt.',
      'systems.loading': 'Systeme werden geladen...',
      'filter.all': 'Alle',
      'filter.cmms': 'CMMS & PWA',
      'filter.reliability': 'Zuverlässigkeit & OEE',
      'filter.tooling': 'Industrie-Tools',
      'status.active': 'Aktive Plattform',
      'status.live': 'Live-System',
      'action.launch': 'System öffnen',
      'cap.eyebrow': 'Engineering-Schwerpunkte',
      'cap.title': 'Architekturprinzipien',
      'cap.c1Title': 'Zuverlässigkeit & OEE-Analytik',
      'cap.c1Desc': 'Aufbereitung von Stillstandsdaten, Schichtalarmen und Produktionsplänen in MTTR-, MTBF-, Pareto-Analysen und strukturierte RCA-Prozesse.',
      'cap.c2Title': 'Offline-fähige Industrie-PWAs',
      'cap.c2Desc': 'Installierbare Instandhaltungs-Workspaces für Werkhallen mit lokaler Datenhaltung, JSON-Backups und feingranularem Rollenmodell.',
      'cap.c3Title': 'OT-sichere Industrial AI',
      'cap.c3Desc': 'Diagnose-Assistenten und RAG-Workflows auf Basis von OEM-Handbüchern ohne SPS-/SCADA-Schreibzugriff und mit Human-in-the-Loop-Freigabe.',
      'cap.c4Title': 'Mehrsprachige Shopfloor-UX',
      'cap.c4Desc': 'Oberflächen für internationale Instandhaltungsteams in Englisch, Arabisch (natives RTL), Deutsch und standardisierter Fachterminologie.',
      'road.eyebrow': 'Iterative Entwicklungs-Roadmap',
      'road.title': 'Ausbaustufen der Plattform',
      'road.sub': 'Diese Plattform wächst stufenweise mit jedem neuen Industrial-AI-Projekt.',
      'road.s1Tag': 'Stufe 1 · Live',
      'road.s1Title': 'Modulares Portal',
      'road.s1Desc': 'Dreisprachiger Hub (EN / AR / DE) für die eigenständigen GitHub-Pages-Deployments von EGACI iCMMS, Reliability Intelligence und Industrie-Fachwörterbuch.',
      'road.s2Tag': 'Stufe 2 · Nächster Schritt',
      'road.s2Title': 'Technische Case Studies & Visuals',
      'road.s2Desc': 'Architekturdiagramme, System-Screenshots, KPI-Benchmarks und herunterladbare Profil-Dokumentation.',
      'road.s3Tag': 'Stufe 3 · Geplant',
      'road.s3Title': 'Erweiterte Industrial-AI-Suite',
      'road.s3Desc': 'Einbindung von RAG-Wartungs-Copiloten (n8n + Qdrant), Read-Only-OPC-UA-Edge-Prototypen und weiteren Automatisierungs-Tools.',
      'footer.tagline': 'Industrial AI, Zuverlässigkeit & Smarte Instandhaltung',
      'footer.glossary': 'Industrie-Fachwörterbuch',
      'footer.note': 'Modulare GitHub-Pages-Architektur',
      empty: 'Keine Systeme für diesen Filter gefunden.',
      error: 'Projektkatalog konnte nicht geladen werden. Bitte neu laden.',
    },
  };

  let lang = 'en';
  let activeFilter = 'all';
  let projects = [];

  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && SUPPORTED.includes(saved)) lang = saved;
  } catch {}

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const t = (key) => UI[lang]?.[key] ?? UI.en[key] ?? key;
  const loc = (obj) => (obj && typeof obj === 'object' ? (obj[lang] || obj.en || '') : String(obj ?? ''));

  function applyStaticTranslations() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', isCurrent);
      btn.setAttribute('aria-pressed', String(isCurrent));
    });
  }

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const list = activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter);
    const countEl = document.getElementById('metric-count');
    if (countEl) countEl.textContent = String(projects.length);

    if (!list.length) {
      grid.innerHTML = '<div class="loading-state">' + esc(t('empty')) + '</div>';
      return;
    }

    const arrow = lang === 'ar' ? '&#8598;' : '&#8599;';

    grid.innerHTML = list.map((p) => {
      const statusText = p.status === 'active' ? t('status.active') : t('status.live');
      const highlights = loc(p.highlights) || [];
      return (
        '<article class="project-card" data-accent="' + esc(p.accent || 'cyan') + '">' +
          '<div class="card-top">' +
            '<span class="status-pill"><span class="dot" aria-hidden="true"></span>' + esc(statusText) + '</span>' +
            '<span class="version-pill" dir="ltr">' + esc(p.version || '') + '</span>' +
          '</div>' +
          '<div>' +
            '<h3>' + esc(loc(p.name)) + '</h3>' +
            '<p class="project-sub">' + esc(loc(p.subtitle)) + '</p>' +
          '</div>' +
          '<p class="project-summary">' + esc(loc(p.summary)) + '</p>' +
          '<ul class="project-highlights">' +
            highlights.map((item) => '<li>' + esc(item) + '</li>').join('') +
          '</ul>' +
          '<div class="tag-row">' +
            (p.tags || []).map((tag) => '<span class="tech-tag" dir="ltr">' + esc(tag) + '</span>').join('') +
          '</div>' +
          '<div class="card-footer">' +
            '<span class="path-label" dir="ltr">' + esc(p.pathLabel) + '</span>' +
            '<a class="launch-btn" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">' +
              esc(t('action.launch')) + ' <span aria-hidden="true">' + arrow + '</span>' +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function setLang(next) {
    if (!SUPPORTED.includes(next)) return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch {}
    applyStaticTranslations();
    renderProjects();
  }

  function syncThemeIcon() {
    const icon = document.getElementById('theme-icon');
    const isLight = document.documentElement.dataset.theme === 'light';
    if (icon) icon.innerHTML = isLight ? '&#9790;' : '&#9728;';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isLight ? '#f4f7fb' : '#0b1120');
  }

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    syncThemeIcon();
  }

  async function loadCatalog() {
    try {
      const res = await fetch('./data/projects.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      projects = Array.isArray(data.projects) ? data.projects : [];
      renderProjects();
    } catch {
      const grid = document.getElementById('projects-grid');
      if (grid) grid.innerHTML = '<div class="loading-state">' + esc(t('error')) + '</div>';
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
  });

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.getAttribute('data-filter') || 'all';
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderProjects();
    });
  });

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyStaticTranslations();
  syncThemeIcon();
  loadCatalog();
})();
