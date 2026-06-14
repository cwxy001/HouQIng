Page({
  data: {
    activeTab: 'all',
    orders: [
      { id: 1, typeName: '照明电费充值', detail: '充值20元', time: '2024-12-15 10:30', amount: 20, status: '已完成' },
      { id: 2, typeName: '热水消费', detail: '洗澡热水 45.5L', time: '2024-12-14 22:10', amount: 3.20, status: '已完成' },
      { id: 3, typeName: '洗衣机预约', detail: '3号楼1F 洗衣机 #01', time: '2024-12-13 18:00', amount: 2, status: '已完成' }
    ]
  },
  onTab(e) { this.setData({ activeTab: e.currentTarget.dataset.tab }); }
});