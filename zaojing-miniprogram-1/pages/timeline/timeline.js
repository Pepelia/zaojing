Page({
  data: {
    historyList: [],
    selectedIndex: -1,
    isDetailVisible: false,
    currentDetail: {},
    modalAnimation: {}
  },
  
  onLoad() {

    this.setData({
      historyList: [
        {
          year: "1443年",
          location: "北京智化寺藻井",
          pattern: "明正统八年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_1_1.png", "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_1_2.png"],
          description: "简介：藻井位于北京智化寺，藻井采用拼合式结构，由多个板块拼合成一个藻井。其装饰风格体现了明代藻井的演变特点。智化寺万佛阁藻井拥有经典的斗八式造型，楠木构件绵密美观，精雕细琢，被誉为明代木雕极品。"
        },
        {
          year: "1452年",
          location: "隆福寺万善正觉殿明间藻井",
          pattern: "明朝景泰三年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_2_1.png"],
          description: "简介：藻井位于北京隆福寺万善正觉殿内，现珍藏于北京古代建筑博物馆太岁殿内。藻井分上下共六层，每层圆形主框架上均细雕云纹图案。最下面两层悬吊于佛像所占用的天花板之下，而一、二、三、五层上布置有琼楼玉宇的天上宫阙，天宫下为彩绘的二十八星宿神像，宫阙里有仙人天女，表情神态极为细腻。藻井的最上方是一幅星象图，存星1400颗，据传此图是参照唐代一幅星象图绘制。"
        },
        {
          year: "1536年",
          location: "千秋亭藻井",
          pattern: "明嘉靖十五年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_3_1.png"],
          description: "简介：藻井坐落于北京故宫御花园内的千秋亭，与万春亭相映成趣。其屋顶设计巧妙，上圆下方，寓意着“天圆地方”的古老明堂理念。亭内天花板精绘双凤图案，而藻井之中，则巧妙地安置了一尊贴金雕蟠龙，其口中所衔的宝珠更是引人遐想。"
        },
        {
          year: "1536年",
          location: "万春亭藻井",
          pattern: "明嘉靖十五年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_4_1.png"],
          description: "简介：万春亭藻井位于北京故宫博物院万春亭内，是故宫建筑群中极具代表性的传统木构藻井之一。该藻井整体呈圆形穹顶式造型，采用传统木构工艺制作。中心部位为一尊立体浮雕盘龙，龙首向下俯视，姿态生动，展现出龙的威严与灵动。龙口下方衔有一颗直径约20厘米的金属球体，即“轩辕镜”，象征辟邪、镇宅之意，也寓意帝王的至高无上与天命所归。"
        },
        {
          year: "1452年",
          location: "隆福寺毗卢殿明间藻井",
          pattern: "明朝景泰三年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_5_1.png"],
          description: "简介：位于北京隆福寺毗卢殿，现位于北京古代建筑博物馆拜殿的入口上方。该藻井以金丝楠木为材质，井芯上雕刻的盘龙形象生动逼真，体型健壮有力，彰显出威严之势。其周围，精细的斗拱与龙凤祥云纹样相互映衬，共同营造出一种尊贵而庄重的氛围。"
        },
        {
          year: "1537年",
          location: "养心殿藻井",
          pattern: "明嘉靖十六年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_6_1.png"],
          description: "简介：养心殿藻井位于北京故宫养心殿正殿明间，是清代官式建筑中最具代表性的藻井之一。藻井整体呈向上隆起的井状，主要由上、中、下三层组成，上层为圆形，中层为八角形，下层为方形，符合中国古代“天圆地方”的宇宙观。"
        },
        {
          year: "1602年",
          location: "北京北海五龙亭龙泽亭蟠龙藻井",
          pattern: "明万历三十年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_7_1.png"],
          description: "简介：位于北京北海公园五龙亭，由一座大亭——龙泽亭和四座对称分布的小亭组成。龙泽亭内有一个引人注目的藻井——单龙蟠龙藻井。藻井的四角和下方的遮版上雕刻着十六幅栩栩如生的盘龙图案。"
        },
        {
          year: "1695年",
          location: "故宫太和殿蟠龙藻井",
          pattern: "清康熙三十四年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_8_1.png"],
          description: "简介：位于北京故宫太和殿内皇帝宝座正上方，属清代官式建筑中最高等级的金漆藻井。整体采用“上圆下方、八角过渡”的构造方式，自上而下分为圆井、八角井、方井三层组合。穹顶中心突雕蟠龙俯首下探，口衔轩辕铜镜，周围环饰16条金升降龙及云纹浮雕。该藻井是帝王正统性与皇权威严的象征，成为中国古代建筑装饰文化的典型代表。"
        },
        {
          year: "1772年",
          location: "故宫养心殿蟠龙藻井",
          pattern: "清乾隆三十七年",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_9_1.png"],
          description: "简介：位于北京故宫养心殿内，是清代官式建筑中的重要装饰。该藻井采用传统木构工艺制作，整体为圆形穹顶式造型。中央浮雕立体盘龙，龙首向下作俯视状，口部原衔有直径约20厘米的金属球体（即轩辕镜）。藻井周边以云纹浮雕环绕，纹饰采用贴金彩绘工艺，体现明清官式建筑装饰风格。"
        },
        {
          year: "1772年",
          location: "养性殿藻井",
          pattern: "清代乾隆年间",
          images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_10_1.png"],
          description: "简介：养性殿是乾隆皇帝退位后仿照养心殿建造的宫殿，专为自己的太上皇生涯而准备。养性殿的藻井与养心殿在结构上颇为相似，但仅在颜色上有所区别。"
        }
      ]
    });
  },
  
  selectYear(e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.historyList[index];
    
    // 创建弹窗动画
    const animation = wx.createAnimation({
      duration: 300,
      timingFunction: 'ease-out'
    });
    
    this.setData({
      selectedIndex: index,
      currentDetail: item,
      isDetailVisible: true
    });
    
    // 触发动画
    setTimeout(() => {
      animation.opacity(1).step();
      this.setData({
        modalAnimation: animation.export()
      });
    }, 10);
  },
  
  closeDetail() {
    // 创建关闭动画
    const animation = wx.createAnimation({
      duration: 200,
      timingFunction: 'ease-in'
    });
    
    animation.opacity(0).step();
    this.setData({
      modalAnimation: animation.export()
    });
    
    // 动画结束后隐藏弹窗
    setTimeout(() => {
      this.setData({
        isDetailVisible: false
      });
    }, 200);
  }
})