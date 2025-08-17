Page({
  data: {
    templates: [
      { name: 'gugong', displayName: '故宫藻井', image: '/images/creaiton_gugong.jpg' },
      { name: 'tiantan', displayName: '天坛藻井', image: '/images/creation_tiantan.jpg' },
      { name: 'yonghegong', displayName: '雍和宫藻井', image: '/images/creation_yonghegong.jpg' }
    ],
    currentTemplate: 'gugong',
    currentTemplate: 'tiantan',
    currentTemplate: 'yonghegong',
    colors: [
      { value: '#41555d', name: '黯色' },
      { value: '#5d4037', name: '棕褐色' },
      { value: '#8d4a35', name: '赭石色' },
      { value: '#e6b450', name: '金菊色' },
      { value: '#a57e3c', name: '琥珀色' },
      { value: '#d83a31', name: '朱砂色' },
      { value: '#4a4035', name: '黛色' },
      { value: '#eacd76', name: '鹅黄色' }
    ],
    selectedColor: '#c69c6d',
    ctx: null,
    bgCtx: null,
    canvasWidth: 300,
    canvasHeight: 300,
    drawingHistory: [],
    currentHistoryIndex: -1,
    brushSizes: [5, 15, 25],
    currentBrushSize: 15,
    lastX: 0,
    lastY: 0,
    isDrawing: false,
    templateImages: {} // 缓存模板图片
  },

  onLoad() {
    this.createCanvasContext();
    this.loadTemplate(this.data.currentTemplate);
    
    // 预加载所有模板图片
    this.preloadTemplateImages();
    
    wx.pageScrollTo({
      scrollTop: 0,
      duration: 0
    });
  },

  createCanvasContext() {
    this.setData({
      bgCtx: wx.createCanvasContext('bgCanvas'),
      ctx: wx.createCanvasContext('aljingCanvas')
    });
  },

  // 预加载所有模板图片
  preloadTemplateImages() {
    this.data.templates.forEach(template => {
      wx.getImageInfo({
        src: template.image,
        success: (res) => {
          const templateImages = this.data.templateImages;
          templateImages[template.gugong] = res.path;
          this.setData({ templateImages });
        }
      });
    });
  },

  loadTemplate(templateName) {
    this.data.bgCtx.clearRect(0, 0, this.data.canvasWidth, this.data.canvasHeight);
    this.data.ctx.clearRect(0, 0, this.data.canvasWidth, this.data.canvasHeight);
    
    // 获取当前模板的图片路径
    const template = this.data.templates.find(t => t.name === templateName);
    const imagePath = this.data.templateImages[templateName] || template.image;
    
    if (imagePath) {
      this.drawTemplateImage(imagePath);
    } else {
      // 如果图片未加载完成，稍后重试
      setTimeout(() => this.loadTemplate(templateName), 500);
    }
    
    this.setData({
      drawingHistory: [],
      currentHistoryIndex: -1,
      fillData: []
    });
  },

  // 使用图片绘制模板
  drawTemplateImage(imagePath) {
    const ctx = this.data.bgCtx;
    ctx.clearRect(0, 0, this.data.canvasWidth, this.data.canvasHeight);
    
    // 绘制线稿图片
    ctx.drawImage(imagePath, 0, 0, this.data.canvasWidth, this.data.canvasHeight);
    ctx.draw(true);
  },

  handleTouchStart(e) {
    this.setData({ isDrawing: true });
    
    const touch = e.touches[0];
    const query = wx.createSelectorQuery();
    query.select('.canvas-container').boundingClientRect(rect => {
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      
      this.setData({
        lastX: x,
        lastY: y
      });
      
      this.drawAtPosition(x, y);
    }).exec();
  },

  handleTouchMove(e) {
    if (!this.data.isDrawing) return;
    
    const touch = e.touches[0];
    const query = wx.createSelectorQuery();
    query.select('.canvas-container').boundingClientRect(rect => {
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      
      this.drawLine(this.data.lastX, this.data.lastY, x, y);
      
      this.setData({
        lastX: x,
        lastY: y
      });
    }).exec();
  },

  handleTouchEnd() {
    this.setData({ isDrawing: false });
    this.saveHistory();
  },

  drawAtPosition(x, y) {
    const ctx = this.data.ctx;
    const color = this.data.selectedColor;
    const brushSize = this.data.currentBrushSize;
    
    ctx.beginPath();
    ctx.arc(x, y, brushSize / 2, 0, 2 * Math.PI);
    ctx.setFillStyle(color);
    ctx.fill();
    
    ctx.draw(true);
  },
  
  drawLine(x1, y1, x2, y2) {
    const ctx = this.data.ctx;
    const color = this.data.selectedColor;
    const brushSize = this.data.currentBrushSize;
    
    ctx.beginPath();
    ctx.setStrokeStyle(color);
    ctx.setLineWidth(brushSize);
    ctx.setLineCap('round');
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    
    ctx.draw(true);
  },

  saveHistory() {
    wx.canvasToTempFilePath({
      canvasId: 'aljingCanvas',
      success: (res) => {
        const newHistory = this.data.drawingHistory.slice(0, this.data.currentHistoryIndex + 1);
        newHistory.push(res.tempFilePath);
        this.setData({
          drawingHistory: newHistory,
          currentHistoryIndex: newHistory.length - 1
        });
      }
    });
  },

  undo() {
    if (this.data.currentHistoryIndex > 0) {
      const prevIndex = this.data.currentHistoryIndex - 1;
      this.setData({ currentHistoryIndex: prevIndex });
      
      wx.getImageInfo({
        src: this.data.drawingHistory[prevIndex],
        success: (res) => {
          const ctx = this.data.ctx;
          ctx.clearRect(0, 0, this.data.canvasWidth, this.data.canvasHeight);
          ctx.drawImage(res.path, 0, 0, this.data.canvasWidth, this.data.canvasHeight);
          ctx.draw(true);
        }
      });
    } else {
      wx.showToast({
        title: '已是最初状态',
        icon: 'none'
      });
    }
  },

  clearCanvas() {
    const ctx = this.data.ctx;
    ctx.clearRect(0, 0, this.data.canvasWidth, this.data.canvasHeight);
    ctx.draw(true);
    this.setData({ fillData: [] });
    this.saveHistory();
    wx.showToast({
      title: '画布已清空',
      icon: 'success'
    });
  },

  saveImage() {
    const tempCtx = wx.createCanvasContext('tempCanvas');
    const width = this.data.canvasWidth;
    const height = this.data.canvasHeight;
    
    // 获取线稿图片
    const template = this.data.templates.find(t => t.name === this.data.currentTemplate);
    const imagePath = this.data.templateImages[this.data.currentTemplate] || template.image;
    
    if (!imagePath) {
      wx.showToast({
        title: '保存失败，图片未加载',
        icon: 'none'
      });
      return;
    }
    
    // 绘制线稿层
    tempCtx.drawImage(imagePath, 0, 0, width, height);
    
    // 绘制填色层
    wx.canvasToTempFilePath({
      canvasId: 'aljingCanvas',
      success: fgRes => {
        tempCtx.drawImage(fgRes.tempFilePath, 0, 0, width, height);
        tempCtx.draw(false, () => {
          wx.canvasToTempFilePath({
            canvasId: 'tempCanvas',
            success: res => {
              wx.saveImageToPhotosAlbum({
                filePath: res.tempFilePath,
                success: () => wx.showToast({ title: '保存成功', icon: 'success' }),
                fail: () => wx.showToast({ title: '保存失败', icon: 'none' })
              });
            }
          });
        });
      }
    });
  },
  
  selectTemplate(e) {
    const templateName = e.currentTarget.dataset.name;
    this.setData({ currentTemplate: templateName });
    this.loadTemplate(templateName);
  },
  
  selectColor(e) {
    this.setData({ selectedColor: e.currentTarget.dataset.color });
  },
  
  selectBrushSize(e) {
    const size = e.currentTarget.dataset.size;
    this.setData({
      currentBrushSize: size
    });
    wx.showToast({
      title: `画笔大小: ${size}px`,
      icon: 'none'
    });
  }
});