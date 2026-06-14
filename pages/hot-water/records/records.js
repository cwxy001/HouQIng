Page({
  data: {
    typeList: ['全部', '洗澡热水', '直饮水'],
    filterType: 0,
    records: [
      { id: 1, type: 'bath', time: '2024-12-15 21:30', device: '3号楼-3层-A', cost: 2.50, amount: 45.5 },
      { id: 2, type: 'drink', time: '2024-12-15 12:05', device: '3号楼-1层-饮水机', cost: 0.80, amount: 2.5 },
      { id: 3, type: 'bath', time: '2024-12-14 22:10', device: '3号楼-3层-B', cost: 3.20, amount: 60.0 }
    ]
  },
  onFilterChange(e) { this.setData({ filterType: parseInt(e.detail.value) }); }
});