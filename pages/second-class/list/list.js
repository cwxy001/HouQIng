const config = require('../../../utils/config');
Page({
  data: {
    categories: config.creditCategories,
    activeCategory: 0,
    filterStatus: 'all',
    activities: [],
    originalActivities: []
  },
  onLoad() { this.loadActivities(); },
  loadActivities() {
    var now = new Date();
    var fmt = function(d) { return (d.getMonth()+1) + '月' + d.getDate() + '日'; };
    var allActivities = [
      // 学术讲座
      { id: 1, categoryName: '学术讲座', credit: 1, title: '人工智能前沿技术讲座', startTime: fmt(now) + ' 14:00-16:00', location: '逸夫楼报告厅', signedCount: 45, maxCount: 80, deadline: fmt(new Date(now-86400000)), status: 'open' },
      { id: 4, categoryName: '学术讲座', credit: 0.5, title: '职业规划分享会', startTime: fmt(new Date(now+2*86400000)) + ' 15:00-16:30', location: '教学楼A305', signedCount: 28, maxCount: 60, deadline: fmt(new Date(now+86400000)), status: 'open' },
      { id: 5, categoryName: '学术讲座', credit: 1, title: '数学建模竞赛培训', startTime: fmt(new Date(now+5*86400000)) + ' 19:00-21:00', location: '教学楼B101', signedCount: 55, maxCount: 100, deadline: fmt(new Date(now+3*86400000)), status: 'open' },
      // 文体活动
      { id: 2, categoryName: '文体活动', credit: 0.5, title: '校园歌手大赛决赛', startTime: fmt(new Date(now+4*86400000)) + ' 18:30-21:00', location: '大学生活动中心', signedCount: 120, maxCount: 120, deadline: fmt(new Date(now+3*86400000)), status: 'open' },
      { id: 6, categoryName: '文体活动', credit: 0.5, title: '宿舍美化大赛', startTime: fmt(new Date(now-2*86400000)) + ' 10:00', location: '各宿舍楼', signedCount: 200, maxCount: 500, deadline: fmt(new Date(now-4*86400000)), status: 'closed' },
      { id: 8, categoryName: '文体活动', credit: 0.5, title: '校园马拉松', startTime: fmt(new Date(now+7*86400000)) + ' 07:30', location: '田径场起跑', signedCount: 350, maxCount: 400, deadline: fmt(new Date(now+5*86400000)), status: 'open' },
      // 志愿服务
      { id: 3, categoryName: '志愿服务', credit: 1, title: '图书馆志愿者招募', startTime: fmt(new Date(now-3*86400000)) + '-' + fmt(new Date(now+14*86400000)), location: '图书馆各楼层', signedCount: 15, maxCount: 30, deadline: fmt(new Date(now-5*86400000)), status: 'open' },
      { id: 7, categoryName: '志愿服务', credit: 1, title: '社区敬老院志愿服务', startTime: fmt(new Date(now-10*86400000)) + ' 09:00-12:00', location: '阳光敬老院', signedCount: 22, maxCount: 25, deadline: fmt(new Date(now-12*86400000)), status: 'closed' },
      // 社会实践
      { id: 10, categoryName: '社会实践', credit: 1, title: '暑期三下乡活动', startTime: fmt(new Date(now+90*86400000)) + ' 08:00', location: '各服务点', signedCount: 85, maxCount: 120, deadline: fmt(new Date(now+80*86400000)), status: 'open' },
      // 科技创新
      { id: 11, categoryName: '科技创新', credit: 1, title: '计算机设计大赛', startTime: fmt(new Date(now+14*86400000)) + ' 10:00', location: '计算机中心312', signedCount: 18, maxCount: 50, deadline: fmt(new Date(now+10*86400000)), status: 'open' },
      // 技能培训
      { id: 9, categoryName: '技能培训', credit: 0.5, title: 'Python编程工作坊', startTime: fmt(new Date(now+6*86400000)) + ' 18:30-20:30', location: '实验楼机房2', signedCount: 35, maxCount: 40, deadline: fmt(new Date(now+4*86400000)), status: 'open' },
      { id: 12, categoryName: '技能培训', credit: 1, title: '红十字急救培训', startTime: fmt(new Date(now+10*86400000)) + ' 14:00-17:00', location: '校医院培训室', signedCount: 42, maxCount: 50, deadline: fmt(new Date(now+8*86400000)), status: 'open' }
    ];
    this.setData({ originalActivities: allActivities });
    this.applyFilter();
  },
  applyFilter() {
    var filtered = this.data.originalActivities.slice();
    if (this.data.activeCategory !== 0) {
      var cat = this.data.categories.find(function(c) { return c.id === this.data.activeCategory; }.bind(this));
      if (cat) filtered = filtered.filter(function(item) { return item.categoryName === cat.name; });
    }
    if (this.data.filterStatus !== 'all') {
      filtered = filtered.filter(function(item) { return item.status === this.data.filterStatus; }.bind(this));
    }
    this.setData({ activities: filtered });
  },
  onCategoryChange(e) { this.setData({ activeCategory: e.currentTarget.dataset.id }); this.applyFilter(); },
  onFilterChange(e) { this.setData({ filterStatus: e.currentTarget.dataset.status }); this.applyFilter(); },
  onActivityTap(e) { wx.navigateTo({ url: '/pages/second-class/detail/detail?id=' + e.currentTarget.dataset.id }); },
  onMyCredit() { wx.navigateTo({ url: '/pages/second-class/my-credit/my-credit' }); }
});