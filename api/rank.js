const crypto = require("crypto");

// Chuỗi đáp án chuẩn của 240 câu hỏi (chỉ số 0=A, 1=B, 2=C, 3=D cho câu 1..240)
const ANSWER_KEY =
  "122101312012122212122222111112211112023112111111120121231222321112311210211211112123121121121211112212221212111111012111121111210111121111101101111210101101110101101111111011111101111110111011102102021211110211121112121112200111110112111011";

// Phân nhóm câu hỏi theo 5 chương CLO để bốc đề cân đối 15 câu (mỗi chương 3 câu)
const CLO_RANGES = [
  [1, 50],
  [51, 98],
  [99, 145],
  [146, 194],
  [195, 240]
];

const ALLOWED_AVATARS = [
  "🍈", "🍊", "👑", "🔥", "⚡", "🤖", "🦊", "🐱", "🐶", "🐸",
  "🐵", "💀", "🤡", "😎", "🧠", "🚀", "💎", "🐉", "🦄", "🥷"
];

function getRedisConfig() {
  let url =
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.REDIS_REST_URL ||
    "";
  let token =
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.REDIS_REST_TOKEN ||
    "";

  if (!url || !token) {
    const keys = Object.keys(process.env);
    const urlKey = keys.find(
      (k) => k.endsWith("_REST_API_URL") || k.endsWith("_REDIS_REST_URL")
    );
    if (urlKey) {
      const prefix = urlKey.replace(/_(REST_API_URL|REDIS_REST_URL)$/, "");
      const tokenKey = keys.find(
        (k) =>
          k === `${prefix}_REST_API_TOKEN` ||
          k === `${prefix}_REDIS_REST_TOKEN`
      );
      if (tokenKey) {
        url = process.env[urlKey];
        token = process.env[tokenKey];
      }
    }
  }

  return {
    configured: Boolean(url && token),
    url: url.replace(/\/$/, ""),
    token
  };
}

async function redisCommand(cfg, cmdArray) {
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(cmdArray)
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Redis error (${res.status}): ${txt}`);
  }
  const data = await res.json();
  return data.result;
}

async function redisPipeline(cfg, commands) {
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(commands)
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Redis pipeline error (${res.status}): ${txt}`);
  }
  return res.json();
}

function getSigningSecret(cfg) {
  return crypto
    .createHash("sha256")
    .update("iot-quiz-secret-v1:" + (cfg.token || "fallback"))
    .digest();
}

