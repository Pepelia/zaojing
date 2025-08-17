Page({
  data: {
    // 帖子数据
    posts: [
      {
        id: 1,
        userAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_1.jpg",
        username: "旧萤",
        publishTime: "2小时前",
        content: "果然是被称作“明代木雕极品”的存在，站在底下看时，满脑子都是“太绝了”三个字～",
        images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_1_1.png", "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_1_2.png"],
        likeCount: 42,
        isLiked: false,
        commentCount: 8,
        showComments: false,
        comments: [
          {
            cid: 101,
            commentAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_2.jpg",
            commentUsername: "皆是未写完的故事",
            commentTime: "1小时前",
            commentText: "隔着屏幕都能get到那种被惊艳到的感觉！明代工匠这手艺也太神了吧，光听你说“太绝了”就脑补出满屏的精致木雕了～ 下次去北京高低得拐去智化寺瞅瞅，得亲眼看看才甘心！😯"
          },
          {
            cid: 102,
            commentAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_4.jpg",
            commentUsername: "月栖檐",
            commentTime: "45分钟前",
            commentText: "被你这句话勾得心痒痒！感觉不去亲眼看看都对不起自己.那些拼合的板块是不是严丝合缝到让人惊叹？求更多细节图！"
          }
        ],
        commentInput: ""
      },
      {
        id: 2,
        userAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_6.jpg",
        username: "<・)))><<",
        publishTime: "14小时前",
        content: "快来看看我画的藻井！！！",
        images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/tuse.jpg"],
        likeCount: 2,
        isLiked: false,
        commentCount: 5,
        showComments: false,
        comments: [
          {
            cid: 201,
            commentAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_9.jpg",
            commentUsername: "团裹小星ovo",
            commentTime: "9小时前",
            commentText: "哇好漂亮！"
          },
          {
            cid: 202,
            commentAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_3.jpg",
            commentUsername: "取名字怎么这么难",
            commentTime: "13小时前",
            commentText: "我好喜欢，能不能帮我画一个！！！！"
          }
        ],
        commentInput: ""
      },
      {
        id: 3,
        userAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_8.jpg",
        username: "云团滚呀滚",
        publishTime: "昨天",
        content: "在故宫养心殿转的时候，抬头被头顶那方藻井狠狠吸引住了👀。老祖宗的审美，是真的经得住细品啊✨",
        images: ["cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/timeline_6_1.png"],
        likeCount: 78,
        isLiked: false,
        commentCount: 15,
        showComments: false,
        comments: [
          {
            cid: 301,
            commentAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_10.jpg",
            commentUsername: "松间煮雪.",
            commentTime: "1小时前",
            commentText: "哈哈我懂！上次在养心殿也是猛地抬头，差点把脖子拧了"
          }
        ],
        commentInput: ""
      }
    ],
    
    // 发布相关
    showPublishModal: false,
    publishContent: "",
    selectedImages: []
  },
  
  // 切换评论区显示/隐藏
  toggleComments(e) {
    const postId = e.currentTarget.dataset.id;
    const posts = [...this.data.posts];
    const postIndex = posts.findIndex(post => post.id === postId);
    
    if (postIndex !== -1) {
      posts[postIndex].showComments = !posts[postIndex].showComments;
      this.setData({ posts });
    }
  },
  
  // 点赞帖子
  likePost(e) {
    const postId = e.currentTarget.dataset.id;
    const posts = [...this.data.posts];
    const postIndex = posts.findIndex(post => post.id === postId);
    
    if (postIndex !== -1) {
      const isLiked = posts[postIndex].isLiked;
      posts[postIndex].isLiked = !isLiked;
      posts[postIndex].likeCount = isLiked 
        ? posts[postIndex].likeCount - 1 
        : posts[postIndex].likeCount + 1;
      
      this.setData({ posts });
    }
  },
  
  // 评论输入
  onCommentInput(e) {
    const postId = e.currentTarget.dataset.id;
    const value = e.detail.value;
    const posts = [...this.data.posts];
    const postIndex = posts.findIndex(post => post.id === postId);
    
    if (postIndex !== -1) {
      posts[postIndex].commentInput = value;
      this.setData({ posts });
    }
  },
  
  // 发送评论
  sendComment(e) {
    const postId = e.currentTarget.dataset.id;
    const posts = [...this.data.posts];
    const postIndex = posts.findIndex(post => post.id === postId);
    
    if (postIndex !== -1) {
      const commentText = posts[postIndex].commentInput.trim();
      if (!commentText) return;
      
      // 添加新评论
      const newComment = {
        cid: Date.now(),
        commentAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_7.jpg",
        commentUsername: "我",
        commentTime: "刚刚",
        commentText: commentText
      };
      
      posts[postIndex].comments.unshift(newComment);
      posts[postIndex].commentCount++;
      posts[postIndex].commentInput = "";
      posts[postIndex].showComments = true;
      
      this.setData({ posts });
      
      wx.showToast({
        title: "评论成功",
        icon: "success"
      });
    }
  },
  
  // 分享帖子
  sharePost(e) {
    const postId = e.currentTarget.dataset.id;
    const post = this.data.posts.find(post => post.id === postId);
    
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    });
  },
  
  // 预览图片
  previewImage(e) {
    const currentImg = e.currentTarget.dataset.img;
    const allImgs = e.currentTarget.dataset.imgs;
    
    wx.previewImage({
      current: currentImg,
      urls: allImgs
    });
  },
  
  // 发布相关
  showPublishModal() {
    this.setData({ showPublishModal: true });
  },
  
  hidePublishModal() {
    this.setData({ 
      showPublishModal: false,
      publishContent: "",
      selectedImages: []
    });
  },
  
  onContentInput(e) {
    this.setData({ publishContent: e.detail.value });
  },
  
  // 选择图片
  chooseImage() {
    const maxCount = 9 - this.data.selectedImages.length;
    if (maxCount <= 0) {
      wx.showToast({
        title: "最多只能选择9张图片",
        icon: "none"
      });
      return;
    }
    
    wx.chooseImage({
      count: maxCount,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFilePaths = res.tempFilePaths;
        this.setData({
          selectedImages: [...this.data.selectedImages, ...tempFilePaths]
        });
      }
    });
  },
  
  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = [...this.data.selectedImages];
    images.splice(index, 1);
    this.setData({ selectedImages: images });
  },
  
  // 发布帖子
  publishPost() {
    const content = this.data.publishContent.trim();
    if (!content && this.data.selectedImages.length === 0) {
      wx.showToast({
        title: "内容不能为空",
        icon: "none"
      });
      return;
    }
    
    // 创建新帖子
    const newPost = {
      id: Date.now(),
      userAvatar: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/touxiang_7.jpg",
      username: "我",
      publishTime: "刚刚",
      content: content,
      images: this.data.selectedImages,
      likeCount: 0,
      isLiked: false,
      commentCount: 0,
      showComments: false,
      comments: [],
      commentInput: ""
    };
    
    // 添加到帖子列表最前面
    this.setData({
      posts: [newPost, ...this.data.posts],
      showPublishModal: false,
      publishContent: "",
      selectedImages: []
    });
    
    wx.showToast({
      title: "发布成功",
      icon: "success"
    });
  },
  
  // 分享功能
  onShareAppMessage() {
    return {
      title: "藻井文化社区",
      imageUrl: "cloud://cloud1-3g2c8tkgd39c6213.636c-cloud1-3g2c8tkgd39c6213-1370035063/images/3.png",
      path: "/pages/community/community"
    };
  }
})