const util = require('../../utils/util');
Page({
  data: {
    currentWeek: 1,
    currentWeekLabel: '第1周',
    weekDateRange: '',
    weekDays: [],
    courseMap: {}
  },
  onLoad() { this.buildWeekDays(); this.loadCourses(); },
  buildWeekDays() {
    const { start } = util.getCurrentWeekRange();
    const names = ['一', '二', '三', '四', '五', '六', '日'];
    const days = names.map((name, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return { name: name, date: date.getDate() + '/' + (date.getMonth()+1), key: 'day'+i };
    });
    this.setData({ weekDays: days, weekDateRange: `${start.getMonth()+1}/${start.getDate()}-${new Date(start.getTime()+6*86400000).getMonth()+1}/${new Date(start.getTime()+6*86400000).getDate()}` });
  },
  loadCourses() {
    const colors = ['#1E90FF','#10b981','#f59e0b','#6366f1','#ef4444','#ec4899'];
    const mock = {
      '0-1': { name: '高等数学', room: '教1-201', color: colors[0] },
      '0-2': { name: '高等数学', room: '教1-201', color: colors[0] },
      '1-3': { name: '大学英语', room: '教2-305', color: colors[1] },
      '1-4': { name: '大学英语', room: '教2-305', color: colors[1] },
      '2-1': { name: '线性代数', room: '教3-102', color: colors[2] },
      '2-2': { name: '线性代数', room: '教3-102', color: colors[2] },
      '3-5': { name: '程序设计', room: '计科楼401', color: colors[3] },
      '3-6': { name: '程序设计', room: '计科楼401', color: colors[3] },
      '4-3': { name: '体育', room: '体育馆', color: colors[4] },
      '4-4': { name: '体育', room: '体育馆', color: colors[4] },
      '1-10': { name: '通识选修课', room: '教2-101', color: colors[5] },
      '1-11': { name: '通识选修课', room: '教2-101', color: colors[5] },
      '3-12': { name: '晚自习', room: '计科楼401', color: '#8b5cf6' }
    };
    this.setData({ courseMap: mock });
  },
  prevWeek() { if (this.data.currentWeek <= 1) return; this.setData({ currentWeek: this.data.currentWeek - 1 }); },
  nextWeek() { if (this.data.currentWeek >= 20) return; this.setData({ currentWeek: this.data.currentWeek + 1 }); },
  onCourseTap(e) { const course = e.currentTarget.dataset.course; wx.showModal({ title: course.name, content: `地点: ${course.room}\n教师: ${course.teacher || '未知'}` }); },
  navigateToEmptyRoom() { if (!getApp().checkLoginSync()) return; wx.navigateTo({ url: '/pages/course/empty-room/empty-room' }); },
  navigateToExam() { if (!getApp().checkLoginSync()) return; wx.navigateTo({ url: '/pages/course/exam/exam' }); },
  onImportCourse() { wx.showActionSheet({ itemList: ['手动输入', '拍照识别', '教务系统导入(预留)'], success: (res) => { wx.showToast({ title: '导入功能开发中', icon: 'none' }); } }); }
});