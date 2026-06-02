const categories = [
  {
    id: "all",
    name: "全部题目",
    keywords: [],
  },
  {
    id: "data",
    name: "数据处理与标注",
    keywords: ["数据", "标注", "清洗", "合并", "标准化", "归一化", "离散化", "分箱", "缺失", "异常", "图片", "图像", "视频", "语音", "文本", "人脸", "行人", "数据类型"],
  },
  {
    id: "ml",
    name: "机器学习算法",
    keywords: ["机器学习", "监督学习", "有监督", "无监督", "半监督", "强化学习", "分类", "回归", "聚类", "SVM", "支持向量机", "决策树", "随机森林", "k-means", "贝叶斯", "遗传算法", "特征选择"],
  },
  {
    id: "dl",
    name: "深度学习与神经网络",
    keywords: ["深度学习", "神经网络", "CNN", "RNN", "LSTM", "GRU", "卷积", "池化", "全连接", "GoogLeNet", "ReLU", "Sigmoid", "Tanh", "Adam", "梯度", "Tensor", "反向传播"],
  },
  {
    id: "nlp",
    name: "自然语言处理",
    keywords: ["自然语言", "NLP", "分词", "jieba", "Word2vec", "语言模型", "HMM", "词法", "语料", "词向量", "文本生成", "情感分析", "智能问答", "去停用词", "词形还原"],
  },
  {
    id: "eval",
    name: "模型训练与评估",
    keywords: ["训练", "测试", "验证", "准确率", "精确率", "召回", "F1", "混淆矩阵", "过拟合", "欠拟合", "泛化", "超参数", "参数", "网格搜索", "学习率", "损失", "优化", "收敛"],
  },
  {
    id: "tools",
    name: "框架工具与平台",
    keywords: ["Python", "Numpy", "matplotlib", "TensorFlow", "Tensorflow", "PyTorch", "MindSpore", "ModelArts", "MXNet", "HiAI", "tf.", "save", "框架", "硬件加速"],
  },
  {
    id: "practice",
    name: "职业流程与规范",
    keywords: ["部署", "上线", "项目", "需求", "流程", "安全", "隐私", "审核", "质量", "伦理", "工作中", "规范"],
  },
];

