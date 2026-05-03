const items = [
  { name: '海南红心蜜柚（中果）', q: 22, p: 10, sub: '约 1.5kg / 个' },
  { name: '海南红心蜜柚（大果）', q: 9, p: 14, sub: '约 2kg / 个' }
];
const purchaseTotal = items.reduce((s, it) => s + it.q * it.p, 0);

Page({
  data: {
    items,
    purchaseTotal,
    profit: (372 - purchaseTotal).toFixed(2)
  }
});
