(() => {
  const STORAGE_KEY = "iot_quiz_progress_v1";
  const AUTH_STORAGE_KEY = "iot_quiz_auth_v1";
  const LOCAL_RANK_DB_KEY = "iot_quiz_local_rank_db_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const AVATARS = [
    "🍈", "🍊", "👑", "🔥", "⚡", "🤖", "🦊", "🐱", "🐶", "🐸",
    "🐵", "💀", "🤡", "😎", "🧠", "🚀", "💎", "🐉", "🦄", "🥷"
  ];

  // 5 Bậc Rank theo đúng yêu cầu: clone 1 -> thung lũng -> maxillabet -> vô tội -> Bú bưởi
  const RANK_TIERS = [
    { idx: 0, name: "clone 1", emoji: "🐣", minRp: 0, maxRp: 199, cls: "tier-0" },
    { idx: 1, name: "thung lũng", emoji: "🏞️", minRp: 200, maxRp: 499, cls: "tier-1" },
    { idx: 2, name: "maxillabet", emoji: "🎰", minRp: 500, maxRp: 899, cls: "tier-2" },
    { idx: 3, name: "vô tội", emoji: "😇", minRp: 900, maxRp: 1399, cls: "tier-3" },
    { idx: 4, name: "Bú bưởi", emoji: "🍈", minRp: 1400, maxRp: Infinity, cls: "tier-4" }
  ];

  function getTierByRp(rp = 0) {
    for (let i = RANK_TIERS.length - 1; i >= 0; i--) {
      if (rp >= RANK_TIERS[i].minRp) return RANK_TIERS[i];
    }
    return RANK_TIERS[0];
  }

  // Persistent Study State
  const defaultPersisted = {
    theme: "light",
    shuffleQuestions: false,
    shuffleOptions: true,
    autoNext: false,
    pdfStrictKey: false,
    history: {},
    wrongSet: [],
    starred: []
  };

  let persisted = loadJson(STORAGE_KEY, defaultPersisted);

  // Auth & Rank State
  let authState = loadJson(AUTH_STORAGE_KEY, {
    token: "",
    user: null // { username, displayName, avatar, rp, matches, totalCorrect, totalQuestions, bestStreak, bestScore }
  });

  let rankLeaderboard = [];
  let cloudConfigured = true; // updated on API check
  let authModalTab = "register";
  let selectedRegisterAvatar = "🍈";
  let selectedEditAvatar = "🍈";

  // Practice Session State
  let practiceState = {
    filter: "ALL",
    deck: [],
    currentIndex: 0,
    answers: {}
  };

  // Exam Session State
  let examState = {
    active: false,
    submitted: false,
    deck: [],
    currentIndex: 0,
    answers: {},
    flagged: {},
    remainingSec: 0,
    timerId: null,
    showOnlyWrong: false
  };

  // Ranked Match State (15 speed questions, 20s each)
  const QUESTION_TIME_MS = 20000;
  let rankMatch = {
    active: false,
    isCloudMatch: false,
    matchToken: "",
    deck: [], // [{ qObj, optionMap }]
    currentIndex: 0,
    locked: false,
    qStartTime: 0,
    rafId: null,
    timeoutId: null,
    streak: 0,
    bestStreak: 0,
    score: 0,
    submissions: [] // [{ id, choice (origIdx), dispChoice, timeMs }]
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return { ...fallback };
      return { ...fallback, ...JSON.parse(raw) };
    } catch {
      return { ...fallback };
    }
  }

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {}
  }

  function saveAuth() {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authState));
    } catch {}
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

  // ==================== THEME & HEADER ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", persisted.theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = persisted.theme === "dark" ? "☀️" : "🌙";
  }

  function renderHeaderUser() {
    const avatarEl = document.getElementById("headerUserAvatar");
    const nameEl = document.getElementById("headerUserName");
    const tierEl = document.getElementById("headerUserTier");

    if (authState.user) {
      const tier = getTierByRp(authState.user.rp || 0);
      avatarEl.textContent = authState.user.avatar || "🍈";
      nameEl.textContent = authState.user.displayName;
      tierEl.style.display = "inline-block";
      tierEl.className = `mini-rank-chip ${tier.cls}`;
      tierEl.textContent = `${tier.emoji} ${tier.name}`;
    } else {
      avatarEl.textContent = "👤";
      nameEl.textContent = "Đăng nhập / Chọn tên";
      tierEl.style.display = "none";
    }
  }

  function switchView(viewName) {
    if (rankMatch.active && viewName !== "rank") {
      const leave = confirm("Bạn đang trong trận Đấu Rank! Rời khỏi sẽ hủy trận hiện tại. Bạn có chắc muốn rời không?");
      if (!leave) return;
      stopRankMatchTimers();
      rankMatch.active = false;
    }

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
    if (viewName === "rank") {
      showRankLobby();
      refreshLeaderboard();
    }
    if (viewName === "bank") renderBank();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==================== CLOUD / LOCAL FALLBACK RANK ENGINE ====================
  function getLocalRankDb() {
    try {
      const raw = localStorage.getItem(LOCAL_RANK_DB_KEY);
      if (!raw) return { users: {} };
      return JSON.parse(raw);
    } catch {
      return { users: {} };
    }
  }

  function saveLocalRankDb(db) {
    try {
      localStorage.setItem(LOCAL_RANK_DB_KEY, JSON.stringify(db));
    } catch {}
  }

  function buildLocalLeaderboard(db) {
    const list = Object.values(db.users).map((u) => ({
      username: u.username,
      displayName: u.displayName,
      avatar: u.avatar || "🍈",
      rp: u.rp || 0,
      matches: u.matches || 0,
      totalCorrect: u.totalCorrect || 0,
      totalQuestions: u.totalQuestions || 0,
      bestStreak: u.bestStreak || 0,
      bestScore: u.bestScore || 0
    }));
    list.sort((a, b) => (b.rp - a.rp) || (b.bestScore - a.bestScore) || (b.totalCorrect - a.totalCorrect));
    return list.map((item, i) => ({ ...item, rankPos: i + 1 }));
  }

  async function apiRankCall(method, payload = null) {
    try {
      const headers = { "Content-Type": "application/json" };
      if (authState.token) headers.Authorization = `Bearer ${authState.token}`;
      const res = await fetch("/api/rank", {
        method,
        headers,
        body: method === "POST" ? JSON.stringify(payload || {}) : undefined
      });
      const data = await res.json();
      if (data && data.configured === false) {
        cloudConfigured = false;
        return { fallbackLocal: true };
      }
      cloudConfigured = true;
      return data;
    } catch {
      // Running via file:// or local static server without /api/rank
      cloudConfigured = false;
      return { fallbackLocal: true };
    }
  }

  async function refreshLeaderboard() {
    const subEl = document.getElementById("rankStatusSubtitle");
    if (subEl) subEl.textContent = "Đang đồng bộ bảng xếp hạng...";

    const data = await apiRankCall("GET");
    const notice = document.getElementById("rankCloudNotice");

    if (data.fallbackLocal) {
      if (notice) notice.style.display = "block";
      const db = getLocalRankDb();
      rankLeaderboard = buildLocalLeaderboard(db);
      if (authState.user && db.users[authState.user.username]) {
        authState.user = rankLeaderboard.find((u) => u.username === authState.user.username) || authState.user;
        saveAuth();
      }
      if (subEl) subEl.textContent = `Chế độ Local • ${rankLeaderboard.length} người chơi trên máy này`;
    } else if (data.ok) {
      if (notice) notice.style.display = "none";
      rankLeaderboard = data.leaderboard || [];
      if (data.me) {
        authState.user = data.me;
        saveAuth();
      }
      if (subEl) subEl.textContent = `🟢 Trực tuyến (Server Online) • ${rankLeaderboard.length} cao thủ đang đua top`;
    }

    renderHeaderUser();
    renderRankLobby();
  }

  // ==================== AUTH & PROFILE MODAL ====================
  function renderAvatarGrid(containerId, currentEmoji, onSelect) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = AVATARS.map((emo) => `
      <button type="button" class="avatar-pick-btn ${emo === currentEmoji ? "selected" : ""}" data-emo="${emo}">
        ${emo}
      </button>
    `).join("");

    grid.onclick = (e) => {
      const btn = e.target.closest("[data-emo]");
      if (!btn) return;
      onSelect(btn.dataset.emo);
      renderAvatarGrid(containerId, btn.dataset.emo, onSelect);
    };
  }

  function openAuthModal(preferTab = "register") {
    const modal = document.getElementById("authModal");
    const guestPane = document.getElementById("authGuestPane");
    const profPane = document.getElementById("authProfilePane");
    document.getElementById("authErrorMsg").style.display = "none";
    document.getElementById("profileErrorMsg").style.display = "none";

    if (authState.user) {
      document.getElementById("authModalTitle").textContent = "✏️ Hồ sơ & Đổi tên hiển thị";
      guestPane.style.display = "none";
      profPane.style.display = "block";

      const u = authState.user;
      const tier = getTierByRp(u.rp || 0);
      selectedEditAvatar = u.avatar || "🍈";
      document.getElementById("editDisplayName").value = u.displayName || u.username;
      document.getElementById("modalProfileSummary").innerHTML = `
        <div style="font-size:2rem;">${u.avatar || "🍈"}</div>
        <div>
          <div style="font-weight:800;">${escapeHtml(u.displayName)} <span class="muted">(@${escapeHtml(u.username)})</span></div>
          <div><span class="mini-rank-chip ${tier.cls}">${tier.emoji} ${tier.name}</span> • <strong>${u.rp || 0} RP</strong></div>
        </div>
      `;
      renderAvatarGrid("editAvatarGrid", selectedEditAvatar, (emo) => {
        selectedEditAvatar = emo;
      });
    } else {
      document.getElementById("authModalTitle").textContent = "👤 Đăng nhập & Chọn tên Đua Rank";
      guestPane.style.display = "block";
      profPane.style.display = "none";
      setAuthTab(preferTab);
      renderAvatarGrid("registerAvatarGrid", selectedRegisterAvatar, (emo) => {
        selectedRegisterAvatar = emo;
      });
    }

    modal.style.display = "grid";
  }

  function closeAuthModal() {
    document.getElementById("authModal").style.display = "none";
  }

  function setAuthTab(tab) {
    authModalTab = tab;
    document.querySelectorAll(".auth-tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.authTab === tab);
    });
    const extra = document.getElementById("registerExtraFields");
    const submitBtn = document.getElementById("btnAuthSubmit");
    document.getElementById("authErrorMsg").style.display = "none";

    if (tab === "register") {
      extra.style.display = "block";
      submitBtn.textContent = "🚀 Tạo tài khoản & Vào đua rank";
    } else {
      extra.style.display = "none";
      submitBtn.textContent = "🔑 Đăng nhập ngay";
    }
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    const errBox = document.getElementById("authErrorMsg");
    const submitBtn = document.getElementById("btnAuthSubmit");
    errBox.style.display = "none";

    const username = document.getElementById("authUsername").value.trim().toLowerCase();
    const password = document.getElementById("authPassword").value;
    const displayName = document.getElementById("authDisplayName").value.trim() || username;

    if (!/^[a-z0-9_]{3,20}$/.test(username)) {
      errBox.textContent = "Tên tài khoản chỉ gồm chữ thường, số hoặc dấu _ (3–20 ký tự, không dấu cách).";
      errBox.style.display = "block";
      return;
    }

    submitBtn.disabled = true;
    const payload =
      authModalTab === "register"
        ? { action: "register", username, password, displayName, avatar: selectedRegisterAvatar }
        : { action: "login", username, password };

    const res = await apiRankCall("POST", payload);
    submitBtn.disabled = false;

    if (res.fallbackLocal) {
      // Local fallback registration/login
      const db = getLocalRankDb();
      if (authModalTab === "register") {
        if (db.users[username]) {
          errBox.textContent = "Tài khoản này đã tồn tại trên máy! Hãy chuyển qua tab Đăng nhập.";
          errBox.style.display = "block";
          return;
        }
        db.users[username] = {
          username,
          password,
          displayName,
          avatar: selectedRegisterAvatar,
          rp: 0,
          matches: 0,
          totalCorrect: 0,
          totalQuestions: 0,
          bestStreak: 0,
          bestScore: 0
        };
        saveLocalRankDb(db);
      } else {
        const u = db.users[username];
        if (!u || u.password !== password) {
          errBox.textContent = "Sai tên tài khoản hoặc mật khẩu!";
          errBox.style.display = "block";
          return;
        }
      }
      rankLeaderboard = buildLocalLeaderboard(db);
      authState.token = "local:" + username;
      authState.user = rankLeaderboard.find((p) => p.username === username);
      saveAuth();
      closeAuthModal();
      renderHeaderUser();
      renderRankLobby();
      return;
    }

    if (!res.ok) {
      errBox.textContent = res.error || "Đăng nhập thất bại, vui lòng thử lại.";
      errBox.style.display = "block";
      return;
    }

    authState.token = res.token;
    authState.user = res.user;
    rankLeaderboard = res.leaderboard || rankLeaderboard;
    saveAuth();
    closeAuthModal();
    renderHeaderUser();
    renderRankLobby();
  }

  async function handleProfileUpdate(e) {
    e.preventDefault();
    const errBox = document.getElementById("profileErrorMsg");
    const saveBtn = document.getElementById("btnSaveProfile");
    errBox.style.display = "none";

    const displayName = document.getElementById("editDisplayName").value.trim();
    if (displayName.length < 2 || displayName.length > 24) {
      errBox.textContent = "Tên hiển thị cần từ 2 đến 24 ký tự.";
      errBox.style.display = "block";
      return;
    }

    saveBtn.disabled = true;
    const res = await apiRankCall("POST", {
      action: "update_profile",
      displayName,
      avatar: selectedEditAvatar
    });
    saveBtn.disabled = false;

    if (res.fallbackLocal && authState.user) {
      const db = getLocalRankDb();
      const u = db.users[authState.user.username];
      if (u) {
        u.displayName = displayName;
        u.avatar = selectedEditAvatar;
        saveLocalRankDb(db);
      }
      rankLeaderboard = buildLocalLeaderboard(db);
      authState.user = rankLeaderboard.find((p) => p.username === authState.user.username);
      saveAuth();
      closeAuthModal();
      renderHeaderUser();
      renderRankLobby();
      return;
    }

    if (!res.ok) {
      errBox.textContent = res.error || "Không thể lưu thay đổi.";
      errBox.style.display = "block";
      return;
    }

    authState.user = res.user;
    rankLeaderboard = res.leaderboard || rankLeaderboard;
    saveAuth();
    closeAuthModal();
    renderHeaderUser();
    renderRankLobby();
  }

  function handleLogout() {
    authState = { token: "", user: null };
    saveAuth();
    closeAuthModal();
    renderHeaderUser();
    renderRankLobby();
  }

  // ==================== RANKED ARENA LOBBY & LEADERBOARD ====================
  function showRankLobby() {
    document.getElementById("rankLobbyBox").style.display = "block";
    document.getElementById("rankMatchBox").style.display = "none";
    document.getElementById("rankResultBox").style.display = "none";
    renderRankLobby();
  }

  function renderRankLobby() {
    const profileCard = document.getElementById("rankProfileCard");
    const u = authState.user;
    const currentTier = getTierByRp(u ? u.rp : -1);

    if (!u) {
      profileCard.innerHTML = `
        <div class="rank-profile-grid">
          <div class="rank-user-left">
            <div class="big-avatar">🍈</div>
            <div class="rank-user-info">
              <h2>Chào mừng đến Đấu Trường Đua Rank IoT!</h2>
              <p class="muted" style="margin-top:4px;">Tạo tài khoản trong 3 giây (không cần email), chọn Tên hiển thị thật ngầu để bắt đầu leo từ <strong>clone 1</strong> lên <strong>Bú bưởi</strong> cùng bạn bè!</p>
            </div>
          </div>
          <div class="rank-user-actions">
            <button class="btn btn-rank btn-lg" id="btnRankLoginCta">👤 Đăng ký / Chọn tên ngay</button>
          </div>
        </div>
      `;
      document.getElementById("btnRankLoginCta").onclick = () => openAuthModal("register");
    } else {
      const rp = u.rp || 0;
      const tier = getTierByRp(rp);
      const nextTier = RANK_TIERS[tier.idx + 1] || null;
      let pct = 100;
      let nextLabel = "👑 Bạn đã đạt cảnh giới tối thượng: Bú bưởi!";
      if (nextTier) {
        const span = nextTier.minRp - tier.minRp;
        pct = Math.min(100, Math.round(((rp - tier.minRp) / span) * 100));
        nextLabel = `Còn ${nextTier.minRp - rp} RP lên bậc "${nextTier.name}" ${nextTier.emoji}`;
      }
      const acc = u.totalQuestions > 0 ? Math.round((u.totalCorrect / u.totalQuestions) * 100) : 0;
      const myPos = rankLeaderboard.find((p) => p.username === u.username)?.rankPos;

      profileCard.innerHTML = `
        <div class="rank-profile-grid">
          <div class="rank-user-left">
            <div class="big-avatar">${u.avatar || "🍈"}</div>
            <div class="rank-user-info" style="flex:1;">
              <h2>
                <span>${escapeHtml(u.displayName)}</span>
                <span class="rank-tier-pill ${tier.cls}">${tier.emoji} ${tier.name}</span>
                ${myPos ? `<span class="badge badge-id">Top #${myPos}</span>` : ""}
              </h2>
              <div class="rank-mini-stats" style="margin-top:6px;">
                <span>⚡ Điểm Rank: <strong>${rp} RP</strong></span>
                <span>⚔️ Đã đấu: <strong>${u.matches || 0} trận</strong></span>
                <span>🎯 Chính xác: <strong>${acc}%</strong></span>
                <span>🔥 Max Combo: <strong>x${u.bestStreak || 0}</strong></span>
              </div>
              <div class="rp-bar-wrap">
                <div class="rp-bar-labels">
                  <span>${rp} RP</span>
                  <span>${escapeHtml(nextLabel)}</span>
                </div>
                <div class="rp-track">
                  <div class="rp-fill" style="width:${pct}%"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="rank-user-actions">
            <button class="btn btn-rank btn-lg" id="btnStartRankedMatch">⚔️ Tìm Trận Leo Rank (15 câu)</button>
            <button class="btn btn-secondary btn-sm" id="btnEditProfileRank">✏️ Đổi Tên hiển thị & Avatar</button>
          </div>
        </div>
      `;

      document.getElementById("btnStartRankedMatch").onclick = startRankedMatch;
      document.getElementById("btnEditProfileRank").onclick = () => openAuthModal();
    }

    // Render 5 Tiers Showcase
    const activeTierIdx = u ? currentTier.idx : -1;
    document.getElementById("tiersStrip").innerHTML = RANK_TIERS.map((t) => {
      const rangeText = t.maxRp === Infinity ? `${t.minRp}+ RP` : `${t.minRp} – ${t.maxRp} RP`;
      return `
        <div class="tier-box ${t.idx === activeTierIdx ? "current-tier" : ""}">
          <div class="tier-emoji">${t.emoji}</div>
          <div class="tier-name"><span class="rank-tier-pill ${t.cls}">${t.name}</span></div>
          <div class="tier-range">${rangeText}</div>
        </div>
      `;
    }).join("");

    renderLeaderboardView();
  }

  function renderLeaderboardView() {
    const podiumEl = document.getElementById("rankPodium");
    const tableWrap = document.getElementById("rankTableWrap");

    if (rankLeaderboard.length === 0) {
      podiumEl.innerHTML = "";
      tableWrap.innerHTML = `<p class="muted" style="text-align:center;padding:20px 0;">Chưa có cao thủ nào ghi danh trên Bảng Xếp Hạng. Hãy là người đầu tiên leo lên bậc <strong>Bú bưởi</strong> 🍈!</p>`;
      return;
    }

    const medals = ["🥇 TOP 1", "🥈 TOP 2", "🥉 TOP 3"];
    const top3 = rankLeaderboard.slice(0, 3);
    podiumEl.innerHTML = top3.map((p, idx) => {
      const tier = getTierByRp(p.rp || 0);
      const acc = p.totalQuestions > 0 ? Math.round((p.totalCorrect / p.totalQuestions) * 100) : 0;
      return `
        <div class="podium-card ${idx === 0 ? "top-1" : ""}">
          <div class="podium-medal">${medals[idx]}</div>
          <div class="podium-avatar">${p.avatar || "🍈"}</div>
          <div class="podium-name">${escapeHtml(p.displayName)}</div>
          <div><span class="rank-tier-pill ${tier.cls}">${tier.emoji} ${tier.name}</span></div>
          <div class="podium-rp">${p.rp || 0} RP</div>
          <div class="podium-sub">${p.matches || 0} trận • Chính xác ${acc}%</div>
        </div>
      `;
    }).join("");

    const myUsername = authState.user?.username;
    const rowsHtml = rankLeaderboard.map((p) => {
      const tier = getTierByRp(p.rp || 0);
      const acc = p.totalQuestions > 0 ? Math.round((p.totalCorrect / p.totalQuestions) * 100) : 0;
      const isMe = myUsername && p.username === myUsername;
      return `
        <tr class="${isMe ? "me-row" : ""}">
          <td><strong>#${p.rankPos}</strong></td>
          <td>
            <div class="player-cell">
              <span class="player-cell-avatar">${p.avatar || "🍈"}</span>
              <div>
                <div>${escapeHtml(p.displayName)} ${isMe ? `<span class="badge badge-clo">Bạn</span>` : ""}</div>
                <div class="muted" style="font-size:0.75rem;font-weight:400;">@${escapeHtml(p.username)}</div>
              </div>
            </div>
          </td>
          <td><span class="rank-tier-pill ${tier.cls}">${tier.emoji} ${tier.name}</span></td>
          <td><strong>${p.rp || 0} RP</strong></td>
          <td>${acc}% (${p.totalCorrect || 0}/${p.totalQuestions || 0})</td>
          <td>${p.matches || 0} trận • 🔥x${p.bestStreak || 0}</td>
        </tr>
      `;
    }).join("");

    tableWrap.innerHTML = `
      <table class="rank-table">
        <thead>
          <tr>
            <th>Hạng</th>
            <th>Người chơi</th>
            <th>Bậc Rank</th>
            <th>Điểm RP</th>
            <th>Độ chính xác</th>
            <th>Thành tích</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    `;
  }

  // ==================== ACTIVE RANKED MATCH (15 CAU TOC DO) ====================
  function pickLocalBalanced15() {
    const picked = [];
    CLO_GROUPS.forEach((grp) => {
      const pool = shuffleArray(QUESTIONS.filter((q) => q.group === grp.id));
      picked.push(...pool.slice(0, 3));
    });
    return shuffleArray(picked);
  }

  async function startRankedMatch() {
    if (!authState.user) {
      openAuthModal("register");
      return;
    }

    const startBtn = document.getElementById("btnStartRankedMatch");
    if (startBtn) {
      startBtn.disabled = true;
      startBtn.textContent = "⏳ Đang ghép trận...";
    }

    const res = await apiRankCall("POST", { action: "start_match" });
    if (startBtn) {
      startBtn.disabled = false;
      startBtn.textContent = "⚔️ Tìm Trận Leo Rank (15 câu)";
    }

    let chosenQuestions = [];
    let isCloudMatch = false;
    let matchToken = "";

    if (!res.fallbackLocal && res.ok && Array.isArray(res.questionIds)) {
      const qMap = new Map(QUESTIONS.map((q) => [q.id, q]));
      chosenQuestions = res.questionIds.map((id) => qMap.get(id)).filter(Boolean);
      isCloudMatch = true;
      matchToken = res.matchToken;
    } else if (!res.fallbackLocal && !res.ok) {
      alert(res.error || "Không thể khởi tạo trận đấu, vui lòng đăng nhập lại.");
      return;
    } else {
      chosenQuestions = pickLocalBalanced15();
    }

    stopRankMatchTimers();
    rankMatch = {
      active: true,
      isCloudMatch,
      matchToken,
      deck: chosenQuestions.map((qObj) => ({
        qObj,
        optionMap: shuffleArray([0, 1, 2, 3])
      })),
      currentIndex: 0,
      locked: false,
      qStartTime: 0,
      rafId: null,
      timeoutId: null,
      streak: 0,
      bestStreak: 0,
      score: 0,
      submissions: []
    };

    document.getElementById("rankLobbyBox").style.display = "none";
    document.getElementById("rankResultBox").style.display = "none";
    document.getElementById("rankMatchBox").style.display = "block";

    renderRankMatchQuestion();
  }

  function stopRankMatchTimers() {
    if (rankMatch.rafId) cancelAnimationFrame(rankMatch.rafId);
    if (rankMatch.timeoutId) clearTimeout(rankMatch.timeoutId);
    rankMatch.rafId = null;
    rankMatch.timeoutId = null;
  }

  function renderRankMatchQuestion() {
    stopRankMatchTimers();
    const total = rankMatch.deck.length;
    const idx = rankMatch.currentIndex;
    const item = rankMatch.deck[idx];
    rankMatch.locked = false;
    rankMatch.qStartTime = performance.now();

    document.getElementById("rmProgressText").textContent = `${idx + 1} / ${total}`;
    document.getElementById("rmStreakText").textContent = `x${rankMatch.streak}`;
    document.getElementById("rmScoreText").textContent = rankMatch.score;
    document.getElementById("rmCloBadge").textContent = item.qObj.clo;
    document.getElementById("rmIdBadge").textContent = `Câu #${item.qObj.id}`;
    document.getElementById("rmQuestionText").textContent = item.qObj.q;

    document.getElementById("rmOptionsList").innerHTML = item.optionMap.map((origIdx, dispIdx) => `
      <button class="option-btn" data-rm-disp="${dispIdx}">
        <span class="opt-letter">${LETTERS[dispIdx]}</span>
        <span>${escapeHtml(item.qObj.options[origIdx])}</span>
      </button>
    `).join("");

    const timerText = document.getElementById("rmTimerText");
    const timerBar = document.getElementById("rmTimerBar");

    function tick() {
      if (!rankMatch.active || rankMatch.locked) return;
      const elapsed = performance.now() - rankMatch.qStartTime;
      const remain = Math.max(0, QUESTION_TIME_MS - elapsed);
      const sec = (remain / 1000).toFixed(1);
      timerText.textContent = `${sec}s`;
      timerText.classList.toggle("urgent", remain < 5000);
      timerBar.style.width = `${(remain / QUESTION_TIME_MS) * 100}%`;

      if (remain <= 0) {
        handleRankMatchAnswer(-1);
      } else {
        rankMatch.rafId = requestAnimationFrame(tick);
      }
    }
    rankMatch.rafId = requestAnimationFrame(tick);
  }

  function handleRankMatchAnswer(dispIdx) {
    if (!rankMatch.active || rankMatch.locked) return;
    rankMatch.locked = true;
    stopRankMatchTimers();

    const elapsedMs = Math.max(400, Math.min(QUESTION_TIME_MS, Math.round(performance.now() - rankMatch.qStartTime)));
    const item = rankMatch.deck[rankMatch.currentIndex];
    const qObj = item.qObj;
    const chosenOrig = dispIdx >= 0 ? item.optionMap[dispIdx] : -1;
    const correctOrig = qObj.answer; // Ranked uses standard authoritative answer key
    const isOk = chosenOrig === correctOrig;

    if (isOk) {
      rankMatch.streak++;
      if (rankMatch.streak > rankMatch.bestStreak) rankMatch.bestStreak = rankMatch.streak;
      const speedPts = Math.round(50 * Math.max(0, 1 - elapsedMs / QUESTION_TIME_MS));
      const comboPts = Math.min(rankMatch.streak - 1, 5) * 15;
      rankMatch.score += 100 + speedPts + comboPts;
      persisted.history[qObj.id] = "correct";
    } else {
      rankMatch.streak = 0;
      persisted.history[qObj.id] = "wrong";
      if (!persisted.wrongSet.includes(qObj.id)) persisted.wrongSet.push(qObj.id);
    }
    savePersisted();

    document.getElementById("rmStreakText").textContent = `x${rankMatch.streak}`;
    document.getElementById("rmScoreText").textContent = rankMatch.score;

    // Highlight buttons
    document.querySelectorAll("#rmOptionsList .option-btn").forEach((btn) => {
      const bDisp = parseInt(btn.dataset.rmDisp, 10);
      const bOrig = item.optionMap[bDisp];
      btn.disabled = true;
      if (bOrig === correctOrig) btn.classList.add("correct");
      else if (bDisp === dispIdx) btn.classList.add("wrong");
    });

    rankMatch.submissions.push({
      id: qObj.id,
      choice: chosenOrig,
      dispChoice: dispIdx,
      timeMs: elapsedMs
    });

    rankMatch.timeoutId = setTimeout(() => {
      if (!rankMatch.active) return;
      if (rankMatch.currentIndex < rankMatch.deck.length - 1) {
        rankMatch.currentIndex++;
        renderRankMatchQuestion();
      } else {
        finishRankedMatch();
      }
    }, 820);
  }

  function computeLocalMatchSummary(oldRp, submissions) {
    let correctCount = 0;
    let streak = 0;
    let bestMatchStreak = 0;
    let matchScore = 0;
    let speedBonusTotal = 0;

    submissions.forEach((s) => {
      const qObj = QUESTIONS.find((q) => q.id === s.id);
      if (qObj && s.choice === qObj.answer) {
        correctCount++;
        streak++;
        if (streak > bestMatchStreak) bestMatchStreak = streak;
        const speedPts = Math.round(50 * Math.max(0, 1 - s.timeMs / QUESTION_TIME_MS));
        const comboPts = Math.min(streak - 1, 5) * 15;
        speedBonusTotal += speedPts;
        matchScore += 100 + speedPts + comboPts;
      } else {
        streak = 0;
      }
    });

    const totalQ = submissions.length;
    const wrongCount = totalQ - correctCount;
    const penalty = oldRp >= 1400 ? 13 : oldRp >= 900 ? 10 : oldRp >= 500 ? 7 : oldRp >= 200 ? 4 : 2;
    const deltaRp = correctCount * 12 - wrongCount * penalty + Math.round(speedBonusTotal / 25) + bestMatchStreak * 2 + (correctCount === totalQ ? 25 : 0);
    const newRp = Math.max(0, oldRp + deltaRp);

    return {
      correctCount,
      totalQuestions: totalQ,
      matchScore,
      bestMatchStreak,
      oldRp,
      newRp,
      deltaRp
    };
  }

  async function finishRankedMatch() {
    stopRankMatchTimers();
    rankMatch.active = false;

    document.getElementById("rankMatchBox").style.display = "none";
    document.getElementById("rankResultBox").style.display = "block";
    const contentEl = document.getElementById("rankResultContent");
    contentEl.innerHTML = `<p class="muted">⏳ Đang tổng kết điểm RP và cập nhật Bảng Xếp Hạng...</p>`;

    let summary = null;

    if (rankMatch.isCloudMatch) {
      const res = await apiRankCall("POST", {
        action: "submit_match",
        matchToken: rankMatch.matchToken,
        answers: rankMatch.submissions.map((s) => ({
          id: s.id,
          choice: s.choice,
          timeMs: s.timeMs
        }))
      });
      if (res && res.ok) {
        summary = res.summary;
        authState.user = res.user;
        rankLeaderboard = res.leaderboard || rankLeaderboard;
        saveAuth();
      }
    }

    if (!summary && authState.user) {
      // Local fallback calculation
      const db = getLocalRankDb();
      const u = db.users[authState.user.username] || { ...authState.user };
      summary = computeLocalMatchSummary(u.rp || 0, rankMatch.submissions);
      u.rp = summary.newRp;
      u.matches = (u.matches || 0) + 1;
      u.totalCorrect = (u.totalCorrect || 0) + summary.correctCount;
      u.totalQuestions = (u.totalQuestions || 0) + summary.totalQuestions;
      u.bestStreak = Math.max(u.bestStreak || 0, summary.bestMatchStreak);
      u.bestScore = Math.max(u.bestScore || 0, summary.matchScore);
      db.users[u.username] = u;
      saveLocalRankDb(db);
      rankLeaderboard = buildLocalLeaderboard(db);
      authState.user = rankLeaderboard.find((p) => p.username === u.username) || u;
      saveAuth();
    }

    renderHeaderUser();

    const oldTier = getTierByRp(summary.oldRp);
    const newTier = getTierByRp(summary.newRp);
    const promoted = newTier.idx > oldTier.idx;
    const sign = summary.deltaRp >= 0 ? "+" : "";

    contentEl.innerHTML = `
      ${promoted ? `<div class="promo-banner">🎉 THĂNG HẠNG BẬC RANK MỚI: ${newTier.emoji} ${newTier.name.toUpperCase()}!</div>` : ""}
      <h2>Tổng Kết Trận Đấu Rank</h2>
      <div class="rp-delta-big ${summary.deltaRp >= 0 ? "gain" : "loss"}">${sign}${summary.deltaRp} RP</div>
      <div style="margin-bottom:14px;">
        <span class="rank-tier-pill ${newTier.cls}">${newTier.emoji} ${newTier.name}</span>
        <strong style="margin-left:8px;">${summary.newRp} RP</strong>
        <span class="muted"> (Trước trận: ${summary.oldRp} RP)</span>
      </div>
      <div class="rank-mini-stats" style="justify-content:center;margin-bottom:20px;">
        <span>✅ Đúng: <strong>${summary.correctCount}/${summary.totalQuestions} câu</strong></span>
        <span>⚡ Điểm tốc độ: <strong>${summary.matchScore}</strong></span>
        <span>🔥 Combo cao nhất: <strong>x${summary.bestMatchStreak}</strong></span>
      </div>
      <div class="result-actions" style="justify-content:center;">
        <button class="btn btn-rank btn-lg" id="btnPlayAgainRank">⚔️ Đấu tiếp trận nữa</button>
        <button class="btn btn-secondary btn-lg" id="btnBackToLeaderboard">🏆 Xem Bảng Xếp Hạng</button>
      </div>
    `;

    document.getElementById("btnPlayAgainRank").onclick = startRankedMatch;
    document.getElementById("btnBackToLeaderboard").onclick = () => {
      showRankLobby();
      refreshLeaderboard();
    };

    // Show review of questions from this ranked match
    const subMap = new Map(rankMatch.submissions.map((s) => [s.id, s]));
    document.getElementById("rankMatchReview").innerHTML = rankMatch.deck.map((item, idx) => {
      const qObj = item.qObj;
      const sub = subMap.get(qObj.id) || { dispChoice: -1, choice: -1 };
      const isOk = sub.choice === qObj.answer;

      const optsHtml = item.optionMap.map((origIdx, dispIdx) => {
        let cls = "bank-opt";
        let tag = "";
        if (origIdx === qObj.answer) {
          cls += " is-ans";
          tag = " ✅";
        } else if (dispIdx === sub.dispChoice) {
          cls += " is-user-wrong";
          tag = " ❌";
        }
        return `<div class="${cls}"><strong>${LETTERS[dispIdx]}.</strong> ${escapeHtml(qObj.options[origIdx])}${tag}</div>`;
      }).join("");

      return `
        <div class="bank-item">
          <div class="q-meta" style="margin-bottom:4px;">
            <div class="q-badges">
              <span class="badge badge-clo">${qObj.clo}</span>
              <span class="badge badge-id">Câu ${idx + 1} (#${qObj.id})</span>
              <span class="badge" style="background:${isOk ? "var(--success-soft)" : "var(--danger-soft)"};color:${isOk ? "var(--success)" : "var(--danger)"};">
                ${isOk ? "✓ Đúng" : (sub.dispChoice === -1 ? "⏰ Hết giờ" : "✗ Sai")}
              </span>
            </div>
          </div>
          <div class="bank-item-title">${escapeHtml(qObj.q)}</div>
          <div class="bank-opts">${optsHtml}</div>
        </div>
      `;
    }).join("");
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

    document.getElementById("chkShuffleQuestions").checked = persisted.shuffleQuestions;
    document.getElementById("chkShuffleOptions").checked = persisted.shuffleOptions;
    document.getElementById("chkAutoNext").checked = persisted.autoNext;
    document.getElementById("chkPdfStrictKey").checked = persisted.pdfStrictKey;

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
    if (filterCode.length === 4) return QUESTIONS.filter((q) => q.group === filterCode);
    return QUESTIONS.filter((q) => q.clo === filterCode);
  }

  function startPractice(filterCode) {
    let list = filterQuestionsByCode(filterCode);
    if (list.length === 0) {
      if (filterCode === "WRONG") alert("Bạn chưa có câu làm sai nào trong danh sách cần ôn lại!");
      else if (filterCode === "STARRED") alert("Bạn chưa gắn dấu sao ⭐ câu hỏi nào!");
      return;
    }

    if (persisted.shuffleQuestions) list = shuffleArray(list);

    practiceState.filter = filterCode;
    practiceState.deck = list.map((qObj) => ({
      qObj,
      optionMap: persisted.shuffleOptions ? shuffleArray([0, 1, 2, 3]) : [0, 1, 2, 3]
    }));
    practiceState.currentIndex = 0;
    practiceState.answers = {};

    const sel = document.getElementById("practiceFilterSelect");
    if ([...sel.options].some((o) => o.value === filterCode)) sel.value = filterCode;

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

    const isStarred = persisted.starred.includes(qObj.id);
    const starBtn = document.getElementById("pracStarBtn");
    starBtn.classList.toggle("active", isStarred);
    starBtn.textContent = isStarred ? "★ Đã lưu câu khó" : "☆ Lưu câu khó";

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

      if (qObj.note) fb.innerHTML += `<div class="note-callout">${escapeHtml(qObj.note)}</div>`;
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
    if (count >= QUESTIONS.length) return shuffleArray(QUESTIONS);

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
    document.getElementById("brandHome").addEventListener("click", () => switchView("home"));
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("themeToggle").addEventListener("click", () => {
      persisted.theme = persisted.theme === "dark" ? "light" : "dark";
      savePersisted();
      applyTheme();
    });

    // Header user & Auth modal
    document.getElementById("headerUserBtn").addEventListener("click", () => openAuthModal("register"));
    document.getElementById("btnCloseAuthModal").addEventListener("click", closeAuthModal);
    document.getElementById("authModal").addEventListener("click", (e) => {
      if (e.target.id === "authModal") closeAuthModal();
    });
    document.querySelectorAll(".auth-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => setAuthTab(btn.dataset.authTab));
    });
    document.getElementById("authForm").addEventListener("submit", handleAuthSubmit);
    document.getElementById("profileForm").addEventListener("submit", handleProfileUpdate);
    document.getElementById("btnLogout").addEventListener("click", handleLogout);

    // Home buttons
    document.getElementById("btnQuickPractice").addEventListener("click", () => startPractice("ALL"));
    document.getElementById("btnQuickRank").addEventListener("click", () => switchView("rank"));
    document.getElementById("btnQuickExam").addEventListener("click", () => startMockExam(true));
    document.getElementById("btnPracticeWrong").addEventListener("click", () => startPractice("WRONG"));
    document.getElementById("btnPracticeStarred").addEventListener("click", () => startPractice("STARRED"));

    document.getElementById("btnResetProgress").addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử làm bài luyện tập và danh sách câu sai không?")) {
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
    document.getElementById("practiceFilterSelect").addEventListener("change", (e) => startPractice(e.target.value));
    document.getElementById("btnRestartPractice").addEventListener("click", () => startPractice(practiceState.filter));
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

    // Rank controls
    document.getElementById("btnRefreshLeaderboard").addEventListener("click", refreshLeaderboard);
    document.getElementById("rmOptionsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-rm-disp]");
      if (btn) handleRankMatchAnswer(parseInt(btn.dataset.rmDisp, 10));
    });
    document.getElementById("btnQuitRankMatch").addEventListener("click", () => {
      if (confirm("Thoát trận lúc này sẽ không được cộng RP. Bạn có chắc muốn thoát?")) {
        stopRankMatchTimers();
        rankMatch.active = false;
        showRankLobby();
      }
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

    // Keyboard shortcuts (Practice, Exam, AND Ranked Match!)
    document.addEventListener("keydown", (e) => {
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
      if (document.getElementById("authModal").style.display !== "none") {
        if (e.key === "Escape") closeAuthModal();
        return;
      }

      const pracActive = document.getElementById("view-practice").classList.contains("active");
      const examActive = document.getElementById("view-exam").classList.contains("active") && examState.active;
      const rmActive = document.getElementById("view-rank").classList.contains("active") && rankMatch.active;

      if (!pracActive && !examActive && !rmActive) return;

      const key = e.key.toUpperCase();
      const mapKey = { "1": 0, "2": 1, "3": 2, "4": 3, A: 0, B: 1, C: 2, D: 3 };

      if (key in mapKey) {
        e.preventDefault();
        if (pracActive) handlePracticeAnswer(mapKey[key]);
        else if (examActive) {
          examState.answers[examState.currentIndex] = mapKey[key];
          renderExamQuestion();
        } else if (rmActive) {
          handleRankMatchAnswer(mapKey[key]);
        }
      } else if (e.key === "ArrowRight" && !rmActive) {
        e.preventDefault();
        if (pracActive && practiceState.currentIndex < practiceState.deck.length - 1) {
          practiceState.currentIndex++;
          renderPracticeQuestion();
        } else if (examActive && examState.currentIndex < examState.deck.length - 1) {
          examState.currentIndex++;
          renderExamQuestion();
        }
      } else if (e.key === "ArrowLeft" && !rmActive) {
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
  renderHeaderUser();
  populateSelectFilters();
  bindEvents();
  renderHome();
})();
