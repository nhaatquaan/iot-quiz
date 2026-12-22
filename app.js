(() => {
  const STORAGE_KEY = "iot_quiz_progress_v1";
  const LETTERS = ["A", "B", "C", "D"];

  // Persistent State
  const defaultPersisted = {
    theme: "light",
    shuffleQuestions: false,
    shuffleOptions: true,
    autoNext: false,
    pdfStrictKey: false,
    history: {}, // { [questionId]: "correct" | "wrong" }
    wrongSet: [], // array of question IDs currently in wrong review bucket
    starred: []   // array of starred question IDs
  };

  let persisted = loadPersisted();

  // Practice Session State
  let practiceState = {
    filter: "ALL",
    deck: [],       // [{ qObj, optionMap: [origIdx0, origIdx1, origIdx2, origIdx3] }]
    currentIndex: 0,
    answers: {}     // { [deckIdx]: chosenDisplayIdx }
  };

  // Exam Session State
  let examState = {
    active: false,
    submitted: false,
    deck: [],
    currentIndex: 0,
    answers: {},    // { [deckIdx]: chosenDisplayIdx }
    flagged: {},    // { [deckIdx]: true }
    remainingSec: 0,
    timerId: null,
    showOnlyWrong: false
  };

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultPersisted };
      return { ...defaultPersisted, ...JSON.parse(raw) };
    } catch {
      return { ...defaultPersisted };
    }
  }

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // ignore storage quota errors
    }
  }

  function getCorrectAnswerIndex(qObj) {
    if (persisted.pdfStrictKey && typeof qObj.pdfAnswer === "number") {
      return qObj.pdfAnswer;
    }
    return qObj.answer;
  }

  function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==================== THEME & NAVIGATION ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", persisted.theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = persisted.theme === "dark" ? "☀️" : "🌙";
  }

  function switchView(viewName) {
    document.querySelectorAll(".view").forEach((el) => {
      el.classList.toggle("active", el.id === `view-${viewName}`);
    });
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });

    if (viewName === "home") renderHome();
    if (viewName === "practice") {
      if (practiceState.deck.length === 0) startPractice("ALL");
      else renderPracticeQuestion();
    }
    if (viewName === "bank") renderBank();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== HOME / DASHBOARD ====================
  function populateSelectFilters() {
    const pracSelect = document.getElementById("practiceFilterSelect");
    const bankCloSelect = document.getElementById("bankCloSelect");

    const optionsHtml = [
      `<option value="ALL">Tất cả bộ đề (${QUESTIONS.length} câu)</option>`,
      `<option value="WRONG">🔥 Các câu làm sai cần ôn lại</option>`,
      `<option value="STARRED">⭐ Các câu đã gắn sao</option>`
    ];

    CLO_GROUPS.forEach((grp) => {
      const grpCount = QUESTIONS.filter((q) => q.group === grp.id).length;
      optionsHtml.push(`<option value="${grp.id}">${grp.title} (${grpCount} câu)</option>`);
      grp.sub.forEach((subClo) => {
        const subCount = QUESTIONS.filter((q) => q.clo === subClo).length;
        optionsHtml.push(`<option value="${subClo}">   ↳ Chuẩn ${subClo} (${subCount} câu)</option>`);
      });
    });

    pracSelect.innerHTML = optionsHtml.join("");

    const bankCloHtml = [`<option value="ALL">Tất cả CLO (${QUESTIONS.length} câu)</option>`];
    CLO_GROUPS.forEach((grp) => {
      const grpCount = QUESTIONS.filter((q) => q.group === grp.id).length;
      bankCloHtml.push(`<option value="${grp.id}">${grp.id} — ${grp.title.split(": ")[1]} (${grpCount})</option>`);
      grp.sub.forEach((subClo) => {
        const subCount = QUESTIONS.filter((q) => q.clo === subClo).length;
        bankCloHtml.push(`<option value="${subClo}">   ↳ ${subClo} (${subCount} câu)</option>`);
      });
    });
    bankCloSelect.innerHTML = bankCloHtml.join("");
  }

  function renderHome() {
    const historyEntries = Object.entries(persisted.history);
    const doneCount = historyEntries.length;
    const correctCount = historyEntries.filter(([, status]) => status === "correct").length;
    const accuracy = doneCount > 0 ? Math.round((correctCount / doneCount) * 100) : 0;

    document.getElementById("statDone").textContent = `${doneCount}/${QUESTIONS.length}`;
    document.getElementById("statAccuracy").textContent = `${accuracy}%`;
    document.getElementById("statWrong").textContent = persisted.wrongSet.length;
    document.getElementById("statStarred").textContent = persisted.starred.length;

    const btnWrong = document.getElementById("btnPracticeWrong");
    if (persisted.wrongSet.length > 0) {
      btnWrong.style.display = "inline-flex";
      document.getElementById("wrongCountBtn").textContent = persisted.wrongSet.length;
    } else {
      btnWrong.style.display = "none";
    }

    // Sync checkboxes
    document.getElementById("chkShuffleQuestions").checked = persisted.shuffleQuestions;
    document.getElementById("chkShuffleOptions").checked = persisted.shuffleOptions;
    document.getElementById("chkAutoNext").checked = persisted.autoNext;
    document.getElementById("chkPdfStrictKey").checked = persisted.pdfStrictKey;

    // Render CLO Grid
    const cloGrid = document.getElementById("cloGrid");
    cloGrid.innerHTML = CLO_GROUPS.map((grp) => {
      const grpQuestions = QUESTIONS.filter((q) => q.group === grp.id);
      const grpDone = grpQuestions.filter((q) => persisted.history[q.id]).length;
      const grpPct = Math.round((grpDone / grpQuestions.length) * 100);

      const subChips = grp.sub.map((sub) => {
        const cnt = QUESTIONS.filter((q) => q.clo === sub).length;
        return `<button class="chip-btn" data-start-filter="${sub}">${sub} (${cnt})</button>`;
      }).join("");

      return `
        <div class="clo-card">
          <div>
            <div class="clo-card-top">
              <span class="clo-tag">${grp.id}</span>
              <span class="clo-count">Đã học ${grpDone}/${grpQuestions.length} câu (${grpPct}%)</span>
            </div>
            <h3>${escapeHtml(grp.title)}</h3>
          </div>
          <div class="progress-track" style="margin: 2px 0;">
            <div class="progress-fill" style="width: ${grpPct}%"></div>
          </div>
          <div class="sub-clo-chips">${subChips}</div>
          <button class="btn btn-outline btn-sm" data-start-filter="${grp.id}">Ôn toàn bộ ${grp.id} (${grpQuestions.length} câu) →</button>
        </div>
      `;
    }).join("");
  }

  // ==================== PRACTICE MODE ====================
  function filterQuestionsByCode(filterCode) {
    if (filterCode === "ALL") return [...QUESTIONS];
    if (filterCode === "WRONG") return QUESTIONS.filter((q) => persisted.wrongSet.includes(q.id));
    if (filterCode === "STARRED") return QUESTIONS.filter((q) => persisted.starred.includes(q.id));
    if (filterCode.length === 4) return QUESTIONS.filter((q) => q.group === filterCode); // CLO1..CLO5
    return QUESTIONS.filter((q) => q.clo === filterCode); // CLO1.1..CLO5.4
  }

  function startPractice(filterCode) {
    let list = filterQuestionsByCode(filterCode);
    if (list.length === 0) {
      if (filterCode === "WRONG") {
        alert("Bạn chưa có câu làm sai nào trong danh sách cần ôn lại!");
      } else if (filterCode === "STARRED") {
        alert("Bạn chưa gắn dấu sao ⭐ câu hỏi nào!");
      }
      return;
    }

    if (persisted.shuffleQuestions) {
      list = shuffleArray(list);
    }

    practiceState.filter = filterCode;
    practiceState.deck = list.map((qObj) => ({
      qObj,
      optionMap: persisted.shuffleOptions ? shuffleArray([0, 1, 2, 3]) : [0, 1, 2, 3]
    }));
    practiceState.currentIndex = 0;
    practiceState.answers = {};

    const sel = document.getElementById("practiceFilterSelect");
    if ([...sel.options].some((o) => o.value === filterCode)) {
      sel.value = filterCode;
    }

    switchView("practice");
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const total = practiceState.deck.length;
    if (total === 0) return;

    const idx = practiceState.currentIndex;
    const item = practiceState.deck[idx];
    const qObj = item.qObj;
    const chosenDispIdx = practiceState.answers[idx];
    const isAnswered = typeof chosenDispIdx === "number";
    const correctOrigIdx = getCorrectAnswerIndex(qObj);

    document.getElementById("pracCurrentIdx").textContent = idx + 1;
    document.getElementById("pracTotalCount").textContent = total;
    const answeredInDeck = Object.keys(practiceState.answers).length;
    document.getElementById("pracProgressBar").style.width = `${Math.round((answeredInDeck / total) * 100)}%`;

    document.getElementById("pracCloBadge").textContent = qObj.clo;
    document.getElementById("pracIdBadge").textContent = `Câu #${qObj.id}`;
    document.getElementById("pracQuestionText").textContent = qObj.q;

    // Star button
    const isStarred = persisted.starred.includes(qObj.id);
    const starBtn = document.getElementById("pracStarBtn");
    starBtn.classList.toggle("active", isStarred);
    starBtn.textContent = isStarred ? "★ Đã lưu câu khó" : "☆ Lưu câu khó";

    // Options
    const optsContainer = document.getElementById("pracOptionsList");
    optsContainer.innerHTML = item.optionMap.map((origOptIdx, dispIdx) => {
      let cls = "option-btn";
      if (isAnswered) {
        if (origOptIdx === correctOrigIdx) cls += " correct";
        else if (dispIdx === chosenDispIdx) cls += " wrong";
      }
      return `
        <button class="${cls}" data-disp-idx="${dispIdx}" ${isAnswered ? "disabled" : ""}>
          <span class="opt-letter">${LETTERS[dispIdx]}</span>
          <span>${escapeHtml(qObj.options[origOptIdx])}</span>
        </button>
      `;
    }).join("");

    // Feedback
    const fb = document.getElementById("pracFeedback");
    if (isAnswered) {
      const chosenOrig = item.optionMap[chosenDispIdx];
      const correctDispIdx = item.optionMap.indexOf(correctOrigIdx);
      const isOk = chosenOrig === correctOrigIdx;
      fb.style.display = "block";
      fb.className = `feedback-box ${isOk ? "ok" : "err"}`;
      fb.innerHTML = isOk
        ? `✅ <strong>Chính xác!</strong> Bạn đã chọn đúng đáp án <strong>${LETTERS[correctDispIdx]}</strong>.`
        : `❌ <strong>Chưa đúng!</strong> Đáp án chính xác là <strong>${LETTERS[correctDispIdx]}. ${escapeHtml(qObj.options[correctOrigIdx])}</strong>.`;

      if (qObj.note) {
        fb.innerHTML += `<div class="note-callout">${escapeHtml(qObj.note)}</div>`;
      }
    } else {
      fb.style.display = "none";
    }

    document.getElementById("pracPrevBtn").disabled = idx === 0;
    document.getElementById("pracNextBtn").disabled = idx === total - 1;

    renderPracticePalette();
  }

  function handlePracticeAnswer(dispIdx) {
    const idx = practiceState.currentIndex;
    if (typeof practiceState.answers[idx] === "number") return;

    practiceState.answers[idx] = dispIdx;
    const item = practiceState.deck[idx];
    const qObj = item.qObj;
    const chosenOrig = item.optionMap[dispIdx];
    const correctOrig = getCorrectAnswerIndex(qObj);
    const isOk = chosenOrig === correctOrig;

    persisted.history[qObj.id] = isOk ? "correct" : "wrong";
    if (!isOk) {
      if (!persisted.wrongSet.includes(qObj.id)) persisted.wrongSet.push(qObj.id);
    } else {
      // Remove from wrongSet once answered correctly in practice
      persisted.wrongSet = persisted.wrongSet.filter((id) => id !== qObj.id);
    }
    savePersisted();
    renderPracticeQuestion();

    if (isOk && persisted.autoNext && idx < practiceState.deck.length - 1) {
      setTimeout(() => {
        if (practiceState.currentIndex === idx) {
          practiceState.currentIndex++;
          renderPracticeQuestion();
        }
      }, 650);
    }
  }

  function renderPracticePalette() {
    const pal = document.getElementById("pracPalette");
    pal.innerHTML = practiceState.deck.map((item, i) => {
      let cls = "pal-btn";
      if (i === practiceState.currentIndex) cls += " current";
      const ans = practiceState.answers[i];
      if (typeof ans === "number") {
        const isOk = item.optionMap[ans] === getCorrectAnswerIndex(item.qObj);
        cls += isOk ? " ok" : " err";
      }
      return `<button class="${cls}" data-pal-idx="${i}">${i + 1}</button>`;
    }).join("");
  }

  function toggleStar(qId) {
    if (persisted.starred.includes(qId)) {
      persisted.starred = persisted.starred.filter((id) => id !== qId);
    } else {
      persisted.starred.push(qId);
    }
    savePersisted();
  }

  // ==================== MOCK EXAM MODE ====================
  function buildBalancedExamQuestions(scope, count) {
    if (scope !== "ALL") {
      const pool = shuffleArray(QUESTIONS.filter((q) => q.group === scope));
      return pool.slice(0, Math.min(count, pool.length));
    }
    if (count >= QUESTIONS.length) {
      return shuffleArray(QUESTIONS);
    }
    // Proportional stratified sampling across CLO1..CLO5
    const perGroup = Math.floor(count / CLO_GROUPS.length);
    let selected = [];
    let leftovers = [];

    CLO_GROUPS.forEach((grp) => {
      const shuffled = shuffleArray(QUESTIONS.filter((q) => q.group === grp.id));
      selected.push(...shuffled.slice(0, perGroup));
      leftovers.push(...shuffled.slice(perGroup));
    });

    const remainingNeeded = count - selected.length;
    if (remainingNeeded > 0) {
      selected.push(...shuffleArray(leftovers).slice(0, remainingNeeded));
    }
    return shuffleArray(selected);
  }

  function startMockExam(quickPreset = false) {
    const scope = quickPreset ? "ALL" : document.getElementById("examScope").value;
    const count = quickPreset ? 40 : parseInt(document.getElementById("examCount").value, 10);
    const minutes = quickPreset ? 45 : parseInt(document.getElementById("examTime").value, 10);

    const chosenQuestions = buildBalancedExamQuestions(scope, count);
    if (examState.timerId) clearInterval(examState.timerId);

    examState = {
      active: true,
      submitted: false,
      deck: chosenQuestions.map((qObj) => ({
        qObj,
        optionMap: shuffleArray([0, 1, 2, 3])
      })),
      currentIndex: 0,
      answers: {},
      flagged: {},
      remainingSec: minutes * 60,
      timerId: null,
      showOnlyWrong: false
    };

    document.getElementById("examSetupBox").style.display = "none";
    document.getElementById("examResultBox").style.display = "none";
    document.getElementById("examRunnerBox").style.display = "block";

    switchView("exam");
    updateExamTimerDisplay();

    if (minutes > 0) {
      examState.timerId = setInterval(() => {
        examState.remainingSec--;
        updateExamTimerDisplay();
        if (examState.remainingSec <= 0) {
          clearInterval(examState.timerId);
          submitMockExam(true);
        }
      }, 1000);
    } else {
      document.getElementById("examTimerDisplay").textContent = "Không giới hạn";
    }

    renderExamQuestion();
  }

  function updateExamTimerDisplay() {
    if (examState.remainingSec <= 0 && !examState.timerId) return;
    const mins = Math.floor(Math.max(0, examState.remainingSec) / 60);
    const secs = Math.max(0, examState.remainingSec) % 60;
    document.getElementById("examTimerDisplay").textContent =
      `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function renderExamQuestion() {
    const total = examState.deck.length;
    const idx = examState.currentIndex;
    const item = examState.deck[idx];
    const chosen = examState.answers[idx];

    document.getElementById("examAnsweredCount").textContent = Object.keys(examState.answers).length;
    document.getElementById("examTotalCount").textContent = total;
    document.getElementById("examCloBadge").textContent = item.qObj.clo;
    document.getElementById("examIdxBadge").textContent = `Câu ${idx + 1} / ${total}`;
    document.getElementById("examQuestionText").textContent = item.qObj.q;

    const flagBtn = document.getElementById("examFlagBtn");
    const isFlagged = !!examState.flagged[idx];
    flagBtn.classList.toggle("active", isFlagged);
    flagBtn.textContent = isFlagged ? "🚩 Đã đánh dấu xem lại" : "🚩 Đánh dấu xem lại";

    document.getElementById("examOptionsList").innerHTML = item.optionMap.map((origIdx, dispIdx) => `
      <button class="option-btn ${chosen === dispIdx ? "selected" : ""}" data-exam-disp="${dispIdx}">
        <span class="opt-letter">${LETTERS[dispIdx]}</span>
        <span>${escapeHtml(item.qObj.options[origIdx])}</span>
      </button>
    `).join("");

    document.getElementById("examPrevBtn").disabled = idx === 0;
    document.getElementById("examNextBtn").disabled = idx === total - 1;

    document.getElementById("examPalette").innerHTML = examState.deck.map((_, i) => {
      let cls = "pal-btn";
      if (i === idx) cls += " current";
      if (examState.flagged[i]) cls += " flagged";
      else if (typeof examState.answers[i] === "number") cls += " answered";
      return `<button class="${cls}" data-exam-pal="${i}">${i + 1}</button>`;
    }).join("");
  }

  function submitMockExam(autoByTimeout = false) {
    if (!examState.active || examState.submitted) return;
    const total = examState.deck.length;
    const answered = Object.keys(examState.answers).length;

    if (!autoByTimeout && answered < total) {
      const ok = confirm(`Bạn còn ${total - answered} câu chưa chọn đáp án. Bạn có chắc muốn nộp bài ngay không?`);
      if (!ok) return;
    }

    if (examState.timerId) clearInterval(examState.timerId);
    examState.active = false;
    examState.submitted = true;

    let correct = 0;
    const cloStats = {};

    examState.deck.forEach((item, idx) => {
      const qObj = item.qObj;
      const chosenDisp = examState.answers[idx];
      const correctOrig = getCorrectAnswerIndex(qObj);
      const isOk = typeof chosenDisp === "number" && item.optionMap[chosenDisp] === correctOrig;

      if (!cloStats[qObj.group]) cloStats[qObj.group] = { ok: 0, total: 0 };
      cloStats[qObj.group].total++;

      if (isOk) {
        correct++;
        cloStats[qObj.group].ok++;
        persisted.history[qObj.id] = "correct";
      } else {
        persisted.history[qObj.id] = "wrong";
        if (!persisted.wrongSet.includes(qObj.id)) persisted.wrongSet.push(qObj.id);
      }
    });

    savePersisted();

    const score10 = ((correct / total) * 10).toFixed(2);
    document.getElementById("examRunnerBox").style.display = "none";
    document.getElementById("examResultBox").style.display = "block";
    document.getElementById("examScore10").textContent = score10;

    const pct = Math.round((correct / total) * 100);
    let rank = "Cần cố gắng ôn thêm!";
    if (pct >= 85) rank = "Xuất sắc! Bạn đã sẵn sàng đi thi 🎉";
    else if (pct >= 70) rank = "Khá tốt! Ôn lại các câu sai là tự tin đạt điểm A 👍";
    else if (pct >= 50) rank = "Đạt yêu cầu — hãy xem kỹ các câu sai bên dưới 💡";

    document.getElementById("examResultHeadline").textContent =
      `${autoByTimeout ? "⏰ Hết giờ! " : ""}Đúng ${correct}/${total} câu (${pct}%) — ${rank}`;
    document.getElementById("examResultMeta").textContent =
      `Các câu làm sai hoặc bỏ trống trong bài thi này đã được tự động lưu vào mục "Câu cần ôn lại".`;

    document.getElementById("examCloBreakdown").innerHTML = Object.entries(cloStats).map(([grp, st]) => `
      <span class="badge badge-id">${grp}: <strong>${st.ok}/${st.total}</strong> đúng</span>
    `).join("");

    renderExamReviewList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderExamReviewList() {
    const container = document.getElementById("examReviewList");
    const itemsHtml = [];

    examState.deck.forEach((item, idx) => {
      const qObj = item.qObj;
      const chosenDisp = examState.answers[idx];
      const correctOrig = getCorrectAnswerIndex(qObj);
      const isOk = typeof chosenDisp === "number" && item.optionMap[chosenDisp] === correctOrig;

      if (examState.showOnlyWrong && isOk) return;

      const optsHtml = item.optionMap.map((origIdx, dispIdx) => {
        let cls = "bank-opt";
        let tag = "";
        if (origIdx === correctOrig) {
          cls += " is-ans";
          tag = " ✅ (Đáp án đúng)";
        } else if (dispIdx === chosenDisp) {
          cls += " is-user-wrong";
          tag = " ❌ (Bạn chọn)";
        }
        return `<div class="${cls}"><strong>${LETTERS[dispIdx]}.</strong> ${escapeHtml(qObj.options[origIdx])}${tag}</div>`;
      }).join("");

      itemsHtml.push(`
        <div class="bank-item">
          <div class="q-meta" style="margin-bottom:4px;">
            <div class="q-badges">
              <span class="badge badge-clo">${qObj.clo}</span>
              <span class="badge badge-id">Câu ${idx + 1} (#${qObj.id})</span>
              <span class="badge" style="background:${isOk ? "var(--success-soft)" : "var(--danger-soft)"};color:${isOk ? "var(--success)" : "var(--danger)"};">
                ${isOk ? "✓ Đúng" : (typeof chosenDisp === "number" ? "✗ Sai" : "⚪ Bỏ trống")}
              </span>
            </div>
          </div>
          <div class="bank-item-title">${escapeHtml(qObj.q)}</div>
          <div class="bank-opts">${optsHtml}</div>
          ${qObj.note ? `<div class="note-callout">${escapeHtml(qObj.note)}</div>` : ""}
        </div>
      `);
    });

    container.innerHTML = itemsHtml.length > 0
      ? itemsHtml.join("")
      : `<div class="panel"><p>🎉 Tuyệt vời! Bạn không làm sai câu nào!</p></div>`;
  }

  // ==================== QUESTION BANK (240 CAU) ====================
  function renderBank() {
    const keyword = document.getElementById("bankSearchInput").value.trim().toLowerCase();
    const cloFilter = document.getElementById("bankCloSelect").value;
    const statusFilter = document.getElementById("bankStatusSelect").value;
    const showAnswers = document.getElementById("chkShowBankAnswers").checked;

    const filtered = QUESTIONS.filter((q) => {
      if (cloFilter !== "ALL") {
        if (cloFilter.length === 4 && q.group !== cloFilter) return false;
        if (cloFilter.length > 4 && q.clo !== cloFilter) return false;
      }
      if (statusFilter === "STARRED" && !persisted.starred.includes(q.id)) return false;
      if (statusFilter === "WRONG" && !persisted.wrongSet.includes(q.id)) return false;
      if (statusFilter === "UNANSWERED" && persisted.history[q.id]) return false;

      if (keyword) {
        const inQ = q.q.toLowerCase().includes(keyword);
        const inOpts = q.options.some((o) => o.toLowerCase().includes(keyword));
        const inId = `#${q.id}` === keyword || String(q.id) === keyword;
        if (!inQ && !inOpts && !inId) return false;
      }
      return true;
    });

    document.getElementById("bankCountInfo").textContent =
      `Hiển thị ${filtered.length} / ${QUESTIONS.length} câu hỏi`;

    const container = document.getElementById("bankListContainer");
    if (filtered.length === 0) {
      container.innerHTML = `<div class="panel"><p class="muted">Không tìm thấy câu hỏi nào khớp với bộ lọc hiện tại.</p></div>`;
      return;
    }

    container.innerHTML = filtered.map((q) => {
      const correctOrig = getCorrectAnswerIndex(q);
      const isStarred = persisted.starred.includes(q.id);
      const optsHtml = q.options.map((opt, idx) => {
        const isAns = showAnswers && idx === correctOrig;
        return `<div class="bank-opt ${isAns ? "is-ans" : ""}"><strong>${LETTERS[idx]}.</strong> ${escapeHtml(opt)}${isAns ? " ✓" : ""}</div>`;
      }).join("");

      return `
        <div class="bank-item">
          <div class="q-meta" style="margin-bottom:4px;">
            <div class="q-badges">
              <span class="badge badge-clo">${q.clo}</span>
              <span class="badge badge-id">Câu #${q.id}</span>
            </div>
            <button class="star-btn ${isStarred ? "active" : ""}" data-bank-star="${q.id}">
              ${isStarred ? "★ Đã gắn sao" : "☆ Gắn sao"}
            </button>
          </div>
          <div class="bank-item-title">${escapeHtml(q.q)}</div>
          <div class="bank-opts">${optsHtml}</div>
          ${showAnswers && q.note ? `<div class="note-callout">${escapeHtml(q.note)}</div>` : ""}
        </div>
      `;
    }).join("");
  }

  // ==================== EVENT LISTENERS ====================
  function bindEvents() {
    // Top tabs & Brand
    document.getElementById("brandHome").addEventListener("click", () => switchView("home"));
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    // Theme
    document.getElementById("themeToggle").addEventListener("click", () => {
      persisted.theme = persisted.theme === "dark" ? "light" : "dark";
      savePersisted();
      applyTheme();
    });

    // Home buttons & settings
    document.getElementById("btnQuickPractice").addEventListener("click", () => startPractice("ALL"));
    document.getElementById("btnQuickExam").addEventListener("click", () => startMockExam(true));
    document.getElementById("btnPracticeWrong").addEventListener("click", () => startPractice("WRONG"));
    document.getElementById("btnPracticeStarred").addEventListener("click", () => startPractice("STARRED"));

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử làm bài và danh sách câu sai không?")) {
        persisted.history = {};
        persisted.wrongSet = [];
        savePersisted();
        renderHome();
      }
    });

    ["chkShuffleQuestions", "chkShuffleOptions", "chkAutoNext", "chkPdfStrictKey"].forEach((id) => {
      document.getElementById(id).addEventListener("change", (e) => {
        if (id === "chkShuffleQuestions") persisted.shuffleQuestions = e.target.checked;
        if (id === "chkShuffleOptions") persisted.shuffleOptions = e.target.checked;
        if (id === "chkAutoNext") persisted.autoNext = e.target.checked;
        if (id === "chkPdfStrictKey") persisted.pdfStrictKey = e.target.checked;
        savePersisted();
      });
    });

    document.getElementById("cloGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-start-filter]");
      if (btn) startPractice(btn.dataset.startFilter);
    });

    // Practice controls
    document.getElementById("practiceFilterSelect").addEventListener("change", (e) => {
      startPractice(e.target.value);
    });
    document.getElementById("btnRestartPractice").addEventListener("click", () => {
      startPractice(practiceState.filter);
    });
    document.getElementById("pracOptionsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-disp-idx]");
      if (btn) handlePracticeAnswer(parseInt(btn.dataset.dispIdx, 10));
    });
    document.getElementById("pracPrevBtn").addEventListener("click", () => {
      if (practiceState.currentIndex > 0) {
        practiceState.currentIndex--;
        renderPracticeQuestion();
      }
    });
    document.getElementById("pracNextBtn").addEventListener("click", () => {
      if (practiceState.currentIndex < practiceState.deck.length - 1) {
        practiceState.currentIndex++;
        renderPracticeQuestion();
      }
    });
    document.getElementById("pracStarBtn").addEventListener("click", () => {
      const item = practiceState.deck[practiceState.currentIndex];
      if (!item) return;
      toggleStar(item.qObj.id);
      renderPracticeQuestion();
    });
    document.getElementById("pracPalette").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pal-idx]");
      if (btn) {
        practiceState.currentIndex = parseInt(btn.dataset.palIdx, 10);
        renderPracticeQuestion();
      }
    });

    // Exam controls
    document.getElementById("btnStartExam").addEventListener("click", () => startMockExam(false));
    document.getElementById("examOptionsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exam-disp]");
      if (btn && examState.active) {
        examState.answers[examState.currentIndex] = parseInt(btn.dataset.examDisp, 10);
        renderExamQuestion();
      }
    });
    document.getElementById("examPrevBtn").addEventListener("click", () => {
      if (examState.currentIndex > 0) {
        examState.currentIndex--;
        renderExamQuestion();
      }
    });
    document.getElementById("examNextBtn").addEventListener("click", () => {
      if (examState.currentIndex < examState.deck.length - 1) {
        examState.currentIndex++;
        renderExamQuestion();
      }
    });
    document.getElementById("examFlagBtn").addEventListener("click", () => {
      const idx = examState.currentIndex;
      examState.flagged[idx] = !examState.flagged[idx];
      renderExamQuestion();
    });
    document.getElementById("examPalette").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exam-pal]");
      if (btn) {
        examState.currentIndex = parseInt(btn.dataset.examPal, 10);
        renderExamQuestion();
      }
    });
    document.getElementById("btnSubmitExam").addEventListener("click", () => submitMockExam(false));
    document.getElementById("btnNewExam").addEventListener("click", () => {
      document.getElementById("examResultBox").style.display = "none";
      document.getElementById("examSetupBox").style.display = "block";
    });
    document.getElementById("btnFilterExamWrong").addEventListener("click", (e) => {
      examState.showOnlyWrong = !examState.showOnlyWrong;
      e.target.textContent = examState.showOnlyWrong
        ? "📋 Xem tất cả câu trong đề"
        : "🔍 Chỉ xem các câu sai / bỏ trống";
      renderExamReviewList();
    });

    // Bank controls
    document.getElementById("bankSearchInput").addEventListener("input", renderBank);
    document.getElementById("bankCloSelect").addEventListener("change", renderBank);
    document.getElementById("bankStatusSelect").addEventListener("change", renderBank);
    document.getElementById("chkShowBankAnswers").addEventListener("change", renderBank);
    document.getElementById("bankListContainer").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bank-star]");
      if (btn) {
        toggleStar(parseInt(btn.dataset.bankStar, 10));
        renderBank();
      }
    });

    // Keyboard shortcuts in Practice / Exam
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

      const pracActive = document.getElementById("view-practice").classList.contains("active");
      const examActive = document.getElementById("view-exam").classList.contains("active") && examState.active;
      if (!pracActive && !examActive) return;

      const key = e.key.toUpperCase();
      const mapKey = { "1": 0, "2": 1, "3": 2, "4": 3, A: 0, B: 1, C: 2, D: 3 };

      if (key in mapKey) {
        e.preventDefault();
        if (pracActive) handlePracticeAnswer(mapKey[key]);
        if (examActive) {
          examState.answers[examState.currentIndex] = mapKey[key];
          renderExamQuestion();
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (pracActive && practiceState.currentIndex < practiceState.deck.length - 1) {
          practiceState.currentIndex++;
          renderPracticeQuestion();
        } else if (examActive && examState.currentIndex < examState.deck.length - 1) {
          examState.currentIndex++;
          renderExamQuestion();
        }
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (pracActive && practiceState.currentIndex > 0) {
          practiceState.currentIndex--;
          renderPracticeQuestion();
        } else if (examActive && examState.currentIndex > 0) {
          examState.currentIndex--;
          renderExamQuestion();
        }
      } else if (key === "S" && pracActive) {
        e.preventDefault();
        const item = practiceState.deck[practiceState.currentIndex];
        if (item) {
          toggleStar(item.qObj.id);
          renderPracticeQuestion();
        }
      }
    });
  }

  // Init
  applyTheme();
  populateSelectFilters();
  bindEvents();
  renderHome();
})();
