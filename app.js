const PROGRESS_KEY = "sbti-progress-v1";
const RESULTS_KEY = "sbti-results-v1";
const MAX_RESULTS = 100;
const PAGE_RANGES = [
  [0, 6],
  [6, 12],
  [12, 18],
  [18, 24],
  [24, 31],
];

const dimensionLabels = {
  control: "掌控力",
  empathy: "共情力",
  action: "行动值",
  chill: "松弛感",
  caution: "风险感知",
  charisma: "气场",
  ambition: "上升心",
  loyalty: "可靠度",
  introspection: "自省力",
  rebellion: "反骨值",
  romance: "氛围感",
  humor: "玩梗力",
  aesthetics: "审美感",
  stability: "稳定性",
  adaptability: "适配力",
};

const questionBank = [
  {
    id: "q1",
    prompt: "刚进一个陌生局，你通常会先做什么？",
    options: [
      { text: "先观察气氛和关系线再开口", effects: { caution: 2, adaptability: 2 } },
      { text: "主动活跃一下，不让场子冷住", effects: { charisma: 2, action: 1, humor: 1 } },
      { text: "找最舒服的角落，先让自己稳定下来", effects: { chill: 2, introspection: 1, stability: 1 } },
      { text: "迅速判断谁在主导，准备接招", effects: { control: 2, ambition: 1, caution: 1 } },
    ],
  },
  {
    id: "q2",
    prompt: "朋友临时崩溃来找你，你的第一反应更像？",
    options: [
      { text: "先陪住情绪，别让对方一个人乱想", effects: { empathy: 2, loyalty: 2 } },
      { text: "先问清楚来龙去脉，再给方案", effects: { caution: 2, control: 1, stability: 1 } },
      { text: "直接赶过去，能做多少先做多少", effects: { action: 2, loyalty: 1, ambition: 1 } },
      { text: "先确认这事是不是又在重复上演", effects: { introspection: 2, rebellion: 1, caution: 1 } },
    ],
  },
  {
    id: "q3",
    prompt: "别人最容易夸你哪一点？",
    options: [
      { text: "有你在，事情总能收得住", effects: { control: 2, stability: 2 } },
      { text: "你真的很会懂人", effects: { empathy: 2, romance: 1, adaptability: 1 } },
      { text: "你也太敢冲了", effects: { action: 2, rebellion: 1, ambition: 1 } },
      { text: "你讲话很有梗，也很会化解尴尬", effects: { humor: 2, charisma: 1, adaptability: 1 } },
    ],
  },
  {
    id: "q4",
    prompt: "当计划被临时打乱时，你更常见的反应是？",
    options: [
      { text: "马上重排优先级，继续推进", effects: { control: 2, action: 1, stability: 1 } },
      { text: "先烦一下，但很快能转弯", effects: { adaptability: 2, humor: 1, chill: 1 } },
      { text: "会想很多可能的连锁后果", effects: { caution: 2, introspection: 1, stability: 1 } },
      { text: "如果本来就不值得，那干脆不搞了", effects: { chill: 2, rebellion: 1, introspection: 1 } },
    ],
  },
  {
    id: "q5",
    prompt: "你最容易在哪种关系里消耗自己？",
    options: [
      { text: "总在给别人兜底的关系", effects: { loyalty: 2, empathy: 1, introspection: 1 } },
      { text: "需要不断证明自己的关系", effects: { ambition: 2, caution: 1, control: 1 } },
      { text: "情绪浓度太高、太拉扯的关系", effects: { romance: 2, empathy: 1, chill: -1 } },
      { text: "规则很多、说话要拐弯的关系", effects: { rebellion: 2, humor: 1, adaptability: -1 } },
    ],
  },
  {
    id: "q6",
    prompt: "有一个新机会摆在面前，你通常怎么选？",
    options: [
      { text: "先冲，做了再修正", effects: { action: 2, ambition: 1, rebellion: 1 } },
      { text: "先评估投入产出和风险", effects: { caution: 2, control: 1, stability: 1 } },
      { text: "看它有没有意思、有无氛围", effects: { aesthetics: 1, romance: 2, humor: 1 } },
      { text: "如果只是无意义内耗，那算了", effects: { chill: 2, introspection: 1, rebellion: 1 } },
    ],
  },
  {
    id: "q7",
    prompt: "在团队合作里，你更像哪种角色？",
    options: [
      { text: "定节奏、控节点的人", effects: { control: 2, ambition: 1, stability: 1 } },
      { text: "安抚情绪、润滑关系的人", effects: { empathy: 2, loyalty: 1, adaptability: 1 } },
      { text: "把停滞局面推起来的人", effects: { action: 2, charisma: 1, ambition: 1 } },
      { text: "在边上看清楚局势再出手的人", effects: { caution: 2, introspection: 1, adaptability: 1 } },
    ],
  },
  {
    id: "q8",
    prompt: "你最受不了哪种工作方式？",
    options: [
      { text: "没有边界，谁都来加塞", effects: { control: 2, stability: 1, rebellion: 1 } },
      { text: "嘴上热闹，但没人真干活", effects: { action: 2, ambition: 1, humor: -1 } },
      { text: "只讲指标，不讲感受", effects: { empathy: 2, romance: 1, rebellion: 1 } },
      { text: "为了流程而流程", effects: { chill: 1, rebellion: 2, introspection: 1 } },
    ],
  },
  {
    id: "q9",
    prompt: "如果朋友说你“很有那个味”，更可能是指？",
    options: [
      { text: "你很稳，很像定海神针", effects: { stability: 2, control: 1, loyalty: 1 } },
      { text: "你很会拿捏场面和话术", effects: { charisma: 2, adaptability: 1, humor: 1 } },
      { text: "你情绪细腻，氛围感很强", effects: { romance: 2, aesthetics: 1, empathy: 1 } },
      { text: "你很清醒，不轻易被带节奏", effects: { introspection: 2, caution: 1, rebellion: 1 } },
    ],
  },
  {
    id: "q10",
    prompt: "你对未来最强的驱动力通常来自？",
    options: [
      { text: "想把事情做成、做漂亮", effects: { ambition: 2, control: 1, aesthetics: 1 } },
      { text: "想过得自由，不被乱七八糟拖住", effects: { chill: 2, rebellion: 1, introspection: 1 } },
      { text: "想和喜欢的人事物有更深连接", effects: { romance: 2, empathy: 1, loyalty: 1 } },
      { text: "想验证自己其实可以更强", effects: { ambition: 2, action: 1, caution: 1 } },
    ],
  },
  {
    id: "q11",
    prompt: "一段沉默降临时，你会怎么处理？",
    options: [
      { text: "自然接一个话题，把场子续上", effects: { charisma: 2, humor: 1, adaptability: 1 } },
      { text: "不急，沉默也没什么问题", effects: { chill: 2, introspection: 1, stability: 1 } },
      { text: "看是谁不舒服，优先照顾那个人", effects: { empathy: 2, loyalty: 1, adaptability: 1 } },
      { text: "会下意识判断是不是哪里出问题了", effects: { caution: 2, control: 1, introspection: 1 } },
    ],
  },
  {
    id: "q12",
    prompt: "碰到规则，你通常属于哪种？",
    options: [
      { text: "先理解规则，然后把它用到极致", effects: { control: 2, ambition: 1, stability: 1 } },
      { text: "能配合就配合，但别太死板", effects: { adaptability: 2, chill: 1, humor: 1 } },
      { text: "如果规则明显不合理，会想挑战它", effects: { rebellion: 2, action: 1, ambition: 1 } },
      { text: "看规则背后对人的影响再说", effects: { empathy: 2, caution: 1, introspection: 1 } },
    ],
  },
  {
    id: "q13",
    prompt: "你做决定时，最信的东西是什么？",
    options: [
      { text: "经验和逻辑链条", effects: { caution: 2, control: 1, stability: 1 } },
      { text: "当下直觉和身体感受", effects: { introspection: 1, romance: 1, chill: 2 } },
      { text: "这件事值不值得我投入", effects: { ambition: 2, rebellion: 1, action: 1 } },
      { text: "会不会伤到重要的人", effects: { empathy: 2, loyalty: 2 } },
    ],
  },
  {
    id: "q14",
    prompt: "如果被迫参加一个无聊活动，你更可能？",
    options: [
      { text: "把它流程化，早点结束", effects: { control: 2, humor: -1, stability: 1 } },
      { text: "自己找乐子，尽量玩出点内容", effects: { humor: 2, charisma: 1, adaptability: 1 } },
      { text: "观察人类，默默内心吐槽", effects: { introspection: 2, humor: 1, caution: 1 } },
      { text: "如果真的没意义，会直接跑路", effects: { rebellion: 2, chill: 1, action: 1 } },
    ],
  },
  {
    id: "q15",
    prompt: "你更容易被哪种人吸引？",
    options: [
      { text: "情绪稳定、有边界的人", effects: { stability: 2, caution: 1, loyalty: 1 } },
      { text: "有想法、有野心的人", effects: { ambition: 2, charisma: 1, action: 1 } },
      { text: "有故事感、氛围感的人", effects: { romance: 2, aesthetics: 2 } },
      { text: "真诚又会接住人的人", effects: { empathy: 2, loyalty: 1, adaptability: 1 } },
    ],
  },
  {
    id: "q16",
    prompt: "你最擅长的自我保护方式是？",
    options: [
      { text: "提前预判，把风险拦在外面", effects: { caution: 2, control: 1, stability: 1 } },
      { text: "不把所有事都往心里装", effects: { chill: 2, introspection: 1, stability: 1 } },
      { text: "提高自己，靠实力拿回主动权", effects: { ambition: 2, action: 1, control: 1 } },
      { text: "调整说法和姿态，让冲突变小", effects: { adaptability: 2, empathy: 1, charisma: 1 } },
    ],
  },
  {
    id: "q17",
    prompt: "在聊天里你最像哪种节奏？",
    options: [
      { text: "先听，再精准接一句", effects: { introspection: 2, caution: 1, empathy: 1 } },
      { text: "自然接梗，气氛不能掉", effects: { humor: 2, charisma: 1, action: 1 } },
      { text: "会带着别人往重点走", effects: { control: 2, ambition: 1, adaptability: 1 } },
      { text: "看对象切换不同模式", effects: { adaptability: 2, charisma: 1, empathy: 1 } },
    ],
  },
  {
    id: "q18",
    prompt: "如果突然有一笔小钱，你最可能怎么花？",
    options: [
      { text: "买能提升效率或体验的东西", effects: { control: 1, aesthetics: 1, ambition: 2 } },
      { text: "请朋友吃饭或照顾重要的人", effects: { loyalty: 2, empathy: 1, romance: 1 } },
      { text: "冲一个自己想很久的小快乐", effects: { chill: 2, aesthetics: 1, humor: 1 } },
      { text: "先留着，等更值得的时机", effects: { caution: 2, stability: 2 } },
    ],
  },
  {
    id: "q19",
    prompt: "最让你上头的状态是？",
    options: [
      { text: "事情全在掌控中，节奏很顺", effects: { control: 2, stability: 1, ambition: 1 } },
      { text: "遇到同频的人，聊到停不下来", effects: { empathy: 2, romance: 1, humor: 1 } },
      { text: "灵感和执行同时在线", effects: { action: 2, ambition: 1, aesthetics: 1 } },
      { text: "看穿套路但仍然优雅路过", effects: { introspection: 2, rebellion: 1, chill: 1 } },
    ],
  },
  {
    id: "q20",
    prompt: "你更像哪种压力反应？",
    options: [
      { text: "会想把每个细节都抓住", effects: { control: 2, caution: 1, stability: 1 } },
      { text: "会短暂失联，等自己缓回来", effects: { introspection: 2, chill: 1, stability: 1 } },
      { text: "越压越能冲，但也会过载", effects: { ambition: 2, action: 1, loyalty: 1 } },
      { text: "会先照顾周围人的情绪", effects: { empathy: 2, loyalty: 1, adaptability: 1 } },
    ],
  },
  {
    id: "q21",
    prompt: "别人对你最大的误解可能是什么？",
    options: [
      { text: "以为我冷，其实我只是谨慎", effects: { caution: 2, introspection: 1, stability: 1 } },
      { text: "以为我松，其实我很有自己的标准", effects: { chill: 2, aesthetics: 1, rebellion: 1 } },
      { text: "以为我强势，其实我只是想推进", effects: { control: 2, ambition: 1, loyalty: 1 } },
      { text: "以为我会演，其实我只是很会适配", effects: { adaptability: 2, charisma: 1, empathy: 1 } },
    ],
  },
  {
    id: "q22",
    prompt: "你在朋友圈的常驻人设更像？",
    options: [
      { text: "安排型，去哪吃怎么玩都能定", effects: { control: 2, charisma: 1, action: 1 } },
      { text: "氛围型，人来了局就顺了", effects: { charisma: 2, romance: 1, humor: 1 } },
      { text: "托底型，关键时刻总能找到你", effects: { loyalty: 2, stability: 1, empathy: 1 } },
      { text: "观察型，平时低调但洞察很准", effects: { introspection: 2, caution: 1, aesthetics: 1 } },
    ],
  },
  {
    id: "q23",
    prompt: "如果今天必须做一个大胆决定，你会更在意？",
    options: [
      { text: "是不是现在就该动手", effects: { action: 2, ambition: 1, rebellion: 1 } },
      { text: "后续代价我能不能承担", effects: { caution: 2, stability: 1, control: 1 } },
      { text: "它是不是符合我真正想要的生活", effects: { introspection: 2, chill: 1, rebellion: 1 } },
      { text: "会不会伤害到重要关系", effects: { empathy: 2, loyalty: 2 } },
    ],
  },
  {
    id: "q24",
    prompt: "你觉得自己更接近哪种审美？",
    options: [
      { text: "简洁、克制、耐看", effects: { aesthetics: 2, stability: 1, control: 1 } },
      { text: "有情绪、有故事、有画面", effects: { romance: 2, aesthetics: 1, introspection: 1 } },
      { text: "出挑、鲜明、能抓人眼球", effects: { charisma: 2, rebellion: 1, ambition: 1 } },
      { text: "舒服最重要，别太拧巴", effects: { chill: 2, aesthetics: 1, humor: 1 } },
    ],
  },
  {
    id: "q25",
    prompt: "哪种夸奖最容易让你真的开心？",
    options: [
      { text: "你很靠谱，交给你我放心", effects: { loyalty: 2, stability: 1, control: 1 } },
      { text: "你真的很懂我", effects: { empathy: 2, romance: 1, introspection: 1 } },
      { text: "你很厉害，推进力太强了", effects: { ambition: 2, action: 1, charisma: 1 } },
      { text: "你太有意思了，跟你待着很轻松", effects: { humor: 2, chill: 1, charisma: 1 } },
    ],
  },
  {
    id: "q26",
    prompt: "碰上不讲理的人，你通常会？",
    options: [
      { text: "先稳住局面，再一点点拆解", effects: { control: 2, caution: 1, stability: 1 } },
      { text: "懒得内耗，能远离就远离", effects: { chill: 2, rebellion: 1, introspection: 1 } },
      { text: "该怼就怼，别惯着", effects: { rebellion: 2, action: 1, charisma: 1 } },
      { text: "先看对方是不是也有更深层的难处", effects: { empathy: 2, caution: 1, adaptability: 1 } },
    ],
  },
  {
    id: "q27",
    prompt: "你最希望被别人如何记住？",
    options: [
      { text: "一个值得信赖的人", effects: { loyalty: 2, stability: 1, empathy: 1 } },
      { text: "一个有风格、有气场的人", effects: { charisma: 2, aesthetics: 1, ambition: 1 } },
      { text: "一个聪明清醒、不被轻易拿捏的人", effects: { introspection: 2, caution: 1, rebellion: 1 } },
      { text: "一个敢活、敢选、敢承担的人", effects: { action: 2, ambition: 1, rebellion: 1 } },
    ],
  },
  {
    id: "q28",
    prompt: "在关系里你更常主动提供什么？",
    options: [
      { text: "实际帮助和兜底", effects: { loyalty: 2, control: 1, empathy: 1 } },
      { text: "情绪价值和陪伴感", effects: { empathy: 2, romance: 1, humor: 1 } },
      { text: "新鲜感和行动力", effects: { action: 2, charisma: 1, aesthetics: 1 } },
      { text: "空间感和边界感", effects: { chill: 2, stability: 1, introspection: 1 } },
    ],
  },
  {
    id: "q29",
    prompt: "你对“赢”这件事更像哪种理解？",
    options: [
      { text: "把目标做成，就是赢", effects: { ambition: 2, action: 1, control: 1 } },
      { text: "不被烂人烂事消耗，也是赢", effects: { chill: 2, rebellion: 1, introspection: 1 } },
      { text: "关系没散、心也没冷，是另一种赢", effects: { empathy: 2, loyalty: 2 } },
      { text: "看懂规则之后还能做自己，才算赢", effects: { introspection: 2, rebellion: 1, adaptability: 1 } },
    ],
  },
  {
    id: "q30",
    prompt: "如果你要给自己选一个底色，更像？",
    options: [
      { text: "清醒", effects: { caution: 1, introspection: 2, stability: 1 } },
      { text: "真诚", effects: { empathy: 2, loyalty: 1, romance: 1 } },
      { text: "强韧", effects: { ambition: 2, control: 1, stability: 1 } },
      { text: "自由", effects: { rebellion: 2, chill: 1, action: 1 } },
    ],
  },
  {
    id: "q31",
    prompt: "最后一题，如果只能保留一句人生信条，你更像？",
    options: [
      { text: "想清楚再动，能少掉很多坑", effects: { caution: 2, control: 1, stability: 1 } },
      { text: "先动起来，路是在走的时候出现的", effects: { action: 2, ambition: 1, charisma: 1 } },
      { text: "认真对待人，也认真对待感受", effects: { empathy: 2, romance: 1, loyalty: 1 } },
      { text: "别为了标准活得不像自己", effects: { rebellion: 2, chill: 1, introspection: 1 } },
    ],
  },
];

