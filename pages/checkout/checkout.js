const items = [
  { id: 'maoshan', name: '猫山王 D197', sub: '600g/盒', price: 198, q: 1, img: '猫山王' },
  { id: 'sudan', name: '苏丹王 D24', sub: '600g/盒', price: 138, q: 1, img: '苏丹王' },
  { id: 'jinzhen', name: '金枕 (泰国)', sub: '约 2kg/颗', price: 98, q: 2, img: '金枕' }
];

Page({
  data: {
    items,
    subtotal: items.reduce((s, it) => s + it.price * it.q, 0),
    itemCount: items.reduce((s, it) => s + it.q, 0)
  },
  onSubmit() {
    wx.navigateTo({ url: '/pages/pay/pay' });
  }
});
