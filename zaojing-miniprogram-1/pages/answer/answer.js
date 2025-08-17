// pages/caissonQuiz/caissonQuiz.js
Page({
  data: {
    pageState: 'start', // 页面状态：start/quiz/result/share
    questions: [
      {
        question: "藻井是中国传统建筑中一种独特的装饰结构，其主要位置在？",
        options: [
          "建筑外墙的上部",
          "屋顶内部的中央位置",
          "门窗的雕花装饰",
          "台阶的侧面"
        ],
        correctAnswer: 1, // 正确选项索引（A=0,B=1,C=2,D=3）
        explanation: "藻井是位于传统建筑屋顶内部中央的装饰结构，多为向上隆起的井状，常见于宫殿、寺庙等重要建筑，具有象征意义和装饰功能。"
      },
      {
        question: "藻井的装饰图案中，最能体现皇家等级的是？",
        options: [
          "莲花纹样",
          "龙纹图案",
          "几何图形",
          "植物藤蔓"
        ],
        correctAnswer: 1,
        explanation: "龙纹是皇家专用的纹样，在藻井装饰中，龙纹的使用直接体现了建筑的皇家等级，如故宫太和殿的藻井就以龙纹为核心装饰。"
      },
      {
        question: "以下哪类建筑中藻井的使用最为普遍？",
        options: [
          "普通民居",
          "皇家宫殿",
          "乡村祠堂",
          "商铺楼阁"
        ],
        correctAnswer: 1,
        explanation: "藻井作为高等级的装饰，主要用于皇家宫殿、寺庙主殿等庄重建筑，普通民居和商铺因等级限制和功能需求，很少使用藻井。"
      },
      {
        question: "藻井的结构设计除了装饰作用外，还具有什么实际功能？",
        options: [
          "增强建筑的抗震能力",
          "改善室内的声学效果",
          "提升建筑的防火性能",
          "增加室内的采光面积"
        ],
        correctAnswer: 1,
        explanation: "藻井的穹顶结构能对声音产生反射和聚焦作用，改善室内声学效果，这在寺庙诵经、宫殿庆典等需要清晰声音传播的场合尤为重要。"
      },
      {
        question: "唐代曾颁布法令“王公以下屋舍不得重拱藻井”，这体现了藻井的什么特点",
        options: [
          "制作工艺复杂",
          "装饰效果华丽",
          "象征等级尊卑",
          "具有防火功能"
        ],
        correctAnswer: 2,
        explanation: "唐代法令 “王公以下屋舍不得重拱藻井” 的关键在于 “等级限制”—— 明确规定 “王公” 这一等级之下的贵族或平民，其房屋不得使用 “重拱藻井”。这一规定直接体现了藻井的使用与社会等级挂钩，是古代 “礼治” 在建筑中的具体体现。"
      }
    ],
    currentIndex: 0, // 当前题目索引
    currentQuestion: null, // 当前题目数据
    selectedOption: null, // 用户选择的选项索引
    isAnswered: false, // 是否已答题
    userAnswers: [], // 存储用户所有答案
    totalScore: 0, // 总分
    correctCount: 0, // 答对题数
    wrongCount: 0, // 答错题数
    wrongQuestions: [] // 错题集合
  },

  onLoad() {
    // 初始化第一题数据
    this.setData({
      currentQuestion: this.data.questions[0]
    });
  },

  // 开始答题
  startQuiz() {
    this.setData({
      pageState: 'quiz',
      currentIndex: 0,
      currentQuestion: this.data.questions[0],
      selectedOption: null,
      isAnswered: false,
      userAnswers: new Array(5).fill(null), // 初始化答案数组
      totalScore: 0,
      correctCount: 0,
      wrongCount: 0,
      wrongQuestions: []
    });
  },

  // 选择选项
  selectOption(e) {
    if (!this.data.isAnswered) {
      this.setData({
        selectedOption: e.currentTarget.dataset.index
      });
    }
  },

  // 提交答案
  submitAnswer() {
    if (this.data.selectedOption === null) return; // 未选择选项不提交

    // 保存用户答案
    const userAnswers = this.data.userAnswers;
    userAnswers[this.data.currentIndex] = this.data.selectedOption;
    this.setData({
      userAnswers,
      isAnswered: true
    });
  },

  // 上一题
  prevQuestion() {
    if (this.data.currentIndex > 0) {
      const prevIndex = this.data.currentIndex - 1;
      this.setData({
        currentIndex: prevIndex,
        currentQuestion: this.data.questions[prevIndex],
        selectedOption: this.data.userAnswers[prevIndex],
        isAnswered: this.data.userAnswers[prevIndex] !== null
      });
    }
  },

  // 下一题
  nextQuestion() {
    if (this.data.currentIndex < 4) {
      const nextIndex = this.data.currentIndex + 1;
      this.setData({
        currentIndex: nextIndex,
        currentQuestion: this.data.questions[nextIndex],
        selectedOption: this.data.userAnswers[nextIndex],
        isAnswered: this.data.userAnswers[nextIndex] !== null
      });
    }
  },

  // 显示结果
  showResult() {
    let totalScore = 0;
    let correctCount = 0;
    const wrongQuestions = [];

    // 计算得分和错题
    this.data.questions.forEach((q, index) => {
      const userAnswer = this.data.userAnswers[index];
      if (userAnswer === q.correctAnswer) {
        correctCount++;
        totalScore += 20; // 每题20分
      } else {
        wrongQuestions.push({
          ...q,
          index,
          userAnswer
        });
      }
    });

    this.setData({
      pageState: 'result',
      totalScore,
      correctCount,
      wrongCount: wrongQuestions.length,
      wrongQuestions
    });
  },

  // 跳转到分享页
  toSharePage() {
    this.setData({
      pageState: 'share'
    });
  },

  // 重新答题
  restartQuiz() {
    this.startQuiz();
  },


  // 根据分数返回描述
  getScoreDesc() {
    const score = this.data.totalScore;
    if (score === 100) return "满分！您是藻井知识专家！";
    if (score >= 80) return "优秀！对藻井知识掌握得很好！";
    if (score >= 60) return "良好！继续了解更多藻井知识吧！";
    return "加油！多了解传统建筑文化哦！";
  }
});