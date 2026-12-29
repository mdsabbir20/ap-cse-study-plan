// Assistant Programmer (Petrobangla & KUET) Master Study Hub — App Logic
(() => {
  const STORAGE_KEY = 'ap_cse_study_plan_v1';

  const DEFAULT_STATE = {
    completedTopics: {},
    starredTopics: {},
    notes: {},
    completedDays: {},
    examDates: { petrobangla: '', kuet: '' },
    theme: 'light',
    collapsedSubjects: {},
    mcqAnswers: {},
    masteredWritten: {},
    vivaChecks: {}
  };

  let state = loadState();
  let activePhase = 'all';
  let activeNoteTopicId = null;

  // Q&A Bank state
  let qaMode = 'mcq'; // 'mcq' | 'written'
  let qaSubject = 'all';
  let studyMode = false;
  let openWritten = {};

  // Shortcuts & Viva filter state
  let shortcutSubject = 'all';
  let vivaView = 'all';

  // Timer state
  let timerMinutes = 25;
  let timerSecondsLeft = timerMinutes * 60;
  let timerInterval = null;

  // ==================== STORAGE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        examDates: { ...DEFAULT_STATE.examDates, ...(parsed.examDates || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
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
    return SYLLABUS.flatMap(subj =>
      subj.topics.map(t => ({ ...t, track: subj.track, subjectId: subj.id, subjectTitle: subj.title }))
    );
  }

  // ==================== THEME ====================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const btn = document.getElementById('themeToggleBtn');
    btn.textContent = state.theme === 'dark' ? '☀️ Light' : '🌙 Dark';
  }

  // ==================== TABS ====================
  function switchTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === `tab-${tabName}`);
    });
  }

  // ==================== DASHBOARD & ANALYSIS ====================
  function renderDashboard() {
    const allTopics = getAllTopics();
    const totalTopics = allTopics.length;
    const doneTopics = allTopics.filter(t => state.completedTopics[t.id]).length;
    const doneDays = SIXTY_DAY_PLAN.filter(d => state.completedDays[d.day]).length;

    const pct = totalTopics ? Math.round((doneTopics / totalTopics) * 100) : 0;

    document.getElementById('overallPercent').textContent = `${pct}%`;
    document.getElementById('overallBar').style.width = `${pct}%`;
    document.getElementById('overallSummary').textContent =
      `${doneTopics} of ${totalTopics} syllabus topics completed • ${doneDays} of 60 study days checked`;

    document.getElementById('syllabusBadge').textContent = `${doneTopics}/${totalTopics}`;
    document.getElementById('planBadge').textContent = `${doneDays}/60`;

    // MCQ Score metrics
    const mcqCorrect = MCQ_BANK.filter(q => state.mcqAnswers[q.id] === q.ans).length;
    const mcqAttempted = MCQ_BANK.filter(q => state.mcqAnswers[q.id] !== undefined).length;
    const writtenMastered = WRITTEN_QA_BANK.filter(w => state.masteredWritten[w.id]).length;
    document.getElementById('qaBadge').textContent = `${mcqCorrect + writtenMastered}/${MCQ_BANK.length + WRITTEN_QA_BANK.length}`;

    // Track stats
    const dept = allTopics.filter(t => t.track === 'departmental');
    const deptDone = dept.filter(t => state.completedTopics[t.id]).length;
    const nonDept = allTopics.filter(t => t.track === 'non-departmental');
    const nonDeptDone = nonDept.filter(t => state.completedTopics[t.id]).length;
    const starredCount = allTopics.filter(t => state.starredTopics[t.id]).length;

    document.getElementById('deptStat').textContent = `${deptDone} / ${dept.length}`;
    document.getElementById('deptBar').style.width = `${dept.length ? (deptDone / dept.length) * 100 : 0}%`;

    document.getElementById('nonDeptStat').textContent = `${nonDeptDone} / ${nonDept.length}`;
    document.getElementById('nonDeptBar').style.width = `${nonDept.length ? (nonDeptDone / nonDept.length) * 100 : 0}%`;

    document.getElementById('mcqDashStat').textContent = `${mcqCorrect} / ${MCQ_BANK.length}`;
    document.getElementById('mcqDashBar').style.width = `${MCQ_BANK.length ? (mcqCorrect / MCQ_BANK.length) * 100 : 0}%`;
    document.getElementById('mcqScorePill').textContent = `Score: ${mcqCorrect} / ${mcqAttempted} attempted`;

    document.getElementById('revisionStat').textContent = `${starredCount} topic${starredCount === 1 ? '' : 's'}`;

    // Subject progress grid
    const subjGrid = document.getElementById('subjectProgressGrid');
    subjGrid.innerHTML = SYLLABUS.map(subj => {
      const done = subj.topics.filter(t => state.completedTopics[t.id]).length;
      const total = subj.topics.length;
      const subPct = total ? Math.round((done / total) * 100) : 0;
      const barClass = subj.track === 'departmental' ? 'blue' : 'green';
      return `
        <div class="subj-prog-card" data-jump-subject="${subj.id}">
          <div class="subj-prog-top">
            <span>${subj.icon} ${escapeHtml(subj.title)}</span>
            <span class="muted small">${done}/${total}</span>
          </div>
          <div class="progress-bar sm">
            <div class="progress-fill ${barClass}" style="width: ${subPct}%"></div>
          </div>
        </div>
      `;
    }).join('');

    renderCountdowns();
  }

  function renderExamProfiles() {
    const grid = document.getElementById('examProfilesGrid');
    grid.innerHTML = EXAM_PROFILES.map(ex => `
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
  }

  function renderExamAnalysis() {
    const grid = document.getElementById('analysisGrid');
    grid.innerHTML = EXAM_ANALYSIS.overviewStats.map(item => `
      <div class="card">
        <span class="eyebrow">${escapeHtml(item.cutOff)}</span>
        <h4>${escapeHtml(item.exam)}</h4>
        <p class="exam-meta">${escapeHtml(item.pattern)}</p>
        <div class="table-wrap">
          <table class="analysis-table">
            <thead>
              <tr>
                <th>Section</th>
                <th>Marks</th>
                <th>ROI</th>
              </tr>
            </thead>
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

    const tbody = document.querySelector('#guaranteedTable tbody');
    tbody.innerHTML = EXAM_ANALYSIS.guaranteedTopics.map(row => `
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
  }

  function renderCountdowns() {
    const petroInput = document.getElementById('petroDateInput');
    const kuetInput = document.getElementById('kuetDateInput');
    petroInput.value = state.examDates.petrobangla || '';
    kuetInput.value = state.examDates.kuet || '';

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

  // ==================== FULL SYLLABUS ====================
  function renderSyllabus() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();
    const track = document.getElementById('trackFilter').value;
    const format = document.getElementById('formatFilter').value;
    const exam = document.getElementById('examFilter').value;
    const status = document.getElementById('statusFilter').value;

    const container = document.getElementById('syllabusContainer');
    let matchedCount = 0;
    const totalCount = getAllTopics().length;

    const html = SYLLABUS.map(subj => {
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

    document.getElementById('filterResultCount').textContent =
      `Showing ${matchedCount} of ${totalCount} topics`;

    container.innerHTML = html || `
      <div class="card empty-state">
        <p>No topics match your current filter. Try clearing the search or resetting filters.</p>
      </div>
    `;
  }

  function renderTopicItem(t) {
    const isDone = !!state.completedTopics[t.id];
    const isStarred = !!state.starredTopics[t.id];
    const note = (state.notes[t.id] || '').trim();

    const formatBadgeClass = t.format === 'Written'
      ? 'badge-written'
      : t.format === 'MCQ'
        ? 'badge-mcq'
        : 'badge-both';
    const formatLabel = t.format === 'Both' ? 'MCQ + Written' : t.format;

    return `
      <div class="topic-item ${isDone ? 'done' : ''}">
        <input type="checkbox" class="topic-checkbox" data-topic-check="${t.id}" ${isDone ? 'checked' : ''} aria-label="Mark ${escapeHtml(t.title)} complete" />
        <div class="topic-body">
          <div class="topic-head">
            <div class="topic-title">${escapeHtml(t.title)}</div>
            <div class="topic-actions">
              <button class="btn-icon star-btn ${isStarred ? 'starred' : ''}" data-star-topic="${t.id}" title="Mark for Revision">
                ${isStarred ? '★' : '☆'}
              </button>
              <button class="btn-icon note-btn ${note ? 'has-note' : ''}" data-note-topic="${t.id}" title="Add / Edit Study Note">
                📝 ${note ? 'Note' : ''}
              </button>
            </div>
          </div>
          <p class="topic-subtopics">${escapeHtml(t.subtopics)}</p>
          <div class="badges">
            <span class="badge ${formatBadgeClass}">${formatLabel}</span>
            <span class="badge badge-day">🎯 ${escapeHtml(t.exam === 'Both' ? 'Petrobangla & KUET' : t.exam)}</span>
            ${t.priority === 'High' ? '<span class="badge badge-high">🔥 High Yield</span>' : ''}
            <span class="badge badge-mcq">📅 ${escapeHtml(t.days)}</span>
          </div>
          <div class="topic-tip">💡 ${escapeHtml(t.tip)}</div>
          ${note ? `<div class="topic-note-preview">📝 <strong>Your Note:</strong> ${escapeHtml(note)}</div>` : ''}
        </div>
      </div>
    `;
  }

  // ==================== 60-DAY PLAN ====================
  function renderPlan() {
    const grid = document.getElementById('planGrid');
    const nextDayObj = SIXTY_DAY_PLAN.find(d => !state.completedDays[d.day]);
    const nextDayNum = nextDayObj ? nextDayObj.day : null;

    const days = activePhase === 'all'
      ? SIXTY_DAY_PLAN
      : SIXTY_DAY_PLAN.filter(d => String(d.phase) === activePhase);

    const phaseNames = {
      1: 'Phase 1: Foundation',
      2: 'Phase 2: Systems & Core',
      3: 'Phase 3: Written & Past Papers',
      4: 'Phase 4: Mocks & Viva'
    };

    grid.innerHTML = days.map(d => {
      const isDone = !!state.completedDays[d.day];
      const isNext = d.day === nextDayNum;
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
            <div class="day-slot">
              <span class="slot-tag slot-cse">CSE (2.5h)</span>
              <span>${escapeHtml(d.cse)}</span>
            </div>
            <div class="day-slot">
              <span class="slot-tag slot-non">Non-Dept (1.5h)</span>
              <span>${escapeHtml(d.nonDept)}</span>
            </div>
            <div class="day-slot">
              <span class="slot-tag slot-prac">Practice (1h)</span>
              <span>${escapeHtml(d.practice)}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  // ==================== Q&A BANK (MCQ + WRITTEN) ====================
  function renderQABank() {
    document.getElementById('mcqTotalLabel').textContent = MCQ_BANK.length;
    document.getElementById('writtenTotalLabel').textContent = WRITTEN_QA_BANK.length;
    document.getElementById('mcqActionBar').style.display = qaMode === 'mcq' ? 'flex' : 'none';

    const container = document.getElementById('qaContainer');

    if (qaMode === 'mcq') {
      const list = qaSubject === 'all' ? MCQ_BANK : MCQ_BANK.filter(q => q.subject === qaSubject);
      const letters = ['A', 'B', 'C', 'D'];
      container.innerHTML = list.map((q, idx) => {
        const picked = state.mcqAnswers[q.id];
        const revealed = picked !== undefined || studyMode;
        return `
          <article class="mcq-card">
            <div class="mcq-head">
              <div class="badges">
                <span class="badge badge-dept">${escapeHtml(q.subject)}</span>
                <span class="badge badge-mcq">${escapeHtml(q.topic)}</span>
                <span class="badge badge-day">🎯 ${escapeHtml(q.exam === 'Both' ? 'Petrobangla & KUET' : q.exam)}</span>
              </div>
              <span class="muted small">Q#${idx + 1}</span>
            </div>
            <div class="mcq-q">${escapeHtml(q.q)}</div>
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
            ${revealed ? `<div class="mcq-exp">✅ <strong>Answer (${letters[q.ans]}):</strong> ${escapeHtml(q.exp)}</div>` : ''}
          </article>
        `;
      }).join('');
    } else {
      const list = qaSubject === 'all' ? WRITTEN_QA_BANK : WRITTEN_QA_BANK.filter(w => w.subject === qaSubject);
      if (!list.length) {
        container.innerHTML = '<div class="card empty-state"><p>No written model answers for this subject filter (GK is primarily MCQ + Viva — check the Viva tab for Petrobangla &amp; KUET descriptive GK!).</p></div>';
        return;
      }
      container.innerHTML = list.map((w, idx) => {
        const isOpen = openWritten[w.id] !== false; // default expanded for easy studying
        const isMastered = !!state.masteredWritten[w.id];
        return `
          <article class="written-card ${isMastered ? 'mastered' : ''}">
            <div class="mcq-head">
              <div class="badges">
                <span class="badge badge-written">${escapeHtml(w.badge)}</span>
                <span class="badge badge-dept">${escapeHtml(w.subject)}</span>
                <span class="badge badge-day">🎯 ${escapeHtml(w.exam === 'Both' ? 'Petrobangla & KUET' : w.exam)}</span>
              </div>
              <div class="topic-actions">
                <label class="toggle-inline">
                  <input type="checkbox" data-written-master="${w.id}" ${isMastered ? 'checked' : ''} />
                  Mastered
                </label>
                <button class="btn btn-sm btn-ghost" data-toggle-written="${w.id}">
                  ${isOpen ? 'Hide Solution' : 'Show Solution'}
                </button>
              </div>
            </div>
            <div class="written-q">Q${idx + 1}. ${escapeHtml(w.q)}</div>
            ${isOpen ? `<div class="written-ans-box"><pre>${escapeHtml(w.ans)}</pre></div>` : ''}
          </article>
        `;
      }).join('');
    }
  }

  // ==================== SHORTCUTS & MEMORY ====================
  function renderShortcuts() {
    const grid = document.getElementById('shortcutsGrid');
    const items = shortcutSubject === 'all'
      ? SHORTCUTS_DATA
      : SHORTCUTS_DATA.filter(s => s.subject === shortcutSubject);

    grid.innerHTML = items.map(s => `
      <article class="shortcut-card">
        <div class="badges">
          <span class="badge badge-dept">${escapeHtml(s.subject)}</span>
          <span class="badge badge-mcq">${escapeHtml(s.badge)}</span>
        </div>
        <h3>${escapeHtml(s.title)}</h3>
        <div class="mnemonic-box">🧠 ${escapeHtml(s.mnemonic)}</div>
        <ul class="shortcut-points">
          ${s.points.map(p => `<li>${escapeHtml(p)}</li>`).join('')}
        </ul>
        <div class="quick-rule">⚡ <strong>Quick Rule:</strong> ${escapeHtml(s.quickRule)}</div>
      </article>
    `).join('');
  }

  // ==================== VIVA & PRACTICAL ====================
  function renderVivaPractical() {
    document.getElementById('practicalBlock').style.display = vivaView === 'viva' ? 'none' : 'block';
    document.getElementById('vivaBlock').style.display = vivaView === 'practical' ? 'none' : 'block';

    // Practical cards
    document.getElementById('practicalGrid').innerHTML = VIVA_PRACTICAL_DATA.practicalSections.map(sec => `
      <div class="card">
        <span class="eyebrow">${escapeHtml(sec.freq)}</span>
        <h4>${escapeHtml(sec.title)}</h4>
        <ul class="practical-tasks">
          ${sec.tasks.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
        </ul>
        <div class="topic-tip">💡 ${escapeHtml(sec.tip)}</div>
      </div>
    `).join('');

    // Viva Q&A categories
    document.getElementById('vivaCategoriesContainer').innerHTML = VIVA_PRACTICAL_DATA.vivaCategories.map(cat => `
      <article class="subject-card">
        <div class="subject-header" style="cursor: default;">
          <div class="subject-title-wrap">
            <div>
              <h3>${escapeHtml(cat.title)}</h3>
              <p class="muted small">${cat.questions.length} high-probability board questions — click any question to toggle model answer</p>
            </div>
          </div>
        </div>
        <div class="viva-qa-list">
          ${cat.questions.map((item, i) => `
            <div class="viva-item">
              <button class="viva-q-btn" data-toggle-viva="viva-${cat.id}-${i}">
                <span>Q${i + 1}. ${escapeHtml(item.q)}</span>
                <span class="chevron">▼</span>
              </button>
              <div class="viva-a" id="viva-${cat.id}-${i}">
                <strong>Model Answer:</strong> ${escapeHtml(item.a)}
              </div>
            </div>
          `).join('')}
        </div>
      </article>
    `).join('');

    // Viva checklist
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

  // ==================== RESOURCES ====================
  function renderResources() {
    document.getElementById('booksList').innerHTML = RESOURCES.books.map(b => `
      <div class="resource-item">
        <span class="eyebrow">${escapeHtml(b.category)}</span>
        <strong>${escapeHtml(b.name)}</strong>
        <p class="muted small">${escapeHtml(b.desc)}</p>
      </div>
    `).join('');

    document.getElementById('websitesList').innerHTML = RESOURCES.websites.map(w => `
      <div class="resource-item">
        <strong>${escapeHtml(w.name)}</strong>
        <p class="muted small">${escapeHtml(w.use)}</p>
      </div>
    `).join('');

    document.getElementById('tipsList').innerHTML = RESOURCES.tips.map(tip => `
      <div class="tip-box">
        <strong>${escapeHtml(tip.title)}</strong>
        <p class="muted small">${escapeHtml(tip.text)}</p>
      </div>
    `).join('');
  }

  // ==================== NOTES MODAL ====================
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

  // ==================== POMODORO TIMER ====================
  function updateTimerDisplay() {
    const m = String(Math.floor(timerSecondsLeft / 60)).padStart(2, '0');
    const s = String(timerSecondsLeft % 60).padStart(2, '0');
    document.getElementById('timerDisplay').textContent = `${m}:${s}`;
  }

  function toggleTimer() {
    const btn = document.getElementById('timerToggleBtn');
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      btn.textContent = '▶';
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
        alert(`🎉 Study session complete (${timerMinutes} min)! Take a 5–10 min break.`);
        timerSecondsLeft = timerMinutes * 60;
      }
      updateTimerDisplay();
    }, 1000);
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
    timerMinutes = timerMinutes === 25 ? 50 : 25;
    document.getElementById('timerModeBtn').textContent = `${timerMinutes}m`;
    resetTimer();
  }

  // ==================== EVENTS ====================
  function bindEvents() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Theme toggle
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    });

    // Timer
    document.getElementById('timerToggleBtn').addEventListener('click', toggleTimer);
    document.getElementById('timerModeBtn').addEventListener('click', switchTimerMode);
    document.getElementById('timerResetBtn').addEventListener('click', resetTimer);

    // Jump to next study day
    document.getElementById('jumpTodayBtn').addEventListener('click', () => {
      activePhase = 'all';
      document.querySelectorAll('#phaseFilterPills .pill').forEach(p => {
        p.classList.toggle('active', p.dataset.phase === 'all');
      });
      renderPlan();
      switchTab('plan');
      const next = SIXTY_DAY_PLAN.find(d => !state.completedDays[d.day]);
      if (next) {
        const el = document.getElementById(`day-card-${next.day}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });

    // View starred topics shortcut
    document.getElementById('viewRevisionBtn').addEventListener('click', () => {
      document.getElementById('searchInput').value = '';
      document.getElementById('trackFilter').value = 'all';
      document.getElementById('formatFilter').value = 'all';
      document.getElementById('examFilter').value = 'all';
      document.getElementById('statusFilter').value = 'revision';
      renderSyllabus();
      switchTab('syllabus');
    });

    // Exam date inputs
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

    // Subject progress click -> jump to subject in syllabus
    document.getElementById('subjectProgressGrid').addEventListener('click', e => {
      const card = e.target.closest('[data-jump-subject]');
      if (!card) return;
      const subjId = card.dataset.jumpSubject;
      state.collapsedSubjects[subjId] = false;
      saveState();
      document.getElementById('searchInput').value = '';
      document.getElementById('trackFilter').value = 'all';
      document.getElementById('formatFilter').value = 'all';
      document.getElementById('examFilter').value = 'all';
      document.getElementById('statusFilter').value = 'all';
      renderSyllabus();
      switchTab('syllabus');
      const target = document.getElementById(`subj-${subjId}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Syllabus filters
    ['searchInput', 'trackFilter', 'formatFilter', 'examFilter', 'statusFilter'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener(id === 'searchInput' ? 'input' : 'change', renderSyllabus);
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

    // Syllabus delegated clicks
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
      if (noteBtn) {
        openNoteModal(noteBtn.dataset.noteTopic);
      }
    });

    document.getElementById('syllabusContainer').addEventListener('change', e => {
      const cb = e.target.closest('[data-topic-check]');
      if (!cb) return;
      const id = cb.dataset.topicCheck;
      state.completedTopics[id] = cb.checked;
      saveState();
      renderDashboard();
      renderSyllabus();
    });

    // 60-Day Plan phase filter
    document.getElementById('phaseFilterPills').addEventListener('click', e => {
      const pill = e.target.closest('.pill');
      if (!pill) return;
      activePhase = pill.dataset.phase;
      document.querySelectorAll('#phaseFilterPills .pill').forEach(p => {
        p.classList.toggle('active', p === pill);
      });
      renderPlan();
    });

    // 60-Day Plan checkboxes
    document.getElementById('planGrid').addEventListener('change', e => {
      const cb = e.target.closest('[data-day-check]');
      if (!cb) return;
      const day = Number(cb.dataset.dayCheck);
      state.completedDays[day] = cb.checked;
      saveState();
      renderDashboard();
      renderPlan();
    });

    // Q&A Bank controls
    document.getElementById('qaModeSwitch').addEventListener('click', e => {
      const pill = e.target.closest('[data-qa-mode]');
      if (!pill) return;
      qaMode = pill.dataset.qaMode;
      document.querySelectorAll('#qaModeSwitch .pill').forEach(p => {
        p.classList.toggle('active', p === pill);
      });
      renderQABank();
    });

    document.getElementById('qaSubjectPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-qa-subj]');
      if (!pill) return;
      qaSubject = pill.dataset.qaSubj;
      document.querySelectorAll('#qaSubjectPills .pill').forEach(p => {
        p.classList.toggle('active', p === pill);
      });
      renderQABank();
    });

    document.getElementById('studyModeToggle').addEventListener('change', e => {
      studyMode = e.target.checked;
      renderQABank();
    });

    document.getElementById('resetMcqBtn').addEventListener('click', () => {
      if (!confirm('Reset all your MCQ quiz answers and start fresh?')) return;
      state.mcqAnswers = {};
      saveState();
      renderDashboard();
      renderQABank();
    });

    document.getElementById('qaContainer').addEventListener('click', e => {
      const optBtn = e.target.closest('[data-mcq-id]');
      if (optBtn) {
        const qId = optBtn.dataset.mcqId;
        const idx = Number(optBtn.dataset.optIdx);
        state.mcqAnswers[qId] = idx;
        saveState();
        renderDashboard();
        renderQABank();
        return;
      }

      const toggleWr = e.target.closest('[data-toggle-written]');
      if (toggleWr) {
        const id = toggleWr.dataset.toggleWritten;
        openWritten[id] = openWritten[id] === false ? true : false;
        renderQABank();
      }
    });

    document.getElementById('qaContainer').addEventListener('change', e => {
      const cb = e.target.closest('[data-written-master]');
      if (!cb) return;
      state.masteredWritten[cb.dataset.writtenMaster] = cb.checked;
      saveState();
      renderDashboard();
      renderQABank();
    });

    // Shortcuts filter
    document.getElementById('shortcutSubjectPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-sc-subj]');
      if (!pill) return;
      shortcutSubject = pill.dataset.scSubj;
      document.querySelectorAll('#shortcutSubjectPills .pill').forEach(p => {
        p.classList.toggle('active', p === pill);
      });
      renderShortcuts();
    });

    // Viva & Practical filter & interactions
    document.getElementById('vivaSectionPills').addEventListener('click', e => {
      const pill = e.target.closest('[data-viva-view]');
      if (!pill) return;
      vivaView = pill.dataset.vivaView;
      document.querySelectorAll('#vivaSectionPills .pill').forEach(p => {
        p.classList.toggle('active', p === pill);
      });
      renderVivaPractical();
    });

    document.getElementById('vivaCategoriesContainer').addEventListener('click', e => {
      const btn = e.target.closest('[data-toggle-viva]');
      if (!btn) return;
      const target = document.getElementById(btn.dataset.toggleViva);
      if (target) {
        target.hidden = !target.hidden;
      }
    });

    document.getElementById('vivaChecklistContainer').addEventListener('change', e => {
      const cb = e.target.closest('[data-viva-check]');
      if (!cb) return;
      state.vivaChecks[cb.dataset.vivaCheck] = cb.checked;
      saveState();
      renderVivaPractical();
    });

    // Notes modal controls
    document.getElementById('closeNoteModal').addEventListener('click', closeNoteModal);
    document.getElementById('noteModal').addEventListener('click', e => {
      if (e.target.id === 'noteModal') closeNoteModal();
    });
    document.getElementById('saveNoteBtn').addEventListener('click', () => {
      if (!activeNoteTopicId) return;
      const val = document.getElementById('noteTextarea').value.trim();
      if (val) {
        state.notes[activeNoteTopicId] = val;
      } else {
        delete state.notes[activeNoteTopicId];
      }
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

    // Escape closes modal
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && !document.getElementById('noteModal').hidden) {
        closeNoteModal();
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
            ...structuredClone(DEFAULT_STATE),
            ...parsed,
            examDates: { ...DEFAULT_STATE.examDates, ...(parsed.examDates || {}) }
          };
          saveState();
          applyTheme();
          renderDashboard();
          renderSyllabus();
          renderPlan();
          renderQABank();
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
      if (!confirm('Are you sure you want to reset ALL completed topics, days, MCQ answers, and notes?')) return;
      state = structuredClone(DEFAULT_STATE);
      saveState();
      applyTheme();
      renderDashboard();
      renderSyllabus();
      renderPlan();
      renderQABank();
      renderVivaPractical();
    });
  }

  // ==================== INIT ====================
  function init() {
    applyTheme();
    updateTimerDisplay();
    renderExamProfiles();
    renderExamAnalysis();
    renderDashboard();
    renderSyllabus();
    renderPlan();
    renderQABank();
    renderShortcuts();
    renderVivaPractical();
    renderResources();
    bindEvents();
  }

  init();
})();
