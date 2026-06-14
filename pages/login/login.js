const app = getApp();

// 测试账号库
const testAccounts = {
  '2024001': { name: '张明', studentId: '2024001', password: 'zm0601', dormitory: '3号楼301', credit: 4.5, balance: 156.80, role: 'student', phone: '138****8888', avatar: '' },
  '2024002': { name: '李雨欣', studentId: '2024002', password: 'lyx0720', dormitory: '5号楼202', credit: 6.0, balance: 82.50, role: 'student', phone: '139****7777', avatar: '' },
  '2024003': { name: '王浩', studentId: '2024003', password: 'wh0315', dormitory: '3号楼305', credit: 2.0, balance: 11.30, role: 'student', phone: '137****6666', avatar: '' },
  '2024004': { name: '陈思琪', studentId: '2024004', password: 'csq1128', dormitory: '6号楼105', credit: 8.5, balance: 320.00, role: 'student', phone: '135****5555', avatar: '' },
  '2024005': { name: '赵磊', studentId: '2024005', password: 'zl0521', dormitory: '2号楼412', credit: 1.0, balance: 3.50, role: 'student', phone: '134****4444', avatar: '' },
  'admin001': { name: '刘管理员', studentId: 'admin001', password: 'admin123', dormitory: '3号楼', credit: 0, balance: 85.00, role: 'dorm_manager', phone: '136****0001', avatar: '' },
  'super001': { name: '系统管理员', studentId: 'super001', password: 'admin123', dormitory: '全校', credit: 0, balance: 200.00, role: 'super_admin', phone: '136****0000', avatar: '' }
};

Page({
  data: {
    step: 1,
    studentId: '',
    password: '',
    showHint: false,
    testAccounts: [
      '2024001 / zm0601 — 张明（学生·余额充裕）',
      '2024002 / lyx0720 — 李雨欣（学生·高学分）',
      '2024003 / wh0315 — 王浩（学生·余额不足·低学分）',
      '2024004 / csq1128 — 陈思琪（学生·余额多·学分高）',
      '2024005 / zl0521 — 赵磊（学生·余额极低·学分极少）',
      'admin001 / admin123 — 刘管理员（楼层管理员）',
      'super001 / admin123 — 系统管理员'
    ]
  },
  onStudentIdInput(e) { this.setData({ studentId: e.detail.value }); },
  onPasswordInput(e) { this.setData({ password: e.detail.value }); },
  onLogin() {
    if (!this.data.studentId.trim()) { wx.showToast({ title: '请输入学号', icon: 'none' }); return; }
    if (!this.data.password.trim()) { wx.showToast({ title: '请输入密码', icon: 'none' }); return; }

    var user = testAccounts[this.data.studentId.trim()];
    if (!user) {
      wx.showModal({
        title: '学号不存在',
        content: '输入学号不存在，请使用以下测试账号：\n\n学生账号：2024001 / 2024002 / 2024003 / 2024004 / 2024005\nadmin001（楼层管理员）\nsuper001（系统管理员）',
        showCancel: false,
        confirmText: '知道了'
      });
      return;
    }
    if (this.data.password.trim() !== user.password) {
      wx.showToast({ title: '密码错误，请重试', icon: 'none' });
      return;
    }

    wx.showLoading({ title: '登录中...' });
    setTimeout(function() {
      wx.hideLoading();
      app.setLoginInfo('mock-token-xxx', user);
      // 清空旧数据，初始化新测试数据
      that.initTestData(user);
      wx.showToast({ title: '登录成功', icon: 'success' });
      setTimeout(function() {
        if (user.role !== 'student') {
          wx.navigateTo({ url: '/pages/admin/admin' });
        } else {
          wx.switchTab({ url: '/pages/index/index' });
        }
      }, 1000);
    }, 800);
  },

  // 登录时初始化该账号的测试数据
  initTestData(user) {
    // 论坛数据（共享数据，只在首次登录时初始化）
    if (!wx.getStorageSync('forumPosts')) {
      wx.setStorageSync('forumPosts', getForumPosts());
    }
    // 公共资源（共享数据，只在首次登录时初始化）
    if (!wx.getStorageSync('resourceData')) {
      wx.setStorageSync('resourceData', getResourceData());
    }
    // 水电余额（每个账号独立，始终覆盖）
    const utilityMap = {
      '2024001': { light: 25.50, ac: 15.20, water: 8.30, meal: 56.00 },
      '2024002': { light: 18.00, ac: 12.50, water: 6.00, meal: 45.00 },
      '2024003': { light: 5.50, ac: 3.20, water: 1.80, meal: 0.80 },
      '2024004': { light: 45.00, ac: 28.00, water: 22.50, meal: 224.50 },
      '2024005': { light: 0.50, ac: 1.00, water: 1.50, meal: 0.50 },
      'admin001': { light: 0, ac: 0, water: 0, meal: 85.00 },
      'super001': { light: 50.00, ac: 50.00, water: 50.00, meal: 50.00 }
    };
    const utilData = utilityMap[user.studentId] || { light: 25.50, ac: 15.20, water: 8.30, meal: 56.00 };
    wx.setStorageSync('utilityBalance', utilData);
    wx.setStorageSync('mealBalance', utilData.meal);
    // 签到记录（每个账号独立，始终覆盖）
    wx.setStorageSync('checkinRecords', getCheckinRecords(user.studentId));
    // 更新 globalData 的余额
    app.globalData.userInfo = user;
  },

  onWxLogin() {
    var that = this;
    wx.showLoading({ title: '授权中...' });
    setTimeout(function() {
      wx.hideLoading();
      var user = testAccounts['2024001'];
      app.setLoginInfo('mock-wx-token', user);
      that.initTestData(user);
      wx.showToast({ title: '登录成功', icon: 'success' });
      setTimeout(function() {
        wx.switchTab({ url: '/pages/index/index' });
      }, 1000);
    }, 800);
  },
  onGetPhoneNumber(e) { this.onWxLogin(); },
  onShowHint() {
    this.setData({ showHint: !this.data.showHint });
  },
  onQuickFill(e) {
    var text = e.currentTarget.dataset.account;
    var parts = text.split(' / ');
    var sid = parts[0];
    var pwd = parts[1].split(' — ')[0];
    this.setData({ studentId: sid, password: pwd, showHint: false });
  }
});

