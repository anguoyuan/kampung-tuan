Page({
  data: {
    reviews: [
      { n: '李叔 A102', t: '榴莲很新鲜，张姐还帮我留到晚上回家拿，邻里温情💛', stars: 5, starText: '★★★★★' },
      { n: '陈姐 A205', t: '蜜柚甜得很，价格比超市便宜不少，团长靠谱', stars: 5, starText: '★★★★★' }
    ]
  },
  goHome() {
    wx.redirectTo({ url: '/pages/home/home' });
  },
  goLeaderHome() {
    wx.navigateTo({ url: '/pages/leader-home/leader-home' });
  }
});
