// Complete dataset for michael7412541:
// 1) Calibrated No-AI Skill Assessment (10 classic benchmark problems, 1200 -> 1660 Elo)
// 2) Plan A: 28-Day Foundation Mother-Problem Ladder (anti-AI 3-stage progressive hints, 1200 -> 1650 Elo)
// 3) Plan B: 28-Day Unsolved Attempted Bosses Plan (20 real unsolved problems + 4 review problems)
window.LEETCODE_INITIAL_DATA = {
  profile: {
    username: "michael7412541",
    profileUrl: "https://leetcode.com/u/michael7412541/",
    rank: 372458,
    totalSolved: 381,
    totalProblems: 4124,
    beatsPercent: 98.3,
    easySolved: 138,
    easyTotal: 978,
    mediumSolved: 227,
    mediumTotal: 2152,
    hardSolved: 16,
    hardTotal: 994,
    attemptingCount: 20,
    totalSubmissions: 1315,
    acceptanceRate: 44.1,
    honestBaselineElo: 1480,
    primaryLanguage: "C (100%)",
    syncedAt: "2026-12-06"
  },

  // 21 Benchmark Problems across 5 Rank Tiers (1200 -> 2307 Elo)
  assessmentIds: [121, 206, 20, 209, 153, 200, 198, 560, 739, 207, 1011, 743, 146, 874, 1477, 220, 907, 2333, 1235, 1049, 862],

  assessmentTiers: [
    {
      id: "bronze",
      name: "銅牌｜基礎打底線",
      range: "1200 – 1380 分",
      desc: "雙指標、反轉串列、手刻 Stack 與基礎滑動視窗",
      ids: [121, 206, 20, 209]
    },
    {
      id: "silver",
      name: "銀牌｜軟韌達標線",
      range: "1440 – 1590 分",
      desc: "台灣一線 IC 廠／系統軟韌實戰主力區",
      ids: [153, 200, 198, 560, 739]
    },
    {
      id: "gold",
      name: "金牌｜1700+ 實戰線",
      range: "1660 – 1750 分",
      desc: "外商硬體底層／週賽穩定前 3 題水準",
      ids: [207, 743, 1011, 146]
    },
    {
      id: "knight",
      name: "白金｜Knight 騎士線",
      range: "1846 – 1976 分",
      desc: "Google SWE 演算法面試穩健線（全站前 5%）",
      ids: [874, 1477, 220, 907]
    },
    {
      id: "guardian",
      name: "鑽石｜Guardian 宗師線",
      range: "2011 – 2307 分",
      desc: "競賽級 Hard 與高階 DP／單調佇列挑戰區",
      ids: [2333, 1235, 1049, 862]
    }
  ],

  topicSkills: {
    fundamental: [
      { name: "Array 陣列", count: 197, target: 220, tag: "獨立實戰打底" },
      { name: "String 字串", count: 65, target: 80, tag: "注意結尾與越界" },
      { name: "Sorting 排序", count: 42, target: 55, tag: "注意比較器溢位" },
      { name: "Stack 堆疊", count: 40, target: 50, tag: "手刻陣列 Stack" },
      { name: "Two Pointers 雙指標", count: 38, target: 55, tag: "打底首選核心" },
      { name: "Linked List 鏈結串列", count: 35, target: 45, tag: "軟韌面試必考" },
      { name: "Matrix 矩陣", count: 32, target: 40, tag: "搭配網格 DFS" },
      { name: "Simulation 模擬", count: 14, target: 25, tag: "待補強" }
    ],
    intermediate: [
      { name: "DFS 深度優先搜尋", count: 67, target: 80, tag: "需盲寫網格母題" },
      { name: "Tree / Binary Tree 樹", count: 55, target: 70, tag: "注意編號溢位" },
      { name: "Hash Table 雜湊表", count: 55, target: 85, tag: "必練 uthash" },
      { name: "BFS 廣度優先搜尋", count: 50, target: 65, tag: "手刻環狀佇列" },
      { name: "Math / Modulo 同餘數學", count: 47, target: 65, tag: "負數取模易錯" },
      { name: "Binary Search 二分搜尋", count: 39, target: 60, tag: "必練二分答案" },
      { name: "Greedy 貪婪法", count: 27, target: 45, tag: "需驗證反例" }
    ],
    advanced: [
      { name: "Dynamic Programming 動態規劃", count: 58, target: 80, tag: "先熟練一維母題" },
      { name: "Union-Find 並查集", count: 15, target: 25, tag: "穩定" },
      { name: "Monotonic Stack 單調堆疊", count: 14, target: 25, tag: "練熟 #739 母題" },
      { name: "Backtracking 回溯法", count: 13, target: 25, tag: "可加強" },
      { name: "Divide and Conquer 分治", count: 12, target: 20, tag: "可加強" },
      { name: "Monotonic Queue 單調佇列", count: 4, target: 15, tag: "進階階段再碰" },
      { name: "Topological Sort 拓撲排序", count: 4, target: 12, tag: "練熟 #207 母題" },
      { name: "Shortest Path 最短路徑", count: 3, target: 15, tag: "第二個月補強" },
      { name: "Fenwick / Segment Tree 樹狀陣列", count: 0, target: 10, tag: "進階階段再碰" }
    ]
  },

  weaknesses: [
    {
      id: "w0",
      title: "0. 「查 AI 看懂解答 ≠ 獨立推導」造成的母題斷層（目前最優先課題）",
      severity: "critical",
      problemIds: [209, 560, 875, 200, 198],
      summary: "過去卡關時直接看 AI 給出的完整程式碼，跳過了「從題目關鍵字聯想到演算法模型」的推導過程，導致帳面雖有 374 題，遇到 1400–1600 分題目仍容易大腦空白；直接硬寫 1800+ 舊錯題更會寸步難行。",
      prescription: "暫緩高難度舊錯題！改走「階梯打底課表」，對每道經典母題嚴格執行：前 15 分鐘純自己想 → 卡住只點開第 1 層方向提示 → 若看過第 3 層細節，隔天必須關掉提示白紙重寫一次。"
    },
    {
      id: "w1",
      title: "1. 純 C 缺內建容器導致退化 O(N²) 超時 (TLE)",
      severity: "critical",
      problemIds: [3217, 560, 307, 2333, 220],
      summary: "遇到需要快速查找（如 #3217 刪除串列節點、#560 前綴和查表）或動態區間和（#307）時，因 C 無 STL 容器而改寫雙層迴圈硬掃導致 TLE。",
      prescription: "先在 #560 母題練熟 LeetCode C 內建的 <uthash.h> 與值域 <= 10^5 靜態布林查表，打穩後再進攻樹狀陣列。"
    },
    {
      id: "w2",
      title: "2. 靜態陣列開太小與雙指標越界讀取 (RE / ASan)",
      severity: "high",
      problemIds: [3718, 443, 3],
      summary: "宣告靜態陣列未加緩衝（如 #3718 宣告 int hash[100] 存取索引 100 越界），或雙指標掃描時（#443 字串壓縮）先讀取 s[i+1] 才判斷 i+1 < n 觸發記憶體越界。",
      prescription: "看清 Constraints 最大值 M 後一律宣告 arr[M + 5]；所有陣列存取務必將 i + 1 < n 寫在 && 最左邊。"
    },
    {
      id: "w3",
      title: "3. 整數溢位與極端邊界測資漏判（0、負數、INT_MIN）",
      severity: "high",
      problemIds: [494, 1573, 662, 29],
      summary: "背包 DP 漏算數字 0 會使方案翻倍（#494）、全 '0' 字串漏特判（#1573）、樹編號溢位（#662）以及 INT_MIN 轉正溢位（#29）。",
      prescription: "累加與乘法取模一律轉 long long；送出前強制手測 4 組極端輸入：全 0、含負數、單元素、最大 N。"
    },
    {
      id: "w4",
      title: "4. 前綴狀態映射 ＆ 結構體排序不熟",
      severity: "medium",
      problemIds: [525, 974, 1497, 3551],
      summary: "子陣列題未轉為前綴和查表（#525）、C 負數取模未轉正餘數（#974 / #1497），以及自訂排序比較器與置換環不熟（#3551）。",
      prescription: "順著階梯課表 Week 2：先做 #303 → #560 → #525 → #974 → #1497，一階一階把前綴和家族徹底打通。"
    }
  ],

  problems: [
    // ================= CLASSIC FOUNDATION MOTHER-PROBLEMS (打底母題庫) =================
    {
      id: 121,
      group: "foundation",
      elo: 1200,
      title: "Best Time to Buy and Sell Stock",
      titleZh: "買賣股票的最佳時機（單次交易母題）",
      slug: "best-time-to-buy-and-sell-stock",
      difficulty: "Easy",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 1,
      category: "一維歷史最小值維護",
      statement: "給定陣列 prices，prices[i] 代表第 i 天的股價。你只能選擇「某一天買入」並在「未來的某一天賣出」最多交易一次，請回傳能獲得的最大利潤；若無法獲利則回傳 0。",
      example: "輸入：prices = [7, 1, 5, 3, 6, 4]  →  輸出：5（第 2 天價格 1 買入、第 5 天價格 6 賣出，獲利 6 - 1 = 5）",
      constraints: "1 <= prices.length <= 10^5，0 <= prices[i] <= 10^4",
      hints: [
        "【提示 1：演算法方向】如果今天（第 i 天）要賣出股票，你希望是在過去哪一天買入的？不需要雙層迴圈！",
        "【提示 2：推導步驟】從左到右掃描陣列，用一個變數 minPrice 隨時記錄「到目前為止看過的最低股價」，每天計算 prices[i] - minPrice 更新最大利潤 maxProfit。",
        "【提示 3：純 C 寫法】初始化 int minPrice = prices[0], maxProfit = 0; 單層迴圈 O(N) 跑完即可，注意若 prices[i] < minPrice 就更新 minPrice。"
      ],
      rootCause: "打底定位第 1 題：檢驗能否不靠雙層迴圈 O(N²)，直接用單變數維護左前綴最優狀態（這正是後續 #1477 雙區間題的最小核心原型！）。",
      cTip: "維護 `minPrice` 與 `maxProfit`，單趟迴圈 O(N) 時間、O(1) 空間完成。"
    },
    {
      id: 283,
      group: "foundation",
      elo: 1210,
      title: "Move Zeroes",
      titleZh: "移動零（快慢雙指標原地覆寫母題）",
      slug: "move-zeroes",
      difficulty: "Easy",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 1,
      category: "快慢雙指標 (In-place)",
      statement: "給定一個整數陣列 nums，請在「不複製新陣列（原地 in-place）」的前提下，將所有 0 移到陣列最後面，同時保持所有非零元素的原本相對順序。",
      example: "輸入：nums = [0, 1, 0, 3, 12]  →  原地修改為：[1, 3, 12, 0, 0]",
      constraints: "1 <= nums.length <= 10^4，-2^31 <= nums[i] <= 2^31 - 1",
      hints: [
        "【提示 1：演算法方向】想像你有兩個指標：一個負責往前找非零數字（read），另一個指向下一個該填入非零數字的空位（write）。",
        "【提示 2：推導步驟】read 從 0 掃到 n-1：只要 nums[read] != 0，就把它寫入 nums[write] 並將 write++；全部掃完後，把 write 到 n-1 剩下的位置全部補 0（或在掃描時直接交換）。",
        "【提示 3：純 C 寫法】`int write = 0; for (int read = 0; read < numsSize; read++) if (nums[read] != 0) nums[write++] = nums[read]; while (write < numsSize) nums[write++] = 0;`"
      ],
      rootCause: "所有陣列原地修改（如 #26 去重、#27 移除元素、#443 字串壓縮）的祖師爺母題。",
      cTip: "牢記 `write` 永遠代表「已處理好的合法區間長度」，最後補零最直覺不易錯。"
    },
    {
      id: 206,
      group: "foundation",
      elo: 1230,
      title: "Reverse Linked List",
      titleZh: "反轉單向鏈結串列（C 三指標母題）",
      slug: "reverse-linked-list",
      difficulty: "Easy",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 2,
      category: "C 指標操作基本功",
      statement: "給定單向鏈結串列的頭節點 head，請將整條串列原地反轉，並回傳反轉後的新頭節點。",
      example: "輸入：head = [1 -> 2 -> 3 -> 4 -> 5]  →  輸出：[5 -> 4 -> 3 -> 2 -> 1]",
      constraints: "節點數範圍 [0, 5000]（注意空串列 head == NULL 的邊界！）",
      hints: [
        "【提示 1：演算法方向】把 cur->next 改指向前一個節點 prev 之前，誰會斷掉找不到？先把下一個節點存起來！",
        "【提示 2：推導步驟】準備三個指標 `prev = NULL`, `cur = head`。當 `cur != NULL` 時：1) `next = cur->next`；2) `cur->next = prev`；3) `prev = cur`；4) `cur = next`。最後回傳誰？回傳 `prev`！",
        "【提示 3：純 C 寫法】不需額外特判空串列，當 head 為 NULL 時迴圈不執行直接 return prev (即 NULL)，4 行迴圈一氣呵成。"
      ],
      rootCause: "台灣軟韌／IC 廠白板題出場率第 1 名！必須練到閉著眼睛 2 分鐘內零塗改寫完。",
      cTip: "口訣：存下家 (`next = cur->next`) → 轉頭指上家 (`cur->next = prev`) → 兩人齊步走 (`prev = cur; cur = next`)。"
    },
    {
      id: 20,
      group: "foundation",
      elo: 1260,
      title: "Valid Parentheses",
      titleZh: "有效的括號（純 C 手刻陣列 Stack 母題）",
      slug: "valid-parentheses",
      difficulty: "Easy",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 2,
      category: "陣列模擬 Stack",
      statement: "給定只包含 '('、')'、'{'、'}'、'['、']' 的字串 s，判斷括號是否有效配對且順序正確。",
      example: "輸入：s = \"([{}])\"  →  輸出：true；輸入：s = \"(]\" 或 s = \"]\"  →  輸出：false",
      constraints: "1 <= s.length <= 10^4",
      hints: [
        "【提示 1：演算法方向】最近打開的左括號必須最先被關閉（後進先出 LIFO），在 C 語言怎麼用 1 個陣列 + 1 個整數 `top` 做出 Stack？",
        "【提示 2：推導步驟】遇到左括號推入 stack[top++]；遇到右括號先檢查 `top == 0`（空堆疊直接回傳 false！），再檢查 `stack[--top]` 是否對應。全部跑完還要檢查什麼？`top == 0`！",
        "【提示 3：純 C 寫法】開 `char stack[10005]; int top = 0;`，特別小心全左括號 `\"(((\"`（跑完 top != 0）與全右括號 `\")\"`（top == 0 時不能讀 stack[-1]）兩種邊界！"
      ],
      rootCause: "純 C 沒有 std::stack，所有單調堆疊題（如 #739）都建立在這套 `stack[top++]` / `stack[--top]` 手感上。",
      cTip: "彈出前必檢查 `if (top == 0) return false;`，迴圈結束必回傳 `return top == 0;`。"
    },
    {
      id: 167,
      group: "foundation",
      elo: 1280,
      title: "Two Sum II - Input Array Is Sorted",
      titleZh: "兩數之和 II — 輸入為已排序陣列（相向雙指標母題）",
      slug: "two-sum-ii-input-array-is-sorted",
      difficulty: "Medium",
      status: "conquered",
      attempts: 1,
      lastResult: "Accepted (0 ms · 100%)",
      lastDate: "2026-12-08",
      week: 1,
      category: "左右夾擠雙指標",
      statement: "給定一個「已由小到大排好序」的整數陣列 numbers 與目標值 target，請在只用 O(1) 額外空間的前提下，找出相加等於 target 的兩個數，並回傳它們「從 1 開始計算 (1-indexed)」的兩個位置。",
      example: "輸入：numbers = [2, 7, 11, 15], target = 9  →  輸出：[1, 2]（2 + 7 = 9）",
      constraints: "2 <= numbers.length <= 3 * 10^4，-1000 <= numbers[i] <= 1000，保證恰有一組解",
      hints: [
        "【提示 1：演算法方向】陣列已經排好序了！如果拿最左邊最小的數 + 最右邊最大的數，總和太大該動誰？總和太小該動誰？",
        "【提示 2：推導步驟】設 `L = 0, R = n - 1`；當 `L < R` 時算 `sum = numbers[L] + numbers[R]`：若 `sum > target` 則 `R--`；若 `sum < target` 則 `L++`；相等則回傳 `{L + 1, R + 1}`。",
        "【提示 3：純 C 寫法】記得 LeetCode C 回傳陣列需 `int* ans = malloc(2 * sizeof(int)); *returnSize = 2; ans[0] = L + 1; ans[1] = R + 1; return ans;`"
      ],
      acRecord: {
        date: "2026-12-08",
        perf: "Runtime 0 ms (Beats 100.00%) · Memory 10.54 MB · Time O(N) / Space O(1)",
        notes: [
          "捨棄 Hash Table 改用相向雙指標：利用已排序單調性與 O(1) 空間限制，left = 0, right = numbersSize - 1 兩端夾擠。",
          "除錯重點 1：命中 numbers[left] + numbers[right] == target 後必須立刻 return answer，避免卡在 while (left < right) 無窮迴圈導致 TLE。",
          "除錯重點 2：回傳要求 1-indexed，需寫 left + 1 與 right + 1。"
        ],
        code: `int* twoSum(int* numbers, int numbersSize, int target, int* returnSize) {
    int left = 0, right = numbersSize - 1;
    int *answer = malloc(sizeof(int) * 2);
    *returnSize = 2;
    while (left < right) {
        if (numbers[left] + numbers[right] > target) {
            right--;
        }
        else if (numbers[left] + numbers[right] == target) {
            answer[0] = left + 1;
            answer[1] = right + 1;
            return answer;
        }
        else {
            left++;
        }
    }
    return answer;
}`
      },
      rootCause: "相向雙指標（3Sum、盛最多水的容器 #11）的基礎原型，訓練利用單調性每次排除一整排不可能組合的直覺。",
      cTip: "C 語言回傳動態陣列別忘了設 `*returnSize = 2;`！"
    },
    {
      id: 303,
      group: "foundation",
      elo: 1240,
      title: "Range Sum Query - Immutable",
      titleZh: "靜態區間和查詢（一維前綴和入門母題）",
      slug: "range-sum-query-immutable",
      difficulty: "Easy",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 2,
      category: "一維前綴和 (Prefix Sum)",
      statement: "給定一個不會修改的整數陣列 nums，請設計資料結構支援高達 10^4 次的 sumRange(left, right) 查詢，每次在 O(1) 時間內回傳閉區間 nums[left..right] 的總和。",
      example: "輸入：nums = [-2, 0, 3, -5, 2, -1]  →  sumRange(0, 2) 回傳 1；sumRange(2, 5) 回傳 -1",
      constraints: "1 <= nums.length <= 10^4，最多查詢 10^4 次",
      hints: [
        "【提示 1：演算法方向】如果預先算好「前 i 個數字的總和」，怎麼用一次減法算出第 left 到第 right 個數字的和？",
        "【提示 2：推導步驟】開長度 `n + 1` 的前綴陣列 `pref`（設 `pref[0] = 0`，`pref[i + 1] = pref[i] + nums[i]`），這樣查詢 `[left, right]` 就永遠是 `pref[right + 1] - pref[left]`，完全不用特判 `left == 0`！",
        "【提示 3：純 C 寫法】養成 `pref` 長度開 `n + 1`、`pref[0] = 0` 的習慣，能幫你避開 90% 前綴和題目的 `left - 1 < 0` 越界錯誤！"
      ],
      rootCause: "前綴和家族（#560、#525、#974、#1477、#862）的地基：必須把 `pref[R+1] - pref[L]` 練成反射動作。",
      cTip: "永遠使用 `n + 1` 長度且 `pref[0] = 0` 的 1-indexed 前綴和陣列！"
    },
    {
      id: 704,
      group: "foundation",
      elo: 1250,
      title: "Binary Search & First/Last Position (#34)",
      titleZh: "標準二分搜尋與左右邊界查找",
      slug: "find-first-and-last-position-of-element-in-sorted-array",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 3,
      category: "二分搜尋邊界模板",
      statement: "給定已排序（可能含重複數字）的整數陣列 nums 與目標值 target，請在 O(log N) 時間內找出 target 在陣列中的「第一個出現位置」與「最後一個出現位置」；若不存在則回傳 [-1, -1]。",
      example: "輸入：nums = [5, 7, 7, 8, 8, 10], target = 8  →  輸出：[3, 4]",
      constraints: "0 <= nums.length <= 10^5（注意空陣列 n == 0！）",
      hints: [
        "【提示 1：演算法方向】寫一個萬用函式 `lowerBound(nums, n, x)`：找出「第一個 >= x 的索引」，那要怎麼同時求出 target 的起點與終點？",
        "【提示 2：推導步驟】target 的起點就是 `L = lowerBound(nums, n, target)`；若 `L == n || nums[L] != target` 代表沒找到回傳 `[-1, -1]`；否則終點就是「第一個 >= target + 1 的位置再減 1」，即 `R = lowerBound(nums, n, target + 1) - 1`！",
        "【提示 3：純 C 寫法】閉區間寫法：`int l = 0, r = n - 1; while (l <= r) { int m = l + (r - l) / 2; if (nums[m] >= x) r = m - 1; else l = m + 1; } return l;` —— 只背這一種寫法，一輩子不會死迴圈！"
      ],
      rootCause: "二分搜最怕每次臨時湊 `l < r` 或 `l <= r` 導致無窮迴圈，固定一套閉區間 `lowerBound` 即可通殺所有二分題。",
      cTip: "只記一套閉區間 `while (l <= r)` 找第一個滿足條件的 `l`，絕不混用多種邊界！"
    },
    {
      id: 209,
      group: "foundation",
      elo: 1380,
      title: "Minimum Size Subarray Sum",
      titleZh: "總和 >= Target 的最短連續子陣列（滑動視窗母題）",
      slug: "minimum-size-subarray-sum",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 1,
      category: "同向雙指標滑動視窗",
      statement: "給定一個「全部皆為正整數」的陣列 nums 與正整數 target，請找出元素總和「大於等於 target」的最短連續子陣列長度；若整個陣列加起來都不到 target 則回傳 0。",
      example: "輸入：target = 7, nums = [2, 3, 1, 2, 4, 3]  →  輸出：2（子陣列 [4, 3] 長度為 2 最短）",
      constraints: "1 <= nums.length <= 10^5，1 <= nums[i] <= 10^4，1 <= target <= 10^9",
      hints: [
        "【提示 1：演算法方向】因為所有數字都是正數，視窗右邊界 R 往右擴時總和一定變大；一旦總和 >= target，接下來該移動哪一邊來嘗試縮短長度？",
        "【提示 2：推導步驟】外層 `for (int R = 0; R < n; R++)` 把 `nums[R]` 加進 `sum`；內層用 `while (sum >= target)`（注意是 while 不是 if！）更新最短長度 `R - L + 1`，並把 `nums[L++]` 扣掉縮左界。",
        "【提示 3：純 C 寫法】初始化 `int ans = n + 1;` 最後判斷 `return ans > n ? 0 : ans;`。想一想：這題學會後，跟舊錯題 #1477 是不是只差多記一個左邊歷史最短陣列！"
      ],
      rootCause: "滑動視窗最核心母題（攻克 #1477 前必備階梯），檢驗 `for R` 搭 `while L` 的 O(N) 模板。",
      cTip: "所有同向滑動視窗都是固定結構：外層 `R` 每次右移一格納入元素，內層 `while` 持續移動 `L` 直到條件不再滿足（或維持合法）。"
    },
    {
      id: 3,
      group: "foundation",
      elo: 1400,
      title: "Longest Substring Without Repeating Characters",
      titleZh: "無重複字元的最長子字串（視窗 + 計數表母題）",
      slug: "longest-substring-without-repeating-characters",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 1,
      category: "滑動視窗 + ASCII 頻率表",
      statement: "給定一個字串 s（可包含英文字母、數字、符號與空白），請找出其中「不含任何重複字元」的最長連續子字串長度。",
      example: "輸入：s = \"abcabcbb\"  →  輸出：3（\"abc\" 長度 3）；輸入：s = \"pwwkew\"  →  輸出：3（\"wke\" 長度 3）",
      constraints: "0 <= s.length <= 5 * 10^4，由標準 ASCII 字元組成",
      hints: [
        "【提示 1：演算法方向】在 C 語言處理 ASCII 字元完全不用雜湊表，開一個多大的 int 陣列就能當 O(1) 字典？",
        "【提示 2：推導步驟】開 `int cnt[128] = {0};`！右指標 R 加入字元 `c = (unsigned char)s[R]` 讓 `cnt[c]++`；只要 `cnt[c] > 1`（代表剛剛造成重複了），就持續把 `cnt[(unsigned char)s[L++]]--` 直到 `cnt[c] == 1`，再更新最大長度 `R - L + 1`。",
        "【提示 3：純 C 寫法】將 `char` 當陣列索引時轉成 `(unsigned char)` 是純 C 好習慣（防止擴展 ASCII 負數索引越界）。"
      ],
      rootCause: "把「求最短滑動視窗 (#209)」與「求最長滑動視窗 (#3)」兩套內層 while 條件對比練熟，視窗題就全通了。",
      cTip: "求最長：內層 `while (視窗不合法) 縮左界`，出 while 後視窗保證合法，此時更新 `maxLen`！"
    },
    {
      id: 153,
      group: "foundation",
      elo: 1440,
      title: "Find Minimum in Rotated Sorted Array",
      titleZh: "尋找旋轉排序陣列中的最小值（二段性二分母題）",
      slug: "find-minimum-in-rotated-sorted-array",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 3,
      category: "二段性二分搜尋",
      statement: "原本遞增排序且無重複元素的陣列（如 [0,1,2,4,5,6,7]）經過若干次旋轉變成了兩段遞增（如 [4,5,6,7,0,1,2]）。請在 O(log N) 時間內找出陣列中的最小元素。",
      example: "輸入：nums = [3, 4, 5, 1, 2]  →  輸出：1",
      constraints: "1 <= nums.length <= 5000，元素互不相同",
      hints: [
        "【提示 1：演算法方向】拿中間值 `nums[mid]` 跟「陣列最後一個元素 `nums[n - 1]`」比大小，能立刻判斷 `mid` 落在左半高山區還是右半低谷區嗎？",
        "【提示 2：推導步驟】右半低谷區（含最小值本身）的所有數字都 `<= nums[n - 1]`，左半高山區都 `> nums[n - 1]`！所以這題本質就是用二分搜尋找「第一個 <= nums[n - 1] 的位置」！",
        "【提示 3：純 C 寫法】直接套同一套閉區間模板：`int last = nums[n - 1], l = 0, r = n - 1; while (l <= r) { int m = l + (r - l) / 2; if (nums[m] <= last) r = m - 1; else l = m + 1; } return nums[l];`"
      ],
      rootCause: "訓練「不是找特定數字，而是找某個布林性質從 false 變成 true 的分界點」——這是進階二分搜的核心靈魂。",
      cTip: "比較基準選固定的 `nums[n - 1]` 最穩，連完全沒旋轉的遞增陣列也能一次算對！"
    },
    {
      id: 875,
      group: "foundation",
      elo: 1520,
      title: "Koko Eating Bananas",
      titleZh: "愛吃香蕉的珂珂（對答案二分搜尋母題）",
      slug: "koko-eating-bananas",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 3,
      category: "對答案二分搜尋",
      statement: "有 n 堆香蕉 piles[i]，警衛會在 h 小時後回來。珂珂決定每小時吃 k 根香蕉（若某堆不足 k 根則吃完該堆後該小時不再吃別堆）。請找出能讓她在 h 小時內吃完所有香蕉的「最小整數速度 k」。",
      example: "輸入：piles = [3, 6, 7, 11], h = 8  →  輸出：4（速度 4 需耗時 1 + 2 + 2 + 3 = 8 小時剛好來得及）",
      constraints: "1 <= piles.length <= 10^4，piles.length <= h <= 10^9，1 <= piles[i] <= 10^9",
      hints: [
        "【提示 1：演算法方向】速度 k 越快，總耗時越少（具單調性）！最小可能速度是 1，最大需要超過 `max(piles)` 嗎？不需要！所以直接對速度 `k` 在 `[1, maxPile]` 二分搜尋！",
        "【提示 2：推導步驟】寫一個檢查函式 `canFinish(piles, n, h, speed)`：每堆耗時無條件進位公式為 `(piles[i] + speed - 1) / speed`，加總看是否 `<= h`。",
        "【提示 3：純 C 寫法】大坑提醒：當 `speed = 1` 時，總耗時最高可達 `10^4 * 10^9 = 10^13`，超過 32-bit int！累加耗時變數 `hours` 務必宣告為 `long long`！"
      ],
      rootCause: "所有「求最小化最大值／最大化最小值」（包含舊錯題 #2333 另一種解法）的標準母題。",
      cTip: "正整數無條件進位除法公式 `(a + b - 1) / b`（或 `(long long)` 防加法溢位）必背，別用 `ceil((double)a / b)` 避免浮點誤差！"
    },
    {
      id: 102,
      group: "foundation",
      elo: 1360,
      title: "Binary Tree Level Order Traversal",
      titleZh: "二元樹的層序走訪（純 C 手刻陣列 Queue BFS 母題）",
      slug: "binary-tree-level-order-traversal",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 3,
      category: "樹與圖的 BFS 層序模板",
      statement: "給定二元樹根節點 root，請依「由上而下、每層由左而右」的層序（Level Order）將節點值逐層分組回傳為二維陣列。",
      example: "輸入：root = [3, 9, 20, null, null, 15, 7]  →  輸出：[[3], [9, 20], [15, 7]]",
      constraints: "樹中節點數範圍 [0, 2000]",
      hints: [
        "【提示 1：演算法方向】在 C 語言寫 BFS 最簡單的方法：已知總節點數最多 2000，每個節點只會入隊一次，直接開 `struct TreeNode* q[2005]; int head = 0, tail = 0;` 就夠用了！",
        "【提示 2：推導步驟】怎麼知道「這一層有幾個節點」？在每輪 `while (head < tail)` 一開始，先記錄 `int levelSize = tail - head;`，然後跑 `for (int i = 0; i < levelSize; i++)` 剛好把這一層全部彈完並把下一層推入 `q[tail++]`！",
        "【提示 3：純 C 寫法】注意 LeetCode C 二維回傳需同時填寫 `*returnSize`（總層數）與 `(*returnColumnSizes)[level] = levelSize`；記得特判 `if (!root) { *returnSize = 0; return NULL; }`。"
      ],
      rootCause: "熟練 `head / tail` 陣列佇列與 `levelSize = tail - head` 分層法，所有 BFS 最短步數題與 #662 樹寬度題都能秒寫骨架。",
      cTip: "節點上限已知時，線性陣列 `q[MAXN]` 配 `head`、`tail` 是 C 語言寫 BFS 最快最穩的寫法。"
    },
    {
      id: 200,
      group: "foundation",
      elo: 1480,
      title: "Number of Islands",
      titleZh: "島嶼數量（2D 網格 DFS / BFS 連通塊母題）",
      slug: "number-of-islands",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 3,
      category: "2D 網格四方向 DFS",
      statement: "給定一個由 '1'（陸地）與 '0'（水）組成的 m x n 二維字元網格 grid，上下左右相連的陸地視為同一座島嶼，請計算網格中共有幾座島嶼。",
      example: "輸入：4x5 網格左上三塊相連 '1'、中間一塊 '1'、右下兩塊 '1'  →  輸出：3",
      constraints: "1 <= m, n <= 300，grid[r][c] 為 '0' 或 '1'",
      hints: [
        "【提示 1：演算法方向】雙層迴圈掃過每一格：每當發現一塊還沒走過的陸地 `'1'`，島嶼數 `+1`，接著怎麼把跟它相連的整座島一次標記掉避免重複算？",
        "【提示 2：推導步驟】寫一個遞迴函式 `dfs(grid, m, n, r, c)`：先檢查越界 `r < 0 || r >= m || c < 0 || c >= n` 或 `grid[r][c] != '1'` 則直接 `return`；否則把 `grid[r][c] = '0'`（沉島標記已走過！），再遞迴呼叫上下左右四格。",
        "【提示 3：純 C 寫法】注意 LeetCode C 給的參數 `gridColSize` 是陣列指標，行數 `int m = gridSize, n = gridColSize[0];`！"
      ],
      rootCause: "Google 與外商最常考的矩陣圖論起手式，必須能在 10 分鐘內零失誤寫出邊界檢查與四方向陣列 `dr[4], dc[4]`。",
      cTip: "進入 `dfs` 第一行立刻做越界與狀態判斷，第二行立刻改值標記 visited，絕不會無限遞迴 Stack Overflow！"
    },
    {
      id: 994,
      group: "foundation",
      elo: 1510,
      title: "Rotting Oranges",
      titleZh: "腐爛的橘子（多源頭同步 BFS 最短時間母題）",
      slug: "rotting-oranges",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 3,
      category: "多源 BFS 最短擴散步數",
      statement: "在 m x n 網格中，0 代表空格、1 代表新鮮橘子、2 代表腐爛橘子。每經過 1 分鐘，所有腐爛橘子上下左右相鄰的新鮮橘子都會腐爛。求最少幾分鐘後網格內不再有新鮮橘子；若永遠有橘子不會腐爛則回傳 -1。",
      example: "輸入：grid = [[2,1,1],[1,1,0],[0,1,1]]  →  輸出：4",
      constraints: "1 <= m, n <= 10",
      hints: [
        "【提示 1：演算法方向】一開始可能同時有「好幾顆」爛橘子一起往外擴散！這不能用 DFS，要用 BFS：怎麼讓多個起點同時在第 0 分鐘出發？",
        "【提示 2：推導步驟】一開始掃全圖：把「所有初始值為 2 的座標」全部一起塞進 Queue，同時統計新鮮橘子總數 `fresh`（若一開始 `fresh == 0` 直接回傳 `0`！）。之後每跑完一層 `levelSize` 代表過了 1 分鐘。",
        "【提示 3：純 C 寫法】把鄰居推入 Queue 的當下就要立刻把 `grid[nr][nc] = 2` 並 `fresh--`（絕不能等彈出時才改，否則同一顆橘子會被重複塞進 Queue 好幾次！）。"
      ],
      rootCause: "單源與多源 BFS 的標準分水嶺，牢記「入隊即標記 visited」與特判初始 `fresh == 0`。",
      cTip: "BFS 鐵律：推入 `q[tail++]` 的同一瞬間修改狀態標記，防止重複入隊爆記憶體！"
    },
    {
      id: 560,
      group: "foundation",
      elo: 1560,
      title: "Subarray Sum Equals K",
      titleZh: "和為 K 的連續子陣列個數（前綴和 + uthash 必修母題）",
      slug: "subarray-sum-equals-k",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 2,
      category: "前綴和 + uthash 計數表",
      statement: "給定一個「可能包含負數與 0」的整數陣列 nums 與整數 k，請統計陣列中共有多少個「元素總和恰好等於 k」的連續子陣列。",
      example: "輸入：nums = [1, 1, 1], k = 2  →  輸出：2（前兩個 [1,1] 與後兩個 [1,1]）；輸入：nums = [1, -1, 0], k = 0  →  輸出：3",
      constraints: "1 <= nums.length <= 2 * 10^4，-1000 <= nums[i] <= 1000，-10^7 <= k <= 10^7",
      hints: [
        "【提示 1：演算法方向】因為有負數和 0，不能用滑動視窗！若目前累加到位置 i 的前綴和為 `sum`，我們想找過去有幾個位置 j 滿足 `sum - pref[j] == k`，移項後代表要在雜湊表查哪個數字出現過幾次？",
        "【提示 2：推導步驟】代表要查 `sum - k` 過去出現過幾次！步驟：1) 先在雜湊表存入 `{key: 0, count: 1}`（代表空前綴）；2) 每走到 i 更新 `sum += nums[i]`，先查 `sum - k` 的次數加進 `ans`，再把 `sum` 的出現次數 `+1`（先查再存才不會在 k=0 時把自己算進去！）。",
        "【提示 3：純 C 寫法】直接打開本工作台「C 模板庫」複製 `uthash_map.c` 結構練習一次！練熟這題後，#525、#974、#1497 全都是同一套邏輯！"
      ],
      rootCause: "這題是你突破純 C 容器瓶頸與前綴和家族的最關鍵母題！值得反覆默寫 3 次直到完全不用看模板。",
      cTip: "一定記得初始化 `put(0, 1)`，且迴圈內順序永遠是「1. 累加 sum → 2. 查 sum - k 累加答案 → 3. 把當前 sum 次數 +1」。"
    },
    {
      id: 974,
      group: "foundation",
      elo: 1610,
      title: "Subarray Sums Divisible by K",
      titleZh: "和可被 K 整除的連續子陣列個數（負數同餘母題）",
      slug: "subarray-sums-divisible-by-k",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 2,
      category: "前綴同餘 + 正餘數轉換",
      statement: "給定一個可含負數的整數陣列 nums 與正整數 k，請回傳元素總和「能被 k 整除」的非空連續子陣列總數。",
      example: "輸入：nums = [4, 5, 0, -2, -3, 1], k = 5  →  輸出：7",
      constraints: "1 <= nums.length <= 3 * 10^4，-10^4 <= nums[i] <= 10^4，2 <= k <= 10^4",
      hints: [
        "【提示 1：演算法方向】兩個前綴和 `pref[R]` 與 `pref[L]` 相減能被 `k` 整除，代表這兩個前綴和除以 `k` 的什麼東西完全相等？",
        "【提示 2：推導步驟】代表它們模 `k` 的「正餘數」相同！因為 `k <= 10^4` 很小，連 uthash 都不用，直接開 `int cnt[10005] = {0}; cnt[0] = 1;`！",
        "【提示 3：純 C 寫法】因為 `nums[i]` 有負數，C 語言取正餘數必寫：`rem = ((sum % k) + k) % k; ans += cnt[rem]; cnt[rem]++;` —— 這招學會就能直接回去秒殺舊錯題 #1497！"
      ],
      rootCause: "銜接 #560 與舊錯題 #1497 的完美橋樑，把 C 負數同餘公式刻進骨子裡。",
      cTip: "餘數範圍固定在 `0..k-1`，直接開陣列 `cnt[k]` 比雜湊表更快！"
    },
    {
      id: 739,
      group: "foundation",
      elo: 1590,
      title: "Daily Temperatures",
      titleZh: "每日溫度 — 下一個更高溫在幾天後（單調堆疊母題）",
      slug: "daily-temperatures",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 2,
      category: "單調遞減堆疊 (Monotonic Stack)",
      statement: "給定整數陣列 temperatures 代表每天氣溫，請回傳陣列 answer，其中 answer[i] 代表第 i 天之後「至少要等幾天才會出現更高的氣溫」；若之後都不會升溫則填 0。",
      example: "輸入：temperatures = [73, 74, 75, 71, 69, 72, 76, 73]  →  輸出：[1, 1, 4, 2, 1, 1, 0, 0]",
      constraints: "1 <= temperatures.length <= 10^5，30 <= temperatures[i] <= 100",
      hints: [
        "【提示 1：演算法方向】把「還沒找到更暖日子的天數索引 idx」暫存在 Stack 裡；當今天溫度 `T[i]` 比堆疊頂端那天的溫度還要高時，發生了什麼事？",
        "【提示 2：推導步驟】代表堆疊頂端那天 `prevIdx` 等到答案了！用 `while (top > 0 && T[i] > T[stack[top - 1]])` 持續彈出 `prev = stack[--top]`，填上 `ans[prev] = i - prev`；結算完再把今天的索引 `i` 推入 `stack[top++]`。",
        "【提示 3：純 C 寫法】用 `calloc(n, sizeof(int))` 配置 `ans`，沒被彈出的位置天生就是 0，完全不用事後補 0！"
      ],
      rootCause: "凡是看到「找右邊/左邊第一個更大或更小的元素」，100% 都是這個 8 行單調堆疊模板！",
      cTip: "Stack 裡面永遠存「索引 `i`」而不是存數值本身，這樣既能算距離 `i - prev` 又能查原陣列 `T[idx]`！"
    },
    {
      id: 198,
      group: "foundation",
      elo: 1490,
      title: "House Robber",
      titleZh: "打家劫舍 — 不相鄰元素最大總和（一維 DP 母題）",
      slug: "house-robber",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 4,
      category: "一維動態規劃（選與不選）",
      statement: "一排房屋各自有現金 nums[i]，但相鄰的兩間房屋若同時被偷就會觸發警報。請計算在不觸發警報的前提下，今晚最多能偷到多少金額。",
      example: "輸入：nums = [2, 7, 9, 3, 1]  →  輸出：12（偷第 1、3、5 間：2 + 9 + 1 = 12）",
      constraints: "1 <= nums.length <= 100，0 <= nums[i] <= 400",
      hints: [
        "【提示 1：演算法方向】走到第 i 間房子時只有兩種決定：「不偷第 i 間」跟「偷第 i 間」，這兩種決定的最大金額分別跟前幾間有什麼關係？",
        "【提示 2：推導步驟】定義 `dp[i]` 為考慮前 i 間的最大收益：不偷第 i 間可得 `dp[i-1]`；偷第 i 間則第 i-1 間不能偷，可得 `dp[i-2] + nums[i]`。轉移式：`dp[i] = max(dp[i-1], dp[i-2] + nums[i])`！",
        "【提示 3：純 C 寫法】只需要兩個變數 `prev2 = 0, prev1 = 0` 滾動更新：`int cur = prev1 > prev2 + nums[i] ? prev1 : prev2 + nums[i]; prev2 = prev1; prev1 = cur;`，連陣列都不用開！"
      ],
      rootCause: "所有「選或不選」動態規劃的起點，把狀態定義與邊界想清楚比背公式重要十倍。",
      cTip: "用 `prev2 = 0, prev1 = 0` 起步，連 `n == 1` 都自動正確不越界！"
    },
    {
      id: 322,
      group: "foundation",
      elo: 1530,
      title: "Coin Change",
      titleZh: "零錢兌換 — 湊出金額的最少硬幣數（完全背包母題）",
      slug: "coin-change",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 4,
      category: "一維背包 DP 與 INF 防溢位",
      statement: "給定不同面額的硬幣陣列 coins 與總金額 amount（每種硬幣數量無限），請計算湊出恰好 amount 所需的「最少硬幣個數」；若湊不出來則回傳 -1。",
      example: "輸入：coins = [1, 2, 5], amount = 11  →  輸出：3（5 + 5 + 1 = 11）",
      constraints: "1 <= coins.length <= 12，1 <= coins[i] <= 2^31 - 1，0 <= amount <= 10^4",
      hints: [
        "【提示 1：演算法方向】注意 greedy 先拿最大面額是錯的（例如硬幣 [1, 3, 4] 湊 6，貪心拿 4+1+1=3 顆，正解是 3+3=2 顆）！必須對每個金額 `x = 1..amount` 算最少幾顆。",
        "【提示 2：推導步驟】設 `dp[0] = 0`，其餘 `dp[1..amount]` 初始化為 `amount + 1`（代表無限大 INF，為什麼不設 `INT_MAX`？因為 `INT_MAX + 1` 在 C 會溢位變負數！）。對每個金額 `x` 嘗試每種硬幣 `c <= x`：`dp[x] = min(dp[x], dp[x - c] + 1)`。",
        "【提示 3：純 C 寫法】回傳時判斷 `dp[amount] > amount ? -1 : dp[amount]`，乾淨避開 `INT_MAX + 1` 溢位陷阱！"
      ],
      rootCause: "訓練背包 DP 初始化與 C 語言 `INF = amount + 1`（或 `0x3f3f3f3f`）防加法溢位的重要母題。",
      cTip: "在 C 寫最短路或求最小值 DP 時，千萬別用 `INT_MAX` 直接 `+ 1`！"
    },
    {
      id: 207,
      group: "foundation",
      elo: 1660,
      title: "Course Schedule",
      titleZh: "課程表 — 先修課有向圖環檢測（拓撲排序母題）",
      slug: "course-schedule",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "經典母題",
      week: 4,
      category: "Kahn's BFS 拓撲排序",
      statement: "總共有 numCourses 門課（編號 0 到 n-1），prerequisites[i] = [a, b] 代表修課 a 之前必須先修完課 b（即邊 b -> a）。請判斷是否有可能修完所有課程（亦即有向圖中沒有循環依賴死結）。",
      example: "輸入：numCourses = 2, prerequisites = [[1, 0], [0, 1]]  →  輸出：false（互相卡死成環）",
      constraints: "1 <= numCourses <= 2000，0 <= prerequisites.length <= 5000",
      hints: [
        "【提示 1：演算法方向】哪些課「現在馬上就能修」？就是沒有任何先修課卡住它、也就是「入度 (in-degree) == 0」的課！",
        "【提示 2：推導步驟】Kahn 演算法：1) 建圖並統計每門課 `indeg[a]++`；2) 把所有 `indeg[u] == 0` 的課放進 Queue；3) 每次彈出 `u` 代表修完 1 門課 (`taken++`)，並把所有後續課 `v` 的 `indeg[v]--`，一旦減成 0 就推入 Queue；4) 最後看 `taken == numCourses`！",
        "【提示 3：純 C 寫法】在純 C 建稀疏有向圖最快的方法是「鏈式前向星」：`int head[2005], to[5005], nxt[5005]` 三個靜態陣列（初始化 `head` 為 -1），完全不用 `realloc` 動態二維指標陣列！"
      ],
      rootCause: "檢驗你之前解過的 #210 是否已真正內化為不看 AI 也能獨立手刻 C 鄰接表的真功夫。",
      cTip: "純 C 寫圖論必學 `head / to / nxt` 靜態陣列鄰接表：5 行建圖、零記憶體洩漏、常數飛快！"
    },
    {
      id: 1011,
      group: "foundation",
      elo: 1725,
      title: "Capacity To Ship Packages Within D Days",
      titleZh: "在 D 天內送達包裹的最低船隻運載量（1700 進階檢定 1）",
      slug: "capacity-to-ship-packages-within-d-days",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "1700 檢定題",
      week: 3,
      category: "對答案二分搜尋 + 貪心模擬",
      statement: "輸送帶上有包裹 weights[i]，必須按照原陣列順序裝船並在 days 天內全部運完。每天裝載總重量不能超過船的最大運載量 cap，請找出能準時在 days 天內運完所有包裹的「最小船隻運載量 cap」。",
      example: "輸入：weights = [1,2,3,4,5,6,7,8,9,10], days = 5  →  輸出：15",
      constraints: "1 <= days <= weights.length <= 5 * 10^4，1 <= weights[i] <= 500",
      hints: [
        "【提示 1：演算法方向】二分搜尋的下界 `l` 絕不是 1，而是 `max(weights)`（否則最重的那件包裹永遠上不了船）！上界 `r` 是 `sum(weights)`。",
        "【提示 2：推導步驟】給定測試船重 `cap`，從左到右貪心裝貨：超過 `cap` 就換下一天（`needDays++` 並重設當日重量為當前包裹），看 `needDays <= days`。",
        "【提示 3：純 C 寫法】注意 `needDays` 初始值為 `1`（第一天已經開始裝了），不是 `0`！"
      ],
      rootCause: "1700 分段檢定題：測試能否獨立對齊二分上下界（max 與 sum）並一次寫對天數計數。",
      cTip: "下界 `max(weights)`、上界 `sum(weights)`，裝不下換天時 `days = 1` 起跳。"
    },
    {
      id: 743,
      group: "foundation",
      elo: 1715,
      title: "Network Delay Time",
      titleZh: "網路延遲時間（1700 進階檢定 2：圖論 Dijkstra 最短路徑）",
      slug: "network-delay-time",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "1700 檢定題",
      week: 3,
      category: "單源最短路徑 (Dijkstra)",
      statement: "有 n 個網路節點（1 到 n），times[i] = [u, v, w] 代表訊號從 u 傳到 v 需耗時 w。從起點 k 發出訊號，求「所有 n 個節點都收到訊號」所需的最少時間；若有任何節點收不到則回傳 -1。",
      example: "輸入：times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2  →  輸出：2",
      constraints: "1 <= k <= n <= 100，1 <= times.length <= 6000，0 <= w <= 100",
      hints: [
        "【提示 1：演算法方向】權重 `w >= 0` 求單源最短路徑！注意 `n <= 100` 非常小——在純 C 語言甚至「不用手刻 Heap」，寫樸素版 O(N²) Dijkstra 就能 0ms 過關！",
        "【提示 2：推導步驟】開鄰接矩陣 `g[105][105]` 初始化為 `INF (0x3f3f3f3f)`，距離陣列 `dist[1..n]` 設 `INF`、`dist[k] = 0`。重複 n 輪：每輪找「尚未確定且 dist 最小的點 u」，標記 `vis[u] = true`，再用 `u` 鬆弛所有鄰居 `v`！",
        "【提示 3：純 C 寫法】小心題目可能給重邊（一般無重邊，但建圖寫 `if (w < g[u][v]) g[u][v] = w` 最保險），最後答案是 `max(dist[1..n])`。"
      ],
      rootCause: "1700+ 圖論試金石：檢驗純 C 實作 Dijkstra 最短路徑的熟練度。",
      cTip: "稠密小圖 (`n <= 500`) 在 C 直接用 O(N²) 陣列版 Dijkstra 比手刻 Heap 短一半且零 Bug！"
    },
    {
      id: 146,
      group: "foundation",
      elo: 1750,
      title: "LRU Cache",
      titleZh: "LRU 快取機制（1750 進階檢定 3：純 C 雙向鏈結串列實戰）",
      slug: "lru-cache",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "1750 檢定題",
      week: 4,
      category: "雙向鏈結串列 + O(1) 查表",
      statement: "請實作最近最少使用快取 (LRU Cache)，要求 get(key) 與 put(key, value) 皆為 O(1) 時間：當容量超過 capacity 時，必須淘汰「最久未被存取（get 或 put）」的那筆鍵值。",
      example: "容量 2：put(1,1) → put(2,2) → get(1)=1 → put(3,3) 淘汰 key 2 → get(2)=-1",
      constraints: "1 <= capacity <= 3000，0 <= key <= 10^4，0 <= value <= 10^5，最多 2 * 10^5 次操作",
      hints: [
        "【提示 1：演算法方向】一線軟韌與 Google 最愛考的資料結構設計神題！看清楚 `0 <= key <= 10000`：在純 C 直接開指標陣列 `Node* map[10005] = {NULL};` 當 O(1) Hash Map，搭配一條含首尾哨兵（Dummy Head & Tail）的雙向鏈結串列！",
        "【提示 2：推導步驟】寫兩個只有 4 行的輔助小函式：`detach(node)`（把節點從原位置拔出來）與 `insertFront(head, node)`（插到最前面代表剛用過）。淘汰時直接拔掉 `tail->prev`！",
        "【提示 3：純 C 寫法】有了 Dummy Head 與 Dummy Tail，拔節點永遠是 `node->prev->next = node->next; node->next->prev = node->prev;`，完全沒有任何 NULL 特判！"
      ],
      rootCause: "1750 分白板黃金試金石：能不看提示用純 C 一次寫出 Dummy 雙向串列 LRU，指標功力絕對超過 1750！",
      cTip: "雙哨兵節點 (`head <-> ... <-> tail`) + `Node* map[10005]`，純 C 寫起來乾淨俐落！"
    },
    {
      id: 907,
      group: "foundation",
      elo: 1976,
      title: "Sum of Subarray Minimums",
      titleZh: "所有子陣列的最小值總和（Knight 級檢定：單調堆疊貢獻法）",
      slug: "sum-of-subarray-minimums",
      difficulty: "Medium",
      status: "review",
      attempts: 1,
      lastResult: "Knight 檢定題",
      week: 4,
      category: "單調堆疊左右邊界貢獻法",
      statement: "給定正整數陣列 arr，請計算所有非空連續子陣列 b 的 min(b) 加總結果，答案對 10^9 + 7 取模。",
      example: "輸入：arr = [3, 1, 2, 4]  →  輸出：17（各子陣列最小值為 3, 1, 2, 4, 1, 1, 2, 1, 1, 1，總和 17）",
      constraints: "1 <= arr.length <= 3 * 10^4，1 <= arr[i] <= 3 * 10^4",
      hints: [
        "【提示 1：演算法方向】不能枚舉子陣列！反過來想「每個數字 `arr[i]` 在幾個子陣列裡擔任最小值」？往左找第一個比它小的 `L`、往右找第一個比它小的 `R`，那左端點有 `(i - L)` 種選法、右端點有 `(R - i)` 種選法！",
        "【提示 2：推導步驟】遇到重複數字（如 `[2, 2]`）怎麼避免算兩次或漏算？關鍵：左邊找「嚴格小於 `<`」，右邊找「小於等於 `<=`」（一嚴一寬，不重不漏）！",
        "【提示 3：純 C 寫法】貢獻值 `((long long)arr[i] * (i - L) % MOD) * (R - i) % MOD` 務必分兩段取模防溢位！"
      ],
      rootCause: "1976 分水嶺代表題：測試能否從「母題 #739 單調堆疊」躍升到「元素貢獻法 + 重複元素不重不漏處理」。",
      cTip: "左嚴格 `<`、右非嚴格 `<=` 是所有單調堆疊貢獻題的標準防重複鐵律。"
    },
    {
      id: 1235,
      group: "foundation",
      elo: 2023,
      title: "Maximum Profit in Job Scheduling",
      titleZh: "規劃兼職工作的最大報酬（Guardian 級檢定：排序 + 二分 + DP）",
      slug: "maximum-profit-in-job-scheduling",
      difficulty: "Hard",
      status: "review",
      attempts: 1,
      lastResult: "Guardian 檢定題",
      week: 4,
      category: "區間排程 DP + 二分搜尋",
      statement: "給定 n 份兼職工作的開始時間 startTime[i]、結束時間 endTime[i] 與報酬 profit[i]。若兩份工作時間重疊則不能同時接（但在時間點 t 結束的工作可無縫銜接從時間點 t 開始的工作），求能獲得的最大總報酬。",
      example: "輸入：startTime = [1,2,3,3], endTime = [3,4,5,6], profit = [50,10,40,70]  →  輸出：120（選第 1 份 [1,3] 得 50 與第 4 份 [3,6] 得 70）",
      constraints: "1 <= n <= 5 * 10^4，1 <= startTime[i] < endTime[i] <= 10^9",
      hints: [
        "【提示 1：演算法方向】把所有工作按「結束時間 `endTime`」由小到大排序！走到第 i 份工作時，一樣只有兩種選擇：「不接這份工作」或「接這份工作」。",
        "【提示 2：推導步驟】若要接第 i 份工作，前面最後一份能接的工作 j 必須滿足 `jobs[j].end <= jobs[i].start`！因為已經按 `endTime` 排好序了，怎麼快速找到最大的 `j`？用二分搜尋！",
        "【提示 3：純 C 寫法】`dp[i] = max(dp[i - 1], jobs[i].profit + dp[j])`（若找不到 j 則加 0），二分搜尋尋找最後一個 `end <= start`（即第一個 `> start` 的位置減 1）。"
      ],
      rootCause: "2023 分經典 Hard 檢定題：融合結構體 qsort、閉區間二分與線性 DP，是 Google / Meta 高頻實戰 Hard。",
      cTip: "將 `(start, end, profit)` 綁進 struct 按 `end` 排序，二分搜尋找最後一個相容工作。"
    },
    {
      id: 1049,
      group: "foundation",
      elo: 2092,
      title: "Last Stone Weight II",
      titleZh: "最後一塊石頭的重量 II（Guardian 級檢定：差值最小化 0/1 背包）",
      slug: "last-stone-weight-ii",
      difficulty: "Medium",
      status: "conquered",
      attempts: 1,
      lastResult: "已通關 (2092分代表作)",
      week: 4,
      category: "0/1 背包總和均分轉化",
      statement: "給定一組正整數石頭重量 stones，每回合任選兩顆石頭相撞抵消（x == y 全碎，否則剩 |x - y|），求最後最多剩下一顆石頭時的最小可能重量。",
      example: "輸入：stones = [2, 7, 4, 1, 8, 1]  →  輸出：1",
      constraints: "1 <= stones.length <= 30，1 <= stones[i] <= 100",
      hints: [
        "【提示 1：演算法方向】反覆兩兩相減的本質，其實就是把所有石頭分成「正號組」與「負號組」兩堆！目標是讓兩堆總重量越接近 `sum / 2` 越好！",
        "【提示 2：推導步驟】令 `target = sum / 2`，用 0/1 背包求出「不超過 target 能湊出的最大重量 `best`」，答案就是 `sum - 2 * best`！",
        "【提示 3：純 C 寫法】`bool dp[1505] = {false}; dp[0] = true;` 內層倒序 `j = target .. stone[i]` 更新 `dp[j] |= dp[j - stone[i]]`。"
      ],
      rootCause: "2092 分高分代表作！你在之前已解過這題，適合用來驗證自己能否不靠 AI 重新推導出「石頭相撞 = 兩堆最小差」的轉換。",
      cTip: "與 #494 Target Sum 同源，皆為「把正負號問題轉成單一子集背包」。"
    },

    // ================= ORIGINAL 20 UNSOLVED ATTEMPTED BOSSES + 4 REVIEW =================
    {
      id: 3718,
      group: "boss",
      elo: 1228,
      title: "Smallest Missing Multiple of K",
      titleZh: "最小缺失的 K 倍數",
      slug: "smallest-missing-multiple-of-k",
      difficulty: "Easy",
      status: "attempted",
      attempts: 2,
      lastResult: "Runtime Error",
      lastDate: "2026-08-25",
      week: 1,
      category: "C 陣列邊界防呆",
      statement: "給定一個正整數陣列 nums 與正整數 k，請找出「沒有出現在 nums 當中」的最小 k 的正倍數（即 k, 2k, 3k... 之中第一個不在陣列裡的數）。",
      example: "輸入：nums = [8, 2, 3, 4, 6], k = 2  →  輸出：10（因為 2, 4, 6, 8 都出現過了，最小缺失的 2 倍數是 10）",
      constraints: "1 <= nums.length <= 100，1 <= nums[i] <= 100，1 <= k <= 100",
      hints: [
        "【提示 1：演算法方向】陣列最多只有 100 個數字，所以第 1..101 個 k 的倍數中一定至少缺一個！用布林陣列記錄哪些倍數出現過即可。",
        "【提示 2：推導步驟】若 `nums[i] % k == 0`，令商 `q = nums[i] / k`。注意當 `nums[i] = 100, k = 1` 時 `q` 等於 `100`，陣列至少要開多大才不會越界？",
        "【提示 3：純 C 寫法】宣告 `bool seen[105] = {false};`，當 `nums[i] % k == 0 && nums[i] / k <= 101` 時設 `seen[nums[i] / k] = true;`，最後從 `m = 1` 掃到 `101` 若 `!seen[m]` 回傳 `m * k`。"
      ],
      rootCause: "你在提交中宣告了 int hash[100] 並直接寫 hash[nums[i]/k] = 1；當測資出現 nums = [36, 100, ...], k = 1 時，nums[i]/k 等於 100，直接超過 hash[0..99] 合法範圍導致 Runtime Error。",
      cTip: "看清上限 100 後開 `bool seen[105] = {false};`，永遠預留 +5 緩衝空間。"
    },
    {
      id: 3471,
      group: "boss",
      elo: 1308,
      title: "Find the Largest Almost Missing Integer",
      titleZh: "找出最大的幾乎缺失整數",
      slug: "find-the-largest-almost-missing-integer",
      difficulty: "Easy",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-08-19",
      week: 1,
      category: "滑動視窗兩端特判",
      statement: "給定整數陣列 nums 與視窗大小 k。如果某個整數 x「恰好只出現在 1 個長度為 k 的連續子陣列」中（同一子陣列內出現多次仍算該子陣列包含 x），稱 x 為幾乎缺失整數。請回傳最大的幾乎缺失整數，若不存在則回傳 -1。",
      example: "輸入：nums = [3, 9, 2, 1, 7], k = 3  →  輸出：7（長度 3 的子陣列有 [3,9,2]、[9,2,1]、[2,1,7]，其中 3 和 7 各只出現在 1 個子陣列裡，較大者為 7）",
      constraints: "1 <= nums.length <= 50，0 <= nums[i] <= 50，1 <= k <= nums.length",
      hints: [
        "【提示 1：演算法方向】先看 Constraints：陣列長度與數值都只有 `<= 50`！與其猜特例容易漏掉 `k=1` 或 `k=n`，不如直接把每個長度 k 的子陣列真的掃一遍！",
        "【提示 2：推導步驟】對每個視窗起點 `i = 0 .. n - k`：先用一個小陣列 `bool inWin[55] = {false}` 標記這個視窗出現過哪些數字，再把出現過的數字 `winCount[v]++`。",
        "【提示 3：純 C 寫法】全部視窗統計完後，從 `v = 50` 遞減到 `0`，第一個滿足 `winCount[v] == 1` 的 `v` 直接 `return v;`，找不到回傳 `-1`。"
      ],
      rootCause: "漏掉了 k == 1 與 k == n 兩個極端狀況！用猜結論代替小範圍暴力統計反而踩坑。",
      cTip: "當 N <= 50 時，直接枚舉視窗去重計數 O(N*k) 既短又 100% 免疫邊界特例漏判！"
    },
    {
      id: 599,
      group: "boss",
      elo: 1290,
      title: "Minimum Index Sum of Two Lists",
      titleZh: "兩個清單的最小索引總和",
      slug: "minimum-index-sum-of-two-lists",
      difficulty: "Easy",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2025-05-28",
      week: 1,
      category: "字串雜湊與並列最小值",
      statement: "給定兩個字串陣列 list1 與 list2，請找出同時出現在兩份名單中、且「兩邊索引相加 i + j 最小」的所有共同字串。若有多個字串並列最小索引和，必須全部回傳。",
      example: "輸入：list1 = [\"Shogun\",\"Tapioca\",\"Burger King\",\"KFC\"], list2 = [\"KFC\",\"Shogun\",\"Burger King\"]  →  輸出：[\"Shogun\"]",
      constraints: "1 <= list1.length, list2.length <= 1000，字串長度 1..30，各自無重複字串",
      hints: [
        "【提示 1：演算法方向】長度只有 1000，雙迴圈 `strcmp` 或用 `uthash` 存字串都能過；關鍵在於當你遇到「更小的索引和」時，之前收集的並列答案該怎麼處理？",
        "【提示 2：推導步驟】設 `minSum = INT_MAX, cnt = 0`：當 `strcmp(list1[i], list2[j]) == 0` 時，若 `i + j < minSum`，更新 `minSum = i + j` 並將 `cnt = 0` 重新記錄 `ans[cnt++] = list1[i]`；若 `i + j == minSum`，直接追加 `ans[cnt++] = list1[i]`。",
        "【提示 3：純 C 寫法】最後記得 `*returnSize = cnt; return ans;`。"
      ],
      rootCause: "遇到更小的索引和 sum < minSum 時，未將輸出陣列計數器 *returnSize 歸零重新收集。",
      cTip: "維護並列極值的固定套路：`val < best` 重置 `cnt = 0` 再塞入；`val == best` 直接 `cnt++` 追加。"
    },
    {
      id: 3217,
      group: "boss",
      elo: 1342,
      title: "Delete Nodes From Linked List Present in Array",
      titleZh: "從鏈結串列移除存在於陣列中的節點",
      slug: "delete-nodes-from-linked-list-present-in-array",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-02-27",
      week: 1,
      category: "O(1) 靜態布林查表",
      statement: "給定一個整數陣列 nums 以及一個單向鏈結串列的頭節點 head，請將鏈結串列中「所有節點值 val 出現在 nums 裡」的節點全部刪除，並回傳修改後的頭節點。",
      example: "輸入：nums = [1, 2, 3], head = [1 -> 2 -> 3 -> 4 -> 5]  →  輸出：[4 -> 5]",
      constraints: "1 <= nums.length <= 10^5，1 <= nums[i] <= 10^5，鏈結串列節點數 <= 10^5，1 <= Node.val <= 10^5",
      hints: [
        "【提示 1：演算法方向】為什麼之前會 TLE？因為每走到一個節點就去掃描 10^5 長度的 nums！看看 Constraints：`nums[i]` 最大只有多少？",
        "【提示 2：推導步驟】`nums[i] <= 100000`！開一個 `bool bad[100005] = {false};` 把 `nums` 裡的數字全標成 `true`，查詢瞬間變 O(1)！接著若頭節點本身也要刪怎麼辦？加一個假頭 `Dummy Node`！",
        "【提示 3：純 C 寫法】`struct ListNode dummy = {0, head}; struct ListNode* cur = &dummy; while (cur->next) { if (bad[cur->next->val]) cur->next = cur->next->next; else cur = cur->next; } return dummy.next;`"
      ],
      rootCause: "對鏈結串列的每個節點都跑迴圈掃描 nums 導致 O(N * M) = 10^10 次運算 TLE。",
      cTip: "布林陣列 `bool bad[100005]` + `Dummy Head`（注意刪節點時 `cur` 留在原地不前進！），10 行秒殺。"
    },
    {
      id: 1497,
      group: "boss",
      elo: 1787,
      title: "Check If Array Pairs Are Divisible by k",
      titleZh: "檢查陣列是否能兩兩配對被 K 整除",
      slug: "check-if-array-pairs-are-divisible-by-k",
      difficulty: "Medium",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2021-11-15",
      week: 1,
      category: "C 負數同餘取模",
      statement: "給定一個長度為偶數 n 的整數陣列 arr（可能包含負數！）與正整數 k，請判斷是否能將陣列恰好分成 n/2 組配對，使得「每一對的兩個數字相加都能被 k 整除」。",
      example: "輸入：arr = [1, 2, 3, 4, 5, 10, 6, 7, 8, 9], k = 5  →  輸出：true",
      constraints: "1 <= arr.length <= 10^5（偶數），-10^9 <= arr[i] <= 10^9，1 <= k <= 10^5",
      hints: [
        "【提示 1：演算法方向】兩數相加能被 k 整除，代表一個數模 k 餘 `r`，另一個數模 k 必須餘 `k - r`（若餘 `0` 則必須跟另一個餘 `0` 配對）。",
        "【提示 2：推導步驟】大坑：`arr[i]` 有負數！在 C 語言用 `((arr[i] % k) + k) % k` 轉成 `0..k-1` 正餘數並統計 `freq[r]`。",
        "【提示 3：純 C 寫法】檢查兩件事：1) `if (freq[0] % 2 != 0) return false;`；2) `for (int r = 1; r < k; r++) if (freq[r] != freq[k - r]) return false;`（這連 k 為偶數時 `r == k/2` 必須偶數個也一併涵蓋：若奇數個可額外加 `if (k % 2 == 0 && freq[k/2] % 2 != 0) return false;`！）。"
      ],
      rootCause: "C 語言負數取模保留負號導致越界與配對錯誤，以及漏判餘數 0 與 k/2 必須出現偶數次。",
      cTip: "正餘數公式 + 檢查 `freq[0] % 2 == 0`、偶數 k 時 `freq[k/2] % 2 == 0`，以及 `freq[r] == freq[k - r]`！"
    },
    {
      id: 5,
      group: "boss",
      elo: 1380,
      title: "Longest Palindromic Substring",
      titleZh: "最長迴文子字串",
      slug: "longest-palindromic-substring",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-07-01",
      week: 1,
      category: "雙指標中心擴展與字串結尾",
      statement: "給定一個字串 s，請找出並回傳 s 當中長度最長的「迴文連續子字串」。",
      example: "輸入：s = \"babad\"  →  輸出：\"bab\"；輸入：s = \"cbbd\"  →  輸出：\"bb\"",
      constraints: "1 <= s.length <= 1000，僅含英文字母與數字",
      hints: [
        "【提示 1：演算法方向】與其寫二維 DP，不如枚舉每個位置當作「迴文正中心」往左右兩邊同時擴展直到字元不同為止！",
        "【提示 2：推導步驟】迴文分奇數長度（如 `\"aba\"` 中心在 `'b'`）與偶數長度（如 `\"abba\"` 中心在兩個 `'b'` 之間），所以每個 `i` 都要呼叫兩次擴展：`expand(i, i)` 與 `expand(i, i + 1)`。",
        "【提示 3：純 C 寫法】最後 `char* res = malloc(bestLen + 1); memcpy(res, s + bestStart, bestLen); res[bestLen] = '\\0'; return res;` —— 絕不能漏掉 `res[bestLen] = '\\0'`！"
      ],
      rootCause: "漏判偶數長度中心，或 C 動態字串漏補結尾空字元 '\\0'。",
      cTip: "奇偶雙中心擴展 O(N²) 對 N <= 1000 只需 3ms，記得 `malloc(len + 1)` 補 `'\\0'`。"
    },
    {
      id: 525,
      group: "boss",
      elo: 1620,
      title: "Contiguous Array",
      titleZh: "0 與 1 數量相等的最長連續子陣列",
      slug: "contiguous-array",
      difficulty: "Medium",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2025-05-16",
      week: 2,
      category: "前綴和 + 首次位置偏移表",
      statement: "給定只包含 0 與 1 的陣列 nums，找出「0 的數量與 1 的數量完全相等」的最長連續子陣列長度。",
      example: "輸入：nums = [0, 1, 0]  →  輸出：2",
      constraints: "1 <= nums.length <= 10^5，nums[i] 為 0 或 1",
      hints: [
        "【提示 1：演算法方向】把所有的 `0` 看成 `-1`、`1` 看成 `+1`，那麼「0 和 1 數量相等」的子陣列總和會等於多少？等於 `0`！",
        "【提示 2：推導步驟】兩個位置 `j` 與 `i` 的前綴和如果相等，中間那段總和就是 `0`！為了讓 `i - j` 越長越好，每個前綴和我們只需要記住它「第一次出現的索引」。",
        "【提示 3：純 C 寫法】前綴和範圍是 `[-n, n]`，開 `int first[2 * n + 1]` 全部填 `-2`，務必設定 `first[0 + n] = -1;`（代表出發前和為 0 在索引 -1）！"
      ],
      rootCause: "前綴偏移表忘記初始化 first[0 + n] = -1，導致從頭開始的合法區間算錯。",
      cTip: "先練完母題 #560 再寫這題，你會發現只是把「計數」換成「記第一次出現索引」！"
    },
    {
      id: 1477,
      group: "boss",
      elo: 1851,
      title: "Find Two Non-overlapping Sub-arrays Each With Target Sum",
      titleZh: "找兩個和為目標值且不重疊的最短子陣列",
      slug: "find-two-non-overlapping-sub-arrays-each-with-target-sum",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-09-27",
      week: 2,
      category: "滑動視窗 + 前綴最佳長度 DP",
      statement: "給定正整數陣列 arr 與目標值 target，找出兩段「互不重疊」且各自元素總和都等於 target 的連續子陣列，回傳兩段「總長度最小值」；找不到則回傳 -1。",
      example: "輸入：arr = [3, 2, 2, 4, 3], target = 3  →  輸出：2",
      constraints: "1 <= arr.length <= 10^5，1 <= arr[i] <= 1000，1 <= target <= 10^8",
      hints: [
        "【提示 1：演算法方向】這題就是「母題 #209 正數滑動視窗」+「母題 #121 買賣股票維護左邊歷史最小值」的合體！",
        "【提示 2：推導步驟】用滑動視窗 `[L, R]` 找所有 `sum == target` 的區間；同時開陣列 `best[i]` 記錄 `0..i` 範圍內最短合法子陣列長度。每當 `[L, R]` 命中 target，若 `L > 0 && best[L - 1] < INF`，就用 `(R - L + 1) + best[L - 1]` 更新答案！",
        "【提示 3：純 C 寫法】每一步 `R` 結束前別忘了繼承左邊最佳解：`best[R] = (R > 0 ? best[R - 1] : INF)`，若有命中再跟 `R - L + 1` 取較小值。"
      ],
      rootCause: "貪心先挑全域最短的一段可能會切斷更優的兩段組合。",
      cTip: "先熟練 #209 與 #121 後再回頭寫這題，難度瞬間減半！"
    },
    {
      id: 3551,
      group: "boss",
      elo: 1507,
      title: "Minimum Swaps to Sort by Digit Sum",
      titleZh: "按各位數字和排序的最少交換次數",
      slug: "minimum-swaps-to-sort-by-digit-sum",
      difficulty: "Medium",
      status: "attempted",
      attempts: 4,
      lastResult: "Wrong Answer",
      lastDate: "2026-10-17",
      week: 2,
      category: "結構體排序 + 置換環分解",
      statement: "給定互異正整數陣列 nums。目標順序：先按「十進位各位數字和」由小到大排；若數位和相同則「原數值較小者」排前面。每次可任意交換兩位置元素，求最少交換次數。",
      example: "輸入：nums = [37, 100]  →  輸出：1（數位和分別為 10 與 1，交換 1 次變 [100, 37]）",
      constraints: "1 <= nums.length <= 10^5，1 <= nums[i] <= 10^9",
      hints: [
        "【提示 1：演算法方向】不要邊比邊交換原陣列！先把每個數的 `(digitSum, val, 原本位置 origIdx)` 綁成一個 `struct` 用 `qsort` 直接排到最終正確位置！",
        "【提示 2：推導步驟】排好後，若位置 `i` 上放的元素原本來自 `origIdx`，代表有一條有向邊 `i -> origIdx`。整張圖會分成若干個圈圈（Cycle），一個 3 人互坐錯位子的圈圈最少只要換 `3 - 1 = 2` 次就能全歸位！",
        "【提示 3：純 C 寫法】參考「C 模板庫」第 3 篇 `cycle_decomposition.c`，比較器務必同時比 `dsum` 與 `val`，且用 `(a > b) - (a < b)` 寫法。"
      ],
      rootCause: "分開維護多個陣列忘記同步交換，且未用置換環 O(N log N) 標準模型。",
      cTip: "結構體綁定資料排序 + 置換環 `swaps += (cycleLen - 1)`。"
    },
    {
      id: 1573,
      group: "boss",
      elo: 1591,
      title: "Number of Ways to Split a String",
      titleZh: "分割二元字串使三段 1 個數相等的方法數",
      slug: "number-of-ways-to-split-a-string",
      difficulty: "Medium",
      status: "attempted",
      attempts: 7,
      lastResult: "Wrong Answer",
      lastDate: "2021-11-20",
      week: 2,
      category: "全 0 組合特判 + 64位元取模",
      statement: "將只含 '0' 與 '1' 的字串 s 切成非空三段 s1, s2, s3，使三段裡 '1' 的個數完全相同，回傳方法數模 10^9 + 7。",
      example: "輸入：s = \"10101\"  →  輸出：4；輸入：s = \"0000\"  →  輸出：3",
      constraints: "3 <= s.length <= 10^5",
      hints: [
        "【提示 1：演算法方向】先數總共有幾個 `'1'`：如果不能被 3 整除一定是 0 種；但如果總共是 `0` 個 `'1'` 呢？",
        "【提示 2：推導步驟】1) 若 `ones == 0`，n 個字元中間的 `n - 1` 個縫隙任選 2 刀都合法，共有 `(n - 1) * (n - 2) / 2` 種；2) 若 `ones > 0`，令 `target = ones / 3`，第一刀可切在「第 target 個 1 與第 target+1 個 1 之間」，第二刀可切在「第 2*target 個 1 與第 2*target+1 個 1 之間」，兩者可切位置數相乘即可！",
        "【提示 3：純 C 寫法】兩個超過 `10^5` 的整數相乘必爆 `int`，務必寫 `((long long)ways1 * ways2) % 1000000007`！"
      ],
      rootCause: "已過 160/164 筆測資，僅漏掉 s = \"0000\" 全零特判。",
      cTip: "補上 `ones == 0` 回傳 `((long long)(n - 1) * (n - 2) / 2) % MOD` 即可直接 AC！"
    },
    {
      id: 874,
      group: "boss",
      elo: 1846,
      title: "Walking Robot Simulation",
      titleZh: "模擬行走機器人的最大歐氏距離平方",
      slug: "walking-robot-simulation",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2026-07-08",
      week: 2,
      category: "2D 座標壓縮 + 二分查障礙物",
      statement: "機器人從 (0, 0) 面北出發：-2 左轉、-1 右轉、1..9 一步步前進 k 格（遇障礙物則停在障礙物前一格）。回傳移動全程曾到達過的最大 x² + y²。",
      example: "輸入：commands = [4, -1, 4, -2, 4], obstacles = [[2, 4]]  →  輸出：65",
      constraints: "commands, obstacles 長度 <= 10^4，座標範圍 [-30000, 30000]",
      hints: [
        "【提示 1：演算法方向】方向陣列設順時針北東南西：`dx = {0, 1, 0, -1}, dy = {1, 0, -1, 0}`，右轉就是 `dir = (dir + 1) % 4`，左轉就是 `dir = (dir + 3) % 4`！",
        "【提示 2：推導步驟】怎麼快速查 `(nx, ny)` 是不是障礙物？把每個障礙物壓成 `long long key = ((long long)(ox + 30000) << 16) | (oy + 30000)`，先 `qsort` 排好，每走一步用 `bsearch` 查！",
        "【提示 3：純 C 寫法】注意是每走「1 小步」就檢查一次並更新 `maxDist = max(maxDist, x*x + y*y)`，而不是只算最後終點！"
      ],
      rootCause: "逐步判障與全程最大距離更新細節失誤。",
      cTip: "2D 座標壓成 64-bit key + `qsort` + `bsearch` 是純 C 處理平面座標集合的萬用絕招。"
    },
    {
      id: 2333,
      group: "boss",
      elo: 2011,
      title: "Minimum Sum of Squared Difference",
      titleZh: "最小差值平方和",
      slug: "minimum-sum-of-squared-difference",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-10-10",
      week: 3,
      category: "值域桶計數整批削峰填谷",
      statement: "給定 nums1、nums2 與修改上限 k1、k2（可對兩陣列元素做 ±1），求修改後 Σ(nums1[i] - nums2[i])² 的最小總和。",
      example: "輸入：nums1 = [1,4,10,12], nums2 = [5,8,6,9], k1 = 1, k2 = 1  →  輸出：43",
      constraints: "1 <= n <= 10^5，0 <= nums[i] <= 10^5，0 <= k1, k2 <= 10^9",
      hints: [
        "【提示 1：演算法方向】平方和要最小，一定要優先削減「目前最大的絕對差值」；且 k1 與 k2 效果完全一樣，合併成總扣減次數 `long long K = (long long)k1 + k2`！",
        "【提示 2：推導步驟】因為絕對差最大不超過 `100000`，開 `long long cnt[100005] = {0}` 數每個差值有幾個。從 `d = 100000` 遞減到 `1`：若 `K >= cnt[d]` 就整層壓到 `d - 1`（`cnt[d - 1] += cnt[d]; K -= cnt[d]; cnt[d] = 0;`）！",
        "【提示 3：純 C 寫法】若 `K < cnt[d]`，就把其中 `K` 個降到 `d - 1`（`cnt[d] -= K; cnt[d - 1] += K; break;`），最後累加 `(long long)d * d * cnt[d]`。"
      ],
      rootCause: "K 高達 2*10^9，逐次減 1 必超時。",
      cTip: "值域只有 10^5 時，開桶整層往下推只需一個 100000 次迴圈！"
    },
    {
      id: 307,
      group: "boss",
      elo: 1690,
      title: "Range Sum Query - Mutable",
      titleZh: "單點修改與動態區間和查詢",
      slug: "range-sum-query-mutable",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-05-23",
      week: 3,
      category: "Fenwick Tree (樹狀陣列 BIT)",
      statement: "實作資料結構支援高頻率的單點修改 update(index, val) 與區間加總 sumRange(left, right)。",
      example: "輸入：nums = [1, 3, 5]  →  sumRange(0,2)=9  →  update(1,2)  →  sumRange(0,2)=8",
      constraints: "長度與呼叫次數皆 <= 3 * 10^4",
      hints: [
        "【提示 1：演算法方向】一般陣列修改 O(1) 但區間和 O(N)；前綴和陣列區間和 O(1) 但修改要重算後面全部 O(N)。樹狀陣列（BIT）把兩者都變成 O(log N)！",
        "【提示 2：推導步驟】注意 `update(index, val)` 是「改成 val」，所以差值 `delta = val - obj->nums[index]`，記得同步更新 `obj->nums[index] = val` 再呼叫 `bitAdd(obj, index + 1, delta)`！",
        "【提示 3：純 C 寫法】完整 15 行程式碼就在「C 模板庫」第 2 篇 `fenwick_tree.c`。"
      ],
      rootCause: "第 16 筆大測資因線性加總 O(N) TLE。",
      cTip: "學會 15 行 BIT，純 C 遇到所有動態區間統計題都能迎刃而解。"
    },
    {
      id: 3756,
      group: "boss",
      elo: 1968,
      title: "Concatenate Non-Zero Digits and Multiply by Sum II",
      titleZh: "串接區間非零數字並乘上數位和 II",
      slug: "concatenate-non-zero-digits-and-multiply-by-sum-ii",
      difficulty: "Medium",
      status: "attempted",
      attempts: 2,
      lastResult: "Time Limit Exceeded",
      lastDate: "2026-07-08",
      week: 3,
      category: "十進位前綴雜湊 + 前綴非零計數",
      statement: "給定數字字串 s 與多筆查詢 [l, r]，將子串 s[l..r] 所有非零數字依序串成整數 x 並乘上該子串數位和，回傳對 10^9+7 取模結果。",
      example: "輸入：s = \"10203004\", query = [0, 7]  →  x = 1234, sum = 10  →  12340",
      constraints: "字串長度與查詢數皆 <= 10^5",
      hints: [
        "【提示 1：演算法方向】這題就像「忽略 '0' 的字串 Rolling Hash」！例如前綴非零串為 `1234`，前段非零串為 `1`，後段有 `3` 個非零位數，那 `1234 - 1 * 10^3` 不就剛好抽出 `234` 嗎！",
        "【提示 2：推導步驟】預處理三個長度 `n+1` 前綴陣列：`nzCnt`（非零字元數）、`digSum`（數位和）、`nzVal`（壓縮 0 後的前綴模數）以及 `pow10` 陣列。",
        "【提示 3：純 C 寫法】模減法記得加 `MOD` 再 `% MOD`：`long long x = (nzVal[r+1] - nzVal[l] * pow10[k] % MOD + MOD) % MOD;`。"
      ],
      rootCause: "每次查詢重掃子字串造成 O(Q * N) TLE。",
      cTip: "前綴壓縮 + `pow10` 位移相減，讓每筆查詢變 O(1)。"
    },
    {
      id: 201,
      group: "boss",
      elo: 1580,
      title: "Bitwise AND of Numbers Range",
      titleZh: "數字區間內所有整數的位元 AND",
      slug: "bitwise-and-of-numbers-range",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2025-06-29",
      week: 4,
      category: "位元共同前綴性質",
      statement: "回傳閉區間 [left, right] 內所有整數全部做位元 AND (&) 的結果。",
      example: "輸入：left = 5, right = 7  →  輸出：4",
      constraints: "0 <= left <= right <= 2^31 - 1",
      hints: [
        "【提示 1：演算法方向】從 `left` 數到 `right` 的過程中，只要某個位元變動過，它一定曾經變成 `0`，AND 後必為 `0`；只有最高位那段「完全沒變過的共同前綴」會留下來！",
        "【提示 2：推導步驟】Brian Kernighan 技巧：`right & (right - 1)` 每次會消掉 `right` 最右邊的一個 `1`。只要 `right > left` 就持續消掉最低位的 `1`，當 `right <= left` 時剩下的就是共同前綴！",
        "【提示 3：純 C 寫法】`while (right > left) { right &= (right - 1); } return right;` —— 真的只有三行！"
      ],
      rootCause: "迴圈逐一 AND 會 TLE 且在 INT_MAX 時 i++ 溢位。",
      cTip: "位元經典必背題：區間 AND = 二進位共同前綴。"
    },
    {
      id: 137,
      group: "boss",
      elo: 1560,
      title: "Single Number II",
      titleZh: "只出現一次的數字 II（其餘皆出現三次）",
      slug: "single-number-ii",
      difficulty: "Medium",
      status: "attempted",
      attempts: 1,
      lastResult: "Wrong Answer",
      lastDate: "2025-06-29",
      week: 4,
      category: "32位元逐位模 3 與無號位移",
      statement: "整數陣列中除了一個元素只出現 1 次外，其餘每個元素皆出現 3 次，請在 O(N) 時間、O(1) 空間找出該元素。",
      example: "輸入：nums = [0, 1, 0, 1, 0, 1, 99]  →  輸出：99",
      constraints: "1 <= nums.length <= 3 * 10^4，含正負數 (-2^31 .. 2^31 - 1)",
      hints: [
        "【提示 1：演算法方向】出現 3 次的數字，在二進位的每一個 bit (0..31) 貢獻的 1 個數一定是 3 的倍數！把所有數在該 bit 的 1 加總 `% 3`，剩下的就是答案的該位元！",
        "【提示 2：推導步驟】C 語言大坑：當 `b == 31` 時寫 `1 << 31` 對有號 int 是 Undefined Behavior！",
        "【提示 3：純 C 寫法】宣告 `unsigned int ans = 0;`，取位元寫 `((unsigned int)nums[i] >> b) & 1U`，組回答案寫 `ans |= (1U << b);`，最後 `return (int)ans;`。"
      ],
      rootCause: "C 有號整數左移第 31 位觸發符號位溢位 UB。",
      cTip: "在 C 做位元遮罩永遠寫無號常數 `1U << b` 或 `1ULL << b`。"
    },
    {
      id: 29,
      group: "boss",
      elo: 1650,
      title: "Divide Two Integers",
      titleZh: "不使用乘除模運算實現兩數相除",
      slug: "divide-two-integers",
      difficulty: "Medium",
      status: "attempted",
      attempts: 20,
      lastResult: "Wrong Answer",
      lastDate: "2021-10-25",
      week: 4,
      category: "INT_MIN 負數空間防溢位 + 位移倍增",
      statement: "不使用 *、/、% 計算 dividend / divisor 向零截斷的商，超過 INT_MAX 則回傳 INT_MAX。",
      example: "輸入：dividend = 10, divisor = 3  →  輸出：3",
      constraints: "-2^31 <= dividend, divisor <= 2^31 - 1",
      hints: [
        "【提示 1：演算法方向】唯一會讓結果爆出 32-bit int 的情況只有 `-2147483648 / -1`！先特判掉它，接著為了避免 `-2147483648` 轉正數爆掉，不如反過來把正數都轉成負數！",
        "【提示 2：推導步驟】設 `a = dividend > 0 ? -dividend : dividend`、`b = divisor > 0 ? -divisor : divisor`（此時 a, b 皆為負數！）。當 `a <= b` 時，找最大的倍增 `val = b`（只要 `val >= INT_MIN / 2 && a <= val + val` 就讓 `val += val`、商倍增 `q += q`），從 `a` 扣掉 `val`。",
        "【提示 3：純 C 寫法】全程只用加法與負數比較，連左移負數 UB 都避開了，最後依原兩數同號或異號決定商的正負！"
      ],
      rootCause: "20 次提交宿敵：INT_MIN 轉正溢位與單步減法 TLE。",
      cTip: "「特判唯一溢位點 + 統一轉負數倍增」是純 32-bit 環境最乾淨標準解。"
    },
    {
      id: 220,
      group: "boss",
      elo: 1920,
      title: "Contains Duplicate III",
      titleZh: "存在索引與數值皆相近的重複元素 III",
      slug: "contains-duplicate-iii",
      difficulty: "Hard",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2026-03-15",
      week: 4,
      category: "滑動視窗 + 負數向下取整分桶 (uthash)",
      statement: "判斷是否存在 i != j 同時滿足 |i - j| <= indexDiff 且 |nums[i] - nums[j]| <= valueDiff。",
      example: "輸入：nums = [1, 2, 3, 1], indexDiff = 3, valueDiff = 0  →  輸出：true",
      constraints: "nums 長度 <= 10^5，數值範圍 ±10^9",
      hints: [
        "【提示 1：演算法方向】把數線每 `w = valueDiff + 1` 寬度切成一個桶：落進同一個桶的兩個數差距一定 `<= valueDiff`；落進相鄰桶 (`id-1`, `id+1`) 則拿出來算一次絕對差即可！",
        "【提示 2：推導步驟】C 語言 `-3 / 5 == 0` 會跟 `+3 / 5 == 0` 撞進同一個桶！負數向下取整桶號必須寫：`x >= 0 ? x / w : ((x + 1) / w) - 1`。",
        "【提示 3：純 C 寫法】用 `uthash` 存當前視窗最多 `indexDiff` 個桶，當 `i >= indexDiff` 時把 `nums[i - indexDiff]` 對應的桶 `HASH_DEL` 刪掉。"
      ],
      rootCause: "負數向零取整除法導致 `-3` 與 `+3` 誤入第 0 桶。",
      cTip: "負數 floor 除法公式 + `uthash` 維護滑動桶。"
    },
    {
      id: 3518,
      group: "boss",
      elo: 2375,
      title: "Smallest Palindromic Rearrangement II",
      titleZh: "字典序第 K 小的迴文重排字串 II",
      slug: "smallest-palindromic-rearrangement-ii",
      difficulty: "Hard",
      status: "attempted",
      attempts: 5,
      lastResult: "Wrong Answer",
      lastDate: "2026-07-29",
      week: 4,
      category: "多項式排列計數 + 組合數溢位截斷",
      statement: "給定迴文字串 s 與正整數 k，回傳 s 所有不重複迴文重排中字典序第 k 小者；若總數少於 k 則回傳 \"\"。",
      example: "輸入：s = \"abba\", k = 2  →  輸出：\"baab\"；s = \"aa\", k = 2  →  輸出：\"\"",
      constraints: "s 長度 <= 10^4，k <= 10^6（此為 2375 分競賽級難題，建議最後再挑戰）",
      hints: [
        "【提示 1：演算法方向】這題高達 2375 分，屬於競賽級難題！核心是只需排左半邊 `n/2` 個字元，中間單數個字元固定不動，右半邊鏡像複製。",
        "【提示 2：推導步驟】左半邊每個位置從 `'a'` 到 `'z'` 試填：計算剩下字元能排出的多項式組合數 `ways`，若 `ways >= k` 代表第 k 小就以這個字母開頭；若 `ways < k` 則 `k -= ways` 換試下一個字母。",
        "【提示 3：純 C 寫法】算組合數 `C(n, cnt[c])` 連乘時，每步只要超過 `k` 就截斷成 `k + 1`，防止大數溢位！"
      ],
      rootCause: "誤用字元輪轉且未處理總排列數小於 k 的情況。",
      cTip: "此題難度遠超一般面試範圍，建議等前 3 週母題全熟後再當挑戰題玩。"
    },
    {
      id: 3691,
      group: "boss",
      elo: 2469,
      title: "Maximum Total Subarray Value II",
      titleZh: "挑選 K 個子陣列的最大極差總和 II",
      slug: "maximum-total-subarray-value-ii",
      difficulty: "Hard",
      status: "attempted",
      attempts: 2,
      lastResult: "Wrong Answer",
      lastDate: "2026-06-10",
      week: 4,
      category: "Sparse Table 區間極值 + Max-Heap 懶惰擴展",
      statement: "子陣列價值為 max - min，從長度 n 陣列選出 k 個不同連續子陣列使總價值最大。",
      example: "輸入：nums = [1, 3, 2], k = 2  →  輸出：4",
      constraints: "n <= 5 * 10^4，k <= 10^5（2469 分頂尖競賽題，放最後壓軸即可）",
      hints: [
        "【提示 1：演算法方向】高達 2469 分的週賽壓軸題！固定左端點 `l` 時，`[l, n-1]` 的極差最大，往左縮成 `[l, r-1]` 極差單調不增。",
        "【提示 2：推導步驟】預處理 Sparse Table O(1) 查區間極差，將所有 `[l, n-1]` 丟進 Max-Heap，重複彈出最大者 k 次並推入 `[l, r-1]`。",
        "【提示 3：純 C 寫法】需結合二維倍增表與手刻 Heap，屬於 Guardian 級練習題，初期完全不必強求。"
      ],
      rootCause: "無法枚舉 O(N²) 個子陣列。",
      cTip: "競賽壓軸題（2469 分），面試幾乎不考此等級，留到最後享受挑戰即可。"
    },
    {
      id: 494,
      group: "boss",
      elo: 1560,
      title: "Target Sum",
      titleZh: "目標和（加減號指派方案數）",
      slug: "target-sum",
      difficulty: "Medium",
      status: "review",
      attempts: 8,
      lastResult: "Accepted (8 tries)",
      lastDate: "2026-11-18",
      week: 4,
      category: "0/1 背包 DP 含 0 元素邊界",
      statement: "在非負整數陣列 nums 每個數字前加 '+' 或 '-'，求運算結果等於 target 的方法數。",
      example: "輸入：nums = [1, 1, 1, 1, 1], target = 3  →  輸出：5；nums = [1, 0], target = 1  →  輸出：2",
      constraints: "1 <= nums.length <= 20，0 <= nums[i] <= 1000",
      hints: [
        "【提示 1：演算法方向】設加正號的數字總和為 `P`，加負號的總和就是 `sum - P`，相減 `P - (sum - P) = target`，所以 `P = (sum + target) / 2`！",
        "【提示 2：推導步驟】若 `sum + target < 0` 或 `(sum + target) % 2 != 0` 直接回傳 0；否則就是從 `nums` 挑數字湊出 `P` 的 0/1 背包方法數。",
        "【提示 3：純 C 寫法】內層寫 `for (int j = P; j >= nums[i]; j--) dp[j] += dp[j - nums[i]];` —— 務必包含 `j == 0` 才能正確處理 `nums[i] == 0`！"
      ],
      rootCause: "卡在 nums = [1, 0] 含 0 元素時方案數未翻倍。",
      cTip: "背包轉化公式 `P = (sum + target) / 2` + 內層迴圈 `j >= nums[i]`。"
    },
    {
      id: 662,
      group: "boss",
      elo: 1640,
      title: "Maximum Width of Binary Tree",
      titleZh: "二元樹的最大寬度",
      slug: "maximum-width-of-binary-tree",
      difficulty: "Medium",
      status: "review",
      attempts: 8,
      lastResult: "Accepted (8 tries)",
      lastDate: "2026-11-12",
      week: 3,
      category: "BFS 完全二元樹編號正規化",
      statement: "求二元樹各層最左非空節點到最右非空節點的最大寬度（中間空位比照完全二元樹計入）。",
      example: "輸入：root = [1, 3, 2, 5, 3, null, 9]  →  輸出：4",
      constraints: "節點數 [1, 3000]",
      hints: [
        "【提示 1：演算法方向】先練熟母題 `#102 二元樹層序走訪`，在 Queue 裡除了存節點指標，多存一個 `unsigned long long idx` 編號！",
        "【提示 2：推導步驟】為了防止 3000 層乘 2 溢位，每層開始時記下該層第一個節點 `base = q[head].idx`，算子節點時改存 `(cur.idx - base) * 2` 與 `* 2 + 1`。",
        "【提示 3：純 C 寫法】該層寬度即為該層最後一個節點與第一個節點的 `idx` 差值 `+ 1`。"
      ],
      rootCause: "深樹節點編號 2*idx 溢位。",
      cTip: "每層減去最左 `base` 歸零偏移量。"
    },
    {
      id: 443,
      group: "foundation",
      elo: 1390,
      title: "String Compression",
      titleZh: "原地字元陣列壓縮",
      slug: "string-compression",
      difficulty: "Medium",
      status: "review",
      attempts: 7,
      lastResult: "Accepted (7 tries)",
      lastDate: "2026-11-08",
      week: 1,
      category: "雙指標原地讀寫與 ASan 短路邊界",
      statement: "將字元陣列連續重複字元原地壓縮為「字元 + 次數」（1 次不寫數字），回傳壓縮後長度。",
      example: "輸入：['a','a','b','b','c','c','c']  →  ['a','2','b','2','c','3']，回傳 6",
      constraints: "1 <= chars.length <= 2000",
      hints: [
        "【提示 1：演算法方向】不要比較 `chars[read] == chars[read + 1]`！改在每組開頭先記下 `char ch = chars[read];`，然後往右數有幾個等於 `ch`。",
        "【提示 2：推導步驟】內層 `while (read < n && chars[read] == ch) { read++; cnt++; }`，完全不會碰到 `read + 1` 越界問題！",
        "【提示 3：純 C 寫法】若 `cnt > 1`，可用 `char buf[12]; int len = snprintf(buf, sizeof(buf), \"%d\", cnt);` 再逐字寫入 `chars[write++]`！"
      ],
      rootCause: "先讀 chars[read + 1] 才判邊界觸發 ASan 越界。",
      cTip: "鎖定組首字元 `ch` + `snprintf` 轉數字字元，簡潔安全。"
    },
    {
      id: 862,
      group: "boss",
      elo: 2307,
      title: "Shortest Subarray with Sum at Least K",
      titleZh: "和至少為 K 的最短連續子陣列（含負數）",
      slug: "shortest-subarray-with-sum-at-least-k",
      difficulty: "Hard",
      status: "conquered",
      attempts: 2,
      lastResult: "Accepted (10 ms)",
      lastDate: "2026-11-22",
      week: 4,
      category: "64位元前綴和 + 單調遞增雙端佇列",
      statement: "給定可含負數的整數陣列 nums 與正整數 k，找出總和 >= k 的最短非空連續子陣列長度。",
      example: "輸入：nums = [2, -1, 2], k = 3  →  輸出：3",
      constraints: "長度 <= 10^5，含負數（2307 分高難度題，先前若有參考 AI 建議留到最後盲測驗證）",
      hints: [
        "【提示 1：演算法方向】這題分數高達 2307 分！因為有負數不能像 #209 用普通滑動視窗，必須對 `long long` 前綴和陣列維護單調遞增 Deque。",
        "【提示 2：推導步驟】隊首若滿足 `pref[i] - pref[dq[head]] >= k` 就更新答案並彈出（因為往後只會更長）；隊尾若 `pref[dq[tail-1]] >= pref[i]` 也彈出（因為 `i` 更小又更靠右，完全取代舊的）。",
        "【提示 3：純 C 寫法】手刻 `int dq[100005]; int head = 0, tail = 0;`，等基礎母題全熟後再回來挑戰不看提示重寫。"
      ],
      rootCause: "先前若有查詢 AI 才寫出，建議等打底完成後再盲寫驗收是否真正吸收。",
      cTip: "比較 #209（全正數用雙指標）與 #862（含負數用前綴和+單調佇列）的差異。"
    }
  ],

  // ================= PLAN M2 (MONTH 2): 第二個月 1750+ 衝刺與面試實戰計畫 (21 天) =================
  month2Plan: [
    {
      week: 1,
      theme: "Week 1（第二個月）｜完成 1700+ 最後 3 塊拼圖（站穩 1750 分）",
      goal: "補齊圖論 Dijkstra 最短路、純 C 雙向鏈結串列 LRU、同餘前綴和與進階單調堆疊貢獻法。",
      days: [
        { day: 1, title: "圖論最短路徑補齊：#743 網路延遲時間（Dijkstra）", warmup: "複習純 C 鄰接矩陣與 INF (0x3f3f3f3f) 初始化", mainTask: "用樸素版 O(N²) Dijkstra 不靠 AI 獨立寫出 #743（1715 分檢定）", review: "確認重邊取最小值與全部節點可達性檢查", problemId: 743 },
        { day: 2, title: "軟韌＆外商必考設計題：#146 LRU Cache", warmup: "在紙上畫出雙哨兵 Dummy Head & Tail 與 Node* map[10005] 結構", mainTask: "實作 detach 與 insertFront 輔助函式，獨立一次 AC #146（1750 分檢定）", review: "檢查 put 時若 key 已存在要先更新 value 再移到最前面", problemId: 146 },
        { day: 3, title: "負數同餘前綴和母題：#974 和可被 K 整除的子陣列個數", warmup: "手寫 C 正餘數公式 `((sum % k) + k) % k`", mainTask: "用 cnt[k] 餘數統計表解開 #974（注意 cnt[0] = 1 初始值）", review: "為下週回頭秒殺同型舊錯題 #1497 做好熱身", problemId: 974 },
        { day: 4, title: "進階單調堆疊挑戰：#907 所有子陣列的最小值總和（1976 分）", warmup: "複習 #739 每日溫度單調堆疊如何找右邊第一個更小值", mainTask: "用「左嚴格 <、右寬鬆 <=」貢獻法計算每個元素當最小值的區間數", review: "注意兩段取模防 long long 溢位，此題不強求 1 次過、重在理解貢獻法", problemId: 907 },
        { day: 5, title: "週五陌生題實戰：挑選本週 1 題 Medium Daily 盲測", warmup: "打開 LeetCode Daily 先花 30 秒看難度（若是 Hard 就改挑本週任一 Medium）", mainTask: "計時 35 分鐘完全不靠 AI，測試自己遇到完全陌生題目的臨場切入速度", review: "記錄卡住的思考節點，補進錯題庫", problemId: 974, customUrl: "https://leetcode.com/problemset/" },
        { day: 6, title: "週末肌肉記憶重寫 (1)：空白畫面 25 分鐘盲寫 #743", warmup: "關掉所有筆記與舊提交紀錄", mainTask: "限時 25 分鐘從頭寫完 #743 Dijkstra 並一次 AC", review: "去「無AI實力盲測」更新 #743 的真實成績", problemId: 743 },
        { day: 7, title: "週末肌肉記憶重寫 (2)：空白畫面 25 分鐘盲寫 #146 LRU", warmup: "默想雙向鏈結串列 4 行拔插指標順序", mainTask: "限時 25 分鐘從頭寫完 #146 LRU Cache 並一次 AC", review: "去「無AI實力盲測」更新 #146，站穩 1750+！", problemId: 146 }
      ]
    },
    {
      week: 2,
      theme: "Week 2（第二個月）｜無痛收割剩餘中階舊錯題（目標 Attempting 14 → 7）",
      goal: "用第一個月打穩的雙指標、布林查表、同餘與排序模板，把過去卡關的 1300–1600 分舊錯題一次清掉。",
      days: [
        { day: 8, title: "消滅陣列越界 RE：重戰 #3718 最小缺失的 K 倍數", warmup: "複習為何 int hash[100] 在 nums[i]=100, k=1 會越界", mainTask: "開 bool seen[105] = {false} 一次 AC 清掉 #3718", review: "養成先看 Constraints 再開陣列 MAX + 5 的習慣", problemId: 3718 },
        { day: 9, title: "小範圍暴力去重：重戰 #3471 最大的幾乎缺失整數", warmup: "確認 Constraints n <= 50 時不需硬寫容易漏判的特例", mainTask: "直接枚舉每個長度 k 視窗去重計數，一次 AC #3471", review: "標記 #3471 已擊破", problemId: 3471 },
        { day: 10, title: "O(1) 布林查表：重戰 #3217 從鏈結串列移除指定節點", warmup: "複習 Dummy Head 刪除節點時 cur 不前進的條件", mainTask: "開 bool bad[100005] 預處理，單趟 O(M) 過關消滅 TLE", review: "標記 #3217 已擊破", problemId: 3217 },
        { day: 11, title: "同餘公式驗收：重戰 #1497 檢查陣列配對整除 K", warmup: "複習 Week 1 Day 3 的 #974 正餘數技巧", mainTask: "注意 freq[0] % 2 == 0 與 k 為偶數時 freq[k/2] % 2 == 0，攻克 #1497", review: "標記 #1497 已擊破", problemId: 1497 },
        { day: 12, title: "奇偶雙中心擴展：重戰 #5 最長迴文子字串", warmup: "複習 C 動態回傳字串需 malloc(len + 1) 與補 '\\0'", mainTask: "用 expand(i, i) 與 expand(i, i+1) 一次 AC #5", review: "標記 #5 已擊破", problemId: 5 },
        { day: 13, title: "全 0 組合特判：重戰 #1573 分割二元字串使三段 1 相等", warmup: "確認刪除所有 debug printf 防 OLE", mainTask: "補齊 ones == 0 時回傳 C(n-1, 2) % MOD，攻克 #1573", review: "標記 #1573 已擊破", problemId: 1573 },
        { day: 14, title: "結構體排序 + 置換環：重戰 #3551 按數位和排序最少交換", warmup: "閱讀「C 模板庫」cycle_decomposition.c 雙鍵安全比較器", mainTask: "綁定 (dsum, val, origIdx) 排序後找置換環，終結 #3551 4 次 WA", review: "檢視 Attempting 是否已降到 7 題以下！", problemId: 3551 }
      ]
    },
    {
      week: 3,
      theme: "Week 3（第二個月）｜攻克 1800–2010 分 TLE 宿敵 ＆ 虛擬週賽定錨",
      goal: "打通 Fenwick Tree (BIT)、值域削峰、雙區間滑動視窗與座標二分，並完成 90 分鐘虛擬週賽檢驗實戰分數。",
      days: [
        { day: 15, title: "15 行樹狀陣列實戰：攻克 #307 動態區間和查詢", warmup: "閱讀「C 模板庫」fenwick_tree.c 理解 lowbit = x & (-x)", mainTask: "實作 Fenwick Tree 通過 #307 第 16 筆大型壓力測試", review: "練習不看參考 3 分鐘默寫出 bitAdd 與 bitQuery", problemId: 307 },
        { day: 16, title: "值域開桶削峰填谷：攻克 #2333 最小差值平方和（2011 分）", warmup: "理解為何 K <= 10^9 不能逐次減 1 必須按差值桶整批壓平", mainTask: "開 long long cnt[100005] 由高往低扣減攻克 #2333", review: "標記 #2333 已擊破", problemId: 2333 },
        { day: 17, title: "雙區間 DP 合體：攻克 #1477 兩段不重疊目標和子陣列（1851 分）", warmup: "複習母題 #209 滑動視窗 + #121 維護左前綴最優解", mainTask: "維護 best[i] 左側最短合法段長，O(N) 攻克 #1477", review: "標記 #1477 已擊破", problemId: 1477 },
        { day: 18, title: "2D 座標壓縮二分：攻克 #874 模擬行走機器人（1846 分）", warmup: "複習 stdlib.h bsearch 函式簽名", mainTask: "將障礙物壓成 64-bit key 排序後逐步檢查，更新全程最大距離平方", review: "標記 #874 已擊破", problemId: 874 },
        { day: 19, title: "Hard 級分桶技巧：攻克 #220 存在相近重複元素 III（1920 分）", warmup: "推導 C 負數向下取整桶號 `x >= 0 ? x/w : ((x+1)/w) - 1`", mainTask: "結合 uthash 維護滑動視窗桶表與相鄰兩桶檢查，攻克 Hard #220", review: "標記 #220 已擊破", problemId: 220 },
        { day: 20, title: "無編譯器白板模擬（準備投履歷）", warmup: "打開空白記事本（不能按 Run 也不能看自動補全）", mainTask: "限時 30 分鐘手寫 1 題 Medium，肉眼檢查所有邊界後再貼回 LeetCode 按唯一一次 Submit", review: "體驗真實外商與 IC 廠白板節奏，評估是否能一次 AC", problemId: 146 },
        { day: 21, title: "90 分鐘 Virtual Contest 虛擬週賽總驗收", warmup: "前往 LeetCode Contest 頁任選一場近期 Weekly Contest 點擊 Start Virtual", mainTask: "限時 90 分鐘不靠 AI 實測能獨立解出幾題（目標穩拿前 3 題！）", review: "對照虛擬賽表現定錨真實積分，準備開啟投遞履歷與面試！", problemId: 907, customUrl: "https://leetcode.com/contest/" }
      ]
    }
  ],

  // ================= PLAN A (MONTH 1): 階梯打底課表（戒斷 AI・經典母題 28 日） =================
  foundationPlan: [
    {
      week: 1,
      theme: "Week 1（打底篇）｜純 C 陣列、雙指標與滑動視窗母題（1200 → 1400 分）",
      goal: "完全戒斷直接看 AI 程式碼！把雙指標與滑動視窗 4 大母題練成肌肉記憶，順手輕鬆收掉 2 題簡單舊錯題。",
      days: [
        { day: 1, title: "一維狀態維護起手式：#121 買賣股票最佳時機", warmup: "閱讀三階段防爆雷規則：前 15 分鐘絕不點開任何提示", mainTask: "獨立解開 #121（體會用單變數記錄左邊歷史最小值的思想）", review: "若一次寫出，在「實力評估」將 #121 標記為獨立通過", problemId: 121 },
        { day: 2, title: "原地快慢雙指標母題：#283 移動零", warmup: "用 5 分鐘不看筆記重看昨天 #121 邏輯", mainTask: "獨立解開 #283 Move Zeroes（區分 read 與 write 雙指標職責）", review: "記住 write 指標永遠指向下一個要寫入的合法位置", problemId: 283 },
        { day: 3, title: "排序陣列左右夾擠母題：#167 兩數之和 II", warmup: "複習 C 語言動態配置回傳陣列與設定 *returnSize", mainTask: "獨立解開 #167 Two Sum II（O(N) 時間、O(1) 空間）", review: "確認何時用同向快慢指標 (#283)、何時用相向左右指標 (#167)", problemId: 167 },
        { day: 4, title: "正整數最短滑動視窗母題：#209 總和 >= Target 最短子陣列", warmup: "先畫 nums=[2,3,1,2,4,3], target=7 手推視窗伸縮過程", mainTask: "挑戰不看 Code 寫出 #209（卡關超過 15m 只准點開提示 1！）", review: "若看過提示才寫出，務必約定明天前 10m 空白重寫一次", problemId: 209 },
        { day: 5, title: "求最長滑動視窗母題：#3 無重複字元的最長子字串", warmup: "若昨天 #209 有看提示，先花 10m 空白畫面盲寫 #209", mainTask: "用 int cnt[128] 頻率表搭配滑動視窗解開 #3", review: "對比 #209（求最短：合法時縮左界）與 #3（求最長：不合法時縮左界）", problemId: 3 },
        { day: 6, title: "驗收戰：收掉第 1 道舊錯題 #3718 最小缺失 K 倍數 + 複習 #443", warmup: "檢查 #3718 的範圍上限 100 陣列該開多大", mainTask: "完全不靠 AI，自己一次 AC 舊錯題 #3718，並重寫 #443 字串壓縮", review: "去錯題本把 #3718 標記為「已擊破」！感受靠自己過關的踏實感", problemId: 3718 },
        { day: 7, title: "Week 1 無提示盲寫大驗收（檢驗真功夫）", warmup: "關掉所有參考視窗與筆記", mainTask: "限時 40 分鐘連續從空白畫面重寫 #209 與 #3，必須零提示 AC", review: "能隔日盲寫出來才算真正學會！完成本週打底", problemId: 209 }
      ]
    },
    {
      week: 2,
      theme: "Week 2（打底篇）｜鏈結串列、堆疊與前綴和雜湊家族（1230 → 1610 分）",
      goal: "打通純 C 指標串列、手刻 Stack，以及從靜態前綴和一路爬到 uthash 的完整階梯！",
      days: [
        { day: 8, title: "軟韌必考指標基本功：#206 反轉鏈結串列 → 收掉舊錯題 #3217", warmup: "在紙上畫出 prev, cur, next 三指標轉向順序", mainTask: "10 分鐘盲寫 #206，接著用布林查表 + Dummy Node 收掉舊錯題 #3217！", review: "把舊錯題 #3217（曾 TLE）正式標記為「已擊破」！", problemId: 206 },
        { day: 9, title: "純 C 陣列模擬堆疊：#20 有效的括號", warmup: "複習昨天 Dummy Node 刪串列節點為何 cur 不前進", mainTask: "用 char stack[10005] 與 int top = 0 獨立一次 AC #20", review: "檢查是否同時防住了全左括號與全右括號兩種邊界", problemId: 20 },
        { day: 10, title: "單調堆疊標準母題：#739 每日溫度", warmup: "以昨天手刻 Stack 為基礎，思考 Stack 裡改存「索引 i」的好處", mainTask: "挑戰獨立推導並寫出 #739 Daily Temperatures", review: "熟記：找下一個更大元素 → 維護單調遞減索引堆疊", problemId: 739 },
        { day: 11, title: "前綴和階梯第 1 階：#303 靜態區間和查詢", warmup: "若昨天 #739 有看提示，先花 10m 空白重寫 #739", mainTask: "用長度 n + 1 的 pref 陣列（pref[0] = 0）實作 #303", review: "熟記 `pref[right + 1] - pref[left]` 免特判公式", problemId: 303 },
        { day: 12, title: "前綴和階梯第 2 階（關鍵突破日）：#560 和為 K 的子陣列", warmup: "在「C 模板庫」閱讀 uthash_map.c，自己親手敲一遍結構定義", mainTask: "結合前綴和與 uthash 解開 #560（注意初始化 put(0, 1)！）", review: "這題若看過模板很正常，把程式碼關掉自己從頭再敲一次！", problemId: 560 },
        { day: 13, title: "前綴和階梯第 3 階：用剛學的招式收掉舊錯題 #525 + 練 #974", warmup: "10 分鐘默寫昨天 #560 核心邏輯", mainTask: "把 0 變 -1 直接解開舊錯題 #525！有餘力再看同餘母題 #974", review: "見證階梯威力：先學會 #560 母題，舊錯題 #525 瞬間變簡單！", problemId: 525 },
        { day: 14, title: "Week 2 無提示盲寫大驗收", warmup: "行動版玩一輪「純 C 查找與容器替代」決策樹", mainTask: "空白畫面限時盲寫 #560（含 uthash）與 #739（單調堆疊）", review: "在「實力評估」更新 #206, #20, #560, #739 的盲測結果", problemId: 560 }
      ]
    },
    {
      week: 3,
      theme: "Week 3（打底篇）｜二分搜尋（含二分答案）與樹／網格 DFS・BFS（1250 → 1520 分）",
      goal: "固定一套絕不死迴圈的二分模板，並把純 C 網格 DFS 與陣列 Queue BFS 練到滾瓜爛熟。",
      days: [
        { day: 15, title: "終結二分死迴圈：#34 排序陣列找目標首尾位置", warmup: "閱讀 #704/#34 的閉區間 lowerBound 萬用寫法", mainTask: "只寫一個 lowerBound 函式同時解出 #34 的起點與終點", review: "從今天起固定只用 `while (l <= r)` 閉區間寫法，不再混用", problemId: 704 },
        { day: 16, title: "二段性二分母題：#153 尋找旋轉排序陣列最小值", warmup: "花 5 分鐘默寫昨天的 lowerBound 函式", mainTask: "拿 nums[mid] 與 nums[n-1] 比較，獨立一次 AC #153", review: "更新「實力評估」中 #153 的測試狀態", problemId: 153 },
        { day: 17, title: "對答案二分搜尋母題：#875 愛吃香蕉的珂珂", warmup: "推導無條件進位整數除法 `(a + b - 1) / b`", mainTask: "對吃香蕉速度二分搜尋解開 #875（注意耗時加總用 long long！）", review: "掌握「題目問最小可能速度/容量 → 對答案二分檢查」模型", problemId: 875 },
        { day: 18, title: "純 C 手刻 Queue 樹層序母題：#102 二元樹層序走訪", warmup: "複習 LeetCode C 二維陣列回傳參數 returnColumnSizes 用法", mainTask: "用 `q[2005]` 與 `levelSize = tail - head` 獨立解開 #102", review: "這套分層寫法就是後續解 #662 樹寬度與圖最短步數的骨架", problemId: 102 },
        { day: 19, title: "2D 網格連通塊母題：#200 島嶼數量", warmup: "寫出四方向位移陣列 `dr[4] = {-1,1,0,0}, dc[4] = {0,0,-1,1}`", mainTask: "用 DFS 沉島法獨立在 15 分鐘內一次 AC #200", review: "確認進入 DFS 第一步判越界、第二步立刻改值標記", problemId: 200 },
        { day: 20, title: "多源同步擴散 BFS 母題：#994 腐爛的橘子", warmup: "思考為何「求最短擴散分鐘數」必須用 BFS 而不能用 DFS", mainTask: "將所有初始爛橘子同時入隊，獨立解開 #994", review: "牢記 BFS 入隊當下立刻改值標記，絕不等出隊才標記！", problemId: 994 },
        { day: 21, title: "Week 3 無提示盲寫驗收 + 順手收掉 #3471 與 #5", warmup: "關掉提示盲寫 #875 或 #200 其一", mainTask: "回頭輕鬆收掉兩道舊錯題：#3471（n<=50 視窗統計）與 #5（中心擴展）", review: "你的舊錯題已經不知不覺清掉快一半了！", problemId: 5 }
      ]
    },
    {
      week: 4,
      theme: "Week 4（打底篇）｜一維動態規劃、背包、位元與圖論拓撲母題（1450 → 1660 分）",
      goal: "打通 DP 狀態轉移與 C 語言靜態鄰接表拓撲排序，完成 10 題無 AI 實力重測邁向 1550+！",
      days: [
        { day: 22, title: "一維 DP 起點：#198 打家劫舍（選與不選模型）", warmup: "在紙上寫出 dp[i] 的中文定義與轉移方程再開始敲鍵盤", mainTask: "獨立解開 #198 House Robber，並試著壓縮成兩個變數滾動", review: "更新「實力評估」中 #198 的狀態", problemId: 198 },
        { day: 23, title: "背包 DP 母題：#322 零錢兌換（最少硬幣數）", warmup: "思考為何初始化無限大要用 `amount + 1` 而非 `INT_MAX`", mainTask: "獨立寫出 #322 Coin Change，體會一維 DP 遞推順序", review: "比較 #198 與 #322 狀態轉移的異同", problemId: 322 },
        { day: 24, title: "0/1 背包實戰驗收：重戰 #494 目標和", warmup: "複習 `P = (sum + target) / 2` 推導過程", mainTask: "完全不看舊 Code 重寫 #494 Target Sum（驗證含 0 元素一次過）", review: "確認內層倒序迴圈 `j >= nums[i]` 的原理已徹底想通", problemId: 494 },
        { day: 25, title: "位元與負數同餘收網：收掉舊錯題 #201 ＆ #1497", warmup: "複習 `right &= (right - 1)` 與 `((x % k) + k) % k`", mainTask: "一次攻克舊錯題 #201 區間位元 AND 與 #1497 陣列配對整除 K", review: "兩道曾卡關的舊題靠基礎觀念正面擊破！", problemId: 201 },
        { day: 26, title: "圖論拓撲排序母題：#207 課程表（先修課環檢測）", warmup: "閱讀 #207 提示 3 的純 C `head / to / nxt` 靜態陣列建圖法", mainTask: "不靠 AI 獨立手刻入度陣列 Kahn's BFS 解開 #207", review: "這套純 C 建圖模板能通殺接下來第 2 個月的所有圖論題！", problemId: 207 },
        { day: 27, title: "滿月「無 AI 實力評估」總驗收日", warmup: "切到工作台「實力評估」分頁，準備計時器", mainTask: "將尚未測驗的基準母題全部在無 AI 狀態下實測完畢", review: "檢視系統算出的真實獨立分數是否已從 1420 推進至 1550+！", problemId: 207 },
        { day: 28, title: "階梯畢業典禮 ＆ 切換至「進階錯題課表」", warmup: "匯出一份滿月 JSON 進度備份", mainTask: "檢視本週需重寫的題目，準備下個月切回「課表 B」收割剩餘高分錯題！", review: "地基打穩後，回去看原本 1800 分的題目將不再天書！", problemId: 1477 }
      ]
    }
  ],

  // ================= PLAN B (ORIGINAL): 進階錯題清零課表（原 20 題宿敵突破 28 日） =================
  studyPlan: [
    {
      week: 1,
      theme: "Week 1（進階錯題篇）｜C 語言容器替換 ＆ 陣列邊界零失誤",
      goal: "建議先完成「階梯打底課表」再執行本計畫，專門清空帳號內 20 道未過關錯題。",
      days: [
        { day: 1, title: "陣列開 MAX+5 防越界：重戰 #3718 最小缺失的 K 倍數", warmup: "閱讀 #3718 題意與過去 hash[100] 越界原因", mainTask: "重寫 #3718，要求 1 次 AC", review: "建立看 Constraints 開陣列緩衝 +5 的固定習慣", problemId: 3718 },
        { day: 2, title: "O(1) 布林查表消滅 TLE：重戰 #3217 刪除鏈結串列指定節點", warmup: "複習 Dummy Head 單向鏈結串列刪除寫法", mainTask: "用 bool seen[100005] 預處理 + 單趟掃描解開 #3217", review: "整理：值域 <= 10^5 開靜態表 vs 值域 > 10^6 用 uthash", problemId: 3217 },
        { day: 3, title: "uthash 入門與並列極值：重戰 #599 兩份清單最小索引和", warmup: "在「C 模板庫」閱讀 uthash_map.c 基本結構", mainTask: "解開 #599", review: "確認更新更小值時重置 *returnSize = 0 的標準寫法", problemId: 599 },
        { day: 4, title: "小範圍直接統計法：重戰 #3471 最大的幾乎缺失整數", warmup: "比較硬寫特判與 n<=50 直接枚舉視窗計數的穩定度", mainTask: "用視窗去重計數法一次 AC #3471", review: "當 N <= 50 時，寫最直白不易漏特例的做法反而是上策", problemId: 3471 },
        { day: 5, title: "C 負數同餘取模鐵律：重戰 #1497 陣列配對整除 K", warmup: "手算 -3 % 5 在 C 的結果並推導 ((x % k) + k) % k", mainTask: "解開 #1497", review: "檢查餘數 0 與餘數 k/2 的偶數次配對條件", problemId: 1497 },
        { day: 6, title: "奇偶中心擴展與 '\\0' 結尾：重戰 #5 最長迴文子字串", warmup: "複習 #443 字串壓縮的雙指標短路保護寫法", mainTask: "用中心擴展法解開 #5", review: "確認 C 字串 malloc(len + 1) 與結尾補 '\\0'", problemId: 5 },
        { day: 7, title: "Week 1 週復盤：盲寫 #494 目標和", warmup: "在行動版完成一輪「C 抓蟲挑戰」", mainTask: "不看筆記重寫 #494 Target Sum", review: "盤點 Week 1 舊錯題是否全數標記「已擊破」", problemId: 494 }
      ]
    },
    {
      week: 2,
      theme: "Week 2（進階錯題篇）｜前綴狀態映射 ＆ 結構體排序置換環",
      goal: "攻克 1600–1850 分區間的子陣列雙區間 DP 與置換環分解。",
      days: [
        { day: 8, title: "0 轉 -1 前綴偏移表：重戰 #525 等量 0 與 1 最長子陣列", warmup: "行動版跑一次「子陣列/區間和決策樹」", mainTask: "解開 #525 Contiguous Array", review: "求最長合法區間 → 只記錄狀態第一次出現的位置", problemId: 525 },
        { day: 9, title: "滑動視窗 + 前綴最佳長度：重戰 #1477 兩段不重疊目標和子陣列", warmup: "複習母題 #209 + #121 如何組合成雙區間解", mainTask: "維護 best[i] 左前綴最短長度，攻克 #1477", review: "收錄「枚舉右段 + 查左段歷史最優」雙區間通用模型", problemId: 1477 },
        { day: 10, title: "結構體排序 + 置換環：重戰 #3551 按數位和排序最少交換", warmup: "閱讀「C 模板庫」cycle_decomposition.c", mainTask: "用 qsort 雙鍵排序 + Visited 找環攻克 #3551", review: "任意排序最少交換次數 = Σ(每個置換環長度 - 1)", problemId: 3551 },
        { day: 11, title: "全 0 組合特判與 64位元取模：重戰 #1573 分割二元字串", warmup: "檢查先前 160/164 卡在 s=\"0000\" 的原因", mainTask: "補齊 ones == 0 的 C(n-1, 2) 特判與 long long 乘法，攻克 #1573", review: "送出前必刪除所有測試用 printf", problemId: 1573 },
        { day: 12, title: "2D 座標編碼 + bsearch：重戰 #874 模擬行走機器人", warmup: "複習 stdlib.h 內建 bsearch 的參數寫法", mainTask: "將障礙物座標壓成 64-bit 整數二分查詢，攻克 #874", review: "注意題目問全程歷史最大距離平方", problemId: 874 },
        { day: 13, title: "二元樹層序編號正規化複習：重溫 #662 二元樹最大寬度", warmup: "複習為何 3000 層斜樹會溢位", mainTask: "重寫 #662 驗證每層減去 base 編號的寫法", review: "整理樹與圖 BFS 常見溢位點", problemId: 662 },
        { day: 14, title: "Week 2 週復盤與無提示重測", warmup: "行動版翻閱觀念卡", mainTask: "挑本週最卡的 1 題關掉提示獨立重寫", review: "檢視一次通過率是否提升", problemId: 3551 }
      ]
    },
    {
      week: 3,
      theme: "Week 3（進階錯題篇）｜樹狀陣列 (Fenwick Tree) ＆ 大測資降維技巧",
      goal: "攻克 1700–2010 分的動態區間和與開桶削峰題。",
      days: [
        { day: 15, title: "15 行樹狀陣列鑄劍日：攻克 #307 動態區間和查詢", warmup: "閱讀 fenwick_tree.c 理解 lowbit = x & (-x)", mainTask: "實作 Fenwick Tree 通過 #307", review: "練習 3 分鐘內默寫出 bitAdd 與 bitQuery", problemId: 307 },
        { day: 16, title: "值域開桶整批削峰：攻克 #2333 最小差值平方和", warmup: "理解為何 K <= 10^9 時必須按高度整批往下壓平", mainTask: "開 count[100005] 差值桶，由高往低整批扣減攻克 #2333", review: "比較開桶削峰與二分搜尋兩種思路", problemId: 2333 },
        { day: 17, title: "十進位前綴壓縮：攻克 #3756 串接區間非零數字乘數位和 II", warmup: "推導十進位子區間提取公式", mainTask: "預處理前綴模數，O(1) 回答查詢攻克 #3756", review: "模減法必寫 `(a - b % MOD + MOD) % MOD`", problemId: 3756 },
        { day: 18, title: "單調雙端佇列盲寫檢驗：重寫 Hard #862", warmup: "不看過往提交紀錄，測試能否靠自己推導 #862", mainTask: "空白畫面獨立實作 #862", review: "把曾靠 AI 寫出的高分題真正變成自己的實力", problemId: 862 },
        { day: 19, title: "圖論最短路徑補強（Dijkstra 演練）", warmup: "複習鄰接表建圖法", mainTask: "練習 LeetCode #743 Network Delay Time", review: "補足圖論最短路徑經驗", problemId: 207 },
        { day: 20, title: "對答案二分搜尋進階練習", warmup: "複習 #875 母題模板", mainTask: "自選 1 題 1700 分二分答案題限時實戰", review: "確認上下界無溢位", problemId: 875 },
        { day: 21, title: "Week 3 週復盤：盲寫 Fenwick Tree", warmup: "行動版觀念卡評測", mainTask: "空白檔案盲寫 #307 樹狀陣列", review: "三大 TLE 舊題全數清零", problemId: 307 }
      ]
    },
    {
      week: 4,
      theme: "Week 4（進階錯題篇）｜位元防禦、負數分桶與 Hard 壓軸挑戰",
      goal: "解決剩餘位元與分桶題，自由挑戰 2300+ 競賽壓軸題。",
      days: [
        { day: 22, title: "位元雙題連破：#201 區間位元 AND ＆ #137 只出現一次的數字 II", warmup: "複習 `1U << b` 無號位移規則", mainTask: "攻克 #201 與 #137", review: "位移第 31 bit 永遠加 U 後綴", problemId: 137 },
        { day: 23, title: "終結 20 次失敗宿敵：#29 兩數相除", warmup: "理解負數範圍比正數大 1 的二補數特性", mainTask: "以全轉負數倍增試減擊破 #29", review: "20 次提交舊帳正式歸零", problemId: 29 },
        { day: 24, title: "Hard 討伐 (1)：#220 存在索引與數值相近重複元素 III", warmup: "手推負數向下取整桶號公式", mainTask: "結合 uthash 滑動視窗與鄰桶檢查攻克 #220", review: "掌握分桶降維技巧", problemId: 220 },
        { day: 25, title: "Hard 選修挑戰 (2)：#3518 字典序第 K 小迴文重排 II (2375分)", warmup: "此為競賽級題目，放輕鬆分段閱讀三階提示", mainTask: "練習左半邊試填與組合數截斷防溢位", review: "整理第 K 小字典序構造框架", problemId: 3518 },
        { day: 26, title: "Hard 選修挑戰 (3)：#3691 K 個子陣列最大極差和 II (2469分)", warmup: "理解固定左端點單調性與 Heap 擴展", mainTask: "挑戰 Sparse Table + Max-Heap", review: "20 題 Attempted 清單全數完成！", problemId: 3691 },
        { day: 27, title: "虛擬週賽實戰測驗（LeetCode Virtual Contest）", warmup: "開啟一場過往 Weekly Contest 計時 90 分鐘", mainTask: "完全不查 AI 實測能獨立解出幾題", review: "驗收真實週賽分數落點", problemId: 3551 },
        { day: 28, title: "總復盤與匯出備份", warmup: "檢視行動版觀念卡熟練度", mainTask: "匯出 JSON 進度備份", review: "準備正式投遞履歷與白板模擬！", problemId: 220 }
      ]
    }
  ],

  cTemplates: [
    {
      id: "tpl-uthash",
      title: "1. LeetCode C 內建雜湊表：<uthash.h> O(1) 查找與計數",
      badge: "打底 Week 2 #560 必用",
      whenToUse: "當鍵值範圍達 ±10^9（如 #560 前綴和計數、#220 分桶編號、Two Sum 變形）無法開靜態陣列時，LeetCode 的 C 環境已預載 uthash.h，不需自己手刻雜湊表！",
      code: `// LeetCode C 編譯環境已內建 uthash.h，直接定義結構即可使用
typedef struct {
    long long key;      // 鍵值（例如前綴和、桶編號）
    int val;            // 對應值（例如首次出現索引、出現次數）
    UT_hash_handle hh;  // uthash 必要內部控制欄位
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
      id: "tpl-bs",
      title: "2. 絕不死迴圈的萬用二分搜尋閉區間模板（打底 Week 3 #34 / #153 / #875）",
      badge: "只記這一套通殺所有二分",
      whenToUse: "尋找排序陣列中「第一個 >= target 的位置」，或對答案二分搜尋「第一個滿足 check(mid) 的最小答案」時使用。",
      code: `// 回傳閉區間 [0, n-1] 中第一個 >= target 的索引；若全小於 target 則回傳 n
int lowerBound(const int* nums, int n, int target) {
    int l = 0, r = n - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2; // 防 (l + r) 溢位
        if (nums[mid] >= target) {
            r = mid - 1; // mid 已經達標，往左看有沒有更早達標的
        } else {
            l = mid + 1; // mid 太小，往右找
        }
    }
    return l; // 迴圈結束時 l == r + 1，恰為第一個達標位置！
}`
    },
    {
      id: "tpl-bit",
      title: "3. 15 行樹狀陣列 Fenwick Tree（進階 #307 動態區間和）",
      badge: "單點修改 + 區間和 O(log N)",
      whenToUse: "陣列元素會頻繁單點修改（update），同時需要頻繁查詢子區間總和（sumRange）時使用。",
      code: `typedef struct {
    int n;
    long long* tree; // 注意：樹狀陣列下標從 1 開始 (1..n)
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
}`
    },
    {
      id: "tpl-cycle",
      title: "4. 結構體雙鍵排序 + 置換環最少交換（進階 #3551）",
      badge: "O(N log N) 標準解",
      whenToUse: "題目給定自訂排序規則，問「最少任意交換幾次能把陣列排好」時，排序後找有向環，答案即 Σ(環長 - 1)。",
      code: `typedef struct {
    int val;
    int key;      // 主排序鍵（例如各位數字和 digitSum）
    int origIdx;  // 原本在陣列中的索引 0..n-1
} Item;

int cmpItem(const void* a, const void* b) {
    const Item* x = (const Item*)a;
    const Item* y = (const Item*)b;
    if (x->key != y->key) return (x->key > y->key) - (x->key < y->key);
    return (x->val > y->val) - (x->val < y->val);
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
      title: "5. 純 C 按下 Submit 前 15 秒必檢防呆清單",
      badge: "提升一次通過率關鍵",
      whenToUse: "寫完程式碼準備送出前，逐條核對這 6 個你最常踩中的 C 語言陷阱：",
      code: `// [1] 負數取模必轉正餘數（對應 #974, #1497）
int rem = ((x % k) + k) % k;

// [2] qsort 比較器嚴禁寫 return a - b（遇到 INT_MIN - 5 會溢位變正數！）
int safeCmp(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

// [3] 位移第 31 位元必加無號 U 後綴（對應 #137）
unsigned int mask = 1U << b;

// [4] 雙指標/陣列邊界永遠寫在 && 最左邊防 ASan 越界（對應 #443）
while (i + 1 < n && s[i] == s[i + 1]) { i++; }

// [5] 靜態陣列對齊 Constraints 最大值再加 +5 緩衝（對應 #3718）
bool seen[105] = {false};

// [6] 腦中代入 4 組極端輸入：全 0、單元素、含負數、最大 N`
    }
  ],

  decisionTrees: [
    {
      id: "dt-subarray",
      title: "子陣列 / 區間和選型",
      subtitle: "分辨滑動視窗、前綴雜湊、單調佇列與樹狀陣列",
      root: "start",
      nodes: {
        start: {
          question: "題目問陣列的「連續子陣列 (Subarray)」總和或區間條件，先看陣列元素在過程中會被修改（update）嗎？",
          options: [
            { label: "會動態修改元素值，同時多次查詢區間和", next: "res_bit" },
            { label: "陣列固定不變，求符合條件的最長/最短區間或方法數", next: "q_negative" }
          ]
        },
        q_negative: {
          question: "陣列元素是否可能包含「負數」（或需把 0 轉成 -1 抵消）？",
          options: [
            { label: "全是正整數 (nums[i] > 0)，右擴必變大、左縮必變小", next: "res_sliding" },
            { label: "包含負數或 0（區間變長時總和可能反而變小！）", next: "q_inequality" }
          ]
        },
        q_inequality: {
          question: "題目要求的條件是「精確等於 / 整除」還是「大於等於 (>= K) 的最短長度」？",
          options: [
            { label: "總和精確等於 target，或可被 k 整除", next: "res_prefix_hash" },
            { label: "總和至少 >= K 的最短連續子陣列", next: "res_mono_deque" }
          ]
        },
        res_bit: {
          result: "Fenwick Tree（樹狀陣列 BIT）",
          complexity: "單次修改 O(log N) / 區間查詢 O(log N)",
          detail: "每次修改後重算要 O(N) 必超時，使用 15 行 BIT 維護動態前綴和。",
          relatedIds: [307]
        },
        res_sliding: {
          result: "雙指標滑動視窗 (Sliding Window)",
          complexity: "時間 O(N) / 空間 O(1)",
          detail: "先練熟基礎母題 #209！若進階題求兩段不重疊 (#1477)，再搭配左前綴最短長度陣列。",
          relatedIds: [209, 3, 1477]
        },
        res_prefix_hash: {
          result: "前綴和 (Prefix Sum) + 雜湊表 / 偏移陣列",
          complexity: "時間 O(N) / 空間 O(N)",
          detail: "先從母題 #303 與 #560 練起！求個數存出現次數、求最長存首次位置（預設 pos[0] = -1）。",
          relatedIds: [560, 525, 974, 1497]
        },
        res_mono_deque: {
          result: "64位元前綴和 + 單調遞增雙端佇列 (Monotonic Deque)",
          complexity: "時間 O(N) / 空間 O(N)",
          detail: "這是 2300 分進階技巧，等前綴和與滑動視窗母題全熟後再複習即可。",
          relatedIds: [862]
        }
      }
    },
    {
      id: "dt-c-container",
      title: "純 C 查找與容器替代",
      subtitle: "沒有 C++ STL 時，如何在 C 避免雙層迴圈 TLE",
      root: "start",
      nodes: {
        start: {
          question: "你需要在 C 語言快速判斷某個數字/座標是否出現過，先看這個數值的範圍（Constraints）：",
          options: [
            { label: "非負整數且上限 <= 200,000（如 ASCII 字元或 1 <= val <= 10^5）", next: "res_static_arr" },
            { label: "範圍極大（±10^9、64-bit 座標或字串）", next: "q_dynamic" }
          ]
        },
        q_dynamic: {
          question: "這批要查詢的資料是「一開始就固定好」還是「邊掃描邊動態新增與刪除」？",
          options: [
            { label: "一開始就固定（例如機器人題預先給定的障礙物座標陣列）", next: "res_qsort_bsearch" },
            { label: "過程中需動態插入、更新或刪除（如前綴和查表、分桶）", next: "res_uthash" }
          ]
        },
        res_static_arr: {
          result: "直接宣告靜態陣列 / calloc 布林計數表",
          complexity: "查詢 O(1) / 執行速度最快",
          detail: "陣列大小務必開 `最大值 + 5`！ASCII 字串題直接開 `int cnt[128] = {0}`。",
          relatedIds: [3, 3217, 3718]
        },
        res_qsort_bsearch: {
          result: "C 標準庫 qsort 預排序 + bsearch 二分查找",
          complexity: "預處理 O(M log M) / 每次查詢 O(log M)",
          detail: "2D 座標壓成 64-bit key 後排序二分，完全不必手刻雜湊表。",
          relatedIds: [874]
        },
        res_uthash: {
          result: "直接使用 LeetCode C 內建的 <uthash.h>",
          complexity: "平均 O(1) 插入 / 查找 / 刪除",
          detail: "先在母題 #560 把 uthash 練熟，之後所有大值域雜湊題都能直接套用！",
          relatedIds: [560, 220, 599]
        }
      }
    },
    {
      id: "dt-no-ai",
      title: "卡關時「不靠 AI」自救選單",
      subtitle: "寫題超過 15 分鐘腦袋空白時的標準推進 SOP",
      root: "start",
      nodes: {
        start: {
          question: "你已經盯著題目想了 15 分鐘還是寫不出來，目前卡在哪一個階段？",
          options: [
            { label: "連暴力解怎麼寫都沒頭緒，題目條件太多很亂", next: "res_brute" },
            { label: "知道 O(N²) 雙迴圈暴力解怎麼寫，但大測資 N=10^5 會超時", next: "res_opt" }
          ]
        },
        res_brute: {
          result: "先拿紙筆手算 1 組 4~5 個數字的小範例，寫出暴力解",
          complexity: "目標：先求通過前 50% 小測資",
          detail: "不要直接放棄去問 AI！把範例一步步畫出來，先寫出最笨的雙迴圈跑通小測資；寫出暴力解後你才會看清「哪一步在重複做白工」。若 15 分鐘還卡住，只點開工作台的「提示 1（方向）」。",
          relatedIds: [121, 209, 198]
        },
        res_opt: {
          result: "用「空間換時間」或「單調性」消掉內層迴圈",
          complexity: "O(N²) → O(N) 或 O(N log N)",
          detail: "問自己三個問題：1) 內層是在找某個數字嗎？→ 改用布林表/uthash (#560)；2) 內層是在找左邊最大/最小嗎？→ 用單變數或單調堆疊 (#121, #739)；3) 答案越大越容易達成嗎？→ 對答案二分搜 (#875)！",
          relatedIds: [560, 739, 875]
        }
      }
    }
  ],

  bugHuntQuizzes: [
    {
      id: "bug1",
      problemId: 3718,
      title: "抓蟲實戰 01｜最小缺失的 K 倍數 (#3718)",
      tag: "陣列越界 RE",
      spec: "【原題說明】給定正整數陣列 nums 與正整數 k（範圍皆為 1..100），找出沒有出現在 nums 中的最小 k 正倍數（例如 nums=[36, 100], k=1 應回傳 1）。",
      prompt: "以下這段 C 程式碼為何在測資 nums = [36, 100, 16], k = 1 時直接崩潰報 Runtime Error？",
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
        "hash[100] 合法索引只有 0..99！當 nums[i]=100, k=1 時 nums[i]/k 為 100，寫入 hash[100] 發生記憶體越界",
        "int hash[100] = {0} 在 C 語言不會把陣列後面元素初始化為 0",
        "當 k = 1 時 nums[i] % k 會發生除以零錯誤"
      ],
      answer: 0,
      explanation: "這是你在 #3718 的真實錯誤！C 陣列 int hash[100] 索引只到 99，當商等於 100 時就 out of bounds。應宣告 bool hash[105] = {false}; 並加上商 <= 101 的保護。"
    },
    {
      id: "bug2",
      problemId: 443,
      title: "抓蟲實戰 02｜原地字元陣列壓縮 (#443)",
      tag: "ASan 越界讀取",
      spec: "【原題說明】將字元陣列連續相同字元原地壓縮為「字元+次數」，例如 ['a','a','b','b','b'] 壓縮成 ['a','2','b','3'] 並回傳長度 4。",
      prompt: "計算連續相同字元個數時，為何以下寫法一跑就被 AddressSanitizer 判定 heap-buffer-overflow？",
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
        "count 初始值應該設為 0",
        "&& 左右寫反了！當 read 指到最後一個字元時，會先讀取越界的 chars[charsSize] 才檢查 read + 1 < charsSize",
        "char 型別不能直接用 == 比較"
      ],
      answer: 1,
      explanation: "C 語言的 && 由左往右短路求值！必須把邊界條件 `read + 1 < charsSize` 放在 `&&` 左邊。"
    },
    {
      id: "bug3",
      problemId: 1497,
      title: "抓蟲實戰 03｜檢查陣列能否兩兩配對被 K 整除 (#1497)",
      tag: "負數取模 WA",
      spec: "【原題說明】給定可含負數的偶數長度陣列 arr 與正整數 k，判斷能否分成 n/2 對使每對相加都能被 k 整除。",
      prompt: "以下統計每個數字模 k 餘數的程式碼，遇到負數時會發生什麼嚴重問題？",
      code: `int freq[100005] = {0};
for (int i = 0; i < n; i++) {
    int r = arr[i] % k;
    freq[r]++;
}`,
      options: [
        "C 語言中負數 % k 結果為負（例如 -1 % 3 得到 -1），導致 freq[-1] 陣列往前越界且餘數無法正常配對！",
        "應該改寫成 arr[i] / k",
        "freq 陣列大小不能超過 1000"
      ],
      answer: 0,
      explanation: "在 C 語言中 -1 % 3 等於 -1！遇到可能含負數的同餘問題，務必寫 `int r = ((arr[i] % k) + k) % k;`。"
    },
    {
      id: "bug4",
      problemId: 494,
      title: "抓蟲實戰 04｜目標和加減號指派 (#494 Target Sum)",
      tag: "0 元素 DP 邊界",
      spec: "【原題說明】在非負整數陣列 nums 每個數字前加 '+' 或 '-' 使結果等於 target，已轉為挑子集湊出總和 P 的 0/1 背包。",
      prompt: "為何當輸入 nums = [1, 0], target = 1（P = 1）時，這段 DP 只算出 1 種而非正確的 2 種？",
      code: `dp[0] = 1;
for (int i = 0; i < n; i++) {
    for (int j = P; j > 0; j--) {
        if (j >= nums[i]) dp[j] += dp[j - nums[i]];
    }
}`,
      options: [
        "dp[0] 初始值應該設為 2",
        "內層 j 迴圈應該從小到大遞增",
        "內層條件寫成 j > 0 漏掉了 j == 0！當 nums[i] == 0 時，dp[0] 沒被更新成 dp[0] + dp[0] = 2"
      ],
      answer: 2,
      explanation: "把內層寫成 `for (int j = P; j >= nums[i]; j--)`，當 `nums[i] == 0` 時 `j` 會執行到 `0` 讓 `dp[0]` 翻倍。"
    },
    {
      id: "bug5",
      problemId: 3551,
      title: "抓蟲實戰 05｜C 標準庫 qsort 比較器溢位陷阱",
      tag: "有號整數溢位",
      spec: "【背景說明】在需要排序 int 陣列的題目中（數值涵蓋 INT_MIN = -2147483648 到 INT_MAX），傳入 qsort 比較函式。",
      prompt: "當陣列裡同時有 -2147483648 與 +5 時，下面這個常見寫法會發生什麼事？",
      code: `int cmp(const void* a, const void* b) {
    return (*(const int*)a) - (*(const int*)b);
}`,
      options: [
        "完全正常，由小排到大",
        "相減溢位！-2147483648 - 5 在 32-bit int 下溢回繞成正數 +2147483643，導致極小負數被排到正數後面！",
        "const void* 不能轉型成 const int*"
      ],
      answer: 1,
      explanation: "安全比較器寫法：`int x = *(const int*)a, y = *(const int*)b; return (x > y) - (x < y);`。"
    },
    {
      id: "bug6",
      problemId: 1573,
      title: "抓蟲實戰 06｜分割二元字串使三段 1 個數相等 (#1573)",
      tag: "全 0 測資漏判",
      spec: "【原題說明】將 01 字串切成非空三段使每段 '1' 數量相等，求切法數模 10^9+7（s=\"0000\" 應回傳 3）。",
      prompt: "當統計出整個字串的 '1' 總數 ones == 0 時，正確回傳值應該怎麼寫？",
      code: `const long long MOD = 1000000007;
if (ones % 3 != 0) return 0;
if (ones == 0) {
    return 0; // <-- Bug!
}`,
      options: [
        "n 個字元之間共有 n-1 個縫隙可下刀，任選 2 個切點皆合法，應回傳 ((long long)(n - 1) * (n - 2) / 2) % MOD",
        "應回傳 n - 2",
        "全為 '0' 時回傳 0 沒錯"
      ],
      answer: 0,
      explanation: "每段目標是 0 個 '1'，n-1 個間隙任選 2 刀 C(n-1, 2) 都滿足條件。"
    },
    {
      id: "bug7",
      problemId: 137,
      title: "抓蟲實戰 07｜只出現一次的數字 II (#137)",
      tag: "左移符號位 UB",
      spec: "【原題說明】整數陣列（含負數）中除了一個數只出現 1 次外其餘皆出現 3 次，統計 32 個 bit 模 3 後組回答案。",
      prompt: "在 LeetCode C 編譯器下，當 b == 31 時哪裡會報錯？",
      code: `int ans = 0;
for (int b = 0; b < 32; b++) {
    if (bitCount[b] % 3 != 0) {
        ans |= (1 << b);
    }
}`,
      options: [
        "迴圈只該跑到 b < 31",
        "常數 `1` 預設是 signed int，左移 31 位進入符號位屬於 Undefined Behavior！應改寫成無號數 `1U << b`",
        "應該用 &= 而不是 |="
      ],
      answer: 1,
      explanation: "把 `ans` 宣告為 `unsigned int` 並寫 `ans |= (1U << b);`，最後 `return (int)ans;`。"
    },
    {
      id: "bug8",
      problemId: 20,
      title: "抓蟲實戰 08｜有效的括號 — 空堆疊彈出陷阱 (#20)",
      tag: "負索引越界 RE",
      spec: "【原題說明】用 C 陣列模擬 Stack 檢查括號配對，例如輸入只有一個右括號 s = \")\"。",
      prompt: "當輸入 s = \")\" 時，以下程式碼在哪一行直接炸掉？",
      code: `char stack[10005];
int top = 0;
for (int i = 0; s[i] != '\\0'; i++) {
    if (s[i] == '(') stack[top++] = '(';
    else if (stack[--top] != '(') return false;
}
return top == 0;`,
      options: [
        "當 top == 0 遇到 ')' 時，`--top` 變成 -1，讀取 `stack[-1]` 直接記憶體越界！必須先檢查 `if (top == 0) return false;`",
        "s[i] != '\\0' 不能當迴圈條件",
        "return top == 0 應該寫成 return top == 1"
      ],
      answer: 0,
      explanation: "手刻 Stack 最常犯的基本失誤：任何 pop (`--top`) 或 peek (`stack[top - 1]`) 之前，第一件事永遠是確認 `top > 0`！"
    }
  ],

  flashcards: [
    {
      id: "fc1",
      deck: "C 容器與記憶體",
      relatedIds: [560, 220],
      front: "在純 C 語言寫 LeetCode 需要 O(1) Hash Map（例如 #560 前綴和計數）時怎麼辦？",
      back: "LeetCode 的 C 環境已內建 `<uthash.h>`！定義含 `UT_hash_handle hh;` 的 struct，直接呼叫 `HASH_FIND`、`HASH_ADD`、`HASH_DEL` 即可。"
    },
    {
      id: "fc2",
      deck: "C 容器與記憶體",
      relatedIds: [3718, 443],
      front: "宣告靜態陣列與寫雙指標條件時，哪兩個習慣能消滅 Runtime Error / ASan 越界？",
      back: "1. 看清題目 Constraints 上限 M，陣列永遠開 `arr[M + 5]`；2. 雙指標永遠把 `i + 1 < n` 寫在 `&&` 最左邊。"
    },
    {
      id: "fc3",
      deck: "雙指標與滑動視窗",
      relatedIds: [209, 3],
      front: "【滑動視窗雙母題】求「最短合法區間 (#209)」跟求「最長合法區間 (#3)」，內層 while 條件差在哪？",
      back: "• 求最短 (#209)：`while (視窗已達標)` 在迴圈「裡面」更新最短答案並縮左界；\n• 求最長 (#3)：`while (視窗不合法/有重複)` 縮左界，出迴圈「外面」保證合法時更新最長答案！"
    },
    {
      id: "fc4",
      deck: "前綴和與同餘",
      relatedIds: [560, 525],
      front: "【#560 和為 K 的子陣列】為何當陣列有負數時不能用滑動視窗？前綴和查表要預設什麼初始值？",
      back: "有負數時右擴總和可能變小，破壞單調性！改用前綴和查 `sum - k` 出現次數，且迴圈開始前務必先放入 `{key: 0, count: 1}`（或 #525 設 `first[0] = -1`）。"
    },
    {
      id: "fc5",
      deck: "前綴和與同餘",
      relatedIds: [974, 1497],
      front: "【#974 / #1497】當陣列可能含負數時，C 語言求模 k 的標準正餘數寫法是什麼？",
      back: "`int rem = ((x % k) + k) % k;` —— 因為 C 的 `-3 % 5` 會得到 `-3`，加 `k` 再 `% k` 才會落在 `0..k-1`。"
    },
    {
      id: "fc6",
      deck: "二分與圖論母題",
      relatedIds: [704, 875],
      front: "【二分搜尋萬用模板】閉區間 `while (l <= r)` 找第一個達標位置，更新時怎麼縮 `l` 與 `r`？最後回傳誰？",
      back: "若 `check(mid)` 達標則 `r = mid - 1`（往左找更早達標的），否則 `l = mid + 1`；迴圈結束時 `l` 剛好停在第一個達標位置，直接 `return l;`！"
    },
    {
      id: "fc7",
      deck: "二分與圖論母題",
      relatedIds: [200, 994],
      front: "【2D 網格搜尋】什麼時候用 DFS (#200 島嶼數)？什麼時候必須用 BFS (#994 爛橘子)？",
      back: "• 只問連通塊數量/面積：DFS 遞迴最短最好寫；\n• 問「最少幾步 / 最短幾分鐘擴散完」：必須用 Queue 跑 BFS，且入隊當下就要立刻標記已走過！"
    },
    {
      id: "fc8",
      deck: "DP 與位元邊界",
      relatedIds: [322],
      front: "【#322 零錢兌換】在 C 語言寫求最小值的 DP 時，為什麼不能把未達狀態初始化為 `INT_MAX`？",
      back: "因為轉移式寫 `dp[x - c] + 1` 時，`INT_MAX + 1` 會直接發生 32-bit 有號整數溢位變成 `-2147483648`，導致 `min()` 全算錯！應設為 `amount + 1` 或 `0x3f3f3f3f`。"
    },
    {
      id: "fc9",
      deck: "DP 與位元邊界",
      relatedIds: [201, 137],
      front: "【#201 ＆ #137】區間 `[left, right]` 全部做 `&` 的三行寫法？C 左移第 31 bit 注意什麼？",
      back: "1. `while (right > left) right &= (right - 1); return right;`；\n2. 左移必加無號 `U` 後綴寫 `1U << b`，避免 signed int 符號位溢位 UB。"
    },
    {
      id: "fc10",
      deck: "戒斷 AI 學習法",
      relatedIds: [121, 560],
      front: "卡關不得不看提示或解答才能懂時，做哪「兩個動作」才能把題目真正變成自己的實力？",
      back: "1. **當下關掉解答視窗**，對著空白編輯器自己從第 1 行敲到 AC（絕不複製貼上或邊看邊抄）；\n2. **隔天（24 小時後）熱身時段**不看任何提示重寫一次！"
    }
  ]
};