const profiles = [
  {
    code: "IMSB",
    title: "自我攻击者",
    tags: ["爱反思", "高敏感", "内耗王"],
    summary: "别人一句普通话，你能在脑内开十轮复盘会，最后把自己说服到想关机。",
    matchRule: { introspection: 5, caution: 4, empathy: 2, chill: -1 },
    explain: {
      impression: "表面平静，内心已经开完批斗大会",
      workStyle: "先怀疑自己，再把细节抠到极致",
      relationship: "很在意反馈，也容易偷偷攻击自己",
    },
    poster: { palette: "#90a86d", pose: "stand", prop: "none", expression: "wince", shirt: "#cdb79d", pants: "#cdb79d", face: "#ecd9bf", hair: "#b8a46a", scale: 0.95, offsetX: 10, offsetY: 18, headScale: 0.92 },
  },
  {
    code: "BOSS",
    title: "领导者",
    tags: ["掌控欲", "推进力", "不服输"],
    summary: "哪怕没人给你 title，你也会自然开始分工、催进度、顺手把别人也管了。",
    matchRule: { ambition: 5, control: 4, action: 3, charisma: 2 },
    explain: {
      impression: "像默认队长，站着不动也有管理味",
      workStyle: "看到事情卡住就会下意识上前接管",
      relationship: "嘴上强势，实际会把该扛的都扛了",
    },
    poster: { palette: "#7aa35b", pose: "stand", prop: "crown", expression: "normal", shirt: "#a58b53", pants: "#7a6840", face: "#ecd9bf", hair: "#565656", scale: 1.04, offsetX: 0, offsetY: 8, headScale: 1 },
  },
  {
    code: "MUM",
    title: "妈妈",
    tags: ["操心", "兜底", "过度照顾"],
    summary: "你一边嘴硬一边收拾烂摊子，像全场隐藏监护人。",
    matchRule: { empathy: 5, loyalty: 4, stability: 2, control: 1 },
    explain: {
      impression: "很会照顾人，像社交场里的隐藏监护人",
      workStyle: "边操心边补位，顺手把别人也安排明白",
      relationship: "别人一难受你就很难彻底袖手旁观",
    },
    poster: { palette: "#6ea35a", pose: "stand", prop: "baby", expression: "normal", shirt: "#7ea75a", pants: "#5f8342", face: "#ecd9bf", hair: "#565656", scale: 1.02, offsetX: -10, offsetY: 14, headScale: 1 },
  },
  {
    code: "FAKE",
    title: "伪人",
    tags: ["会演", "适配力", "场面体"],
    summary: "你太会根据场合切换频道了，社交像在打生存游戏。",
    matchRule: { adaptability: 5, charisma: 3, empathy: 2, humor: 1 },
    explain: {
      impression: "会看场合、会来事、和谁都能接上",
      workStyle: "先读空气，再切到最合适的应对模式",
      relationship: "并非虚假，只是太懂怎么让关系顺滑",
    },
    poster: { palette: "#6e9a59", pose: "stand", prop: "mask", expression: "normal", shirt: "#6c9a59", pants: "#557e48", face: "#ecd9bf", hair: "#565656", scale: 1.08, offsetX: 6, offsetY: 4, headScale: 1 },
  },
  {
    code: "DEAD",
    title: "死者",
    tags: ["低电量", "省话", "仿佛下线"],
    summary: "外表看着安详，内心只想赶快找个地方躺平充电。",
    matchRule: { chill: 4, stability: 3, introspection: 3, action: -1 },
    explain: {
      impression: "低电量常驻，像刚从精神坟里爬出来",
      workStyle: "能省话就省话，主打一个活着就行",
      relationship: "需要很多独处时间，不然容易彻底掉线",
    },
    poster: { palette: "#848484", pose: "sleep", prop: "coffin", expression: "normal", shirt: "#6f7c8f", pants: "#5c6878", face: "#ecd9bf", hair: "#565656", scale: 0.95, offsetX: -6, offsetY: 58, headScale: 0.9 },
  },
  {
    code: "ZZZZ",
    title: "装死者",
    tags: ["消失术", "已读不回", "缓冲中"],
    summary: "你需要通过装死来换取一点活着的续航。",
    matchRule: { chill: 5, introspection: 3, caution: 2, loyalty: -1 },
    explain: {
      impression: "擅长原地消失，社交续航非常有限",
      workStyle: "先装死缓一缓，回血后再重新上线",
      relationship: "不是冷淡，是需要先保住自己的电量",
    },
    poster: { palette: "#89ab69", pose: "sleep", prop: "pillow", expression: "normal", shirt: "#92ba77", pants: "#6b9250", face: "#ecd9bf", hair: "#565656", scale: 1.08, offsetX: -18, offsetY: 22, headScale: 0.94 },
  },
  {
    code: "GOGO",
    title: "行者",
    tags: ["先冲再说", "停不住", "火力全开"],
    summary: "别人还在想值不值得，你已经跑出去半条街了。",
    matchRule: { action: 5, rebellion: 2, ambition: 2, charisma: 2 },
    explain: {
      impression: "行动比思考快，身上有种说走就走的冲劲",
      workStyle: "先开跑，遇到问题边走边修",
      relationship: "会把人带着一起动起来，也容易上头",
    },
    poster: { palette: "#d48f34", pose: "run", prop: "none", expression: "normal", shirt: "#d8c1a2", pants: "#d8c1a2", face: "#ecd9bf", hair: "#b89a77", scale: 1.05, offsetX: -12, offsetY: 10, headScale: 0.9 },
  },
  {
    code: "FUCK",
    title: "卓者",
    tags: ["够刚", "有火气", "不好惹"],
    summary: "你认定这事离谱，就会把锋芒摆在脸上，像一棵会炸毛的草。",
    matchRule: { rebellion: 4, action: 3, charisma: 2, empathy: -1 },
    explain: {
      impression: "看着就不太好惹，锋芒和火气都摆得很明白",
      workStyle: "遇到离谱的人和事，会直接上强度顶回去",
      relationship: "带刺、护短、不爱装温柔，但立场很鲜明",
    },
    poster: { palette: "#d48f34", pose: "stand", prop: "spikes", expression: "angry", shirt: "#232323", pants: "#232323", face: "#ecd9bf", hair: "#565656", scale: 1.16, offsetX: 0, offsetY: 8, headScale: 1.12 },
  },
  {
    code: "CTRL",
    title: "拿捏者",
    tags: ["会控场", "懂收口", "手拿把掐"],
    summary: "局面一乱你就开始自动归位，仿佛体内自带管理后台。",
    matchRule: { control: 5, stability: 3, caution: 2, ambition: 1 },
    explain: {
      impression: "很会拿捏局面，让人天然想把事交给你",
      workStyle: "控节奏、收烂摊子、把混乱拉回秩序",
      relationship: "你给人的安全感，往往来自稳定和边界",
    },
    poster: { palette: "#7aa35b", pose: "arms-up", prop: "none", expression: "normal", shirt: "#f0d7bf", pants: "#222222", face: "#ecd9bf", hair: "#565656", scale: 1.02, offsetX: 0, offsetY: 18, headScale: 1 },
  },
  {
    code: "HHHH",
    title: "傻乐者",
    tags: ["笑点低", "情绪明亮", "快乐批发"],
    summary: "你的超能力不是解决问题，而是把全场从快裂开的边缘拉回一点点。",
    matchRule: { humor: 5, charisma: 2, chill: 2, empathy: 1 },
    explain: {
      impression: "快乐显眼包，笑声和情绪都很有感染力",
      workStyle: "不一定最稳，但很会把低气压顶回去",
      relationship: "别人容易因为你在场而轻松很多",
    },
    poster: { palette: "#6e9a59", pose: "stand", prop: "none", expression: "laugh", shirt: "#d7bd9b", pants: "#d7bd9b", face: "#ecd9bf", hair: "#565656", scale: 1.2, offsetX: 0, offsetY: -10, headScale: 1.18 },
  },
  {
    code: "SEXY",
    title: "尤物",
    tags: ["会拿捏氛围", "有存在感", "行走滤镜"],
    summary: "你的气质像自带柔光，路过都容易被多看两眼。",
    matchRule: { charisma: 4, aesthetics: 4, romance: 2, ambition: 1 },
    explain: {
      impression: "气质很强，像自带滤镜和主角光",
      workStyle: "很会把氛围和表现拿捏在自己手里",
      relationship: "别人会先注意你，再慢慢被你吸住",
    },
    poster: { palette: "#d46a78", pose: "sway", prop: "none", expression: "smirk", shirt: "#e2c84f", pants: "#d0ae43", face: "#ecd9bf", hair: "#565656", scale: 1.0, offsetX: 8, offsetY: 18, headScale: 0.96 },
  },
  {
    code: "OJBK",
    title: "无所谓人",
    tags: ["算了吧", "别内耗", "能过就过"],
    summary: "不是不上心，是你很懂哪些事根本不值得把灵魂搭进去。",
    matchRule: { chill: 5, stability: 2, introspection: 2, rebellion: 1 },
    explain: {
      impression: "主打一个无所谓，但不是没脑子",
      workStyle: "只把力气花在真正值得的事情上",
      relationship: "边界感很强，不容易被烂事绑架",
    },
    poster: { palette: "#888888", pose: "okay", prop: "none", expression: "sad", shirt: "#e8d9c7", pants: "#e8d9c7", face: "#ecd9bf", hair: "#d8ceb9", scale: 0.98, offsetX: 8, offsetY: 18, headScale: 0.94 },
  },
  {
    code: "POOR",
    title: "贫穷者",
    tags: ["穷感很真", "精打细算", "能省就省"],
    summary: "快乐不是不能买，只是你一定会先问一句：打折吗？",
    matchRule: { caution: 4, stability: 4, loyalty: 1, aesthetics: -1 },
    explain: {
      impression: "穷感真实，谨慎到连快乐都先比价",
      workStyle: "精打细算，做决定前先算后果和成本",
      relationship: "很实际，但对自己人也会很舍得",
    },
    poster: { palette: "#7aa35b", pose: "lean", prop: "bag", expression: "wince", shirt: "#7d9e52", pants: "#597a3f", face: "#ecd9bf", hair: "#b8a46a", scale: 1.02, offsetX: -22, offsetY: 12, headScale: 0.94 },
  },
  {
    code: "OH-NO!",
    title: "哦不人",
    tags: ["风险雷达", "悲观预判", "提前害怕"],
    summary: "还没出事你就已经把最坏版本全想完了。",
    matchRule: { caution: 5, introspection: 3, stability: 2, empathy: 1 },
    explain: {
      impression: "风险雷达超强，别人没怕你已经开始怕了",
      workStyle: "先预判翻车点，再决定要不要出手",
      relationship: "敏感又谨慎，很难彻底放松警惕",
    },
    poster: { palette: "#6f8cae", pose: "stand", prop: "none", expression: "sad", shirt: "#f1e1cf", pants: "#f1e1cf", face: "#ecd9bf", hair: "#565656", scale: 1.18, offsetX: 0, offsetY: 4, headScale: 1.28 },
  },
  {
    code: "MONK",
    title: "僧人",
    tags: ["佛系", "看淡", "精神闭关"],
    summary: "不是没有欲望，是你很快就能从“算了算了”里获得短暂平静。",
    matchRule: { chill: 4, introspection: 4, stability: 2, romance: -1 },
    explain: {
      impression: "有种看破红尘的平静，也有点想退网",
      workStyle: "不爱折腾，能放下的事情就尽量放下",
      relationship: "情绪不高调，但内核很稳",
    },
    poster: { palette: "#888888", pose: "pray", prop: "robe", expression: "normal", shirt: "#cf9340", pants: "#b67e30", face: "#ecd9bf", hair: "#7d6d53", scale: 1.0, offsetX: 0, offsetY: 24, headScale: 0.96 },
  },
  {
    code: "SHIT",
    title: "狗屎人",
    tags: ["倒霉体质", "抓马吸附", "总出幺蛾子"],
    summary: "不是你有问题，是剧情老爱追着你演。",
    matchRule: { action: 2, caution: -1, humor: 3, stability: -2 },
    explain: {
      impression: "离谱剧情吸附体，莫名其妙总能遇到事",
      workStyle: "经常不是你找麻烦，是麻烦先找你",
      relationship: "自带一点喜剧型倒霉滤镜",
    },
    poster: { palette: "#888888", pose: "stand", prop: "poo", expression: "sad", shirt: "#eef2f5", pants: "#d6dce3", face: "#ecd9bf", hair: "#565656", scale: 1.0, offsetX: 6, offsetY: 14, headScale: 0.98 },
  },
  {
    code: "THAN-K",
    title: "感恩者",
    tags: ["会道谢", "记人情", "心软"],
    summary: "哪怕只是很小的善意，也会在你心里留很久。",
    matchRule: { empathy: 4, loyalty: 4, introspection: 1, romance: 1 },
    explain: {
      impression: "记得别人的好，也愿意认真回馈",
      workStyle: "不爱夸张表达，但会把感谢落到行动里",
      relationship: "很重情义，别人对你好你会记很久",
    },
    poster: { palette: "#4f8f65", pose: "pray", prop: "none", expression: "normal", shirt: "#d9d9d9", pants: "#8d8d8d", face: "#ecd9bf", hair: "#565656", scale: 0.98, offsetX: 0, offsetY: 20, headScale: 0.96 },
  },
  {
    code: "MALO",
    title: "吗喽",
    tags: ["灵活打工", "人类小猴", "忙到乱窜"],
    summary: "你像一只在现实世界里乱窜的小猴子，搞笑中带一点辛酸。",
    matchRule: { action: 4, adaptability: 3, humor: 2, ambition: -1 },
    explain: {
      impression: "像一只忙到乱窜的小猴，人很灵活",
      workStyle: "哪里缺人补哪里，能动能跑能被使唤",
      relationship: "搞笑归搞笑，其实挺能扛事",
    },
    poster: { palette: "#6e9a59", pose: "run", prop: "banana", expression: "smirk", shirt: "#d2a261", pants: "#d2a261", face: "#ecd9bf", hair: "#a97248", scale: 0.95, offsetX: 12, offsetY: 16, headScale: 0.9 },
  },
  {
    code: "ATM-er",
    title: "送钱者",
    tags: ["大方", "请客王", "钱包受害者"],
    summary: "你像一台情感驱动的移动付款机，对在意的人很舍得。",
    matchRule: { loyalty: 5, empathy: 3, caution: -1, chill: 1 },
    explain: {
      impression: "大方是真大方，钱包也是真的受伤",
      workStyle: "愿意用实际资源支持关系和局面",
      relationship: "对在意的人很舍得，容易被默认请客",
    },
    poster: { palette: "#4f8f65", pose: "stand", prop: "money", expression: "normal", shirt: "#e9d0b3", pants: "#e9d0b3", face: "#ecd9bf", hair: "#565656", scale: 0.98, offsetX: 8, offsetY: 18, headScale: 0.96 },
  },
  {
    code: "THIN-K",
    title: "思考者",
    tags: ["脑内过量", "会想太多", "自带旁白"],
    summary: "很多人活在现实里，而你经常先活在脑内导演剪辑版里。",
    matchRule: { introspection: 5, caution: 3, aesthetics: 1, action: -1 },
    explain: {
      impression: "脑内旁白过多，像随身带了一位评论员",
      workStyle: "喜欢把事情想明白，再慢慢下判断",
      relationship: "不一定话多，但脑内戏非常足",
    },
    poster: { palette: "#6f8cae", pose: "stand", prop: "none", expression: "think", shirt: "#f1e1cf", pants: "#f1e1cf", face: "#ecd9bf", hair: "#565656", scale: 1.18, offsetX: 0, offsetY: 0, headScale: 1.34 },
  },
  {
    code: "SOLO",
    title: "孤儿",
    tags: ["单走一个", "低社交", "自己就行"],
    summary: "你跟自己相处通常比跟一群人待着更省电。",
    matchRule: { introspection: 4, stability: 3, chill: 2, charisma: -1 },
    explain: {
      impression: "气质很独，像一个人也能把日子过下去",
      workStyle: "喜欢自己掌控节奏，讨厌被强行卷入",
      relationship: "需要空间，不代表不在意别人",
    },
    poster: { palette: "#888888", pose: "stand", prop: "none", expression: "sad", shirt: "#2c2c2c", pants: "#111111", face: "#ecd9bf", hair: "#565656", scale: 1.0, offsetX: 0, offsetY: 16, headScale: 0.96 },
  },
  {
    code: "LOVE-R",
    title: "多情者",
    tags: ["容易上头", "氛围动物", "感情很多"],
    summary: "别人可能只是路过，你已经给这段相遇配好 BGM 和慢动作镜头了。",
    matchRule: { romance: 5, empathy: 3, aesthetics: 2, caution: -1 },
    explain: {
      impression: "感情浓度高，很容易被氛围和人打动",
      workStyle: "重感觉、重连接、重那一下心动",
      relationship: "容易认真，也容易为关系投入很多",
    },
    poster: { palette: "#d46a78", pose: "sway", prop: "heart", expression: "smirk", shirt: "#c9483d", pants: "#c9483d", face: "#ecd9bf", hair: "#6a7a48", scale: 1.04, offsetX: 10, offsetY: 10, headScale: 0.96 },
  },
  {
    code: "WOC!",
    title: "握草人",
    tags: ["爱震惊", "情绪外放", "反应很大"],
    summary: "世界每给你一点刺激，你都能真情实感地“握草”出来。",
    matchRule: { humor: 4, charisma: 2, action: 2, caution: -1 },
    explain: {
      impression: "情绪反应很快，震惊和上头都藏不住",
      workStyle: "情绪会直接参与行动，主打一个真",
      relationship: "别人会觉得你很有趣，也很有反应",
    },
    poster: { palette: "#d48f34", pose: "crouch", prop: "grass", expression: "wince", shirt: "#a9c16f", pants: "#6a8a3e", face: "#ecd9bf", hair: "#565656", scale: 1.04, offsetX: -4, offsetY: 24, headScale: 0.98 },
  },
  {
    code: "DRUNK-K",
    title: "酒鬼",
    tags: ["容易上头", "情绪放大", "夜间人格"],
    summary: "哪怕不喝，也常有一种微醺感。",
    matchRule: { chill: 3, romance: 2, humor: 2, stability: -1 },
    explain: {
      impression: "白天正常，晚上容易切到微醺人格",
      workStyle: "情绪一上来，真话和松弛感也会一起上线",
      relationship: "有点飘，有点真，也有点让人想扶一把",
    },
    poster: { palette: "#888888", pose: "tilt", prop: "bottle", expression: "smirk", shirt: "#f4f6f8", pants: "#d2d8de", face: "#ecd9bf", hair: "#565656", scale: 1.08, offsetX: 24, offsetY: 24, headScale: 0.96 },
  },
  {
    code: "IMFW",
    title: "废物",
    tags: ["摆烂", "低能量", "想关机"],
    summary: "你会一边自嘲废物，一边继续艰难存活。",
    matchRule: { chill: 4, introspection: 2, action: -2, ambition: -2 },
    explain: {
      impression: "嘴上说自己废物，实际还在咬牙活着",
      workStyle: "低能量运行，但该撑的时候还是会撑",
      relationship: "自嘲很多，其实只是太累了",
    },
    poster: { palette: "#888888", pose: "shy", prop: "none", expression: "sad", shirt: "#8bb25a", pants: "#6a8c3f", face: "#ecd9bf", hair: "#565656", scale: 0.96, offsetX: 0, offsetY: 18, headScale: 0.94 },
  },
  {
    code: "JOKE-R",
    title: "小丑",
    tags: ["自嘲", "会搞笑", "情绪掩体"],
    summary: "别人觉得你快乐，其实你只是专业。",
    matchRule: { humor: 5, adaptability: 2, empathy: 1, introspection: 1 },
    explain: {
      impression: "很会搞笑，自嘲技能几乎点满",
      workStyle: "先把气氛撑住，再把真实情绪藏进去",
      relationship: "别人觉得你轻松，其实你很会扛",
    },
    poster: { palette: "#6e9a59", pose: "stand", prop: "nose", expression: "normal", shirt: "#dfe7ee", pants: "#dfe7ee", face: "#ecd9bf", hair: "#565656", scale: 1.0, offsetX: 0, offsetY: 14, headScale: 0.98 },
  },
  {
    code: "Dior-S",
    title: "屌丝",
    tags: ["穷帅穷美", "嘴硬", "自带辛酸"],
    summary: "表面嘴硬，骨子里还是想体面地活。",
    matchRule: { rebellion: 3, chill: 2, humor: 2, aesthetics: 1 },
    explain: {
      impression: "互联网底色很重，嘴硬里带一点辛酸",
      workStyle: "一边吐槽，一边还在继续过日子",
      relationship: "表面不在乎，实际也想被体面地理解",
    },
    poster: { palette: "#ffffff", pose: "lay", prop: "none", expression: "sad", shirt: "#111111", pants: "#111111", face: "#ecd9bf", hair: "#565656", scale: 1.06, offsetX: 20, offsetY: 56, headScale: 0.98, specialBackground: "dark" },
  },
];

