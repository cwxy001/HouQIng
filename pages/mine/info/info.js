const app = getApp();
Page({
  data: { userInfo: app.globalData.userInfo || {} },
  onChangeAvatar() { wx.chooseImage({ count: 1, success: (res) => { this.setData({ 'userInfo.avatar': res.tempFilePaths[0] }); wx.showToast({ title: '头像已更新', icon: 'success' }); } }); },
  onChangePassword() { wx.navigateTo({ url: '/pages/mine/change-password/change-password' }); }
});