// ========== 测试数据生成 ==========

function getForumPosts() {
  return [
    { id: 1, username: '张明', isAnonymous: false, avatar: '', sectionName: '后勤反馈', createTime: '3小时前', title: '3号宿舍楼热水不够热', summary: '最近一周3号楼的热水温度不稳定...', content: '最近一周3号楼的热水温度不稳定，有时候甚至放出冷水。希望后勤部门能够尽快派人检修。这已经不是第一次出现了，上个月也出现过类似问题。', images: [], likeCount: 23, commentCount: 8, likedByMe: false },
    { id: 2, username: '', isAnonymous: true, avatar: '', sectionName: '二手交易', createTime: '6小时前', title: '出9成新考研数学全书', summary: '几乎全新，只看了前两章，50块出', content: '几乎全新，只看了前两章，50块出，需要的联系QQ 123456。只看了前两章就放弃考研了，书很新。', images: [], likeCount: 5, commentCount: 3, likedByMe: false },
    { id: 3, username: '李雨欣', isAnonymous: false, avatar: '', sectionName: '校园生活', createTime: '昨天 14:30', title: '图书馆开放时间调整通知', summary: '即日起图书馆闭馆时间调整为22:00...', content: '即日起，图书馆闭馆时间调整为22:00，请同学们合理安排学习时间。周末开放时间不变（8:00-22:00）。节假日另行通知。', images: [], likeCount: 156, commentCount: 24, likedByMe: false },
    { id: 4, username: '王浩', isAnonymous: false, avatar: '', sectionName: '失物招领', createTime: '昨天 09:15', title: '在逸夫楼捡到一副AirPods', summary: '白色外壳，放在309教室第三排...', content: '今天上午第二节下课后在逸夫楼309教室第三排捡到的。白色硅胶壳，成色较新。请失主尽快联系我认领，需要说出序列号或特征确认身份。', images: [], likeCount: 12, commentCount: 5, likedByMe: false },
    { id: 5, username: '陈思琪', isAnonymous: false, avatar: '', sectionName: '学习交流', createTime: '2天前', title: '分享一份高数期末复习资料', summary: '整理了历年真题和考点分析...', content: '整理了近3年的高数期末考试真题，包含解析和考点分析。有需要的同学留言邮箱地址，我统一发。\n\n内容包括：\n1. 极限与连续\n2. 导数与微分\n3. 不定积分\n4. 定积分应用', images: [], likeCount: 287, commentCount: 102, likedByMe: false },
    { id: 6, username: '', isAnonymous: true, avatar: '', sectionName: '后勤反馈', createTime: '3天前', title: '食堂一楼麻辣烫窗口卫生差', summary: '碗筷没洗干净，建议增加消毒...', content: '食堂一楼麻辣烫窗口的碗筷经常没洗干净，上面还有油渍。希望后勤能要求窗口增加消毒程序，或者换上一次性餐具。同学们交了伙食费应该有更好的体验。', images: [], likeCount: 89, commentCount: 15, likedByMe: false },
    { id: 7, username: '赵磊', isAnonymous: false, avatar: '', sectionName: '二手交易', createTime: '4天前', title: '便宜出售台式电脑显示器', summary: '24寸1080p 60Hz，200块...', content: '去年买的，用了不到一年，因为换了新显示器所以出掉。24寸1080p 60Hz，无坏点无划痕，带HDMI线和电源线。自取200块，地址3号楼下。', images: [], likeCount: 18, commentCount: 7, likedByMe: false },
    { id: 8, username: '张明', isAnonymous: false, avatar: '', sectionName: '校园生活', createTime: '5天前', title: '元旦晚会节目招募！', summary: '校学生会招募元旦晚会表演者...', content: '校学生会现面向全校招募2025元旦晚会表演者！\n\n招募类型：\n- 歌唱类（独唱、合唱）\n- 舞蹈类（民族舞、街舞等）\n- 乐器类\n- 语言类（相声、小品）\n- 魔术、杂技等\n\n报名截止：12月25日\n报名方式：关注「校学生会」公众号', images: [], likeCount: 341, commentCount: 56, likedByMe: false }
  ];
}

