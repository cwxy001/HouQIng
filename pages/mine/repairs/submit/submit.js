const app = getApp();
Page({
  data: {
    repairTypes: ['水龙头漏水', '灯管损坏', '门锁坏了', '窗户破损', '家具损坏', '热水器故障', '其他'],
    typeIndex: 0,
    dormitory: '',
    description: '',
    images: []
  },
  onLoad() {
    if (!app.checkLoginSync()) return;
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo');
    if (userInfo && userInfo.dormitory) {
      this.setData({ dormitory: userInfo.dormitory });
    }
  },
  onTypeChange(e) { this.setData({ typeIndex: parseInt(e.detail.value) }); },
  onDormitoryInput(e) { this.setData({ dormitory: e.detail.value }); },
  onDescInput(e) { this.setData({ description: e.detail.value }); },
  onChooseImage() {
    const count = 6 - this.data.images.length;
    wx.chooseImage({ count, sizeType: ['compressed'], sourceType: ['album', 'camera'], success: (res) => {
      this.setData({ images: [...this.data.images, ...res.tempFilePaths] });
    }});
  },
  onDeleteImg(e) {
    const index = e.currentTarget.dataset.index;
    const images = [...this.data.images];
    images.splice(index, 1);
    this.setData({ images });
  },
  onSubmit() {
    if (!this.data.dormitory.trim()) { wx.showToast({ title: '请填宿舍位置', icon: 'none' }); return; }
    if (!this.data.description.trim()) { wx.showToast({ title: '请填写故障描述', icon: 'none' }); return; }
    const repair = {
      id: Date.now(),
      title: this.data.repairTypes[this.data.typeIndex],
      description: this.data.description,
      dormitory: this.data.dormitory,
      images: this.data.images,
      time: this.formatDate(new Date()),
      status: 'pending',
      statusText: '待处理'
    };
    // 存入本地存储
    let list = wx.getStorageSync('repairList') || [];
    list.unshift(repair);
    wx.setStorageSync('repairList', list);
    wx.showToast({ title: '报修提交成功', icon: 'success' });
    setTimeout(() => { wx.navigateBack(); }, 1500);
  },
  formatDate(date) {
    const y = date.getFullYear();
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const d = date.getDate().toString().padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
});