const profileLookup = Object.fromEntries(profiles.map((profileItem) => [profileItem.code, profileItem]));

const form = document.querySelector("#sbti-form");
const nicknameInput = form.elements.namedItem("nickname");
const questionsContainer = document.querySelector("#questions-container");
const fillDemoButton = document.querySelector("#fill-demo");
const resetButton = document.querySelector("#reset-form");
const prevPageButton = document.querySelector("#prev-page");
const nextPageButton = document.querySelector("#next-page");
const submitButton = document.querySelector("#submit-test");
const saveResultButton = document.querySelector("#save-result");
const downloadShareButton = document.querySelector("#download-share");
const restartResultButton = document.querySelector("#restart-test");
const pageIndicator = document.querySelector("#page-indicator");
const answerIndicator = document.querySelector("#answer-indicator");
const progressFill = document.querySelector("#progress-fill");
const pageStep = document.querySelector("#page-step");
const pageTitle = document.querySelector("#page-title");
const pageCopy = document.querySelector("#page-copy");
const draftTip = document.querySelector("#draft-tip");
const formHint = document.querySelector("#form-hint");
const historyEmpty = document.querySelector("#history-empty");
const historyList = document.querySelector("#history-list");

const resultCode = document.querySelector("#result-code");
const resultTitle = document.querySelector("#result-title");
const resultName = document.querySelector("#result-name");
const resultTags = document.querySelector("#result-tags");
const resultSecondary = document.querySelector("#result-secondary");
const resultProgress = document.querySelector("#result-progress");
const resultDescription = document.querySelector("#result-description");
const dimensionList = document.querySelector("#dimension-list");
const sharePreview = document.querySelector("#share-preview");
const shareImage = document.querySelector("#share-image");

