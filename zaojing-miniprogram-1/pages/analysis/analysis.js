Page({
  data: {
    layers: [
      { id: 1, name: '主体', images: [
        { url: 'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/1.png', desc: '藻井主体结构，采用层层叠叠的斗拱形式，展现了中国古代建筑技术的精湛。' },
        { url: 'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/2.png', desc: '中心部位的蟠龙雕刻，龙身盘曲，龙爪有力，龙鳞清晰，栩栩如生。' },
        { url: 'cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/3.png', desc: '藻井主体的彩绘部分，采用了传统的矿物质颜料，色彩鲜艳，历经数百年依然保存完好。' }
      ]},
      // 其他层...
    ],
    currentLayer: 0,
    showImageViewer: false,
    currentImage: ''
  },
  
  changeLayer(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({ currentLayer: index });
  },
  
  viewImage(e) {
    const url = e.currentTarget.dataset.url;
    this.setData({
      showImageViewer: true,
      currentImage: url
    });
  },
  
  closeImageViewer() {
    this.setData({ showImageViewer: false });
  },
  
  copyText(e) {
    const text = e.currentTarget.dataset.text;
    wx.setClipboardData({
      data: text,
      success: () => {
        wx.showToast({
          title: '复制成功',
          icon: 'success'
        });
      }
    });
  }
})    