const glossary = [
  ["深度学习", "使用多层神经网络从数据中自动学习特征的方法。", "看到多层神经网络、CNN、RNN、LSTM、GRU，通常都和深度学习有关。", "比如模型自己从大量图片中学会边缘、纹理、形状等特征。"],
  ["神经网络", "由输入层、隐藏层、输出层等节点连接组成的模型。", "题目常考不同神经网络的归类和用途。", "比如把图片像素输入网络，最后输出它属于哪一类。"],
  ["优化器", "训练时用来更新模型参数、降低损失函数的方法。", "Adam、SGD、RMSprop 都是优化器；Sigmoid、ReLU、Tanh 是激活函数。", "像教练根据错题情况调整下一轮练习方式。"],
  ["加速器", "这类考题里通常指能加快模型训练收敛的优化算法。", "如果选项里有 Adam，同时其他选项是 Sigmoid、ReLU、Tanh，通常选 Adam。", "Adam 会自适应调整参数更新步长，让训练更快更稳。"],
  ["激活函数", "给神经网络加入非线性能力的函数。", "Sigmoid、ReLU、Tanh 是激活函数，不是优化器。", "如果没有激活函数，多层网络也很难表达复杂关系。"],
  ["GRU", "门控循环单元，是 RNN 家族的模型，常用于文本、语音、时间序列等序列数据。", "看到 GRU、LSTM、RNN，优先联想到序列和上下文。", "比如预测一句话下一个词时，需要参考前面出现过的词。"],
  ["LSTM", "长短期记忆网络，是 RNN 的改进版，擅长记住较长距离的信息。", "属于循环神经网络，关键词是长期依赖。", "比如理解一段话最后一句时，需要记住开头提到的人物。"],
  ["RNN", "循环神经网络，能把之前的信息传到后面，适合处理序列。", "题目出现序列、时间、上下文，常和 RNN 有关。", "比如根据前几天的气温预测明天气温。"],
  ["CNN", "卷积神经网络，擅长从图片中提取局部特征。", "图像识别、物体检测、人脸检测常考 CNN。", "比如识别图片里是猫还是狗。"],
  ["卷积神经网络", "卷积神经网络，擅长从图片中提取局部特征。", "图像识别、物体检测、人脸检测常考 CNN。", "比如识别图片里是猫还是狗。"],
  ["前馈神经网络", "信息只从输入流向输出，没有循环记忆结构。", "和 RNN 的循环结构区分。", "比如输入几个特征后直接判断是否通过审核。"],
  ["生成对抗网络", "GAN，由生成器和判别器互相对抗，常用于生成图像。", "关键词是生成、对抗、生成器、判别器。", "比如生成一张看起来像真实照片的图片。"],
  ["GAN", "生成对抗网络，由生成器和判别器互相对抗。", "关键词是生成、对抗、生成器、判别器。", "比如生成一张看起来像真实照片的图片。"],
  ["Adam", "深度学习常用优化器，用来更快更稳地更新模型参数。", "Adam 是优化器，不是激活函数。", "训练模型时，Adam 像自动调节步长的教练。"],
  ["ReLU", "常用激活函数，小于 0 输出 0，大于 0 基本保持原值。", "ReLU 是激活函数，不是优化器。", "神经网络通过 ReLU 获得处理复杂模式的能力。"],
  ["Sigmoid", "激活函数，把数值压到 0 到 1，常用于概率输出。", "Sigmoid 是激活函数，常和二分类概率有关。", "比如判断一封邮件是垃圾邮件的概率为 0.8。"],
  ["Tanh", "激活函数，输出范围在 -1 到 1 之间。", "Tanh 是激活函数，不是优化器。", "它可以把很大的输入压缩到稳定范围内。"],
  ["全局平均池化", "对每个通道的特征图取平均，减少参数量。", "GoogLeNet 用它替代全连接层。", "比如把一张特征图的很多数字压缩成一个平均值。"],
  ["全连接层", "上一层每个节点都连接到下一层每个节点，参数量通常很大。", "常出现在分类器末端，也容易参数多。", "如果前面有很多特征，全连接层会产生大量连接权重。"],
  ["池化", "压缩特征图大小，保留主要信息。", "最大池化、平均池化都属于池化操作。", "比如把一块区域里最明显的边缘特征保留下来。"],
  ["小批量梯度下降", "每次只拿一部分样本来更新模型参数。", "小批量指的是从数据集中抽一批样本。", "比如 10000 条数据每次拿 64 条训练一次。"],
  ["梯度下降", "沿着让损失变小的方向更新参数。", "关键词是损失函数最小化和参数更新。", "像下山一样，每次朝更低的方向走一步。"],
  ["超参数", "训练前人为设定的配置，不是模型自己学出来的。", "学习率、批量大小、网络层数、迭代次数都是常见超参数。", "比如老师先规定每天做 50 道题，这个数量不是学生自己学出来的。"],
  ["网格搜索", "把多组超参数组合逐个尝试，找效果较好的组合。", "常考最基本的超参数优化方法。", "比如学习率试 0.1、0.01、0.001，批量大小试 32、64、128。"],
  ["支持向量机", "SVM，通过最大间隔找到分类边界，也可借助核函数处理非线性问题。", "可解决线性可分和部分线性不可分问题。", "比如把两类点用一条尽量隔得远的线分开。"],
  ["SVM", "支持向量机，通过最大间隔找到分类边界。", "看到最大间隔、核函数、高维映射，常指 SVM。", "比如把两类点用一条尽量隔得远的线分开。"],
  ["随机森林", "由多棵决策树组成，通过投票或平均得到结果。", "属于集成学习，常比单棵树更稳定。", "比如让多个老师分别判卷，最后投票决定答案。"],
  ["决策树", "像树状问答一样一步步判断。", "关键词是树结构、分裂、规则判断。", "比如先问年龄，再问收入，最后判断是否通过。"],
  ["k-means", "常见聚类算法，把样本分成 K 个相似群组。", "属于无监督学习。", "比如把用户按消费习惯自动分成几类。"],
  ["聚类", "没有标签时，把相似样本自动分组。", "常属于无监督学习。", "比如把相似的客户自动放到同一类。"],
  ["分类", "预测样本属于哪个类别。", "输出是离散类别。", "比如判断图片是猫、狗还是鸟。"],
  ["回归", "预测连续数值。", "输出是数值，不是类别。", "比如预测明天的气温或房价。"],
  ["Logistic", "逻辑回归，传统机器学习模型，常用于二分类。", "它不是深度学习神经网络；名字里有回归，但常用于分类。", "比如根据用户特征判断是否会流失。"],
  ["逻辑回归", "传统机器学习模型，常用于二分类。", "它不是深度学习神经网络；名字里有回归，但常用于分类。", "比如根据用户特征判断是否会流失。"],
  ["强化学习", "智能体通过奖励和惩罚学习行动策略。", "关键词是智能体、环境、动作、奖励。", "比如游戏 AI 通过得分奖励学会怎么走。"],
  ["无监督学习", "数据没有标准答案，模型自己发现结构。", "聚类、降维常属于无监督学习。", "比如不知道用户类别，让系统自己分群。"],
  ["有监督学习", "用带标签的数据训练模型。", "分类和回归常属于监督学习。", "比如给图片标好猫狗后训练模型识别。"],
  ["监督学习", "用带标签的数据训练模型。", "分类和回归常属于监督学习。", "比如给图片标好猫狗后训练模型识别。"],
  ["半监督学习", "同时使用少量有标签数据和大量无标签数据。", "介于监督学习和无监督学习之间。", "比如只有少量图片标了类别，其余图片没有标。"],
  ["数据合并", "把有关联的数据整合到一起，方便统一分析。", "关键词是关联数据、同一张表。", "比如把学生基本信息表和成绩表按学号合并。"],
  ["数据清洗", "处理缺失、重复、错误、异常等脏数据。", "关键词是缺失值、异常值、重复值。", "比如删除重复的客户记录。"],
  ["标准化", "把不同尺度的数据变得可比较。", "常见说法是统一尺度。", "比如把身高和收入都变成相近范围的数值。"],
  ["归一化", "把数值缩放到固定范围，常见是 0 到 1。", "关键词是缩放范围。", "比如把考试分数从 0-100 缩放到 0-1。"],
  ["离散化", "把连续数值切成几个区间。", "关键词是分箱、分段。", "比如把年龄分成少年、青年、中年、老年。"],
  ["分箱", "离散化的一种说法，把连续值分到不同箱子里。", "看到分箱就想连续值变区间。", "比如把收入分成低、中、高三档。"],
  ["数据标注", "给数据贴上模型要学习的答案或标签。", "监督学习常需要标注数据。", "比如给图片中的行人画框并标为行人。"],
  ["文本标注", "给文本内容加标签或结构化信息。", "关键词是文字内容、文本分类、实体标注。", "比如把一句评论标为正面情绪。"],
  ["图像标注", "在图片中标出目标、区域或属性。", "关键词是框选、行人、车辆、人脸。", "比如在图片中框出每一辆车。"],
  ["语音识别", "把语音转换成文字。", "关键词是音频、语音转写。", "比如把客服录音转成文字记录。"],
  ["自然语言处理", "让机器处理人类语言。", "文本分类、分词、问答、文本生成都属于 NLP。", "比如让系统理解用户的问题并回答。"],
  ["NLP", "自然语言处理，让机器处理人类语言。", "文本分类、分词、问答、文本生成都属于 NLP。", "比如让系统理解用户的问题并回答。"],
  ["Word2vec", "把词转换成向量，利用上下文学习词语含义。", "CBOW 是上下文预测中心词，Skip-gram 是中心词预测上下文。", "比如“国王”和“王后”的向量会比较接近。"],
  ["jieba", "常用中文分词工具。", "题目问常用分词工具时优先看 jieba。", "比如把“人工智能训练师”切成“人工智能/训练师”。"],
  ["gensim", "常用的 Python 自然语言处理库，常用于主题模型和词向量训练。", "它是库，不是中文分词工具；中文分词常考 jieba。", "比如用 gensim 训练 Word2vec 词向量。"],
  ["分词", "把句子切成词语。", "中文 NLP 的常见预处理步骤。", "比如把“我爱人工智能”切成“我/爱/人工智能”。"],
  ["TF-IDF", "用词频和逆文档频率衡量词的重要性。", "常用于文本特征表示。", "某词在一篇文章频繁出现，但在其他文章少见，就更重要。"],
  ["HMM", "隐马尔可夫模型，用隐藏状态解释可观察序列。", "三大问题是评估、解码、学习。", "比如根据观察到的天气现象推测隐藏的天气状态。"],
  ["解码", "在 HMM 等模型中，根据观察序列推断最可能的隐藏状态序列。", "HMM 常考评估、解码、学习三大问题。", "比如根据一串词判断每个词最可能的词性。"],
  ["评估", "在 HMM 中，计算给定模型产生某个观察序列的概率。", "HMM 三大问题之一。", "比如判断某个模型生成这句话的可能性有多大。"],
  ["语言模型", "学习一句话或词序列出现概率的模型。", "预测下一个词、文本生成、句子概率都和语言模型有关。", "比如输入“今天天气很”，模型预测下一个词可能是“好”。"],
  ["文本生成", "模型根据上下文生成文字。", "属于自然语言处理任务。", "比如自动续写一段文章。"],
  ["情感分析", "判断文本表达的情绪倾向。", "正面、负面、中性是常见标签。", "比如判断评论“这个产品很好用”为正面。"],
  ["智能问答", "根据用户问题给出答案。", "属于自然语言处理应用。", "比如输入退货问题，系统回答退货流程。"],
  ["风格迁移", "常见语境中指图像风格迁移，把一张图变成另一种艺术风格。", "考试里常归到计算机视觉，不是传统语言模型的核心问题。", "比如把照片变成油画风格。"],
  ["特征选择", "从很多特征中挑出对任务更有用的特征。", "可降低维度、减少噪声、提升模型效果。", "比如预测房价时选择面积、地段等重要特征。"],
  ["特征提取", "从原始数据中提取有用信息。", "图像、语音、文本任务都会用到。", "比如从图片里提取边缘和纹理。"],
  ["训练集", "用来让模型学习的数据。", "训练集负责学。", "像学生平时练习题。"],
  ["测试集", "用来最终评估模型效果的数据。", "测试集负责考。", "像正式考试卷。"],
  ["验证集", "用来调参和选择模型的数据。", "验证集通常用于超参数选择。", "像模拟考试，用来调整复习策略。"],
  ["过拟合", "模型把训练数据记得太死，新数据表现差。", "训练集好、测试集差。", "像只背原题，换个问法就不会。"],
  ["欠拟合", "模型学得不够，训练集和测试集都表现差。", "模型太简单或训练不足。", "像基础概念没学会，原题和新题都做不好。"],
  ["准确率", "所有样本中预测正确的比例。", "看整体对了多少。", "100 道题做对 85 道，准确率是 85%。"],
  ["精确率", "预测为正的样本里，有多少真的为正。", "查准率，看预测出来的正例准不准。", "系统说 10 条是违规，其中 8 条真违规，精确率是 80%。"],
  ["召回率", "真实为正的样本里，有多少被找出来。", "查全率，看漏掉多少。", "实际有 10 条违规，系统找出 7 条，召回率是 70%。"],
  ["混淆矩阵", "把分类预测的对错情况整理成表。", "TP、FP、TN、FN 常和它有关。", "比如统计垃圾邮件识别中识别对和识别错的数量。"],
  ["TensorFlow", "常见深度学习框架。", "和 PyTorch、MindSpore 都属于框架工具。", "比如用 TensorFlow 搭建图像分类模型。"],
  ["Tensorflow", "常见深度学习框架。", "和 PyTorch、MindSpore 都属于框架工具。", "比如用 TensorFlow 搭建图像分类模型。"],
  ["PyTorch", "常见深度学习框架，研究和工程中都很常用。", "和 TensorFlow、MindSpore 都属于框架工具。", "比如用 PyTorch 训练文本分类模型。"],
  ["MindSpore", "华为推出的 AI 计算框架。", "常和昇腾、华为生态一起出现。", "比如在昇腾硬件上训练模型。"],
  ["ModelArts", "华为云的一站式 AI 开发平台。", "常考模型训练、部署、数据管理平台。", "比如在云平台上创建训练任务。"],
  ["MXNet", "一种深度学习框架。", "和 TensorFlow、PyTorch、MindSpore 一样属于框架工具。", "比如用深度学习框架训练图像识别模型。"],
  ["HiAI", "华为面向端侧 AI 能力的开放平台或引擎相关概念。", "常和华为 AI 生态、端侧推理能力一起出现。", "比如手机端使用 AI 能力做人像识别。"],
  ["Numpy", "Python 科学计算库，擅长数组和矩阵运算。", "常用于数据处理和数值计算。", "比如用数组保存一批样本特征。"],
  ["matplotlib", "Python 常用绘图库。", "关键词是画图、可视化。", "比如画出训练损失变化曲线。"],
  ["Python", "人工智能和数据分析常用编程语言。", "常和 Numpy、深度学习框架搭配。", "比如用 Python 写数据清洗脚本。"],
];

