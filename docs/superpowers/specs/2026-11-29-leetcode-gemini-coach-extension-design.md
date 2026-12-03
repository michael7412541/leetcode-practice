# LeetCode Gemini Coach Chrome Extension — Design Document

**Date**: 2026-11-29  
**Location**: `chrome-extension/` (within `e:\leetcode practice`)  
**Target Platform**: Google Chrome (Manifest V3, Chrome 114+)

---

## 1. Intent & Why

刷 LeetCode 時最常遇到的兩個痛點：
1. **卡關時缺乏即時、脈絡完整的引導**：每次問 AI 都要手動複製題目、貼上寫到一半的程式碼和報錯訊息，打斷解題節奏。
2. **錯題與弱點分散、缺乏系統化歸納**：寫完當下知道錯在哪，但過幾天就忘記自己常在哪些觀念（例如邊界溢位、滑動視窗縮窗條件、DP 狀態定義、指標管理）反覆跌倒。

本專案打造一個 **Chrome 擴充功能（Manifest V3）**，在瀏覽器側邊欄即時監控 LeetCode 解題狀態，直接串接使用者的 **Gemini API** 提供隨問隨答的解題建議，並自動將每次卡關與提交錯誤歸納成「弱點統計與待加強觀念清單」。

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **零摩擦即時監控**：自動偵測目前 LeetCode 題目（標題、難度、標籤、題目敘述）、Monaco 編輯器即時程式碼、寫題有效計時，以及 Run / Submit 的結果（AC / WA / TLE / MLE / RE / CE 與測資錯誤細節）。
- **脈絡感知的 Gemini 教練**：在 Side Panel 直接提問，Gemini 自動取得當前題目、你的程式碼與最近一次報錯，提供不暴雷提示（預設）或詳細解析。
- **弱點與觀念自動整理**：每次失敗提交或手動觸發分析時，由 Gemini 萃取結構化弱點標籤與根因，累積成個人化的「弱點雷達」與「待加強觀念清單」。
- **選配連動現有戰情儀表板**：若本機 `localhost:8765`（`server.py`）有啟動，可一鍵或自動將刷題紀錄與弱點摘要同步至 `progress_state.json`。

### Non-Goals
- 不架設任何第三方後端伺服器或帳號登入系統；所有資料皆存在 `chrome.storage.local`（及選配本機 `server.py`）。
- 不自動幫使用者送出程式碼或繞過 LeetCode 機制。

### Anti-Goals
- **不直接爆雷完整 AC 程式碼**（除非使用者明確點選或要求完整解答），避免失去練習意義。
- **不破壞或遮擋 LeetCode 頁面排版**。

---

## 3. Constraints

- **Chrome Manifest V3**：不可使用遠端載入腳本；Service Worker 為事件驅動（可能休眠），狀態必須持久化於 `chrome.storage.local`。
- **LeetCode SPA 架構與隔離環境**：
  - LeetCode 使用 Next.js / React SPA 換頁，需監聽 URL 變化。
  - Content Script 處於 `ISOLATED` world，無法直接存取頁面上的 `window.monaco` 或攔截頁面發出的 `fetch`。必須透過注入 `MAIN` world 的 `page-bridge.js`，再以 `window.postMessage` 傳回 Content Script。
- **BYOK (Bring Your Own Key)**：使用者於設定頁填入自己的 Gemini API Key，直接呼叫 `https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`。

---

## 4. Approaches Considered

| 方案 | 說明 | 優缺點與取捨 |
|---|---|---|
| **路線一：Chrome Side Panel ＋ 頁面橋接監聽（採用）** | 使用 Chrome 原生 `sidePanel` API 在右側開啟獨立面板；透過 `MAIN` world `page-bridge.js` 讀取 Monaco 並攔截 Run/Submit 回應。 | **優點**：完全不遮擋 LeetCode 題目與編輯器、換頁不遺失對話、CSS 零衝突、不需手動複製程式碼。<br>**缺點**：需 Chrome 114+，且需處理 `MAIN` ↔ `ISOLATED` 跨環境通訊。 |
| **路線二：網頁內嵌浮動視窗** | 將懸浮視窗 DOM 直接注入 LeetCode 頁面。 | **優點**：不需開側邊欄。<br>**缺點**：極易遮擋程式碼、受 LeetCode 改版與 CSS 衝突影響、換頁狀態易重置。 |

