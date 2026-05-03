const members = [
  { name: '王阿姨', floor: 'A301', q: 2, tot: 176, paid: false, time: '14:23' },
  { name: '李叔', floor: 'A102', q: 1, tot: 88, paid: true, time: '14:31' },
  { name: '陈姐', floor: 'A205', q: 3, tot: 264, paid: true, time: '15:02' },
  { name: '吴老师', floor: 'B403', q: 1, tot: 138, paid: false, time: '15:18' },
  { name: '黄阿姨', floor: 'A308', q: 2, tot: 156, paid: true, time: '15:44' },
  { name: '周先生', floor: 'A506', q: 1, tot: 88, paid: false, time: '16:01' },
  { name: '赵姐', floor: 'B201', q: 1, tot: 88, paid: true, time: '16:08' }
].map(m => ({ ...m, shortName: m.name.slice(-1) }));

Page({
  data: {
    tab: '收款',
    members,
    paidMap: Object.fromEntries(members.map(m => [m.name, m.paid]))
  },
  onLoad() { this.recompute(); },
  onTab(e) { this.setData({ tab: e.currentTarget.dataset.t }); this.recompute(); },
  togglePaid(e) {
    const name = e.currentTarget.dataset.name;
    this.setData({ [`paidMap.${name}`]: !this.data.paidMap[name] });
    this.recompute();
  },
  recompute() {
    const { members, paidMap } = this.data;
    const totalPaid = members.filter(m => paidMap[m.name]).reduce((s, m) => s + m.tot, 0);
    const totalUnpaid = members.filter(m => !paidMap[m.name]).reduce((s, m) => s + m.tot, 0);
    const totalAll = totalPaid + totalUnpaid;
    const totalQty = members.reduce((s, m) => s + m.q, 0);
    const paidCount = members.filter(m => paidMap[m.name]).length;
    const unpaidCount = members.length - paidCount;
    this.setData({
      totalPaidStr: totalPaid.toFixed(2),
      totalUnpaidStr: totalUnpaid.toFixed(2),
      totalAllStr: totalAll.toFixed(2),
      totalQty,
      totalCount: members.length,
      paidCount,
      unpaidCount,
      paidPct: totalAll > 0 ? Math.round((totalPaid / totalAll) * 100) : 0,
      summaryUnpaidLabel: unpaidCount > 0 ? `欠 ${unpaidCount}` : '齐'
    });
  }
});
