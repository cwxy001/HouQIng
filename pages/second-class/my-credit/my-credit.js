const util = require('../../../utils/util');
Page({
  data: {
    currentSemester: '',
    earnedCredit: 4.5,
    requiredCredit: 10,
    completionPercent: '45',
    creditDetails: [
      { name: '学术讲座', required: 2, earned: 0 },
      { name: '文体活动', required: 2, earned: 0 },
      { name: '志愿服务', required: 2, earned: 0 },
      { name: '社会实践', required: 2, earned: 0 },
      { name: '科技创新', required: 2, earned: 0 },
      { name: '技能培训', required: 1, earned: 0 }
    ],
    recentRecords: []
  },
  onLoad() {
    this.setData({
      currentSemester: util.getCurrentSemester().label
    });
    this.recalculateCredits();
  },
  onShow() {
    // 每次显示都重新计算，确保从签到/签退返回后数据最新
    this.recalculateCredits();
  },
  recalculateCredits() {
    // 从 local storage 读取所有签到记录，按类别累加学分
    const records = wx.getStorageSync('checkinRecords') || [];
    const details = this.data.creditDetails.slice();
    // 重置所有类别已获得学分为0
    details.forEach(d => { d.earned = 0; });
    // 逐条累加
    records.forEach(r => {
      const detail = details.find(d => d.name === r.categoryName);
      if (detail) {
        detail.earned = Math.round((detail.earned + r.credit) * 10) / 10;
      }
    });
    // 计算总学分
    const totalEarned = Math.round(details.reduce((sum, d) => sum + d.earned, 0) * 10) / 10;
    const earnedCredit = totalEarned > this.data.requiredCredit ? this.data.requiredCredit : totalEarned;
    const completionPercent = Math.floor(earnedCredit / this.data.requiredCredit * 100) + '';
    // 构建最近记录（按时间倒序）
    const recentRecords = records.slice().sort((a, b) => {
      return new Date(b.checkinDate + ' ' + (b.checkinTime || '00:00')) - new Date(a.checkinDate + ' ' + (a.checkinTime || '00:00'));
    }).slice(0, 10).map(r => ({
      id: r.activityId,
      title: r.activityTitle || (r.categoryName + '活动签到'),
      date: r.checkinDate || util.formatDate(new Date()),
      credit: r.credit
    }));
    this.setData({
      creditDetails: details,
      earnedCredit: earnedCredit,
      completionPercent: completionPercent,
      recentRecords: recentRecords.length > 0 ? recentRecords : this.data.recentRecords
    });
  },
  onApplyCredit() {
    wx.showToast({ title: '学分申请功能开发中', icon: 'none' });
  }
});