function getCheckinRecords(studentId) {
  const now = new Date();
  const fmt = function(d) {
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  };
  const base = {
    '2024001': [
      { activityId: 1, activityTitle: '人工智能前沿技术讲座', categoryName: '学术讲座', credit: 1, checkinDate: fmt(now), checkinTime: '14:02' },
      { activityId: 4, activityTitle: '职业规划分享会', categoryName: '学术讲座', credit: 0.5, checkinDate: fmt(new Date(now-3*86400000)), checkinTime: '15:30' },
      { activityId: 6, activityTitle: '宿舍美化大赛', categoryName: '文体活动', credit: 0.5, checkinDate: fmt(new Date(now-5*86400000)), checkinTime: '10:00' },
      { activityId: 7, activityTitle: '社区敬老院志愿服务', categoryName: '志愿服务', credit: 1, checkinDate: fmt(new Date(now-7*86400000)), checkinTime: '09:00' },
      { activityId: 9, activityTitle: 'Python编程工作坊', categoryName: '技能培训', credit: 0.5, checkinDate: fmt(new Date(now-10*86400000)), checkinTime: '18:30' },
      { activityId: 10, activityTitle: '暑期三下乡活动', categoryName: '社会实践', credit: 1, checkinDate: fmt(new Date(now-14*86400000)), checkinTime: '08:00' }
    ],
    '2024002': [
      { activityId: 1, activityTitle: '人工智能前沿技术讲座', categoryName: '学术讲座', credit: 1, checkinDate: fmt(now), checkinTime: '14:05' },
      { activityId: 5, activityTitle: '数学建模竞赛培训', categoryName: '学术讲座', credit: 1, checkinDate: fmt(new Date(now-2*86400000)), checkinTime: '19:00' },
      { activityId: 2, activityTitle: '校园歌手大赛决赛', categoryName: '文体活动', credit: 0.5, checkinDate: fmt(new Date(now-4*86400000)), checkinTime: '19:30' },
      { activityId: 8, activityTitle: '校园马拉松', categoryName: '文体活动', credit: 0.5, checkinDate: fmt(new Date(now-6*86400000)), checkinTime: '07:30' },
      { activityId: 11, activityTitle: '计算机设计大赛', categoryName: '科技创新', credit: 1, checkinDate: fmt(new Date(now-12*86400000)), checkinTime: '10:00' },
      { activityId: 7, activityTitle: '社区敬老院志愿服务', categoryName: '志愿服务', credit: 1, checkinDate: fmt(new Date(now-7*86400000)), checkinTime: '09:10' },
      { activityId: 12, activityTitle: '红十字急救培训', categoryName: '技能培训', credit: 1, checkinDate: fmt(new Date(now-15*86400000)), checkinTime: '14:00' }
    ],
    '2024003': [
      { activityId: 1, activityTitle: '人工智能前沿技术讲座', categoryName: '学术讲座', credit: 1, checkinDate: fmt(now), checkinTime: '14:10' },
      { activityId: 6, activityTitle: '宿舍美化大赛', categoryName: '文体活动', credit: 0.5, checkinDate: fmt(new Date(now-5*86400000)), checkinTime: '10:15' },
      { activityId: 12, activityTitle: '红十字急救培训', categoryName: '技能培训', credit: 0.5, checkinDate: fmt(new Date(now-15*86400000)), checkinTime: '14:30' }
    ],
    '2024004': [
      { activityId: 5, activityTitle: '数学建模竞赛培训', categoryName: '学术讲座', credit: 1, checkinDate: fmt(new Date(now-2*86400000)), checkinTime: '19:00' },
      { activityId: 1, activityTitle: '人工智能前沿技术讲座', categoryName: '学术讲座', credit: 1, checkinDate: fmt(now), checkinTime: '14:00' },
      { activityId: 2, activityTitle: '校园歌手大赛决赛', categoryName: '文体活动', credit: 0.5, checkinDate: fmt(new Date(now-4*86400000)), checkinTime: '19:30' },
      { activityId: 8, activityTitle: '校园马拉松', categoryName: '文体活动', credit: 0.5, checkinDate: fmt(new Date(now-6*86400000)), checkinTime: '07:30' },
      { activityId: 3, activityTitle: '图书馆志愿者招募', categoryName: '志愿服务', credit: 1, checkinDate: fmt(new Date(now-8*86400000)), checkinTime: '08:00' },
      { activityId: 7, activityTitle: '社区敬老院志愿服务', categoryName: '志愿服务', credit: 1, checkinDate: fmt(new Date(now-7*86400000)), checkinTime: '09:00' },
      { activityId: 10, activityTitle: '暑期三下乡活动', categoryName: '社会实践', credit: 1, checkinDate: fmt(new Date(now-14*86400000)), checkinTime: '08:00' },
      { activityId: 11, activityTitle: '计算机设计大赛', categoryName: '科技创新', credit: 1, checkinDate: fmt(new Date(now-12*86400000)), checkinTime: '10:00' },
      { activityId: 9, activityTitle: 'Python编程工作坊', categoryName: '技能培训', credit: 0.5, checkinDate: fmt(new Date(now-10*86400000)), checkinTime: '18:30' },
      { activityId: 12, activityTitle: '红十字急救培训', categoryName: '技能培训', credit: 1, checkinDate: fmt(new Date(now-15*86400000)), checkinTime: '14:00' }
    ],
    '2024005': [
      { activityId: 1, activityTitle: '人工智能前沿技术讲座', categoryName: '学术讲座', credit: 1, checkinDate: fmt(now), checkinTime: '14:15' }
    ]
  };
  return base[studentId] || [];
}

