# 2026 暑假中国行

这是一个可以发布分享的 React/JSX 旅行计划页，内容覆盖：

- 阿姆斯特丹、赫尔辛基、北京、呼和浩特、中卫、固原、西安、北京返程
- 五岁半孩子友好的每日节奏
- 城市分段、路线总览、每日计划和亲子提醒
- 本地封面图资源，不依赖随机图片外链

## 本地预览

```bash
npm install
npm run dev
```

## 发布

可以发布到 GitHub Pages、Vercel、Netlify 或其他支持 Vite 的静态托管服务。

常用构建命令：

```bash
npm run build
```

构建输出目录：

```text
dist
```

## GitHub Pages 发布

这个项目已经包含 `.github/workflows/deploy.yml`。推送到 GitHub 仓库的 `main` 分支后，在仓库设置里把 Pages 来源设为 GitHub Actions，即可自动发布。

## 修改行程

主要内容在 `src/App.jsx`：

- `routeStops`：顶部路线
- `itinerary`：每日行程
- `citySections`：城市分段说明
- `practicalTips`：亲子提醒

封面图在：

```text
public/assets/china-family-route-hero.png
```
