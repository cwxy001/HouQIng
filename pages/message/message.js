Page({
  data: {
    activeTab: 'all',
    messages: [
      { id: 1, title: '活动提醒', content: '您报名的"人工智能讲座"将于12月20日14:00开始，请准时参加。', time: '2小时前', unread: true },
      { id: 2, title: '设备通知', content: '洗衣机 #03 已空闲，可前往使用。', time: '3小时前', unread: true },
      { id: 3, title: '充值成功', content: '您已成功充值照明电费20元，当前余额25.50元。', time: '昨天', unread: false },
      { id: 4, title: '系统通知', content: '小程序将于12月20日凌晨2:00-4:00进行系统维护。', time: '2天前', unread: false }
    ]
  },
  onTabChange(e) { this.setData({ activeTab: e.currentTarget.dataset.tab }); }
});