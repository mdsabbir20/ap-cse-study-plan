// Assistant Programmer (Petrobangla & KUET) Complete Study Hub — Clean Subject-Wise Architecture
(() => {
  const SESSION_KEY = 'ap_cse_session_v1';
  const REMEMBER_KEY = 'ap_cse_remember_user_v1';
  const SESSION_LAST_ACTIVE_KEY = 'ap_cse_last_active_v1';
  const SESSION_TIMEOUT_MS = 20 * 60 * 1000; // 20 minutes inactivity auto-logout
  const LEGACY_KEY = 'ap_cse_study_plan_v1';
  const AUTH_ACCOUNTS = [
    {
      username: 'sabbir',
      aliases: ['sabbir', 'mdsabbir20', 's.sabbirhossain18@gmail.com'],
      displayName: 'Sabbir Hossain',
      nonItOnly: false,
      allowedSubjects: null,
      // SHA-256 of "sabbir::<password>" (exact & case-insensitive — zero plaintext password in repo)
      passHashes: [
        '9341cc381c939a90d519e20a0530be5af5b2d4fd398abc7350c77ad7bf394653',
        '6ee4d7b9117b5cfaf8caed724431f1232aab53759a1cc746cf82a8efe5e14de6'
      ]
    },
    {
      username: 'mithun',
      aliases: ['mithun', 'mithunkumar', 'mithun.kumar', 'mithun_kumar'],
      displayName: 'Mithun Kumar',
      nonItOnly: true,
      allowedSubjects: ['Bangla', 'English', 'Math', 'GK'],
      // SHA-256 of "mithun::<password>" (exact & case-insensitive — zero plaintext password in repo)
      passHashes: [
        '2864d6827fecf00b22d0eeafa72ae11c02aac974b163b5a50c85aeb366415d67',
        '8498d38e98112688c50358162e26ffaa4205ea729497dcb6ba39f0ac6aa5b755'
      ]
    }
  ];

  function getAccountByUsername(username) {
    return AUTH_ACCOUNTS.find(a => a.username === username) || null;
  }

  function getCurrentAccount() {
    return getAccountByUsername(currentUser);
  }

  function isAuthenticated() {
    return Boolean(getCurrentAccount());
  }

  function isNonItOnly() {
    const acc = getCurrentAccount();
    return Boolean(acc && acc.nonItOnly);
  }

  function isSubjectAllowed(subj) {
    const acc = getCurrentAccount();
    if (!acc || !acc.allowedSubjects) return true;
    return acc.allowedSubjects.includes(subj);
  }

  const PETRO_KUET_TOPIC_RE = /petrobangla|kuet|energy sector/i;
  const PETRO_KUET_BODY_RE = /petrobangla|kuet|bapex|gtcl|titas gas|bgfcl|sgfl|rpgcl|bcmcl|mgmcl|fulbarigate|assistant programmer/i;

  function isPetroKuetSpecific(item) {
    if (!item) return false;
    const topicText = `${item.topic || ''} ${item.chapter || ''} ${item.title || ''} ${item.badge || ''}`;
    if (PETRO_KUET_TOPIC_RE.test(topicText)) return true;
    if (item.subject === 'GK') {
      const body = String(item.q || item.front || item.rule || item.content || '').replace(/^\[[^\]]+\]\s*/, '');
      if (PETRO_KUET_BODY_RE.test(body)) return true;
    }
    return false;
  }

  function formatQuestionText(text) {
    const s = String(text || '');
    if (!isNonItOnly()) return s;
    return s.replace(/^\[[^\]]*(petrobangla|kuet|buet|bapex|gtcl|titas|pgcb|bpdb|desco|ap\b)[^\]]*\]\s*/i, '');
  }

  function getActivePastPapersArchive() {
    if (isNonItOnly() && typeof NONIT_PAST_PAPERS_ARCHIVE !== 'undefined') {
      return NONIT_PAST_PAPERS_ARCHIVE;
    }
    return PAST_PAPERS_ARCHIVE;
  }

  function getAllowedSubjects() {
    return SUBJECT_MODULES.filter(m => isSubjectAllowed(m.id));
  }

  function getAllowedMcqs() {
    return isNonItOnly() ? MCQ_BANK.filter(q => isSubjectAllowed(q.subject) && !isPetroKuetSpecific(q)) : MCQ_BANK;
  }

  function getAllowedWritten() {
    return isNonItOnly() ? WRITTEN_QA_BANK.filter(w => isSubjectAllowed(w.subject) && !isPetroKuetSpecific(w)) : WRITTEN_QA_BANK;
  }

  function getAllowedFlashcards() {
    return isNonItOnly() ? FAST_FLASHCARDS.filter(c => isSubjectAllowed(c.subject) && !isPetroKuetSpecific(c)) : FAST_FLASHCARDS;
  }

  function getAllowedNotes() {
    return isNonItOnly() ? DEEP_NOTES.filter(n => isSubjectAllowed(n.subject) && !isPetroKuetSpecific(n)) : DEEP_NOTES;
  }

  function getAllowedShortcuts() {
    return isNonItOnly() ? SHORTCUTS_DATA.filter(s => isSubjectAllowed(s.subject) && !isPetroKuetSpecific(s)) : SHORTCUTS_DATA;
  }

  function localizeRule(r) {
    if (state.lang === 'bn' && typeof RULES_GK_BN !== 'undefined' && RULES_GK_BN[r.id]) {
      return { ...r, ...RULES_GK_BN[r.id] };
    }
    return r;
  }

  function getAllowedRules() {
    const all = typeof RULES_MASTER_BANK !== 'undefined' ? RULES_MASTER_BANK : [];
    const filtered = isNonItOnly() ? all.filter(r => isSubjectAllowed(r.subject) && !isPetroKuetSpecific(r)) : all;
    return filtered.map(localizeRule);
  }

  function getAllowedSyllabus() {
    if (!isNonItOnly()) return SYLLABUS;
    return SYLLABUS.filter(s => s.track !== 'departmental').map((s, idx) => {
      const cleanTitle = s.title
        .replace(/^\d+\.\s*/, '')
        .replace(/,\s*Energy\s*&\s*ICT/i, ' & Science');
      return {
        ...s,
        title: `${idx + 1}. ${cleanTitle}`,
        topics: s.topics.filter(t => !isPetroKuetSpecific({ topic: t.title, title: t.title, q: `${t.subtopics} ${t.tip}`, subject: 'GK' }))
      };
    });
  }

  function getRoadmapVisibleSlots(dayObj) {
    if (!dayObj || !dayObj.slots) return [];
    return dayObj.slots
      .map((s, idx) => ({ s, idx }))
      .filter(({ s }) => isSubjectAllowed(s.subj) && !isPetroKuetSpecific(s));
  }

  function getRoadmapDayTitle(dayObj) {
    if (!isNonItOnly()) return dayObj.title;
    const vis = getRoadmapVisibleSlots(dayObj);
    return vis.length ? vis.map(({ s }) => topicLabel(s.topic)).join(', ') : 'Non-IT Revision Day';
  }

  function getRoadmapPhaseLabel(phase) {
    if (!isNonItOnly()) return phase;
    return String(phase || '')
      .replace(/Systems & High-Yield/i, 'Core Non-IT Mastery')
      .replace(/Mocks, Written & Viva/i, 'Final Mocks & Revision');
  }

  function cloneObj(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  const DEFAULT_STATE = {
    completedTopics: {},
    starredTopics: {},
    notes: {},
    completedDays: {},
    roadmap30Done: {},
    roadmap30Slots: {},
    roadmap30Study: {},
    roadmap30Test: {},
    writtenDrafts: {},
    streak: { count: 0, lastDate: '' },
    completedPapers: {},
    collapsedPapers: {},
    completedRules: {},
    easyLearnDone: {},
    completedShortcuts: {},
    completedViva: {},
    examDates: { petrobangla: '', kuet: '' },
    theme: 'light',
    lang: 'en',
    collapsedSubjects: {},
    mcqAnswers: {},
    wrongVault: {},
    masteredWritten: {},
    vivaChecks: {},
    readNotes: {},
    collapsedNotes: {},
    memorizedCards: {},
    examHistory: []
  };

  let expiredOnLoad = false;
  let currentUser = loadSession(); // 'sabbir' | 'guest'
  let state = loadState();
  let activePhase = 'all';
  let activeRmWeek = 'all';
  let activeRmSession = null; // { day, slotIdx, mode: 'study' | 'practice', limit: 15 }
  let activePlanView = 'roadmap30'; // 'roadmap30' | 'schedule' | 'syllabus'
  let activeNoteTopicId = null;

  // Past Papers & Completed Archive UI state
  let papersCat = 'all';
  let completedFilter = 'all';

  // Wrong Vault UI state
  let wrongVaultSubj = 'all';
  let vaultRetryPicks = {};

  // Subject Module Workspace state
  let activeModuleSubj = 'CSE';
  let activeModuleSubtab = 'easy';
  let easyChapterFilter = 'all';
  // Dedicated Non-IT Exam Tracks state (NSI, Primary, Headmaster, BCS)
  let activeTrackId = 'nsi';
  let activeTrackSubtab = 'study';
  let trackMcqSubj = 'all';
  let trackMcqStudyMode = false;
  let trackOpenPaper = {};
  let trackShownAns = {};

  // PDF Special Hub state (Clean Book-by-Book Library -> Focused Book Workspace)
  let activePdfBookId = null; // null = Library Grid; otherwise selected book.id
  let activePdfSubtab = 'study';
  let pdfMcqLimit = 20;
  let pdfMcqStudyMode = false;
  let pdfNoteSearch = '';
  const pdfCollapsedNotes = new Set();
  let modRulesChapter = 'all';
  let modRulesStatus = 'all';
  let modRulesSearch = '';
  let flippedCards = {};
  let fcFilter = 'all';
  let fcTopic = 'all';
  let fcSearch = '';
  let fcOrder = null;
  let modScChapter = 'all';
  let modScStatus = 'all';
  let modScSearch = '';
  let modMcqTopic = 'all';
  let modMcqExam = 'all'; // 'all' | 'Petrobangla' | 'KUET'
  let modMcqStatus = 'all';
  let modMcqSearch = '';
  let modMcqLimit = 30;
  let modStudyMode = false;
  let rmStudyMode = false;
  let modNotesSearch = '';
  let openWritten = {};

  // Viva view
  let vivaView = 'all';
  let cseVpCat = 'all';
  let cseVpSearch = '';
  let cseVpShowAll = false;
  const cseVpOpenIds = new Set();

  // Live Timed Mock Exam state
  let activeExam = null;
  let lastExamResult = null;
  let reviewFilter = 'all';

  // Pomodoro Timer state
  let timerMinutes = 25;
  let timerSecondsLeft = timerMinutes * 60;
  let timerInterval = null;

  // Session Timeout state
  let sessionWatcherId = null;
  let lastActivityWrite = 0;
  let sessionWarned = false;

  // Compact Pure-JS SHA-256 (works identically on HTTPS GitHub Pages & offline file://)
  function sha256Hex(ascii) {
    const rightRotate = (v, a) => (v >>> a) | (v << (32 - a));
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = [];
    const k = [];
    let primeCounter = 0;
    const isComposite = {};
    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }
    ascii += '\x80';
    while ((ascii.length % 64) - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldHash = hash.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = hash[0], e = hash[4];
        const temp1 = hash[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (
            w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
            w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))
          ) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash.unshift((temp1 + temp2) | 0);
        hash[4] = (hash[4] + temp1) | 0;
        hash.pop();
      }
      for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (hash[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  // ==================== AUTH, SESSION (20-MIN AUTO LOGOUT) & STORAGE ====================
  function touchSessionActivity(force = false) {
    if (!isAuthenticated()) return;
    const now = Date.now();
    if (!force && now - lastActivityWrite < 10000) return; // throttle writes to 10s
    lastActivityWrite = now;
    sessionWarned = false;
    try {
      sessionStorage.setItem(SESSION_LAST_ACTIVE_KEY, String(now));
    } catch {}
    updateAuthBadgeCountdown();
  }

  function getSessionRemainingMs() {
    if (!isAuthenticated()) return 0;
    try {
      const last = Number(sessionStorage.getItem(SESSION_LAST_ACTIVE_KEY) || 0);
      if (!last) return SESSION_TIMEOUT_MS;
      return Math.max(0, SESSION_TIMEOUT_MS - (Date.now() - last));
    } catch {
      return SESSION_TIMEOUT_MS;
    }
  }

  function updateAuthBadgeCountdown() {
    const acc = getCurrentAccount();
    if (!acc) return;
    const badge = document.getElementById('authStatusBadge');
    if (!badge) return;
    badge.textContent = acc.nonItOnly ? `🟢 ${acc.displayName} (Non-IT)` : `🟢 ${acc.displayName}`;
    badge.title = state.lang === 'bn'
      ? 'সাইন ইন করা আছে (২০ মিনিট নিষ্ক্রিয় থাকলে স্বয়ংক্রিয় লগ আউট)'
      : 'Signed in (auto-logout after 20 min of inactivity)';
  }

  function isRememberedSession() {
    try {
      const rem = localStorage.getItem(REMEMBER_KEY);
      return Boolean(rem && rem === currentUser && getAccountByUsername(rem));
    } catch {
      return false;
    }
  }

  function checkSessionExpiry() {
    if (!isAuthenticated() || isRememberedSession()) return;
    const remMs = getSessionRemainingMs();
    if (remMs <= 0) {
      stopSessionWatcher();
      try { sessionStorage.removeItem(SESSION_LAST_ACTIVE_KEY); } catch {}
      switchUserContext('guest', '🔒 Session expired after 20 min of inactivity. Auto-logged out safely!');
      return;
    }
    if (remMs <= 60000 && !sessionWarned) {
      sessionWarned = true;
      showToast('⚠️ Session expires in <1 min due to inactivity — click or move mouse to stay signed in.');
    }
    updateAuthBadgeCountdown();
  }

  function startSessionWatcher() {
    stopSessionWatcher();
    if (!isAuthenticated()) return;
    touchSessionActivity(true);
    sessionWatcherId = setInterval(checkSessionExpiry, 10000);
  }

  function stopSessionWatcher() {
    if (sessionWatcherId) {
      clearInterval(sessionWatcherId);
      sessionWatcherId = null;
    }
  }

  function loadSession() {
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      const acc = getAccountByUsername(saved);
      if (acc) {
        const last = Number(sessionStorage.getItem(SESSION_LAST_ACTIVE_KEY) || 0);
        const rem = localStorage.getItem(REMEMBER_KEY);
        if (rem !== acc.username && last && (Date.now() - last) >= SESSION_TIMEOUT_MS) {
          sessionStorage.removeItem(SESSION_KEY);
          sessionStorage.removeItem(SESSION_LAST_ACTIVE_KEY);
          expiredOnLoad = true;
          return 'guest';
        }
        if (!last) sessionStorage.setItem(SESSION_LAST_ACTIVE_KEY, String(Date.now()));
        return acc.username;
      }
      const remembered = localStorage.getItem(REMEMBER_KEY);
      const remAcc = getAccountByUsername(remembered);
      if (remAcc) {
        sessionStorage.setItem(SESSION_KEY, remAcc.username);
        sessionStorage.setItem(SESSION_LAST_ACTIVE_KEY, String(Date.now()));
        return remAcc.username;
      }
      return 'guest';
    } catch {
      return 'guest';
    }
  }

  function getActiveStorageKey() {
    const acc = getCurrentAccount();
    return acc ? `ap_cse_user_${acc.username}_v1` : 'ap_cse_guest_v1';
  }

  function loadState() {
    try {
      const key = getActiveStorageKey();
      let raw = localStorage.getItem(key);
      // One-time seamless migration of pre-auth progress into Sabbir's account
      if (!raw && currentUser === 'sabbir') {
        const legacy = localStorage.getItem(LEGACY_KEY);
        if (legacy) {
          localStorage.setItem(key, legacy);
          raw = legacy;
        }
      }
      if (!raw) return cloneObj(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = {
        ...cloneObj(DEFAULT_STATE),
        ...parsed,
        examDates: { ...DEFAULT_STATE.examDates, ...(parsed.examDates || {}) },
        wrongVault: { ...(parsed.wrongVault || {}) }
      };
      // Sync any already-wrong MCQs into wrongVault
      if (typeof MCQ_BANK !== 'undefined') {
        MCQ_BANK.forEach(q => {
          const picked = merged.mcqAnswers[q.id];
          if (picked !== undefined && picked !== q.ans && !merged.wrongVault[q.id]) {
            merged.wrongVault[q.id] = { lastWrong: picked, count: 1, updatedAt: Date.now() };
          }
        });
      }
      return merged;
    } catch {
      return cloneObj(DEFAULT_STATE);
    }
  }

  function showToast(msg) {
    const el = document.getElementById('authToast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.hidden = true; }, 3500);
  }

  function touchStudyStreak() {
    const today = new Date().toISOString().slice(0, 10);
    const s = state.streak || { count: 0, lastDate: '' };
    if (s.lastDate === today) return;
    const yest = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    state.streak = {
      count: s.lastDate === yest ? (s.count || 0) + 1 : 1,
      lastDate: today
    };
    renderStreakBadge();
  }

  function renderStreakBadge() {
    const el = document.getElementById('streakBadge');
    if (!el) return;
    const cnt = (state.streak && state.streak.count) ? state.streak.count : 0;
    el.textContent = `🔥 ${cnt}d`;
    el.title = `Daily Study Streak: ${cnt} day(s) in a row!`;
  }

  function saveState() {
    try {
      localStorage.setItem(getActiveStorageKey(), JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }

  function applyRoleAccessUI() {
    const nonIt = isNonItOnly();
    const isBn = state.lang === 'bn';
    document.documentElement.setAttribute('data-role', nonIt ? 'nonit' : 'full');
    document.querySelectorAll('[data-cse-only]').forEach(el => {
      el.hidden = nonIt;
    });
    document.querySelectorAll('[data-nonit-only]').forEach(el => {
      el.hidden = !nonIt;
    });
    const modBadge = document.getElementById('modulesBadge');
    if (modBadge) modBadge.textContent = String(getAllowedSubjects().length);

    const tabPapersEl = document.querySelector('[data-i18n="tabPapers"]');
    if (tabPapersEl) {
      tabPapersEl.textContent = nonIt ? t('papersTabNonIt') : t('tabPapers');
    }

    const examHeading = document.getElementById('examTabHeading');
    if (examHeading) {
      examHeading.textContent = nonIt
        ? (isBn ? '⏱️ টাইমড লাইভ মক এক্সাম (নন-আইটি জব প্রস্তুতি)' : '⏱️ Timer-Wise Live Mock Exam (Non-IT Job Preparation)')
        : t('examTitle');
    }
    const examAllOpt = document.querySelector('#examCustomSubj option[value="all"]');
    if (examAllOpt) {
      examAllOpt.textContent = nonIt
        ? (isBn ? 'সব ৪টি নন-আইটি বিষয় (মিশ্র)' : 'All 4 Non-IT Subjects (Mixed)')
        : (isBn ? 'সব বিষয় (মিশ্র)' : 'All Subjects (Mixed)');
    }
    const examGkOpt = document.querySelector('#examCustomSubj option[value="GK"]');
    if (examGkOpt) {
      examGkOpt.textContent = nonIt
        ? (isBn ? '🌍 সাধারণ জ্ঞান (GK)' : '🌍 General Knowledge (GK)')
        : (isBn ? '🌍 সাধারণ জ্ঞান ও জ্বালানি' : '🌍 GK & Energy');
    }

    // Dynamic Branding: "Job Preparation" for Non-IT users, "Assistant Programmer (CSE)" otherwise
    document.title = nonIt
      ? 'Job Preparation Hub — Bangla, English, Math & GK'
      : 'Petrobangla & KUET — Assistant Programmer (CSE) Complete Prep Hub';
    document.querySelectorAll('.brand-logo').forEach(el => {
      el.textContent = nonIt ? 'JP' : 'AP';
    });
    const brandTitleEl = document.querySelector('[data-i18n="brandTitle"]');
    if (brandTitleEl) {
      brandTitleEl.textContent = nonIt
        ? (isBn ? 'জব প্রিপারেশন হাব (বাংলা, ইংরেজি, গণিত, জিকে)' : 'Job Preparation Hub')
        : t('brandTitle');
    }
    const brandSubEl = document.querySelector('[data-i18n="brandSub"]');
    if (brandSubEl) {
      brandSubEl.textContent = nonIt
        ? (isBn ? 'বাংলা • ইংরেজি • গণিত • সাধারণ জ্ঞান • নিয়মভিত্তিক গাইড ও মডেল টেস্ট' : 'Bangla • English • Math • GK • Rule-by-Rule Mastery • Timed Mocks')
        : t('brandSub');
    }
    const cheatEyebrow = document.querySelector('#cheatSheetModal .eyebrow');
    if (cheatEyebrow) {
      cheatEyebrow.textContent = nonIt
        ? 'Last-Night Rapid Revision • Job Preparation (Non-IT)'
        : 'Last-Night Rapid Revision • Petrobangla (BUET) & KUET AP';
    }
    const cheatTitle = document.getElementById('cheatModalTitle');
    if (cheatTitle) {
      cheatTitle.textContent = nonIt
        ? '📋 5-Minute Master Formula & Trap Cheat Sheet (Bangla, English, Math, GK)'
        : '📋 5-Minute Master Formula & Trap Cheat Sheet (All 5 Subjects)';
    }
    const cheatGkHeading = document.getElementById('cheatGkHeading');
    if (cheatGkHeading) {
      cheatGkHeading.textContent = nonIt
        ? '🌍 GK — Bangladesh, Constitution & 2024–2026 Current Affairs'
        : '🌍 GK — Petrobangla, KUET, Constitution & 2024–2026 Current Affairs';
    }
    const ppHeroSub = document.getElementById('ppHeroSub');
    if (ppHeroSub) {
      ppHeroSub.textContent = nonIt
        ? (isBn
            ? 'NSI (AD, FO, JFO, Watcher), বাংলাদেশ ব্যাংক, BCS (৪০–৪৬তম), প্রাথমিক সহকারী শিক্ষক, প্রধান শিক্ষক ও NTRCA — বাংলা, English, Math ও GK প্রশ্ন ও সমাধান।'
            : 'NSI (AD, FO, JFO, Watcher), Bangladesh Bank, BCS (40th–46th), Primary Teacher, Headmaster & NTRCA — Bangla, English, Math & GK Q&As.')
        : t('papersSub');
    }
    const planRmSub = document.getElementById('planRoadmapSub');
    if (planRmSub) {
      planRmSub.textContent = nonIt
        ? (isBn
            ? 'Day 1 শেষ করলেই Day 2 আনলক হবে — প্রতিটি দিনে ৪টি বিষয় (বাংলা, English, Math, GK) ভাগ করে দেওয়া আছে!'
            : 'Complete Day 1 to unlock Day 2 — every day splits all 4 subjects (Bangla, English, Math, GK) cleanly!')
        : (isBn
            ? 'Day 1 শেষ করলেই Day 2 আনলক হবে — প্রতিটি দিনে ৫টি বিষয় (CSE, বাংলা, English, Math, GK) ভাগ করে দেওয়া আছে!'
            : 'Complete Day 1 to unlock Day 2 — every day splits all 5 subjects (CSE, Bangla, English, Math, GK) cleanly!');
    }
    const sylSearch = document.getElementById('searchInput');
    if (sylSearch) {
      sylSearch.placeholder = nonIt
        ? 'Search topic, কারক, সন্ধি, Grammar, Profit & Loss, GK...'
        : 'Search topic, SQL, Subnetting, কারক, Pointers, K-Map...';
    }
    const qSearch = document.getElementById('homeQuickSearch');
    if (qSearch && nonIt) {
      qSearch.placeholder = isBn
        ? '🔍 যেকোনো টপিক বা নিয়ম খুঁজো (বাংলা, English, Math, GK)...'
        : '🔍 Quick find any topic or rule (Bangla, English, Math, GK)...';
    }
    const footerP = document.querySelector('footer p');
    if (footerP) {
      if (!footerP.dataset.defaultHtml) footerP.dataset.defaultHtml = footerP.innerHTML;
      footerP.innerHTML = nonIt
        ? 'Built for <strong>Job Preparation (Non-IT)</strong> • Bangla, English, Math &amp; GK • Rule Guides • Shortcuts • Flashcards • Written &amp; Past Papers'
        : footerP.dataset.defaultHtml;
    }

    if (nonIt) {
      if (!isSubjectAllowed(activeModuleSubj)) activeModuleSubj = 'Bangla';
      modMcqExam = 'all';
      ppSource = 'all';
      papersCat = 'all';
      if (ppSubj !== 'all' && !isSubjectAllowed(ppSubj)) ppSubj = 'all';
      if (wrongVaultSubj !== 'all' && !isSubjectAllowed(wrongVaultSubj)) wrongVaultSubj = 'all';
      const examSubjSel = document.getElementById('examCustomSubj');
      if (examSubjSel && examSubjSel.value === 'CSE') examSubjSel.value = 'all';
      const trackSel = document.getElementById('trackFilter');
      if (trackSel && trackSel.value === 'departmental') trackSel.value = 'all';
      const examFilterSel = document.getElementById('examFilter');
      if (examFilterSel) examFilterSel.value = 'all';
      const vivaTab = document.getElementById('tab-viva');
      if (vivaTab && vivaTab.classList.contains('active')) switchTab('dashboard');
      if (activeRmSession) {
        const dObj = typeof THIRTY_DAY_ROADMAP !== 'undefined' && THIRTY_DAY_ROADMAP.find(d => d.day === activeRmSession.day);
        const curSlot = dObj && dObj.slots[activeRmSession.slotIdx];
        if (curSlot && (!isSubjectAllowed(curSlot.subj) || isPetroKuetSpecific(curSlot))) activeRmSession = null;
      }
    } else {
      const tracksTab = document.getElementById('tab-tracks');
      if (tracksTab && tracksTab.classList.contains('active')) switchTab('dashboard');
    }
  }

  function renderAuthUI() {
    const isAuthed = isAuthenticated();
    const badge = document.getElementById('authStatusBadge');
    const actionBtn = document.getElementById('authActionBtn');
    const loginModal = document.getElementById('loginModal');

    document.body.classList.toggle('auth-locked', !isAuthed);

    if (isAuthed) {
      if (badge) {
        badge.className = 'auth-badge authed';
        updateAuthBadgeCountdown();
      }
      if (actionBtn) {
        actionBtn.className = 'btn btn-ghost btn-sm';
        actionBtn.textContent = t('signOutBtn');
      }
      if (loginModal) loginModal.hidden = true;
    } else {
      if (badge) {
        badge.className = 'auth-badge guest';
        badge.textContent = '🔒 Signed Out';
      }
      if (actionBtn) {
        actionBtn.className = 'btn btn-primary btn-sm';
        actionBtn.textContent = t('signInBtn');
      }
      openLoginModal();
    }
    applyRoleAccessUI();
  }

  function openLoginModal() {
    const err = document.getElementById('loginErrorMsg');
    if (err) err.hidden = true;
    const pwd = document.getElementById('loginPassword');
    if (pwd) pwd.value = '';
    const modal = document.getElementById('loginModal');
    if (modal) modal.hidden = false;
    const usr = document.getElementById('loginUsername');
    if (usr) usr.focus();
  }

  function closeLoginModal() {
    if (!isAuthenticated()) return;
    const modal = document.getElementById('loginModal');
    if (modal) modal.hidden = true;
  }

  function switchUserContext(userMode, customToastMsg = '', rememberMe = null) {
    currentUser = userMode;
    const acc = getCurrentAccount();
    try {
      if (acc) {
        sessionStorage.setItem(SESSION_KEY, acc.username);
        sessionStorage.setItem(SESSION_LAST_ACTIVE_KEY, String(Date.now()));
        if (rememberMe === true) localStorage.setItem(REMEMBER_KEY, acc.username);
        else if (rememberMe === false) localStorage.removeItem(REMEMBER_KEY);
      } else {
        sessionStorage.removeItem(SESSION_KEY);
        sessionStorage.removeItem(SESSION_LAST_ACTIVE_KEY);
        localStorage.removeItem(REMEMBER_KEY);
      }
    } catch {}
    if (acc) startSessionWatcher();
    else stopSessionWatcher();

    state = loadState();
    vaultRetryPicks = {};
    flippedCards = {};
    applyTheme();
    applyLanguage();
    renderDashboard();
    renderNonItTracksWorkspace();
    renderPdfSpecialHub();
    renderSubjectModuleWorkspace();
    renderPastPapers();
    renderCompletedArchive();
    renderWrongVault();
    renderRoadmap30();
    renderPlan();
    renderSyllabus();
    populateCustomExamTopics();
    renderExamHistory();
    renderVivaPractical();
    renderResources();
    if (acc) switchTab('dashboard');
    showToast(customToastMsg || (acc
      ? `✅ Welcome back, ${acc.displayName}!${acc.nonItOnly ? ' (Non-IT Mode: Bangla, English, Math, GK)' : ' Auto-logout active (20 min idle).'}`
      : '🔒 Signed out. Please sign in to continue.'));
  }

  function recordWrongAnswer(qId, wrongOptIdx) {
    const prev = state.wrongVault[qId];
    state.wrongVault[qId] = {
      lastWrong: wrongOptIdx,
      count: prev ? prev.count + 1 : 1,
      updatedAt: Date.now()
    };
  }

  // ==================== DETAILED MCQ FEEDBACK RENDERER ====================
  function renderMCQFeedback(q, picked, isStudyOnly = false, inVault = false) {
    const letters = ['A', 'B', 'C', 'D'];
    const correctLetter = letters[q.ans];
    const correctText = q.options[q.ans];

    if (picked === undefined && isStudyOnly) {
      return `
        <div class="mcq-feedback is-study">
          <div class="mcq-verdict-title">📖 Study Mode — সঠিক উত্তর (Correct Answer)</div>
          <div class="mcq-right-line">✅ (${correctLetter}) ${escapeHtml(correctText)}</div>
          <div class="mcq-why-line"><strong>কেন এটি সঠিক (Details):</strong> ${escapeHtml(q.exp)}</div>
        </div>
      `;
    }

    if (picked === q.ans) {
      return `
        <div class="mcq-feedback is-correct">
          <div class="mcq-verdict-title">✅ সঠিক উত্তর! (Correct!)</div>
          <div class="mcq-right-line">আপনার উত্তর: (${correctLetter}) ${escapeHtml(correctText)}</div>
          <div class="mcq-why-line"><strong>কেন এটি সঠিক (Explanation):</strong> ${escapeHtml(q.exp)}</div>
        </div>
      `;
    }

    const wrongLetter = letters[picked];
    const wrongText = q.options[picked] || '';
    return `
      <div class="mcq-feedback is-wrong">
        <div class="mcq-verdict-title">❌ ভুল উত্তর! (Wrong Answer)</div>
        <div>আপনি দিয়েছেন: <strong>(${wrongLetter}) ${escapeHtml(wrongText)}</strong></div>
        <div class="mcq-right-line">✅ সঠিক উত্তর (Right Answer): (${correctLetter}) ${escapeHtml(correctText)}</div>
        <div class="mcq-why-line"><strong>কেন (${correctLetter}) সঠিক (Details):</strong> ${escapeHtml(q.exp)}</div>
        ${!inVault ? '<div class="mcq-vault-note">📌 Auto-saved to <strong>❌ Wrong Vault</strong> so you can re-practice this mistake later!</div>' : ''}
      </div>
    `;
  }

  function t(key) {
    const lang = state.lang === 'bn' ? 'bn' : 'en';
    if (typeof I18N_UI === 'undefined') return key;
    return (I18N_UI[lang] && I18N_UI[lang][key]) || (I18N_UI.en && I18N_UI.en[key]) || key;
  }

  function subjLabel(id) {
    if (id === 'GK' && isNonItOnly()) return t('gkNonItName');
    const lang = state.lang === 'bn' ? 'bn' : 'en';
    if (typeof I18N_UI !== 'undefined' && I18N_UI[lang] && I18N_UI[lang].subjNames && I18N_UI[lang].subjNames[id]) {
      return I18N_UI[lang].subjNames[id];
    }
    return id === 'Bangla' ? 'বাংলা' : id;
  }

  function topicLabel(topic) {
    if (state.lang !== 'bn' || typeof TOPIC_BN_MAP === 'undefined') return topic;
    return TOPIC_BN_MAP[topic] || topic;
  }

  function normalizeTopics() {
    if (typeof TOPIC_NORMALIZE_MAP === 'undefined') return;
    if (typeof MCQ_BANK !== 'undefined') {
      MCQ_BANK.forEach(q => {
        if (TOPIC_NORMALIZE_MAP[q.topic]) q.topic = TOPIC_NORMALIZE_MAP[q.topic];
      });
    }
    if (typeof RULES_MASTER_BANK !== 'undefined') {
      RULES_MASTER_BANK.forEach(r => {
        if (TOPIC_NORMALIZE_MAP[r.chapter]) r.chapter = TOPIC_NORMALIZE_MAP[r.chapter];
      });
    }
  }

  function applyLanguage() {
    const lang = state.lang === 'bn' ? 'bn' : 'en';
    document.documentElement.lang = lang;
    document.querySelectorAll('#langSwitch .lang-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const val = t(el.dataset.i18n);
      if (val) el.textContent = val;
    });
    const guestTxt = document.getElementById('guestBannerText');
    if (guestTxt) guestTxt.innerHTML = t('guestBannerText');
    const qSearch = document.getElementById('homeQuickSearch');
    if (qSearch) qSearch.placeholder = t('homeQuickSearchPh');
    applyTheme();
    renderAuthUI();
    if (window.StudyAIAssistant) window.StudyAIAssistant.refreshUI();
    if (window.applyFullBilingualUI) window.applyFullBilingualUI(lang);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getAllTopics() {
    return getAllowedSyllabus().flatMap(subj =>
      subj.topics.map(t => ({ ...t, track: subj.track, subjectId: subj.id, subjectTitle: subj.title }))
    );
  }

  function cryptoRandFloat() {
    try {
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const buf = new Uint32Array(1);
        crypto.getRandomValues(buf);
        return buf[0] / 4294967296;
      }
    } catch {}
    return Math.random();
  }

  function shuffleArr(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(cryptoRandFloat() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getRecentExamKey() {
    return `ap_cse_recent_exam_qids_${currentUser}_v3`;
  }
  function getRecentExamTextKey() {
    return `ap_cse_recent_exam_qtxt_${currentUser}_v3`;
  }
  function getLastExamIdsKey() {
    return `ap_cse_last_exam_qids_${currentUser}_v3`;
  }
  function normalizeQuestionKey(q) {
    return String((q && q.q) || '')
      .replace(/^\[[^\]]+\]\s*/, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }
  function getQuestionStem(q) {
    return normalizeQuestionKey(q)
      .replace(/[0-9০-৯]+(?:\.[0-9০-৯]+)?/g, '#')
      .replace(/"[^"]*"|'[^']*'|‘[^’]*’/g, '"*"')
      .slice(0, 48);
  }
  function getRecentExamIds() {
    try { return JSON.parse(localStorage.getItem(getRecentExamKey()) || '[]'); } catch { return []; }
  }
  function getRecentExamTexts() {
    try { return JSON.parse(localStorage.getItem(getRecentExamTextKey()) || '[]'); } catch { return []; }
  }
  function getLastExamIds() {
    try { return JSON.parse(localStorage.getItem(getLastExamIdsKey()) || '[]'); } catch { return []; }
  }
  function rememberExamQuestions(qs) {
    try {
      const ids = qs.map(q => q.id).filter(Boolean);
      const texts = qs.map(normalizeQuestionKey).filter(Boolean);
      const mergedIds = [...new Set([...ids, ...getRecentExamIds()])].slice(0, 16000);
      const mergedTexts = [...new Set([...texts, ...getRecentExamTexts()])].slice(0, 16000);
      localStorage.setItem(getRecentExamKey(), JSON.stringify(mergedIds));
      localStorage.setItem(getRecentExamTextKey(), JSON.stringify(mergedTexts));
      localStorage.setItem(getLastExamIdsKey(), JSON.stringify(ids));
    } catch {}
  }

  function dedupQuestionPool(pool) {
    const seen = new Set();
    const unique = [];
    for (const q of shuffleArr(pool)) {
      const tk = normalizeQuestionKey(q);
      if (tk && seen.has(tk)) continue;
      if (tk) seen.add(tk);
      unique.push(q);
    }
    return unique;
  }

  function pickDiverseFromList(list, count, usedStems) {
    const picked = [];
    const overflow = [];
    for (const q of shuffleArr(list)) {
      if (picked.length >= count) break;
      const stem = getQuestionStem(q);
      if (!usedStems.has(stem)) {
        usedStems.add(stem);
        picked.push(q);
      } else {
        overflow.push(q);
      }
    }
    for (const q of overflow) {
      if (picked.length >= count) break;
      picked.push(q);
    }
    return picked;
  }

  function pickDynamicQuestions(pool, count, fallbackPool = null) {
    const uniquePool = dedupQuestionPool(pool);
    const recentIds = new Set(getRecentExamIds());
    const recentTexts = new Set(getRecentExamTexts());
    const lastIds = new Set(getLastExamIds());

    // 1. Strictly unseen questions from primary pool (never seen in previous attempts)
    const unseen = uniquePool.filter(q => !recentIds.has(q.id) && !recentTexts.has(normalizeQuestionKey(q)));
    const unseenReal = unseen.filter(q => !String(q.id || '').includes('15k'));
    const unseenGen = unseen.filter(q => String(q.id || '').includes('15k'));

    const usedStems = new Set();
    const chosen = [];

    const realTarget = Math.min(unseenReal.length, Math.ceil(count * 0.75));
    chosen.push(...pickDiverseFromList(unseenReal, realTarget, usedStems));
    if (chosen.length < count) {
      chosen.push(...pickDiverseFromList(unseenGen, count - chosen.length, usedStems));
    }
    if (chosen.length < count) {
      const chosenIds = new Set(chosen.map(q => q.id));
      const remUnseen = unseen.filter(q => !chosenIds.has(q.id));
      chosen.push(...pickDiverseFromList(remUnseen, count - chosen.length, usedStems));
    }

    // 2. If primary pool has no more unseen questions, seamlessly expand to fresh unseen questions from fallbackPool (same subject / full bank) so NO question repeats!
    if (chosen.length < count && Array.isArray(fallbackPool) && fallbackPool.length) {
      const chosenIds = new Set(chosen.map(q => q.id));
      const chosenTexts = new Set(chosen.map(normalizeQuestionKey));
      const fbUnseen = dedupQuestionPool(fallbackPool).filter(q =>
        !chosenIds.has(q.id) &&
        !recentIds.has(q.id) &&
        !recentTexts.has(normalizeQuestionKey(q)) &&
        !chosenTexts.has(normalizeQuestionKey(q))
      );
      const fbReal = fbUnseen.filter(q => !String(q.id || '').includes('15k'));
      const fbGen = fbUnseen.filter(q => String(q.id || '').includes('15k'));
      const need = count - chosen.length;
      const fbRealTarget = Math.min(fbReal.length, Math.ceil(need * 0.75));
      chosen.push(...pickDiverseFromList(fbReal, fbRealTarget, usedStems));
      if (chosen.length < count) {
        chosen.push(...pickDiverseFromList(fbGen, count - chosen.length, usedStems));
      }
      if (chosen.length < count) {
        const cIds = new Set(chosen.map(q => q.id));
        chosen.push(...pickDiverseFromList(fbUnseen.filter(q => !cIds.has(q.id)), count - chosen.length, usedStems));
      }
    }

    // 3. Only if BOTH primary and fallback unseen pools are 100% exhausted, recycle while STILL avoiding the immediately previous exam!
    if (chosen.length < count) {
      const chosenIds = new Set(chosen.map(q => q.id));
      const notInLast = uniquePool.filter(q => !chosenIds.has(q.id) && !lastIds.has(q.id));
      chosen.push(...pickDiverseFromList(notInLast, count - chosen.length, usedStems));
    }
    if (chosen.length < count) {
      const chosenIds = new Set(chosen.map(q => q.id));
      const rest = uniquePool.filter(q => !chosenIds.has(q.id));
      chosen.push(...shuffleArr(rest).slice(0, count - chosen.length));
    }

    return shuffleArr(chosen).slice(0, count);
  }

  function randomizeExamQuestion(q) {
    const indexed = q.options.map((text, origIdx) => ({ text, origIdx }));
    const shuffled = shuffleArr(indexed);
    return {
      ...q,
      options: shuffled.map(x => x.text),
      ans: shuffled.findIndex(x => x.origIdx === q.ans),
      _origMap: shuffled.map(x => x.origIdx)
    };
  }

  // ==================== THEME & NAVIGATION ====================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('themeToggleBtn').textContent = state.theme === 'dark' ? t('themeLight') : t('themeDark');
  }

  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.drawer-link[data-drawer-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.drawerTab === tabName);
    });
    const moreBtn = document.getElementById('navMoreBtn');
    const moreMenu = document.getElementById('navMoreMenu');
    if (moreBtn && moreMenu) {
      const inMore = Boolean(moreMenu.querySelector(`.tab-btn[data-tab="${tabName}"]`));
      moreBtn.classList.toggle('active', inMore);
      moreMenu.hidden = true;
      moreBtn.setAttribute('aria-expanded', 'false');
    }
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openSubjectModule(subjId, subtab = 'rules') {
    activeModuleSubj = isSubjectAllowed(subjId) ? subjId : (getAllowedSubjects()[0]?.id || 'Bangla');
    activeModuleSubtab = subtab;
    modRulesChapter = 'all';
    modRulesStatus = 'all';
    modRulesSearch = '';
    modMcqTopic = 'all';
    modMcqStatus = 'all';
    modMcqSearch = '';
    modMcqLimit = 30;
    modNotesSearch = '';
    fcOrder = null;
    renderSubjectModuleWorkspace();
    switchTab('modules');
  }

  function openTrackWorkspace(trackId, subtab = 'study') {
    if (!isNonItOnly() || typeof NONIT_TRACK_STUDY_GUIDES === 'undefined') return;
    if (NONIT_TRACK_STUDY_GUIDES[trackId]) activeTrackId = trackId;
    activeTrackSubtab = subtab;
    trackMcqSubj = 'all';
    renderNonItTracksWorkspace();
    switchTab('tracks');
  }

  function renderHomeNonItTracks() {
    const container = document.getElementById('homeNonItTracks');
    if (!container || !isNonItOnly() || typeof NONIT_TRACK_STUDY_GUIDES === 'undefined') return;
    const allAllowedMcqs = getAllowedMcqs();
    const archive = getActivePastPapersArchive();
    const tracks = Object.values(NONIT_TRACK_STUDY_GUIDES);
    container.innerHTML = tracks.map(tr => {
      const trackMcqs = allAllowedMcqs.filter(q => tr.sourceRe.test(q.q));
      const trackPapers = archive.filter(p => p.category === tr.paperCat);
      return `
        <div class="subj-mod-card" style="--mod-accent:${tr.accent}; text-align:left; cursor:default;">
          <div class="subj-mod-top">
            <div class="subj-mod-icon">${tr.icon}</div>
            <span class="badge badge-nondept">${escapeHtml(tr.tag)}</span>
          </div>
          <h3>${escapeHtml(tr.shortTitle)}</h3>
          <p class="muted small">${escapeHtml(tr.desc)}</p>
          <div class="subj-mod-meta" style="margin-top:8px;">
            📖 ${tr.guides.length} Guides • 📜 ${trackPapers.length} Papers • ❓ ${trackMcqs.length} Track MCQs
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">
            <button class="btn btn-sm btn-primary" data-open-track="${tr.id}:study">📖 Study</button>
            <button class="btn btn-sm btn-ghost" data-open-track="${tr.id}:practice">❓ Practice</button>
            <button class="btn btn-sm btn-ghost" data-open-track="${tr.id}:test">⏱️ Test</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderNonItTracksWorkspace() {
    if (!isNonItOnly() || typeof NONIT_TRACK_STUDY_GUIDES === 'undefined') return;
    const tracks = Object.values(NONIT_TRACK_STUDY_GUIDES);
    const tr = NONIT_TRACK_STUDY_GUIDES[activeTrackId] || tracks[0];
    const allAllowedMcqs = getAllowedMcqs();
    const trackMcqs = allAllowedMcqs.filter(q => tr.sourceRe.test(q.q));
    const trackPapers = getActivePastPapersArchive().filter(p => p.category === tr.paperCat);

    const switcher = document.getElementById('trackSwitcherBar');
    if (switcher) {
      switcher.innerHTML = tracks.map(t => `
        <button class="subj-switch-btn ${t.id === tr.id ? 'active' : ''}" data-switch-track="${t.id}">
          <span>${t.icon}</span> <span>${escapeHtml(t.shortTitle)}</span>
        </button>
      `).join('');
    }

    const banner = document.getElementById('activeTrackBanner');
    if (banner) {
      banner.innerHTML = `
        <div>
          <span class="eyebrow">${escapeHtml(tr.tag)}</span>
          <h2>${tr.icon} ${escapeHtml(tr.title)}</h2>
          <p class="muted small">${escapeHtml(tr.desc)}</p>
          <div class="module-banner-stats">
            <span class="badge badge-day">📖 Study Guides: ${tr.guides.length}</span>
            <span class="badge badge-nondept">📜 Solved Papers: ${trackPapers.length}</span>
            <span class="badge badge-written">❓ Track MCQs: ${trackMcqs.length}</span>
          </div>
        </div>
        <div class="module-banner-actions">
          <button class="btn btn-primary" data-track-full-mock="${tr.mockType}">⏱️ Start Full ${escapeHtml(tr.shortTitle)} Mock</button>
        </div>
      `;
    }

    document.querySelectorAll('#trackSubtabsBar .subtab-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.trackSubtab === activeTrackSubtab);
    });

    const stage = document.getElementById('trackStage');
    if (!stage) return;

    if (activeTrackSubtab === 'study') {
      stage.innerHTML = `
        <div class="card" style="margin-bottom:16px; border-left:4px solid ${tr.accent};">
          <h3>🎯 Exam Blueprint &amp; Cut-Off Strategy</h3>
          <ul class="routine-list" style="margin-top:8px;">
            ${tr.blueprint.map(b => `<li><span class="dot green"></span><span>${escapeHtml(b)}</span></li>`).join('')}
          </ul>
        </div>
        <h3 class="section-heading">📖 ${escapeHtml(tr.shortTitle)} — High-Yield Study Guides</h3>
        <div class="shortcuts-grid" style="margin-bottom:20px;">
          ${tr.guides.map(g => `
            <article class="shortcut-card">
              <span class="badge badge-day">${escapeHtml(g.badge)}</span>
              <h4>${escapeHtml(g.title)}</h4>
              <pre>${escapeHtml(g.content)}</pre>
            </article>
          `).join('')}
        </div>
        <h3 class="section-heading">📜 ${escapeHtml(tr.shortTitle)} — Solved Previous Exam Papers (${trackPapers.length})</h3>
        <div class="qa-list">
          ${trackPapers.map(p => {
            const isOpen = !!trackOpenPaper[p.id];
            return `
              <article class="pp-paper-card ${isOpen ? 'open' : ''}">
                <div class="pp-paper-head" data-track-paper-open="${p.id}">
                  <div class="pp-year-badge">${p.year}</div>
                  <div class="pp-paper-title">
                    <h3>${escapeHtml(p.org)}</h3>
                    <p class="muted small">${escapeHtml(p.authority)} • ${p.questions.length} Solved Qs</p>
                  </div>
                  <div class="pp-paper-right"><span class="pp-chevron">${isOpen ? '▲' : '▼'}</span></div>
                </div>
                ${isOpen ? `
                  <div class="pp-paper-body">
                    <ol class="pp-q-list">
                      ${p.questions.map((item, i) => {
                        const k = `${p.id}-${i}`;
                        const shown = !!trackShownAns[k];
                        return `
                          <li class="pp-q-item">
                            <div class="pp-q-top"><span class="badge badge-day">${escapeHtml(item.type)}</span></div>
                            <div class="pp-q-text">${escapeHtml(item.q)}</div>
                            ${shown ? `<div class="pp-ans-box"><strong>✅ Answer:</strong> ${escapeHtml(item.a)}</div>` : ''}
                            <button class="btn btn-sm ${shown ? 'btn-ghost' : 'btn-primary'}" data-track-ans="${k}">${shown ? '🙈 Hide Answer' : '👁 Show Answer'}</button>
                          </li>
                        `;
                      }).join('')}
                    </ol>
                  </div>
                ` : ''}
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (activeTrackSubtab === 'practice') {
      const subjs = ['all', 'Bangla', 'English', 'Math', 'GK'];
      const filtered = trackMcqSubj === 'all' ? trackMcqs : trackMcqs.filter(q => q.subject === trackMcqSubj);
      const letters = ['A', 'B', 'C', 'D'];
      stage.innerHTML = `
        <div class="card qa-toolbar" style="margin-bottom:14px;">
          <div class="qa-controls-row">
            <div class="phase-pills">
              ${subjs.map(s => {
                const cnt = s === 'all' ? trackMcqs.length : trackMcqs.filter(q => q.subject === s).length;
                const lbl = s === 'all' ? `All (${cnt})` : `${PP_SUBJ_LABEL[s]} (${cnt})`;
                return `<button class="pill ${trackMcqSubj === s ? 'active' : ''}" data-track-mcq-subj="${s}">${lbl}</button>`;
              }).join('')}
            </div>
            <label class="toggle-inline">
              <input type="checkbox" id="trackStudyModeCheck" ${trackMcqStudyMode ? 'checked' : ''} /> 📖 Show all answers
            </label>
          </div>
        </div>
        <div class="qa-list">
          ${filtered.length ? filtered.map((q, idx) => {
            const picked = state.mcqAnswers[q.id];
            const revealed = picked !== undefined || trackMcqStudyMode;
            return `
              <article class="mcq-card">
                <div class="mcq-head">
                  <div class="badges">
                    <span class="badge badge-written">📜 ${escapeHtml(mcqSourceTag(q))}</span>
                    <span class="badge badge-mcq">${escapeHtml(PP_SUBJ_LABEL[q.subject] || q.subject)} • ${escapeHtml(topicLabel(q.topic))}</span>
                  </div>
                  <span class="muted small">Q#${idx + 1} / ${filtered.length}</span>
                </div>
                <div class="mcq-q">${escapeHtml(mcqTextWithoutTag(q))}</div>
                <div class="mcq-options">
                  ${q.options.map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (revealed) {
                      if (oi === q.ans) cls += ' correct';
                      else if (picked === oi) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-track-mcq-id="${q.id}" data-opt-idx="${oi}"><strong>${letters[oi]}.</strong> ${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${revealed ? renderMCQFeedback(q, picked, trackMcqStudyMode && picked === undefined, false) : ''}
              </article>
            `;
          }).join('') : '<div class="card empty-state"><p>এই subject-এ কোনো প্রশ্ন নেই — "All" সিলেক্ট করো।</p></div>'}
        </div>
      `;
    } else {
      stage.innerHTML = `
        <div class="preset-exam-grid" style="margin-bottom:18px;">
          <div class="preset-card">
            <div class="badges"><span class="badge badge-nondept">Full Exam Pattern</span><span class="badge badge-high">Timed</span></div>
            <h4>${tr.icon} Full ${escapeHtml(tr.shortTitle)} Mock Test</h4>
            <p class="muted small">Complete exam-hall simulation with timer, negative marking &amp; instant analytics.</p>
            <button class="btn btn-primary" data-track-full-mock="${tr.mockType}">▶ Start Full Mock</button>
          </div>
          <div class="preset-card">
            <div class="badges"><span class="badge badge-written">Latest &amp; Previous Qs</span><span class="badge badge-high">-0.25 Neg</span></div>
            <h4>⚡ ${escapeHtml(tr.shortTitle)} Dedicated Question Drill (${Math.min(25, trackMcqs.length)} Qs)</h4>
            <p class="muted small">Strictly from ${escapeHtml(tr.shortTitle)} latest &amp; previous exam questions • 20 Minutes.</p>
            <button class="btn btn-primary" data-track-drill="${tr.id}">▶ Start Track Drill</button>
          </div>
        </div>
        <div class="card">
          <h3>🎯 Subject-Wise 10-Min Mini Tests (15 Qs Each)</h3>
          <p class="muted small" style="margin-bottom:12px;">প্রতিটি বিষয় আলাদাভাবে দ্রুত প্র্যাকটিস ও টেস্ট দাও:</p>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            ${['Bangla', 'English', 'Math', 'GK'].map(s => `
              <button class="btn btn-ghost" data-track-subj-test="${s}">${PP_SUBJ_LABEL[s]} Mini-Test (15 Qs • 10m)</button>
            `).join('')}
          </div>
        </div>
      `;
    }
  }

  // ==================== PDF SPECIAL HUB (BOOK-BY-BOOK LIBRARY -> STUDY • PRACTICE • DYNAMIC EXAM) ====================
  function getAllowedPdfBooks() {
    const all = typeof PDF_BOOKS !== 'undefined' ? PDF_BOOKS : [];
    return isNonItOnly() ? all.filter(b => !b.cseOnly) : all;
  }

  function getAllowedPdfMcqs() {
    const all = typeof PDF_SPECIAL_MCQS !== 'undefined' ? PDF_SPECIAL_MCQS : [];
    return isNonItOnly() ? all.filter(q => isSubjectAllowed(q.subject) && !isPetroKuetSpecific(q)) : all;
  }

  function formatPdfChipHtml(rawSegment) {
    const seg = rawSegment.trim();
    if (!seg) return '';
    const sepMatch = seg.match(/\s*(↔|⇒|→|=|>)\s*/);
    if (sepMatch && sepMatch.index > 0 && sepMatch.index < seg.length - 1) {
      const lhs = seg.slice(0, sepMatch.index).trim();
      const op = sepMatch[1];
      const rhs = seg.slice(sepMatch.index + sepMatch[0].length).trim();
      if (lhs && rhs) {
        return `<span class="pdf-fact-chip"><strong class="pdf-chip-key">${escapeHtml(lhs)}</strong><span class="pdf-chip-op">${escapeHtml(op)}</span><span class="pdf-chip-val">${escapeHtml(rhs)}</span></span>`;
      }
    }
    return `<span class="pdf-fact-chip"><span class="pdf-chip-val">${escapeHtml(seg)}</span></span>`;
  }

  function renderRichPdfNoteContent(content, accent, query = '') {
    const qLower = query.trim().toLowerCase();
    const rawLines = String(content || '').split('\n');
    const blocks = [];
    let i = 0;

    while (i < rawLines.length) {
      const line = rawLines[i].trim();
      if (!line) { i++; continue; }

      // 1. ASCII Pipe Table Detection (Header + ---+--- separator + rows)
      if (line.includes('|') && i + 1 < rawLines.length && /^[-+|=\s]+$/.test(rawLines[i + 1].trim()) && rawLines[i + 1].includes('-')) {
        const headers = line.split('|').map(c => c.trim()).filter(Boolean);
        i += 2;
        const rows = [];
        while (i < rawLines.length && rawLines[i].includes('|')) {
          const rLine = rawLines[i].trim();
          if (/^[-+|=\s]+$/.test(rLine)) { i++; continue; }
          const cells = rLine.split('|').map(c => c.trim());
          if (!qLower || rLine.toLowerCase().includes(qLower)) {
            rows.push(cells);
          }
          i++;
        }
        blocks.push({ type: 'table', headers, rows });
        continue;
      }

      // 2. Section Divider Header
      if (/^(={2,}|-{3,}|🔹|📌|✅|⚡|📘|📖|🧮|🌍|🌐|📊)/.test(line) && !line.startsWith('•') && (line.endsWith('===') || line.endsWith('---') || !line.includes('|'))) {
        const cleanTitle = line.replace(/^[=\-\s]+|[=\-\s]+$/g, '').trim();
        if (cleanTitle.length > 0 && cleanTitle.length <= 85 && !/^[0-9০-৯]+\./.test(cleanTitle)) {
          blocks.push({ type: 'section', title: cleanTitle });
          i++;
          continue;
        }
      }

      // 3. Bullet or Numbered Study Point (+ attach indented or '- ' sub-lines)
      const isItemStart = /^[•●▸▪]/.test(line) || /^[0-9০-৯]+[\.\)]\s/.test(line) || /^Rule\s*\d+/i.test(line);
      const cleanMain = line.replace(/^[•●▸▪]\s*/, '').trim();
      const subLines = [];
      i++;
      while (i < rawLines.length) {
        const nextRaw = rawLines[i];
        const nextTrim = nextRaw.trim();
        if (!nextTrim) break;
        const isNextSub = /^[-–—]\s+/.test(nextTrim) || /^\s{2,}/.test(nextRaw) || /^(উদাহরণ|Example|Note|বিঃদ্রঃ|সতর্কতা)/i.test(nextTrim);
        const isNextHeader = nextTrim.includes('|') && i + 1 < rawLines.length && /^[-+|=\s]+$/.test(rawLines[i + 1].trim());
        if (isNextSub && !isNextHeader) {
          subLines.push(nextTrim.replace(/^[-–—]\s+/, '').trim());
          i++;
        } else {
          break;
        }
      }

      const fullText = `${cleanMain} ${subLines.join(' ')}`.toLowerCase();
      if (!qLower || fullText.includes(qLower)) {
        blocks.push({ type: isItemStart ? 'point' : 'paragraph', text: cleanMain, subLines });
      }
    }

    if (!blocks.length) {
      return '<div class="pdf-empty-filter">এই সার্চ শব্দে এই নোটে কিছু পাওয়া যায়নি।</div>';
    }

    let html = '';
    let idx = 0;
    while (idx < blocks.length) {
      const b = blocks[idx];
      if (b.type === 'table') {
        if (!b.rows.length) { idx++; continue; }
        html += `
          <div class="pdf-table-wrap">
            <table class="pdf-note-table">
              <thead>
                <tr>${b.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr>
              </thead>
              <tbody>
                ${b.rows.map(r => `
                  <tr>
                    ${b.headers.map((_, ci) => {
                      const val = r[ci] || '';
                      const cls = ci === 0 ? 'pdf-td-key' : (ci === 2 ? 'pdf-td-syn' : (ci === 3 ? 'pdf-td-ant' : ''));
                      return `<td class="${cls}">${escapeHtml(val)}</td>`;
                    }).join('')}
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
        idx++;
      } else if (b.type === 'section') {
        html += `<div class="pdf-note-sec-head" style="--note-accent:${accent};">${escapeHtml(b.title)}</div>`;
        idx++;
      } else {
        const group = [];
        while (idx < blocks.length && (blocks[idx].type === 'point' || blocks[idx].type === 'paragraph')) {
          group.push(blocks[idx]);
          idx++;
        }
        html += `
          <div class="pdf-study-grid">
            ${group.map(item => {
              let label = '';
              let body = item.text;
              const colonIdx = item.text.indexOf(':');
              if (colonIdx > 0 && colonIdx <= 48 && !/^https?:/i.test(item.text)) {
                label = item.text.slice(0, colonIdx).trim();
                body = item.text.slice(colonIdx + 1).trim();
              }
              const pipeParts = body.includes(' | ') ? body.split(/\s*\|\s*/).filter(Boolean) : [];
              const isWide = pipeParts.length >= 3 || body.length > 140 || item.subLines.length > 0;
              return `
                <div class="pdf-point-card ${isWide ? 'wide' : ''}" style="--note-accent:${accent};">
                  ${label ? `<div class="pdf-point-label">${escapeHtml(label)}</div>` : ''}
                  ${pipeParts.length >= 2
                    ? `<div class="pdf-fact-chips">${pipeParts.map(formatPdfChipHtml).join('')}</div>`
                    : (body ? `<div class="pdf-point-body">${escapeHtml(body)}</div>` : '')
                  }
                  ${item.subLines.length ? `
                    <ul class="pdf-sub-list">
                      ${item.subLines.map(sl => `<li>${escapeHtml(sl)}</li>`).join('')}
                    </ul>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      }
    }
    return html || '<div class="pdf-empty-filter">এই সার্চ শব্দে কোনো তথ্য পাওয়া যায়নি।</div>';
  }

  function renderPdfSpecialHub() {
    const stage = document.getElementById('pdfSpecialStage');
    if (!stage) return;
    const books = getAllowedPdfBooks();
    const allMcqs = getAllowedPdfMcqs();
    const badge = document.getElementById('pdfSpecialBadge');
    if (badge) badge.textContent = String(allMcqs.length);

    if (activePdfBookId && !books.some(b => b.id === activePdfBookId)) {
      activePdfBookId = null;
    }

    // LEVEL 1: CLEAN PDF BOOK LIBRARY GRID (NO OVERWHELMING MIX!)
    if (!activePdfBookId) {
      stage.innerHTML = `
        <div class="card module-banner" style="border-left: 4px solid var(--purple); margin-bottom: 18px;">
          <div>
            <span class="eyebrow" style="color: var(--purple);">Clean Book-by-Book PDF Library • Printed &amp; Handwritten Digitized</span>
            <h2>📚 PDF Special Library — Choose a Book to Study, Practice or Test</h2>
            <p class="muted small">প্রতিটি PDF বই আলাদাভাবে সাজানো — যেকোনো একটি বই বেছে নিয়ে আলাদাভাবে 📖 Study, ❓ Practice অথবা ⏱️ Dynamic Exam দাও!</p>
          </div>
          <div>
            <button class="btn btn-primary" data-pdf-exam="all:40">⏱️ All-PDF Dynamic Mock (40 Qs)</button>
          </div>
        </div>
        <div class="subject-module-cards">
          ${books.map(b => {
            const bMcqs = allMcqs.filter(q => q.bookId === b.id);
            const bDone = bMcqs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
            const pct = bMcqs.length ? Math.round((bDone / bMcqs.length) * 100) : 0;
            return `
              <div class="subj-mod-card" style="--mod-accent:${b.accent}; text-align:left; cursor:default;">
                <div class="subj-mod-top">
                  <div class="subj-mod-icon">${b.icon}</div>
                  <span class="badge badge-day">${bMcqs.length} MCQs • ${b.notes.length} Notes</span>
                </div>
                <h3>${escapeHtml(b.title)}</h3>
                <p class="muted small">${escapeHtml(b.source)}</p>
                <p class="muted small" style="margin-top:4px;">${escapeHtml(b.desc)}</p>
                ${bMcqs.length ? `
                  <div class="subj-mod-progress" style="margin-top:8px;">
                    <div class="progress-bar sm"><div class="progress-fill" style="width:${pct}%; background:${b.accent};"></div></div>
                    <span class="small muted">${pct}%</span>
                  </div>
                ` : ''}
                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:10px;">
                  <button class="btn btn-sm btn-primary" data-open-pdf-book="${b.id}:study">📖 Study</button>
                  ${bMcqs.length ? `<button class="btn btn-sm btn-ghost" data-open-pdf-book="${b.id}:practice">❓ Practice (${bMcqs.length})</button>` : ''}
                  ${bMcqs.length ? `<button class="btn btn-sm btn-ghost" data-open-pdf-book="${b.id}:exam">⏱️ Exam</button>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
      return;
    }

    // LEVEL 2: FOCUSED SINGLE-BOOK WORKSPACE (STUDY | PRACTICE | DYNAMIC EXAM)
    const book = books.find(b => b.id === activePdfBookId);
    const bMcqs = allMcqs.filter(q => q.bookId === book.id);
    const correctCnt = bMcqs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
    const triedCnt = bMcqs.filter(q => state.mcqAnswers[q.id] !== undefined).length;
    const letters = ['A', 'B', 'C', 'D'];

    let bodyHtml = '';
    if (activePdfSubtab === 'study') {
      const readCount = book.notes.filter((_, ni) => state.readNotes[`pdf-${book.id}-${ni}`]).length;
      bodyHtml = `
        <div class="card pdf-study-toolbar">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span class="score-pill">📖 ${readCount} / ${book.notes.length} Notes Read</span>
            <span class="muted small">Clean Visual Cards &amp; Tables • Responsive Layout</span>
          </div>
          <input type="search" id="pdfNoteSearchInput" class="search-input" value="${escapeHtml(pdfNoteSearch)}" placeholder="🔍 Search inside this book's notes..." style="max-width: 280px;" />
        </div>
        <div class="pdf-note-stack">
          ${book.notes.map((n, ni) => {
            const noteKey = `pdf-${book.id}-${ni}`;
            const isRead = !!state.readNotes[noteKey];
            const isCollapsed = pdfCollapsedNotes.has(noteKey);
            return `
              <article class="pdf-note-card ${isRead ? 'is-read' : ''}" style="--note-accent:${book.accent};">
                <div class="pdf-note-card-head">
                  <div>
                    <span class="badge badge-day">${book.icon} ${escapeHtml(n.badge)}</span>
                    <h3>${escapeHtml(n.title)}</h3>
                  </div>
                  <div class="pdf-note-card-actions">
                    <label class="toggle-inline">
                      <input type="checkbox" data-pdf-note-read="${noteKey}" ${isRead ? 'checked' : ''} />
                      ${isRead ? '✅ Read' : 'Mark Read'}
                    </label>
                    <button class="btn btn-sm btn-ghost" data-pdf-note-toggle="${noteKey}">${isCollapsed ? '▼ Expand' : '▲ Collapse'}</button>
                  </div>
                </div>
                <div class="pdf-note-body" ${isCollapsed ? 'hidden' : ''}>
                  ${renderRichPdfNoteContent(n.content, book.accent, pdfNoteSearch)}
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (activePdfSubtab === 'practice') {
      const visible = bMcqs.slice(0, pdfMcqLimit);
      bodyHtml = `
        <div class="card qa-toolbar" style="margin-bottom:14px;">
          <div class="qa-controls-row">
            <span class="score-pill">Score: ${correctCnt}/${triedCnt} (Total ${bMcqs.length} MCQs)</span>
            <label class="toggle-inline">
              <input type="checkbox" id="pdfStudyModeCheck" ${pdfMcqStudyMode ? 'checked' : ''} /> 📖 Show all answers
            </label>
          </div>
        </div>
        <div class="qa-list">
          ${visible.length ? visible.map((q, idx) => {
            const picked = state.mcqAnswers[q.id];
            const revealed = picked !== undefined || pdfMcqStudyMode;
            return `
              <article class="mcq-card">
                <div class="mcq-head">
                  <div class="badges">
                    <span class="badge badge-written">${book.icon} ${escapeHtml(book.title)}</span>
                    <span class="badge badge-mcq">${escapeHtml(topicLabel(q.topic))}</span>
                  </div>
                  <span class="muted small">Q#${idx + 1} / ${bMcqs.length}</span>
                </div>
                <div class="mcq-q">${escapeHtml(mcqTextWithoutTag(q))}</div>
                <div class="mcq-options">
                  ${q.options.map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (revealed) {
                      if (oi === q.ans) cls += ' correct';
                      else if (picked === oi) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-pdf-mcq-id="${q.id}" data-opt-idx="${oi}"><strong>${letters[oi]}.</strong> ${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${revealed ? renderMCQFeedback(q, picked, pdfMcqStudyMode && picked === undefined, false) : ''}
              </article>
            `;
          }).join('') : '<div class="card empty-state"><p>এই বইটির Study Notes উপরের 📖 Study ট্যাবে আছে!</p></div>'}
        </div>
        ${bMcqs.length > pdfMcqLimit ? `<div class="pp-load-more"><button class="btn btn-primary" id="pdfLoadMoreBtn">⬇ Load 20 More (${bMcqs.length - pdfMcqLimit} remaining)</button></div>` : ''}
      `;
    } else {
      bodyHtml = `
        <div class="preset-exam-grid">
          <div class="preset-card">
            <div class="badges"><span class="badge badge-written">Dynamic Shuffled</span><span class="badge badge-high">-0.25 Neg</span></div>
            <h4>${book.icon} Full ${escapeHtml(book.title)} Test (${Math.min(30, bMcqs.length)} Qs)</h4>
            <p class="muted small">Randomized question order &amp; shuffled A/B/C/D options every attempt • ${Math.max(10, Math.min(25, bMcqs.length))} Min.</p>
            <button class="btn btn-primary" data-pdf-exam="${book.id}:${Math.min(30, bMcqs.length)}">▶ Start Book Mock</button>
          </div>
          <div class="preset-card">
            <div class="badges"><span class="badge badge-nondept">Rapid Speed</span><span class="badge badge-high">-0.25 Neg</span></div>
            <h4>⚡ Quick 15-Q Dynamic Drill</h4>
            <p class="muted small">15 fresh randomized questions from this book • 10 Minutes.</p>
            <button class="btn btn-primary" data-pdf-exam="${book.id}:15">▶ Start 15-Q Drill</button>
          </div>
        </div>
      `;
    }

    stage.innerHTML = `
      <div class="card module-banner" style="border-left: 4px solid ${book.accent}; margin-bottom: 14px;">
        <div>
          <button class="btn btn-sm btn-ghost" id="pdfBackToLibBtn" style="margin-bottom:8px;">← All PDF Books</button>
          <h2>${book.icon} ${escapeHtml(book.title)}</h2>
          <p class="muted small">${escapeHtml(book.source)}</p>
        </div>
        ${bMcqs.length ? `<button class="btn btn-primary" data-pdf-exam="${book.id}:${Math.min(25, bMcqs.length)}">⏱️ Start Dynamic Test</button>` : ''}
      </div>

      <div class="module-subtabs" style="margin-bottom:14px;">
        <button class="subtab-btn ${activePdfSubtab === 'study' ? 'active' : ''}" data-pdf-subtab="study">📖 Study Notes (${book.notes.length})</button>
        <button class="subtab-btn ${activePdfSubtab === 'practice' ? 'active' : ''}" data-pdf-subtab="practice">❓ Practice MCQs (${bMcqs.length})</button>
        <button class="subtab-btn ${activePdfSubtab === 'exam' ? 'active' : ''}" data-pdf-subtab="exam">⏱️ Dynamic Exam</button>
      </div>

      ${bodyHtml}
    `;
  }

  // ==================== HOME DASHBOARD & ANALYSIS ====================
  function renderHomeSubjectCards() {
    const container = document.getElementById('homeSubjectCards');
    const allRules = getAllowedRules();
    const accentMap = { CSE: '#2563eb', Bangla: '#059669', English: '#7c3aed', Math: '#d97706', GK: '#0d9488' };
    container.innerHTML = getAllowedSubjects().map(m => {
      const rules = allRules.filter(r => r.subject === m.id);
      const rulesDone = rules.filter(r => (state.completedRules || {})[r.id]).length;
      const fcs = FAST_FLASHCARDS.filter(c => c.subject === m.id);
      const fcDone = fcs.filter(c => state.memorizedCards[c.id]).length;
      const mcqs = MCQ_BANK.filter(q => q.subject === m.id);
      const mcqDone = mcqs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
      const wrs = WRITTEN_QA_BANK.filter(w => w.subject === m.id);
      const pct = mcqs.length ? Math.round((mcqDone / mcqs.length) * 100) : 0;
      const accent = accentMap[m.id] || '#2563eb';
      return `
        <button class="subj-mod-card" data-open-module="${m.id}" style="--mod-accent:${accent};">
          <div class="subj-mod-top">
            <div class="subj-mod-icon">${m.icon}</div>
            <span class="badge badge-dept">${escapeHtml(m.weightTag)}</span>
          </div>
          <h3>${escapeHtml(subjLabel(m.id))}</h3>
          <p class="muted small">${escapeHtml(m.desc)}</p>
          <div class="subj-mod-progress">
            <div class="progress-bar sm"><div class="progress-fill" style="width:${pct}%; background:${accent};"></div></div>
            <span class="small muted">${pct}%</span>
          </div>
          <div class="subj-mod-meta">
            📖 ${rulesDone}/${rules.length} • ❓ ${mcqs.length} MCQs • ⚡ ${fcs.length} • ✍️ ${wrs.length}
          </div>
        </button>
      `;
    }).join('');
  }

  function getRoadmap30Progress() {
    if (typeof THIRTY_DAY_ROADMAP === 'undefined') {
      return { doneDays: 0, totalDays: 30, studyDone: 0, testDone: 0, totalSlots: 0, completedSteps: 0, totalSteps: 0, pct: 0, exactPct: '0' };
    }
    const doneMap = state.roadmap30Done || {};
    const stMap = state.roadmap30Study || {};
    const tsMap = state.roadmap30Test || {};
    let doneDays = 0;
    let studyDone = 0;
    let testDone = 0;
    let totalSlots = 0;

    THIRTY_DAY_ROADMAP.forEach(d => {
      const vis = getRoadmapVisibleSlots(d);
      const isDayDone = !!doneMap[d.day];
      if (isDayDone) doneDays++;
      totalSlots += vis.length;
      vis.forEach(({ idx }) => {
        const sk = `${d.day}-${idx}`;
        if (isDayDone || stMap[sk]) studyDone++;
        if (isDayDone || tsMap[sk]) testDone++;
      });
    });

    const completedSteps = studyDone + testDone;
    const totalSteps = totalSlots * 2;
    const rawPct = totalSteps ? (completedSteps / totalSteps) * 100 : 0;
    const pct = Math.min(100, Math.max(0, Math.round(rawPct)));
    const exactPct = rawPct.toFixed(1).replace(/\.0$/, '');
    return {
      doneDays,
      totalDays: THIRTY_DAY_ROADMAP.length,
      studyDone,
      testDone,
      totalSlots,
      completedSteps,
      totalSteps,
      pct,
      exactPct
    };
  }

  function renderCircularProgressRing(pct, exactPct, { size = 112, stroke = 10, compact = false, gradId = 'rmGradMain', subLabel = 'Done' } = {}) {
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const clamped = Math.min(100, Math.max(0, pct));
    const offset = circ - (clamped / 100) * circ;
    return `
      <div class="rm-ring-wrap ${compact ? 'compact' : ''}" style="width:${size}px;height:${size}px;" role="progressbar" aria-valuenow="${clamped}" aria-valuemin="0" aria-valuemax="100" aria-label="30-Day Roadmap Progress ${exactPct}%">
        <svg class="rm-ring-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
          <defs>
            <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#2563eb" />
              <stop offset="55%" stop-color="#0d9488" />
              <stop offset="100%" stop-color="#10b981" />
            </linearGradient>
          </defs>
          <circle class="rm-ring-track" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" />
          <circle class="rm-ring-fill" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${stroke}" stroke="url(#${gradId})" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" />
        </svg>
        <div class="rm-ring-center">
          <span class="rm-ring-pct">${exactPct}%</span>
          <span class="rm-ring-sub">${escapeHtml(subLabel)}</span>
        </div>
      </div>
    `;
  }

  function renderHomeTodayRoadmap() {
    const box = document.getElementById('homeTodayRoadmap');
    if (!box || typeof THIRTY_DAY_ROADMAP === 'undefined') return;
    const doneMap = state.roadmap30Done || {};
    const stMap = state.roadmap30Study || {};
    const tsMap = state.roadmap30Test || {};
    const prog = getRoadmap30Progress();
    const activeDay = THIRTY_DAY_ROADMAP.find(d => !doneMap[d.day]) || THIRTY_DAY_ROADMAP[THIRTY_DAY_ROADMAP.length - 1];
    const icons = { CSE: '💻', Bangla: '📖', English: '✍️', Math: '🧮', GK: '🌍' };
    box.innerHTML = `
      <div class="rm-hero-top">
        <div class="rm-hero-main">
          <span class="eyebrow">🚀 30-Day Guided Study Plan (${prog.doneDays}/${prog.totalDays} Days • ${prog.completedSteps}/${prog.totalSteps} Tasks)</span>
          <h3>🔓 Active Now: Day ${activeDay.day} — ${escapeHtml(getRoadmapDayTitle(activeDay))}</h3>
          <p class="muted small">${escapeHtml(t('homeRmSub'))}</p>
        </div>
        <div class="rm-home-right">
          ${renderCircularProgressRing(prog.pct, prog.exactPct, { size: 74, stroke: 7, compact: true, gradId: 'rmGradHome', subLabel: 'Roadmap' })}
          <button class="btn btn-primary" id="homeOpenFullRoadmapBtn">🚀 Open Full 30-Day Roadmap →</button>
        </div>
      </div>
      <div class="rm-home-slots">
        ${getRoadmapVisibleSlots(activeDay).map(({ s, idx: i }) => {
          const sk = `${activeDay.day}-${i}`;
          const done = !!(stMap[sk] && tsMap[sk]);
          return `
            <button class="rm-home-slot-btn ${done ? 'done' : ''}" data-home-rm-launch="${activeDay.day}:${i}:study">
              <span>${icons[s.subj]} <strong>${escapeHtml(subjLabel(s.subj))}</strong> ${done ? '✅' : ''}</span>
              <small class="muted">${escapeHtml(topicLabel(s.topic))}</small>
            </button>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderDashboard() {
    renderHomeNonItTracks();
    renderHomeSubjectCards();
    renderHomeTodayRoadmap();

    const allTopics = getAllTopics();
    const totalTopics = allTopics.length;
    const doneTopics = allTopics.filter(t => state.completedTopics[t.id]).length;
    const doneDays = SIXTY_DAY_PLAN.filter(d => state.completedDays[d.day]).length;

    const allowedFc = getAllowedFlashcards();
    const allowedNotes = getAllowedNotes();
    const allowedMcqs = getAllowedMcqs();
    const allowedSc = getAllowedShortcuts();
    const allowedWr = getAllowedWritten();

    const fcDone = allowedFc.filter(c => state.memorizedCards[c.id]).length;
    const notesDone = allowedNotes.filter(n => state.readNotes[n.id]).length;
    const mcqCorrect = allowedMcqs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
    const mcqAttempted = allowedMcqs.filter(q => state.mcqAnswers[q.id] !== undefined).length;
    const starredCount = allTopics.filter(t => state.starredTopics[t.id]).length;

    const overallPct = Math.round(
      ((doneTopics / Math.max(1, totalTopics)) * 30) +
      ((fcDone / Math.max(1, allowedFc.length)) * 25) +
      ((notesDone / Math.max(1, allowedNotes.length)) * 20) +
      ((mcqCorrect / Math.max(1, allowedMcqs.length)) * 25)
    );

    document.getElementById('overallPercent').textContent = `${overallPct}%`;
    document.getElementById('overallBar').style.width = `${overallPct}%`;
    document.getElementById('overallSummary').textContent =
      `${doneTopics}/${totalTopics} syllabus • ${fcDone}/${allowedFc.length} flashcards • ${mcqCorrect}/${allowedMcqs.length} MCQs • ${doneDays}/60 days`;

    document.getElementById('planBadge').textContent = `${doneDays}/60`;
    document.getElementById('planInnerCount').textContent = `${doneDays}/60`;
    document.getElementById('syllabusInnerCount').textContent = `${doneTopics}/${totalTopics}`;

    const wrongVaultCount = allowedMcqs.filter(q => state.wrongVault[q.id]).length;
    document.getElementById('wrongVaultBadge').textContent = wrongVaultCount;

    const activePapers = getActivePastPapersArchive();
    const papersDone = activePapers.filter(p => state.completedPapers[p.id]).length;
    document.getElementById('papersBadge').textContent = `${papersDone}/${activePapers.length}`;

    const scDone = allowedSc.filter((_, i) => state.completedShortcuts[`sc-${i}`]).length;
    const vivaDone = isNonItOnly() ? 0 : Object.values(state.completedViva || {}).filter(Boolean).length;
    const writtenDone = allowedWr.filter(w => state.masteredWritten[w.id]).length;
    const totalCompletedItems = papersDone + notesDone + fcDone + scDone + doneTopics + doneDays + writtenDone + vivaDone + mcqCorrect;
    document.getElementById('completedTotalBadge').textContent = totalCompletedItems;

    document.getElementById('fcDashStat').textContent = `${fcDone} / ${allowedFc.length}`;
    document.getElementById('fcDashBar').style.width = `${(fcDone / Math.max(1, allowedFc.length)) * 100}%`;

    document.getElementById('notesDashStat').textContent = `${notesDone} / ${allowedNotes.length}`;
    document.getElementById('notesDashBar').style.width = `${(notesDone / Math.max(1, allowedNotes.length)) * 100}%`;

    document.getElementById('mcqDashStat').textContent = `${mcqCorrect} / ${allowedMcqs.length}`;
    document.getElementById('mcqDashBar').style.width = `${(mcqCorrect / Math.max(1, allowedMcqs.length)) * 100}%`;

    document.getElementById('revisionStat').textContent = `${starredCount} topic${starredCount === 1 ? '' : 's'}`;

    renderCountdowns();
    renderSmartAdvisor(overallPct, fcDone, notesDone, mcqCorrect, mcqAttempted, doneDays);
  }

  function renderSmartAdvisor(readiness, fcDone, notesDone, mcqCorrect, mcqAttempted, doneDays) {
    document.getElementById('advisorReadinessBadge').textContent = `Job Readiness: ${readiness}%`;

    const allowedSubjs = getAllowedSubjects();
    const allowedFc = getAllowedFlashcards();
    const allowedNotes = getAllowedNotes();
    let weakestSubj = allowedSubjs[0]?.id || 'Bangla';
    let lowestRate = 101;
    allowedSubjs.forEach(m => {
      const qs = MCQ_BANK.filter(q => q.subject === m.id);
      const corr = qs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
      const rate = qs.length ? Math.round((corr / qs.length) * 100) : 0;
      if (rate < lowestRate) {
        lowestRate = rate;
        weakestSubj = m.id;
      }
    });

    const wrongCount = getAllowedMcqs().filter(q => state.wrongVault[q.id]).length;

    const cards = [
      {
        title: fcDone < 15 ? '⚡ Fast Memory First (10-Min Habit)' : '📘 Deepen Core Chapters',
        body: fcDone < 15
          ? `Open Subject Modules → Fast Memory Flashcards (${fcDone}/${allowedFc.length} memorized). Flipping 10 cards daily locks all shortcuts, grammar, math tricks & GK in your long-term memory!`
          : `Great memory streak (${fcDone}/${allowedFc.length} flashcards)! Next, finish the remaining Deep Notes (${notesDone}/${allowedNotes.length}) & practice Written solutions on paper.`
      },
      {
        title: wrongCount > 0 ? `❌ Review ${wrongCount} Mistakes in Wrong Vault` : `🎯 Focus Subject: ${weakestSubj} (${lowestRate}%)`,
        body: wrongCount > 0
          ? `You have ${wrongCount} saved mistake(s) in "❌ Wrong Vault". Re-practice them or launch a Timed Re-Test until your Wrong Vault reaches 0!`
          : `Your lowest MCQ accuracy is in ${weakestSubj}. Open the ${weakestSubj} Module, study its Rules & Examples + Shortcuts, then take a 15-min Timed Test!`
      },
      {
        title: (state.examHistory || []).length === 0 ? '⏱️ Take Your Baseline Timed Mock' : '📅 Stay Consistent on Your 60-Day Plan',
        body: (state.examHistory || []).length === 0
          ? 'Take one 15-Minute Rapid Speed Test in the Timed Mock Exam tab today to discover your exact baseline score & weak subject!'
          : `You completed ${doneDays}/60 days & ${(state.examHistory || []).length} timed mock(s). Keep aiming for 75%+ with -0.25 negative marking!`
      }
    ];

    document.getElementById('advisorList').innerHTML = cards.map(c => `
      <div class="advisor-item">
        <strong>${escapeHtml(c.title)}</strong>
        <p class="muted">${escapeHtml(c.body)}</p>
      </div>
    `).join('');
  }

  function renderExamProfilesAndAnalysis() {
    document.getElementById('examProfilesGrid').innerHTML = EXAM_PROFILES.map(ex => `
      <div class="card exam-card">
        <span class="eyebrow">${escapeHtml(ex.grade)}</span>
        <h4>${escapeHtml(ex.name)}</h4>
        <p class="exam-meta">${escapeHtml(ex.agency)} • ${escapeHtml(ex.format)}</p>
        <div class="split-list">
          ${ex.marksSplit.map(s => `
            <div class="split-row">
              <span>${escapeHtml(s.label)}</span>
              <span class="split-share">${escapeHtml(s.share)}</span>
            </div>
          `).join('')}
        </div>
        <ul class="focus-list">
          ${ex.keyFocus.map(f => `<li>${escapeHtml(f)}</li>`).join('')}
        </ul>
      </div>
    `).join('');

    document.getElementById('analysisGrid').innerHTML = EXAM_ANALYSIS.overviewStats.map(item => `
      <div class="card">
        <span class="eyebrow">${escapeHtml(item.cutOff)}</span>
        <h4>${escapeHtml(item.exam)}</h4>
        <p class="exam-meta">${escapeHtml(item.pattern)}</p>
        <div class="table-wrap">
          <table class="analysis-table">
            <thead><tr><th>Section</th><th>Marks</th><th>ROI</th></tr></thead>
            <tbody>
              ${item.breakdown.map(b => `
                <tr>
                  <td><strong>${escapeHtml(b.area)}</strong><div class="muted small">${escapeHtml(b.note)}</div></td>
                  <td><span class="badge badge-dept">${escapeHtml(b.marks)}</span></td>
                  <td><span class="badge badge-nondept">${escapeHtml(b.roi)}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `).join('');

    document.querySelector('#guaranteedTable tbody').innerHTML = EXAM_ANALYSIS.guaranteedTopics.map(row => `
      <tr>
        <td><strong>#${row.rank}</strong></td>
        <td><strong>${escapeHtml(row.topic)}</strong></td>
        <td><span class="badge badge-high">${escapeHtml(row.freq)}</span></td>
        <td><span class="badge badge-day">${escapeHtml(row.target)}</span></td>
        <td><strong>${escapeHtml(row.marks)}</strong></td>
      </tr>
    `).join('');

    document.getElementById('killerInsightsBox').innerHTML = EXAM_ANALYSIS.killerInsights.map(ins => `
      <div class="insight-item">🎯 ${escapeHtml(ins)}</div>
    `).join('');

    document.querySelector('#hourAllocTable tbody').innerHTML = EXAM_ANALYSIS.hourAllocation.map(h => `
      <tr>
        <td><strong>${escapeHtml(h.area)}</strong></td>
        <td><span class="badge badge-dept">${escapeHtml(h.hours)} (${escapeHtml(h.pct)})</span></td>
        <td class="muted small">${escapeHtml(h.goal)}</td>
      </tr>
    `).join('');

    document.getElementById('perfectSuggestionsList').innerHTML = EXAM_ANALYSIS.perfectSuggestions.map(p => `
      <div class="tip-box">
        <strong>${escapeHtml(p.title)}</strong>
        <p class="muted small">${escapeHtml(p.body)}</p>
      </div>
    `).join('');
  }

  function renderCountdowns() {
    document.getElementById('petroDateInput').value = state.examDates.petrobangla || '';
    document.getElementById('kuetDateInput').value = state.examDates.kuet || '';
    document.getElementById('petroDaysLeft').textContent = formatDaysLeft(state.examDates.petrobangla);
    document.getElementById('kuetDaysLeft').textContent = formatDaysLeft(state.examDates.kuet);
  }

  function formatDaysLeft(dateStr) {
    if (!dateStr) return 'Set date';
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(`${dateStr}T00:00:00`);
    const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));
    if (Number.isNaN(diff)) return 'Set date';
    if (diff > 0) return `${diff} day${diff === 1 ? '' : 's'} left`;
    if (diff === 0) return 'Exam Today!';
    return `${Math.abs(diff)}d ago`;
  }

  // ==================== SUBJECT MODULES WORKSPACE (5 SEPARATE MODULES) ====================
  function renderSubjectModuleWorkspace() {
    const allowedMods = getAllowedSubjects();
    if (!isSubjectAllowed(activeModuleSubj)) {
      activeModuleSubj = allowedMods[0]?.id || 'Bangla';
    }
    // 1. Switcher pills
    document.getElementById('subjectSwitcherBar').innerHTML = allowedMods.map(m => `
      <button class="subj-switch-btn ${m.id === activeModuleSubj ? 'active' : ''}" data-switch-mod="${m.id}">
        <span>${m.icon}</span> <span>${escapeHtml(subjLabel(m.id))}</span>
      </button>
    `).join('');

    const mod = allowedMods.find(m => m.id === activeModuleSubj) || allowedMods[0];
    const rules = getAllowedRules().filter(r => r.subject === mod.id);
    const rulesDone = rules.filter(r => (state.completedRules || {})[r.id]).length;
    const fcs = getAllowedFlashcards().filter(c => c.subject === mod.id);
    const fcDone = fcs.filter(c => state.memorizedCards[c.id]).length;
    const scs = getAllowedShortcuts().filter(s => s.subject === mod.id);
    const notes = getAllowedNotes().filter(n => n.subject === mod.id);
    const notesDone = notes.filter(n => state.readNotes[n.id]).length;
    const mcqs = getAllowedMcqs().filter(q => q.subject === mod.id);
    const mcqCorrect = mcqs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
    const wrs = getAllowedWritten().filter(w => w.subject === mod.id);

    // 2. Active Module Banner
    document.getElementById('activeModuleBanner').innerHTML = `
      <div>
        <span class="eyebrow">${escapeHtml(mod.weightTag)}</span>
        <h2>${mod.icon} ${escapeHtml(mod.name)}</h2>
        <p class="muted small">${escapeHtml(mod.desc)}</p>
        <div class="module-banner-stats">
          <span class="badge badge-day">📖 Rules Mastered: ${rulesDone}/${rules.length}</span>
          <span class="badge badge-written">❓ MCQs Correct: ${mcqCorrect}/${mcqs.length}</span>
          <span class="badge badge-dept">⚡ Flashcards: ${fcDone}/${fcs.length}</span>
          <span class="badge badge-nondept">📘 Notes: ${notesDone}/${notes.length} • ✍️ Written: ${wrs.length}</span>
        </div>
      </div>
      <div>
        <button class="btn btn-primary" data-start-subj-exam="${mod.id}">⏱️ Timed Test (${escapeHtml(mod.id)}) →</button>
      </div>
    `;

    // 3. Sub-tab counts & active highlight
    const easyBtn = document.getElementById('subEasyBtn');
    const easyAll = typeof CSE_EASY_LEARN !== 'undefined' ? CSE_EASY_LEARN : [];
    const easyDoneCnt = easyAll.filter(x => (state.easyLearnDone || {})[x.id]).length;
    if (easyBtn) {
      easyBtn.hidden = mod.id !== 'CSE' || isNonItOnly();
      const ezCntEl = document.getElementById('subEasyCount');
      if (ezCntEl) ezCntEl.textContent = `${easyDoneCnt}/${easyAll.length}`;
    }
    if (activeModuleSubtab === 'easy' && (mod.id !== 'CSE' || isNonItOnly())) {
      activeModuleSubtab = 'rules';
    }

    document.getElementById('subRulesCount').textContent = `${rulesDone}/${rules.length}`;
    document.getElementById('subFcCount').textContent = `${fcDone}/${fcs.length}`;
    document.getElementById('subScCount').textContent = scs.length;
    document.getElementById('subNotesCount').textContent = `${notesDone}/${notes.length}`;
    document.getElementById('subMcqCount').textContent = mcqs.length;
    document.getElementById('subWrCount').textContent = wrs.length;

    document.querySelectorAll('#moduleSubtabs .subtab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.subtab === activeModuleSubtab);
    });

    // 4. Render active sub-tab stage
    const stage = document.getElementById('moduleStage');
    if (activeModuleSubtab === 'easy') renderModuleEasyLearn(stage, mcqs);
    else if (activeModuleSubtab === 'rules') renderModuleRules(stage, rules, mcqs, mod);
    else if (activeModuleSubtab === 'flashcards') renderModuleFlashcards(stage, fcs);
    else if (activeModuleSubtab === 'shortcuts') renderModuleShortcuts(stage, scs);
    else if (activeModuleSubtab === 'notes') renderModuleNotes(stage, notes);
    else if (activeModuleSubtab === 'mcq') renderModuleMCQs(stage, mcqs);
    else if (activeModuleSubtab === 'written') renderModuleWritten(stage, wrs);
  }

  function renderModuleEasyLearn(stage, mcqs) {
    const items = typeof CSE_EASY_LEARN !== 'undefined' ? CSE_EASY_LEARN : [];
    const doneMap = state.easyLearnDone || {};
    const doneCnt = items.filter(x => doneMap[x.id]).length;
    const pct = items.length ? Math.round((doneCnt / items.length) * 100) : 0;
    const chapters = ['all', ...new Set(items.map(x => x.chapter))];
    const filtered = easyChapterFilter === 'all' ? items : items.filter(x => x.chapter === easyChapterFilter);

    stage.innerHTML = `
      <div class="card qa-toolbar" style="margin-bottom:16px; border-left:4px solid var(--primary);">
        <div class="qa-toolbar-top">
          <div>
            <span class="eyebrow">Beginner-Friendly Visual CSE Guide • Zero Jargon</span>
            <h3>💡 CSE Easy Learn (সহজে বুঝো) — ${doneCnt}/${items.length} Topics Understood (${pct}%)</h3>
            <p class="muted small">প্রতিটা কঠিন CSE টপিক বাস্তব উদাহরণ + ৩ ধাপের সহজ ব্যাখ্যা + পরীক্ষার শর্টকাট দিয়ে সাজানো। আগে এখান থেকে বুঝে নাও, তারপর নিচের বাটনে ক্লিক করে MCQ প্র্যাকটিস করো!</p>
          </div>
        </div>
        <div class="progress-bar sm" style="margin:10px 0 12px;"><div class="progress-fill green" style="width:${pct}%"></div></div>
        <div class="phase-pills">
          ${chapters.map(ch => `
            <button class="pill ${easyChapterFilter === ch ? 'active' : ''}" data-easy-ch="${escapeHtml(ch)}">
              ${ch === 'all' ? `All Topics (${items.length})` : escapeHtml(ch)}
            </button>
          `).join('')}
        </div>
      </div>

      <div class="easy-learn-grid">
        ${filtered.map(item => {
          const ok = !!doneMap[item.id];
          const chMcqCnt = mcqs.filter(q => q.topic === item.chapter).length;
          return `
            <article class="easy-card ${ok ? 'understood' : ''}">
              <div class="easy-card-head">
                <div>
                  <div class="badges">
                    <span class="badge badge-dept">${item.icon} ${escapeHtml(item.chapter)}</span>
                    <span class="badge badge-high">${escapeHtml(item.level)}</span>
                  </div>
                  <h4>${escapeHtml(item.title)}</h4>
                </div>
              </div>
              <p class="easy-plain"><strong>🧠 আসল কথা:</strong> ${escapeHtml(item.plain)}</p>
              ${item.diagram ? `<div class="easy-diagram-box">${item.diagram}</div>` : ''}
              <div class="easy-analogy">${escapeHtml(item.analogy)}</div>
              <pre class="easy-steps">${escapeHtml(item.steps)}</pre>
              <div class="easy-shortcut"><strong>🎯 পরীক্ষার শর্টকাট:</strong> ${escapeHtml(item.shortcut)}</div>
              <div class="easy-trap"><strong>🚫 সাবধান (Trap):</strong> ${escapeHtml(item.trap)}</div>
              <div class="easy-card-foot">
                <label class="toggle-inline">
                  <input type="checkbox" data-easy-done="${item.id}" ${ok ? 'checked' : ''} />
                  ${ok ? '✅ বুঝেছি' : 'Mark Understood'}
                </label>
                <button class="btn btn-sm btn-primary" data-easy-practice="${escapeHtml(item.chapter)}">❓ Practice MCQs${chMcqCnt ? ` (${chMcqCnt})` : ''} →</button>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderModuleFlashcards(stage, fcs) {
    const topics = [...new Set(fcs.map(c => c.topic))];
    if (fcTopic !== 'all' && !topics.includes(fcTopic)) fcTopic = 'all';

    let list = fcOrder ? fcOrder.map(id => fcs.find(c => c.id === id)).filter(Boolean) : fcs;
    if (fcTopic !== 'all') list = list.filter(c => c.topic === fcTopic);
    const q = fcSearch.trim().toLowerCase();
    if (q) {
      list = list.filter(c => `${c.topic} ${c.front} ${c.back}`.toLowerCase().includes(q));
    }
    if (fcFilter === 'unmemorized') list = list.filter(c => !state.memorizedCards[c.id]);
    if (fcFilter === 'memorized') list = list.filter(c => !!state.memorizedCards[c.id]);

    stage.innerHTML = `
      <div class="card qa-toolbar">
        <div class="qa-toolbar-top">
          <div class="phase-pills">
            <button class="pill ${fcFilter === 'all' ? 'active' : ''}" data-fc-filter="all">All Cards (${fcs.length})</button>
            <button class="pill ${fcFilter === 'unmemorized' ? 'active' : ''}" data-fc-filter="unmemorized">🔁 Need Review (${fcs.filter(c => !state.memorizedCards[c.id]).length})</button>
            <button class="pill ${fcFilter === 'memorized' ? 'active' : ''}" data-fc-filter="memorized">✅ Memorized (${fcs.filter(c => state.memorizedCards[c.id]).length})</button>
          </div>
          <div class="filter-actions">
            <button class="btn btn-sm btn-ghost" id="fcFlipAllBtn">👁 Reveal / Hide All</button>
            <button class="btn btn-sm btn-ghost" id="fcShuffleBtn">🔀 Shuffle</button>
          </div>
        </div>
        <div class="qa-controls-row">
          <select id="fcTopicSelect" class="select-input" style="width:auto;">
            <option value="all">All Chapters (${fcs.length} Flashcards)</option>
            ${topics.map(t => `<option value="${escapeHtml(t)}" ${fcTopic === t ? 'selected' : ''}>${escapeHtml(topicLabel(t))} (${fcs.filter(x => x.topic === t).length})</option>`).join('')}
          </select>
          <input type="search" id="fcSearchInput" class="search-input" style="width:240px;" value="${escapeHtml(fcSearch)}" placeholder="Search quick-memory card..." />
        </div>
      </div>
      ${list.length ? `
        <div class="flashcards-grid">
          ${list.map(c => {
            const isFlipped = !!flippedCards[c.id];
            const isMem = !!state.memorizedCards[c.id];
            return `
              <article class="flashcard ${isMem ? 'memorized' : ''}" data-flip-card="${c.id}">
                <div class="mcq-head" style="margin-bottom:0;">
                  <span class="badge badge-mcq">${escapeHtml(c.topic)}</span>
                  <span class="badge ${isMem ? 'badge-nondept' : 'badge-day'}">${isMem ? '✅ Memorized' : 'Tap to Flip'}</span>
                </div>
                <div class="fc-front">${escapeHtml(c.front)}</div>
                ${isFlipped
                  ? `<div class="fc-back">${escapeHtml(c.back)}</div>`
                  : `<div class="fc-tap-hint">👆 Click card to reveal instant shortcut answer</div>`
                }
                <div class="fc-actions">
                  <button class="btn btn-sm ${isMem ? 'btn-ghost' : 'btn-primary'}" data-toggle-mem="${c.id}">
                    ${isMem ? '🔁 Mark Review Again' : '✅ Mark Memorized'}
                  </button>
                  <span class="muted small">${isFlipped ? 'Click to hide' : 'Quick recall'}</span>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      ` : '<div class="card empty-state"><p>No flashcards match this chapter/filter. Try selecting "All Chapters" or "All Cards".</p></div>'}
    `;
  }

  function renderModuleShortcuts(stage, scs) {
    const chapters = [...new Set(scs.map(s => s.badge))];
    if (modScChapter !== 'all' && !chapters.includes(modScChapter)) modScChapter = 'all';

    const q = modScSearch.trim().toLowerCase();
    const doneCount = scs.filter(s => !!state.completedShortcuts[`sc-${SHORTCUTS_DATA.indexOf(s)}`]).length;

    const filtered = scs.filter(s => {
      const isDone = !!state.completedShortcuts[`sc-${SHORTCUTS_DATA.indexOf(s)}`];
      if (modScChapter !== 'all' && s.badge !== modScChapter) return false;
      if (modScStatus === 'done' && !isDone) return false;
      if (modScStatus === 'pending' && isDone) return false;
      if (q) {
        const hay = `${s.badge} ${s.title} ${s.mnemonic} ${(s.points || []).join(' ')} ${s.quickRule || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    stage.innerHTML = `
      <div class="card qa-toolbar">
        <div class="qa-toolbar-top">
          <div>
            <span class="eyebrow">Chapter-Wise Shortcut Tricks &amp; Quick Memory</span>
            <h3>🧠 ${escapeHtml(activeModuleSubj)} — Shortcuts, Mnemonics &amp; Cheat Codes</h3>
          </div>
          <span class="score-pill">${doneCount} / ${scs.length} Memorized</span>
        </div>
        <div class="qa-controls-row">
          <div class="qa-right-controls">
            <select id="modScChapterSelect" class="select-input" style="width:auto;">
              <option value="all">All Chapters (${scs.length} Cards)</option>
              ${chapters.map(ch => `<option value="${escapeHtml(ch)}" ${modScChapter === ch ? 'selected' : ''}>${escapeHtml(topicLabel(ch))} (${scs.filter(x => x.badge === ch).length})</option>`).join('')}
            </select>
            <select id="modScStatusSelect" class="select-input" style="width:auto;">
              <option value="all" ${modScStatus === 'all' ? 'selected' : ''}>All Cards</option>
              <option value="pending" ${modScStatus === 'pending' ? 'selected' : ''}>Pending Only</option>
              <option value="done" ${modScStatus === 'done' ? 'selected' : ''}>✅ Completed Only</option>
            </select>
          </div>
          <input type="search" id="modScSearchInput" class="search-input" style="width:240px;" value="${escapeHtml(modScSearch)}" placeholder="Search shortcut, trick, mnemonic..." />
        </div>
      </div>
      ${filtered.length ? `
        <div class="shortcuts-grid">
          ${filtered.map(s => {
            const globalIdx = SHORTCUTS_DATA.indexOf(s);
            const scKey = `sc-${globalIdx}`;
            const isDone = !!state.completedShortcuts[scKey];
            return `
              <article class="shortcut-card ${isDone ? 'memorized' : ''}">
                <div class="mcq-head" style="margin-bottom:0;">
                  <div class="badges">
                    <span class="badge badge-dept">${escapeHtml(s.subject)}</span>
                    <span class="badge badge-mcq">${escapeHtml(s.badge)}</span>
                  </div>
                  <label class="toggle-inline">
                    <input type="checkbox" data-sc-done="${scKey}" ${isDone ? 'checked' : ''} />
                    ${isDone ? 'Completed' : 'Mark Done'}
                  </label>
                </div>
                <h3>${escapeHtml(s.title)}</h3>
                <div class="mnemonic-box">🧠 ${escapeHtml(s.mnemonic)}</div>
                <ul class="shortcut-points">
                  ${s.points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
                </ul>
                <div class="quick-rule">⚡ <strong>Quick Rule:</strong> ${escapeHtml(s.quickRule)}</div>
              </article>
            `;
          }).join('')}
        </div>
      ` : '<div class="card empty-state"><p>No shortcut cards match this filter. Try selecting "All Chapters".</p></div>'}
    `;
  }

  function renderModuleNotes(stage, notes) {
    const q = modNotesSearch.trim().toLowerCase();
    const filtered = notes.filter(ch => {
      if (!q) return true;
      const hay = `${ch.title} ${ch.summary} ${ch.sections.map(s => `${s.heading} ${s.content}`).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    stage.innerHTML = `
      <div class="card flashcard-toolbar">
        <input type="search" id="modNotesSearchInput" class="search-input" style="max-width: 360px;" value="${escapeHtml(modNotesSearch)}" placeholder="Search inside ${escapeHtml(activeModuleSubj)} notes..." />
        <div class="filter-actions">
          <button class="btn btn-sm btn-ghost" id="modExpandNotesBtn">Expand All</button>
          <button class="btn btn-sm btn-ghost" id="modCollapseNotesBtn">Collapse All</button>
        </div>
      </div>
      <div class="syllabus-list">
        ${filtered.length ? filtered.map(ch => {
          const isRead = !!state.readNotes[ch.id];
          const isCollapsed = !!state.collapsedNotes[ch.id] && !q;
          return `
            <article class="deep-chapter-card ${isRead ? 'read-done' : ''} ${isCollapsed ? 'collapsed' : ''}">
              <div class="subject-header" data-toggle-note-ch="${ch.id}">
                <div class="subject-title-wrap">
                  <div>
                    <div class="badges" style="margin-bottom: 4px;">
                      <span class="badge badge-written">${escapeHtml(ch.badge)}</span>
                      <span class="badge badge-mcq">⏱ ${escapeHtml(ch.readTime)}</span>
                    </div>
                    <h3>${escapeHtml(ch.title)}</h3>
                    <p class="muted small">${escapeHtml(ch.summary)}</p>
                  </div>
                </div>
                <div class="subject-right">
                  <label class="toggle-inline">
                    <input type="checkbox" data-read-note="${ch.id}" ${isRead ? 'checked' : ''} />
                    ${isRead ? 'Mastered' : 'Mark Read'}
                  </label>
                  <span class="chevron">▼</span>
                </div>
              </div>
              <div class="deep-chapter-body">
                ${ch.sections.map(sec => `
                  <div class="deep-section">
                    <h4>${escapeHtml(sec.heading)}</h4>
                    <pre>${escapeHtml(sec.content)}</pre>
                  </div>
                `).join('')}
              </div>
            </article>
          `;
        }).join('') : '<div class="card empty-state"><p>No matching study notes found.</p></div>'}
      </div>
    `;
  }

  function renderModuleMCQs(stage, mcqs) {
    const topics = [...new Set(mcqs.map(q => q.topic))].sort();
    if (modMcqTopic !== 'all' && !topics.includes(modMcqTopic)) modMcqTopic = 'all';

    const query = modMcqSearch.trim().toLowerCase();
    const filtered = mcqs.filter(q => {
      if (modMcqTopic !== 'all' && q.topic !== modMcqTopic) return false;
      if (modMcqExam !== 'all' && q.exam !== modMcqExam && q.exam !== 'Both') return false;
      if (query) {
        const hay = `${q.q} ${q.topic} ${q.exp} ${q.options.join(' ')}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      const picked = state.mcqAnswers[q.id];
      if (modMcqStatus === 'unanswered' && picked !== undefined) return false;
      if (modMcqStatus === 'wrong' && (picked === undefined || picked === q.ans)) return false;
      if (modMcqStatus === 'correct' && picked !== q.ans) return false;
      return true;
    });

    const correctCnt = mcqs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
    const attemptedCnt = mcqs.filter(q => state.mcqAnswers[q.id] !== undefined).length;
    const letters = ['A', 'B', 'C', 'D'];

    stage.innerHTML = `
      <div class="card flashcard-toolbar">
        <div class="qa-right-controls">
          <input type="search" id="modMcqSearchInput" class="search-input" style="width: 190px;" value="${escapeHtml(modMcqSearch)}" placeholder="Search MCQs..." />
          <select id="modMcqTopicSelect" class="select-input" style="width: auto; max-width: 210px;">
            <option value="all">All Chapters (${topics.length})</option>
            ${topics.map(t => {
              const cnt = mcqs.filter(q => q.topic === t).length;
              return `<option value="${escapeHtml(t)}" ${modMcqTopic === t ? 'selected' : ''}>${escapeHtml(topicLabel(t))} (${cnt})</option>`;
            }).join('')}
          </select>
          ${isNonItOnly() ? '' : `
          <select id="modMcqExamSelect" class="select-input" style="width: auto;">
            <option value="all" ${modMcqExam === 'all' ? 'selected' : ''}>All Exam Patterns</option>
            <option value="Petrobangla" ${modMcqExam === 'Petrobangla' ? 'selected' : ''}>⛽ Petrobangla (BUET)</option>
            <option value="KUET" ${modMcqExam === 'KUET' ? 'selected' : ''}>🎓 KUET Pattern</option>
          </select>
          `}
          <select id="modMcqStatusSelect" class="select-input" style="width: auto;">
            <option value="all" ${modMcqStatus === 'all' ? 'selected' : ''}>All Status</option>
            <option value="unanswered" ${modMcqStatus === 'unanswered' ? 'selected' : ''}>Unanswered Only</option>
            <option value="wrong" ${modMcqStatus === 'wrong' ? 'selected' : ''}>❌ Wrong Only</option>
            <option value="correct" ${modMcqStatus === 'correct' ? 'selected' : ''}>✅ Correct Only</option>
          </select>
        </div>
        <div class="qa-right-controls">
          <span class="score-pill">Score: ${correctCnt}/${attemptedCnt}</span>
          <label class="toggle-inline">
            <input type="checkbox" id="modStudyModeCheck" ${modStudyMode ? 'checked' : ''} />
            Study Mode
          </label>
          <button class="btn btn-sm btn-ghost" id="modResetMcqBtn">↺ Reset ${escapeHtml(activeModuleSubj)}</button>
        </div>
      </div>

      <div class="qa-list">
        ${filtered.length ? filtered.slice(0, modMcqLimit).map((q, idx) => {
          const picked = state.mcqAnswers[q.id];
          const revealed = picked !== undefined || modStudyMode;
          return `
            <article class="mcq-card">
              <div class="mcq-head">
                <div class="badges">
                  <span class="badge badge-mcq">${escapeHtml(topicLabel(q.topic))}</span>
                  ${isNonItOnly() ? '' : `<span class="badge badge-day">🎯 ${escapeHtml(q.exam === 'Both' ? 'Petrobangla & KUET' : q.exam)}</span>`}
                </div>
                <span class="muted small">Q#${idx + 1} / ${filtered.length}</span>
              </div>
              <div class="mcq-q">${escapeHtml(formatQuestionText(q.q))}</div>
              <div class="mcq-options">
                ${q.options.map((opt, optIdx) => {
                  let cls = 'mcq-opt';
                  if (revealed) {
                    if (optIdx === q.ans) cls += ' correct';
                    else if (picked === optIdx) cls += ' wrong';
                  }
                  return `
                    <button class="${cls}" data-mcq-id="${q.id}" data-opt-idx="${optIdx}">
                      <strong>${letters[optIdx]}.</strong> ${escapeHtml(opt)}
                    </button>
                  `;
                }).join('')}
              </div>
              ${revealed ? renderMCQFeedback(q, picked, modStudyMode, false) : ''}
            </article>
          `;
        }).join('') : '<div class="card empty-state"><p>No MCQs match this chapter/filter! 🎉</p></div>'}
      </div>
      ${filtered.length > modMcqLimit ? `<div class="pp-load-more"><button class="btn btn-primary" id="modMcqLoadMoreBtn">⬇ Load 30 More MCQs (${filtered.length - modMcqLimit} remaining)</button></div>` : ''}
    `;
  }

  function renderModuleWritten(stage, wrs) {
    if (!wrs.length) {
      stage.innerHTML = isNonItOnly()
        ? '<div class="card empty-state"><p>GK is primarily MCQ-focused — practice GK MCQs, Rules, Shortcuts &amp; Flashcards in the tabs above!</p></div>'
        : '<div class="card empty-state"><p>GK is primarily MCQ + Viva — open the <strong>Viva &amp; Practical</strong> tab for Petrobangla &amp; KUET descriptive GK Q&amp;As!</p></div>';
      return;
    }
    const drafts = state.writtenDrafts || {};
    stage.innerHTML = `
      <div class="qa-list">
        ${wrs.map((w, idx) => {
          const isOpen = openWritten[w.id] === true;
          const isMastered = !!state.masteredWritten[w.id];
          const draftVal = drafts[w.id] || '';
          return `
            <article class="written-card ${isMastered ? 'mastered' : ''}">
              <div class="mcq-head">
                <div class="badges">
                  <span class="badge badge-written">${escapeHtml(w.badge)}</span>
                  ${isNonItOnly() ? '' : `<span class="badge badge-day">🎯 ${escapeHtml(w.exam === 'Both' ? 'Petrobangla & KUET' : w.exam)}</span>`}
                </div>
                <div class="topic-actions">
                  <label class="toggle-inline">
                    <input type="checkbox" data-written-master="${w.id}" ${isMastered ? 'checked' : ''} />
                    Mastered
                  </label>
                  <button class="btn btn-sm ${isOpen ? 'btn-ghost' : 'btn-primary'}" data-toggle-written="${w.id}">
                    ${isOpen ? '🙈 Hide Model Solution' : '👁 Compare Model Solution'}
                  </button>
                </div>
              </div>
              <div class="written-q">Q${idx + 1}. ${escapeHtml(w.q)}</div>
              <div class="written-pad-wrap">
                <label class="small muted">✍️ <strong>Your Handwritten / Code Practice Pad</strong> (auto-saved):</label>
                <textarea class="written-pad" rows="4" data-written-draft="${w.id}" placeholder="${isNonItOnly() ? 'Draft your calculation steps, grammar solution, or short note here BEFORE revealing the model answer...' : 'Draft your SQL query, C code, calculation steps, or short note here BEFORE revealing the model answer...'}">${escapeHtml(draftVal)}</textarea>
              </div>
              ${isOpen ? `<div class="written-ans-box"><pre>${escapeHtml(w.ans)}</pre></div>` : ''}
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function formatRuleBody(text) {
    const lines = String(text || '').split('\n').map(l => l.trim()).filter(Boolean);
    if (!lines.length) return '';
    return `<div class="rule-body-structured">${lines.map(line => {
      // Numbered section heading: e.g. "1. Storage Classes (...):"
      const numMatch = line.match(/^(\d+\.)\s+([^:]+):(.*)$/);
      if (numMatch) {
        const [, num, head, rest] = numMatch;
        return `<div class="rule-sec-title"><span class="rule-sec-num">${escapeHtml(num)}</span> <strong>${escapeHtml(head.trim())}</strong>${rest.trim() ? `<span class="rule-sec-sub">: ${escapeHtml(rest.trim())}</span>` : ''}</div>`;
      }
      // Bullet line: "- key: value" or "• key: value"
      if (/^[-•]\s+/.test(line)) {
        const body = line.replace(/^[-•]\s+/, '');
        const colonIdx = body.indexOf(':');
        let contentHtml = '';
        if (colonIdx > 0 && colonIdx < 48) {
          const key = body.slice(0, colonIdx).trim();
          const val = body.slice(colonIdx + 1).trim();
          const valHtml = val.includes(' | ')
            ? val.split(' | ').map(p => `<span class="rule-chip">${escapeHtml(p.trim())}</span>`).join(' ')
            : escapeHtml(val);
          contentHtml = `<strong class="rule-key">${escapeHtml(key)}:</strong> ${valHtml}`;
        } else {
          contentHtml = escapeHtml(body);
        }
        return `<div class="rule-bullet">${contentHtml}</div>`;
      }
      return `<div class="rule-para">${escapeHtml(line)}</div>`;
    }).join('')}</div>`;
  }

  function renderModuleRules(stage, rules, mcqs, mod) {
    const chapters = [...new Set(rules.map(r => r.chapter))];
    if (modRulesChapter !== 'all' && !chapters.includes(modRulesChapter)) modRulesChapter = 'all';

    const q = modRulesSearch.trim().toLowerCase();
    const filtered = rules.filter(r => {
      const done = !!(state.completedRules || {})[r.id];
      if (modRulesChapter !== 'all' && r.chapter !== modRulesChapter) return false;
      if (modRulesStatus === 'done' && !done) return false;
      if (modRulesStatus === 'pending' && done) return false;
      if (q) {
        const hay = `${r.chapter} ${r.title} ${r.rule} ${(r.examples || []).join(' ')} ${r.trap || ''} ${r.shortcut || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const masteredCount = rules.filter(r => (state.completedRules || {})[r.id]).length;

    stage.innerHTML = `
      <div class="card qa-toolbar">
        <div class="qa-toolbar-top">
          <div>
            <span class="eyebrow">100% In-App Complete Rulebook — No External Links</span>
            <h3>📖 ${escapeHtml(mod.name)} — Rule-by-Rule Guide &amp; Worked Examples</h3>
          </div>
          <span class="score-pill">${masteredCount} / ${rules.length} Rules Mastered</span>
        </div>
        <div class="qa-controls-row">
          <div class="qa-right-controls">
            <select id="modRulesChapterSelect" class="select-input" style="width:auto;">
              <option value="all">All Chapters (${rules.length} Rule Sets)</option>
              ${chapters.map(ch => `<option value="${escapeHtml(ch)}" ${modRulesChapter === ch ? 'selected' : ''}>${escapeHtml(topicLabel(ch))} (${rules.filter(x => x.chapter === ch).length})</option>`).join('')}
            </select>
            <select id="modRulesStatusSelect" class="select-input" style="width:auto;">
              <option value="all" ${modRulesStatus === 'all' ? 'selected' : ''}>All Rules</option>
              <option value="pending" ${modRulesStatus === 'pending' ? 'selected' : ''}>Pending Only</option>
              <option value="done" ${modRulesStatus === 'done' ? 'selected' : ''}>✅ Mastered Only</option>
            </select>
          </div>
          <input type="search" id="modRulesSearchInput" class="search-input" style="width:240px;" value="${escapeHtml(modRulesSearch)}" placeholder="Search rule, formula, example..." />
        </div>
      </div>

      <div class="rules-list">
        ${filtered.length === 0 ? '<div class="card empty-state"><p>No rules match this filter. Try selecting "All Chapters".</p></div>' : filtered.map((rawRule, idx) => {
          const isBn = state.lang === 'bn';
          const r = (isBn && typeof RULES_GK_BN !== 'undefined' && RULES_GK_BN[rawRule.id])
            ? { ...rawRule, ...RULES_GK_BN[rawRule.id] }
            : rawRule;
          const isDone = !!(state.completedRules || {})[r.id];
          const chMcqCount = mcqs.filter(m => m.topic === r.chapter).length;
          return `
            <article class="rule-card ${isDone ? 'rule-mastered' : ''}">
              <div class="rule-card-head">
                <div>
                  <div class="badges">
                    <span class="badge badge-dept">${isBn ? `নিয়ম #${idx + 1}` : `Rule #${idx + 1}`}</span>
                    <span class="badge badge-written">${escapeHtml(topicLabel(r.chapter))}</span>
                    ${r.examTag ? `<span class="badge badge-day">${escapeHtml(r.examTag)}</span>` : ''}
                  </div>
                  <h3>${escapeHtml(r.title)}</h3>
                </div>
                <label class="toggle-inline">
                  <input type="checkbox" data-rule-done="${r.id}" ${isDone ? 'checked' : ''} />
                  ${isDone ? (isBn ? '✅ আয়ত্ত হয়েছে' : '✅ Mastered') : (isBn ? 'আয়ত্ত চিহ্নিত করুন' : 'Mark Mastered')}
                </label>
              </div>

              <div class="rule-body-box">${formatRuleBody(r.rule)}</div>

              ${(r.examples && r.examples.length) ? `
                <div class="rule-examples-wrap">
                  <h4>${isBn ? `💡 সমাধানসহ উদাহরণ (${r.examples.length})` : `💡 Worked Examples (${r.examples.length})`}</h4>
                  <ul class="rule-examples-list">
                    ${r.examples.map((ex, i) => `<li><strong>${isBn ? `উদাহরণ ${i + 1}:` : `Ex ${i + 1}:`}</strong> ${escapeHtml(ex)}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}

              <div class="rule-callouts">
                ${r.trap ? `<div class="rule-trap-box"><strong>${isBn ? '⚠️ পরীক্ষার ট্র্যাপ:' : '⚠️ Exam Trap:'}</strong> ${escapeHtml(r.trap)}</div>` : ''}
                ${r.shortcut ? `<div class="rule-shortcut-box"><strong>${isBn ? '⚡ দ্রুত শর্টকাট:' : '⚡ Fast Shortcut:'}</strong> ${escapeHtml(r.shortcut)}</div>` : ''}
              </div>

              <div class="rule-footer-actions">
                <span class="muted small">${chMcqCount > 0 ? `${chMcqCount} interactive MCQs available for "${r.chapter}"` : `Practice ${mod.id} MCQs to test this rule`}</span>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  ${mod.id === 'CSE' && !isNonItOnly() ? `<button class="btn btn-sm btn-outline" data-jump-rule-easy="${escapeHtml(r.chapter)}">💡 সহজে বুঝো (Easy Learn)</button>` : ''}
                  <button class="btn btn-sm btn-primary" data-jump-rule-mcq="${escapeHtml(chMcqCount > 0 ? r.chapter : 'all')}">❓ Practice ${escapeHtml(chMcqCount > 0 ? r.chapter : mod.id)} MCQs →</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  // ==================== 20-YEAR PAST PAPERS (2006–2025) — IN-APP QUESTION BANK ====================
  const PP_SOURCES = [
    { id: 'all', label: 'All Sources', re: null },
    { id: 'petro', label: '⛽ Petrobangla / Titas / BAPEX / GTCL', re: /petrobangla|titas|bapex|gtcl|bgfcl|sgfl|gas/i },
    { id: 'kuet', label: '🎓 KUET / RUET / CUET', re: /kuet|ruet|cuet/i },
    { id: 'buet', label: '⚡ BUET Pattern / PGCB / BPDB / DESCO', re: /buet|pgcb|bpdb|desco/i },
    { id: 'bcs', label: '🏛️ BCS / BPSC / Bank / BCC', re: /bcs|bpsc|bank|bcc/i }
  ];
  const NONIT_PP_SOURCES = [
    { id: 'all', label: 'All General Exams', re: null },
    { id: 'nsi', label: '🕵️ NSI (AD/FO/JFO/Watcher)', re: /nsi/i },
    { id: 'primary', label: '🏫 Primary Teacher', re: /primary/i },
    { id: 'headmaster', label: '🎓 Headmaster', re: /headmaster/i },
    { id: 'bcs', label: '🏛️ BCS (40th–46th)', re: /bcs|bpsc/i },
    { id: 'ntrca', label: '📚 NTRCA', re: /ntrca/i },
    { id: 'bank', label: '🏦 Bangladesh Bank & Combined Bank', re: /bb |bangladesh bank|bank/i },
    { id: 'ministry', label: '📋 Ministry / Govt', re: /ministry|food|govt/i }
  ];
  const PP_SUBJ_LABEL = { CSE: '💻 CSE', Bangla: '📖 বাংলা', English: '✍️ English', Math: '🧮 Math', GK: '🌍 GK' };
  let ppView = 'mcq';
  let ppSubj = 'all';
  let ppSource = 'all';
  let ppTopic = 'all';
  let ppStatus = 'all';
  let ppSearch = '';
  let ppLimit = 20;
  let ppStudyMode = false;
  let ppEra = 'all';
  let ppPaperStatus = 'all';
  let ppOpenPaper = {};
  let ppShownAns = {};

  function isPastPaperMcq(q) {
    return /^mcq-(ppcse|ppnd|bp|kuet|ppgen)-/.test(q.id);
  }
  function getPastMcqs() {
    return getAllowedMcqs().filter(isPastPaperMcq);
  }
  function getPastWritten() {
    return getAllowedWritten().filter(w => /^wr-pp(cse|nd)-/.test(w.id));
  }
  function mcqSourceTag(q) {
    const m = q.q.match(/^\[([^\]]+)\]/);
    if (isNonItOnly()) {
      if (m && !/petrobangla|kuet|buet|bapex|gtcl|titas|pgcb|bpdb|desco|ap\b/i.test(m[1])) return m[1];
      return 'General Job Exam';
    }
    return m ? m[1] : (q.exam === 'KUET' ? 'KUET Pattern' : q.exam === 'Petrobangla' ? 'Petrobangla / BUET Pattern' : 'Petrobangla & KUET');
  }
  function mcqTextWithoutTag(q) {
    return q.q.replace(/^\[[^\]]+\]\s*/, '');
  }
  function ppPill(attr, val, cur, label) {
    return `<button class="pill ${cur === val ? 'active' : ''}" data-${attr}="${escapeHtml(val)}">${label}</button>`;
  }

  function renderPastPapers() {
    const pastMcqs = getPastMcqs();
    const pastWr = getPastWritten();
    const archive = getActivePastPapersArchive();
    const papersDone = archive.filter(p => state.completedPapers[p.id]).length;
    const mcqCorrect = pastMcqs.filter(q => state.mcqAnswers[q.id] === q.ans).length;
    const mcqTried = pastMcqs.filter(q => state.mcqAnswers[q.id] !== undefined).length;
    const paperQs = archive.reduce((a, p) => a + p.questions.length, 0);

    document.getElementById('papersProgressPill').textContent = `${papersDone} / ${archive.length} Papers Completed`;
    const statsItems = [
      ['❓', pastMcqs.length, 'Past MCQs'],
      ['✅', `${mcqCorrect}/${mcqTried}`, 'Your Score'],
      ['📜', `${papersDone}/${archive.length}`, 'Papers Done'],
      ['📝', paperQs, 'Paper Solved Qs'],
      ['✍️', pastWr.length, 'Written Solutions']
    ];
    document.getElementById('ppStatsRow').innerHTML = statsItems.map(([i, v, l]) => `<div class="pp-stat"><span>${i}</span><strong>${v}</strong><small>${l}</small></div>`).join('');

    document.getElementById('ppViewMcqCount').textContent = `${pastMcqs.length} questions • click to answer`;
    document.getElementById('ppViewPaperCount').textContent = `${archive.length} papers • ${paperQs} solved Qs`;
    document.getElementById('ppViewWrCount').textContent = `${pastWr.length} full model answers`;
    document.querySelectorAll('#ppViewSwitch .pp-view-btn').forEach(b => b.classList.toggle('active', b.dataset.ppView === ppView));

    if (ppView === 'papers') renderPpPapers();
    else if (ppView === 'written') renderPpWritten(pastWr);
    else renderPpMcqs(pastMcqs);
  }

  function renderPpMcqs(pastMcqs) {
    const bySubj = pastMcqs.filter(q => ppSubj === 'all' || q.subject === ppSubj);
    const topics = [...new Set(bySubj.map(q => q.topic))].sort();
    if (ppTopic !== 'all' && !topics.includes(ppTopic)) ppTopic = 'all';
    const activeSources = isNonItOnly() ? NONIT_PP_SOURCES : PP_SOURCES;
    const src = activeSources.find(s => s.id === ppSource) || activeSources[0];
    const query = ppSearch.trim().toLowerCase();

    const filtered = bySubj.filter(q => {
      if (ppTopic !== 'all' && q.topic !== ppTopic) return false;
      if (src.re && !src.re.test(mcqSourceTag(q))) return false;
      const picked = state.mcqAnswers[q.id];
      if (ppStatus === 'unanswered' && picked !== undefined) return false;
      if (ppStatus === 'wrong' && (picked === undefined || picked === q.ans)) return false;
      if (ppStatus === 'correct' && picked !== q.ans) return false;
      if (query && !`${q.q} ${q.topic} ${q.options.join(' ')} ${q.exp}`.toLowerCase().includes(query)) return false;
      return true;
    });

    document.getElementById('ppFilterBar').innerHTML = `
      <div class="pp-filter-row">
        <span class="pp-filter-label">Subject</span>
        <div class="phase-pills">
          ${ppPill('pp-subj', 'all', ppSubj, `All (${pastMcqs.length})`)}
          ${Object.keys(PP_SUBJ_LABEL).filter(isSubjectAllowed).map(s => ppPill('pp-subj', s, ppSubj, `${PP_SUBJ_LABEL[s]} (${pastMcqs.filter(q => q.subject === s).length})`)).join('')}
        </div>
      </div>
      <div class="pp-filter-row">
        <span class="pp-filter-label">Exam</span>
        <div class="phase-pills">
          ${activeSources.map(s => ppPill('pp-source', s.id, ppSource, s.label)).join('')}
        </div>
      </div>
      <div class="pp-filter-row pp-filter-controls">
        <select id="ppTopicSelect" class="select-input">
          <option value="all">All Chapters (${topics.length})</option>
          ${topics.map(t => `<option value="${escapeHtml(t)}" ${ppTopic === t ? 'selected' : ''}>${escapeHtml(t)} (${bySubj.filter(q => q.topic === t).length})</option>`).join('')}
        </select>
        <select id="ppStatusSelect" class="select-input">
          <option value="all" ${ppStatus === 'all' ? 'selected' : ''}>All Status</option>
          <option value="unanswered" ${ppStatus === 'unanswered' ? 'selected' : ''}>Not Answered</option>
          <option value="wrong" ${ppStatus === 'wrong' ? 'selected' : ''}>❌ Wrong Only</option>
          <option value="correct" ${ppStatus === 'correct' ? 'selected' : ''}>✅ Correct Only</option>
        </select>
        <input type="search" id="ppSearchInput" class="search-input" value="${escapeHtml(ppSearch)}" placeholder="🔍 Search question..." />
        <label class="toggle-inline"><input type="checkbox" id="ppStudyModeCheck" ${ppStudyMode ? 'checked' : ''} /> 📖 Show all answers</label>
      </div>
      <div class="pp-result-line">Showing <strong>${Math.min(ppLimit, filtered.length)}</strong> of <strong>${filtered.length}</strong> questions</div>
    `;

    const letters = ['A', 'B', 'C', 'D'];
    const list = filtered.slice(0, ppLimit);
    document.getElementById('pastPapersList').innerHTML = !filtered.length
      ? '<div class="card empty-state"><p>এই filter-এ কোনো প্রশ্ন নেই — Subject/Exam "All" করে দেখো।</p></div>'
      : `<div class="qa-list">
          ${list.map((q, idx) => {
            const picked = state.mcqAnswers[q.id];
            const revealed = picked !== undefined || ppStudyMode;
            return `
              <article class="mcq-card pp-mcq-card">
                <div class="mcq-head">
                  <div class="badges">
                    <span class="badge badge-written">📜 ${escapeHtml(mcqSourceTag(q))}</span>
                    <span class="badge badge-mcq">${escapeHtml(PP_SUBJ_LABEL[q.subject] || q.subject)} • ${escapeHtml(q.topic)}</span>
                  </div>
                  <span class="pp-qno">Q${idx + 1}</span>
                </div>
                <div class="mcq-q">${escapeHtml(mcqTextWithoutTag(q))}</div>
                <div class="mcq-options">
                  ${q.options.map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (revealed) {
                      if (oi === q.ans) cls += ' correct';
                      else if (picked === oi) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-pp-mcq-id="${q.id}" data-opt-idx="${oi}"><strong>${letters[oi]}.</strong> ${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${revealed ? renderMCQFeedback(q, picked, ppStudyMode && picked === undefined, false) : ''}
              </article>
            `;
          }).join('')}
        </div>
        ${filtered.length > ppLimit ? `<div class="pp-load-more"><button class="btn btn-primary" id="ppLoadMoreBtn">⬇ Load 20 More (${filtered.length - ppLimit} remaining)</button></div>` : ''}`;
  }

  function renderPpPapers() {
    const query = ppSearch.trim().toLowerCase();
    const archive = getActivePastPapersArchive();
    const cats = isNonItOnly()
      ? [
          ['all', 'All Papers'], ['NSI', '🕵️ NSI'], ['Primary', '🏫 Primary Teacher'],
          ['Headmaster', '🎓 Headmaster'], ['BCS', '🏛️ BCS'], ['NTRCA', '📚 NTRCA'],
          ['Bank', '🏦 Bank'], ['Ministry/Govt', '📋 Ministry / Govt']
        ]
      : [
          ['all', 'All Papers'], ['Petrobangla/Gas', '⛽ Petrobangla & Gas'], ['KUET/University', '🎓 KUET & Universities'],
          ['Power/BUET', '⚡ Power / BUET'], ['Bank/BPSC', '🏛️ BPSC & Bank']
        ];
    const filtered = archive.filter(p => {
      if (papersCat !== 'all' && p.category !== papersCat) return false;
      if (ppEra === '2021-2025' && p.year < 2021) return false;
      if (ppEra === '2016-2020' && (p.year < 2016 || p.year > 2020)) return false;
      if (ppEra === '2006-2015' && p.year > 2015) return false;
      if (ppPaperStatus === 'done' && !state.completedPapers[p.id]) return false;
      if (ppPaperStatus === 'pending' && state.completedPapers[p.id]) return false;
      if (query && !`${p.year} ${p.org} ${p.authority} ${p.questions.map(x => `${x.q} ${x.a}`).join(' ')}`.toLowerCase().includes(query)) return false;
      return true;
    }).sort((a, b) => b.year - a.year);

    document.getElementById('ppFilterBar').innerHTML = `
      <div class="pp-filter-row">
        <span class="pp-filter-label">${isNonItOnly() ? 'Exam Type' : 'Organization'}</span>
        <div class="phase-pills">${cats.map(([v, l]) => ppPill('pp-cat', v, papersCat, `${l} (${v === 'all' ? archive.length : archive.filter(p => p.category === v).length})`)).join('')}</div>
      </div>
      <div class="pp-filter-row pp-filter-controls">
        <select id="ppEraSelect" class="select-input">
          <option value="all" ${ppEra === 'all' ? 'selected' : ''}>All Years (2006–2025)</option>
          <option value="2021-2025" ${ppEra === '2021-2025' ? 'selected' : ''}>2021–2025</option>
          <option value="2016-2020" ${ppEra === '2016-2020' ? 'selected' : ''}>2016–2020</option>
          <option value="2006-2015" ${ppEra === '2006-2015' ? 'selected' : ''}>2006–2015</option>
        </select>
        <select id="ppPaperStatusSelect" class="select-input">
          <option value="all" ${ppPaperStatus === 'all' ? 'selected' : ''}>All Papers</option>
          <option value="pending" ${ppPaperStatus === 'pending' ? 'selected' : ''}>Pending</option>
          <option value="done" ${ppPaperStatus === 'done' ? 'selected' : ''}>✅ Completed</option>
        </select>
        <input type="search" id="ppSearchInput" class="search-input" value="${escapeHtml(ppSearch)}" placeholder="${isNonItOnly() ? '🔍 Search NSI, BCS, Primary, NTRCA, Bank...' : '🔍 Search year, SQL, Titas...'}" />
      </div>
      <div class="pp-result-line">প্রতিটা paper-এ click করে খোলো → প্রশ্ন পড়ে নিজে উত্তর ভাবো → "👁 Show Answer" চাপো।</div>
    `;

    const el = document.getElementById('pastPapersList');
    if (!filtered.length) {
      el.innerHTML = '<div class="card empty-state"><p>এই filter-এ কোনো paper নেই।</p></div>';
      return;
    }
    el.innerHTML = filtered.map(p => {
      const isDone = !!state.completedPapers[p.id];
      const isOpen = !!ppOpenPaper[p.id] || !!query;
      const allShown = p.questions.every((_, i) => ppShownAns[`${p.id}-${i}`]);
      return `
        <article class="pp-paper-card ${isDone ? 'done' : ''} ${isOpen ? 'open' : ''}">
          <div class="pp-paper-head" data-pp-open="${p.id}">
            <div class="pp-year-badge">${p.year}</div>
            <div class="pp-paper-title">
              <h3>${escapeHtml(p.org)}</h3>
              <p class="muted small">${escapeHtml(p.authority)} • ${p.questions.length} Questions</p>
            </div>
            <div class="pp-paper-right">
              ${isDone ? '<span class="badge badge-nondept">✅ Completed</span>' : ''}
              <span class="pp-chevron">${isOpen ? '▲' : '▼'}</span>
            </div>
          </div>
          ${isOpen ? `
            <div class="pp-paper-body">
              <div class="pp-paper-actions">
                <button class="btn btn-sm btn-ghost" data-pp-showall="${p.id}">${allShown ? '🙈 Hide All Answers' : '👁 Show All Answers'}</button>
                <label class="toggle-inline"><input type="checkbox" data-paper-done="${p.id}" ${isDone ? 'checked' : ''} /> ${isDone ? '✅ Completed' : 'Mark as Completed'}</label>
              </div>
              <ol class="pp-q-list">
                ${p.questions.map((item, i) => {
                  const key = `${p.id}-${i}`;
                  const shown = !!ppShownAns[key];
                  return `
                    <li class="pp-q-item">
                      <div class="pp-q-top"><span class="badge badge-day">${escapeHtml(item.type)}</span></div>
                      <div class="pp-q-text">${escapeHtml(item.q)}</div>
                      ${shown
                        ? `<div class="pp-ans-box"><strong>✅ Answer:</strong> ${escapeHtml(item.a)}</div>`
                        : ''}
                      <button class="btn btn-sm ${shown ? 'btn-ghost' : 'btn-primary'}" data-pp-ans="${key}">${shown ? '🙈 Hide Answer' : '👁 Show Answer'}</button>
                    </li>
                  `;
                }).join('')}
              </ol>
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  }

  function renderPpWritten(pastWr) {
    const all = ppSubj === 'all' ? pastWr : pastWr.filter(w => w.subject === ppSubj);
    const query = ppSearch.trim().toLowerCase();
    const list = query ? all.filter(w => `${w.q} ${w.ans} ${w.badge}`.toLowerCase().includes(query)) : all;

    document.getElementById('ppFilterBar').innerHTML = `
      <div class="pp-filter-row">
        <span class="pp-filter-label">Subject</span>
        <div class="phase-pills">
          ${ppPill('pp-subj', 'all', ppSubj, `All (${pastWr.length})`)}
          ${Object.keys(PP_SUBJ_LABEL).filter(isSubjectAllowed).map(s => ppPill('pp-subj', s, ppSubj, `${PP_SUBJ_LABEL[s]} (${pastWr.filter(w => w.subject === s).length})`)).join('')}
        </div>
      </div>
      <div class="pp-filter-row pp-filter-controls">
        <input type="search" id="ppSearchInput" class="search-input" value="${escapeHtml(ppSearch)}" placeholder="🔍 Search written question..." />
      </div>
      <div class="pp-result-line">প্রথমে নিজে খাতায় লিখো, তারপর "👁 Show Solution" চেপে মিলিয়ে নাও।</div>
    `;

    document.getElementById('pastPapersList').innerHTML = !list.length
      ? '<div class="card empty-state"><p>এই filter-এ কোনো written প্রশ্ন নেই।</p></div>'
      : `<div class="qa-list">${list.map((w, idx) => {
          const key = `wr-${w.id}`;
          const shown = !!ppShownAns[key];
          const mastered = !!state.masteredWritten[w.id];
          return `
            <article class="written-card ${mastered ? 'mastered' : ''}">
              <div class="mcq-head">
                <div class="badges">
                  <span class="badge badge-written">${escapeHtml(PP_SUBJ_LABEL[w.subject] || w.subject)}</span>
                  <span class="badge badge-day">${escapeHtml(w.badge || '')}</span>
                </div>
                <label class="toggle-inline"><input type="checkbox" data-written-master="${w.id}" ${mastered ? 'checked' : ''} /> Mastered</label>
              </div>
              <div class="written-q">Q${idx + 1}. ${escapeHtml(w.q)}</div>
              ${shown ? `<div class="written-ans-box"><pre>${escapeHtml(w.ans)}</pre></div>` : ''}
              <button class="btn btn-sm ${shown ? 'btn-ghost' : 'btn-primary'}" data-pp-ans="${key}">${shown ? '🙈 Hide Solution' : '👁 Show Solution'}</button>
            </article>
          `;
        }).join('')}</div>`;
  }

  // ==================== DEDICATED COMPLETED ARCHIVE ====================
  function renderCompletedArchive() {
    document.querySelectorAll('#completedFilterPills .pill').forEach(p => {
      p.classList.toggle('active', p.dataset.compCat === completedFilter);
    });

    const groups = [];

    const allRules = getAllowedRules();
    const doneRules = allRules.filter(r => (state.completedRules || {})[r.id]);
    groups.push({
      key: 'rules', title: `📖 Mastered Rule-by-Rule Guides (${doneRules.length}/${allRules.length})`,
      items: doneRules.map(r => ({ label: r.title, sub: `${r.subject} • ${r.chapter}`, unmarkType: 'rule', unmarkId: r.id }))
    });

    const activePapers = getActivePastPapersArchive();
    const donePapers = activePapers.filter(p => state.completedPapers[p.id]);
    groups.push({
      key: 'papers', title: `📜 Completed Past Papers (${donePapers.length}/${activePapers.length})`,
      items: donePapers.map(p => ({ label: `[${p.year}] ${p.org}`, sub: p.category, unmarkType: 'paper', unmarkId: p.id }))
    });

    const allowedNotes = getAllowedNotes();
    const doneNotes = allowedNotes.filter(n => state.readNotes[n.id]);
    groups.push({
      key: 'notes', title: `📘 Completed Deep Study Chapters (${doneNotes.length}/${allowedNotes.length})`,
      items: doneNotes.map(n => ({ label: n.title, sub: `${n.subject} • ${n.badge}`, unmarkType: 'note', unmarkId: n.id }))
    });

    const allowedFc = getAllowedFlashcards();
    const doneCards = allowedFc.filter(c => state.memorizedCards[c.id]);
    groups.push({
      key: 'flashcards', title: `⚡ Memorized Fast Flashcards (${doneCards.length}/${allowedFc.length})`,
      items: doneCards.map(c => ({ label: c.front, sub: `${c.subject} • ${c.topic}`, unmarkType: 'card', unmarkId: c.id }))
    });

    const allowedSc = getAllowedShortcuts();
    const doneSc = SHORTCUTS_DATA.map((s, idx) => ({ s, key: `sc-${idx}` })).filter(x => isSubjectAllowed(x.s.subject) && state.completedShortcuts[x.key]);
    groups.push({
      key: 'shortcuts', title: `🧠 Completed Shortcut & Memory Cards (${doneSc.length}/${allowedSc.length})`,
      items: doneSc.map(x => ({ label: x.s.title, sub: `${x.s.subject} • ${x.s.badge}`, unmarkType: 'shortcut', unmarkId: x.key }))
    });

    const doneTopics = getAllTopics().filter(t => state.completedTopics[t.id]);
    groups.push({
      key: 'syllabus', title: `📚 Completed Syllabus Topics (${doneTopics.length}/${getAllTopics().length})`,
      items: doneTopics.map(t => ({ label: t.title, sub: `${t.subjectTitle} • ${t.days}`, unmarkType: 'topic', unmarkId: t.id }))
    });

    const doneDays = SIXTY_DAY_PLAN.filter(d => state.completedDays[d.day]);
    groups.push({
      key: 'days', title: `📅 Completed 60-Day Study Plan Days (${doneDays.length}/60)`,
      items: doneDays.map(d => ({ label: `Day ${d.day}: ${isNonItOnly() ? d.nonDept : d.cse}`, sub: isNonItOnly() ? d.practice : d.nonDept, unmarkType: 'day', unmarkId: String(d.day) }))
    });

    const allowedWr = getAllowedWritten();
    const doneWritten = allowedWr.filter(w => state.masteredWritten[w.id]);
    groups.push({
      key: 'written', title: `✍️ Mastered Written Model Q&As (${doneWritten.length}/${allowedWr.length})`,
      items: doneWritten.map(w => ({ label: w.q.split('\n')[0], sub: `${w.subject} • ${w.badge}`, unmarkType: 'written', unmarkId: w.id }))
    });

    if (!isNonItOnly()) {
      const doneViva = [];
      VIVA_PRACTICAL_DATA.vivaCategories.forEach(cat => {
        cat.questions.forEach((item, i) => {
          const vk = `viva-${cat.id}-${i}`;
          if (state.completedViva[vk]) doneViva.push({ label: item.q, sub: cat.title, unmarkType: 'viva', unmarkId: vk });
        });
      });
      groups.push({ key: 'viva', title: `🎤 Completed Viva Board Q&As (${doneViva.length})`, items: doneViva });
    }

    const allowedMcqs = getAllowedMcqs();
    const doneMcqs = allowedMcqs.filter(q => state.mcqAnswers[q.id] === q.ans);
    groups.push({
      key: 'mcqs', title: `❓ Correctly Solved MCQs (${doneMcqs.length}/${allowedMcqs.length})`,
      items: doneMcqs.map(q => ({ label: q.q.slice(0, 110), sub: `${q.subject} • ${q.topic}`, unmarkType: 'mcq', unmarkId: q.id }))
    });

    const grandTotal = groups.reduce((acc, g) => acc + g.items.length, 0);
    document.getElementById('completedTotalBadge').textContent = grandTotal;
    document.getElementById('completedSummaryPill').textContent = `${grandTotal} total items completed`;

    const visibleGroups = groups.filter(g => (completedFilter === 'all' || g.key === completedFilter) && g.items.length > 0);
    const el = document.getElementById('completedArchiveContainer');

    if (!visibleGroups.length) {
      el.innerHTML = `
        <div class="card empty-state">
          <h3>🚀 Ready to Track Your Progress!</h3>
          <p class="muted" style="margin-top:6px;">Je kono Past Paper, Deep Chapter, Flashcard, Shortcut, Syllabus Topic, Study Day, Written Q&amp;A ba MCQ mark korlei ekhane automatic nicely organize hoye show korbe!</p>
        </div>
      `;
      return;
    }

    el.innerHTML = visibleGroups.map(g => `
      <article class="subject-card">
        <div class="subject-header" style="cursor:default;">
          <h3>${escapeHtml(g.title)}</h3>
        </div>
        <div class="topic-list">
          ${g.items.map(it => `
            <div class="completed-item-row">
              <div>
                <strong>✅ ${escapeHtml(it.label)}</strong>
                <div class="muted small">${escapeHtml(it.sub)}</div>
              </div>
              <button class="btn btn-sm btn-ghost" data-unmark-type="${it.unmarkType}" data-unmark-id="${escapeHtml(it.unmarkId)}">↺ Move Back to Study</button>
            </div>
          `).join('')}
        </div>
      </article>
    `).join('');
  }

  // ==================== WRONG ANSWERS VAULT (MISTAKE NOTEBOOK) ====================
  function renderWrongVault() {
    const allWrongQs = getAllowedMcqs().filter(q => state.wrongVault[q.id]);
    if (wrongVaultSubj !== 'all' && !isSubjectAllowed(wrongVaultSubj)) wrongVaultSubj = 'all';
    const list = wrongVaultSubj === 'all' ? allWrongQs : allWrongQs.filter(q => q.subject === wrongVaultSubj);

    document.getElementById('wrongVaultBadge').textContent = allWrongQs.length;
    document.getElementById('wrongVaultSummaryPill').textContent =
      `${list.length} mistake${list.length === 1 ? '' : 's'} shown (${allWrongQs.length} total in vault)`;

    document.querySelectorAll('#wrongSubjectPills .pill').forEach(p => {
      p.classList.toggle('active', p.dataset.wrSubj === wrongVaultSubj);
    });

    const el = document.getElementById('wrongVaultList');
    if (!allWrongQs.length) {
      el.innerHTML = `
        <div class="card empty-state">
          <h3>🎉 Your Wrong Vault is Clean!</h3>
          <p class="muted" style="margin-top: 6px;">Kono vhul answer nei! Subject Modules-e MCQ practice koro ba Timed Mock Exam dao — je question-gulo vhul hobe, automatic ekhane save hoye jabe pore practice korar jonno.</p>
        </div>
      `;
      return;
    }

    if (!list.length) {
      el.innerHTML = `<div class="card empty-state"><p>Zero mistakes in <strong>${escapeHtml(wrongVaultSubj)}</strong>! Switch to "All Mistakes" to practice other subjects.</p></div>`;
      return;
    }

    const letters = ['A', 'B', 'C', 'D'];
    el.innerHTML = list.map((q, idx) => {
      const meta = state.wrongVault[q.id];
      const retryPick = vaultRetryPicks[q.id];
      const retried = retryPick !== undefined;
      const gotRightNow = retryPick === q.ans;
      const prevLetter = letters[meta.lastWrong] || '?';
      const prevText = q.options[meta.lastWrong] || '';

      return `
        <article class="mcq-card">
          <div class="mcq-head">
            <div class="badges">
              <span class="badge badge-dept">${escapeHtml(q.subject)}</span>
              <span class="badge badge-mcq">${escapeHtml(q.topic)}</span>
              <span class="badge badge-high">Missed ${meta.count}×</span>
            </div>
            <span class="muted small">Mistake #${idx + 1} / ${list.length}</span>
          </div>
          <div class="wrong-prev-tag">
            Previously answered wrong: <strong>(${prevLetter}) ${escapeHtml(prevText)}</strong> — Try solving it again below!
          </div>
          <div class="mcq-q">${escapeHtml(formatQuestionText(q.q))}</div>
          <div class="mcq-options">
            ${q.options.map((opt, optIdx) => {
              let cls = 'mcq-opt';
              if (retried) {
                if (optIdx === q.ans) cls += ' correct';
                else if (retryPick === optIdx) cls += ' wrong';
              }
              return `
                <button class="${cls}" data-vault-retry-id="${q.id}" data-vault-opt="${optIdx}">
                  <strong>${letters[optIdx]}.</strong> ${escapeHtml(opt)}
                </button>
              `;
            }).join('')}
          </div>
          ${retried ? renderMCQFeedback(q, retryPick, false, true) : ''}
          <div class="wrong-card-footer">
            <span class="muted small">${gotRightNow ? '🎉 Great! You corrected this mistake.' : 'Pick an option above to re-test yourself.'}</span>
            <button class="btn btn-sm ${gotRightNow ? 'btn-primary' : 'btn-ghost'}" data-remove-vault="${q.id}">
              ${gotRightNow ? '✅ Mastered — Remove from Vault' : 'Remove from Vault'}
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  // ==================== 30-DAY UNLOCK ROADMAP, 60-DAY PLAN & 67-TOPIC SYLLABUS ====================
  function renderPlanAndSyllabusView() {
    document.getElementById('roadmap30Block').hidden = activePlanView !== 'roadmap30';
    document.getElementById('scheduleBlock').hidden = activePlanView !== 'schedule';
    document.getElementById('syllabusBlock').hidden = activePlanView !== 'syllabus';
    document.querySelectorAll('#planViewSwitch .pill').forEach(p => {
      p.classList.toggle('active', p.dataset.planView === activePlanView);
    });
  }

  function isRoadmapDayUnlocked(dayNum) {
    if (dayNum <= 1) return true;
    const doneMap = state.roadmap30Done || {};
    return !!doneMap[dayNum - 1];
  }

  function checkAndAutoUnlockDay(dayNum) {
    if (typeof THIRTY_DAY_ROADMAP === 'undefined') return false;
    const dayObj = THIRTY_DAY_ROADMAP.find(x => x.day === dayNum);
    if (!dayObj) return false;
    const stMap = state.roadmap30Study || {};
    const tsMap = state.roadmap30Test || {};
    const visibleSlots = dayObj.slots.map((s, idx) => ({ s, idx })).filter(({ s }) => isSubjectAllowed(s.subj));
    const allComplete = visibleSlots.every(({ idx }) => stMap[`${dayNum}-${idx}`] && tsMap[`${dayNum}-${idx}`]);
    state.roadmap30Done = state.roadmap30Done || {};
    if (allComplete && !state.roadmap30Done[dayNum]) {
      state.roadmap30Done[dayNum] = true;
      showToast(dayNum < 30 ? `🎉 Day ${dayNum} 100% Complete! Day ${dayNum + 1} is now UNLOCKED 🔓` : '🏆 Incredible! All 30 Days Completed!');
      return true;
    }
    return false;
  }

  function renderRoadmapWorkspace() {
    const ws = document.getElementById('rmWorkspaceView');
    const ov = document.getElementById('rmOverviewView');
    if (!ws || !ov) return;
    if (!activeRmSession || typeof THIRTY_DAY_ROADMAP === 'undefined') {
      ws.hidden = true;
      ov.hidden = false;
      return;
    }
    ov.hidden = true;
    ws.hidden = false;

    const { day, slotIdx, mode, limit } = activeRmSession;
    const dayObj = THIRTY_DAY_ROADMAP.find(d => d.day === day);
    if (!dayObj || !dayObj.slots[slotIdx]) { activeRmSession = null; ws.hidden = true; ov.hidden = false; return; }
    const slot = dayObj.slots[slotIdx];
    if (!isSubjectAllowed(slot.subj)) { activeRmSession = null; ws.hidden = true; ov.hidden = false; return; }
    const sk = `${day}-${slotIdx}`;
    const stDone = !!(state.roadmap30Study || {})[sk];
    const tsDone = !!(state.roadmap30Test || {})[sk];

    const allAllowedRules = getAllowedRules();
    const matchingRules = allAllowedRules.filter(
      r => r.subject === slot.subj && r.chapter === slot.topic
    );
    const fallbackRules = matchingRules.length ? matchingRules : allAllowedRules.filter(r => r.subject === slot.subj).slice(0, 3);
    const slotMcqs = MCQ_BANK.filter(q => q.subject === slot.subj && q.topic === slot.topic);
    const slotFlash = FAST_FLASHCARDS.filter(c => c.subject === slot.subj);
    const slotShortcuts = SHORTCUTS_DATA.filter(s => s.subject === slot.subj);
    const slotNotes = DEEP_NOTES.filter(n => n.subject === slot.subj);
    const slotWritten = WRITTEN_QA_BANK.filter(w => w.subject === slot.subj);
    const slotEasy = (slot.subj === 'CSE' && typeof CSE_EASY_LEARN !== 'undefined')
      ? CSE_EASY_LEARN.filter(x => x.chapter === slot.topic || (x.altChapters && x.altChapters.includes(slot.topic)))
      : [];
    const letters = ['A', 'B', 'C', 'D'];
    const hasNext = slotIdx < dayObj.slots.length - 1;
    const nextSlot = hasNext ? dayObj.slots[slotIdx + 1] : null;

    ws.innerHTML = `
      <div class="card rm-ws-header">
        <div class="rm-ws-top">
          <button class="btn btn-sm btn-ghost" id="rmWsBackBtn">← Back to Day ${day} Roadmap</button>
          <div class="rm-ws-nav-pills">
            ${dayObj.slots.map((s, i) => ({ s, i })).filter(({ s }) => isSubjectAllowed(s.subj)).map(({ s, i }) => {
              const k = `${day}-${i}`;
              const bothDone = !!(state.roadmap30Study || {})[k] && !!(state.roadmap30Test || {})[k];
              return `<button class="pill ${i === slotIdx ? 'active' : ''}" data-rm-ws-slot="${i}">${bothDone ? '✅ ' : ''}${escapeHtml(subjLabel(s.subj))}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="rm-ws-title-row">
          <div>
            <span class="eyebrow">Day ${day} • ${escapeHtml(subjLabel(slot.subj))} All-in-One Study Hub (${slotIdx + 1}/5)</span>
            <h2>${escapeHtml(topicLabel(slot.topic))}</h2>
            <p class="muted small">${escapeHtml(slot.task)}</p>
          </div>
          <div class="rm-ws-mode-btns">
            ${slotEasy.length ? `<button class="btn btn-sm ${mode === 'easy' ? 'btn-primary' : 'btn-ghost'}" data-rm-ws-mode="easy">💡 Easy Visual (${slotEasy.length})</button>` : ''}
            <button class="btn btn-sm ${mode === 'study' ? 'btn-primary' : 'btn-ghost'}" data-rm-ws-mode="study">📖 Rules (${fallbackRules.length})</button>
            <button class="btn btn-sm ${mode === 'shortcuts' ? 'btn-primary' : 'btn-ghost'}" data-rm-ws-mode="shortcuts">🧠 Shortcuts (${slotShortcuts.length})</button>
            <button class="btn btn-sm ${mode === 'flashcards' ? 'btn-primary' : 'btn-ghost'}" data-rm-ws-mode="flashcards">⚡ Cards (${slotFlash.length})</button>
            <button class="btn btn-sm ${mode === 'notes' ? 'btn-primary' : 'btn-ghost'}" data-rm-ws-mode="notes">📘 Notes (${slotNotes.length})</button>
            <button class="btn btn-sm ${mode === 'written' ? 'btn-primary' : 'btn-ghost'}" data-rm-ws-mode="written">✍️ Written (${slotWritten.length})</button>
            <button class="btn btn-sm ${mode === 'practice' ? 'btn-primary' : 'btn-ghost'}" data-rm-ws-mode="practice">❓ Practice (${slotMcqs.length})</button>
            <button class="btn btn-sm btn-primary" data-rm-slot-test="${day}:${slotIdx}">⏱️ Mini-Test</button>
          </div>
        </div>
      </div>

      ${mode === 'easy' && slotEasy.length ? `
        <div class="easy-learn-grid">
          ${slotEasy.map(item => `
            <article class="easy-card">
              <div class="easy-card-head">
                <div>
                  <div class="badges">
                    <span class="badge badge-dept">${item.icon} ${escapeHtml(item.chapter)}</span>
                    <span class="badge badge-high">${escapeHtml(item.level)}</span>
                  </div>
                  <h4>${escapeHtml(item.title)}</h4>
                </div>
              </div>
              <p class="easy-plain"><strong>🧠 আসল কথা:</strong> ${escapeHtml(item.plain)}</p>
              ${item.diagram ? `<div class="easy-diagram-box">${item.diagram}</div>` : ''}
              <div class="easy-analogy">${escapeHtml(item.analogy)}</div>
              <pre class="easy-steps">${escapeHtml(item.steps)}</pre>
              <div class="easy-shortcut"><strong>🎯 পরীক্ষার শর্টকাট:</strong> ${escapeHtml(item.shortcut)}</div>
              <div class="easy-trap"><strong>🚫 সাবধান (Trap):</strong> ${escapeHtml(item.trap)}</div>
            </article>
          `).join('')}
        </div>
        <div class="card rm-ws-complete-bar">
          <div>
            <strong>${stDone ? '✅ Visual Guide Completed!' : 'সহজ ভিজ্যুয়াল গাইড বোঝা শেষ?'}</strong>
            <p class="muted small">এবার নিচের বাটনে ক্লিক করে এই টপিকের MCQ প্র্যাকটিস করো (Study Mode সহ)!</p>
          </div>
          <div class="rm-slot-btns">
            <button class="btn btn-ghost" data-rm-ws-mode="study">📖 Full Rules দেখো</button>
            <button class="btn btn-primary" id="rmWsMarkStudyBtn">✅ Mark Study Done &amp; Practice →</button>
          </div>
        </div>
      ` : mode === 'shortcuts' ? `
        <div class="shortcuts-grid">
          ${slotShortcuts.map(s => `
            <article class="shortcut-card">
              <span class="badge badge-day">${escapeHtml(s.badge || slot.subj)}</span>
              <h4>${escapeHtml(s.title)}</h4>
              <pre>${escapeHtml(s.content)}</pre>
            </article>
          `).join('')}
        </div>
        <div class="card rm-ws-complete-bar">
          <strong>Done reading ${escapeHtml(subjLabel(slot.subj))} Shortcuts?</strong>
          <button class="btn btn-primary" id="rmWsMarkStudyBtn">✅ Mark Study Done & Go to Practice →</button>
        </div>
      ` : mode === 'flashcards' ? `
        <div class="card">
          <h4>⚡ ${escapeHtml(subjLabel(slot.subj))} Fast Memory Flashcards (${slotFlash.length})</h4>
          <ul class="rule-examples-list" style="margin-top:10px;">
            ${slotFlash.slice(0, 30).map(fc => `<li><strong>${escapeHtml(fc.front)}</strong> → ${escapeHtml(fc.back)}</li>`).join('')}
          </ul>
        </div>
        <div class="card rm-ws-complete-bar">
          <strong>Done revising Flashcards?</strong>
          <button class="btn btn-primary" id="rmWsMarkStudyBtn">✅ Mark Study Done & Go to Practice →</button>
        </div>
      ` : mode === 'notes' ? `
        <div class="syllabus-list">
          ${slotNotes.map(n => `
            <article class="card" style="margin-bottom:12px;">
              <span class="badge badge-dept">${escapeHtml(n.badge || slot.subj)}</span>
              <h3 style="margin:6px 0;">${escapeHtml(n.title)}</h3>
              <p class="muted small" style="margin-bottom:10px;">${escapeHtml(n.summary || '')}</p>
              ${(n.sections || []).map(sec => `
                <div style="margin-top:10px;">
                  <strong>${escapeHtml(sec.heading)}</strong>
                  <div class="rule-body-box" style="margin-top:4px;">${escapeHtml(sec.body)}</div>
                </div>
              `).join('')}
            </article>
          `).join('')}
        </div>
        <div class="card rm-ws-complete-bar">
          <strong>Done reading Deep Notes?</strong>
          <button class="btn btn-primary" id="rmWsMarkStudyBtn">✅ Mark Study Done & Go to Practice →</button>
        </div>
      ` : mode === 'written' ? `
        <div class="qa-list">
          ${slotWritten.length ? slotWritten.slice(0, 15).map((w, i) => `
            <article class="written-card">
              <span class="badge badge-written">${escapeHtml(w.badge || slot.subj)}</span>
              <div class="written-q" style="margin-top:6px;">Q${i + 1}. ${escapeHtml(w.q)}</div>
              <div class="written-ans-box"><pre>${escapeHtml(w.ans)}</pre></div>
            </article>
          `).join('') : '<div class="card empty-state"><p>No written items for this subject — use Practice MCQs &amp; Mini-Test!</p></div>'}
        </div>
        <div class="card rm-ws-complete-bar">
          <strong>Done studying Written Q&amp;A?</strong>
          <button class="btn btn-primary" id="rmWsMarkStudyBtn">✅ Mark Study Done & Go to Practice →</button>
        </div>
      ` : mode === 'study' ? `
        ${slotEasy.length ? `
          <div class="card" style="margin-bottom:14px; border-left:4px solid var(--primary);">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:10px;">
              <div>
                <span class="eyebrow">Step 1 • আগে ছবি ও সহজ উদাহরণ দিয়ে বুঝে নাও (Visual Easy Learn)</span>
                <h3 style="margin-top:2px;">💡 ${escapeHtml(topicLabel(slot.topic))} — Step-by-Step Visual Guide</h3>
              </div>
              <button class="btn btn-sm btn-outline" data-rm-ws-mode="easy">🖼️ Full Visual View</button>
            </div>
            <div class="easy-learn-grid">
              ${slotEasy.map(item => `
                <article class="easy-card">
                  <div class="easy-card-head">
                    <div>
                      <div class="badges">
                        <span class="badge badge-dept">${item.icon} ${escapeHtml(item.chapter)}</span>
                        <span class="badge badge-high">${escapeHtml(item.level)}</span>
                      </div>
                      <h4>${escapeHtml(item.title)}</h4>
                    </div>
                  </div>
                  <p class="easy-plain"><strong>🧠 আসল কথা:</strong> ${escapeHtml(item.plain)}</p>
                  ${item.diagram ? `<div class="easy-diagram-box">${item.diagram}</div>` : ''}
                  <div class="easy-analogy">${escapeHtml(item.analogy)}</div>
                  <pre class="easy-steps">${escapeHtml(item.steps)}</pre>
                  <div class="easy-shortcut"><strong>🎯 পরীক্ষার শর্টকাট:</strong> ${escapeHtml(item.shortcut)}</div>
                  <div class="easy-trap"><strong>🚫 সাবধান (Trap):</strong> ${escapeHtml(item.trap)}</div>
                </article>
              `).join('')}
            </div>
          </div>
        ` : ''}
        <div class="rules-list">
          ${fallbackRules.map((r, idx) => `
            <article class="rule-card">
              <div class="rule-card-head">
                <div>
                  <div class="badges">
                    <span class="badge badge-dept">Study Rule #${idx + 1}</span>
                    <span class="badge badge-written">${escapeHtml(topicLabel(r.chapter))}</span>
                  </div>
                  <h3>${escapeHtml(r.title)}</h3>
                </div>
              </div>
              <div class="rule-body-box">${formatRuleBody(r.rule)}</div>
              ${(r.examples && r.examples.length) ? `
                <div class="rule-examples-wrap">
                  <h4>💡 Worked Examples (${r.examples.length})</h4>
                  <ul class="rule-examples-list">
                    ${r.examples.map((ex, i) => `<li><strong>Ex ${i + 1}:</strong> ${escapeHtml(ex)}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}
              <div class="rule-callouts">
                ${r.trap ? `<div class="rule-trap-box"><strong>⚠️ Exam Trap:</strong> ${escapeHtml(r.trap)}</div>` : ''}
                ${r.shortcut ? `<div class="rule-shortcut-box"><strong>⚡ Fast Shortcut:</strong> ${escapeHtml(r.shortcut)}</div>` : ''}
              </div>
            </article>
          `).join('')}
        </div>

        ${slotFlash.length ? `
          <div class="card" style="margin-top:14px;">
            <h4>⚡ Quick Memory Highlights for ${escapeHtml(topicLabel(slot.topic))}</h4>
            <ul class="rule-examples-list" style="margin-top:8px;">
              ${slotFlash.map(fc => `<li><strong>${escapeHtml(fc.front)}</strong> → ${escapeHtml(fc.back)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        <div class="card rm-ws-complete-bar">
          <div>
            <strong>${stDone ? '✅ Study Completed for this topic!' : 'Finished reading the Rules & Examples?'}</strong>
            <p class="muted small">Mark Study Done, then jump directly to Practice / Mini-Test!</p>
          </div>
          <div class="rm-slot-btns">
            <button class="btn btn-primary" id="rmWsMarkStudyBtn">${stDone ? '✅ Study Done — Go to Practice →' : '✅ Mark Study Done & Go to Practice →'}</button>
          </div>
        </div>
      ` : `
        <div class="card rm-ws-practice-bar">
          <div>
            <strong>❓ Interactive Practice: ${escapeHtml(topicLabel(slot.topic))}</strong>
            <span class="muted small" style="margin-left:8px;">Showing ${Math.min(limit, slotMcqs.length)} of ${slotMcqs.length} MCQs • Wrong answers auto-save to Wrong Vault!</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <label class="toggle-inline">
              <input type="checkbox" id="rmStudyModeCheck" ${rmStudyMode ? 'checked' : ''} />
              📖 Study Mode (সমাধান দেখুন)
            </label>
            <button class="btn btn-sm btn-primary" data-rm-slot-test="${day}:${slotIdx}">⏱️ Take 10-Q Timed Mini-Test</button>
          </div>
        </div>

        <div class="qa-list">
          ${slotMcqs.slice(0, limit).map((q, idx) => {
            const picked = state.mcqAnswers[q.id];
            const solPeek = !!(activeRmSession.shownSols && activeRmSession.shownSols[q.id]);
            const revealed = picked !== undefined || rmStudyMode || solPeek;
            return `
              <article class="mcq-card">
                <div class="mcq-head">
                  <div class="badges"><span class="badge badge-mcq">${escapeHtml(topicLabel(q.topic))}</span></div>
                  <div style="display:flex; align-items:center; gap:8px;">
                    ${picked === undefined && !rmStudyMode ? `<button class="btn btn-sm btn-ghost" data-rm-ws-peek="${q.id}">${solPeek ? '🙈 Hide Solution' : '💡 Solution'}</button>` : ''}
                    <span class="muted small">Q#${idx + 1} / ${slotMcqs.length}</span>
                  </div>
                </div>
                <div class="mcq-q">${escapeHtml(formatQuestionText(q.q))}</div>
                <div class="mcq-options">
                  ${q.options.map((opt, oi) => {
                    let cls = 'mcq-opt';
                    if (revealed) {
                      if (oi === q.ans) cls += ' correct';
                      else if (picked === oi) cls += ' wrong';
                    }
                    return `<button class="${cls}" data-rm-ws-mcq="${q.id}" data-opt-idx="${oi}"><strong>${letters[oi]}.</strong> ${escapeHtml(opt)}</button>`;
                  }).join('')}
                </div>
                ${revealed ? renderMCQFeedback(q, picked, picked === undefined, false) : ''}
              </article>
            `;
          }).join('')}
        </div>

        ${slotMcqs.length > limit ? `<div class="pp-load-more"><button class="btn btn-ghost" id="rmWsLoadMoreBtn">⬇ Load 15 More MCQs (${slotMcqs.length - limit} remaining)</button></div>` : ''}

        <div class="card rm-ws-complete-bar">
          <div>
            <strong>${tsDone ? '✅ Practice / Test Completed for this slot!' : 'Done practicing MCQs or finished the Mini-Test?'}</strong>
            <p class="muted small">Mark Practice Done to complete this subject slot${hasNext ? ` and move to ${subjLabel(nextSlot.subj)}` : ` and unlock Day ${Math.min(30, day + 1)}`}!</p>
          </div>
          <div class="rm-slot-btns">
            <button class="btn btn-primary" id="rmWsMarkTestBtn">
              ${hasNext ? `✅ Mark Practice Done → Next (${escapeHtml(subjLabel(nextSlot.subj))})` : `✅ Mark Practice Done & Finish Day ${day}`}
            </button>
          </div>
        </div>
      `}
    `;
  }

  function renderRoadmap30() {
    if (typeof THIRTY_DAY_ROADMAP === 'undefined') return;
    if (activeRmSession) {
      renderRoadmapWorkspace();
      return;
    }
    const ws = document.getElementById('rmWorkspaceView');
    const ov = document.getElementById('rmOverviewView');
    if (ws) ws.hidden = true;
    if (ov) ov.hidden = false;

    const doneMap = state.roadmap30Done || {};
    const stMap = state.roadmap30Study || {};
    const tsMap = state.roadmap30Test || {};
    const prog = getRoadmap30Progress();
    const doneCount = prog.doneDays;
    const pct = prog.pct;
    const activeDayObj = THIRTY_DAY_ROADMAP.find(d => !doneMap[d.day]) || THIRTY_DAY_ROADMAP[THIRTY_DAY_ROADMAP.length - 1];

    const cntEl = document.getElementById('roadmap30Count');
    if (cntEl) cntEl.textContent = `${doneCount}/30 (${prog.exactPct}%)`;

    const hero = document.getElementById('roadmap30Hero');
    if (hero) {
      hero.innerHTML = `
        <div class="rm-hero-top">
          <div class="rm-hero-main">
            <span class="eyebrow">All-in-One Guided Study &amp; Test Roadmap • Zero Searching</span>
            <h3>${doneCount === 30 ? '🏆 Congratulations! All 30 Days Completed!' : `🔓 Active Today: Day ${activeDayObj.day} — ${escapeHtml(getRoadmapDayTitle(activeDayObj))}`}</h3>
            <p class="muted small">${escapeHtml(t('rmHeroSub'))}</p>
            <div class="progress-bar lg" style="margin-top:12px;">
              <div class="progress-fill green" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="rm-ring-panel">
            ${renderCircularProgressRing(pct, prog.exactPct, { size: 112, stroke: 10, compact: false, gradId: 'rmGradHero', subLabel: 'Complete' })}
            <div class="rm-ring-stats">
              <div class="rm-ring-stat-row"><span>📅 Days Done</span><strong>${doneCount} / ${prog.totalDays}</strong></div>
              <div class="rm-ring-stat-row"><span>📖 Study Done</span><strong>${prog.studyDone} / ${prog.totalSlots}</strong></div>
              <div class="rm-ring-stat-row"><span>🎯 Practice/Test</span><strong>${prog.testDone} / ${prog.totalSlots}</strong></div>
              <div class="rm-ring-stat-row"><span>✅ Total Tasks</span><strong>${prog.completedSteps} / ${prog.totalSteps}</strong></div>
            </div>
          </div>
        </div>
        <div class="rm-dots-strip">
          ${THIRTY_DAY_ROADMAP.map(d => {
            const isD = !!doneMap[d.day];
            const isU = isRoadmapDayUnlocked(d.day);
            const cls = isD ? 'done' : isU ? 'active' : 'locked';
            return `<button class="rm-dot ${cls}" data-rm-jump-day="${d.day}" title="Day ${d.day}: ${escapeHtml(getRoadmapDayTitle(d))}">${isD ? '✓' : d.day}</button>`;
          }).join('')}
        </div>
      `;
    }

    const subjStyle = {
      CSE: { icon: '💻', color: '#2563eb' },
      Bangla: { icon: '📖', color: '#059669' },
      English: { icon: '✍️', color: '#7c3aed' },
      Math: { icon: '🧮', color: '#d97706' },
      GK: { icon: '🌍', color: '#0d9488' }
    };

    const days = activeRmWeek === 'all'
      ? THIRTY_DAY_ROADMAP
      : THIRTY_DAY_ROADMAP.filter(d => String(d.week) === activeRmWeek);

    document.getElementById('roadmap30List').innerHTML = days.map(d => {
      const isDone = !!doneMap[d.day];
      const unlocked = isRoadmapDayUnlocked(d.day);
      const visibleSlots = getRoadmapVisibleSlots(d);
      const totalSlots = visibleSlots.length;
      const studyCnt = visibleSlots.filter(({ idx }) => stMap[`${d.day}-${idx}`]).length;
      const testCnt = visibleSlots.filter(({ idx }) => tsMap[`${d.day}-${idx}`]).length;
      const stepsDone = studyCnt + testCnt;
      const readyToUnlock = stepsDone === totalSlots * 2;
      const dayTitle = getRoadmapDayTitle(d);
      const dayPhase = getRoadmapPhaseLabel(d.phase);

      if (!unlocked) {
        return `
          <article class="rm-day-card locked" id="rm-day-${d.day}">
            <div class="rm-day-head">
              <div class="rm-day-left">
                <span class="rm-day-badge locked">🔒 Day ${d.day}</span>
                <div>
                  <h3>${escapeHtml(dayTitle)}</h3>
                  <p class="muted small">${escapeHtml(dayPhase)} • Complete <strong>Day ${d.day - 1}</strong> (Study + Practice/Test) to unlock!</p>
                </div>
              </div>
              <span class="badge badge-day">🔒 Locked</span>
            </div>
            <div class="rm-locked-preview">
              ${visibleSlots.map(({ s }) => `<span class="rm-preview-chip">${subjStyle[s.subj].icon} ${escapeHtml(subjLabel(s.subj))}: ${escapeHtml(topicLabel(s.topic))}</span>`).join('')}
            </div>
          </article>
        `;
      }

      return `
        <article class="rm-day-card ${isDone ? 'done' : 'active'}" id="rm-day-${d.day}">
          <div class="rm-day-head">
            <div class="rm-day-left">
              <span class="rm-day-badge ${isDone ? 'done' : 'active'}">${isDone ? '✅' : '🔓'} Day ${d.day}</span>
              <div>
                <div class="badges" style="margin-bottom:4px;">
                  <span class="badge badge-mcq">${escapeHtml(dayPhase)}</span>
                  <span class="badge badge-dept">📖 Study ${studyCnt}/${totalSlots}</span>
                  <span class="badge badge-written">🎯 Test/Practice ${testCnt}/${totalSlots}</span>
                </div>
                <h3>${escapeHtml(dayTitle)}</h3>
              </div>
            </div>
            <div class="rm-day-actions">
              <button class="btn btn-sm btn-primary" data-rm-day-test="${d.day}">⏱️ Day ${d.day} Combined Test (${totalSlots * 5} Qs)</button>
            </div>
          </div>

          <div class="rm-slots-grid">
            ${visibleSlots.map(({ s, idx }) => {
              const sk = `${d.day}-${idx}`;
              const stOk = !!stMap[sk];
              const tsOk = !!tsMap[sk];
              const bothOk = stOk && tsOk;
              const st = subjStyle[s.subj];
              return `
                <div class="rm-slot-row ${bothOk ? 'slot-done' : ''}" style="--slot-color:${st.color};">
                  <div class="rm-slot-left-meta">
                    <span class="rm-slot-subj">${st.icon} ${escapeHtml(subjLabel(s.subj))}</span>
                    <div class="rm-step-pills">
                      <label class="rm-step-pill ${stOk ? 'done' : ''}">
                        <input type="checkbox" data-rm-study-check="${sk}" data-rm-day="${d.day}" ${stOk ? 'checked' : ''} /> Study
                      </label>
                      <label class="rm-step-pill ${tsOk ? 'done' : ''}">
                        <input type="checkbox" data-rm-test-check="${sk}" data-rm-day="${d.day}" ${tsOk ? 'checked' : ''} /> Test
                      </label>
                    </div>
                  </div>
                  <div class="rm-slot-body">
                    <strong>${escapeHtml(topicLabel(s.topic))}</strong>
                    <p class="muted small">${escapeHtml(s.task)}</p>
                  </div>
                  <div class="rm-slot-btns">
                    <button class="btn btn-sm btn-primary" data-rm-launch="${d.day}:${idx}:study">📖 Study</button>
                    <button class="btn btn-sm btn-ghost" data-rm-launch="${d.day}:${idx}:practice">❓ Practice</button>
                    <button class="btn btn-sm btn-ghost" data-rm-slot-test="${d.day}:${idx}">⏱️ Test</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div class="rm-day-footer">
            <span class="small ${isDone ? '' : 'muted'}">
              ${isDone
                ? `✅ Day ${d.day} Completed! ${d.day < 30 ? `Day ${d.day + 1} is UNLOCKED 🔓` : 'All 30 Days Mastered 🏆'}`
                : readyToUnlock
                  ? `🎉 All ${totalSlots * 2}/${totalSlots * 2} steps done! Click unlock to proceed:`
                  : `🔒 Complete all ${totalSlots} Study + ${totalSlots} Practice/Test marks (${stepsDone}/${totalSlots * 2} done) to unlock Day ${Math.min(30, d.day + 1)}.`}
            </span>
            ${isDone
              ? `<button class="btn btn-sm btn-ghost" data-rm-uncomplete="${d.day}">↺ Reopen Day ${d.day}</button>`
              : (readyToUnlock ? `<button class="btn btn-sm btn-primary" data-rm-complete="${d.day}">🔓 Unlock Day ${Math.min(30, d.day + 1)} →</button>` : '')}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderPlan() {
    const grid = document.getElementById('planGrid');
    const nextDayObj = SIXTY_DAY_PLAN.find(d => !state.completedDays[d.day]);
    const nextDayNum = nextDayObj ? nextDayObj.day : null;

    const days = activePhase === 'all'
      ? SIXTY_DAY_PLAN
      : SIXTY_DAY_PLAN.filter(d => String(d.phase) === activePhase);

    const phaseNames = isNonItOnly()
      ? {
          1: 'Phase 1: Foundation',
          2: 'Phase 2: Core Non-IT Mastery',
          3: 'Phase 3: Past Papers & Speed',
          4: 'Phase 4: Final Mocks & Revision'
        }
      : {
          1: 'Phase 1: Foundation',
          2: 'Phase 2: Systems & Core',
          3: 'Phase 3: Written & Past Papers',
          4: 'Phase 4: Mocks & Viva'
        };

    grid.innerHTML = days.map(d => {
      const isDone = !!state.completedDays[d.day];
      const isNext = d.day === nextDayNum;
      const pracText = isNonItOnly()
        ? '25 Non-IT MCQs (বাংলা, English, Math, GK) + 15-Min Timed Speed Drill & Wrong Vault Review'
        : d.practice;
      return `
        <article class="day-card ${isDone ? 'done' : ''} ${isNext ? 'next-day' : ''}" id="day-card-${d.day}">
          <div class="day-top">
            <div class="day-title">
              <span class="day-num">Day ${d.day}</span>
              <span class="badge badge-mcq">${phaseNames[d.phase]}</span>
              ${isNext ? '<span class="badge badge-dept">Up Next</span>' : ''}
            </div>
            <label class="day-check-label">
              <input type="checkbox" data-day-check="${d.day}" ${isDone ? 'checked' : ''} />
              ${isDone ? 'Done' : 'Mark Done'}
            </label>
          </div>
          <div class="day-rows">
            ${isNonItOnly() ? '' : `<div class="day-slot"><span class="slot-tag slot-cse">CSE (2.5h)</span><span>${escapeHtml(d.cse)}</span></div>`}
            <div class="day-slot"><span class="slot-tag slot-non">Non-IT Study</span><span>${escapeHtml(d.nonDept)}</span></div>
            <div class="day-slot"><span class="slot-tag slot-prac">Practice (1h)</span><span>${escapeHtml(pracText)}</span></div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderSyllabus() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    const track = document.getElementById('trackFilter').value;
    const format = document.getElementById('formatFilter').value;
    const exam = document.getElementById('examFilter').value;
    const status = document.getElementById('statusFilter').value;

    const container = document.getElementById('syllabusContainer');
    let matchedCount = 0;
    const totalCount = getAllTopics().length;

    const html = getAllowedSyllabus().map(subj => {
      if (track !== 'all' && subj.track !== track) return '';
      const filteredTopics = subj.topics.filter(t => {
        if (query) {
          const hay = `${t.title} ${t.subtopics} ${t.tip} ${subj.title}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        if (format !== 'all') {
          if (format === 'Both' && t.format !== 'Both') return false;
          if (format === 'MCQ' && t.format !== 'MCQ' && t.format !== 'Both') return false;
          if (format === 'Written' && t.format !== 'Written' && t.format !== 'Both') return false;
        }
        if (exam !== 'all' && t.exam !== 'Both' && t.exam !== exam) return false;
        if (status === 'done' && !state.completedTopics[t.id]) return false;
        if (status === 'pending' && state.completedTopics[t.id]) return false;
        if (status === 'revision' && !state.starredTopics[t.id]) return false;
        if (status === 'high' && t.priority !== 'High') return false;
        return true;
      });
      if (!filteredTopics.length) return '';
      matchedCount += filteredTopics.length;

      const subjDone = subj.topics.filter(t => state.completedTopics[t.id]).length;
      const isCollapsed = !!state.collapsedSubjects[subj.id] && !query;
      const trackBadge = subj.track === 'departmental'
        ? '<span class="badge badge-dept">CSE Subjective</span>'
        : '<span class="badge badge-nondept">Non-Departmental</span>';

      return `
        <article class="subject-card ${isCollapsed ? 'collapsed' : ''}" id="subj-${subj.id}">
          <div class="subject-header" data-toggle-subject="${subj.id}">
            <div class="subject-title-wrap">
              <span class="subject-icon">${subj.icon}</span>
              <div>
                <h3>${escapeHtml(subj.title)}</h3>
                <p class="muted small">${escapeHtml(subj.desc)}</p>
              </div>
            </div>
            <div class="subject-right">
              ${trackBadge}
              <span class="badge badge-day">${subjDone}/${subj.topics.length} done</span>
              <span class="chevron">▼</span>
            </div>
          </div>
          <div class="topic-list">
            ${filteredTopics.map(t => renderTopicItem(t)).join('')}
          </div>
        </article>
      `;
    }).join('');

    document.getElementById('filterResultCount').textContent = `Showing ${matchedCount} of ${totalCount} topics`;
    container.innerHTML = html || '<div class="card empty-state"><p>No topics match your filter.</p></div>';
  }

  function renderTopicItem(t) {
    const isDone = !!state.completedTopics[t.id];
    const isStarred = !!state.starredTopics[t.id];
    const note = (state.notes[t.id] || '').trim();
    const formatBadgeClass = t.format === 'Written' ? 'badge-written' : t.format === 'MCQ' ? 'badge-mcq' : 'badge-both';
    const formatLabel = t.format === 'Both' ? 'MCQ + Written' : t.format;

    return `
      <div class="topic-item ${isDone ? 'done' : ''}">
        <input type="checkbox" class="topic-checkbox" data-topic-check="${t.id}" ${isDone ? 'checked' : ''} aria-label="Mark ${escapeHtml(t.title)} complete" />
        <div class="topic-body">
          <div class="topic-head">
            <div class="topic-title">${escapeHtml(t.title)}</div>
            <div class="topic-actions">
              <button class="btn-icon star-btn ${isStarred ? 'starred' : ''}" data-star-topic="${t.id}" title="Mark for Revision">${isStarred ? '★' : '☆'}</button>
              <button class="btn-icon note-btn ${note ? 'has-note' : ''}" data-note-topic="${t.id}" title="Study Note">📝 ${note ? 'Note' : ''}</button>
            </div>
          </div>
          <p class="topic-subtopics">${escapeHtml(t.subtopics)}</p>
          <div class="badges">
            <span class="badge ${formatBadgeClass}">${formatLabel}</span>
            ${isNonItOnly() ? '' : `<span class="badge badge-day">🎯 ${escapeHtml(t.exam === 'Both' ? 'Petrobangla & KUET' : t.exam)}</span>`}
            ${t.priority === 'High' ? '<span class="badge badge-high">🔥 High Yield</span>' : ''}
            <span class="badge badge-mcq">📅 ${escapeHtml(t.days)}</span>
          </div>
          <div class="topic-tip">💡 ${escapeHtml(t.tip)}</div>
          ${note ? `<div class="topic-note-preview">📝 <strong>Your Note:</strong> ${escapeHtml(note)}</div>` : ''}
        </div>
      </div>
    `;
  }

  // ==================== TIMED MOCK EXAM SIMULATOR ====================
  function populateCustomExamTopics() {
    const subjSel = document.getElementById('examCustomSubj');
    if (isNonItOnly() && subjSel.value === 'CSE') subjSel.value = 'all';
    const subj = subjSel.value;
    const topicSel = document.getElementById('examCustomTopic');
    const allowed = getAllowedMcqs();
    const pool = subj === 'all' ? allowed : allowed.filter(q => q.subject === subj);
    const topics = [...new Set(pool.map(q => q.topic))].sort();
    topicSel.innerHTML = `<option value="all">All Chapters (${pool.length} Qs)</option>` +
      topics.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)} (${pool.filter(q => q.topic === t).length})</option>`).join('');
    updateCustomExamPoolInfo();
  }

  function updateCustomExamPoolInfo() {
    const subj = document.getElementById('examCustomSubj').value;
    const topic = document.getElementById('examCustomTopic').value;
    const count = Number(document.getElementById('examCustomCount').value);
    const mins = Number(document.getElementById('examCustomTime').value);
    const pool = getAllowedMcqs().filter(q => (subj === 'all' || q.subject === subj) && (topic === 'all' || q.topic === topic));
    const actual = Math.min(count, pool.length);
    document.getElementById('customExamPoolInfo').textContent =
      `Available pool: ${pool.length} MCQs → Will launch ${actual} randomized questions in ${mins} minute${mins === 1 ? '' : 's'}.`;
  }

  function buildPresetQuestions(type) {
    const allowed = getAllowedMcqs();
    const bySubj = (s, n) => pickDynamicQuestions(allowed.filter(q => q.subject === s), n);
    if (type === 'nonit_bb') {
      return {
        title: '🏦 Bangladesh Bank (AD / Officer) Full Mock (100 Qs)',
        minutes: 60,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('Bangla', 20),
          ...bySubj('English', 25),
          ...bySubj('Math', 30),
          ...bySubj('GK', 25)
        ])
      };
    }
    if (type === 'nonit_nsi') {
      return {
        title: '🕵️ NSI Job Preparation Full Mock (100 Qs)',
        minutes: 60,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('Bangla', 25),
          ...bySubj('English', 25),
          ...bySubj('Math', 25),
          ...bySubj('GK', 25)
        ])
      };
    }
    if (type === 'nonit_full') {
      return {
        title: '🏛️ BCS Preliminary Pattern Mock (80 Qs)',
        minutes: 60,
        negMark: 0.5,
        questions: shuffleArr([
          ...bySubj('Bangla', 20),
          ...bySubj('English', 20),
          ...bySubj('Math', 20),
          ...bySubj('GK', 20)
        ])
      };
    }
    if (type === 'nonit_headmaster') {
      return {
        title: '🎓 Headmaster (প্রধান শিক্ষক) Full Mock (90 Qs)',
        minutes: 60,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('Bangla', 22),
          ...bySubj('English', 22),
          ...bySubj('Math', 21),
          ...bySubj('GK', 25)
        ])
      };
    }
    if (type === 'nonit_primary') {
      return {
        title: '🏫 Primary Assistant Teacher Full Mock (80 Qs)',
        minutes: 60,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('Bangla', 20),
          ...bySubj('English', 20),
          ...bySubj('Math', 20),
          ...bySubj('GK', 20)
        ])
      };
    }
    if (type === 'nonit_standard') {
      return {
        title: '🏦 Standard Non-IT Job Mock (50 Qs)',
        minutes: 35,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('Bangla', 13),
          ...bySubj('English', 13),
          ...bySubj('Math', 12),
          ...bySubj('GK', 12)
        ])
      };
    }
    if (type === 'nonit_blitz') {
      return {
        title: '⚡ 15-Minute Non-IT Speed Drill (20 Qs)',
        minutes: 15,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('Bangla', 5),
          ...bySubj('English', 5),
          ...bySubj('Math', 5),
          ...bySubj('GK', 5)
        ])
      };
    }
    if (type === 'petrobangla' && !isNonItOnly()) {
      return {
        title: '⛽ Petrobangla Hybrid Pattern Mock (50 Qs)',
        minutes: 35,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('CSE', 20),
          ...bySubj('English', 8),
          ...bySubj('Math', 8),
          ...bySubj('Bangla', 7),
          ...bySubj('GK', 7)
        ])
      };
    }
    if (type === 'kuet' && !isNonItOnly()) {
      return {
        title: '🎓 KUET Core CSE Heavy Mock (40 Qs)',
        minutes: 30,
        negMark: 0.25,
        questions: shuffleArr([
          ...bySubj('CSE', 28),
          ...bySubj('English', 5),
          ...bySubj('Math', 4),
          ...bySubj('GK', 3)
        ])
      };
    }
    return {
      title: isNonItOnly()
        ? '⚡ 15-Minute Non-IT Rapid Speed Blitz (20 Qs)'
        : '⚡ 15-Minute Rapid Speed Blitz (20 Qs)',
      minutes: 15,
      negMark: 0.25,
      questions: pickDynamicQuestions(allowed, 20)
    };
  }

  function startTimedExam({ title, questions, minutes, negMark, rmMeta = null, retryFn = null }) {
    if (!questions.length) {
      alert('No questions available in this filter!');
      return;
    }
    stopActiveExamTimer();
    // Dynamic test engine: deduplicate, shuffle question order + randomize A/B/C/D options every single test!
    const dynamicQs = dedupQuestionPool(questions).map(randomizeExamQuestion);
    rememberExamQuestions(dynamicQs);
    activeExam = {
      title,
      questions: dynamicQs,
      answers: {},
      flagged: {},
      negMark,
      rmMeta,
      retryFn,
      totalSec: minutes * 60,
      secLeft: minutes * 60,
      currentIdx: 0,
      intervalId: null
    };

    document.getElementById('examLobbyView').hidden = true;
    document.getElementById('examResultView').hidden = true;
    document.getElementById('examActiveView').hidden = false;
    document.getElementById('activeExamTitle').textContent = `${title} (Neg: -${negMark})`;

    renderExamClock();
    renderExamRunner();

    activeExam.intervalId = setInterval(() => {
      if (!activeExam) return;
      activeExam.secLeft -= 1;
      renderExamClock();
      if (activeExam.secLeft <= 0) submitTimedExam(true);
    }, 1000);
  }

  function stopActiveExamTimer() {
    if (activeExam && activeExam.intervalId) {
      clearInterval(activeExam.intervalId);
      activeExam.intervalId = null;
    }
  }

  function renderExamClock() {
    if (!activeExam) return;
    const el = document.getElementById('examClockDisplay');
    const m = String(Math.floor(Math.max(0, activeExam.secLeft) / 60)).padStart(2, '0');
    const s = String(Math.max(0, activeExam.secLeft) % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
    el.classList.remove('warn', 'danger');
    if (activeExam.secLeft <= 60) el.classList.add('danger');
    else if (activeExam.secLeft <= 300) el.classList.add('warn');
  }

  function renderExamRunner() {
    if (!activeExam) return;
    const { questions, answers, flagged, currentIdx } = activeExam;
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    document.getElementById('activeExamProgress').textContent =
      `Question ${currentIdx + 1} of ${questions.length} • Answered: ${answeredCount}/${questions.length}`;

    const letters = ['A', 'B', 'C', 'D'];
    const picked = answers[q.id];
    const isFlagged = !!flagged[q.id];

    document.getElementById('examQuestionStage').innerHTML = `
      <div class="mcq-head">
        <div class="badges">
          <span class="badge badge-dept">${escapeHtml(q.subject)}</span>
          <span class="badge badge-mcq">${escapeHtml(q.topic)}</span>
          <span class="badge badge-day">Q${currentIdx + 1} / ${questions.length}</span>
        </div>
        <button class="btn btn-sm btn-ghost" id="flagExamQBtn">${isFlagged ? '🚩 Flagged' : '🏳 Flag for Review'}</button>
      </div>
      <div class="mcq-q" style="font-size: 1.02rem; margin-top: 8px;">${escapeHtml(formatQuestionText(q.q))}</div>
      <div class="mcq-options">
        ${q.options.map((opt, idx) => `
          <button class="mcq-opt ${picked === idx ? 'selected' : ''}" data-exam-opt="${idx}">
            <strong>${letters[idx]}.</strong> ${escapeHtml(opt)}
          </button>
        `).join('')}
      </div>
      <div class="exam-nav-footer">
        <button class="btn btn-ghost" id="examPrevBtn" ${currentIdx === 0 ? 'disabled' : ''}>← Previous</button>
        <button class="btn btn-sm btn-ghost" id="examClearChoiceBtn" ${picked === undefined ? 'disabled' : ''}>Clear Choice</button>
        <button class="btn btn-primary" id="examNextBtn">
          ${currentIdx === questions.length - 1 ? 'Review / Submit →' : 'Next Question →'}
        </button>
      </div>
      <div class="exam-kbd-hint">⌨️ Quick Keys: <strong>A–D</strong> or <strong>1–4</strong> select • <strong>← / →</strong> navigate • <strong>F</strong> flag</div>
    `;

    document.getElementById('examPaletteGrid').innerHTML = questions.map((item, idx) => {
      let cls = 'pal-btn';
      if (flagged[item.id]) cls += ' flagged';
      else if (answers[item.id] !== undefined) cls += ' answered';
      if (idx === currentIdx) cls += ' current';
      return `<button class="${cls}" data-exam-jump="${idx}">${idx + 1}</button>`;
    }).join('');
  }

  function submitTimedExam(autoSubmitted = false) {
    if (!activeExam) return;
    const unanswered = activeExam.questions.length - Object.keys(activeExam.answers).length;
    if (!autoSubmitted && unanswered > 0) {
      if (!confirm(`You still have ${unanswered} unanswered question(s). Submit exam now?`)) return;
    }
    stopActiveExamTimer();

    const { title, questions, answers, negMark, totalSec, secLeft } = activeExam;
    let correct = 0, wrong = 0, skipped = 0;
    const subjBreakdown = {};

    questions.forEach(q => {
      if (!subjBreakdown[q.subject]) subjBreakdown[q.subject] = { total: 0, correct: 0, wrong: 0 };
      subjBreakdown[q.subject].total += 1;
      const picked = answers[q.id];
      const origPicked = (picked !== undefined && q._origMap) ? q._origMap[picked] : picked;
      if (picked === undefined) skipped += 1;
      else if (picked === q.ans) {
        correct += 1;
        subjBreakdown[q.subject].correct += 1;
        state.mcqAnswers[q.id] = origPicked;
      } else {
        wrong += 1;
        subjBreakdown[q.subject].wrong += 1;
        state.mcqAnswers[q.id] = origPicked;
        recordWrongAnswer(q.id, origPicked);
      }
    });

    const deduction = Number((wrong * negMark).toFixed(2));
    const netScore = Number((correct - deduction).toFixed(2));
    const pct = Math.max(0, Math.round((netScore / questions.length) * 100));
    const timeUsedSec = totalSec - Math.max(0, secLeft);
    const timeUsedStr = `${Math.floor(timeUsedSec / 60)}m ${timeUsedSec % 60}s`;
    const verdict = pct >= 75
      ? (isNonItOnly() ? '🏆 Outstanding! Safe above job exam cut-off!' : '🏆 Outstanding! Safe above Petrobangla & KUET cut-off!')
      : pct >= 60
        ? '👍 Solid Performance! Fix the wrong areas to cross 75%+'
        : '⚠️ Needs Revision — flip the Flashcards & review wrong explanations!';

    lastExamResult = { title, questions, answers, correct, wrong, skipped, negMark, deduction, netScore, pct, timeUsedStr, verdict, subjBreakdown, retryFn: activeExam.retryFn || null };
    reviewFilter = 'all';

    state.examHistory = [
      { date: new Date().toLocaleDateString(), title, netScore, total: questions.length, pct, timeUsedStr },
      ...(state.examHistory || [])
    ].slice(0, 20);
    // Auto-mark Roadmap Test progress if launched from 30-Day Roadmap
    if (activeExam.rmMeta) {
      state.roadmap30Test = state.roadmap30Test || {};
      const { day, slotKey, allSlots } = activeExam.rmMeta;
      if (allSlots) {
        for (let i = 0; i < 5; i++) state.roadmap30Test[`${day}-${i}`] = true;
      } else if (slotKey) {
        state.roadmap30Test[slotKey] = true;
      }
      checkAndAutoUnlockDay(day);
      renderRoadmap30();
    }
    saveState();

    activeExam = null;
    document.getElementById('examActiveView').hidden = true;
    document.getElementById('examResultView').hidden = false;

    renderDashboard();
    renderNonItTracksWorkspace();
    renderPdfSpecialHub();
    renderSubjectModuleWorkspace();
    renderCompletedArchive();
    renderWrongVault();
    renderExamHistory();
    renderExamResult();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderExamResult() {
    if (!lastExamResult) return;
    const r = lastExamResult;
    document.getElementById('examResultSummaryCard').innerHTML = `
      <div class="result-hero">
        <div>
          <span class="eyebrow">Mock Exam Result Report</span>
          <h2>${escapeHtml(r.title)}</h2>
          <p class="muted">${escapeHtml(r.verdict)}</p>
        </div>
        <div style="text-align:right;">
          <div class="result-score-big">${r.netScore} / ${r.questions.length} (${r.pct}%)</div>
          <div class="muted small">Time: ${escapeHtml(r.timeUsedStr)} • Neg Deduction: -${r.deduction}</div>
        </div>
      </div>

      <div class="stats-grid" style="margin-bottom: 16px;">
        <div class="stat-box"><div class="stat-label">✅ Correct</div><div class="stat-val" style="color:var(--green);">${r.correct}</div></div>
        <div class="stat-box"><div class="stat-label">❌ Wrong (-${r.negMark})</div><div class="stat-val" style="color:var(--danger);">${r.wrong}</div></div>
        <div class="stat-box"><div class="stat-label">⏭ Skipped</div><div class="stat-val">${r.skipped}</div></div>
        <div class="stat-box"><div class="stat-label">🎯 Accuracy</div><div class="stat-val">${r.correct + r.wrong ? Math.round((r.correct / (r.correct + r.wrong)) * 100) : 0}%</div></div>
      </div>

      <h4 style="margin-bottom: 8px;">Subject-Wise Score Breakdown</h4>
      <div class="subject-progress-grid" style="margin-bottom: 16px;">
        ${Object.entries(r.subjBreakdown).map(([subj, d]) => {
          const sp = Math.round((d.correct / d.total) * 100);
          return `
            <div class="stat-box">
              <div class="subj-prog-top"><span>${escapeHtml(subj)}</span><strong>${d.correct}/${d.total} (${sp}%)</strong></div>
              <div class="progress-bar sm"><div class="progress-fill ${sp >= 70 ? 'green' : 'blue'}" style="width:${sp}%"></div></div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="backup-actions">
        ${r.retryFn ? '<button class="btn btn-primary" id="retakeRandomExamBtn">🔄 New Random Exam (Fresh Qs)</button>' : ''}
        <button class="btn ${r.retryFn ? 'btn-ghost' : 'btn-primary'}" id="backToExamLobbyBtn">← Back to Exam Lobby</button>
      </div>
    `;
    renderExamReviewList();
  }

  function renderExamReviewList() {
    if (!lastExamResult) return;
    const { questions, answers } = lastExamResult;
    const letters = ['A', 'B', 'C', 'D'];
    const filtered = questions.filter(q => {
      const picked = answers[q.id];
      if (reviewFilter === 'wrong') return picked !== undefined && picked !== q.ans;
      if (reviewFilter === 'skipped') return picked === undefined;
      return true;
    });
    const el = document.getElementById('examReviewList');
    if (!filtered.length) {
      el.innerHTML = '<div class="card empty-state"><p>Zero questions in this filter! 🎉</p></div>';
      return;
    }
    el.innerHTML = filtered.map((q, idx) => {
      const picked = answers[q.id];
      const statusBadge = picked === undefined
        ? '<span class="badge badge-mcq">⏭ Skipped</span>'
        : picked === q.ans
          ? '<span class="badge badge-nondept">✅ Correct</span>'
          : '<span class="badge badge-high">❌ Wrong</span>';
      return `
        <article class="mcq-card">
          <div class="mcq-head">
            <div class="badges">${statusBadge}<span class="badge badge-dept">${escapeHtml(q.subject)}</span><span class="badge badge-mcq">${escapeHtml(q.topic)}</span></div>
            <span class="muted small">#${idx + 1}</span>
          </div>
          <div class="mcq-q">${escapeHtml(formatQuestionText(q.q))}</div>
          <div class="mcq-options">
            ${q.options.map((opt, optIdx) => {
              let cls = 'mcq-opt';
              if (optIdx === q.ans) cls += ' correct';
              else if (picked === optIdx) cls += ' wrong';
              return `<div class="${cls}"><strong>${letters[optIdx]}.</strong> ${escapeHtml(opt)}</div>`;
            }).join('')}
          </div>
          ${picked === undefined
            ? renderMCQFeedback(q, undefined, true, true)
            : renderMCQFeedback(q, picked, false, true)
          }
        </article>
      `;
    }).join('');
  }

  function renderExamHistory() {
    const el = document.getElementById('examHistoryContainer');
    const hist = state.examHistory || [];
    if (!hist.length) {
      el.innerHTML = '<p class="muted small">No timed exams completed yet. Pick a preset or custom chapter exam above!</p>';
      return;
    }
    el.innerHTML = `
      <div class="table-wrap">
        <table class="analysis-table">
          <thead><tr><th>Date</th><th>Exam</th><th>Net Score</th><th>Percentage</th><th>Time</th></tr></thead>
          <tbody>
            ${hist.map(h => `
              <tr>
                <td>${escapeHtml(h.date)}</td>
                <td><strong>${escapeHtml(h.title)}</strong></td>
                <td>${h.netScore} / ${h.total}</td>
                <td><span class="badge ${h.pct >= 70 ? 'badge-nondept' : 'badge-dept'}">${h.pct}%</span></td>
                <td>${escapeHtml(h.timeUsedStr)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  }

  // ==================== VIVA & PRACTICAL ====================
  function renderCseVivaPractical() {
    const listEl = document.getElementById('cseVivaPracticalList');
    if (!listEl || typeof CSE_VIVA_PRACTICAL_BANK === 'undefined') return;
    const qLower = cseVpSearch.trim().toLowerCase();
    const items = CSE_VIVA_PRACTICAL_BANK.filter(item => {
      if (cseVpCat !== 'all' && item.cat !== cseVpCat) return false;
      if (qLower) {
        const hay = `${item.q} ${item.answer} ${item.code || ''} ${item.tip || ''} ${item.badge}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });
    const cntEl = document.getElementById('cseVpCount');
    if (cntEl) {
      const doneCnt = CSE_VIVA_PRACTICAL_BANK.filter(x => state.completedViva[x.id]).length;
      cntEl.textContent = `${items.length} shown • ${doneCnt}/${CSE_VIVA_PRACTICAL_BANK.length} Done`;
    }
    if (!items.length) {
      listEl.innerHTML = '<div class="card empty-state"><p>এই সার্চ বা ফিল্টারে কোনো CSE Viva/Practical প্রশ্ন পাওয়া যায়নি।</p></div>';
      return;
    }
    listEl.innerHTML = items.map((item, idx) => {
      const isDone = !!state.completedViva[item.id];
      const isOpen = cseVpShowAll || cseVpOpenIds.has(item.id);
      return `
        <article class="cse-vp-card ${isDone ? 'done' : ''}">
          <div class="cse-vp-head">
            <div class="badges">
              <span class="badge badge-dept">${escapeHtml(item.badge)}</span>
              <span class="badge badge-mcq">${escapeHtml(item.type)}</span>
              <span class="badge badge-high">${escapeHtml(item.freq)}</span>
            </div>
            <label class="toggle-inline">
              <input type="checkbox" data-cse-vp-done="${item.id}" ${isDone ? 'checked' : ''} />
              ${isDone ? '✅ Done' : 'Mark Done'}
            </label>
          </div>
          <div class="cse-vp-q">Q${idx + 1}. ${escapeHtml(item.q)}</div>
          <div class="cse-vp-actions">
            <button class="btn btn-sm ${isOpen ? 'btn-ghost' : 'btn-primary'}" data-toggle-cse-vp="${item.id}">
              ${isOpen ? '🙈 Hide Answer' : '👁️ Show Answer'}
            </button>
          </div>
          <div class="cse-vp-answer" ${isOpen ? '' : 'hidden'}>
            <div class="cse-vp-ans-text"><strong>✅ Model Answer:</strong>\n${escapeHtml(item.answer)}</div>
            ${item.code ? `<pre class="cse-vp-code">${escapeHtml(item.code)}</pre>` : ''}
            ${item.tip ? `<div class="topic-tip" style="margin-top:10px;">🎯 <strong>Board Follow-Up Tip:</strong> ${escapeHtml(item.tip)}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderVivaPractical() {
    const cseBlock = document.getElementById('cseVivaPracticalBlock');
    if (cseBlock) cseBlock.style.display = (vivaView === 'all' || vivaView === 'cse_qa') ? 'block' : 'none';
    document.getElementById('practicalBlock').style.display = (vivaView === 'all' || vivaView === 'practical') ? 'block' : 'none';
    document.getElementById('vivaBlock').style.display = (vivaView === 'all' || vivaView === 'viva') ? 'block' : 'none';

    renderCseVivaPractical();

    const catByIdx = ['coding', 'sql', 'network', 'web'];
    document.getElementById('practicalGrid').innerHTML = VIVA_PRACTICAL_DATA.practicalSections.map((sec, idx) => `
      <div class="card">
        <span class="eyebrow">${escapeHtml(sec.freq)}</span>
        <h4>${escapeHtml(sec.title)}</h4>
        <ul class="practical-tasks">${sec.tasks.map(t => `<li>${escapeHtml(t)}</li>`).join('')}</ul>
        <div class="topic-tip">💡 ${escapeHtml(sec.tip)}</div>
        <button class="btn btn-sm btn-primary" style="margin-top:10px;" data-jump-cse-vp="${catByIdx[idx] || 'all'}">👁️ View Code &amp; Answers →</button>
      </div>
    `).join('');

    document.getElementById('vivaCategoriesContainer').innerHTML = VIVA_PRACTICAL_DATA.vivaCategories.map(cat => `
      <article class="subject-card">
        <div class="subject-header" style="cursor: default;">
          <div class="subject-title-wrap">
            <div>
              <h3>${escapeHtml(cat.title)}</h3>
              <p class="muted small">${cat.questions.length} board questions — click any question to toggle answer</p>
            </div>
          </div>
        </div>
        <div class="viva-qa-list">
          ${cat.questions.map((item, i) => {
            const vk = `viva-${cat.id}-${i}`;
            const isDone = !!state.completedViva[vk];
            return `
              <div class="viva-item">
                <div style="display:flex; align-items:center; justify-content:space-between; padding-right:14px;">
                  <button class="viva-q-btn" data-toggle-viva="${vk}" style="flex:1;">
                    <span>${isDone ? '✅ ' : ''}Q${i + 1}. ${escapeHtml(item.q)}</span><span class="chevron">▼</span>
                  </button>
                  <label class="toggle-inline" style="flex-shrink:0;">
                    <input type="checkbox" data-viva-done="${vk}" ${isDone ? 'checked' : ''} />
                    Done
                  </label>
                </div>
                <div class="viva-a" id="${vk}"><strong>Model Answer:</strong> ${escapeHtml(item.a)}</div>
              </div>
            `;
          }).join('')}
        </div>
      </article>
    `).join('');

    document.getElementById('vivaChecklistContainer').innerHTML = VIVA_PRACTICAL_DATA.checklist.map((item, idx) => {
      const checked = !!state.vivaChecks[idx];
      return `
        <label class="viva-check-row ${checked ? 'checked' : ''}">
          <input type="checkbox" data-viva-check="${idx}" ${checked ? 'checked' : ''} />
          <span>${escapeHtml(item)}</span>
        </label>
      `;
    }).join('');
  }

  // ==================== STRATEGY & RESOURCES ====================
  function renderResources() {
    const books = isNonItOnly()
      ? RESOURCES.books.filter(b => !/cse|computer|programming|sql|network|os|dbms|petrobangla|kuet/i.test(`${b.category} ${b.name} ${b.desc}`))
      : RESOURCES.books;
    const tips = isNonItOnly()
      ? RESOURCES.tips.filter(tip => !/cse|sql|subnet|petrobangla|kuet|coding|viva/i.test(`${tip.title} ${tip.text}`))
      : RESOURCES.tips;

    document.getElementById('booksList').innerHTML = books.map(b => `
      <div class="resource-item">
        <span class="eyebrow">${escapeHtml(b.category)}</span>
        <strong>${escapeHtml(b.name)}</strong>
        <p class="muted small">${escapeHtml(b.desc)}</p>
      </div>
    `).join('');

    document.getElementById('tipsList').innerHTML = tips.map(tip => `
      <div class="tip-box">
        <strong>${escapeHtml(tip.title)}</strong>
        <p class="muted small">${escapeHtml(tip.text)}</p>
      </div>
    `).join('');
  }

  // ==================== NOTES MODAL & POMODORO TIMER ====================
  function openNoteModal(topicId) {
    const topic = getAllTopics().find(t => t.id === topicId);
    if (!topic) return;
    activeNoteTopicId = topicId;
    document.getElementById('noteModalTitle').textContent = topic.title;
    document.getElementById('noteTextarea').value = state.notes[topicId] || '';
    document.getElementById('noteModal').hidden = false;
    document.getElementById('noteTextarea').focus();
  }

  function closeNoteModal() {
    activeNoteTopicId = null;
    document.getElementById('noteModal').hidden = true;
  }

  function updateTimerDisplay() {
    const m = String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0');
    const s = String(timerSecondsLeft % 60).padStart(2, '0');
    document.getElementById('timerDisplay').textContent = `${m}:${s}`;
    const lbl = document.getElementById('timerLabel');
    if (lbl) lbl.textContent = timerMinutes === 5 ? '☕ Break' : (timerMinutes === 50 ? '🔥 Deep' : '🍅 Focus');
    const w = document.getElementById('timerWidget');
    if (w) w.classList.toggle('running', !!timerInterval);
  }

  function toggleTimer() {
    const btn = document.getElementById('timerToggleBtn');
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btn.textContent = '▶';
      updateTimerDisplay();
      return;
    }
    btn.textContent = '⏸';
    timerInterval = setInterval(() => {
      timerSecondsLeft -= 1;
      if (timerSecondsLeft <= 0) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerSecondsLeft = 0;
        updateTimerDisplay();
        btn.textContent = '▶';
        showToast(timerMinutes === 5
          ? '⚡ Break over! Ready for your next focused study block!'
          : `🎉 ${timerMinutes}-min Focus Session Complete! Take a 5-min break.`);
        timerSecondsLeft = timerMinutes * 60;
      }
      updateTimerDisplay();
    }, 1000);
    updateTimerDisplay();
  }

  function resetTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerSecondsLeft = timerMinutes * 60;
    document.getElementById('timerToggleBtn').textContent = '▶';
    updateTimerDisplay();
  }

  function switchTimerMode() {
    const order = [25, 50, 5];
    const nextIdx = (order.indexOf(timerMinutes) + 1) % order.length;
    timerMinutes = order[nextIdx];
    document.getElementById('timerModeBtn').textContent = `${timerMinutes}m`;
    resetTimer();
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    // Auth & Guest Mode controls + 20-Min Inactivity Session Tracking
    ['click', 'keydown', 'mousemove', 'touchstart', 'scroll'].forEach(evt => {
      window.addEventListener(evt, () => touchSessionActivity(false), { passive: true });
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) checkSessionExpiry();
    });
    window.addEventListener('storage', e => {
      if (e.key === SESSION_KEY && e.newValue === 'guest' && isAuthenticated()) {
        switchUserContext('guest', '🔒 Signed out from another tab.');
      }
    });

    document.getElementById('authActionBtn').addEventListener('click', () => {
      if (isAuthenticated()) {
        if (confirm('Sign out of your account? Your progress stays safely saved and you will need to sign in again.')) {
          const drawer = document.getElementById('navDrawer');
          const backdrop = document.getElementById('navDrawerBackdrop');
          if (drawer) drawer.hidden = true;
          if (backdrop) backdrop.hidden = true;
          switchUserContext('guest', '🔒 Signed out safely. Please sign in to continue.');
        }
      } else {
        openLoginModal();
      }
    });
    document.getElementById('togglePwdBtn').addEventListener('click', () => {
      const inp = document.getElementById('loginPassword');
      inp.type = inp.type === 'password' ? 'text' : 'password';
    });
    document.getElementById('loginForm').addEventListener('submit', e => {
      e.preventDefault();
      const rawUser = document.getElementById('loginUsername').value.trim().toLowerCase();
      const rawPwd = document.getElementById('loginPassword').value.trim();
      const errBox = document.getElementById('loginErrorMsg');

      const acc = AUTH_ACCOUNTS.find(a => a.aliases.includes(rawUser));
      if (!acc) {
        errBox.textContent = 'Username not recognized. Please check your username or email.';
        errBox.hidden = false;
        return;
      }

      const hashExact = sha256Hex(`${acc.username}::${rawPwd}`);
      const hashLower = sha256Hex(`${acc.username}::${rawPwd.toLowerCase()}`);
      if (acc.passHashes.includes(hashExact) || acc.passHashes.includes(hashLower)) {
        errBox.hidden = true;
        const rememberMe = Boolean(document.getElementById('loginRememberMe')?.checked);
        switchUserContext(acc.username, '', rememberMe);
        closeLoginModal();
      } else {
        errBox.textContent = 'Incorrect password. Please check spelling and try again.';
        errBox.hidden = false;
      }
    });

    // 20-Year Past Papers controls (In-App Question Bank)
    document.getElementById('ppViewSwitch').addEventListener('click', e => {
      const btn = e.target.closest('[data-pp-view]');
      if (!btn) return;
      ppView = btn.dataset.ppView;
      ppSearch = '';
      ppLimit = 20;
      renderPastPapers();
    });
    const ppFilterBar = document.getElementById('ppFilterBar');
    ppFilterBar.addEventListener('click', e => {
      const s = e.target.closest('[data-pp-subj]');
      const src = e.target.closest('[data-pp-source]');
      const cat = e.target.closest('[data-pp-cat]');
      if (s) { ppSubj = s.dataset.ppSubj; ppTopic = 'all'; }
      else if (src) ppSource = src.dataset.ppSource;
      else if (cat) papersCat = cat.dataset.ppCat;
      else return;
      ppLimit = 20;
      renderPastPapers();
    });
    ppFilterBar.addEventListener('change', e => {
      const id = e.target.id;
      if (id === 'ppTopicSelect') ppTopic = e.target.value;
      else if (id === 'ppStatusSelect') ppStatus = e.target.value;
      else if (id === 'ppStudyModeCheck') ppStudyMode = e.target.checked;
      else if (id === 'ppEraSelect') ppEra = e.target.value;
      else if (id === 'ppPaperStatusSelect') ppPaperStatus = e.target.value;
      else return;
      ppLimit = 20;
      renderPastPapers();
    });
    ppFilterBar.addEventListener('input', e => {
      if (e.target.id !== 'ppSearchInput') return;
      ppSearch = e.target.value;
      ppLimit = 20;
      const pos = e.target.selectionStart;
      renderPastPapers();
      const inp = document.getElementById('ppSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    });
    document.getElementById('pastPapersList').addEventListener('click', e => {
      const opt = e.target.closest('[data-pp-mcq-id]');
      if (opt) {
        const qId = opt.dataset.ppMcqId;
        const optIdx = Number(opt.dataset.optIdx);
        const q = MCQ_BANK.find(item => item.id === qId);
        state.mcqAnswers[qId] = optIdx;
        if (q && optIdx !== q.ans) recordWrongAnswer(qId, optIdx);
        saveState();
        renderPastPapers();
        renderDashboard();
        renderWrongVault();
        renderCompletedArchive();
        return;
      }
      if (e.target.id === 'ppLoadMoreBtn') {
        ppLimit += 20;
        renderPastPapers();
        return;
      }
      const ansBtn = e.target.closest('[data-pp-ans]');
      if (ansBtn) {
        const k = ansBtn.dataset.ppAns;
        ppShownAns[k] = !ppShownAns[k];
        renderPastPapers();
        return;
      }
      const showAll = e.target.closest('[data-pp-showall]');
      if (showAll) {
        const p = getActivePastPapersArchive().find(x => x.id === showAll.dataset.ppShowall);
        if (!p) return;
        const allShown = p.questions.every((_, i) => ppShownAns[`${p.id}-${i}`]);
        p.questions.forEach((_, i) => { ppShownAns[`${p.id}-${i}`] = !allShown; });
        renderPastPapers();
        return;
      }
      const head = e.target.closest('[data-pp-open]');
      if (head) {
        const id = head.dataset.ppOpen;
        ppOpenPaper[id] = !ppOpenPaper[id];
        renderPastPapers();
      }
    });
    document.getElementById('pastPapersList').addEventListener('change', e => {
      const cb = e.target.closest('[data-paper-done]');
      const wr = e.target.closest('[data-written-master]');
      if (cb) state.completedPapers[cb.dataset.paperDone] = cb.checked;
      else if (wr) state.masteredWritten[wr.dataset.writtenMaster] = wr.checked;
      else return;
      saveState();
      renderDashboard();
      renderPastPapers();
      renderCompletedArchive();
    });

    // Completed Archive controls
    document.getElementById('completedFilterPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-comp-cat]');
      if (!pill) return;
      completedFilter = pill.dataset.compCat;
      renderCompletedArchive();
    });
    document.getElementById('completedArchiveContainer').addEventListener('click', e => {
      const btn = e.target.closest('[data-unmark-type]');
      if (!btn) return;
      const type = btn.dataset.unmarkType;
      const id = btn.dataset.unmarkId;
      if (type === 'paper') delete state.completedPapers[id];
      else if (type === 'note') delete state.readNotes[id];
      else if (type === 'card') delete state.memorizedCards[id];
      else if (type === 'shortcut') delete state.completedShortcuts[id];
      else if (type === 'topic') delete state.completedTopics[id];
      else if (type === 'day') delete state.completedDays[Number(id)];
      else if (type === 'rule') delete (state.completedRules || {})[id];
      else if (type === 'written') delete state.masteredWritten[id];
      else if (type === 'viva') delete state.completedViva[id];
      else if (type === 'mcq') delete state.mcqAnswers[id];
      saveState();
      renderDashboard();
      renderSubjectModuleWorkspace();
      renderPastPapers();
      renderCompletedArchive();
      renderPlan();
      renderSyllabus();
      renderVivaPractical();
    });

    // Wrong Answers Vault controls
    document.getElementById('wrongSubjectPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-wr-subj]');
      if (!pill) return;
      wrongVaultSubj = pill.dataset.wrSubj;
      renderWrongVault();
    });
    document.getElementById('startWrongRetestBtn').addEventListener('click', () => {
      const pool = getAllowedMcqs().filter(q => state.wrongVault[q.id] && (wrongVaultSubj === 'all' || q.subject === wrongVaultSubj));
      if (!pool.length) {
        alert('No wrong questions in this filter yet! Practice MCQs or take a Mock Exam first.');
        return;
      }
      const mins = Math.max(5, Math.ceil(pool.length * 0.75));
      switchTab('exam');
      startTimedExam({
        title: `❌ Wrong Vault Timed Re-Test (${pool.length} Qs)`,
        questions: shuffleArr(pool),
        minutes: mins,
        negMark: 0.25
      });
    });
    document.getElementById('clearWrongVaultBtn').addEventListener('click', () => {
      if (!Object.keys(state.wrongVault || {}).length) return;
      if (!confirm('Clear all saved mistakes from your Wrong Vault?')) return;
      state.wrongVault = {};
      vaultRetryPicks = {};
      saveState();
      renderDashboard();
      renderWrongVault();
    });
    document.getElementById('wrongVaultList').addEventListener('click', e => {
      const retryBtn = e.target.closest('[data-vault-retry-id]');
      if (retryBtn) {
        const qId = retryBtn.dataset.vaultRetryId;
        const optIdx = Number(retryBtn.dataset.vaultOpt);
        const q = MCQ_BANK.find(item => item.id === qId);
        vaultRetryPicks[qId] = optIdx;
        if (q && optIdx !== q.ans) {
          recordWrongAnswer(qId, optIdx);
          saveState();
        }
        renderWrongVault();
        return;
      }
      const rmBtn = e.target.closest('[data-remove-vault]');
      if (rmBtn) {
        const qId = rmBtn.dataset.removeVault;
        const q = MCQ_BANK.find(item => item.id === qId);
        if (q && vaultRetryPicks[qId] === q.ans) {
          state.mcqAnswers[qId] = q.ans;
        }
        delete state.wrongVault[qId];
        delete vaultRetryPicks[qId];
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        renderWrongVault();
      }
    });

    // Top tabs, More dropdown & Slide-out Menu Drawer
    document.querySelectorAll('.tab-btn[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
    const navMoreBtn = document.getElementById('navMoreBtn');
    const navMoreMenu = document.getElementById('navMoreMenu');
    if (navMoreBtn && navMoreMenu) {
      navMoreBtn.addEventListener('click', e => {
        e.stopPropagation();
        const willOpen = navMoreMenu.hidden;
        navMoreMenu.hidden = !willOpen;
        navMoreBtn.setAttribute('aria-expanded', String(willOpen));
      });
      document.addEventListener('click', e => {
        if (!navMoreMenu.hidden && !e.target.closest('#navMoreWrap')) {
          navMoreMenu.hidden = true;
          navMoreBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
    const navDrawer = document.getElementById('navDrawer');
    const navDrawerBackdrop = document.getElementById('navDrawerBackdrop');
    const navMenuToggleBtn = document.getElementById('navMenuToggleBtn');
    const navDrawerCloseBtn = document.getElementById('navDrawerCloseBtn');
    const setDrawerOpen = open => {
      if (!navDrawer || !navDrawerBackdrop) return;
      navDrawer.hidden = !open;
      navDrawerBackdrop.hidden = !open;
      if (navMenuToggleBtn) navMenuToggleBtn.setAttribute('aria-expanded', String(open));
    };
    if (navMenuToggleBtn) navMenuToggleBtn.addEventListener('click', () => setDrawerOpen(navDrawer && navDrawer.hidden));
    if (navDrawerCloseBtn) navDrawerCloseBtn.addEventListener('click', () => setDrawerOpen(false));
    if (navDrawerBackdrop) navDrawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
    document.querySelectorAll('.drawer-link[data-drawer-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.drawerTab);
        setDrawerOpen(false);
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        if (navMoreMenu && !navMoreMenu.hidden) {
          navMoreMenu.hidden = true;
          if (navMoreBtn) navMoreBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
    document.querySelectorAll('[data-quick-tab]').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.quickTab));
    });

    // Home Today Roadmap 1-Click Launcher
    const homeRmBox = document.getElementById('homeTodayRoadmap');
    if (homeRmBox) {
      homeRmBox.addEventListener('click', e => {
        if (e.target.id === 'homeOpenFullRoadmapBtn') {
          activePlanView = 'roadmap30';
          activeRmSession = null;
          renderPlanAndSyllabusView();
          renderRoadmap30();
          switchTab('plan');
          return;
        }
        const btn = e.target.closest('[data-home-rm-launch]');
        if (!btn) return;
        const [dStr, sStr, mode] = btn.dataset.homeRmLaunch.split(':');
        activePlanView = 'roadmap30';
        activeRmSession = { day: Number(dStr), slotIdx: Number(sStr), mode, limit: 15 };
        renderPlanAndSyllabusView();
        renderRoadmapWorkspace();
        switchTab('plan');
      });
    }

    // Home Non-IT Exam Tracks (NSI, Primary, Headmaster, BCS) 1-Click Launchers
    const homeTracksEl = document.getElementById('homeNonItTracks');
    if (homeTracksEl) {
      homeTracksEl.addEventListener('click', e => {
        const btn = e.target.closest('[data-open-track]');
        if (!btn) return;
        const [tid, sub] = btn.dataset.openTrack.split(':');
        openTrackWorkspace(tid, sub || 'study');
      });
    }

    // Dedicated Non-IT Exam Tracks Workspace Events
    const trackSwitcher = document.getElementById('trackSwitcherBar');
    if (trackSwitcher) {
      trackSwitcher.addEventListener('click', e => {
        const btn = e.target.closest('[data-switch-track]');
        if (!btn) return;
        activeTrackId = btn.dataset.switchTrack;
        trackMcqSubj = 'all';
        renderNonItTracksWorkspace();
      });
    }
    const trackSubtabs = document.getElementById('trackSubtabsBar');
    if (trackSubtabs) {
      trackSubtabs.addEventListener('click', e => {
        const btn = e.target.closest('[data-track-subtab]');
        if (!btn) return;
        activeTrackSubtab = btn.dataset.trackSubtab;
        renderNonItTracksWorkspace();
      });
    }
    const trackTabSection = document.getElementById('tab-tracks');
    if (trackTabSection) {
      trackTabSection.addEventListener('click', e => {
        const fullMockBtn = e.target.closest('[data-track-full-mock]');
        if (fullMockBtn) {
          const mockKey = fullMockBtn.dataset.trackFullMock;
          const launch = () => startTimedExam({ ...buildPresetQuestions(mockKey), retryFn: launch });
          switchTab('exam');
          launch();
          return;
        }
        const drillBtn = e.target.closest('[data-track-drill]');
        if (drillBtn && typeof NONIT_TRACK_STUDY_GUIDES !== 'undefined') {
          const tr = NONIT_TRACK_STUDY_GUIDES[drillBtn.dataset.trackDrill];
          if (!tr) return;
          const launch = () => {
            const allAllowed = getAllowedMcqs();
            const pool = pickDynamicQuestions(allAllowed.filter(q => tr.sourceRe.test(q.q)), 25, allAllowed);
            startTimedExam({
              title: `${tr.icon} ${tr.shortTitle} Dedicated Drill (${pool.length} Qs)`,
              questions: pool,
              minutes: 20,
              negMark: 0.25,
              retryFn: launch
            });
          };
          switchTab('exam');
          launch();
          return;
        }
        const subjTestBtn = e.target.closest('[data-track-subj-test]');
        if (subjTestBtn) {
          const s = subjTestBtn.dataset.trackSubjTest;
          const launch = () => {
            const pool = pickDynamicQuestions(getAllowedMcqs().filter(q => q.subject === s), 15);
            startTimedExam({
              title: `🎯 ${subjLabel(s)} Mini-Test (${pool.length} Qs)`,
              questions: pool,
              minutes: 10,
              negMark: 0.25,
              retryFn: launch
            });
          };
          switchTab('exam');
          launch();
          return;
        }
        const openPaper = e.target.closest('[data-track-paper-open]');
        if (openPaper) {
          const pid = openPaper.dataset.trackPaperOpen;
          trackOpenPaper[pid] = !trackOpenPaper[pid];
          renderNonItTracksWorkspace();
          return;
        }
        const ansBtn = e.target.closest('[data-track-ans]');
        if (ansBtn) {
          const k = ansBtn.dataset.trackAns;
          trackShownAns[k] = !trackShownAns[k];
          renderNonItTracksWorkspace();
          return;
        }
        const subjPill = e.target.closest('[data-track-mcq-subj]');
        if (subjPill) {
          trackMcqSubj = subjPill.dataset.trackMcqSubj;
          renderNonItTracksWorkspace();
          return;
        }
        const optBtn = e.target.closest('[data-track-mcq-id]');
        if (optBtn) {
          const qId = optBtn.dataset.trackMcqId;
          const optIdx = Number(optBtn.dataset.optIdx);
          const q = MCQ_BANK.find(x => x.id === qId);
          if (!q) return;
          state.mcqAnswers[qId] = optIdx;
          if (optIdx !== q.ans) recordWrongAnswer(qId, optIdx);
          else delete state.wrongVault[qId];
          touchStudyStreak();
          saveState();
          renderDashboard();
          renderWrongVault();
          renderNonItTracksWorkspace();
        }
      });
      trackTabSection.addEventListener('change', e => {
        if (e.target.id === 'trackStudyModeCheck') {
          trackMcqStudyMode = e.target.checked;
          renderNonItTracksWorkspace();
        }
      });
    }

    // PDF Special Hub Events (Book Library -> Focused Book Study/Practice/Exam)
    const pdfSection = document.getElementById('tab-pdfspecial');
    if (pdfSection) {
      pdfSection.addEventListener('click', e => {
        if (e.target.id === 'pdfBackToLibBtn') {
          activePdfBookId = null;
          renderPdfSpecialHub();
          return;
        }
        const openBook = e.target.closest('[data-open-pdf-book]');
        if (openBook) {
          const [bid, sub] = openBook.dataset.openPdfBook.split(':');
          activePdfBookId = bid;
          activePdfSubtab = sub || 'study';
          pdfMcqLimit = 20;
          renderPdfSpecialHub();
          window.scrollTo({ top: 120, behavior: 'smooth' });
          return;
        }
        const subBtn = e.target.closest('[data-pdf-subtab]');
        if (subBtn) {
          activePdfSubtab = subBtn.dataset.pdfSubtab;
          pdfMcqLimit = 20;
          renderPdfSpecialHub();
          return;
        }
        if (e.target.id === 'pdfLoadMoreBtn') {
          pdfMcqLimit += 20;
          renderPdfSpecialHub();
          return;
        }
        const toggleNoteBtn = e.target.closest('[data-pdf-note-toggle]');
        if (toggleNoteBtn) {
          const nk = toggleNoteBtn.dataset.pdfNoteToggle;
          if (pdfCollapsedNotes.has(nk)) pdfCollapsedNotes.delete(nk);
          else pdfCollapsedNotes.add(nk);
          renderPdfSpecialHub();
          return;
        }
        const optBtn = e.target.closest('[data-pdf-mcq-id]');
        if (optBtn) {
          const qId = optBtn.dataset.pdfMcqId;
          const optIdx = Number(optBtn.dataset.optIdx);
          const q = MCQ_BANK.find(x => x.id === qId);
          if (!q) return;
          state.mcqAnswers[qId] = optIdx;
          if (optIdx !== q.ans) recordWrongAnswer(qId, optIdx);
          else delete state.wrongVault[qId];
          touchStudyStreak();
          saveState();
          renderDashboard();
          renderWrongVault();
          renderPdfSpecialHub();
          return;
        }
        const exBtn = e.target.closest('[data-pdf-exam]');
        if (exBtn) {
          const [bid, cntStr] = exBtn.dataset.pdfExam.split(':');
          const count = Number(cntStr) || 25;
          const launch = () => {
            const allPdf = getAllowedPdfMcqs();
            const bookPool = bid === 'all' ? allPdf : allPdf.filter(q => q.bookId === bid);
            const bookObj = getAllowedPdfBooks().find(b => b.id === bid);
            const baseTitle = bid === 'all'
              ? '📚 All-PDF Special Dynamic Mock'
              : `${bookObj ? `${bookObj.icon} ${bookObj.title}` : '📚 PDF Book'} Dynamic Test`;

            // Check how many UNSEEN questions remain in this book; if exhausted, seamlessly draw fresh unseen Qs from the same subject's 3,000+ bank so NO question repeats!
            const recentIds = new Set(getRecentExamIds());
            const recentTexts = new Set(getRecentExamTexts());
            const unseenBook = dedupQuestionPool(bookPool).filter(q => !recentIds.has(q.id) && !recentTexts.has(normalizeQuestionKey(q)));
            let picked;
            let expanded = false;
            if (unseenBook.length >= count) {
              picked = pickDynamicQuestions(bookPool, count);
            } else {
              const fromBook = unseenBook;
              const need = count - fromBook.length;
              const fromIds = new Set(fromBook.map(q => q.id));
              let subjectPool;
              if (bid === 'all') {
                subjectPool = getAllowedMcqs();
              } else if (bookObj && bookObj.cseOnly) {
                subjectPool = getAllowedMcqs().filter(q => q.exam === 'Petrobangla' || q.exam === 'Both' || q.subject === bookObj.subject);
              } else if (bookObj && bookObj.subject) {
                subjectPool = getAllowedMcqs().filter(q => q.subject === bookObj.subject);
              } else {
                subjectPool = getAllowedMcqs();
              }
              const extra = pickDynamicQuestions(subjectPool.filter(q => !fromIds.has(q.id)), need);
              picked = shuffleArr([...fromBook, ...extra]);
              expanded = extra.length > 0;
            }
            const mins = Math.max(10, Math.round(picked.length * 0.75));
            startTimedExam({
              title: `${baseTitle}${expanded ? ' • Fresh Bank' : ''} (${picked.length} Qs)`,
              questions: picked,
              minutes: mins,
              negMark: 0.25,
              retryFn: launch
            });
          };
          switchTab('exam');
          launch();
        }
      });
      pdfSection.addEventListener('change', e => {
        if (e.target.id === 'pdfStudyModeCheck') {
          pdfMcqStudyMode = e.target.checked;
          renderPdfSpecialHub();
          return;
        }
        const readCb = e.target.closest('[data-pdf-note-read]');
        if (readCb) {
          state.readNotes = state.readNotes || {};
          if (readCb.checked) state.readNotes[readCb.dataset.pdfNoteRead] = true;
          else delete state.readNotes[readCb.dataset.pdfNoteRead];
          touchStudyStreak();
          saveState();
          renderDashboard();
          renderPdfSpecialHub();
        }
      });
      pdfSection.addEventListener('input', e => {
        if (e.target.id === 'pdfNoteSearchInput') {
          const pos = e.target.selectionStart;
          pdfNoteSearch = e.target.value || '';
          renderPdfSpecialHub();
          const inp = document.getElementById('pdfNoteSearchInput');
          if (inp) {
            inp.focus();
            if (typeof pos === 'number') inp.setSelectionRange(pos, pos);
          }
        }
      });
    }

    // Home Subject Cards -> Open Dedicated Subject Module
    document.getElementById('homeSubjectCards').addEventListener('click', e => {
      const card = e.target.closest('[data-open-module]');
      if (card) {
        const sid = card.dataset.openModule;
        openSubjectModule(sid, sid === 'CSE' ? 'easy' : 'rules');
      }
    });

    // Past Papers In-App Practice Hub Controls
    const startPpMockBtn = document.getElementById('startPastPaperMockBtn');
    if (startPpMockBtn) {
      startPpMockBtn.addEventListener('click', () => {
        const launch = () => {
          const allAllowed = getAllowedMcqs();
          const pastPool = getPastMcqs();
          const picked = pickDynamicQuestions(pastPool, 40, allAllowed);
          startTimedExam({ title: `📜 20-Yr Past Papers Timed Mock (${picked.length} Qs)`, questions: picked, minutes: 30, negMark: 0.25, retryFn: launch });
        };
        switchTab('exam');
        launch();
      });
    }

    // Subject Module Switcher & Banner Exam Launch & Subtabs
    document.getElementById('subjectSwitcherBar').addEventListener('click', e => {
      const btn = e.target.closest('[data-switch-mod]');
      if (!btn) return;
      activeModuleSubj = btn.dataset.switchMod;
      modRulesChapter = 'all';
      modRulesSearch = '';
      modMcqTopic = 'all';
      modMcqSearch = '';
      modMcqLimit = 30;
      modNotesSearch = '';
      fcOrder = null;
      renderSubjectModuleWorkspace();
    });

    document.getElementById('activeModuleBanner').addEventListener('click', e => {
      const btn = e.target.closest('[data-start-subj-exam]');
      if (!btn) return;
      const subj = btn.dataset.startSubjExam;
      const launch = () => {
        const qs = pickDynamicQuestions(getAllowedMcqs().filter(q => q.subject === subj), 20);
        startTimedExam({ title: `🎯 ${subj} Timed Subject Test (${qs.length} Qs)`, questions: qs, minutes: 15, negMark: 0.25, retryFn: launch });
      };
      switchTab('exam');
      launch();
    });

    document.getElementById('moduleSubtabs').addEventListener('click', e => {
      const btn = e.target.closest('[data-subtab]');
      if (!btn) return;
      activeModuleSubtab = btn.dataset.subtab;
      renderSubjectModuleWorkspace();
    });

    // Delegated events inside Subject Module Stage
    const stage = document.getElementById('moduleStage');
    stage.addEventListener('click', e => {
      // Easy Learn chapter filter & direct MCQ practice jump
      const ezCh = e.target.closest('[data-easy-ch]');
      if (ezCh) {
        easyChapterFilter = ezCh.dataset.easyCh;
        renderSubjectModuleWorkspace();
        return;
      }
      const ezPrac = e.target.closest('[data-easy-practice]');
      if (ezPrac) {
        activeModuleSubtab = 'mcq';
        modMcqTopic = ezPrac.dataset.easyPractice;
        modMcqLimit = 30;
        renderSubjectModuleWorkspace();
        window.scrollTo({ top: 180, behavior: 'smooth' });
        return;
      }
      // Jump from Rule card -> Easy Learn visual guide
      const jumpEasyBtn = e.target.closest('[data-jump-rule-easy]');
      if (jumpEasyBtn) {
        const targetCh = jumpEasyBtn.dataset.jumpRuleEasy;
        const ezList = typeof CSE_EASY_LEARN !== 'undefined' ? CSE_EASY_LEARN : [];
        const hasExact = ezList.some(x => x.chapter === targetCh);
        easyChapterFilter = hasExact ? targetCh : 'all';
        activeModuleSubtab = 'easy';
        renderSubjectModuleWorkspace();
        window.scrollTo({ top: 180, behavior: 'smooth' });
        return;
      }
      // Jump from Rule card -> Practice Chapter MCQs
      const jumpRuleBtn = e.target.closest('[data-jump-rule-mcq]');
      if (jumpRuleBtn) {
        modMcqTopic = jumpRuleBtn.dataset.jumpRuleMcq;
        modMcqLimit = 30;
        activeModuleSubtab = 'mcq';
        renderSubjectModuleWorkspace();
        window.scrollTo({ top: 180, behavior: 'smooth' });
        return;
      }
      if (e.target.id === 'modMcqLoadMoreBtn') {
        modMcqLimit += 30;
        renderSubjectModuleWorkspace();
        return;
      }

      // Flashcards
      const fcFilterBtn = e.target.closest('[data-fc-filter]');
      if (fcFilterBtn) {
        fcFilter = fcFilterBtn.dataset.fcFilter;
        renderSubjectModuleWorkspace();
        return;
      }
      if (e.target.id === 'fcFlipAllBtn') {
        const subCards = FAST_FLASHCARDS.filter(c => c.subject === activeModuleSubj);
        const anyHidden = subCards.some(c => !flippedCards[c.id]);
        subCards.forEach(c => { flippedCards[c.id] = anyHidden; });
        renderSubjectModuleWorkspace();
        return;
      }
      if (e.target.id === 'fcShuffleBtn') {
        const subCards = FAST_FLASHCARDS.filter(c => c.subject === activeModuleSubj);
        fcOrder = shuffleArr(subCards.map(c => c.id));
        renderSubjectModuleWorkspace();
        return;
      }
      const memBtn = e.target.closest('[data-toggle-mem]');
      if (memBtn) {
        const id = memBtn.dataset.toggleMem;
        state.memorizedCards[id] = !state.memorizedCards[id];
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        renderCompletedArchive();
        return;
      }
      const cardEl = e.target.closest('[data-flip-card]');
      if (cardEl && !e.target.closest('button')) {
        const id = cardEl.dataset.flipCard;
        flippedCards[id] = !flippedCards[id];
        renderSubjectModuleWorkspace();
        return;
      }

      // Module Deep Notes
      if (e.target.id === 'modExpandNotesBtn') {
        DEEP_NOTES.filter(n => n.subject === activeModuleSubj).forEach(n => { state.collapsedNotes[n.id] = false; });
        saveState();
        renderSubjectModuleWorkspace();
        return;
      }
      if (e.target.id === 'modCollapseNotesBtn') {
        DEEP_NOTES.filter(n => n.subject === activeModuleSubj).forEach(n => { state.collapsedNotes[n.id] = true; });
        saveState();
        renderSubjectModuleWorkspace();
        return;
      }
      const noteHead = e.target.closest('[data-toggle-note-ch]');
      if (noteHead && !e.target.closest('input') && !e.target.closest('label')) {
        const id = noteHead.dataset.toggleNoteCh;
        state.collapsedNotes[id] = !state.collapsedNotes[id];
        saveState();
        noteHead.parentElement.classList.toggle('collapsed', state.collapsedNotes[id]);
        return;
      }

      // Module MCQs
      const optBtn = e.target.closest('[data-mcq-id]');
      if (optBtn) {
        const qId = optBtn.dataset.mcqId;
        const optIdx = Number(optBtn.dataset.optIdx);
        const q = MCQ_BANK.find(item => item.id === qId);
        state.mcqAnswers[qId] = optIdx;
        if (q && optIdx !== q.ans) {
          recordWrongAnswer(qId, optIdx);
        }
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        renderWrongVault();
        renderCompletedArchive();
        return;
      }
      if (e.target.id === 'modResetMcqBtn') {
        if (!confirm(`Reset all ${activeModuleSubj} MCQ answers?`)) return;
        MCQ_BANK.filter(q => q.subject === activeModuleSubj).forEach(q => { delete state.mcqAnswers[q.id]; });
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        return;
      }

      // Module Written
      const toggleWr = e.target.closest('[data-toggle-written]');
      if (toggleWr) {
        const id = toggleWr.dataset.toggleWritten;
        openWritten[id] = !openWritten[id];
        renderSubjectModuleWorkspace();
      }
    });

    stage.addEventListener('change', e => {
      if (e.target.matches('[data-easy-done]')) {
        state.easyLearnDone = state.easyLearnDone || {};
        state.easyLearnDone[e.target.dataset.easyDone] = e.target.checked;
        touchStudyStreak();
        saveState();
        renderSubjectModuleWorkspace();
        return;
      }
      if (e.target.matches('[data-rule-done]')) {
        state.completedRules = state.completedRules || {};
        state.completedRules[e.target.dataset.ruleDone] = e.target.checked;
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        renderCompletedArchive();
      } else if (e.target.id === 'modRulesChapterSelect') {
        modRulesChapter = e.target.value;
        renderSubjectModuleWorkspace();
      } else if (e.target.id === 'modRulesStatusSelect') {
        modRulesStatus = e.target.value;
        renderSubjectModuleWorkspace();
      } else if (e.target.id === 'fcTopicSelect') {
        fcTopic = e.target.value;
        renderSubjectModuleWorkspace();
      } else if (e.target.id === 'modScChapterSelect') {
        modScChapter = e.target.value;
        renderSubjectModuleWorkspace();
      } else if (e.target.id === 'modScStatusSelect') {
        modScStatus = e.target.value;
        renderSubjectModuleWorkspace();
      } else if (e.target.matches('[data-sc-done]')) {
        state.completedShortcuts[e.target.dataset.scDone] = e.target.checked;
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        renderCompletedArchive();
      } else if (e.target.matches('[data-read-note]')) {
        state.readNotes[e.target.dataset.readNote] = e.target.checked;
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        renderCompletedArchive();
      } else if (e.target.id === 'modMcqTopicSelect') {
        modMcqTopic = e.target.value;
        modMcqLimit = 30;
        renderSubjectModuleWorkspace();
      } else if (e.target.id === 'modMcqExamSelect') {
        modMcqExam = e.target.value;
        modMcqLimit = 30;
        renderSubjectModuleWorkspace();
      } else if (e.target.id === 'modMcqStatusSelect') {
        modMcqStatus = e.target.value;
        modMcqLimit = 30;
        renderSubjectModuleWorkspace();
      } else if (e.target.id === 'modStudyModeCheck') {
        modStudyMode = e.target.checked;
        renderSubjectModuleWorkspace();
      } else if (e.target.matches('[data-written-master]')) {
        state.masteredWritten[e.target.dataset.writtenMaster] = e.target.checked;
        saveState();
        renderDashboard();
        renderSubjectModuleWorkspace();
        renderCompletedArchive();
      }
    });

    stage.addEventListener('input', e => {
      if (e.target.id === 'modRulesSearchInput') {
        modRulesSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderSubjectModuleWorkspace();
        const inp = document.getElementById('modRulesSearchInput');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      } else if (e.target.id === 'modMcqSearchInput') {
        modMcqSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderSubjectModuleWorkspace();
        const inp = document.getElementById('modMcqSearchInput');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      } else if (e.target.id === 'fcSearchInput') {
        fcSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderSubjectModuleWorkspace();
        const inp = document.getElementById('fcSearchInput');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      } else if (e.target.id === 'modScSearchInput') {
        modScSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderSubjectModuleWorkspace();
        const inp = document.getElementById('modScSearchInput');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      } else if (e.target.id === 'modNotesSearchInput') {
        modNotesSearch = e.target.value;
        const pos = e.target.selectionStart;
        renderSubjectModuleWorkspace();
        const inp = document.getElementById('modNotesSearchInput');
        if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
      } else if (e.target.matches('[data-written-draft]')) {
        state.writtenDrafts = state.writtenDrafts || {};
        state.writtenDrafts[e.target.dataset.writtenDraft] = e.target.value;
        touchStudyStreak();
        saveState();
      }
    });

    // Back-to-top
    const topBtn = document.getElementById('backToTopBtn');
    window.addEventListener('scroll', () => { topBtn.hidden = window.scrollY < 450; });
    topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Cheat Sheet Modal & Weakest-Chapter Recovery Drill
    const cheatModal = document.getElementById('cheatSheetModal');
    const cheatBtn = document.getElementById('cheatSheetBtn');
    if (cheatBtn && cheatModal) {
      cheatBtn.addEventListener('click', () => { cheatModal.hidden = false; });
      document.getElementById('closeCheatSheetModal').addEventListener('click', () => { cheatModal.hidden = true; });
      document.getElementById('printCheatSheetBtn').addEventListener('click', () => window.print());
      cheatModal.addEventListener('click', e => { if (e.target === cheatModal) cheatModal.hidden = true; });
      const cheatPills = document.getElementById('cheatFilterPills');
      if (cheatPills) {
        cheatPills.addEventListener('click', e => {
          const pill = e.target.closest('[data-cheat-filter]');
          if (!pill) return;
          const f = pill.dataset.cheatFilter;
          cheatPills.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === pill));
          const grid = document.getElementById('cheatGrid');
          if (grid) grid.classList.toggle('single-focus', f !== 'all');
          cheatModal.querySelectorAll('[data-cheat-cat]').forEach(sec => {
            const hideForNonIt = sec.hasAttribute('data-cse-only') && isNonItOnly();
            sec.style.display = (!hideForNonIt && (f === 'all' || sec.dataset.cheatCat === f)) ? '' : 'none';
          });
        });
      }
    }
    const fixWeakBtn = document.getElementById('fixWeakestChapterBtn');
    if (fixWeakBtn) {
      fixWeakBtn.addEventListener('click', () => {
        const allowedMcqs = getAllowedMcqs();
        const wrongQs = allowedMcqs.filter(q => state.wrongVault[q.id]);
        if (wrongQs.length >= 3) {
          // Find chapter with most mistakes
          const counts = {};
          wrongQs.forEach(q => {
            counts[`${q.subject}::${q.topic}`] = (counts[`${q.subject}::${q.topic}`] || 0) + 1;
          });
          const topKey = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
          const [subj, topic] = topKey.split('::');
          const launch = () => {
            const subjPool = allowedMcqs.filter(q => q.subject === subj);
            const pool = pickDynamicQuestions(subjPool.filter(q => q.topic === topic), 10, subjPool);
            startTimedExam({ title: `🎯 Weak-Chapter Recovery: ${topic} (${pool.length} Qs)`, questions: pool, minutes: 8, negMark: 0.25, retryFn: launch });
          };
          switchTab('exam');
          launch();
        } else {
          // Launch high-yield mixed diagnostic 10-Q drill
          const launch = () => {
            const pool = pickDynamicQuestions(allowedMcqs, 10);
            startTimedExam({ title: `🎯 Smart Diagnostic Drill (${pool.length} Qs)`, questions: pool, minutes: 8, negMark: 0.25, retryFn: launch });
          };
          switchTab('exam');
          launch();
        }
      });
    }

    // Language Switcher (EN / বাং)
    const langSwitch = document.getElementById('langSwitch');
    if (langSwitch) {
      langSwitch.addEventListener('click', e => {
        const btn = e.target.closest('[data-lang]');
        if (!btn) return;
        state.lang = btn.dataset.lang;
        saveState();
        applyLanguage();
        renderDashboard();
        renderNonItTracksWorkspace();
        renderPdfSpecialHub();
        renderSubjectModuleWorkspace();
        renderPastPapers();
        renderCompletedArchive();
        renderWrongVault();
        renderRoadmap30();
        renderPlan();
        renderSyllabus();
        populateCustomExamTopics();
        renderResources();
        showToast(state.lang === 'bn' ? '✅ বাংলা মোড চালু হয়েছে!' : '✅ Switched to English mode!');
      });
    }

    // Home Global Quick-Find Search
    const qSearchInput = document.getElementById('homeQuickSearch');
    const qResultsBox = document.getElementById('homeQuickResults');
    if (qSearchInput && qResultsBox) {
      qSearchInput.addEventListener('input', () => {
        const val = qSearchInput.value.trim().toLowerCase();
        if (val.length < 2) { qResultsBox.hidden = true; return; }
        const matches = [];
        // Match chapters across allowed subjects
        const seen = new Set();
        const allowedMcqs = getAllowedMcqs();
        allowedMcqs.forEach(q => {
          const key = `${q.subject}::${q.topic}`;
          if (seen.has(key)) return;
          const hay = `${q.subject} ${q.topic} ${topicLabel(q.topic)}`.toLowerCase();
          if (hay.includes(val)) {
            seen.add(key);
            const cnt = allowedMcqs.filter(m => m.subject === q.subject && m.topic === q.topic).length;
            matches.push({ kind: 'chapter', subject: q.subject, topic: q.topic, label: `${subjLabel(q.subject)} → ${topicLabel(q.topic)}`, meta: `${cnt} MCQs` });
          }
        });
        // Match rules
        getAllowedRules().forEach(r => {
          if (matches.length >= 10) return;
          if (`${r.title} ${r.chapter} ${r.rule}`.toLowerCase().includes(val)) {
            matches.push({ kind: 'rule', subject: r.subject, topic: r.chapter, label: `📖 ${r.title}`, meta: subjLabel(r.subject) });
          }
        });
        if (!matches.length) {
          qResultsBox.innerHTML = `<div class="qf-empty">${state.lang === 'bn' ? 'কোনো টপিক পাওয়া যায়নি' : 'No matching chapter or rule found'}</div>`;
        } else {
          qResultsBox.innerHTML = matches.slice(0, 8).map(m => `
            <button class="qf-item" data-qf-kind="${m.kind}" data-qf-subj="${escapeHtml(m.subject)}" data-qf-topic="${escapeHtml(m.topic)}">
              <span>${escapeHtml(m.label)}</span>
              <span class="badge badge-dept">${escapeHtml(m.meta)}</span>
            </button>
          `).join('');
        }
        qResultsBox.hidden = false;
      });
      qResultsBox.addEventListener('click', e => {
        const btn = e.target.closest('.qf-item');
        if (!btn) return;
        const subj = btn.dataset.qfSubj;
        const topic = btn.dataset.qfTopic;
        const kind = btn.dataset.qfKind;
        qResultsBox.hidden = true;
        qSearchInput.value = '';
        if (kind === 'rule') {
          openSubjectModule(subj, 'rules');
          modRulesChapter = topic;
          renderSubjectModuleWorkspace();
        } else {
          openSubjectModule(subj, 'mcq');
          modMcqTopic = topic;
          renderSubjectModuleWorkspace();
        }
      });
      document.addEventListener('click', e => {
        if (!e.target.closest('.quick-find-wrap')) qResultsBox.hidden = true;
      });
    }

    // Theme & Pomodoro Timer
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });
    document.getElementById('timerToggleBtn').addEventListener('click', toggleTimer);
    document.getElementById('timerModeBtn').addEventListener('click', switchTimerMode);
    document.getElementById('timerResetBtn').addEventListener('click', resetTimer);

    // Home shortcuts
    document.getElementById('jumpTodayBtn').addEventListener('click', () => {
      activePlanView = 'roadmap30';
      activeRmWeek = 'all';
      renderPlanAndSyllabusView();
      renderRoadmap30();
      switchTab('plan');
      const doneMap = state.roadmap30Done || {};
      const next = (typeof THIRTY_DAY_ROADMAP !== 'undefined') ? THIRTY_DAY_ROADMAP.find(d => !doneMap[d.day]) : null;
      if (next) {
        const el = document.getElementById(`rm-day-${next.day}`);
        if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80);
      }
    });

    document.getElementById('viewRevisionBtn').addEventListener('click', () => {
      activePlanView = 'syllabus';
      document.getElementById('searchInput').value = '';
      document.getElementById('trackFilter').value = 'all';
      document.getElementById('formatFilter').value = 'all';
      document.getElementById('examFilter').value = 'all';
      document.getElementById('statusFilter').value = 'revision';
      renderPlanAndSyllabusView();
      renderSyllabus();
      switchTab('plan');
    });

    document.getElementById('petroDateInput').addEventListener('change', e => {
      state.examDates.petrobangla = e.target.value;
      saveState();
      renderCountdowns();
    });
    document.getElementById('kuetDateInput').addEventListener('change', e => {
      state.examDates.kuet = e.target.value;
      saveState();
      renderCountdowns();
    });

    // Plan & Syllabus Switch + 30-Day Roadmap Events
    document.getElementById('planViewSwitch').addEventListener('click', e => {
      const pill = e.target.closest('[data-plan-view]');
      if (!pill) return;
      activePlanView = pill.dataset.planView;
      renderPlanAndSyllabusView();
    });

    document.getElementById('rmWeekFilterPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-rm-week]');
      if (!pill) return;
      activeRmWeek = pill.dataset.rmWeek;
      document.querySelectorAll('#rmWeekFilterPills .pill').forEach(p => p.classList.toggle('active', p === pill));
      renderRoadmap30();
    });

    document.getElementById('roadmap30Hero').addEventListener('click', e => {
      const dot = e.target.closest('[data-rm-jump-day]');
      if (!dot) return;
      activeRmWeek = 'all';
      document.querySelectorAll('#rmWeekFilterPills .pill').forEach(p => p.classList.toggle('active', p.dataset.rmWeek === 'all'));
      renderRoadmap30();
      const target = document.getElementById(`rm-day-${dot.dataset.rmJumpDay}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    document.getElementById('roadmap30List').addEventListener('change', e => {
      const stCb = e.target.closest('[data-rm-study-check]');
      const tsCb = e.target.closest('[data-rm-test-check]');
      if (!stCb && !tsCb) return;
      state.roadmap30Study = state.roadmap30Study || {};
      state.roadmap30Test = state.roadmap30Test || {};
      const dayNum = Number((stCb || tsCb).dataset.rmDay);
      if (stCb) state.roadmap30Study[stCb.dataset.rmStudyCheck] = stCb.checked;
      if (tsCb) state.roadmap30Test[tsCb.dataset.rmTestCheck] = tsCb.checked;
      checkAndAutoUnlockDay(dayNum);
      saveState();
      renderRoadmap30();
      renderHomeTodayRoadmap();
    });

    function launchRmSlotTest(dayNum, slotIdx) {
      const dayObj = THIRTY_DAY_ROADMAP.find(d => d.day === dayNum);
      if (!dayObj || !dayObj.slots[slotIdx]) return;
      const slot = dayObj.slots[slotIdx];
      const launch = () => {
        const subjPool = getAllowedMcqs().filter(q => q.subject === slot.subj);
        const chPool = subjPool.filter(q => q.topic === slot.topic);
        const picked = pickDynamicQuestions(chPool, 10, subjPool);
        startTimedExam({
          title: `🚀 Day ${dayNum} Mini-Test: ${slot.topic} (${picked.length} Qs)`,
          questions: picked,
          minutes: 8,
          negMark: 0.25,
          rmMeta: { day: dayNum, slotKey: `${dayNum}-${slotIdx}` },
          retryFn: launch
        });
      };
      switchTab('exam');
      launch();
    }

    document.getElementById('roadmap30List').addEventListener('click', e => {
      const launchBtn = e.target.closest('[data-rm-launch]');
      if (launchBtn) {
        const [dStr, sStr, mode] = launchBtn.dataset.rmLaunch.split(':');
        activeRmSession = { day: Number(dStr), slotIdx: Number(sStr), mode, limit: 15 };
        renderRoadmapWorkspace();
        window.scrollTo({ top: 120, behavior: 'smooth' });
        return;
      }
      const slotTestBtn = e.target.closest('[data-rm-slot-test]');
      if (slotTestBtn) {
        const [dStr, sStr] = slotTestBtn.dataset.rmSlotTest.split(':');
        launchRmSlotTest(Number(dStr), Number(sStr));
        return;
      }
      const dayTestBtn = e.target.closest('[data-rm-day-test]');
      if (dayTestBtn) {
        const dayNum = Number(dayTestBtn.dataset.rmDayTest);
        const dayObj = THIRTY_DAY_ROADMAP.find(d => d.day === dayNum);
        if (!dayObj) return;
        const launch = () => {
          const qs = [];
          const usedIds = new Set();
          const visibleSlots = dayObj.slots.filter(s => isSubjectAllowed(s.subj));
          visibleSlots.forEach(s => {
            const subjPool = getAllowedMcqs().filter(q => q.subject === s.subj && !usedIds.has(q.id));
            const chPool = subjPool.filter(q => q.topic === s.topic);
            const slotPicked = pickDynamicQuestions(chPool, 5, subjPool);
            slotPicked.forEach(q => { usedIds.add(q.id); qs.push(q); });
          });
          startTimedExam({
            title: `🚀 Day ${dayNum} Combined Test — ${visibleSlots.length} Subjects (${qs.length} Qs)`,
            questions: shuffleArr(qs),
            minutes: 15,
            negMark: 0.25,
            rmMeta: { day: dayNum, allSlots: true },
            retryFn: launch
          });
        };
        switchTab('exam');
        launch();
        return;
      }
      const compBtn = e.target.closest('[data-rm-complete]');
      if (compBtn) {
        const dayNum = Number(compBtn.dataset.rmComplete);
        state.roadmap30Done = state.roadmap30Done || {};
        state.roadmap30Done[dayNum] = true;
        saveState();
        renderRoadmap30();
        showToast(dayNum < 30 ? `🎉 Day ${dayNum} Completed! Day ${dayNum + 1} is now UNLOCKED 🔓` : '🏆 All 30 Days Completed!');
        return;
      }
      const uncompBtn = e.target.closest('[data-rm-uncomplete]');
      if (uncompBtn) {
        const dayNum = Number(uncompBtn.dataset.rmUncomplete);
        state.roadmap30Done = state.roadmap30Done || {};
        delete state.roadmap30Done[dayNum];
        saveState();
        renderRoadmap30();
      }
    });

    // Inline Guided Roadmap Workspace Events
    document.getElementById('rmWorkspaceView').addEventListener('click', e => {
      if (!activeRmSession) return;
      if (e.target.id === 'rmWsBackBtn') {
        activeRmSession = null;
        renderRoadmap30();
        return;
      }
      const slotTab = e.target.closest('[data-rm-ws-slot]');
      if (slotTab) {
        activeRmSession.slotIdx = Number(slotTab.dataset.rmWsSlot);
        activeRmSession.mode = 'study';
        activeRmSession.limit = 15;
        renderRoadmapWorkspace();
        return;
      }
      const modeBtn = e.target.closest('[data-rm-ws-mode]');
      if (modeBtn) {
        activeRmSession.mode = modeBtn.dataset.rmWsMode;
        renderRoadmapWorkspace();
        return;
      }
      const slotTestBtn = e.target.closest('[data-rm-slot-test]');
      if (slotTestBtn) {
        const [dStr, sStr] = slotTestBtn.dataset.rmSlotTest.split(':');
        launchRmSlotTest(Number(dStr), Number(sStr));
        return;
      }
      if (e.target.id === 'rmWsMarkStudyBtn') {
        const sk = `${activeRmSession.day}-${activeRmSession.slotIdx}`;
        state.roadmap30Study = state.roadmap30Study || {};
        state.roadmap30Study[sk] = true;
        checkAndAutoUnlockDay(activeRmSession.day);
        saveState();
        activeRmSession.mode = 'practice';
        renderRoadmapWorkspace();
        window.scrollTo({ top: 120, behavior: 'smooth' });
        showToast('✅ Study Marked Done! Now practice MCQs or take the Mini-Test.');
        return;
      }
      if (e.target.id === 'rmWsMarkTestBtn') {
        const sk = `${activeRmSession.day}-${activeRmSession.slotIdx}`;
        state.roadmap30Test = state.roadmap30Test || {};
        state.roadmap30Test[sk] = true;
        const unlockedNext = checkAndAutoUnlockDay(activeRmSession.day);
        saveState();
        if (activeRmSession.slotIdx < 4) {
          activeRmSession.slotIdx += 1;
          activeRmSession.mode = 'study';
          activeRmSession.limit = 15;
          renderRoadmapWorkspace();
          window.scrollTo({ top: 120, behavior: 'smooth' });
          if (!unlockedNext) showToast('✅ Slot Done! Moving to next subject slot →');
        } else {
          activeRmSession = null;
          renderRoadmap30();
          window.scrollTo({ top: 120, behavior: 'smooth' });
        }
        return;
      }
      if (e.target.id === 'rmWsLoadMoreBtn') {
        activeRmSession.limit += 15;
        renderRoadmapWorkspace();
        return;
      }
      const peekBtn = e.target.closest('[data-rm-ws-peek]');
      if (peekBtn) {
        const qId = peekBtn.dataset.rmWsPeek;
        activeRmSession.shownSols = activeRmSession.shownSols || {};
        activeRmSession.shownSols[qId] = !activeRmSession.shownSols[qId];
        renderRoadmapWorkspace();
        return;
      }
      const optBtn = e.target.closest('[data-rm-ws-mcq]');
      if (optBtn) {
        const qId = optBtn.dataset.rmWsMcq;
        const optIdx = Number(optBtn.dataset.optIdx);
        const q = MCQ_BANK.find(item => item.id === qId);
        state.mcqAnswers[qId] = optIdx;
        if (q && optIdx !== q.ans) recordWrongAnswer(qId, optIdx);
        saveState();
        renderRoadmapWorkspace();
        renderDashboard();
        renderWrongVault();
        renderCompletedArchive();
      }
    });

    document.getElementById('rmWorkspaceView').addEventListener('change', e => {
      if (e.target.id === 'rmStudyModeCheck') {
        rmStudyMode = e.target.checked;
        renderRoadmapWorkspace();
      }
    });

    document.getElementById('phaseFilterPills').addEventListener('click', e => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      activePhase = pill.dataset.phase;
      document.querySelectorAll('#phaseFilterPills .pill').forEach(p => p.classList.toggle('active', p === pill));
      renderPlan();
    });

    document.getElementById('planGrid').addEventListener('change', e => {
      const cb = e.target.closest('[data-day-check]');
      if (!cb) return;
      state.completedDays[Number(cb.dataset.dayCheck)] = cb.checked;
      saveState();
      renderDashboard();
      renderPlan();
      renderCompletedArchive();
    });

    ['searchInput', 'trackFilter', 'formatFilter', 'examFilter', 'statusFilter'].forEach(id => {
      document.getElementById(id).addEventListener(id === 'searchInput' ? 'input' : 'change', renderSyllabus);
    });
    document.getElementById('clearFiltersBtn').addEventListener('click', () => {
      document.getElementById('searchInput').value = '';
      document.getElementById('trackFilter').value = 'all';
      document.getElementById('formatFilter').value = 'all';
      document.getElementById('examFilter').value = 'all';
      document.getElementById('statusFilter').value = 'all';
      renderSyllabus();
    });
    document.getElementById('expandAllBtn').addEventListener('click', () => {
      state.collapsedSubjects = {};
      saveState();
      renderSyllabus();
    });
    document.getElementById('collapseAllBtn').addEventListener('click', () => {
      SYLLABUS.forEach(s => { state.collapsedSubjects[s.id] = true; });
      saveState();
      renderSyllabus();
    });

    document.getElementById('syllabusContainer').addEventListener('click', e => {
      const header = e.target.closest('[data-toggle-subject]');
      if (header) {
        const id = header.dataset.toggleSubject;
        state.collapsedSubjects[id] = !state.collapsedSubjects[id];
        saveState();
        header.parentElement.classList.toggle('collapsed', state.collapsedSubjects[id]);
        return;
      }
      const starBtn = e.target.closest('[data-star-topic]');
      if (starBtn) {
        const id = starBtn.dataset.starTopic;
        state.starredTopics[id] = !state.starredTopics[id];
        saveState();
        renderDashboard();
        renderSyllabus();
        return;
      }
      const noteBtn = e.target.closest('[data-note-topic]');
      if (noteBtn) openNoteModal(noteBtn.dataset.noteTopic);
    });

    document.getElementById('syllabusContainer').addEventListener('change', e => {
      const cb = e.target.closest('[data-topic-check]');
      if (!cb) return;
      state.completedTopics[cb.dataset.topicCheck] = cb.checked;
      saveState();
      renderDashboard();
      renderSyllabus();
      renderCompletedArchive();
    });

    // Timed Mock Exam Events
    document.querySelectorAll('[data-mega-random]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [cntStr, minStr] = btn.dataset.megaRandom.split(':');
        const count = Number(cntStr) || 50;
        const minutes = Number(minStr) || 35;
        const launch = () => {
          const allPool = getAllowedMcqs();
          const picked = pickDynamicQuestions(allPool, count);
          startTimedExam({
            title: `🎲 Mega All-Questions Random Exam (${picked.length} Qs)`,
            questions: picked,
            minutes,
            negMark: 0.25,
            retryFn: launch
          });
        };
        launch();
      });
    });
    document.querySelectorAll('[data-preset-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.presetExam;
        const launch = () => startTimedExam({ ...buildPresetQuestions(preset), retryFn: launch });
        launch();
      });
    });
    document.getElementById('examCustomSubj').addEventListener('change', populateCustomExamTopics);
    ['examCustomTopic', 'examCustomCount', 'examCustomTime'].forEach(id => {
      document.getElementById(id).addEventListener('change', updateCustomExamPoolInfo);
    });
    document.getElementById('startCustomExamBtn').addEventListener('click', () => {
      const subj = document.getElementById('examCustomSubj').value;
      const topic = document.getElementById('examCustomTopic').value;
      const count = Number(document.getElementById('examCustomCount').value);
      const minutes = Number(document.getElementById('examCustomTime').value);
      const negMark = Number(document.getElementById('examCustomNeg').value);
      const launch = () => {
        const allAllowed = getAllowedMcqs();
        const subjPool = subj === 'all' ? allAllowed : allAllowed.filter(q => q.subject === subj);
        const pool = topic === 'all' ? subjPool : subjPool.filter(q => q.topic === topic);
        const picked = pickDynamicQuestions(pool, count, subjPool);
        const label = topic !== 'all' ? `🎯 Chapter Exam: ${topic}` : (subj === 'all' ? '🎯 Custom Mixed Exam' : `🎯 Custom ${subj} Exam`);
        startTimedExam({ title: `${label} (${picked.length} Qs)`, questions: picked, minutes, negMark, retryFn: launch });
      };
      launch();
    });
    document.getElementById('clearExamHistoryBtn').addEventListener('click', () => {
      if (!confirm('Clear saved mock exam history?')) return;
      state.examHistory = [];
      saveState();
      renderExamHistory();
    });
    document.getElementById('quitExamBtn').addEventListener('click', () => {
      if (!confirm('Quit this exam without saving score?')) return;
      stopActiveExamTimer();
      activeExam = null;
      document.getElementById('examActiveView').hidden = true;
      document.getElementById('examLobbyView').hidden = false;
    });
    document.getElementById('submitExamBtn').addEventListener('click', () => submitTimedExam(false));
    document.getElementById('examQuestionStage').addEventListener('click', e => {
      if (!activeExam) return;
      const q = activeExam.questions[activeExam.currentIdx];
      const opt = e.target.closest('[data-exam-opt]');
      if (opt) {
        activeExam.answers[q.id] = Number(opt.dataset.examOpt);
        renderExamRunner();
        return;
      }
      if (e.target.id === 'flagExamQBtn') {
        activeExam.flagged[q.id] = !activeExam.flagged[q.id];
        renderExamRunner();
      } else if (e.target.id === 'examClearChoiceBtn') {
        delete activeExam.answers[q.id];
        renderExamRunner();
      } else if (e.target.id === 'examPrevBtn' && activeExam.currentIdx > 0) {
        activeExam.currentIdx -= 1;
        renderExamRunner();
      } else if (e.target.id === 'examNextBtn') {
        if (activeExam.currentIdx < activeExam.questions.length - 1) {
          activeExam.currentIdx += 1;
          renderExamRunner();
        } else {
          submitTimedExam(false);
        }
      }
    });
    document.getElementById('examPaletteGrid').addEventListener('click', e => {
      const btn = e.target.closest('[data-exam-jump]');
      if (!btn || !activeExam) return;
      activeExam.currentIdx = Number(btn.dataset.examJump);
      renderExamRunner();
    });
    // Exam Hall Keyboard Shortcuts (A-D / 1-4 select, ArrowLeft/Right navigate, F flag)
    document.addEventListener('keydown', e => {
      if (!activeExam) return;
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const examTab = document.getElementById('tab-exam');
      if (!examTab || !examTab.classList.contains('active')) return;
      const q = activeExam.questions[activeExam.currentIdx];
      if (!q) return;
      const k = e.key.toLowerCase();
      const optMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      if (optMap[k] !== undefined && optMap[k] < q.options.length) {
        e.preventDefault();
        activeExam.answers[q.id] = optMap[k];
        renderExamRunner();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (activeExam.currentIdx < activeExam.questions.length - 1) {
          activeExam.currentIdx += 1;
          renderExamRunner();
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (activeExam.currentIdx > 0) {
          activeExam.currentIdx -= 1;
          renderExamRunner();
        }
      } else if (k === 'f') {
        e.preventDefault();
        activeExam.flagged[q.id] = !activeExam.flagged[q.id];
        renderExamRunner();
      }
    });
    document.getElementById('examResultSummaryCard').addEventListener('click', e => {
      if (e.target.id === 'retakeRandomExamBtn' && lastExamResult && typeof lastExamResult.retryFn === 'function') {
        lastExamResult.retryFn();
        return;
      }
      if (e.target.id === 'backToExamLobbyBtn') {
        document.getElementById('examResultView').hidden = true;
        document.getElementById('examLobbyView').hidden = false;
      }
    });
    document.getElementById('examReviewFilterPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-rev-filter]');
      if (!pill) return;
      reviewFilter = pill.dataset.revFilter;
      document.querySelectorAll('#examReviewFilterPills .pill').forEach(p => p.classList.toggle('active', p === pill));
      renderExamReviewList();
    });

    // Viva & Practical Events
    document.getElementById('vivaSectionPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-viva-view]');
      if (!pill) return;
      vivaView = pill.dataset.vivaView;
      document.querySelectorAll('#vivaSectionPills .pill').forEach(p => p.classList.toggle('active', p === pill));
      renderVivaPractical();
    });
    const practicalGrid = document.getElementById('practicalGrid');
    if (practicalGrid) {
      practicalGrid.addEventListener('click', e => {
        const jumpBtn = e.target.closest('[data-jump-cse-vp]');
        if (!jumpBtn) return;
        vivaView = 'cse_qa';
        cseVpCat = jumpBtn.dataset.jumpCseVp || 'all';
        document.querySelectorAll('#vivaSectionPills .pill').forEach(p => p.classList.toggle('active', p.dataset.vivaView === 'cse_qa'));
        document.querySelectorAll('#cseVpCatPills .pill').forEach(p => p.classList.toggle('active', p.dataset.cseVpCat === cseVpCat));
        renderVivaPractical();
        document.getElementById('cseVivaPracticalBlock')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    const cseVpCatPills = document.getElementById('cseVpCatPills');
    if (cseVpCatPills) {
      cseVpCatPills.addEventListener('click', e => {
        const pill = e.target.closest('[data-cse-vp-cat]');
        if (!pill) return;
        cseVpCat = pill.dataset.cseVpCat;
        cseVpCatPills.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p === pill));
        renderCseVivaPractical();
      });
    }
    const cseVpSearchInput = document.getElementById('cseVpSearchInput');
    if (cseVpSearchInput) {
      cseVpSearchInput.addEventListener('input', e => {
        cseVpSearch = e.target.value || '';
        renderCseVivaPractical();
      });
    }
    const cseVpShowAllCheck = document.getElementById('cseVpShowAllCheck');
    if (cseVpShowAllCheck) {
      cseVpShowAllCheck.addEventListener('change', e => {
        cseVpShowAll = e.target.checked;
        renderCseVivaPractical();
      });
    }
    const cseVpList = document.getElementById('cseVivaPracticalList');
    if (cseVpList) {
      cseVpList.addEventListener('click', e => {
        const btn = e.target.closest('[data-toggle-cse-vp]');
        if (!btn) return;
        const id = btn.dataset.toggleCseVp;
        if (cseVpOpenIds.has(id)) cseVpOpenIds.delete(id);
        else cseVpOpenIds.add(id);
        renderCseVivaPractical();
      });
      cseVpList.addEventListener('change', e => {
        const cb = e.target.closest('[data-cse-vp-done]');
        if (!cb) return;
        state.completedViva[cb.dataset.cseVpDone] = cb.checked;
        saveState();
        renderDashboard();
        renderCseVivaPractical();
        renderCompletedArchive();
      });
    }
    document.getElementById('vivaCategoriesContainer').addEventListener('click', e => {
      const btn = e.target.closest('[data-toggle-viva]');
      if (!btn) return;
      const target = document.getElementById(btn.dataset.toggleViva);
      if (target) target.hidden = !target.hidden;
    });
    document.getElementById('vivaCategoriesContainer').addEventListener('change', e => {
      const cb = e.target.closest('[data-viva-done]');
      if (!cb) return;
      state.completedViva[cb.dataset.vivaDone] = cb.checked;
      saveState();
      renderDashboard();
      renderVivaPractical();
      renderCompletedArchive();
    });
    document.getElementById('vivaChecklistContainer').addEventListener('change', e => {
      const cb = e.target.closest('[data-viva-check]');
      if (!cb) return;
      state.vivaChecks[cb.dataset.vivaCheck] = cb.checked;
      saveState();
      renderVivaPractical();
    });

    // Notes Modal Events
    document.getElementById('closeNoteModal').addEventListener('click', closeNoteModal);
    document.getElementById('noteModal').addEventListener('click', e => {
      if (e.target.id === 'noteModal') closeNoteModal();
    });
    document.getElementById('saveNoteBtn').addEventListener('click', () => {
      if (!activeNoteTopicId) return;
      const val = document.getElementById('noteTextarea').value.trim();
      if (val) state.notes[activeNoteTopicId] = val;
      else delete state.notes[activeNoteTopicId];
      saveState();
      closeNoteModal();
      renderSyllabus();
    });
    document.getElementById('clearNoteBtn').addEventListener('click', () => {
      if (!activeNoteTopicId) return;
      delete state.notes[activeNoteTopicId];
      saveState();
      closeNoteModal();
      renderSyllabus();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!document.getElementById('noteModal').hidden) closeNoteModal();
        const cm = document.getElementById('cheatSheetModal');
        if (cm && !cm.hidden) cm.hidden = true;
        if (!document.getElementById('loginModal').hidden) closeLoginModal();
      }
    });

    // Export / Import / Reset
    document.getElementById('exportBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `ap-cse-study-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById('importInput').addEventListener('change', e => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          state = {
            ...cloneObj(DEFAULT_STATE),
            ...parsed,
            examDates: { ...DEFAULT_STATE.examDates, ...(parsed.examDates || {}) }
          };
          saveState();
          applyTheme();
          renderDashboard();
          renderSubjectModuleWorkspace();
          renderPastPapers();
          renderCompletedArchive();
          renderWrongVault();
          renderSyllabus();
          renderPlan();
          renderExamHistory();
          renderVivaPractical();
          alert('✅ Progress backup imported successfully!');
        } catch {
          alert('❌ Invalid backup JSON file.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });
    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      if (!confirm('Reset ALL progress for the active profile (flashcards, syllabus, days, past papers, MCQs, wrong vault, exam history, notes)?')) return;
      state = cloneObj(DEFAULT_STATE);
      vaultRetryPicks = {};
      saveState();
      applyTheme();
      renderDashboard();
      renderSubjectModuleWorkspace();
      renderPastPapers();
      renderCompletedArchive();
      renderWrongVault();
      renderSyllabus();
      renderPlan();
      renderExamHistory();
      renderVivaPractical();
    });
  }

  // ==================== INIT ====================
  function init() {
    normalizeTopics();
    applyTheme();
    applyLanguage();
    applyRoleAccessUI();
    renderStreakBadge();
    if (isAuthenticated()) startSessionWatcher();
    if (expiredOnLoad) {
      showToast('🔒 Previous session timed out after 20 min of inactivity. Please sign in again.');
    }
    updateTimerDisplay();
    renderExamProfilesAndAnalysis();
    renderDashboard();
    renderNonItTracksWorkspace();
    renderPdfSpecialHub();
    renderSubjectModuleWorkspace();
    renderPastPapers();
    renderCompletedArchive();
    renderWrongVault();
    renderPlanAndSyllabusView();
    renderRoadmap30();
    renderPlan();
    renderSyllabus();
    populateCustomExamTopics();
    renderExamHistory();
    renderVivaPractical();
    renderResources();
    renderResources();
    bindEvents();
    window.STUDY_AI_CONTEXT = () => {
      const nonIt = isNonItOnly();
      const trackGuides = [];
      if (typeof NONIT_TRACK_STUDY_GUIDES !== 'undefined') {
        Object.values(NONIT_TRACK_STUDY_GUIDES).forEach(tr => {
          tr.guides.forEach(g => trackGuides.push({ trackTitle: tr.shortTitle, ...g }));
        });
      }
      return {
        lang: state.lang === 'bn' ? 'bn' : 'en',
        nonIt,
        mcqs: getAllowedMcqs(),
        rules: getAllowedRules(),
        shortcuts: getAllowedShortcuts(),
        flashcards: getAllowedFlashcards(),
        written: getAllowedWritten(),
        papers: getActivePastPapersArchive(),
        easyLearn: nonIt ? [] : (typeof CSE_EASY_LEARN !== 'undefined' ? CSE_EASY_LEARN : []),
        trackGuides
      };
    };
    if (window.StudyAIAssistant) window.StudyAIAssistant.refreshUI();
  }

  init();
})();
