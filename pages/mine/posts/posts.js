Page({
  data: { posts: [{id:1,title:'3号宿舍楼热水不够热',summary:'最近一周3号楼的热水温度不稳定...',createTime:'2024-12-15',likeCount:23,commentCount:8}] },
  onPostTap(e) { wx.navigateTo({ url: `/pages/forum/detail/detail?id=${e.currentTarget.dataset.id}` }); }
});