function getResourceData() {
  var now = Date.now();
  return {
    '1F': { washers: [
      { id: 1, name: '洗衣机 #01', type: 'washer', location: '1F东侧水房', status: 'IDLE', modes: [{name:'标准洗',price:2,duration:35,icon:'🧺'},{name:'快速洗',price:1,duration:15,icon:'⚡'},{name:'大件洗',price:3,duration:50,icon:'🛏️'}], startedAt: 0, durationSeconds: 0 },
      { id: 2, name: '洗衣机 #02', type: 'washer', location: '1F东侧水房', status: 'IDLE', startedAt: 0, durationSeconds: 0 }
    ], dryers: [
      { id: 3, name: '烘干机 #01', type: 'dryer', location: '1F东侧水房', status: 'IDLE', modes: [{name:'标准烘',price:3,duration:45,icon:'🌤️'},{name:'强力烘',price:4,duration:60,icon:'🔥'}], startedAt: 0, durationSeconds: 0 }
    ], hairDryers: [] },
    '2F': { washers: [], dryers: [], hairDryers: [
      { id: 4, name: '吹风机 #01', type: 'hair_dryer', location: '2F入口处', status: 'IDLE', modes: [{name:'按次使用',price:0.5,duration:3,icon:'💨'}], startedAt: 0, durationSeconds: 0 },
      { id: 5, name: '吹风机 #02', type: 'hair_dryer', location: '2F入口处', status: 'IDLE', startedAt: 0, durationSeconds: 0 }
    ]},
    '3F': { washers: [
      { id: 6, name: '洗衣机 #03', type: 'washer', location: '3F东侧水房', status: 'IN_USE', modes: [{name:'标准洗',price:2,duration:35,icon:'🧺'},{name:'快速洗',price:1,duration:15,icon:'⚡'},{name:'大件洗',price:3,duration:50,icon:'🛏️'}], startedAt: now - 10 * 60000, durationSeconds: 35 * 60 }
    ], dryers: [], hairDryers: [
      { id: 7, name: '吹风机 #01', type: 'hair_dryer', location: '3F入口处', status: 'FAULT', modes: [{name:'按次使用',price:0.5,duration:3,icon:'💨'}], startedAt: 0, durationSeconds: 0 },
      { id: 8, name: '吹风机 #02', type: 'hair_dryer', location: '3F入口处', status: 'IDLE', startedAt: 0, durationSeconds: 0 }
    ]},
    '4F': { washers: [], dryers: [], hairDryers: [
      { id: 9, name: '吹风机 #01', type: 'hair_dryer', location: '4F入口处', status: 'IDLE', modes: [{name:'按次使用',price:0.5,duration:3,icon:'💨'}], startedAt: 0, durationSeconds: 0 },
      { id: 10, name: '吹风机 #02', type: 'hair_dryer', location: '4F入口处', status: 'IN_USE', startedAt: now - 30 * 60000, durationSeconds: 3 * 60 }
    ]},
    '5F': { washers: [
      { id: 11, name: '洗衣机 #04', type: 'washer', location: '5F东侧水房', status: 'IN_USE', modes: [{name:'标准洗',price:2,duration:35,icon:'🧺'},{name:'快速洗',price:1,duration:15,icon:'⚡'},{name:'大件洗',price:3,duration:50,icon:'🛏️'}], startedAt: now - 5 * 60000, durationSeconds: 20 * 60 }
    ], dryers: [
      { id: 12, name: '烘干机 #02', type: 'dryer', location: '5F东侧水房', status: 'IDLE', modes: [{name:'标准烘',price:3,duration:45,icon:'🌤️'},{name:'强力烘',price:4,duration:60,icon:'🔥'}], startedAt: 0, durationSeconds: 0 }
    ], hairDryers: [] },
    '6F': { washers: [], dryers: [], hairDryers: [
      { id: 13, name: '吹风机 #01', type: 'hair_dryer', location: '6F入口处', status: 'IDLE', modes: [{name:'按次使用',price:0.5,duration:3,icon:'💨'}], startedAt: 0, durationSeconds: 0 },
      { id: 14, name: '吹风机 #02', type: 'hair_dryer', location: '6F入口处', status: 'FAULT', startedAt: 0, durationSeconds: 0 }
    ]}
  };
}