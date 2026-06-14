Page({
  onMenuTap(e) {
    const key = e.currentTarget.dataset.key;
    wx.showToast({ title: `${key}管理功能开发中`, icon: 'none' });
  }
});