const state = {
  currentPage: 0,
  answers: {},
  lastResult: null,
};

const demoAnswers = {
  nickname: "测试用户",
  q1: 0, q2: 1, q3: 0, q4: 2, q5: 0, q6: 1, q7: 3, q8: 0,
  q9: 3, q10: 3, q11: 3, q12: 0, q13: 0, q14: 2, q15: 0, q16: 0,
  q17: 0, q18: 3, q19: 0, q20: 0, q21: 0, q22: 3, q23: 1, q24: 0,
  q25: 0, q26: 0, q27: 2, q28: 0, q29: 3, q30: 0, q31: 0,
};

renderQuestions();
restoreProgress();
renderPage();
renderProgress();
renderHistory();
resetResultPanel();

fillDemoButton.addEventListener("click", () => {
  state.answers = {};
  nicknameInput.value = demoAnswers.nickname;

  for (const question of questionBank) {
    state.answers[question.id] = demoAnswers[question.id];
  }

  state.currentPage = PAGE_RANGES.length - 1;
  syncInputsFromState();
  persistProgress();
  renderPage();
  renderProgress();
  evaluateAndShowResult();
});

resetButton.addEventListener("click", resetAll);
restartResultButton.addEventListener("click", resetAll);

prevPageButton.addEventListener("click", () => {
  state.currentPage = Math.max(0, state.currentPage - 1);
  renderPage();
  persistProgress();
});

