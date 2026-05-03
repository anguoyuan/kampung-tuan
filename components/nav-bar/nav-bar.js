Component({
  properties: {
    title: { type: String, value: '' },
    showBack: { type: Boolean, value: true },
    bg: { type: String, value: '' },
    color: { type: String, value: '#3d352a' }
  },
  methods: {
    onBack() {
      const pages = getCurrentPages();
      if (pages.length > 1) wx.navigateBack();
      else wx.switchTab({ url: '/pages/home/home' });
    }
  }
});
