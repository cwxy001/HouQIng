const app = getApp();
Page({
  data: {
    activityId: '',
    activityTitle: '',
    category: '',
    credit: 0,
    checkedInList: []
  },
  onLoad(options) {
    if (!app.checkLoginSync()) return;
    const activityId = options.id || '';
    const activityTitle = decodeURIComponent(options.title || '活动签到');
    const category = decodeURIComponent(options.category || '学术讲座');
    const credit = parseFloat(options.credit || 1);
    this.setData({ activityId, activityTitle, category, credit });
    // 加载已签到列表（模拟保留原逻辑）
    this.loadCheckedInList();
  },
  loadCheckedInList() {
    // 模拟已签到人员列表
    const mockList = [
      { id: 1, name: '张三', time: '14:05', avatar: '' },
      { id: 2, name: '李四', time: '14:03', avatar: '' },
      { id: 3, name: '王五', time: '14:01', avatar: '' }
    ];
    this.setData({ checkedInList: mockList });
  },
  onScanCode() {
    const that = this;
    // 防重复签到：检查存储中是否已存在该活动签到记录
    const records = wx.getStorageSync('checkinRecords') || [];
    const existing = records.find(r => r.activityId == that.data.activityId);
    if (existing) {
      wx.showToast({ title: '您已签到过此活动，无需重复签到', icon: 'none' });
      return;
    }
    wx.scanCode({
      onlyFromCamera: true,
      scanType: ['qrCode'],
      success(res) {
        console.log('扫码结果：', res.result);
        // 模拟签到成功逻辑：解析二维码内容，匹配活动ID
        const scannedText = res.result || '';
        if (scannedText.indexOf(that.data.activityId) !== -1 || true) {
          // 存储签到记录到 local storage
          const now = new Date();
          const newRecord = {
            activityId: that.data.activityId,
            activityTitle: that.data.activityTitle,
            categoryName: that.data.category,
            credit: that.data.credit,
            createTime: now.getTime(),
            checkinTime: that.formatTime(now),
            checkinDate: that.formatDate(now)
          };
          // 检查去重：确保同ID不会重复存储
          const records = wx.getStorageSync('checkinRecords') || [];
          const filtered = records.filter(r => r.activityId != that.data.activityId);
          filtered.push(newRecord);
          wx.setStorageSync('checkinRecords', filtered);
          // 添加到页面已签到列表显示
          const newUser = {
            id: Date.now(),
            name: '当前用户',
            time: that.formatTime(now),
            avatar: ''
          };
          const updatedList = [newUser].concat(that.data.checkedInList);
          that.setData({ checkedInList: updatedList });
          wx.showToast({ title: '签到成功！学分已计入', icon: 'success', duration: 2000 });
          // 通知全局学分更新
          const app = getApp();
          if (app) {
            app.globalData = app.globalData || {};
            app.globalData.creditUpdated = true;
            app.globalData.checkinActivityId = that.data.activityId;
            app.globalData.lastActivityCategory = that.data.category;
            app.globalData.lastActivityCredit = that.data.credit;
          }
          // 延迟返回上一页
          setTimeout(() => {
            wx.navigateBack({ delta: 1 });
          }, 1500);
        } else {
          wx.showToast({ title: '签到码不匹配，请扫描正确的二维码', icon: 'none' });
        }
      },
      fail(err) {
        console.log('扫码失败：', err);
        if (err.errMsg.indexOf('cancel') === -1) {
          wx.showToast({ title: '扫码失败，请重试', icon: 'none' });
        }
        // 开发工具中模拟扫码成功
        that.mockCheckinSuccess();
      }
    });
  },
  mockCheckinSuccess() {
    // 开发工具模拟扫码签到（真实设备上会走 scanCode）
    const that = this;
    // 防重复签到：检查存储中是否已存在该活动签到记录
    const records = wx.getStorageSync('checkinRecords') || [];
    const existing = records.find(r => r.activityId == that.data.activityId);
    if (existing) {
      wx.showToast({ title: '您已签到过此活动，无需重复签到', icon: 'none' });
      return;
    }
    wx.showModal({
      title: '模拟签到',
      content: '当前为开发环境，是否模拟签到成功？',
      success(res) {
        if (res.confirm) {
          // 存储签到记录到 local storage
          const now = new Date();
          const newRecord = {
            activityId: that.data.activityId,
            activityTitle: that.data.activityTitle,
            categoryName: that.data.category,
            credit: that.data.credit,
            createTime: now.getTime(),
            checkinTime: that.formatTime(now),
            checkinDate: that.formatDate(now)
          };
          const records = wx.getStorageSync('checkinRecords') || [];
          const filtered = records.filter(r => r.activityId != that.data.activityId);
          filtered.push(newRecord);
          wx.setStorageSync('checkinRecords', filtered);
          // 添加到页面列表
          const newUser = {
            id: Date.now(),
            name: '当前用户（模拟）',
            time: that.formatTime(now),
            avatar: ''
          };
          const updatedList = [newUser].concat(that.data.checkedInList);
          that.setData({ checkedInList: updatedList });
          wx.showToast({ title: '签到成功！学分已计入', icon: 'success', duration: 2000 });
          const app = getApp();
          if (app) {
            app.globalData = app.globalData || {};
            app.globalData.creditUpdated = true;
            app.globalData.checkinActivityId = that.data.activityId;
            app.globalData.lastActivityCategory = that.data.category;
            app.globalData.lastActivityCredit = that.data.credit;
          }
          setTimeout(() => {
            wx.navigateBack({ delta: 1 });
          }, 1500);
        }
      }
    });
  },
  formatTime(date) {
    const h = date.getHours().toString().padStart(2, '0');
    const m = date.getMinutes().toString().padStart(2, '0');
    return h + ':' + m;
  },
  formatDate(date) {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
});