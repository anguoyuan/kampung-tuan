const weekRaw = [42, 65, 38, 88, 124, 96, 152];
const labels = ['一', '二', '三', '四', '五', '六', '日'];
const max = Math.max(...weekRaw);
const week = weekRaw.map((v, i) => ({
  v: v * 10,
  h: Math.round((v / max) * 180),
  label: labels[i],
  last: i === weekRaw.length - 1
}));

Page({
  data: {
    week,
    cats: [
      { n: '生鲜水果', v: 38, c: '#e88a4e' },
      { n: '肉类卤味', v: 32, c: '#c66236' },
      { n: '日用百货', v: 18, c: '#d8b052' },
      { n: '其他', v: 12, c: '#968b7c' }
    ],
    top: [
      { n: '王阿姨', f: 'A301', c: 8, t: 1240 },
      { n: '黄阿姨', f: 'A308', c: 6, t: 920 },
      { n: '陈姐', f: 'A205', c: 6, t: 856 },
      { n: '李叔', f: 'A102', c: 5, t: 720 },
      { n: '赵姐', f: 'B201', c: 4, t: 612 }
    ].map(m => ({ ...m, shortName: m.n.slice(-1) }))
  }
});
