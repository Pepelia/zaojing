Page({
  data: {
    swiperImages: [
      'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/1_zaojing.png',
      'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/2_zaojing.png',
      'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/3_zaojing.png',
      'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/4_zaojing.jpg',
      'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/5_zaojing.jpg'
    ],
    menuItems: [
      { icon: '', text: '历史沿革', url: '/pages/timeline/timeline' },
      { icon: '', text: '学习视频', url: '/pages/video/video' },
      { icon: '', text: '纹样图鉴', url: '/pages/type/type' },
      { icon: '', text: '纹样拆解', url: '/pages/pattern/pattern' }
    ]
  },
  
  onLoad() {
    // 页面加载时的初始化操作
  },
  
  navigateTo(e) {
    const url = e.currentTarget.dataset.url;
    wx.navigateTo({ url });
  }
})    