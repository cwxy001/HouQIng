const app = getApp();

Page({
  data: {
    isLogin: false,
    userInfo: {},
    showWallet: false,
    walletDetail: { light: '0.00', ac: '0.00', water: '0.00', meal: '0.00' },
    quickMenus: [
      { key: 'orders', name: '我的订单', icon: '📋', bg: '#e8f4fd' },
      { key: 'repairs', name: '我的报修', icon: '🔧', bg: '#fff3e0' },
      { key: 'posts', name: '我的帖子', icon: '💬', bg: '#f3e5f5' },
      { key: 'feedback', name: '意见反馈', icon: '💡', bg: '#e0f2f1' }
    ],
    menuList: [
      { key: 'settings', name: '设置', icon: '⚙️' },
      { key: 'about', name: '关于我们', icon: 'ℹ️' },
      { key: 'help', name: '帮助中心', icon: '❓' }
    ]
  },

  onShow() {
    const userInfo = app.globalData.userInfo;
    if (userInfo) {
      this.setData({
        isLogin: true,
        userInfo: {
          ...userInfo,
          credit: userInfo.credit || 0,
          balance: (userInfo.balance || 0).toFixed(2),
          dormitory: userInfo.dormitory || '未分配'
        }
      });
      this.loadWalletDetail();
    }
  },

  // 加载钱包明细（从水电充值页面读取）
  loadWalletDetail() {
    const utilityBalance = wx.getStorageSync('utilityBalance') || {};
    const mealBalance = wx.getStorageSync('mealBalance');
    this.setData({
      walletDetail: {
        light: utilityBalance.light ? utilityBalance.light.toFixed(2) : '0.00',
        ac: utilityBalance.ac ? utilityBalance.ac.toFixed(2) : '0.00',
        water: utilityBalance.water ? utilityBalance.water.toFixed(2) : '0.00',
        meal: (mealBalance || utilityBalance.meal || 0).toFixed(2)
      }
    });
  },

  // 点击已获学分 → 学分统计
  navigateToCredit() {
    if (!app.globalData.isLogin) {
      wx.navigateTo({ url: '/pages/login/login' });
      return;
    }
    wx.navigateTo({ url: '/pages/second-class/my-credit/my-credit' });
  },

  // 钱包弹窗
  onWalletTap() {
    this.loadWalletDetail();
    this.setData({ showWallet: true });
  },
  onCloseWallet() {
    this.setData({ showWallet: false });
  },
  goRechargeElectric() {
    this.setData({ showWallet: false });
    // 跳到水电充值，默认选照明电费
    wx.navigateTo({ url: '/pages/utility/index/index?type=light' });
  },
  goRechargePersonal() {
    this.setData({ showWallet: false });
    // 跳到水电充值，默认选水费
    wx.navigateTo({ url: '/pages/utility/index/index?type=water' });
  },

  onMenuTap(e) {
    const key = e.currentTarget.dataset.key;
    if (key !== 'settings' && key !== 'about' && key !== 'help') {
      if (!app.checkLoginSync()) return;
    }
    const routes = {
      orders: '/pages/mine/orders/orders',
      repairs: '/pages/mine/repairs/repairs',
      posts: '/pages/mine/posts/posts',
      feedback: '/pages/mine/feedback/feedback',
      settings: '/pages/mine/settings/settings',
      about: ''
    };
    if (routes[key]) wx.navigateTo({ url: routes[key] });
  },

  navigateToInfo() {
    if (!app.globalData.isLogin) {
      wx.navigateTo({ url: '/pages/login/login' });
      return;
    }
    wx.navigateTo({ url: '/pages/mine/info/info' });
  },

  onLogout() {
    wx.showModal({
      title: '提示',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) app.logout();
      }
    });
  }
});