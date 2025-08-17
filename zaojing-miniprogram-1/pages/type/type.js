Page({
  data: {
    patterns: [
      {
        id: 1,
        name: "龙纹",
        desc: "龙纹是中国传统纹样中最具代表性的一种，象征皇权与吉祥，常用于皇家建筑的藻井装饰。",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_3.webp",
        detailImage: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_3.webp",
        detail: "龙纹是中国传统装饰艺术中最具影响力的纹样之一，在藻井装饰中多以盘旋上升的姿态出现。龙作为中华民族的图腾，象征着权威、力量和吉祥，常见于皇家宫殿的藻井中，如故宫太和殿的蟠龙藻井。",
        origin: "龙纹的起源可追溯至新石器时代，经过历代演变，在唐代逐渐定型为三爪、四爪、五爪等不同形态，其中五爪龙为皇家专用。藻井中的龙纹通常与云纹、火焰纹等搭配，形成威严而华丽的装饰效果。",
        application: "除了建筑装饰，龙纹还广泛应用于服饰、器物、绘画等领域，是中国传统文化的重要符号。在现代设计中，龙纹常被用于文创产品、服饰设计和室内装饰，体现传统文化的传承与创新。"
      },
      {
        id: 2,
        name: "莲花纹",
        desc: "莲花纹象征纯洁与神圣，是佛教艺术中的重要纹样，在宗教建筑藻井中较为常见。",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_2.png",
        detailImage: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_2.png",
        detail: "莲花纹是一种源自印度佛教艺术的纹样，随佛教传入中国后逐渐本土化，成为藻井装饰中的重要元素。莲花在佛教中象征纯洁无瑕，常以盛开的莲花形态出现在藻井中央，周围环绕莲叶和莲蓬。",
        origin: "莲花纹在魏晋南北朝时期开始流行，唐代达到鼎盛，宋代以后逐渐与中国传统纹样融合。藻井中的莲花纹多采用写实手法，刻画细腻，层次分明，体现了古代工匠的高超技艺。",
        application: "莲花纹不仅用于宗教建筑，还广泛应用于陶瓷、织物、雕刻等工艺中。现代设计中，莲花纹常被用于与禅意、自然相关的产品设计，传递宁静、纯洁的意境。"
      },
      {
        id: 3,
        name: "云纹",
        desc: "云纹寓意吉祥如意，是中国传统纹样中应用最广泛的纹样之一，常作为藻井的辅助装饰。",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_4.jpg",
        detailImage: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_4.jpg",
        detail: "云纹是中国最具代表性的传统纹样之一，形态多样，包括卷云纹、如意云纹、流云纹等。在藻井中，云纹常作为龙纹、莲花纹等主纹样的辅助装饰，象征高远、吉祥，营造出腾云驾雾的意境。",
        origin: "云纹的历史可追溯至商周时期，历经各朝代演变，形成了丰富的样式体系。汉代的云气纹、唐代的卷云纹、明清的如意云纹各具特色，反映了不同时代的审美风尚。",
        application: "云纹在传统建筑、服饰、器物等领域应用广泛，是中国传统文化中最具生命力的纹样之一。现代设计中，云纹常被用于标志设计、包装设计和环境艺术，体现东方美学精神。"
      },
      {
        id: 4,
        name: "几何纹",
        desc: "几何纹以其对称和谐的美感，在藻井结构中起到框架和分隔作用，体现数学之美。",
        image: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_1.jpg",
        detailImage: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/zhonglei_1.jpg",
        detail: "几何纹是藻井装饰中最基础的纹样类型，包括方形、圆形、八角形、菱形等多种形态。这些纹样通过对称、重复、渐变等手法组合，形成富有节奏感的装饰效果，同时也起到划分藻井结构层次的作用。",
        origin: "几何纹是人类最早创造的纹样之一，原始社会的陶器上就有简单的几何图案。中国传统建筑中的几何纹在宋代《营造法式》中有详细记载，规范化的几何纹样体现了古代建筑的标准化思想。",
        application: "几何纹在建筑装饰、编织工艺、金属工艺等领域应用广泛。现代设计中，几何纹更是成为简约风格的重要元素，在平面设计、产品设计和建筑设计中都能看到其身影。"
      }
    ],
    showDetail: false, // 是否显示详情弹窗
    currentPattern: {} // 当前查看的纹样详情
  },
  
  // 查看纹样详情
  viewDetail(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      showDetail: true,
      currentPattern: this.data.patterns[index]
    });
  },
  
  // 关闭详情弹窗
  closeDetail() {
    this.setData({
      showDetail: false
    });
  },
  
  // 分享功能
  onShareAppMessage() {
    return {
      title: "藻井纹样种类",
      imageUrl: "/images/share_patterns.jpg",
      path: "/pages/patterns/patterns"
    };
  }
})