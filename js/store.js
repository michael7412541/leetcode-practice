// Shared State, Dual-Plan Progress & Honest No-AI Elo Calibration Engine
(function () {
  const STORAGE_KEY = "michael_algoquest_state_v1";

  const LEVEL_TITLES = [
    { minLv: 1, title: "指標見習生 (Pointer Novice)" },
    { minLv: 3, title: "陣列守衛者 (Bounds Guardian)" },
    { minLv: 5, title: "雙指標獵人 (Two-Pointer Ranger)" },
    { minLv: 8, title: "uthash 劍士 (Hash Blademaster)" },
    { minLv: 12, title: "樹狀陣列領主 (Fenwick Lord)" },
    { minLv: 16, title: "無溢位聖騎士 (64-bit Paladin)" },
    { minLv: 20, title: "純 C 演算法宗師 (Pure-C Grandmaster)" }
  ];

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function defaultState() {
    return {
      xp: 120,
      streak: 1,
      lastStudyDate: todayStr(),
      activePlan: "foundation",      // "foundation" (打底母題階梯課表) | "boss" (20題舊錯題進階課表)
      foundationDays: {},            // { "1": true, ... }
      completedDays: {},             // { "1": true, ... } (for boss plan)
      assessment: {},                // { "121": "solo_1" | "solo_multi" | "hinted" | "peeked" }
      problemOverrides: {},          // { "3718": { status, independence, userNote, updatedAt } }
      customProblems: [],
      masteredCards: {},
      solvedBugs: {},
      studyLogs: [
        { date: todayStr(), minutes: 20, note: "校準無 AI 獨立實力基準（1420 分）並啟用階梯式母題打底課表" }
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
        if (!parsed.activePlan) state.activePlan = "foundation";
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
        if (!remote.activePlan) state.activePlan = "foundation";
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
    state.streak = diffDays === 1 ? (state.streak || 1) + 1 : 1;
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
    const merged = base.map((p) => Object.assign({}, p, state.problemOverrides[p.id] || {}));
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
      state.xp = (state.xp || 0) + 45;
    }
    saveLocal();
  }

  function addCustomProblem(prob) {
    touchStreak();
    state.customProblems = state.customProblems || [];
    state.customProblems.unshift(Object.assign({
      id: Number(prob.id) || Date.now(),
      title: prob.title || "Custom Problem",
      titleZh: prob.titleZh || prob.title || "自訂題目",
      slug: (prob.title || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      difficulty: prob.difficulty || "Medium",
      elo: Number(prob.elo) || 1500,
      status: prob.status || "attempted",
      attempts: Number(prob.attempts) || 1,
      lastResult: prob.lastResult || "Wrong Answer",
      lastDate: todayStr(),
      week: Number(prob.week) || 1,
      category: prob.category || "自主練習",
      statement: prob.statement || "",
      rootCause: prob.rootCause || "",
      cTip: prob.cTip || ""
    }, prob));
    state.xp = (state.xp || 0) + 20;
    saveLocal();
  }

  function setActivePlan(planName) {
    state.activePlan = planName === "boss" ? "boss" : "foundation";
    saveLocal();
  }

  function togglePlanDay(planType, dayNum) {
    touchStreak();
    const mapKey = planType === "boss" ? "completedDays" : "foundationDays";
    state[mapKey] = state[mapKey] || {};
    const cur = !!state[mapKey][dayNum];
    state[mapKey][dayNum] = !cur;
    if (!cur) state.xp = (state.xp || 0) + 35;
    saveLocal();
  }

  function toggleDay(dayNum) {
    togglePlanDay(state.activePlan || "foundation", dayNum);
  }

  function recordAssessment(probId, grade) {
    touchStreak();
    state.assessment = state.assessment || {};
    const isNew = !state.assessment[probId];
    state.assessment[probId] = grade; // "solo_1" | "solo_multi" | "hinted" | "peeked"
    if (isNew) state.xp = (state.xp || 0) + 25;
    saveLocal();
  }

  // Honest No-AI Elo Estimator
  // Starts at calibrated honest baseline 1420 (range 1350-1480 after discounting AI-assisted solves),
  // then dynamically adjusts using benchmark assessment results + foundation days completed!
  function getEstimatedElo() {
    const BASELINE = 1420;
    const bench = (window.LEETCODE_INITIAL_DATA && window.LEETCODE_INITIAL_DATA.assessmentIds) || [];
    const probs = getProblems();
    const assess = state.assessment || {};

    let testedCount = 0;
    let deltaSum = 0;

    bench.forEach((id) => {
      const g = assess[id];
      if (!g) return;
      testedCount++;
      const p = probs.find((x) => Number(x.id) === Number(id));
      const pElo = (p && p.elo) || 1450;

      // Performance implied rating for this single benchmark item
      let perf = BASELINE;
      if (g === "solo_1") perf = pElo + 90;
      else if (g === "solo_multi") perf = pElo + 25;
      else if (g === "hinted") perf = pElo - 55;
      else if (g === "peeked") perf = Math.min(BASELINE - 40, pElo - 140);

      deltaSum += (perf - BASELINE);
    });

    let est = BASELINE;
    if (testedCount > 0) {
      // Blend baseline with empirical blind-test average
      const avgPerf = BASELINE + (deltaSum / testedCount);
      const weight = Math.min(0.85, testedCount * 0.12);
      est = Math.round(BASELINE * (1 - weight) + avgPerf * weight);
    }

    // Add steady growth from completed Foundation & Boss days (+4 Elo per foundation day, +6 per conquered boss)
    const fDays = Object.values(state.foundationDays || {}).filter(Boolean).length;
    const bDays = Object.values(state.completedDays || {}).filter(Boolean).length;
    est += fDays * 4 + bDays * 5;

    est = Math.max(1220, Math.min(2150, est));

    let tierLabel = "基礎打底期（Easy 穩定 / 基礎 Medium 起步）";
    if (est >= 1850) tierLabel = "Knight 級（已達 Google SWE 演算法穩健線）";
    else if (est >= 1700) tierLabel = "進階實戰期（可挑戰外商硬體底層與虛擬週賽 3 題）";
    else if (est >= 1550) tierLabel = "軟韌面試達標線（台灣一線 IC 廠／系統軟韌可實戰上場）";

    return {
      elo: est,
      testedCount,
      totalBench: bench.length,
      tierLabel,
      gapToFirmware: Math.max(0, 1550 - est),
      gapToGoogle: Math.max(0, 1850 - est)
    };
  }

  function rateFlashcard(cardId, score) {
    touchStreak();
    const prev = state.masteredCards[cardId];
    state.masteredCards[cardId] = score;
    state.xp = (state.xp || 0) + (score === 2 && prev !== 2 ? 15 : 5);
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
      note: note || "完成每日 60 分鐘無 AI 獨立刷題訓練"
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
    setActivePlan,
    togglePlanDay,
    toggleDay,
    recordAssessment,
    getEstimatedElo,
    rateFlashcard,
    recordBugSolved,
    logStudySession,
    addXP,
    exportJSON,
    importJSON,
    todayStr
  };
})();
