// Auto-generated baseline from LeetCode profile: michael7412541 (2026-11-27)
window.LEETCODE_INITIAL_DATA = {
  profile: {
    username: "michael7412541",
    profileUrl: "https://leetcode.com/u/michael7412541/",
    rank: 372458,
    totalSolved: 374,
    totalProblems: 4124,
    beatsPercent: 98.2,
    easySolved: 136,
    easyTotal: 978,
    mediumSolved: 222,
    mediumTotal: 2152,
    hardSolved: 16,
    hardTotal: 994,
    attemptingCount: 20,
    totalSubmissions: 1276,
    acceptanceRate: 44.2,
    activeDaysPastYear: 180,
    submissionsPastYear: 843,
    maxStreak: 12,
    primaryLanguage: "C (100%)",
    recentMonthSummary: "2026 年 11 月已解 34 題（Easy 7 / Medium 26 / Hard 1）",
    syncedAt: "2026-11-27"
  },

  topicSkills: {
    fundamental: [
      { name: "Array", count: 197, target: 220, tag: "主力強項" },
      { name: "String", count: 65, target: 80, tag: "注意邊界" },
      { name: "Sorting", count: 42, target: 55, tag: "穩定" },
      { name: "Stack", count: 40, target: 50, tag: "穩定" },
      { name: "Two Pointers", count: 38, target: 55, tag: "注意越界" },
      { name: "Linked List", count: 35, target: 45, tag: "結合Hash" },
      { name: "Matrix", count: 32, target: 40, tag: "穩定" },
      { name: "Simulation", count: 14, target: 25, tag: "待補強" }
    ],
    intermediate: [
      { name: "Depth-First Search", count: 67, target: 80, tag: "主力強項" },
      { name: "Tree / Binary Tree", count: 55, target: 70, tag: "注意溢位" },
      { name: "Hash Table", count: 55, target: 85, tag: "C容器痛點" },
      { name: "Breadth-First Search", count: 50, target: 65, tag: "穩定" },
      { name: "Math / Modulo", count: 47, target: 65, tag: "同餘易錯" },
      { name: "Binary Search", count: 39, target: 60, tag: "補二分答案" },
      { name: "Greedy", count: 27, target: 45, tag: "需證不變量" }
    ],
    advanced: [
      { name: "Dynamic Programming", count: 58, target: 80, tag: "注意0邊界" },
      { name: "Union-Find", count: 15, target: 25, tag: "不錯" },
      { name: "Monotonic Stack", count: 14, target: 25, tag: "不錯" },
      { name: "Backtracking", count: 13, target: 25, tag: "可加強" },
      { name: "Divide and Conquer", count: 12, target: 20, tag: "可加強" },
      { name: "Monotonic Queue", count: 4, target: 15, tag: "核心弱點" },
      { name: "Topological Sort", count: 4, target: 12, tag: "待擴充" },
      { name: "Shortest Path / Graph", count: 3, target: 15, tag: "核心弱點" },
      { name: "Fenwick / Segment Tree", count: 0, target: 10, tag: "急需建立模板" }
    ]
  },

  weaknesses: [
    {
      id: "w1",
      title: "純 C 缺內建容器導致退化 O(N²) TLE",
      severity: "critical",
      score: 35,
      affectedProblems: ["#307", "#2333", "#3217", "#3756", "#220"],
      summary: "遇到大值域查找、動態區間和或高頻率更新時，因 C 無 STL Map/Heap/BIT 而退回雙層迴圈線性掃描。",
      prescription: "掌握 LeetCode C 內建的 uthash.h 雜湊表，並熟記 15 行 Fenwick Tree (BIT) 與「對答案二分搜」削峰填谷法。"
    },
    {
      id: "w2",
      title: "靜態陣列開太小與指標越界 (RE / ASan)",
      severity: "high",
      score: 48,
      affectedProblems: ["#3718", "#443", "#1573"],
      summary: "習慣寫死 int hash[100] 未對齊題目上界（造成 index 100 out of bounds），或雙指標先讀 s[i+1] 再判 i+1 < n。",
      prescription: "送出前必讀 Constraints 開設 MAXN + 5，所有陣列索引存取前強制確認 0 <= idx < size。"
    },
    {
      id: "w3",
      title: "整數溢位與極端邊界測資 (0、負數、INT_MIN)",
      severity: "high",
      score: 52,
      affectedProblems: ["#862", "#662", "#494", "#29", "#1573"],
      summary: "Prefix Sum 未用 long long、二元樹節點 2*idx 溢位、DP 漏掉含 0 元素翻倍、全 0 字串與 INT_MIN 溢位。",
      prescription: "累加與乘法一律預設 long long；寫完先手跑 4 組極端測資：全 0、含負數、單一元素、最大上界。"
    },
    {
      id: "w4",
      title: "前綴和 + Hash 狀態映射 ＆ 置換環分解",
      severity: "medium",
      score: 45,
      affectedProblems: ["#525", "#1477", "#1497", "#3551"],
      summary: "子陣列條件題未轉化為 Prefix State + Hash，C 負數取模未修正為 ((x%k)+k)%k；最少交換排序誤用貪心而非置換環。",
      prescription: "建立「前綴狀態首次/最新位置表」模板，並用 qsort 結構體 + Visited 找環解 Minimum Swaps。"
    },
    {
      id: "w5",
      title: "位元運算性質與組合數溢出截斷",
      severity: "medium",
      score: 50,
      affectedProblems: ["#201", "#137", "#3518", "#5"],
      summary: "區間 AND 共同前綴、位元計數狀態機不熟；字典序第 k 小排列誤用輪轉而非多項式組合計數。",
      prescription: "補強 Brian Kernighan 位元消去法、32-bit 逐位統計模板，以及組合數 min(ans, k+1) 防溢位計數法。"
    }
  ],

  problems: [
    {
      id: 3718,
      title: "Smallest Missing Multiple of K",
      slug: "smallest-missing-multiple-of-k",
      difficulty: "Easy",
      status: "attempted",
      attempts: 2,
      lastResult: "Runtime Error",
      lastDate: "2026-08-25",
      week: 1,
      category: "C 陣列邊界與 Hash",
      rootCause: "宣告 int hash[100] 並存取 hash[nums[i]/k]，當 nums[i]=100, k=1 時觸發 index 100 out of bounds。",
      cTip: "先看 Constraints！若 nums[i] <= 100，商最大為 100，陣列至少要開 bool seen[105] = {false}，且只標記 nums[i] % k == 0 的商（且商 <= n+1 即可，因為答案必在 (n+1)*k 以內！）。"
    },
    {
      id: 3471,
      title: "Find the Largest Almost Missing Integer",
      slug: "find-the-largest-almost-missing-integer",
      difficulty: "Easy",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-08-19",
      week: 1,
      category: "邊界特判 (k=1 vs k=n)",
      rootCause: "忽略 k == 1（每個元素獨立成子陣列，找只出現 1 次的最大值）與 k == n（整個陣列只有 1 個子陣列，直接回傳陣列最大值）的特例。",
      cTip: "分三種情況特判：1) k == n 回傳 max(nums)；2) k == 1 回傳 freq[x]==1 的最大 x；3) 1 < k < n 時只有首尾 nums[0] 與 nums[n-1] 可能只出現在 1 個長度 k 子陣列中！"
    },
    {
      id: 599,
      title: "Minimum Index Sum of Two Lists",
      slug: "minimum-index-sum-of-two-lists",
      difficulty: "Easy",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2025-05-28",
      week: 1,
      category: "C 字串雜湊 / 並列最小值",
      rootCause: "最小索引和可能有多個並列餐廳，更新 minSum 時未正確重置回傳陣列長度 *returnSize，或字串比較邊界有誤。",
      cTip: "發現 sum < minSum 時將 *returnSize = 0 再寫入；sum == minSum 時直接追加，也可以練習用 uthash 存字串 key (HASH_ADD_KEYPTR)。"
    },
    {
      id: 3217,
      title: "Delete Nodes From Linked List Present in Array",
      slug: "delete-nodes-from-linked-list-present-in-array",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-02-27",
      week: 1,
      category: "C 容器替換 (O(1) Lookup)",
      rootCause: "對每個 Linked List 節點線性掃描 nums 陣列導致 O(N*M) TLE（N, M <= 10^5）。",
      cTip: "nums[i] <= 10^5！在 C 中直接宣告 bool removeSet[100005] = {false}; 預處理 O(N)，再用 Dummy Head 單趟 O(M) 刪除節點即可 0~5ms 過關。"
    },
    {
      id: 1497,
      title: "Check If Array Pairs Are Divisible by k",
      slug: "check-if-array-pairs-are-divisible-by-k",
      difficulty: "Medium",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2021-11-15",
      week: 1,
      category: "C 負數同餘取模",
      rootCause: "C 語言的負數取模 -3 % 5 為 -3，直接當陣列索引或配對 k - rem 會出錯；另外忽略 rem == 0（以及 k 為偶數時 rem == k/2）必須出現偶數次。",
      cTip: "標準正餘數公式：int r = ((x % k) + k) % k; 統計 freq[0..k-1] 後檢查 freq[0] % 2 == 0，且對 1 <= r < k 皆有 freq[r] == freq[k - r]。"
    },
    {
      id: 5,
      title: "Longest Palindromic Substring",
      slug: "longest-palindromic-substring",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-07-01",
      week: 1,
      category: "雙指標中心擴展與字串結尾",
      rootCause: "偶數長度迴文漏判，或 C 語言回傳子字串時漏補結尾 '\\0' 字元。",
      cTip: "寫一個 expand(s, n, L, R) 函式，對每個 i 同時跑 expand(i, i)（奇數）與 expand(i, i+1)（偶數），最後 malloc(maxLen + 1) 並填 ans[maxLen] = '\\0'。"
    },
    {
      id: 525,
      title: "Contiguous Array",
      slug: "contiguous-array",
      difficulty: "Medium",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2025-05-16",
      week: 2,
      category: "Prefix Sum + Hash 偏移表",
      rootCause: "把 0 視為 -1 後，前綴和範圍在 [-n, n]，在 C 陣列映射偏移 +n 時忘記初始化 firstPos[0 + n] = -1（處理從 index 0 開始的合法區間）。",
      cTip: "配置 int first[2 * n + 1]，全部初始化為 -2，設定 first[n] = -1；只記錄每個 prefix + n 第一次出現的位置，不覆蓋！"
    },
    {
      id: 1477,
      title: "Find Two Non-overlapping Sub-arrays Each With Target Sum",
      slug: "find-two-non-overlapping-sub-arrays-each-with-target-sum",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-09-27",
      week: 2,
      category: "滑動視窗 + 前綴最小長度 DP",
      rootCause: "貪心先挑最短的一段可能會切斷更優的兩段組合（例如重疊區間問題）。",
      cTip: "nums[i] > 0 可用雙指標 Sliding Window 找所有和為 target 的區間 [L, R]！同時維護 best[i] = index i 之前最短合法子陣列長度，答案即 min(ans, (R - L + 1) + best[L - 1])。"
    },
    {
      id: 3551,
      title: "Minimum Swaps to Sort by Digit Sum",
      slug: "minimum-swaps-to-sort-by-digit-sum",
      difficulty: "Medium",
      status: "attempted",
      attempts: 4,
      lastResult: "Wrong Answer",
      lastDate: "2026-10-17",
      week: 2,
      category: "排序結構體 + 置換環分解",
      rootCause: "Sub#1 交換 nums 忘記同步交換 digit[]；Sub#4 在 digitSum 相同時（如 [41, 48, 48]）tie-breaker 處理有誤且 O(N²) 選擇交換失敗。",
      cTip: "定義 struct Node { int val, dsum, origIdx; }; 用 qsort 先比 dsum 再比 val（別用 a-b 防溢位！），再用 visited[] 找置換環，每個大小 len 的環累加 (len - 1) 次交換！"
    },
    {
      id: 1573,
      title: "Number of Ways to Split a String",
      slug: "number-of-ways-to-split-a-string",
      difficulty: "Medium",
      status: "attempted",
      attempts: 7,
      lastResult: "Wrong Answer",
      lastDate: "2021-11-20",
      week: 2,
      category: "全 0 邊界特判 + 64-bit 乘法取模",
      rootCause: "Sub#7 通過 160/164 測資，死在 s = \"0000\"（全 0 字串回傳了 0 而非 3），且之前因未刪 debug printf 觸發 OLE。",
      cTip: "若 ones % 3 != 0 回傳 0；若 ones == 0，任選兩個切點皆可，回傳 ((long long)(n - 1) * (n - 2) / 2) % 1000000007；否則回傳 (ways1 * ways2) % MOD（記得轉 long long）。"
    },
    {
      id: 874,
      title: "Walking Robot Simulation",
      slug: "walking-robot-simulation",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-07-08",
      week: 2,
      category: "座標編碼 + 二分/uthash 查障礙物",
      rootCause: "可能只在終點檢查障礙物而未逐步檢查，或混淆了「全程最大歐氏距離平方」與「最終終點距離平方」（若起點 (0,0) 有障礙物只有離開再回來才會擋住）。",
      cTip: "把障礙物 (x, y) 編碼成 64-bit 整數 ((long long)(x + 30000) << 16) | (y + 30000)，qsort 後每走 1 步用 bsearch O(log M) 查詢，並隨時更新 maxDist = max(maxDist, x*x + y*y)。"
    },
    {
      id: 2333,
      title: "Minimum Sum of Squared Difference",
      slug: "minimum-sum-of-squared-difference",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-10-10",
      week: 3,
      category: "桶計數削峰填谷 / 對答案二分搜",
      rootCause: "n <= 10^5 且 k1+k2 <= 10^9，逐次找最大差值減 1 會 TLE。",
      cTip: "差值 d = |nums1[i]-nums2[i]| <= 10^5！直接開 long long bucket[100005] 統計每個差值的數量，從 d = 100000 往下整批削平到 d-1，O(MAX_D) 秒殺！"
    },
    {
      id: 307,
      title: "Range Sum Query - Mutable",
      slug: "range-sum-query-mutable",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-05-23",
      week: 3,
      category: "Fenwick Tree (樹狀陣列 BIT)",
      rootCause: "15/16 測資通過，最後一筆大量 update + sumRange 壓力測試因線性掃描 O(N) TLE。",
      cTip: "純 C 刷題必備 12 行 Fenwick Tree：lowbit(x) = x & (-x)，單點更新與前綴查詢皆 O(log N)，比 Segment Tree 好寫 5 倍且常數極小！"
    },
    {
      id: 3756,
      title: "Concatenate Non-Zero Digits and Multiply by Sum II",
      slug: "concatenate-non-zero-digits-and-multiply-by-sum-ii",
      difficulty: "Medium",
      status: "attempted",
      attempts: 2,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-07-08",
      week: 3,
      category: "前綴十進位雜湊 + 前綴非零個數",
      rootCause: "每次查詢 [L, R] 重新掃描子字串構造數字造成 O(Q*N) TLE。",
      cTip: "預處理三個前綴陣列：1) nzCount[i] 非零位數個數；2) digSum[i] 數位和；3) prefVal[i] 壓縮掉 0 後的十進位前綴模數與 pow10[]，每次查詢即可用 prefVal[R] - prefVal[L]*pow10[cnt] 在 O(1) 回答！"
    },
    {
      id: 201,
      title: "Bitwise AND of Numbers Range",
      slug: "bitwise-and-of-numbers-range",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2025-06-29",
      week: 4,
      category: "位元運算共同前綴",
      rootCause: "迴圈逐一 AND 必 TLE 或溢位（當 right == INT_MAX 時 i++ 溢位），或位移還原錯誤。",
      cTip: "區間 [left, right] 所有數字 AND 的結果就是 left 與 right 的二進位最長共同前綴！只需 while (right > left) { right &= (right - 1); } return right; 三行搞定。"
    },
    {
      id: 137,
      title: "Single Number II",
      slug: "single-number-ii",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2025-06-29",
      week: 4,
      category: "32-bit 逐位模 3 與符號位轉型",
      rootCause: "C 語言中 `1 << 31` 對 signed int 是未定義行為（UB / 符號位溢位）！",
      cTip: "對 bit 0..31 統計 cnt % 3，組回答案時務必使用 unsigned int：`if (cnt % 3) ans |= (1U << b);` 最後再 return (int)ans; 徹底避開 C signed shift UB！"
    },
    {
      id: 29,
      title: "Divide Two Integers",
      slug: "divide-two-integers",
      difficulty: "Medium",
      status: "attempted",
      attempts: 20,
      lastResult: "Wrong Answer",
      lastDate: "2021-10-25",
      week: 4,
      category: "INT_MIN 溢位防禦 + 倍增減法",
      rootCause: "20 次血淚史！INT_MIN (-2147483648) 取正數會溢位 signed 32-bit int，且逐次減除數會 TLE。",
      cTip: "先特判 dividend == INT_MIN && divisor == -1 回傳 INT_MAX；接著把兩數都轉成負數（因為負數範圍 [-2^31, 0] 比正數大 1，不會溢位！）或 unsigned int，再用位移倍增試減。"
    },
    {
      id: 220,
      title: "Contains Duplicate III",
      slug: "contains-duplicate-iii",
      difficulty: "Hard",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2026-03-15",
      week: 4,
      category: "滑動視窗 + Bucket 桶映射 (uthash)",
      rootCause: "先 TLE（雙迴圈 O(N*k)）後 WA（負數分桶除法在 C 向零取整而非向下取整，例如 -3 / 5 == 0 與 +3 / 5 撞進同一個桶！）。",
      cTip: "桶寬 w = (long long)valueDiff + 1；負數向下取整桶號公式：`x >= 0 ? x / w : ((x + 1) / w) - 1`；用 uthash 維護大小 indexDiff 的桶表，檢查同桶與相鄰兩桶即可 O(N) AC。"
    },
    {
      id: 3518,
      title: "Smallest Palindromic Rearrangement II",
      slug: "smallest-palindromic-rearrangement-ii",
      difficulty: "Hard",
      status: "attempted",
      attempts: 5,
      lastResult: "Wrong Answer",
      lastDate: "2026-07-29",
      week: 4,
      category: "字典序第 k 小排列 + 組合數溢位截斷",
      rootCause: "Sub#5 在 s=\"aa\", k=2 輸出 \"aa\"（應為 \"\"）；誤用字元輪轉而非左半邊字元頻率的多項式組合數計數。",
      cTip: "迴文只需決定左半邊！統計左半邊 26 個字元數量，逐位從 'a' 到 'z' 試放，計算剩餘字元排列數 ways（計算過程中一旦超過 k 就截斷為 k + 1 防 long long 溢位），若總數 < k 回傳 \"\"。"
    },
    {
      id: 3691,
      title: "Maximum Total Subarray Value II",
      slug: "maximum-total-subarray-value-ii",
      difficulty: "Hard",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2026-06-10",
      week: 4,
      category: "Sparse Table RMQ + Max-Heap 擴展前 K 大",
      rootCause: "N <= 5*10^4, K <= 10^5，無法枚舉所有 O(N²) 個子陣列。",
      cTip: "固定左端點 L 時，區間 [L, R] 的 max - min 隨 R 增大單調不減！先建 Sparse Table O(1) 查區間極值，把每個 L 的最長區間 [L, N-1] 丟入手刻 Max-Heap，每次取出最大 [L, R] 後推入 [L, R-1]，重複 K 次 O((N+K) log N)！"
    },
    {
      id: 494,
      title: "Target Sum",
      slug: "target-sum",
      difficulty: "Medium",
      status: "review",
      attempts: 8,
      lastResult: "Accepted (8 tries)",
      lastDate: "2026-11-18",
      week: 1,
      category: "0/1 背包 DP 含 0 元素邊界",
      rootCause: "曾卡在 nums = [1, 0], target = 1（輸出 1 預期 2），因為 +0 與 -0 視為兩種不同方案。",
      cTip: "一維 DP 內層迴圈務必寫 `for (int j = P; j >= nums[i]; j--)`（包含 j == 0 當 nums[i] == 0 時 dp[0] += dp[0] 自動翻倍！），且特判 sum + target < 0 或為奇數。"
    },
    {
      id: 662,
      title: "Maximum Width of Binary Tree",
      slug: "maximum-width-of-binary-tree",
      difficulty: "Medium",
      status: "review",
      attempts: 8,
      lastResult: "Accepted (8 tries)",
      lastDate: "2026-11-12",
      week: 2,
      category: "BFS 完全二元樹編號防溢位",
      rootCause: "樹深達 3000 層時 2*idx 遠超 64-bit 範圍，前 7 次遭遇 WA / RE。",
      cTip: "每層 BFS 開始時記錄該層最左編號 base = queue[head].idx，子節點編號改存 normalized = idx - base，並用 unsigned long long 儲存，完全免疫溢位。"
    },
    {
      id: 443,
      title: "String Compression",
      slug: "string-compression",
      difficulty: "Medium",
      status: "review",
      attempts: 7,
      lastResult: "Accepted (7 tries)",
      lastDate: "2026-11-08",
      week: 1,
      category: "C 雙指標原地覆寫與 ASan 防越界",
      rootCause: "第 6 次觸發 AddressSanitizer: heap-buffer-overflow (READ of size 1)。",
      cTip: "C 短路求值鐵律：`while (read < n && chars[read] == currentChar)`，永遠把 `idx < n` 寫在 `&&` 左邊！"
    },
    {
      id: 862,
      title: "Shortest Subarray with Sum at Least K",
      slug: "shortest-subarray-with-sum-at-least-k",
      difficulty: "Hard",
      status: "conquered",
      attempts: 2,
      lastResult: "Accepted (10 ms)",
      lastDate: "2026-11-22",
      week: 3,
      category: "含負數子陣列：前綴和 (long long) + 單調雙端佇列",
      rootCause: "第 1 次因 int 前綴和與單調佇列彈出順序在負數時失誤而 WA，第 2 次迅速修正為 10ms AC！",
      cTip: "含負數時滑動視窗不具單調性，必用 long long prefix[n+1] + Monotonic Increasing Deque。"
    }
  ],

  studyPlan: [
    {
      week: 1,
      theme: "Week 1｜C 語言神兵武裝 ＆ 零越界防禦",
      goal: "徹底消滅 RE / Buffer Overflow 與負數取模錯誤，熟悉 uthash 與靜態布林表。",
      days: [
        { day: 1, title: "Constraints 邊界檢查法 & 清理 #3718", warmup: "複習陣列大小計算（商與餘數上界）", mainTask: "重寫 #3718 Smallest Missing Multiple of K（1 次 AC 無 RE）", review: "整理 C 陣列宣告前必看 3 件事清單", problemId: 3718 },
        { day: 2, title: "O(1) Lookup 布林表與 Dummy Node & 清理 #3217", warmup: "手機閃卡：C 容器替代方案選擇", mainTask: "重寫 #3217 Delete Nodes From Linked List Present in Array（消滅 TLE）", review: "記錄值域 <= 10^5 直接開靜態表 vs 值域 > 10^6 用 uthash", problemId: 3217 },
        { day: 3, title: "uthash.h 實戰入門 & 清理 #599", warmup: "閱讀軍火庫 uthash 模板並默寫 1 次", mainTask: "用 uthash 解 #599 Minimum Index Sum of Two Lists", review: "整理並列最小值更新 *returnSize 標準寫法", problemId: 599 },
        { day: 4, title: "極端特判思維 (k=1, k=n) & 清理 #3471", warmup: "手機抓蟲快打 1 局", mainTask: "解 #3471 Find the Largest Almost Missing Integer", review: "把「兩端特例 k=1, k=n」加入讀題 SOP", problemId: 3471 },
        { day: 5, title: "C 語言負數同餘陷阱 & 清理 #1497", warmup: "複習 ((x % k) + k) % k 與配對偶數條件", mainTask: "解 #1497 Check If Array Pairs Are Divisible by k", review: "延伸複習 #974 Subarray Sums Divisible by K 觀念", problemId: 1497 },
        { day: 6, title: "雙指標中心擴展與字串結尾 '\\0' & 清理 #5", warmup: "複習 #443 雙指標防 ASan 短路寫法", mainTask: "解 #5 Longest Palindromic Substring", review: "確認 malloc 長度 +1 與 '\\0' 結尾習慣", problemId: 5 },
        { day: 7, title: "Week 1 週復盤與間隔抽考", warmup: "手機闖關挑戰連勝 10 題", mainTask: "不看筆記盲寫 #494（含 0 元素 DP）與檢查本週 6 題", review: "更新電腦版雷達進度，確保 Week 1 全數轉綠", problemId: 494 }
      ]
    },
    {
      week: 2,
      theme: "Week 2｜前綴狀態映射 (Prefix + Hash) ＆ 置換環分解",
      goal: "攻克子陣列狀態壓縮、非重疊區間 DP，以及排序置換環模型。",
      days: [
        { day: 8, title: "0/1 轉 ±1 前綴偏移表 & 清理 #525", warmup: "手機決策樹：子陣列和問題選型", mainTask: "解 #525 Contiguous Array（注意 first[offset] = -1）", review: "總結「求最長區間 → 只記首次出現位置」原則", problemId: 525 },
        { day: 9, title: "滑動視窗結合前綴最佳解 DP & 清理 #1477", warmup: "比較「貪心選兩次」為何在重疊區間會錯", mainTask: "解 #1477 Find Two Non-overlapping Sub-arrays Each With Target Sum", review: "提煉「枚舉右區間 + 查左前綴最佳解」雙區間模板", problemId: 1477 },
        { day: 10, title: "qsort 結構體 + 置換環最少交換 & 清理 #3551", warmup: "默寫安全 qsort comparator `(a > b) - (a < b)`", mainTask: "解 #3551 Minimum Swaps to Sort by Digit Sum", review: "記錄 Cycle Decomposition：環長 L 需 L-1 次交換", problemId: 3551 },
        { day: 11, title: "組合特判與 64-bit 取模 & 清理 #1573", warmup: "手機抓蟲：找出溢位與全 0 漏判", mainTask: "解 #1573 Number of Ways to Split a String", review: "檢查所有乘法取模是否先轉 `(long long)`", problemId: 1573 },
        { day: 12, title: "2D 座標壓縮 + bsearch 模擬 & 清理 #874", warmup: "複習 C 標準庫 `bsearch` 函式簽名", mainTask: "解 #874 Walking Robot Simulation", review: "收錄 2D 座標轉 64-bit key 技巧至個人模板", problemId: 874 },
        { day: 13, title: "BFS 溢位正規化複習 & 圖論暖身", warmup: "重溫 #662 二元樹最大寬度正規化技巧", mainTask: "自選 1 題 Topological Sort 或 Shortest Path Medium 新題", review: "補強圖論進階題數（目前 Shortest Path 僅 3 題）", problemId: 662 },
        { day: 14, title: "Week 2 週復盤與錯題模擬考", warmup: "手機觀念圖鑑翻牌複習", mainTask: "限時 35 分鐘重做 #3551 或 #1477 驗證肌肉記憶", review: "檢視前兩週 Acceptance Rate 是否提升至 65%+", problemId: 3551 }
      ]
    },
    {
      week: 3,
      theme: "Week 3｜Fenwick Tree (BIT) ＆ 削峰填谷二分答案",
      goal: "補齊純 C 最重要的區間更新武器（BIT）與大測資降維技巧，徹底告別 TLE。",
      days: [
        { day: 15, title: "15 行樹狀陣列 (Fenwick Tree) 鑄劍日 & 清理 #307", warmup: "理解 lowbit = x & (-x) 樹狀區間拆分原理", mainTask: "用 Fenwick Tree 攻克 #307 Range Sum Query - Mutable", review: "將 BIT 模板背到 3 分鐘內可盲寫完成", problemId: 307 },
        { day: 16, title: "桶計數削峰填谷法 & 清理 #2333", warmup: "分析為何 Priority Queue 單步減 1 在 k=10^9 會 TLE", mainTask: "解 #2333 Minimum Sum of Squared Difference", review: "掌握「按值域開桶整批轉移」與「二分最終高度」兩種思路", problemId: 2333 },
        { day: 17, title: "十進位前綴壓縮與快速冪 & 清理 #3756", warmup: "複習字串 Rolling Hash 子區間提取公式", mainTask: "解 #3756 Concatenate Non-Zero Digits and Multiply by Sum II", review: "整理 `pref[R] - pref[L]*pow10[cnt]` 負數取模修正", problemId: 3756 },
        { day: 18, title: "單調佇列強化訓練", warmup: "複習已擊破的 Hard #862 單調雙端佇列邏輯", mainTask: "練習 1 題 Monotonic Queue（如 #239 Sliding Window Maximum）", review: "把 Monotonic Queue 題數從 4 題往上推", problemId: 862 },
        { day: 19, title: "Dijkstra + 手刻 Min-Heap 模板建立", warmup: "閱讀軍火庫 25 行陣列二元堆 (Binary Heap) 模板", mainTask: "練習 #743 Network Delay Time 或 #1514 Path with Maximum Probability", review: "補足純 C 無 priority_queue 的最後一塊拼圖", problemId: 307 },
        { day: 20, title: "對答案二分搜綜合演練", warmup: "手機決策樹：看見最小化最大值 / 最大化最小值", mainTask: "自選 1 題 Binary Search on Answer Medium 限時 30 分鐘", review: "確認 `left + (right - left) / 2` 閉區間/半開區間不死迴圈", problemId: 2333 },
        { day: 21, title: "Week 3 週復盤：盲寫 BIT + Binary Heap", warmup: "手機快問快答 10 連勝挑戰", mainTask: "15 分鐘盲寫 Fenwick Tree + 20 分鐘盲寫 Min-Heap", review: "純 C 進階資料結構雙核心裝備完成！", problemId: 307 }
      ]
    },
    {
      week: 4,
      theme: "Week 4｜位元狀態、分桶思維與 Hard Boss 終極討伐",
      goal: "清空剩餘位元題與 3 大 Hard 未過關 Boss，將 20 Attempting 歸零！",
      days: [
        { day: 22, title: "位元共同前綴與無號位移 & 清理 #201 + #137", warmup: "複習 `n &= (n-1)` 與 `1U << b` 防 UB 規則", mainTask: "一次雙殺 #201 Bitwise AND of Numbers Range 與 #137 Single Number II", review: "記牢 C 語言左移 bit 31 永遠寫 `1U << 31`", problemId: 201 },
        { day: 23, title: "終結 20 次失敗宿敵：#29 Divide Two Integers", warmup: "分析 INT_MIN 負數空間比正數大 1 的二補數特性", mainTask: "用「全轉負數 + 位移倍增減法」乾淨擊破 #29 Divide Two Integers", review: "慶祝終結 2021 年留下的 20 次嘗試宿敵！", problemId: 29 },
        { day: 24, title: "Hard Boss #1：負數向下取整分桶 + uthash (#220)", warmup: "推導負數 floor division 分桶公式", mainTask: "攻克 Hard #220 Contains Duplicate III", review: "掌握「值域鄰近 → 桶寬 w = t + 1 檢查同桶與相鄰桶」神技", problemId: 220 },
        { day: 25, title: "Hard Boss #2：字典序第 K 小排列與防溢位組合數 (#3518)", warmup: "複習多項式排列數計算時如何 `if (ways > k) ways = k + 1`", mainTask: "攻克 Hard #3518 Smallest Palindromic Rearrangement II", review: "整理第 K 大構造題（Lexicographical K-th）通用框架", problemId: 3518 },
        { day: 26, title: "Hard Boss #3：RMQ Sparse Table + Heap 前 K 大擴展 (#3691)", warmup: "理解單調區間在 Max-Heap 中的狀態分裂技巧", mainTask: "攻克 Hard #3691 Maximum Total Subarray Value II", review: "20 題 Attempting 清零里程碑達成！", problemId: 3691 },
        { day: 27, title: "模擬白板面試計時賽（45 分鐘 2 題 Medium）", warmup: "深呼吸，開啟計時器，不依賴多次 Submit 試錯", mainTask: "隨機抽 2 題 Medium，目標第 1 次 Submit 直接 AC（零 WA/RE）", review: "檢驗「先寫極端測資再按 Submit」的實戰命中率", problemId: 3551 },
        { day: 28, title: "滿月總復盤與下一階段目標設定（衝刺 450 題）", warmup: "手機遊戲廳完成全圖鑑大師認證", mainTask: "盤點本月解題表現，挑選下個月主攻專題（Graph / DP 進階）", review: "匯出進度備份 JSON，邁向 Top 2% 演算法高手！", problemId: 3691 }
      ]
    }
  ],

  cTemplates: [
    {
      id: "tpl-uthash",
      title: "1. LeetCode C 內建神兵：uthash.h O(1) 雜湊表",
      badge: "消滅 O(N²) TLE",
      whenToUse: "當值域超過 10^6 或含大負數（如 Two Sum 變形、Prefix Sum 計數 #525/#1477、桶映射 #220）時，LeetCode 的 C 環境已預載 <uthash.h>，可直接 #include 使用！",
      code: `// LeetCode C 環境已內建 uthash.h，無需額外引入即可直接使用！
typedef struct {
    long long key;      // 鍵值（例如 Prefix Sum 或 桶編號）
    int val;            // 儲存值（例如首次出現索引或出現次數）
    UT_hash_handle hh;  // 必填控制代碼
} HashEntry;

HashEntry* findEntry(HashEntry* map, long long key) {
    HashEntry* s = NULL;
    HASH_FIND(hh, map, &key, sizeof(long long), s);
    return s;
}

void putEntry(HashEntry** map, long long key, int val) {
    HashEntry* s = findEntry(*map, key);
    if (s == NULL) {
        s = (HashEntry*)malloc(sizeof(HashEntry));
        s->key = key;
        s->val = val;
        HASH_ADD(hh, *map, key, sizeof(long long), s);
    } else {
        s->val = val;
    }
}

void freeMap(HashEntry** map) {
    HashEntry *cur, *tmp;
    HASH_ITER(hh, *map, cur, tmp) {
        HASH_DEL(*map, cur);
        free(cur);
    }
}`
    },
    {
      id: "tpl-bit",
      title: "2. 15 行樹狀陣列 Fenwick Tree (BIT)",
      badge: "攻克 #307 區間修改查詢",
      whenToUse: "單點修改 + 區間和查詢（或求逆序對、離散化統計小於 X 元素個數），O(log N) 時間且常數極小。",
      code: `typedef struct {
    int n;
    long long* tree; // 1-indexed，防溢位用 long long
    int* nums;
} NumArray;

static inline int lowbit(int x) { return x & (-x); }

void bitAdd(NumArray* obj, int idx1Based, long long delta) {
    for (int i = idx1Based; i <= obj->n; i += lowbit(i))
        obj->tree[i] += delta;
}

long long bitQuery(NumArray* obj, int idx1Based) {
    long long sum = 0;
    for (int i = idx1Based; i > 0; i -= lowbit(i))
        sum += obj->tree[i];
    return sum;
}
// 區間 [left, right] (0-indexed) 總和 = bitQuery(obj, right + 1) - bitQuery(obj, left);`
    },
    {
      id: "tpl-cycle",
      title: "3. 排序結構體 + 置換環最少交換次數 (Cycle Sort)",
      badge: "攻克 #3551 零失誤",
      whenToUse: "求將陣列依自訂規則排序所需的「最少任意兩元素交換次數」，複雜度 O(N log N)。",
      code: `typedef struct {
    int val;
    int key;      // 例如數位和 digitSum
    int origIdx;
} Item;

int cmpItem(const void* a, const void* b) {
    const Item* x = (const Item*)a;
    const Item* y = (const Item*)b;
    if (x->key != y->key) return (x->key > y->key) - (x->key < y->key); // 絕不用 x - y 防溢位！
    return (x->val > y->val) - (x->val < y->val); // Tie-breaker!
}

int minSwapsToSort(Item* arr, int n) {
    qsort(arr, n, sizeof(Item), cmpItem);
    bool* vis = (bool*)calloc(n, sizeof(bool));
    int swaps = 0;
    for (int i = 0; i < n; i++) {
        if (vis[i] || arr[i].origIdx == i) continue;
        int cycleLen = 0, cur = i;
        while (!vis[cur]) {
            vis[cur] = true;
            cur = arr[cur].origIdx;
            cycleLen++;
        }
        swaps += (cycleLen - 1);
    }
    free(vis);
    return swaps;
}`
    },
    {
      id: "tpl-defense",
      title: "4. 純 C 送出前 15 秒「防 RE / WA / UB」保命口訣",
      badge: "提升 AC 率 44% → 70%",
      whenToUse: "每次按下 Submit 按鈕前，強制掃描這 6 條防呆規則：",
      code: `// [1] 負數取模必轉正餘數（攻克 #1497, #974）
int rem = ((x % k) + k) % k;

// [2] qsort 比較器嚴禁 return a - b（當 a = INT_MIN, b = 1 會溢位！）
int safeCmp(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

// [3] 左移位元第 31 bit 必用無號數 1U 或 1ULL（攻克 #137）
unsigned int mask = 1U << b;

// [4] 雙指標/迴圈邊界永遠寫在 && 最左邊防 ASan（攻克 #443）
while (i + 1 < n && s[i] == s[i + 1]) { i++; }

// [5] 靜態陣列必對照題目 Constraints 開 MAX + 5（攻克 #3718）
// 若 1 <= nums[i] <= 100，索引最大是 100，必須開 hash[105] 而非 hash[100]！

// [6] 四組必測極端輸入：全 0 (如 "0000" / [1,0])、單元素、含負數、最大 N`
    }
  ],

  decisionTrees: [
    {
      id: "dt-subarray",
      title: "🧭 子陣列 / 區間和問題選型導航",
      subtitle: "3 秒分辨 Sliding Window、Prefix+Hash、單調佇列與 BIT",
      root: "start",
      nodes: {
        start: {
          question: "題目問陣列的「連續子陣列 (Subarray)」和或區間統計，首先看：陣列元素會有修改（動態更新）嗎？",
          options: [
            { label: "🔄 會！有多次單點/區間 update + sumRange", next: "res_bit" },
            { label: "📌 不會！陣列固定，求符合條件的最長/最短/個數", next: "q_negative" }
          ]
        },
        q_negative: {
          question: "陣列裡是否包含「負數」或「0 轉 -1」？",
          options: [
            { label: "➕ 全是正整數 (nums[i] > 0)", next: "res_sliding" },
            { label: "➖ 含有負數或 0（前綴和不單調！）", next: "q_inequality" }
          ]
        },
        q_inequality: {
          question: "條件是「等於 / 整除 (== target, % k == 0)」還是「大於等於 (>= K)」？",
          options: [
            { label: "🎯 精確等於 target 或可被 k 整除", next: "res_prefix_hash" },
            { label: "📈 和至少 >= K 的最短子陣列", next: "res_mono_deque" }
          ]
        },
        res_bit: {
          result: "使用 Fenwick Tree (樹狀陣列 BIT)",
          complexity: "Update O(log N) / Query O(log N)",
          detail: "靜態前綴和重算要 O(N) 必 TLE！用 15 行 BIT 維護動態前綴和。",
          related: "#307 Range Sum Query - Mutable"
        },
        res_sliding: {
          result: "使用雙指標滑動視窗 (Sliding Window)",
          complexity: "Time O(N) / Space O(1)",
          detail: "全正數保證右擴變大、左縮變小！若求『兩段不重疊』，搭配 best[i] 紀錄左前綴最短合法長度。",
          related: "#1477 Find Two Non-overlapping Sub-arrays, #1208"
        },
        res_prefix_hash: {
          result: "使用 Prefix Sum + Hash 表（首次位置 / 計數）",
          complexity: "Time O(N) / Space O(N)",
          detail: "含負數時滑動視窗失效！求最長區間只存『第一次出現索引』（別忘記初始化 map[0] = -1）；同餘題必用 ((sum % k) + k) % k。",
          related: "#525 Contiguous Array, #560, #1497"
        },
        res_mono_deque: {
          result: "使用 long long 前綴和 + 單調遞增雙端佇列",
          complexity: "Time O(N) / Space O(N)",
          detail: "隊首檢查 prefix[i] - prefix[dq[head]] >= K 縮短答案；隊尾維持 prefix 嚴格遞增（淘汰又大又舊的前綴）。",
          related: "#862 Shortest Subarray with Sum at Least K"
        }
      }
    },
    {
      id: "dt-c-container",
      title: "🧰 純 C 語言查找與容器替代決策樹",
      subtitle: "沒有 C++ STL 時，如何在 C 避免退化成 O(N²) TLE？",
      root: "start",
      nodes: {
        start: {
          question: "你需要在 C 語言中快速查詢某個數/狀態是否出現過，先看鍵值（Key）的範圍：",
          options: [
            { label: "📏 非負整數且最大值 <= 2 * 10^5", next: "res_static_arr" },
            { label: "🌌 值域很大（10^9、含負數、64-bit 座標或字串）", next: "q_dynamic" }
          ]
        },
        q_dynamic: {
          question: "查詢過程是「預先知道所有元素（離散靜態）」還是「邊掃描邊動態插入刪除」？",
          options: [
            { label: "📦 離散靜態（如固定障礙物座標列表）", next: "res_qsort_bsearch" },
            { label: "⚡ 邊掃描邊插入刪除（如滑動視窗分桶、動態 Prefix）", next: "res_uthash" }
          ]
        },
        res_static_arr: {
          result: "直接開靜態陣列 / calloc 布林計數表",
          complexity: "Time O(1) / 常數快到飛起",
          detail: "注意陣列大小務必開 MAX_VAL + 5（避免 #3718 的 index 100 out of bounds）！含小範圍負數 [-N, N] 則加上 +N 偏移量。",
          related: "#3217 Delete Nodes From Linked List, #3718, #2333"
        },
        res_qsort_bsearch: {
          result: "使用 C 內建 qsort + bsearch（或離散化）",
          complexity: "預處理 O(M log M) / 單次查詢 O(log M)",
          detail: "將 2D 座標壓成 long long key，排序一次後用二分搜尋，完全不需手刻樹或 Hash 碰撞處理！",
          related: "#874 Walking Robot Simulation"
        },
        res_uthash: {
          result: "直接使用 LeetCode C 內建的 <uthash.h>",
          complexity: "平均 O(1) 插入 / 查詢 / 刪除",
          detail: "定義含 UT_hash_handle hh 的 struct，透過 HASH_FIND / HASH_ADD / HASH_DEL 即可擁有媲美 unordered_map 的能力！",
          related: "#220 Contains Duplicate III, #599"
        }
      }
    },
    {
      id: "dt-tle-rescue",
      title: "⚡ 大測資 TLE 急救導航（N >= 10^5）",
      subtitle: "看到 Constraints 時直接鎖定正確演算法複雜度",
      root: "start",
      nodes: {
        start: {
          question: "題目給定 N <= 10^5 甚至操作次數 K <= 10^9，原本模擬法會 TLE，題目屬於哪種目標？",
          options: [
            { label: "🏔️ 給 K 次 +1/-1 操作，最小化平方和或最大差距", next: "res_bucket_bs" },
            { label: "🔀 求把陣列排好序的「最少交換次數」", next: "res_cycle" },
            { label: "🏆 在 O(N²) 個子區間/配對中找前 K 大價值", next: "res_heap_expand" }
          ]
        },
        res_bucket_bs: {
          result: "值域桶整批削峰填谷 或 對最終水位二分搜尋",
          complexity: "O(N + MAX_VAL) 或 O(N log(MAX_VAL))",
          detail: "絕不可 1 次減 1！把相同差值放進同一個桶整批往下壓，或二分搜尋『最後所有數字最高不超過 H』看總削減量是否 <= K。",
          related: "#2333 Minimum Sum of Squared Difference"
        },
        res_cycle: {
          result: "排序原索引映射 + 置換環分解 (Cycle Decomposition)",
          complexity: "O(N log N)",
          detail: "排序後每個元素知道自己『應該去哪裡』，圖會裂解成若干互斥有向環，答案 = 總點數 N - 環的個數（即 Σ(環長 - 1)）。",
          related: "#3551 Minimum Swaps to Sort by Digit Sum"
        },
        res_heap_expand: {
          result: "單調性起點入堆 + Max-Heap 懶惰擴展 K 次",
          complexity: "O((N + K) log N)",
          detail: "只把每個左端點最大的候選 [L, N-1] 放入 Heap，每次彈出最大值後才把次大候選 [L, R-1] 推入，只展開 K 個狀態！",
          related: "#3691 Maximum Total Subarray Value II"
        }
      }
    }
  ],

  bugHuntQuizzes: [
    {
      id: "bug1",
      title: "抓蟲實戰 #1：神秘的 Runtime Error (#3718 真實改編)",
      tag: "陣列越界 RE",
      prompt: "題目條件：1 <= nums[i] <= 100, 1 <= k <= 100。以下 C 程式碼為何在 nums=[36,100], k=1 崩潰？",
      code: `int missingMultiple(int* nums, int n, int k) {
    int hash[100] = {0};
    for (int i = 0; i < n; i++) {
        if (nums[i] % k == 0)
            hash[nums[i] / k] = 1;
    }
    for (int m = 1; m <= 100; m++)
        if (!hash[m]) return m * k;
    return 101 * k;
}`,
      options: [
        "hash[100] 合法索引只有 0..99，當 nums[i]=100, k=1 時存取 hash[100] 越界！且全出現時 m=100 也會越界",
        "int hash[100] = {0} 在 C 語言中不會把後面 99 個元素清零",
        "nums[i] % k == 0 當 k=1 時會發生除以零錯誤"
      ],
      answer: 0,
      explanation: "完全命中你在 #3718 的真實錯誤！C 的 int hash[100] 索引是 0..99；當商為 100 時就 out of bounds，且若 1..100 都出現，答案可能是 101*k，陣列應開 bool hash[105] = {false} 並檢查到 n + 1！"
    },
    {
      id: "bug2",
      title: "抓蟲實戰 #2：ASan Heap-Buffer-Overflow (#443 真實改編)",
      tag: "雙指標越界",
      prompt: "壓縮字元陣列時，為何這段 while 迴圈一跑就被 AddressSanitizer 攔截？",
      code: `int read = 0;
while (read < charsSize) {
    int count = 1;
    while (chars[read] == chars[read + 1] && read + 1 < charsSize) {
        read++;
        count++;
    }
    read++;
}`,
      options: [
        "count 應該從 0 開始計算",
        "&& 順序寫反了！先讀 chars[read + 1] 才判斷 read + 1 < charsSize，當 read == charsSize - 1 時已越界讀取",
        "C 語言的 char 不能直接用 == 比較"
      ],
      answer: 1,
      explanation: "C 語言的 && 由左至右短路求值！必須把邊界保護 `read + 1 < charsSize` 放在 `&&` 左邊，否則最後一個字元必觸發 heap-buffer-overflow！"
    },
    {
      id: "bug3",
      title: "抓蟲實戰 #3：負數餘數配對陷阱 (#1497 真實改編)",
      tag: "同餘運算 WA",
      prompt: "陣列含負整數（如 [-1, 1, -2, 2], k = 3），判斷能否兩兩配對使和被 k 整除，哪裡錯了？",
      code: `int freq[100005] = {0};
for (int i = 0; i < n; i++) {
    int r = arr[i] % k;
    freq[r]++;
}`,
      options: [
        "C 語言中負數 % k 的結果仍是負數（如 -1 % 3 == -1），freq[-1] 直接記憶體越界且無法與 +1 配對！",
        "應該改用 arr[i] / k 而不是 % k",
        "freq 陣列必須用 malloc 不能用區域陣列"
      ],
      answer: 0,
      explanation: "在 C 語言中 -1 % 3 等於 -1（向零取整餘數）！遇到可能為負數的同餘問題，永遠寫 `int r = ((arr[i] % k) + k) % k;` 轉成 [0, k-1] 正餘數。"
    },
    {
      id: "bug4",
      title: "抓蟲實戰 #4：消失的 0 元素方案數 (#494 Target Sum 真實改編)",
      tag: "DP 邊界 WA",
      prompt: "0/1 背包求湊出目標和 P 的方法數，為何輸入 nums = [1, 0], P = 1 只輸出 1（正確應為 2）？",
      code: `dp[0] = 1;
for (int i = 0; i < n; i++) {
    for (int j = P; j > 0; j--) {
        if (j >= nums[i]) dp[j] += dp[j - nums[i]];
    }
}`,
      options: [
        "dp[0] 應該初始化為 0",
        "內層迴圈應該由小到大正序遍歷",
        "內層條件寫成 j > 0 漏掉了 j == 0！當 nums[i] == 0 時，dp[0] 需要更新為 dp[0] + dp[0] = 2（代表 +0 與 -0）"
      ],
      answer: 2,
      explanation: "正是你在 #494 卡了 5 次的經典邊界！內層寫 `for (int j = P; j >= nums[i]; j--)`，當 nums[i] == 0 時 j 會跑到 0，讓 dp[0] 翻倍，後續也都會跟著正確翻倍。"
    },
    {
      id: "bug5",
      title: "抓蟲實戰 #5：C 語言 qsort 比較器核爆陷阱",
      tag: "整數溢位 WA",
      prompt: "當陣列包含 [-2147483648, 5] 時，以下常見的 C qsort 比較器會發生什麼事？",
      code: `int cmp(const void* a, const void* b) {
    return (*(int*)a) - (*(int*)b);
}`,
      options: [
        "完全正確，所有 C 教科書都這樣寫",
        "Signed Integer Overflow！-2147483648 - 5 在 32-bit int 下溢變成正數 +2147483643，導致負數被排到正數後面！",
        "qsort 不支援負數陣列"
      ],
      answer: 1,
      explanation: "超致命陷阱！在 LeetCode 測資含 INT_MIN / INT_MAX 時，`a - b` 會溢位反轉大小關係。安全寫法：`return (x > y) - (x < y);`！"
    },
    {
      id: "bug6",
      title: "抓蟲實戰 #6：全 0 字串切分特例 (#1573 真實改編)",
      tag: "組合邊界 WA",
      prompt: "將 01 字串切成 3 段使每段 '1' 個數相同。當 s = \"0000\"（ones == 0）時，答案應該怎麼算？",
      code: `if (ones % 3 != 0) return 0;
if (ones == 0) {
    return 0; // <-- Bug here!
}`,
      options: [
        "在 n-1 個縫隙中任選 2 個切點皆合法，應回傳 ((long long)(n - 1) * (n - 2) / 2) % MOD",
        "應該回傳 n / 3",
        "全 0 無法切分，回傳 -1"
      ],
      answer: 0,
      explanation: "你在 #1573 已過 160/164 測資，只差這一步！當 '1' 的總數為 0 時，每段目標是 0 個 '1'，因此 n 個字元中間的 n-1 個間隙任選 2 刀 C(n-1, 2) 全部合法（記得轉 long long 防溢位）！"
    },
    {
      id: "bug7",
      title: "抓蟲實戰 #7：位元左移符號位 UB (#137 Single Number II)",
      tag: "C 標準 UB / RE",
      prompt: "在 C 語言（開啟 UBSan 的 LeetCode 編譯器）中，當 b == 31 時哪一行會報 runtime error？",
      code: `int ans = 0;
for (int b = 0; b < 32; b++) {
    if (bitCount[b] % 3 != 0) {
        ans |= (1 << b);
    }
}`,
      options: [
        "bitCount[b] % 3 應該寫成 % 2",
        "`1 << 31` 中 `1` 是 signed int，左移進入符號位在 C 標準屬於 Undefined Behavior！應改寫為 `1U << b`（unsigned）",
        "for 迴圈只應該跑到 b < 31"
      ],
      answer: 1,
      explanation: "LeetCode 的 Clang 編譯器開了 `-fsanitize=undefined`！對 signed int 做 `1 << 31` 會直接 Runtime Error，改成 `ans |= (int)(1U << b);` 就安全過關。"
    },
    {
      id: "bug8",
      title: "抓蟲實戰 #8：二元樹層序編號溢位 (#662 真實改編)",
      tag: "指數溢位 RE/WA",
      prompt: "計算二元樹最大寬度，節點數 3000（可能退化成單邊斜樹深 3000 層），以下寫法為何失敗？",
      code: `// 左子節點 idx * 2, 右子節點 idx * 2 + 1
unsigned long long leftIdx = cur.idx * 2;
unsigned long long rightIdx = cur.idx * 2 + 1;`,
      options: [
        "unsigned long long 只能撐到 64 層（2^64），3000 層仍會溢位迴繞！每層應先減去該層最左節點 baseIdx 正規化",
        "應該改用 double 儲存節點編號",
        "右子節點編號應該是 idx * 2 + 2"
      ],
      answer: 0,
      explanation: "同一層寬度只看 `rightmost - leftmost + 1`，把整層所有節點編號平移減去 `levelMinIdx` 完全不改變差值，卻能防止上一層大偏移累積乘 2！"
    }
  ],

  flashcards: [
    {
      id: "fc1",
      deck: "C 容器與記憶體",
      front: "在純 C 語言寫 LeetCode 遇到需要 O(1) Hash Map（如值域 10^9）怎麼辦？",
      back: "LeetCode 的 C 環境已內建 `<uthash.h>`！定義含 `UT_hash_handle hh;` 的 struct，用 `HASH_FIND_INT` / `HASH_ADD_INT`（或 `HASH_FIND` 搭 `sizeof(long long)`）即可直接獲得 O(1) 雜湊表。"
    },
    {
      id: "fc2",
      deck: "C 容器與記憶體",
      front: "宣告靜態計數陣列 `int cnt[...]` 時，如何避免 #3718 的 out-of-bounds RE？",
      back: "1. 先看題目 Constraints 最大值 M；2. 記得 C 陣列 `cnt[M]` 最大合法索引只有 `M-1`！務必開 `cnt[M + 5]`；3. 商或偏移索引計算後先檢查邊界再存取。"
    },
    {
      id: "fc3",
      deck: "前綴和與同餘",
      front: "看到「陣列含 0 與 1，求 0 和 1 數量相等的最長連續子陣列 (#525)」要怎麼轉化？",
      back: "把 `0` 視為 `-1`、把 `1` 視為 `+1`，問題瞬間變成「和為 0 的最長子陣列」！用雜湊表/偏移陣列記錄每個 Prefix Sum **第一次**出現的索引，且務必初始化 `pos[0] = -1`。"
    },
    {
      id: "fc4",
      deck: "前綴和與同餘",
      front: "在 C 語言處理負數取模（如 `arr[i]` 可為負數，求模 `k` 餘數）的標準寫法？",
      back: "`int rem = ((arr[i] % k) + k) % k;` —— 因為 C 的 `-7 % 3 == -1`，加 `k` 再 `% k` 才能保證落在 `[0, k-1]`。"
    },
    {
      id: "fc5",
      deck: "排序與圖論技巧",
      front: "求「把陣列按某種規則排好序所需的最少交換次數 (#3551)」核心演算法是什麼？",
      back: "**置換環分解 (Cycle Decomposition)**！先把 `(目標排序鍵, 原值, 原索引 origIdx)` 用 `qsort` 排好，沿著 `i -> arr[i].origIdx` 找環，每個長度為 `L` 的環需要 `L - 1` 次交換。"
    },
    {
      id: "fc6",
      deck: "樹狀陣列與二分",
      front: "單點修改 + 區間和查詢 (#307)，純 C 最短的 O(log N) 資料結構是什麼？怎麼寫？",
      back: "**Fenwick Tree (BIT)**！1-indexed 陣列，`lowbit(x) = x & (-x)`；更新時 `i += lowbit(i)`，查前綴和時 `i -= lowbit(i)`，總共不到 15 行。"
    },
    {
      id: "fc7",
      deck: "樹狀陣列與二分",
      front: "給定 `K <= 10^9` 次減 1 操作，最小化差值平方和 (#2333)，為什麼不能每次找最大值減 1？",
      back: "單步模擬 `O(K)` 必 TLE！差值最大只有 `10^5`，開 `bucket[100005]` 統計每個高度有幾個柱子，從最高處 `d` 整批往下削平到 `d-1`，`O(MAX_D)` 即可解完。"
    },
    {
      id: "fc8",
      deck: "DP 與位元邊界",
      front: "區間 `[left, right]` 所有整數做 Bitwise AND (#201) 的本質是什麼？",
      back: "本質是求 `left` 與 `right` 二進位表示的**最長共同前綴**（後面變動過的低位元一定都出現過 0）！寫法：`while (right > left) right &= (right - 1); return right;`"
    },
    {
      id: "fc9",
      deck: "DP 與位元邊界",
      front: "為何 `#29 Divide Two Integers` 把正數轉負數算，比把負數轉正數算安全？",
      back: "32-bit signed int 範圍是 `[-2147483648, +2147483647]`，負數範圍比正數多 1！正數轉負數永遠不會溢位，而 `INT_MIN` 轉正數會直接爆掉。"
    },
    {
      id: "fc10",
      deck: "前綴和與同餘",
      front: "找「兩段不重疊且各自和為 target 的子陣列總長最小值 (#1477)」怎麼避免貪心陷阱？",
      back: "一邊用滑動視窗找右段 `[L, R]`，一邊維護陣列 `best[i]` 代表 `0..i` 範圍內已出現過的最短合法子陣列長度；每找到一段 `[L, R]` 就用 `(R - L + 1) + best[L - 1]` 更新答案！"
    }
  ]
};
