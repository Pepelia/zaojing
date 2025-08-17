App({
  globalData: {
    userInfo: null,
    aiGenerateCount: 3,
    coloringResult: null,
    aiResult: null,
    quizAnswers: []
  },
  onLaunch() {
    // 初始化数据
    const history = wx.getStorageSync('history') || [];
    if (history.length === 0) {
      wx.setStorageSync('history', this.initHistoryData());
    }
    
    const quizAnswers = wx.getStorageSync('quizAnswers') || [];
    if (quizAnswers.length === 0) {
      wx.setStorageSync('quizAnswers', []);
    }
  },
  
  initHistoryData() {
    // 初始化历史记录数据
    return [
     
    ];
  }
})    