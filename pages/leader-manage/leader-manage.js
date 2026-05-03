Page({
  data: {
    steps: ['基本信息', '商品系列', '成团规则'],
    skus: [
      { name: '牛腱', spec: '500g/份', price: 88, on: true },
      { name: '牛舌', spec: '300g/份', price: 138, on: true },
      { name: '牛腩', spec: '500g/份', price: 78, on: true }
    ],
    rules: [
      { l: '成团数量', v: '20 份', s: '达到后自动提示下单' },
      { l: '截止时间', v: '5月3日 18:00', s: '到点未成团自动作废' },
      { l: '最少购买', v: '1 份起' },
      { l: '取货地点', v: 'Tampines Blk 503-#03-21' }
    ]
  },
  toggleSku(e) {
    const i = e.currentTarget.dataset.i;
    const skus = this.data.skus.slice();
    skus[i].on = !skus[i].on;
    this.setData({ skus });
  }
});
