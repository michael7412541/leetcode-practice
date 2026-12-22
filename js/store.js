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
      activePlan: "month2",          // "foundation" | "month2" | "boss"
      foundationDays: {},            // { "1": true, ... }
      month2Days: {},                // { "1": true, ... } (第二個月 1750+ 衝刺計畫)
      completedDays: {},             // { "1": true, ... } (for boss plan)
      roadmapGrades: {},             // { "month2_5": "solo_1", ... } (自評等級同步計分)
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
        if (!parsed.activePlan) state.activePlan = "month2";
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
        if (!remote.activePlan) state.activePlan = "month2";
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
    if (planName === "boss" || planName === "month2" || planName === "foundation") {
      state.activePlan = planName;
    } else {
      state.activePlan = "month2";
    }
    saveLocal();
  }

  function togglePlanDay(planType, dayNum) {
    touchStreak();
    const mapKey = planType === "boss" ? "completedDays" : planType === "month2" ? "month2Days" : "foundationDays";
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

  function recordRoadmapGrade(planType, dayNum, probId, grade, isCustom) {
    touchStreak();
    state.roadmapGrades = state.roadmapGrades || {};
    const key = `${planType}_${dayNum}`;
    const wasNew = !state.roadmapGrades[key];
    state.roadmapGrades[key] = grade;

    if (!isCustom && probId) {
      state.assessment = state.assessment || {};
      state.assessment[probId] = grade;
    }

    const mapKey = planType === "boss" ? "completedDays" : planType === "month2" ? "month2Days" : "foundationDays";
    state[mapKey] = state[mapKey] || {};
    if (!state[mapKey][dayNum]) {
      state[mapKey][dayNum] = true;
      state.xp = (state.xp || 0) + 35;
    } else if (wasNew) {
      state.xp = (state.xp || 0) + 15;
    }
    saveLocal();
  }

  // True Elo / Bradley-Terry Maximum-Likelihood Estimator
  // Includes both Blind Assessment benchmarks and any graded Roadmap problems!
  function getEstimatedElo() {
    const PRIOR_ELO = 1500;
    const PRIOR_WEIGHT = 1.4;
    const bench = (window.LEETCODE_INITIAL_DATA && window.LEETCODE_INITIAL_DATA.assessmentIds) || [];
    const probs = getProblems();
    const assess = state.assessment || {};
    const rGrades = state.roadmapGrades || {};

    const SCORE_MAP = {
      solo_1: 0.90,
      solo_multi: 0.72,
      hinted: 0.36,
      peeked: 0.08
    };

    const items = [];
    const seenProbIds = new Set();

    // 1. All graded problems in state.assessment (covers both Blind Test & Roadmap problem days)
    Object.keys(assess).forEach((id) => {
      const g = assess[id];
      if (!g || SCORE_MAP[g] === undefined) return;
      seenProbIds.add(String(id));
      const p = probs.find((x) => Number(x.id) === Number(id));
      items.push({ d: (p && p.elo) || 1550, s: SCORE_MAP[g] });
    });

    // 2. Any custom Daily / Virtual Contest days graded on the Roadmap
    Object.keys(rGrades).forEach((key) => {
      const g = rGrades[key];
      if (!g || SCORE_MAP[g] === undefined) return;
      if (key === "month2_5") items.push({ d: 1650, s: SCORE_MAP[g] });       // Medium Daily blind test
      else if (key === "month2_21") items.push({ d: 1800, s: SCORE_MAP[g] }); // Virtual Contest
    });

    const testedBenchCount = bench.filter((id) => !!assess[id]).length;

    let est = 1480;
    if (items.length > 0) {
      let lo = 1150, hi = 2480;
      for (let iter = 0; iter < 34; iter++) {
        const mid = (lo + hi) / 2;
        let diff = PRIOR_WEIGHT * (0.5 - 1 / (1 + Math.pow(10, (PRIOR_ELO - mid) / 400)));
        for (const it of items) {
          const exp = 1 / (1 + Math.pow(10, (it.d - mid) / 400));
          diff += (it.s - exp);
        }
        if (diff > 0) lo = mid;
        else hi = mid;
      }
      est = Math.round((lo + hi) / 2);
    }

    const fDays = Object.values(state.foundationDays || {}).filter(Boolean).length;
    const m2Days = Object.values(state.month2Days || {}).filter(Boolean).length;
    const bDays = Object.values(state.completedDays || {}).filter(Boolean).length;
    est += fDays * 3 + m2Days * 4 + bDays * 4;
    est = Math.max(1200, Math.min(2450, est));

    let tierLabel = "銅牌打底級（待完成盲測校準）";
    if (est >= 2100) tierLabel = "鑽石 Guardian 級（全站前 5% 宗師水準）";
    else if (est >= 1850) tierLabel = "白金 Knight 級（已達 Google SWE 演算法穩健線）";
    else if (est >= 1700) tierLabel = "金牌 1700+ 實戰級（外商硬體底層／週賽 3 題水準）";
    else if (est >= 1550) tierLabel = "銀牌軟韌達標級（台灣一線 IC 廠／系統軟韌實戰線）";
    else if (est >= 1400) tierLabel = "銅牌進階期（基礎母題成形，往軟韌線邁進中）";

    return {
      elo: est,
      testedCount: testedBenchCount,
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
    recordRoadmapGrade,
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
