const app = getApp();
const util = require('../../utils/util');
const api = require('../../utils/api');

Page({
  data: {
    isLogin: false,
    banners: [],
    quickFunctions: [
      { key: 'course', name: '课表', icon: '📅', bg: '#e8f4fd' },
      { key: 'access', name: '门禁码', icon: '🔑', bg: '#e6f7ee' },
      { key: 'utility', name: '钱包充值', icon: '💳', bg: '#fff3e0' },
      { key: 'water', name: '热水', icon: '🚿', bg: '#e8f5fe' },
      { key: 'resource', name: '预约', icon: '📋', bg: '#f3e5f5' },
      { key: 'secondClass', name: '第二课堂', icon: '🎓', bg: '#fce4ec' },
      { key: 'repair', name: '报修', icon: '🔧', bg: '#e0f2f1' },
      { key: 'all', name: '全部服务', icon: '📱', bg: '#ede7f6' }
    ],
    utilityBalance: { light: 25.50, ac: 15.20, water: 8.30, meal: 56.00 },
    hasLowBalance: false,
    upcomingActivity: null,
    pendingBooking: null,
    recentActivities: [],
    unreadCount: 0
  },

  onShow() {
    // 检查登录状态
    this.setData({ isLogin: !!(app.globalData.isLogin && app.globalData.token) });
    if (this.data.isLogin) {
      this.loadData();
    }
    this.updateUnreadCount();
  },

  onLoad() {
    // onLoad 后由 onShow 控制数据加载
  },

  goLogin() {
    wx.navigateTo({ url: '/pages/login/login' });
  },

  onPullDownRefresh() {
    this.loadData().then(() => wx.stopPullDownRefresh());
  },

  async loadData() {
    util.showLoading();
    try {
      // 从 storage 读取钱包余额
      const utilData = wx.getStorageSync('utilityBalance') || { light: 25.50, ac: 15.20, water: 8.30, meal: 56.00 };
      this.setData({
        utilityBalance: utilData,
        banners: [
          { id: 1, image: '/images/banner/banner1.png', url: '' },
          { id: 2, image: '/images/banner/banner2.png', url: '' },
          { id: 3, image: '/images/banner/banner3.png', url: '' }
        ],
        upcomingActivity: {
          title: '2024年科技创新讲座',
          startTime: '2024-12-20 14:00',
          credit: 0.5
        },
        pendingBooking: {
          resourceName: '洗衣机 #03',
          time: '今天 18:00-18:30'
        },
        recentActivities: [
          { id: 1, title: '图书馆志愿者招募', categoryName: '志愿服务', startDate: '12月15日', credit: '1' },
          { id: 2, title: '校园摄影大赛', categoryName: '文体活动', startDate: '12月18日', credit: '0.5' },
          { id: 3, title: 'Python编程工作坊', categoryName: '技能培训', startDate: '12月20日', credit: '0.5' }
        ]
      });
      this.checkLowBalance();
    } catch (e) {
      console.error('Load data failed:', e);
    } finally {
      util.hideLoading();
    }
  },

  checkLowBalance() {
    const b = this.data.utilityBalance;
    const hasLow = b.light < 10 || b.ac < 10 || b.water < 5 || b.meal < 10;
    this.setData({ hasLowBalance: hasLow });
  },

  updateUnreadCount() {
    const count = wx.getStorageSync('unreadCount') || 0;
    this.setData({ unreadCount: count });
  },

  onBannerClick(e) {
    const url = e.currentTarget.dataset.url;
    if (url) wx.navigateTo({ url });
  },

  onFuncClick(e) {
    // 「全部服务」是 tab 切换，不需要登录
    const key = e.currentTarget.dataset.key;
    if (key !== 'all' && !app.checkLoginSync()) return;

    const routes = {
      course: '/pages/course/course',
      access: '/pages/access-card/index/index',
      utility: '/pages/utility/index/index',
      water: '/pages/hot-water/index/index',
      resource: '/pages/resource/map/map',
      secondClass: '/pages/second-class/list/list',
      repair: '/pages/mine/repairs/repairs',
      all: '/pages/service/service'
    };
    const url = routes[key];
    if (url) {
      wx.switchTab({ url }).catch(() => wx.navigateTo({ url }));
    }
  },

  navigateToUtility() { if (!app.checkLoginSync()) return; wx.navigateTo({ url: '/pages/utility/index/index' }); },
  navigateToActivity() { if (!app.checkLoginSync()) return; wx.navigateTo({ url: '/pages/second-class/list/list' }); },
  navigateToResource() { if (!app.checkLoginSync()) return; wx.navigateTo({ url: '/pages/resource/map/map' }); },
  navigateToSecondClass() { if (!app.checkLoginSync()) return; wx.navigateTo({ url: '/pages/second-class/list/list' }); },
  navigateToMessage() { wx.navigateTo({ url: '/pages/message/message' }); }
});