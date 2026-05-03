Page({
  data: {
    groups: [
      { id: 'durian', name: '猫山王榴莲', cur: 18, tgt: 25, rev: 3024, paid: 12, unpaid: 6, status: 'ongoing', deadline: '今晚 22:00' },
      { id: 'beef', name: '潮汕牛肉系列', cur: 12, tgt: 20, rev: 1056, paid: 5, unpaid: 7, status: 'ongoing', deadline: '明天 18:00' },
      { id: 'fruit', name: '海南红心蜜柚', cur: 31, tgt: 30, rev: 372, paid: 14, unpaid: 0, status: 'ready', deadline: '可下单' },
      { id: 'lurou', name: '台式古早卤肉', cur: 6, tgt: 15, rev: 210, paid: 2, unpaid: 4, status: 'ongoing', deadline: '后天 12:00' }
    ]
  },
  goManage() { wx.navigateTo({ url: '/pages/leader-manage/leader-manage' }); },
  goPlace() { wx.navigateTo({ url: '/pages/leader-place/leader-place' }); },
  goOrders() { wx.navigateTo({ url: '/pages/leader-orders/leader-orders' }); }
});
