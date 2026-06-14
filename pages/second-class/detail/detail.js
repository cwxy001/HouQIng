const app = getApp();
Page({
  data: { detail: {} },
  onLoad(options) {
    // 从列表活动数据中获取真实信息
    const id = options.id || '1';
    // 从完整活动列表中找到对应信息
    var now = new Date();
    var fmt = function(d) { return (d.getMonth()+1) + '月' + d.getDate() + '日'; };
    var allActivities = [
      { id: 1, categoryName: '学术讲座', credit: 1, title: '人工智能前沿技术讲座', startTime: fmt(now) + ' 14:00-16:00', location: '逸夫楼报告厅', signedCount: 45, maxCount: 80, deadline: fmt(new Date(now-86400000)), status: 'open', organizer: '计算机学院', description: '本次讲座邀请到国内外知名人工智能专家，共同探讨AI技术的最新发展趋势和应用场景。主讲人：李明教授（清华大学）、张晓博士（Google AI）。欢迎各位同学积极参与！' },
      { id: 2, categoryName: '文体活动', credit: 0.5, title: '校园歌手大赛决赛', startTime: fmt(new Date(now+4*86400000)) + ' 18:30-21:00', location: '大学生活动中心', signedCount: 120, maxCount: 120, deadline: fmt(new Date(now+3*86400000)), status: 'open', organizer: '校学生会文艺部', description: '经过激烈海选，15名选手脱颖而出进入决赛！现场将有专业评委打分，评选冠亚季军及最佳人气奖。欢迎同学们前来观看，为你喜欢的选手加油助威！' },
      { id: 3, categoryName: '志愿服务', credit: 1, title: '图书馆志愿者招募', startTime: fmt(new Date(now-3*86400000)) + ' ~ ' + fmt(new Date(now+14*86400000)), location: '图书馆各楼层', signedCount: 15, maxCount: 30, deadline: fmt(new Date(now-5*86400000)), status: 'open', organizer: '图书馆学生管理委员会', description: '招募志愿者协助图书馆日常管理工作，包括图书整理、引导读者、维护秩序等。服务时间灵活，可根据个人课表自由选择时段。累计服务满20小时即可获得1学分。' },
      { id: 4, categoryName: '学术讲座', credit: 0.5, title: '职业规划分享会', startTime: fmt(new Date(now+2*86400000)) + ' 15:00-16:30', location: '教学楼A305', signedCount: 28, maxCount: 60, deadline: fmt(new Date(now+86400000)), status: 'open', organizer: '就业指导中心', description: '邀请知名校友分享求职经验和职业规划建议。内容包括：简历撰写技巧、面试准备方法、热门行业趋势分析。校友代表：张强（腾讯）、李娜（华为）、王涛（字节跳动）。' },
      { id: 5, categoryName: '学术讲座', credit: 1, title: '数学建模竞赛培训', startTime: fmt(new Date(now+5*86400000)) + ' 19:00-21:00', location: '教学楼B101', signedCount: 55, maxCount: 100, deadline: fmt(new Date(now+3*86400000)), status: 'open', organizer: '数学建模协会', description: '针对全国大学生数学建模竞赛的赛前培训。涵盖线性规划、微分方程、统计分析方法等核心建模技术。培训共计4次课程，全程参加可获得1学分。往届获奖团队将分享经验。' },
      { id: 6, categoryName: '文体活动', credit: 0.5, title: '宿舍美化大赛', startTime: fmt(new Date(now-2*86400000)) + ' 10:00', location: '各宿舍楼', signedCount: 200, maxCount: 500, deadline: fmt(new Date(now-4*86400000)), status: 'closed', organizer: '学生处宿管科', description: '一年一度的宿舍美化大赛评选开始啦！由评委团实地参观打分，评选出最有创意、最整洁的宿舍。获奖宿舍将获得精美奖品和奖状。' },
      { id: 7, categoryName: '志愿服务', credit: 1, title: '社区敬老院志愿服务', startTime: fmt(new Date(now-10*86400000)) + ' 09:00-12:00', location: '阳光敬老院', signedCount: 22, maxCount: 25, deadline: fmt(new Date(now-12*86400000)), status: 'closed', organizer: '青年志愿者协会', description: '组织学生志愿者前往阳光敬老院，为老人们送去关爱和温暖。活动内容包括：文艺表演、陪同聊天、生活照料、环境卫生打扫等。让我们一起用实际行动传承尊老爱幼的传统美德！' },
      { id: 8, categoryName: '文体活动', credit: 0.5, title: '校园马拉松', startTime: fmt(new Date(now+7*86400000)) + ' 07:30', location: '田径场起跑', signedCount: 350, maxCount: 400, deadline: fmt(new Date(now+5*86400000)), status: 'open', organizer: '体育部', description: '环校跑步路线约5公里，适合各水平跑者参加。完赛即可获得纪念奖牌和0.5学分，前50名有额外奖品。比赛当天设有补给站和医疗点，请穿着运动装备参加。重在参与，不追求速度！' },
      { id: 9, categoryName: '技能培训', credit: 0.5, title: 'Python编程工作坊', startTime: fmt(new Date(now+6*86400000)) + ' 18:30-20:30', location: '实验楼机房2', signedCount: 35, maxCount: 40, deadline: fmt(new Date(now+4*86400000)), status: 'open', organizer: 'IT技术协会', description: '面向零基础同学的Python入门工作坊。使用机房电脑，从安装开始一步步教。内容包括：变量与数据类型、条件判断、循环、函数基础、爬虫入门。学完会做一个简单的天气查询小工具。' },
      { id: 10, categoryName: '社会实践', credit: 1, title: '暑期三下乡活动', startTime: fmt(new Date(now+90*86400000)) + ' 08:00', location: '各服务点', signedCount: 85, maxCount: 120, deadline: fmt(new Date(now+80*86400000)), status: 'open', organizer: '校团委', description: '暑期"三下乡"社会实践活动是由校团委统一组织的品牌项目。活动为期一周，将组织同学到农村地区开展支教、科技支农、卫生宣传等志愿服务。期间食宿由学校统一安排，活动结束后可获得1学分及社会实践证明。名额有限，报名从速！' },
      { id: 11, categoryName: '科技创新', credit: 1, title: '计算机设计大赛', startTime: fmt(new Date(now+14*86400000)) + ' 10:00', location: '计算机中心312', signedCount: 18, maxCount: 50, deadline: fmt(new Date(now+10*86400000)), status: 'open', organizer: '计算机学院', description: '第二届校园计算机设计大赛开始报名！参赛作品类型不限：Web应用、小程序、桌面软件、AI模型、游戏开发、动画设计等均可。一等奖3000元+2学分，二等奖2000元+2学分，三等奖1000元+1学分。提供指导老师和技术支持。' },
      { id: 12, categoryName: '技能培训', credit: 1, title: '红十字急救培训', startTime: fmt(new Date(now+10*86400000)) + ' 14:00-17:00', location: '校医院培训室', signedCount: 42, maxCount: 50, deadline: fmt(new Date(now+8*86400000)), status: 'open', organizer: '校红十字会', description: '由专业救护培训师授课，学习心肺复苏（CPR）、外伤包扎、窒息处理、AED使用等急救技能。通过考核可获得红十字会认证证书！学分为1分，培训分两次进行，实操练习占主要时间。掌握这些技能说不定哪天就能救身边的人一命！' }
    ];
    let detail = allActivities.find(function(a) { return a.id == id; }) || {
      id: id,
      categoryName: '学术讲座',
      credit: 1,
      title: '活动详情',
      startTime: '待定',
      location: '待定',
      organizer: '未指定',
      description: '暂无详细介绍',
      signedCount: 0,
      maxCount: 100
    };
    // 检查该活动是否已签到过
    const records = wx.getStorageSync('checkinRecords') || [];
    const existingRecord = records.find(r => r.activityId == id);
    const checkedInTime = existingRecord ? existingRecord.checkinTime : '';
    this.setData({
      detail: {
        ...detail,
        signedCount: (detail.signedCount || 0) + (existingRecord ? 1 : 0),
        isCheckedIn: !!existingRecord,
        checkedInTime: checkedInTime,
        isSignedUp: false,
        isOrganizer: false
      }
    });
  },
  onShow() {
    // 从签到页返回后检测签到状态变化
    const app = getApp();
    if (app && app.globalData && app.globalData.creditUpdated) {
      const checkinId = app.globalData.checkinActivityId;
      if (checkinId && checkinId == this.data.detail.id) {
        const now = new Date();
        const h = now.getHours().toString().padStart(2, '0');
        const m = now.getMinutes().toString().padStart(2, '0');
        this.setData({
          'detail.isCheckedIn': true,
          'detail.checkedInTime': h + ':' + m
        });
      }
      // 清除标记，避免重复触发
      app.globalData.creditUpdated = false;
      app.globalData.checkinActivityId = '';
      app.globalData.creditDeducted = false;
    }
  },
  onSignUp() {
    if (!app.checkLoginSync()) return;
    const that = this;
    wx.showModal({
      title: '确认报名',
      content: '报名成功后请按时参加活动，现场需扫码签到。',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: '报名成功', icon: 'success' });
          that.setData({
            'detail.isSignedUp': true,
            'detail.signedCount': that.data.detail.signedCount + 1
          });
          // 同步更新学分统计（模拟）
          that.updateCreditStats();
        }
      }
    });
  },
  updateCreditStats() {
    // 模拟后端更新学分统计，通过全局事件通知 my-credit 页面刷新
    const app = getApp();
    if (app) {
      app.globalData = app.globalData || {};
      app.globalData.creditUpdated = true;
      app.globalData.lastActivityCredit = this.data.detail.credit;
      app.globalData.lastActivityCategory = this.data.detail.categoryName;
    }
  },
  onGoCheckin() {
    if (!app.checkLoginSync()) return;
    if (this.data.detail.isCheckedIn) {
      wx.showToast({ title: '您已签到，已获得学分', icon: 'none' });
      return;
    }
    const d = this.data.detail;
    wx.navigateTo({
      url: '/pages/second-class/checkin/checkin?id=' + d.id + '&title=' + encodeURIComponent(d.title) + '&category=' + encodeURIComponent(d.categoryName) + '&credit=' + d.credit
    });
  },
  onCheckOut() {
    if (!app.checkLoginSync()) return;
    if (!this.data.detail.isCheckedIn) {
      wx.showToast({ title: '尚未签到，无法签退', icon: 'none' });
      return;
    }
    const that = this;
    wx.showModal({
      title: '确认签退',
      content: '签退后将扣除本次活动的学分，确定要签退吗？',
      success(res) {
        if (res.confirm) {
          that.setData({
            'detail.isCheckedIn': false,
            'detail.checkedInTime': ''
          });
          // 从storage中移除该活动的签到记录
          const records = wx.getStorageSync('checkinRecords') || [];
          const filtered = records.filter(r => r.activityId != that.data.detail.id);
          wx.setStorageSync('checkinRecords', filtered);
          // 通知学分扣除
          const app = getApp();
          if (app) {
            app.globalData = app.globalData || {};
            app.globalData.creditUpdated = true;
            app.globalData.creditDeducted = true;
            app.globalData.lastActivityCredit = that.data.detail.credit;
            app.globalData.lastActivityCategory = that.data.detail.categoryName;
            app.globalData.checkinActivityId = that.data.detail.id;
          }
          wx.showToast({ title: '签退成功，学分已扣除', icon: 'success' });
        }
      }
    });
  },
  onShowOrganizerQR() {
    // 活动负责人显示签到二维码
    wx.showToast({ title: '签到二维码生成中...', icon: 'loading' });
    // 模拟生成二维码后跳转到一个展示页面
    setTimeout(() => {
      wx.showModal({
        title: '签到二维码',
        content: '请让参与者扫描此二维码进行签到\n活动：' + this.data.detail.title + '\n签到码：' + this.data.detail.id + '-SIGN-' + Date.now().toString(36).toUpperCase(),
        showCancel: false
      });
    }, 800);
  }
});