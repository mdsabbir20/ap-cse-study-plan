// ============================================================================
// SMART VERIFIED AI STUDY ASSISTANT (100% Genuine Grounded Answers + Optional Gemini)
// Searches 15,591+ Verified MCQs, Rules, Easy Learn, Track Guides, Shortcuts,
// Flashcards, Written Solutions & Past Papers (strictly respecting Non-IT / IT role)
// ============================================================================
(() => {
  const GEMINI_KEY_STORAGE = 'ap_study_gemini_key_v1';

  const STOP_WORDS = new Set([
    'what', 'is', 'are', 'the', 'a', 'an', 'of', 'in', 'on', 'to', 'for', 'and', 'or', 'how',
    'why', 'when', 'where', 'who', 'which', 'explain', 'tell', 'me', 'about', 'give', 'define',
    'ki', 'kivabe', 'kobe', 'kothay', 'ke', 'kon', 'er', 'ta', 'te', 'o', 'ba', 'ar', 'bolo',
    'কী', 'কি', 'কেন', 'কবে', 'কোথায়', 'কে', 'কোন', 'এর', 'এবং', 'ও', 'বা', 'হয়', 'বলে', 'কাকে', 'কোনটি', 'কত'
  ]);

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function tokenize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/[^\w\u0980-\u09FF/+%-]+/g, ' ')
      .split(/\s+/)
      .filter(w => w.length >= 2 && !STOP_WORDS.has(w));
  }

  function getContext() {
    const ctx = window.STUDY_AI_CONTEXT ? window.STUDY_AI_CONTEXT() : {};
    return {
      lang: ctx.lang === 'bn' ? 'bn' : 'en',
      nonIt: Boolean(ctx.nonIt),
      mcqs: ctx.mcqs || [],
      rules: ctx.rules || [],
      shortcuts: ctx.shortcuts || [],
      flashcards: ctx.flashcards || [],
      written: ctx.written || [],
      papers: ctx.papers || [],
      easyLearn: ctx.easyLearn || [],
      trackGuides: ctx.trackGuides || []
    };
  }

  // Safe deterministic math expression evaluator for genuine calculations
  function tryMathSolve(query) {
    const q = query.trim();
    const pctMatch = q.match(/^(\d+(?:\.\d+)?)\s*%\s*(?:of|এর)\s*(\d+(?:\.\d+)?)$/i);
    if (pctMatch) {
      const p = Number(pctMatch[1]);
      const n = Number(pctMatch[2]);
      const res = Number(((p / 100) * n).toFixed(4));
      return {
        source: '🧮 Exact Math Calculator',
        title: `${p}% of ${n}`,
        answer: `${res}`,
        detail: `(${p} / 100) × ${n} = ${res}`
      };
    }
    const expr = q.replace(/×/g, '*').replace(/÷/g, '/').replace(/\^/g, '**');
    if (/^[0-9+\-*/().\s%]+$/.test(expr) && /[+\-*/]/.test(expr)) {
      try {
        const val = Function(`"use strict"; return (${expr});`)();
        if (typeof val === 'number' && Number.isFinite(val)) {
          return {
            source: '🧮 Exact Math Calculator',
            title: q,
            answer: String(Number(val.toFixed(6))),
            detail: `${q} = ${Number(val.toFixed(6))}`
          };
        }
      } catch {}
    }
    return null;
  }

  function scoreText(hayLower, phraseLower, tokens) {
    let score = 0;
    if (phraseLower.length >= 3 && hayLower.includes(phraseLower)) score += 18;
    let matchedTokens = 0;
    for (const tk of tokens) {
      if (hayLower.includes(tk)) {
        matchedTokens++;
        score += tk.length >= 5 ? 6 : 4;
      }
    }
    if (tokens.length > 0 && matchedTokens === tokens.length) score += 10;
    return score;
  }

  function searchVerifiedKnowledge(query) {
    const ctx = getContext();
    const phraseLower = query.trim().toLowerCase();
    const tokens = tokenize(query);
    if (!tokens.length && phraseLower.length < 2) return [];

    const results = [];

    // 1. CSE Easy Learn (IT users only)
    if (!ctx.nonIt && ctx.easyLearn.length) {
      ctx.easyLearn.forEach(item => {
        const hay = `${item.chapter} ${item.title} ${item.plain} ${item.analogy} ${item.shortcut} ${item.steps}`.toLowerCase();
        const sc = scoreText(hay, phraseLower, tokens);
        if (sc >= 8) {
          results.push({
            score: sc + 6,
            source: `💡 CSE Easy Learn • ${item.chapter}`,
            title: item.title,
            answer: `${item.plain}\n\n${item.analogy}\n\n🎯 Shortcut: ${item.shortcut}`,
            detail: item.steps
          });
        }
      });
    }

    // 2. Non-IT Track Study Guides (NSI, Primary, Headmaster, Bangladesh Bank, BCS)
    ctx.trackGuides.forEach(g => {
      const hay = `${g.trackTitle} ${g.title} ${g.badge} ${g.content}`.toLowerCase();
      const sc = scoreText(hay, phraseLower, tokens);
      if (sc >= 8) {
        results.push({
          score: sc + 6,
          source: `📖 ${g.trackTitle} • ${g.badge}`,
          title: g.title,
          answer: g.content,
          detail: ''
        });
      }
    });

    // 3. Rule-by-Rule Master Guides
    ctx.rules.forEach(r => {
      const hay = `${r.subject} ${r.chapter} ${r.title} ${r.rule} ${r.example || ''} ${r.trick || ''}`.toLowerCase();
      const sc = scoreText(hay, phraseLower, tokens);
      if (sc >= 8) {
        results.push({
          score: sc + 5,
          source: `📖 Verified Rule • ${r.subject} (${r.chapter})`,
          title: r.title,
          answer: r.rule + (r.trick ? `\n\n💡 Trick: ${r.trick}` : ''),
          detail: r.example || ''
        });
      }
    });

    // 4. Solved Past Papers
    ctx.papers.forEach(p => {
      p.questions.forEach(item => {
        const hay = `${p.org} ${p.category} ${item.type} ${item.q} ${item.a}`.toLowerCase();
        const sc = scoreText(hay, phraseLower, tokens);
        if (sc >= 9) {
          results.push({
            score: sc + 4,
            source: `📜 Past Paper • ${p.org} (${p.year})`,
            title: item.q,
            answer: item.a,
            detail: ''
          });
        }
      });
    });

    // 5. Flashcards & Shortcuts
    ctx.flashcards.forEach(c => {
      const hay = `${c.subject} ${c.topic} ${c.front} ${c.back}`.toLowerCase();
      const sc = scoreText(hay, phraseLower, tokens);
      if (sc >= 9) {
        results.push({
          score: sc + 3,
          source: `⚡ Fast Memory • ${c.subject} (${c.topic})`,
          title: c.front,
          answer: c.back,
          detail: ''
        });
      }
    });

    ctx.shortcuts.forEach(s => {
      const hay = `${s.subject} ${s.badge || ''} ${s.title} ${s.content}`.toLowerCase();
      const sc = scoreText(hay, phraseLower, tokens);
      if (sc >= 9) {
        results.push({
          score: sc + 3,
          source: `🧠 Shortcut • ${s.subject}`,
          title: s.title,
          answer: s.content,
          detail: ''
        });
      }
    });

    // 6. Verified MCQ Bank (15,591+ MCQs with verified answers & explanations)
    const letters = ['A', 'B', 'C', 'D'];
    for (let i = 0; i < ctx.mcqs.length; i++) {
      const q = ctx.mcqs[i];
      const hay = `${q.subject} ${q.topic} ${q.q} ${q.options.join(' ')} ${q.exp || ''}`.toLowerCase();
      const sc = scoreText(hay, phraseLower, tokens);
      if (sc >= 10) {
        const cleanQ = ctx.nonIt
          ? q.q.replace(/^\[[^\]]*(petrobangla|kuet|buet|bapex|gtcl|titas|pgcb|bpdb|desco|ap\b)[^\]]*\]\s*/i, '')
          : q.q;
        results.push({
          score: sc,
          source: `✅ Verified MCQ • ${q.subject} (${q.topic})`,
          title: cleanQ,
          answer: `Correct Answer: (${letters[q.ans]}) ${q.options[q.ans]}`,
          detail: q.exp || ''
        });
      }
    }

    // Deduplicate by title & sort best first
    results.sort((a, b) => b.score - a.score);
    const seen = new Set();
    const top = [];
    for (const r of results) {
      const key = r.title.slice(0, 60).toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      top.push(r);
      if (top.length >= 3) break;
    }
    return top;
  }

  async function callOptionalGemini(question, groundedHits, lang, nonIt) {
    let apiKey = '';
    try { apiKey = localStorage.getItem(GEMINI_KEY_STORAGE) || ''; } catch {}
    if (!apiKey) return null;

    const contextSnippet = groundedHits.map((h, i) => `[Source ${i + 1}: ${h.source}]\nQ: ${h.title}\nA: ${h.answer}\n${h.detail}`).join('\n\n');
    const systemNote = `You are a 100% factual Bangladesh Job Preparation Tutor (${nonIt ? 'Non-IT: Bangla, English, Math, GK, NSI, Primary, Headmaster, Bangladesh Bank, BCS' : 'Assistant Programmer CSE + Non-Dept'}). Answer strictly accurately and concisely in ${lang === 'bn' ? 'Bangla' : 'clear English/Bangla'}. Never guess or fabricate facts. If verified study bank context is provided below, prioritize it.\n\nVerified Context:\n${contextSnippet || 'None'}`;

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: `${systemNote}\n\nStudent Question: ${question}` }] }],
        generationConfig: { temperature: 0.15, maxOutputTokens: 600 }
      })
    });
    if (!res.ok) throw new Error(`API ${res.status}`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text || null;
  }

  function renderChips() {
    const chipsEl = document.getElementById('aiQuickChips');
    if (!chipsEl) return;
    const { nonIt, lang } = getContext();
    const chips = nonIt
      ? (lang === 'bn'
          ? ['NSI কবে প্রতিষ্ঠিত হয়?', 'SMC সদস্য কতজন?', 'RTGS ও SWIFT কী?', 'মুমূর্ষু বানান', 'তিলে তৈল হয় কোন কারক?', '২৫% of 400']
          : ['NSI established date?', 'SMC total members?', 'What is RTGS and SWIFT?', 'Synonym of Ubiquitous', '25% of 400', 'Simple interest double formula'])
      : (lang === 'bn'
          ? ['C Pointer কী?', 'SQL 2nd highest salary', 'IPv4 /26 Subnetting', 'Deadlock ৪ শর্ত', '1NF 2NF 3NF BCNF', 'TCP vs UDP']
          : ['Explain C Pointers', 'SQL 2nd highest salary', 'IPv4 /26 Subnetting', 'Deadlock 4 conditions', 'Normalization 1NF 2NF 3NF', 'TCP vs UDP']);
    chipsEl.innerHTML = chips.map(c => `<button type="button" class="ai-chip" data-ai-chip="${esc(c)}">${esc(c)}</button>`).join('');
  }

  function appendMsg(role, htmlContent) {
    const box = document.getElementById('aiMessages');
    if (!box) return;
    const div = document.createElement('div');
    div.className = `ai-msg ${role}`;
    div.innerHTML = htmlContent;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
  }

  async function handleAsk(rawQuery) {
    const q = rawQuery.trim();
    if (!q) return;
    const { lang, nonIt } = getContext();
    appendMsg('user', esc(q));

    const mathHit = tryMathSolve(q);
    const hits = searchVerifiedKnowledge(q);

    // Check if user configured optional Gemini Live API key
    let hasKey = false;
    try { hasKey = Boolean(localStorage.getItem(GEMINI_KEY_STORAGE)); } catch {}

    if (mathHit) {
      appendMsg('bot', `
        <div class="ai-badge">${esc(mathHit.source)}</div>
        <strong>${esc(mathHit.title)} = ${esc(mathHit.answer)}</strong>
        <p class="muted small" style="margin:4px 0 0;">${esc(mathHit.detail)}</p>
      `);
      return;
    }

    if (hasKey) {
      const loadingId = `ai-load-${Date.now()}`;
      appendMsg('bot', `<span id="${loadingId}" class="muted small">${lang === 'bn' ? '🤖 যাচাইকৃত উত্তর তৈরি হচ্ছে...' : '🤖 Generating verified answer...'}</span>`);
      try {
        const aiText = await callOptionalGemini(q, hits, lang, nonIt);
        const loadEl = document.getElementById(loadingId);
        if (loadEl && aiText) {
          loadEl.parentElement.innerHTML = `
            <div class="ai-badge">✨ Gemini Live AI (Grounded)</div>
            <div class="ai-pre">${esc(aiText)}</div>
          `;
          return;
        }
      } catch {
        const loadEl = document.getElementById(loadingId);
        if (loadEl) loadEl.parentElement.remove();
      }
    }

    if (hits.length) {
      const html = hits.map(h => `
        <div class="ai-hit">
          <div class="ai-badge">${esc(h.source)}</div>
          <div class="ai-hit-title">${esc(h.title)}</div>
          <div class="ai-pre">${esc(h.answer)}</div>
          ${h.detail ? `<div class="ai-detail">💡 ${esc(h.detail)}</div>` : ''}
        </div>
      `).join('');
      appendMsg('bot', html);
    } else {
      appendMsg('bot', lang === 'bn'
        ? `<strong>🔍 সরাসরি মিল পাওয়া যায়নি</strong><p class="small muted" style="margin:4px 0 0;">ভুল তথ্য না দেওয়ার জন্য অনুমান করে উত্তর দেওয়া হয়নি। অনুগ্রহ করে মূল শব্দ দিয়ে আবার চেষ্টা করুন (যেমন: <em>সন্ধি, কারক, NSI, SMC, RTGS, Profit, Constitution</em>) অথবা উপরের <strong>⚙️ API</strong> বাটনে নিজের ফ্রি Gemini API Key যুক্ত করুন।</p>`
        : `<strong>🔍 No Exact Verified Match Found</strong><p class="small muted" style="margin:4px 0 0;">To guarantee 100% genuine answers, I never guess. Try a core keyword (e.g., <em>NSI, SMC, RTGS, Subnetting, SQL, Profit, Constitution, কারক</em>) or add your optional free Gemini API key via the <strong>⚙️ API</strong> button above.</p>`);
    }
  }

  function updateAILanguageUI() {
    const { lang } = getContext();
    const isBn = lang === 'bn';
    const fab = document.getElementById('aiFabBtn');
    if (fab) fab.textContent = isBn ? '🤖 AI টিউটর' : '🤖 AI Tutor';
    const title = document.getElementById('aiPanelTitle');
    if (title) title.textContent = isBn ? '🤖 AI স্টাডি অ্যাসিস্ট্যান্ট (১০০% যাচাইকৃত)' : '🤖 AI Study Assistant (100% Verified)';
    const inp = document.getElementById('aiInput');
    if (inp) inp.placeholder = isBn ? 'যেকোনো প্রশ্ন লিখুন (বাংলা / English / Math / GK)...' : 'Ask any study question (Bangla, English, Math, GK)...';
    const sendBtn = document.getElementById('aiSendBtn');
    if (sendBtn) sendBtn.textContent = isBn ? 'জিজ্ঞাসা করুন' : 'Ask';
    renderChips();
  }

  function initAssistant() {
    const fab = document.getElementById('aiFabBtn');
    const panel = document.getElementById('aiDrawer');
    const closeBtn = document.getElementById('aiCloseBtn');
    const form = document.getElementById('aiForm');
    const inp = document.getElementById('aiInput');
    const keyBtn = document.getElementById('aiKeyBtn');
    const keyBox = document.getElementById('aiKeyBox');
    const saveKeyBtn = document.getElementById('aiSaveKeyBtn');
    const clearKeyBtn = document.getElementById('aiClearKeyBtn');
    const keyInput = document.getElementById('aiKeyInput');
    const chipsEl = document.getElementById('aiQuickChips');

    if (!fab || !panel) return;

    fab.addEventListener('click', () => {
      panel.hidden = !panel.hidden;
      if (!panel.hidden) {
        updateAILanguageUI();
        inp.focus();
      }
    });
    if (closeBtn) closeBtn.addEventListener('click', () => { panel.hidden = true; });
    if (keyBtn && keyBox) {
      keyBtn.addEventListener('click', () => {
        keyBox.hidden = !keyBox.hidden;
        if (!keyBox.hidden && keyInput) {
          try { keyInput.value = localStorage.getItem(GEMINI_KEY_STORAGE) || ''; } catch {}
        }
      });
    }
    if (saveKeyBtn && keyInput) {
      saveKeyBtn.addEventListener('click', () => {
        const val = keyInput.value.trim();
        try {
          if (val) localStorage.setItem(GEMINI_KEY_STORAGE, val);
          else localStorage.removeItem(GEMINI_KEY_STORAGE);
        } catch {}
        keyBox.hidden = true;
        appendMsg('bot', val ? '✅ Live Gemini API key saved locally in your browser!' : 'ℹ️ Switched back to Built-in Verified Knowledge Mode.');
      });
    }
    if (clearKeyBtn && keyInput) {
      clearKeyBtn.addEventListener('click', () => {
        keyInput.value = '';
        try { localStorage.removeItem(GEMINI_KEY_STORAGE); } catch {}
        keyBox.hidden = true;
        appendMsg('bot', 'ℹ️ API key cleared. Using Built-in 100% Verified Study Bank.');
      });
    }
    if (chipsEl) {
      chipsEl.addEventListener('click', e => {
        const chip = e.target.closest('[data-ai-chip]');
        if (!chip) return;
        handleAsk(chip.dataset.aiChip);
      });
    }
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const q = inp.value;
        inp.value = '';
        handleAsk(q);
      });
    }

    updateAILanguageUI();
  }

  window.StudyAIAssistant = {
    refreshUI: updateAILanguageUI
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAssistant);
  } else {
    initAssistant();
  }
})();

