// 全局配置
const config = {
  // API 基础地址（开发环境）
  baseUrl: 'https://api.campus.example.com',

  // 超时时间（毫秒）
  timeout: 15000,

  // 蓝牙配置
  bluetooth: {
    serviceId: '0000FFF0-0000-1000-8000-00805F9B34FB',
    characteristicId: '0000FFF1-0000-1000-8000-00805F9B34FB',
    scanTimeout: 10000
  },

  // 第二课堂学分类别
  creditCategories: [
    { id: 1, name: '学术讲座', icon: '📚', required: 2 },
    { id: 2, name: '文体活动', icon: '🎨', required: 2 },
    { id: 3, name: '志愿服务', icon: '🤝', required: 2 },
    { id: 4, name: '社会实践', icon: '🏃', required: 2 },
    { id: 5, name: '科技创新', icon: '💡', required: 2 },
    { id: 6, name: '技能培训', icon: '🔧', required: 1 }
  ],

  // 论坛板块
  forumSections: [
    { id: 1, name: '后勤反馈', icon: '🏠', desc: '报修、投诉、建议' },
    { id: 2, name: '失物招领', icon: '🔍', desc: '丢了东西？来这里看看' },
    { id: 3, name: '二手交易', icon: '💱', desc: '闲置转卖，物尽其用' },
    { id: 4, name: '校园生活', icon: '☕', desc: '分享校园趣事' },
    { id: 5, name: '学习交流', icon: '📖', desc: '学霸聚集地' }
  ],

  // 预约状态
  resourceStatus: {
    IDLE: { text: '空闲', color: '#10b981' },
    IN_USE: { text: '使用中', color: '#f59e0b' },
    BOOKED: { text: '已预约', color: '#6366f1' },
    FAULT: { text: '故障', color: '#ef4444' }
  },

  // 水电类型
  utilityTypes: [
    { id: 'light', name: '照明电费', unit: '度', icon: '💡' },
    { id: 'ac', name: '空调电费', unit: '度', icon: '❄️' },
    { id: 'water', name: '水费', unit: '吨', icon: '💧' }
  ],

  // 热水类型
  waterTypes: [
    { id: 'bath', name: '洗澡热水', icon: '🚿' },
    { id: 'drink', name: '直饮水', icon: '🥤' }
  ],

  // 默认低余额阈值
  lowBalanceThreshold: 10
};

module.exports = config;