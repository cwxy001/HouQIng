const util = require('../../../utils/util');
Page({
  data: {
    semester: '',
    exams: []
  },
  onLoad() {
    this.setData({
      semester: util.getCurrentSemester().label,
      exams: [
        { id: 1, subject: '高等数学（上）', type: '期末考试', date: '2025-01-10', time: '09:00-11:00', location: '教一楼 201教室', seatNo: 'A03-12', examNo: '202401010012' },
        { id: 2, subject: '大学英语（一）', type: '期末考试', date: '2025-01-12', time: '14:00-16:00', location: '教二楼 305教室', seatNo: 'B05-08', examNo: '202401020045' },
        { id: 3, subject: '线性代数', type: '期末考试', date: '2025-01-15', time: '09:00-11:00', location: '教三楼 102教室', seatNo: 'C01-22', examNo: '202401030022', note: '允许带计算器' }
      ]
    });
  }
});