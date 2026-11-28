// Shared State & Sync Engine for Desktop Dashboard + Mobile RPG App
(function () {
  const STORAGE_KEY = "michael_algoquest_state_v1";

  const LEVEL_TITLES = [
    { minLv: 1, title: "指標見習生 (Pointer Novice)" },
    { minLv: 3, title: "陣列守衛者 (Bounds Guardian)" },
    { minLv: 5, title: "uthash 劍士 (Hash Blademaster)" },
    { minLv: 8, title: "前綴魔導師 (Prefix Arcanist)" },
    { minLv: 12, title: "樹狀陣列領主 (Fenwick Lord)" },
    { minLv: 16, title: "無溢位聖騎士 (64-bit Paladin)" },
    { minLv: 20, title: "純 C 演算法宗師 (Pure-C Grandmaster)" }
  ];

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      xp: 120,
      streak: 1,
      lastStudyDate: todayStr(),
      completedDays: {},       // { "1": true, ... }
      problemOverrides: {},    // { "3718": { status: "conquered", userNote: "...", updatedAt: "..." } }
      customProblems: [],      // [{ id, title, slug, difficulty, status, category, rootCause, cTip, lastResult }]
      masteredCards: {},       // { "fc1": 2 } (0=again, 1=good, 2=mastered)
      solvedBugs: {},          // { "bug1": true }
      studyLogs: [             // [{ date, minutes, note }]
        { date: todayStr(), minutes: 20, note: "系統初始化：完成 LeetCode 374 題與 20 題錯題診斷匯入" }
      ],
      updatedAt: Date.now()
    };
  }

  let state = defaultState();
  const listeners = [];

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = Object.assign(defaultState(), parsed);
      }
    } catch (e) {
      console.warn("Failed to parse localStorage state:", e);
    }
  }

  function saveLocal() {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Failed to save localStorage:", e);
    }
    syncToServer();
    notify();
  }

  let syncTimer = null;
  function syncToServer() {
    if (!location.protocol.startsWith("http")) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      fetch("/api/state", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      }).catch(() => {});
    }, 300);
  }

  async function pullFromServer() {
    if (!location.protocol.startsWith("http")) return false;
    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (!res.ok) return false;
      const remote = await res.json();
      if (remote && remote.updatedAt && remote.updatedAt >= (state.updatedAt || 0)) {
        state = Object.assign(defaultState(), remote);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        notify();
        return true;
      } else if (state.updatedAt) {
        syncToServer();
      }
    } catch (_) {}
    return false;
  }

  function notify() {
    listeners.forEach((fn) => {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  function touchStreak() {
    const today = todayStr();
    if (state.lastStudyDate === today) return;
    const prev = new Date(state.lastStudyDate + "T00:00:00");
    const cur = new Date(today + "T00:00:00");
    const diffDays = Math.round((cur - prev) / 86400000);
    if (diffDays === 1) {
      state.streak = (state.streak || 1) + 1;
    } else if (diffDays > 1) {
      state.streak = 1;
    }
    state.lastStudyDate = today;
  }

  function addXP(amount) {
    touchStreak();
    state.xp = Math.max(0, (state.xp || 0) + amount);
    saveLocal();
  }

  function getLevelInfo() {
    const xp = state.xp || 0;
    const level = Math.floor(xp / 100) + 1;
    const currentLevelXp = xp % 100;
    let title = LEVEL_TITLES[0].title;
    for (const item of LEVEL_TITLES) {
      if (level >= item.minLv) title = item.title;
    }
    return { level, xp, currentLevelXp, nextLevelXp: 100, title };
  }

  function getProblems() {
    const base = (window.LEETCODE_INITIAL_DATA && window.LEETCODE_INITIAL_DATA.problems) || [];
    const merged = base.map((p) => {
      const ov = state.problemOverrides[p.id] || {};
      return Object.assign({}, p, ov);
    });
    return merged.concat(state.customProblems || []);
  }

  function updateProblem(id, patch) {
    touchStreak();
    const isCustomIdx = (state.customProblems || []).findIndex((p) => String(p.id) === String(id));
    const prevStatus = (getProblems().find((p) => String(p.id) === String(id)) || {}).status;

    if (isCustomIdx >= 0) {
      state.customProblems[isCustomIdx] = Object.assign({}, state.customProblems[isCustomIdx], patch, {
        updatedAt: todayStr()
      });
    } else {
      state.problemOverrides[id] = Object.assign({}, state.problemOverrides[id] || {}, patch, {
        updatedAt: todayStr()
      });
    }

    if (patch.status === "conquered" && prevStatus !== "conquered") {
      state.xp = (state.xp || 0) + 50;
    }
    saveLocal();
  }

  function addCustomProblem(prob) {
    touchStreak();
    state.customProblems = state.customProblems || [];
    state.customProblems.unshift(Object.assign({
      id: Number(prob.id) || Date.now(),
      title: prob.title || "Custom Problem",
      slug: (prob.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      difficulty: prob.difficulty || "Medium",
      status: prob.status || "attempted",
      attempts: Number(prob.attempts) || 1,
      lastResult: prob.lastResult || "Wrong Answer",
      lastDate: todayStr(),
      week: Number(prob.week) || 1,
      category: prob.category || "自訂紀錄",
      rootCause: prob.rootCause || "",
      cTip: prob.cTip || ""
    }, prob));
    state.xp = (state.xp || 0) + 20;
    saveLocal();
  }

  function toggleDay(dayNum) {
    touchStreak();
    const cur = !!state.completedDays[dayNum];
    state.completedDays[dayNum] = !cur;
    if (!cur) state.xp = (state.xp || 0) + 35;
    saveLocal();
  }

  function rateFlashcard(cardId, score) {
    touchStreak();
    const prev = state.masteredCards[cardId];
    state.masteredCards[cardId] = score;
    if (score === 2 && prev !== 2) {
      state.xp = (state.xp || 0) + 15;
    } else {
      state.xp = (state.xp || 0) + 5;
    }
    saveLocal();
  }

  function recordBugSolved(bugId, bonusXp) {
    touchStreak();
    const firstTime = !state.solvedBugs[bugId];
    state.solvedBugs[bugId] = true;
    state.xp = (state.xp || 0) + (firstTime ? (bonusXp || 25) : 8);
    saveLocal();
  }

  function logStudySession(minutes, note) {
    touchStreak();
    state.studyLogs = state.studyLogs || [];
    state.studyLogs.unshift({
      date: todayStr(),
      minutes: Number(minutes) || 60,
      note: note || "完成每日 60 分鐘專注刷題訓練"
    });
    state.xp = (state.xp || 0) + Math.round((Number(minutes) || 60) * 1.2);
    saveLocal();
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    state = Object.assign(defaultState(), parsed, { updatedAt: Date.now() });
    saveLocal();
  }

  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      loadLocal();
      notify();
    }
  });

  loadLocal();
  pullFromServer();

  window.AlgoStore = {
    getState: () => state,
    subscribe: (fn) => listeners.push(fn),
    pullFromServer,
    getLevelInfo,
    getProblems,
    updateProblem,
    addCustomProblem,
    toggleDay,
    rateFlashcard,
    recordBugSolved,
    logStudySession,
    addXP,
    exportJSON,
    importJSON,
    todayStr
  };
})();
