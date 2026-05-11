const groups = [
  { id: 'durian', name: '猫山王榴莲', sub: '马来西亚直供', leader: '张姐', participants: 18, target: 25, unit: '盒', price: 168, deadline: '今晚 22:00', img: '榴莲产品图', tag: '热门' },
  { id: 'beef', name: '潮汕牛肉系列', sub: '牛腱·牛舌·牛腩 任选', leader: '张姐', participants: 12, target: 20, unit: '份', price: 88, deadline: '明天 18:00', img: '牛肉产品图', tag: '今日新团' },
  { id: 'fruit', name: '海南红心蜜柚', sub: '现摘现发 树上熟', leader: '张姐', participants: 31, target: 30, unit: '个', price: 12, deadline: '已成团', img: '蜜柚产品图', done: true },
  { id: 'lurou', name: '台式古早卤肉', sub: '私房手作 卤香浓郁', leader: '张姐', participants: 6, target: 15, unit: '份', price: 35, deadline: '后天 12:00', img: '卤肉产品图' }
];

Page({
  data: {
    groups,
    filter: 'ongoing',
    menuOpen: false,
    memberPages: [
      { label: '首页', url: '/pages/home/home' },
      { label: '参团详情', url: '/pages/detail/detail' },
      { label: '结算确认', url: '/pages/checkout/checkout' },
      { label: '拼单进度', url: '/pages/progress/progress' },
      { label: '我的订单', url: '/pages/orders/orders' },
      { label: '付款页', url: '/pages/pay/pay' },
      { label: '取货通知', url: '/pages/pickup/pickup' },
      { label: '历史订单', url: '/pages/history/history' },
      { label: '团长名片', url: '/pages/leader-profile/leader-profile' }
    ],
    leaderPages: [
      { label: '团长首页', url: '/pages/leader-home/leader-home' },
      { label: '发起团购', url: '/pages/leader-manage/leader-manage' },
      { label: '订单总览', url: '/pages/leader-orders/leader-orders' },
      { label: '向商家下单', url: '/pages/leader-place/leader-place' },
      { label: '取货管理', url: '/pages/leader-pickup/leader-pickup' },
      { label: '数据看板', url: '/pages/leader-data/leader-data' }
    ]
  },
  openMenu() { this.setData({ menuOpen: true }); },
  closeMenu() { this.setData({ menuOpen: false }); },
  goPage(e) {
    const url = e.currentTarget.dataset.url;
    this.setData({ menuOpen: false });
    if (url === '/pages/home/home') return;
    const tabUrls = ['/pages/home/home', '/pages/orders/orders', '/pages/leader-profile/leader-profile'];
    if (tabUrls.includes(url)) wx.switchTab({ url });
    else wx.navigateTo({ url });
  },
  onFilter(e) {
    this.setData({ filter: e.currentTarget.dataset.f });
  },
  onGroupTap(e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id });
  },
  onJoin(e) {
    wx.navigateTo({ url: '/pages/detail/detail?id=' + e.currentTarget.dataset.id });
  }
});
