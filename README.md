# 甘榜团 · Kampung Tuán

A WeChat Mini Program for community group-buying (社区团购) — built for a Singapore HDB neighborhood scenario where one 团长 (group-buy host) coordinates orders for durians, pickled meats, fresh fruit, and other shared neighborhood purchases.

The app is branded around 张姐, a real-style host in Tampines Blk 503, but the architecture supports onboarding additional 团长 in adjacent buildings.

## Stack

- WeChat Mini Program (原生小程序)
- Custom design system in `app.wxss` — warm community palette (米黄底 + 暖橙主色 + 邻里绿)
- Custom components (no external UI library): logo, stepper, progress-bar, price, kampung-intro, wx-icon

## Screens (15 total)

### 团员端 (member)
1. **home** — 团购列表首页 (列表式)
2. **detail** — 多商品参团页 (5 个榴莲品种各自加减)
3. **checkout** — 结算确认
4. **progress** — 拼单进度总览
5. **orders** — 我的订单 (按状态筛选)
6. **pay** — 微信转账付款页 (含二维码 + "我已付款"标记)
7. **pickup** — 取货通知 (含取货码)
8. **history** — 历史订单 (按月聚合)
9. **leader-profile** — 张姐名片 + 招募新团长入口

### 团长端 (leader)
10. **leader-home** — 总览 KPI + 今日团购 + 成团提醒
11. **leader-manage** — 发起 / 编辑团购 (多 SKU)
12. **leader-orders** — 订单总览 + 收款统计 (双 Tab，可标记付款)
13. **leader-place** — 向商家下单 (汇总数量 + 利润预估)
14. **leader-pickup** — 取货管理 (可标记已取)
15. **leader-data** — 数据看板 (柱状图 + 品类占比 + Top 5 邻居)

## Project layout

```
kampung-tuan/
├── app.js / app.json / app.wxss / sitemap.json / project.config.json
├── components/
│   ├── logo/            # 三种 logo 变体: 榴莲 / 红毛丹 / 手提袋
│   ├── stepper/         # +/- 数量选择器
│   ├── progress-bar/    # 进度条 (橙 / 绿)
│   ├── price/           # ¥ 价格格式化
│   ├── kampung-intro/   # 甘榜文化介绍卡 (compact + full)
│   ├── wx-icon/         # CSS-mask SVG 图标集 (home/cart/bell/...)
│   └── nav-bar/         # 自定义导航栏 (备用)
└── pages/               # 15 个页面
```

## Running locally

1. Open WeChat DevTools (微信开发者工具).
2. Import this directory as an existing mini-program project.
3. Use the bundled `appid` (`touristappid`) for the no-login preview, or replace with your own AppID in `project.config.json`.
4. The home page (`pages/home/home`) doubles as the entry. Tap the bell icon (top-right) to open a demo navigation drawer that links to all 15 screens.

## Notes on the design port

- Source design was an HTML/React/Babel prototype exported from claude.ai/design.
- Original used `oklch()` colors; converted to hex/rgb for broader WeChat client compatibility.
- Original used inline SVG; ported to CSS-mask for icons (currentColor still works) and pure WXSS for the logo shapes.
- Tab bar (3-tab member / 4-tab leader) was omitted to avoid shipping placeholder PNGs — navigation is wired via the demo drawer instead. To restore it: add 6 PNGs (`tab-home/order/user[-active].png`, ~81×81) under `images/` and re-add the `tabBar` block in `app.json`.

## Brand decisions captured during design

- **Name**: 甘榜团 / Kampung Tuán — 新加坡组屋邻里语境，"Kampung Spirit" 邻里互助
- **Logo**: durian variant (笑脸榴莲 — 新加坡国果级符号 + 一眼记住)
- **Localization**: Tampines HDB 地址 (Blk 503-#03-21)，避免使用"组屋"以兼顾公寓住户
- **Payment flow**: 团员"我已付款"标记 → 团长手动核对确认 (邻里互信模式)
