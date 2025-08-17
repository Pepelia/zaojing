Page({
  data: {
    isPlaying: false, // 是否处于视频播放状态
    currentVideo: {}, // 当前播放的视频信息
    categories: [
      {
        id: 1,
        title: "“打包”中轴线",
        cover: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/fengmian_1.jpg",
        url: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/shipin.mp4", 
        desc: "本视频介绍藻井成为冰箱贴的原型，被各大媒体争相报道。让我们一起来看看让我们需要仰望的国宝！"
      },
      {
        id: 2,
        title: "打包中轴线 藏在屋顶的藻井史诗",
        cover: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/fengmian_2.jpg",
        url: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/shipin_2.mp4", 
        desc: "让我们一起解锁屋顶的藻井密码：从先民穴居天窗雏形，到北魏石窟莲纹，再到宋明清的演变，千年故事浓缩于此。"
      }
    ]
  },
  
  // 播放视频
  playVideo(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      isPlaying: true,
      currentVideo: this.data.categories[index]
    });
  },
  
  // 返回分类列表
  backToCategories() {
    this.setData({
      isPlaying: false
    });
  },
  
  // 页面卸载时停止视频播放
  onUnload() {
    const videoContext = wx.createVideoContext('video-player');
    if (videoContext) {
      videoContext.stop();
    }
  },
  
  // 分享功能
  onShareAppMessage() {
    return {
      title: this.data.isPlaying ? this.data.currentVideo.title : "藻井学习视频",
      imageUrl: this.data.isPlaying ? this.data.currentVideo.cover : "/images/video_share.jpg",
      path: "/pages/videos/videos"
    };
  }
})