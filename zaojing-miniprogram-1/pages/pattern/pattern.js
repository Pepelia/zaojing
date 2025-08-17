Page({
  data: {
    panoramaImage: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/chaijie_1.webp", // 全景图
    currentLayer: 0, // 当前选中的分层索引
    showEnlarged: false, // 是否显示放大图片
    enlargedImage: "", // 放大显示的图片
    showToast: false, // 是否显示提示
    toastText: "", // 提示文本
    
    // 分层数据
    layers: [ 
      {
        type: "方井",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/chaijie_4.png",
        description: "藻井最外圈的结构是方井，四边全部由斗拱组成。"
      },
      {
        type: "角蝉",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/chaijie_5.png",
        description: "在方井与八角井交接处形成的三角形叫角蝉，角蝉表面以龙纹雕饰。"
      },
      {
        type: "八角井",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/chaijie_3.png",
        description: "方井之上，由正、斜枋组合而成八角井。"
      },
      {
        type: "圆井",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/chaijie_2.png",
        description: "八角井的上口收成圆井，圆井的内边是贴有云纹的随瓣枋，在圆井之上雕刻蟠龙，龙身动态夸张，龙头朝下，整体藻井表现出了威严庄重，带给人强烈的视觉冲击与精神震撼。"
      }
    ]
  },
  
  onLoad() {
    // 初始化当前分层数据
    this.setData({
      currentLayerData: this.data.layers[0]
    });
  },
  
  // 切换分层
  switchLayer(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      currentLayer: index,
      currentLayerData: this.data.layers[index]
    });
  },
  
  // 显示放大图片
  showEnlargedImage(e) {
    const image = e.currentTarget.dataset.image;
    this.setData({
      showEnlarged: true,
      enlargedImage: image
    });
  },
  
  // 关闭放大图片
  closeEnlargedImage() {
    this.setData({
      showEnlarged: false
    });
  },
  
  // 复制文字
  copyText() {
    const text = this.data.currentLayerData.description;
    wx.setClipboardData({
      data: text,
      success: () => {
        this.showToast("文字已复制");
      },
      fail: () => {
        this.showToast("复制失败，请重试");
      }
    });
  },
  
  // 显示提示
  showToast(text) {
    this.setData({
      showToast: true,
      toastText: text
    });
    
    // 3秒后隐藏提示
    setTimeout(() => {
      this.setData({
        showToast: false
      });
    }, 3000);
  },
  
  // 分享功能
  onShareAppMessage() {
    return {
      title: "藻井结构分层拆解",
      imageUrl: this.data.panoramaImage,
      path: "/pages/pattern/pattern"
    };
  }
})