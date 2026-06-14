const app = getApp();
Page({
  data: {
    buildingName: '3号宿舍楼',
    currentFloor: '1F',
    statusText: { IDLE: '空闲', IN_USE: '使用中', FAULT: '故障' },
    washerList: [],
    dryerList: [],
    hairDryerList: [],
    showModal: false,
    selectedResource: null,
    selectedMode: undefined,
    hairDryerCount: 1,
    timer: null,
    finishedDevices: {}
  },

  washerModes: [
    { name: '标准洗', price: 2, duration: 35, icon: '🧺' },
    { name: '快速洗', price: 1, duration: 15, icon: '⚡' },
    { name: '大件洗', price: 3, duration: 50, icon: '🛏️' }
  ],
  dryerModes: [
    { name: '标准烘', price: 3, duration: 45, icon: '🌤️' },
    { name: '强力烘', price: 4, duration: 60, icon: '🔥' }
  ],
  hairDryerModes: [
    { name: '按次使用', price: 0.5, duration: 3, icon: '💨' }
  ],

  onLoad() { this.initData(); this.loadCurrentFloor(); this.ensureTimer(); },
  onUnload() { if (this._timer) clearInterval(this._timer); },
  onShow() { this.loadCurrentFloor(); this.ensureTimer(); },
  onHide() {
    if (this._timer) { clearInterval(this._timer); this._timer = null; }
  },

  // ---------- 初始化 ----------
  initData() {
    // 仅首次由 login.js 初始化，这里只做兜底展示（不写入 storage）
    if (!wx.getStorageSync('resourceData')) {
      // 使用临时数据展示，不持久化
      this._fallbackData = this.getDefaultData();
    }
  },

  getDefaultData() {
    var wm = this.washerModes, dm = this.dryerModes, hm = this.hairDryerModes;
    var now = Date.now();
    return {
      '1F': { washers: [
        { id: 1, name: '洗衣机 #01', type: 'washer', location: '1F东侧水房', status: 'IDLE', modes: wm, startedAt: 0, durationSeconds: 0 },
        { id: 2, name: '洗衣机 #02', type: 'washer', location: '1F东侧水房', status: 'IN_USE', modes: wm, startedAt: now, durationSeconds: 15 * 60 }
      ], dryers: [
        { id: 3, name: '烘干机 #01', type: 'dryer', location: '1F东侧水房', status: 'IDLE', modes: dm, startedAt: 0, durationSeconds: 0 }
      ], hairDryers: [] },
      '2F': { washers: [], dryers: [], hairDryers: [
        { id: 4, name: '吹风机 #01', type: 'hair_dryer', location: '2F入口处', status: 'IDLE', modes: hm, startedAt: 0, durationSeconds: 0 },
        { id: 5, name: '吹风机 #02', type: 'hair_dryer', location: '2F入口处', status: 'IDLE', modes: hm, startedAt: 0, durationSeconds: 0 }
      ]},
      '3F': { washers: [
        { id: 6, name: '洗衣机 #03', type: 'washer', location: '3F东侧水房', status: 'IDLE', modes: wm, startedAt: 0, durationSeconds: 0 }
      ], dryers: [], hairDryers: [
        { id: 7, name: '吹风机 #01', type: 'hair_dryer', location: '3F入口处', status: 'FAULT', modes: hm, startedAt: 0, durationSeconds: 0 },
        { id: 8, name: '吹风机 #02', type: 'hair_dryer', location: '3F入口处', status: 'IDLE', modes: hm, startedAt: 0, durationSeconds: 0 }
      ]},
      '4F': { washers: [], dryers: [], hairDryers: [
        { id: 9, name: '吹风机 #01', type: 'hair_dryer', location: '4F入口处', status: 'IDLE', modes: hm, startedAt: 0, durationSeconds: 0 },
        { id: 10, name: '吹风机 #02', type: 'hair_dryer', location: '4F入口处', status: 'IDLE', modes: hm, startedAt: 0, durationSeconds: 0 }
      ]},
      '5F': { washers: [
        { id: 11, name: '洗衣机 #04', type: 'washer', location: '5F东侧水房', status: 'IN_USE', modes: wm, startedAt: now - 5 * 60000, durationSeconds: 20 * 60 }
      ], dryers: [
        { id: 12, name: '烘干机 #02', type: 'dryer', location: '5F东侧水房', status: 'IDLE', modes: dm, startedAt: 0, durationSeconds: 0 }
      ], hairDryers: [] },
      '6F': { washers: [], dryers: [], hairDryers: [
        { id: 13, name: '吹风机 #01', type: 'hair_dryer', location: '6F入口处', status: 'IDLE', modes: hm, startedAt: 0, durationSeconds: 0 },
        { id: 14, name: '吹风机 #02', type: 'hair_dryer', location: '6F入口处', status: 'IN_USE', modes: hm, startedAt: now - 30000, durationSeconds: 2 * 60 }
      ]}
    };
  },

  // ---------- 计算实时剩余秒数 ----------
  calcRemaining(dev) {
    if (dev.status !== 'IN_USE' || !dev.startedAt) return 0;
    var elapsed = Math.floor((Date.now() - dev.startedAt) / 1000);
    return Math.max(0, (dev.durationSeconds || 0) - elapsed);
  },

  // ---------- 加载当前楼层（附计算实时剩余时间）----------
  loadCurrentFloor() {
    var data = wx.getStorageSync('resourceData') || this._fallbackData || {};
    var floor = this.data.currentFloor;
    var f = data[floor] || { washers: [], dryers: [], hairDryers: [] };
    // 注入实时 remainingSeconds
    var inject = function(list) {
      if (!list) return [];
      return list.map(function(d) {
        d.remainingSeconds = this.calcRemaining(d);
        // 时间到了自动变 IDLE
        if (d.status === 'IN_USE' && d.remainingSeconds <= 0) {
          d.status = 'IDLE';
        }
        return d;
      }.bind(this));
    }.bind(this);
    this.setData({
      washerList: inject(f.washers),
      dryerList: inject(f.dryers),
      hairDryerList: inject(f.hairDryers)
    });
  },

  // ---------- 定时器：只刷新显示，不做递减 ----------
  ensureTimer() {
    if (this._timer) return;
    this._timer = setInterval(function() { this.refreshDisplay(); }.bind(this), 1000);
  },

  refreshDisplay() {
    var floors = ['1F','2F','3F','4F','5F','6F'];
    var data = wx.getStorageSync('resourceData') || this._fallbackData || {};
    var finishedIds = this.data.finishedDevices || {};
    var anyCompleted = false;

    floors.forEach(function(floor) {
      var f = data[floor];
      if (!f) return;
      ['washers','dryers','hairDryers'].forEach(function(cat) {
        var list = f[cat];
        if (!list) return;
        list.forEach(function(dev) {
          if (dev.status === 'IN_USE') {
            var remaining = this.calcRemaining(dev);
            if (remaining <= 0) {
              dev.status = 'IDLE';
              anyCompleted = true;
              wx.setStorageSync('resourceData', data);
              if (floor === this.data.currentFloor && !finishedIds[dev.id]) {
                finishedIds[dev.id] = true;
                wx.showToast({ title: dev.name + ' 已完成使用', icon: 'success', duration: 2000 });
              }
            }
          }
        }.bind(this));
      }.bind(this));
    }.bind(this));

    if (anyCompleted) {
      this.setData({ finishedDevices: finishedIds });
    }
    // 每次刷新当前楼层显示
    this.loadCurrentFloor();
  },

  // ---------- 楼层切换 ----------
  onFloorChange(e) {
    this.setData({ currentFloor: e.currentTarget.dataset.floor });
    this.loadCurrentFloor();
  },

  // ---------- 弹窗 ----------
  onResourceTap(e) {
    var res = e.currentTarget.dataset.resource;
    // 计算实时剩余时间用于弹窗显示
    res.remainingSeconds = this.calcRemaining(res);
    this.setData({
      showModal: true,
      selectedResource: res,
      selectedMode: undefined,
      hairDryerCount: 1
    });
  },

  onCloseModal() { this.setData({ showModal: false, selectedMode: undefined }); },
  onModeSelect(e) { this.setData({ selectedMode: e.currentTarget.dataset.index }); },
  onDurationAdd() { this.setData({ hairDryerCount: this.data.hairDryerCount + 1 }); },
  onDurationReduce() {
    if (this.data.hairDryerCount > 1) this.setData({ hairDryerCount: this.data.hairDryerCount - 1 });
  },

  // ---------- 开始使用：记录时间戳 ----------
  onStartUse() {
    if (!app.checkLoginSync()) return;
    var res = this.data.selectedResource;
    var modeIndex = this.data.selectedMode;
    var mode = res.modes[modeIndex];
    var totalMinutes = mode.duration;
    if (res.type === 'hair_dryer') {
      totalMinutes = mode.duration * this.data.hairDryerCount;
    }
    var content = '确认使用「' + mode.name + '」';
    if (res.type === 'hair_dryer') {
      content += this.data.hairDryerCount + '次，共计' + (this.data.hairDryerCount * mode.price) + '元，' + totalMinutes + '分钟，是否开始？';
    } else {
      content += '（' + mode.price + '元/' + mode.duration + '分钟），是否开始？';
    }

    var that = this;
    wx.showModal({
      title: '确认使用',
      content: content,
      success: function(r) {
        if (r.confirm) {
          that.startDevice(res.id, res.type, totalMinutes * 60);
          wx.showToast({ title: '启动成功，倒计时 ' + totalMinutes + ' 分钟', icon: 'success' });
          that.onCloseModal();
          that.ensureTimer();
        }
      }
    });
  },

  startDevice(devId, type, totalSeconds) {
    var data = wx.getStorageSync('resourceData') || this._fallbackData || {};
    var floor = this.data.currentFloor;
    var cat = type === 'washer' ? 'washers' : type === 'dryer' ? 'dryers' : 'hairDryers';
    var list = data[floor] && data[floor][cat];
    if (!list) return;
    var now = Date.now();
    list.forEach(function(d) {
      if (d.id === devId) {
        d.status = 'IN_USE';
        d.startedAt = now;
        d.durationSeconds = totalSeconds;
      }
    });
    wx.setStorageSync('resourceData', data);
    var finished = this.data.finishedDevices || {};
    delete finished[devId];
    this.setData({ finishedDevices: finished });
    this.loadCurrentFloor();
  },

  // ---------- 故障申报 ----------
  onReportFault() {
    if (!app.checkLoginSync()) return;
    var res = this.data.selectedResource;
    var that = this;
    wx.showModal({
      title: '故障申报',
      content: '确认申报「' + res.name + '」故障？',
      success: function(r) {
        if (r.confirm) {
          var data = wx.getStorageSync('resourceData') || that._fallbackData || {};
          var floor = that.data.currentFloor;
          var cat = res.type === 'washer' ? 'washers' : res.type === 'dryer' ? 'dryers' : 'hairDryers';
          var list = data[floor] && data[floor][cat];
          if (list) {
            list.forEach(function(d) {
              if (d.id === res.id) { d.status = 'FAULT'; d.startedAt = 0; d.durationSeconds = 0; }
            });
          }
          wx.setStorageSync('resourceData', data);
          wx.showToast({ title: '申报成功', icon: 'success' });
          that.onCloseModal();
          that.loadCurrentFloor();
        }
      }
    });
  }
});