---

## 5. System Architecture & File Structure

所有擴充功能檔案集中於 `chrome-extension/` 資料夾，方便使用者透過 Chrome「載入未封裝項目 (Load unpacked)」一鍵安裝：

```text
chrome-extension/
├── manifest.json              # MV3 設定檔 (sidePanel, storage, scripting, host_permissions)
├── icons/                     # 16/48/128 PNG 圖示（由現有 icon.svg 風格延伸或產生）
├── src/
│   ├── background.js          # Service Worker：狀態協調、Gemini API 呼叫、弱點儲存、localhost 同步
│   ├── content-script.js      # ISOLATED world：DOM 題目擷取、SPA 換頁偵測、活躍計時、訊息轉發
│   ├── page-bridge.js         # MAIN world：讀取 Monaco Editor、攔截 LeetCode Run/Submit fetch
│   ├── lib/
│   │   ├── gemini.js          # Gemini API 封裝（對話建議、錯誤診斷 JSON、弱點總結報告）
│   │   ├── weakness.js        # 弱點分類標準、統計聚合與優先排序邏輯（純函式，易於單元測試）
│   │   └── storage.js         # chrome.storage.local 讀寫封裝與 localhost:8765 同步合併邏輯
│   └── sidepanel/
│       ├── sidepanel.html     # Side Panel 三分頁介面
│       ├── sidepanel.css      # 深色戰術風格 UI（對齊現有儀表板美學）
│       └── sidepanel.js       # UI 互動、即時狀態渲染、Markdown/程式碼區塊顯示、對話邏輯
└── tests/                     # Node.js built-in test runner 單元測試
    ├── weakness.test.mjs
    └── gemini.test.mjs
```

---

## 6. Key Flows & Data Models

### 6.1 即時監控資料流
1. `page-bridge.js`（注入於 `document_start` 或由 `content-script.js` 注入，目標網域為 `https://leetcode.com/*`）：
   - 每 2 秒或編輯器內容變動時，透過 `window.monaco?.editor?.getModels()` 取得當前程式碼與語言（含備援 DOM 讀取）。
   - 包裝 `window.fetch`：區分 `Run`（`/problems/.*/interpret_solution/`）與 `Submit`（`/problems/.*/submit/`）以及後續輪詢 `/submissions/detail/.*/check/`，擷取 `status_msg`（Accepted / Wrong Answer / Time Limit Exceeded / Runtime Error / Compile Error）、`total_correct`、`total_testcases`、`last_testcase`、`expected_output`、`code_output`、`compile_error`、`runtime_error`。
2. `content-script.js`：
   - 擷取題目 `slug`、`title`、`difficulty`、`topicTags`、`descriptionText`（使用多組穩健 selector + fallback）。
   - 追蹤「有效解題時間」：偵測鍵盤/滑鼠/編輯器變動，若閒置超過 3 分鐘自動暫停計時，避免掛機灌水。
   - 若單題寫超過設定閾值（預設 15 分鐘）尚未 AC，發出 `stuck_warning` 狀態給 Side Panel 顯示溫馨提示。
3. `background.js`：
   - 維護 `currentProblem` 即時快照並廣播給 Side Panel。
   - **事件分流（設計決策）**：
     - **`Run`（試跑）失敗**：僅更新該題 `lastError` 與即時狀態，讓你在問 Gemini 時不用貼錯誤訊息，**不自動呼叫 Gemini 診斷、不寫入 `weaknessLogs`**，避免頻繁測試浪費 API 額度並污染弱點統計。
     - **`Submit`（正式提交）非 AC**：自動記錄到該題 Session，並（在有設定 API Key 時）背景呼叫 Gemini 進行結構化診斷，寫入 `weaknessLogs`。

