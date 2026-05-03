const products = [
  { id: 'maoshan', name: '猫山王 D197', sub: '果王 · 浓郁回甘 · 整盒 600g', price: 198, cur: 8, tgt: 10, hot: true, img: '猫山王' },
  { id: 'heici', name: '黑刺 D200', sub: '苦中带甜 · 油润饱满 · 600g', price: 168, cur: 5, tgt: 10, img: '黑刺' },
  { id: 'jinzhen', name: '金枕 (泰国)', sub: '香甜不腻 · 适合新手 · 整颗约 2kg', price: 98, cur: 12, tgt: 8, done: true, img: '金枕' },
  { id: 'sudan', name: '苏丹王 D24', sub: '微苦带奶香 · 600g', price: 138, cur: 3, tgt: 8, img: '苏丹王' },
  { id: 'xo', name: 'XO 榴莲 D604', sub: '酒香浓郁 · 600g', price: 158, cur: 1, tgt: 6, img: 'XO榴莲' }
].map(p => ({ ...p, remaining: Math.max(0, p.tgt - p.cur) }));

Page({
  data: {
    products,
    qty: { maoshan: 1, heici: 0, jinzhen: 0, sudan: 1, xo: 0 },
    totalItems: 0,
    totalPrice: 0,
    groupCur: 0,
    groupTgt: 0,
    groupRemaining: 0,
    lineTotals: {}
  },
  onLoad() {
    this.recompute();
  },
  recompute() {
    const { products, qty } = this.data;
    let totalItems = 0, totalPrice = 0;
    const lineTotals = {};
    products.forEach(p => {
      const q = qty[p.id] || 0;
      totalItems += q;
      totalPrice += q * p.price;
      lineTotals[p.id] = q * p.price;
    });
    const groupCur = products.reduce((s, p) => s + p.cur, 0);
    const groupTgt = products.reduce((s, p) => s + p.tgt, 0);
    this.setData({
      totalItems, totalPrice, lineTotals,
      groupCur, groupTgt,
      groupRemaining: Math.max(0, groupTgt - groupCur)
    });
  },
  onQty(e) {
    const id = e.currentTarget.dataset.id;
    const value = e.detail.value;
    this.setData({ [`qty.${id}`]: value });
    this.recompute();
  },
  onCheckout() {
    if (this.data.totalItems === 0) return;
    wx.navigateTo({ url: '/pages/checkout/checkout' });
  }
});
