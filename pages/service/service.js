const app = getApp();

Page({
  data: {
    keyword: '',
    searchResults: [],
    isSearching: false,
    lifeServices: [
      { key: 'hotWater', name: '智能热水', desc: '蓝牙连接热水设备', icon: '🚿', bg: '#e8f5fe' },
      { key: 'resource', name: '公共资源', desc: '公共资源使用', icon: '📋', bg: '#f3e5f5' },
      { key: 'utility', name: '钱包充值', desc: '电费/水费/饭卡一卡充值', icon: '💳', bg: '#fff3e0' },
      { key: 'accessCard', name: '门禁饭卡', desc: '动态二维码与消费', icon: '🔑', bg: '#e6f7ee' }
    ],
    studyServices: [
      { key: 'course', name: '我的课表', desc: '查看每周课程安排', icon: '📅', bg: '#e8f4fd' },
      { key: 'secondClass', name: '第二课堂', desc: '活动报名与学分', icon: '🎓', bg: '#fce4ec' },
      { key: 'emptyRoom', name: '空教室查询', desc: '找到空的自习室', icon: '🏫', bg: '#e0f2f1' },
      { key: 'exam', name: '考试安排', desc: '查看考试时间地点', icon: '📝', bg: '#ede7f6' }
    ],
    supportServices: [
      { key: 'repair', name: '宿舍报修', desc: '提交维修申报', icon: '🔧', bg: '#fff8e1' },
      { key: 'forum', name: '校园论坛', desc: '二手/失物/交流', icon: '💬', bg: '#e0f7fa' },
      { key: 'feedback', name: '意见反馈', desc: '告诉我们您的想法', icon: '💡', bg: '#f1f8e9' },
      { key: 'contact', name: '联系后勤', desc: '后勤服务热线', icon: '📞', bg: '#fbe9e7' }
    ],
    filterListKey: ''
  },

  // 所有服务合并为一个列表，用于搜索
  getAllServices() {
    return [
      ...this.data.lifeServices.map(s => ({ ...s, section: '校园生活' })),
      ...this.data.studyServices.map(s => ({ ...s, section: '学习相关' })),
      ...this.data.supportServices.map(s => ({ ...s, section: '后勤服务' }))
    ];
  },

  onSearch(e) {
    var kw = e.detail.value.trim().toLowerCase();
    this.setData({ keyword: kw, isSearching: kw.length > 0 });
    if (kw.length > 0) {
      var all = this.getAllServices();
      var results = all.filter(function(item) {
        return item.name.indexOf(kw) !== -1 || item.desc.indexOf(kw) !== -1 || item.section.indexOf(kw) !== -1;
      });
      this.setData({ searchResults: results });
    } else {
      this.setData({ searchResults: [] });
    }
  },

  // 清除搜索
  onClearSearch() {
    this.setData({ keyword: '', isSearching: false, searchResults: [] });
  },

  onServiceTap(e) {
    const key = e.currentTarget.dataset.key;
    const routes = {
      hotWater: '/pages/hot-water/index/index',
      resource: '/pages/resource/map/map',
      utility: '/pages/utility/index/index',
      accessCard: '/pages/access-card/index/index',
      course: '/pages/course/course',
      secondClass: '/pages/second-class/list/list',
      emptyRoom: '/pages/course/empty-room/empty-room',
      exam: '/pages/course/exam/exam',
      repair: '/pages/mine/repairs/repairs',
      feedback: '/pages/mine/feedback/feedback',
      forum: '/pages/forum/forum',
      contact: '/pages/mine/feedback/feedback' // 联系后勤 → 意见反馈页提供联系方式
    };
    // 无需登录即可访问的服务
    const noLoginKeys = ['emptyRoom', 'exam', 'contact'];
    if (noLoginKeys.indexOf(key) === -1 && !app.checkLoginSync()) return;
    const url = routes[key];
    if (url) {
      if (url === '/pages/forum/forum') {
        wx.switchTab({ url });
      } else {
        wx.navigateTo({ url });
      }
    }
  }
});