nextPageButton.addEventListener("click", () => {
  state.currentPage = Math.min(PAGE_RANGES.length - 1, state.currentPage + 1);
  renderPage();
  persistProgress();
});

form.addEventListener("change", (event) => {
  if (event.target.name === "nickname") {
    persistProgress();
    return;
  }

  if (!event.target.name.startsWith("q")) return;

  state.answers[event.target.name] = Number(event.target.value);
  persistProgress();
  renderProgress();
  updateSelectedCards();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  evaluateAndShowResult();
});

saveResultButton.addEventListener("click", () => {
  if (!state.lastResult) {
    resultTitle.textContent = "请先完成测试";
    resultTitle.className = "status-banner status-draft";
    return;
  }

  const results = readResults();
  const entry = {
    id: createId(),
    nickname: state.lastResult.nickname,
    submittedAt: new Date().toISOString(),
    answers: state.lastResult.answers,
    dimensionScores: state.lastResult.dimensionScores,
    primaryType: state.lastResult.primaryType,
    secondaryType: state.lastResult.secondaryType,
    tags: state.lastResult.primaryType.tags,
    summary: state.lastResult.primaryType.summary,
  };

  results.unshift(entry);
  localStorage.setItem(RESULTS_KEY, JSON.stringify(results.slice(0, MAX_RESULTS)));
  renderHistory();
  resultTitle.textContent = `${entry.nickname} 的结果已保存`;
  resultTitle.className = "status-banner status-ready";
});

downloadShareButton.addEventListener("click", () => {
  if (!state.lastResult) {
    resultTitle.textContent = "请先生成结果";
    resultTitle.className = "status-banner status-draft";
    return;
  }

  const dataUrl = generateShareCard(state.lastResult);
  shareImage.src = dataUrl;
  sharePreview.hidden = false;

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = `SBTI-${state.lastResult.primaryType.code}.png`;
  link.click();
});

historyList.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  const entryId = event.target.dataset.id;
  if (!action || !entryId) return;

  const results = readResults();

  if (action === "delete") {
    localStorage.setItem(
      RESULTS_KEY,
      JSON.stringify(results.filter((entry) => entry.id !== entryId)),
    );
    renderHistory();
    return;
  }

  const entry = results.find((item) => item.id === entryId);
  if (!entry) return;

  renderSavedResult(entry);
});

function renderQuestions() {
  questionsContainer.innerHTML = questionBank
    .map((question) => {
      const optionsHtml = question.options
        .map((option, index) => `
          <label class="choice-card" data-question="${question.id}" data-index="${index}">
            <input type="radio" name="${question.id}" value="${index}" />
            <span>${option.text}</span>
          </label>
        `)
        .join("");

      return `
        <article class="question-card" data-question-card="${question.id}">
          <h3>${formatQuestionNumber(question.id)}. ${question.prompt}</h3>
          <div class="choice-grid">${optionsHtml}</div>
        </article>
      `;
    })
    .join("");
}

function renderPage() {
  const [start, end] = PAGE_RANGES[state.currentPage];

  questionBank.forEach((question, index) => {
    const card = document.querySelector(`[data-question-card="${question.id}"]`);
    card.hidden = !(index >= start && index < end);
  });

  pageIndicator.textContent = `第 ${state.currentPage + 1} / ${PAGE_RANGES.length} 页`;
  pageStep.textContent = `Page ${state.currentPage + 1}`;
  pageTitle.textContent = `当前题目（第 ${start + 1}-${end} 题）`;
  pageCopy.textContent = "每题选择一个最像你的答案，系统会自动保存当前页进度。";

  prevPageButton.disabled = state.currentPage === 0;
  nextPageButton.disabled = state.currentPage === PAGE_RANGES.length - 1;
  updateSelectedCards();
}

function renderProgress() {
  const answered = answeredCount();
  const progress = Math.round((answered / questionBank.length) * 100);
  answerIndicator.textContent = `已回答 ${answered} / ${questionBank.length}`;
  resultProgress.textContent = `${answered} / ${questionBank.length}`;
  progressFill.style.width = `${progress}%`;

  if (answered < questionBank.length) {
    formHint.textContent = `还差 ${questionBank.length - answered} 题，全部完成后才能生成正式结果。`;
  } else {
    formHint.textContent = "已完成全部题目，可以点击“生成结果”。";
  }
}

