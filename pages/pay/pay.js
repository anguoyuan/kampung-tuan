const cells = Array.from({ length: 225 }, (_, i) =>
  ((i * 73 + 17) % 11 < 5) || (i < 49 && i % 7 < 3) || (i > 175 && (i % 9) < 3)
);

Page({
  data: {
    paid: false,
    cells,
    steps: [
      { i: 1, t: '识别二维码或截图', s: '长按上方二维码识别' },
      { i: 2, t: '完成转账', s: '请填备注：5月1日订单号 014' },
      { i: 3, t: '点击下方"我已付款"', s: '团长收到后会核对确认' }
    ]
  },
  onTogglePaid() {
    this.setData({ paid: !this.data.paid });
  }
});