### 6.2 現有戰情儀表板 (`localhost:8765`) 同步策略（設計決策）
- **嚴格不修改現有 `server.py`、`index.html`、`js/store.js`**，所有新程式集中於 `chrome-extension/`，確保現有儀表板與手機版 PWA 零風險。
- 同步時由 `background.js` 執行 `GET http://localhost:8765/api/state` → 保留所有現有欄位（`xp`、`streak`、`completedDays`、`masteredCards`、`solvedBugs` 等）→ 將插件的刷題摘要合併進 `studyLogs`、`problemOverrides`（若題目已存在）或 `customProblems`（若為新題目），更新 `updatedAt` 後再 `POST /api/state`。

### 6.3 Gemini API 串接設計 (`lib/gemini.js`)
- **預設模型**：`gemini-2.5-flash`（速度快、成本低），設定頁可切換為 `gemini-2.5-pro`。
- **三種專屬 Prompt 模式**：
  1. **互動教練模式 (`askCoach`)**：傳入 System Instruction（蘇格拉底式引導、繁體中文、針對使用者寫的語言給具體提示、不直接給完整解答除非明確要求）＋ 題目資訊 ＋ 當前程式碼 ＋ 最近錯誤測資 ＋ 對話歷史。
  2. **提交診斷模式 (`analyzeSubmission`)**：使用 Gemini `responseMimeType: "application/json"` 強制回傳結構化 JSON：
     ```json
     {
       "weaknessCategory": "邊界與溢位 | 演算法選型 | 複雜度/TLE | 資料結構實作 | 指標與記憶體 | 遞迴與DP狀態 | 題意理解",
       "conceptToStrengthen": "例如：單調佇列維持滑動視窗極值",
       "rootCause": "簡短一句話指出這段程式碼的具體問題",
       "actionableTip": "下一步具體修改建議（不暴雷完整答案）"
     }
     ```
  3. **弱點總整理報告 (`generateWeaknessReport`)**：彙整近期累積的錯題與弱點統計，產生一份可讀性高的「弱點診斷與 3 個優先補強觀念」報告。

### 6.4 儲存結構 (`chrome.storage.local`)
- `settings`: `{ apiKey, model, coachStyle: "hint" | "direct", stuckThresholdMin: 15, syncLocalServer: true, serverUrl: "http://localhost:8765" }`
- `weaknessLogs`: `Array<{ id, timestamp, slug, title, difficulty, language, verdict, weaknessCategory, conceptToStrengthen, rootCause, actionableTip }>`
- `problemSessions`: `Record<slug, { title, difficulty, tags, totalActiveSec, attempts, lastVerdict, lastError, chatHistory }>`

---

## 7. Error Handling & Edge Cases

- **未設定 API Key**：Side Panel 頂部顯示明顯引導條，點擊跳轉「設定」分頁填入。
- **Gemini API 錯誤（401/403 Key 無效、429 額度限制、網路斷線）**：清楚顯示中文錯誤訊息與重試按鈕，不讓 UI 卡死。
- **LeetCode DOM 改版或 Monaco 尚未就緒**：`page-bridge.js` 與 `content-script.js` 採多重備援（Monaco API → `.view-lines` DOM 文字），抓不到時降級顯示「等待編輯器載入」並允許使用者手動貼上程式碼提問。
- **`localhost:8765` 未啟動**：同步採靜默容錯（fire-and-forget + 狀態顯示「本機伺服器未連線，已存於 Chrome 本機」），完全不影響插件核心功能。

---

## 8. Verification Plan

1. **自動化單元測試（`node --test`）**：
   - 測試 `weakness.js` 的弱點聚合、排序、去重與統計計算。
   - 測試 `gemini.js` 的 Prompt 組裝、JSON 回應解析與錯誤處理（使用 mock fetch）。
2. **Manifest 與靜態檢查**：
   - 驗證 `manifest.json` 欄位完整、所有宣告的檔案路徑與圖示皆存在。
   - 使用 `node --check` 檢查所有 JS 檔案語法無誤。
3. **實際使用指引**：提供清楚的 Chrome `chrome://extensions` 載入步驟與測試流程。
