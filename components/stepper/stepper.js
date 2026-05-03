Component({
  properties: {
    value: { type: Number, value: 0 },
    min: { type: Number, value: 0 },
    max: { type: Number, value: 99 }
  },
  methods: {
    onMinus() {
      const next = Math.max(this.data.min, this.data.value - 1);
      if (next === this.data.value) return;
      this.triggerEvent('change', { value: next });
    },
    onPlus() {
      const next = Math.min(this.data.max, this.data.value + 1);
      if (next === this.data.value) return;
      this.triggerEvent('change', { value: next });
    }
  }
});
