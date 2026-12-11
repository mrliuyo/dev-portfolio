// 網站內容都在這裡。改文字、加作品只要改這個檔案。

export const SITE = {
  name: 'Kayo Liu',
  handle: 'mrliuyo',
  role: '軟體工程師 · 遊戲與前端',
  intro:
    '我做會動、能玩、好用的東西：從 Unity 遊戲、網頁小遊戲，到讓 AI 幫忙寫程式的工作流程。',
  email: 'asd23731820@gmail.com',
  github: 'https://github.com/mrliuyo',
};

export const ABOUT = {
  paragraphs: [
    '我是遊戲客戶端工程師，平常用 Unity 與 C# 開發遊戲，下班後用 TypeScript 和 PixiJS 做網頁小遊戲與工具。',
    '我喜歡把規則寫清楚、把測試補齊：遊戲邏輯和畫面分開，核心規則可以單獨跑測試，同一個 seed 一定重現同一局。',
    '最近在研究怎麼讓 AI 成為團隊的一員：把工作拆成可以驗收的小任務，交給 Claude Code 實際寫程式、跑測試、commit，再由我驗收。',
  ],
  skills: [
    { group: '語言', items: ['TypeScript', 'JavaScript', 'C#', 'HTML / CSS'] },
    { group: '遊戲', items: ['Unity', 'PixiJS v8', '遊戲狀態機', 'Seed 亂數重現'] },
    { group: '前端與後端', items: ['Vite', '無框架 SPA', 'Firebase Auth / Firestore / Storage', 'SEO 與圖片最佳化'] },
    { group: '工具與流程', items: ['Git / GitHub', 'GitHub Actions', 'Vitest', 'Claude Code'] },
  ],
  facts: [
    { k: '現在', v: '遊戲客戶端工程師' },
    { k: '常用', v: 'Unity · TypeScript · PixiJS' },
    { k: '在意', v: '可測試、可重現、手機能用' },
  ],
};

