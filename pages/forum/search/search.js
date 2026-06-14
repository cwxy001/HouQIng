Page({
  data: {
    keyword: '',
    results: [],
    allPosts: []
  },

  onLoad() {
    const posts = wx.getStorageSync('forumPosts') || [];
    this.setData({ allPosts: posts });
  },

  onShow() {
    const posts = wx.getStorageSync('forumPosts') || [];
    this.setData({ allPosts: posts });
  },

  onInput(e) {
    this.setData({ keyword: e.detail.value });
  },

  onSearch() {
    const kw = this.data.keyword.trim();
    if (!kw) {
      this.setData({ results: [] });
      return;
    }
    const results = this.data.allPosts.filter(p =>
      p.title && p.title.indexOf(kw) !== -1
    );
    this.setData({ results: results });
  },

  onResultTap(e) {
    wx.navigateTo({
      url: '/pages/forum/detail/detail?id=' + e.currentTarget.dataset.id
    });
  }
});