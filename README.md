# X 为你推荐：只看 2 小时内

一个 Tampermonkey 油猴脚本，在 X 网页版主页时间线（为你推荐 / 正在关注）里隐藏超过 N 小时的推文，默认 2 小时。

## 为什么做这个

X 自身的 For You 推荐没有按时间过滤的功能，算法是新旧混排，热门的旧推会被反复推上来。想只看最近 2 小时内的新鲜推，只能自己加个过滤。

## 安装

1. Chrome 装 [Tampermonkey](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) 扩展
2. 点 Tampermonkey 图标 → 添加新脚本
3. 把 `x-foryou-2h.user.js` 的内容粘贴进去，保存
4. 刷新 x.com 就生效了

**注意**：Chrome 里除了“在所有网站上”，还得去 `chrome://extensions` → 篡改猴详情页，打开“允许运行用户脚本”开关，不然脚本注不进去。

## 用法

- 右下角有个蓝色按钮，显示已隐藏了几条，点一下就能开关过滤
- 想改时间窗口，改文件开头 `MAX_AGE_HOURS = 2` 那个数字，1 就是只看 1 小时内

## 已知问题

- 隐藏后滚动时位置可能轻微跳一下（X 的列表是虚拟滚动的）
- 只在主页时间线（为你推荐 / 正在关注）生效，不碰搜索和通知页
- X 改版改了页面结构，脚本失效了再修

## License

MIT
