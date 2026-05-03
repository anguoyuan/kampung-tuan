const orders = [
  { no: 'TG20250501-008', group: '猫山王榴莲', qty: 1, total: 168, status: '待付款', date: '5月1日 14:23', urgent: true },
  { no: 'TG20250501-014', group: '潮汕牛肉系列 · 牛腱×2', qty: 2, total: 176, status: '待付款', date: '5月1日 16:08' },
  { no: 'TG20250430-022', group: '海南红心蜜柚×4', qty: 4, total: 48, status: '待取货', date: '4月30日', pickup: '今天 17:00 后' },
  { no: 'TG20250428-007', group: '台式古早卤肉×2', qty: 2, total: 70, status: '已完成', date: '4月28日' }
].map(o => ({
  ...o,
  shortNo: o.no.slice(-7),
  thumb: o.group.slice(0, 4),
  statusCls: o.status === '待付款' ? 'warn' : o.status === '待取货' ? 'pickup' : o.status === '已完成' ? 'done' : 'paid'
}));

Page({
  data: {
    tabs: ['全部', '待付款', '待发货', '待取货', '已完成'],
    tab: '待付款',
    orders,
    filtered: orders.filter(o => o.status === '待付款')
  },
  onTab(e) {
    const tab = e.currentTarget.dataset.t;
    const filtered = tab === '全部' ? this.data.orders : this.data.orders.filter(o => o.status === tab);
    this.setData({ tab, filtered });
  },
  goPay() {
    wx.navigateTo({ url: '/pages/pay/pay' });
  }
});
