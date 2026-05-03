Component({
  properties: {
    value: { type: Number, value: 0 },
    max: { type: Number, value: 100 },
    leaf: { type: Boolean, value: false }
  },
  computed: {},
  data: { pct: 0 },
  observers: {
    'value, max': function (v, m) {
      const pct = Math.min(100, Math.max(0, (v / Math.max(1, m)) * 100));
      this.setData({ pct });
    }
  }
});
