App({
  onLaunch() {
    const sysInfo = wx.getSystemInfoSync();
    this.globalData.statusBarHeight = sysInfo.statusBarHeight || 20;
    const menu = wx.getMenuButtonBoundingClientRect();
    this.globalData.navBarHeight = (menu.top - sysInfo.statusBarHeight) * 2 + menu.height;
  },
  globalData: {
    leaderName: '张姐',
    communityName: 'Tampines 503栋',
    pickupAddress: 'Tampines Blk 503-#03-21 张姐家门口',
    statusBarHeight: 20,
    navBarHeight: 44
  }
});
