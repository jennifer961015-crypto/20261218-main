let scene = "home";
let dreamSpiritImage = null;
let dreamSpiritImageLoaded = false;
let stars = [];
let clouds = [];
let cabinStars = [];
let buttonBounds;
let storyStartedAt = 0;
let storyScroll = 0;
let autoScrollStory = true;
let trainOffset = 0;
let completedStations = [];
let journeyLog = [];
let selectedStation = -1;
let selectedAnswer = -1;
let answerFeedback = "";
let journalOpen = false;
let ticketsOpen = false;
let mapTargets = [];
let forestQuestionIndex = 0;
let forestSelectedAnswer = -1;
let forestMessage = "";
let forestAnswerCorrect = false;
let forestPhase = "playing";
let forestLeaveAt = 0;
let historyQuestionIndex = 0;
let historyChoiceOrder = [];
let historySelectedOrder = [];
let historyMessage = "";
let historyAnswerCorrect = false;
let historyPhase = "playing";
let historyLeaveAt = 0;
let planetQuestionIndex = 0;
let planetSelectedAnswer = -1;
let planetMessage = "";
let planetAnswerCorrect = false;
let planetPhase = "playing";
let planetLeaveAt = 0;
let starPuzzleLevelIndex = 0;
let starPuzzleCompletedLevels = [];
let starPuzzleBadgeEarned = false;
let starPuzzleSelectedNodes = [];
let starPuzzleMode = "playing";
let starPuzzleTransitionStartedAt = 0;
let starPuzzleSuccessStartedAt = 0;
let starPuzzleWrongNode = -1;
let starPuzzleWrongUntil = 0;
let starPuzzleMessage = "";
let starPuzzleMessageUntil = 0;
let starPuzzleParticles = [];
let futureQuestionIndex = 0;
let futureSelectedAnswer = -1;
let futureMessage = "";
let futureAnswerCorrect = false;
let futurePhase = "playing";
let futureLeaveAt = 0;
let finaleStartedAt = 0;
let hiddenMapState = "locked";
let hiddenMapStartedAt = 0;
let hiddenMapGlitchCuePlayed = false;
let hiddenMapRevealCuePlayed = false;
let hiddenMapThunderCuePlayed = false;
let fifthStationPhase = "arrival";
let fifthStationStartedAt = 0;
let fifthStationPhaseStartedAt = 0;
let hiddenReflectionInput = null;
let hiddenReflectionInputVisible = false;
let hiddenReflectionText = "";
let hiddenReflectionErrorUntil = 0;
let hiddenFinaleStartedAt = 0;
let hiddenFinaleParticles = [];
let hiddenFinaleLaunchCuePlayed = false;
let hiddenFinaleStoryStep = -1;
let hiddenFinaleStoryStartedAt = 0;
let wakingStartedAt = 0;
let wakingTicketCuePlayed = false;
let wakingTicketFlipped = false;
let wakingTicketFlipStartedAt = 0;
let hiddenEndingCanvas = null;
let bgmEnabled = true;
let bgmVolume = 0.28;
let bgmUnlocked = false;
let bgmUnlocking = false;
let bgmAudioContext = null;
let bgmVoices = null;
let bgmMasterGain = null;
let bgmSoundFiles = {};
let bgmSoundLoading = {};
let bgmSoundStopTimers = {};
let bgmCurrentTrack = null;
let bgmRequestedTrack = null;
let bgmPendingTrack = null;
let bgmTransitionAt = 0;
const bgmCrossfadeDuration = 2.2;
const bgmTrackOverlapDelay = 0.3;
let bgmStep = 0;
let bgmNextStepAt = 0;
let bgmSliderDragging = false;
let sfxEnabled = true;
let sfxVolume = 0.42;
let sfxMasterGain = null;
let sfxUnlocking = false;
let sfxPendingEvents = [];
let sfxActiveVoices = new Set();
let sfxLastPlayedAt = {};
let sfxAmbientScene = "";
let sfxAmbientNextAt = 0;
let sfxHoveredTarget = "";
let sfxSliderDragging = false;
let sfxNearbyExploreTarget = "";
const bgmSoundPaths = {
  platform: "assets/audio/platform-opening.mp3",
  adventure: "assets/audio/journey-finale.mp3",
  forest: "assets/audio/forest.mp3",
  history: "assets/audio/history.mp3",
  planet: "assets/audio/planet.mp3",
  future: "assets/audio/future.mp3"
};
let explorePlayer = { x: 0, y: 0, facing: "down", walking: false, sprinting: false };
let exploreMovementKeys = {};
let exploreTouchMovement = { x: 0, y: 0 };
let exploreTouchSprint = false;
let exploreTouchJoystickPointerId = null;
let exploreTouchSprintPointerId = null;
let exploreDialog = null;
let exploreScore = 0;
let exploreProgress = [[], [], []];
let exploreHintOpen = false;
let exploreTransition = null;
const dreamStarTotal = 10;
const explorerChallengeStarsPerNPC = 2;
let exploreStarCollected = Array(dreamStarTotal).fill(false);
let exploreStarBursts = [];
let exploreTrailParticles = [];
let exploreLastTrailAt = 0;
let exploreStarToastText = "";
let exploreNotificationUntil = 0;
let exploreCodexOpen = false;
let exploreMetCharacters = [false, false, false];
let exploreNpcGreetingIndex = [0, 0, 0];
let explorePortalHintSeen = false;
let exploreConstellationDiscovered = false;
let exploreConstellationPhase = "idle";
let exploreConstellationStartedAt = 0;
let exploreConstellationLinksPlayed = 0;
let exploreConstellationFinalCuePlayed = false;
let exploreConstellationAchievementCuePlayed = false;
let exploreConstellationStoryStep = 0;
let exploreConstellationStoryStartedAt = 0;
let exploreConstellationMapStartedAt = 0;
let explorePlayerCelebrateUntil = 0;
let storyIntroStartedAt = 0;
const storyIntroDuration = 3600;
let prologueAct = "awakening";
let prologueActStartedAt = 0;
let prologueLineStartedAt = 0;
let prologueTextRevealed = false;
let prologueTypeMessageKey = "";
let prologueTypedCharCount = 0;
let prologueWorldIndex = 0;
let prologueRuleIndex = 0;
let prologueCueFlags = {};
let prologueLaunchStartedAt = 0;
let prologueTransitionStartedAt = 0;
let cabinMessageIndex = -1;
let cabinMessageStartedAt = 0;
let cabinMessageNextAt = 0;

const forestQuestions = [
  {
    question: "植物在光照下進行光合作用，主要吸收哪些原料？",
    choices: ["二氧化碳和水", "氧氣和葡萄糖", "氮氣和氧氣", "水和氧氣"],
    answer: 0,
    hint: "想想看：植物會從空氣吸收哪種氣體，再利用根部吸收什麼？",
    explanation: "答對了！植物利用光能，將二氧化碳和水合成葡萄糖，並釋出氧氣。"
  },
  {
    question: "食物鏈為「植物 → 毛毛蟲 → 青蛙 → 蛇」。假設青蛙是蛇在此食物鏈中的唯一食物，若青蛙數量減少，短期內最可能如何？",
    choices: ["毛毛蟲增加，蛇減少", "毛毛蟲減少，蛇增加", "植物增加，蛇增加", "毛毛蟲和蛇都增加"],
    answer: 0,
    hint: "青蛙會捕食毛毛蟲，也提供蛇食物；想想兩種動物各自失去了什麼。",
    explanation: "答對了！青蛙減少會使毛毛蟲較少被捕食，而蛇也會失去食物來源。"
  },
  {
    question: "若森林生產者儲存 20,000 kJ 能量，約有 10% 傳遞給下一營養階層，草食昆蟲約可獲得多少能量？",
    choices: ["2,000 kJ", "200 kJ", "20,000 kJ", "18,000 kJ"],
    answer: 0,
    hint: "將生產者的能量乘以 10%，也就是除以 10。",
    explanation: "答對了！能量傳遞效率約為 10%，所以草食昆蟲約可獲得 2,000 kJ。"
  }
];

const historyQuestions = [
  {
    title: "第一組・中國王朝更替",
    instruction: "將秦、漢與新朝的建立事件，依照發生時間由早到晚排列。",
    events: [
      "秦始皇統一六國，建立秦朝",
      "劉邦建立西漢",
      "王莽建立新朝",
      "劉秀建立東漢"
    ],
    displayOrder: [2, 0, 3, 1],
    hint: "秦朝最早；西漢之後，王莽建立新朝，劉秀再建立東漢。",
    explanation: "秦朝（前221年）→西漢（前202年）→新朝（9年）→東漢（25年）。王朝更替也反映了當時的政治變動。"
  },
  {
    title: "第二組・臺灣歷史",
    instruction: "將臺灣歷史上的政權更迭，依照發生時間由早到晚排列。",
    events: [
      "荷蘭人在臺灣南部建立據點",
      "鄭成功攻臺，建立鄭氏政權",
      "清朝取得臺灣並納入版圖",
      "日本開始統治臺灣"
    ],
    displayOrder: [1, 3, 0, 2],
    hint: "荷蘭勢力早於鄭氏政權；清朝接續鄭氏，日本統治則在更晚的時期。",
    explanation: "荷蘭據點（1624年）→鄭氏政權（1662年）→清朝統治（1683年）→日本統治（1895年）。"
  },
  {
    title: "第三組・書籍與印刷文化",
    instruction: "將東西方印刷技術與書籍發展，依照時間由早到晚排列。",
    events: [
      "東漢蔡倫改良造紙術",
      "唐代雕版印刷逐漸發展",
      "北宋畢昇發明活字印刷",
      "十五世紀古騰堡改良金屬活字印刷"
    ],
    displayOrder: [2, 0, 3, 1],
    hint: "造紙術的改良在東漢；雕版印刷、畢昇活字印刷接續出現，古騰堡則是十五世紀人物。",
    explanation: "造紙術改良（東漢）→雕版印刷（唐代）→畢昇活字印刷（北宋）→古騰堡金屬活字印刷（十五世紀）。"
  }
];

const planetQuestions = [
  {
    question: "湯匙放進透明水杯後，看起來像是彎折了，主要是什麼原因？",
    choices: ["光線在水和空氣交界處發生折射", "湯匙遇水後真的彎曲", "水把光線完全吸收", "光線沿直線反射回眼睛"],
    answer: 0,
    hint: "光從水進入空氣時，前進方向會改變。",
    explanation: "答對了！光線通過水和空氣的交界面時會折射，因此湯匙看起來像是彎折。"
  },
  {
    question: "把耳朵貼在桌面上，為什麼能聽見桌子另一端較輕微的敲擊聲？",
    choices: ["聲音振動能透過固體桌面傳播", "桌面把聲音變成光", "聲音只能在真空中傳播", "敲擊讓桌面產生新的聲源"],
    answer: 0,
    hint: "聲音是振動；除了空氣，固體也能傳遞振動。",
    explanation: "答對了！聲音能透過固體傳播，振動沿著桌面傳到耳朵，所以貼著桌面更容易聽見。"
  },
  {
    question: "窗邊的盆栽莖逐漸朝光源彎曲，這種生長現象稱為什麼？",
    choices: ["向光性", "向地性", "蒸散作用", "光合作用"],
    answer: 0,
    hint: "名稱就在現象裡：植物的莖朝著「光」的方向生長。",
    explanation: "答對了！植物莖具有向光性，光線會影響生長素分布，使背光側細胞伸長較多，莖便朝光源彎曲。"
  }
];

const starPuzzleLevels = [
  {
    title: "光合作用的秘密",
    instruction: "將反應場所、作用與主要產物依知識關係連線。",
    nodes: [
      { id: "chloroplast", label: "葉綠體", x: 0.1, y: 0.62, size: 1.08 },
      { id: "photosynthesis", label: "光合作用", x: 0.5, y: 0.27, size: 1.2 },
      { id: "glucose", label: "葡萄糖", x: 0.9, y: 0.62, size: 1.05 }
    ],
    order: ["chloroplast", "photosynthesis", "glucose"],
    explanation: "葉綠體中的葉綠素吸收光能，植物藉由光合作用將水和二氧化碳轉換成葡萄糖，並釋出氧氣。"
  },
  {
    title: "太陽系探索",
    instruction: "按照行星距離太陽由近到遠，依序連接八顆行星。",
    nodes: [
      { id: "mercury", label: "水星", x: 0.06, y: 0.3, size: 0.85 },
      { id: "venus", label: "金星", x: 0.65, y: 0.7, size: 0.95 },
      { id: "earth", label: "地球", x: 0.34, y: 0.34, size: 1.05 },
      { id: "mars", label: "火星", x: 0.94, y: 0.62, size: 0.9 },
      { id: "jupiter", label: "木星", x: 0.54, y: 0.52, size: 1.3 },
      { id: "saturn", label: "土星", x: 0.14, y: 0.76, size: 1.2 },
      { id: "uranus", label: "天王星", x: 0.82, y: 0.29, size: 1.1 },
      { id: "neptune", label: "海王星", x: 0.43, y: 0.78, size: 1.0 }
    ],
    order: ["mercury", "venus", "earth", "mars", "jupiter", "saturn", "uranus", "neptune"],
    explanation: "由近到遠依序是水星、金星、地球、火星、木星、土星、天王星、海王星。木星是最大的行星，土星則以明顯的光環聞名。"
  },
  {
    title: "人體能量之謎",
    instruction: "依照細胞產生能量的關係，連接構造、作用與能量分子。",
    nodes: [
      { id: "mitochondrion", label: "粒線體", x: 0.13, y: 0.58, size: 1.15 },
      { id: "respiration", label: "細胞呼吸作用", x: 0.5, y: 0.27, size: 1.12 },
      { id: "atp", label: "ATP", x: 0.87, y: 0.58, size: 1.0 }
    ],
    order: ["mitochondrion", "respiration", "atp"],
    explanation: "粒線體是細胞進行有氧呼吸的重要場所；細胞呼吸作用釋放養分中的能量，並將能量儲存在 ATP 分子中供細胞使用。"
  }
];

const futureQuestions = [
  {
    question: "生成式 AI 可以協助整理長篇文章，哪種使用方式最恰當？",
    choices: ["請 AI 整理重點，再回原文核對", "不檢查就直接交出 AI 的答案", "讓 AI 代替自己判斷所有事情", "認為 AI 提供的內容一定正確"],
    answer: 0,
    hint: "AI 可以協助整理，但仍要核對資料並由自己做判斷。",
    explanation: "答對了！AI 能協助摘要與整理，但可能出錯；使用者應回到原始資料核對，並對成果負責。"
  },
  {
    question: "看到網路貼文宣稱「某種飲料可以治好所有疾病」，應該怎麼做？",
    choices: ["立刻轉傳給所有朋友", "查證可靠來源並詢問醫療專業人員", "只看留言數就相信", "照貼文停止原本的治療"],
    answer: 1,
    hint: "健康資訊要找有根據的可靠來源，不能只憑貼文或人氣判斷。",
    explanation: "答對了！網路內容不一定正確；應查閱可信的醫療資訊，必要時詢問醫療專業人員。"
  },
  {
    question: "一個聊天網站要求你輸入住址和學校帳號，才能使用一般聊天功能，最安全的做法是什麼？",
    choices: ["全部填寫，方便網站認識你", "先公開在聊天室詢問大家", "不要提供不必要的個人資料，先確認服務與隱私規範", "使用同學的帳號代替"],
    answer: 2,
    hint: "住址和帳號都屬於個人資料；先想想這些資料是否真的必要。",
    explanation: "答對了！使用網路服務時應保護個人資料，確認蒐集目的與隱私規範，不提供不必要資訊。"
  }
];

const stations = [
  {
    name: "奇幻森林",
    topic: "自然與生態",
    color: [108, 183, 142],
    icon: "❧",
    question: "森林裡的蜜蜂正在減少，哪一種行動最能幫助植物繁衍？",
    choices: ["保護授粉昆蟲的棲地", "移除所有野花", "只種植一種樹木", "夜晚打開強烈照明"],
    answer: 0,
    hint: "想想看：誰會把花粉從一朵花帶到另一朵花？"
  },
  {
    name: "時光古城",
    topic: "歷史與文化",
    color: [210, 157, 105],
    icon: "⌂",
    question: "考古學家發現一件古代器物，怎麼做最能了解它的歷史？",
    choices: ["記錄出土位置並研究紋飾", "立刻丟掉不熟悉的器物", "只猜它的用途不做記錄", "把它清洗到看不見痕跡"],
    answer: 0,
    hint: "器物的出土位置和表面線索都能提供重要證據。"
  },
  {
    name: "知識星球",
    topic: "科學與生活",
    color: [119, 170, 223],
    icon: "✧",
    question: "夏天的冰塊放在桌上，最後變成水，這是什麼變化？",
    choices: ["凝固", "融化", "蒸發", "燃燒"],
    answer: 1,
    hint: "冰吸收周圍的熱，從固態變成液態。"
  },
  {
    name: "未來之城",
    topic: "AI與科技",
    color: [178, 137, 220],
    icon: "⌘",
    question: "使用 AI 整理資料時，哪個做法最負責任？",
    choices: ["不檢查就相信每個答案", "分享所有個人資料", "核對重要資訊並保護隱私", "讓 AI 代替自己做所有決定"],
    answer: 2,
    hint: "科技可以協助思考，但重要資訊仍要查證，也要保護個人資料。"
  }
];

const explorerQuestions = [
  [
    {
      question: "森林中，哪一種關係最能幫助開花植物繁衍？",
      choices: ["昆蟲替花朵傳播花粉", "樹木吸收月光", "石頭替植物製造養分", "落葉阻止種子形成"],
      answer: 0,
      hint: "想想蜜蜂、蝴蝶造訪花朵時，可能帶走或留下什麼。",
      explanation: "授粉昆蟲能把花粉帶到其他花朵，幫助植物完成繁殖。"
    },
    {
      question: "森林的落葉逐漸變成土壤養分，主要是哪一類生物在幫忙？",
      choices: ["分解者，例如真菌與細菌", "只吃肉的掠食者", "不會生長的岩石", "只在夜間活動的鳥類"],
      answer: 0,
      hint: "找找看哪些微小生物會分解枯枝落葉。",
      explanation: "真菌和細菌等分解者會分解生物遺骸，讓養分回到土壤中。"
    }
  ],
  [
    {
      question: "要判斷一件古物的年代，哪一項證據最值得先仔細記錄？",
      choices: ["它的出土位置與周圍地層", "發現者當天的心情", "古物的售價", "它離博物館有多遠"],
      answer: 0,
      hint: "思考古物和周遭遺跡、地層之間的關係。",
      explanation: "出土位置和地層脈絡能協助研究者比較遺物，推論它可能的年代與用途。"
    },
    {
      question: "歷史學家比較不同年代的地圖，最可能想了解什麼？",
      choices: ["地名、疆界或交通如何改變", "紙張哪一張比較漂亮", "現在的天氣如何", "哪張地圖最容易折"],
      answer: 0,
      hint: "地圖記錄了人們生活的空間，對照前後差異就能發現變化。",
      explanation: "比較不同時期的地圖，可以觀察疆界、聚落和交通路線的變遷。"
    }
  ],
  [
    {
      question: "太空船在太空中航行時，為什麼需要攜帶通訊設備？",
      choices: ["把訊息傳回地面並接收指令", "讓太空船在真空中發出聲音", "替太空船製造重力", "讓星星移動得更快"],
      answer: 0,
      hint: "太空船和地面團隊需要交換資訊，才能協調任務。",
      explanation: "通訊設備讓太空人和地面團隊能交換資料、回報狀況並接收任務資訊。"
    },
    {
      question: "研究遙遠星球的表面時，研究員可以先使用哪種工具取得影像？",
      choices: ["太空探測器上的相機", "海底溫度計", "指南針的顏色", "地面上的日曆"],
      answer: 0,
      hint: "探測器能攜帶感測器，將觀測資料傳回研究團隊。",
      explanation: "探測器上的相機和其他感測器能記錄星球環境，協助研究員分析表面特徵。"
    }
  ]
];

const explorerCharacters = [
  {
    name: "森林精靈", role: "自然與生態", x: 0.23, y: 0.55, reward: "葉脈星晶",
    greetings: [
      "你好呀！今天也有星星掉落在這片夢境裡喔！",
      "有時候，最美麗的秘密就藏在不起眼的角落。"
    ]
  },
  {
    name: "時光守護者", role: "歷史與文化", x: 0.5, y: 0.48, reward: "時光沙漏徽章",
    greetings: [
      "時間總是向前，但每一段旅程都值得被記住。",
      "你有沒有注意到，這片星空似乎少了一些星星？"
    ]
  },
  {
    name: "星際研究員", role: "科學與宇宙", x: 0.77, y: 0.55, reward: "星際探索徽章",
    greetings: [
      "這片星空似乎隱藏著某種排列規律。",
      "如果能找到所有散落的星星，也許就能解開秘密。"
    ]
  }
];

const dreamStarPlazaStars = [
  { x: 0.1, y: 0.43 },
  { x: 0.33, y: 0.83 },
  { x: 0.67, y: 0.83 },
  { x: 0.9, y: 0.77 },
];

const dreamConstellationNodes = [
  { x: -0.16, y: 0.1 },
  { x: -0.11, y: 0.03 },
  { x: -0.04, y: -0.02 },
  { x: 0, y: -0.17 },
  { x: 0.04, y: -0.02 },
  { x: 0.11, y: 0.03 },
  { x: 0.16, y: 0.1 },
  { x: 0.07, y: 0.08 },
  { x: 0, y: 0.1 },
  { x: -0.08, y: 0.08 }
];

const backgroundMusicTracks = {
  home: {
    tempo: 780, root: 60, gain: 0.4,
    progression: [0, 5, 7, 0], mode: "major",
    scale: [0, 2, 4, 7, 9],
    melody: [0, -1, 2, -1, 4, -1, 2, -1, 5, -1, 4, -1, 2, -1, 0, -1]
  },
  story: {
    tempo: 940, root: 57, gain: 0.34,
    progression: [0, 5, 7, 0], mode: "minor",
    scale: [0, 2, 3, 5, 7, 10],
    melody: [0, -1, -1, 2, -1, -1, 4, -1, 3, -1, -1, 2, -1, -1, 0, -1]
  },
  platform: {
    tempo: 1180, root: 52, gain: 0.24,
    progression: [0, 5, 7, 0], mode: "minor",
    scale: [0, 2, 3, 7, 10],
    melody: [0, -1, -1, 3, -1, -1, 2, -1, -1, 4, -1, -1, 1, -1, -1, -1]
  },
  arrival: {
    tempo: 820, root: 53, gain: 0.28,
    progression: [0, 5, 7, 0], mode: "minor",
    scale: [0, 2, 3, 7, 10],
    melody: [0, -1, 3, -1, 4, -1, 2, -1, 0, -1, 2, -1, 4, -1, 3, -1]
  },
  adventure: {
    tempo: 610, root: 60, gain: 0.38,
    progression: [0, 5, 7, 0], mode: "major",
    scale: [0, 2, 4, 7, 9],
    melody: [0, 2, 4, -1, 5, 4, 2, -1, 0, 2, 5, -1, 4, 2, 1, -1]
  },
  map: {
    tempo: 690, root: 62, gain: 0.4,
    progression: [0, 5, 7, 0], mode: "major",
    scale: [0, 2, 4, 7, 9],
    melody: [0, -1, 2, 4, -1, 2, -1, 1, 0, -1, 2, -1, 4, 2, -1, -1]
  },
  forest: {
    tempo: 760, root: 65, gain: 0.38,
    progression: [0, 5, 7, 0], mode: "major",
    scale: [0, 2, 4, 7, 9],
    melody: [0, -1, 2, -1, 4, 2, -1, -1, 5, -1, 4, -1, 2, -1, 0, -1]
  },
  history: {
    tempo: 880, root: 60, gain: 0.34,
    progression: [0, 7, 5, 0], mode: "major",
    scale: [0, 2, 4, 7, 9],
    melody: [0, -1, 2, -1, 4, -1, 2, -1, 5, -1, 4, -1, 2, -1, 0, -1]
  },
  planet: {
    tempo: 1020, root: 57, gain: 0.32,
    progression: [0, 5, 7, 0], mode: "minor",
    scale: [0, 2, 3, 7, 10],
    melody: [0, -1, -1, 2, -1, 4, -1, -1, 3, -1, -1, 2, -1, -1, 0, -1]
  },
  future: {
    tempo: 640, root: 62, gain: 0.38,
    progression: [0, 7, 5, 0], mode: "major",
    scale: [0, 2, 4, 7, 9],
    melody: [0, 2, -1, 4, -1, 2, 5, -1, 4, 2, -1, 1, -1, 2, -1, -1]
  },
  mystery: {
    tempo: 1280, root: 45, gain: 0.15,
    progression: [0, 5, 7, 0], mode: "minor",
    scale: [0, 2, 3, 7, 10],
    melody: [0, -1, -1, -1, 3, -1, -1, 1, -1, -1, -1, 4, -1, -1, -1, -1]
  },
  hiddenWorld: {
    tempo: 1060, root: 53, gain: 0.28,
    progression: [0, 5, 7, 0], mode: "major",
    scale: [0, 2, 5, 7, 9],
    melody: [0, -1, 2, -1, 4, -1, 2, -1, 5, -1, 4, -1, 2, -1, 0, -1]
  },
  finale: {
    tempo: 820, root: 60, gain: 0.42,
    progression: [0, 5, 7, 0], mode: "major",
    scale: [0, 2, 4, 7, 9],
    melody: [0, 2, -1, 4, -1, 5, 4, -1, 2, -1, 0, 2, -1, 4, 2, -1]
  }
};

const backgroundMusicFileGains = {
  platform: 0.72,
  adventure: 0.8,
  forest: 0.7,
  history: 0.7,
  planet: 0.7,
  future: 0.66
};

const sfxProfiles = {
  click: { cooldown: 75, notes: [{ freq: 1046.5, duration: 0.055, level: 0.2, wave: "triangle" }], noise: { duration: 0.025, level: 0.07, filter: "highpass", frequency: 1500 } },
  hover: { cooldown: 250, notes: [{ freq: 1174.66, duration: 0.11, level: 0.09 }] },
  menuOpen: { cooldown: 240, notes: [{ freq: 523.25, duration: 0.18, level: 0.14 }, { freq: 659.25, delay: 0.07, duration: 0.2, level: 0.12 }, { freq: 783.99, delay: 0.14, duration: 0.24, level: 0.1 }], noise: { duration: 0.2, level: 0.035, frequency: 900, endFrequency: 3000 } },
  menuClose: { cooldown: 240, notes: [{ freq: 783.99, duration: 0.13, level: 0.1 }, { freq: 659.25, delay: 0.06, duration: 0.16, level: 0.09 }, { freq: 523.25, delay: 0.12, duration: 0.18, level: 0.08 }] },
  pageTransition: { cooldown: 500, notes: [{ freq: 392, duration: 0.24, level: 0.14 }, { freq: 587.33, delay: 0.1, duration: 0.3, level: 0.12 }, { freq: 783.99, delay: 0.2, duration: 0.38, level: 0.1 }], noise: { duration: 0.36, level: 0.04, frequency: 650, endFrequency: 3600 } },
  dialogOpen: { cooldown: 300, notes: [{ freq: 659.25, duration: 0.15, level: 0.12 }, { freq: 880, delay: 0.07, duration: 0.22, level: 0.1 }] },
  dialogClose: { cooldown: 250, notes: [{ freq: 783.99, duration: 0.1, level: 0.08 }, { freq: 587.33, delay: 0.06, duration: 0.15, level: 0.08 }] },
  type: { cooldown: 95, noise: { duration: 0.018, level: 0.035, filter: "highpass", frequency: 1900 } },
  confirm: { cooldown: 180, notes: [{ freq: 783.99, duration: 0.12, level: 0.13 }, { freq: 1046.5, delay: 0.07, duration: 0.2, level: 0.1 }] },
  disabled: { cooldown: 350, notes: [{ freq: 293.66, duration: 0.16, level: 0.11, wave: "triangle" }], noise: { duration: 0.06, level: 0.025, frequency: 420, endFrequency: 260 } },
  answerCorrect: { cooldown: 450, notes: [{ freq: 523.25, duration: 0.19, level: 0.22 }, { freq: 659.25, delay: 0.09, duration: 0.23, level: 0.2 }, { freq: 783.99, delay: 0.18, duration: 0.32, level: 0.18 }], noise: { duration: 0.24, delay: 0.1, level: 0.045, filter: "highpass", frequency: 2400 } },
  answerWrong: { cooldown: 450, notes: [{ freq: 392, duration: 0.16, level: 0.15, wave: "triangle" }, { freq: 329.63, delay: 0.08, duration: 0.2, level: 0.11, wave: "triangle" }] },
  questionPrompt: { cooldown: 350, notes: [{ freq: 587.33, duration: 0.2, level: 0.1 }, { freq: 783.99, delay: 0.12, duration: 0.28, level: 0.09 }], noise: { duration: 0.24, level: 0.025, frequency: 700, endFrequency: 2400 } },
  questionComplete: { cooldown: 500, notes: [{ freq: 659.25, duration: 0.16, level: 0.16 }, { freq: 783.99, delay: 0.08, duration: 0.2, level: 0.15 }, { freq: 987.77, delay: 0.16, duration: 0.28, level: 0.13 }] },
  taskStart: { cooldown: 650, notes: [{ freq: 392, duration: 0.2, level: 0.13 }, { freq: 523.25, delay: 0.1, duration: 0.22, level: 0.12 }, { freq: 659.25, delay: 0.2, duration: 0.28, level: 0.1 }], noise: { duration: 0.3, level: 0.035, frequency: 480, endFrequency: 2000 } },
  taskProgress: { cooldown: 200, notes: [{ freq: 698.46, duration: 0.13, level: 0.095 }, { freq: 880, delay: 0.07, duration: 0.18, level: 0.075 }] },
  taskComplete: { cooldown: 700, notes: [{ freq: 523.25, duration: 0.22, level: 0.16 }, { freq: 659.25, delay: 0.11, duration: 0.25, level: 0.14 }, { freq: 783.99, delay: 0.22, duration: 0.32, level: 0.13 }, { freq: 1046.5, delay: 0.34, duration: 0.42, level: 0.11 }], noise: { duration: 0.4, delay: 0.2, level: 0.04, filter: "highpass", frequency: 1800 } },
  allTasksComplete: { cooldown: 1800, notes: [{ freq: 523.25, duration: 0.25, level: 0.16 }, { freq: 659.25, delay: 0.12, duration: 0.28, level: 0.15 }, { freq: 783.99, delay: 0.24, duration: 0.32, level: 0.14 }, { freq: 987.77, delay: 0.36, duration: 0.38, level: 0.13 }, { freq: 1174.66, delay: 0.5, duration: 0.52, level: 0.11 }], noise: { duration: 0.55, delay: 0.22, level: 0.045, filter: "highpass", frequency: 2200 } },
  reminder: { cooldown: 500, notes: [{ freq: 440, duration: 0.14, level: 0.09 }, { freq: 392, delay: 0.08, duration: 0.17, level: 0.07 }] },
  conductorAppear: { cooldown: 900, notes: [{ freq: 349.23, duration: 0.28, level: 0.11 }, { freq: 523.25, delay: 0.1, duration: 0.36, level: 0.1 }, { freq: 698.46, delay: 0.2, duration: 0.42, level: 0.08 }], noise: { duration: 0.42, level: 0.025, frequency: 500, endFrequency: 1800 } },
  conductorSpeak: { cooldown: 450, notes: [{ freq: 880, duration: 0.12, level: 0.08 }, { freq: 1174.66, delay: 0.07, duration: 0.18, level: 0.07 }] },
  ticketReveal: { cooldown: 900, notes: [{ freq: 659.25, duration: 0.16, level: 0.12 }, { freq: 987.77, delay: 0.08, duration: 0.24, level: 0.1 }, { freq: 1318.51, delay: 0.18, duration: 0.34, level: 0.08 }], noise: { duration: 0.3, level: 0.03, filter: "highpass", frequency: 2400 } },
  spiritAppear: { cooldown: 650, notes: [{ freq: 880, duration: 0.18, level: 0.11 }, { freq: 1174.66, delay: 0.08, duration: 0.24, level: 0.09 }], noise: { duration: 0.2, level: 0.03, filter: "highpass", frequency: 2700 } },
  hint: { cooldown: 350, notes: [{ freq: 783.99, duration: 0.18, level: 0.1 }, { freq: 1046.5, delay: 0.09, duration: 0.28, level: 0.08 }] },
  npcForest: { cooldown: 700, notes: [{ freq: 659.25, duration: 0.2, level: 0.11 }, { freq: 783.99, delay: 0.1, duration: 0.26, level: 0.09 }], noise: { duration: 0.25, level: 0.025, filter: "highpass", frequency: 2200 } },
  npcHistory: { cooldown: 700, notes: [{ freq: 440, duration: 0.24, level: 0.11 }, { freq: 587.33, delay: 0.12, duration: 0.3, level: 0.09 }] },
  npcResearch: { cooldown: 700, notes: [{ freq: 698.46, duration: 0.15, level: 0.1, wave: "triangle" }, { freq: 987.77, delay: 0.08, duration: 0.24, level: 0.09, wave: "triangle" }], noise: { duration: 0.2, level: 0.035, frequency: 1200, endFrequency: 3400 } },
  firefly: { cooldown: 900, notes: [{ freq: 1318.51, duration: 0.22, level: 0.075 }, { freq: 1760, delay: 0.12, duration: 0.28, level: 0.055 }] },
  plantGrowth: { cooldown: 700, notes: [{ freq: 392, duration: 0.16, level: 0.08, to: 523.25 }, { freq: 587.33, delay: 0.12, duration: 0.22, level: 0.08 }], noise: { duration: 0.18, level: 0.04, frequency: 500, endFrequency: 1600 } },
  clockTick: { cooldown: 500, notes: [{ freq: 523.25, duration: 0.055, level: 0.055, wave: "triangle" }] },
  clockGear: { cooldown: 850, notes: [{ freq: 220, duration: 0.3, level: 0.09, to: 294 }, { freq: 440, delay: 0.18, duration: 0.22, level: 0.07 }], noise: { duration: 0.35, level: 0.045, frequency: 350, endFrequency: 1000 } },
  stoneDoor: { cooldown: 900, notes: [{ freq: 146.83, duration: 0.42, level: 0.1, wave: "triangle", to: 196 }, { freq: 293.66, delay: 0.25, duration: 0.3, level: 0.07 }], noise: { duration: 0.55, level: 0.06, frequency: 800, endFrequency: 220 } },
  starAppear: { cooldown: 500, notes: [{ freq: 987.77, duration: 0.2, level: 0.1 }, { freq: 1318.51, delay: 0.09, duration: 0.3, level: 0.08 }], noise: { duration: 0.22, level: 0.03, filter: "highpass", frequency: 3000 } },
  starCollect: { cooldown: 280, notes: [{ freq: 783.99, duration: 0.16, level: 0.16 }, { freq: 1174.66, delay: 0.08, duration: 0.24, level: 0.14 }, { freq: 1567.98, delay: 0.17, duration: 0.3, level: 0.11 }], noise: { duration: 0.28, delay: 0.08, level: 0.04, filter: "highpass", frequency: 2600 } },
  starLink: { cooldown: 120, notes: [{ freq: 659.25, duration: 0.2, level: 0.12 }, { freq: 987.77, delay: 0.06, duration: 0.26, level: 0.08 }] },
  starWrong: { cooldown: 400, notes: [{ freq: 392, duration: 0.18, level: 0.085, wave: "triangle", to: 329.63 }] },
  starComplete: { cooldown: 1300, notes: [{ freq: 523.25, duration: 0.23, level: 0.14 }, { freq: 659.25, delay: 0.1, duration: 0.26, level: 0.13 }, { freq: 783.99, delay: 0.2, duration: 0.3, level: 0.12 }, { freq: 1046.5, delay: 0.3, duration: 0.45, level: 0.11 }], noise: { duration: 0.42, delay: 0.16, level: 0.04, filter: "highpass", frequency: 2500 } },
  badgeUnlock: { cooldown: 1600, notes: [{ freq: 587.33, duration: 0.22, level: 0.14 }, { freq: 783.99, delay: 0.1, duration: 0.3, level: 0.13 }, { freq: 1174.66, delay: 0.22, duration: 0.42, level: 0.11 }, { freq: 1567.98, delay: 0.36, duration: 0.52, level: 0.09 }], noise: { duration: 0.5, delay: 0.18, level: 0.04, filter: "highpass", frequency: 3200 } },
  futureInterface: { cooldown: 500, notes: [{ freq: 523.25, duration: 0.09, level: 0.08, wave: "triangle" }, { freq: 1046.5, delay: 0.06, duration: 0.16, level: 0.07, wave: "triangle" }], noise: { duration: 0.14, level: 0.03, frequency: 1000, endFrequency: 2800 } },
  futureButton: { cooldown: 120, notes: [{ freq: 880, duration: 0.065, level: 0.11, wave: "triangle" }, { freq: 1318.51, delay: 0.035, duration: 0.1, level: 0.06, wave: "sine" }] },
  futureScan: { cooldown: 800, notes: [{ freq: 440, duration: 0.42, level: 0.07, to: 1174.66, wave: "triangle" }], noise: { duration: 0.42, level: 0.04, frequency: 650, endFrequency: 3200 } },
  techSuccess: { cooldown: 900, notes: [{ freq: 523.25, duration: 0.13, level: 0.12, wave: "triangle" }, { freq: 783.99, delay: 0.09, duration: 0.18, level: 0.11 }, { freq: 1174.66, delay: 0.19, duration: 0.3, level: 0.09 }], noise: { duration: 0.25, delay: 0.12, level: 0.03, frequency: 1300, endFrequency: 3500 } },
  deviceUnlock: { cooldown: 900, notes: [{ freq: 261.63, duration: 0.16, level: 0.1, wave: "triangle" }, { freq: 523.25, delay: 0.09, duration: 0.2, level: 0.1, wave: "triangle" }, { freq: 1046.5, delay: 0.18, duration: 0.28, level: 0.08 }], noise: { duration: 0.28, level: 0.04, frequency: 500, endFrequency: 2800 } },
  trainStart: { cooldown: 1100, notes: [{ freq: 130.81, duration: 0.55, level: 0.11, to: 196, wave: "triangle" }, { freq: 261.63, delay: 0.22, duration: 0.45, level: 0.09, to: 392 }, { freq: 523.25, delay: 0.58, duration: 0.38, level: 0.08 }], noise: { duration: 0.72, level: 0.04, frequency: 300, endFrequency: 1600 } },
  trainTravel: { cooldown: 800, notes: [{ freq: 196, duration: 0.42, level: 0.07, to: 220, wave: "triangle" }, { freq: 293.66, delay: 0.16, duration: 0.34, level: 0.055, to: 329.63, wave: "triangle" }], noise: { duration: 0.5, level: 0.035, frequency: 450, endFrequency: 950 } },
  trainAccelerate: { cooldown: 900, notes: [{ freq: 130.81, duration: 0.55, level: 0.085, to: 261.63, wave: "triangle" }], noise: { duration: 0.6, level: 0.045, frequency: 450, endFrequency: 1800 } },
  trainBrake: { cooldown: 900, notes: [{ freq: 349.23, duration: 0.32, level: 0.075, to: 293.66, wave: "triangle" }], noise: { duration: 0.38, level: 0.045, frequency: 1800, endFrequency: 550 } },
  trainArrival: { cooldown: 1000, notes: [{ freq: 440, duration: 0.68, level: 0.13, to: 392 }, { freq: 587.33, duration: 0.68, level: 0.09, to: 523.25 }] },
  doorClose: { cooldown: 650, notes: [{ freq: 293.66, duration: 0.18, level: 0.08, to: 220, wave: "triangle" }], noise: { duration: 0.22, level: 0.04, frequency: 1600, endFrequency: 700 } },
  magicTransition: { cooldown: 700, notes: [{ freq: 392, duration: 0.25, level: 0.1 }, { freq: 587.33, delay: 0.1, duration: 0.32, level: 0.09 }, { freq: 880, delay: 0.2, duration: 0.42, level: 0.08 }], noise: { duration: 0.48, level: 0.045, frequency: 550, endFrequency: 4200 } },
  hiddenMystery: { cooldown: 1100, notes: [{ freq: 164.81, duration: 0.45, level: 0.095, to: 110, wave: "triangle" }], noise: { duration: 0.35, level: 0.035, frequency: 700, endFrequency: 250 } },
  hiddenGlitch: { cooldown: 800, notes: [{ freq: 480, duration: 0.12, level: 0.065, to: 180, wave: "square" }], noise: { duration: 0.2, level: 0.055, frequency: 2400, endFrequency: 500 } },
  hiddenReveal: { cooldown: 1100, notes: [{ freq: 392, duration: 0.22, level: 0.12 }, { freq: 587.33, delay: 0.12, duration: 0.32, level: 0.11 }, { freq: 783.99, delay: 0.25, duration: 0.5, level: 0.1 }], noise: { duration: 0.55, level: 0.05, frequency: 500, endFrequency: 3000 } },
  hiddenWide: { cooldown: 1200, notes: [{ freq: 196, duration: 0.5, level: 0.1, to: 392 }, { freq: 392, delay: 0.2, duration: 0.6, level: 0.09, to: 783.99 }], noise: { duration: 0.72, level: 0.045, frequency: 350, endFrequency: 2500 } },
  hiddenThunder: { cooldown: 5000, volume: 0.8, notes: [{ freq: 82.41, duration: 0.82, level: 0.18, to: 41.2, wave: "triangle" }, { freq: 55, delay: 0.08, duration: 1.05, level: 0.12, to: 36.7, wave: "triangle" }], noise: { duration: 1.1, level: 0.12, frequency: 650, endFrequency: 65, filter: "lowpass" } },
  hiddenConfirm: { cooldown: 500, notes: [{ freq: 587.33, duration: 0.18, level: 0.11 }, { freq: 880, delay: 0.1, duration: 0.28, level: 0.09 }] },
  ambientTrain: { cooldown: 9000, notes: [{ freq: 146.83, duration: 0.7, level: 0.045, wave: "triangle", to: 164.81 }], noise: { duration: 0.8, level: 0.018, frequency: 250, endFrequency: 700 } },
  ambientPlaza: { cooldown: 10000, notes: [{ freq: 261.63, duration: 0.9, level: 0.04 }, { freq: 392, delay: 0.34, duration: 0.8, level: 0.028 }], noise: { duration: 0.85, level: 0.012, filter: "lowpass", frequency: 500, endFrequency: 1300 } },
  ambientForest: { cooldown: 8500, notes: [{ freq: 1318.51, duration: 0.22, level: 0.045 }, { freq: 1760, delay: 0.13, duration: 0.28, level: 0.035 }] },
  ambientHistory: { cooldown: 7000, notes: [{ freq: 523.25, duration: 0.06, level: 0.035, wave: "triangle" }, { freq: 440, delay: 0.45, duration: 0.06, level: 0.03, wave: "triangle" }] },
  ambientPlanet: { cooldown: 9000, notes: [{ freq: 392, duration: 0.62, level: 0.04, to: 523.25 }], noise: { duration: 0.7, level: 0.018, frequency: 400, endFrequency: 1500 } },
  ambientFuture: { cooldown: 8500, notes: [{ freq: 440, duration: 0.35, level: 0.04, to: 880, wave: "triangle" }], noise: { duration: 0.4, level: 0.025, frequency: 900, endFrequency: 2400 } },
  ambientDawn: { cooldown: 11000, notes: [{ freq: 392, duration: 0.8, level: 0.025 }, { freq: 523.25, delay: 0.38, duration: 0.9, level: 0.02 }], noise: { duration: 0.85, level: 0.009, filter: "lowpass", frequency: 700, endFrequency: 1300 } }
};

const story = [
  "在一個寧靜的夜晚，你收到了一張沒有目的地的神祕車票。",
  "車票上只寫著一句話：「下一站，是未知。」",
  "當你踏上月台，一輛閃爍著星光的列車緩緩駛來。車門打開，裡面只有一位神祕的列車長。",
  "「歡迎搭乘夢境列車。這趟旅程沒有固定的終點，每一站都藏著不同的知識與挑戰。你可能會走進奇妙的自然世界、穿越古老的歷史，也可能抵達充滿科技的未來城市。」",
  "列車長遞給你一張任務地圖。",
  "「準備好了嗎？真正的冒險不只是抵達目的地，而是在旅途中發現新的世界。」",
  "汽笛響起，列車正式啟程……"
].join("\n\n");

const prologueWorlds = [
  { name: "奇幻森林", description: "綠色森林、魔法植物與螢火蟲", color: [113, 207, 165] },
  { name: "時光古城", description: "古老建築、巨大時鐘與歷史遺跡", color: [235, 190, 129] },
  { name: "知識星球", description: "漂浮星球、星河與知識符號", color: [147, 177, 255] },
  { name: "未來之城", description: "霓虹城市、高科技建築與未來交通", color: [201, 145, 255] }
];

const prologueRules = [
  {
    title: "規則一：探索每一個世界",
    description: "每一站都是一個獨立的世界，請依照順序解鎖其中的任務。"
  },
  {
    title: "規則二：與角色互動",
    description: "遇見世界中的角色時，試著與他們對話，接受不同的挑戰。"
  },
  {
    title: "規則三：運用知識解開問題",
    description: "每個角色都有不同的問題，仔細思考，運用你的觀察與知識找出答案。"
  },
  {
    title: "規則四：完成旅程，發現未知",
    description: "完成所有世界的挑戰，才能揭開這趟旅程真正的秘密。"
  }
];

function loadBackgroundMusicAsset(trackKey) {
  const path = bgmSoundPaths[trackKey];
  if (!path || bgmSoundFiles[trackKey] || bgmSoundLoading[trackKey]) return;
  bgmSoundLoading[trackKey] = true;
  const soundFile = loadSound(path, function () {
    bgmSoundLoading[trackKey] = false;
    const loadedFile = bgmSoundFiles[trackKey];
    if (!loadedFile || bgmCurrentTrack !== trackKey ||
        !bgmEnabled || !bgmUnlocked) return;
    if (!loadedFile.isPlaying()) {
      loadedFile.setVolume(0);
      loadedFile.loop();
    }
    setBackgroundMusicFileOutput(trackKey, bgmCrossfadeDuration);
    if (bgmMasterGain) {
      rampBackgroundMusicGain(bgmMasterGain.gain, 0, bgmCrossfadeDuration);
    }
    bgmNextStepAt = Infinity;
  }, function (error) {
    bgmSoundLoading[trackKey] = false;
    bgmSoundFiles[trackKey] = null;
    console.error("背景音樂載入失敗：" + path, error);
  });
  bgmSoundFiles[trackKey] = soundFile;
}

function ensureSFXAudio() {
  if (!bgmAudioContext) bgmAudioContext = getAudioContext();
  if (sfxMasterGain) return;
  sfxMasterGain = bgmAudioContext.createGain();
  sfxMasterGain.gain.setValueAtTime(
    sfxEnabled ? sfxVolume : 0, bgmAudioContext.currentTime
  );
  sfxMasterGain.connect(bgmAudioContext.destination);
}

function setSFXVolume(value) {
  sfxVolume = constrain(value, 0, 1);
  if (!sfxMasterGain || !bgmAudioContext) return;
  rampBackgroundMusicGain(sfxMasterGain.gain,
    sfxEnabled ? sfxVolume : 0, 0.08);
}

function toggleSoundEffects() {
  sfxEnabled = !sfxEnabled;
  if (!sfxEnabled) {
    stopSFX();
    setSFXVolume(sfxVolume);
    return;
  }
  setSFXVolume(sfxVolume);
  playSFX("confirm");
}

function playSFX(name, options) {
  const profile = sfxProfiles[name];
  if (!profile) {
    console.warn("找不到特效音設定：" + name);
    return false;
  }
  if (!sfxEnabled) return false;
  const now = millis();
  if (sfxLastPlayedAt[name] !== undefined &&
      now - sfxLastPlayedAt[name] < profile.cooldown) return false;
  sfxLastPlayedAt[name] = now;
  const soundOptions = options || {};

  if (!bgmAudioContext) bgmAudioContext = getAudioContext();
  if (bgmAudioContext.state !== "running") {
    if (sfxPendingEvents.length < 6) {
      sfxPendingEvents.push({ name, options: soundOptions });
    }
    if (!sfxUnlocking) {
      sfxUnlocking = true;
      userStartAudio().then(function () {
        sfxUnlocking = false;
        if (!sfxEnabled) {
          sfxPendingEvents = [];
          return;
        }
        ensureSFXAudio();
        const pending = sfxPendingEvents;
        sfxPendingEvents = [];
        for (const queued of pending) playSFXNow(queued.name, queued.options);
      }).catch(function (error) {
        sfxUnlocking = false;
        sfxPendingEvents = [];
        console.warn("特效音無法啟動：", error);
      });
    }
    return false;
  }

  ensureSFXAudio();
  return playSFXNow(name, soundOptions);
}

function playSFXNow(name, options) {
  const profile = sfxProfiles[name];
  if (!sfxEnabled || !profile || bgmAudioContext.state !== "running") return false;
  ensureSFXAudio();
  const volumeScale = (profile.volume === undefined ? 1 : profile.volume) *
    (typeof options.volume === "number" ? options.volume : 1);
  const pitchOffset = options.pitchOffset || 0;
  const pitchScale = Math.pow(2, pitchOffset / 12);
  const now = bgmAudioContext.currentTime + max(0, options.delay || 0);
  for (const note of profile.notes || []) {
    scheduleSFXTone(note, now, volumeScale, pitchScale);
  }
  if (profile.noise) scheduleSFXNoise(profile.noise, now, volumeScale);
  return true;
}

function scheduleSFXTone(note, now, volumeScale, pitchScale) {
  if (sfxActiveVoices.size >= 24) return;
  const duration = note.duration;
  const startAt = now + (note.delay || 0);
  const oscillator = bgmAudioContext.createOscillator();
  const filter = bgmAudioContext.createBiquadFilter();
  const envelope = bgmAudioContext.createGain();
  const voice = { source: oscillator, envelope, nodes: [oscillator, filter, envelope] };
  const startFrequency = note.freq * pitchScale;
  oscillator.type = note.wave || "sine";
  oscillator.frequency.setValueAtTime(startFrequency, startAt);
  if (note.to) {
    oscillator.frequency.exponentialRampToValueAtTime(
      note.to * pitchScale, startAt + duration * 0.78
    );
  }
  filter.type = note.filter || "lowpass";
  filter.frequency.setValueAtTime(note.cutoff || 6500, startAt);
  filter.Q.setValueAtTime(0.65, startAt);
  const attack = note.attack === undefined ?
    min(0.025, duration * 0.3) : note.attack;
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(
    max(0.0002, note.level * volumeScale), startAt + attack
  );
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(sfxMasterGain);
  sfxActiveVoices.add(voice);
  oscillator.onended = function () {
    sfxActiveVoices.delete(voice);
    for (const node of voice.nodes) node.disconnect();
  };
  oscillator.start(startAt);
  oscillator.stop(startAt + duration + 0.015);
}

function scheduleSFXNoise(noise, now, volumeScale) {
  if (sfxActiveVoices.size >= 24) return;
  const duration = noise.duration;
  const startAt = now + (noise.delay || 0);
  const sampleCount = max(1, floor(bgmAudioContext.sampleRate * duration));
  const buffer = bgmAudioContext.createBuffer(
    1, sampleCount, bgmAudioContext.sampleRate
  );
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) {
    samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length);
  }
  const source = bgmAudioContext.createBufferSource();
  const filter = bgmAudioContext.createBiquadFilter();
  const envelope = bgmAudioContext.createGain();
  const voice = { source, envelope, nodes: [source, filter, envelope] };
  source.buffer = buffer;
  filter.type = noise.filter || "lowpass";
  filter.frequency.setValueAtTime(noise.frequency || 1800, startAt);
  if (noise.endFrequency) {
    filter.frequency.exponentialRampToValueAtTime(
      noise.endFrequency, startAt + duration
    );
  }
  filter.Q.setValueAtTime(0.7, startAt);
  envelope.gain.setValueAtTime(0.0001, startAt);
  envelope.gain.exponentialRampToValueAtTime(
    max(0.0002, noise.level * volumeScale), startAt + min(0.025, duration * 0.25)
  );
  envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  source.connect(filter);
  filter.connect(envelope);
  envelope.connect(sfxMasterGain);
  sfxActiveVoices.add(voice);
  source.onended = function () {
    sfxActiveVoices.delete(voice);
    for (const node of voice.nodes) node.disconnect();
  };
  source.start(startAt);
  source.stop(startAt + duration + 0.015);
}

function stopSFX() {
  sfxPendingEvents = [];
  if (!bgmAudioContext) return;
  const now = bgmAudioContext.currentTime;
  for (const voice of sfxActiveVoices) {
    const gain = voice.envelope.gain;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(max(gain.value, 0.0001), now);
    gain.linearRampToValueAtTime(0.0001, now + 0.04);
    voice.source.stop(now + 0.05);
  }
}

function ambientSFXForScene() {
  if (scene === "story" || scene === "onboard" || scene === "map") return "ambientTrain";
  if (scene === "explore") {
    return exploreConstellationPhase === "idle" ? "ambientPlaza" : "";
  }
  if (scene === "forest") return "ambientForest";
  if (scene === "history") return "ambientHistory";
  if (scene === "planet" || scene === "planetPuzzle" ||
      scene === "fifthStation" || scene === "hiddenFinale") return "ambientPlanet";
  if (scene === "waking") return "ambientDawn";
  if (scene === "future") return "ambientFuture";
  return "";
}

function updateAmbientSFX() {
  const event = ambientSFXForScene();
  const ambientScene = event ? scene + ":" + event : "";
  if (ambientScene !== sfxAmbientScene) {
    sfxAmbientScene = ambientScene;
    sfxAmbientNextAt = millis() + random(2500, 5000);
  }
  if (!event || !sfxEnabled || millis() < sfxAmbientNextAt) return;
  let ambientEvent = event;
  if (random() < 0.42) {
    if (scene === "explore") ambientEvent = "starAppear";
    else if (scene === "forest") ambientEvent = random() < 0.55 ? "firefly" : "plantGrowth";
    else if (scene === "history") ambientEvent = "clockTick";
    else if (scene === "planet" || scene === "planetPuzzle" ||
        scene === "fifthStation" || scene === "hiddenFinale") ambientEvent = "starAppear";
    else if (scene === "future") ambientEvent = "futureInterface";
  }
  playSFX(ambientEvent, { volume: 0.55 });
  sfxAmbientNextAt = millis() + random(9000, 15000);
}

function setup() {
  const renderer = createCanvas(windowWidth, windowHeight);
  hiddenEndingCanvas = renderer.elt;
  dreamSpiritImage = loadImage("星夜魔法夢靈.png",
    function () {
      dreamSpiritImageLoaded = true;
    },
    function (error) {
      console.error("無法載入星夜魔法夢靈.png", error);
    });
  renderer.elt.style.touchAction = "none";
  renderer.elt.addEventListener("pointerdown", handleExploreTouchStart, { passive: false });
  renderer.elt.addEventListener("pointermove", handleExploreTouchMove, { passive: false });
  renderer.elt.addEventListener("pointerup", handleExploreTouchEnd, { passive: false });
  renderer.elt.addEventListener("pointercancel", handleExploreTouchEnd, { passive: false });
  textFont("Noto Sans TC, sans-serif");
  textAlign(CENTER, CENTER);
  makeSky();
  loadJourneyProgress();
  loadExplorerProgress();
  loadStarPuzzleProgress();
}

function makeSky() {
  randomSeed(24);
  stars = [];
  clouds = [];
  cabinStars = [];
  const count = Math.floor((width * height) / 6500);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3.2),
      phase: random(TWO_PI),
      speed: random(0.7, 1.8)
    });
  }
  for (let i = 0; i < 5; i++) {
    clouds.push({
      x: random(width),
      y: height * random(0.17, 0.83),
      size: random(0.7, 1.5),
      speed: random(0.12, 0.35),
      alpha: random(12, 30)
    });
  }
  for (let i = 0; i < 150; i++) {
    cabinStars.push({
      x: random(),
      y: random(),
      size: random(0.7, 2.8),
      depth: random(0.15, 1),
      phase: random(TWO_PI),
      speed: random(0.5, 1.8)
    });
  }
}

function draw() {
  updateExploreTransition();
  updateExploreProximitySFX();
  drawSky();
  mapTargets = [];
  trainOffset = sin(millis() * 0.0007) * min(width, height) * 0.008;
  if (scene === "home") drawHome();
  if (scene === "story") drawStory();
  if (scene === "onboard") drawOnboard();
  if (scene === "map") drawDreamMap();
  if (scene === "explore") {
    drawExploreWorld();
    if (exploreDialog) drawExploreDialog();
  }
  if (scene === "station") drawStation();
  if (scene === "forest") drawForest();
  if (scene === "history") drawHistory();
  if (scene === "planet") drawPlanet();
  if (scene === "planetPuzzle") drawStarPuzzleScene();
  if (scene === "future") drawFuture();
  if (scene === "finale") drawFinale();
  if (scene === "fifthStation") drawFifthStation();
  if (scene === "hiddenFinale") drawHiddenFinale();
  if (scene === "waking") drawWakingEnding();
  if (exploreTransition) drawExploreTransition();
  updateBackgroundMusic();
  updateAmbientSFX();
  drawMusicControls();
}

function updateExploreProximitySFX() {
  if (scene !== "explore") {
    sfxNearbyExploreTarget = "";
    return;
  }
  if (exploreDialog || exploreCodexOpen || exploreConstellationPhase !== "idle") return;
  const nearby = getNearbyExploreTarget();
  const targetKey = nearby ? nearby.type + ":" + nearby.index : "";
  if (targetKey !== sfxNearbyExploreTarget && nearby) {
    if (nearby.type === "npc") {
      playSFX(["npcForest", "npcHistory", "npcResearch"][nearby.index] || "spiritAppear");
    } else if (nearby.type === "star") {
      playSFX("starAppear");
      exploreStarToastText = "發現隱藏的夢境星星！按 E 收集";
      exploreNotificationUntil = millis() + 1800;
    } else if (nearby.type === "portal") {
      playSFX("hiddenMystery", { volume: 0.45 });
      if (!explorePortalHintSeen) {
        exploreStarToastText = "封存路口尚未回應星座的召喚。";
        exploreNotificationUntil = millis() + 3400;
        explorePortalHintSeen = true;
        saveExplorerProgress();
      }
    }
  }
  sfxNearbyExploreTarget = targetKey;
}

function getBackgroundMusicTrack() {
  if (scene === "story") {
    return prologueAct === "launch" ? "adventure" : "platform";
  }
  if (scene === "map" && (hiddenMapState === "glitch" || hiddenMapState === "unlocked")) {
    return "mystery";
  }
  if (scene === "hiddenFinale") {
    return millis() - hiddenFinaleStartedAt >= 5900 ? "finale" : "adventure";
  }
  if (scene === "waking") return "finale";
  if (scene === "fifthStation" || scene === "finale" || scene === "onboard") return "adventure";
  if (scene === "map") return "adventure";
  if (scene === "explore") {
    return exploreConstellationPhase === "idle" ? "map" : "mystery";
  }
  if (scene === "forest") return "forest";
  if (scene === "history") return "history";
  if (scene === "planet" || scene === "planetPuzzle") return "planet";
  if (scene === "future") return "future";
  if (scene === "station") {
    if (selectedStation === 0) return "forest";
    if (selectedStation === 1) return "history";
    if (selectedStation === 2) return "planet";
    if (selectedStation === 3) return "future";
  }
  return "home";
}

function updateBackgroundMusic() {
  const requestedTrack = getBackgroundMusicTrack();
  if (requestedTrack !== bgmRequestedTrack) {
    bgmRequestedTrack = requestedTrack;
    if (bgmUnlocked && bgmEnabled) requestBackgroundMusicTrack(requestedTrack);
  }

  if (!bgmUnlocked || !bgmEnabled || !bgmVoices) return;
  if (bgmPendingTrack && millis() >= bgmTransitionAt) {
    startBackgroundMusicTrack(bgmPendingTrack);
  }
  if (!bgmPendingTrack && bgmCurrentTrack &&
      !getLoadedBackgroundMusicFile(bgmCurrentTrack) &&
      millis() >= bgmNextStepAt) {
    playBackgroundMusicStep();
    bgmNextStepAt = millis() + backgroundMusicTracks[bgmCurrentTrack].tempo;
  }
}

function getLoadedBackgroundMusicFile(trackKey) {
  const soundFile = bgmSoundFiles[trackKey];
  return soundFile && soundFile.isLoaded() ? soundFile : null;
}

function fadeOutBackgroundMusicFile(trackKey, rampTime) {
  const soundFile = getLoadedBackgroundMusicFile(trackKey);
  if (!soundFile || !soundFile.isPlaying()) return;
  soundFile.setVolume(0, rampTime);
  if (bgmSoundStopTimers[trackKey]) clearTimeout(bgmSoundStopTimers[trackKey]);
  bgmSoundStopTimers[trackKey] = setTimeout(function () {
    delete bgmSoundStopTimers[trackKey];
    if ((!bgmEnabled || bgmCurrentTrack !== trackKey) && soundFile.isPlaying()) {
      soundFile.stop();
    }
  }, rampTime * 1000 + 80);
}

function setBackgroundMusicFileOutput(trackKey, rampTime) {
  const soundFile = getLoadedBackgroundMusicFile(trackKey);
  if (!soundFile) return;
  if (bgmSoundStopTimers[trackKey]) {
    clearTimeout(bgmSoundStopTimers[trackKey]);
    delete bgmSoundStopTimers[trackKey];
  }
  const targetVolume = bgmEnabled && bgmUnlocked ?
    bgmVolume * backgroundMusicFileGains[trackKey] : 0;
  soundFile.setVolume(targetVolume, rampTime);
}

function unlockBackgroundMusicFromGesture(initialTrack) {
  if (bgmUnlocked || bgmUnlocking) return;
  const firstTrack = initialTrack || getBackgroundMusicTrack();
  bgmUnlocking = true;
  userStartAudio().then(() => {
    bgmUnlocking = false;
    bgmUnlocked = true;
    if (!bgmEnabled) return;
    createBackgroundMusicVoices();
    bgmCurrentTrack = null;
    bgmRequestedTrack = firstTrack;
    requestBackgroundMusicTrack(bgmRequestedTrack);
  }).catch((error) => {
    bgmUnlocking = false;
    console.warn("背景音樂無法啟動：", error);
  });
}

function resumeBackgroundMusicFromGesture() {
  if (!bgmUnlocked || bgmUnlocking) return;
  bgmUnlocking = true;
  userStartAudio().then(() => {
    bgmUnlocking = false;
    if (!bgmEnabled) return;
    createBackgroundMusicVoices();
    bgmCurrentTrack = null;
    bgmPendingTrack = null;
    bgmTransitionAt = 0;
    bgmRequestedTrack = getBackgroundMusicTrack();
    requestBackgroundMusicTrack(bgmRequestedTrack);
  }).catch((error) => {
    bgmUnlocking = false;
    console.warn("背景音樂無法恢復：", error);
  });
}

function createBackgroundMusicVoices() {
  if (bgmVoices) return;
  bgmAudioContext = getAudioContext();
  bgmMasterGain = bgmAudioContext.createGain();
  bgmMasterGain.gain.setValueAtTime(0, bgmAudioContext.currentTime);
  bgmMasterGain.connect(bgmAudioContext.destination);
  bgmVoices = {
    lead: createBackgroundMusicVoice("sine", 72),
    padRoot: createBackgroundMusicVoice("sine", 48),
    padThird: createBackgroundMusicVoice("sine", 52),
    padFifth: createBackgroundMusicVoice("sine", 55),
    bass: createBackgroundMusicVoice("sine", 36)
  };
}

function createBackgroundMusicVoice(waveform, midiNote) {
  const oscillator = bgmAudioContext.createOscillator();
  const gain = bgmAudioContext.createGain();
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(
    midiNoteToFrequency(midiNote), bgmAudioContext.currentTime
  );
  gain.gain.setValueAtTime(0, bgmAudioContext.currentTime);
  oscillator.connect(gain);
  gain.connect(bgmMasterGain);
  oscillator.start();
  return { oscillator, gain };
}

function midiNoteToFrequency(note) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

function requestBackgroundMusicTrack(trackKey) {
  if (!bgmEnabled || !bgmUnlocked || !bgmVoices) return;
  if (trackKey === bgmCurrentTrack && !bgmPendingTrack) return;
  if (trackKey === bgmPendingTrack) return;

  if (trackKey === bgmCurrentTrack && bgmPendingTrack) {
    bgmPendingTrack = null;
    bgmTransitionAt = 0;
    setBackgroundMusicOutput(0.45);
    setBackgroundMusicFileOutput(bgmCurrentTrack, 0.45);
    bgmNextStepAt = millis();
    return;
  }
  if (!bgmCurrentTrack) {
    startBackgroundMusicTrack(trackKey);
    return;
  }

  bgmPendingTrack = trackKey;
  bgmTransitionAt = millis() + bgmTrackOverlapDelay * 1000;
  if (bgmMasterGain) {
    rampBackgroundMusicGain(bgmMasterGain.gain, 0, bgmCrossfadeDuration);
  }
  fadeOutBackgroundMusicFile(bgmCurrentTrack, bgmCrossfadeDuration);
}

function startBackgroundMusicTrack(trackKey) {
  bgmCurrentTrack = trackKey;
  bgmPendingTrack = null;
  bgmTransitionAt = 0;
  bgmStep = 0;
  loadBackgroundMusicAsset(trackKey);
  const soundFile = getLoadedBackgroundMusicFile(trackKey);
  if (soundFile) {
    if (!soundFile.isPlaying()) {
      soundFile.setVolume(0);
      soundFile.loop();
    }
    setBackgroundMusicFileOutput(trackKey, bgmCrossfadeDuration);
    if (bgmMasterGain) {
      rampBackgroundMusicGain(bgmMasterGain.gain, 0, bgmCrossfadeDuration);
    }
    bgmNextStepAt = Infinity;
    return;
  }
  playBackgroundMusicStep();
  bgmNextStepAt = millis() + backgroundMusicTracks[trackKey].tempo;
  setBackgroundMusicOutput(bgmCrossfadeDuration);
}

function playBackgroundMusicStep() {
  const track = backgroundMusicTracks[bgmCurrentTrack];
  if (!track || !bgmVoices) return;
  const step = bgmStep++;
  if (step % 4 === 0) {
    const chordIndex = Math.floor(step / 4) % track.progression.length;
    const chordRoot = track.root + track.progression[chordIndex];
    const third = track.mode === "minor" ? 3 : 4;
    triggerBackgroundMusicNote(bgmVoices.padRoot,
      midiNoteToFrequency(chordRoot + 12), 0.016, 0.55, 2.8);
    triggerBackgroundMusicNote(bgmVoices.padThird,
      midiNoteToFrequency(chordRoot + 12 + third), 0.012, 0.7, 2.5);
    triggerBackgroundMusicNote(bgmVoices.padFifth,
      midiNoteToFrequency(chordRoot + 19), 0.009, 0.8, 2.2);
    triggerBackgroundMusicNote(bgmVoices.bass,
      midiNoteToFrequency(chordRoot), 0.014, 0.18, 1.8);
  }
  const degree = track.melody[step % track.melody.length];
  if (degree < 0) return;
  const note = track.root + track.scale[degree % track.scale.length] + 12 +
    Math.floor(degree / track.scale.length) * 12;
  triggerBackgroundMusicNote(bgmVoices.lead, midiNoteToFrequency(note),
    0.045, 0.12, 0.82);
}

function rampBackgroundMusicGain(param, target, rampTime) {
  if (!bgmAudioContext || !param) return;
  const now = bgmAudioContext.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.linearRampToValueAtTime(target, now + max(0.01, rampTime));
}

function setBackgroundMusicFrequency(voice, frequency, rampTime) {
  const param = voice.oscillator.frequency;
  const now = bgmAudioContext.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.linearRampToValueAtTime(frequency, now + max(0.01, rampTime));
}

function setBackgroundMusicLevel(voice, level, rampTime) {
  rampBackgroundMusicGain(voice.gain.gain, level, rampTime);
}

function triggerBackgroundMusicNote(voice, frequency, peak, attack, decay) {
  setBackgroundMusicFrequency(voice, frequency, 0.04);
  const gain = voice.gain.gain;
  const now = bgmAudioContext.currentTime;
  gain.cancelScheduledValues(now);
  gain.setValueAtTime(max(gain.value, 0.0001), now);
  gain.exponentialRampToValueAtTime(peak, now + attack);
  gain.exponentialRampToValueAtTime(0.0001, now + attack + decay);
}

function setBackgroundMusicOutput(rampTime) {
  if (getLoadedBackgroundMusicFile(bgmCurrentTrack)) {
    if (bgmMasterGain) rampBackgroundMusicGain(bgmMasterGain.gain, 0, rampTime);
    return;
  }
  if (!bgmMasterGain || !bgmEnabled || !bgmUnlocked || !bgmCurrentTrack) {
    if (bgmMasterGain) rampBackgroundMusicGain(bgmMasterGain.gain, 0, rampTime);
    return;
  }
  const track = backgroundMusicTracks[bgmCurrentTrack];
  rampBackgroundMusicGain(bgmMasterGain.gain, bgmVolume * track.gain, rampTime);
}

function toggleBackgroundMusic() {
  bgmEnabled = !bgmEnabled;
  if (!bgmEnabled) {
    bgmPendingTrack = null;
    bgmTransitionAt = 0;
    if (bgmVoices) {
      for (const voice of Object.values(bgmVoices)) {
        setBackgroundMusicLevel(voice, 0, 0.28);
      }
    }
    if (bgmMasterGain) rampBackgroundMusicGain(bgmMasterGain.gain, 0, 0.28);
    fadeOutBackgroundMusicFile(bgmCurrentTrack, 0.28);
    return;
  }
  if (bgmUnlocked) resumeBackgroundMusicFromGesture();
}

function musicControlLayout() {
  const expanded = mouseX >= width - 230 && mouseY <= 150;
  const panelW = min(width - 20, min(expanded ? 210 : 152, max(168, width * 0.22)));
  const panelH = expanded ? 106 : 44;
  const x = width - panelW - 10;
  const y = 10;
  return {
    x, y, w: panelW, h: panelH,
    toggle: { x: x + 7, y: y + 5, w: panelW - 14, h: 22 },
    sfxToggle: { x: x + 7, y: y + 53, w: panelW - 14, h: 20 },
    sliderStart: x + 49,
    sliderEnd: x + panelW - 37,
    sliderY: y + 41,
    sfxSliderY: y + 90
  };
}

function drawMusicControls() {
  const bounds = musicControlLayout();
  const expanded = bounds.h > 60;
  noStroke();
  fill(248, 241, 220, expanded ? 225 : 190);
  roundedRect(bounds.x, bounds.y, bounds.w, bounds.h, 15);
  stroke(174, 145, 96, expanded ? 155 : 105);
  strokeWeight(1);
  noFill();
  roundedRect(bounds.x, bounds.y, bounds.w, bounds.h, 15);

  if (!expanded) {
    noStroke();
    fill(101, 82, 58);
    textAlign(CENTER, CENTER);
    textFont("sans-serif");
    textSize(10);
    text((bgmEnabled ? "♪" : "♩") + "　音樂／音效", bounds.x + bounds.w / 2,
      bounds.y + bounds.h / 2);
    textFont("sans-serif");
    return;
  }

  noStroke();
  fill(bgmEnabled ? color(207, 183, 135, 44) : color(131, 135, 164, 40));
  roundedRect(bounds.toggle.x, bounds.toggle.y, bounds.toggle.w, bounds.toggle.h, 10);
  fill(bgmEnabled ? color(112, 82, 55) : color(135, 132, 128));
  textAlign(CENTER, CENTER);
  textSize(11);
  const status = bgmUnlocking ? "音樂啟動中" :
    bgmEnabled ? (bgmUnlocked ? "♫ 背景音樂　開啟" : "♫ 背景音樂　待啟動") :
      "♫ 背景音樂　關閉";
  text(status, bounds.x + bounds.w / 2, bounds.toggle.y + bounds.toggle.h / 2);

  fill(112, 91, 68);
  textAlign(LEFT, CENTER);
  textSize(9);
  text("音樂", bounds.x + 11, bounds.sliderY);
  stroke(93, 93, 133);
  strokeWeight(4);
  line(bounds.sliderStart, bounds.sliderY, bounds.sliderEnd, bounds.sliderY);
  stroke(238, 210, 154);
  line(bounds.sliderStart, bounds.sliderY,
    lerp(bounds.sliderStart, bounds.sliderEnd, bgmVolume), bounds.sliderY);
  noStroke();
  fill(255, 235, 192);
  circle(lerp(bounds.sliderStart, bounds.sliderEnd, bgmVolume), bounds.sliderY, 11);
  fill(112, 91, 68);
  textAlign(RIGHT, CENTER);
  textSize(9);
  text(floor(bgmVolume * 100) + "%", bounds.x + bounds.w - 7, bounds.sliderY);

  noStroke();
  fill(sfxEnabled ? color(123, 173, 165, 42) : color(131, 135, 164, 40));
  roundedRect(bounds.sfxToggle.x, bounds.sfxToggle.y,
    bounds.sfxToggle.w, bounds.sfxToggle.h, 9);
  fill(sfxEnabled ? color(100, 112, 92) : color(135, 132, 128));
  textAlign(CENTER, CENTER);
  textSize(10);
  text("✧ 特效音　" + (sfxEnabled ? "開啟" : "關閉"),
    bounds.x + bounds.w / 2, bounds.sfxToggle.y + bounds.sfxToggle.h / 2);

  fill(112, 91, 68);
  textAlign(LEFT, CENTER);
  textSize(9);
  text("音效", bounds.x + 11, bounds.sfxSliderY);
  stroke(93, 93, 133);
  strokeWeight(4);
  line(bounds.sliderStart, bounds.sfxSliderY, bounds.sliderEnd, bounds.sfxSliderY);
  stroke(161, 206, 196);
  line(bounds.sliderStart, bounds.sfxSliderY,
    lerp(bounds.sliderStart, bounds.sliderEnd, sfxVolume), bounds.sfxSliderY);
  noStroke();
  fill(205, 239, 223);
  circle(lerp(bounds.sliderStart, bounds.sliderEnd, sfxVolume),
    bounds.sfxSliderY, 11);
  fill(112, 91, 68);
  textAlign(RIGHT, CENTER);
  textSize(9);
  text(floor(sfxVolume * 100) + "%", bounds.x + bounds.w - 7, bounds.sfxSliderY);
  textAlign(CENTER, CENTER);
}

function handleMusicControlPress() {
  const bounds = musicControlLayout();
  if (mouseX < bounds.x || mouseX > bounds.x + bounds.w ||
      mouseY < bounds.y || mouseY > bounds.y + bounds.h) return false;

  if (mouseX >= bounds.toggle.x && mouseX <= bounds.toggle.x + bounds.toggle.w &&
      mouseY >= bounds.toggle.y && mouseY <= bounds.toggle.y + bounds.toggle.h) {
    playSFX("click");
    toggleBackgroundMusic();
  } else if (mouseX >= bounds.sfxToggle.x && mouseX <= bounds.sfxToggle.x + bounds.sfxToggle.w &&
      mouseY >= bounds.sfxToggle.y && mouseY <= bounds.sfxToggle.y + bounds.sfxToggle.h) {
    if (sfxEnabled) playSFX("click");
    toggleSoundEffects();
  } else if (abs(mouseY - bounds.sliderY) <= 11) {
    playSFX("click");
    bgmSliderDragging = true;
    updateBackgroundMusicVolumeFromPointer(bounds);
  } else if (abs(mouseY - bounds.sfxSliderY) <= 11) {
    playSFX("click");
    sfxSliderDragging = true;
    updateSFXVolumeFromPointer(bounds);
  }
  return true;
}

function updateBackgroundMusicVolumeFromPointer(bounds) {
  bgmVolume = constrain((mouseX - bounds.sliderStart) /
    (bounds.sliderEnd - bounds.sliderStart), 0, 1);
  if (bgmUnlocked && bgmEnabled && !bgmPendingTrack) {
    setBackgroundMusicOutput(0.12);
    setBackgroundMusicFileOutput(bgmCurrentTrack, 0.12);
  }
}

function updateSFXVolumeFromPointer(bounds) {
  setSFXVolume((mouseX - bounds.sliderStart) /
    (bounds.sliderEnd - bounds.sliderStart));
}

function mouseDragged() {
  if (bgmSliderDragging) updateBackgroundMusicVolumeFromPointer(musicControlLayout());
  if (sfxSliderDragging) updateSFXVolumeFromPointer(musicControlLayout());
  return false;
}

function mouseReleased() {
  bgmSliderDragging = false;
  sfxSliderDragging = false;
}

function drawSky() {
  background(8, 12, 38);
  noStroke();
  for (let i = 0; i < 10; i++) {
    fill(24 + i * 2, 20 + i, 62 + i * 5, 28);
    ellipse(width * 0.52, height * (0.18 + i * 0.105), width * (1.2 - i * 0.055), height * 0.55);
  }
  for (let i = 0; i < stars.length; i++) {
    const star = stars[i];
    const twinkle = 0.48 + 0.52 * sin(millis() * 0.001 * star.speed + star.phase);
    fill(220, 229, 255, 95 + twinkle * 150);
    circle(star.x, star.y, star.size * (0.65 + twinkle * 0.6));
    if (star.size > 2.5) {
      stroke(215, 224, 255, twinkle * 90);
      line(star.x - 4, star.y, star.x + 4, star.y);
      line(star.x, star.y - 4, star.x, star.y + 4);
      noStroke();
    }
  }
  drawMoon();
  drawMeteor();
  for (const cloud of clouds) {
    cloud.x += cloud.speed;
    if (cloud.x > width + 140) cloud.x = -140;
    drawCloud(cloud.x, cloud.y, cloud.size, cloud.alpha);
  }
  drawHorizon();
}

function drawMoon() {
  const x = width * 0.82;
  const y = height * 0.19;
  const r = min(width, height) * 0.075;
  noStroke();
  for (let i = 5; i > 0; i--) {
    fill(239, 226, 190, 8);
    circle(x, y, r * (1.4 + i * 0.35));
  }
  fill(247, 239, 214, 230);
  circle(x, y, r);
  fill(223, 218, 210, 115);
  circle(x - r * 0.18, y - r * 0.19, r * 0.16);
  circle(x + r * 0.22, y + r * 0.12, r * 0.11);
}

function drawMeteor() {
  const cycle = (millis() * 0.000035) % 1;
  if (cycle < 0.48) return;
  const progress = (cycle - 0.48) / 0.52;
  const x = width * (0.12 + progress * 0.42);
  const y = height * (0.12 + progress * 0.2);
  stroke(245, 231, 197, 130 * (1 - progress));
  strokeWeight(2);
  line(x, y, x - 45, y - 25);
  noStroke();
  fill(255, 241, 207, 190 * (1 - progress));
  circle(x, y, 4);
}

function drawCloud(x, y, scale, alpha) {
  noStroke();
  fill(142, 145, 196, alpha);
  ellipse(x, y, 130 * scale, 26 * scale);
  ellipse(x - 31 * scale, y - 8 * scale, 48 * scale, 35 * scale);
  ellipse(x + 2 * scale, y - 15 * scale, 62 * scale, 45 * scale);
  ellipse(x + 37 * scale, y - 5 * scale, 47 * scale, 32 * scale);
}

function drawHorizon() {
  noStroke();
  fill(12, 14, 43, 115);
  ellipse(width * 0.5, height * 1.08, width * 1.3, height * 0.4);
  fill(10, 13, 35, 175);
  rect(0, height * 0.89, width, height * 0.11);
  stroke(211, 189, 147, 32);
  strokeWeight(1);
  line(0, height * 0.89, width, height * 0.89);
  noStroke();
}

function drawHome() {
  const titleSize = constrain(width * 0.045, 25, 52);
  const subtitleSize = constrain(width * 0.019, 14, 22);
  textAlign(CENTER, CENTER);
  const titleY = height * 0.12;
  glowingText("夢境列車：下一站是未知", width / 2, titleY, titleSize, color(248, 240, 222));
  fill(211, 213, 237, 225);
  textSize(subtitleSize);
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 112;
  text("一場穿越知識與想像的冒險旅程。",
    width / 2, subtitleY);

  drawTrain(width / 2 + trainOffset, height * 0.66, min(width * 0.72, height * 0.78) / 650);
  drawConductor(width * 0.78, height * 0.56, min(width, height) * 0.07);

  const labelSize = constrain(width * 0.018, 13, 20);
  fill(247, 217, 153);
  textSize(labelSize);
  text("✦　目的地：未知　✦", width / 2, height * 0.82);
  drawButton("開始旅程", width / 2, height * 0.91, constrain(width * 0.17, 164, 230), 52);
}

function drawStory() {
  const elapsed = millis() - prologueActStartedAt;
  if (prologueAct === "awakening") {
    if (elapsed >= 650) playPrologueCueOnce("wind");
    drawProloguePlatform(elapsed, 9000);
    drawPrologueAwakeningText(elapsed);
    if (elapsed >= 1200) {
      drawPrologueHeader("序章・月台甦醒", 0);
      drawPrologueControls(elapsed >= 9500, "繼續");
    }
  } else if (prologueAct === "arrival") {
    drawPrologueTrainArrival(elapsed);
    drawPrologueHeader("列車正在靠近", 1);
    drawPrologueControls(elapsed >= 9600, "繼續");
  } else if (prologueAct === "invitation") {
    drawPrologueConductorReveal(elapsed);
    drawPrologueHeader("列車長現身", 2);
    drawPrologueControls(elapsed >= 1500, "繼續");
  } else if (prologueAct === "worlds") {
    drawProloguePlatform(9000, 9000);
    drawPrologueHeader("四個世界，等待探索", 3);
    playPrologueCueOnce("world" + prologueWorldIndex);
    drawPrologueWorldCards(elapsed);
    const message = prologueWorlds[prologueWorldIndex].description;
    const complete = drawPrologueTypedText(message, width / 2, height * 0.79,
      width * 0.84, height * 0.06, constrain(width * 0.016, 12, 17));
    drawPrologueControls(complete && millis() - prologueLineStartedAt >= 1700,
      prologueWorldIndex === prologueWorlds.length - 1 ? "繼續" : "下一個世界");
  } else if (prologueAct === "journey") {
    drawPrologueJourneyOpening(elapsed);
    drawPrologueHeader("旅程即將展開", 4);
    drawPrologueControls(elapsed >= 1500, "繼續");
  } else if (prologueAct === "rules") {
    drawProloguePlatform(9000, 9000);
    drawPrologueHeader("旅程指南　" + (prologueRuleIndex + 1) + " / " + prologueRules.length, 5);
    playPrologueCueOnce("rule" + prologueRuleIndex);
    const descriptionBox = drawPrologueRuleCard(prologueRuleIndex,
      millis() - prologueLineStartedAt);
    const message = prologueRules[prologueRuleIndex].description;
    const complete = drawPrologueTypedText(message, width / 2,
      descriptionBox.y, descriptionBox.w, descriptionBox.h,
      constrain(width * 0.015, 11, 17));
    drawPrologueControls(complete && millis() - prologueLineStartedAt >= 1700,
      prologueRuleIndex === prologueRules.length - 1 ? "繼續" : "下一步");
  } else if (prologueAct === "boarding") {
    drawPrologueBoarding(elapsed, false, true);
    drawPrologueHeader("最後一張車票", 6);
    drawPrologueControls(elapsed >= 1500, "繼續");
  } else if (prologueAct === "ready") {
    drawPrologueBoarding(elapsed, true);
    drawPrologueHeader("旅程，即將開始", 7);
    const trainScale = min(width * 0.5, height * 0.44) / 650;
    const retreat = constrain(elapsed / 1600, 0, 1);
    drawPrologueConductor(width * 0.43 + 87 * trainScale + retreat * 55 * trainScale,
      height * 0.7 - 5, constrain(min(width, height) * 0.105, 56, 88),
      1 - retreat, elapsed);
    if (elapsed >= 1800) {
      drawActionButton("開始旅程", width / 2, height * 0.91,
        constrain(width * 0.25, 180, 260), 52, "prologueStart");
    }
  } else if (prologueAct === "launch") {
    drawPrologueLaunch(elapsed);
  }
  drawPrologueTransitionOverlay();
}

function startStorySequence() {
  resetJourneyProgressForNewStart();
  const now = millis();
  scene = "story";
  storyIntroStartedAt = now;
  storyStartedAt = now;
  storyScroll = 0;
  autoScrollStory = true;
  prologueAct = "awakening";
  prologueActStartedAt = now;
  prologueLineStartedAt = now;
  prologueTextRevealed = false;
  prologueTypeMessageKey = "";
  prologueTypedCharCount = 0;
  prologueWorldIndex = 0;
  prologueRuleIndex = 0;
  prologueCueFlags = {};
  prologueLaunchStartedAt = 0;
  prologueTransitionStartedAt = now;
}

function drawPrologueHeader(label, step) {
  const safeTop = height < 470 ? 30 : height * 0.075;
  textAlign(CENTER, CENTER);
  if (label === "旅程即將展開") {
    fill(247, 232, 198, 230);
    textSize(constrain(width * 0.028, 18, 32));
    text("月台上的神祕邀請", width / 2, height * 0.13);
    fill(255, 232, 184, 245);
    textSize(constrain(width * 0.036, 24, 42));
    text(label, width / 2, height * 0.38);
    fill(196, 198, 226, 205);
    textSize(constrain(width * 0.013, 10, 15));
    text("下一站，正等待踏出第一步", width / 2, height * 0.49);
    return;
  }
  fill(247, 232, 198, 230);
  textSize(constrain(width * 0.025, 17, 29));
  text("月台上的神祕邀請", width / 2, safeTop);
  fill(196, 198, 226, 205);
  textSize(constrain(width * 0.013, 10, 15));
  text(label, width / 2, safeTop + 27);

  const barW = min(width * 0.38, 330);
  const barX = width / 2 - barW / 2;
  const barY = safeTop + 43;
  noStroke();
  for (let i = 0; i < 8; i++) {
    fill(i <= step ? color(255, 219, 148, 215) : color(117, 121, 160, 90));
    roundedRect(barX + i * (barW / 8 + 2), barY, barW / 8 - 3, 3, 2);
  }
}

function drawPrologueControls(canContinue, continueLabel) {
  drawActionButton("略過動畫", constrain(width * 0.12, 64, 140), height * 0.075,
    112, 38, "prologueSkip");
  if (canContinue) {
    drawActionButton(continueLabel || "繼續", width / 2, height * 0.92,
      constrain(width * 0.22, 155, 220), 48, "prologueContinue");
  }
}

function drawPrologueAwakeningText(elapsed) {
  const lines = [
    { text: "在一個寧靜的夜晚，你收到了一封神祕的信，信中夾著一張沒有目的地的車票。", start: 1200, end: 3700 },
    { text: "有些旅程，從來不需要目的地。", start: 3850, end: 6150 },
    { text: "而有些邀請，只會在你準備好時出現。", start: 6300, end: 8700 }
  ];
  for (const line of lines) {
    if (elapsed < line.start || elapsed > line.end) continue;
    const fadeIn = constrain((elapsed - line.start) / 900, 0, 1);
    const fadeOut = constrain((line.end - elapsed) / 600, 0, 1);
    const alpha = 255 * min(fadeIn, fadeOut);
    fill(255, 238, 199, alpha);
    drawCenteredTextInBox(line.text, width / 2, height * 0.47,
      width * 0.86, height * 0.14, constrain(width * 0.027, 18, 31));
  }
}

function drawProloguePlatform(elapsed, duration) {
  const progress = constrain(elapsed / duration, 0, 1);
  const reveal = progress * progress * (3 - 2 * progress);
  const cameraZoom = lerp(1.34, 1, reveal);
  const drift = sin(elapsed * 0.00025) * width * 0.012;

  push();
  translate(width / 2, height * 0.58);
  scale(cameraZoom);
  translate(-width / 2 + drift, -height * 0.58);

  noStroke();
  fill(18, 17, 49, 195);
  triangle(0, height * 0.72, width * 0.19, height * 0.43,
    width * 0.38, height * 0.72);
  triangle(width, height * 0.72, width * 0.82, height * 0.43,
    width * 0.63, height * 0.72);
  fill(31, 29, 66, 210);
  rect(0, height * 0.69, width, height * 0.31);

  const lampX = width * 0.52;
  const lampY = height * 0.16;
  const blink = 0.72 + 0.28 * sin(elapsed * 0.006);
  const flicker = floor(elapsed / 460) % 9 === 0 && elapsed % 460 < 70 ? 0.32 : 1;
  for (let i = 5; i > 0; i--) {
    fill(255, 214, 137, (5 + i * 3) * blink * flicker);
    ellipse(lampX, lampY + 28, 38 + i * 28, 42 + i * 35);
  }
  stroke(166, 157, 167, 175);
  strokeWeight(5);
  line(lampX, lampY + 14, lampX, height * 0.7);
  noStroke();
  fill(44, 44, 76, 255);
  rect(lampX - 18, lampY, 36, 18, 6);
  fill(255, 225, 160, 220 * blink * flicker);
  roundedRect(lampX - 12, lampY + 5, 24, 8, 4);

  const clockX = width * 0.2;
  const clockY = height * 0.38;
  const clockR = min(width, height) * 0.062;
  fill(39, 38, 76, 235);
  circle(clockX, clockY, clockR * 2.2);
  stroke(238, 207, 151, 185);
  strokeWeight(2);
  noFill();
  circle(clockX, clockY, clockR * 1.8);
  push();
  translate(clockX, clockY);
  rotate(elapsed * 0.00012);
  line(0, 0, 0, -clockR * 0.56);
  rotate(elapsed * 0.00009);
  line(0, 0, clockR * 0.38, 0);
  pop();
  noStroke();
  fill(255, 221, 158);
  circle(clockX, clockY, 5);

  const platformTop = height * 0.67;
  stroke(183, 166, 140, 150);
  strokeWeight(3);
  line(0, platformTop, width, platformTop);
  stroke(255, 210, 135, 95 + 55 * sin(elapsed * 0.002));
  strokeWeight(2);
  line(0, height * 0.82, width, height * 0.82);
  line(0, height * 0.91, width, height * 0.91);
  stroke(172, 164, 151, 115);
  strokeWeight(2);
  for (let i = 0; i < 26; i++) {
    const offset = (elapsed * 0.015) % (width / 13);
    const x = (i * width / 13 - offset + width) % width;
    line(x, height * 0.81, x - 13, height * 0.92);
  }
  noStroke();

  for (let i = 0; i < 5; i++) {
    const fogX = (i * width * 0.29 + elapsed * (0.012 + i * 0.002)) % (width + 200) - 100;
    const fogY = height * (0.7 + (i % 2) * 0.07);
    fill(170, 174, 218, 16 + 9 * sin(elapsed * 0.001 + i));
    ellipse(fogX, fogY, width * 0.28, height * 0.055);
  }
  for (let i = 0; i < 48; i++) {
    const phase = i * 2.39 + elapsed * (0.0004 + (i % 4) * 0.0001);
    const x = (i * 71 + sin(phase) * 24 + width) % width;
    const y = height * (0.32 + (i * 31 % 55) / 100) - (elapsed * 0.008 + i * 19) % height;
    const sparkle = 0.45 + 0.55 * sin(phase * 2);
    fill(255, 220, 151, 45 + sparkle * 150);
    circle(x, y, i % 7 === 0 ? 3.5 : 1.7);
  }

  const distantLight = constrain(progress * 1.35, 0, 1);
  const lightX = lerp(-width * 0.12, width * 0.19, reveal);
  fill(255, 235, 182, 24 + 90 * distantLight);
  ellipse(lightX, height * 0.63, width * (0.035 + distantLight * 0.14),
    height * (0.02 + distantLight * 0.07));
  pop();

  const blackAlpha = 255 * (1 - constrain(elapsed / 2100, 0, 1));
  noStroke();
  fill(2, 4, 18, blackAlpha);
  rect(0, 0, width, height);
}

function drawPrologueTrainArrival(elapsed) {
  const duration = 9000;
  const approach = constrain(elapsed / 6900, 0, 1);
  const eased = approach * approach * (3 - 2 * approach);
  push();
  translate(-eased * width * 0.035, sin(eased * PI) * height * 0.006);
  drawProloguePlatform(duration, duration);
  const trainScale = min(width * 0.5, height * 0.44) / 650;
  const trainX = lerp(-width * 0.66, width * 0.43, eased);
  const braking = constrain((elapsed - 6500) / 400, 0, 1);
  const shake = braking * sin(elapsed * 0.045) * 2.1;
  const trainY = height * 0.7 + shake;

  if (elapsed >= 1400) playPrologueCueOnce("horn");
  if (elapsed >= 6500) playPrologueCueOnce("brake");
  drawTrain(trainX, trainY, trainScale);
  drawPrologueTrainWindowStars(trainX, trainY, trainScale, elapsed);
  drawPrologueHeadlight(trainX, trainY, trainScale, approach);
  const doorOpen = constrain((elapsed - 6900) / 1300, 0, 1);
  drawPrologueDoor(trainX, trainY, trainScale, doorOpen);
  drawPrologueAirflow(elapsed, trainX, approach);

  pop();

  if (elapsed > 1800 && elapsed < 7300) {
    fill(255, 229, 177, 190 * constrain((elapsed - 1800) / 900, 0, 1));
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.021, 14, 22));
    text("汽笛聲從星霧深處傳來……", width / 2, height * 0.23);
  }
}

function drawPrologueParkedTrain(elapsed, includeConductor) {
  drawProloguePlatform(9000, 9000);
  const trainScale = min(width * 0.5, height * 0.44) / 650;
  const trainX = width * 0.43;
  const trainY = height * 0.7;
  drawPrologueHeadlight(trainX, trainY, trainScale, 1);
  drawTrain(trainX, trainY, trainScale);
  drawPrologueTrainWindowStars(trainX, trainY, trainScale, elapsed);
  drawPrologueDoor(trainX, trainY, trainScale, 1);
  if (includeConductor) {
    drawPrologueConductor(trainX + 87 * trainScale, trainY - 5,
      constrain(min(width, height) * 0.105, 56, 88), 1, elapsed);
  }
}

function drawPrologueConductorReveal(elapsed) {
  drawProloguePlatform(9000, 9000);
  const centerX = width * 0.5;
  const centerY = height * 0.64;
  const reveal = constrain(elapsed / 1200, 0, 1);
  const eased = reveal * reveal * (3 - 2 * reveal);
  const conductorSize = constrain(min(width, height) * 0.19, 112, 210);

  noStroke();
  fill(255, 219, 147, 18 + reveal * 70);
  circle(centerX, centerY - conductorSize * 0.22,
    conductorSize * (1.15 + sin(elapsed * 0.002) * 0.025));
  fill(255, 231, 174, 10 + reveal * 45);
  circle(centerX, centerY - conductorSize * 0.22,
    conductorSize * (1.65 + sin(elapsed * 0.0017) * 0.04));

  for (let i = 0; i < 18; i++) {
    const angle = i * TWO_PI / 18 + elapsed * 0.00018;
    const inner = conductorSize * 0.72;
    const outer = inner + 18 + sin(elapsed * 0.003 + i) * 8;
    stroke(255, 224, 160, 65 * eased);
    strokeWeight(1.5);
    line(centerX + cos(angle) * inner,
      centerY - conductorSize * 0.22 + sin(angle) * inner,
      centerX + cos(angle) * outer,
      centerY - conductorSize * 0.22 + sin(angle) * outer);
  }
  noStroke();
  drawPrologueConductor(centerX, centerY,
    lerp(conductorSize * 0.82, conductorSize, eased),
    eased, elapsed);
}

function drawPrologueJourneyOpening(elapsed) {
  drawProloguePlatform(9000, 9000);
  const centerX = width * 0.5;
  const centerY = height * 0.68;
  const reveal = constrain(elapsed / 1500, 0, 1);
  const pulse = 0.5 + 0.5 * sin(elapsed * 0.003);
  const portalW = min(width * 0.34, 360);
  const portalH = min(height * 0.43, 320);

  noStroke();
  for (let i = 5; i > 0; i--) {
    fill(i % 2 ? color(170, 206, 255, 10 + reveal * 10) :
      color(255, 220, 150, 12 + reveal * 12));
    ellipse(centerX, centerY - portalH * 0.02,
      portalW * (0.42 + i * 0.18), portalH * (0.42 + i * 0.13));
  }
  noFill();
  stroke(255, 226, 161, 90 + reveal * 130);
  strokeWeight(3);
  ellipse(centerX, centerY - portalH * 0.02,
    portalW * 0.48, portalH * 0.72);
  noFill();
  stroke(151, 196, 255, 55 + pulse * 70);
  strokeWeight(2);
  ellipse(centerX, centerY - portalH * 0.02,
    portalW * 0.58, portalH * 0.82);
  noStroke();
  fill(255, 226, 166, 215 * reveal);
  drawStarShape(centerX, centerY - portalH * 0.02,
    18 + pulse * 5, 8, 5);
  drawPrologueExplorer(centerX - portalW * 0.19,
    centerY + portalH * 0.25,
    constrain(min(width, height) * 0.1, 58, 88), elapsed);
  drawPrologueTicket(centerX + portalW * 0.18,
    centerY - portalH * 0.18,
    0.55 + reveal * 0.18, elapsed);
}

function drawPrologueHeadlight(x, y, scaleValue, brightness) {
  const lampX = x + 310 * scaleValue;
  noStroke();
  for (let i = 4; i > 0; i--) {
    fill(255, 226, 156, brightness * (5 + i * 5));
    ellipse(lampX + i * 12, y - 25 * scaleValue,
      45 * i * scaleValue, 22 * i * scaleValue);
  }
}

function drawPrologueTrainWindowStars(trainX, trainY, trainScale, elapsed) {
  push();
  translate(trainX, trainY);
  scale(trainScale);
  for (let carriage = 0; carriage < 3; carriage++) {
    const carriageX = -280 + carriage * 175;
    for (let windowIndex = 0; windowIndex < 3; windowIndex++) {
      const windowX = carriageX - 52 + windowIndex * 43;
      noStroke();
      fill(44, 66, 118, 100);
      roundedRect(windowX + 3, 26, 18, 27, 5);
      for (let starIndex = 0; starIndex < 3; starIndex++) {
        const phase = elapsed * 0.0015 + carriage * 2.2 + windowIndex + starIndex * 1.8;
        const px = windowX + 6 + ((starIndex * 7 + elapsed * 0.009) % 12);
        const py = 30 + starIndex * 7 + sin(phase) * 2;
        fill(starIndex === 0 ? color(255, 230, 176, 150) :
          color(175, 211, 255, 125 + 70 * (0.5 + 0.5 * sin(phase))));
        circle(px, py, starIndex === 0 ? 2.6 : 1.8);
      }
    }
  }
  pop();
}

function drawPrologueDoor(trainX, trainY, scaleValue, amount) {
  if (amount <= 0) return;
  push();
  translate(trainX, trainY);
  scale(scaleValue);
  const doorX = 52;
  noStroke();
  fill(255, 222, 146, 34 + amount * 60);
  roundedRect(doorX - 12, -2, 55 + amount * 12, 98, 9);
  fill(19, 21, 54, 255 * (1 - amount * 0.78));
  roundedRect(doorX, 10, 31 + amount * 10, 72, 6);
  fill(255, 225, 163, 190 * amount);
  rect(doorX + 31, 10, 3, 72, 2);
  pop();
}

function drawPrologueAirflow(elapsed, trainX, amount) {
  noStroke();
  for (let i = 0; i < 34; i++) {
    const x = (trainX + width + i * 47 - elapsed * (0.08 + i % 3 * 0.025)) % width;
    const y = height * (0.62 + (i * 13 % 25) / 100) +
      sin(elapsed * 0.003 + i) * 8;
    fill(i % 2 ? color(255, 223, 153, 55 + amount * 95) :
      color(158, 197, 255, 45 + amount * 75));
    circle(x, y, i % 5 === 0 ? 4 : 2);
  }
}

function drawPrologueConductor(x, y, size, alpha, elapsed) {
  push();
  drawingContext.globalAlpha = alpha;
  drawConductor(x, y + sin(elapsed * 0.003) * 2, size);
  pop();
}

function drawPrologueTypedText(message, x, y, maxWidth, maxHeight, fontSize) {
  const duration = message.length * 31;
  const elapsed = millis() - prologueLineStartedAt;
  const count = prologueTextRevealed ? message.length :
    min(message.length, floor(elapsed / 31));
  if (message !== prologueTypeMessageKey) {
    prologueTypeMessageKey = message;
    prologueTypedCharCount = 0;
  }
  if (!prologueTextRevealed && count > prologueTypedCharCount &&
      floor(count / 4) > floor(prologueTypedCharCount / 4)) {
    playSFX("type", { volume: 0.3 });
  }
  prologueTypedCharCount = count;
  fill(244, 239, 227);
  const layout = getCenteredTextLayout(message, maxWidth, maxHeight, fontSize);
  drawCenteredTextLines(layout, x, y, count, true);
  const canContinue = elapsed >= max(duration, 650);
  if (count < message.length || !canContinue) {
    addMapTarget(width / 2, height / 2, width, height, "prologueContinue");
  }
  return canContinue;
}

function isPrologueTextComplete(message) {
  return millis() - prologueLineStartedAt >= max(message.length * 31, 650);
}

function drawPrologueWorldCards(elapsed) {
  const cardW = min(width * 0.43, 380);
  const cardH = height * 0.235;
  const reveal = constrain(elapsed / 1100, 0, 1);
  const easedReveal = reveal * reveal * (3 - 2 * reveal);
  const centers = [
    [width * 0.275, height * 0.39], [width * 0.725, height * 0.39],
    [width * 0.275, height * 0.65], [width * 0.725, height * 0.65]
  ];
  push();
  translate(width / 2, height * 0.5);
  scale(lerp(0.76, 1, easedReveal));
  translate(-width / 2, -height * 0.5);
  for (let i = 0; i < prologueWorlds.length; i++) {
    const [x, y] = centers[i];
    const active = i === prologueWorldIndex;
    drawPrologueWorldCard(i, x, y, cardW, cardH, elapsed, active);
  }
  pop();
  if (reveal < 1) {
    push();
    drawingContext.globalAlpha = 1 - reveal;
    translate(width / 2, height * 0.51);
    rotate((1 - reveal) * TWO_PI);
    drawPrologueTicket(0, 0, 0.82 + reveal * 0.28, elapsed);
    pop();
  }
}

function drawPrologueWorldCard(index, x, y, w, h, elapsed, active) {
  const world = prologueWorlds[index];
  const pulse = 0.5 + 0.5 * sin(elapsed * 0.004 + index * 1.5);
  noStroke();
  fill(14, 19, 48, active ? 246 : 215);
  roundedRect(x - w / 2, y - h / 2, w, h, 17);
  stroke(world.color[0], world.color[1], world.color[2],
    active ? 135 + pulse * 100 : 75);
  strokeWeight(active ? 2 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 17);
  noStroke();
  drawPrologueWorldThumbnail(index, x, y - h * 0.12, w, h, elapsed);
  fill(255, 239, 216);
  textAlign(CENTER, CENTER);
  textSize(constrain(min(width * 0.018, h * 0.19), 12, 19));
  text(world.name, x, y + h * 0.32);
  if (active) {
    fill(world.color[0], world.color[1], world.color[2], 220);
    circle(x + w * 0.39, y - h * 0.34, 7 + pulse * 3);
  }
}

function drawPrologueWorldThumbnail(index, x, y, w, h, elapsed) {
  const phase = elapsed * 0.001 + index * 2;
  const scaleValue = min(w, h) / 150;
  push();
  translate(x, y);
  scale(scaleValue);
  if (index === 0) {
    noStroke();
    fill(49, 106, 92, 175);
    ellipse(0, 20, 170, 34);
    for (let i = 0; i < 5; i++) {
      const tx = -62 + i * 30 + sin(phase + i) * 3;
      fill(i % 2 ? color(69, 158, 123) : color(90, 177, 132));
      triangle(tx - 17, 25, tx, -45 - (i % 2) * 16, tx + 18, 25);
      fill(115, 209, 160);
      circle(tx, -40 - (i % 2) * 16, 20);
    }
    for (let i = 0; i < 7; i++) {
      fill(255, 223, 139, 90 + 100 * (0.5 + 0.5 * sin(phase * 2 + i)));
      circle(-65 + i * 20, -8 + sin(phase + i) * 12, 4);
    }
  } else if (index === 1) {
    noStroke();
    fill(78, 70, 104);
    rect(-70, -5, 140, 36);
    fill(114, 94, 125);
    for (let i = 0; i < 5; i++) {
      rect(-59 + i * 28, -38, 12, 58, 2);
      triangle(-63 + i * 28, -38, -53 + i * 28, -54, -43 + i * 28, -38);
    }
    noFill();
    stroke(255, 219, 154, 210);
    strokeWeight(3);
    circle(54, -28 + sin(phase) * 2, 35);
    line(54, -28, 54 + cos(phase) * 10, -28 + sin(phase) * 10);
  } else if (index === 2) {
    noStroke();
    for (let i = 0; i < 12; i++) {
      fill(179, 207, 255, 100 + 120 * (0.5 + 0.5 * sin(phase * 2 + i)));
      circle(-70 + (i * 37 % 140), -48 + (i * 19 % 65), i % 4 === 0 ? 4 : 2);
    }
    fill(109, 133, 221);
    circle(0, -7, 53 + sin(phase) * 3);
    noFill();
    stroke(217, 215, 255, 175);
    strokeWeight(2);
    ellipse(0, -7, 86, 23);
    noStroke();
    fill(241, 228, 187);
    textSize(22);
    text("知", 0, -8);
  } else {
    noStroke();
    for (let i = 0; i < 6; i++) {
      const bh = 27 + (i * 17 % 36);
      fill(i % 2 ? color(69, 68, 139) : color(59, 83, 145));
      rect(-73 + i * 26, 22 - bh, 19, bh);
      fill(i % 2 ? color(100, 235, 238) : color(220, 133, 255));
      rect(-68 + i * 26, 29 - bh, 4, 5 + sin(phase + i) * 2);
      rect(-59 + i * 26, 29 - bh, 4, 5 + cos(phase + i) * 2);
    }
    stroke(125, 224, 255, 150);
    strokeWeight(2);
    line(-70, 23, 70, 23);
    noStroke();
  }
  pop();
}

function drawPrologueRuleCard(index, elapsed) {
  const cardW = min(width * 0.84, 880);
  const safeTop = height < 470 ? 30 : height * 0.075;
  const cardY = max(height * 0.14, safeTop + 50);
  const cardH = min(height * 0.64, height - cardY - height * 0.16);
  const cardX = (width - cardW) / 2;
  drawNotebookPanel(cardX, cardY, cardW, cardH);
  const rule = prologueRules[index];
  fill(255, 227, 168);
  drawCenteredTextInBox(rule.title, width / 2, cardY + cardH * 0.12,
    cardW - 28, min(36, cardH * 0.16), constrain(width * 0.023, 16, 25));
  drawPrologueRuleDemo(index, width / 2, cardY + cardH * 0.48,
    cardW * 0.78, cardH * 0.43, elapsed);
  const demoBottom = cardY + cardH * (0.48 + 0.43 / 2);
  const descriptionTop = demoBottom + 8;
  const descriptionBottom = cardY + cardH - 10;
  const descriptionH = min(cardH * 0.18, descriptionBottom - descriptionTop);
  return {
    y: descriptionTop + descriptionH / 2,
    w: cardW - 28,
    h: descriptionH
  };
}

function drawPrologueRuleDemo(index, x, y, w, h, elapsed) {
  const pulse = 0.5 + 0.5 * sin(elapsed * 0.004);
  noStroke();
  fill(20, 25, 60, 195);
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  stroke(206, 194, 164, 80);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  noStroke();

  if (index === 0) {
    const portalX = x + w * 0.25;
    const portalY = y - h * 0.02;
    for (let i = 4; i > 0; i--) {
      fill(116, 225, 190, 10 + i * 7);
      ellipse(portalX, portalY, 42 + i * 18, h * 0.68 + i * 12);
    }
    noFill();
    stroke(132, 239, 209, 155 + pulse * 80);
    strokeWeight(3);
    ellipse(portalX, portalY, 52, h * 0.66);
    noStroke();
    fill(62, 139, 113, 145);
    rect(portalX - 18, portalY - h * 0.24, 36, h * 0.48, 15);
    const approach = constrain(elapsed / 1500, 0, 1);
    drawPrologueExplorer(lerp(x - w * 0.2, portalX - 28, approach) +
      sin(elapsed * 0.012) * (1 - approach) * 4,
      y + h * 0.3, min(w, h) * 0.55, elapsed);
    fill(255, 223, 148, 180);
    textSize(constrain(width * 0.011, 9, 13));
    text("站點入口", portalX, y + h * 0.39);
  } else if (index === 1) {
    const approach = constrain(elapsed / 1300, 0, 1);
    drawPrologueExplorer(lerp(x - w * 0.2, x + w * 0.08, approach) +
      sin(elapsed * 0.012) * (1 - approach) * 3,
      y + h * 0.28, min(w, h) * 0.53, elapsed);
    drawConductor(x + w * 0.2, y + h * 0.1, min(w, h) * 0.55);
  } else if (index === 2) {
    fill(240, 235, 221);
    drawCenteredTextInBox("觀察線索，思考後再作答", x, y - h * 0.05,
      w * 0.82, h * 0.35, constrain(width * 0.016, 12, 17));
    fill(255, 223, 153, 210);
    drawCenteredTextInBox("答對可查看解析，答錯仍能繼續思考",
      x, y + h * 0.28, w * 0.82, h * 0.25,
      constrain(width * 0.012, 10, 14));
  } else {
    const count = 4;
    for (let i = 0; i < count; i++) {
      const iconX = x - w * 0.34 + i * w * 0.225;
      const lit = elapsed > i * 420;
      const ink = lit ? color(255, 220, 148, 160 + pulse * 85) :
        color(111, 117, 153, 75);
      noStroke();
      fill(ink);
      circle(iconX, y - h * 0.02, 30 + (lit ? pulse * 5 : 0));
      fill(31, 35, 71);
      textSize(17);
      text(["♧", "⌛", "✦", "⌘"][i], iconX, y - h * 0.02);
      if (i < count - 1) {
        stroke(lit ? color(255, 220, 148, 170) : color(130, 134, 166, 75));
        strokeWeight(2);
        line(iconX + 16, y - h * 0.02, iconX + w * 0.225 - 16, y - h * 0.02);
      }
    }
    noFill();
    stroke(255, 232, 179, 120 + pulse * 90);
    strokeWeight(2);
    circle(x + w * 0.38, y - h * 0.02, 38 + pulse * 5);
    fill(231, 220, 192);
    noStroke();
    textSize(constrain(width * 0.01, 9, 12));
    text("地圖上，仍有未知", x, y + h * 0.38);
  }
}

function drawPrologueBoarding(elapsed, lightsRising, includeConductor) {
  drawPrologueParkedTrain(elapsed, includeConductor);
  drawPrologueExplorer(width * 0.19, height * 0.74,
    constrain(min(width, height) * 0.085, 44, 72), elapsed);
  const glow = lightsRising ? constrain(elapsed / 1800, 0, 1) :
    0.45 + 0.25 * sin(elapsed * 0.003);
  noStroke();
  fill(255, 219, 148, 25 + glow * 70);
  ellipse(width * 0.48, height * 0.64, width * (0.16 + glow * 0.25),
    height * (0.12 + glow * 0.23));
  fill(255, 230, 172, 18 + glow * 75);
  ellipse(width * 0.43 + 70 * min(width * 0.5, height * 0.44) / 650,
    height * 0.67, width * (0.1 + glow * 0.18), height * 0.16);
  drawPrologueTicket(width * 0.49, height * 0.58, 0.8 + glow * 0.04, elapsed);
}

function drawPrologueTicket(x, y, scaleValue, elapsed) {
  push();
  translate(x, y + sin(elapsed * 0.002) * 5);
  rotate(sin(elapsed * 0.0015) * 0.035);
  scale(scaleValue);
  noStroke();
  for (let i = 4; i > 0; i--) {
    fill(255, 219, 147, 6 + i * 5);
    roundedRect(-120 - i * 4, -51 - i * 4, 240 + i * 8, 102 + i * 8, 17);
  }
  fill(17, 22, 55, 246);
  roundedRect(-120, -51, 240, 102, 17);
  stroke(255, 223, 154, 225);
  strokeWeight(2);
  noFill();
  roundedRect(-120, -51, 240, 102, 17);
  noStroke();
  fill(255, 228, 166);
  textAlign(CENTER, CENTER);
  textSize(16);
  text("《夢境列車：下一站是未知》", 0, -23);
  fill(238, 229, 208);
  textSize(13);
  text("旅客：夢境探索者", 0, 4);
  fill(199, 222, 209);
  textSize(12);
  text("旅程：尚未開始", 0, 29);
  pop();
}

function drawPrologueExplorer(x, y, size, elapsed) {
  drawDreamSpirit(x, y, size, elapsed);
}

function drawDreamSpirit(x, y, size, elapsed, walking = false) {
  if (!dreamSpiritImageLoaded) return;
  const bob = walking ?
    -abs(sin(elapsed * 0.018)) * 2 :
    sin(elapsed * 0.002) * 2;
  const tilt = walking ?
    sin(elapsed * 0.018) * 0.025 :
    sin(elapsed * 0.0015) * 0.012;
  const imageWidth = size * dreamSpiritImage.width / dreamSpiritImage.height;
  push();
  translate(x, y + bob);
  rotate(tilt);
  noStroke();
  fill(2, 4, 18, 80);
  ellipse(0, 2, imageWidth * 0.48, size * 0.1);
  image(dreamSpiritImage, -imageWidth / 2, -size, imageWidth, size);
  pop();
}

function drawPrologueLaunch(elapsed) {
  const progress = constrain(elapsed / 3400, 0, 1);
  const zoom = lerp(1, 1.65, progress);
  const trainScale = min(width * 0.5, height * 0.44) / 650;
  const trainX = width * 0.43;
  const trainY = height * 0.7;
  push();
  translate(width * 0.48, height * 0.66);
  scale(zoom);
  translate(-width * 0.48, -height * 0.66);
  drawProloguePlatform(9000, 9000);
  drawPrologueHeadlight(trainX, trainY, trainScale, 1);
  drawTrain(trainX, trainY, trainScale);
  drawPrologueTrainWindowStars(trainX, trainY, trainScale, elapsed);
  drawPrologueDoor(trainX, trainY, trainScale, 1);
  const playerX = lerp(width * 0.2, trainX + 72 * trainScale, progress);
  drawPrologueExplorer(playerX, height * 0.75, min(width, height) * 0.085,
    elapsed);
  noStroke();
  fill(255, 222, 158, 65 + progress * 130);
  ellipse(trainX + 70 * trainScale, trainY - 5, width * (0.12 + progress * 0.25),
    height * (0.14 + progress * 0.3));
  pop();
  noStroke();
  fill(3, 5, 23, progress * progress * 255);
  rect(0, 0, width, height);
  if (elapsed >= 3400) {
    scene = "onboard";
    buttonBounds = null;
  }
}

function prologueCurrentText() {
  if (prologueAct === "worlds") return prologueWorlds[prologueWorldIndex].description;
  if (prologueAct === "rules") return prologueRules[prologueRuleIndex].description;
  return "";
}

function enterPrologueAct(act) {
  prologueAct = act;
  prologueActStartedAt = millis();
  prologueLineStartedAt = prologueActStartedAt;
  prologueTransitionStartedAt = prologueActStartedAt;
  prologueTextRevealed = false;
}

function drawPrologueTransitionOverlay() {
  const elapsed = millis() - prologueTransitionStartedAt;
  if (elapsed < 0 || elapsed > 520) return;
  const progress = constrain(elapsed / 520, 0, 1);
  const fade = 1 - progress;
  noStroke();
  fill(6, 8, 28, 54 * fade);
  rect(0, 0, width, height);
  stroke(255, 222, 157, 85 * fade);
  strokeWeight(2);
  const sweepX = lerp(-width * 0.2, width * 1.1, progress);
  line(sweepX, 0, sweepX - height * 0.25, height);
  noStroke();
}

function advancePrologue() {
  if (scene !== "story") return;
  const elapsed = millis() - prologueActStartedAt;
  if (prologueAct === "awakening") {
    if (elapsed < 9500) return;
    enterPrologueAct("arrival");
    playPrologueCueOnce("horn");
    return;
  }
  if (prologueAct === "arrival") {
    if (elapsed < 9600) return;
    enterPrologueAct("invitation");
    playPrologueCueOnce("conductor");
    playSFX("conductorSpeak", { delay: 0.65, volume: 0.65 });
    return;
  }

  const currentText = prologueCurrentText();
  if (currentText && !isPrologueTextComplete(currentText)) {
    prologueTextRevealed = true;
    return;
  }
  if (prologueAct === "invitation") {
    prologueWorldIndex = 0;
    enterPrologueAct("worlds");
    playPrologueCueOnce("ticket");
  } else if (prologueAct === "worlds") {
    if (millis() - prologueLineStartedAt < 1700) return;
    if (prologueWorldIndex < prologueWorlds.length - 1) {
      prologueWorldIndex++;
      prologueLineStartedAt = millis();
      prologueTextRevealed = false;
    } else {
      enterPrologueAct("journey");
    }
  } else if (prologueAct === "journey") {
    prologueRuleIndex = 0;
    enterPrologueAct("rules");
  } else if (prologueAct === "rules") {
    if (millis() - prologueLineStartedAt < 1700) return;
    if (prologueRuleIndex < prologueRules.length - 1) {
      prologueRuleIndex++;
      prologueLineStartedAt = millis();
      prologueTextRevealed = false;
    } else {
      enterPrologueAct("boarding");
      playPrologueCueOnce("handoff");
    }
  } else if (prologueAct === "boarding") {
    enterPrologueAct("ready");
  } else if (prologueAct === "ready") {
    beginPrologueLaunch();
  }
}

function skipPrologueToTicket() {
  if (scene !== "story" || prologueAct === "launch") return;
  enterPrologueAct("ready");
}

function beginPrologueLaunch() {
  if (scene !== "story" || prologueAct !== "ready") return;
  enterPrologueAct("launch");
  prologueLaunchStartedAt = millis();
  playPrologueCueOnce("launch");
}

function playPrologueCueOnce(cue) {
  if (prologueCueFlags[cue]) return;
  if (!bgmAudioContext || bgmAudioContext.state !== "running") return;
  prologueCueFlags[cue] = true;
  playPrologueCue(cue);
}

function playPrologueCue(cue) {
  const sounds = {
    wakingTicket: "ticketReveal",
    wind: "ambientTrain",
    horn: "trainArrival",
    brake: "trainBrake",
    conductor: "conductorAppear",
    ticket: "ticketReveal",
    handoff: "ticketReveal",
    world0: "npcForest",
    world1: "clockGear",
    world2: "starAppear",
    world3: "futureInterface",
    rule0: "taskProgress",
    rule1: "taskProgress",
    rule2: "taskProgress",
    rule3: "taskProgress",
    launch: "trainStart"
  };
  if (sounds[cue]) playSFX(sounds[cue]);
}

function drawDreamPlatformPrelude(elapsed) {
  const progress = constrain(elapsed / storyIntroDuration, 0, 1);
  const arrival = constrain((progress - 0.08) / 0.57, 0, 1);
  const easedArrival = arrival * arrival * (3 - 2 * arrival);
  const trainScale = min(width * 0.5, height * 0.48) / 650;
  const trainX = lerp(-width * 0.55, width * 0.43, easedArrival);
  const fade = 1 - constrain((progress - 0.86) / 0.14, 0, 1);

  push();
  drawingContext.globalAlpha = fade;
  noStroke();
  fill(11, 14, 43, 125);
  rect(0, 0, width, height);

  fill(26, 28, 62, 155);
  rect(0, height * 0.64, width, height * 0.36);
  fill(38, 35, 72, 185);
  triangle(0, height * 0.72, width * 0.17, height * 0.49, width * 0.33, height * 0.72);
  triangle(width, height * 0.72, width * 0.84, height * 0.48, width * 0.67, height * 0.72);

  for (let i = 0; i < 6; i++) {
    const x = width * (0.12 + i * 0.15);
    fill(246, 213, 147, 12 + 15 * sin(elapsed * 0.003 + i));
    ellipse(x, height * 0.68, width * 0.12, height * 0.22);
  }

  stroke(218, 194, 146, 115);
  strokeWeight(3);
  line(0, height * 0.84, width, height * 0.84);
  line(0, height * 0.9, width, height * 0.9);
  stroke(194, 177, 148, 105);
  strokeWeight(2);
  for (let i = 0; i < 24; i++) {
    const x = (i * width / 12 - progress * width * 0.8) % (width + 30);
    const railX = x < 0 ? x + width + 30 : x;
    line(railX, height * 0.83, railX - 10, height * 0.91);
  }
  noStroke();

  const headlightX = trainX + 310 * trainScale;
  const light = constrain(arrival * 1.3, 0, 1);
  fill(255, 230, 169, 22 + light * 35);
  ellipse(headlightX + width * 0.11, height * 0.69,
    width * 0.3 * light, height * 0.14 * light);
  drawTrain(trainX, height * 0.69 + sin(elapsed * 0.012) * 2, trainScale);

  const conductorAlpha = constrain((progress - 0.47) / 0.18, 0, 1);
  if (conductorAlpha > 0) {
    push();
    drawingContext.globalAlpha = fade * conductorAlpha;
    drawConductor(width * 0.83, height * 0.54, constrain(min(width, height) * 0.1, 58, 84));
    pop();
  }

  for (let i = 0; i < 24; i++) {
    const x = (i * 83 + elapsed * (0.035 + i % 4 * 0.009)) % width;
    const y = height * (0.25 + (i * 37 % 55) / 100) - (elapsed * (0.012 + i % 3 * 0.004)) % height;
    fill(255, 224, 159, 90 + 100 * (0.5 + 0.5 * sin(elapsed * 0.005 + i)));
    circle(x, y, i % 5 === 0 ? 4 : 2);
  }

  const ticketProgress = constrain((progress - 0.46) / 0.3, 0, 1);
  if (ticketProgress > 0) {
    const ticketY = lerp(height * 0.79, height * 0.43, ticketProgress);
    const ticketX = width * 0.5 + sin(elapsed * 0.002) * width * 0.025;
    const ticketAlpha = 255 * min(ticketProgress * 2, 1);
    const reveal = constrain((progress - 0.43) / 0.18, 0, 1);
    const burstFade = 1 - constrain((progress - 0.75) / 0.2, 0, 1);
    const burstRadius = min(width, height) * (0.04 + reveal * 0.28);
    noFill();
    for (let i = 0; i < 4; i++) {
      stroke(255, 220, 147, (105 - i * 18) * burstFade);
      strokeWeight(2 + i * 1.2);
      ellipse(ticketX, ticketY, burstRadius * (1.3 + i * 0.28),
        burstRadius * (0.9 + i * 0.24));
    }
    stroke(255, 233, 178, 125 * burstFade);
    strokeWeight(2);
    for (let i = 0; i < 16; i++) {
      const angle = i * TWO_PI / 16 + elapsed * 0.00035;
      const innerRadius = burstRadius * 0.68;
      const outerRadius = burstRadius * (1.12 + (i % 3) * 0.12);
      line(ticketX + cos(angle) * innerRadius, ticketY + sin(angle) * innerRadius,
        ticketX + cos(angle) * outerRadius, ticketY + sin(angle) * outerRadius);
    }
    noStroke();
    fill(255, 235, 181, 42 * burstFade);
    circle(ticketX, ticketY, burstRadius * 1.5);

    push();
    translate(ticketX, ticketY);
    rotate(sin(elapsed * 0.0025) * 0.06);
    const ticketScale = 0.72 + ticketProgress * 0.28 +
      sin(elapsed * 0.003) * 0.025;
    scale(ticketScale);
    noStroke();
    fill(24, 26, 65, ticketAlpha);
    roundedRect(-108, -39, 216, 78, 16);
    stroke(248, 218, 153, ticketAlpha);
    strokeWeight(2);
    noFill();
    roundedRect(-108, -39, 216, 78, 16);
    noStroke();
    fill(255, 228, 166, ticketAlpha);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.02, 15, 22));
    text("下一站：未知", 0, -7);
    fill(219, 211, 239, ticketAlpha);
    textSize(constrain(width * 0.011, 9, 12));
    text("夢境列車　✦　月台通行證", 0, 23);
    pop();
  }

  const titleAlpha = 255 * constrain((progress - 0.68) / 0.17, 0, 1);
  if (titleAlpha > 0) {
    fill(255, 235, 190, titleAlpha);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.036, 24, 42));
    text("月台上的神祕邀請", width / 2, height * 0.15);
    fill(230, 222, 243, titleAlpha * 0.9);
    textSize(constrain(width * 0.017, 12, 19));
    text("一張沒有目的地的車票，正帶你走向未知。", width / 2, height * 0.22);
  }
  fill(245, 220, 166, 175 * (1 - progress));
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.014, 11, 15));
  text("星光正在指引列車入站……", width / 2, height * 0.95);
  pop();
}

function drawOnboard() {
  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.045, 27, 50);
  const titleY = max(titleSize / 2 + 12, height * 0.18 - 76);
  glowingText("旅程，現在開始", width / 2, titleY, titleSize, color(248, 239, 218));
  fill(220, 221, 240);
  textSize(constrain(width * 0.021, 16, 23));
  text("「歡迎登上夢境列車，旅人。下一站，將由你親自揭曉。」", width / 2, height * 0.28);
  drawTrain(width / 2 + trainOffset, height * 0.65, min(width * 0.72, height * 0.78) / 650);
  drawConductor(width / 2, height * 0.47, min(width, height) * 0.12);
  fill(246, 218, 164);
  textSize(constrain(width * 0.017, 13, 19));
  text("星光列車正駛向未知的遠方……", width / 2, height * 0.86);
  drawActionButton("查看夢境地圖", width / 2, height * 0.94, constrain(width * 0.24, 190, 280), 48, "map");
}

function drawDreamMap() {
  updateHiddenMapStory();
  const layout = getCabinLayout();
  const viewIndex = getCabinViewIndex();
  drawTrainCabinScene(layout, viewIndex);
  drawCabinLogo(layout);
  drawCabinTravelStatus(layout);
  drawCabinDestinationPanel(layout);
  drawCabinJourneyProgress(layout);
  drawCabinMysteryMessage(layout);
  drawCabinJourneyHint(layout);

  const controlsY = height * 0.94;
  const controlW = constrain(width * 0.29, 100, 210);
  drawActionButton(controlW < 155 ? "車票收藏" : "我的車票收藏",
    width * 0.17, controlsY, controlW, 44, "tickets");
  drawActionButton("自由探索", width * 0.5, controlsY, controlW, 44, "startExplore");
  drawActionButton("旅程日誌", width * 0.83, controlsY, controlW, 44, "journal");

  if (ticketsOpen) drawTicketsModal();
  if (journalOpen) drawJournalModal();
  if (hiddenMapState === "glitch") drawHiddenMapReveal(layout);
}

function allStationsCompleted() {
  return stations.length > 0 &&
    stations.every((station, index) => completedStations.includes(index));
}

function canUnlockFifthStation() {
  return allStationsCompleted();
}

function canEnterSealedJunction() {
  return canUnlockFifthStation() &&
    areAllExplorerChallengesComplete() &&
    exploreStarCollected.every(Boolean) &&
    exploreConstellationDiscovered &&
    (hiddenMapState === "unlocked" || hiddenMapState === "entered");
}

function updateHiddenMapStory() {
  if (!canUnlockFifthStation()) {
    if (hiddenMapState !== "entered") hiddenMapState = "locked";
    hiddenMapStartedAt = 0;
    hiddenMapGlitchCuePlayed = false;
    hiddenMapRevealCuePlayed = false;
    hiddenMapThunderCuePlayed = false;
    return;
  }
  if (hiddenMapState === "locked") {
    hiddenMapState = "glitch";
    hiddenMapStartedAt = millis();
    hiddenMapGlitchCuePlayed = false;
    hiddenMapRevealCuePlayed = false;
    hiddenMapThunderCuePlayed = false;
    ticketsOpen = false;
    journalOpen = false;
    playSFX("hiddenMystery", { delay: 1.4 });
  }
  if (hiddenMapState !== "glitch") return;

  const elapsed = millis() - hiddenMapStartedAt;
  if (elapsed >= 1100 && !hiddenMapGlitchCuePlayed) {
    hiddenMapGlitchCuePlayed = true;
    playHiddenEndingCue("glitch");
  }
  if (elapsed >= 3150 && !hiddenMapThunderCuePlayed) {
    hiddenMapThunderCuePlayed = true;
    playSFX("hiddenThunder", { volume: 0.9 });
  }
  if (elapsed >= 3400 && !hiddenMapRevealCuePlayed) {
    hiddenMapRevealCuePlayed = true;
    playHiddenEndingCue("reveal");
  }
  if (elapsed >= 6500) hiddenMapState = "unlocked";
}

function drawHiddenMapReveal(layout) {
  const elapsed = millis() - hiddenMapStartedAt;
  let darkness;
  if (elapsed < 550) darkness = map(elapsed, 0, 550, 0, 190);
  else if (elapsed < 4300) darkness = 126 + sin(elapsed * 0.018) * 12;
  else darkness = map(elapsed, 4300, 6500, 126, 0);

  noStroke();
  fill(3, 5, 20, constrain(darkness, 0, 205));
  rect(0, 0, width, height);

  if (elapsed >= 950 && elapsed < 3650) {
    for (let i = 0; i < 7; i++) {
      const y = (i * 97 + floor(elapsed / 24) * (i % 2 ? 1 : -1)) % height;
      const bandX = random(-width * 0.04, width * 0.04);
      fill(i % 2 === 0 ? color(103, 207, 255, 31) : color(236, 112, 225, 24));
      rect(bandX, y, width, random(2, 8));
    }
    if (frameCount % 13 < 3) {
      fill(223, 229, 255, 24);
      rect(0, 0, width, height);
    }
    const panel = layout.panel;
    fill(107, 223, 255, 35);
    rect(panel.x - 3, panel.y + panel.h * 0.29, panel.w + 6, 3);
    fill(255, 121, 218, 27);
    rect(panel.x + 2, panel.y + panel.h * 0.62, panel.w - 4, 4);
  }

  if (elapsed >= 680 && elapsed < 4650) {
    const alpha = constrain(map(elapsed, 680, 1050, 0, 255), 0, 255) *
      (elapsed > 4200 ? constrain(map(elapsed, 4200, 4650, 1, 0), 0, 1) : 1);
    drawHiddenConductorDialogue("等等……這裡不應該是終點。", alpha, height * 0.31);
  }

  if (elapsed >= 3150) {
    const titleAlpha = constrain(map(elapsed, 3150, 4050, 0, 255), 0, 255);
    if (titleAlpha > 1) {
      const impactFlash = 1 - constrain((elapsed - 3150) / 280, 0, 1);
      if (impactFlash > 0) {
        noStroke();
        fill(255, 239, 202, impactFlash * 78);
        rect(0, 0, width, height);
      }
      glowingText("第五站：不存在的終點站", width / 2, height * 0.5,
        constrain(width * 0.032, 21, 38), color(255, 230, 174, titleAlpha));
    }
  }
}

function drawHiddenConductorDialogue(message, alpha, y) {
  const panelW = min(width * 0.72, 760);
  const panelH = constrain(height * 0.13, 58, 96);
  const panelX = width * 0.43 - panelW / 2;
  const panelY = y - panelH / 2;
  noStroke();
  fill(12, 16, 43, alpha * 0.94);
  roundedRect(panelX, panelY, panelW, panelH, 18);
  stroke(255, 220, 159, alpha * 0.72);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 18);
  noStroke();
  fill(255, 239, 209, alpha);
  drawCenteredTextInBox(message, width * 0.43, y, panelW - 26,
    panelH - 12, constrain(min(width * 0.024, panelH * 0.31), 13, 23));
  if (alpha >= 180) {
    drawConductor(width * 0.86, height * 0.48,
      constrain(min(width, height) * 0.105, 54, 92));
  }
}

function beginFifthStation() {
  if (!canEnterSealedJunction()) {
    exploreStarToastText = "封存路口尚未開啟：請先集齊夢境星座。";
    exploreNotificationUntil = millis() + 3600;
    playSFX("reminder");
    return;
  }
  hiddenMapState = "entered";
  fifthStationPhase = "arrival";
  fifthStationStartedAt = millis();
  fifthStationPhaseStartedAt = fifthStationStartedAt;
  hiddenReflectionErrorUntil = 0;
  hideHiddenReflectionInput();
  scene = "fifthStation";
  playHiddenEndingCue("wide");
}

function showHiddenReflectionInput() {
  if (!hiddenReflectionInput) {
    hiddenReflectionInput = document.createElement("textarea");
    hiddenReflectionInput.maxLength = 180;
    hiddenReflectionInput.placeholder = "寫下這趟旅程帶給你的收穫……";
    hiddenReflectionInput.setAttribute("aria-label", "這趟旅程帶給你的收穫");
    hiddenReflectionInput.lang = "zh-Hant";
    hiddenReflectionInput.spellcheck = true;
    hiddenReflectionInput.style.cssText =
      "position:absolute;z-index:20;box-sizing:border-box;resize:none;" +
      "padding:12px 15px;border:1px solid rgba(255,224,166,.7);" +
      "border-radius:14px;background:rgba(12,18,47,.94);color:#fff3d4;" +
      "font-family:sans-serif;line-height:1.55;outline:none;" +
      "box-shadow:0 0 24px rgba(139,121,255,.25);";
    hiddenReflectionInput.addEventListener("input", () => {
      hiddenReflectionText = hiddenReflectionInput.value;
      hiddenReflectionErrorUntil = 0;
      playSFX("type");
    });
    hiddenReflectionInput.addEventListener("compositionend", () => {
      hiddenReflectionText = hiddenReflectionInput.value;
    });
    document.body.appendChild(hiddenReflectionInput);
  }

  if (!hiddenReflectionInputVisible) {
    hiddenReflectionInput.value = hiddenReflectionText;
    hiddenReflectionInput.style.display = "block";
    hiddenReflectionInputVisible = true;
    positionHiddenReflectionInput();
    hiddenReflectionInput.focus();
  }
}

function positionHiddenReflectionInput() {
  if (!hiddenReflectionInput || !hiddenReflectionInputVisible || !hiddenEndingCanvas) return;
  const bounds = hiddenEndingCanvas.getBoundingClientRect();
  hiddenReflectionInput.style.left = (bounds.left + window.scrollX + bounds.width * 0.16) + "px";
  hiddenReflectionInput.style.top = (bounds.top + window.scrollY + bounds.height * 0.57) + "px";
  hiddenReflectionInput.style.width = (bounds.width * 0.68) + "px";
  hiddenReflectionInput.style.height = (bounds.height * 0.16) + "px";
  hiddenReflectionInput.style.fontSize = constrain(bounds.width * 0.017, 14, 19) + "px";
}

function hideHiddenReflectionInput() {
  if (!hiddenReflectionInput) return;
  hiddenReflectionInput.style.display = "none";
  hiddenReflectionInputVisible = false;
  if (document.activeElement === hiddenReflectionInput) hiddenReflectionInput.blur();
}

function submitHiddenReflection() {
  if (scene !== "fifthStation" || fifthStationPhase !== "question") return;
  const reflection = (hiddenReflectionInput ? hiddenReflectionInput.value : hiddenReflectionText).trim();
  if (!reflection) {
    hiddenReflectionErrorUntil = millis() + 2600;
    if (hiddenReflectionInput) hiddenReflectionInput.focus();
    playSFX("reminder");
    return;
  }

  hiddenReflectionText = reflection;
  hideHiddenReflectionInput();
  hiddenFinaleStartedAt = millis();
  hiddenFinaleLaunchCuePlayed = false;
  hiddenFinaleStoryStep = -1;
  hiddenFinaleStoryStartedAt = 0;
  wakingStartedAt = 0;
  wakingTicketCuePlayed = false;
  wakingTicketFlipped = false;
  wakingTicketFlipStartedAt = 0;
  hiddenFinaleParticles = [];
  for (let i = 0; i < 96; i++) {
    hiddenFinaleParticles.push({
      x: random(width),
      y: random(height),
      size: random(1.2, 4.2),
      delay: random(0, 0.72),
      hue: random() < 0.5 ? 0 : 1
    });
  }
  scene = "hiddenFinale";
  playHiddenEndingCue("confirm");
}

function resetHiddenEnding() {
  hideHiddenReflectionInput();
  hiddenMapState = "locked";
  hiddenMapStartedAt = 0;
  hiddenMapGlitchCuePlayed = false;
  hiddenMapRevealCuePlayed = false;
  hiddenMapThunderCuePlayed = false;
  fifthStationPhase = "arrival";
  fifthStationStartedAt = 0;
  fifthStationPhaseStartedAt = 0;
  hiddenReflectionText = "";
  hiddenReflectionErrorUntil = 0;
  hiddenFinaleStartedAt = 0;
  hiddenFinaleParticles = [];
  hiddenFinaleLaunchCuePlayed = false;
  hiddenFinaleStoryStep = -1;
  hiddenFinaleStoryStartedAt = 0;
  wakingStartedAt = 0;
  wakingTicketCuePlayed = false;
  wakingTicketFlipped = false;
  wakingTicketFlipStartedAt = 0;
  if (hiddenReflectionInput) hiddenReflectionInput.value = "";
}

function playHiddenEndingCue(cue) {
  const sounds = {
    mystery: "hiddenMystery",
    glitch: "hiddenGlitch",
    reveal: "hiddenReveal",
    wide: "hiddenWide",
    confirm: "hiddenConfirm",
    launch: "trainStart"
  };
  if (sounds[cue]) playSFX(sounds[cue]);
}

function getCabinLayout() {
  const compact = width < 900 || height < 620;
  if (compact) {
    const side = width * 0.04;
    return {
      compact: true,
      window: { x: side, y: height * 0.16, w: width - side * 2, h: height * 0.34 },
      panel: { x: side, y: height * 0.53, w: width - side * 2, h: height * 0.34 }
    };
  }
  const panelW = constrain(width * 0.28, 300, 390);
  const panelX = width - panelW - width * 0.035;
  const windowX = width * 0.035;
  return {
    compact: false,
    window: {
      x: windowX,
      y: height * 0.17,
      w: panelX - windowX - width * 0.025,
      h: height * 0.61
    },
    panel: { x: panelX, y: height * 0.16, w: panelW, h: height * 0.68 }
  };
}

function getCabinViewIndex() {
  if (selectedStation >= 0 && selectedStation < stations.length) return selectedStation;
  return floor(millis() / 26000) % stations.length;
}

function drawTrainCabinScene(layout, viewIndex) {
  const time = millis();
  const swayX = sin(time * 0.00072) * 1.6;
  const swayY = sin(time * 0.0011 + 1) * 1.2;
  const windowBox = layout.window;

  push();
  translate(swayX, swayY);
  noStroke();
  fill(11, 14, 40, 235);
  rect(0, 0, width, height);

  fill(23, 24, 58, 245);
  beginShape();
  vertex(0, 0);
  vertex(width, 0);
  vertex(width, height * 0.12);
  bezierVertex(width * 0.78, height * 0.16, width * 0.25, height * 0.16, 0, height * 0.11);
  endShape(CLOSE);
  fill(48, 42, 87, 190);
  beginShape();
  vertex(0, 0);
  vertex(width * 0.09, 0);
  vertex(width * 0.15, height * 0.2);
  vertex(width * 0.09, height * 0.72);
  vertex(0, height * 0.82);
  endShape(CLOSE);
  fill(39, 38, 78, 195);
  beginShape();
  vertex(width, 0);
  vertex(width * 0.91, 0);
  vertex(width * 0.85, height * 0.2);
  vertex(width * 0.91, height * 0.72);
  vertex(width, height * 0.82);
  endShape(CLOSE);

  drawCabinWindowView(windowBox, viewIndex);
  drawCabinCurtains(windowBox, time);
  drawCabinWindowFrame(windowBox, time);
  drawCabinChandelier(windowBox, time, layout.compact);
  drawCabinSideLights(layout, time);
  drawCabinForeground();
  pop();
}

function drawCabinWindowView(windowBox, viewIndex) {
  const inset = 12;
  const x = windowBox.x + inset;
  const y = windowBox.y + inset;
  const w = windowBox.w - inset * 2;
  const h = windowBox.h - inset * 2;
  const time = millis();
  const drift = time * 0.009;

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(x, y, w, h, min(48, h * 0.12));
  drawingContext.clip();

  noStroke();
  fill(6, 12, 43);
  rect(x, y, w, h);
  fill(35, 38, 105, 45);
  ellipse(x + w * (0.3 + sin(time * 0.00008) * 0.09),
    y + h * 0.33, w * 0.8, h * 0.75);
  fill(75, 43, 125, 35);
  ellipse(x + w * (0.72 + cos(time * 0.00007) * 0.08),
    y + h * 0.4, w * 0.68, h * 0.78);
  fill(37, 92, 155, 22);
  ellipse(x + w * 0.52, y + h * 0.5, w * 1.05, h * 0.4);

  for (let i = 0; i < cabinStars.length; i++) {
    const star = cabinStars[i];
    const travel = (star.x * w - drift * star.depth) % w;
    const starX = x + (travel < 0 ? travel + w : travel);
    const starY = y + star.y * h;
    const twinkle = 0.45 + 0.55 * sin(time * 0.0018 * star.speed + star.phase);
    fill(211, 224, 255, 75 + twinkle * 155);
    circle(starX, starY, star.size * (0.65 + twinkle * 0.5));
    if (star.size > 2.35) {
      stroke(204, 223, 255, 70 + twinkle * 90);
      strokeWeight(1);
      line(starX - 4, starY, starX + 4, starY);
      line(starX, starY - 4, starX, starY + 4);
      noStroke();
    }
  }

  drawCabinPlanet(x, y, w, h, viewIndex, time);
  drawCabinIslands(x, y, w, h, drift, viewIndex);
  drawCabinDistantScenery(x, y, w, h, drift, viewIndex);
  drawCabinPassingTrain(x, y, w, h, time);
  drawCabinMeteors(x, y, w, h, time);

  noStroke();
  fill(205, 222, 255, 14);
  ellipse(x + w * 0.2, y + h * 0.72, w * 0.65, h * 0.18);
  fill(223, 209, 255, 11);
  ellipse(x + w * 0.82, y + h * 0.79, w * 0.54, h * 0.16);

  drawingContext.restore();
}

function drawCabinPassingTrain(x, y, w, h, time) {
  const phase = time * 0.00042;
  const trainScale = min(w * 0.52 / 820, h * 0.46 / 210);
  const trainWidth = 820 * trainScale;
  const direction = sin(phase) > 0 ? -1 : 1;
  const speed = abs(sin(phase));
  const trainX = x + w * (0.5 + cos(phase) * 0.19);
  const trainY = y + h * 0.47 + sin(time * 0.0018) * 2;
  const trailX = trainX - direction * trainWidth * 0.48;
  const trailY = trainY + 66 * trainScale;

  stroke(154, 197, 255, 35 + speed * 80);
  strokeWeight(max(1, trainScale * 5));
  for (let i = 0; i < 4; i++) {
    const length = trainWidth * (0.16 + i * 0.075) * speed;
    line(trailX, trailY + i * trainScale * 5,
      trailX - direction * length, trailY + i * trainScale * 5);
  }
  noStroke();

  push();
  translate(trainX, trainY);
  drawTrain(0, 0, trainScale);
  pop();
}

function drawCabinPlanet(x, y, w, h, viewIndex, time) {
  const planetX = x + w * (0.74 + sin(time * 0.00009) * 0.035);
  const planetY = y + h * 0.29;
  const radius = min(w, h) * (viewIndex === 2 ? 0.19 : 0.12);
  const tint = viewIndex === 0 ? [120, 193, 159] :
    viewIndex === 1 ? [220, 176, 130] :
      viewIndex === 2 ? [124, 160, 237] : [188, 136, 232];
  noStroke();
  for (let i = 4; i > 0; i--) {
    fill(tint[0], tint[1], tint[2], 8);
    circle(planetX, planetY, radius * (2 + i * 0.34));
  }
  fill(tint[0] * 0.66, tint[1] * 0.66, tint[2] * 0.72, 230);
  circle(planetX, planetY, radius * 2);
  fill(tint[0] + 35, tint[1] + 32, tint[2] + 20, 120);
  ellipse(planetX - radius * 0.28, planetY - radius * 0.35, radius * 0.7, radius * 0.42);
  fill(20, 22, 64, 80);
  ellipse(planetX + radius * 0.43, planetY + radius * 0.28, radius * 0.48, radius * 0.35);

  noFill();
  stroke(221, 218, 255, 100);
  strokeWeight(max(1, radius * 0.035));
  ellipse(planetX, planetY, radius * 2.65, radius * 0.7);
  noStroke();
}

function drawCabinIslands(x, y, w, h, drift, viewIndex) {
  for (let i = 0; i < 5; i++) {
    const loopW = w + 160;
    const rawX = (i * w * 0.29 + w * 0.12 - drift * (0.2 + i * 0.035)) % loopW;
    const islandX = x + (rawX < -70 ? rawX + loopW : rawX);
    const islandY = y + h * (0.53 + (i % 3) * 0.085);
    const size = min(w, h) * (0.065 + (i % 2) * 0.025);
    const bob = sin(millis() * 0.001 + i * 1.7) * 4;
    const colors = viewIndex === 0 ? [91, 151, 129] :
      viewIndex === 1 ? [121, 105, 132] :
        viewIndex === 2 ? [99, 122, 176] : [106, 92, 157];

    noStroke();
    fill(169, 190, 255, 18);
    ellipse(islandX, islandY + bob, size * 2.2, size * 0.6);
    fill(colors[0], colors[1], colors[2], 220);
    ellipse(islandX, islandY + bob, size * 1.8, size * 0.56);
    fill(colors[0] - 25, colors[1] - 25, colors[2] - 15, 225);
    triangle(islandX - size * 0.82, islandY + bob,
      islandX + size * 0.78, islandY + bob,
      islandX - size * 0.03, islandY + bob + size * 0.9);
    fill(219, 218, 179, 185);
    ellipse(islandX - size * 0.26, islandY + bob - size * 0.12,
      size * 0.2, size * 0.11);
    fill(46, 83, 91, 220);
    triangle(islandX - size * 0.55, islandY + bob - size * 0.14,
      islandX - size * 0.42, islandY + bob - size * 0.72,
      islandX - size * 0.28, islandY + bob - size * 0.12);
    triangle(islandX + size * 0.15, islandY + bob - size * 0.12,
      islandX + size * 0.3, islandY + bob - size * 0.6,
      islandX + size * 0.45, islandY + bob - size * 0.12);
  }
}

function drawCabinDistantScenery(x, y, w, h, drift, viewIndex) {
  const baseY = y + h * 0.82;
  const scroll = drift * 0.11;
  noStroke();
  if (viewIndex === 0) {
    fill(41, 79, 74, 175);
    for (let i = 0; i < 8; i++) {
      const px = x + ((i * w / 6 - scroll) % w + w) % w;
      const treeH = h * (0.1 + (i % 3) * 0.035);
      triangle(px - 15, baseY, px, baseY - treeH, px + 15, baseY);
    }
  } else if (viewIndex === 1) {
    fill(72, 59, 81, 175);
    for (let i = 0; i < 5; i++) {
      const px = x + ((i * w / 4 - scroll) % w + w) % w;
      const towerH = h * (0.12 + (i % 2) * 0.05);
      rect(px - 12, baseY - towerH * 0.5, 24, towerH);
      triangle(px - 20, baseY - towerH * 0.5,
        px, baseY - towerH, px + 20, baseY - towerH * 0.5);
    }
  } else if (viewIndex === 2) {
    fill(67, 83, 137, 130);
    ellipse(x + w * 0.27, baseY - h * 0.06, w * 0.3, h * 0.08);
    stroke(151, 192, 255, 95);
    noFill();
    ellipse(x + w * 0.27, baseY - h * 0.06, w * 0.36, h * 0.11);
    noStroke();
  } else {
    for (let i = 0; i < 14; i++) {
      const px = x + ((i * w / 11 - scroll * 1.4) % w + w) % w;
      const buildingH = h * (0.09 + (i * 7 % 4) * 0.035);
      fill(i % 2 === 0 ? color(57, 69, 128, 180) : color(74, 54, 117, 180));
      rect(px, baseY - buildingH, w * 0.045, buildingH);
      fill(114, 222, 246, 165);
      rect(px + 5, baseY - buildingH + 10, 3, 5);
      rect(px + 12, baseY - buildingH + 20, 3, 5);
    }
  }
}

function drawCabinMeteors(x, y, w, h, time) {
  const cycle = time % 17000;
  if (cycle > 720) return;
  const progress = cycle / 720;
  const meteorX = x + w * (-0.08 + progress * 0.88);
  const meteorY = y + h * (0.08 + progress * 0.34);
  const tail = w * 0.085 * (1 - progress * 0.25);
  stroke(207, 226, 255, 180 * (1 - progress));
  strokeWeight(2);
  line(meteorX - tail, meteorY - tail * 0.36, meteorX, meteorY);
  noStroke();
  fill(255, 238, 195, 220 * (1 - progress));
  circle(meteorX, meteorY, 3.5);
}

function drawCabinCurtains(windowBox, time) {
  const flutter = sin(time * 0.0017) * min(12, windowBox.w * 0.018);
  const fold = sin(time * 0.002 + 1) * 5;
  noStroke();
  fill(68, 58, 112, 235);
  beginShape();
  vertex(windowBox.x - 3, windowBox.y - 5);
  bezierVertex(windowBox.x + 35, windowBox.y + 2,
    windowBox.x + 29 + flutter, windowBox.y + windowBox.h * 0.58,
    windowBox.x + 54 + fold, windowBox.y + windowBox.h + 6);
  bezierVertex(windowBox.x + 24, windowBox.y + windowBox.h - 4,
    windowBox.x + 5, windowBox.y + windowBox.h * 0.62,
    windowBox.x - 3, windowBox.y - 5);
  endShape(CLOSE);

  fill(75, 62, 121, 220);
  beginShape();
  vertex(windowBox.x + windowBox.w + 3, windowBox.y - 5);
  bezierVertex(windowBox.x + windowBox.w - 35, windowBox.y + 4,
    windowBox.x + windowBox.w - 28 - flutter, windowBox.y + windowBox.h * 0.58,
    windowBox.x + windowBox.w - 54 - fold, windowBox.y + windowBox.h + 6);
  bezierVertex(windowBox.x + windowBox.w - 24, windowBox.y + windowBox.h - 4,
    windowBox.x + windowBox.w - 5, windowBox.y + windowBox.h * 0.62,
    windowBox.x + windowBox.w + 3, windowBox.y - 5);
  endShape(CLOSE);
  stroke(224, 199, 148, 105);
  strokeWeight(2);
  line(windowBox.x + 11, windowBox.y, windowBox.x + 22 + flutter * 0.2,
    windowBox.y + windowBox.h * 0.72);
  line(windowBox.x + windowBox.w - 11, windowBox.y,
    windowBox.x + windowBox.w - 22 - flutter * 0.2, windowBox.y + windowBox.h * 0.72);
  noStroke();
}

function drawCabinWindowFrame(windowBox, time) {
  const pulse = 0.5 + 0.5 * sin(time * 0.0012);
  noStroke();
  for (let i = 4; i > 0; i--) {
    fill(219, 201, 255, 5 + pulse * 2);
    roundedRect(windowBox.x - i * 3, windowBox.y - i * 3,
      windowBox.w + i * 6, windowBox.h + i * 6, 52 + i * 4);
  }
  fill(26, 30, 70, 235);
  roundedRect(windowBox.x - 12, windowBox.y - 12,
    windowBox.w + 24, windowBox.h + 24, 48);
  stroke(226, 209, 170, 190);
  strokeWeight(2);
  noFill();
  roundedRect(windowBox.x - 8, windowBox.y - 8,
    windowBox.w + 16, windowBox.h + 16, 44);
  stroke(144, 157, 212, 150);
  strokeWeight(1);
  roundedRect(windowBox.x - 2, windowBox.y - 2,
    windowBox.w + 4, windowBox.h + 4, 38);
  noStroke();

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(windowBox.x + 8, windowBox.y + 8,
    windowBox.w - 16, windowBox.h - 16, 38);
  drawingContext.clip();
  noStroke();
  fill(255, 255, 255, 15);
  beginShape();
  vertex(windowBox.x + windowBox.w * 0.12, windowBox.y);
  vertex(windowBox.x + windowBox.w * 0.28, windowBox.y);
  vertex(windowBox.x + windowBox.w * 0.56, windowBox.y + windowBox.h);
  vertex(windowBox.x + windowBox.w * 0.42, windowBox.y + windowBox.h);
  endShape(CLOSE);
  drawingContext.restore();
}

function drawCabinChandelier(windowBox, time, compact) {
  const swing = sin(time * 0.0014) * 0.045;
  const centerX = windowBox.x + windowBox.w * 0.5;
  const startY = windowBox.y + (compact ? 15 : -30);
  push();
  translate(centerX, startY);
  rotate(swing);
  stroke(220, 203, 162, 175);
  strokeWeight(2);
  line(0, -height * 0.035, 0, 10);
  noStroke();
  const glow = 0.5 + 0.5 * sin(time * 0.0015);
  fill(255, 218, 146, 22 + glow * 18);
  circle(0, 18, 56);
  fill(233, 207, 151);
  triangle(-18, 8, 18, 8, 0, 30);
  fill(255, 236, 190);
  circle(0, 18, 8);
  pop();
}

function drawCabinSideLights(layout, time) {
  const pulse = 0.5 + 0.5 * sin(time * 0.0011);
  const points = [
    { x: layout.window.x - 16, y: layout.window.y + layout.window.h * 0.32 },
    { x: layout.window.x + layout.window.w + 16, y: layout.window.y + layout.window.h * 0.32 }
  ];
  noStroke();
  for (const point of points) {
    fill(247, 215, 149, 18 + pulse * 15);
    ellipse(point.x, point.y, 22, 48);
    fill(255, 229, 174, 170 + pulse * 70);
    ellipse(point.x, point.y, 5, 24);
  }
}

function drawCabinForeground() {
  noStroke();
  fill(14, 17, 47, 235);
  beginShape();
  vertex(0, height * 0.78);
  bezierVertex(width * 0.22, height * 0.73, width * 0.74, height * 0.74,
    width, height * 0.79);
  vertex(width, height);
  vertex(0, height);
  endShape(CLOSE);
  fill(45, 41, 82, 205);
  beginShape();
  vertex(0, height * 0.83);
  bezierVertex(width * 0.3, height * 0.78, width * 0.7, height * 0.79,
    width, height * 0.84);
  vertex(width, height * 0.88);
  bezierVertex(width * 0.7, height * 0.84, width * 0.3, height * 0.83,
    0, height * 0.88);
  endShape(CLOSE);
  stroke(223, 201, 161, 85);
  strokeWeight(2);
  bezier(0, height * 0.83, width * 0.28, height * 0.78,
    width * 0.7, height * 0.79, width, height * 0.84);
  noStroke();
}

function drawCabinLogo(layout) {
  const x = layout.window.x + 8;
  const y = height * (layout.compact ? 0.05 : 0.075);
  const pulse = 0.5 + 0.5 * sin(millis() * 0.0014);
  noStroke();
  fill(255, 218, 146, 25 + pulse * 20);
  circle(x + 18, y, 34);
  fill(255, 225, 160);
  drawStarShape(x + 18, y, 11, 5, 5);
  fill(246, 236, 215);
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.018, 13, 19));
  text("夢境列車", x + 40, y - 5);
  fill(177, 186, 218);
  textSize(constrain(width * 0.009, 8, 11));
  text("DREAM EXPRESS", x + 40, y + 12);
  textAlign(CENTER, CENTER);
}

function drawCabinTravelStatus(layout) {
  const x = layout.compact ? width * 0.5 :
    layout.window.x + layout.window.w * 0.5;
  const y = height * (layout.compact ? 0.13 : 0.075);
  const pulse = 0.5 + 0.5 * sin(millis() * 0.001);
  noStroke();
  fill(17, 22, 55, 180);
  roundedRect(x - 118, y - 17, 236, 34, 17);
  stroke(229, 205, 151, 75 + pulse * 45);
  noFill();
  roundedRect(x - 118, y - 17, 236, 34, 17);
  noStroke();
  fill(165, 232, 214, 200);
  circle(x - 94, y, 5 + pulse * 2);
  fill(240, 235, 222);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.014, 11, 15));
  text("正在宇宙中行駛", x + 8, y);
}

function drawCabinDestinationPanel(layout) {
  const panel = layout.panel;
  const pulse = 0.5 + 0.5 * sin(millis() * 0.0012);
  noStroke();
  fill(11, 16, 44, 224);
  roundedRect(panel.x, panel.y, panel.w, panel.h, 23);
  stroke(219, 197, 149, 110 + pulse * 35);
  strokeWeight(1.5);
  noFill();
  roundedRect(panel.x, panel.y, panel.w, panel.h, 23);
  noStroke();

  fill(255, 225, 167);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.018, 14, 20));
  text("航線目的地", panel.x + panel.w / 2,
    panel.y + (layout.compact ? panel.h * 0.11 : panel.h * 0.085));
  fill(201, 211, 236);
  textSize(constrain(width * 0.012, 10, 14));
  text("下一站：未知", panel.x + panel.w / 2,
    panel.y + (layout.compact ? panel.h * 0.22 : panel.h * 0.16));

  if (layout.compact) {
    const sideGap = 10;
    const cardW = (panel.w - sideGap * 3) / 2;
    const cardH = min(58, panel.h * 0.23);
    const top = panel.y + panel.h * 0.31 + cardH / 2;
    for (let i = 0; i < stations.length; i++) {
      const col = i % 2;
      const row = floor(i / 2);
      const cardX = panel.x + sideGap + cardW / 2 + col * (cardW + sideGap);
      const cardY = top + row * (cardH + 9);
      drawDreamDestinationCard(i, cardX, cardY, cardW, cardH);
    }
    if (canUnlockFifthStation()) {
      drawCabinFinalDestination(panel.x + panel.w / 2,
        panel.y + panel.h * 0.94, min(panel.w * 0.55, 220), 34);
    }
    return;
  }

  const cardW = panel.w - 30;
  const cardH = constrain(height * 0.096, 60, 76);
  const gap = constrain(height * 0.014, 8, 12);
  const firstY = panel.y + panel.h * 0.23 + cardH / 2;
  for (let i = 0; i < stations.length; i++) {
    drawDreamDestinationCard(i, panel.x + panel.w / 2, firstY + i * (cardH + gap),
      cardW, cardH);
  }
  if (canUnlockFifthStation()) {
    drawCabinFinalDestination(panel.x + panel.w / 2,
      panel.y + panel.h * 0.93, cardW, 38);
  }
}

function drawDreamDestinationCard(index, x, y, w, h) {
  const station = stations[index];
  const unlocked = index === 0 || completedStations.includes(index - 1);
  const done = completedStations.includes(index);
  const hovered = unlocked && mouseX >= x - w / 2 && mouseX <= x + w / 2 &&
    mouseY >= y - h / 2 && mouseY <= y + h / 2;
  const tint = unlocked ? station.color : [91, 96, 123];
  noStroke();
  fill(hovered ? color(53, 61, 110, 245) : color(26, 31, 70, 225));
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  stroke(tint[0], tint[1], tint[2], unlocked ? 140 : 65);
  strokeWeight(1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  noStroke();

  const iconSize = min(h * 0.58, 42);
  fill(tint[0], tint[1], tint[2], unlocked ? 70 : 35);
  circle(x - w * 0.38, y, iconSize);
  fill(unlocked ? color(tint[0] + 42, tint[1] + 42, tint[2] + 35) : color(139, 143, 162));
  textAlign(CENTER, CENTER);
  textSize(iconSize * 0.44);
  text(unlocked ? station.icon : "🔒", x - w * 0.38, y);

  textAlign(LEFT, CENTER);
  fill(unlocked ? color(246, 240, 225) : color(154, 158, 177));
  textSize(constrain(min(width * 0.015, h * 0.25), 9, 17));
  text(station.name, x - w * 0.26, y - (h < 46 ? 0 : h * 0.13));
  if (h >= 46) {
    fill(unlocked ? color(194, 203, 229) : color(124, 129, 151));
    textSize(constrain(min(width * 0.0105, h * 0.18), 8, 12));
    text(station.topic, x - w * 0.26, y + h * 0.2);
  }
  textAlign(RIGHT, CENTER);
  fill(done ? color(255, 220, 151) : unlocked ? color(177, 225, 211) : color(139, 143, 162));
  textSize(constrain(min(width * 0.0095, h * 0.18), 8, 11));
  text(done ? "已收藏" : unlocked ? "點選啟程  ›" : "尚未解鎖",
    x + w * 0.45, y);
  textAlign(CENTER, CENTER);

  if (unlocked) addMapTarget(x, y, w, h, "station", index);
}

function drawCabinFinalDestination(x, y, w, h) {
  const revealElapsed = hiddenMapState === "glitch" ?
    millis() - hiddenMapStartedAt : 0;
  const canShowStation = hiddenMapState === "unlocked";
  const ghostVisible = hiddenMapState === "glitch" && revealElapsed >= 3150;
  const revealAlpha = canShowStation ? 255 :
    ghostVisible ? 255 * constrain((revealElapsed - 3150) / 850, 0, 1) : 0;

  noStroke();
  fill(91, 69, 119, canShowStation ? 190 : 55 + revealAlpha * 0.45);
  roundedRect(x - w / 2, y - h / 2, w, h, h / 2);
  stroke(255, 222, 153, canShowStation ? 170 : revealAlpha * 0.75);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, h / 2);
  noStroke();
  fill(255, 231, 183, canShowStation ? 255 : revealAlpha);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.0105, 9, 13));
  if (canShowStation || ghostVisible) {
    text("✦　第五站：不存在的終點站　✦", x, y);
  } else {
    fill(196, 197, 218, 180);
    text("✦　訊號干擾中　✦", x, y);
  }
  if (canEnterSealedJunction()) addMapTarget(x, y, w, h, "hiddenStation");
}

function drawCabinJourneyProgress(layout) {
  const win = layout.window;
  const y = layout.compact ? win.y + win.h * 0.87 : win.y + win.h * 0.88;
  const x = win.x + win.w * 0.5;
  const barW = min(win.w * 0.48, 390);
  noStroke();
  fill(13, 19, 51, 185);
  roundedRect(x - barW / 2 - 18, y - 22, barW + 36, 44, 14);
  fill(244, 233, 206);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.012, 10, 14));
  text("旅程紀錄　" + completedStations.length + " / " + stations.length,
    x, y - 7);
  fill(55, 61, 102, 225);
  roundedRect(x - barW / 2, y + 8, barW, 5, 3);
  const progressW = barW * completedStations.length / stations.length;
  if (progressW > 0) {
    fill(241, 211, 148, 230);
    roundedRect(x - barW / 2, y + 8, progressW, 5, 3);
  }
}

function drawCabinMysteryMessage(layout) {
  const now = millis();
  const messages = [
    "每一次出發，都是一次未知的探索。",
    "你所尋找的答案，也許就在下一站。",
    "準備好了嗎？下一站即將抵達。"
  ];
  if (!cabinMessageNextAt) cabinMessageNextAt = now + random(12000, 20000);
  if (now >= cabinMessageNextAt) {
    cabinMessageIndex = (cabinMessageIndex + 1) % messages.length;
    cabinMessageStartedAt = now;
    cabinMessageNextAt = now + random(26000, 36000);
  }
  if (cabinMessageIndex < 0) return;

  const elapsed = now - cabinMessageStartedAt;
  const duration = 6200;
  if (elapsed >= duration) return;
  const alpha = min(constrain(elapsed / 900, 0, 1),
    constrain((duration - elapsed) / 1100, 0, 1));
  const win = layout.window;
  const x = win.x + win.w * 0.5;
  const y = win.y + win.h * 0.68;
  const w = min(win.w * 0.76, 550);
  noStroke();
  fill(12, 18, 50, alpha * 180);
  roundedRect(x - w / 2, y - 24, w, 48, 16);
  stroke(235, 211, 160, alpha * 120);
  noFill();
  roundedRect(x - w / 2, y - 24, w, 48, 16);
  noStroke();
  fill(255, 236, 193, alpha * 245);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.015, 11, 17));
  text(messages[cabinMessageIndex], x, y);
}

function drawCabinJourneyHint(layout) {
  const hint = "旅程提示　·　選擇右側目的地，展開下一段冒險";
  fill(218, 219, 239, 205);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.013, 10, 15));
  const centerX = layout.compact ? width / 2 :
    layout.window.x + layout.window.w / 2;
  text(hint, centerX, height * 0.875);
}

function getMapPoints() {
  return [
    { x: width * 0.22, y: height * 0.34 },
    { x: width * 0.72, y: height * 0.44 },
    { x: width * 0.25, y: height * 0.56 },
    { x: width * 0.73, y: height * 0.67 },
    { x: width * 0.5, y: height * 0.755 }
  ];
}

function drawDreamRail(points) {
  noFill();
  stroke(239, 203, 133, 34);
  strokeWeight(constrain(width * 0.025, 12, 24));
  beginShape();
  curveVertex(points[0].x, points[0].y);
  for (let i = 0; i < 5; i++) curveVertex(points[i].x, points[i].y);
  curveVertex(points[4].x, points[4].y);
  endShape();
  stroke(255, 222, 153, 170);
  strokeWeight(3);
  beginShape();
  curveVertex(points[0].x, points[0].y);
  for (let i = 0; i < 5; i++) curveVertex(points[i].x, points[i].y);
  curveVertex(points[4].x, points[4].y);
  endShape();
  stroke(228, 230, 249, 140);
  strokeWeight(1);
  beginShape();
  curveVertex(points[0].x, points[0].y + 6);
  for (let i = 0; i < 5; i++) curveVertex(points[i].x, points[i].y + 6);
  curveVertex(points[4].x, points[4].y + 6);
  endShape();
  noStroke();
}

function drawMapStation(index, point) {
  const station = stations[index];
  const unlocked = index === 0 || completedStations.includes(index - 1);
  const done = completedStations.includes(index);
  const radius = constrain(min(width, height) * 0.055, 34, 54);
  noStroke();
  for (let glow = 3; glow > 0; glow--) {
    fill(station.color[0], station.color[1], station.color[2], unlocked ? 18 : 8);
    circle(point.x, point.y, radius * (1.35 + glow * 0.38));
  }
  fill(unlocked ? color(station.color[0], station.color[1], station.color[2], 235) : color(74, 77, 104, 220));
  circle(point.x, point.y, radius * 1.35);
  fill(22, 26, 58, 235);
  circle(point.x, point.y, radius * 1.05);
  fill(unlocked ? color(station.color[0], station.color[1], station.color[2]) : color(112, 115, 137));
  textAlign(CENTER, CENTER);
  textSize(radius * 0.72);
  text(unlocked ? station.icon : "🔒", point.x, point.y - 1);
  if (done) {
    fill(246, 216, 152);
    circle(point.x + radius * 0.48, point.y - radius * 0.48, radius * 0.44);
    fill(37, 43, 69);
    textSize(radius * 0.26);
    text("✓", point.x + radius * 0.48, point.y - radius * 0.49);
  }

  const labelX = point.x < width * 0.48 ? point.x + width * 0.17 : point.x - width * 0.17;
  const labelW = min(width * 0.3, 250);
  const labelH = constrain(height * 0.07, 42, 60);
  noStroke();
  fill(20, 25, 57, 205);
  roundedRect(labelX - labelW / 2, point.y - labelH / 2, labelW, labelH, 13);
  stroke(station.color[0], station.color[1], station.color[2], unlocked ? 135 : 55);
  noFill();
  roundedRect(labelX - labelW / 2, point.y - labelH / 2, labelW, labelH, 13);
  noStroke();
  fill(unlocked ? color(244, 238, 224) : color(147, 149, 166));
  textSize(constrain(width * 0.017, 12, 18));
  text(station.name, labelX, point.y - 7);
  fill(unlocked ? color(210, 212, 232) : color(127, 130, 151));
  textSize(constrain(width * 0.012, 10, 14));
  text(station.topic, labelX, point.y + 13);
  if (unlocked) addMapTarget(point.x, point.y, radius * 2.2, radius * 2.2, "station", index);
}

function drawFinalMapStation(point) {
  const radius = constrain(min(width, height) * 0.046, 30, 46);
  noStroke();
  for (let i = 3; i > 0; i--) {
    fill(246, 215, 147, 17);
    circle(point.x, point.y, radius * (1.3 + i * 0.4));
  }
  fill(239, 208, 145);
  circle(point.x, point.y, radius * 1.35);
  fill(36, 36, 73);
  circle(point.x, point.y, radius);
  fill(255, 227, 162);
  textSize(radius * 0.55);
  text("✦", point.x, point.y);
  fill(248, 235, 203);
  textSize(constrain(width * 0.015, 11, 16));
  text("第五站：不存在的終點站", point.x, point.y + radius * 1.3);
  if (canEnterSealedJunction()) {
    addMapTarget(point.x, point.y, radius * 2.4, radius * 2.4, "hiddenStation");
  }
}

function drawLockedFinalMapStation(point) {
  const radius = constrain(min(width, height) * 0.04, 28, 40);
  fill(76, 80, 111, 130);
  circle(point.x, point.y, radius * 1.3);
  fill(151, 153, 173, 180);
  textSize(radius * 0.6);
  text("🔒", point.x, point.y);
  fill(155, 157, 176, 190);
  textSize(constrain(width * 0.014, 10, 15));
  text("夢境終點站", point.x, point.y + radius * 1.15);
}

function drawExploreWorld() {
  updateExplorePlayer();
  drawDreamStarPlazaBackground();
  drawDreamPlazaAltar();
  drawDreamPlazaPortal();
  const npcSize = constrain(min(width, height) * 0.105, 56, 86);
  const nearby = getNearbyExploreTarget();
  for (let i = 0; i < explorerCharacters.length; i++) {
    const character = explorerCharacters[i];
    const x = width * character.x;
    const y = height * character.y;
    drawExploreNPCStage(i, x, y);
    drawExplorerCharacter(i, x, y, npcSize);
    fill(247, 235, 206);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.016, 12, 17));
    text(character.name, x, y + npcSize * 0.76);
    fill(205, 205, 231);
    textSize(constrain(width * 0.012, 10, 13));
    text(character.role, x, y + npcSize * 0.99);
    if (nearby && nearby.type === "npc" && nearby.index === i) {
      const pulse = 1 + sin(millis() * 0.006) * 0.08;
      fill(246, 220, 157, 65);
      circle(x, y - npcSize * 1.02, 30 * pulse);
      fill(255, 235, 182);
      textSize(20);
      text("✦", x, y - npcSize * 1.02);
      addMapTarget(x, y - npcSize * 1.02, 54, 44, "exploreInteract", i);
    }
  }

  drawExploreDreamStars(nearby);
  drawExploreTrail();
  drawExplorePlayer(explorePlayer.x, explorePlayer.y,
    constrain(min(width, height) * 0.1, 52, 78));
  drawExploreHud(nearby);
  drawExploreNotifications();
  if (exploreCodexOpen) drawDreamCodex();
  if (exploreConstellationPhase !== "idle") drawDreamConstellationSequence();
}

function drawDreamStarPlazaBackground() {
  const context = drawingContext;
  const gradient = context.createLinearGradient(0, 0, width * 0.82, height);
  gradient.addColorStop(0, "#07112f");
  gradient.addColorStop(0.52, "#1a1b50");
  gradient.addColorStop(1, "#080d2c");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);

  noStroke();
  for (let i = 0; i < 112; i++) {
    const x = (i * 197 + 31) % width;
    const y = ((i * 113 + 17) % 1000) / 1000 * height * 0.82;
    const twinkle = 0.45 + 0.55 * sin(millis() * (0.0012 + i % 4 * 0.00025) + i * 2.4);
    fill(i % 7 === 0 ? color(255, 225, 168, 70 + 150 * twinkle) :
      color(184, 203, 255, 45 + 150 * twinkle));
    circle(x, y, i % 13 === 0 ? 3.2 : 1 + twinkle * 1.2);
  }

  for (let i = 0; i < 3; i++) {
    const cycle = (millis() * 0.018 + i * width * 0.48) % (width + 120);
    const x = cycle - 60;
    const y = height * (0.18 + i * 0.15) - cycle * 0.12;
    if (y < height * 0.68) {
      stroke(219, 224, 255, 100);
      strokeWeight(1.2);
      line(x, y, x - 24, y + 13);
      noStroke();
      fill(255, 236, 190, 180);
      circle(x, y, 3);
    }
  }

  for (let i = 0; i < 5; i++) {
    const drift = sin(millis() * 0.00045 + i * 2.1) * width * 0.025;
    const x = width * (0.08 + i * 0.21) + drift;
    const y = height * (0.35 + (i % 3) * 0.08);
    drawPlazaFloatingIsland(x, y, width * (0.13 + i % 2 * 0.035),
      height * (0.035 + i % 2 * 0.012), i);
  }

  noStroke();
  for (let i = 0; i < 6; i++) {
    const x = ((millis() * (0.009 + i * 0.001) + i * 213) % (width + 160)) - 80;
    const y = height * (0.43 + (i % 3) * 0.12) + sin(millis() * 0.0006 + i) * 12;
    fill(141, 159, 235, 12);
    ellipse(x, y, width * 0.2, height * 0.035);
  }

  noFill();
  stroke(117, 153, 249, 30);
  strokeWeight(2);
  bezier(-width * 0.08, height * 0.9, width * 0.18, height * 0.66,
    width * 0.37, height * 0.96, width * 0.53, height * 0.79);
  stroke(244, 211, 151, 34);
  bezier(width * 0.45, height * 0.91, width * 0.63, height * 0.69,
    width * 0.79, height * 0.94, width * 1.08, height * 0.72);
  noStroke();

  for (let i = 0; i < 44; i++) {
    const x = (i * 173 + millis() * (0.012 + (i % 3) * 0.005)) % width;
    const y = height * (0.4 + ((i * 67) % 48) / 100) +
      sin(millis() * 0.001 + i) * 4;
    fill(i % 4 === 0 ? color(255, 225, 164, 75) : color(198, 193, 255, 55));
    circle(x, y, 1.3 + i % 3 * 0.45);
  }
}

function drawPlazaFloatingIsland(x, y, w, h, seed) {
  const bob = sin(millis() * 0.0008 + seed * 1.7) * h * 0.16;
  noStroke();
  fill(46, 50, 105, 105);
  ellipse(x, y + bob, w, h * 1.5);
  fill(65, 73, 139, 120);
  ellipse(x, y + bob - h * 0.18, w * 0.86, h);
  fill(125, 163, 206, 55);
  ellipse(x - w * 0.13, y + bob - h * 0.32, w * 0.26, h * 0.2);
  fill(255, 221, 160, 95);
  circle(x + w * 0.23, y + bob - h * 0.38, 2.4);
}

function drawDreamPlazaAltar() {
  const x = width * 0.5;
  const y = height * 0.65;
  const radius = min(width, height) * 0.105;
  const pulse = 0.5 + 0.5 * sin(millis() * 0.0015);
  noStroke();
  fill(118, 125, 228, 16 + pulse * 10);
  circle(x, y, radius * 3.1);
  fill(24, 31, 83, 205);
  ellipse(x, y + radius * 0.16, radius * 2.2, radius * 0.84);
  fill(46, 52, 111, 210);
  ellipse(x, y, radius * 1.92, radius * 0.7);
  noFill();
  for (let ring = 0; ring < 3; ring++) {
    stroke(ring === 1 ? color(255, 221, 158, 95) : color(142, 175, 255, 65));
    strokeWeight(ring === 1 ? 2 : 1.4);
    ellipse(x, y, radius * (1.25 + ring * 0.42), radius * (0.47 + ring * 0.16));
  }
  noStroke();
  fill(255, 224, 165, 100 + pulse * 85);
  drawStarShape(x, y - 2, radius * 0.22, radius * 0.1, 5);
  noFill();
  stroke(191, 201, 255, 90);
  strokeWeight(1);
  for (let i = 0; i < 8; i++) {
    const angle = TWO_PI * i / 8 + millis() * 0.00012;
    const orbitX = x + cos(angle) * radius * 0.73;
    const orbitY = y + sin(angle) * radius * 0.27;
    noStroke();
    fill(255, 224, 162, 85 + 60 * pulse);
    circle(orbitX, orbitY, 2.2);
  }
  if (exploreConstellationDiscovered) {
    drawDreamConstellation(x, y - radius * 0.2,
      min(width, height) * 0.78, 10, 0.8, 0);
  }
}

function drawDreamPlazaPortal() {
  const x = width * 0.9;
  const y = height * 0.49;
  const pulse = 0.5 + 0.5 * sin(millis() * 0.0012);
  const constellationAwake = exploreConstellationDiscovered;
  const canEnter = canEnterSealedJunction();
  noFill();
  stroke(constellationAwake ? color(255, 213, 139, 90 + pulse * 95) :
    color(107, 125, 223, 35 + pulse * 24));
  strokeWeight(constellationAwake ? 9 : 7);
  ellipse(x, y, min(width, height) * 0.1, min(width, height) * 0.16);
  stroke(constellationAwake ? color(255, 233, 178, 145 + pulse * 90) :
    color(170, 184, 255, 65 + pulse * 40));
  strokeWeight(2);
  ellipse(x, y, min(width, height) * 0.073, min(width, height) * 0.13);
  noStroke();
  fill(constellationAwake ? color(206, 164, 250, 80 + pulse * 55) :
    color(72, 81, 151, 45 + pulse * 25));
  ellipse(x, y, min(width, height) * 0.052, min(width, height) * 0.1);
  fill(canEnter ? color(255, 239, 191) :
    constellationAwake ? color(255, 222, 157) : color(236, 219, 177, 115 + pulse * 60));
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.011, 9, 13));
  text("封存路口", x, y + min(width, height) * 0.105);
}

function drawExploreNPCStage(index, x, y) {
  const t = millis() * 0.001;
  const scaleValue = min(width, height);
  if (index === 0) {
    for (let i = 0; i < 4; i++) {
      const side = i % 2 === 0 ? -1 : 1;
      const px = x + side * scaleValue * (0.045 + floor(i / 2) * 0.026);
      const py = y + scaleValue * (0.03 + floor(i / 2) * 0.02);
      fill(65, 157, 137, 95);
      ellipse(px, py, 12, 26);
      fill(171, 235, 184, 115);
      circle(px, py - 11, 3 + sin(t * 3 + i) * 1.2);
    }
    for (let i = 0; i < 5; i++) {
      const angle = t * 0.55 + i * TWO_PI / 5;
      fill(255, 236, 145, 105 + 90 * (0.5 + 0.5 * sin(t * 3 + i)));
      circle(x + cos(angle) * scaleValue * 0.07,
        y - scaleValue * 0.07 + sin(angle * 1.7) * scaleValue * 0.025, 3);
    }
  } else if (index === 1) {
    noFill();
    stroke(246, 211, 145, 95);
    strokeWeight(1.5);
    const orbit = scaleValue * 0.075;
    const angle = t * 0.35;
    ellipse(x + cos(angle) * orbit, y - scaleValue * 0.025,
      scaleValue * 0.035, scaleValue * 0.035);
    noStroke();
    fill(255, 220, 158, 130);
    circle(x + cos(angle) * orbit, y - scaleValue * 0.025, 4);
    fill(221, 190, 135, 80);
    circle(x + scaleValue * 0.07, y - scaleValue * 0.07, scaleValue * 0.05);
    fill(27, 35, 83, 230);
    circle(x + scaleValue * 0.07, y - scaleValue * 0.07, scaleValue * 0.04);
    stroke(255, 220, 153, 180);
    line(x + scaleValue * 0.07, y - scaleValue * 0.07,
      x + scaleValue * (0.07 + cos(t * 0.4) * 0.012),
      y - scaleValue * (0.07 + sin(t * 0.4) * 0.012));
    noStroke();
  } else {
    noFill();
    stroke(120, 214, 255, 78);
    strokeWeight(1);
    const orbit = scaleValue * 0.062;
    ellipse(x, y - scaleValue * 0.045, orbit * 2.4, orbit * 0.72);
    const angle = t * 0.7;
    noStroke();
    fill(161, 206, 255, 160);
    circle(x + cos(angle) * orbit, y - scaleValue * 0.045 +
      sin(angle) * orbit * 0.3, 5);
    fill(133, 109, 217, 115);
    circle(x, y - scaleValue * 0.045, scaleValue * 0.034);
    stroke(106, 225, 255, 100 + sin(t * 2) * 40);
    noFill();
    arc(x, y - scaleValue * 0.1, scaleValue * 0.12,
      scaleValue * 0.06, t * 0.7, t * 0.7 + PI * 0.8);
    noStroke();
  }
}

function drawExploreDreamStars(nearby) {
  for (let i = 0; i < dreamStarPlazaStars.length; i++) {
    if (exploreStarCollected[i]) continue;
    const point = dreamStarPlazaStars[i];
    const x = width * point.x;
    const y = height * point.y + sin(millis() * 0.0015 + i * 1.8) * 4;
    const close = nearby && nearby.type === "star" && nearby.index === i;
    const pulse = 0.84 + 0.16 * sin(millis() * 0.003 + i);
    const rotation = millis() * 0.0003 + i * 0.42;
    noStroke();
    fill(255, 218, 128, close ? 55 : 28);
    circle(x, y, (close ? 44 : 30) * pulse);
    push();
    translate(x, y);
    rotate(rotation);
    fill(255, close ? 242 : 221, close ? 173 : 136, close ? 255 : 220);
    drawStarShape(0, 0, (close ? 12 : 8) * pulse, (close ? 5.2 : 3.5) * pulse, 5);
    pop();
    for (let p = 0; p < 3; p++) {
      const angle = millis() * 0.0008 + i + p * TWO_PI / 3;
      fill(255, 229, 167, 80 + 95 * (0.5 + 0.5 * sin(millis() * 0.004 + i + p)));
      circle(x + cos(angle) * (13 + p * 2),
        y + sin(angle) * (9 + p * 1.5), 2);
    }
  }
  for (let i = exploreStarBursts.length - 1; i >= 0; i--) {
    const burst = exploreStarBursts[i];
    const progress = (millis() - burst.startedAt) / 950;
    if (progress >= 1) {
      exploreStarBursts.splice(i, 1);
      continue;
    }
    const radius = 8 + progress * min(width, height) * 0.08;
    noFill();
    stroke(255, 224, 153, 180 * (1 - progress));
    strokeWeight(2);
    circle(burst.x, burst.y, radius * 2);
    noStroke();
    for (let p = 0; p < 12; p++) {
      const angle = p * TWO_PI / 12 + burst.startedAt * 0.001;
      fill(255, 227, 159, 230 * (1 - progress));
      circle(burst.x + cos(angle) * radius,
        burst.y + sin(angle) * radius, 2 + (p % 3));
    }
  }
}

function drawExploreTrail() {
  for (let i = exploreTrailParticles.length - 1; i >= 0; i--) {
    const particle = exploreTrailParticles[i];
    const progress = (millis() - particle.startedAt) / 650;
    if (progress >= 1) {
      exploreTrailParticles.splice(i, 1);
      continue;
    }
    noStroke();
    fill(191, 205, 255, (1 - progress) * 110);
    circle(particle.x, particle.y + progress * 12, particle.size * (1 - progress * 0.6));
  }
}

function drawExploreNotifications() {
  const expiry = exploreNotificationUntil;
  const message = millis() < expiry ? exploreStarToastText : "";
  if (!message) return;
  const alpha = constrain(expiry - millis(), 0, 450) / 450;
  const boxW = min(width * 0.68, 500);
  const boxY = height * 0.18;
  noStroke();
  fill(15, 20, 54, 220 * alpha);
  roundedRect((width - boxW) / 2, boxY, boxW, 46, 15);
  stroke(245, 215, 156, 150 * alpha);
  noFill();
  roundedRect((width - boxW) / 2, boxY, boxW, 46, 15);
  noStroke();
  fill(255, 235, 193, 255 * alpha);
  drawCenteredTextInBox(message, width / 2, boxY + 23, boxW - 24, 36,
    constrain(width * 0.017, 13, 19));
}

function drawExploreHud(nearby) {
  const compact = width < 720 || height < 540;
  noStroke();
  fill(10, 17, 49, 226);
  const titleW = compact ? min(width * 0.54, 220) : min(width * 0.5, 290);
  const titleH = compact ? 62 : 70;
  roundedRect(14, 14, titleW, titleH, 15);
  stroke(147, 165, 239, 100);
  noFill();
  roundedRect(14, 14, titleW, titleH, 15);
  noStroke();
  fill(255, 231, 183);
  textAlign(LEFT, CENTER);
  textSize(compact ? 15 : constrain(width * 0.019, 14, 21));
  text("夢境星空廣場", 28, compact ? 34 : 38);
  fill(198, 208, 239);
  textSize(compact ? 10 : constrain(width * 0.012, 10, 14));
  const count = exploreStarCollected.filter(Boolean).length;
  const plazaHint = exploreConstellationDiscovered ?
    "星座甦醒，封存路口待開" :
    count === dreamStarTotal ?
      "十顆星已集齊，星座等待甦醒" :
      "廣場4顆・NPC完成各得2顆";
  text(plazaHint, 28, compact ? 52 : 64);

  const counterW = compact ? min(width * 0.48, 190) : min(width * 0.42, 206);
  const counterX = width - counterW - 14;
  noStroke();
  fill(10, 17, 49, 228);
  const counterY = compact ? (height < 540 ? 78 : 88) : 126;
  roundedRect(counterX, counterY, counterW, 42, 14);
  stroke(255, 220, 151, 125);
  noFill();
  roundedRect(counterX, counterY, counterW, 42, 14);
  noStroke();
  fill(255, 230, 169);
  textAlign(CENTER, CENTER);
  textSize(compact ? 12 : constrain(width * 0.017, 12, 18));
  text("✦ 夢境星星：" + count + " / 10", counterX + counterW / 2, counterY + 21);
  fill(213, 214, 238);
  textSize(compact ? 10 : constrain(width * 0.012, 10, 14));
  textAlign(RIGHT, CENTER);
  text("星光分數 " + exploreScore,
    width - 18, compact ? (height < 540 ? 131 : 143) : 188);

  const prompt = getExploreTargetPrompt(nearby);
  if (prompt) {
    const promptW = min(width * 0.68, 480);
    const promptY = compact ?
      (height < 540 ? height * 0.51 : height * 0.67) : height * 0.86;
    noStroke();
    fill(13, 18, 51, 230);
    roundedRect((width - promptW) / 2, promptY, promptW, 42, 14);
    stroke(240, 216, 162, 130);
    noFill();
    roundedRect((width - promptW) / 2, promptY, promptW, 42, 14);
    noStroke();
    fill(255, 237, 197);
    drawCenteredTextInBox(prompt, width / 2, promptY + 21,
      promptW - 24, 34, compact ? 12 : constrain(width * 0.015, 11, 16));
  }

  if (exploreConstellationPhase === "idle") {
    if (compact) {
      drawActionButton("返回地圖", 76,
        height < 540 ? 155 : 158, 118, 36, "exploreReturn");
    } else {
      drawActionButton("返回地圖", constrain(width * 0.09, 72, 120),
        height * 0.96, 130, 38, "exploreReturn");
    }
  }
  if (isTouchLayout()) {
    drawExploreTouchControls();
  } else {
    fill(220, 222, 243, 220);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.012, 10, 14));
    text("WASD / 方向鍵 移動　・　Shift 加速　・　E 互動／收集　・　Tab 夢境圖鑑",
      width * 0.58, height * 0.96);
  }
  textAlign(CENTER, CENTER);
}

function isTouchLayout() {
  return ("ontouchstart" in window) ||
    (navigator.maxTouchPoints && navigator.maxTouchPoints > 0) ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
}

function getExploreTouchLayout() {
  const scaleValue = constrain(min(width, height) * 0.13, 42, 66);
  return {
    joystickX: max(scaleValue + 12, width * 0.16),
    joystickY: height * 0.83,
    radius: scaleValue,
    interactX: width * 0.75,
    sprintX: width * 0.9,
    actionY: height * 0.83,
    codexX: width * 0.83,
    codexY: height * 0.94,
    buttonRadius: constrain(min(width, height) * 0.075, 27, 38)
  };
}

function drawExploreTouchControls() {
  if (exploreDialog || exploreCodexOpen ||
      exploreConstellationPhase !== "idle" || exploreTransition) return;
  const controls = getExploreTouchLayout();
  const maxRadius = controls.radius;
  const movementX = controls.joystickX + exploreTouchMovement.x * maxRadius;
  const movementY = controls.joystickY + exploreTouchMovement.y * maxRadius;

  noStroke();
  fill(12, 19, 51, 128);
  circle(controls.joystickX, controls.joystickY, maxRadius * 2);
  stroke(226, 216, 186, 115);
  strokeWeight(2);
  noFill();
  circle(controls.joystickX, controls.joystickY, maxRadius * 1.15);
  noStroke();
  fill(237, 217, 171, 190);
  circle(movementX, movementY, maxRadius * 0.74);

  drawTouchActionButton(controls.interactX, controls.actionY,
    controls.buttonRadius, "互動", true);
  drawTouchActionButton(controls.sprintX, controls.actionY,
    controls.buttonRadius, "加速", exploreTouchSprint);
  drawTouchActionButton(controls.codexX, controls.codexY,
    controls.buttonRadius * 0.78, "圖鑑", false);
}

function drawTouchActionButton(x, y, radius, label, active) {
  noStroke();
  fill(active ? color(255, 222, 157, 220) : color(16, 23, 58, 174));
  circle(x, y, radius * 2);
  stroke(245, 220, 168, 155);
  strokeWeight(1.5);
  noFill();
  circle(x, y, radius * 1.78);
  noStroke();
  fill(active ? color(49, 39, 62) : color(255, 237, 199));
  textAlign(CENTER, CENTER);
  textSize(max(11, radius * 0.42));
  text(label, x, y);
}

function explorePointerPosition(event) {
  const bounds = hiddenEndingCanvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * width / bounds.width,
    y: (event.clientY - bounds.top) * height / bounds.height
  };
}

function handleExploreTouchStart(event) {
  if (event.pointerType !== "touch" || scene !== "explore" ||
      !isTouchLayout() || exploreDialog || exploreCodexOpen ||
      exploreConstellationPhase !== "idle" || exploreTransition) return;
  const point = explorePointerPosition(event);
  const controls = getExploreTouchLayout();
  const distFromJoystick = dist(point.x, point.y,
    controls.joystickX, controls.joystickY);
  const actionRadius = controls.buttonRadius * 1.18;

  if (distFromJoystick <= controls.radius + 32 &&
      point.x < width * 0.38 && point.y > height * 0.66) {
    if (exploreTouchJoystickPointerId !== null) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    exploreTouchJoystickPointerId = event.pointerId;
    if (hiddenEndingCanvas.setPointerCapture) {
      hiddenEndingCanvas.setPointerCapture(event.pointerId);
    }
    updateExploreTouchMovement(point);
  } else if (dist(point.x, point.y, controls.interactX, controls.actionY) <= actionRadius) {
    event.preventDefault();
    event.stopPropagation();
    interactWithExploreTarget(getNearbyExploreTarget());
  } else if (dist(point.x, point.y, controls.sprintX, controls.actionY) <= actionRadius) {
    event.preventDefault();
    event.stopPropagation();
    if (exploreTouchSprintPointerId !== null) return;
    exploreTouchSprintPointerId = event.pointerId;
    exploreTouchSprint = true;
    if (hiddenEndingCanvas.setPointerCapture) {
      hiddenEndingCanvas.setPointerCapture(event.pointerId);
    }
  } else if (dist(point.x, point.y, controls.codexX, controls.codexY) <= actionRadius) {
    event.preventDefault();
    event.stopPropagation();
    exploreCodexOpen = true;
    sfxNearbyExploreTarget = "";
    playSFX("menuOpen");
  } else {
    return;
  }
  event.preventDefault();
  event.stopPropagation();
}

function updateExploreTouchMovement(point) {
  const controls = getExploreTouchLayout();
  let dx = (point.x - controls.joystickX) / controls.radius;
  let dy = (point.y - controls.joystickY) / controls.radius;
  const magnitude = Math.sqrt(dx * dx + dy * dy);
  if (magnitude < 0.16) {
    exploreTouchMovement.x = 0;
    exploreTouchMovement.y = 0;
    return;
  }
  if (magnitude > 1) {
    dx /= magnitude;
    dy /= magnitude;
  }
  exploreTouchMovement.x = dx;
  exploreTouchMovement.y = dy;
}

function handleExploreTouchMove(event) {
  if (event.pointerId === exploreTouchJoystickPointerId) {
    updateExploreTouchMovement(explorePointerPosition(event));
    event.preventDefault();
  }
}

function handleExploreTouchEnd(event) {
  let handled = false;
  if (event.pointerId === exploreTouchJoystickPointerId) {
    exploreTouchJoystickPointerId = null;
    exploreTouchMovement.x = 0;
    exploreTouchMovement.y = 0;
    handled = true;
  }
  if (event.pointerId === exploreTouchSprintPointerId) {
    exploreTouchSprintPointerId = null;
    exploreTouchSprint = false;
    handled = true;
  }
  if (handled && event.cancelable) event.preventDefault();
}

function getExploreTargetPrompt(target) {
  if (!target || exploreDialog || exploreCodexOpen ||
      exploreConstellationPhase !== "idle") return "";
  const actionPrompt = isTouchLayout() ? "點擊右側「互動」" : "按 E";
  if (target.type === "npc") return actionPrompt + "與" + explorerCharacters[target.index].name + "對話";
  if (target.type === "star") return actionPrompt + "收集夢境星星";
  if (target.type === "portal") {
    if (!areAllExplorerChallengesComplete()) return "完成三位挑戰，各獲得兩顆星";
    if (!exploreConstellationDiscovered) return "集齊廣場四星與六顆獎勵星";
    if (!allStationsCompleted()) return "完成四站任務，開啟封存路口";
    return canEnterSealedJunction() ? "按 E 通往封存路口" : "返回主地圖，等待路口回應";
  }
  return "";
}

function areAllExplorerChallengesComplete() {
  return explorerQuestions.every((questions, index) =>
    exploreProgress[index] && exploreProgress[index].length >= questions.length);
}

function grantExplorerChallengeStars(npcIndex) {
  const firstRewardIndex = dreamStarPlazaStars.length +
    npcIndex * explorerChallengeStarsPerNPC;
  const character = explorerCharacters[npcIndex];
  for (let i = 0; i < explorerChallengeStarsPerNPC; i++) {
    const starIndex = firstRewardIndex + i;
    if (exploreStarCollected[starIndex]) continue;
    exploreStarCollected[starIndex] = true;
    exploreStarBursts.push({
      x: width * character.x + (i === 0 ? -1 : 1) * min(width, height) * 0.025,
      y: height * character.y - min(width, height) * 0.045,
      startedAt: millis() + i * 120
    });
  }
}

function syncExplorerChallengeStars() {
  for (let npcIndex = 0; npcIndex < explorerQuestions.length; npcIndex++) {
    if (exploreProgress[npcIndex].length < explorerQuestions[npcIndex].length) continue;
    const firstRewardIndex = dreamStarPlazaStars.length +
      npcIndex * explorerChallengeStarsPerNPC;
    for (let i = 0; i < explorerChallengeStarsPerNPC; i++) {
      exploreStarCollected[firstRewardIndex + i] = true;
    }
  }
}

function maybeBeginDreamConstellation() {
  if (exploreStarCollected.every(Boolean) && areAllExplorerChallengesComplete() &&
      !exploreConstellationDiscovered) {
    beginDreamConstellation();
  }
}

function openExplorerNPC(npcIndex) {
  const character = explorerCharacters[npcIndex];
  if (!character) return;
  exploreMetCharacters[npcIndex] = true;
  const lineIndex = exploreNpcGreetingIndex[npcIndex] % character.greetings.length;
  const dialogueLine = character.greetings[lineIndex];
  exploreNpcGreetingIndex[npcIndex]++;
  exploreHintOpen = false;
  exploreDialog = {
    npcIndex,
    mode: exploreProgress[npcIndex].length === 2 ? "reward" : "intro",
    dialogueLine
  };
  saveExplorerProgress();
  playSFX("dialogOpen", { volume: 0.55, delay: 0.4 });
}

function interactWithExploreTarget(target) {
  if (!target || exploreDialog || exploreCodexOpen ||
      exploreConstellationPhase !== "idle") return;
  if (target.type === "npc") {
    openExplorerNPC(target.index);
  } else if (target.type === "star") {
    collectDreamStar(target.index);
  } else if (target.type === "portal") {
    if (canEnterSealedJunction()) {
      beginFifthStation();
      return;
    }
    const collectedCount = exploreStarCollected.filter(Boolean).length;
    if (!areAllExplorerChallengesComplete()) {
      exploreStarToastText = "完成三位守護者的挑戰，各可獲得兩顆星。";
    } else if (collectedCount < dreamStarTotal) {
      exploreStarToastText = "集齊廣場四顆星與三位守護者的六顆獎勵星，喚醒星座。";
    } else if (!exploreConstellationDiscovered) {
      exploreStarToastText = "夢境星座尚未甦醒，請完成星光連線。";
    } else if (!allStationsCompleted()) {
      exploreStarToastText = "星座已解鎖！完成四個站點後，才能通往封存路口。";
    } else {
      exploreStarToastText = "封存路口正在回應旅程，請先返回主地圖。";
    }
    explorePortalHintSeen = true;
    exploreNotificationUntil = millis() + 4200;
    saveExplorerProgress();
    playSFX("hiddenMystery");
  }
}

function collectDreamStar(index) {
  if (index < 0 || index >= dreamStarPlazaStars.length ||
      exploreStarCollected[index]) return;
  const point = dreamStarPlazaStars[index];
  exploreStarCollected[index] = true;
  exploreStarBursts.push({
    x: width * point.x,
    y: height * point.y,
    startedAt: millis()
  });
  exploreStarToastText = "獲得一顆夢境星星！";
  exploreNotificationUntil = millis() + 2400;
  explorePlayerCelebrateUntil = millis() + 820;
  saveExplorerProgress();
  playSFX("starCollect", { delay: 0.22 });
  maybeBeginDreamConstellation();
}

function beginDreamConstellation() {
  if (!areAllExplorerChallengesComplete() ||
      !exploreStarCollected.every(Boolean) || exploreConstellationDiscovered) return;
  exploreConstellationPhase = "gather";
  exploreConstellationStartedAt = millis();
  exploreConstellationLinksPlayed = 0;
  exploreConstellationFinalCuePlayed = false;
  exploreConstellationAchievementCuePlayed = false;
  exploreConstellationStoryStep = 0;
  exploreConstellationStoryStartedAt = 0;
  exploreConstellationMapStartedAt = 0;
  explorePlayer.x = width * 0.5;
  explorePlayer.y = height * 0.79;
  explorePlayer.walking = false;
  exploreMovementKeys = {};
  exploreDialog = null;
  exploreHintOpen = false;
  exploreNotificationUntil = 0;
  playSFX("magicTransition", { delay: 0.7 });
}

function drawDreamConstellationSequence() {
  const elapsed = millis() - exploreConstellationStartedAt;
  const centerX = width * 0.5;
  const centerY = height * 0.65;
  const radius = min(width, height) * 0.78;
  const gatheringDuration = 3400;
  const linkDuration = 360;
  const totalLinks = dreamConstellationNodes.length;
  const linkStart = gatheringDuration;
  const linkEnd = linkStart + linkDuration * totalLinks;
  if (exploreConstellationPhase === "story") {
    drawDreamConstellationStory(centerX, centerY, radius);
    return;
  }

  const darkness = constrain(map(elapsed, 0, 1300, 0, 150), 0, 150);
  noStroke();
  fill(4, 6, 25, darkness);
  rect(0, 0, width, height);

  if (elapsed < gatheringDuration) {
    for (let i = 0; i < dreamConstellationNodes.length; i++) {
      const start = getDreamStarOrigin(i);
      const destination = dreamConstellationNodes[i];
      const progress = constrain((elapsed - 180 - i * 150) / 1450, 0, 1);
      const eased = progress * progress * (3 - 2 * progress);
      const x = lerp(start.x, centerX + destination.x * radius, eased);
      const y = lerp(start.y, centerY + destination.y * radius, eased) -
        sin(progress * PI) * min(width, height) * 0.035;
      const alpha = constrain(map(elapsed, 0, 400, 0, 255), 0, 255);
      noStroke();
      fill(255, 226, 159, alpha * 0.28);
      circle(x, y, 34 + sin(millis() * 0.007 + i) * 4);
      fill(255, 234, 178, alpha);
      drawStarShape(x, y, 10, 4.2, 5);
    }
    return;
  }

  const linkProgress = constrain((elapsed - linkStart) / linkDuration, 0, totalLinks);
  const visibleLinks = floor(linkProgress);
  while (exploreConstellationLinksPlayed < visibleLinks) {
    playSFX("starLink", { pitchOffset: exploreConstellationLinksPlayed % 5 });
    exploreConstellationLinksPlayed++;
  }
  drawDreamConstellation(centerX, centerY, radius, visibleLinks,
    constrain(map(elapsed, linkStart, linkEnd, 0.35, 1), 0.35, 1),
    linkProgress - visibleLinks);

  if (elapsed >= linkEnd && !exploreConstellationFinalCuePlayed) {
    exploreConstellationFinalCuePlayed = true;
    playSFX("starComplete", { delay: 0.35 });
  }
  if (elapsed < linkEnd) return;

  drawDreamConstellation(centerX, centerY, radius, totalLinks, 1, 0);
  exploreConstellationPhase = "story";
  exploreConstellationStoryStep = 0;
  exploreConstellationStoryStartedAt = millis();
  playSFX("spiritAppear", { delay: 0.25 });
}

function drawDreamConstellationStory(centerX, centerY, radius) {
  const story = [
    { speaker: "星空", text: "原來……散落的星星，一直都在等待有人將它們重新連在一起。" },
    { speaker: "星空", text: "你發現了隱藏的夢境星座！" },
    { speaker: "星空", text: "有些秘密，只有願意停下腳步、仔細探索的人才能發現。" },
    { speaker: "星空", text: "獲得隱藏成就：星空的收藏家" },
    { speaker: "夢境精靈", text: "咦……這個圖案，我好像在哪裡看過。" },
    { speaker: "夢境精靈", text: "原來這些星星並不是普通的星星！" },
    { speaker: "夢境精靈", text: "很久以前，這片夢境星空曾經完整而明亮，但不知道從什麼時候開始，星星就散落在各個角落。" },
    { speaker: "夢境精靈", text: "它們一直在等待一位願意探索這個世界的人，將它們重新連在一起。" },
    { speaker: "夢境精靈", text: "而你，真的做到了！" },
    { speaker: "夢境精靈", text: "你知道嗎？這些星星其實一直都在指引方向。" },
    { speaker: "夢境精靈", text: "也許真正讓星空重新閃耀的，不是星星，而是願意探索未知的你。" },
    { speaker: "列車長", text: "看來，你已經找到屬於自己的方向了。" },
    { speaker: "列車長", text: "不過……我有一件事情，還沒有告訴你。" },
    { speaker: "列車長", text: "這趟旅程，其實還沒有真正結束。" },
    { speaker: "列車長", text: "你所找到的星座，除了指引方向，也指向了一個原本不存在的地方。" },
    { speaker: "列車長", text: "奇怪……這個站點原本不應該出現在地圖上。" },
    { speaker: "列車長", text: "難道，這才是這趟旅程真正想帶你前往的地方？" }
  ];
  const step = exploreConstellationStoryStep;
  if (step >= story.length) {
    completeDreamConstellation();
    return;
  }
  const entry = story[step];
  const typeElapsed = millis() - exploreConstellationStoryStartedAt;
  const visibleCharacters = min(entry.text.length, floor(typeElapsed / 28));
  const visibleText = entry.text.substring(0, visibleCharacters);

  if (step >= 14) {
    drawConstellationMapPreview();
    drawConductor(width * 0.9, height * 0.84,
      constrain(min(width, height) * 0.12, 58, 108));
  } else {
    const visibleLinks = dreamConstellationNodes.length;
    drawDreamConstellation(centerX, centerY, radius, visibleLinks, 1, 0);
    noStroke();
    fill(4, 6, 25, 115);
    rect(0, 0, width, height);
    if (step === 4 || step === 5 || step === 6 || step === 7 ||
        step === 8 || step === 9 || step === 10) {
      drawDreamSpirit(width * 0.24, height * 0.78,
        constrain(min(width, height) * 0.18, 92, 170), millis());
    }
    if (step >= 11) {
      drawConductor(width * 0.76, height * 0.77,
        constrain(min(width, height) * 0.17, 86, 154));
    }
  }

  const panelW = min(width * 0.84, 850);
  const panelH = constrain(height * 0.19, 110, 150);
  const panelY = height * 0.12;
  noStroke();
  fill(11, 16, 47, 235);
  roundedRect((width - panelW) / 2, panelY, panelW, panelH, 20);
  stroke(255, 220, 151, 190);
  strokeWeight(1.5);
  noFill();
  roundedRect((width - panelW) / 2, panelY, panelW, panelH, 20);
  noStroke();
  fill(255, 218, 147);
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.015, 11, 17));
  text(entry.speaker, width / 2 - panelW * 0.43, panelY + panelH * 0.25);
  fill(255, 239, 209);
  drawCenteredTextInBox(visibleText, width / 2, panelY + panelH * 0.62,
    panelW - 44, panelH * 0.56, constrain(width * 0.021, 14, 23));
  textAlign(CENTER, CENTER);

  if (step === 3) {
    drawDreamAchievementBadge(width / 2, panelY + panelH + 55);
    if (!exploreConstellationAchievementCuePlayed) {
      exploreConstellationAchievementCuePlayed = true;
      playSFX("badgeUnlock");
    }
  }
  if (step >= 11 && step < 15) {
    const constellation = dreamConstellationNodes.map(node => ({
      x: width * 0.5 + node.x * min(width, height) * 0.2,
      y: height * 0.76 + node.y * min(width, height) * 0.2
    }));
    noFill();
    stroke(255, 221, 151, 165);
    strokeWeight(2);
    for (let i = 0; i < constellation.length - 1; i++) {
      line(constellation[i].x, constellation[i].y,
        constellation[i + 1].x, constellation[i + 1].y);
    }
    noStroke();
  }

  if (visibleCharacters >= entry.text.length) {
    fill(228, 230, 246, 230);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.012, 10, 14));
    text("按 Enter 或點擊「繼續」", width / 2, height * 0.94);
    drawActionButton("繼續", width * 0.86, height * 0.91,
      constrain(width * 0.14, 112, 160), 42, "constellationContinue");
  }
}

function drawConstellationMapPreview() {
  const elapsed = millis() - exploreConstellationMapStartedAt;
  const reveal = constrain(elapsed / 1400, 0, 1);
  noStroke();
  fill(5, 7, 23, reveal * 246);
  rect(0, 0, width, height);
  for (let i = 0; i < 80; i++) {
    const x = (i * 131 + 37) % width;
    const y = (i * 79 + 19) % height;
    const pulse = 0.45 + 0.55 * sin(millis() * 0.002 + i);
    fill(222, 225, 255, reveal * (35 + pulse * 80));
    circle(x, y, 1 + pulse * 2);
  }

  const points = getMapPoints();
  noFill();
  stroke(239, 203, 133, reveal * 35);
  strokeWeight(constrain(width * 0.02, 10, 20));
  beginShape();
  curveVertex(points[0].x, points[0].y);
  for (let i = 0; i < 4; i++) curveVertex(points[i].x, points[i].y);
  curveVertex(points[3].x, points[3].y);
  endShape();
  stroke(255, 222, 153, reveal * 190);
  strokeWeight(2.5);
  beginShape();
  curveVertex(points[0].x, points[0].y);
  for (let i = 0; i < 4; i++) curveVertex(points[i].x, points[i].y);
  curveVertex(points[3].x, points[3].y);
  endShape();

  for (let i = 0; i < stations.length; i++) {
    const point = points[i];
    const station = stations[i];
    noStroke();
    fill(station.color[0], station.color[1], station.color[2], reveal * 42);
    circle(point.x, point.y, constrain(min(width, height) * 0.11, 55, 90));
    fill(58, 65, 103, reveal * 205);
    circle(point.x, point.y, constrain(min(width, height) * 0.065, 34, 54));
    fill(186, 190, 215, reveal * 205);
    textAlign(CENTER, CENTER);
    textSize(constrain(min(width, height) * 0.027, 17, 25));
    text(station.icon, point.x, point.y);
    const labelX = point.x < width * 0.5 ? point.x + width * 0.17 : point.x - width * 0.17;
    fill(16, 20, 49, reveal * 220);
    roundedRect(labelX - min(width * 0.15, 128), point.y - 22,
      min(width * 0.3, 256), 44, 12);
    fill(213, 216, 234, reveal * 215);
    textSize(constrain(width * 0.014, 10, 16));
    text(station.name, labelX, point.y);
  }

  const altar = { x: width * 0.5, y: height * 0.18 };
  const nodeRadius = min(width, height) * 0.065;
  const nodePoints = dreamConstellationNodes.map(node => ({
    x: altar.x + node.x * nodeRadius,
    y: altar.y + node.y * nodeRadius
  }));
  stroke(255, 222, 151, reveal * 220);
  strokeWeight(2);
  for (let i = 0; i < nodePoints.length; i++) {
    const start = nodePoints[i];
    const end = nodePoints[(i + 1) % nodePoints.length];
    line(start.x, start.y, end.x, end.y);
  }
  noStroke();
  for (const point of nodePoints) {
    fill(255, 225, 147, reveal * 220);
    drawStarShape(point.x, point.y, 5, 2, 5);
  }

  const finalPoint = points[4];
  const beamAlpha = reveal * constrain(map(elapsed, 400, 1800, 0, 210), 0, 210);
  stroke(255, 223, 151, beamAlpha);
  strokeWeight(2 + reveal * 2);
  line(altar.x, altar.y + nodeRadius, finalPoint.x, finalPoint.y);
  noStroke();
  fill(255, 216, 142, reveal * 55);
  circle(finalPoint.x, finalPoint.y, constrain(min(width, height) * 0.13, 65, 105));
  fill(114, 94, 150, reveal * 145);
  circle(finalPoint.x, finalPoint.y, constrain(min(width, height) * 0.065, 34, 54));
  fill(255, 226, 163, reveal * 235);
  textAlign(CENTER, CENTER);
  textSize(constrain(min(width, height) * 0.027, 17, 25));
  text("?", finalPoint.x, finalPoint.y);
  fill(255, 236, 196, reveal * 235);
  textSize(constrain(width * 0.014, 10, 16));
  text("第五站：不存在的終點站", width / 2, height * 0.5);
}

function advanceDreamConstellationStory() {
  if (exploreConstellationPhase !== "story") return;
  const story = [
    "原來……散落的星星，一直都在等待有人將它們重新連在一起。",
    "你發現了隱藏的夢境星座！",
    "有些秘密，只有願意停下腳步、仔細探索的人才能發現。",
    "獲得隱藏成就：星空的收藏家",
    "咦……這個圖案，我好像在哪裡看過。",
    "原來這些星星並不是普通的星星！",
    "很久以前，這片夢境星空曾經完整而明亮，但不知道從什麼時候開始，星星就散落在各個角落。",
    "它們一直在等待一位願意探索這個世界的人，將它們重新連在一起。",
    "而你，真的做到了！",
    "你知道嗎？這些星星其實一直都在指引方向。",
    "也許真正讓星空重新閃耀的，不是星星，而是願意探索未知的你。",
    "看來，你已經找到屬於自己的方向了。",
    "不過……我有一件事情，還沒有告訴你。",
    "這趟旅程，其實還沒有真正結束。",
    "你所找到的星座，除了指引方向，也指向了一個原本不存在的地方。",
    "奇怪……這個站點原本不應該出現在地圖上。",
    "難道，這才是這趟旅程真正想帶你前往的地方？"
  ];
  if (exploreConstellationStoryStep >= story.length) {
    completeDreamConstellation();
    return;
  }
  const entry = story[exploreConstellationStoryStep];
  const requiredTypingTime = entry.length * 28;
  if (millis() - exploreConstellationStoryStartedAt < requiredTypingTime) {
    playSFX("disabled");
    return;
  }
  exploreConstellationStoryStep++;
  exploreConstellationStoryStartedAt = millis();
  if (exploreConstellationStoryStep === 14) {
    exploreConstellationMapStartedAt = millis();
  }
  if (exploreConstellationStoryStep === 11) {
    playSFX("trainArrival");
    playSFX("conductorAppear", { delay: 0.35 });
  } else if (exploreConstellationStoryStep === 14) {
    playSFX("hiddenGlitch");
  } else if (exploreConstellationStoryStep === story.length) {
    completeDreamConstellation();
  } else if (exploreConstellationStoryStep >= 11) {
    playSFX("conductorSpeak");
  } else if (exploreConstellationStoryStep === 4) {
    playSFX("spiritAppear");
  } else {
    playSFX("dialogOpen");
  }
}

function completeDreamConstellation() {
  if (exploreConstellationPhase === "idle") return;
  if (!exploreConstellationFinalCuePlayed) playSFX("starComplete");
  if (!exploreConstellationAchievementCuePlayed) {
    playSFX("badgeUnlock", { delay: 0.35 });
  }
  exploreConstellationFinalCuePlayed = true;
  exploreConstellationAchievementCuePlayed = true;
  exploreConstellationPhase = "idle";
  exploreConstellationStoryStep = 0;
  exploreConstellationStoryStartedAt = 0;
  exploreConstellationMapStartedAt = 0;
  exploreConstellationDiscovered = true;
  exploreStarToastText = "隱藏成就已解鎖：星空的收藏家";
  exploreNotificationUntil = millis() + 3600;
  explorePlayerCelebrateUntil = millis() + 900;
  saveExplorerProgress();
}

function getDreamStarOrigin(index) {
  if (index < dreamStarPlazaStars.length) {
    return {
      x: width * dreamStarPlazaStars[index].x,
      y: height * dreamStarPlazaStars[index].y
    };
  }
  const rewardOffset = index - dreamStarPlazaStars.length;
  const npcIndex = floor(rewardOffset / explorerChallengeStarsPerNPC);
  const side = rewardOffset % explorerChallengeStarsPerNPC === 0 ? -1 : 1;
  const character = explorerCharacters[npcIndex];
  return {
    x: width * character.x + side * min(width, height) * 0.035,
    y: height * character.y - min(width, height) * 0.055
  };
}

function drawDreamConstellation(centerX, centerY, radius, visibleLinks, alpha, partialLink) {
  const nodes = dreamConstellationNodes.map((node) => ({
    x: centerX + node.x * radius,
    y: centerY + node.y * radius
  }));
  const links = nodes.map((node, index) => [node, nodes[(index + 1) % nodes.length]]);
  for (let i = 0; i < min(visibleLinks, links.length); i++) {
    const start = links[i][0];
    const end = links[i][1];
    stroke(255, 213, 122, 34 * alpha);
    strokeWeight(8);
    line(start.x, start.y, end.x, end.y);
    stroke(255, 230, 159, 220 * alpha);
    strokeWeight(2);
    line(start.x, start.y, end.x, end.y);
  }
  if (visibleLinks < links.length && visibleLinks >= 0 && partialLink > 0) {
    const start = links[visibleLinks][0];
    const end = links[visibleLinks][1];
    stroke(255, 230, 159, 210 * alpha);
    strokeWeight(2);
    line(start.x, start.y, lerp(start.x, end.x, partialLink),
      lerp(start.y, end.y, partialLink));
  }
  noStroke();
  const activeNodes = min(nodes.length, visibleLinks + (partialLink > 0 ? 1 : 0));
  for (let i = 0; i < activeNodes; i++) {
    fill(255, 225, 147, 45 * alpha);
    circle(nodes[i].x, nodes[i].y, 22);
    fill(255, 239, 191, 245 * alpha);
    drawStarShape(nodes[i].x, nodes[i].y, 6, 2.5, 5);
  }
}

function drawDreamAchievementBadge(x, y) {
  const pulse = 0.94 + sin(millis() * 0.006) * 0.06;
  noStroke();
  fill(255, 215, 121, 34);
  circle(x, y, 82 * pulse);
  fill(43, 42, 94, 240);
  circle(x, y, 56 * pulse);
  stroke(255, 221, 151, 210);
  strokeWeight(2);
  noFill();
  circle(x, y, 56 * pulse);
  noStroke();
  fill(255, 229, 163);
  drawStarShape(x, y, 19 * pulse, 8 * pulse, 5);
  fill(246, 232, 198);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.013, 10, 15));
  text("星空收藏家", x, y + 46);
}

function drawDreamCodex() {
  noStroke();
  fill(4, 6, 24, 205);
  rect(0, 0, width, height);
  const panelW = min(width * 0.88, 900);
  const panelH = height * 0.82;
  const panelX = (width - panelW) / 2;
  const panelY = height * 0.09;
  fill(13, 19, 53, 248);
  roundedRect(panelX, panelY, panelW, panelH, 24);
  stroke(195, 183, 238, 180);
  strokeWeight(1.5);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 24);
  noStroke();
  fill(255, 232, 187);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.032, 22, 34));
  text("夢境圖鑑", width / 2, panelY + 36);
  fill(193, 205, 239);
  textSize(constrain(width * 0.013, 10, 15));
  text("廣場的相遇與星光收藏", width / 2, panelY + 65);

  const cardGap = 12;
  const cardW = (panelW - 52 - cardGap * 2) / 3;
  const cardY = panelY + panelH * 0.15;
  for (let i = 0; i < explorerCharacters.length; i++) {
    const x = panelX + 26 + cardW / 2 + i * (cardW + cardGap);
    const completedCount = exploreProgress[i].length;
    fill(29, 37, 83, 225);
    roundedRect(x - cardW / 2, cardY, cardW, panelH * 0.14, 14);
    stroke(exploreMetCharacters[i] ? color(255, 220, 153, 170) :
      color(105, 117, 165, 100));
    noFill();
    roundedRect(x - cardW / 2, cardY, cardW, panelH * 0.14, 14);
    noStroke();
    fill(exploreMetCharacters[i] ? color(255, 231, 183) : color(155, 164, 197));
    textSize(constrain(width * 0.014, 11, 17));
    text(exploreMetCharacters[i] ? explorerCharacters[i].name : "尚未相遇",
      x, cardY + panelH * 0.045);
    fill(196, 207, 238);
    textSize(constrain(width * 0.011, 9, 13));
    const characterStatus = completedCount >= explorerQuestions[i].length ?
      "挑戰完成" : exploreMetCharacters[i] ?
        "挑戰進度 " + completedCount + " / " + explorerQuestions[i].length :
        "探索廣場尋找角色";
    text(exploreMetCharacters[i] ? characterStatus : "探索廣場尋找角色",
      x, cardY + panelH * 0.095);
  }

  const collectedCount = exploreStarCollected.filter(Boolean).length;
  fill(255, 230, 177);
  textSize(constrain(width * 0.018, 13, 20));
  text("夢境星星　" + collectedCount + " / " + dreamStarTotal,
    width / 2, panelY + panelH * 0.36);
  for (let i = 0; i < dreamStarTotal; i++) {
    const col = i % 5;
    const row = floor(i / 5);
    const x = panelX + panelW * (0.25 + col * 0.125);
    const y = panelY + panelH * (0.45 + row * 0.105);
    noStroke();
    fill(exploreStarCollected[i] ? color(255, 223, 145, 55) : color(7, 10, 29, 235));
    circle(x, y, 29);
    fill(exploreStarCollected[i] ? color(255, 230, 162) : color(76, 83, 121));
    drawStarShape(x, y, 9, 3.8, 5);
  }

  fill(exploreConstellationDiscovered ? color(255, 232, 185) : color(179, 190, 226));
  textSize(constrain(width * 0.014, 11, 16));
  const constellationLabel = exploreConstellationDiscovered ?
    "已解鎖：夢境星座　✦　成就：星空的收藏家" :
    collectedCount === dreamStarTotal ?
      "十顆星已集齊，星座即將甦醒" :
      "廣場可收集四顆；每位角色完成挑戰各得兩顆";
  drawCenteredTextInBox(constellationLabel, width / 2,
    panelY + panelH * 0.69, panelW - 30, 34,
    constrain(width * 0.014, 10, 16));
  if (exploreConstellationDiscovered) {
    drawDreamConstellation(panelX + panelW * 0.5,
      panelY + panelH * 0.79, min(panelW, panelH) * 0.62, 10, 0.9, 0);
    fill(217, 220, 239);
    textSize(constrain(width * 0.011, 9, 13));
    text("有些秘密，只有願意停下腳步、仔細探索的人才能發現。",
      width / 2, panelY + panelH * 0.88);
  }
  drawActionButton("關閉圖鑑", width / 2, panelY + panelH - 30,
    150, 40, "exploreCodexClose");
}

function updateExplorePlayer() {
  if (exploreDialog || exploreCodexOpen || exploreTransition ||
      exploreConstellationPhase !== "idle") {
    explorePlayer.walking = false;
    explorePlayer.sprinting = false;
    exploreTouchMovement.x = 0;
    exploreTouchMovement.y = 0;
    exploreTouchSprint = false;
    return;
  }
  if (!explorePlayer.x || !explorePlayer.y) {
    explorePlayer.x = width * 0.5;
    explorePlayer.y = height * 0.85;
  }
  let dx = 0;
  let dy = 0;
  if (isExploreMovementKeyDown(LEFT_ARROW, 65)) dx--;
  if (isExploreMovementKeyDown(RIGHT_ARROW, 68)) dx++;
  if (isExploreMovementKeyDown(UP_ARROW, 87)) dy--;
  if (isExploreMovementKeyDown(DOWN_ARROW, 83)) dy++;
  dx += exploreTouchMovement.x;
  dy += exploreTouchMovement.y;
  const moving = dx !== 0 || dy !== 0;
  if (!moving) {
    explorePlayer.walking = false;
    explorePlayer.sprinting = false;
    const nearby = getNearbyExploreTarget();
    if (nearby && nearby.type === "npc") {
      const character = explorerCharacters[nearby.index];
      const faceX = width * character.x - explorePlayer.x;
      const faceY = height * character.y - explorePlayer.y;
      if (abs(faceX) > abs(faceY)) explorePlayer.facing = faceX < 0 ? "left" : "right";
      else explorePlayer.facing = faceY < 0 ? "up" : "down";
    }
    return;
  }

  const length = Math.sqrt(dx * dx + dy * dy);
  dx /= length;
  dy /= length;
  const sprinting = exploreTouchSprint || keyIsDown(SHIFT) || keyIsDown(16);
  const normalSpeed = max(2.1, min(width, height) * 0.0032);
  const speed = normalSpeed * (sprinting ? 1.72 : 1);
  explorePlayer.sprinting = sprinting;
  const radius = min(width, height) * 0.026;
  const nextX = constrain(explorePlayer.x + dx * speed, 28, width - 28);
  const nextY = constrain(explorePlayer.y + dy * speed, height * 0.39, height * 0.9);
  let moved = false;
  if (!isExplorePositionBlocked(nextX, explorePlayer.y, radius)) {
    explorePlayer.x = nextX;
    moved = true;
  }
  if (!isExplorePositionBlocked(explorePlayer.x, nextY, radius)) {
    explorePlayer.y = nextY;
    moved = true;
  }
  explorePlayer.walking = moved;
  if (abs(dx) > abs(dy)) explorePlayer.facing = dx < 0 ? "left" : "right";
  else explorePlayer.facing = dy < 0 ? "up" : "down";
  if (moved && millis() - exploreLastTrailAt > (sprinting ? 55 : 110)) {
    exploreTrailParticles.push({
      x: explorePlayer.x + random(-5, 5),
      y: explorePlayer.y + random(-10, 1),
      size: random(1.5, 3.3),
      startedAt: millis()
    });
    if (exploreTrailParticles.length > 36) exploreTrailParticles.shift();
    exploreLastTrailAt = millis();
  }
}

function isExploreMovementKeyDown(arrowKeyCode, letterKeyCode) {
  return exploreMovementKeys[arrowKeyCode] === true ||
    exploreMovementKeys[letterKeyCode] === true ||
    keyIsDown(arrowKeyCode) || keyIsDown(letterKeyCode);
}

function isExploreMovementKey(keyCodeValue) {
  return keyCodeValue === LEFT_ARROW || keyCodeValue === RIGHT_ARROW ||
    keyCodeValue === UP_ARROW || keyCodeValue === DOWN_ARROW ||
    keyCodeValue === 65 || keyCodeValue === 68 ||
    keyCodeValue === 83 || keyCodeValue === 87;
}

function isExplorePositionBlocked(x, y, playerRadius) {
  const scaleValue = min(width, height);
  for (const character of explorerCharacters) {
    if (dist(x, y, width * character.x, height * character.y) <
        playerRadius + scaleValue * 0.043) return true;
  }
  if (dist(x, y, width * 0.5, height * 0.65) <
      playerRadius + scaleValue * 0.075) return true;
  if (dist(x, y, width * 0.9, height * 0.49) <
      playerRadius + scaleValue * 0.047) return true;
  return false;
}

function getNearbyExploreTarget() {
  if (!explorePlayer.x || !explorePlayer.y || exploreCodexOpen ||
      exploreDialog || exploreConstellationPhase !== "idle") return null;
  let nearest = null;
  let bestRatio = 1;
  for (let i = 0; i < dreamStarPlazaStars.length; i++) {
    if (exploreStarCollected[i]) continue;
    const point = dreamStarPlazaStars[i];
    const distance = dist(explorePlayer.x, explorePlayer.y,
      width * point.x, height * point.y);
    const ratio = distance / (min(width, height) * 0.09);
    if (ratio < bestRatio) {
      nearest = { type: "star", index: i };
      bestRatio = ratio;
    }
  }
  for (let i = 0; i < explorerCharacters.length; i++) {
    const character = explorerCharacters[i];
    const distance = dist(explorePlayer.x, explorePlayer.y,
      width * character.x, height * character.y);
    const ratio = distance / (min(width, height) * 0.115);
    if (ratio < bestRatio) {
      nearest = { type: "npc", index: i };
      bestRatio = ratio;
    }
  }
  const portalDistance = dist(explorePlayer.x, explorePlayer.y,
    width * 0.9, height * 0.49);
  const portalRatio = portalDistance / (min(width, height) * 0.105);
  if (portalRatio < bestRatio) nearest = { type: "portal", index: 0 };
  return nearest;
}

function getNearbyExplorer() {
  const target = getNearbyExploreTarget();
  return target && target.type === "npc" ? target.index : -1;
}

function drawExplorePlayer(x, y, size) {
  const facingTilt = explorePlayer.facing === "left" ? -0.035 :
    explorePlayer.facing === "right" ? 0.035 : 0;
  const celebrating = millis() < explorePlayerCelebrateUntil;
  const spin = celebrating ? map(explorePlayerCelebrateUntil - millis(),
    0, 900, TWO_PI, 0) : 0;
  push();
  translate(x, y + size * 0.55);
  rotate(facingTilt + spin);
  if (explorePlayer.facing === "left") scale(-1, 1);
  drawDreamSpirit(0, 0, size * 1.12, millis(), explorePlayer.walking);
  pop();
  const target = getNearbyExploreTarget();
  if (target && target.type === "star") {
    noStroke();
    fill(255, 226, 145, 85);
    circle(x, y - size * 0.32, size * 0.52);
    fill(255, 236, 176, 230);
    drawStarShape(x, y - size * 0.32, size * 0.13, size * 0.055, 5);
  }
}

function drawExplorerCharacter(index, x, y, size) {
  const bob = sin(millis() * 0.002 + index) * 3;
  push();
  translate(x, y + bob);
  scale(size / 100);
  noStroke();
  if (index === 0) {
    fill(115, 205, 177, 175);
    ellipse(-36, -4, 34, 18);
    ellipse(36, -4, 34, 18);
    fill(81, 151, 121);
    triangle(-22, 25, -5, 68, 0, 35);
    triangle(22, 25, 5, 68, 0, 35);
    fill(228, 185, 144);
    circle(0, -22, 39);
    fill(57, 98, 79);
    arc(0, -31, 45, 37, PI, TWO_PI, CHORD);
    fill(116, 190, 132);
    ellipse(-13, -47, 19, 9);
    ellipse(2, -51, 18, 9);
    fill(108, 188, 143);
    triangle(-20, 4, 20, 4, 0, 54);
    fill(255, 227, 181);
    circle(-7, -21, 3);
    circle(7, -21, 3);
    fill(235, 146, 151, 150);
    circle(-14, -13, 5);
    circle(14, -13, 5);
  } else if (index === 1) {
    fill(95, 78, 142);
    triangle(-27, -4, -17, -48, 0, -38);
    triangle(27, -4, 17, -48, 0, -38);
    fill(68, 58, 112);
    triangle(-28, 4, 28, 4, 0, 66);
    fill(231, 195, 160);
    circle(0, -23, 36);
    fill(94, 77, 134);
    arc(0, -31, 48, 45, PI, TWO_PI, CHORD);
    fill(249, 218, 147);
    circle(38, -7, 29);
    fill(74, 59, 104);
    circle(38, -7, 23);
    stroke(248, 218, 151);
    strokeWeight(2);
    line(38, -7, 38, -17);
    line(38, -7, 46, -3);
    noStroke();
    fill(255, 229, 184);
    circle(-7, -22, 3);
    circle(7, -22, 3);
  } else {
    fill(150, 195, 232, 90);
    ellipse(0, -23, 61, 58);
    fill(219, 232, 246);
    arc(0, -27, 47, 48, PI, TWO_PI, CHORD);
    fill(51, 90, 139);
    triangle(-26, 6, 26, 6, 0, 62);
    fill(120, 196, 220);
    roundedRect(-20, 0, 40, 38, 10);
    fill(236, 195, 162);
    circle(0, -21, 31);
    fill(255, 242, 214);
    roundedRect(28, -24, 28, 20, 5);
    stroke(100, 218, 241, 220);
    line(32, -20, 50, -20);
    line(32, -15, 44, -15);
    noStroke();
    fill(64, 87, 128);
    circle(-6, -21, 3);
    circle(6, -21, 3);
  }
  if (sin(millis() * 0.0031 + index * 2) > 0.97) {
    stroke(45, 54, 78);
    strokeWeight(2);
    line(-10, -22, -4, -22);
    line(4, -22, 10, -22);
  }
  pop();
}

function drawExploreDialog() {
  noStroke();
  fill(5, 8, 30, 190);
  rect(0, 0, width, height);
  const npcIndex = exploreDialog.npcIndex;
  const character = explorerCharacters[npcIndex];
  const panelW = min(width * 0.86, 700);
  const panelH = min(height * 0.76, 560);
  const panelX = (width - panelW) / 2;
  const panelY = (height - panelH) / 2;
  noStroke();
  fill(15, 20, 55, 248);
  roundedRect(panelX, panelY, panelW, panelH, 22);
  stroke(224, 197, 145, 165);
  strokeWeight(2);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 22);
  noStroke();

  textAlign(CENTER, CENTER);
  fill(249, 224, 172);
  textSize(constrain(width * 0.027, 20, 31));
  text(character.name, width / 2, panelY + panelH * 0.12);
  fill(210, 211, 235);
  textSize(constrain(width * 0.014, 11, 16));
  text(character.role, width / 2, panelY + panelH * 0.2);

  if (exploreDialog.mode === "intro") {
    drawCenteredTextInBox(
      exploreDialog.dialogueLine ||
        ["森林的秘密藏在每一片葉子與花朵裡，要一起找出線索嗎？",
          "歷史留下許多線索，讓我們從遺物和記錄中讀懂過去。",
          "歡迎來到星際研究站！一起用觀察與推理探索宇宙。"][npcIndex],
      width / 2, panelY + panelH * 0.43, panelW - 50, panelH * 0.2,
      constrain(width * 0.017, 13, 19)
    );
    if (width < 560) {
      const introButtonW = min(panelW * 0.64, 230);
      drawActionButton("開始挑戰", width / 2, panelY + panelH * 0.7,
        introButtonW, 42, "exploreStart");
      drawActionButton("稍後再來", width / 2, panelY + panelH * 0.82,
        introButtonW, 42, "exploreLater");
    } else {
      drawActionButton("開始挑戰", width * 0.38, panelY + panelH * 0.72, 152, 46, "exploreStart");
      drawActionButton("稍後再來", width * 0.62, panelY + panelH * 0.72, 152, 46, "exploreLater");
    }
  } else if (exploreDialog.mode === "quiz") {
    const question = explorerQuestions[npcIndex][exploreDialog.questionIndex];
    fill(246, 220, 165);
    textSize(constrain(width * 0.013, 10, 15));
    text("挑戰題　" + (exploreProgress[npcIndex].length + 1) + " / 2",
      width / 2, panelY + panelH * 0.27);
    noStroke();
    fill(25, 31, 73, 235);
    roundedRect(panelX + 20, panelY + panelH * 0.32, panelW - 40, panelH * 0.16, 14);
    fill(248, 241, 224);
    drawCenteredTextInBox(question.question, width / 2, panelY + panelH * 0.4,
      panelW - 58, panelH * 0.13, constrain(width * 0.016, 12, 18));
    const optionW = min(panelW * 0.43, 290);
    const optionH = constrain(height * 0.075, 40, 58);
    const optionXs = [panelX + panelW * 0.29, panelX + panelW * 0.71];
    for (let i = 0; i < question.choices.length; i++) {
      const x = optionXs[i % 2];
      const y = panelY + panelH * (i < 2 ? 0.57 : 0.69);
      drawExploreAnswerButton(question.choices[i], x, y, optionW, optionH, i);
    }
    if (exploreDialog.feedback) {
      fill(exploreDialog.correct ? color(194, 232, 198) : color(249, 214, 174));
      drawCenteredTextInBox(exploreDialog.feedback, width / 2, panelY + panelH * 0.79,
        panelW - 44, 42, constrain(width * 0.013, 10, 15));
    }
    drawActionButton("稍後再來", width * 0.25, panelY + panelH * 0.91, 132, 40, "exploreLater");
    drawActionButton("需要提示", width * 0.73, panelY + panelH * 0.91, 132, 40, "hintOpen");
    if (exploreHintOpen) drawExploreHint(question.hint);
  } else if (exploreDialog.mode === "result") {
    const question = explorerQuestions[npcIndex][exploreDialog.questionIndex];
    drawCenteredTextInBox(question.explanation, width / 2, panelY + panelH * 0.44,
      panelW - 56, panelH * 0.25, constrain(width * 0.017, 13, 19));
    fill(251, 224, 170);
    textSize(constrain(width * 0.015, 11, 17));
    text("+10 星光分數", width / 2, panelY + panelH * 0.64);
    if (exploreDialog.newStarReward) {
      fill(255, 230, 169);
      textSize(constrain(width * 0.013, 10, 15));
      text("挑戰完成！獲得 2 顆夢境星星", width / 2, panelY + panelH * 0.7);
    }
    drawActionButton(exploreProgress[npcIndex].length === 2 ? "領取獎勵" : "繼續挑戰",
      width / 2, panelY + panelH * 0.79, 170, 46, "exploreContinue");
    drawActionButton("稍後再來", width * 0.25, panelY + panelH * 0.92, 130, 38, "exploreLater");
  } else if (exploreDialog.mode === "reward") {
    drawCenteredTextInBox(exploreDialog.dialogueLine || "", width / 2,
      panelY + panelH * 0.31, panelW - 58, panelH * 0.15,
      constrain(width * 0.015, 11, 17));
    const rewardMessage = "兩道題目都完成了！" + character.reward +
      "在星光中閃耀，已加入你的探索紀念。" +
      (exploreDialog.newStarReward ? " 完成挑戰獲得兩顆夢境星星！" : "");
    drawCenteredTextInBox(rewardMessage, width / 2, panelY + panelH * 0.49,
      panelW - 58, panelH * 0.25, constrain(width * 0.018, 14, 20));
    drawRewardSparkles(width / 2, panelY + panelH * 0.65);
    drawActionButton("返回夢境大廳", width / 2, panelY + panelH * 0.8, 190, 46, "exploreLater");
  }
  drawStarGuide();
}

function drawExploreAnswerButton(label, x, y, w, h, index) {
  const hovered = mouseX >= x - w / 2 && mouseX <= x + w / 2 &&
    mouseY >= y - h / 2 && mouseY <= y + h / 2;
  noStroke();
  fill(hovered ? color(103, 101, 164, 235) : color(37, 43, 88, 235));
  roundedRect(x - w / 2, y - h / 2, w, h, 12);
  stroke(213, 192, 149, 125);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 12);
  noStroke();
  const badgeX = x - w / 2 + 23;
  const badgeSize = min(h * 0.58, 28);
  fill(255, 221, 151, hovered ? 245 : 210);
  circle(badgeX, y, badgeSize);
  fill(45, 43, 77);
  textAlign(CENTER, CENTER);
  textSize(constrain(badgeSize * 0.55, 11, 15));
  text(["A", "B", "C", "D"][index], badgeX, y);

  const contentWidth = max(40, w - 62);
  let fontSize = constrain(width * 0.013, 10, 15);
  let lines = wrapStory(label, contentWidth, fontSize);
  while (lines.length * fontSize * 1.3 > h - 8 && fontSize > 8) {
    fontSize--;
    lines = wrapStory(label, contentWidth, fontSize);
  }
  fill(246, 240, 222);
  drawCenteredTextInBox(label, x + 22, y, contentWidth, h - 8, fontSize);
  addMapTarget(x, y, w, h, "exploreAnswer", index);
}

function drawStarGuide() {
  const x = width * 0.93;
  const y = height * 0.91 + sin(millis() * 0.003) * 7;
  const pulse = 1 + sin(millis() * 0.005) * 0.08;
  noStroke();
  fill(255, 222, 130, 28);
  circle(x, y, 66 * pulse);
  fill(255, 221, 130, 225);
  drawStarShape(x, y, 25 * pulse, 11 * pulse, 5);
  fill(64, 56, 101);
  if (sin(millis() * 0.0027) > 0.985) {
    stroke(64, 56, 101);
    strokeWeight(1.5);
    line(x - 7, y, x - 3, y);
    line(x + 3, y, x + 7, y);
  } else {
    circle(x - 5, y - 1, 2.5);
    circle(x + 5, y - 1, 2.5);
  }
  noFill();
  stroke(64, 56, 101);
  strokeWeight(1.5);
  arc(x, y + 3, 8, 5, 0, PI);
  noStroke();
  fill(255, 243, 209);
  circle(x - 13, y - 15, 4);
  circle(x + 15, y - 7, 3);
}

function drawExploreHint(hint) {
  const panelW = min(width * 0.66, 420);
  const panelH = 112;
  const x = width - panelW - 16;
  const y = height - panelH - 78;
  noStroke();
  fill(24, 23, 67, 248);
  roundedRect(x, y, panelW, panelH, 16);
  stroke(255, 222, 142, 175);
  noFill();
  roundedRect(x, y, panelW, panelH, 16);
  noStroke();
  fill(255, 228, 164);
  textSize(constrain(width * 0.015, 11, 17));
  textAlign(LEFT, CENTER);
  text("星星嚮導的提示", x + 17, y + 24);
  fill(237, 233, 247);
  drawCenteredTextInBox(hint, x + panelW / 2, y + 65, panelW - 30, 54,
    constrain(width * 0.013, 10, 15));
  drawActionButton("關閉", x + panelW - 48, y + panelH - 17, 76, 30, "hintClose");
  textAlign(CENTER, CENTER);
}

function startExplorerQuestion(npcIndex) {
  const remaining = [];
  for (let i = 0; i < explorerQuestions[npcIndex].length; i++) {
    if (exploreProgress[npcIndex].indexOf(i) < 0) remaining.push(i);
  }
  if (remaining.length === 0) {
    exploreDialog = { npcIndex, mode: "reward" };
    return;
  }
  const questionIndex = random(remaining);
  exploreHintOpen = false;
  exploreDialog = { npcIndex, mode: "quiz", questionIndex, correct: false, feedback: "" };
  playSFX("questionPrompt");
}

function drawRewardSparkles(x, y) {
  for (let i = 0; i < 9; i++) {
    const angle = millis() * 0.001 + i * TWO_PI / 9;
    const radius = 26 + sin(millis() * 0.004 + i) * 7;
    fill(255, 224, 142, 180);
    circle(x + cos(angle) * radius, y + sin(angle) * radius, 3 + i % 3);
  }
}

function drawStarShape(x, y, outerRadius, innerRadius, points) {
  beginShape();
  for (let i = 0; i < points * 2; i++) {
    const angle = -HALF_PI + i * PI / points;
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    vertex(x + cos(angle) * radius, y + sin(angle) * radius);
  }
  endShape(CLOSE);
}

function beginExploreTransition(stationIndex) {
  exploreTransition = { startedAt: millis(), stationIndex, switched: false };
  ticketsOpen = false;
  journalOpen = false;
}

function updateExploreTransition() {
  if (!exploreTransition) return;
  const elapsed = millis() - exploreTransition.startedAt;
  if (!exploreTransition.switched && elapsed >= 2250) {
    const index = exploreTransition.stationIndex;
    if (index === 0) startForestMission();
    else if (index === 1) startHistoryMission();
    else if (index === 2) startPlanetMission();
    else if (index === 3) startFutureMission();
    exploreTransition.switched = true;
  }
  if (elapsed >= 3000) exploreTransition = null;
}

function drawExploreTransition() {
  const elapsed = millis() - exploreTransition.startedAt;
  const progress = constrain(elapsed / 3000, 0, 1);
  const travel = constrain(elapsed / 2250, 0, 1);
  const easedTravel = travel * travel * (3 - 2 * travel);
  const stationIndex = exploreTransition.stationIndex;
  const layerAlpha = 1 - constrain((progress - 0.82) / 0.18, 0, 1);

  push();
  drawingContext.globalAlpha = layerAlpha;
  drawTransitionWorld(stationIndex, progress);

  const trainX = lerp(-width * 0.44, width * 0.68, easedTravel);
  const trainScale = min(width * 0.46, height * 0.43) / 650;
  const trainY = height * 0.72 + sin(elapsed * 0.012) * 2;
  const headlightX = trainX + 310 * trainScale;
  const lightStrength = constrain(elapsed / 430, 0, 1) * (1 - constrain((elapsed - 2200) / 800, 0, 1));
  noStroke();
  fill(255, 228, 155, 25 + 40 * lightStrength);
  ellipse(headlightX + width * 0.1, trainY + 45 * trainScale,
    width * 0.28 * lightStrength, height * 0.15 * lightStrength);
  drawTrain(trainX, trainY, trainScale);

  const portalProgress = constrain((progress - 0.38) / 0.37, 0, 1);
  if (portalProgress > 0 && progress < 0.88) {
    const centerX = width * 0.77;
    const centerY = height * 0.44;
    const portalSize = min(width, height) * (0.06 + portalProgress * 0.62);
    for (let i = 4; i >= 0; i--) {
      noFill();
      stroke(195 + i * 10, 174 + i * 9, 255, (42 + i * 12) * (1 - portalProgress * 0.22));
      strokeWeight(2 + i * 1.2);
      ellipse(centerX, centerY, portalSize * (1.42 + i * 0.08),
        portalSize * (1.05 + i * 0.07));
    }
    noStroke();
    for (let i = 0; i < 26; i++) {
      const angle = i * 2.399 + millis() * 0.002;
      const radius = portalSize * (0.2 + ((i * 17) % 70) / 100);
      fill(255, 226, 164, 90 + i % 4 * 35);
      circle(centerX + cos(angle) * radius,
        centerY + sin(angle) * radius * 0.72, 2 + i % 3);
    }
  }

  if (progress > 0.77) {
    const arrivalAlpha = constrain((progress - 0.77) / 0.23, 0, 1) * 185;
    fill(7, 9, 31, arrivalAlpha);
    rect(0, 0, width, height);
    fill(255, 237, 190, min(245, arrivalAlpha + 45));
    drawCenteredTextInBox(stations[stationIndex].name, width / 2,
      height * 0.38, width * 0.86, height * 0.09,
      constrain(width * 0.04, 25, 44));
    drawCenteredTextInBox("夢境列車抵達　・　歡迎進入新的世界",
      width / 2, height * 0.45, width * 0.86, height * 0.07,
      constrain(width * 0.018, 13, 20));
  }
  pop();
  noStroke();
}

function drawTransitionWorld(stationIndex, progress) {
  const scroll = progress * width * 0.72;
  const horizon = height * 0.63;
  const skies = [
    [13, 29, 48], [31, 24, 48], [7, 14, 48], [19, 13, 48]
  ];
  noStroke();
  fill(skies[stationIndex][0], skies[stationIndex][1], skies[stationIndex][2]);
  rect(0, 0, width, height);

  for (let i = 0; i < 48; i++) {
    const x = (i * 197 + width * 0.11 - scroll * (0.12 + i % 3 * 0.06)) % width;
    const y = height * (0.06 + ((i * 71) % 47) / 100);
    const twinkle = 0.55 + 0.45 * sin(millis() * 0.004 + i);
    noStroke();
    fill(255, 227, 170, 95 + twinkle * 130);
    circle(x < 0 ? x + width : x, y, i % 5 === 0 ? 3 : 1.5);
  }

  if (stationIndex === 0) {
    noStroke();
    fill(54, 91, 87);
    ellipse(width * 0.2 - scroll * 0.16, horizon + height * 0.08,
      width * 0.8, height * 0.36);
    ellipse(width * 0.82 - scroll * 0.2, horizon + height * 0.12,
      width * 0.95, height * 0.42);
    fill(69, 119, 89);
    ellipse(width * 0.45 - scroll * 0.34, horizon + height * 0.23,
      width * 1.12, height * 0.55);
    fill(96, 142, 98);
    ellipse(width * 0.88 - scroll * 0.36, horizon + height * 0.24,
      width * 1.06, height * 0.53);
    for (let i = 0; i < 24; i++) {
      const x = (i * width / 18 - scroll * 0.62) % (width + 30);
      const flowerY = horizon + height * 0.18 + (i % 5) * 8;
      fill(i % 3 === 0 ? color(255, 218, 147, 215) : color(220, 199, 222, 200));
      circle(x < 0 ? x + width + 30 : x, flowerY, 5 + i % 3);
      fill(91, 144, 95);
      line(x < 0 ? x + width + 30 : x, flowerY + 3,
        x < 0 ? x + width + 30 : x, flowerY + 12);
    }
    fill(20, 33, 49, 175);
    for (let i = 0; i < 7; i++) {
      const x = (i * width / 5 - scroll * 0.25) % (width + 80);
      const treeX = x < 0 ? x + width + 80 : x;
      triangle(treeX - 29, horizon + 34, treeX, horizon - 75 - i % 3 * 15,
        treeX + 29, horizon + 34);
      rect(treeX - 4, horizon + 20, 8, 38);
    }
  } else if (stationIndex === 1) {
    noStroke();
    fill(63, 53, 69, 210);
    rect(0, horizon + 20, width, height - horizon);
    for (let i = 0; i < 7; i++) {
      const x = (i * width / 5 - scroll * 0.4) % (width + 160);
      const towerX = x < 0 ? x + width + 160 : x;
      const towerH = height * (0.15 + (i % 3) * 0.045);
      fill(i % 2 === 0 ? color(98, 75, 74, 230) : color(77, 67, 83, 235));
      rect(towerX - 31, horizon - towerH * 0.35, 62, towerH * 1.35);
      rect(towerX - 43, horizon - towerH * 0.35, 86, 12);
      triangle(towerX - 49, horizon - towerH * 0.35,
        towerX, horizon - towerH * 0.82, towerX + 49, horizon - towerH * 0.35);
      fill(237, 184, 120, 130);
      rect(towerX - 6, horizon - towerH * 0.12, 12, 24, 6, 6, 0, 0);
    }
    noFill();
    for (let i = 0; i < 5; i++) {
      stroke(231, 185, 132, 125 - i * 16);
      strokeWeight(2);
      const radius = min(width, height) * (0.09 + i * 0.045 + progress * 0.08);
      arc(width * 0.76, height * 0.38, radius * 2, radius * 2,
        millis() * 0.001 + i, millis() * 0.001 + i + PI * 1.55);
    }
  } else if (stationIndex === 2) {
    noStroke();
    fill(60, 74, 133, 95);
    circle(width * 0.76 - scroll * 0.08, height * 0.32,
      min(width, height) * 0.33);
    fill(153, 114, 191, 170);
    circle(width * 0.76 - scroll * 0.08, height * 0.32,
      min(width, height) * 0.27);
    fill(61, 43, 101, 140);
    ellipse(width * 0.76 - scroll * 0.08, height * 0.4,
      min(width, height) * 0.25, min(width, height) * 0.08);
    for (let i = 0; i < 6; i++) {
      noFill();
      stroke(132, 190, 255, 105);
      strokeWeight(2);
      const x = (i * width / 4 - scroll * 0.3) % (width + 100);
      ellipse(x < 0 ? x + width + 100 : x, height * (0.22 + i % 3 * 0.11),
        44 + i * 9, 20 + i * 4);
    }
    fill(132, 224, 248, 210);
    for (let i = 0; i < 4; i++) {
      const x = width * (0.18 + i * 0.19) - scroll * 0.5;
      circle((x % width + width) % width, height * (0.31 + i % 2 * 0.09), 3 + i % 2);
    }
  } else {
    noStroke();
    for (let i = 0; i < 13; i++) {
      const x = (i * width / 10 - scroll * 0.42) % (width + 120);
      const buildingX = x < 0 ? x + width + 120 : x;
      const buildingW = width * (0.07 + (i % 3) * 0.012);
      const buildingH = height * (0.15 + (i * 7 % 5) * 0.045);
      fill(i % 2 === 0 ? color(48, 57, 110, 235) : color(62, 42, 102, 235));
      rect(buildingX, horizon - buildingH, buildingW, buildingH);
      for (let row = 0; row < 4; row++) {
        fill(i % 2 === 0 ? color(95, 220, 240, 180) : color(218, 139, 255, 180));
        rect(buildingX + 8, horizon - buildingH + 12 + row * 20, 5, 8, 2);
        rect(buildingX + 23, horizon - buildingH + 12 + row * 20, 5, 8, 2);
      }
    }
    noFill();
    stroke(102, 215, 255, 90);
    strokeWeight(2);
    bezier(0, height * 0.32, width * 0.3, height * 0.22,
      width * 0.67, height * 0.42, width, height * 0.29);
  }

  noStroke();
  fill(19, 22, 48, 200);
  rect(0, height * 0.82, width, height * 0.18);
  stroke(239, 206, 145, 210);
  strokeWeight(3);
  line(0, height * 0.835, width, height * 0.835);
  line(0, height * 0.88, width, height * 0.88);
  stroke(194, 174, 139, 145);
  strokeWeight(2);
  for (let i = 0; i < 24; i++) {
    const x = (i * width / 12 - progress * width * 1.4) % (width + 40);
    const railX = x < 0 ? x + width + 40 : x;
    line(railX, height * 0.82, railX - 8, height * 0.9);
  }
  noStroke();
}

function loadExplorerProgress() {
  exploreStarCollected = Array(dreamStarTotal).fill(false);
  exploreMetCharacters = Array(explorerCharacters.length).fill(false);
  try {
    const saved = localStorage.getItem("dream-train-explorer-v1");
    if (!saved) return;
    const progress = JSON.parse(saved);
    if (!progress || typeof progress !== "object") return;
    if (Array.isArray(progress.completedQuestions)) {
      exploreProgress = explorerQuestions.map((questions, npcIndex) => {
        const savedQuestions = Array.isArray(progress.completedQuestions[npcIndex]) ?
          progress.completedQuestions[npcIndex] : [];
        return Array.from(new Set(savedQuestions.filter(index =>
          Number.isInteger(index) && index >= 0 && index < questions.length)));
      });
    }
    if (Array.isArray(progress.dreamStars)) {
      for (let index = 0; index < dreamStarPlazaStars.length; index++) {
        exploreStarCollected[index] = progress.dreamStars[index] === true;
      }
    }
    if (Array.isArray(progress.metCharacters)) {
      exploreMetCharacters = explorerCharacters.map((_, index) =>
        progress.metCharacters[index] === true);
    }
    syncExplorerChallengeStars();
    explorePortalHintSeen = progress.portalHintSeen === true;
    exploreConstellationDiscovered = progress.constellationDiscovered === true &&
      areAllExplorerChallengesComplete() && exploreStarCollected.every(Boolean);
    exploreScore = exploreProgress.reduce((total, questions) => total + questions.length * 10, 0);
  } catch (error) {
    console.warn("無法讀取夢境探索紀錄：", error);
  }
}

function saveExplorerProgress() {
  try {
    localStorage.setItem("dream-train-explorer-v1", JSON.stringify({
      completedQuestions: exploreProgress,
      score: exploreScore,
      dreamStars: exploreStarCollected,
      metCharacters: exploreMetCharacters,
      portalHintSeen: explorePortalHintSeen,
      constellationDiscovered: exploreConstellationDiscovered
    }));
  } catch (error) {
    console.warn("無法儲存夢境探索紀錄：", error);
  }
}

function loadStarPuzzleProgress() {
  try {
    const saved = localStorage.getItem("dream-train-star-puzzle-v1");
    if (!saved) return;
    const progress = JSON.parse(saved);
    if (!progress || !Array.isArray(progress.completedLevels)) return;
    const completed = new Set(progress.completedLevels.filter(index =>
      Number.isInteger(index) && index >= 0 && index < starPuzzleLevels.length));
    starPuzzleCompletedLevels = [];
    for (let i = 0; i < starPuzzleLevels.length && completed.has(i); i++) {
      starPuzzleCompletedLevels.push(i);
    }
    starPuzzleBadgeEarned = progress.badgeEarned === true ||
      starPuzzleCompletedLevels.length > 0;
  } catch (error) {
    console.warn("無法讀取星際知識解謎紀錄：", error);
  }
}

function saveStarPuzzleProgress() {
  try {
    localStorage.setItem("dream-train-star-puzzle-v1", JSON.stringify({
      completedLevels: starPuzzleCompletedLevels,
      badgeEarned: starPuzzleBadgeEarned
    }));
  } catch (error) {
    console.warn("無法儲存星際知識解謎紀錄：", error);
  }
}

function drawStation() {
  const station = stations[selectedStation];
  if (!station) {
    scene = "map";
    return;
  }
  const alreadyDone = completedStations.includes(selectedStation);
  const titleY = height * 0.09;
  textAlign(CENTER, CENTER);
  glowingText(station.name, width / 2, titleY, constrain(width * 0.038, 25, 42), color(248, 239, 218));
  fill(station.color[0], station.color[1], station.color[2]);
  textSize(constrain(width * 0.017, 13, 18));
  text(station.topic, width / 2, height * 0.16);

  const conductorSize = constrain(min(width, height) * 0.095, 55, 82);
  drawConductor(width * 0.85, height * 0.27, conductorSize);
  drawSpeechBubble(width * 0.45, height * 0.27, min(width * 0.62, 560), 54);
  fill(240, 235, 246);
  drawCenteredTextInBox(
    alreadyDone ? "這一站的知識已收入你的旅程，做得真棒！" : station.hint,
    width * 0.45, height * 0.27, min(width * 0.59, 530), 42,
    constrain(width * 0.014, 11, 16)
  );

  const questionX = width * 0.08;
  const questionY = height * 0.39;
  const questionW = width * 0.84;
  const questionH = height * 0.13;
  noStroke();
  fill(18, 22, 55, 210);
  roundedRect(questionX, questionY, questionW, questionH, 18);
  stroke(station.color[0], station.color[1], station.color[2], 130);
  noFill();
  roundedRect(questionX, questionY, questionW, questionH, 18);
  noStroke();
  fill(248, 241, 222);
  drawCenteredTextInBox(station.question, width / 2,
    questionY + questionH / 2, questionW - 36, questionH - 16,
    constrain(width * 0.019, 14, 21));

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.105, 50, 72);
  const optionXs = [width * 0.29, width * 0.71];
  const optionYs = [height * 0.61, height * 0.73];
  for (let i = 0; i < station.choices.length; i++) {
    const optionX = optionXs[i % 2];
    const optionY = optionYs[Math.floor(i / 2)];
    drawChoiceButton(station.choices[i], optionX, optionY, optionW, optionH, i);
  }

  if (answerFeedback) {
    fill(selectedAnswer === station.answer ? color(186, 226, 190) : color(244, 183, 174));
    textSize(constrain(width * 0.015, 12, 17));
    text(answerFeedback, width / 2, height * 0.84);
  }
  if (alreadyDone) {
    drawActionButton("返回夢境地圖", width / 2, height * 0.93, 210, 46, "map");
  } else if (selectedAnswer === station.answer) {
    drawActionButton("領取紀念車票", width / 2, height * 0.93, 220, 46, "claim");
  } else {
    drawActionButton("返回夢境地圖", width / 2, height * 0.93, 210, 46, "map");
  }
}

function drawForest() {
  drawForestBackground();
  if (forestPhase === "complete") {
    drawForestCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.017, 12, 18);
  const titleY = height * 0.055;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("第一站・奇幻森林", width / 2, titleY,
    titleSize, color(232, 247, 215));
  fill(247, 220, 159);
  textSize(subtitleSize);
  text("國中自然挑戰：森林生態", width / 2, subtitleY);

  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.09, 50, 70);
  const bubbleX = width / 2;
  const bubbleY = subtitleY + subtitleSize / 2 + 12 + bubbleH / 2;
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(241, 242, 226);
  drawCenteredTextInBox(
    "歡迎來到奇幻森林！一起用自然科學知識，探索森林生態的奧祕吧。",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.015, 11, 17)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = forestQuestions[forestQuestionIndex];
  const questionNumberY = max(height * 0.305, bubbleY + bubbleH / 2 + height * 0.025);
  fill(247, 220, 159);
  textSize(constrain(width * 0.014, 11, 16));
  text("第 " + (forestQuestionIndex + 1) + " 題 / " + forestQuestions.length, width / 2, questionNumberY);

  const panelX = width * 0.08;
  const panelY = max(height * 0.345, questionNumberY + height * 0.045);
  const panelW = width * 0.84;
  const panelH = height * 0.14;
  noStroke();
  fill(18, 35, 44, 225);
  roundedRect(panelX, panelY, panelW, panelH, 17);
  stroke(190, 218, 183, 135);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 17);
  noStroke();
  fill(244, 241, 220);
  drawCenteredTextInBox(
    question.question, width / 2, panelY + panelH / 2, panelW - 32, panelH - 16,
    constrain(width * 0.018, 13, 20)
  );

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.09, 52, 70);
  const optionXs = [width * 0.29, width * 0.71];
  const firstOptionY = max(height * 0.56, panelY + panelH + optionH / 2 + 12);
  const optionYs = [firstOptionY, max(height * 0.68, firstOptionY + optionH + 12)];
  for (let i = 0; i < question.choices.length; i++) {
    drawForestAnswerButton(
      ["A", "B", "C", "D"][i] + "．" + question.choices[i],
      optionXs[i % 2],
      optionYs[Math.floor(i / 2)],
      optionW,
      optionH,
      i
    );
  }

  if (forestMessage) {
    fill(forestAnswerCorrect ? color(196, 237, 191) : color(249, 216, 174));
    textSize(constrain(width * 0.014, 11, 16));
    const feedbackY = max(height * 0.79, optionYs[1] + optionH / 2 + 14);
    drawCenteredTextInBox(forestMessage, width / 2, feedbackY, width * 0.86, 38,
      constrain(width * 0.014, 11, 16));
  }
  const feedbackY = forestMessage ? max(height * 0.79, optionYs[1] + optionH / 2 + 14) : height * 0.79;
  const progressY = max(height * 0.855, feedbackY + 38);
  fill(222, 226, 211, 210);
  textSize(constrain(width * 0.012, 10, 14));
  text("答對即可解鎖下一題", width / 2, progressY);

  const buttonY = max(height * 0.94, progressY + height * 0.04);
  drawActionButton("返回地圖", width * 0.18, buttonY, 136, 42, "map");
  if (forestAnswerCorrect) {
    drawActionButton(
      forestQuestionIndex === forestQuestions.length - 1 ? "完成任務" : "下一題",
      width * 0.77, buttonY, 150, 42, "forestNext"
    );
  }
}

function drawForestBackground() {
  noStroke();
  fill(15, 50, 48, 150);
  rect(0, 0, width, height);
  fill(32, 82, 71, 155);
  ellipse(width * 0.15, height * 0.52, width * 0.72, height * 0.58);
  ellipse(width * 0.88, height * 0.5, width * 0.68, height * 0.62);
  fill(28, 91, 73, 185);
  ellipse(width * 0.5, height * 0.98, width * 1.4, height * 0.62);

  drawForestTree(width * 0.025, height * 0.6, 1.1, [55, 102, 76]);
  drawForestTree(width * 0.13, height * 0.57, 0.78, [65, 123, 86]);
  drawForestTree(width * 0.91, height * 0.58, 0.9, [60, 113, 79]);
  drawForestTree(width * 0.99, height * 0.63, 1.15, [49, 96, 71]);

  noFill();
  stroke(116, 208, 207, 100);
  strokeWeight(max(18, width * 0.035));
  beginShape();
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.48, height * 0.91);
  curveVertex(width * 0.43, height * 0.78);
  curveVertex(width * 0.55, height * 0.68);
  curveVertex(width * 0.55, height * 0.68);
  endShape();
  stroke(190, 245, 228, 90);
  strokeWeight(3);
  beginShape();
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.48, height * 0.91);
  curveVertex(width * 0.43, height * 0.78);
  curveVertex(width * 0.55, height * 0.68);
  curveVertex(width * 0.55, height * 0.68);
  endShape();
  noStroke();

  for (let i = 0; i < 13; i++) {
    const phase = millis() * 0.001 + i * 1.71;
    const x = width * (0.12 + ((i * 37) % 76) / 100) + sin(phase) * 8;
    const y = height * (0.27 + ((i * 23) % 48) / 100) + cos(phase * 0.8) * 9;
    fill(185, 255, 170, 20);
    circle(x, y, 15 + sin(phase) * 3);
    fill(219, 255, 175, 205);
    circle(x, y, 3.5);
  }
  drawForestAnimal(0, width * 0.1, height * 0.82, 34);
  drawForestAnimal(1, width * 0.58, height * 0.91, 30);
  drawForestAnimal(2, width * 0.89, height * 0.81, 32);
  drawForestFlower(width * 0.075, height * 0.9, 1);
  drawForestFlower(width * 0.94, height * 0.87, 0.85);
}

function drawForestTree(x, y, size, leafColor) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(79, 57, 56, 205);
  rect(-13, -110, 26, 132, 8);
  fill(118, 83, 66, 180);
  rect(-5, -103, 5, 96, 3);
  fill(leafColor[0], leafColor[1], leafColor[2], 225);
  circle(-30, -111, 63);
  circle(17, -128, 74);
  circle(42, -96, 57);
  circle(-2, -82, 64);
  fill(154, 198, 129, 95);
  circle(-22, -124, 17);
  circle(17, -146, 18);
  pop();
}

function drawForestFlower(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  stroke(130, 196, 123, 190);
  strokeWeight(3);
  line(0, 4, 0, 30);
  noStroke();
  fill(224, 169, 205, 220);
  for (let i = 0; i < 5; i++) {
    const angle = TWO_PI * i / 5;
    circle(cos(angle) * 8, sin(angle) * 8, 10);
  }
  fill(255, 223, 146);
  circle(0, 0, 8);
  pop();
}

function drawForestAnswerButton(label, x, y, w, h, index) {
  const question = forestQuestions[forestQuestionIndex];
  const selected = forestSelectedAnswer === index;
  const correct = forestAnswerCorrect && index === question.answer;
  noStroke();
  fill(correct ? color(67, 117, 78, 235) : color(18, 35, 44, 225));
  roundedRect(x - w / 2, y - h / 2, w, h, 17);
  stroke(correct ? color(200, 237, 177, 235) :
    selected ? color(247, 220, 148, 240) : color(190, 218, 183, 135));
  strokeWeight(selected ? 3 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 17);
  noStroke();
  fill(244, 239, 218);
  drawCenteredTextInBox(label, x, y, w - 24, h - 10, constrain(width * 0.014, 11, 16));
  if (!forestAnswerCorrect) addMapTarget(x, y, w, h, "forestAnswer", index);
}

function drawForestAnimal(index, x, y, size) {
  push();
  translate(x, y);
  scale(size / 100);
  noStroke();
  if (index === 0) {
    fill(111, 76, 62);
    ellipse(0, 27, 68, 51);
    circle(-22, -15, 28);
    circle(22, -15, 28);
    fill(151, 105, 80);
    circle(0, -4, 58);
    fill(241, 213, 180);
    ellipse(0, 8, 34, 24);
    fill(47, 42, 44);
    circle(-10, -5, 5);
    circle(10, -5, 5);
    ellipse(0, 6, 7, 5);
  } else if (index === 1) {
    fill(104, 189, 199);
    triangle(-27, 0, -55, -22, -55, 22);
    ellipse(0, 0, 67, 45);
    fill(147, 220, 216);
    triangle(-5, -16, 10, -34, 19, -13);
    fill(39, 54, 64);
    circle(18, -5, 6);
    stroke(223, 249, 226, 190);
    strokeWeight(3);
    line(5, -10, 8, 10);
    noStroke();
  } else {
    fill(119, 79, 60);
    ellipse(0, 26, 46, 54);
    circle(-23, -8, 27);
    circle(23, -8, 27);
    fill(178, 126, 91);
    circle(0, -7, 53);
    fill(243, 211, 170);
    ellipse(0, 4, 35, 29);
    fill(43, 42, 43);
    circle(-9, -10, 5);
    circle(9, -10, 5);
    arc(0, 6, 15, 10, 0, PI);
    stroke(119, 79, 60);
    strokeWeight(7);
    noFill();
    arc(23, 31, 28, 36, -HALF_PI, PI);
    noStroke();
  }
  pop();
}

function drawForestCompletion() {
  const elapsed = millis() - forestLeaveAt;
  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 48);
  glowingText("森林守護任務完成！", width / 2,
    getMissionCompletionTitleY(height * 0.16, titleSize),
    titleSize, color(238, 247, 213));
  fill(239, 240, 222);
  drawCenteredTextInBox("太棒了！三道國中自然挑戰全部通過。",
    width / 2, height * 0.24, width * 0.9, height * 0.06,
    constrain(width * 0.017, 12, 18));
  drawForestTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(222, 236, 206, 225);
  drawCenteredTextInBox("獲得第一張紀念車票　·　旅程日誌與進度已更新",
    width / 2, height * 0.59, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));
  fill(223, 224, 205, 220);
  drawCenteredTextInBox("列車長帶著大家，準備前往下一段旅程……",
    width / 2, height * 0.70, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  const trainScale = min(width * 0.38, height * 0.34) / 650;
  drawTrain(trainX, height * 0.84, trainScale);
  if (elapsed >= 4300) {
    scene = "map";
    forestPhase = "playing";
  }
}

function getMissionCompletionTitleY(baseY, titleSize) {
  const titleLift = min(76, height * 0.16);
  return max(titleSize / 2 + 8, baseY - titleLift);
}

function drawForestTicket(x, y, w, h) {
  noStroke();
  fill(27, 49, 49, 235);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(231, 210, 153, 215);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(107, 177, 123);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  drawForestTree(x - w * 0.31, y + h * 0.22, 0.36, [60, 123, 80]);
  fill(248, 239, 207);
  drawCenteredTextInBox("奇幻森林紀念車票", x + w * 0.175,
    y - h * 0.14, w * 0.59, h * 0.28,
    constrain(width * 0.02, 14, 22));
  fill(204, 225, 194);
  drawCenteredTextInBox("自然與生態・第一站收藏", x + w * 0.175,
    y + h * 0.16, w * 0.59, h * 0.26,
    constrain(width * 0.013, 10, 15));
}

function drawHistory() {
  drawHistoryBackground();
  if (historyPhase === "complete") {
    drawHistoryCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.016, 12, 17);
  const titleY = height * 0.06;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("第二站・時光古城", width / 2, titleY,
    titleSize, color(248, 226, 187));
  fill(224, 199, 157);
  textSize(subtitleSize);
  text("歷史與文化", width / 2, subtitleY);

  const bubbleX = width / 2;
  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.085, 46, 68);
  const bubbleY = subtitleY + subtitleSize / 2 + 14 + bubbleH / 2;
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(246, 235, 213);
  drawCenteredTextInBox(
    "歡迎來到時光古城！準備好搭乘時光機，探索過去的故事了嗎？",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.015, 11, 17)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = historyQuestions[historyQuestionIndex];
  const questionTitleSize = constrain(width * 0.016, 12, 18);
  const questionTitleY = max(height * 0.275,
    bubbleY + bubbleH / 2 + 18 + questionTitleSize / 2);
  fill(244, 215, 164);
  textSize(questionTitleSize);
  text(question.title, width / 2, questionTitleY);

  const promptW = width * 0.84;
  const promptH = constrain(height * 0.09, 52, 78);
  const promptY = max(height * 0.35,
    questionTitleY + questionTitleSize / 2 + 20 + promptH / 2);
  noStroke();
  fill(33, 30, 48, 225);
  roundedRect(width * 0.08, promptY - promptH / 2, promptW, promptH, 16);
  stroke(218, 183, 132, 140);
  noFill();
  roundedRect(width * 0.08, promptY - promptH / 2, promptW, promptH, 16);
  noStroke();
  fill(243, 234, 215);
  drawCenteredTextInBox(question.instruction, width / 2, promptY,
    promptW - 28, promptH - 12, constrain(width * 0.014, 11, 16));

  const sequenceShift = 76;
  const orderHeadingY = height * 0.435 + sequenceShift;
  fill(221, 211, 191);
  textSize(constrain(width * 0.012, 10, 14));
  text("依序排列（由早到晚）", width / 2, orderHeadingY);
  const slotW = min(width * 0.2, 190);
  const slotH = constrain(height * 0.09, 48, 68);
  const slotXs = [width * 0.14, width * 0.38, width * 0.62, width * 0.86];
  for (let i = 0; i < 4; i++) {
    drawHistoryOrderSlot(i, historySelectedOrder[i], slotXs[i],
      height * 0.485 + sequenceShift, slotW, slotH);
  }

  const eventW = width * 0.39;
  const eventH = constrain(height * 0.095, 58, 78);
  const eventXs = [width * 0.29, width * 0.71];
  const eventYs = [
    height * 0.605 + sequenceShift,
    height * 0.72 + sequenceShift
  ];
  for (let i = 0; i < historyChoiceOrder.length; i++) {
    const eventIndex = historyChoiceOrder[i];
    drawHistoryEventCard(
      question.events[eventIndex],
      eventIndex,
      eventXs[i % 2],
      eventYs[Math.floor(i / 2)],
      eventW,
      eventH
    );
  }

  const eventBottom = eventYs[1] + eventH / 2;
  const feedbackY = max(height * 0.825, eventBottom + 24);
  if (historyMessage) {
    fill(historyAnswerCorrect ? color(197, 232, 183) : color(249, 216, 174));
    drawCenteredTextInBox(historyMessage, width / 2, feedbackY,
      width * 0.86, 38, constrain(width * 0.013, 10, 15));
  }
  const statusY = max(height * 0.875, feedbackY + (historyMessage ? 30 : 0));
  const compactHistory = height < 700;
  if (!(compactHistory && historyMessage)) {
    fill(224, 218, 204, 215);
    textSize(constrain(width * 0.012, 10, 14));
    text("已選 " + historySelectedOrder.length + " / 4 個事件", width / 2, statusY);
  }

  const footerReferenceY = compactHistory && historyMessage ?
    feedbackY + 30 : statusY + 30;
  const controlsY = min(max(height * 0.94, footerReferenceY), height - 38);
  drawActionButton("返回地圖", width * 0.16, controlsY, min(width * 0.23, 150), 44, "map");
  if (historyAnswerCorrect) {
    drawActionButton(
      historyQuestionIndex === historyQuestions.length - 1 ? "完成任務" : "下一組",
      width * 0.84, controlsY, min(width * 0.23, 150), 44, "historyNext"
    );
  } else if (historySelectedOrder.length === 4) {
    drawActionButton("檢查順序", width * 0.84, controlsY, min(width * 0.23, 150), 44, "historyCheck");
  }
}

function drawHistoryBackground() {
  noStroke();
  fill(43, 35, 54, 165);
  rect(0, 0, width, height);
  fill(73, 54, 65, 160);
  ellipse(width * 0.14, height * 0.72, width * 0.8, height * 0.42);
  ellipse(width * 0.88, height * 0.73, width * 0.72, height * 0.4);
  fill(47, 42, 59, 220);
  rect(0, height * 0.69, width, height * 0.31);

  drawAncientBuilding(width * 0.11, height * 0.73, width * 0.2, height * 0.34, [102, 76, 72]);
  drawAncientBuilding(width * 0.34, height * 0.75, width * 0.17, height * 0.28, [92, 72, 75]);
  drawAncientBuilding(width * 0.66, height * 0.74, width * 0.19, height * 0.32, [103, 78, 70]);
  drawAncientBuilding(width * 0.91, height * 0.75, width * 0.18, height * 0.3, [83, 68, 75]);
  drawCastleTower(width * 0.025, height * 0.78, min(width, height) * 0.0039);
  drawCastleTower(width * 0.975, height * 0.78, min(width, height) * 0.0034);
  drawHistoryClock(width * 0.79, height * 0.43, min(width, height) * 0.07);
  drawHistoryBook(width * 0.13, height * 0.91, min(width, height) * 0.00115);
  drawHistoryArtifact(width * 0.88, height * 0.9, min(width, height) * 0.0007);

  for (let i = 0; i < 12; i++) {
    const phase = millis() * 0.0008 + i * 1.3;
    const x = width * (0.08 + ((i * 29) % 84) / 100) + sin(phase) * 7;
    const y = height * (0.25 + ((i * 19) % 48) / 100) + cos(phase) * 8;
    fill(248, 208, 143, 28);
    circle(x, y, 13);
    fill(255, 224, 166, 175);
    circle(x, y, 2.5);
  }
}

function drawAncientBuilding(x, baseY, buildingW, buildingH, stoneColor) {
  push();
  translate(x, baseY);
  scale(buildingW / 100, buildingH / 100);
  noStroke();
  fill(stoneColor[0], stoneColor[1], stoneColor[2], 225);
  rect(-42, -88, 84, 88, 3);
  fill(stoneColor[0] + 15, stoneColor[1] + 12, stoneColor[2] + 10, 230);
  triangle(-49, -86, 0, -112, 49, -86);
  rect(-47, -88, 94, 8, 2);
  fill(44, 37, 52, 220);
  for (let i = 0; i < 3; i++) {
    rect(-29 + i * 21, -64, 10, 22, 5, 5, 0, 0);
    rect(-29 + i * 21, -31, 10, 22, 5, 5, 0, 0);
  }
  strokeWeight(1);
  fill(190, 145, 105, 75);
  stroke(190, 145, 105, 75);
  line(-35, -79, 35, -79);
  noStroke();
  pop();
}

function drawCastleTower(x, baseY, size) {
  push();
  translate(x, baseY);
  scale(size);
  noStroke();
  fill(83, 66, 73, 235);
  rect(-30, -115, 60, 115);
  rect(-38, -123, 76, 12);
  for (let i = 0; i < 5; i++) rect(-34 + i * 17, -132, 9, 12);
  fill(123, 87, 80, 225);
  triangle(-35, -120, 0, -168, 35, -120);
  fill(245, 204, 139, 190);
  rect(-5, -101, 10, 29, 5, 5, 0, 0);
  circle(0, -150, 5);
  pop();
}

function drawHistoryClock(x, y, size) {
  noStroke();
  fill(242, 200, 136, 35);
  circle(x, y, size * 2.2);
  fill(220, 183, 130, 235);
  circle(x, y, size * 1.6);
  fill(56, 46, 62, 245);
  circle(x, y, size * 1.36);
  stroke(242, 214, 163, 205);
  strokeWeight(max(1, size * 0.035));
  for (let i = 0; i < 12; i++) {
    const angle = TWO_PI * i / 12;
    const inner = size * 0.55;
    const outer = size * 0.62;
    line(x + cos(angle) * inner, y + sin(angle) * inner,
      x + cos(angle) * outer, y + sin(angle) * outer);
  }
  strokeWeight(max(1, size * 0.055));
  line(x, y, x, y - size * 0.34);
  line(x, y, x + size * 0.28, y + size * 0.12);
  noStroke();
  fill(250, 220, 161);
  circle(x, y, size * 0.1);
}

function drawHistoryBook(x, y, size) {
  push();
  translate(x, y);
  rotate(-0.14);
  scale(size);
  noStroke();
  fill(54, 39, 54, 220);
  quad(-52, -25, -4, -31, -4, 25, -52, 20);
  fill(222, 194, 146, 230);
  quad(-47, -22, -7, -27, -7, 18, -47, 14);
  fill(126, 67, 68, 235);
  quad(4, -31, 52, -24, 52, 20, 4, 25);
  fill(227, 205, 159, 235);
  quad(8, -27, 47, -21, 47, 14, 8, 18);
  stroke(148, 106, 77, 165);
  strokeWeight(1.5);
  line(0, -27, 0, 26);
  for (let i = 0; i < 3; i++) {
    line(-40, -12 + i * 8, -15, -15 + i * 8);
    line(15, -15 + i * 8, 40, -12 + i * 8);
  }
  pop();
}

function drawHistoryArtifact(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(190, 142, 94, 235);
  ellipse(0, 0, 43, 57);
  rect(-13, -31, 26, 13, 4);
  ellipse(0, -30, 26, 8);
  fill(90, 62, 64, 220);
  ellipse(0, 3, 28, 33);
  fill(224, 186, 128, 200);
  ellipse(0, 3, 10, 19);
  fill(190, 142, 94, 235);
  ellipse(-23, -8, 12, 21);
  ellipse(23, -8, 12, 21);
  pop();
}

function drawHistoryOrderSlot(position, eventIndex, x, y, w, h) {
  noStroke();
  fill(eventIndex === undefined ? color(39, 34, 50, 205) : color(92, 69, 65, 235));
  roundedRect(x - w / 2, y - h / 2, w, h, 12);
  stroke(eventIndex === undefined ? color(197, 173, 139, 115) : color(240, 203, 143, 200));
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 12);
  noStroke();
  fill(243, 221, 180);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.011, 9, 13));
  text("第 " + (position + 1) + " 順位", x, y - h * 0.27);
  const label = eventIndex === undefined ? "待排序" :
    Array.from(historyQuestions[historyQuestionIndex].events[eventIndex]).slice(0, 6).join("") + "…";
  fill(eventIndex === undefined ? color(162, 155, 151) : color(255, 240, 210));
  drawCenteredTextInBox(label, x, y + h * 0.12, w - 10, h * 0.4,
    constrain(width * 0.011, 9, 13));
}

function drawHistoryEventCard(label, eventIndex, x, y, w, h) {
  const orderIndex = historySelectedOrder.indexOf(eventIndex);
  noStroke();
  fill(orderIndex >= 0 ? color(93, 70, 65, 238) : color(34, 32, 49, 230));
  roundedRect(x - w / 2, y - h / 2, w, h, 15);
  stroke(orderIndex >= 0 ? color(245, 208, 145, 220) : color(210, 181, 139, 120));
  strokeWeight(orderIndex >= 0 ? 2 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 15);
  noStroke();
  fill(245, 236, 214);
  const content = orderIndex >= 0 ? (orderIndex + 1) + ". " + label : label;
  drawCenteredTextInBox(content, x, y, w - 24, h - 12,
    constrain(width * 0.013, 10, 15));
  if (!historyAnswerCorrect) addMapTarget(x, y, w, h, "historyEvent", eventIndex);
}

function drawHistoryCompletion() {
  const elapsed = millis() - historyLeaveAt;
  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 48);
  glowingText("時光古城任務完成！", width / 2,
    getMissionCompletionTitleY(height * 0.16, titleSize),
    titleSize, color(248, 228, 190));
  fill(242, 233, 214);
  drawCenteredTextInBox("三組歷史時序挑戰全部完成，做得真好！",
    width / 2, height * 0.24, width * 0.9, height * 0.06,
    constrain(width * 0.017, 12, 18));
  drawHistoryTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(226, 212, 188, 225);
  drawCenteredTextInBox("第二張紀念車票已收藏　·　旅程日誌與進度已更新",
    width / 2, height * 0.59, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));
  fill(232, 222, 203, 220);
  drawCenteredTextInBox("列車長正帶你前往下一段未知旅程……",
    width / 2, height * 0.70, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  drawTrain(trainX, height * 0.84, min(width * 0.38, height * 0.34) / 650);
  if (elapsed >= 4300) {
    scene = "map";
    historyPhase = "playing";
  }
}

function drawHistoryTicket(x, y, w, h) {
  noStroke();
  fill(47, 38, 51, 240);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(235, 199, 142, 220);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(190, 142, 94);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  fill(84, 58, 62);
  circle(x - w * 0.31, y, min(w, h) * 0.42);
  fill(246, 216, 160);
  textAlign(CENTER, CENTER);
  textSize(min(w, h) * 0.25);
  text("⌂", x - w * 0.31, y);
  fill(249, 237, 211);
  drawCenteredTextInBox("時光古城紀念車票", x + w * 0.175,
    y - h * 0.14, w * 0.59, h * 0.28,
    constrain(width * 0.02, 14, 22));
  fill(220, 194, 155);
  drawCenteredTextInBox("歷史與文化・第二站收藏", x + w * 0.175,
    y + h * 0.16, w * 0.59, h * 0.26,
    constrain(width * 0.013, 10, 15));
}

function drawPlanet() {
  drawPlanetBackground();
  if (planetPhase === "complete") {
    drawPlanetCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.016, 12, 17);
  const titleY = height * 0.06;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 42;
  glowingText("第三站・知識星球", width / 2, titleY,
    titleSize, color(221, 237, 255));
  fill(180, 209, 245);
  textSize(subtitleSize);
  text("科學與生活", width / 2, subtitleY);

  const bubbleX = width / 2;
  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.085, 46, 68);
  const bubbleY = max(height * 0.19, subtitleY + subtitleSize / 2 + 14 + bubbleH / 2);
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(231, 240, 252);
  drawCenteredTextInBox(
    "歡迎來到知識星球！宇宙中藏著許多有趣的科學秘密，讓我們一起探索吧！",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.015, 11, 17)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = planetQuestions[planetQuestionIndex];
  const questionLabelY = max(height * 0.305, bubbleY + bubbleH / 2 + 24);
  fill(210, 224, 251);
  textSize(constrain(width * 0.014, 11, 16));
  text("生活科學挑戰　第 " + (planetQuestionIndex + 1) + " / " + planetQuestions.length,
    width / 2, questionLabelY);

  const panelX = width * 0.08;
  const panelY = max(height * 0.345, questionLabelY + 34);
  const panelW = width * 0.84;
  const panelH = height * 0.14;
  noStroke();
  fill(17, 26, 62, 225);
  roundedRect(panelX, panelY, panelW, panelH, 17);
  stroke(145, 183, 238, 140);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 17);
  noStroke();
  fill(244, 241, 231);
  drawCenteredTextInBox(question.question, width / 2, panelY + panelH / 2,
    panelW - 32, panelH - 16, constrain(width * 0.018, 13, 20));

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.09, 52, 70);
  const optionXs = [width * 0.29, width * 0.71];
  const firstOptionY = max(height * 0.56, panelY + panelH / 2 + optionH / 2 + 10);
  const optionGap = max(height * 0.1, optionH + 10);
  const optionOffsetY = min(76, max(0, (height - 600) * 0.45));
  const optionYs = [
    firstOptionY + optionOffsetY,
    firstOptionY + optionGap + optionOffsetY
  ];
  for (let i = 0; i < question.choices.length; i++) {
    drawPlanetAnswerButton(
      ["A", "B", "C", "D"][i] + "．" + question.choices[i],
      optionXs[i % 2],
      optionYs[Math.floor(i / 2)],
      optionW,
      optionH,
      i
    );
  }

  if (planetMessage) {
    fill(planetAnswerCorrect ? color(196, 232, 212) : color(249, 216, 174));
    const feedbackY = max(height * 0.79, optionYs[1] + optionH / 2 + 14);
    drawCenteredTextInBox(planetMessage, width / 2, feedbackY,
      width * 0.86, 38, constrain(width * 0.014, 11, 16));
  }
  fill(212, 224, 245, 220);
  textSize(constrain(width * 0.012, 10, 14));
  const feedbackY = planetMessage ?
    max(height * 0.79, optionYs[1] + optionH / 2 + 14) : 0;
  const progressY = max(height * 0.855,
    feedbackY ? feedbackY + 28 : optionYs[1] + optionH / 2 + 14);
  text("答對即可解鎖下一題", width / 2, progressY);

  const actionY = max(height * 0.94, progressY + 30);
  drawActionButton("返回地圖", width * 0.18, actionY, 136, 42, "map");
  if (planetAnswerCorrect) {
    drawActionButton(
      planetQuestionIndex === planetQuestions.length - 1 ? "完成任務" : "下一題",
      width * 0.77, actionY, 150, 42, "planetNext"
    );
  }
  drawStarPuzzlePortal(bubbleY, bubbleH);
}

function drawPlanetBackground() {
  noStroke();
  fill(10, 17, 60, 170);
  rect(0, 0, width, height);
  drawSpacePlanet(width * 0.1, height * 0.42, min(width, height) * 0.12, [91, 132, 205]);
  drawSpacePlanet(width * 0.87, height * 0.62, min(width, height) * 0.09, [151, 103, 194]);
  drawSpacecraft(width * 0.12, height * 0.78, min(width, height) * 0.00115);
  drawSpaceLab(width * 0.89, height * 0.82, min(width, height) * 0.0009);
  drawSpaceCreature(width * 0.92, height * 0.42, min(width, height) * 0.00062);

  for (let i = 0; i < 10; i++) {
    const phase = millis() * 0.0009 + i * 1.37;
    const x = width * (0.18 + ((i * 31) % 70) / 100) + sin(phase) * 9;
    const y = height * (0.3 + ((i * 17) % 53) / 100) + cos(phase) * 8;
    fill(158, 194, 255, 24);
    circle(x, y, 14);
    fill(220, 235, 255, 190);
    circle(x, y, 2.5);
  }
}

function drawStarPuzzlePortal(bubbleY, bubbleH) {
  const radius = constrain(min(width, height) * 0.04, 20, 34);
  const x = width * 0.89;
  const y = max(height * 0.23, bubbleY + bubbleH / 2 + radius + 2);
  const hovered = dist(mouseX, mouseY, x, y) < radius * 1.4;
  const pulse = 0.5 + 0.5 * sin(millis() * 0.0022);

  push();
  translate(x, y);
  noStroke();
  fill(88, 140, 255, 18 + pulse * 17);
  circle(0, 0, radius * (3.3 + pulse * 0.25));
  fill(173, 131, 255, 28 + pulse * 24);
  circle(0, 0, radius * 2.45);
  noFill();
  stroke(154, 197, 255, 130 + pulse * 95);
  strokeWeight(2);
  ellipse(0, 0, radius * 2.25, radius * 1.48);
  push();
  rotate(-millis() * 0.00045);
  stroke(255, 220, 157, 145 + pulse * 80);
  ellipse(0, 0, radius * 1.65, radius * 2.15);
  pop();
  noStroke();
  fill(28, 43, 107, 235);
  circle(0, 0, radius * 1.35);
  fill(110, 169, 255, 80 + pulse * 80);
  circle(0, 0, radius * 0.95);
  fill(255, 231, 173, 220);
  drawStarShape(0, 0, radius * (0.48 + pulse * 0.05), radius * 0.2, 5);
  for (let i = 0; i < 5; i++) {
    const angle = millis() * 0.0007 + i * TWO_PI / 5;
    fill(205, 222, 255, 145 + pulse * 90);
    circle(cos(angle) * radius * 1.1, sin(angle) * radius * 0.72, 2.5);
  }
  pop();

  fill(hovered ? color(255, 236, 190) : color(220, 229, 255));
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.013, 9, 15));
  text("星際知識解謎", x, y + radius + 10);
  if (hovered) {
    fill(255, 229, 177, 220);
    textSize(constrain(width * 0.009, 8, 11));
    text("點擊開啟", x, y + radius + 23);
  }
  addMapTarget(x, y + radius * 0.55, radius * 3.1,
    radius * 2.5 + (hovered ? 28 : 18), "starPuzzleEnter");
}

function getStarPuzzleLayout() {
  const headerY = max(96, height * 0.1);
  const boardTop = max(height * 0.25, headerY + 106);
  return {
    headerY,
    tabsY: headerY + 87,
    boardTop,
    boardBottom: height * 0.74,
    statusY: height * 0.79,
    buttonY: height * 0.93
  };
}

function drawStarPuzzleScene() {
  if (starPuzzleMode === "transition" &&
      millis() - starPuzzleTransitionStartedAt >= 1500) {
    starPuzzleMode = "playing";
  }
  const level = starPuzzleLevels[starPuzzleLevelIndex];
  const layout = getStarPuzzleLayout();
  drawStarPuzzleBackground();
  drawStarPuzzleBoardFrame(layout);
  drawStarPuzzleConnections(level, layout);
  drawStarPuzzleNodes(level, layout);
  drawStarPuzzleParticles();
  drawStarPuzzleHeader(level, layout);
  drawStarPuzzleLevelTabs(layout);
  drawStarPuzzleProgress(level, layout);
  drawStarPuzzleFooter(layout);

  if (starPuzzleMode === "transition") drawStarPuzzleTransition();
  if (starPuzzleMode === "success") drawStarPuzzleSuccess(level, layout);
}

function drawStarPuzzleBackground() {
  const time = millis();
  background(5, 8, 31);
  noStroke();
  for (let i = 0; i < 7; i++) {
    const phase = time * (0.000035 + i * 0.000004) + i * 1.7;
    const x = width * (0.18 + (i % 4) * 0.22) + sin(phase) * width * 0.06;
    const y = height * (0.2 + (i % 3) * 0.25) + cos(phase * 1.2) * height * 0.04;
    fill(i % 2 === 0 ? color(59, 67, 171, 13) : color(110, 48, 157, 12));
    ellipse(x, y, width * 0.56, height * 0.42);
  }

  for (let i = 0; i < stars.length; i++) {
    const star = stars[i];
    const travel = (star.x - time * 0.004 * star.speed) % width;
    const starX = travel < 0 ? travel + width : travel;
    const twinkle = 0.4 + 0.6 * sin(time * 0.0015 * star.speed + star.phase);
    noStroke();
    fill(196, 218, 255, 55 + twinkle * 150);
    circle(starX, star.y, star.size * (0.6 + twinkle * 0.55));
  }

  const meteorCycle = time % 14500;
  if (meteorCycle < 780) {
    const progress = meteorCycle / 780;
    const meteorX = width * (1.05 - progress * 0.55);
    const meteorY = height * (0.12 + progress * 0.23);
    stroke(194, 215, 255, 165 * (1 - progress));
    strokeWeight(2);
    line(meteorX, meteorY, meteorX + width * 0.08, meteorY - height * 0.045);
    noStroke();
    fill(255, 235, 190, 210 * (1 - progress));
    circle(meteorX, meteorY, 3.5);
  }
}

function drawStarPuzzleBoardFrame(layout) {
  const boardHeight = layout.boardBottom - layout.boardTop;
  noStroke();
  fill(13, 19, 53, 92);
  roundedRect(width * 0.045, layout.boardTop - 14,
    width * 0.91, boardHeight + 28, 22);
  stroke(112, 149, 225, 45);
  strokeWeight(1);
  noFill();
  roundedRect(width * 0.045, layout.boardTop - 14,
    width * 0.91, boardHeight + 28, 22);
  noStroke();
}

function drawStarPuzzleHeader(level, layout) {
  textAlign(CENTER, CENTER);
  glowingText("星際知識解謎", width / 2, layout.headerY,
    constrain(width * 0.034, 22, 38), color(232, 236, 255));
  fill(250, 222, 165);
  textSize(constrain(width * 0.015, 11, 16));
  text("第 " + (starPuzzleLevelIndex + 1) + " 關・" + level.title,
    width / 2, layout.headerY + 29);
  fill(198, 211, 241);
  drawCenteredTextInBox(
    "請按照正確的知識順序連接星星。 " + level.instruction,
    width / 2, layout.headerY + 54, width * 0.9, 32,
    constrain(width * 0.011, 10, 14)
  );
}

function drawStarPuzzleLevelTabs(layout) {
  const labels = ["光合作用", "太陽系", "人體能量"];
  const tabW = min(180, width * 0.28);
  for (let i = 0; i < starPuzzleLevels.length; i++) {
    const x = width * (0.2 + i * 0.3);
    const y = layout.tabsY;
    const unlocked = isStarPuzzleLevelUnlocked(i);
    const active = i === starPuzzleLevelIndex;
    const complete = starPuzzleCompletedLevels.includes(i);
    const hovered = unlocked && dist(mouseX, mouseY, x, y) < tabW * 0.55;

    noStroke();
    fill(active ? color(72, 82, 151, 225) :
      unlocked ? color(22, 31, 73, 205) : color(19, 23, 48, 170));
    roundedRect(x - tabW / 2, y - 15, tabW, 30, 13);
    stroke(active ? color(240, 208, 147, 220) :
      unlocked ? color(126, 158, 222, 105) : color(90, 99, 131, 70));
    noFill();
    roundedRect(x - tabW / 2, y - 15, tabW, 30, 13);
    noStroke();
    fill(unlocked ? color(236, 233, 223) : color(129, 137, 161));
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.011, 9, 13));
    text((complete ? "✓ " : unlocked ? (i + 1) + " " : "🔒 ") + labels[i], x, y);

    if (unlocked && starPuzzleMode === "playing" && !active) {
      addMapTarget(x, y, tabW, 34, "starPuzzleLevel", i);
    }
    if (hovered && !active && starPuzzleMode === "playing") {
      noFill();
      stroke(255, 227, 175, 120);
      roundedRect(x - tabW / 2, y - 15, tabW, 30, 13);
      noStroke();
    }
  }
}

function isStarPuzzleLevelUnlocked(index) {
  return index === 0 || starPuzzleCompletedLevels.includes(index - 1);
}

function getStarPuzzleNodePosition(level, nodeIndex, layout) {
  const node = level.nodes[nodeIndex];
  return {
    x: constrain(width * node.x, 32, width - 32),
    y: lerp(layout.boardTop, layout.boardBottom, node.y)
  };
}

function getStarPuzzleNodeHitRadius() {
  return constrain(min(width, height) * 0.05, 19, 34);
}

function getStarPuzzleNodeAtPoint(x, y) {
  if (starPuzzleMode !== "playing") return -1;
  const level = starPuzzleLevels[starPuzzleLevelIndex];
  const layout = getStarPuzzleLayout();
  const hitRadius = getStarPuzzleNodeHitRadius();
  let closestIndex = -1;
  let closestDistance = hitRadius;
  for (let i = 0; i < level.nodes.length; i++) {
    const position = getStarPuzzleNodePosition(level, i, layout);
    const distance = dist(x, y, position.x, position.y);
    if (distance <= closestDistance) {
      closestDistance = distance;
      closestIndex = i;
    }
  }
  return closestIndex >= 0 && !starPuzzleSelectedNodes.includes(closestIndex) ?
    closestIndex : -1;
}

function drawStarPuzzleConnections(level, layout) {
  const revealAll = starPuzzleMode === "success";
  const count = revealAll ? level.order.length : starPuzzleSelectedNodes.length;
  const reveal = revealAll ? constrain(
    (millis() - starPuzzleSuccessStartedAt) / 1200, 0, 1
  ) : 1;
  for (let i = 1; i < count; i++) {
    const fromIndex = level.nodes.findIndex(node => node.id === level.order[i - 1]);
    const toIndex = level.nodes.findIndex(node => node.id === level.order[i]);
    const from = getStarPuzzleNodePosition(level, fromIndex, layout);
    const to = getStarPuzzleNodePosition(level, toIndex, layout);
    const pulse = 0.55 + 0.45 * sin(millis() * 0.004 + i);
    stroke(255, 209, 127, 12 + reveal * (24 + pulse * 50));
    strokeWeight(8 + reveal * 4);
    line(from.x, from.y, to.x, to.y);
    stroke(255, 223, 157, 60 + reveal * (65 + pulse * 120));
    strokeWeight(1 + reveal * (1 + pulse * 1.5));
    line(from.x, from.y, to.x, to.y);
    stroke(209, 232, 255, 45 + reveal * (75 + pulse * 90));
    strokeWeight(0.7 + reveal * 0.3);
    line(from.x, from.y, to.x, to.y);
  }
  noStroke();
}

function drawStarPuzzleNodes(level, layout) {
  const hoveredIndex = getStarPuzzleNodeAtPoint(mouseX, mouseY);
  for (let i = 0; i < level.nodes.length; i++) {
    const node = level.nodes[i];
    const position = getStarPuzzleNodePosition(level, i, layout);
    const connected = starPuzzleMode === "success" ||
      starPuzzleSelectedNodes.includes(i);
    const hovered = i === hoveredIndex;
    const wrong = i === starPuzzleWrongNode && millis() < starPuzzleWrongUntil;
    const pulse = 0.5 + 0.5 * sin(millis() * 0.002 + i * 1.4);
    const baseRadius = constrain(min(width, height) * 0.031 * node.size, 13, 29);
    const radius = baseRadius * (hovered ? 1.24 : 1);
    const core = wrong ? [255, 111, 93] :
      connected ? [255, 216, 139] : [159, 196, 255];

    noStroke();
    fill(core[0], core[1], core[2], 15 + pulse * 22);
    circle(position.x, position.y, radius * (4 + pulse * 0.4));
    fill(core[0], core[1], core[2], 25 + pulse * 35);
    circle(position.x, position.y, radius * (2.7 + (hovered ? 0.5 : 0)));
    fill(98, 132, 220, 45 + pulse * 35);
    circle(position.x, position.y, radius * 1.7);
    fill(core[0], core[1], core[2], 230);
    drawStarShape(position.x, position.y, radius * 0.86, radius * 0.4, 5);
    fill(255, 255, 240, hovered || connected ? 255 : 190);
    circle(position.x, position.y, max(3, radius * 0.24));

    noFill();
    stroke(core[0], core[1], core[2], 95 + pulse * 110);
    strokeWeight(1);
    ellipse(position.x, position.y, radius * 2.3, radius * 1.12);
    noStroke();

    const labelY = position.y + radius + 11;
    const labelFontSize = constrain(
      width * (level.nodes.length > 4 ? 0.011 : 0.014), 10, 16
    );
    textAlign(CENTER, CENTER);
    textSize(labelFontSize);
    const labelW = max(textWidth(node.label) + 18, 54);
    fill(7, 12, 39, 200);
    roundedRect(position.x - labelW / 2, labelY - 10,
      labelW, 21, 8);
    fill(connected ? color(255, 228, 172) : color(225, 232, 251));
    textSize(labelFontSize);
    text(node.label, position.x, labelY);
  }
}

function drawStarPuzzleProgress(level, layout) {
  const completed = starPuzzleCompletedLevels.length;
  const linkCount = min(starPuzzleSelectedNodes.length, level.order.length);
  fill(218, 226, 248);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.013, 10, 15));
  const progressText = "本關連線 " + linkCount + " / " + level.order.length +
    "　・　已完成關卡 " + completed + " / " + starPuzzleLevels.length;
  text(progressText, width / 2, layout.statusY);
  if (starPuzzleMessage && millis() < starPuzzleMessageUntil) {
    fill(255, 183, 142);
    textSize(constrain(width * 0.014, 11, 16));
    text(starPuzzleMessage, width / 2, layout.statusY + 21);
  }
}

function drawStarPuzzleFooter(layout) {
  const buttonW = constrain(width * 0.38, 120, 230);
  drawActionButton("重新挑戰", width * 0.27, layout.buttonY,
    buttonW, 42, "starPuzzleRestart");
  drawActionButton("返回知識星球", width * 0.73, layout.buttonY,
    buttonW, 42, "starPuzzleReturn");
}

function drawStarPuzzleParticles() {
  const frameScale = constrain(deltaTime || 16, 1, 50) / 16.67;
  for (let i = starPuzzleParticles.length - 1; i >= 0; i--) {
    const particle = starPuzzleParticles[i];
    particle.age += frameScale * 16.67;
    particle.x += particle.vx * frameScale;
    particle.y += particle.vy * frameScale;
    particle.vx *= Math.pow(0.985, frameScale);
    particle.vy *= Math.pow(0.985, frameScale);
    if (particle.age >= particle.life) {
      starPuzzleParticles.splice(i, 1);
      continue;
    }
    const alpha = 255 * (1 - particle.age / particle.life);
    noStroke();
    fill(particle.color[0], particle.color[1], particle.color[2], alpha);
    circle(particle.x, particle.y, particle.size * (1 - particle.age / particle.life * 0.45));
  }
}

function spawnStarPuzzleParticles(x, y, count, palette, speedScale) {
  for (let i = 0; i < count; i++) {
    const angle = random(TWO_PI);
    const speed = random(0.7, 4.2) * speedScale;
    const tint = palette[floor(random(palette.length))];
    starPuzzleParticles.push({
      x,
      y,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed,
      size: random(2, 5.5),
      age: 0,
      life: random(650, 1550),
      color: tint
    });
  }
}

function drawStarPuzzleTransition() {
  const progress = constrain(
    (millis() - starPuzzleTransitionStartedAt) / 1500, 0, 1
  );
  const eased = 1 - Math.pow(1 - progress, 3);
  noStroke();
  fill(5, 8, 31, 225 * (1 - progress));
  rect(0, 0, width, height);
  noFill();
  for (let i = 0; i < 4; i++) {
    stroke(i % 2 ? color(176, 142, 255, 190 * (1 - progress)) :
      color(255, 225, 166, 170 * (1 - progress)));
    strokeWeight(2 + i * 0.7);
    const radius = eased * max(width, height) * (0.32 + i * 0.11);
    ellipse(width / 2, height / 2, radius * 2, radius * 1.15);
  }
  noStroke();
  fill(255, 235, 190, 245 * (1 - progress * 0.35));
  drawStarShape(width / 2, height / 2, 24 + eased * 48,
    10 + eased * 20, 6);
  fill(238, 236, 255, 235 * (1 - progress * 0.3));
  drawCenteredTextInBox("穿越星際知識門", width / 2, height * 0.72,
    width * 0.84, height * 0.08, constrain(width * 0.024, 17, 28));
}

function drawStarPuzzleSuccess(level, layout) {
  const elapsed = millis() - starPuzzleSuccessStartedAt;
  const reveal = constrain(elapsed / 1200, 0, 1);
  noStroke();
  fill(5, 8, 31, 120);
  rect(0, 0, width, height);

  const cardW = min(width * 0.88, 720);
  const cardH = min(height * 0.54, 420);
  const cardX = width / 2;
  const cardY = height * 0.52;
  const cardTop = cardY - cardH / 2;
  for (let i = 3; i > 0; i--) {
    fill(147, 161, 255, 8 + reveal * 9);
    roundedRect(cardX - cardW / 2 - i * 5, cardTop - i * 5,
      cardW + i * 10, cardH + i * 10, 25 + i * 3);
  }
  fill(13, 20, 55, 246);
  roundedRect(cardX - cardW / 2, cardTop, cardW, cardH, 23);
  stroke(247, 215, 153, 165 + reveal * 80);
  strokeWeight(2);
  noFill();
  roundedRect(cardX - cardW / 2, cardTop, cardW, cardH, 23);
  noStroke();

  fill(255, 230, 177, 235 * reveal);
  drawStarShape(cardX, cardTop + cardH * 0.19,
    22 + reveal * 8, 9 + reveal * 3, 6);
  glowingText("解謎成功", cardX, cardTop + cardH * 0.36,
    constrain(width * 0.034, 23, 38), color(255, 231, 183));
  fill(255, 225, 167);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.014, 11, 16));
  text("✦ 已獲得星際探索徽章 ✦", cardX, cardTop + cardH * 0.49);
  fill(220, 229, 250);
  drawCenteredTextInBox(level.explanation, cardX,
    cardTop + cardH * 0.67, cardW - 44, cardH * 0.3,
    constrain(width * 0.012, 10, 15));

  const allComplete = starPuzzleCompletedLevels.length === starPuzzleLevels.length;
  if (allComplete) {
    fill(255, 220, 155);
    textSize(constrain(width * 0.017, 13, 19));
    text("知識星球探索者", cardX, cardTop + cardH * 0.89);
  } else if (starPuzzleLevelIndex < starPuzzleLevels.length - 1) {
    drawActionButton("前往下一關", cardX, cardTop + cardH * 0.89,
      min(cardW * 0.5, 210), 38, "starPuzzleNext");
  }
}

function beginStarPuzzle() {
  const firstUnfinished = starPuzzleLevels.findIndex((level, index) =>
    !starPuzzleCompletedLevels.includes(index));
  starPuzzleLevelIndex = firstUnfinished < 0 ? 0 : firstUnfinished;
  resetStarPuzzleAttempt();
  starPuzzleMode = "transition";
  starPuzzleTransitionStartedAt = millis();
  starPuzzleParticles = [];
  spawnStarPuzzleParticles(width / 2, height / 2, 90,
    [[169, 197, 255], [196, 159, 255], [255, 227, 170]], 1.2);
  scene = "planetPuzzle";
}

function resetStarPuzzleAttempt() {
  starPuzzleSelectedNodes = [];
  starPuzzleWrongNode = -1;
  starPuzzleWrongUntil = 0;
  starPuzzleMessage = "";
  starPuzzleMessageUntil = 0;
}

function selectStarPuzzleLevel(index) {
  if (starPuzzleMode !== "playing" || !isStarPuzzleLevelUnlocked(index)) return;
  starPuzzleLevelIndex = index;
  resetStarPuzzleAttempt();
  starPuzzleParticles = [];
}

function handleStarPuzzleNodeClick(nodeIndex) {
  if (scene !== "planetPuzzle" || starPuzzleMode !== "playing") return;
  const level = starPuzzleLevels[starPuzzleLevelIndex];
  if (nodeIndex < 0 || nodeIndex >= level.nodes.length) return;
  const expectedId = level.order[starPuzzleSelectedNodes.length];
  const node = level.nodes[nodeIndex];
  if (node.id !== expectedId) {
    starPuzzleWrongNode = nodeIndex;
    starPuzzleWrongUntil = millis() + 850;
    starPuzzleMessage = "順序好像不太對，再試一次！";
    starPuzzleMessageUntil = millis() + 2100;
    spawnStarPuzzleParticles(mouseX, mouseY, 8,
      [[255, 114, 94], [255, 170, 105]], 0.7);
    playSFX("starWrong");
    return;
  }

  starPuzzleSelectedNodes.push(nodeIndex);
  starPuzzleWrongNode = -1;
  starPuzzleMessage = "";
  spawnStarPuzzleParticles(mouseX, mouseY, 18,
    [[255, 226, 158], [176, 209, 255], [219, 180, 255]], 1);
  if (starPuzzleSelectedNodes.length === level.order.length) {
    completeStarPuzzleLevel(level);
  } else {
    playSFX("starLink", { pitchOffset: starPuzzleSelectedNodes.length * 2 });
  }
}

function completeStarPuzzleLevel(level) {
  if (!starPuzzleCompletedLevels.includes(starPuzzleLevelIndex)) {
    starPuzzleCompletedLevels.push(starPuzzleLevelIndex);
    starPuzzleCompletedLevels.sort((a, b) => a - b);
  }
  const badgeUnlocked = !starPuzzleBadgeEarned;
  if (badgeUnlocked) starPuzzleBadgeEarned = true;
  saveStarPuzzleProgress();
  starPuzzleMode = "success";
  starPuzzleSuccessStartedAt = millis();
  starPuzzleMessage = "";
  playSFX("starComplete");
  if (badgeUnlocked) playSFX("badgeUnlock", { delay: 0.85 });

  const layout = getStarPuzzleLayout();
  for (let i = 0; i < level.nodes.length; i++) {
    const position = getStarPuzzleNodePosition(level, i, layout);
    spawnStarPuzzleParticles(position.x, position.y, 13,
      [[255, 221, 145], [125, 185, 255], [193, 145, 255]], 1.4);
  }
  spawnStarPuzzleParticles(width / 2, height * 0.48, 65,
    [[255, 221, 145], [125, 185, 255], [193, 145, 255]], 1.8);
}

function drawSpacePlanet(x, y, radius, planetColor) {
  push();
  translate(x, y);
  noFill();
  stroke(187, 211, 255, 105);
  strokeWeight(max(2, radius * 0.045));
  ellipse(0, 0, radius * 2.8, radius * 0.72);
  noStroke();
  fill(planetColor[0], planetColor[1], planetColor[2], 25);
  circle(0, 0, radius * 2.5);
  fill(planetColor[0], planetColor[1], planetColor[2], 220);
  circle(0, 0, radius * 2);
  fill(196, 219, 255, 55);
  ellipse(-radius * 0.3, -radius * 0.18, radius * 0.88, radius * 0.4);
  fill(56, 83, 148, 105);
  ellipse(radius * 0.25, radius * 0.42, radius * 1.25, radius * 0.38);
  noFill();
  stroke(224, 232, 255, 155);
  strokeWeight(max(1, radius * 0.025));
  ellipse(0, 0, radius * 2.8, radius * 0.72);
  noStroke();
  pop();
}

function drawSpacecraft(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(75, 110, 178, 210);
  triangle(-42, 4, -65, 26, -28, 22);
  triangle(34, 4, 57, 25, 27, 21);
  fill(180, 197, 229, 235);
  ellipse(0, 0, 94, 35);
  fill(91, 140, 212, 235);
  arc(0, -5, 48, 36, PI, TWO_PI);
  fill(230, 239, 255, 220);
  circle(-12, -9, 8);
  circle(0, -12, 9);
  circle(12, -9, 8);
  fill(252, 206, 132, 225);
  circle(-28, 10, 6);
  circle(28, 10, 6);
  fill(255, 183, 112, 190);
  triangle(-10, 17, 0, 43 + sin(millis() * 0.02) * 4, 10, 17);
  pop();
}

function drawSpaceLab(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(54, 72, 131, 235);
  rect(-52, -15, 104, 49, 9);
  fill(121, 160, 207, 220);
  arc(0, -14, 88, 70, PI, TWO_PI);
  fill(180, 216, 250, 90);
  arc(0, -17, 61, 43, PI, TWO_PI);
  fill(235, 222, 169, 210);
  rect(-35, 2, 20, 20, 5);
  rect(15, 2, 20, 20, 5);
  fill(28, 45, 93);
  circle(-25, 12, 7);
  circle(25, 12, 7);
  fill(237, 198, 134, 220);
  rect(-57, 32, 114, 7, 3);
  pop();
}

function drawSpaceCreature(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(111, 205, 176, 230);
  ellipse(0, 15, 44, 49);
  circle(0, -10, 43);
  ellipse(-20, -8, 15, 21);
  ellipse(20, -8, 15, 21);
  fill(27, 46, 78);
  ellipse(-8, -11, 7, 11);
  ellipse(8, -11, 7, 11);
  fill(249, 247, 225);
  circle(-9, -13, 2.5);
  circle(7, -13, 2.5);
  fill(235, 141, 156, 140);
  ellipse(-16, 1, 8, 5);
  ellipse(16, 1, 8, 5);
  stroke(111, 205, 176, 220);
  strokeWeight(3);
  line(0, -30, 0, -43);
  noStroke();
  fill(246, 209, 143);
  circle(0, -45, 8);
  fill(247, 221, 173);
  circle(0, 27, 6);
  pop();
}

function drawPlanetAnswerButton(label, x, y, w, h, index) {
  const question = planetQuestions[planetQuestionIndex];
  const selected = planetSelectedAnswer === index;
  const correct = planetAnswerCorrect && index === question.answer;
  noStroke();
  fill(correct ? color(55, 110, 111, 235) : color(19, 30, 69, 225));
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  stroke(correct ? color(177, 231, 224, 235) :
    selected ? color(245, 215, 151, 230) : color(159, 189, 235, 125));
  strokeWeight(selected ? 3 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  noStroke();
  fill(239, 241, 250);
  drawCenteredTextInBox(label, x, y, w - 24, h - 10, constrain(width * 0.014, 11, 16));
  if (!planetAnswerCorrect) addMapTarget(x, y, w, h, "planetAnswer", index);
}

function drawPlanetCompletion() {
  const elapsed = millis() - planetLeaveAt;
  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 48);
  const subtitleSize = constrain(width * 0.019, 14, 22);
  const titleY = getMissionCompletionTitleY(height * 0.1, titleSize);
  const subtitleY = max(
    titleY + titleSize / 2 + subtitleSize / 2 + 14,
    height * 0.22
  );
  glowingText("知識星球任務完成！", width / 2, titleY,
    titleSize, color(221, 237, 255));
  fill(231, 238, 251);
  drawCenteredTextInBox("三道生活科學挑戰全部完成，太空探險家！",
    width / 2, subtitleY, width * 0.9, height * 0.06, subtitleSize);
  drawPlanetTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(210, 226, 249, 225);
  drawCenteredTextInBox("第三張紀念車票已收藏　·　旅程日誌與進度已更新",
    width / 2, height * 0.59, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));
  fill(222, 231, 248, 220);
  drawCenteredTextInBox("列車長正帶你前往下一段未知旅程……",
    width / 2, height * 0.70, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  drawTrain(trainX, height * 0.84, min(width * 0.38, height * 0.34) / 650);
  if (elapsed >= 4300) {
    scene = "map";
    planetPhase = "playing";
  }
}

function drawPlanetTicket(x, y, w, h) {
  noStroke();
  fill(20, 29, 66, 240);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(169, 201, 244, 220);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(102, 158, 220, 230);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  fill(47, 64, 130, 245);
  circle(x - w * 0.31, y, min(w, h) * 0.4);
  fill(241, 226, 171);
  textAlign(CENTER, CENTER);
  textSize(min(w, h) * 0.25);
  text("✧", x - w * 0.31, y);
  fill(239, 244, 255);
  drawCenteredTextInBox("知識星球紀念車票", x + w * 0.175,
    y - h * 0.14, w * 0.59, h * 0.28,
    constrain(width * 0.02, 14, 22));
  fill(193, 214, 246);
  drawCenteredTextInBox("科學與生活・第三站收藏", x + w * 0.175,
    y + h * 0.16, w * 0.59, h * 0.26,
    constrain(width * 0.013, 10, 15));
}

function drawFuture() {
  drawFutureBackground();
  if (futurePhase === "complete") {
    drawFutureCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.016, 12, 17);
  const titleY = height * 0.06;
  const subtitleY = max(
    titleY + titleSize / 2 + subtitleSize / 2 + 14,
    height * 0.22
  );
  glowingText("第四站・未來之城", width / 2, titleY,
    titleSize, color(226, 218, 255));
  fill(211, 191, 251);
  textSize(subtitleSize);
  text("AI 與資訊判斷", width / 2, subtitleY);

  const bubbleX = width / 2;
  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.085, 46, 68);
  const bubbleY = max(height * 0.19, subtitleY + subtitleSize / 2 + 14 + bubbleH / 2);
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(240, 233, 255);
  drawCenteredTextInBox(
    "最後一站，未來之城！在這個世界裡，人工智慧已經融入生活，你準備好迎接科技挑戰了嗎？",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.014, 11, 16)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = futureQuestions[futureQuestionIndex];
  const panelX = width * 0.08;
  const panelW = width * 0.84;
  const panelH = height * 0.14;
  const questionLabelY = bubbleY + bubbleH / 2 + 14;
  const panelY = max(height * 0.345, questionLabelY + 24);
  fill(218, 207, 255);
  textSize(constrain(width * 0.014, 11, 16));
  text("AI 與資訊判斷　第 " + (futureQuestionIndex + 1) + " / " + futureQuestions.length,
    width / 2, questionLabelY);
  noStroke();
  fill(21, 20, 58, 230);
  roundedRect(panelX, panelY, panelW, panelH, 17);
  stroke(181, 145, 245, 155);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 17);
  noStroke();
  fill(246, 239, 255);
  drawCenteredTextInBox(question.question, width / 2, panelY + panelH / 2,
    panelW - 32, panelH - 16, constrain(width * 0.018, 13, 20));

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.09, 52, 70);
  const optionXs = [width * 0.29, width * 0.71];
  const firstOptionY = max(height * 0.56, panelY + panelH + optionH / 2 + 16);
  const optionGap = max(height * 0.12, optionH + 20);
  const optionYs = [firstOptionY, firstOptionY + optionGap];
  for (let i = 0; i < question.choices.length; i++) {
    drawFutureAnswerButton(
      ["A", "B", "C", "D"][i] + "．" + question.choices[i],
      optionXs[i % 2],
      optionYs[Math.floor(i / 2)],
      optionW,
      optionH,
      i
    );
  }

  if (futureMessage) {
    fill(futureAnswerCorrect ? color(196, 232, 212) : color(249, 216, 174));
    const feedbackY = max(height * 0.79, optionYs[1] + optionH / 2 + 20);
    drawCenteredTextInBox(futureMessage, width / 2, feedbackY,
      width * 0.86, 38, constrain(width * 0.014, 11, 16));
  }
  fill(221, 214, 244, 220);
  textSize(constrain(width * 0.012, 10, 14));
  const helpY = max(height * 0.855, optionYs[1] + optionH / 2 + (futureMessage ? 48 : 22));
  text("答對即可解鎖下一題", width / 2, helpY);

  drawActionButton("返回地圖", width * 0.18, height * 0.94, 136, 42, "map");
  if (futureAnswerCorrect) {
    drawActionButton(
      futureQuestionIndex === futureQuestions.length - 1 ? "完成任務" : "下一題",
      width * 0.77, height * 0.94, 150, 42, "futureNext"
    );
  }
}

function drawFutureBackground() {
  noStroke();
  fill(17, 12, 55, 180);
  rect(0, 0, width, height);
  const baseY = height * 0.91;
  for (let i = 0; i < 12; i++) {
    const x = width * (i + 0.5) / 12;
    const buildingW = width * (0.075 + (i % 3) * 0.012);
    const buildingH = height * (0.23 + ((i * 7) % 5) * 0.055);
    const hue = i % 2 === 0 ? [64, 75, 141] : [77, 57, 127];
    drawFutureBuilding(x, baseY, buildingW, buildingH, hue, i);
  }
  drawFutureTraffic();
  drawFutureRobot(width * 0.07, height * 0.78, min(width, height) * 0.00072);
  drawFutureRobot(width * 0.94, height * 0.78, min(width, height) * 0.00064);
  for (let i = 0; i < 12; i++) {
    const phase = millis() * 0.001 + i * 1.53;
    const x = width * (0.12 + ((i * 29) % 76) / 100) + sin(phase) * 6;
    const y = height * (0.26 + ((i * 17) % 45) / 100) + cos(phase) * 7;
    fill(205, 127, 255, 24);
    circle(x, y, 13);
    fill(219, 205, 255, 180);
    circle(x, y, 2.5);
  }
}

function drawFutureBuilding(x, baseY, buildingW, buildingH, buildingColor, index) {
  const topY = baseY - buildingH;
  noStroke();
  fill(buildingColor[0] - 15, buildingColor[1] - 10, buildingColor[2] + 15, 225);
  roundedRect(x - buildingW / 2, topY, buildingW, buildingH, 8);
  fill(buildingColor[0] + 12, buildingColor[1] + 10, buildingColor[2] + 30, 180);
  if (index % 3 === 0) {
    triangle(x - buildingW * 0.55, topY + 12, x, topY - buildingH * 0.09,
      x + buildingW * 0.55, topY + 12);
  } else {
    rect(x - buildingW * 0.18, topY - 15, buildingW * 0.36, 16, 5, 5, 0, 0);
  }
  stroke(index % 2 === 0 ? color(77, 220, 244, 95) : color(222, 113, 255, 95));
  strokeWeight(1);
  noFill();
  roundedRect(x - buildingW / 2, topY, buildingW, buildingH, 8);
  noStroke();

  const cols = max(2, floor(buildingW / 18));
  const rows = max(2, floor(buildingH / 29));
  const gapX = buildingW / (cols + 1);
  const gapY = buildingH / (rows + 1);
  for (let row = 1; row <= rows; row++) {
    for (let col = 1; col <= cols; col++) {
      const blink = 110 + 100 * (0.5 + 0.5 * sin(millis() * 0.001 + row * 2 + col + index));
      fill(index % 2 === 0 ? color(104, 225, 250, blink) : color(220, 154, 255, blink));
      rect(x - buildingW / 2 + col * gapX - 2, topY + row * gapY - 4, 4, 8, 2);
    }
  }
}

function drawFutureTraffic() {
  noFill();
  stroke(92, 207, 255, 75);
  strokeWeight(2);
  bezier(width * 0.08, height * 0.36, width * 0.34, height * 0.23,
    width * 0.65, height * 0.41, width * 0.94, height * 0.28);
  stroke(212, 129, 255, 65);
  bezier(width * 0.08, height * 0.48, width * 0.35, height * 0.32,
    width * 0.67, height * 0.52, width * 0.94, height * 0.39);
  noStroke();
  const travel = (millis() * 0.00005) % 1;
  drawFlyingCar(width * (0.08 + travel * 0.84), height * (0.36 + sin(travel * TWO_PI) * 0.035),
    min(width, height) * 0.00045);
  drawFlyingCar(width * (0.92 - travel * 0.84), height * (0.46 + cos(travel * TWO_PI) * 0.03),
    min(width, height) * 0.00038);
}

function drawFlyingCar(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(77, 220, 246, 100);
  ellipse(0, 19, 84, 15);
  fill(37, 45, 93, 240);
  ellipse(0, 0, 72, 26);
  fill(144, 186, 239, 230);
  arc(0, -3, 43, 34, PI, TWO_PI);
  fill(248, 213, 144, 225);
  circle(-26, 5, 6);
  circle(26, 5, 6);
  fill(94, 210, 245, 180);
  rect(-44, 13, 88, 3, 2);
  pop();
}

function drawFutureRobot(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(60, 75, 126, 235);
  rect(-29, -4, 58, 54, 11);
  fill(145, 177, 225, 240);
  rect(-34, -42, 68, 43, 12);
  fill(21, 32, 73);
  rect(-22, -30, 15, 12, 5);
  rect(7, -30, 15, 12, 5);
  fill(101, 236, 255);
  circle(-15, -24, 5);
  circle(14, -24, 5);
  stroke(170, 197, 250, 230);
  strokeWeight(4);
  line(-33, 10, -45, 30);
  line(33, 10, 45, 30);
  line(-14, 47, -18, 63);
  line(14, 47, 18, 63);
  noStroke();
  fill(232, 155, 255);
  rect(-9, -10, 18, 5, 2);
  fill(250, 212, 141);
  circle(0, 15, 8);
  stroke(145, 220, 255, 230);
  strokeWeight(3);
  line(0, -42, 0, -54);
  noStroke();
  fill(251, 205, 139);
  circle(0, -57, 8);
  pop();
}

function drawFutureAnswerButton(label, x, y, w, h, index) {
  const question = futureQuestions[futureQuestionIndex];
  const selected = futureSelectedAnswer === index;
  const correct = futureAnswerCorrect && index === question.answer;
  noStroke();
  fill(correct ? color(65, 105, 117, 240) : color(24, 25, 68, 230));
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  stroke(correct ? color(157, 231, 236, 235) :
    selected ? color(245, 215, 151, 230) : color(185, 155, 242, 130));
  strokeWeight(selected ? 3 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  noStroke();
  fill(244, 239, 255);
  drawCenteredTextInBox(label, x, y, w - 24, h - 10, constrain(width * 0.014, 11, 16));
  if (!futureAnswerCorrect) addMapTarget(x, y, w, h, "futureAnswer", index);
}

function drawFutureCompletion() {
  const elapsed = millis() - futureLeaveAt;
  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 48);
  const subtitleSize = constrain(width * 0.019, 14, 22);
  const titleY = getMissionCompletionTitleY(height * 0.1, titleSize);
  const subtitleY = max(
    titleY + titleSize / 2 + subtitleSize / 2 + 14,
    height * 0.22
  );
  glowingText("未來之城任務完成！", width / 2, titleY,
    titleSize, color(229, 221, 255));
  fill(240, 234, 255);
  drawCenteredTextInBox("三道 AI 與資訊判斷挑戰全部完成！",
    width / 2, subtitleY, width * 0.9, height * 0.06, subtitleSize);
  drawFutureTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(217, 205, 246, 225);
  drawCenteredTextInBox("第四張紀念車票已收藏　·　旅程日誌與進度已更新",
    width / 2, height * 0.59, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));
  fill(230, 222, 248, 220);
  drawCenteredTextInBox("夢境終點站已解鎖，列車即將啟程……",
    width / 2, height * 0.70, width * 0.9, height * 0.06,
    constrain(width * 0.015, 11, 16));

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  drawTrain(trainX, height * 0.84, min(width * 0.38, height * 0.34) / 650);
  if (elapsed >= 4300) {
    scene = "map";
    futurePhase = "playing";
  }
}

function drawFutureTicket(x, y, w, h) {
  noStroke();
  fill(25, 23, 67, 240);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(201, 164, 248, 225);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(133, 95, 204, 235);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  fill(46, 43, 111, 240);
  circle(x - w * 0.31, y, min(w, h) * 0.4);
  fill(244, 225, 174);
  textAlign(CENTER, CENTER);
  textSize(min(w, h) * 0.25);
  text("⌘", x - w * 0.31, y);
  fill(245, 239, 255);
  drawCenteredTextInBox("未來之城紀念車票", x + w * 0.175,
    y - h * 0.14, w * 0.59, h * 0.28,
    constrain(width * 0.02, 14, 22));
  fill(211, 196, 244);
  drawCenteredTextInBox("AI 與科技・第四站收藏", x + w * 0.175,
    y + h * 0.16, w * 0.59, h * 0.26,
    constrain(width * 0.013, 10, 15));
}

function drawFinale() {
  const elapsed = millis() - finaleStartedAt;
  drawFinaleStation();

  const arrival = constrain(elapsed / 4200, 0, 1);
  const easedArrival = 1 - pow(1 - arrival, 3);
  const trainX = lerp(-width * 0.72, width * 0.5, easedArrival);
  const trainScale = min(width * 0.55, height * 0.6) / 650;
  drawTrain(trainX, height * 0.45, trainScale);

  if (arrival >= 1) {
    const glow = 0.5 + 0.5 * sin(millis() * 0.002);
    noStroke();
    fill(255, 223, 157, 22 + glow * 22);
    ellipse(width * 0.5, height * 0.47, width * 0.56, height * 0.2);
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 46);
  glowingText("恭喜完成夢境之旅！", width / 2, height * 0.065,
    titleSize, color(255, 234, 185));
  const story = "從奇幻森林到時光古城，從知識星球到未來之城，你走過了四個不同的世界，也帶回了滿滿的知識與回憶。\n\n或許這趟旅程已經結束，但探索未知的冒險，永遠不會停止。";
  fill(239, 233, 250);
  drawCenteredTextInBox(story, width / 2, height * 0.19,
    width * 0.78, height * 0.19, constrain(width * 0.016, 12, 17));

  drawFinaleConductor();
  drawFinaleCertificate();
  drawActionButton("重新開始", width / 2, height * 0.95, 205, 48, "restart");
}

function drawFifthStation() {
  drawFifthWorld();
  const now = millis();
  if (fifthStationPhase === "arrival" && now - fifthStationStartedAt >= 2300) {
    fifthStationPhase = "memories";
    fifthStationPhaseStartedAt = now;
  }

  const titleSize = constrain(width * 0.027, 18, 30);
  glowingText("第五站：不存在的終點站", width / 2, height * 0.5,
    titleSize, color(255, 228, 176));

  if (fifthStationPhase === "arrival") {
    const progress = constrain((now - fifthStationStartedAt) / 2300, 0, 1);
    noStroke();
    fill(5, 6, 25, 255 * (1 - progress));
    rect(0, 0, width, height);
    fill(255, 230, 180, 210 * progress);
    drawCenteredTextInBox("四個世界，在此交會", width / 2,
      height * 0.72, width * 0.84, height * 0.08,
      constrain(width * 0.022, 15, 24));
    return;
  }

  if (fifthStationPhase === "memories") {
    const elapsed = now - fifthStationPhaseStartedAt;
    let message = "";
    if (elapsed < 2400) {
      message = "你已經走過森林、古城、星球與未來之城。";
    } else if (elapsed < 4800) {
      message = "每一站都有不同的挑戰，也留下了屬於你的回憶。";
    } else if (elapsed < 5900) {
      drawConductor(width * 0.86, height * 0.48,
        constrain(min(width, height) * 0.105, 54, 92));
      fill(255, 225, 175, 205);
      textAlign(CENTER, CENTER);
      textSize(constrain(width * 0.025, 17, 26));
      text("……", width * 0.43, height * 0.31);
    } else {
      fifthStationPhase = "question";
      fifthStationPhaseStartedAt = now;
    }

    if (message) drawHiddenConductorDialogue(message, 255, height * 0.31);
  }

  if (fifthStationPhase === "question") {
    showHiddenReflectionInput();
    drawHiddenConductorDialogue(
      "如果這趟旅程讓你學會了一件事，那會是什麼？",
      255, height * 0.29
    );
    const panelW = width * 0.72;
    const panelH = height * 0.21;
    noStroke();
    fill(10, 15, 42, 215);
    roundedRect(width / 2 - panelW / 2, height * 0.535, panelW, panelH, 17);
    stroke(235, 206, 155, 115);
    noFill();
    roundedRect(width / 2 - panelW / 2, height * 0.535, panelW, panelH, 17);
    noStroke();
    if (millis() < hiddenReflectionErrorUntil) {
      fill(255, 210, 177);
      textAlign(CENTER, CENTER);
      textSize(constrain(width * 0.014, 11, 16));
      text("慢慢想也沒關係，先留下你的旅程心得吧。", width / 2, height * 0.79);
    }
    drawActionButton("送出答案", width / 2, height * 0.87,
      constrain(width * 0.25, 160, 230), 46, "hiddenReflectionSubmit");
  }
}

function drawFifthWorld() {
  const t = millis() * 0.001;
  background(7, 9, 34);
  noStroke();
  for (let i = 0; i < 9; i++) {
    const drift = sin(t * 0.12 + i * 1.7) * width * 0.035;
    fill(i % 2 === 0 ? color(67, 55, 142, 11) : color(38, 76, 151, 12));
    ellipse(width * (0.18 + i * 0.085) + drift,
      height * (0.2 + (i % 3) * 0.14), width * 0.58, height * 0.37);
  }

  for (const star of stars) {
    const twinkle = 0.5 + 0.5 * sin(t * star.speed + star.phase);
    const x = (star.x + t * (7 + star.size * 5)) % width;
    fill(218, 228, 255, 65 + twinkle * 150);
    circle(x, star.y, star.size * (0.6 + twinkle * 0.65));
  }
  drawFifthDistantWorlds(t);
  drawFifthClock(t);
  drawFifthRuins(t);
  drawFifthFloatingTrees(t);
  drawFifthFutureCity(t);
  drawFifthFireflies(t);
}

function drawFifthDistantWorlds(t) {
  const planetX = width * 0.2 + sin(t * 0.09) * width * 0.025;
  const planetY = height * 0.31;
  const diameter = min(width, height) * 0.17;
  noStroke();
  for (let i = 5; i > 0; i--) {
    fill(105, 117, 244, 5 + i * 2);
    circle(planetX, planetY, diameter + i * 14);
  }
  fill(106, 115, 207, 220);
  circle(planetX, planetY, diameter);
  fill(182, 154, 231, 95);
  ellipse(planetX - diameter * 0.16, planetY - diameter * 0.18,
    diameter * 0.56, diameter * 0.27);
  noFill();
  stroke(239, 211, 166, 115);
  strokeWeight(2);
  ellipse(planetX, planetY, diameter * 1.55, diameter * 0.34);
  noStroke();

  for (let i = 0; i < 4; i++) {
    const x = width * (0.39 + i * 0.17) + sin(t * 0.17 + i) * 15;
    const y = height * (0.43 + (i % 2) * 0.11) + cos(t * 0.2 + i) * 8;
    drawFifthFloatingIsland(x, y, min(width, height) * (0.12 - i * 0.012), i);
  }
}

function drawFifthFloatingIsland(x, y, size, phase) {
  push();
  translate(x, y + sin(millis() * 0.001 + phase) * 8);
  rotate(sin(millis() * 0.0007 + phase) * 0.04);
  noStroke();
  fill(42, 48, 96, 220);
  ellipse(0, 0, size * 1.55, size * 0.42);
  fill(79, 67, 135, 205);
  triangle(-size * 0.46, 0, size * 0.45, 0, size * 0.04, size * 0.74);
  fill(167, 146, 216, 115);
  ellipse(-size * 0.1, -size * 0.08, size * 0.75, size * 0.16);
  pop();
}

function drawFifthClock(t) {
  const cx = width * 0.76;
  const cy = height * 0.31 + sin(t * 0.16) * 9;
  const radius = min(width, height) * 0.145;
  noStroke();
  for (let i = 5; i > 0; i--) {
    fill(255, 207, 133, 5 + i * 2);
    circle(cx, cy, radius * 2 + i * 13);
  }
  fill(20, 25, 65, 155);
  circle(cx, cy, radius * 2);
  stroke(246, 215, 164, 170);
  strokeWeight(2);
  noFill();
  circle(cx, cy, radius * 2);
  circle(cx, cy, radius * 1.65);
  for (let i = 0; i < 12; i++) {
    const angle = TWO_PI * i / 12;
    const inner = radius * 0.78;
    const outer = radius * (i % 3 === 0 ? 0.9 : 0.84);
    line(cx + cos(angle) * inner, cy + sin(angle) * inner,
      cx + cos(angle) * outer, cy + sin(angle) * outer);
  }
  push();
  translate(cx, cy);
  rotate(t * 0.09);
  stroke(255, 232, 183, 210);
  strokeWeight(3);
  line(0, 0, 0, -radius * 0.63);
  rotate(-t * 0.14);
  line(0, 0, radius * 0.44, 0);
  noStroke();
  fill(255, 222, 154);
  circle(0, 0, 8);
  pop();
  noStroke();
  for (let i = 0; i < 7; i++) {
    const angle = t * 0.18 + i * TWO_PI / 7;
    const shardX = cx + cos(angle) * (radius * 1.22 + (i % 2) * 10);
    const shardY = cy + sin(angle) * (radius * 1.18 + (i % 3) * 8);
    fill(255, 222, 161, 130);
    drawStarShape(shardX, shardY, 5, 2, 4);
  }
}

function drawFifthRuins(t) {
  const y = height * 0.64 + sin(t * 0.2) * 5;
  const centerX = width * 0.48;
  const archW = min(width * 0.32, 260);
  const archH = height * 0.31;
  noFill();
  stroke(190, 163, 221, 80);
  strokeWeight(max(3, width * 0.004));
  arc(centerX, y, archW, archH, PI, TWO_PI);
  line(centerX - archW / 2, y, centerX - archW / 2, y + archH * 0.48);
  line(centerX + archW / 2, y, centerX + archW / 2, y + archH * 0.48);
  stroke(245, 207, 145, 85);
  strokeWeight(2);
  for (let i = 0; i < 5; i++) {
    const shardX = centerX + cos(t * 0.12 + i * 1.3) * (archW * 0.68);
    const shardY = y - archH * 0.24 + sin(t * 0.16 + i) * 19;
    push();
    translate(shardX, shardY);
    rotate(t * 0.12 + i);
    noStroke();
    fill(184, 159, 221, 100);
    rect(-5, -12, 10, 24, 3);
    pop();
  }
}

function drawFifthFloatingTrees(t) {
  const positions = [
    [0.09, 0.68, 0.88], [0.31, 0.73, 0.63], [0.55, 0.69, 0.77],
    [0.78, 0.72, 0.62], [0.94, 0.67, 0.86]
  ];
  for (let i = 0; i < positions.length; i++) {
    const [xRatio, yRatio, scaleValue] = positions[i];
    const x = width * xRatio + sin(t * 0.22 + i * 2) * 9;
    const y = height * yRatio + cos(t * 0.18 + i) * 6;
    drawFifthTree(x, y, min(width, height) * 0.00155 * scaleValue, i);
  }
}

function drawFifthTree(x, y, treeScale, phase) {
  push();
  translate(x, y);
  scale(treeScale);
  rotate(sin(millis() * 0.0005 + phase) * 0.025);
  noStroke();
  fill(46, 43, 83, 225);
  rect(-5, -56, 10, 70, 5);
  fill(76, 82, 131, 220);
  triangle(-5, -37, -31, -54, -5, -49);
  triangle(5, -28, 29, -46, 5, -41);
  for (let i = 0; i < 7; i++) {
    const angle = i * 2.4 + phase;
    const leafX = cos(angle) * (13 + (i % 3) * 5);
    const leafY = -65 + sin(angle) * (14 + (i % 2) * 7);
    fill(i % 2 === 0 ? color(102, 202, 177, 175) : color(112, 132, 220, 180));
    circle(leafX, leafY, 25 + (i % 3) * 4);
    fill(213, 230, 165, 105);
    circle(leafX - 3, leafY - 5, 5);
  }
  for (let i = 0; i < 3; i++) {
    fill(109, 238, 216, 40);
    circle(sin(millis() * 0.001 + i * 2 + phase) * 20,
      -33 - i * 16, 28);
  }
  pop();
}

function drawFifthFutureCity(t) {
  const ground = height * 0.94;
  noStroke();
  fill(12, 17, 47, 200);
  rect(0, ground, width, height - ground);
  for (let i = 0; i < 13; i++) {
    const x = width * i / 13;
    const w = width * (0.045 + (i % 3) * 0.012);
    const h = height * (0.15 + ((i * 7) % 5) * 0.047);
    fill(i % 2 === 0 ? color(37, 45, 91, 220) : color(45, 35, 91, 225));
    rect(x, ground - h, w, h);
    stroke(i % 2 === 0 ? color(99, 215, 236, 115) : color(191, 129, 244, 120));
    strokeWeight(1.5);
    line(x + w * 0.25, ground - h, x + w * 0.25, ground);
    noStroke();
    for (let row = 0; row < 4; row++) {
      const lightAlpha = 60 + 70 * (0.5 + 0.5 * sin(t * 1.1 + i + row));
      fill(255, 211, 143, lightAlpha);
      rect(x + w * 0.58, ground - h + 12 + row * 14, max(2, w * 0.16), 5, 2);
    }
  }
  stroke(105, 210, 243, 70);
  strokeWeight(2);
  line(0, ground, width, ground);
  noStroke();
}

function drawFifthFireflies(t) {
  noStroke();
  for (let i = 0; i < 42; i++) {
    const phase = i * 2.399 + t * (0.2 + (i % 4) * 0.05);
    const x = (width * ((i * 37 % 97) / 97) + sin(phase) * width * 0.025 + width) % width;
    const y = height * (0.43 + (i * 23 % 48) / 100) + cos(phase * 1.3) * 12;
    const glow = 0.35 + 0.65 * (0.5 + 0.5 * sin(phase * 2));
    fill(i % 3 === 0 ? color(255, 222, 151, 40 + glow * 90) :
      color(142, 230, 219, 35 + glow * 80));
    circle(x, y, 2 + glow * 4);
  }
}

function drawHiddenFinale() {
  drawFifthWorld();
  const elapsed = millis() - hiddenFinaleStartedAt;
  const gathering = constrain(elapsed / 4700, 0, 1);
  const departure = constrain((elapsed - 3200) / 3900, 0, 1);
  const easedDeparture = 1 - pow(1 - departure, 2.4);
  const trainX = lerp(width * 0.5, width * 1.1, easedDeparture);
  const trainY = lerp(height * 0.76, height * 0.42, easedDeparture);
  const trainScale = min(width * 0.44, height * 0.3) / 650 *
    (1 - easedDeparture * 0.68);

  drawHiddenConvergence(gathering, trainX, trainY);
  drawTrain(trainX, trainY, trainScale);
  if (elapsed >= 3200 && !hiddenFinaleLaunchCuePlayed) {
    hiddenFinaleLaunchCuePlayed = true;
    playHiddenEndingCue("launch");
  }

  if (elapsed < 7600) {
    const reflectionAlpha = constrain(map(elapsed, 250, 1900, 0, 255), 0, 255) *
      (elapsed > 4700 ? constrain(map(elapsed, 4700, 6500, 1, 0), 0, 1) : 1);
    fill(255, 237, 199, reflectionAlpha);
    drawCenteredTextInBox(hiddenReflectionText, width / 2, height * 0.25,
      width * 0.72, height * 0.15, constrain(width * 0.021, 14, 23));
    if (elapsed >= 5000) {
      noStroke();
      fill(255, 248, 233, constrain(map(elapsed, 5000, 7600, 0, 255), 0, 255));
      rect(0, 0, width, height);
    }
  } else {
    noStroke();
    fill(255, 248, 233);
    rect(0, 0, width, height);
  }

  if (elapsed < 7600) return;
  if (hiddenFinaleStoryStep < 0) {
    hiddenFinaleStoryStep = 0;
    hiddenFinaleStoryStartedAt = millis();
    playSFX("spiritAppear");
  }
  const story = [
    { speaker: "夢境精靈", text: "謝謝你，陪我走過這段旅程。" },
    { speaker: "夢境精靈", text: "原來，未知並不可怕。" },
    { speaker: "夢境精靈", text: "只要願意踏出第一步，就有機會遇見不一樣的世界。" },
    { speaker: "夢境精靈", text: "不過……我們好像該回去了。" },
    { speaker: "列車長", text: "記住，未知從來不是旅程的終點，而是下一場探索的開始。" }
  ];
  const entry = story[hiddenFinaleStoryStep];
  if (!entry) return;
  const typeElapsed = millis() - hiddenFinaleStoryStartedAt;
  const visibleCharacters = min(entry.text.length, floor(typeElapsed / 36));
  if (hiddenFinaleStoryStep < 4) {
    drawDreamSpirit(width * 0.24, height * 0.8,
      constrain(min(width, height) * 0.19, 94, 176), millis());
  } else {
    drawConductor(width * 0.76, height * 0.78,
      constrain(min(width, height) * 0.17, 86, 154));
  }
  drawEndingDialoguePanel(entry.speaker,
    entry.text.substring(0, visibleCharacters), height * 0.24);
  if (visibleCharacters >= entry.text.length) {
    fill(64, 67, 87, 220);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.012, 10, 14));
    text("按 Enter 或點擊「繼續」", width / 2, height * 0.94);
    drawActionButton("繼續", width * 0.86, height * 0.91,
      constrain(width * 0.14, 112, 160), 42, "hiddenEndingContinue");
  }
}

function drawEndingDialoguePanel(speaker, message, y) {
  const panelW = min(width * 0.84, 850);
  const panelH = constrain(height * 0.18, 106, 144);
  const panelX = (width - panelW) / 2;
  const panelY = y - panelH / 2;
  noStroke();
  fill(255, 250, 239, 238);
  roundedRect(panelX, panelY, panelW, panelH, 20);
  stroke(190, 160, 112, 190);
  strokeWeight(1.5);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 20);
  noStroke();
  fill(127, 97, 63);
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.015, 11, 17));
  text(speaker, panelX + 24, panelY + panelH * 0.25);
  fill(63, 54, 49);
  drawCenteredTextInBox(message, width / 2, panelY + panelH * 0.62,
    panelW - 44, panelH * 0.56, constrain(width * 0.021, 14, 23));
  textAlign(CENTER, CENTER);
}

function advanceHiddenFinaleStory() {
  if (scene !== "hiddenFinale" || hiddenFinaleStoryStep < 0) return;
  const story = [
    "謝謝你，陪我走過這段旅程。",
    "原來，未知並不可怕。",
    "只要願意踏出第一步，就有機會遇見不一樣的世界。",
    "不過……我們好像該回去了。",
    "記住，未知從來不是旅程的終點，而是下一場探索的開始。"
  ];
  const message = story[hiddenFinaleStoryStep];
  if (!message) return;
  if (millis() - hiddenFinaleStoryStartedAt < min(message.length * 36, 2800)) {
    playSFX("disabled");
    return;
  }
  hiddenFinaleStoryStep++;
  hiddenFinaleStoryStartedAt = millis();
  if (hiddenFinaleStoryStep === 4) {
    playSFX("trainArrival");
    playSFX("conductorSpeak", { delay: 0.3 });
  }
  if (hiddenFinaleStoryStep >= story.length) beginWakingEnding();
  else playSFX("dialogOpen");
}

function beginWakingEnding() {
  scene = "waking";
  wakingStartedAt = millis();
  wakingTicketCuePlayed = false;
  wakingTicketFlipped = false;
  wakingTicketFlipStartedAt = 0;
  playSFX("ambientDawn");
}

function drawIllustratedWakingRoom(elapsed) {
  const warm = constrain(map(elapsed, 0, 2200, 0, 1), 0, 1);
  const wallTop = color(lerp(247, 238, warm), lerp(238, 218, warm), lerp(220, 188, warm));
  const wallBottom = color(lerp(235, 221, warm), lerp(218, 198, warm), lerp(194, 163, warm));

  noStroke();
  for (let y = 0; y < height * 0.75; y += 4) {
    const ratio = y / max(1, height * 0.75);
    fill(lerp(red(wallTop), red(wallBottom), ratio),
      lerp(green(wallTop), green(wallBottom), ratio),
      lerp(blue(wallTop), blue(wallBottom), ratio));
    rect(0, y, width, 5);
  }

  fill(122, 82, 55);
  rect(0, height * 0.74, width, height * 0.26);
  fill(151, 107, 69);
  rect(0, height * 0.74, width, height * 0.018);
  stroke(91, 58, 43, 70);
  strokeWeight(1);
  for (let i = 0; i < 15; i++) {
    const lineY = height * (0.77 + i * 0.018);
    line(0, lineY, width, lineY + sin(i * 1.7) * 2);
  }
  noStroke();

  const windowW = min(width * 0.38, 560);
  const windowH = min(height * 0.43, 390);
  const windowX = width * 0.52 - windowW / 2;
  const windowY = height * 0.16;

  noStroke();
  fill(92, 57, 40);
  roundedRect(windowX - 18, windowY - 18, windowW + 36, windowH + 36, 10);
  fill(71, 47, 38);
  roundedRect(windowX - 10, windowY - 10, windowW + 20, windowH + 20, 6);
  fill(178, 211, 218);
  rect(windowX, windowY, windowW, windowH);
  fill(249, 237, 196);
  circle(windowX + windowW * 0.78, windowY + windowH * 0.24,
    min(windowW, windowH) * 0.13);

  noStroke();
  for (let i = 0; i < 6; i++) {
    const cloudX = windowX + ((i * 91 + millis() * 0.006) % (windowW + 120)) - 60;
    const cloudY = windowY + windowH * (0.18 + (i % 3) * 0.2);
    fill(255, 250, 224, 155);
    ellipse(cloudX, cloudY, 70 + i * 5, 18);
    ellipse(cloudX + 24, cloudY - 7, 38, 24);
  }

  stroke(105, 69, 49, 170);
  strokeWeight(8);
  line(windowX + windowW * 0.5, windowY, windowX + windowW * 0.5, windowY + windowH);
  line(windowX, windowY + windowH * 0.5, windowX + windowW, windowY + windowH * 0.5);
  noStroke();

  const curtainSway = sin(millis() * 0.0012) * windowW * 0.018;
  fill(172, 132, 112);
  beginShape();
  vertex(windowX - windowW * 0.08, windowY - 12);
  vertex(windowX + windowW * 0.23, windowY - 12);
  vertex(windowX + windowW * 0.19 + curtainSway, windowY + windowH + 38);
  vertex(windowX - windowW * 0.12, windowY + windowH + 28);
  endShape(CLOSE);
  beginShape();
  vertex(windowX + windowW * 0.77, windowY - 12);
  vertex(windowX + windowW * 1.08, windowY - 12);
  vertex(windowX + windowW * 1.12, windowY + windowH + 28);
  vertex(windowX + windowW * 0.81 + curtainSway, windowY + windowH + 38);
  endShape(CLOSE);

  noFill();
  stroke(211, 176, 146, 150);
  strokeWeight(2);
  for (let i = 0; i < 5; i++) {
    const cx = windowX - windowW * 0.06 + i * windowW * 0.045;
    bezier(cx, windowY + 2, cx + 6, windowY + windowH * 0.4,
      cx - 4, windowY + windowH * 0.76, cx + curtainSway * 0.4,
      windowY + windowH + 22);
  }
  noStroke();

  fill(255, 241, 189, 28 + warm * 48);
  beginShape();
  vertex(windowX + windowW * 0.28, windowY + windowH);
  vertex(windowX + windowW * 0.64, windowY + windowH);
  vertex(width * 0.68, height * 0.92);
  vertex(width * 0.38, height * 0.92);
  endShape(CLOSE);

  const bedX = width * 0.1;
  const bedY = height * 0.67;
  const bedW = width * 0.31;
  const bedH = height * 0.22;
  fill(89, 58, 43);
  roundedRect(bedX - 8, bedY - 8, bedW + 16, bedH + 28, 12);
  fill(124, 86, 61);
  roundedRect(bedX, bedY - 28, bedW, bedH + 26, 12);
  fill(238, 228, 208);
  roundedRect(bedX + 10, bedY - 18, bedW - 20, bedH, 18);
  fill(224, 211, 190);
  roundedRect(bedX + bedW * 0.08, bedY - 32, bedW * 0.28, bedH * 0.28, 14);
  roundedRect(bedX + bedW * 0.4, bedY - 32, bedW * 0.28, bedH * 0.28, 14);
  fill(187, 163, 145);
  beginShape();
  vertex(bedX + bedW * 0.18, bedY + 8);
  bezierVertex(bedX + bedW * 0.31, bedY - 8,
    bedX + bedW * 0.54, bedY + 4, bedX + bedW * 0.63, bedY + bedH * 0.72);
  vertex(bedX + bedW * 0.18, bedY + bedH * 0.72);
  endShape(CLOSE);

  const tableX = width * 0.78;
  const tableY = height * 0.58;
  const tableW = width * 0.23;
  const tableH = height * 0.14;
  fill(116, 79, 55);
  roundedRect(tableX - tableW / 2, tableY, tableW, tableH, 10);
  fill(89, 59, 45);
  rect(tableX - tableW * 0.38, tableY + tableH, 10, height * 0.18);
  rect(tableX + tableW * 0.34, tableY + tableH, 10, height * 0.18);
  fill(232, 219, 191);
  rect(tableX - tableW * 0.28, tableY - 18, tableW * 0.56, 25, 4);
  stroke(178, 151, 112, 150);
  strokeWeight(1);
  for (let i = 0; i < 4; i++) {
    line(tableX - tableW * 0.22, tableY - 10 + i * 5,
      tableX + tableW * 0.22, tableY - 10 + i * 5);
  }
  noStroke();

  fill(99, 73, 57);
  rect(tableX - tableW * 0.45, tableY - 92, 8, 74, 4);
  fill(248, 218, 157);
  ellipse(tableX - tableW * 0.41, tableY - 112, 48, 30);
  fill(255, 237, 188, 95);
  ellipse(tableX - tableW * 0.41, tableY - 112, 82, 54);

  const plantX = width * 0.78;
  const plantY = height * 0.86;
  fill(155, 105, 70);
  roundedRect(plantX - 28, plantY - 12, 56, 54, 8);
  noStroke();
  for (let i = 0; i < 7; i++) {
    const angle = -1.25 + i * 0.42;
    push();
    translate(plantX, plantY - 8);
    rotate(angle);
    fill(i % 2 ? color(99, 137, 104) : color(126, 158, 111));
    ellipse(0, -42, 24, 58);
    pop();
  }

  noStroke();
  for (let i = 0; i < 18; i++) {
    const phase = millis() * 0.00018 + i * 1.83;
    const x = width * (0.12 + ((i * 47) % 72) / 100) +
      sin(phase) * 8;
    const y = height * (0.15 + ((i * 29) % 58) / 100) +
      cos(phase * 1.2) * 5;
    const alpha = 45 + 55 * (0.5 + 0.5 * sin(phase * 2));
    fill(255, 229, 162, alpha);
    drawStarShape(x, y, i % 6 === 0 ? 3 : 1.7, i % 6 === 0 ? 1.2 : 0.7, 5);
  }
}

function drawWakingEnding() {
  const elapsed = millis() - wakingStartedAt;
  drawIllustratedWakingRoom(elapsed);
  const fadeIn = constrain(map(elapsed, 0, 2000, 0, 255), 0, 255);
  noStroke();
  fill(255, 250, 239, 255 - fadeIn);
  rect(0, 0, width, height);

  const titleAlpha = constrain(map(elapsed, 1500, 3800, 0, 255), 0, 255);
  if (titleAlpha > 0) {
    stroke(171, 132, 82, titleAlpha * 0.65);
    strokeWeight(1);
    line(width * 0.28, height * 0.072, width * 0.36, height * 0.072);
    line(width * 0.64, height * 0.072, width * 0.72, height * 0.072);
    noStroke();
    fill(105, 78, 53, titleAlpha);
    textFont("Noto Serif TC, serif");
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.035, 24, 42));
    text("原來，是一場夢嗎？", width / 2, height * 0.06);
    textFont("Noto Sans TC, sans-serif");
  }

  const focus = constrain(map(elapsed, 5600, 9000, 0, 1), 0, 1);
  const ticketX = lerp(width * 0.72, width * 0.5, focus);
  const ticketY = lerp(height * 0.69, height * 0.57, focus);
  const ticketW = lerp(constrain(width * 0.2, 120, 230), min(width * 0.64, 760), focus);
  const ticketH = lerp(constrain(height * 0.13, 66, 100), constrain(height * 0.32, 150, 260), focus);
  const ticketAlpha = constrain(map(elapsed, 4800, 6800, 0, 255), 0, 255);
  if (ticketAlpha > 0) {
    drawWakingMemoryTicket(ticketX, ticketY, ticketW, ticketH, ticketAlpha,
      elapsed - wakingTicketFlipStartedAt);
    addMapTarget(ticketX, ticketY, ticketW, ticketH, "wakingTicket");
  }
  if (elapsed >= 6000 && !wakingTicketCuePlayed) {
    wakingTicketCuePlayed = true;
    playSFX("ticketReveal");
  }

  const endingAlpha = constrain(map(elapsed, 9000, 11000, 0, 255), 0, 255);
  if (endingAlpha > 0) {
    for (let i = 0; i < 8; i++) {
      const particleX = width * (0.42 + i * 0.022) +
        sin(elapsed * 0.0012 + i) * 5;
      const particleY = height * 0.795 + cos(elapsed * 0.0017 + i) * 6;
      noStroke();
      fill(255, 223, 159, endingAlpha * (0.35 + 0.4 * (0.5 + 0.5 * sin(elapsed * 0.003 + i))));
      circle(particleX, particleY, i % 3 === 0 ? 2.4 : 1.4);
    }
    fill(105, 78, 53, endingAlpha);
    textFont("Noto Serif TC, serif");
    textSize(constrain(width * 0.021, 15, 24));
    drawCenteredTextInBox("未知從來不是旅程的終點，而是下一場探索的開始。",
      width / 2, height * 0.82, width * 0.82, height * 0.07,
      constrain(width * 0.021, 15, 24));
  }
  fill(91, 67, 46, constrain(map(elapsed, 10800, 12200, 0, 255), 0, 255));
  textFont("Noto Sans TC, sans-serif");
  textSize(constrain(width * 0.022, 16, 26));
  text("THE END", width / 2, height * 0.885);
  noFill();
  stroke(171, 132, 82, constrain(map(elapsed, 10800, 12200, 0, 175), 0, 175));
  strokeWeight(1);
  line(width * 0.42, height * 0.885, width * 0.465, height * 0.885);
  line(width * 0.535, height * 0.885, width * 0.58, height * 0.885);
  noStroke();
  if (elapsed >= 12000) {
    drawActionButton("重新開始旅程", width / 2, height * 0.955,
      constrain(width * 0.24, 180, 260), 42, "restart");
  }
}

function drawWakingRoom(elapsed) {
  const warm = constrain(map(elapsed, 0, 2200, 0, 1), 0, 1);
  const topColor = color(lerp(251, 248, warm), lerp(246, 236, warm), lerp(238, 210, warm));
  const bottomColor = color(245, 220, 188);
  noStroke();
  for (let y = 0; y < height * 0.78; y += 4) {
    const ratio = y / max(1, height * 0.78);
    fill(lerp(red(topColor), red(bottomColor), ratio * 0.45),
      lerp(green(topColor), green(bottomColor), ratio * 0.45),
      lerp(blue(topColor), blue(bottomColor), ratio * 0.45));
    rect(0, y, width, 5);
  }
  noStroke();
  fill(229, 210, 184);
  rect(0, height * 0.74, width, height * 0.26);
  stroke(196, 163, 127, 45);
  strokeWeight(1);
  for (let i = 0; i < 12; i++) {
    const lineY = height * 0.76 + i * height * 0.022;
    line(0, lineY, width, lineY + sin(i) * 3);
  }
  noStroke();

  const windowX = width * 0.12;
  const windowY = height * 0.12;
  const windowW = width * 0.3;
  const windowH = height * 0.34;
  noStroke();
  fill(255, 237, 183, 34);
  triangle(windowX + windowW * 0.2, windowY + windowH,
    width * 0.82, height * 0.92, windowX + windowW * 0.8, windowY + windowH);
  fill(255, 247, 211, 48);
  beginShape();
  vertex(windowX + windowW * 0.35, windowY + windowH);
  vertex(windowX + windowW * 0.58, windowY + windowH);
  vertex(width * 0.68, height * 0.92);
  vertex(width * 0.46, height * 0.92);
  endShape(CLOSE);
  fill(175, 206, 221);
  rect(windowX, windowY, windowW, windowH, 5);
  noStroke();
  for (let i = 0; i < 5; i++) {
    const cloudX = windowX + ((i * 67 + millis() * 0.004) % (windowW + 50)) - 25;
    const cloudY = windowY + windowH * (0.18 + (i % 3) * 0.19);
    fill(255, 255, 249, 155);
    ellipse(cloudX, cloudY, 34 + i * 4, 10 + i * 2);
    ellipse(cloudX + 17, cloudY - 4, 24, 13);
  }
  fill(251, 221, 165);
  circle(windowX + windowW * 0.73, windowY + windowH * 0.29,
    min(windowW, windowH) * 0.2);
  fill(228, 238, 232);
  rect(windowX + windowW * 0.48, windowY, 8, windowH);
  rect(windowX, windowY + windowH * 0.56, windowW, 7);
  const curtainSway = sin(millis() * 0.001) * width * 0.008;
  fill(170, 135, 166);
  beginShape();
  vertex(windowX - 18, windowY - 12);
  vertex(windowX + windowW * 0.24, windowY - 12);
  vertex(windowX + windowW * 0.27 + curtainSway, windowY + windowH + 24);
  vertex(windowX - 8, windowY + windowH + 18);
  endShape(CLOSE);
  beginShape();
  vertex(windowX + windowW * 0.76, windowY - 12);
  vertex(windowX + windowW + 18, windowY - 12);
  vertex(windowX + windowW + 8, windowY + windowH + 18);
  vertex(windowX + windowW * 0.73 + curtainSway, windowY + windowH + 24);
  endShape(CLOSE);
  noFill();
  stroke(145, 109, 142, 95);
  strokeWeight(2);
  bezier(windowX - 10, windowY + windowH * 0.1,
    windowX + curtainSway, windowY + windowH * 0.5,
    windowX + 10, windowY + windowH * 0.72,
    windowX - 2, windowY + windowH + 12);
  bezier(windowX + windowW + 10, windowY + windowH * 0.1,
    windowX + windowW - curtainSway, windowY + windowH * 0.5,
    windowX + windowW - 10, windowY + windowH * 0.72,
    windowX + windowW + 2, windowY + windowH + 12);
  noStroke();

  noStroke();
  for (let i = 0; i < 26; i++) {
    const phase = millis() * 0.00018 + i * 1.71;
    const dustX = width * (0.24 + ((i * 37) % 58) / 100) +
      sin(phase) * width * 0.012;
    const dustY = height * (0.18 + ((i * 23) % 48) / 100) +
      cos(phase * 1.3) * 6;
    const alpha = 70 + 55 * (0.5 + 0.5 * sin(phase * 2));
    fill(255, 237, 190, alpha);
    circle(dustX, dustY, i % 6 === 0 ? 2.8 : 1.4);
  }

  const bedX = width * 0.47;
  const bedY = height * 0.65;
  noStroke();
  fill(151, 129, 127);
  rect(bedX, bedY, width * 0.48, height * 0.2, 18);
  fill(241, 231, 218);
  rect(bedX + width * 0.035, bedY - height * 0.06,
    width * 0.4, height * 0.19, 16);
  fill(211, 191, 190);
  rect(bedX + width * 0.05, bedY - height * 0.055,
    width * 0.13, height * 0.065, 12);
  fill(250, 241, 226);
  beginShape();
  vertex(bedX + width * 0.19, bedY - height * 0.03);
  bezierVertex(bedX + width * 0.26, bedY - height * 0.07,
    bedX + width * 0.34, bedY - height * 0.02,
    bedX + width * 0.38, bedY + height * 0.05);
  vertex(bedX + width * 0.38, bedY + height * 0.14);
  vertex(bedX + width * 0.19, bedY + height * 0.14);
  endShape(CLOSE);
  stroke(198, 174, 164, 90);
  strokeWeight(1);
  line(bedX + width * 0.23, bedY - height * 0.01,
    bedX + width * 0.23, bedY + height * 0.11);
  noStroke();

  const tableX = width * 0.73;
  const tableY = height * 0.62;
  fill(135, 99, 77);
  rect(tableX, tableY, width * 0.17, height * 0.035, 5);
  rect(tableX + width * 0.025, tableY + height * 0.035, 7, height * 0.17);
  rect(tableX + width * 0.14, tableY + height * 0.035, 7, height * 0.17);
  fill(245, 237, 220);
  rect(tableX + width * 0.035, tableY - height * 0.035,
    width * 0.065, height * 0.026, 3);
  stroke(190, 175, 153);
  line(tableX + width * 0.045, tableY - height * 0.025,
    tableX + width * 0.09, tableY - height * 0.025);
  noStroke();

  fill(249, 237, 210);
  roundedRect(tableX + width * 0.045, tableY - height * 0.092,
    width * 0.075, height * 0.057, 5);
  stroke(183, 147, 102, 145);
  for (let i = 0; i < 4; i++) {
    line(tableX + width * 0.052, tableY - height * 0.082 + i * 7,
      tableX + width * 0.105, tableY - height * 0.082 + i * 7);
  }
  noStroke();
  fill(134, 111, 82);
  rect(tableX + width * 0.018, tableY - height * 0.12,
    width * 0.006, height * 0.105, 3);
  fill(255, 219, 143, 90);
  triangle(tableX - width * 0.015, tableY - height * 0.12,
    tableX + width * 0.03, tableY - height * 0.15,
    tableX + width * 0.055, tableY - height * 0.12);
  fill(255, 239, 188);
  ellipse(tableX + width * 0.014, tableY - height * 0.145,
    width * 0.02, height * 0.032);

  const plantX = width * 0.08;
  const plantY = height * 0.69;
  noStroke();
  fill(159, 111, 78);
  roundedRect(plantX - 18, plantY, 36, height * 0.09, 8);
  for (let i = 0; i < 5; i++) {
    const angle = -0.9 + i * 0.45;
    push();
    translate(plantX, plantY);
    rotate(angle);
    fill(i % 2 ? color(111, 150, 112) : color(137, 174, 126));
    ellipse(0, -30 - i * 3, 20, 42);
    pop();
  }

  drawWakingTicket(tableX + width * 0.13, tableY - height * 0.028,
    min(width * 0.13, 145), min(height * 0.065, 54), 235, true);
}

function drawWakingTicket(x, y, w, h, alpha, small = false) {
  const left = x - w / 2;
  const top = y - h / 2;
  noStroke();
  fill(255, 246, 220, alpha);
  roundedRect(left, top, w, h, min(h * 0.12, 14));
  stroke(177, 137, 83, alpha);
  strokeWeight(max(1, h * 0.008));
  noFill();
  roundedRect(left + 3, top + 3, w - 6, h - 6, min(h * 0.1, 12));
  noStroke();
  if (small) {
    fill(111, 77, 47, alpha);
    textAlign(CENTER, CENTER);
    textSize(constrain(min(w, h) * 0.16, 8, 12));
    text("夢境列車", x, y);
    return;
  }
  fill(108, 72, 43, alpha);
  textAlign(CENTER, CENTER);
  textSize(constrain(min(w * 0.075, h * 0.2), 14, 25));
  text("《夢境列車》", x, top + h * 0.22);
  stroke(190, 160, 116, alpha * 0.8);
  line(left + w * 0.12, top + h * 0.36, left + w * 0.88, top + h * 0.36);
  noStroke();
  textAlign(LEFT, CENTER);
  textSize(constrain(min(w * 0.047, h * 0.135), 11, 17));
  const detailX = left + w * 0.13;
  const lineGap = h * 0.15;
  text("乘客：夢境探索者", detailX, top + h * 0.5);
  text("旅程：未知", detailX, top + h * 0.5 + lineGap);
  text("下一站：尚未揭曉", detailX, top + h * 0.5 + lineGap * 2);
  textAlign(CENTER, CENTER);
}

function drawWakingMemoryTicket(x, y, w, h, alpha, flipElapsed) {
  const flipProgress = wakingTicketFlipped ?
    constrain(flipElapsed / 700, 0, 1) : 0;
  const flipAngle = flipProgress * PI;
  const scaleX = cos(flipAngle);
  const flipDepth = abs(scaleX);
  const left = x - w / 2;
  const top = y - h / 2;

  noStroke();
  fill(171, 132, 82, alpha * 0.14);
  ellipse(x, y + h * 0.55, w * (1.05 + flipProgress * 0.08),
    h * 0.16);
  fill(255, 224, 155, alpha * 0.12);
  ellipse(x, y, w * 1.12, h * 1.12);

  push();
  translate(x, y);
  scale(max(0.035, flipDepth), 1);
  const localLeft = -w / 2;
  const localTop = -h / 2;

  noStroke();
  fill(250, 241, 215, alpha);
  roundedRect(localLeft, localTop, w, h, 14);
  fill(255, 248, 226, alpha * 0.85);
  roundedRect(localLeft + 8, localTop + 8, w - 16, h - 16, 10);

  stroke(174, 137, 82, alpha);
  strokeWeight(max(1.2, w * 0.004));
  noFill();
  roundedRect(localLeft + 4, localTop + 4, w - 8, h - 8, 12);
  stroke(255, 250, 232, alpha);
  strokeWeight(max(0.8, w * 0.002));
  roundedRect(localLeft + 9, localTop + 9, w - 18, h - 18, 9);

  noStroke();
  const cornerSize = min(w, h) * 0.07;
  for (const corner of [
    [localLeft + 16, localTop + 16],
    [localLeft + w - 16, localTop + 16],
    [localLeft + 16, localTop + h - 16],
    [localLeft + w - 16, localTop + h - 16]
  ]) {
    fill(181, 145, 89, alpha * 0.42);
    drawStarShape(corner[0], corner[1], cornerSize, cornerSize * 0.42, 4);
  }

  if (!wakingTicketFlipped || cos(flipAngle) >= 0) {
    textFont("Noto Serif TC, serif");
    fill(102, 73, 48, alpha);
    textAlign(CENTER, TOP);
    textSize(constrain(w * 0.055, 18, 32));
    text("《夢境列車》", 0, localTop + h * 0.08);
    textFont("Noto Sans TC, sans-serif");
    textSize(constrain(w * 0.018, 8, 12));
    textAlign(CENTER, TOP);
    fill(142, 112, 73, alpha);
    text("DREAM EXPRESS　／　NO. 1004", 0, localTop + h * 0.22);

    stroke(171, 137, 84, alpha * 0.72);
    strokeWeight(1);
    line(localLeft + w * 0.12, localTop + h * 0.32,
      localLeft + w * 0.88, localTop + h * 0.32);
    noStroke();

    textAlign(LEFT, TOP);
    textFont("Noto Serif TC, serif");
    textSize(constrain(w * 0.023, 11, 15));
    fill(91, 67, 46, alpha);
    const infoX = localLeft + w * 0.12;
    const infoY = localTop + h * 0.39;
    const lineGap = h * 0.115;
    text("乘客　夢境探索者", infoX, infoY);
    text("旅程　未知", infoX, infoY + lineGap);
    text("下一站　尚未揭曉", infoX, infoY + lineGap * 2);

    textFont("Noto Sans TC, sans-serif");
    textAlign(CENTER, TOP);
    textSize(constrain(w * 0.014, 8, 10));
    fill(139, 108, 72, alpha);
    text("四站旅程紀念", localLeft + w * 0.51,
      localTop + h * 0.38);
    noStroke();
    for (let i = 0; i < 4; i++) {
      const dotX = localLeft + w * (0.39 + i * 0.08);
      const dotY = localTop + h * 0.50;
      fill(168, 129, 76, alpha * 0.22);
      circle(dotX, dotY, 24);
      fill(247, 211, 139, alpha);
      drawStarShape(dotX, dotY, 7, 3, 5);
    }
    stroke(171, 137, 84, alpha * 0.55);
    strokeWeight(1);
    line(localLeft + w * 0.39, localTop + h * 0.50,
      localLeft + w * 0.63, localTop + h * 0.50);
    noStroke();

    textAlign(LEFT, TOP);
    textSize(constrain(w * 0.014, 8, 11));
    fill(139, 108, 72, alpha);
    const dateText = new Date().toLocaleDateString("zh-TW");
    text("旅程日期　" + dateText, infoX, localTop + h * 0.74);
    text("夢境星座　10 / 10", infoX, localTop + h * 0.82);

    textFont("Noto Sans TC, sans-serif");
    textAlign(RIGHT, BOTTOM);
    textSize(constrain(w * 0.014, 8, 11));
    fill(139, 108, 72, alpha);
    text("星光收藏版", localLeft + w * 0.88, localTop + h * 0.91);

    drawWakingConstellation(localLeft + w * 0.76,
      localTop + h * 0.56, min(w, h) * 0.105,
      alpha, millis());

    noFill();
    stroke(178, 143, 90, alpha * 0.75);
    strokeWeight(1);
    for (let i = 0; i < 7; i++) {
      const cutY = localTop + h * (0.42 + i * 0.072);
      line(localLeft + w * 0.94, cutY,
        localLeft + w * 0.985, cutY);
    }
  } else {
    textFont("Noto Serif TC, serif");
    fill(102, 73, 48, alpha);
    textAlign(CENTER, TOP);
    textSize(constrain(w * 0.034, 14, 21));
    text("感謝你搭乘夢境列車。", 0, localTop + h * 0.28);
    textFont("Noto Sans TC, sans-serif");
    textSize(constrain(w * 0.024, 10, 15));
    fill(91, 67, 46, alpha);
    text("下一次的旅程，將由你自己決定目的地。", 0, localTop + h * 0.40);
    if (hiddenReflectionText) {
      textFont("Noto Serif TC, serif");
      textSize(constrain(w * 0.017, 8, 12));
      fill(126, 91, 61, alpha);
      drawCenteredTextInBox("旅程心得　" + hiddenReflectionText, 0,
        localTop + h * 0.55, w * 0.72, h * 0.16,
        constrain(w * 0.017, 8, 12));
    }
    textFont("Noto Serif TC, serif");
    textSize(constrain(w * 0.022, 10, 14));
    fill(142, 112, 73, alpha);
    text("P.S. 夢境精靈還在等你。", 0, localTop + h * 0.68);
  }
  pop();

  if (!wakingTicketFlipped && elapsedTimeSafe()) {
    fill(112, 84, 58, alpha);
    textFont("Noto Sans TC, sans-serif");
    textAlign(CENTER, TOP);
    textSize(constrain(w * 0.018, 8, 12));
    text("點擊車票，查看背面", x, top + h + 10);
  }
}

function elapsedTimeSafe() {
  return millis() - wakingStartedAt >= 6800;
}

function drawWakingConstellation(centerX, centerY, radius, alpha, elapsed) {
  if (!dreamConstellationNodes || dreamConstellationNodes.length === 0) return;
  const points = dreamConstellationNodes.map(node => ({
    x: centerX + node.x * radius,
    y: centerY + node.y * radius
  }));
  const pulse = 0.5 + 0.5 * sin(elapsed * 0.004);
  noFill();
  stroke(178, 139, 82, alpha * (0.55 + pulse * 0.25));
  strokeWeight(1.2);
  for (let i = 0; i < points.length; i++) {
    const next = points[(i + 1) % points.length];
    line(points[i].x, points[i].y, next.x, next.y);
  }
  noStroke();
  for (let i = 0; i < points.length; i++) {
    fill(255, 218, 145, alpha * (0.7 + pulse * 0.3));
    drawStarShape(points[i].x, points[i].y, 3.5, 1.5, 5);
  }
}

function drawHiddenConvergence(progress, targetX, targetY) {
  const eased = 1 - pow(1 - progress, 2);
  const origins = [
    [width * 0.08, height * 0.34], [width * 0.92, height * 0.31],
    [width * 0.12, height * 0.82], [width * 0.88, height * 0.82]
  ];
  noFill();
  strokeWeight(2);
  for (let i = 0; i < origins.length; i++) {
    const [x, y] = origins[i];
    stroke(i % 2 === 0 ? color(255, 215, 147, 45 + eased * 115) :
      color(151, 166, 255, 45 + eased * 115));
    bezier(x, y, lerp(x, targetX, 0.25), y - height * 0.12,
      lerp(x, targetX, 0.75), targetY + height * 0.12, targetX, targetY);
  }

  noStroke();
  for (const particle of hiddenFinaleParticles) {
    const localProgress = constrain((progress - particle.delay) /
      max(0.01, 1 - particle.delay), 0, 1);
    const easedProgress = 1 - pow(1 - localProgress, 2);
    const x = lerp(particle.x, targetX, easedProgress) +
      sin(millis() * 0.002 + particle.delay * 19) * (1 - easedProgress) * 10;
    const y = lerp(particle.y, targetY, easedProgress) +
      cos(millis() * 0.0023 + particle.delay * 17) * (1 - easedProgress) * 8;
    const alpha = 115 + easedProgress * 140;
    fill(particle.hue === 0 ? color(255, 220, 150, alpha) :
      color(161, 183, 255, alpha));
    circle(x, y, particle.size * (1 + easedProgress));
  }
}

function drawHiddenEndingCredits(progress) {
  const panelW = min(width * 0.9, 920);
  const panelH = height * 0.88;
  const panelX = (width - panelW) / 2;
  const panelY = (height - panelH) / 2;
  noStroke();
  fill(12, 16, 45, 180 + progress * 60);
  roundedRect(panelX, panelY, panelW, panelH, 24);
  stroke(237, 207, 151, 125 + progress * 55);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 24);
  noStroke();

  textAlign(CENTER, CENTER);
  fill(245, 229, 198, 255 * progress);
  textSize(constrain(width * 0.021, 15, 23));
  text("《夢境列車：下一站是未知》", width / 2, height * 0.13);
  fill(255, 225, 164, 255 * progress);
  textSize(constrain(width * 0.032, 21, 36));
  text("不存在的終點站", width / 2, height * 0.23);
  fill(255, 239, 207, 255 * progress);
  drawCenteredTextInBox("未知從來不是旅程的終點，而是下一場探索的開始。",
    width / 2, height * 0.36, width * 0.84, height * 0.14,
    constrain(width * 0.024, 16, 28));

  fill(222, 211, 187, 255 * progress);
  textSize(constrain(width * 0.016, 12, 18));
  text("你的旅程心得", width / 2, height * 0.49);
  const reflectionSize = constrain(width * 0.015, 9, 17);
  const reflectionWidth = width * 0.78;
  const reflectionHeight = height * 0.2;
  fill(246, 239, 220, 255 * progress);
  drawCenteredTextInBox(hiddenReflectionText, width / 2, height * 0.64,
    reflectionWidth, reflectionHeight, reflectionSize);
}

function drawFinaleStation() {
  const pulse = 0.5 + 0.5 * sin(millis() * 0.0016);
  const stationTop = height * 0.29;
  const stationBottom = height * 0.51;
  const stationW = width * 0.62;

  noStroke();
  fill(20, 23, 62, 155);
  roundedRect(width / 2 - stationW / 2, stationTop, stationW, stationBottom - stationTop, 28);
  stroke(236, 205, 143, 125 + pulse * 80);
  strokeWeight(3);
  noFill();
  roundedRect(width / 2 - stationW / 2, stationTop, stationW, stationBottom - stationTop, 28);

  noStroke();
  fill(61, 58, 112, 235);
  roundedRect(width * 0.24, height * 0.32, width * 0.08, height * 0.19, 16);
  roundedRect(width * 0.68, height * 0.32, width * 0.08, height * 0.19, 16);
  fill(248, 217, 153, 165);
  rect(width * 0.265, height * 0.35, width * 0.03, height * 0.13, 7);
  rect(width * 0.705, height * 0.35, width * 0.03, height * 0.13, 7);

  for (let i = 0; i < 5; i++) {
    fill(247, 215, 151, 15 + pulse * 16);
    ellipse(width / 2, height * 0.35, width * (0.25 + i * 0.09), height * (0.09 + i * 0.025));
  }
  fill(255, 229, 174);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.022, 16, 24));
  text("夢境終點站", width / 2, height * 0.35);

  noStroke();
  fill(218, 198, 155, 115);
  rect(0, height * 0.51, width, 3);
  fill(16, 20, 51, 125);
  rect(0, height * 0.52, width, height * 0.48);
  drawCloud(width * 0.14 + sin(millis() * 0.00015) * 24, height * 0.86, width / 330, 32);
  drawCloud(width * 0.48 + cos(millis() * 0.00012) * 19, height * 0.91, width / 370, 26);
  drawCloud(width * 0.84 + sin(millis() * 0.00017) * 21, height * 0.85, width / 340, 34);
}

function drawFinaleConductor() {
  const conductorSize = constrain(min(width, height) * 0.075, 48, 74);
  const conductorX = width * 0.92;
  const conductorY = height * 0.405;
  drawConductor(conductorX, conductorY, conductorSize);
}

function drawFinaleCertificate() {
  const panelW = min(width * 0.9, 900);
  const panelH = height * 0.37;
  const panelX = (width - panelW) / 2;
  const panelY = height * 0.52;
  drawNotebookPanel(panelX, panelY, panelW, panelH);

  textAlign(CENTER, CENTER);
  glowingText("夢境探索者證書", width / 2, panelY + panelH * 0.08 - 19,
    constrain(width * 0.031, 21, 33), color(255, 231, 179));

  const badgeX = panelX + panelW * 0.88;
  const badgeY = panelY + panelH * 0.1;
  noStroke();
  fill(235, 198, 127, 45);
  circle(badgeX, badgeY, min(width, height) * 0.09);
  fill(247, 220, 159);
  textSize(constrain(width * 0.019, 14, 21));
  text("4/4", badgeX, badgeY);

  for (let i = 0; i < stations.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cardX = panelX + panelW * (col === 0 ? 0.28 : 0.72);
    const cardY = panelY + panelH * (0.25 + row * 0.12);
    noStroke();
    fill(38, 42, 78, 210);
    roundedRect(cardX - panelW * 0.21, cardY - panelH * 0.045,
      panelW * 0.42, panelH * 0.09, 10);
    fill(stations[i].color[0], stations[i].color[1], stations[i].color[2]);
    textSize(constrain(width * 0.014, 11, 16));
    text(stations[i].name + "　·　" + stations[i].topic, cardX, cardY);
  }

  fill(246, 222, 169);
  textSize(constrain(width * 0.013, 10, 14));
  text("旅程紀念車票　✦　四張全數收藏", width / 2, panelY + panelH * 0.47);

  const ticketGap = 10;
  const ticketW = (panelW - ticketGap * 5) / 4;
  const ticketH = min(panelH * 0.22, 86);
  const ticketY = panelY + panelH * 0.70;
  for (let i = 0; i < stations.length; i++) {
    const ticketX = panelX + ticketGap + ticketW / 2 + i * (ticketW + ticketGap);
    drawFinaleTicket(ticketX, ticketY, ticketW, ticketH, stations[i]);
  }
}

function drawFinaleTicket(x, y, w, h, station) {
  noStroke();
  fill(28, 34, 69, 245);
  roundedRect(x - w / 2, y - h / 2, w, h, 11);
  stroke(station.color[0], station.color[1], station.color[2], 220);
  strokeWeight(1.5);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 11);
  noStroke();
  fill(station.color[0], station.color[1], station.color[2], 230);
  circle(x - w * 0.31, y, min(w, h) * 0.55);
  fill(24, 28, 58);
  textAlign(CENTER, CENTER);
  textSize(min(w, h) * 0.3);
  text(station.icon, x - w * 0.31, y);
  fill(248, 239, 218);
  textAlign(LEFT, CENTER);
  textSize(constrain(min(width * 0.014, w * 0.09), 8, 15));
  text(station.name, x - w * 0.08, y);
  textAlign(CENTER, CENTER);
}

function restartJourney() {
  resetJourneyProgressForNewStart();
  scene = "home";
}

function resetJourneyProgressForNewStart() {
  resetHiddenEnding();
  completedStations = [];
  journeyLog = [];
  exploreProgress = [[], [], []];
  exploreScore = 0;
  exploreDialog = null;
  exploreHintOpen = false;
  exploreStarCollected = Array(dreamStarTotal).fill(false);
  exploreStarBursts = [];
  exploreTrailParticles = [];
  exploreMovementKeys = {};
  exploreCodexOpen = false;
  exploreMetCharacters = Array(explorerCharacters.length).fill(false);
  exploreNpcGreetingIndex = Array(explorerCharacters.length).fill(0);
  explorePortalHintSeen = false;
  exploreNotificationUntil = 0;
  exploreConstellationDiscovered = false;
  exploreConstellationPhase = "idle";
  exploreConstellationLinksPlayed = 0;
  exploreConstellationStoryStep = 0;
  exploreConstellationStoryStartedAt = 0;
  exploreConstellationMapStartedAt = 0;
  explorePlayerCelebrateUntil = 0;
  sfxNearbyExploreTarget = "";
  selectedStation = -1;
  selectedAnswer = -1;
  answerFeedback = "";
  starPuzzleLevelIndex = 0;
  starPuzzleCompletedLevels = [];
  starPuzzleBadgeEarned = false;
  starPuzzleMode = "playing";
  resetStarPuzzleAttempt();
  starPuzzleParticles = [];
  ticketsOpen = false;
  journalOpen = false;
  storyStartedAt = 0;
  storyScroll = 0;
  autoScrollStory = true;
  finaleStartedAt = 0;
  try {
    localStorage.removeItem("dream-train-journey-v1");
    localStorage.removeItem("dream-train-explorer-v1");
    localStorage.removeItem("dream-train-star-puzzle-v1");
  } catch (error) {
    console.warn("無法清除夢境旅程紀錄：", error);
  }
  saveJourneyProgress();
  saveExplorerProgress();
  saveStarPuzzleProgress();
}

function drawSpeechBubble(x, y, w, h) {
  noStroke();
  fill(19, 24, 57, 225);
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  stroke(222, 205, 162, 95);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  noStroke();
}

function drawCenteredTextInBox(value, centerX, centerY, maxWidth, maxHeight, fontSize) {
  const layout = getCenteredTextLayout(value, maxWidth, maxHeight, fontSize);
  drawCenteredTextLines(layout, centerX, centerY, String(value).length);
}

function getCenteredTextLayout(value, maxWidth, maxHeight, fontSize) {
  const textValue = String(value);
  const safeWidth = max(1, maxWidth - 4);
  const safeHeight = max(1, maxHeight - 4);
  let fittedSize = max(7, fontSize);
  let lines = wrapStory(textValue, safeWidth, fittedSize);
  let lineHeight = fittedSize * 1.25;
  for (let i = 0; i < 12; i++) {
    const widestLine = lines.reduce((widest, line) =>
      max(widest, textWidth(line)), 0);
    if (lines.length * lineHeight <= safeHeight && widestLine <= safeWidth) break;
    const heightScale = safeHeight / max(1, lines.length * lineHeight);
    const widthScale = safeWidth / max(1, widestLine);
    fittedSize = max(6, fittedSize * min(0.92, heightScale, widthScale));
    lines = wrapStory(textValue, safeWidth, fittedSize);
    lineHeight = fittedSize * 1.25;
  }
  textSize(fittedSize);
  return { lines, fontSize: fittedSize, lineHeight };
}

function drawCenteredTextLines(layout, centerX, centerY, visibleCharacterCount,
  keepLinePositionDuringReveal) {
  const totalHeight = layout.lines.length * layout.lineHeight;
  textSize(layout.fontSize);
  let remaining = visibleCharacterCount;
  for (let i = 0; i < layout.lines.length; i++) {
    const line = layout.lines[i];
    const visibleLine = line.substring(0, max(0, remaining));
    const lineY = centerY - totalHeight / 2 + layout.lineHeight * (i + 0.5);
    if (keepLinePositionDuringReveal) {
      textAlign(LEFT, CENTER);
      text(visibleLine, centerX - textWidth(line) / 2, lineY);
    } else {
      textAlign(CENTER, CENTER);
      text(visibleLine, centerX, lineY);
    }
    remaining -= line.length;
  }
  textAlign(CENTER, CENTER);
}

function drawChoiceButton(label, x, y, w, h, index) {
  const selected = index === selectedAnswer;
  const station = stations[selectedStation];
  noStroke();
  fill(selected ? color(station.color[0], station.color[1], station.color[2], 90) : color(23, 29, 65, 220));
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  stroke(selected ? color(station.color[0], station.color[1], station.color[2], 210) : color(204, 198, 226, 90));
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  noStroke();
  fill(241, 237, 247);
  drawCenteredTextInBox(label, x, y, w - 24, h - 8,
    constrain(width * 0.014, 11, 16));
  addMapTarget(x, y, w, h, "answer", index);
}

function drawTicketsModal() {
  drawModalBackdrop();
  const panelW = min(width * 0.88, 760);
  const panelH = min(height * 0.72, 600);
  const x = (width - panelW) / 2;
  const y = (height - panelH) / 2;
  drawNotebookPanel(x, y, panelW, panelH);
  const titleSize = constrain(width * 0.027, 20, 30);
  const subtitleSize = constrain(width * 0.013, 11, 15);
  const titleY = y + 38;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("我的車票收藏", width / 2, titleY, titleSize, color(248, 239, 218));
  fill(218, 216, 234);
  textSize(subtitleSize);
  text("完成車站挑戰，收集四張夢境紀念車票", width / 2, subtitleY);

  const cardW = panelW * 0.42;
  const cardH = min(panelH * 0.24, 144,
    max(32, (panelH - 46 - subtitleY + y - subtitleSize / 2 - 32) / 2));
  const firstCardY = subtitleY - y + subtitleSize / 2 + 18 + cardH / 2;
  const secondCardY = firstCardY + cardH + 14;
  for (let i = 0; i < stations.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = width / 2 + (col === 0 ? -panelW * 0.24 : panelW * 0.24);
    const cy = y + (row === 0 ? firstCardY : secondCardY);
    const earned = completedStations.includes(i);
    drawTicketCard(cx, cy, cardW, cardH, i, earned);
  }
  drawActionButton("關閉", width / 2, y + panelH - 26, 120, 40, "closeTickets");
}

function drawTicketCard(x, y, w, h, index, earned) {
  const station = stations[index];
  const ink = earned ? station.color : [116, 119, 140];
  noStroke();
  fill(earned ? color(30, 37, 71, 245) : color(47, 49, 69, 230));
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  stroke(ink[0], ink[1], ink[2], earned ? 210 : 100);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  noStroke();
  fill(ink[0], ink[1], ink[2], earned ? 245 : 130);
  circle(x - w * 0.32, y, min(w, h) * 0.48);
  fill(earned ? color(25, 30, 59) : color(69, 72, 91));
  textSize(min(w, h) * 0.28);
  text(earned ? station.icon : "?", x - w * 0.32, y);
  fill(earned ? color(246, 236, 212) : color(153, 155, 171));
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.015, 11, 17));
  text(station.name + "紀念車票", x - w * 0.12, y - 10);
  textSize(constrain(width * 0.011, 9, 13));
  text(earned ? station.topic + "・已收藏" : "尚未取得", x - w * 0.12, y + 12);
  textAlign(CENTER, CENTER);
}

function drawJournalModal() {
  drawModalBackdrop();
  const panelW = min(width * 0.88, 760);
  const panelH = min(height * 0.74, 620);
  const x = (width - panelW) / 2;
  const y = (height - panelH) / 2;
  drawNotebookPanel(x, y, panelW, panelH);
  const titleSize = constrain(width * 0.027, 20, 30);
  const subtitleSize = constrain(width * 0.013, 11, 15);
  const titleY = y + 38;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("旅程日誌", width / 2, titleY, titleSize, color(248, 239, 218));
  fill(218, 216, 234);
  textSize(subtitleSize);
  text("每一次探索都是給自己的新故事", width / 2, subtitleY);

  const listTop = subtitleY + subtitleSize / 2 + 18;
  const listBottom = y + panelH - 64;
  if (journeyLog.length === 0) {
    fill(190, 191, 213);
    textSize(constrain(width * 0.016, 12, 18));
    text("日誌還是空白的，完成第一站後就會留下紀錄。", width / 2, (listTop + listBottom) / 2);
  } else {
    const rowH = min(74, (listBottom - listTop) / journeyLog.length);
    for (let i = 0; i < journeyLog.length; i++) {
      const entry = journeyLog[i];
      const rowY = listTop + rowH * (i + 0.5);
      noStroke();
      fill(28, 35, 69, 210);
      roundedRect(x + 24, rowY - rowH * 0.42, panelW - 48, rowH * 0.84, 12);
      fill(238, 211, 159);
      textAlign(LEFT, CENTER);
      textSize(constrain(width * 0.015, 11, 17));
      text((i + 1) + ". " + entry.name + "　·　" + entry.topic,
        x + 42, rowY - 9, panelW - 90, 24);
      fill(183, 218, 189);
      textSize(constrain(width * 0.012, 10, 14));
      text("✓ 已完成" + (entry.date ? "　" + entry.date : ""),
        x + 42, rowY + 13, panelW - 90, 20);
      textAlign(CENTER, CENTER);
    }
  }
  drawActionButton("關閉", width / 2, y + panelH - 28, 120, 40, "closeJournal");
}

function drawNotebookPanel(x, y, w, h) {
  noStroke();
  fill(14, 19, 48, 248);
  roundedRect(x, y, w, h, 22);
  stroke(223, 199, 147, 150);
  strokeWeight(2);
  noFill();
  roundedRect(x, y, w, h, 22);
  stroke(203, 191, 160, 35);
  for (let i = 1; i < 5; i++) line(x + 16, y + i * h / 6, x + w - 16, y + i * h / 6);
  noStroke();
}

function drawModalBackdrop() {
  noStroke();
  fill(5, 7, 25, 190);
  rect(0, 0, width, height);
}

function drawActionButton(label, x, y, w, h, action) {
  drawButton(label, x, y, w, h);
  addMapTarget(x, y, w, h, action);
}

function addMapTarget(x, y, w, h, action, data) {
  mapTargets.push({ x: x - w / 2, y: y - h / 2, w, h, action, data });
}

function playMapTargetSFX(target) {
  const action = target.action;
  const resultActions = [
    "answer", "exploreAnswer", "forestAnswer", "historyCheck",
    "planetAnswer", "futureAnswer", "claim", "hiddenStation",
    "finale", "hiddenReflectionSubmit", "exploreStart",
    "exploreContinue", "historyEvent", "forestNext", "historyNext",
    "planetNext", "futureNext"
  ];
  if (resultActions.indexOf(action) >= 0 || action === "prologueStart") return;
  if (action === "exploreInteract") {
    playSFX(["npcForest", "npcHistory", "npcResearch"][target.data] || "dialogOpen");
    return;
  }
  if (action === "station") {
    playSFX(target.data > 0 && !completedStations.includes(target.data - 1) ?
      "reminder" : "trainTravel");
    return;
  }
  const sounds = {
    prologueContinue: "click",
    prologueSkip: "pageTransition",
    starPuzzleEnter: "magicTransition",
    starPuzzleLevel: "click",
    starPuzzleRestart: "menuClose",
    starPuzzleNext: "taskProgress",
    starPuzzleReturn: "pageTransition",
    startExplore: "pageTransition",
    exploreLater: "dialogClose",
    hintOpen: "hint",
    hintClose: "dialogClose",
    exploreReturn: "pageTransition",
    exploreCodexClose: "menuClose",
    map: "pageTransition",
    tickets: "menuOpen",
    journal: "menuOpen",
    closeTickets: "menuClose",
    closeJournal: "menuClose",
    restart: "menuOpen"
  };
  playSFX(sounds[action] || "click");
}

function handleMapTarget(target) {
  playMapTargetSFX(target);
  if (target.action === "wakingTicket") {
    if (scene !== "waking" || millis() - wakingStartedAt < 6800) return;
    wakingTicketFlipped = !wakingTicketFlipped;
    wakingTicketFlipStartedAt = millis();
    playSFX(wakingTicketFlipped ? "ticketReveal" : "dialogClose");
  } else if (target.action === "prologueContinue") {
    advancePrologue();
  } else if (target.action === "prologueSkip") {
    skipPrologueToTicket();
  } else if (target.action === "prologueStart") {
    beginPrologueLaunch();
  } else if (target.action === "starPuzzleEnter") {
    if (scene === "planet") beginStarPuzzle();
  } else if (target.action === "starPuzzleLevel") {
    if (scene === "planetPuzzle") selectStarPuzzleLevel(target.data);
  } else if (target.action === "starPuzzleRestart") {
    if (scene !== "planetPuzzle" || starPuzzleMode === "transition") return;
    resetStarPuzzleAttempt();
    starPuzzleParticles = [];
    starPuzzleMode = "playing";
  } else if (target.action === "starPuzzleNext") {
    if (scene !== "planetPuzzle" || starPuzzleMode !== "success" ||
        starPuzzleLevelIndex >= starPuzzleLevels.length - 1) return;
    starPuzzleLevelIndex++;
    resetStarPuzzleAttempt();
    starPuzzleParticles = [];
    starPuzzleMode = "playing";
  } else if (target.action === "starPuzzleReturn") {
    if (scene !== "planetPuzzle" || starPuzzleMode === "transition") return;
    scene = "planet";
  } else if (target.action === "startExplore") {
    explorePlayer.x = width * 0.5;
    explorePlayer.y = height * 0.85;
    explorePlayer.facing = "up";
    exploreMovementKeys = {};
    exploreDialog = null;
    exploreHintOpen = false;
    exploreCodexOpen = false;
    exploreConstellationPhase = "idle";
    sfxNearbyExploreTarget = "";
    scene = "explore";
    if (areAllExplorerChallengesComplete() && exploreStarCollected.every(Boolean) &&
        !exploreConstellationDiscovered) {
      beginDreamConstellation();
    }
  } else if (target.action === "exploreInteract") {
    if (scene !== "explore" || exploreDialog || getNearbyExplorer() !== target.data) return;
    openExplorerNPC(target.data);
  } else if (target.action === "exploreCodexClose") {
    exploreCodexOpen = false;
    sfxNearbyExploreTarget = "";
  } else if (target.action === "exploreStart") {
    if (!exploreDialog || exploreDialog.mode !== "intro") return;
    startExplorerQuestion(exploreDialog.npcIndex);
  } else if (target.action === "exploreLater") {
    exploreDialog = null;
    exploreHintOpen = false;
  } else if (target.action === "exploreAnswer") {
    if (!exploreDialog || exploreDialog.mode !== "quiz" || exploreDialog.correct) return;
    const npcIndex = exploreDialog.npcIndex;
    const questionIndex = exploreDialog.questionIndex;
    const question = explorerQuestions[npcIndex][questionIndex];
    if (target.data === question.answer) {
      exploreDialog.correct = true;
      exploreDialog.feedback = "答對了！" + question.explanation;
      let challengeJustCompleted = false;
      if (exploreProgress[npcIndex].indexOf(questionIndex) < 0) {
        const npcWasComplete = exploreProgress[npcIndex].length >=
          explorerQuestions[npcIndex].length;
        exploreProgress[npcIndex].push(questionIndex);
        exploreScore += 10;
        challengeJustCompleted = !npcWasComplete &&
          exploreProgress[npcIndex].length >= explorerQuestions[npcIndex].length;
        if (challengeJustCompleted) {
          grantExplorerChallengeStars(npcIndex);
          exploreDialog.newStarReward = true;
          exploreStarToastText = explorerCharacters[npcIndex].name +
            "完成挑戰！獲得兩顆夢境星星（" +
            exploreStarCollected.filter(Boolean).length + " / " + dreamStarTotal + "）。";
          exploreNotificationUntil = millis() + 10000;
          playSFX("starCollect", { delay: 0.65 });
        }
        saveExplorerProgress();
      }
      exploreDialog.mode = "result";
      playSFX(exploreProgress[npcIndex].length === 2 ?
        "questionComplete" : "answerCorrect");
      if (challengeJustCompleted) maybeBeginDreamConstellation();
    } else {
      exploreDialog.feedback = "再想一想：" + question.hint;
      exploreDialog.correct = false;
      playSFX("answerWrong");
    }
  } else if (target.action === "exploreContinue") {
    if (!exploreDialog || exploreDialog.mode !== "result") return;
    if (exploreProgress[exploreDialog.npcIndex].length === 2) {
      exploreDialog.mode = "reward";
      playSFX("taskComplete");
    } else {
      startExplorerQuestion(exploreDialog.npcIndex);
    }
  } else if (target.action === "hintOpen") {
    if (exploreDialog && exploreDialog.mode === "quiz") exploreHintOpen = true;
  } else if (target.action === "hintClose") {
    exploreHintOpen = false;
  } else if (target.action === "exploreReturn") {
    if (exploreDialog) return;
    exploreCodexOpen = false;
    exploreMovementKeys = {};
    scene = "map";
  } else if (target.action === "constellationContinue") {
    advanceDreamConstellationStory();
  } else if (target.action === "hiddenEndingContinue") {
    advanceHiddenFinaleStory();
  } else if (target.action === "map") {
    scene = "map";
    ticketsOpen = false;
    journalOpen = false;
  } else if (target.action === "tickets") {
    ticketsOpen = true;
    journalOpen = false;
  } else if (target.action === "journal") {
    journalOpen = true;
    ticketsOpen = false;
  } else if (target.action === "closeTickets") {
    ticketsOpen = false;
  } else if (target.action === "closeJournal") {
    journalOpen = false;
  } else if (target.action === "station") {
    if (target.data > 0 && !completedStations.includes(target.data - 1)) return;
    if (target.data >= 0 && target.data < stations.length) beginExploreTransition(target.data);
  } else if (target.action === "answer") {
    selectedAnswer = target.data;
    const station = stations[selectedStation];
    answerFeedback = selectedAnswer === station.answer ?
      "答對了！你已掌握這一站的重要知識。" : "再想一想提示，再試一次吧！";
    playSFX(selectedAnswer === station.answer ? "answerCorrect" : "answerWrong");
  } else if (target.action === "claim") {
    if (selectedAnswer !== stations[selectedStation].answer) {
      playSFX("reminder");
      return;
    }
    completeSelectedStation();
    scene = "map";
  } else if (target.action === "finale") {
    if (scene === "map" && canEnterSealedJunction()) {
      beginFifthStation();
    }
  } else if (target.action === "hiddenStation") {
    if (scene !== "map" || !canEnterSealedJunction()) return;
    beginFifthStation();
  } else if (target.action === "hiddenReflectionSubmit") {
    submitHiddenReflection();
  } else if (target.action === "restart") {
    restartJourney();
  } else if (target.action === "forestAnswer") {
    if (forestAnswerCorrect) return;
    const question = forestQuestions[forestQuestionIndex];
    forestSelectedAnswer = target.data;
    forestAnswerCorrect = forestSelectedAnswer === question.answer;
    forestMessage = forestAnswerCorrect ?
      question.explanation : "再想一想：" + question.hint;
    playSFX(forestAnswerCorrect ? "answerCorrect" : "answerWrong");
  } else if (target.action === "forestNext") {
    if (!forestAnswerCorrect) {
      playSFX("reminder");
      return;
    }
    if (forestQuestionIndex < forestQuestions.length - 1) {
      forestQuestionIndex++;
      forestSelectedAnswer = -1;
      forestAnswerCorrect = false;
      forestMessage = "";
      playSFX("taskProgress");
    } else {
      forestPhase = "complete";
      forestLeaveAt = millis();
      awardStation(0);
    }
  } else if (target.action === "historyEvent") {
    if (historyAnswerCorrect) return;
    const selectedIndex = historySelectedOrder.indexOf(target.data);
    if (selectedIndex >= 0) {
      historySelectedOrder.splice(selectedIndex, 1);
    } else if (historySelectedOrder.length < 4) {
      historySelectedOrder.push(target.data);
    }
    playSFX("taskProgress");
  } else if (target.action === "historyCheck") {
    if (historySelectedOrder.length !== 4 || historyAnswerCorrect) {
      playSFX("reminder");
      return;
    }
    historyAnswerCorrect = historySelectedOrder.every((eventIndex, orderIndex) =>
      eventIndex === orderIndex);
    const question = historyQuestions[historyQuestionIndex];
    if (historyAnswerCorrect) {
      historyMessage = "答對了！" + question.explanation;
      playSFX("answerCorrect");
    } else {
      historyMessage = "順序還不完全正確，提示：" + question.hint;
      historySelectedOrder = [];
      playSFX("answerWrong");
    }
  } else if (target.action === "historyNext") {
    if (!historyAnswerCorrect) {
      playSFX("reminder");
      return;
    }
    if (historyQuestionIndex < historyQuestions.length - 1) {
      historyQuestionIndex++;
      historySelectedOrder = [];
      historyMessage = "";
      historyAnswerCorrect = false;
      setHistoryChoices();
      playSFX("taskProgress");
    } else {
      historyPhase = "complete";
      historyLeaveAt = millis();
      awardStation(1);
    }
  } else if (target.action === "planetAnswer") {
    if (planetAnswerCorrect) return;
    const question = planetQuestions[planetQuestionIndex];
    planetSelectedAnswer = target.data;
    planetAnswerCorrect = planetSelectedAnswer === question.answer;
    planetMessage = planetAnswerCorrect ?
      question.explanation : "再試一次，提示：" + question.hint;
    playSFX(planetAnswerCorrect ? "answerCorrect" : "answerWrong");
  } else if (target.action === "planetNext") {
    if (!planetAnswerCorrect) {
      playSFX("reminder");
      return;
    }
    if (planetQuestionIndex < planetQuestions.length - 1) {
      planetQuestionIndex++;
      planetSelectedAnswer = -1;
      planetAnswerCorrect = false;
      planetMessage = "";
      playSFX("taskProgress");
    } else {
      planetPhase = "complete";
      planetLeaveAt = millis();
      awardStation(2);
    }
  } else if (target.action === "futureAnswer") {
    if (futureAnswerCorrect) return;
    const question = futureQuestions[futureQuestionIndex];
    futureSelectedAnswer = target.data;
    futureAnswerCorrect = futureSelectedAnswer === question.answer;
    futureMessage = futureAnswerCorrect ?
      question.explanation : "再試一次，提示：" + question.hint;
    playSFX(futureAnswerCorrect ? "techSuccess" : "answerWrong");
  } else if (target.action === "futureNext") {
    if (!futureAnswerCorrect) {
      playSFX("reminder");
      return;
    }
    if (futureQuestionIndex < futureQuestions.length - 1) {
      futureQuestionIndex++;
      futureSelectedAnswer = -1;
      futureAnswerCorrect = false;
      futureMessage = "";
      playSFX("taskProgress");
    } else {
      futurePhase = "complete";
      futureLeaveAt = millis();
      awardStation(3);
    }
  }
}

function startForestMission() {
  selectedStation = 0;
  forestQuestionIndex = 0;
  forestSelectedAnswer = -1;
  forestMessage = "";
  forestAnswerCorrect = false;
  forestPhase = "playing";
  forestLeaveAt = 0;
  scene = "forest";
  playSFX("taskStart");
}

function startHistoryMission() {
  selectedStation = 1;
  historyQuestionIndex = 0;
  historySelectedOrder = [];
  historyMessage = "";
  historyAnswerCorrect = false;
  historyPhase = "playing";
  historyLeaveAt = 0;
  setHistoryChoices();
  scene = "history";
  playSFX("taskStart");
}

function setHistoryChoices() {
  historyChoiceOrder = historyQuestions[historyQuestionIndex].displayOrder.slice();
}

function startPlanetMission() {
  selectedStation = 2;
  planetQuestionIndex = 0;
  planetSelectedAnswer = -1;
  planetMessage = "";
  planetAnswerCorrect = false;
  planetPhase = "playing";
  planetLeaveAt = 0;
  scene = "planet";
  playSFX("taskStart");
}

function startFutureMission() {
  selectedStation = 3;
  futureQuestionIndex = 0;
  futureSelectedAnswer = -1;
  futureMessage = "";
  futureAnswerCorrect = false;
  futurePhase = "playing";
  futureLeaveAt = 0;
  scene = "future";
  playSFX("taskStart");
}

function completeSelectedStation() {
  if (!stations[selectedStation] || selectedAnswer !== stations[selectedStation].answer ||
      completedStations.includes(selectedStation)) return;
  awardStation(selectedStation);
}

function awardStation(index) {
  if (!stations[index] || completedStations.includes(index)) return;
  completedStations.push(index);
  playSFX(allStationsCompleted() ? "allTasksComplete" : "taskComplete");
  const station = stations[index];
  journeyLog.push({
    name: station.name,
    topic: station.topic,
    status: "已完成",
    date: new Date().toLocaleDateString("zh-TW")
  });
  saveJourneyProgress();
}

function loadJourneyProgress() {
  try {
    const saved = localStorage.getItem("dream-train-journey-v1");
    if (!saved) return;
    const progress = JSON.parse(saved);
    if (progress && Array.isArray(progress.completedStations) && Array.isArray(progress.journeyLog)) {
      completedStations = progress.completedStations.filter(index =>
        Number.isInteger(index) && index >= 0 && index < stations.length);
      journeyLog = progress.journeyLog.filter(entry =>
        entry && typeof entry.name === "string" && typeof entry.topic === "string");
    }
  } catch (error) {
    console.warn("無法讀取夢境列車旅程紀錄：", error);
  }
}

function saveJourneyProgress() {
  try {
    localStorage.setItem("dream-train-journey-v1", JSON.stringify({
      completedStations,
      journeyLog
    }));
  } catch (error) {
    console.warn("無法儲存夢境列車旅程紀錄：", error);
  }
}

function wrapStory(value, maxWidth, fontSize) {
  textSize(fontSize);
  const lines = [];
  let line = "";
  for (const character of value) {
    if (character === "\n") {
      lines.push(line);
      line = "";
      continue;
    }
    if (line && textWidth(line + character) > maxWidth) {
      lines.push(line);
      line = character;
    } else {
      line += character;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawTrain(x, y, trainScale) {
  push();
  translate(x, y);
  scale(trainScale);
  noStroke();
  for (let i = 5; i > 0; i--) {
    fill(245, 205, 124, 9);
    ellipse(0, 5, 760 + i * 40, 180 + i * 20);
  }
  fill(14, 18, 46, 210);
  rect(-410, 92, 820, 8);
  stroke(225, 203, 159, 100);
  strokeWeight(3);
  line(-410, 100, 410, 100);
  noStroke();

  // Carriages
  for (let i = 0; i < 3; i++) {
    const cx = -280 + i * 175;
    fill(39, 43, 88);
    rect(cx - 77, 7, 154, 80, 14);
    fill(192, 169, 125);
    rect(cx - 80, 3, 160, 7, 4);
    rect(cx - 80, 82, 160, 6, 3);
    for (let w = 0; w < 3; w++) {
      fill(251, 218, 149, 220);
      rect(cx - 52 + w * 43, 24, 24, 32, 7);
      fill(255, 234, 178, 45);
      ellipse(cx - 40 + w * 43, 41, 47, 51);
    }
    fill(20, 24, 52);
    circle(cx - 42, 91, 24);
    circle(cx + 43, 91, 24);
    fill(191, 176, 150);
    circle(cx - 42, 91, 9);
    circle(cx + 43, 91, 9);
  }

  // Locomotive
  fill(45, 50, 94);
  rect(170, 16, 145, 69, 14, 14, 5, 5);
  fill(69, 71, 121);
  rect(183, -12, 74, 34, 8, 8, 2, 2);
  fill(247, 218, 153, 230);
  rect(196, -2, 19, 20, 5);
  rect(224, -2, 19, 20, 5);
  fill(177, 155, 117);
  rect(187, -17, 68, 7, 3);
  fill(56, 59, 105);
  rect(192, -49, 21, 37, 5);
  fill(199, 175, 126);
  rect(188, -52, 29, 7, 3);
  fill(237, 204, 139, 230);
  circle(310, 52, 27);
  fill(255, 224, 158, 28);
  circle(310, 52, 61);
  fill(22, 27, 55);
  circle(205, 91, 31);
  circle(282, 91, 31);
  fill(207, 188, 151);
  circle(205, 91, 12);
  circle(282, 91, 12);
  fill(197, 172, 125);
  rect(169, 79, 146, 8, 4);
  fill(234, 218, 177);
  textSize(12);
  textAlign(CENTER, CENTER);
  text("夢", 246, 61);
  // Floating steam
  noFill();
  stroke(222, 226, 249, 65);
  strokeWeight(4);
  const steam = (millis() * 0.03) % 32;
  ellipse(198, -67 - steam, 28 + steam * 0.25, 20 + steam * 0.2);
  ellipse(222, -88 - steam, 22 + steam * 0.2, 16 + steam * 0.15);
  pop();
}

function drawConductor(x, y, size) {
  push();
  translate(x, y);
  scale(size / 100);
  noStroke();
  for (let i = 4; i > 0; i--) {
    fill(244, 211, 143, 7);
    circle(0, 0, 75 + i * 18);
  }
  fill(22, 27, 60);
  ellipse(0, 42, 73, 72);
  fill(54, 60, 106);
  ellipse(-24, 34, 22, 35);
  ellipse(24, 34, 22, 35);
  fill(37, 43, 86);
  beginShape();
  vertex(-31, 70);
  vertex(-27, 27);
  vertex(-17, 18);
  vertex(17, 18);
  vertex(27, 27);
  vertex(31, 70);
  endShape(CLOSE);
  fill(86, 81, 137);
  triangle(-25, 30, -10, 22, -15, 54);
  triangle(25, 30, 10, 22, 15, 54);
  fill(245, 224, 185);
  triangle(-11, 18, 0, 31, -3, 17);
  triangle(11, 18, 0, 31, 3, 17);
  fill(190, 150, 203);
  triangle(-4, 28, 4, 28, 0, 43);
  fill(246, 216, 145);
  circle(0, 34, 5);
  circle(0, 49, 5);
  circle(0, 62, 4);

  fill(81, 49, 62);
  ellipse(0, -3, 53, 56);
  ellipse(-22, 7, 15, 29);
  ellipse(22, 7, 15, 29);
  fill(238, 210, 178);
  ellipse(0, -5, 44, 49);
  fill(248, 224, 194, 180);
  ellipse(-10, -16, 12, 14);
  fill(81, 49, 62);
  arc(0, -15, 48, 39, PI, TWO_PI);
  ellipse(-19, -4, 10, 25);
  ellipse(19, -5, 10, 24);

  fill(43, 41, 58);
  stroke(76, 47, 51);
  strokeWeight(1.7);
  line(-14, -11, -7, -13);
  line(7, -13, 14, -11);
  noStroke();
  fill(58, 46, 55);
  ellipse(-9, -5, 5, 6);
  ellipse(9, -5, 5, 6);
  fill(255, 247, 224);
  circle(-10, -6, 1.8);
  circle(8, -6, 1.8);
  fill(226, 151, 151, 105);
  ellipse(-16, 5, 9, 5);
  ellipse(16, 5, 9, 5);
  noFill();
  stroke(143, 75, 76);
  strokeWeight(1.5);
  arc(0, 5, 10, 7, 0, PI);
  noStroke();

  fill(28, 32, 70);
  rect(-24, -45, 48, 22, 6, 6, 2, 2);
  fill(62, 66, 115);
  rect(-18, -50, 36, 25, 7, 7, 1, 1);
  fill(245, 219, 166);
  rect(-29, -26, 58, 7, 4);
  fill(153, 111, 161);
  rect(-25, -27, 50, 2, 1);
  fill(245, 219, 166);
  circle(0, -38, 11);
  fill(74, 65, 111);
  textSize(8);
  textAlign(CENTER, CENTER);
  text("✦", 0, -38);
  fill(231, 211, 171);
  triangle(20, -42, 33, -50, 27, -34);
  fill(147, 195, 175);
  triangle(22, -41, 30, -47, 26, -38);
  pop();
}

function glowingText(value, x, y, size, ink) {
  textAlign(CENTER, CENTER);
  textSize(size);
  noStroke();
  fill(242, 211, 146, 28);
  text(value, x, y);
  fill(ink);
  text(value, x, y);
}

function drawButton(label, x, y, w, h) {
  const hover = mouseX >= x - w / 2 && mouseX <= x + w / 2 &&
    mouseY >= y - h / 2 && mouseY <= y + h / 2;
  noStroke();
  fill(246, 209, 137, hover ? 50 : 28);
  roundedRect(x - w / 2 - 7, y - h / 2 - 7, w + 14, h + 14, h / 2);
  fill(hover ? color(255, 232, 181) : color(236, 202, 139));
  roundedRect(x - w / 2, y - h / 2, w, h, h / 2);
  fill(43, 39, 68);
  textAlign(CENTER, CENTER);
  textSize(constrain(w * 0.105, 17, 21));
  text(label, x, y - 1);
  buttonBounds = { x: x - w / 2, y: y - h / 2, w, h };
}

function roundedRect(x, y, w, h, radius) {
  rect(x, y, w, h, radius);
}

function getHoveredSFXTargetKey() {
  const controls = musicControlLayout();
  const inMusicToggle = mouseX >= controls.toggle.x &&
    mouseX <= controls.toggle.x + controls.toggle.w &&
    mouseY >= controls.toggle.y &&
    mouseY <= controls.toggle.y + controls.toggle.h;
  const inSFXToggle = mouseX >= controls.sfxToggle.x &&
    mouseX <= controls.sfxToggle.x + controls.sfxToggle.w &&
    mouseY >= controls.sfxToggle.y &&
    mouseY <= controls.sfxToggle.y + controls.sfxToggle.h;
  if (inMusicToggle || inSFXToggle) return "audio-toggle";

  if (scene === "planetPuzzle" && starPuzzleMode === "playing") {
    const nodeIndex = getStarPuzzleNodeAtPoint(mouseX, mouseY);
    if (nodeIndex >= 0) return "star-node-" + nodeIndex;
  }
  for (let i = mapTargets.length - 1; i >= 0; i--) {
    const target = mapTargets[i];
    if (mouseX >= target.x && mouseX <= target.x + target.w &&
        mouseY >= target.y && mouseY <= target.y + target.h) {
      return target.action + ":" + String(target.data);
    }
  }
  if (scene === "home" && buttonBounds &&
      mouseX >= buttonBounds.x && mouseX <= buttonBounds.x + buttonBounds.w &&
      mouseY >= buttonBounds.y && mouseY <= buttonBounds.y + buttonBounds.h) {
    return "home-start";
  }
  return "";
}

function mouseMoved() {
  const hoveredTarget = getHoveredSFXTargetKey();
  if (hoveredTarget !== sfxHoveredTarget) {
    sfxHoveredTarget = hoveredTarget;
    if (hoveredTarget) playSFX("hover");
  }
  return false;
}

function mousePressed() {
  if (handleMusicControlPress()) return;
  if (exploreTransition) return;
  if (scene === "map" && hiddenMapState === "glitch") return;
  if (scene === "fifthStation" && fifthStationPhase === "question") {
    const buttonW = constrain(width * 0.25, 160, 230);
    const buttonH = 46;
    const buttonX = width / 2;
    const buttonY = height * 0.87;
    if (mouseX >= buttonX - buttonW / 2 && mouseX <= buttonX + buttonW / 2 &&
        mouseY >= buttonY - buttonH / 2 && mouseY <= buttonY + buttonH / 2) {
      submitHiddenReflection();
      return;
    }
  }
  if (scene === "planetPuzzle") {
    if (starPuzzleMode === "transition") return;
    const nodeIndex = getStarPuzzleNodeAtPoint(mouseX, mouseY);
    if (nodeIndex >= 0) {
      handleStarPuzzleNodeClick(nodeIndex);
      return;
    }
  }
  if (scene === "explore" && exploreCodexOpen) {
    for (let i = mapTargets.length - 1; i >= 0; i--) {
      const target = mapTargets[i];
      if (target.action !== "exploreCodexClose") continue;
      if (mouseX >= target.x && mouseX <= target.x + target.w &&
          mouseY >= target.y && mouseY <= target.y + target.h) {
        handleMapTarget(target);
        return;
      }
    }
    return;
  }
  if (scene === "explore" && exploreDialog) {
    const dialogActions = ["exploreStart", "exploreLater", "exploreAnswer",
      "exploreContinue", "hintOpen", "hintClose"];
    for (let i = mapTargets.length - 1; i >= 0; i--) {
      const target = mapTargets[i];
      if (dialogActions.indexOf(target.action) < 0) continue;
      if (mouseX >= target.x && mouseX <= target.x + target.w &&
          mouseY >= target.y && mouseY <= target.y + target.h) {
        handleMapTarget(target);
        return;
      }
    }
    return;
  }
  if (scene === "onboard" || scene === "map" || scene === "station" ||
      scene === "forest" || scene === "history" || scene === "planet" ||
      scene === "planetPuzzle" || scene === "future" || scene === "finale" ||
      scene === "fifthStation" || scene === "hiddenFinale" || scene === "story" ||
      scene === "explore" || scene === "waking") {
    if (scene === "map" && (ticketsOpen || journalOpen)) {
      for (let i = mapTargets.length - 1; i >= 0; i--) {
        const target = mapTargets[i];
        if (target.action !== "closeTickets" && target.action !== "closeJournal") continue;
        if (mouseX >= target.x && mouseX <= target.x + target.w &&
            mouseY >= target.y && mouseY <= target.y + target.h) {
          handleMapTarget(target);
          return;
        }
      }
      return;
    }
    for (let i = mapTargets.length - 1; i >= 0; i--) {
      const target = mapTargets[i];
      if (mouseX >= target.x && mouseX <= target.x + target.w &&
          mouseY >= target.y && mouseY <= target.y + target.h) {
        handleMapTarget(target);
        return;
      }
    }
    return;
  }
  if (!buttonBounds || mouseX < buttonBounds.x || mouseX > buttonBounds.x + buttonBounds.w ||
      mouseY < buttonBounds.y || mouseY > buttonBounds.y + buttonBounds.h) return;
  if (scene === "home") {
    playSFX("click");
    startStorySequence();
    unlockBackgroundMusicFromGesture("platform");
  }
}

function mouseWheel(event) {
  return false;
}

function keyPressed() {
  if (exploreTransition) return false;
  if (hiddenReflectionInput && document.activeElement === hiddenReflectionInput) return false;
  if (scene === "map" && hiddenMapState === "glitch") return false;
  if (scene === "explore" && isExploreMovementKey(keyCode)) {
    if (!exploreDialog && !exploreCodexOpen &&
        exploreConstellationPhase === "idle") {
      exploreMovementKeys[keyCode] = true;
    }
    return false;
  }
  if (scene === "story" && (keyCode === ENTER || keyCode === RETURN)) {
    advancePrologue();
    return false;
  }
  if (scene === "explore") {
    if (exploreConstellationPhase !== "idle" &&
        (keyCode === ENTER || keyCode === RETURN || keyCode === 32)) {
      if (exploreConstellationPhase === "story") advanceDreamConstellationStory();
      return false;
    }
    if (keyCode === TAB) {
      if (exploreConstellationPhase !== "idle") return false;
      if (!exploreDialog) {
        exploreCodexOpen = !exploreCodexOpen;
        sfxNearbyExploreTarget = "";
        playSFX(exploreCodexOpen ? "menuOpen" : "menuClose");
      }
      return false;
    }
    if (exploreCodexOpen) {
      if (keyCode === ESCAPE) {
        exploreCodexOpen = false;
        playSFX("menuClose");
      }
      return false;
    }
    if (keyCode === ESCAPE) {
      playSFX("dialogClose");
      exploreHintOpen = false;
      if (exploreDialog && exploreDialog.mode !== "quiz") exploreDialog = null;
      return false;
    }
    if ((key === "e" || key === "E") && !exploreDialog) {
      interactWithExploreTarget(getNearbyExploreTarget());
      return false;
    }
    return false;
  }
  if (keyCode === ENTER || keyCode === RETURN) {
    if (scene === "hiddenFinale") {
      advanceHiddenFinaleStory();
    } else if (scene === "waking" &&
        millis() - wakingStartedAt >= 12000) {
      restartJourney();
    } else if (scene === "home") {
      playSFX("click");
      startStorySequence();
      unlockBackgroundMusicFromGesture("platform");
    } else if (scene === "onboard") {
      playSFX("pageTransition");
      scene = "map";
    } else if (scene === "station" && selectedAnswer === stations[selectedStation].answer &&
               !completedStations.includes(selectedStation)) {
      completeSelectedStation();
      scene = "map";
    }
  }
}

function keyReleased() {
  if (exploreMovementKeys[keyCode]) delete exploreMovementKeys[keyCode];
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  makeSky();
  positionHiddenReflectionInput();
  if (explorePlayer.x && explorePlayer.y) {
    explorePlayer.x = constrain(explorePlayer.x, 28, width - 28);
    explorePlayer.y = constrain(explorePlayer.y, height * 0.39, height * 0.9);
  }
}
