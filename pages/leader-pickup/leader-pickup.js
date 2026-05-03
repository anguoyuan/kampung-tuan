const list = [
  { name: '王阿姨', floor: 'A301', items: '蜜柚×4', taken: true, time: '17:12' },
  { name: '李叔', floor: 'A102', items: '蜜柚×2', taken: true, time: '17:34' },
  { name: '陈姐', floor: 'A205', items: '蜜柚×3', taken: true, time: '18:01' },
  { name: '吴老师', floor: 'B403', items: '蜜柚×2', taken: false },
  { name: '黄阿姨', floor: 'A308', items: '蜜柚×4', taken: false },
  { name: '周先生', floor: 'A506', items: '蜜柚×1', taken: false },
  { name: '赵姐', floor: 'B201', items: '蜜柚×3', taken: true, time: '18:24' }
].map(p => ({ ...p, shortName: p.name.slice(-1) }));

Page({
  data: {
    list,
    total: list.length,
    takenMap: Object.fromEntries(list.map(p => [p.name, p.taken])),
    takenCount: list.filter(p => p.taken).length,
    notTakenCount: list.length - list.filter(p => p.taken).length
  },
  toggleTaken(e) {
    const name = e.currentTarget.dataset.name;
    const next = !this.data.takenMap[name];
    this.setData({ [`takenMap.${name}`]: next });
    const takenCount = Object.values({ ...this.data.takenMap, [name]: next }).filter(Boolean).length;
    this.setData({ takenCount, notTakenCount: this.data.total - takenCount });
  }
});