// cover：作品卡的示意圖種類（見 app.js 的 COVERS）
export const PROJECTS = [
  {
    slug: 'chain-arena',
    title: '鎖鏈角鬥場',
    tagline: '角鬥士被鐵鏈兩兩綁在一起，甩動鎖鏈撐過六場野獸戰鬥，線上最多 10 人',
    year: '2026',
    role: '個人專案 · 遊戲設計與開發',
    status: '可玩',
    cover: 'arena',
    tags: ['Three.js', '3D', 'Verlet 物理', 'WebRTC', '合作遊戲'],
    summary:
      '在瀏覽器裡玩的 3D 合作角鬥遊戲。兩名角鬥士被鐵鏈相連：拉直鎖鏈後快速移動或翻滾，甩過去的鏈段就會打傷野獸。可以一人帶 AI 夥伴、兩人同一台電腦，或線上最多 10 人、兩兩一組一起玩。',
    features: [
      '六場戰鬥：野狼、沿紅線衝刺的蠻牛、紅圈重擊的巨人，最後是會怒吼召喚狼群的魔王',
      '角色與野獸使用 Quaternius 的 CC0 動畫模型，跑步、揮劍、翻滾、倒地、起身都有動作',
      '線上最多 10 人：兩人一組各綁一條鏈（最多 5 組），單數時的空位與斷線的人由 AI 接手，人越多野獸越多',
      '翻滾全程無敵；按住格擋擋正面攻擊，時機剛好是完美格擋，野獸會暈眩',
      '倒下的隊友會被鎖鏈拖著走，站在旁邊 2 秒就能扶起來',
      '倒下過的人戰後會帶傷（跛腳、臂傷、驚魂），影響之後的戰鬥',
      '每場勝利後三選一升級：劍、鎖鏈長度與傷害、HP、翻滾',
    ],
    highlights: [
      '鎖鏈是 16 個節點的 Verlet 繩索模擬，掃擊傷害依每一段鏈子的速度計算',
      '用 GLTFLoader 與 AnimationMixer 依遊戲狀態切換骨架動畫，劍綁在角色右手的骨頭上',
      '線上用 WebRTC 點對點連線（PeerJS），房主跑整個遊戲、客人只送按鍵，畫面每秒同步 20～30 次並做補間；不需要自己的伺服器',
      '載入時逐格量出每個動作最低點低於地板多少，播放時把模型抬高，腳和劍都不會穿進地板',
      'AI 夥伴會繞著玩家跑、讓鎖鏈掃過野獸，看到衝刺或重擊預警會翻滾閃開或舉劍格擋',
      '不需要建置，直接放在 GitHub Pages',
    ],
    links: [
      { label: '線上玩', url: 'https://mrliuyo.github.io/chain-arena/' },
      { label: '原始碼', url: 'https://github.com/mrliuyo/chain-arena' },
    ],
  },
  {
    slug: 'ai-team',
    title: '我的 AI Team',
    tagline: '像素辦公室裡的十二隻貓同事，真的會幫我寫程式',
    year: '2026',
    role: '個人專案 · 設計與開發',
    status: '持續開發',
    cover: 'office',
    tags: ['PixiJS', '單一 HTML', 'Claude Code', '多代理協作'],
    summary:
      '一個像素風的虛擬辦公室：經理大福帶著三個部門、十二隻貓。我下指令後，經理會拆工作、分派給成員、回報進度；程式類的子任務會交給開著 App 的電腦，用 Claude Code 實際讀寫檔案、跑測試和 commit。',
    features: [
      '經理拆解指令、成員分工、主管彙整，每張任務卡都看得到進度',
      '手機、公司 Mac、家裡 Windows 都能下指令，誰的 App 開著就由誰動手',
      '權限分級：平常只允許 git / npm / node，必要時才全部允許',
      '每個專案一張「專案卡」，AI 開工前先讀、做完更新決策紀錄',
    ],
    highlights: [
      '把「好的指令」定義成：做什麼 + 怎樣算完成 + 不要做什麼，讓 AI 的產出可以驗收',
      '子任務有時間上限，App 關掉後下次打開會接手重做那一段',
    ],
    links: [],
  },
  {
    slug: 'deckbuilder',
    title: '卡牌爬塔 Roguelike',
    tagline: '網頁上的牌組構築冒險：三幕地圖、遺物、藥水、商店與事件',
    year: '2026',
    role: '個人專案 · 遊戲設計與開發',
    status: '可玩原型',
    cover: 'cards',
    tags: ['PixiJS v8', 'TypeScript', 'Vite', 'Vitest'],
    summary:
      '回合制的 Roguelike 卡牌遊戲原型。每幕 15 層地圖由 seed 生成，路線上有一般戰鬥、菁英、休息點、寶箱、商店與隨機事件，打倒第三幕首領就通關。',
    features: [
      '戰鬥：抽牌、出牌、格擋、易傷 / 虛弱 / 力量，敵人會顯示下一步意圖',
      '11 個遺物、7 種藥水、3 張詛咒卡、11 個自製事件與首領遺物三選一',
      '商店有特價、售出狀態與逐次漲價的移除服務，金幣不夠會寫出原因',
      '手機直式有專屬版面：10 張手牌也排得下、點得到，不依賴 hover',
    ],
    highlights: [
      '網址加 ?seed=42 就能重現同一局：地圖、洗牌、敵人意圖、事件與商店貨架都一樣',
      '存檔有版本號（目前第 4 版），舊存檔安全地當成沒有存檔',
      '開發模式有測試面板與網址捷徑，直接跳到任何房間、帶任何牌組，且不會蓋掉真的存檔',
    ],
    links: [],
  },
  {
    slug: 'sudoku',
    title: '數獨',
    tagline: '每一題都保證唯一解，手機和電腦都順手',
    year: '2026',
    role: '個人專案 · 開發',
    status: '已上線',
    cover: 'sudoku',
    tags: ['PixiJS v8', 'TypeScript', 'GitHub Actions'],
    summary:
      '用 PixiJS 畫的數獨遊戲。出題器會用求解器確認每一題只有唯一解，填錯的數字標紅並記錄錯誤次數，支援筆記、復原與重做。',
    features: [
      '三種難度（40 / 32 / 26 個提示），困難題出題約 2 毫秒',
      '鍵盤操作：1–9 填數字、方向鍵移動、N 筆記、Ctrl+Z / Ctrl+Y',
      '某個數字九格都填對後，按鈕自動變灰',
      '完成畫面顯示用時與錯誤次數',
    ],
    highlights: [
      '核心（solver / generator / game）和畫面分開，規則有單元測試',
      '推到 main 時 GitHub Actions 會型別檢查、測試、打包並自動更新網站',
    ],
    links: [
      { label: '線上玩', url: 'https://mrliuyo.github.io/sudoku/' },
      { label: '原始碼', url: 'https://github.com/mrliuyo/sudoku' },
    ],
  },
  {
    slug: 'studio-portfolio',
    title: '創作者作品集 + 後台',
    tagline: '給設計師、攝影師的一人一站，手機就能上傳作品',
    year: '2026',
    role: '個人專案 · 前端與 Firebase',
    status: '已上線',
    cover: 'browser',
    tags: ['Vite', 'TypeScript', 'Firebase', '無框架'],
    summary:
      '不用任何框架做的深色作品集網站，有開場動畫、全螢幕作品輪播、作品頁與聯絡頁。接上 Firebase 後就有 Google 登入的後台，可以上傳圖片、拖曳排序、設定裁切焦點。',
    features: [
      '首頁輪播：視差滑動、標題逐字浮起、6 秒自動播放與圓圈倒數',
      '後台：作品、首頁輪播、網站設定與聯絡訊息，內容存在 Firestore',
      '手機能拍照或多選上傳，自動縮成 2560 px 並產生小圖',
      '沒設定 Firebase 時是 DEMO 模式，資料存在瀏覽器裡',
    ],
    highlights: [
      '圖片轉 WebP：1040 KB → 199 KB，並自動產生分享預覽圖',
      '每頁有自己的標題與描述、sitemap、結構化資料，後台不讓搜尋引擎收錄',
    ],
    links: [
      { label: '看網站', url: 'https://mrliuyo.github.io/portfolio/' },
      { label: '原始碼', url: 'https://github.com/mrliuyo/portfolio' },
    ],
  },
  {
    slug: 'budget-planner',
    title: '零基預算規劃器',
    tagline: '把每一塊錢分配到有名字的地方，剩餘可花 = 0',
    year: '2026',
    role: '個人專案 · 開發',
    status: '可用',
    cover: 'budget',
    tags: ['單一 HTML', 'JavaScript', 'localStorage'],
    summary:
      '中文、新台幣的個人預算工具。收入由上而下分配到固定支出、緊急備用金、儲蓄投資、生活費與大額支出，即時算出分配比例並給健檢建議。',
    features: [
      '六個步驟的設定分頁，每一項都能自由新增或刪除',
      '分布分頁即時顯示收入、已分配、剩餘可花與比例橫條',
      '規則式健檢：固定支出比例、儲蓄率、是否超支、有沒有備用金',
      '支援深淺色、列印或存成 PDF',
    ],
    highlights: [
      '一個 HTML 檔就是整個應用，連點兩下就能用，不需要安裝',
      '資料只存在自己的瀏覽器，不會上傳',
    ],
    links: [],
  },
];
