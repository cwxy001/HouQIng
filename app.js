App({
  globalData: {
    userInfo: null,
    token: '',
    studentId: '',
    dormInfo: null,
    role: 'student',
    systemInfo: null,
    isLogin: false
  },

  onLaunch() {
    const systemInfo = wx.getSystemInfoSync();
    this.globalData.systemInfo = systemInfo;
    this.globalData.statusBarHeight = systemInfo.statusBarHeight;
    this.globalData.navBarHeight = systemInfo.platform === 'android' ? 48 : 44;

    // 检查登录状态
    const token = wx.getStorageSync('token');
    const userInfo = wx.getStorageSync('userInfo');
    if (token && userInfo) {
      this.globalData.token = token;
      this.globalData.userInfo = userInfo;
      this.globalData.isLogin = true;
      this.globalData.studentId = userInfo.studentId;
      this.globalData.role = userInfo.role || 'student';
    }
  },

  onShow(options) {
    // 从其他小程序返回时刷新数据
  },

  // 全局检查登录态（同步版本，用于页面 onLoad 等场景）
  checkLoginSync(redirectToLogin) {
    if (this.globalData.isLogin && this.globalData.token) {
      return true;
    }
    if (redirectToLogin !== false) {
      wx.navigateTo({ url: '/pages/login/login' });
    }
    return false;
  },

  // 全局检查登录态（异步 Promise 版本）
  checkLogin() {
    return new Promise((resolve, reject) => {
      if (this.globalData.isLogin && this.globalData.token) {
        resolve(true);
      } else {
        wx.navigateTo({ url: '/pages/login/login' });
        reject(false);
      }
    });
  },

  // 需要登录才能执行的操作包装器
  requireLogin(fn) {
    if (this.globalData.isLogin && this.globalData.token) {
      return fn();
    }
    wx.navigateTo({ url: '/pages/login/login' });
  },

  // 设置登录信息
  setLoginInfo(token, userInfo) {
    this.globalData.token = token;
    this.globalData.userInfo = userInfo;
    this.globalData.isLogin = true;
    this.globalData.studentId = userInfo.studentId;
    this.globalData.role = userInfo.role || 'student';
    wx.setStorageSync('token', token);
    wx.setStorageSync('userInfo', userInfo);
  },

  // 退出登录
  logout() {
    this.globalData.token = '';
    this.globalData.userInfo = null;
    this.globalData.isLogin = false;
    this.globalData.studentId = '';
    this.globalData.role = 'student';
    wx.removeStorageSync('token');
    wx.removeStorageSync('userInfo');
    wx.reLaunch({ url: '/pages/index/index' });
  }
});