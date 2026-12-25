# Sunflower · 个人实战名片

基于 **Vue 3.5 + Vite 6 + TypeScript + Tailwind CSS 3.4 + Vue Router** 构建的纯静态个人主页，部署于 GitHub Pages。

## 核心特性

- **零后端冷启动依赖**：全部个人资料、精选案例、咨询方向与经历画册数据收口在本地 `src/data/`，首屏秒开。
- **Bento Grid 实战名片（`/`）**：展示核心定位、技术栈、带角色与量化成果的精选案例、3D 立体书主推入口与轻量专业交流方式。
- **纯 CSS 3D 立体翻页书（`/experience`）**：不依赖 WebGL/Three.js，支持年份书签直达、键盘 `← / →` 翻页、`3D 立体书 / 平铺时间轴` 一键切换，移动端自动降级为单页全宽 3D 翻卡。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 生产构建与预览

```bash
pnpm build
pnpm preview
```

## 内容维护入口

- 个人资料、案例与公开邮箱：`src/data/profile.ts`
- 个人经历 3D 立体书章节数据：`src/data/experienceBook.ts`
