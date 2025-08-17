Page({
  data: {
    shareLink:"https://www.coze.cn/store/agent/7525794323435126823?bid=6gu39cuns8013&from=store_search_suggestion"// 页面数据
  },
  
  onLoad() {
    // 页面加载时执行
  },
  
  // 按钮点击事件处理
  navigateToPattern() {
    // 跳转到填色创作页面
    wx.navigateTo({
      url: '/pages/creation/creation'
    });
  },
  
  navigateToStructure() {
    // 跳转到ai生成页面（？
    wx.navigateTo({
      url: '/pages/community/community'
    });
  },
  
  navigateToQuiz() {
    // 跳转到知识测验页面
    wx.navigateTo({
      url: '/pages/answer/answer'
    });
  },

  copyLink() {
    const that = this;
    wx.setClipboardData({
      data: that.data.shareLink,
      success(res) {
        // 显示复制成功提示
        wx.showToast({
          title: '复制成功',
          icon: 'success',
          duration: 2000
        });
      },
      fail(res) {
        // 显示复制失败提示
        wx.showToast({
          title: '复制失败',
          icon: 'none',
          duration: 2000
        });
        console.error('复制失败:', res);
      }
    });
  }
})