Page({
  data: {
    repairCategories: ['水龙头漏水', '灯管损坏', '门锁坏了', '窗户破损', '家具损坏', '热水器故障', '其他'],
    categoryIndex: 0,
    buildingList: ['1号楼', '2号楼', '3号楼', '4号楼', '5号楼', '6号楼', '7号楼', '8号楼'],
    buildingIndex: 2,
    roomNumber: '301',
    description: '',
    images: []
  },
  onLoad() {
    // 从用户信息读取宿舍楼和房间号（模拟从缓存读取）
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      const building = userInfo.building || '3号楼';
      const room = userInfo.room || '301';
      const bIdx = this.data.buildingList.indexOf(building);
      if (bIdx >= 0) this.setData({ buildingIndex: bIdx });
      this.setData({ roomNumber: room });
    }
  },
  onCategoryChange(e) {
    this.setData({ categoryIndex: parseInt(e.detail.value) });
  },
  onBuildingChange(e) {
    this.setData({ buildingIndex: parseInt(e.detail.value) });
  },
  onRoomInput(e) {
    this.setData({ roomNumber: e.detail.value });
  },
  onDescInput(e) {
    this.setData({ description: e.detail.value });
  },
  onChooseImage() {
    const that = this;
    const remain = 6 - that.data.images.length;
    wx.chooseImage({
      count: remain,
      sizeType: ['compressed'],
      sourceType: ['album', 'camera'],
      success(res) {
        const newImages = that.data.images.concat(res.tempFilePaths);
        that.setData({ images: newImages });
      }
    });
  },
  onRemoveImage(e) {
    const idx = e.currentTarget.dataset.index;
    const images = this.data.images.slice();
    images.splice(idx, 1);
    this.setData({ images });
  },
  onSubmit() {
    if (!this.data.description.trim()) {
      wx.showToast({ title: '请填写故障描述', icon: 'none' });
      return;
    }
    // 模拟提交
    wx.showLoading({ title: '提交中...' });
    const that = this;
    setTimeout(() => {
      wx.hideLoading();
      wx.showToast({ title: '报修提交成功', icon: 'success', duration: 1500 });
      // 存储报修记录（模拟后端存储）
      const newRepair = {
        id: Date.now(),
        title: that.data.repairCategories[that.data.categoryIndex],
        description: that.data.description,
        building: that.data.buildingList[that.data.buildingIndex],
        room: that.data.roomNumber,
        time: new Date().toISOString().slice(0, 10),
        status: 'pending',
        statusText: '待处理',
        reply: '',
        images: that.data.images
      };
      let repairs = wx.getStorageSync('repairs') || [];
      repairs.unshift(newRepair);
      wx.setStorageSync('repairs', repairs);
      // 通知上一页刷新
      setTimeout(() => {
        wx.navigateBack({ delta: 1 });
      }, 1500);
    }, 600);
  }
});