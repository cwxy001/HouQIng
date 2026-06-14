const app = getApp();
Page({
  data: {
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  },
  onOldInput(e) { this.setData({ oldPassword: e.detail.value }); },
  onNewInput(e) { this.setData({ newPassword: e.detail.value }); },
  onConfirmInput(e) { this.setData({ confirmPassword: e.detail.value }); },
  onSubmit() {
    const { oldPassword, newPassword, confirmPassword } = this.data;
    if (!oldPassword.trim()) { wx.showToast({ title: '请输入原密码', icon: 'none' }); return; }
    if (!newPassword.trim()) { wx.showToast({ title: '请输入新密码', icon: 'none' }); return; }
    if (newPassword.length < 6) { wx.showToast({ title: '新密码至少6位', icon: 'none' }); return; }
    if (newPassword !== confirmPassword) { wx.showToast({ title: '两次新密码不一致', icon: 'none' }); return; }
    if (oldPassword === newPassword) { wx.showToast({ title: '新密码不能与原密码相同', icon: 'none' }); return; }

    wx.showModal({
      title: '确认修改',
      content: '确定要修改密码吗？修改后需要重新登录。',
      success: (res) => {
        if (res.confirm) {
          // 模拟修改成功，清除登录态要求重新登录
          wx.showToast({ title: '密码修改成功', icon: 'success' });
          setTimeout(() => {
            app.logout();
          }, 1500);
        }
      }
    });
  }
});