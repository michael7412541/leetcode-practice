# LeetCode 戰情追蹤儀表板 ＆ AlgoQuest 手機觀念闖關 App

專為 LeetCode 帳號 **`michael7412541`**（純 C 解題 374 題、20 題待擊破 Attempted 錯題）量身打造。

## 快速啟動方式

### 方式一：支援「電腦 ↔ 手機 Wi-Fi 雙向同步 ＋ 安裝手機 PWA App」（推薦）
1. 直接雙擊執行 **`start_server.bat`**（或在終端機執行 `python server.py`）。
2. 電腦瀏覽器會自動開啟 **`http://localhost:8765/index.html`**（電腦版進度追蹤儀表板）。
3. 讓手機連上與電腦**同一個 Wi-Fi**，開啟終端機或網頁「📱 手機闖關 App ＆ 同步」分頁中顯示的區域網路網址（例如 `http://192.168.x.x:8765/mobile.html`）。
4. **安裝到手機主畫面**：
   - **iOS (Safari)**：點擊下方「分享」按鈕 → **「加入主畫面」**。
   - **Android (Chrome)**：點擊右上角選單 → **「安裝應用程式 / 加到主畫面」**。
5. 所有打卡、XP、錯題狀態與復盤筆記都會即時自動儲存於 `progress_state.json`！

### 方式二：免啟動伺服器直接開啟
- 電腦版：直接雙擊開啟 `index.html`
- 手機預覽版：直接雙擊開啟 `mobile.html`
- 進度將自動儲存於瀏覽器 `localStorage`，並可透過電腦版介面匯出／匯入 `.json` 備份檔。

## 檔案結構
- `index.html`：電腦版進度追蹤儀表板（含弱點雷達、20 題錯題本、4 週每日 1 小時課表、純 C 軍火庫、三段式 60 分鐘計時器）
- `mobile.html`：手機版「AlgoQuest 演算法地下城」（含互動決策選單、C 語言抓蟲快打、3D 觀念翻牌、Boss 破關秘笈）
- `data/leetcode_data.js`：從你的 LeetCode 帳號同步之真實題庫、錯誤根因與課表資料
- `js/store.js`：跨頁面狀態管理、等級經驗值系統與伺服器自動同步引擎
- `server.py` / `start_server.bat`：零相依套件 Python 區域網路同步與 PWA 伺服器