function evaluateAndShowResult() {
  const answered = answeredCount();
  const nickname = nicknameInput.value.trim() || "你";

  if (answered < questionBank.length) {
    resultCode.textContent = "--";
    resultTitle.textContent = "还没答完";
    resultTitle.className = "status-banner status-draft";
    resultName.textContent = nickname;
    resultTags.textContent = "请先完成全部题目";
    resultSecondary.textContent = "--";
    resultDescription.textContent = `这版测试需要答完全部 ${questionBank.length} 题后，才会计算正式结果。`;
    dimensionList.innerHTML = `<li>当前已完成 <strong>${answered} / ${questionBank.length}</strong></li>`;
    return;
  }

  const dimensionScores = calculateDimensionScores();
  const rankedProfiles = profiles
    .map((profileItem) => ({
      profile: profileItem,
      score: calculateProfileScore(profileItem, dimensionScores),
    }))
    .sort((a, b) => b.score - a.score);

  const primary = rankedProfiles[0].profile;
  const secondary = rankedProfiles[1].profile;
  const topDimensions = Object.entries(dimensionScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  state.lastResult = {
    nickname,
    answers: { ...state.answers },
    dimensionScores,
    primaryType: primary,
    secondaryType: secondary,
    topDimensions,
  };

  renderResult(state.lastResult);
}

function renderResult(result) {
  resultCode.textContent = result.primaryType.code;
  resultTitle.textContent = `${result.nickname} 的类型是：${result.primaryType.title}`;
  resultTitle.className = "status-banner status-ready";
  resultName.textContent = result.nickname;
  resultTags.textContent = result.primaryType.tags.join(" / ");
  resultSecondary.textContent = `${result.secondaryType.code} · ${result.secondaryType.title}`;
  resultDescription.textContent = result.primaryType.summary;
  dimensionList.innerHTML = result.topDimensions
    .map(([key, value]) => `<li><span>${dimensionLabels[key]}</span><strong>${value} 分</strong></li>`)
    .join("");

  shareImage.src = generateShareCard(result);
  sharePreview.hidden = false;
}

function renderSavedResult(entry) {
  const topDimensions = Object.entries(entry.dimensionScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const savedResult = {
    nickname: entry.nickname,
    primaryType: entry.primaryType,
    secondaryType: entry.secondaryType,
    topDimensions,
    dimensionScores: entry.dimensionScores,
    answers: entry.answers,
  };

  state.lastResult = savedResult;
  renderResult(savedResult);
}

function calculateDimensionScores() {
  const scores = Object.fromEntries(Object.keys(dimensionLabels).map((key) => [key, 0]));

  for (const question of questionBank) {
    const selectedIndex = state.answers[question.id];
    const option = question.options[selectedIndex];
    if (!option) continue;

    for (const [dimension, delta] of Object.entries(option.effects)) {
      scores[dimension] += delta;
    }
  }

  return scores;
}

function calculateProfileScore(profileItem, dimensionScores) {
  let total = 0;

  for (const [dimension, weight] of Object.entries(profileItem.matchRule)) {
    total += (dimensionScores[dimension] || 0) * weight;
  }

  return total;
}

function persistProgress() {
  const payload = {
    currentPage: state.currentPage,
    nickname: nicknameInput.value,
    answers: state.answers,
  };

  localStorage.setItem(PROGRESS_KEY, JSON.stringify(payload));
}

function restoreProgress() {
  const raw = localStorage.getItem(PROGRESS_KEY);
  if (!raw) return;

  try {
    const saved = JSON.parse(raw);
    state.currentPage = clamp(Number(saved.currentPage) || 0, 0, PAGE_RANGES.length - 1);
    state.answers = saved.answers || {};
    nicknameInput.value = saved.nickname || "";
    syncInputsFromState();
    draftTip.hidden = false;
  } catch {
    localStorage.removeItem(PROGRESS_KEY);
  }
}

function syncInputsFromState() {
  questionBank.forEach((question) => {
    const selectedIndex = state.answers[question.id];
    const inputs = form.querySelectorAll(`input[name="${question.id}"]`);
    inputs.forEach((input) => {
      input.checked = Number(input.value) === Number(selectedIndex);
    });
  });
}

function updateSelectedCards() {
  document.querySelectorAll(".choice-card").forEach((card) => {
    const input = card.querySelector("input");
    card.classList.toggle("is-selected", input.checked);
  });
}

function readResults() {
  const raw = localStorage.getItem(RESULTS_KEY);
  if (!raw) return [];

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem(RESULTS_KEY);
    return [];
  }
}

function renderHistory() {
  const results = readResults();
  historyEmpty.hidden = results.length > 0;
  historyList.innerHTML = results
    .map((entry) => `
      <article class="history-card">
        <div class="history-head">
          <div>
            <strong>${entry.nickname}</strong>
            <div class="history-meta">${formatDate(entry.submittedAt)} · ${entry.primaryType.code} · ${entry.primaryType.title}</div>
          </div>
          <div class="history-actions">
            <button type="button" class="mini-button" data-action="view" data-id="${entry.id}">查看</button>
            <button type="button" class="mini-button" data-action="delete" data-id="${entry.id}">删除</button>
          </div>
        </div>
        <div class="history-tags">${entry.tags.join(" / ")}</div>
      </article>
    `)
    .join("");
}

function resetAll() {
  state.currentPage = 0;
  state.answers = {};
  state.lastResult = null;
  nicknameInput.value = "";
  form.reset();
  localStorage.removeItem(PROGRESS_KEY);
  draftTip.hidden = true;
  renderPage();
  renderProgress();
  resetResultPanel();
}

function resetResultPanel() {
  resultCode.textContent = "--";
  resultTitle.textContent = "等待作答";
  resultTitle.className = "status-banner";
  resultName.textContent = "--";
  resultTags.textContent = "--";
  resultSecondary.textContent = "--";
  resultProgress.textContent = `${answeredCount()} / ${questionBank.length}`;
  resultDescription.textContent = "先去左边开始答题，或者点“一键填入示例答案”快速体验。";
  dimensionList.innerHTML = "<li>完成测试后显示。</li>";
  sharePreview.hidden = true;
  shareImage.removeAttribute("src");
}

function answeredCount() {
  return Object.keys(state.answers).filter((key) => Number.isInteger(state.answers[key])).length;
}

function formatQuestionNumber(questionId) {
  return questionId.slice(1);
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function formatDate(isoString) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(isoString));
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function profile(code, title, tags, summary, matchRule) {
  return { code, title, tags, summary, matchRule };
}

function generateShareCard(result) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const width = 1080;
  canvas.width = width;
  canvas.height = 32;

  const primaryColor = pickTypeColor(result.primaryType.code);
  const character = getCharacterStyle(result.primaryType.code);
  const explanation = getPosterExplanation(result);
  const narrative = buildPosterNarrative(result);
  const topDimensions = result.topDimensions || Object.entries(result.dimensionScores || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4);

  const sectionWidth = 932;
  const sectionX = 74;
  let measuredY = 968;
  measuredY = getPosterSectionBottom(ctx, {
    y: measuredY,
    width: sectionWidth,
    title: "一眼看懂你",
    lines: [
      `别人看你：${explanation.impression}`,
      `做事风格：${explanation.workStyle}`,
      `关系模式：${explanation.relationship}`,
    ],
  });
  measuredY = getPosterSectionBottom(ctx, {
    y: measuredY,
    width: sectionWidth,
    title: "你到底是个怎样的人",
    paragraphs: [narrative.overview, narrative.behavior],
  });
  measuredY = getPosterSectionBottom(ctx, {
    y: measuredY,
    width: sectionWidth,
    title: "相处说明书",
    lines: [
      `你的隐藏软肋：${narrative.softSpot}`,
      `你最容易翻车的点：${narrative.riskPoint}`,
      `和你相处舒服的方式：${narrative.relationshipTip}`,
    ],
  });
  measuredY = getPosterSectionBottom(ctx, {
    y: measuredY,
    width: sectionWidth,
    title: "第二候选",
    lines: [`${result.secondaryType.title} ${result.secondaryType.code}`],
    compact: true,
  });
  measuredY = getTagSectionBottom(ctx, measuredY, sectionWidth, result.primaryType.tags);
  measuredY = getDimensionSectionBottom(measuredY, topDimensions.slice(0, 4).length);
  measuredY = getPosterSectionBottom(ctx, {
    y: measuredY,
    width: sectionWidth,
    title: "一句话总结",
    paragraphs: [narrative.closer],
    compact: true,
  });

  const height = Math.max(2360, measuredY + 120);
  canvas.width = width;
  canvas.height = height;

  ctx.fillStyle = "#f6f4ef";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(0,0,0,0.16)";
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, width - 48, height - 48);

  ctx.fillStyle = "#5e5e5e";
  ctx.font = "500 34px PingFang SC, Microsoft YaHei, sans-serif";
  ctx.fillText("你的人格类型是：", 88, 112);

  ctx.fillStyle = "#252525";
  ctx.font = "800 74px PingFang SC, Microsoft YaHei, sans-serif";
  ctx.fillText(result.primaryType.title, 88, 208);

  ctx.fillStyle = "#6a9150";
  ctx.font = "800 62px Arial, sans-serif";
  ctx.fillText(result.primaryType.code, 88, 278);

  if (character.specialBackground === "dark") {
    ctx.fillStyle = "#111111";
    ctx.fillRect(88, 316, 900, 462);
  }

  drawPosterCharacter(
    ctx,
    540 + (character.offsetX || 0),
    515 + (character.offsetY || 0),
    character.scale || 1.05,
    character,
  );

  ctx.fillStyle = "#2e2e2e";
  ctx.font = "700 32px PingFang SC, Microsoft YaHei, sans-serif";
  ctx.fillText(`${result.nickname} 今日精神切片`, 88, 780);

  ctx.fillStyle = "#5f6777";
  ctx.font = "500 28px PingFang SC, Microsoft YaHei, sans-serif";
  wrapText(ctx, result.primaryType.summary, 88, 830, 900, 40, 4);

  let currentY = 968;
  currentY = drawPosterSection(ctx, {
    x: sectionX,
    y: currentY,
    width: sectionWidth,
    title: "一眼看懂你",
    lines: [
      `别人看你：${explanation.impression}`,
      `做事风格：${explanation.workStyle}`,
      `关系模式：${explanation.relationship}`,
    ],
  });

  currentY = drawPosterSection(ctx, {
    x: sectionX,
    y: currentY,
    width: sectionWidth,
    title: "你到底是个怎样的人",
    paragraphs: [narrative.overview, narrative.behavior],
  });

  currentY = drawPosterSection(ctx, {
    x: sectionX,
    y: currentY,
    width: sectionWidth,
    title: "相处说明书",
    lines: [
      `你的隐藏软肋：${narrative.softSpot}`,
      `你最容易翻车的点：${narrative.riskPoint}`,
      `和你相处舒服的方式：${narrative.relationshipTip}`,
    ],
  });

  currentY = drawPosterSection(ctx, {
    x: sectionX,
    y: currentY,
    width: sectionWidth,
    title: "第二候选",
    accent: primaryColor.main,
    lines: [`${result.secondaryType.title} ${result.secondaryType.code}`],
    compact: true,
  });

  currentY = drawTagSection(ctx, sectionX, currentY, sectionWidth, result.primaryType.tags, primaryColor.main);
  currentY = drawDimensionSection(ctx, sectionX, currentY, sectionWidth, topDimensions.slice(0, 4), primaryColor.main);

  currentY = drawPosterSection(ctx, {
    x: sectionX,
    y: currentY,
    width: sectionWidth,
    title: "一句话总结",
    paragraphs: [narrative.closer],
    compact: true,
  });

  ctx.fillStyle = "#7c7c7c";
  ctx.font = "500 22px PingFang SC, Microsoft YaHei, sans-serif";
  ctx.fillText("SBTI 中文娱乐测试 · 仅供整活参考", 88, height - 52);

  return canvas.toDataURL("image/png");
}

function roundRect(ctx, x, y, width, height, radius, fillStyle) {
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fill();
}

