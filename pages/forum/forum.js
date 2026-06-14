const config = require('../../utils/config');
const app = getApp();

function getMockPosts() {
  return [
    { id: 1, username: '小明', isAnonymous: false, avatar: '', sectionName: '后勤反馈', createTime: '2小时前', title: '3号宿舍楼热水不够热', content: '最近一周3号楼的热水温度不稳定，有时候甚至放出冷水。希望后勤部门能够尽快派人检修。这已经不是第一次出现了，上个月也出现过类似问题。', summary: '最近一周3号楼的热水温度不稳定，希望后勤能尽快处理...', likeCount: 23, commentCount: 8, images: [] },
    { id: 2, username: '', isAnonymous: true, avatar: '', sectionName: '二手交易', createTime: '5小时前', title: '出9成新考研数学全书', content: '几乎全新，只看了前两章，50块出，需要的联系', summary: '几乎全新，只看了前两章，50块出，需要的联系', likeCount: 5, commentCount: 3, images: [] },
    { id: 3, username: '图书馆管理员', isAnonymous: false, avatar: '', sectionName: '校园生活', createTime: '昨天', title: '图书馆开放时间调整通知', content: '即日起，图书馆闭馆时间调整为22:00...', summary: '即日起，图书馆闭馆时间调整为22:00...', likeCount: 156, commentCount: 24, images: [] }
  ];
}

Page({
  data: {
    isLogin: false,
    activeSection: 0,
    sections: config.forumSections,
    posts: [],
    originalPosts: [],
    page: 1,
    hasMore: true,
    showAddSection: false,
    newSectionName: '',
    customSections: []
  },

  onLoad() {
    // onShow 控制数据加载
  },

  onShow() {
    const loggedIn = !!(app.globalData.isLogin && app.globalData.token);
    this.setData({ isLogin: loggedIn });
    if (loggedIn) {
      this.loadPosts();
    } else {
      this.setData({ posts: [], originalPosts: [] });
    }
  },

  goLogin() {
    wx.navigateTo({ url: '/pages/login/login' });
  },

  onPullDownRefresh() {
    this.setData({ page: 1, posts: [], originalPosts: [] });
    this.loadPosts();
    wx.stopPullDownRefresh();
  },

  loadPosts() {
    let allPosts = wx.getStorageSync('forumPosts');
    // 仅用于本地展示的后备数据，不写入 storage（避免覆盖 login.js 的完整数据）
    if (!allPosts || allPosts.length === 0) {
      allPosts = getMockPosts();
    }
    this.setData({ originalPosts: allPosts, hasMore: this.data.page < 3 });
    this.applyFilter();
    return Promise.resolve();
  },

  applyFilter() {
    const allPosts = this.data.originalPosts;
    if (this.data.activeSection === 0) {
      this.setData({ posts: allPosts });
    } else {
      const sectionName = this.data.sections[this.data.activeSection]?.name;
      this.setData({ posts: allPosts.filter(p => p.sectionName === sectionName) });
    }
  },

  loadMore() {
    this.setData({ page: this.data.page + 1 });
    this.loadPosts();
  },

  onSectionChange(e) {
    const activeSection = e.currentTarget.dataset.id;
    this.setData({ activeSection, page: 1, posts: [], originalPosts: [] });
    this.loadPosts();
  },

  onPostTap(e) {
    // 进入帖子详情页本身不需要登录（只读），用户进来后点赞评论会拦截
    wx.navigateTo({ url: `/pages/forum/detail/detail?id=${e.currentTarget.dataset.id}` });
  },

  onPublish() {
    if (!app.checkLoginSync()) return;
    wx.navigateTo({ url: '/pages/forum/publish/publish' });
  },

  onSearch() {
    wx.navigateTo({ url: '/pages/forum/search/search' });
  },

  onShowAdd() {
    if (!app.checkLoginSync()) return;
    this.setData({ showAddSection: true });
  },

  onCancelAdd() {
    this.setData({ showAddSection: false, newSectionName: '' });
  },

  onNewSectionInput(e) {
    this.setData({ newSectionName: e.detail.value });
  },

  onConfirmAdd() {
    if (!app.checkLoginSync()) return;
    const name = this.data.newSectionName.trim();
    if (!name) {
      wx.showToast({ title: '请输入板块名称', icon: 'none' });
      return;
    }
    const newSection = { id: Date.now(), name };
    const customSections = [...this.data.customSections, newSection];
    const sections = [...config.forumSections, ...customSections];
    this.setData({
      customSections,
      sections,
      showAddSection: false,
      newSectionName: ''
    });
    wx.showToast({ title: '板块添加成功', icon: 'success' });
  },

  onShareAppMessage() {
    const posts = this.data.posts;
    const title = posts.length > 0 ? posts[0].title : '智慧校园论坛';
    return {
      title: title,
      path: '/pages/forum/forum'
    };
  }
});