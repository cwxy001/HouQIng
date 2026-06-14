const config = require('../../../utils/config');
const app = getApp();

Page({
  data: {
    sections: config.forumSections,
    sectionIndex: 0,
    title: '',
    content: '',
    images: [],
    isAnonymous: false
  },

  onSectionChange(e) {
    this.setData({ sectionIndex: parseInt(e.detail.value) });
  },

  onTitleInput(e) {
    this.setData({ title: e.detail.value });
  },

  onContentInput(e) {
    this.setData({ content: e.detail.value });
  },

  onAddImage() {
    wx.chooseImage({
      count: 9 - this.data.images.length,
      success: (res) => {
        this.setData({ images: [...this.data.images, ...res.tempFilePaths] });
      }
    });
  },

  onDeleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const images = [...this.data.images];
    images.splice(index, 1);
    this.setData({ images });
  },

  onAnonymousChange(e) {
    this.setData({ isAnonymous: e.detail.value });
  },

  onPublish() {
    if (!app.checkLoginSync()) return;
    if (!this.data.title.trim()) {
      wx.showToast({ title: '请输入标题', icon: 'none' });
      return;
    }
    if (!this.data.content.trim()) {
      wx.showToast({ title: '请输入内容', icon: 'none' });
      return;
    }

    const newPost = {
      id: Date.now(),
      username: this.data.isAnonymous ? '' : '我',
      isAnonymous: this.data.isAnonymous,
      avatar: '',
      sectionName: this.data.sections[this.data.sectionIndex].name,
      createTime: '刚刚',
      title: this.data.title.trim(),
      content: this.data.content.trim(),
      summary: this.data.content.trim().substring(0, 100),
      likeCount: 0,
      commentCount: 0,
      images: this.data.images
    };

    const posts = wx.getStorageSync('forumPosts') || [];
    posts.unshift(newPost);
    wx.setStorageSync('forumPosts', posts);

    wx.showToast({ title: '发布成功', icon: 'success' });
    setTimeout(() => {
      wx.navigateBack();
    }, 1500);
  }
});