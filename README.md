# 自由行攻略

- [12 天澳洲、新西兰自由行攻略](https://jiaxian-lin.github.io/honeymoon-guide/#overview)
- [北京跨年自由行攻略](https://jiaxian-lin.github.io/honeymoon-guide/beijing/#overview)

北京站点的入口为 `beijing/index.html`，行程数据在 `beijing/content.js`，地图插画、交互和样式位于 `beijing/assets/`。两站共用 `assets/vendor/` 下的地图组件，其他内容分别维护。

## 澳洲与新西兰

原生 HTML、CSS 和 JavaScript 旅行手记。双击 `index.html` 可本地阅读；在线街道底图和外部导航需要联网，内置离线地图、图片和已缓存路线可离线使用。

## 编辑

章节内容集中在 `content.js`，详细说明见 `编辑说明.md`，地图数据来源见 `地图位置来源.md`。第三方地图组件许可证保存在 `assets/vendor/`。

## GitHub Pages

仓库 Settings → Pages → Build and deployment → Source 选择 **GitHub Actions**。推送到 `main` 后，`Publish travel guide` 工作流会发布网站，也可以在 Actions 手动运行。

工作流将澳新站点部署在根路径，将北京站点部署在 `beijing/`。两个站点均不需要 Node 构建。仓库公开时，仓库中的说明和资源也可以被访问。
