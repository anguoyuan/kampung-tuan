Component({
  properties: {
    value: { type: Number, value: 0 },
    size: { type: Number, value: 28 }
  },
  data: { yuan: '0', fen: '00' },
  observers: {
    value(v) {
      const [y, f] = Number(v || 0).toFixed(2).split('.');
      this.setData({ yuan: y, fen: f });
    }
  }
});
