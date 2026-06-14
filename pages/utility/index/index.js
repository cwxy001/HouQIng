const app = getApp();
Page({
  data: {
    balances: [
      { key: 'light', name: '照明电费', icon: '💡', value: 25.50, threshold: 10, desc: '宿舍公摊', group: 'dorm' },
      { key: 'ac', name: '空调电费', icon: '❄️', value: 15.20, threshold: 10, desc: '宿舍公摊', group: 'dorm' },
      { key: 'water', name: '水费', icon: '💧', value: 8.30, threshold: 5, desc: '个人账户', group: 'personal' },
      { key: 'meal', name: '饭卡余额', icon: '🍽️', value: 56.00, threshold: 10, desc: '个人账户', group: 'personal' }
    ],
    quickAmounts: [
      { amount: 10, desc: '小额充值' },
      { amount: 20, desc: '常用充值' },
      { amount: 50, desc: '大额充值' },
      { amount: 100, desc: '整月充值' }
    ],
    rechargeType: 'light',
    customAmount: ''
  },
  onRecharge(e) {
    this.setData({ rechargeType: e.currentTarget.dataset.type, customAmount: '' });
  },
  onInputAmount(e) {
    this.setData({ customAmount: e.detail.value });
  },
  onQuickAmount(e) {
    this.setData({ customAmount: String(e.currentTarget.dataset.amount) });
  },
  onConfirmRecharge() {
    if (!app.checkLoginSync()) return;
    const amount = parseFloat(this.data.customAmount);
    if (!amount || amount <= 0) {
      wx.showToast({ title: '请输入有效金额', icon: 'none' });
      return;
    }
    const typeMap = { light: '照明电费', ac: '空调电费', water: '水费', meal: '饭卡' };
    const typeName = typeMap[this.data.rechargeType] || '';
    wx.showModal({
      title: '确认充值',
      content: '充值 ' + amount + ' 元到' + typeName + '，请确认。',
      success: (res) => {
        if (res.confirm) {
          // 更新余额到 storage
          this.updateBalance(this.data.rechargeType, amount);
          // 如果是饭卡，单独存一份
          if (this.data.rechargeType === 'meal') {
            const current = parseFloat(wx.getStorageSync('mealBalance') || '0');
            wx.setStorageSync('mealBalance', (current + amount).toFixed(2));
          }
          wx.showToast({ title: typeName + '充值成功', icon: 'success' });
          this.loadBalances();
        }
      }
    });
  },
  navigateToRecords() { wx.navigateTo({ url: '/pages/utility/records/records' }); },
  onLoad(options) {
    // 如果有 type 参数，预选充值类型
    if (options && options.type) {
      this.setData({ rechargeType: options.type });
    }
    this.loadBalances();
  },
  onShow() { this.loadBalances(); },
  // 加载余额数据
  loadBalances() {
    const saved = wx.getStorageSync('utilityBalance');
    if (saved) {
      this.data.balances.forEach(b => {
        if (typeof saved[b.key] !== 'undefined') b.value = saved[b.key];
      });
    } else {
      this.saveBalances();
    }
    // 饭卡余额可能单独存了
    const mealOnly = wx.getStorageSync('mealBalance');
    if (mealOnly) {
      const idx = this.data.balances.findIndex(b => b.key === 'meal');
      if (idx >= 0) {
        this.data.balances[idx].value = parseFloat(mealOnly);
      }
    }
    this.setData({ balances: this.data.balances });
    this.saveToWalletTotal();
  },
  saveBalances() {
    const out = {};
    this.data.balances.forEach(b => { out[b.key] = b.value; });
    wx.setStorageSync('utilityBalance', out);
  },
  updateBalance(key, amount) {
    const idx = this.data.balances.findIndex(b => b.key === key);
    if (idx >= 0) {
      this.data.balances[idx].value += amount;
      this.setData({ balances: this.data.balances });
      this.saveBalances();
      this.saveToWalletTotal();
    }
  },
  // 钱包总余额 = 所有加起来
  saveToWalletTotal() {
    let total = 0;
    this.data.balances.forEach(b => { total += b.value; });
    const userInfo = app.globalData.userInfo || {};
    userInfo.balance = total;
    app.globalData.userInfo = userInfo;
  }
});