function signToken(payloadObj, secret) {
  const payloadB64 = Buffer.from(JSON.stringify(payloadObj)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");
  return `${payloadB64}.${sig}`;
}

function verifyToken(tokenStr, secret) {
  if (!tokenStr || typeof tokenStr !== "string" || !tokenStr.includes(".")) {
    return null;
  }
  const [payloadB64, sig] = tokenStr.split(".");
  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(payloadB64)
    .digest("base64url");

  const bufA = Buffer.from(sig);
  const bufB = Buffer.from(expectedSig);
  if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
    return null;
  }
  try {
    return JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

function hashPassword(password, salt) {
  return crypto.scryptSync(String(password), salt, 32).toString("hex");
}

function toPublicProfile(u) {
  return {
    username: u.username,
    displayName: u.displayName,
    avatar: u.avatar || "🍈",
    rp: u.rp || 0,
    matches: u.matches || 0,
    totalCorrect: u.totalCorrect || 0,
    totalQuestions: u.totalQuestions || 0,
    bestStreak: u.bestStreak || 0,
    bestScore: u.bestScore || 0,
    updatedAt: u.updatedAt || Date.now()
  };
}

async function fetchLeaderboard(cfg) {
  const raw = await redisCommand(cfg, ["HGETALL", "iot:profiles"]);
  if (!Array.isArray(raw) || raw.length === 0) return [];

  const list = [];
  for (let i = 0; i < raw.length; i += 2) {
    try {
      const prof = JSON.parse(raw[i + 1]);
      if (prof && prof.username) list.push(prof);
    } catch {
      // skip malformed entry
    }
  }

  list.sort((a, b) => {
    if ((b.rp || 0) !== (a.rp || 0)) return (b.rp || 0) - (a.rp || 0);
    if ((b.bestScore || 0) !== (a.bestScore || 0)) return (b.bestScore || 0) - (a.bestScore || 0);
    return (b.totalCorrect || 0) - (a.totalCorrect || 0);
  });

  return list.map((item, idx) => ({
    ...item,
    rankPos: idx + 1
  }));
}

function pickBalanced15Questions() {
  const picked = [];
  for (const [minId, maxId] of CLO_RANGES) {
    const pool = [];
    for (let id = minId; id <= maxId; id++) pool.push(id);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    picked.push(...pool.slice(0, 3));
  }
  for (let i = picked.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [picked[i], picked[j]] = [picked[j], picked[i]];
  }
  return picked;
}

function computeWrongPenaltyPerQuestion(currentRp) {
  if (currentRp >= 1400) return 13; // Bú bưởi
  if (currentRp >= 900) return 10;  // vô tội
  if (currentRp >= 500) return 7;   // maxillabet
  if (currentRp >= 200) return 4;   // thung lũng
  return 2;                         // clone 1
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  const cfg = getRedisConfig();
  if (!cfg.configured) {
    return res.status(200).json({
      ok: false,
      configured: false,
      message:
        "Chưa kết nối Upstash Redis trong mục Vercel Storage. Đang dùng chế độ lưu tạm trên trình duyệt."
    });
  }

  const secret = getSigningSecret(cfg);
  const authHeader = req.headers.authorization || "";
  const bearerToken = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";
  const authPayload = bearerToken ? verifyToken(bearerToken, secret) : null;

  try {
    if (req.method === "GET") {
      const leaderboard = await fetchLeaderboard(cfg);
      const me = authPayload
        ? leaderboard.find((p) => p.username === authPayload.u) || null
        : null;
      return res.status(200).json({
        ok: true,
        configured: true,
        leaderboard: leaderboard.slice(0, 100),
        me
      });
    }

    if (req.method !== "POST") {
      return res.status(405).json({ ok: false, error: "Method not allowed" });
    }

    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const action = body.action;

    // 1. REGISTER
    if (action === "register") {
      const username = String(body.username || "").trim().toLowerCase();
      const password = String(body.password || "");
      const displayName = String(body.displayName || "").trim() || username;
      const avatar = ALLOWED_AVATARS.includes(body.avatar) ? body.avatar : "🍈";

      if (!/^[a-z0-9_]{3,20}$/.test(username)) {
        return res.status(400).json({
          ok: false,
          error: "Tên tài khoản chỉ gồm chữ thường, số hoặc dấu _ (từ 3 đến 20 ký tự)."
        });
      }
      if (password.length < 3 || password.length > 50) {
        return res.status(400).json({
          ok: false,
          error: "Mật khẩu cần từ 3 đến 50 ký tự."
        });
      }
      if (displayName.length < 2 || displayName.length > 24) {
        return res.status(400).json({
          ok: false,
          error: "Tên hiển thị (Nickname) cần từ 2 đến 24 ký tự."
        });
      }

      const existing = await redisCommand(cfg, ["GET", `iot:user:${username}`]);
      if (existing) {
        return res.status(409).json({
          ok: false,
          error: "Tên tài khoản này đã có người đăng ký rồi! Hãy chọn tài khoản khác hoặc bấm Đăng nhập."
        });
      }

      const salt = crypto.randomBytes(16).toString("hex");
      const passHash = hashPassword(password, salt);
      const userObj = {
        username,
        displayName,
        avatar,
        salt,
        passHash,
        rp: 0,
        matches: 0,
        totalCorrect: 0,
        totalQuestions: 0,
        bestStreak: 0,
        bestScore: 0,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };

      const pub = toPublicProfile(userObj);
      await redisPipeline(cfg, [
        ["SET", `iot:user:${username}`, JSON.stringify(userObj)],
        ["HSET", "iot:profiles", username, JSON.stringify(pub)]
      ]);

      const token = signToken({ u: username, iat: Date.now() }, secret);
      const leaderboard = await fetchLeaderboard(cfg);
      const me = leaderboard.find((p) => p.username === username) || pub;

      return res.status(200).json({
        ok: true,
        configured: true,
        token,
        user: me,
        leaderboard: leaderboard.slice(0, 100)
      });
    }

    // 2. LOGIN
    if (action === "login") {
      const username = String(body.username || "").trim().toLowerCase();
      const password = String(body.password || "");

      const rawUser = await redisCommand(cfg, ["GET", `iot:user:${username}`]);
      if (!rawUser) {
        return res.status(401).json({
          ok: false,
          error: "Không tìm thấy tài khoản này! Bạn kiểm tra lại hoặc bấm Đăng ký mới nhé."
        });
      }

      const userObj = JSON.parse(rawUser);
      const computedHash = hashPassword(password, userObj.salt);
      const bufA = Buffer.from(computedHash, "hex");
      const bufB = Buffer.from(userObj.passHash, "hex");

      if (bufA.length !== bufB.length || !crypto.timingSafeEqual(bufA, bufB)) {
        return res.status(401).json({
          ok: false,
          error: "Mật khẩu chưa chính xác!"
        });
      }

      const token = signToken({ u: username, iat: Date.now() }, secret);
      const leaderboard = await fetchLeaderboard(cfg);
      const me =
        leaderboard.find((p) => p.username === username) || toPublicProfile(userObj);

      return res.status(200).json({
        ok: true,
        configured: true,
        token,
        user: me,
        leaderboard: leaderboard.slice(0, 100)
      });
    }

    // Authenticated endpoints below
    if (!authPayload || !authPayload.u) {
      return res.status(401).json({
        ok: false,
        error: "Phiên đăng nhập không hợp lệ, vui lòng đăng nhập lại."
      });
    }

    // 3. UPDATE DISPLAY NAME & AVATAR
    if (action === "update_profile") {
      const displayName = String(body.displayName || "").trim();
      const avatar = ALLOWED_AVATARS.includes(body.avatar) ? body.avatar : "🍈";

      if (displayName.length < 2 || displayName.length > 24) {
        return res.status(400).json({
          ok: false,
          error: "Tên hiển thị (Nickname) cần từ 2 đến 24 ký tự."
        });
      }

      const rawUser = await redisCommand(cfg, ["GET", `iot:user:${authPayload.u}`]);
      if (!rawUser) {
        return res.status(404).json({ ok: false, error: "Tài khoản không tồn tại." });
      }

      const userObj = JSON.parse(rawUser);
      userObj.displayName = displayName;
      userObj.avatar = avatar;
      userObj.updatedAt = Date.now();

      const pub = toPublicProfile(userObj);
      await redisPipeline(cfg, [
        ["SET", `iot:user:${userObj.username}`, JSON.stringify(userObj)],
        ["HSET", "iot:profiles", userObj.username, JSON.stringify(pub)]
      ]);

      const leaderboard = await fetchLeaderboard(cfg);
      const me = leaderboard.find((p) => p.username === userObj.username) || pub;

      return res.status(200).json({
        ok: true,
        user: me,
        leaderboard: leaderboard.slice(0, 100)
      });
    }

    // 4. START RANKED MATCH
    if (action === "start_match") {
      const questionIds = pickBalanced15Questions();
      const nonce = crypto.randomBytes(12).toString("hex");
      const matchToken = signToken(
        {
          u: authPayload.u,
          q: questionIds,
          nonce,
          iat: Date.now()
        },
        secret
      );

      return res.status(200).json({
        ok: true,
        questionIds,
        matchToken
      });
    }

    // 5. SUBMIT RANKED MATCH
    if (action === "submit_match") {
      const matchData = verifyToken(body.matchToken, secret);
      if (!matchData || matchData.u !== authPayload.u || !Array.isArray(matchData.q)) {
        return res.status(400).json({
          ok: false,
          error: "Dữ liệu trận đấu không hợp lệ."
        });
      }

      if (Date.now() - matchData.iat > 30 * 60 * 1000) {
        return res.status(400).json({
          ok: false,
          error: "Trận đấu đã quá hạn 30 phút, vui lòng bắt đầu trận mới."
        });
      }

      // Chống nộp lặp cùng 1 trận (anti-replay)
      const firstSet = await redisCommand(cfg, [
        "SET",
        `iot:used_match:${matchData.nonce}`,
        "1",
        "EX",
        "3600",
        "NX"
      ]);
      if (!firstSet) {
        return res.status(409).json({
          ok: false,
          error: "Kết quả trận này đã được ghi nhận trước đó rồi!"
        });
      }

      const rawUser = await redisCommand(cfg, ["GET", `iot:user:${authPayload.u}`]);
      if (!rawUser) {
        return res.status(404).json({ ok: false, error: "Không tìm thấy người chơi." });
      }
      const userObj = JSON.parse(rawUser);

      const submittedMap = new Map();
      if (Array.isArray(body.answers)) {
        body.answers.forEach((a) => {
          if (a && typeof a.id === "number") {
            submittedMap.set(a.id, {
              choice: typeof a.choice === "number" ? a.choice : -1,
              timeMs: Math.max(400, Math.min(20000, Number(a.timeMs) || 20000))
            });
          }
        });
      }

      let correctCount = 0;
      let streak = 0;
      let bestMatchStreak = 0;
      let matchScore = 0;
      let speedBonusTotal = 0;

      for (const qId of matchData.q) {
        const expectedAns = Number(ANSWER_KEY[qId - 1]);
        const sub = submittedMap.get(qId) || { choice: -1, timeMs: 20000 };
        if (sub.choice === expectedAns) {
          correctCount++;
          streak++;
          if (streak > bestMatchStreak) bestMatchStreak = streak;
          const speedPts = Math.round(50 * Math.max(0, 1 - sub.timeMs / 20000));
          const comboPts = Math.min(streak - 1, 5) * 15;
          speedBonusTotal += speedPts;
          matchScore += 100 + speedPts + comboPts;
        } else {
          streak = 0;
        }
      }

      const totalQ = matchData.q.length;
      const wrongCount = totalQ - correctCount;
      const oldRp = userObj.rp || 0;
      const penaltyPerWrong = computeWrongPenaltyPerQuestion(oldRp);

      const baseGain = correctCount * 12;
      const wrongLoss = wrongCount * penaltyPerWrong;
      const skillBonus = Math.round(speedBonusTotal / 25) + bestMatchStreak * 2;
      const aceBonus = correctCount === totalQ ? 25 : 0;

      const deltaRp = baseGain - wrongLoss + skillBonus + aceBonus;
      const newRp = Math.max(0, oldRp + deltaRp);

      userObj.rp = newRp;
      userObj.matches = (userObj.matches || 0) + 1;
      userObj.totalCorrect = (userObj.totalCorrect || 0) + correctCount;
      userObj.totalQuestions = (userObj.totalQuestions || 0) + totalQ;
      userObj.bestStreak = Math.max(userObj.bestStreak || 0, bestMatchStreak);
      userObj.bestScore = Math.max(userObj.bestScore || 0, matchScore);
      userObj.updatedAt = Date.now();

      const pub = toPublicProfile(userObj);
      await redisPipeline(cfg, [
        ["SET", `iot:user:${userObj.username}`, JSON.stringify(userObj)],
        ["HSET", "iot:profiles", userObj.username, JSON.stringify(pub)]
      ]);

      const leaderboard = await fetchLeaderboard(cfg);
      const me = leaderboard.find((p) => p.username === userObj.username) || pub;

      return res.status(200).json({
        ok: true,
        summary: {
          correctCount,
          totalQuestions: totalQ,
          matchScore,
          bestMatchStreak,
          oldRp,
          newRp,
          deltaRp
        },
        user: me,
        leaderboard: leaderboard.slice(0, 100)
      });
    }

    return res.status(400).json({ ok: false, error: "Unknown action" });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: "Lỗi máy chủ: " + (err.message || "Unknown error")
    });
  }
};
