Page({
  data: {
    repairs: []
  },
  onLoad() { this.loadRepairs(); },
  onShow() { this.loadRepairs(); },
  loadRepairs() {
    const local = wx.getStorageSync('repairList') || [];
    const builtin = [
      { id: 1, title: '洗手台水龙头漏水', description: '3号楼301宿舍洗手台水龙头持续滴答答漏水，请派人维修', time: '2024-12-10', status: 'processing', statusText: '处理中', reply: '已安排维修师傅，预计明天下午上门' },
      { id: 2, title: '宿舍灯管不亮', description: '一盏灯管完全熄灭', time: '2024-11-28', status: 'done', statusText: '已完成', reply: '已更换新灯管' }
    ];
    this.setData({ repairs: [...local, ...builtin] });
  },
  onNewRepair() {
    if (!getApp().checkLoginSync()) return;
    wx.navigateTo({ url: '/pages/mine/repairs/submit/submit' });
  }
});