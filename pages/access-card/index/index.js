const app = getApp();
Page({
  data: {
    countdown: 20,
    cardStatus: 'normal',
    timer: null,
    recentRecords: [
      { id: 1, place: '第一食堂', time: '12月15日 12:05', amount: 12.50 },
      { id: 2, place: '第二食堂', time: '12月15日 07:30', amount: 5.00 },
      { id: 3, place: '超市', time: '12月14日 16:20', amount: 8.50 }
    ]
  },
  onLoad() { this.startCountdown(); },
  onUnload() { if (this.data.timer) clearInterval(this.data.timer); },
  startCountdown() {
    this.data.timer = setInterval(() => {
      let c = this.data.countdown - 1;
      if (c <= 0) c = 20;
      this.setData({ countdown: c });
    }, 1000);
  },
  onRefreshQR() { this.setData({ countdown: 20 }); wx.showToast({ title: '二维码已刷新', icon: 'success' }); },
  onShowRecords() { if (!app.checkLoginSync()) return; wx.navigateTo({ url: '/pages/access-card/records/records' }); },
  onToggleLost() {
    if (!app.checkLoginSync()) return;
    const isLost = this.data.cardStatus === 'normal';
    wx.showModal({
      title: isLost ? '确认挂失' : '确认解除挂失',
      content: isLost ? '挂失后饭卡将暂停使用，门禁权限不变。' : '恢复后即可正常使用饭卡消费。',
      success: (res) => {
        if (res.confirm) { this.setData({ cardStatus: isLost ? 'lost' : 'normal' }); wx.showToast({ title: isLost ? '挂失成功' : '解挂成功', icon: 'success' }); }
      }
    });
  }
});