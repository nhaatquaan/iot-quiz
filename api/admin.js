const crypto = require("crypto");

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

function getAdminCredentials() {
  const rawSecret = String(process.env.ADMIN_SECRET || "").trim();
  const rawUser = String(process.env.ADMIN_USER || "").trim();

  if (!rawSecret) {
    return { configured: false, user: "", pass: "" };
  }

  // Hỗ trợ cả 2 cách cài trên Vercel:
  // Cách A: ADMIN_USER = <tên>, ADMIN_SECRET = <mật khẩu>
  // Cách B: Chỉ cần 1 biến ADMIN_SECRET = <tên>:<mật khẩu>
  if (!rawUser && rawSecret.includes(":")) {
    const idx = rawSecret.indexOf(":");
    return {
      configured: true,
      user: rawSecret.slice(0, idx).trim().toLowerCase(),
      pass: rawSecret.slice(idx + 1)
    };
  }

  return {
    configured: Boolean(rawUser && rawSecret),
    user: rawUser.toLowerCase(),
    pass: rawSecret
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

function getAdminSigningSecret(cfg, adminCreds) {
  return crypto
    .createHash("sha256")
    .update(`iot-admin-v1:${cfg.token}:${adminCreds.pass}`)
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
    const data = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));
    if (data.exp && Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

function safeEqualString(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashPassword(password, salt) {
  return crypto.scryptSync(String(password), salt, 32).toString("hex");
}

function toPublicProfile(u) {
  return {
    username: u.username,
    displayName: u.displayName,
    avatar: u.avatar || "🍈",
    title: u.title || "",
    banned: Boolean(u.banned),
    banReason: u.banReason || "",
    rp: u.rp || 0,
    matches: u.matches || 0,
    totalCorrect: u.totalCorrect || 0,
    totalQuestions: u.totalQuestions || 0,
    bestStreak: u.bestStreak || 0,
    bestScore: u.bestScore || 0,
    updatedAt: u.updatedAt || Date.now()
  };
}

function parseRedisHash(rawArr) {
  const out = {};
  if (!Array.isArray(rawArr)) return out;
  for (let i = 0; i < rawArr.length; i += 2) {
    try {
      out[rawArr[i]] = JSON.parse(rawArr[i + 1]);
    } catch {
      out[rawArr[i]] = rawArr[i + 1];
    }
  }
  return out;
}

async function fetchFullAdminState(cfg) {
  const pipeRes = await redisPipeline(cfg, [
    ["HGETALL", "iot:profiles"],
    ["GET", "iot:broadcast"],
    ["HGETALL", "iot:q_overrides"],
    ["HGETALL", "iot:q_custom"]
  ]);

  const profilesMap = parseRedisHash(pipeRes[0]?.result);
  const users = Object.values(profilesMap).filter((p) => p && p.username);
  users.sort((a, b) => (b.rp || 0) - (a.rp || 0));

  let broadcast = null;
  if (pipeRes[1]?.result) {
    try {
      broadcast = JSON.parse(pipeRes[1].result);
    } catch {}
  }

  const overrides = parseRedisHash(pipeRes[2]?.result);
  const customMap = parseRedisHash(pipeRes[3]?.result);
  const customQuestions = Object.values(customMap)
    .filter((q) => q && q.id)
    .sort((a, b) => a.id - b.id);

  return {
    users,
    broadcast,
    overrides,
    customQuestions
  };
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");

  const cfg = getRedisConfig();
  const adminCreds = getAdminCredentials();

  if (!cfg.configured) {
    return res.status(200).json({
      ok: false,
      configured: false,
      error: "Chưa kết nối Upstash Redis trong mục Vercel Storage."
    });
  }

  if (!adminCreds.configured) {
    return res.status(200).json({
      ok: false,
      adminConfigured: false,
      error:
        "Chưa cài biến môi trường ADMIN_USER và ADMIN_SECRET trên Vercel (Settings → Environment Variables)."
    });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
  const action = body.action;
  const secret = getAdminSigningSecret(cfg, adminCreds);

  try {
    // 1. ADMIN LOGIN
    if (action === "login") {
      const inputUser = String(body.username || "").trim().toLowerCase();
      const inputPass = String(body.password || "");

      if (
        !safeEqualString(inputUser, adminCreds.user) ||
        !safeEqualString(inputPass, adminCreds.pass)
      ) {
        return res.status(401).json({
          ok: false,
          error: "Sai tài khoản hoặc mật khẩu Admin! Cấm kẻ giả mạo xâm nhập triều đình!"
        });
      }

      const adminToken = signToken(
        {
          role: "admin",
          u: adminCreds.user,
          exp: Date.now() + 12 * 60 * 60 * 1000 // 12 tiếng
        },
        secret
      );

      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({
        ok: true,
        adminToken,
        ...state
      });
    }

    // Verify Admin Bearer Token for all actions below
    const authHeader = req.headers.authorization || "";
    const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
    const adminPayload = verifyToken(bearer, secret);

    if (!adminPayload || adminPayload.role !== "admin") {
      return res.status(401).json({
        ok: false,
        error: "Phiên Admin đã hết hạn hoặc không hợp lệ. Vui lòng đăng nhập lại!"
      });
    }

    // 2. FETCH DASHBOARD STATE
    if (action === "dashboard") {
      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    // 3. UPDATE USER (RP, DisplayName, Avatar, Troll Title, Ban/Unban, Reset Password)
    if (action === "update_user") {
      const username = String(body.username || "").trim().toLowerCase();
      const rawUser = await redisCommand(cfg, ["GET", `iot:user:${username}`]);
      if (!rawUser) {
        return res.status(404).json({ ok: false, error: "Không tìm thấy người chơi này." });
      }

      const userObj = JSON.parse(rawUser);

      if (typeof body.displayName === "string" && body.displayName.trim().length >= 1) {
        userObj.displayName = body.displayName.trim().slice(0, 28);
      }
      if (typeof body.avatar === "string" && body.avatar.trim()) {
        userObj.avatar = body.avatar.trim().slice(0, 8);
      }
      if (typeof body.rp === "number" && !Number.isNaN(body.rp)) {
        userObj.rp = Math.max(0, Math.min(999999, Math.round(body.rp)));
      }
      if (typeof body.title === "string") {
        userObj.title = body.title.trim().slice(0, 32);
      }
      if (typeof body.banned === "boolean") {
        userObj.banned = body.banned;
        userObj.banReason = body.banned
          ? String(body.banReason || "Bị Admin phong ấn vì quá láo").trim().slice(0, 120)
          : "";
      }
      if (typeof body.newPassword === "string" && body.newPassword.length >= 3) {
        const salt = crypto.randomBytes(16).toString("hex");
        userObj.salt = salt;
        userObj.passHash = hashPassword(body.newPassword, salt);
      }

      userObj.updatedAt = Date.now();
      const pub = toPublicProfile(userObj);

      await redisPipeline(cfg, [
        ["SET", `iot:user:${username}`, JSON.stringify(userObj)],
        ["HSET", "iot:profiles", username, JSON.stringify(pub)]
      ]);

      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    // 4. DELETE USER
    if (action === "delete_user") {
      const username = String(body.username || "").trim().toLowerCase();
      await redisPipeline(cfg, [
        ["DEL", `iot:user:${username}`],
        ["HDEL", "iot:profiles", username]
      ]);
      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    // 5. SET GLOBAL BROADCAST (LOA PHƯỜNG TOÀN SERVER)
    if (action === "set_broadcast") {
      const text = String(body.text || "").trim().slice(0, 220);
      const style = ["fire", "info", "troll"].includes(body.style) ? body.style : "fire";

      if (!text) {
        await redisCommand(cfg, ["DEL", "iot:broadcast"]);
      } else {
        await redisCommand(cfg, [
          "SET",
          "iot:broadcast",
          JSON.stringify({ text, style, updatedAt: Date.now() })
        ]);
      }

      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    // 6. RESET SEASON (ĐƯA TOÀN SERVER VỀ 0 RP - CLONE 1)
    if (action === "reset_season") {
      const rawProfiles = await redisCommand(cfg, ["HGETALL", "iot:profiles"]);
      const profilesMap = parseRedisHash(rawProfiles);
      const usernames = Object.keys(profilesMap);

      if (usernames.length > 0) {
        const getCmds = usernames.map((u) => ["GET", `iot:user:${u}`]);
        const userRows = await redisPipeline(cfg, getCmds);
        const writeCmds = [];

        userRows.forEach((row, idx) => {
          const uname = usernames[idx];
          let uObj = null;
          try {
            uObj = row?.result ? JSON.parse(row.result) : profilesMap[uname];
          } catch {
            uObj = profilesMap[uname];
          }
          if (!uObj) return;
          uObj.rp = 0;
          uObj.matches = 0;
          uObj.totalCorrect = 0;
          uObj.totalQuestions = 0;
          uObj.bestStreak = 0;
          uObj.bestScore = 0;
          uObj.updatedAt = Date.now();
          const pub = toPublicProfile(uObj);
          writeCmds.push(["SET", `iot:user:${uname}`, JSON.stringify(uObj)]);
          writeCmds.push(["HSET", "iot:profiles", uname, JSON.stringify(pub)]);
        });

        if (writeCmds.length > 0) {
          await redisPipeline(cfg, writeCmds);
        }
      }

      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    // 7. OVERRIDE EXISTING QUESTION (1..240)
    if (action === "save_q_override") {
      const qId = Number(body.id);
      if (!Number.isInteger(qId) || qId < 1 || qId > 240) {
        return res.status(400).json({ ok: false, error: "ID câu hỏi gốc phải từ 1 đến 240." });
      }

      if (body.reset) {
        await redisCommand(cfg, ["HDEL", "iot:q_overrides", String(qId)]);
      } else {
        const qText = String(body.q || "").trim();
        const opts = Array.isArray(body.options) ? body.options.map((o) => String(o || "").trim()) : [];
        const ans = Number(body.answer);
        if (!qText || opts.length !== 4 || opts.some((o) => !o) || ans < 0 || ans > 3) {
          return res.status(400).json({ ok: false, error: "Vui lòng nhập đủ câu hỏi, 4 đáp án và đáp án đúng." });
        }
        const overrideObj = {
          id: qId,
          q: qText,
          options: opts,
          answer: ans,
          note: typeof body.note === "string" ? body.note.trim() : ""
        };
        await redisCommand(cfg, ["HSET", "iot:q_overrides", String(qId), JSON.stringify(overrideObj)]);
      }

      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    // 8. ADD OR UPDATE CUSTOM/TROLL QUESTION (ID >= 241)
    if (action === "save_custom_q") {
      const qText = String(body.q || "").trim();
      const clo = String(body.clo || "TROLL").trim().slice(0, 14);
      const group = ["CLO1", "CLO2", "CLO3", "CLO4", "CLO5"].includes(body.group) ? body.group : "CLO1";
      const opts = Array.isArray(body.options) ? body.options.map((o) => String(o || "").trim()) : [];
      const ans = Number(body.answer);
      const includeInRank = body.includeInRank !== false;

      if (!qText || opts.length !== 4 || opts.some((o) => !o) || ans < 0 || ans > 3) {
        return res.status(400).json({ ok: false, error: "Vui lòng nhập đủ câu hỏi, 4 đáp án và đáp án đúng." });
      }

      let qId = Number(body.id);
      if (!Number.isInteger(qId) || qId < 241) {
        const seq = await redisCommand(cfg, ["INCR", "iot:q_custom_seq"]);
        qId = 240 + Number(seq || 1);
      }

      const customObj = {
        id: qId,
        clo,
        group,
        q: qText,
        options: opts,
        answer: ans,
        includeInRank,
        isCustom: true
      };

      await redisCommand(cfg, ["HSET", "iot:q_custom", String(qId), JSON.stringify(customObj)]);
      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    // 9. DELETE CUSTOM QUESTION
    if (action === "delete_custom_q") {
      const qId = String(Number(body.id));
      await redisCommand(cfg, ["HDEL", "iot:q_custom", qId]);
      const state = await fetchFullAdminState(cfg);
      return res.status(200).json({ ok: true, ...state });
    }

    return res.status(400).json({ ok: false, error: "Unknown admin action" });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: "Lỗi máy chủ Admin: " + (err.message || "Unknown error")
    });
  }
};
