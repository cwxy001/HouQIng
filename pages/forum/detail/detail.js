const app = getApp();
Page({
  data: {
    post: {},
    comments: [],
    commentText: '',
    replyTo: null,
    isLiked: false,
    postId: null
  },

  onLoad(options) {
    wx.showShareMenu({ withShareTicket: true, menus: ['shareAppMessage', 'shareTimeline'] });
    const postId = parseInt(options.id);
    this.setData({ postId: postId });
    this.loadPost(postId);
    this.loadComments(postId);
  },

  onShow() {
    if (this.data.postId) {
      this.loadPost(this.data.postId);
      this.loadComments(this.data.postId);
    }
  },

  loadPost(postId) {
    const posts = wx.getStorageSync('forumPosts') || [];
    let post = posts.find(p => p.id == postId);
    if (post) {
      // 从数据中读取当前用户的点赞状态，避免每次加载都重置
      const likedByMe = post.likedByMe || false;
      this.setData({ post: post, isLiked: likedByMe });
    }
  },

  loadComments(postId) {
    const storageKey = 'forumComments_' + postId;
    let comments = wx.getStorageSync(storageKey);
    if (!comments || comments.length === 0) {
      if (postId == 1) {
        comments = [
          { id: 1, username: '后勤小助手', avatar: '', time: '1小时前', content: '收到反馈，我们已经安排维修师傅前去检修，预计今天下午可以解决。', likeCount: 5, liked: false },
          { id: 2, username: '同学A', avatar: '', time: '30分钟前', content: '我也遇到了，希望尽快修好！', likeCount: 2, liked: false }
        ];
      } else {
        comments = [];
      }
      wx.setStorageSync(storageKey, comments);
    }
    this.setData({ comments: comments });
  },

  onLike() {
    if (!app.checkLoginSync()) return;
    const posts = wx.getStorageSync('forumPosts') || [];
    const postId = this.data.postId;
    const idx = posts.findIndex(p => p.id == postId);
    if (idx < 0) return;

    if (this.data.isLiked) {
      posts[idx].likeCount = (posts[idx].likeCount || 0) - 1;
      posts[idx].likedByMe = false;
      this.setData({ 'post.likeCount': posts[idx].likeCount, isLiked: false });
      wx.showToast({ title: '已取消点赞', icon: 'none' });
    } else {
      posts[idx].likeCount = (posts[idx].likeCount || 0) + 1;
      posts[idx].likedByMe = true;
      this.setData({ 'post.likeCount': posts[idx].likeCount, isLiked: true });
      wx.showToast({ title: '点赞成功', icon: 'none' });
    }
    wx.setStorageSync('forumPosts', posts);
  },

  onCommentInput(e) {
    this.setData({ commentText: e.detail.value });
  },

  onSendComment() {
    if (!app.checkLoginSync()) return;
    if (!this.data.commentText.trim()) return;
    const comment = {
      id: Date.now(),
      username: '我',
      avatar: '',
      time: '刚刚',
      content: this.data.commentText,
      likeCount: 0,
      liked: false
    };
    const comments = [...this.data.comments, comment];
    this.setData({ comments: comments, commentText: '' });

    const storageKey = 'forumComments_' + this.data.postId;
    wx.setStorageSync(storageKey, comments);

    const posts = wx.getStorageSync('forumPosts') || [];
    const idx = posts.findIndex(p => p.id == this.data.postId);
    if (idx >= 0) {
      posts[idx].commentCount = (posts[idx].commentCount || 0) + 1;
      wx.setStorageSync('forumPosts', posts);
    }

    wx.showToast({ title: '评论成功', icon: 'success' });
  },

  onLikeComment(e) {
    if (!app.checkLoginSync()) return;
    const id = e.currentTarget.dataset.id;
    const storageKey = 'forumComments_' + this.data.postId;
    const comments = this.data.comments.map(c => {
      if (c.id === id) {
        if (c.liked) {
          return { ...c, likeCount: (c.likeCount || 0) - 1, liked: false };
        } else {
          return { ...c, likeCount: (c.likeCount || 0) + 1, liked: true };
        }
      }
      return c;
    });
    this.setData({ comments });
    wx.setStorageSync(storageKey, comments);
  },

  onReply(e) {
    if (!app.checkLoginSync()) return;
    const comments = this.data.comments;
    const c = comments.find(c => c.id === e.currentTarget.dataset.id);
    this.setData({
      commentText: '@' + (c ? c.username : '') + ' ',
      replyTo: e.currentTarget.dataset.id
    });
  },

  onShareAppMessage() {
    return {
      title: this.data.post.title || '智慧校园论坛',
      path: '/pages/forum/detail/detail?id=' + this.data.post.id
    };
  },

  onShareTimeline() {
    return {
      title: this.data.post.title || '智慧校园论坛',
      query: 'id=' + this.data.post.id
    };
  },

  onReport() {
    if (!app.checkLoginSync()) return;
    wx.showActionSheet({
      itemList: ['违规内容', '垃圾广告', '人身攻击', '其他'],
      success: () => {
        wx.showToast({ title: '举报已提交', icon: 'success' });
      }
    });
  }
});