# RoboCup 3D 仿真入门指南

安徽理工大学 RoboCup 实验室 3D 仿真组入门教程、环境搭建与任务文档仓库，基于 **VitePress** 构建并通过 **GitHub Pages** 自动部署。

- **在线文档**：<https://lr2933.github.io/robocup-3d-getting-started/>
- **仓库地址**：<https://github.com/LR2933/robocup-3d-getting-started>

## 本地预览

本项目使用 Node.js 与 `npm` 管理依赖（推荐 Node.js 20+ / 24）：

```bash
# 安装依赖
npm install

# 启动本地实时预览服务
npm run docs:dev
```

## 构建与产物预览

在提交 Pull Request 前，请运行生产构建以确保所有链接与静态资源均无异常：

```bash
# 生产构建（输出至 docs/.vitepress/dist/）
npm run docs:build

# 预览生产构建产物
npm run docs:preview
```

## 参与贡献

欢迎实验室同学以及各位开发者提交 Star 和 PR 来完善这份指南！

1. 文档源文件位于 `docs/` 目录下，使用 Markdown 编写。
2. 如需新增页面，请在 `docs/.vitepress/config.mts` 的 `themeConfig.sidebar` 中同步注册导航条目。
3. 图片请优先转换为 **WebP** 格式（推荐最大宽度 `1600px`），并分类存放至 `docs/assets/images/` 下，在 Markdown 中使用**相对路径**引用（如 `../assets/images/...`），避免在 GitHub Pages 子路径下失效。
4. 推送至 `main` 分支后，GitHub Actions（`.github/workflows/pages.yml`）会自动构建并部署到 GitHub Pages。