const termMap = new Map(glossary.map(([term, meaning, clue, example]) => [term.toLowerCase(), { term, meaning, clue, example }]));
const broadTerms = new Set(["人工智能", "机器学习", "深度学习", "神经网络", "模型", "算法", "数据"]);

let questions = Array.isArray(window.QUESTION_BANK) ? window.QUESTION_BANK : [];
let refinedExplanations = window.REFINED_EXPLANATIONS || {};
let activeCategory = "all";
let activeState = "all";
let searchText = "";
let currentIndex = 0;
let showAnswer = false;
let marks = JSON.parse(localStorage.getItem("aiTrainerQuestionMarks") || "{}");
let answers = JSON.parse(localStorage.getItem("aiTrainerQuestionAnswers") || "{}");
let aiExplanations = {};
let aiExplanationFilePath = "";
let aiExplanationFileReady = false;

const el = {
  searchInput: document.querySelector("#searchInput"),
  categoryList: document.querySelector("#categoryList"),
  statsPanel: document.querySelector("#statsPanel"),
  questionIndex: document.querySelector("#questionIndex"),
  categoryPill: document.querySelector("#categoryPill"),
  conceptPill: document.querySelector("#conceptPill"),
  questionText: document.querySelector("#questionText"),
  optionList: document.querySelector("#optionList"),
  meaningText: document.querySelector("#meaningText"),
  clueText: document.querySelector("#clueText"),
  exampleText: document.querySelector("#exampleText"),
  answerLine: document.querySelector("#answerLine"),
  termsPanel: document.querySelector("#termsPanel"),
  termsList: document.querySelector("#termsList"),
  notePanel: document.querySelector("#notePanel"),
  noteText: document.querySelector("#noteText"),
  aiPanel: document.querySelector("#aiPanel"),
  aiStatus: document.querySelector("#aiStatus"),
  aiResult: document.querySelector("#aiResult"),
  aiExplainBtn: document.querySelector("#aiExplainBtn"),
  refreshAiBtn: document.querySelector("#refreshAiBtn"),
  clearAiKeyBtn: document.querySelector("#clearAiKeyBtn"),
  prevBtn: document.querySelector("#prevBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  toggleAnswerBtn: document.querySelector("#toggleAnswerBtn"),
  jumpForm: document.querySelector("#jumpForm"),
  jumpInput: document.querySelector("#jumpInput"),
  menuToggleBtn: document.querySelector("#menuToggleBtn"),
  appShell: document.querySelector(".app-shell"),
  sidebar: document.querySelector("#sidebar"),
  sidebarCloseBtn: document.querySelector("#sidebarCloseBtn"),
  sidebarBackdrop: document.querySelector("#sidebarBackdrop"),
};

function normalize(text) {
  return String(text || "").replace(/\u3000/g, " ").replace(/\s+/g, " ").trim();
}

function itemText(item) {
  return [item.question, ...item.options.map((opt) => opt.value), item.analysis, item.note].join(" ");
}

function classify(item) {
  const text = itemText(item).toLowerCase();
  const scored = categories
    .filter((cat) => cat.id !== "all")
    .map((cat) => ({
      cat,
      score: cat.keywords.reduce((sum, keyword) => sum + (text.includes(keyword.toLowerCase()) ? 1 : 0), 0),
    }))
    .sort((a, b) => b.score - a.score);
  return scored[0]?.score > 0 ? scored[0].cat : categories.find((cat) => cat.id === "practice");
}

function conceptsFromText(textValue) {
  const text = String(textValue || "").toLowerCase();
  return glossary
    .filter(([term]) => text.includes(term.toLowerCase()))
    .sort((a, b) => {
      const broadDiff = Number(broadTerms.has(a[0])) - Number(broadTerms.has(b[0]));
      if (broadDiff) return broadDiff;
      return b[0].length - a[0].length;
    })
    .map(([term, meaning, clue, example]) => ({ term, meaning, clue, example }));
}

function uniqueConcepts(concepts) {
  const seen = new Set();
  return concepts.filter((concept) => {
    const key = concept.term.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function findConcepts(item) {
  const answerOption = item.options.find((opt) => opt.key === item.answer);
  return uniqueConcepts([
    ...conceptsFromText(item.question),
    ...conceptsFromText(answerOption?.value),
    ...conceptsFromText(item.options.map((opt) => opt.value).join(" ")),
    ...conceptsFromText(`${item.analysis} ${item.note}`),
  ]).slice(0, 4);
}

function getPrimaryConcept(item) {
  const answerOption = item.options.find((opt) => opt.key === item.answer);
  const questionConcepts = conceptsFromText(item.question);
  const answerConcepts = conceptsFromText(answerOption?.value);
  const allConcepts = findConcepts(item);
  if (questionConcepts.length) return questionConcepts[0];
  if (answerConcepts.length) return answerConcepts[0];
  if (allConcepts.length) return allConcepts[0];
  return {
    term: classify(item).name,
    meaning: "这道题主要考一个人工智能训练师常见概念。先判断题干要求，再看每个选项是否符合这个要求。",
    clue: "遇到不熟悉的题，先找题干里的关键词，再排除明显不属于同一类的选项。",
    example: "比如题干问“属于哪一类”，就先判断每个选项分别是什么类型，再选择和题干匹配的一项。",
  };
}

function getQuestionIntent(question) {
  if (question.includes("不属于") || question.includes("不包括")) return "排除题：它让你找出不在同一范围内的选项。";
  if (question.includes("错误")) return "判断题：它让你找出说法不正确的一项。";
  if (question.includes("正确")) return "判断题：它让你确认题干说法是否成立。";
  if (question.includes("属于")) return "归类题：它让你判断某个概念属于哪一类。";
  if (question.includes("目的") || question.includes("作用")) return "作用题：它让你判断这个概念用来做什么。";
  if (question.includes("解决")) return "应用题：它让你判断某个模型或方法能解决什么问题。";
  if (question.includes("哪项") || question.includes("以下")) return "选择题：它让你在选项里找到最符合题干关键词的一项。";
  return "理解题：它考察你是否知道题干关键词的含义。";
}

function isExclusionQuestion(question) {
  return ["不属于", "不包括", "不包含", "不正确", "错误"].some((word) => question.includes(word));
}

function explainOption(item, option, concept) {
  const refined = refinedExplanations[item.id];
  if (refined?.options?.[option.key]) return refined.options[option.key];

  const isCorrect = option.key === item.answer;
  const exclusion = isExclusionQuestion(item.question);
  const optionConcept = glossary.find(([term]) => option.value.toLowerCase().includes(term.toLowerCase()));
  const optionInfo = optionConcept
    ? `${optionConcept[0]}：${optionConcept[1]}`
    : `${option.value}：这是一个需要和题干范围进行归类对比的概念。`;

  if (item.options.length === 2 && ["正确", "错误"].includes(option.value)) {
    return isCorrect
      ? `正确选项。题干这句话与“${concept.term}”的常见定义或作用一致。`
      : `不选。它和题干事实相反，判断时要抓住“${concept.term}”的核心含义。`;
  }

  if (exclusion) {
    return isCorrect
      ? `正确。题干问的是“不包含/不属于”的排除项。${optionInfo} 它不在题干所问的“${concept.term}”范围内，所以应该选它。`
      : `不选。题干问的是“不包含/不属于”的排除项。${optionInfo} 它仍然属于或接近题干所问的“${concept.term}”范围，所以不能选。`;
  }

  if (isCorrect) {
    return `正确。${optionInfo} 它最符合题干要求。`;
  }
  return `不选。${optionInfo} 这项和题干要求不完全匹配，通常是同领域概念、其他任务或明显干扰项。`;
}

function filteredQuestions() {
  return questions.filter((item) => {
    const cat = classify(item);
    const mark = marks[item.id] || "";
    const text = itemText(item).toLowerCase();
    const categoryOk = activeCategory === "all" || cat.id === activeCategory;
    const stateOk = activeState === "all" || mark === activeState;
    const searchOk = !searchText || text.includes(searchText.toLowerCase());
    return categoryOk && stateOk && searchOk;
  });
}

function categoryCounts() {
  const counts = Object.fromEntries(categories.map((cat) => [cat.id, 0]));
  questions.forEach((item) => {
    counts.all += 1;
    counts[classify(item).id] += 1;
  });
  return counts;
}

function renderCategories() {
  const counts = categoryCounts();
  el.categoryList.innerHTML = categories.map((cat) => `
    <button class="category-btn ${cat.id === activeCategory ? "active" : ""}" data-category="${cat.id}">
      <span>${cat.name}</span>
      <span>${counts[cat.id] || 0}</span>
    </button>
  `).join("");
}

function renderStats(list) {
  const markCounts = Object.values(marks).reduce((acc, value) => {
    acc[value] = (acc[value] || 0) + 1;
    return acc;
  }, {});
  const answered = questions.filter((item) => answers[item.id]).length;
  const correct = questions.filter((item) => answers[item.id] === item.answer).length;
  const accuracy = answered ? Math.round((correct / answered) * 100) : 0;
  el.statsPanel.innerHTML = `
    <div>题库总数：${questions.length}</div>
    <div>已精修解析：${Object.keys(refinedExplanations).length}</div>
    <div>当前筛选：${list.length}</div>
    <div>已作答：${answered}</div>
    <div>答对：${correct}</div>
    <div>正确率：${accuracy}%</div>
    <div>模糊题：${markCounts.uncertain || 0}</div>
    <div>错题：${markCounts.wrong || 0}</div>
    <div>已掌握：${markCounts.mastered || 0}</div>
  `;
}

function renderEmpty() {
  el.questionIndex.textContent = "没有匹配题目";
  el.categoryPill.textContent = "请调整筛选";
  el.conceptPill.textContent = "";
  el.questionText.textContent = "当前筛选条件下没有题目。";
  el.optionList.innerHTML = "";
  el.meaningText.textContent = "可以换一个知识模块，或者清空搜索框。";
  el.clueText.textContent = "如果你标记了错题或模糊题，也可以切回“全部”查看。";
  el.exampleText.textContent = "例如搜索“CNN”可以找到图像和卷积神经网络相关题。";
  el.answerLine.classList.add("hidden");
  el.jumpInput.value = "";
  el.jumpInput.max = "";
  el.termsPanel.classList.add("hidden");
  el.termsList.innerHTML = "";
  el.notePanel.classList.add("hidden");
  el.aiPanel.classList.add("hidden");
  el.aiStatus.textContent = "";
  el.aiResult.innerHTML = "";
}

function renderQuestion() {
  const list = filteredQuestions();
  renderCategories();
  renderStats(list);

  if (!list.length) {
    renderEmpty();
    return;
  }

  if (currentIndex >= list.length) currentIndex = list.length - 1;
  if (currentIndex < 0) currentIndex = 0;

  const item = list[currentIndex];
  const refined = refinedExplanations[item.id];
  const cat = classify(item);
  const concepts = findConcepts(item);
  const concept = getPrimaryConcept(item);
  const mark = marks[item.id];
  const selectedAnswer = answers[item.id] || "";
  const answered = Boolean(selectedAnswer);
  const isCorrectAnswer = selectedAnswer === item.answer;
  const answerOption = item.options.find((opt) => opt.key === item.answer);

  el.questionIndex.textContent = `第 ${currentIndex + 1} / ${list.length} 题`;
  el.jumpInput.max = String(list.length);
  el.jumpInput.placeholder = `1-${list.length}`;
  el.categoryPill.textContent = refined?.category || cat.name;
  el.conceptPill.textContent = refined?.concept || (concepts.length ? concepts.map((c) => c.term).join(" / ") : "通用概念");
  el.questionText.textContent = normalize(item.question);

  el.optionList.innerHTML = item.options.map((opt) => {
    const stateClass = [
      answered && opt.key === selectedAnswer ? "selected" : "",
      answered && opt.key === item.answer ? "correct" : "",
      answered && opt.key === selectedAnswer && opt.key !== item.answer ? "wrong" : "",
    ].filter(Boolean).join(" ");
    return `
      <button class="option ${stateClass}" type="button" data-answer="${opt.key}" aria-pressed="${opt.key === selectedAnswer}">
        <div class="option-key">${opt.key}</div>
        <div class="option-value">${normalize(opt.value)}</div>
        ${answered && opt.key === selectedAnswer ? `<div class="option-badge">${opt.key === item.answer ? "答对" : "已选"}</div>` : ""}
        ${answered && opt.key === item.answer && opt.key !== selectedAnswer ? `<div class="option-badge">正确</div>` : ""}
      </button>
    `;
  }).join("");

  el.meaningText.textContent = refined?.meaning || `${getQuestionIntent(item.question)} 关键词是“${concept.term}”。${concept.meaning}`;
  el.clueText.textContent = refined?.clue || concept.clue;
  el.exampleText.textContent = refined?.example || concept.example;

  if (Array.isArray(refined?.terms) && refined.terms.length) {
    el.termsList.innerHTML = refined.terms.map((term) => `
      <div class="term-item">
        <strong>${term.name}</strong>
        <span>${term.text}</span>
      </div>
    `).join("");
    el.termsPanel.classList.remove("hidden");
  } else {
    el.termsPanel.classList.add("hidden");
    el.termsList.innerHTML = "";
  }

  const answerPrefix = answered
    ? (isCorrectAnswer ? "回答正确" : `回答错误，你选了 ${selectedAnswer}`)
    : "尚未作答";
  el.answerLine.textContent = `${answerPrefix}。正确答案：${item.answer}${answerOption ? `，${answerOption.value}` : ""}${refined ? "。本题已精修解析" : ""}${mark ? `。当前标记：${markName(mark)}` : ""}`;
  el.answerLine.classList.toggle("hidden", !(answered || showAnswer));
  el.answerLine.classList.toggle("wrong", answered && !isCorrectAnswer);
  el.toggleAnswerBtn.textContent = showAnswer || answered ? "隐藏解析" : "查看解析";

  const originalNote = normalize(refined?.note || item.analysis || item.note);
  if (originalNote) {
    el.noteText.textContent = originalNote;
    el.notePanel.classList.remove("hidden");
  } else {
    el.notePanel.classList.add("hidden");
  }

  renderAIExplanation(item);
}

function markName(mark) {
  return {
    uncertain: "模糊",
    wrong: "错题",
    mastered: "已掌握",
  }[mark] || "";
}

function saveMarks() {
  localStorage.setItem("aiTrainerQuestionMarks", JSON.stringify(marks));
}

function saveAnswers() {
  localStorage.setItem("aiTrainerQuestionAnswers", JSON.stringify(answers));
}

function getAIStorageKey(item) {
  return `q_${item.id}`;
}

function getAIExplanationsEndpoint() {
  return window.AI_EXPLANATIONS_ENDPOINT || "/api/ai-explanations";
}

function getAIProvider() {
  return window.AI_PROVIDER || localStorage.getItem("aiTrainerAIProvider") || "baidu-codeplan";
}

function getAIModel() {
  return window.AI_MODEL || window.OPENAI_MODEL || localStorage.getItem("aiTrainerAIModel") || "qianfan-code-latest";
}

function getAIBaseURL() {
  const configured = window.AI_BASE_URL || localStorage.getItem("aiTrainerAIBaseURL") || "";
  return configured.replace(/\/+$/, "") || "https://qianfan.baidubce.com/v2/coding";
}

function getAIProxyURL() {
  const configured = window.AI_PROXY_URL || localStorage.getItem("aiTrainerAIProxyURL") || "";
  return configured.replace(/\/+$/, "");
}

function getAIKey() {
  const provider = getAIProvider();
  const configured =
    window.AI_API_KEY ||
    (provider === "baidu-codeplan" ? window.BAIDU_CODEPLAN_API_KEY : window.OPENAI_API_KEY) ||
    localStorage.getItem("aiTrainerAIKey") ||
    (provider === "openai" ? localStorage.getItem("aiTrainerOpenAIKey") : "") ||
    "";
  if (
    configured &&
    configured !== "PASTE_YOUR_OPENAI_API_KEY_HERE" &&
    configured !== "PASTE_YOUR_BAIDU_CODEPLAN_API_KEY_HERE"
  ) {
    return configured;
  }

  const key = window.prompt("请输入百度 CodePlan API Key。它只会保存在当前浏览器本地，不会写入仓库。");
  if (!key) return "";
  localStorage.setItem("aiTrainerAIKey", key.trim());
  return key.trim();
}

async function loadAIExplanations() {
  try {
    const response = await fetch(getAIExplanationsEndpoint(), {
      method: "GET",
      cache: "no-store",
    });
    if (!response.ok) throw new Error(`读取失败：${response.status}`);
    const data = await response.json();
    aiExplanations = data.explanations && typeof data.explanations === "object" ? data.explanations : {};
    aiExplanationFilePath = data.file || "";
    aiExplanationFileReady = true;
  } catch (error) {
    aiExplanations = {};
    aiExplanationFilePath = "";
    aiExplanationFileReady = false;
    console.warn("AI explanation file storage is unavailable.", error);
  }
}

async function saveAIExplanations() {
  const response = await fetch(getAIExplanationsEndpoint(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ explanations: aiExplanations }),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `保存本地 AI 解析文件失败：${response.status}`);
  }
  aiExplanationFilePath = data.file || aiExplanationFilePath;
  aiExplanationFileReady = true;
}

function renderAIExplanation(item) {
  const explanation = aiExplanations[getAIStorageKey(item)];
  if (!explanation) {
    el.aiPanel.classList.add("hidden");
    el.aiStatus.textContent = "";
    el.aiResult.innerHTML = "";
    return;
  }

  el.aiPanel.classList.remove("hidden");
  el.aiStatus.textContent = aiExplanationFileReady
    ? `已保存到本地文件。本题不会重复调用 API，除非点击“重新生成”。${aiExplanationFilePath ? ` 文件：${aiExplanationFilePath}` : ""}`
    : "当前没有连接到本地文件存储。请用 node local-codeplan-proxy.js 启动后再访问。";
  el.aiResult.innerHTML = `
    <div class="ai-section">
      <h5>这题是什么意思</h5>
      <p>${escapeHTML(explanation.questionMeaning)}</p>
    </div>
    <div class="ai-section">
      <h5>为什么考这个</h5>
      <p>${escapeHTML(explanation.whyTested)}</p>
    </div>
    ${renderAITerms(explanation.terms)}
    <div class="ai-section">
      <h5>选项逐项解释</h5>
      <div class="ai-options">
        ${(explanation.optionExplanations || []).map((opt) => `
          <div class="ai-option ${opt.isCorrect ? "is-correct" : ""}">
            <strong>${escapeHTML(opt.key)}. ${escapeHTML(opt.label || "")}</strong>
            <p>${escapeHTML(opt.explanation)}</p>
          </div>
        `).join("")}
      </div>
    </div>
    <div class="ai-section">
      <h5>记忆口诀</h5>
      <p>${escapeHTML(explanation.memoryTip)}</p>
    </div>
    <div class="ai-section">
      <h5>同类题陷阱</h5>
      <p>${escapeHTML(explanation.similarTrap)}</p>
    </div>
    ${explanation.riskNote ? `<div class="ai-section warning"><h5>注意</h5><p>${escapeHTML(explanation.riskNote)}</p></div>` : ""}
  `;
}

function renderAITerms(terms) {
  if (!Array.isArray(terms) || !terms.length) return "";
  return `
    <div class="ai-section">
      <h5>专业名词解释</h5>
      <div class="terms-list">
        ${terms.map((term) => `
          <div class="term-item">
            <strong>${escapeHTML(term.name)}</strong>
            <span>${escapeHTML(term.explanation)}</span>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

function escapeHTML(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildAIPromptPayload(item) {
  return {
    question: normalize(item.question),
    options: item.options.map((opt) => ({ key: opt.key, value: normalize(opt.value) })),
    answer: item.answer,
    originalAnalysis: normalize(item.analysis || item.note || ""),
    category: classify(item).name,
  };
}

function aiExplanationSchema() {
  return {
    type: "object",
    additionalProperties: false,
    required: ["questionMeaning", "whyTested", "terms", "optionExplanations", "memoryTip", "similarTrap", "riskNote"],
    properties: {
      questionMeaning: { type: "string" },
      whyTested: { type: "string" },
      terms: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["name", "explanation"],
          properties: {
            name: { type: "string" },
            explanation: { type: "string" },
          },
        },
      },
      optionExplanations: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          required: ["key", "label", "isCorrect", "explanation"],
          properties: {
            key: { type: "string" },
            label: { type: "string" },
            isCorrect: { type: "boolean" },
            explanation: { type: "string" },
          },
        },
      },
      memoryTip: { type: "string" },
      similarTrap: { type: "string" },
      riskNote: { type: "string" },
    },
  };
}

