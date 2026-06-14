// API 请求封装
const config = require('./config');

// 请求拦截
function request(options) {
  return new Promise((resolve, reject) => {
    const app = getApp();
    const token = app ? app.globalData.token : wx.getStorageSync('token');

    wx.request({
      url: config.baseUrl + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      header: {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
        ...options.header
      },
      timeout: options.timeout || config.timeout,
      success(res) {
        const { statusCode, data } = res;
        if (statusCode === 200) {
          if (data.code === 0) {
            resolve(data.data);
          } else if (data.code === 401) {
            // Token 过期
            wx.removeStorageSync('token');
            wx.navigateTo({ url: '/pages/login/login' });
            reject(data);
          } else {
            wx.showToast({ title: data.msg || '请求失败', icon: 'none' });
            reject(data);
          }
        } else if (statusCode === 401) {
          wx.removeStorageSync('token');
          wx.navigateTo({ url: '/pages/login/login' });
          reject(res);
        } else {
          wx.showToast({ title: `网络错误(${statusCode})`, icon: 'none' });
          reject(res);
        }
      },
      fail(err) {
        wx.showToast({ title: '网络连接失败，请检查网络', icon: 'none' });
        reject(err);
      }
    });
  });
}

// GET 请求
function get(url, data = {}) {
  return request({ url, method: 'GET', data });
}

// POST 请求
function post(url, data = {}) {
  return request({ url, method: 'POST', data });
}

// PUT 请求
function put(url, data = {}) {
  return request({ url, method: 'PUT', data });
}

// DELETE 请求
function del(url, data = {}) {
  return request({ url, method: 'DELETE', data });
}

// ==================== API 接口 ====================

// 登录
const login = (code) => post('/api/user/login', { code });
const bindStudent = (data) => post('/api/user/bind', data);

// 用户
const getUserInfo = () => get('/api/user/info');
const updateUserInfo = (data) => put('/api/user/info', data);

// 第二课堂
const getActivityList = (params) => get('/api/activity/list', params);
const getActivityDetail = (id) => get(`/api/activity/${id}`);
const signUpActivity = (id) => post(`/api/activity/${id}/signup`);
const checkInActivity = (id, data) => post(`/api/activity/${id}/checkin`, data);
const applyCredit = (data) => post('/api/credit/apply', data);
const getMyCredit = (params) => get('/api/credit/my', params);
const getCreditHistory = (params) => get('/api/credit/history', params);

// 课表
const getCourseTable = (params) => get('/api/course/table', params);
const getEmptyRooms = (params) => get('/api/course/empty-rooms', params);
const getExamSchedule = (params) => get('/api/course/exams', params);

// 热水
const scanBluetoothDevices = () => get('/api/water/devices');
const startWaterUsage = (data) => post('/api/water/start', data);
const stopWaterUsage = (id) => post(`/api/water/${id}/stop`);
const getWaterRecords = (params) => get('/api/water/records', params);

// 公共资源
const getResourceMap = (buildingId) => get(`/api/resource/map/${buildingId}`);
const bookResource = (data) => post('/api/resource/book', data);
const cancelBooking = (id) => del(`/api/resource/booking/${id}`);
const reportFault = (data) => post('/api/resource/fault', data);
const getResourceRecords = (params) => get('/api/resource/records', params);

// 论坛
const getPostList = (params) => get('/api/forum/posts', params);
const getPostDetail = (id) => get(`/api/forum/post/${id}`);
const publishPost = (data) => post('/api/forum/post', data);
const likePost = (id) => post(`/api/forum/post/${id}/like`);
const commentPost = (id, data) => post(`/api/forum/post/${id}/comment`, data);
const reportPost = (id, data) => post(`/api/forum/post/${id}/report`, data);
const searchPosts = (keyword) => get('/api/forum/search', { keyword });

// 门禁饭卡
const getAccessQRCode = () => get('/api/access/qrcode');
const getCardRecords = (params) => get('/api/access/records', params);
const reportCardLost = () => post('/api/access/report-lost');
const cancelCardLost = () => post('/api/access/cancel-lost');

// 水电
const getUtilityBalance = () => get('/api/utility/balance');
const rechargeUtility = (data) => post('/api/utility/recharge', data);
const getUtilityRecords = (params) => get('/api/utility/records', params);
const splitBill = (data) => post('/api/utility/split', data);

// 报修
const submitRepair = (data) => post('/api/repair/submit', data);
const getMyRepairs = (params) => get('/api/repair/my', params);

// 订单
const getMyOrders = (params) => get('/api/order/my', params);

// 消息
const getMessages = (params) => get('/api/message/list', params);
const getUnreadCount = () => get('/api/message/unread-count');

// 意见反馈
const submitFeedback = (data) => post('/api/feedback/submit', data);

// 管理员
const getAdminStats = () => get('/api/admin/stats');
const approveCredit = (data) => post('/api/admin/credit/approve', data);
const managePost = (id, data) => put(`/api/admin/post/${id}`, data);

module.exports = {
  request, get, post, put, del,
  login, bindStudent,
  getUserInfo, updateUserInfo,
  getActivityList, getActivityDetail, signUpActivity, checkInActivity,
  applyCredit, getMyCredit, getCreditHistory,
  getCourseTable, getEmptyRooms, getExamSchedule,
  scanBluetoothDevices, startWaterUsage, stopWaterUsage, getWaterRecords,
  getResourceMap, bookResource, cancelBooking, reportFault, getResourceRecords,
  getPostList, getPostDetail, publishPost, likePost, commentPost, reportPost, searchPosts,
  getAccessQRCode, getCardRecords, reportCardLost, cancelCardLost,
  getUtilityBalance, rechargeUtility, getUtilityRecords, splitBill,
  submitRepair, getMyRepairs,
  getMyOrders,
  getMessages, getUnreadCount,
  submitFeedback,
  getAdminStats, approveCredit, managePost
};