// Baseline dataset for LeetCode account: michael7412541
// Includes complete Chinese problem statements, concrete I/O examples, constraints, root causes & C strategies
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
    syncedAt: "2026-11-28"
  },

  topicSkills: {
    fundamental: [
      { name: "Array 陣列", count: 197, target: 220, tag: "主力強項" },
      { name: "String 字串", count: 65, target: 80, tag: "注意結尾與越界" },
      { name: "Sorting 排序", count: 42, target: 55, tag: "注意比較器溢位" },
      { name: "Stack 堆疊", count: 40, target: 50, tag: "穩定" },
      { name: "Two Pointers 雙指標", count: 38, target: 55, tag: "注意短路邊界" },
      { name: "Linked List 鏈結串列", count: 35, target: 45, tag: "搭配查表刪除" },
      { name: "Matrix 矩陣", count: 32, target: 40, tag: "穩定" },
      { name: "Simulation 模擬", count: 14, target: 25, tag: "待補強" }
    ],
    intermediate: [
      { name: "DFS 深度優先搜尋", count: 67, target: 80, tag: "主力強項" },
      { name: "Tree / Binary Tree 樹", count: 55, target: 70, tag: "注意編號溢位" },
      { name: "Hash Table 雜湊表", count: 55, target: 85, tag: "需熟練 uthash" },
      { name: "BFS 廣度優先搜尋", count: 50, target: 65, tag: "穩定" },
      { name: "Math / Modulo 同餘數學", count: 47, target: 65, tag: "負數取模易錯" },
      { name: "Binary Search 二分搜尋", count: 39, target: 60, tag: "補強二分答案" },
      { name: "Greedy 貪婪法", count: 27, target: 45, tag: "需驗證反例" }
    ],
    advanced: [
      { name: "Dynamic Programming 動態規劃", count: 58, target: 80, tag: "注意 0 元素邊界" },
      { name: "Union-Find 並查集", count: 15, target: 25, tag: "穩定" },
      { name: "Monotonic Stack 單調堆疊", count: 14, target: 25, tag: "穩定" },
      { name: "Backtracking 回溯法", count: 13, target: 25, tag: "可加強" },
      { name: "Divide and Conquer 分治", count: 12, target: 20, tag: "可加強" },
      { name: "Monotonic Queue 單調佇列", count: 4, target: 15, tag: "題量偏少" },
      { name: "Topological Sort 拓撲排序", count: 4, target: 12, tag: "題量偏少" },
      { name: "Shortest Path 最短路徑", count: 3, target: 15, tag: "核心弱點" },
      { name: "Fenwick / Segment Tree 樹狀陣列", count: 0, target: 10, tag: "急需建立模板" }
    ]
  },

  weaknesses: [
    {
      id: "w1",
      title: "1. 純 C 缺內建容器導致退化 O(N²) 超時 (TLE)",
      severity: "critical",
      problemIds: [307, 2333, 3217, 3756, 220],
      summary: "遇到需要動態區間加總（如 #307 單點更新區間和）、大值域快速查找（如 #3217 刪除鏈結串列節點、#220 鄰近值判斷）或 10^9 次操作（#2333 最小差值平方和）時，因 C 無 STL 容器而改寫雙層迴圈硬掃導致 TLE。",
      prescription: "熟練 LeetCode C 內建的 <uthash.h> 雜湊表、背熟 15 行 Fenwick Tree（樹狀陣列），並養成看到 K <= 10^9 就改用「值域開桶整批轉移」的習慣。"
    },
    {
      id: "w2",
      title: "2. 靜態陣列開太小與雙指標越界讀取 (RE / ASan)",
      severity: "high",
      problemIds: [3718, 443, 1573],
      summary: "宣告靜態陣列時未對齊題目最大上界（如 #3718 宣告 int hash[100] 卻存取索引 100 越界），或在雙指標掃描字串時（#443 字串壓縮）先讀取 s[i+1] 才判斷 i+1 < n 觸發 AddressSanitizer 記憶體越界。",
      prescription: "看清 Constraints 最大值 M 後一律宣告 arr[M + 5]；所有陣列存取務必將 i + 1 < n 寫在 && 最左邊利用短路求值保護。"
    },
    {
      id: "w3",
      title: "3. 整數溢位與極端邊界測資漏判（0、負數、INT_MIN）",
      severity: "high",
      problemIds: [862, 662, 494, 29, 1573],
      summary: "前綴和未用 long long（#862）、完全二元樹節點編號 2*i 在深樹溢位（#662）、背包 DP 漏算數字 0 會使方案翻倍（#494）、全 '0' 字串漏特判（#1573），以及兩數相除時 INT_MIN 轉正溢位（#29）。",
      prescription: "累加與乘法取模一律轉 long long；按 Submit 前強制手測 4 組極端輸入：全 0、含負數/INT_MIN、單一元素、最大 N。"
    },
    {
      id: "w4",
      title: "4. 前綴狀態雜湊映射 ＆ 排序置換環分解不熟",
      severity: "medium",
      problemIds: [525, 1477, 1497, 3551],
      summary: "子陣列條件題未轉為「前綴和首次出現位置」（#525 0與1等量最長子陣列）、C 語言負數取模未轉正餘數（#1497 陣列配對整除 k），以及求最少交換次數排序時（#3551）誤用貪心選擇而非找置換環。",
      prescription: "建立「前綴狀態查表」反射動作；負數模運算固定寫 ((x % k) + k) % k；求最少交換次數一律用 qsort 結構體 + Visited 找置換環。"
    },
    {
      id: "w5",
      title: "5. 位元運算無號轉型與字典序第 K 小組合計數",
      severity: "medium",
      problemIds: [201, 137, 3518, 5],
      summary: "對區間 Bitwise AND 共同前綴性質不熟（#201）、C 有號整數左移第 31 位元觸發 UB（#137），以及求字典序第 K 小迴文排列時（#3518）誤用字元位移輪轉而非多項式排列組合計數。",
      prescription: "位元位移永遠使用無號數 1U << b；掌握區間 AND 消去最低位 1 技巧，以及第 K 小構造題的逐位試填計數框架。"
    }
  ],

  problems: [
    {
      id: 3718,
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
      rootCause: "你在提交中宣告了 int hash[100] 並直接寫 hash[nums[i]/k] = 1；當測資出現 nums = [36, 100, ...], k = 1 時，nums[i]/k 等於 100，直接超過 hash[0..99] 合法範圍導致 Runtime Error。",
      cTip: "因為陣列最多只有 n <= 100 個數，答案最晚一定在 (n + 1) * k 內出現！宣告 bool seen[105] = {false}; 只在 nums[i] % k == 0 且 nums[i] / k <= 101 時標記 seen[nums[i] / k] = true，再從 m = 1 掃到 101 找第一個 false 回傳 m * k。"
    },
    {
      id: 3471,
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
      rootCause: "漏掉了 k == 1 與 k == n 兩個極端狀況！當 1 < k < n 時只有首尾元素可能只被 1 個視窗蓋到，但 k == n 時整個陣列只有 1 個視窗（所有元素的最大者即為答案），k == 1 時則是找全陣列只出現 1 次的最大數。",
      cTip: "直接直接暴力枚舉每個長度 k 的視窗 [i, i+k-1]（因為 n <= 50 極小！），對每個視窗先用區域布林表去重後將 coverCount[val]++，最後從 50 往下找第一個 coverCount[val] == 1 的數，完全不用怕分類特判漏掉！"
    },
    {
      id: 599,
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
      statement: "給定兩個字串陣列 list1 與 list2（例如兩個人喜歡的餐廳名單），請找出同時出現在兩份名單中、且「兩邊索引相加 i + j 最小」的所有共同字串。若有多個字串並列最小索引和，必須全部回傳。",
      example: "輸入：list1 = [\"Shogun\",\"Tapioca\",\"Burger King\",\"KFC\"], list2 = [\"KFC\",\"Shogun\",\"Burger King\"]  →  輸出：[\"Shogun\"]（共同字串中 Shogun 索引和 0+1=1 最小）",
      constraints: "1 <= list1.length, list2.length <= 1000，字串長度 1..30，各自無重複字串",
      rootCause: "遇到更小的索引和 sum < minSum 時，未將輸出陣列計數器 *returnSize 歸零重新收集，或字串比對 strcmp 條件寫錯。",
      cTip: "當 i + j < minSum 時：更新 minSum = i + j，並設 *returnSize = 0 後寫入 ans[(*returnSize)++] = list1[i]；當 i + j == minSum 時：直接追加 ans[(*returnSize)++] = list1[i]。也可藉此題練習 uthash 的字串鍵 HASH_ADD_KEYPTR！"
    },
    {
      id: 3217,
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
      rootCause: "對鏈結串列的每個節點都跑迴圈掃描 nums 檢查是否存在，時間複雜度退化為 O(N * M) = 10^10 次運算導致 TLE。",
      cTip: "觀察範圍：節點值與 nums[i] 都不超過 10^5！在 C 語言直接開 bool remove[100005] = {false}; 花 O(N) 把 nums 標記完，再建立 struct ListNode dummy = {0, head}; 單趟 O(M) 掃過串列即可在數毫秒內 AC！"
    },
    {
      id: 1497,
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
      example: "輸入：arr = [1, 2, 3, 4, 5, 10, 6, 7, 8, 9], k = 5  →  輸出：true（可配成 (1,9), (2,8), (3,7), (4,6), (5,10)）",
      constraints: "1 <= arr.length <= 10^5（偶數），-10^9 <= arr[i] <= 10^9，1 <= k <= 10^5",
      rootCause: "C 語言對負數做 % 運算會保留負號（例如 -3 % 5 得到 -3 而非 +2），導致餘數配對與陣列索引出錯；此外餘數為 0 的元素只能自己跟自己配，個數必須是偶數。",
      cTip: "先把每個數轉成標準正餘數：int r = ((arr[i] % k) + k) % k; 統計 freq[r] 後檢查：1) freq[0] % 2 == 0；2) 對所有 1 <= r < k 皆滿足 freq[r] == freq[k - r]。"
    },
    {
      id: 5,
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
      statement: "給定一個字串 s，請找出並回傳 s 當中長度最長的「迴文連續子字串」（正著讀與反著讀完全相同的子字串）。",
      example: "輸入：s = \"babad\"  →  輸出：\"bab\"（\"aba\" 亦為合法答案）；輸入：s = \"cbbd\"  →  輸出：\"bb\"",
      constraints: "1 <= s.length <= 1000，僅含英文字母與數字",
      rootCause: "只考慮奇數長度迴文而漏掉偶數長度中心（如 \"cbbd\" 的 \"bb\"），或 C 語言動態配置回傳字串時忘記補上結尾空字元 '\\0'。",
      cTip: "對每個位置 i 同時向左右擴展兩次：expand(s, n, i, i)（奇數中心）與 expand(s, n, i, i + 1)（偶數中心），記錄最佳起點 bestStart 與 maxLen，最後 malloc(maxLen + 1)、memcpy 並設定 ans[maxLen] = '\\0'。"
    },
    {
      id: 525,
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
      statement: "給定一個只包含 0 與 1 的二元陣列 nums，請找出其中「0 的數量與 1 的數量完全相等」的最長連續子陣列長度。",
      example: "輸入：nums = [0, 1, 0]  →  輸出：2（子陣列 [0, 1] 或 [1, 0] 長度為 2）",
      constraints: "1 <= nums.length <= 10^5，nums[i] 為 0 或 1",
      rootCause: "把 0 視為 -1、1 視為 +1 後，前綴和落在 [-n, n]；在陣列索引加上 +n 偏移時，忘記預設 firstPos[0 + n] = -1，導致從 index 0 一路累加為 0 的整段合法區間算錯。",
      cTip: "配置長度 2*n + 1 的陣列 first，全部初始化為 -2（代表未出現），先設 first[n] = -1；掃描時若 first[sum + n] != -2 就更新 maxLen = max(maxLen, i - first[sum + n])，否則才寫入 first[sum + n] = i。"
    },
    {
      id: 1477,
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
      statement: "給定一個「正整數」陣列 arr 與目標值 target，請找出兩段「互不重疊」且各自元素總和都等於 target 的連續子陣列，並回傳這兩段子陣列的「總長度最小值」。若找不到兩段則回傳 -1。",
      example: "輸入：arr = [3, 2, 2, 4, 3], target = 3  →  輸出：2（選 [3] 與最後的 [3]，長度 1 + 1 = 2）",
      constraints: "1 <= arr.length <= 10^5，1 <= arr[i] <= 1000，1 <= target <= 10^8",
      rootCause: "直接貪心先挑全域最短的一段再挑第二段會錯！例如一段長度 2 的區間剛好橫跨在兩段長度 3 的區間中間，選了長度 2 反而無法選出不重疊的第二段。",
      cTip: "因為 arr[i] 全是正數，用雙指標滑動視窗 [L, R] 找所有和為 target 的區間！同時維護陣列 best[i] = 在索引 i（含）之前出現過的最短合法子陣列長度；每當 [L, R] 命中 target，就用 (R - L + 1) + best[L - 1] 更新全域最小答案！"
    },
    {
      id: 3551,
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
      statement: "給定一個「互不相同」的正整數陣列 nums。目標排序規則為：先依每個數字的「十進位各位數字總和 (Digit Sum)」由小到大排；若數位和相同，則「原本數值較小者」排前面。每次操作可任意交換陣列中兩個位置的元素，求排成目標順序所需的「最少交換次數」。",
      example: "輸入：nums = [37, 100]  →  輸出：1（37 數位和 10、100 數位和 1，目標順序為 [100, 37]，交換 1 次）",
      constraints: "1 <= nums.length <= 10^5，1 <= nums[i] <= 10^9，所有 nums[i] 互異",
      rootCause: "你在第 1 次提交交換 nums 時忘記同步交換輔助陣列 digit[]；第 4 次在測資 [875031872, 661889073, 850559628]（數位和 [41, 48, 48]）因同分比較與貪心交換出錯。",
      cTip: "把 (digitSum, val, origIdx) 包成 struct Item，用 qsort 一次排好目標位置（同分比 val，記得用 (a>b)-(a<b) 防溢位！）。排好後沿著 i -> arr[i].origIdx 找有向置換環（Cycle），每個長度為 L 的環恰好需要 L - 1 次交換！"
    },
    {
      id: 1573,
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
      statement: "給定一個只含 '0' 與 '1' 的二元字串 s，請計算有多少種方法能將 s 切成三個非空子字串 s1, s2, s3（即 s = s1 + s2 + s3），使得 s1、s2、s3 裡面的字元 '1' 個數完全相同。答案對 10^9 + 7 取模。",
      example: "輸入：s = \"10101\"  →  輸出：4（可切成 \"1|010|1\"、\"1|01|01\"、\"10|10|1\"、\"10|1|01\"）；輸入：s = \"0000\"  →  輸出：3",
      constraints: "3 <= s.length <= 10^5，s[i] 為 '0' 或 '1'",
      rootCause: "第 7 次提交已通過 160/164 筆測資，唯一敗在 s = \"0000\"（回傳了 0 而非 3）！另外早期提交曾因未刪除測試 printf 導致 Output Limit Exceeded。",
      cTip: "先數總共有幾個 '1'：1) 若 ones % 3 != 0 回傳 0；2) 特例：若 ones == 0（全都是 '0'），在 n-1 個字元間隙任選 2 刀都合法，回傳 ((long long)(n - 1) * (n - 2) / 2) % 1000000007；3) 一般情況將第一刀可切位置數乘上第二刀可切位置數（記得強轉 long long）取模。"
    },
    {
      id: 874,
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
      statement: "機器人從原點 (0, 0) 面向北方出發。commands 陣列中：-2 代表左轉 90 度、-1 代表右轉 90 度、1..9 代表往前一步一步走 k 格。平面上有 obstacles 障礙物座標，若下一步是障礙物則停在原地等下一道指令。請回傳機器人在「整個移動過程中曾經到達過」離原點最遠的歐氏距離平方（x² + y² 的最大值，注意不是終點距離！）。",
      example: "輸入：commands = [4, -1, 4, -2, 4], obstacles = [[2, 4]]  →  輸出：65（在 (1, 8) 時距離平方 1² + 8² = 65 最大）",
      constraints: "1 <= commands.length <= 10^4，0 <= obstacles.length <= 10^4，座標範圍 [-3*10^4, 3*10^4]",
      rootCause: "常見兩大誤區：1) 誤回傳最終停下來的 x²+y² 而非全程歷史最大值；2) 起點 (0,0) 若剛好有障礙物，初始站著不會卡住，但往前踏出那 1 步才需要檢查目標格是否有障礙物。",
      cTip: "把每個障礙物 (ox, oy) 壓縮成唯一的 64-bit 整數：((long long)(ox + 30000) << 16) | (oy + 30000)，先 qsort 排好；機器人每走 1 步前用 bsearch O(log M) 查詢下一格是否撞牆，每步更新 ans = max(ans, x*x + y*y)。"
    },
    {
      id: 2333,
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
      statement: "給定兩個長度為 n 的整數陣列 nums1、nums2，以及兩個操作上限 k1、k2。你可以對 nums1 的元素共做最多 k1 次 ±1，對 nums2 的元素共做最多 k2 次 ±1。請回傳修改後 Σ(nums1[i] - nums2[i])² 的最小可能總和。",
      example: "輸入：nums1 = [1, 4, 10, 12], nums2 = [5, 8, 6, 9], k1 = 1, k2 = 1  →  輸出：43（原本各項絕對差為 [4, 4, 4, 3]，共有 k1+k2=2 次減 1 機會，把兩個 4 改成 3，得到 3²+3²+4²+3² = 43）",
      constraints: "1 <= n <= 10^5，0 <= nums1[i], nums2[i] <= 10^5，0 <= k1, k2 <= 10^9",
      rootCause: "k1 + k2 高達 2 * 10^9！對 nums1 加減 1 與對 nums2 加減 1 完全等價於「總共有 K = k1 + k2 次機會把任意絕對差 d[i] 減 1」，若每次只減 1 必 TLE。",
      cTip: "因為絕對差 d = |nums1[i] - nums2[i]| 最大只有 10^5！直接開 long long count[100005] = {0} 統計每個差值有幾個，從 d = 100000 往下掃：若 K >= count[d] 就整批壓到 count[d - 1]；若 K < count[d] 則把其中 K 個變成 d - 1 後結束，時間複雜度僅 O(N + 100000)！"
    },
    {
      id: 307,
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
      statement: "請實作資料結構 NumArray 支援兩種高頻率操作：1) update(index, val)：將 nums[index] 的值修改為 val；2) sumRange(left, right)：回傳子陣列 nums[left..right] 的元素總和。",
      example: "輸入：nums = [1, 3, 5]  →  sumRange(0, 2) 回傳 9  →  update(1, 2) 把陣列改為 [1, 2, 5]  →  sumRange(0, 2) 回傳 8",
      constraints: "1 <= nums.length <= 3 * 10^4，最多呼叫 3 * 10^4 次 update 與 sumRange",
      rootCause: "通過了前 15/16 筆測資，最後一筆大型壓力測試因 sumRange 用迴圈重算 O(N)（或 update 重建前綴和 O(N)）導致 TLE。",
      cTip: "這是純 C 刷題必備的「樹狀陣列 Fenwick Tree (BIT)」標準母題！只要 12 行程式碼（利用 i += i & -i 更新、i -= i & -i 查前綴和），就能讓 update 與 sumRange 雙雙降為 O(log N) 輕鬆秒殺。"
    },
    {
      id: 3756,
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
      statement: "給定一個純數字字串 s 與多筆區間查詢 queries[i] = [l, r]。對每筆查詢子字串 s[l..r]：將其中所有「非 '0' 的數字」依原順序串接成十進位整數 x（若無非零數字則 x = 0），並令 sum 為 s[l..r] 各位數字相加總和，回傳每筆查詢的 (x * sum) % (10^9 + 7)。",
      example: "輸入：s = \"10203004\", queries = [[0, 7], [1, 3]]  →  [0,7] 非零串接 x = 1234、數位和 10，得 12340；[1,3] 子串 \"020\" 非零 x = 2、數位和 2，得 4",
      constraints: "1 <= s.length <= 10^5，1 <= queries.length <= 10^5",
      rootCause: "每筆查詢都重新跑迴圈掃描 s[l..r] 構造 x，遇到 10^5 筆長區間查詢變 O(Q * N) TLE。",
      cTip: "預處理三個長度 n+1 的前綴陣列：1) nzCnt[i]（前 i 個字元有幾個非零數字）；2) digSum[i]（數位前綴和）；3) nzVal[i]（遇到非零字元 d 時 nzVal = (nzVal * 10 + d) % MOD，遇到 '0' 則不變）以及 pow10[] 表。查詢 [l, r] 時非零位數 k = nzCnt[r+1] - nzCnt[l]，子段整數即 (nzVal[r+1] - nzVal[l] * pow10[k] % MOD + MOD) % MOD，單次查詢 O(1)！"
    },
    {
      id: 201,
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
      statement: "給定兩個非負整數 left 與 right，請回傳閉區間 [left, right] 內「每一個整數全部做位元及運算 (Bitwise AND, &)」之後的結果（即 left & (left+1) & ... & right）。",
      example: "輸入：left = 5 (0101₂), right = 7 (0111₂)  →  輸出：4（5 & 6 & 7 = 0101₂ & 0110₂ & 0111₂ = 0100₂ = 4）",
      constraints: "0 <= left <= right <= 2^31 - 1 (2147483647)",
      rootCause: "若用迴圈從 left 跑到 right：1) 區間可達 21 億必 TLE；2) 當 right == INT_MAX 時 i++ 直接有號整數溢位變負數！",
      cTip: "只要區間內某個 bit 發生過進位變化，該位元及更低位元一定出現過 0，AND 起來必為 0！所以答案就是 left 與 right 二進位的「最長共同高元前綴」：寫 while (right > left) { right &= (right - 1); } return right; 三行 O(1) 結束。"
    },
    {
      id: 137,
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
      statement: "給定一個整數陣列 nums（含正負數），其中除了「唯一一個目標元素只出現 1 次」之外，其他每個元素都恰好出現 3 次。請在 O(N) 時間與 O(1) 額外空間內找出該元素。",
      example: "輸入：nums = [0, 1, 0, 1, 0, 1, 99]  →  輸出：99",
      constraints: "1 <= nums.length <= 3 * 10^4，-2^31 <= nums[i] <= 2^31 - 1",
      rootCause: "在 C 語言中對有號 int 寫 `1 << 31`（處理負數符號位時）屬於未定義行為 (Undefined Behavior)，會觸發負數還原錯誤或 UBSan 報錯！",
      cTip: "用 unsigned int ans = 0; 對 b = 0..31 統計所有數字在該 bit 為 1 的個數：`((unsigned int)nums[i] >> b) & 1U`；若 cnt % 3 != 0 則 `ans |= (1U << b);`，最後 `return (int)ans;` 即可安全處理所有正負數。"
    },
    {
      id: 29,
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
      statement: "給定被除數 dividend 與除數 divisor，在「不能使用乘法 *、除法 / 與取模 %」的前提下計算兩數相除向零截斷的整數商。若商嚴格大於 2^31 - 1 則回傳 2^31 - 1（INT_MAX）。",
      example: "輸入：dividend = 10, divisor = 3  →  輸出：3；輸入：dividend = -2147483648, divisor = -1  →  輸出：2147483647",
      constraints: "-2^31 <= dividend, divisor <= 2^31 - 1，divisor != 0",
      rootCause: "累計提交 20 次的宿敵！若把負數轉正數做減法，當 dividend == INT_MIN (-2147483648) 時取負號會超出 32-bit int 上限 (+2147483647) 溢位；若一次只減一個除數遇到 21 億除以 1 則會 TLE。",
      cTip: "兩招徹底終結：1) 先特判 if (dividend == INT_MIN && divisor == -1) return INT_MAX; 2) 把兩數「統一轉成負數」（因為 32-bit 負數範圍到 -2147483648 比正數大 1，正轉負絕對不溢位！），再用位元倍增每次試減 divisor * 2^k。"
    },
    {
      id: 220,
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
      statement: "給定整數陣列 nums 以及兩個非負整數 indexDiff 與 valueDiff，請判斷是否存在兩個不同索引 i != j，同時滿足 |i - j| <= indexDiff 且 |nums[i] - nums[j]| <= valueDiff。",
      example: "輸入：nums = [1, 2, 3, 1], indexDiff = 3, valueDiff = 0  →  輸出：true（i=0 與 j=3 差距 3 <= 3，值差 |1-1|=0 <= 0）",
      constraints: "2 <= nums.length <= 10^5，-10^9 <= nums[i] <= 10^9，1 <= indexDiff <= nums.length，0 <= valueDiff <= 10^9",
      rootCause: "第 1 次雙層迴圈 O(N * indexDiff) TLE；第 2 次改用桶映射時，C 語言負數除法向零取整（例如桶寬 w=5 時，-3/5 == 0 與 +3/5 == 0 被誤分進同一個桶，實際差了 6 > 4）導致 WA！",
      cTip: "令桶寬 w = (long long)valueDiff + 1；正確的負數向下取整桶號公式為：`long long id = x >= 0 ? x / w : ((x + 1) / w) - 1;`。用 uthash 維護最近 indexDiff 個元素的桶：同桶必命中，否則檢查 id-1 與 id+1 相鄰兩桶差值是否 < w，滑出視窗時刪除舊桶，全程 O(N)！"
    },
    {
      id: 3518,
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
      statement: "給定一個本身已是迴文的字串 s 以及正整數 k，請將 s 的字元重新排列成所有「不重複的迴文字串」後，回傳其中「字典序第 k 小」的那一個；若不重複迴文排列總數少於 k，則回傳空字串 \"\"。",
      example: "輸入：s = \"abba\", k = 2  →  輸出：\"baab\"（所有合法迴文重排依字典序為 1:\"abba\", 2:\"baab\"）；輸入：s = \"aa\", k = 2  →  輸出：\"\"",
      constraints: "1 <= s.length <= 10^4，1 <= k <= 10^6，s 僅含小寫英文字母且保證可排成迴文",
      rootCause: "你在第 5 次提交對 s=\"aa\", k=2 輸出了 \"aa\"（應為 \"\"），因為誤用了字元位置循環位移，而非計算剩餘字元的多項式排列總數。",
      cTip: "迴文字串完全由「左半邊 s[0 .. n/2 - 1]」唯一決定！統計左半邊 a..z 各有幾個，從左到右逐位試填 c = 'a'..'z'：放入 c 後計算剩餘字元排列數 ways = L! / (c_a! c_b! ...)，計算過程中每步若 ways > k 立刻截斷為 k + 1（防止 10000 位階乘溢位！）；若 ways >= k 就確定填 c，否則 k -= ways 試下一個字母，最後鏡像複製到右半邊！"
    },
    {
      id: 3691,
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
      statement: "給定長度 n 的整數陣列 nums 與正整數 k。定義任一非空連續子陣列 nums[l..r] 的價值為 max(nums[l..r]) - min(nums[l..r])。請選出 k 個不同的子陣列（只要起點 l 或終點 r 不同即算不同），回傳它們的價值總和最大值。",
      example: "輸入：nums = [1, 3, 2], k = 2  →  輸出：4（最佳選 [0,1]=[1,3] 價值 2，以及 [0,2]=[1,3,2] 價值 2，總和 4）",
      constraints: "1 <= n <= 5 * 10^4，1 <= k <= min(10^5, n*(n+1)/2)，0 <= nums[i] <= 10^9",
      rootCause: "所有子陣列共有 n*(n+1)/2 ≈ 1.25 * 10^9 個，無法全部枚舉排序；且直接貪心縮減雙端容易漏掉同起點不同終點的高分區間。",
      cTip: "關鍵單調性：固定左端點 l 時，當右端點 r 往左縮減為 r-1，區間價值 max - min 只會變小或持平（絕不變大）！1) 先建 O(N log N) Sparse Table 支援 O(1) 查詢任意 [l, r] 的 max - min；2) 將所有 n 個最長區間 (val(l, n-1), l, n-1) 放進手刻 Max-Heap；3) 重複 k 次彈出堆頂最大 (v, l, r) 累加至 long long ans，若 l < r 則將 (val(l, r-1), l, r-1) 推入堆中！總時間 O((N + K) log N)。"
    },
    {
      id: 494,
      title: "Target Sum",
      titleZh: "目標和（加減號指派方案數）",
      slug: "target-sum",
      difficulty: "Medium",
      status: "review",
      attempts: 8,
      lastResult: "Accepted (8 tries)",
      lastDate: "2026-11-18",
      week: 1,
      category: "0/1 背包 DP 含 0 元素邊界",
      statement: "給定非負整數陣列 nums 與整數 target。你必須在每個數字前面加上 '+' 或 '-' 號，求共有多少種不同的符號指派方式，能讓整個運算式的結果恰好等於 target。",
      example: "輸入：nums = [1, 1, 1, 1, 1], target = 3  →  輸出：5；易錯測資：nums = [1, 0], target = 1  →  輸出：2（+1+0 與 +1-0 算兩種！）",
      constraints: "1 <= nums.length <= 20，0 <= nums[i] <= 1000，-1000 <= target <= 1000",
      rootCause: "化簡為子集和 P = (sum + target) / 2 的 0/1 背包後，第 2~6 次提交卡在 nums = [1, 0], target = 1（輸出 1 預期 2），因為內層迴圈寫 j > 0 而沒讓 j 跑到 0。",
      cTip: "一維背包內層務必寫 `for (int j = P; j >= nums[i]; j--) dp[j] += dp[j - nums[i]];` —— 當 nums[i] == 0 時，j 會跑到 0 執行 `dp[0] += dp[0]` 自動乘以 2！"
    },
    {
      id: 662,
      title: "Maximum Width of Binary Tree",
      titleZh: "二元樹的最大寬度",
      slug: "maximum-width-of-binary-tree",
      difficulty: "Medium",
      status: "review",
      attempts: 8,
      lastResult: "Accepted (8 tries)",
      lastDate: "2026-11-12",
      week: 2,
      category: "BFS 完全二元樹編號正規化",
      statement: "給定二元樹根節點 root，每一層的寬度定義為該層「最左非空節點」到「最右非空節點」之間的長度（中間缺失的 null 空位也要比照完全二元樹計入寬度），求所有層當中的最大寬度。",
      example: "輸入：root = [1, 3, 2, 5, 3, null, 9]  →  輸出：4（第三層從 5 到 9 對應完全二元樹位置 [5, 3, null, 9]，寬度為 4）",
      constraints: "樹中節點數範圍 [1, 3000]",
      rootCause: "前 7 次嘗試遭遇 WA 與 RE：當樹退化成深達 3000 層的斜樹時，左子節點 `2 * idx`、右子節點 `2 * idx + 1` 會超過 64-bit 範圍（2^3000 溢位）！",
      cTip: "每一層 BFS 開始時，先取該層第一個節點的編號 `unsigned long long base = q[head].idx;`，在計算下一層子節點時改用相對偏移 `(cur.idx - base) * 2` 與 `* 2 + 1`，每層歸零起點同時保持同層差值不變！"
    },
    {
      id: 443,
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
      statement: "給定字元陣列 chars，請將連續重複的字元「原地 (in-place, O(1) 空間)」壓縮為「字元 + 重複次數」（若只出現 1 次則不寫數字，次數 >= 10 則拆成多個數字字元如 '1','2'），並回傳壓縮後的新長度。",
      example: "輸入：chars = ['a','a','b','b','c','c','c']  →  原地改為 ['a','2','b','2','c','3'] 並回傳長度 6",
      constraints: "1 <= chars.length <= 2000",
      rootCause: "第 6 次提交觸發 AddressSanitizer: heap-buffer-overflow，因為在讀到最後一個元素時先存取了 chars[read + 1] 才檢查 read + 1 < charsSize。",
      cTip: "雙指標標準結構：外層 `while (read < n)` 鎖定組首字元 `char ch = chars[read];`，內層 `while (read < n && chars[read] == ch) { read++; cnt++; }`，完全不需要偷看 `read + 1`，乾淨零越界！"
    },
    {
      id: 862,
      title: "Shortest Subarray with Sum at Least K",
      titleZh: "和至少為 K 的最短連續子陣列（含負數）",
      slug: "shortest-subarray-with-sum-at-least-k",
      difficulty: "Hard",
      status: "conquered",
      attempts: 2,
      lastResult: "Accepted (10 ms)",
      lastDate: "2026-11-22",
      week: 3,
      category: "64位元前綴和 + 單調遞增雙端佇列",
      statement: "給定一個「可能包含負數」的整數陣列 nums 與正整數 k，請找出元素總和「至少 >= k」的最短非空連續子陣列長度；若不存在則回傳 -1。",
      example: "輸入：nums = [2, -1, 2], k = 3  →  輸出：3（整段總和為 3，最短長度為 3）",
      constraints: "1 <= nums.length <= 10^5，-10^5 <= nums[i] <= 10^5，1 <= k <= 10^9",
      rootCause: "第 1 次因 int 前綴和溢位與負數情況下佇列彈出條件失誤而 WA，第 2 次改用 long long 前綴和搭配單調雙端佇列 10ms 漂亮通過！",
      cTip: "含負數時一般雙指標滑動視窗不成立！用 `long long pref[n+1]` 搭配手刻陣列 Deque `dq[]`：1) 若 `pref[i] - pref[dq[head]] >= k` 更新最短答案並 `head++`；2) 若 `pref[i] <= pref[dq[tail-1]]` 則 `tail--` 淘汰又大又舊的前綴。"
    }
  ],

  studyPlan: [
    {
      week: 1,
      theme: "Week 1｜C 語言容器替換 ＆ 陣列邊界零失誤",
      goal: "消滅 Runtime Error 越界與負數取模錯誤，熟練靜態布林查表與 uthash.h。",
      days: [
        { day: 1, title: "陣列開 MAX+5 防越界：重戰 #3718 最小缺失的 K 倍數", warmup: "閱讀 #3718 題意與過去 hash[100] 越界原因", mainTask: "重寫 #3718（找出陣列中最小未出現的 k 倍數），要求 1 次 AC", review: "建立看 Constraints 開陣列緩衝 +5 的固定習慣", problemId: 3718 },
        { day: 2, title: "O(1) 布林查表消滅 TLE：重戰 #3217 刪除鏈結串列指定節點", warmup: "複習 Dummy Head 單向鏈結串列刪除寫法", mainTask: "用 bool seen[100005] 預處理 + 單趟掃描解開 #3217", review: "整理：值域 <= 10^5 開靜態表 vs 值域 > 10^6 用 uthash", problemId: 3217 },
        { day: 3, title: "uthash 入門與並列極值：重戰 #599 兩份清單最小索引和", warmup: "在「C 模板庫」閱讀 uthash_map.c 基本結構", mainTask: "解開 #599（找出兩陣列共同字串且索引相加最小者）", review: "確認更新更小值時重置 *returnSize = 0 的標準寫法", problemId: 599 },
        { day: 4, title: "小範圍直接統計法：重戰 #3471 最大的幾乎缺失整數", warmup: "比較「硬寫特判 k=1, k=n」與「n<=50 直接枚舉視窗計數」的穩定度", mainTask: "用視窗去重計數法一次 AC #3471", review: "記住：當 N <= 50 時，寫最直白不易漏特例的 O(N²) 反而是上策", problemId: 3471 },
        { day: 5, title: "C 負數同餘取模鐵律：重戰 #1497 陣列配對整除 K", warmup: "手算 -3 % 5 在 C 的結果並推導 ((x % k) + k) % k", mainTask: "解開 #1497（判斷陣列能否兩兩配對使和被 k 整除）", review: "檢查餘數 0 與餘數 k/2 的偶數次配對條件", problemId: 1497 },
        { day: 6, title: "奇偶中心擴展與 '\\0' 結尾：重戰 #5 最長迴文子字串", warmup: "複習 #443 字串壓縮的雙指標短路保護寫法", mainTask: "用中心擴展法解開 #5 Longest Palindromic Substring", review: "確認 C 字串 malloc(len + 1) 與結尾補 '\\0'", problemId: 5 },
        { day: 7, title: "Week 1 週復盤：盲寫 #494 目標和（含 0 元素背包）", warmup: "在行動版完成一輪「C 抓蟲挑戰」8 題全對", mainTask: "不看筆記重寫 #494 Target Sum，驗證 nums=[1,0] 邊界一次過", review: "盤點 Week 1 六道舊錯題是否全數標記「已擊破」", problemId: 494 }
      ]
    },
    {
      week: 2,
      theme: "Week 2｜前綴狀態映射 ＆ 結構體排序置換環",
      goal: "掌握 Prefix Sum 首次位置查表、雙區間 DP，以及最少交換次數的置換環模型。",
      days: [
        { day: 8, title: "0 轉 -1 前綴偏移表：重戰 #525 等量 0 與 1 最長子陣列", warmup: "行動版跑一次「子陣列/區間和決策樹」", mainTask: "解開 #525 Contiguous Array（務必初始化 first[offset] = -1）", review: "熟記：求最長合法區間 → 只記錄狀態第一次出現的位置", problemId: 525 },
        { day: 9, title: "滑動視窗 + 前綴最佳長度：重戰 #1477 兩段不重疊目標和子陣列", warmup: "畫圖理解為何貪心先挑最短區間會破壞兩段組合", mainTask: "維護 best[i] 左前綴最短長度，一次 AC #1477", review: "收錄「枚舉右段 + 查左段歷史最優」雙區間通用模型", problemId: 1477 },
        { day: 10, title: "結構體排序 + 置換環：重戰 #3551 按數位和排序最少交換", warmup: "閱讀「C 模板庫」cycle_decomposition.c 與安全比較器", mainTask: "用 qsort 雙鍵排序 + Visited 找環攻克 #3551（終結 4 次 WA）", review: "牢記結論：任意排序最少交換次數 = Σ(每個置換環長度 - 1)", problemId: 3551 },
        { day: 11, title: "全 0 組合特判與 64位元取模：重戰 #1573 分割二元字串", warmup: "檢查先前 160/164 卡在 s=\"0000\" 的原因", mainTask: "補齊 ones == 0 的 C(n-1, 2) 特判與 long long 乘法，攻克 #1573", review: "確認送出前必刪除所有測試用 printf（避免 OLE）", problemId: 1573 },
        { day: 12, title: "2D 座標編碼 + bsearch：重戰 #874 模擬行走機器人", warmup: "複習 stdlib.h 內建 bsearch 的參數寫法", mainTask: "將障礙物座標壓成 64-bit 整數二分查詢，攻克 #874", review: "注意題目問「全程歷史最大距離平方」而非終點位置", problemId: 874 },
        { day: 13, title: "二元樹層序編號正規化複習：重溫 #662 二元樹最大寬度", warmup: "複習為何 3000 層斜樹連 unsigned long long 都會溢位", mainTask: "快速重寫 #662 驗證每層減去 base 編號的寫法手感", review: "整理所有樹與圖 BFS 常見溢位點", problemId: 662 },
        { day: 14, title: "Week 2 週復盤與無提示重測", warmup: "行動版翻閱「前綴和與同餘」、「排序與圖論技巧」觀念卡", mainTask: "挑本週最卡的 1 題（如 #3551 或 #1477）關掉提示獨立重寫", review: "檢視近兩週新提交的一次通過率是否穩定站上 65%", problemId: 3551 }
      ]
    },
    {
      week: 3,
      theme: "Week 3｜樹狀陣列 (Fenwick Tree) ＆ 大測資降維技巧",
      goal: "補齊純 C 動態區間和神器 BIT，並掌握值域開桶削峰與十進位前綴提取。",
      days: [
        { day: 15, title: "15 行樹狀陣列鑄劍日：攻克 #307 動態區間和查詢", warmup: "閱讀「C 模板庫」fenwick_tree.c 理解 lowbit = x & (-x)", mainTask: "實作 Fenwick Tree 通過 #307 Range Sum Query - Mutable 第 16 筆大測資", review: "練習不看參考在 3 分鐘內默寫出 bitAdd 與 bitQuery", problemId: 307 },
        { day: 16, title: "值域開桶整批削峰：攻克 #2333 最小差值平方和", warmup: "理解為何 K <= 10^9 時必須按高度整批往下壓平", mainTask: "開 count[100005] 差值桶，由高往低整批扣減攻克 #2333", review: "比較「開桶削峰 O(MAX_V)」與「對最終高度二分搜」兩種寫法", problemId: 2333 },
        { day: 17, title: "十進位前綴壓縮：攻克 #3756 串接區間非零數字乘數位和 II", warmup: "推導十進位子區間提取公式 val[R] - val[L] * 10^cnt", mainTask: "預處理非零個數、數位和與十進位前綴模數，O(1) 回答每筆查詢攻克 #3756", review: "注意模減法必寫 `(a - b % MOD + MOD) % MOD` 防止負餘數", problemId: 3756 },
        { day: 18, title: "單調雙端佇列強化：重溫 Hard #862 和至少為 K 的最短子陣列", warmup: "複習你在 #862 10ms AC 的 Deque 隊首與隊尾彈出邏輯", mainTask: "挑戰同型經典題 LeetCode #239 Sliding Window Maximum", review: "將單調佇列模板加入個人筆記", problemId: 862 },
        { day: 19, title: "圖論最短路徑補強（Dijkstra 演練）", warmup: "檢視技能矩陣：目前 Shortest Path 僅 3 題", mainTask: "前往 LeetCode 練習 #743 Network Delay Time（C 語言鄰接矩陣/手刻堆 Dijkstra）", review: "補足純 C 圖論最短路徑實戰經驗", problemId: 307 },
        { day: 20, title: "對答案二分搜尋專項練習", warmup: "複習你在 #1283 / #2187 寫過的二分答案邊界條件", mainTask: "挑 1 題 Binary Search Medium 新題，目標第 1 次 Submit 直接 AC", review: "確認 `left + (right - left) / 2` 與上下界估算無溢位", problemId: 2333 },
        { day: 21, title: "Week 3 週復盤：盲寫 Fenwick Tree 驗收", warmup: "行動版觀念卡全數評測一輪", mainTask: "空白檔案盲寫 #307 樹狀陣列並檢討本週 3 道舊 TLE 題", review: "三大 TLE 舊題（#307, #2333, #3756）全數清零！", problemId: 307 }
      ]
    },
    {
      week: 4,
      theme: "Week 4｜位元無號防禦、負數分桶與三大 Hard 終極討伐",
      goal: "解決位元 UB 與 INT_MIN 溢位宿敵，一舉清空最後 3 道 Hard 未過關題！",
      days: [
        { day: 22, title: "位元雙題連破：#201 區間位元 AND ＆ #137 只出現一次的數字 II", warmup: "複習 `right &= (right - 1)` 與無號左移 `1U << b`", mainTask: "同一時段連續攻克 #201 與 #137 兩道位元題", review: "記牢：C 語言位移第 31 bit 永遠加 U 後綴 (`1U << 31`)", problemId: 201 },
        { day: 23, title: "終結 20 次失敗宿敵：#29 兩數相除（不用乘除模）", warmup: "理解為何把正數轉負數算可完美避開 -2147483648 溢位", mainTask: "以「特判 INT_MIN/-1 + 全轉負數倍增試減」乾淨擊破 #29", review: "把困擾多年的 20 次提交舊帳正式歸零！", problemId: 29 },
        { day: 24, title: "Hard 討伐戰 (1)：#220 存在索引與數值皆相近的重複元素 III", warmup: "手推負數向下取整桶號公式 `x >= 0 ? x/w : ((x+1)/w) - 1`", mainTask: "結合 uthash 滑動視窗與鄰桶檢查，O(N) 攻克 Hard #220", review: "總結分桶法如何把「區間範圍查詢」降維成 O(1) 查表", problemId: 220 },
        { day: 25, title: "Hard 討伐戰 (2)：#3518 字典序第 K 小的迴文重排字串 II", warmup: "複習多項式排列數計算時如何 `if (ways > k) ways = k + 1` 防溢位", mainTask: "對左半邊逐位試填 a..z 並鏡像輸出，攻克 Hard #3518", review: "確認當總排列數 < k 時正確回傳空字串 \"\"", problemId: 3518 },
        { day: 26, title: "Hard 討伐戰 (3)：#3691 挑選 K 個子陣列的最大極差總和 II", warmup: "理解固定左端點時區間極差隨右端點遞減的單調性", mainTask: "建 Sparse Table RMQ + 手刻 Max-Heap 擴展 K 次攻克 Hard #3691", review: "達成帳號 20 題 Attempted 未過關題全數清零里程碑！", problemId: 3691 },
        { day: 27, title: "限時模擬測驗：60 分鐘連解 2 題未知 Medium", warmup: "深呼吸，套用前 5 分鐘列 4 組極端測資 SOP", mainTask: "隨機開 2 題新 Medium，追求零 WA / 零 RE 一次過關", review: "紀錄時間分配與除錯效率變化", problemId: 3551 },
        { day: 28, title: "滿月總結與匯出備份", warmup: "檢視行動版觀念卡是否 10 張全數達到「已熟練」", mainTask: "檢查錯題本是否還有「需複習」項目，匯出 JSON 進度備份", review: "制定下一階段衝刺 450 題與 Graph / DP 進階目標", problemId: 3691 }
      ]
    }
  ],

  cTemplates: [
    {
      id: "tpl-uthash",
      title: "1. LeetCode C 內建雜湊表：<uthash.h> O(1) 查找與計數",
      badge: "解決大值域無 Map 可用",
      whenToUse: "當鍵值範圍達 ±10^9（如 #220 分桶編號、前綴和計數、Two Sum 變形）無法開靜態陣列時，LeetCode 的 C 環境已預載 uthash.h，不需自己手刻雜湊表！",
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
      id: "tpl-bit",
      title: "2. 15 行樹狀陣列 Fenwick Tree（對應 #307 Range Sum Query - Mutable）",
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
}
// 查詢 0-indexed 閉區間 [left, right] 總和：
// bitQuery(obj, right + 1) - bitQuery(obj, left);`
    },
    {
      id: "tpl-cycle",
      title: "3. 結構體雙鍵排序 + 置換環最少交換（對應 #3551 按數位和排序最少交換）",
      badge: "O(N log N) 零失誤標準解",
      whenToUse: "題目給定自訂排序規則，問「最少任意交換幾次能把陣列排好」時，排序後找有向環，答案即 Σ(環長 - 1)。",
      code: `typedef struct {
    int val;
    int key;      // 主排序鍵（例如各位數字和 digitSum）
    int origIdx;  // 原本在陣列中的索引 0..n-1
} Item;

int cmpItem(const void* a, const void* b) {
    const Item* x = (const Item*)a;
    const Item* y = (const Item*)b;
    if (x->key != y->key) return (x->key > y->key) - (x->key < y->key); // 防溢位比較法
    return (x->val > y->val) - (x->val < y->val); // 同分時比原數值大小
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
      title: "4. 純 C 按下 Submit 前 15 秒必檢防呆清單",
      badge: "把 44.2% 通過率拉上 70%",
      whenToUse: "寫完程式碼準備送出前，逐條核對這 6 個你最常踩中的 C 語言陷阱：",
      code: `// [1] 負數取模必轉正餘數（對應 #1497 陣列配對整除 k）
int rem = ((x % k) + k) % k;

// [2] qsort 比較器嚴禁寫 return a - b（遇到 INT_MIN - 5 會溢位變正數！）
int safeCmp(const void* a, const void* b) {
    int x = *(const int*)a, y = *(const int*)b;
    return (x > y) - (x < y);
}

// [3] 位移第 31 位元必加無號 U 後綴（對應 #137 Single Number II）
unsigned int mask = 1U << b;

// [4] 雙指標/陣列邊界永遠寫在 && 最左邊防 ASan 越界（對應 #443 字串壓縮）
while (i + 1 < n && s[i] == s[i + 1]) { i++; }

// [5] 靜態陣列對齊 Constraints 最大值再加 +5 緩衝（對應 #3718）
// 題目寫 1 <= nums[i] <= 100，索引最大為 100，務必開 seen[105] 而非 seen[100]！

// [6] 腦中代入 4 組極端輸入：全 0 ("0000" / [1,0])、單元素、含負數、最大 N`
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
          detail: "若每次修改後重算或線性加總要 O(N) 必超時。使用 15 行 BIT 維護動態前綴和即可。",
          relatedIds: [307]
        },
        res_sliding: {
          result: "雙指標滑動視窗 (Sliding Window)",
          complexity: "時間 O(N) / 空間 O(1)（雙區間搭 O(N) 前綴陣列）",
          detail: "全正數具備單調性！若題目求「找兩段不重疊且各自和為 target 的最短總長」，邊滑動找右段 [L, R]，邊用 best[L-1] 查左邊歷史最短合法段。",
          relatedIds: [1477]
        },
        res_prefix_hash: {
          result: "前綴和 (Prefix Sum) + 雜湊表 / 偏移陣列",
          complexity: "時間 O(N) / 空間 O(N)",
          detail: "含負數時滑動視窗失效！求最長區間時只記錄每個前綴和「第一次出現的索引」（務必預設 pos[0] = -1）；同餘題記得將負餘數轉正 `((sum % k) + k) % k`。",
          relatedIds: [525, 1497]
        },
        res_mono_deque: {
          result: "64位元前綴和 + 單調遞增雙端佇列 (Monotonic Deque)",
          complexity: "時間 O(N) / 空間 O(N)",
          detail: "隊首檢查 `pref[i] - pref[dq[head]] >= K` 縮短長度；隊尾淘汰所有 `>= pref[i]` 的舊前綴（因為新前綴更小且更靠右，舊的一定沒用）。",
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
            { label: "非負整數且上限 <= 200,000（如 1 <= val <= 10^5）", next: "res_static_arr" },
            { label: "範圍極大（±10^9、64-bit 座標或字串）", next: "q_dynamic" }
          ]
        },
        q_dynamic: {
          question: "這批要查詢的資料是「一開始就固定好」還是「邊掃描邊動態新增與刪除」？",
          options: [
            { label: "一開始就固定（例如機器人題預先給定的障礙物座標陣列）", next: "res_qsort_bsearch" },
            { label: "過程中需動態插入、更新或刪除（如滑動視窗分桶）", next: "res_uthash" }
          ]
        },
        res_static_arr: {
          result: "直接宣告靜態陣列 / calloc 布林計數表",
          complexity: "查詢 O(1) / 執行速度最快",
          detail: "注意陣列大小一定要開 `最大值 + 5`（防止如 100 寫成 seen[100] 造成索引 100 越界）！若範圍是 [-N, N] 則加上 +N 偏移。",
          relatedIds: [3217, 3718, 2333]
        },
        res_qsort_bsearch: {
          result: "C 標準庫 qsort 預排序 + bsearch 二分查找",
          complexity: "預處理 O(M log M) / 每次查詢 O(log M)",
          detail: "2D 座標 (x, y) 可先壓成單一 `long long key = ((long long)(x + 30000) << 16) | (y + 30000)`，排序一次後用二分搜尋，完全不必手刻雜湊表。",
          relatedIds: [874]
        },
        res_uthash: {
          result: "直接使用 LeetCode C 內建的 <uthash.h>",
          complexity: "平均 O(1) 插入 / 查找 / 刪除",
          detail: "定義含 `UT_hash_handle hh;` 的 struct，搭配 `HASH_FIND` / `HASH_ADD` / `HASH_DEL`，就能在純 C 直接使用雜湊表。",
          relatedIds: [220, 599]
        }
      }
    },
    {
      id: "dt-tle-rescue",
      title: "大測資 TLE 降維解法",
      subtitle: "當 N >= 10^5 或 K >= 10^9 模擬會超時怎麼轉彎",
      root: "start",
      nodes: {
        start: {
          question: "題目資料量達 10^5 甚至操作次數 K 達 10^9，一步步模擬必超時，題目問的是哪一種目標？",
          options: [
            { label: "給 K 次 ±1 機會，求最小化差值平方和或削平最大值", next: "res_bucket_bs" },
            { label: "求把陣列依規則排好序所需的「最少任意交換次數」", next: "res_cycle" },
            { label: "在 O(N²) 個連續子陣列中，挑出價值前 K 大的總和", next: "res_heap_expand" }
          ]
        },
        res_bucket_bs: {
          result: "按值域開桶整批削峰填谷（或對最終高度二分搜尋）",
          complexity: "O(N + 最大差值) 或 O(N log(最大差值))",
          detail: "不能 1 次減 1！統計每個高度有幾個數字，從最高層 d 整批往下壓到 d - 1，一次扣掉整層數量。",
          relatedIds: [2333]
        },
        res_cycle: {
          result: "結構體記錄原索引排序 + 置換環分解 (Cycle Decomposition)",
          complexity: "O(N log N)",
          detail: "排好目標位置後，沿著 `i -> arr[i].origIdx` 走訪所有有向環，每個長度 L 的環只需 L - 1 次交換。",
          relatedIds: [3551]
        },
        res_heap_expand: {
          result: "固定左端點單調性 + Max-Heap 懶惰擴展 K 次",
          complexity: "O((N + K) log N)",
          detail: "先把每個左端點價值最大的整段 [l, n-1] 放進 Max-Heap，每次取出最大值後才把縮短一格的 [l, r-1] 推入堆中，只展開 K 次！",
          relatedIds: [3691]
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
      explanation: "這是你在 #3718 的真實錯誤！C 陣列 int hash[100] 索引只到 99，當商等於 100 時就 out of bounds（且下方迴圈 m <= 100 也會越界）。應宣告 bool hash[105] = {false}; 並加上商 <= 101 的保護。"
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
      explanation: "C 語言的 && 由左往右短路求值！必須把邊界條件 `read + 1 < charsSize` 放在 `&&` 左邊，一旦不成立就不會去讀右邊的 `chars[read + 1]`。"
    },
    {
      id: "bug3",
      problemId: 1497,
      title: "抓蟲實戰 03｜檢查陣列能否兩兩配對被 K 整除 (#1497)",
      tag: "負數取模 WA",
      spec: "【原題說明】給定可含負數的偶數長度陣列 arr 與正整數 k，判斷能否分成 n/2 對使每對相加都能被 k 整除（如 arr=[-1, 1, -2, 2], k=3 應為 true）。",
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
      explanation: "在 C 語言中 -1 % 3 等於 -1（而非正餘數 2）！遇到可能含負數的同餘問題，務必寫 `int r = ((arr[i] % k) + k) % k;` 確保落在 0..k-1。"
    },
    {
      id: "bug4",
      problemId: 494,
      title: "抓蟲實戰 04｜目標和加減號指派 (#494 Target Sum)",
      tag: "0 元素 DP 邊界",
      spec: "【原題說明】在非負整數陣列 nums 每個數字前加 '+' 或 '-' 使結果等於 target，求方法數。已轉化為：從陣列挑子集湊出總和 P 的 0/1 背包方法數。",
      prompt: "為何當輸入 nums = [1, 0], target = 1（此時目標子集和 P = 1）時，這段 DP 只算出 1 種而非正確的 2 種（+1+0 與 +1-0）？",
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
      explanation: "正是你在 #494 卡了 5 次的邊界！把內層直接寫成 `for (int j = P; j >= nums[i]; j--)`，當 `nums[i] == 0` 時 `j` 會一路執行到 `0`，讓 `dp[0]` 翻倍為 2！"
    },
    {
      id: "bug5",
      problemId: 3551,
      title: "抓蟲實戰 05｜C 標準庫 qsort 比較器溢位陷阱",
      tag: "有號整數溢位",
      spec: "【背景說明】在多數需要排序 int 陣列的題目中（數值範圍涵蓋 INT_MIN = -2147483648 到 INT_MAX），需要傳入 qsort 比較函式。",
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
      explanation: "超經典 C 語言陷阱！比較兩個可能含極端負數的整數時，永遠寫 `int x = *(const int*)a, y = *(const int*)b; return (x > y) - (x < y);`，保證只回傳 -1, 0, 1 絕不溢位。"
    },
    {
      id: "bug6",
      problemId: 1573,
      title: "抓蟲實戰 06｜分割二元字串使三段 1 個數相等 (#1573)",
      tag: "全 0 測資漏判",
      spec: "【原題說明】將只含 '0' 與 '1' 的字串 s 切成非空三段 s1+s2+s3，使三段裡 '1' 的數量相等，求切法數模 10^9+7（例如 s=\"0000\" 有 \"0|0|00\"、\"0|00|0\"、\"00|0|0\" 共 3 種）。",
      prompt: "當統計出整個字串的 '1' 總數 ones == 0 時，正確回傳值應該怎麼寫？",
      code: `const long long MOD = 1000000007;
if (ones % 3 != 0) return 0;
if (ones == 0) {
    return 0; // <-- Bug!
}`,
      options: [
        "n 個字元之間共有 n-1 個縫隙可下刀，任選 2 個切點皆合法，應回傳 ((long long)(n - 1) * (n - 2) / 2) % MOD",
        "應回傳 n - 2",
        "全為 '0' 時無法平均分配 '1'，回傳 0 沒錯"
      ],
      answer: 0,
      explanation: "你在 #1573 已過 160/164 筆測資，就差這個 ones == 0 特判！每段目標是 0 個 '1'，所以 n-1 個間隙任選 2 刀 C(n-1, 2) 都滿足條件。"
    },
    {
      id: "bug7",
      problemId: 137,
      title: "抓蟲實戰 07｜只出現一次的數字 II (#137 Single Number II)",
      tag: "左移符號位 UB",
      spec: "【原題說明】整數陣列（含負數）中除了一個數只出現 1 次外，其餘皆出現 3 次，統計完 32 個 bit 出現次數模 3 後組回答案。",
      prompt: "在開啟 UndefinedBehaviorSanitizer 的 LeetCode C 編譯器下，當 b == 31 時哪裡會報錯？",
      code: `int ans = 0;
for (int b = 0; b < 32; b++) {
    if (bitCount[b] % 3 != 0) {
        ans |= (1 << b);
    }
}`,
      options: [
        "迴圈只該跑到 b < 31",
        "常數 `1` 預設是 signed int，左移 31 位進入符號位在 C 標準是 Undefined Behavior！應改寫成無號數 `1U << b`",
        "應該用 &= 而不是 |="
      ],
      answer: 1,
      explanation: "LeetCode 的 Clang 編譯器會嚴格檢查有號數左移溢位！把 `ans` 宣告為 `unsigned int` 並寫 `ans |= (1U << b);`，最後 `return (int)ans;` 就完全合乎 C 標準。"
    },
    {
      id: "bug8",
      problemId: 662,
      title: "抓蟲實戰 08｜二元樹的最大寬度 (#662)",
      tag: "層序編號溢位",
      spec: "【原題說明】求二元樹各層最左到最右非空節點的最大寬度（中間空缺比照完全二元樹計入位置，節點數最多 3000）。",
      prompt: "若輸入是一棵單邊往下長 3000 層的斜樹，直接存完全二元樹編號會發生什麼事？",
      code: `// 目前節點編號 cur.idx，推入左右子節點
unsigned long long leftIdx  = cur.idx * 2;
unsigned long long rightIdx = cur.idx * 2 + 1;`,
      options: [
        "unsigned long long 最多只能表示到 2^64 - 1（第 64 層），到第 65..3000 層仍會溢位失真！每層應先減去該層最左編號 base 正規化",
        "應該改用 long double 存編號",
        "右子節點公式應該是 cur.idx * 2 + 2"
      ],
      answer: 0,
      explanation: "同層兩節點的寬度差 `(R - L + 1)` 在整層編號同時減去 `levelMinIdx` 後完全不變，卻能讓每層最左節點從 0 重新編號，防止偏移量指數爆炸！"
    }
  ],

  flashcards: [
    {
      id: "fc1",
      deck: "C 容器與記憶體",
      relatedIds: [220, 599],
      front: "在純 C 語言寫 LeetCode 需要 O(1) Hash Map（例如數值範圍 ±10^9 無法開陣列）時怎麼辦？",
      back: "LeetCode 的 C 環境已內建 `<uthash.h>`！只要定義含 `UT_hash_handle hh;` 的 struct，即可直接呼叫 `HASH_FIND`、`HASH_ADD`、`HASH_DEL`，無須手刻雜湊表碰撞處理。"
    },
    {
      id: "fc2",
      deck: "C 容器與記憶體",
      relatedIds: [3718, 443],
      front: "宣告靜態陣列與寫雙指標條件時，哪兩個習慣能徹底消滅 Runtime Error / ASan 越界？",
      back: "1. 看清題目 Constraints 上限 M，陣列永遠開 `arr[M + 5]`（絕不剛剛好開 M，因為索引 0..M 需要 M+1 格）；2. 雙指標永遠把 `i + 1 < n` 寫在 `&&` 最左邊。"
    },
    {
      id: "fc3",
      deck: "前綴和與同餘",
      relatedIds: [525],
      front: "【#525 等量 0 與 1 最長子陣列】給定 0/1 陣列求 0 和 1 一樣多的最長連續區間，如何 O(N) 轉化？",
      back: "把 `0` 當作 `-1`、`1` 當作 `+1`，問題等價於「總和為 0 的最長連續子陣列」！記錄每個前綴和「第一次出現的索引」，且務必預設前綴和 0 出現在索引 `-1`。"
    },
    {
      id: "fc4",
      deck: "前綴和與同餘",
      relatedIds: [1497],
      front: "【#1497 陣列配對整除 K】當陣列可能含負數時，C 語言求模 k 的標準非負餘數寫法是什麼？",
      back: "`int rem = ((arr[i] % k) + k) % k;` —— 因為 C 的 `-3 % 5` 會得到 `-3`，加 `k` 再 `% k` 才能轉成正餘數 `2` 並與 `3` 配對。"
    },
    {
      id: "fc5",
      deck: "排序與圖論技巧",
      relatedIds: [3551],
      front: "【#3551 按數位和排序最少交換】求將陣列依指定規則排好序所需的「最少任意交換次數」標準做法？",
      back: "**結構體排序 + 置換環分解**！將 `(目標鍵, 原值, 原索引 origIdx)` 用 `qsort` 排好，沿著 `i -> arr[i].origIdx` 標記走訪每個環，答案 = `Σ(每個環長度 - 1)`。"
    },
    {
      id: "fc6",
      deck: "樹狀陣列與二分",
      relatedIds: [307],
      front: "【#307 動態區間和查詢】支援單點修改 update 與區間加總 sumRange，純 C 最精簡的 O(log N) 結構？",
      back: "**Fenwick Tree (樹狀陣列 BIT)**！1-indexed 陣列，利用 `lowbit(x) = x & (-x)`：更新時 `i += lowbit(i)`，查前綴和時 `i -= lowbit(i)`，僅需 15 行程式碼。"
    },
    {
      id: "fc7",
      deck: "樹狀陣列與二分",
      relatedIds: [2333],
      front: "【#2333 最小差值平方和】給 K <= 10^9 次減 1 機會，最小化 Σd[i]²，如何避免逐次減 1 超時？",
      back: "因為差值 `d[i] <= 10^5` 範圍很小，直接開 `count[100005]` 統計每個差值出現幾次，從最大差值往小整層扣減（`count[d-1] += count[d]`），O(10^5) 秒解！"
    },
    {
      id: "fc8",
      deck: "DP 與位元邊界",
      relatedIds: [201, 137],
      front: "【#201 區間位元 AND ＆ #137 位元統計】區間 `[left, right]` 全部做 `&` 的本質是什麼？C 左移第 31 bit 要注意什麼？",
      back: "1. 區間全部 AND 等於求 `left` 與 `right` 的二進位共同前綴：`while (right > left) right &= (right - 1);`；2. 左移第 31 位必寫無號數 `1U << 31` 避開有號溢位 UB。"
    },
    {
      id: "fc9",
      deck: "DP 與位元邊界",
      relatedIds: [29],
      front: "【#29 兩數相除】為何把正數都轉成「負數」來做倍增減法，比把負數轉成正數安全？",
      back: "32-bit signed int 範圍是 `[-2147483648, +2147483647]`，負數容量比正數多 1！正數加負號永遠不會溢位，而 `-2147483648` 轉正數會直接爆掉。"
    },
    {
      id: "fc10",
      deck: "前綴和與同餘",
      relatedIds: [1477],
      front: "【#1477 找兩段不重疊且和為 target 的最短子陣列】為何不能先貪心挑最短一段刪掉再挑第二段？正解是什麼？",
      back: "最短的一段可能剛好卡在兩段次短區間中間造成重疊！正解：用滑動視窗枚舉右段 `[L, R]`，同時用陣列 `best[L-1]` 查出索引 `L` 左邊已出現過的最短合法段長。"
    }
  ]
};