function drawPosterSection(ctx, options) {
  const {
    x,
    y,
    width,
    title,
    lines = [],
    paragraphs = [],
    accent = "#2e2e2e",
    compact = false,
  } = options;

  const innerX = x + 28;
  let cursorY = y + 58;
  const lineHeight = 34;
  const lineGap = 16;
  const paraLineHeight = 38;
  const contentWidth = width - 56;
  const height = getPosterSectionHeight(ctx, { width, lines, paragraphs, compact });

  roundRect(ctx, x, y, width, height, 0, "#f5f5f2");
  ctx.strokeStyle = "rgba(0,0,0,0.12)";
  ctx.strokeRect(x, y, width, height);

  ctx.fillStyle = accent;
  ctx.font = "700 30px PingFang SC, Microsoft YaHei, sans-serif";
  ctx.fillText(title, innerX, cursorY);
  cursorY += 54;

  if (lines.length > 0) {
    ctx.fillStyle = "#4f4f4f";
    ctx.font = "600 26px PingFang SC, Microsoft YaHei, sans-serif";
    for (const line of lines) {
      const usedHeight = wrapText(ctx, line, innerX, cursorY, contentWidth, lineHeight, 2);
      cursorY += usedHeight + lineGap;
    }
  }

  if (paragraphs.length > 0) {
    ctx.fillStyle = "#515151";
    ctx.font = "500 26px PingFang SC, Microsoft YaHei, sans-serif";
    for (const paragraph of paragraphs) {
      const usedHeight = wrapText(ctx, paragraph, innerX, cursorY, contentWidth, paraLineHeight, 5);
      cursorY += usedHeight + 18;
    }
  }

  return y + height + 24;
}

function getPosterSectionBottom(ctx, options) {
  return options.y + getPosterSectionHeight(ctx, options) + 24;
}

function getPosterSectionHeight(ctx, options) {
  const {
    width,
    lines = [],
    paragraphs = [],
    compact = false,
  } = options;
  const lineHeight = 34;
  const lineGap = 16;
  const paraLineHeight = 38;
  const contentWidth = width - 56;

  let height = compact ? 126 : 138;
  ctx.font = "600 26px PingFang SC, Microsoft YaHei, sans-serif";
  for (const line of lines) {
    height += measureWrappedText(ctx, line, contentWidth, lineHeight, 2) + lineGap;
  }

  ctx.font = "500 26px PingFang SC, Microsoft YaHei, sans-serif";
  for (const paragraph of paragraphs) {
    height += measureWrappedText(ctx, paragraph, contentWidth, paraLineHeight, 5) + 18;
  }

  return height;
}

function drawTagSection(ctx, x, y, width, tags, accentColor) {
  const sectionHeight = getTagSectionHeight(ctx, width, tags);
  roundRect(ctx, x, y, width, sectionHeight, 0, "#f5f5f2");
  ctx.strokeStyle = "rgba(0,0,0,0.12)";
  ctx.strokeRect(x, y, width, sectionHeight);

  const titleY = y + 48;
  ctx.fillStyle = "#2e2e2e";
  ctx.font = "700 30px PingFang SC, Microsoft YaHei, sans-serif";
  ctx.fillText("人格切片：", x + 28, titleY);

  let chipX = x + 28;
  let chipY = y + 86;
  const chipHeight = 58;
  const maxX = x + width - 28;

  ctx.font = "700 28px PingFang SC, Microsoft YaHei, sans-serif";
  for (const tag of tags) {
    const chipWidth = Math.max(162, ctx.measureText(tag).width + 72);
    if (chipX + chipWidth > maxX) {
      chipX = x + 28;
      chipY += chipHeight + 16;
    }
    ctx.strokeStyle = "rgba(0,0,0,0.12)";
    ctx.strokeRect(chipX, chipY, chipWidth, chipHeight);
    ctx.fillStyle = accentColor;
    ctx.fillText(tag, chipX + 26, chipY + 38);
    chipX += chipWidth + 14;
  }

  return y + sectionHeight + 24;
}

function drawDimensionSection(ctx, x, y, width, topDimensions, accentColor) {
  const sectionHeight = getDimensionSectionHeight(topDimensions.length);
  roundRect(ctx, x, y, width, sectionHeight, 0, "#f5f5f2");
  ctx.strokeStyle = "rgba(0,0,0,0.12)";
  ctx.strokeRect(x, y, width, sectionHeight);

  ctx.fillStyle = "#2e2e2e";
  ctx.font = "700 30px PingFang SC, Microsoft YaHei, sans-serif";
  ctx.fillText("高分维度：", x + 28, y + 48);

  let barY = y + 88;
  topDimensions.forEach(([key, value]) => {
    ctx.fillStyle = "#515151";
    ctx.font = "600 26px PingFang SC, Microsoft YaHei, sans-serif";
    ctx.fillText(dimensionLabels[key], x + 28, barY + 24);

    ctx.fillStyle = "rgba(0,0,0,0.08)";
    ctx.fillRect(x + 200, barY, width - 356, 20);
    ctx.fillStyle = accentColor;
    ctx.fillRect(x + 200, barY, Math.max(90, Math.min(width - 356, value * 38)), 20);

    ctx.fillStyle = "#2e2e2e";
    ctx.font = "700 24px Arial, sans-serif";
    ctx.fillText(String(value), x + width - 102, barY + 22);
    barY += 60;
  });

  return y + sectionHeight + 24;
}

function getTagSectionHeight(ctx, width, tags) {
  const chipHeight = 58;
  const maxX = width - 28;
  let chipX = 28;
  let chipY = 86;

  ctx.font = "700 28px PingFang SC, Microsoft YaHei, sans-serif";
  for (const tag of tags) {
    const chipWidth = Math.max(162, ctx.measureText(tag).width + 72);
    if (chipX + chipWidth > maxX) {
      chipX = 28;
      chipY += chipHeight + 16;
    }
    chipX += chipWidth + 14;
  }

  return chipY + chipHeight + 28;
}

function getTagSectionBottom(ctx, y, width, tags) {
  return y + getTagSectionHeight(ctx, width, tags) + 24;
}

function getDimensionSectionHeight(count) {
  return 88 + Math.max(1, count) * 60 + 24;
}

function getDimensionSectionBottom(y, count) {
  return y + getDimensionSectionHeight(count) + 24;
}

function drawBlob(ctx, x, y, radius, fillStyle) {
  ctx.fillStyle = fillStyle;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  let currentLine = "";
  let line = 0;

  for (const char of text) {
    const testLine = currentLine + char;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      ctx.fillText(currentLine, x, y + line * lineHeight);
      currentLine = char;
      line += 1;
      if (line === maxLines) {
        ctx.fillText(`${currentLine.slice(0, Math.max(0, currentLine.length - 1))}…`, x, y + line * lineHeight);
        return (line + 1) * lineHeight;
      }
    } else {
      currentLine = testLine;
    }
  }

  ctx.fillText(currentLine, x, y + line * lineHeight);
  return (line + 1) * lineHeight;
}

function measureWrappedText(ctx, text, maxWidth, lineHeight, maxLines) {
  let currentLine = "";
  let line = 0;

  for (const char of text) {
    const testLine = currentLine + char;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      currentLine = char;
      line += 1;
      if (line === maxLines) {
        return (line + 1) * lineHeight;
      }
    } else {
      currentLine = testLine;
    }
  }

  return (line + 1) * lineHeight;
}

function fitText(ctx, text, maxWidth) {
  if (ctx.measureText(text).width <= maxWidth) {
    return text;
  }

  let output = text;
  while (output.length > 1 && ctx.measureText(`${output}…`).width > maxWidth) {
    output = output.slice(0, -1);
  }

  return `${output}…`;
}

function pickTypeColor(code) {
  return { main: profileLookup[code]?.poster?.palette || "#6f9a57" };
}

function getCharacterStyle(code) {
  return {
    shirt: "#6f9a57",
    pants: "#557c43",
    face: "#ecd9bf",
    hair: "#565656",
    pose: "stand",
    prop: "none",
    expression: "normal",
    scale: 1,
    offsetX: 0,
    offsetY: 0,
    headScale: 1,
    ...(profileLookup[code]?.poster || {}),
  };
}

function getPosterExplanation(result) {
  return profileLookup[result.primaryType.code]?.explain || {
    impression: "有自己那一套，别人看你会觉得很有个人味",
    workStyle: "按自己的节奏做事，不太喜欢被生拉硬拽",
    relationship: "相处久了以后，别人会慢慢看懂你的好",
  };
}

function buildPosterNarrative(result) {
  const primary = result.primaryType;
  const secondary = result.secondaryType;
  const topDimensions = (result.topDimensions || Object.entries(result.dimensionScores || {}))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([key]) => dimensionLabels[key])
    .filter(Boolean);
  const highTraits = topDimensions.length > 0 ? topDimensions.join("、") : "个人节奏";

  return {
    overview: `${result.nickname}这类人，最明显的底色就是“${primary.title}”这股劲。你不是单纯某一种标签，而是会把${highTraits}一起拧成自己的处事方式，所以别人通常能很快记住你的感觉。`,
    behavior: `你平时做决定，不太像那种完全随机的人，更多是先凭本能出手，再用自己的那套逻辑把事情圆回来。也因为这样，你在不同场景里会显得既有个人味，又很难被彻底替代。`,
    softSpot: `嘴上未必承认，但你其实很在意别人是不是真的懂你，尤其怕被误会成完全不是自己的人`,
    riskPoint: `${primary.title}这型人格一旦状态差，就容易把自己的长处推到极致，最后从“有特点”变成“太过头”`,
    relationshipTip: `别急着定义你，先理解你的节奏和情绪开关，再跟你说重点，关系反而会顺很多`,
    closer: `主结果是 ${primary.title} ${primary.code}，但你身上也混着一点 ${secondary.title} ${secondary.code} 的味道，所以你不是扁平的人设，而是一个很容易让人“看一眼就有印象”的复杂人物。`,
  };
}

