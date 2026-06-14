Page({
  data: {
    filterType: 'day',
    records: [
      { id: 1, type: 'light', typeName: '照明电费', date: '2024-12-15', amount: 2.30, usage: 4.2, unit: '度' },
      { id: 2, type: 'ac', typeName: '空调电费', date: '2024-12-15', amount: 5.60, usage: 10.5, unit: '度' },
      { id: 3, type: 'water', typeName: '水费', date: '2024-12-15', amount: 1.20, usage: 0.3, unit: '吨' },
      { id: 4, type: 'light', typeName: '照明电费', date: '2024-12-14', amount: 2.10, usage: 3.8, unit: '度' }
    ]
  },
  onFilter(e) { this.setData({ filterType: e.currentTarget.dataset.type }); }
});