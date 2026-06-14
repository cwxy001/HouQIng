const app = getApp();
Page({
  data: {
    balance: 35.80,
    activeType: 'bath',
    scanning: false,
    devices: [],
    deviceConnected: false,
    connectedDeviceName: '',
    connectedDeviceId: '',
    temperature: 40,
    flowRate: 5,
    isUsing: false,
    currentAmount: 0,
    currentCost: 0,
    usageDuration: '00:00',
    timer: null
  },
  onUnload() { if (this.data.timer) clearInterval(this.data.timer); },
  onTypeChange(e) { this.setData({ activeType: e.currentTarget.dataset.type }); },
  onStartScan() {
    const type = this.data.activeType;
    this.setData({ scanning: true, devices: [] });
    // 模拟扫描到设备：洗澡水显示本楼层，饮用水显示两层共用
    setTimeout(() => {
      if (type === 'bath') {
        this.setData({ scanning: false, devices: [
          { deviceId: 'BATH-3F-001', name: '3号楼-3层-浴室热水器A', RSSI: -45, localName: 'BathWater-A' },
          { deviceId: 'BATH-3F-002', name: '3号楼-3层-浴室热水器B', RSSI: -58, localName: 'BathWater-B' }
        ]});
      } else {
        this.setData({ scanning: false, devices: [
          { deviceId: 'DRINK-3F4F-001', name: '3号楼-3-4F饮水机A（3层走廊）', RSSI: -42, localName: 'DrinkWater-A' },
          { deviceId: 'DRINK-3F4F-002', name: '3号楼-3-4F饮水机B（4层走廊）', RSSI: -65, localName: 'DrinkWater-B' }
        ]});
      }
    }, 2000);
  },
  onStopScan() { this.setData({ scanning: false }); },
  onConnectDevice(e) {
    if (!app.checkLoginSync()) return;
    const device = e.currentTarget.dataset.device;
    this.setData({ deviceConnected: true, connectedDeviceName: device.name, connectedDeviceId: device.deviceId, scanning: false });
    wx.showToast({ title: '连接成功', icon: 'success' });
  },
  onTempChange(e) { this.setData({ temperature: e.detail.value }); },
  onFlowChange(e) { this.setData({ flowRate: e.detail.value }); },
  onToggleWater() {
    if (!app.checkLoginSync()) return;
    if (this.data.isUsing) {
      if (this.data.timer) clearInterval(this.data.timer);
      wx.showToast({ title: `用水结束，费用${this.data.currentCost.toFixed(2)}元`, icon: 'none' });
      this.setData({ isUsing: false });
    } else {
      this.setData({ isUsing: true, currentAmount: 0, currentCost: 0, usageDuration: '00:00' });
      let s = 0;
      const timer = setInterval(() => {
        s++;
        const amount = s * 0.15;
        const mins = Math.floor(s/60), secs = s%60;
        this.setData({ currentAmount: amount, currentCost: amount * 0.05, usageDuration: `${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}` });
      }, 1000);
      this.setData({ timer });
    }
  },
  onDisconnect() { this.setData({ deviceConnected: false, isUsing: false }); if (this.data.timer) clearInterval(this.data.timer); },
  onRecharge() { wx.navigateTo({ url: '/pages/utility/index/index' }); },
  navigateToRecords() { if (!app.checkLoginSync()) return; wx.navigateTo({ url: '/pages/hot-water/records/records' }); }
});