function drawPosterCharacter(ctx, centerX, centerY, scale, style) {
  if (style.prop === "coffin") {
    ctx.fillStyle = "#232323";
    ctx.fillRect(centerX - 180, centerY - 60, 360, 120);
    ctx.beginPath();
    ctx.moveTo(centerX - 180, centerY - 60);
    ctx.lineTo(centerX - 110, centerY - 150);
    ctx.lineTo(centerX + 110, centerY - 150);
    ctx.lineTo(centerX + 180, centerY - 60);
    ctx.closePath();
    ctx.fill();
  }

  if (style.prop === "grass") {
    for (let i = -90; i <= 90; i += 22) {
      ctx.strokeStyle = "#7c9b49";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(centerX + i, centerY + 170);
      ctx.lineTo(centerX + i + 12, centerY + 110 - Math.abs(i) * 0.2);
      ctx.stroke();
    }
  }

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);

  if (style.pose === "lay") {
    ctx.rotate(-0.95);
  } else if (style.pose === "tilt") {
    ctx.rotate(-0.28);
  } else if (style.pose === "lean") {
    ctx.rotate(0.18);
  }

  drawPolygonHead(ctx, style);
  drawBody(ctx, style);
  drawArms(ctx, style);
  drawLegs(ctx, style);
  drawFace(ctx, style);
  drawProps(ctx, style);
  ctx.restore();
}

function drawPolygonHead(ctx, style) {
  const headScale = style.headScale || 1;

  ctx.save();
  ctx.translate(0, -118);
  ctx.scale(headScale, headScale);
  ctx.translate(0, 118);

  ctx.fillStyle = style.hair;
  ctx.beginPath();
  ctx.moveTo(-66, -150);
  ctx.lineTo(-18, -195);
  ctx.lineTo(40, -190);
  ctx.lineTo(76, -145);
  ctx.lineTo(48, -90);
  ctx.lineTo(-42, -86);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = style.face;
  ctx.beginPath();
  ctx.moveTo(-48, -118);
  ctx.lineTo(-14, -150);
  ctx.lineTo(34, -144);
  ctx.lineTo(50, -102);
  ctx.lineTo(22, -62);
  ctx.lineTo(-28, -68);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawBody(ctx, style) {
  if (style.prop === "robe") {
    ctx.fillStyle = style.shirt;
    ctx.beginPath();
    ctx.moveTo(-42, -40);
    ctx.lineTo(40, -40);
    ctx.lineTo(74, 104);
    ctx.lineTo(-76, 104);
    ctx.closePath();
    ctx.fill();
    return;
  }

  ctx.fillStyle = style.shirt;
  ctx.beginPath();
  ctx.moveTo(-50, -28);
  ctx.lineTo(44, -28);
  ctx.lineTo(32, 84);
  ctx.lineTo(-40, 84);
  ctx.closePath();
  ctx.fill();
}

function drawArms(ctx, style) {
  ctx.fillStyle = style.face;
  const poses = {
    "arms-up": [[-64, -12, -108, -52], [56, -12, 106, -42]],
    run: [[-54, -8, -102, 26], [54, -10, 92, -56]],
    pray: [[-16, -8, -4, 30], [14, -8, 4, 30]],
    crouch: [[-42, 16, -74, 46], [40, 14, 70, 34]],
    sway: [[-42, -10, -72, 30], [44, -10, 72, 18]],
    shy: [[-28, 4, -8, 30], [24, 2, 8, 36]],
    okay: [[-46, -6, -84, 16], [48, -8, 86, -24]],
    sleep: [[-38, 4, -64, 18], [38, 2, 60, 14]],
    tilt: [[-50, -8, -92, 10], [52, -8, 88, 26]],
    lay: [[-44, -10, -74, -12], [42, -12, 74, -6]],
    stand: [[-54, -8, -90, 26], [54, -10, 88, 26]],
    lean: [[-46, -8, -88, 36], [48, -10, 88, 12]],
  };

  const selected = poses[style.pose] || poses.stand;
  selected.forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x2 + 10, y2 + 14);
    ctx.lineTo(x1 + 10, y1 + 14);
    ctx.closePath();
    ctx.fill();
  });
}

function drawLegs(ctx, style) {
  ctx.fillStyle = style.pants;
  const poses = {
    run: [[-24, 82, -74, 154], [16, 82, 64, 116]],
    crouch: [[-24, 82, -58, 124], [14, 82, 58, 118]],
    lay: [[-24, 82, -48, 138], [14, 82, 44, 138]],
    tilt: [[-24, 82, -20, 154], [16, 82, 64, 146]],
    sway: [[-18, 82, -8, 154], [14, 82, 44, 146]],
    stand: [[-24, 82, -34, 154], [16, 82, 34, 154]],
    lean: [[-24, 82, -18, 150], [16, 82, 52, 140]],
    sleep: [[-20, 82, -26, 126], [12, 82, 20, 124]],
    shy: [[-20, 82, -18, 152], [14, 82, 10, 148]],
    okay: [[-22, 82, -20, 152], [14, 82, 34, 148]],
    pray: [[-14, 82, -10, 150], [10, 82, 8, 150]],
  };

  const selected = poses[style.pose] || poses.stand;
  selected.forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x2 + 14, y2 + 6);
    ctx.lineTo(x1 + 12, y1 + 6);
    ctx.closePath();
    ctx.fill();
  });
}

function drawFace(ctx, style) {
  const expression = style.expression || style.mood || "normal";
  const headScale = style.headScale || 1;

  ctx.save();
  ctx.translate(0, -118);
  ctx.scale(headScale, headScale);
  ctx.translate(0, 118);

  ctx.fillStyle = "#2e2e2e";
  ctx.beginPath();
  ctx.arc(-12, -106, expression === "laugh" ? 4 : 5, 0, Math.PI * 2);
  ctx.arc(22, -106, expression === "laugh" ? 4 : 5, 0, Math.PI * 2);
  ctx.fill();

  if (expression === "angry") {
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-24, -122);
    ctx.lineTo(-4, -116);
    ctx.moveTo(14, -116);
    ctx.lineTo(32, -122);
    ctx.strokeStyle = "#2e2e2e";
    ctx.stroke();
  }

  ctx.beginPath();
  if (expression === "sad" || expression === "wince" || expression === "think") {
    ctx.moveTo(-2, -74);
    ctx.quadraticCurveTo(10, -88, 24, -76);
  } else if (expression === "laugh") {
    ctx.moveTo(-10, -76);
    ctx.quadraticCurveTo(12, -48, 34, -76);
  } else if (expression === "smirk") {
    ctx.moveTo(-2, -78);
    ctx.quadraticCurveTo(14, -60, 30, -72);
  } else if (expression === "angry") {
    ctx.moveTo(-6, -74);
    ctx.lineTo(24, -78);
  } else {
    ctx.moveTo(-4, -78);
    ctx.quadraticCurveTo(8, -68, 20, -78);
  }
  ctx.strokeStyle = "#2e2e2e";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();
}

function drawProps(ctx, style) {
  switch (style.prop) {
    case "crown":
      ctx.fillStyle = "#e4c64a";
      ctx.beginPath();
      ctx.moveTo(-22, -204);
      ctx.lineTo(-6, -178);
      ctx.lineTo(8, -204);
      ctx.lineTo(22, -178);
      ctx.lineTo(38, -204);
      ctx.lineTo(44, -168);
      ctx.lineTo(-28, -168);
      ctx.closePath();
      ctx.fill();
      break;
    case "baby":
      ctx.fillStyle = "#a3c9ec";
      ctx.beginPath();
      ctx.arc(52, -2, 24, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "mask":
      ctx.fillStyle = "#f2f2e8";
      ctx.beginPath();
      ctx.moveTo(6, -124);
      ctx.lineTo(40, -116);
      ctx.lineTo(38, -86);
      ctx.lineTo(6, -78);
      ctx.closePath();
      ctx.fill();
      break;
    case "pillow":
      ctx.fillStyle = "#bcd7a3";
      ctx.fillRect(-104, -26, 62, 48);
      break;
    case "bag":
      ctx.fillStyle = "#5d4635";
      ctx.fillRect(-86, 86, 30, 38);
      break;
    case "money":
      ctx.fillStyle = "#8ec86a";
      ctx.fillRect(62, 10, 36, 22);
      break;
    case "banana":
      ctx.strokeStyle = "#f0c63a";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(66, -12, 24, 0.2, 2.4);
      ctx.stroke();
      break;
    case "heart":
      ctx.fillStyle = "#e05864";
      ctx.beginPath();
      ctx.arc(48, -8, 12, 0, Math.PI * 2);
      ctx.arc(68, -8, 12, 0, Math.PI * 2);
      ctx.lineTo(58, 18);
      ctx.closePath();
      ctx.fill();
      break;
    case "bottle":
      ctx.fillStyle = "#7e5a25";
      ctx.fillRect(60, -22, 18, 54);
      ctx.fillStyle = "#2d2d2d";
      ctx.fillRect(64, -30, 10, 10);
      break;
    case "nose":
      ctx.fillStyle = "#d85145";
      ctx.beginPath();
      ctx.arc(8, -84, 10, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "robe":
      ctx.strokeStyle = "#8a6325";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-16, -34);
      ctx.lineTo(12, 70);
      ctx.stroke();
      break;
    case "poo":
      ctx.fillStyle = "#774a28";
      ctx.beginPath();
      ctx.arc(62, 104, 18, 0, Math.PI * 2);
      ctx.arc(56, 88, 12, 0, Math.PI * 2);
      ctx.arc(52, 74, 8, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "spikes":
      ctx.strokeStyle = "#76a14f";
      ctx.lineWidth = 8;
      for (let i = -52; i <= 52; i += 18) {
        ctx.beginPath();
        ctx.moveTo(i, -168);
        ctx.lineTo(i + 10, -212);
        ctx.stroke();
      }
      break;
    default:
      break;
  }
}
