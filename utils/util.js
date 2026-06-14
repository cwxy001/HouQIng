// 通用工具函数
const config = require('./config');

/**
 * 格式化时间
 * @param {Date|string|number} date 日期
 * @param {string} format 格式 (默认 'YYYY-MM-DD HH:mm')
 */
function formatTime(date, format = 'YYYY-MM-DD HH:mm') {
  if (!date) return '';
  if (typeof date === 'string') date = new Date(date.replace(/-/g, '/'));
  if (typeof date === 'number') date = new Date(date);

  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hour = date.getHours();
  const minute = date.getMinutes();
  const second = date.getSeconds();

  const map = {
    'YYYY': year,
    'MM': padZero(month),
    'DD': padZero(day),
    'HH': padZero(hour),
    'mm': padZero(minute),
    'ss': padZero(second),
    'M': month,
    'D': day,
    'H': hour,
    'm': minute,
    's': second
  };

  return format.replace(/YYYY|MM|DD|HH|mm|ss|M|D|H|m|s/g, matched => map[matched]);
}

function padZero(n) {
  return n < 10 ? '0' + n : String(n);
}

/**
 * 获取当前学期
 */
function getCurrentSemester() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  if (month >= 2 && month <= 7) {
    return { year, term: 2, label: `${year}-${year + 1}学年第二学期` };
  }
  const startYear = month >= 9 ? year : year - 1;
  return { year: startYear, term: 1, label: `${startYear}-${startYear + 1}学年第一学期` };
}

/**
 * 深拷贝
 */
function deepClone(obj) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof Array) return obj.map(item => deepClone(item));
  const cloned = {};
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      cloned[key] = deepClone(obj[key]);
    }
  }
  return cloned;
}

/**
 * 节流
 */
function throttle(fn, delay = 300) {
  let last = 0;
  return function (...args) {
    const now = Date.now();
    if (now - last >= delay) {
      last = now;
      fn.apply(this, args);
    }
  };
}

/**
 * 防抖
 */
function debounce(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

/**
 * 显示 Toast
 */
function showToast(title, icon = 'none', duration = 2000) {
  wx.showToast({ title, icon, duration });
}

/**
 * 显示加载中
 */
function showLoading(title = '加载中...') {
  wx.showLoading({ title, mask: true });
}

function hideLoading() {
  wx.hideLoading();
}

/**
 * 显示确认弹窗
 */
function showConfirm(content, title = '提示') {
  return new Promise((resolve) => {
    wx.showModal({
      title,
      content,
      success(res) { resolve(res.confirm); },
      fail() { resolve(false); }
    });
  });
}

/**
 * 计算距离天数
 */
function daysFromNow(date) {
  if (!date) return 0;
  const now = new Date();
  const target = new Date(date);
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

/**
 * 金额格式化（分转元）
 */
function formatMoney(cents) {
  if (typeof cents !== 'number') return '0.00';
  return (cents / 100).toFixed(2);
}

/**
 * 获取课程节次时间
 */
function getPeriodTime(period) {
  const periods = {
    1: '08:00-08:45', 2: '08:55-09:40',
    3: '10:00-10:45', 4: '10:55-11:40', 5: '11:50-12:35',
    6: '14:00-14:45', 7: '14:55-15:40',
    8: '16:00-16:45', 9: '16:55-17:40',
    10: '19:00-19:45', 11: '19:55-20:40', 12: '20:50-21:35'
  };
  return periods[period] || '';
}

/**
 * 获取星期
 */
function getWeekDay(date) {
  const days = ['日', '一', '二', '三', '四', '五', '六'];
  const d = date ? new Date(date) : new Date();
  return days[d.getDay()];
}

/**
 * 获取本周日期范围
 */
function getCurrentWeekRange() {
  const now = new Date();
  const day = now.getDay() || 7;
  const monday = new Date(now);
  monday.setDate(now.getDate() - day + 1);
  monday.setHours(0, 0, 0, 0);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);
  return { start: monday, end: sunday };
}

module.exports = {
  formatTime,
  getCurrentSemester,
  deepClone,
  throttle,
  debounce,
  showToast,
  showLoading,
  hideLoading,
  showConfirm,
  daysFromNow,
  formatMoney,
  getPeriodTime,
  getWeekDay,
  getCurrentWeekRange
};