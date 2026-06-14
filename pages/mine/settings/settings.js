Page({
  data: { notifyEnabled: true, courseRemind: true, lowBalanceRemind: true, deviceRemind: true, cacheSize: '2.3MB' },
  onNotifyChange(e) { this.setData({ notifyEnabled: e.detail.value }); },
  onCourseRemindChange(e) { this.setData({ courseRemind: e.detail.value }); },
  onLowBalanceChange(e) { this.setData({ lowBalanceRemind: e.detail.value }); },
  onDeviceRemindChange(e) { this.setData({ deviceRemind: e.detail.value }); },
  onAbout() { wx.showModal({ title: '关于智慧校园', content: '版本：v1.0.0\n智慧校园一站式后勤服务平台\n© 2024 Campus Team' }); }
});