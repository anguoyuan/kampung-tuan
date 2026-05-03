const groups = [
  { name: '猫山王榴莲', cur: 18, tgt: 25, mine: 1, hot: true },
  { name: '潮汕牛肉系列', cur: 12, tgt: 20, mine: 2 },
  { name: '台式古早卤肉', cur: 6, tgt: 15, mine: 1 },
  { name: '海南红心蜜柚', cur: 31, tgt: 30, mine: 4, done: true }
].map(g => ({ ...g, left: Math.max(0, g.tgt - g.cur) }));

Page({
  data: { groups }
});