function extractOutputText(data) {
  if (data.choices?.[0]?.message?.content) return data.choices[0].message.content;
  if (data.output_text) return data.output_text;
  const parts = [];
  for (const item of data.output || []) {
    for (const content of item.content || []) {
      if (content.type === "output_text" && content.text) parts.push(content.text);
      if (content.type === "text" && content.text) parts.push(content.text);
    }
  }
  return parts.join("\n");
}

function parseAIJSON(text) {
  const trimmed = String(text || "").trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  const jsonText = fenced ? fenced[1].trim() : trimmed;
  return JSON.parse(jsonText);
}

async function readJSONResponse(response) {
  const text = await response.text();
  if (!text.trim()) return {};
  try {
    return JSON.parse(text);
  } catch (error) {
    return {
      rawText: text,
      parseError: error.message,
    };
  }
}

function getAPIErrorMessage(data, fallback) {
  if (typeof data.error === "string") return data.error;
  if (data.error?.message) return data.error.message;
  if (data.message) return data.message;
  if (data.rawText) return data.rawText.slice(0, 300);
  return fallback;
}

async function generateAIExplanation({ force = false } = {}) {
  const list = filteredQuestions();
  const item = list[currentIndex];
  if (!item) return;

  if (!aiExplanationFileReady) {
    await loadAIExplanations();
  }

  const storageKey = getAIStorageKey(item);
  if (!force && aiExplanations[storageKey]) {
    renderAIExplanation(item);
    return;
  }

  if (!aiExplanationFileReady) {
    el.aiPanel.classList.remove("hidden");
    el.aiStatus.textContent = "无法连接本地 AI 解析文件。请先运行 node local-codeplan-proxy.js，再访问 http://127.0.0.1:8787/。";
    el.aiResult.innerHTML = "";
    return;
  }

  const proxyURL = getAIProxyURL();
  const apiKey = proxyURL ? "" : getAIKey();
  if (!proxyURL && !apiKey) return;

  el.aiPanel.classList.remove("hidden");
  el.aiStatus.textContent = `正在调用 ${getAIProvider()} / ${getAIModel()} 生成深度解析...`;
  el.aiResult.innerHTML = "";
  el.aiExplainBtn.disabled = true;
  el.refreshAiBtn.disabled = true;

  try {
    const payload = buildAIPromptPayload(item);
    const systemPrompt = "你是人工智能训练师考试辅导老师。必须用中文解释。以题库给定答案为准。输出必须是严格 JSON，不要 Markdown。解释对象是零基础学习者：每个专业名词都要解释，每个选项都要说明为什么选或不选，特别是“不属于/不包含/错误”类题要按排除题逻辑说明。若题库答案可能有争议，在 riskNote 里提醒，但仍先解释题库答案为什么成立。JSON 字段必须包含：questionMeaning, whyTested, terms, optionExplanations, memoryTip, similarTrap, riskNote。terms 为 {name, explanation} 数组；optionExplanations 为 {key, label, isCorrect, explanation} 数组。";
    const requestBody = {
      model: getAIModel(),
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: JSON.stringify(payload),
        },
      ],
      temperature: 0.2,
      max_tokens: 2200,
    };
    const response = await fetch(proxyURL || `${getAIBaseURL()}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(proxyURL ? {} : { Authorization: `Bearer ${apiKey}` }),
      },
      body: JSON.stringify(requestBody),
    });

    const data = await readJSONResponse(response);
    if (!response.ok) {
      throw new Error(getAPIErrorMessage(data, `AI API 请求失败：${response.status}`));
    }

    const outputText = extractOutputText(data);
    if (!outputText) {
      throw new Error("AI 返回内容为空，请稍后重试。");
    }
    const explanation = parseAIJSON(outputText);
    aiExplanations[storageKey] = explanation;
    await saveAIExplanations();
    renderAIExplanation(item);
  } catch (error) {
    el.aiStatus.textContent = `生成失败：${error.message}`;
    const isFetchFailure = /Failed to fetch|NetworkError|Load failed/i.test(error.message);
    el.aiResult.innerHTML = `<div class="empty">${
      isFetchFailure
        ? "浏览器没有成功发出请求，通常是百度接口不允许前端跨域调用。请配置 window.AI_PROXY_URL 使用 Cloudflare Worker 代理。"
        : "如果是模型不可用，请在 ai-local-config.js 里修改 window.AI_MODEL；如果是 Key 问题，请检查百度 CodePlan API Key。"
    }</div>`;
  } finally {
    el.aiExplainBtn.disabled = false;
    el.refreshAiBtn.disabled = false;
  }
}

function answerCurrentQuestion(answerKey) {
  const list = filteredQuestions();
  const item = list[currentIndex];
  if (!item) return;
  answers[item.id] = answerKey;
  showAnswer = true;
  saveAnswers();

  if (answerKey !== item.answer && !marks[item.id]) {
    marks[item.id] = "wrong";
    saveMarks();
  }

  renderQuestion();
}

function moveQuestion(step) {
  const list = filteredQuestions();
  if (!list.length) return;
  currentIndex = (currentIndex + step + list.length) % list.length;
  showAnswer = false;
  renderQuestion();
}

function jumpToQuestion() {
  const list = filteredQuestions();
  if (!list.length) return;
  const target = Number.parseInt(el.jumpInput.value, 10);
  if (!Number.isFinite(target)) return;
  currentIndex = Math.min(Math.max(target, 1), list.length) - 1;
  showAnswer = false;
  el.jumpInput.value = "";
  renderQuestion();
}

function isMobileLayout() {
  return window.matchMedia("(max-width: 920px)").matches;
}

function updateMenuButton(isOpen) {
  el.menuToggleBtn.textContent = isOpen ? "隐藏菜单" : "菜单";
  el.menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
}

function openSidebar() {
  el.appShell.classList.remove("sidebar-collapsed");
  el.sidebar.classList.add("open");
  el.sidebarBackdrop.classList.toggle("hidden", !isMobileLayout());
  updateMenuButton(true);
}

function closeSidebar() {
  el.appShell.classList.add("sidebar-collapsed");
  el.sidebar.classList.remove("open");
  el.sidebarBackdrop.classList.add("hidden");
  updateMenuButton(false);
}

function toggleSidebar() {
  const isOpen = isMobileLayout()
    ? el.sidebar.classList.contains("open")
    : !el.appShell.classList.contains("sidebar-collapsed");
  if (isOpen) {
    closeSidebar();
  } else {
    openSidebar();
  }
}

el.searchInput.addEventListener("input", (event) => {
  searchText = event.target.value.trim();
  currentIndex = 0;
  showAnswer = false;
  renderQuestion();
});

el.categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  currentIndex = 0;
  showAnswer = false;
  renderQuestion();
  closeSidebar();
});

document.querySelectorAll("[data-state-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-state-filter]").forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    activeState = button.dataset.stateFilter;
    currentIndex = 0;
    showAnswer = false;
    renderQuestion();
    closeSidebar();
  });
});

document.querySelector(".mark-actions").addEventListener("click", (event) => {
  const answerAction = event.target.closest("[data-answer-action]");
  if (answerAction?.dataset.answerAction === "reset") {
    const list = filteredQuestions();
    const item = list[currentIndex];
    if (!item) return;
    delete answers[item.id];
    showAnswer = false;
    saveAnswers();
    renderQuestion();
    return;
  }

  const button = event.target.closest("[data-mark]");
  if (!button) return;
  const list = filteredQuestions();
  const item = list[currentIndex];
  if (!item) return;
  const value = button.dataset.mark;
  if (value === "clear") {
    delete marks[item.id];
  } else {
    marks[item.id] = value;
  }
  saveMarks();
  renderQuestion();
});

el.optionList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-answer]");
  if (!button) return;
  answerCurrentQuestion(button.dataset.answer);
});

el.prevBtn.addEventListener("click", () => moveQuestion(-1));
el.nextBtn.addEventListener("click", () => moveQuestion(1));
el.jumpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  jumpToQuestion();
});
el.menuToggleBtn.addEventListener("click", toggleSidebar);
el.sidebarCloseBtn.addEventListener("click", closeSidebar);
el.sidebarBackdrop.addEventListener("click", closeSidebar);
window.addEventListener("resize", () => {
  const isOpen = isMobileLayout()
    ? el.sidebar.classList.contains("open")
    : !el.appShell.classList.contains("sidebar-collapsed");
  el.sidebarBackdrop.classList.toggle("hidden", !(isOpen && isMobileLayout()));
  updateMenuButton(isOpen);
});
el.aiExplainBtn.addEventListener("click", () => generateAIExplanation());
el.refreshAiBtn.addEventListener("click", () => generateAIExplanation({ force: true }));
el.clearAiKeyBtn.addEventListener("click", () => {
  localStorage.removeItem("aiTrainerAIKey");
  localStorage.removeItem("aiTrainerOpenAIKey");
  el.aiStatus.textContent = "已清除浏览器本地保存的 API Key。下次生成时会重新询问。";
});
el.toggleAnswerBtn.addEventListener("click", () => {
  showAnswer = !showAnswer;
  renderQuestion();
});

document.addEventListener("keydown", (event) => {
  if (event.target.matches("input")) return;
  if (event.key === "ArrowLeft") moveQuestion(-1);
  if (event.key === "ArrowRight") moveQuestion(1);
  if (/^[a-d]$/i.test(event.key)) answerCurrentQuestion(event.key.toUpperCase());
  if (event.key === " ") {
    event.preventDefault();
    showAnswer = !showAnswer;
    renderQuestion();
  }
});

async function initApp() {
  localStorage.removeItem("aiTrainerAIExplanationsV1");
  await loadAIExplanations();
  renderQuestion();
}

initApp();
