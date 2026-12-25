# RoboCup 3D 仿真入门指南

安徽理工大学 RoboCup 实验室 3D 仿真组入门教程、环境搭建、底层架构导读与任务文档仓库，基于 **VitePress** 构建并通过 **GitHub Pages** 自动部署。

- **在线文档**：<https://lr2933.github.io/robocup-3d-getting-started/>
- **仓库地址**：<https://github.com/LR2933/robocup-3d-getting-started>

## 内容结构

```text
docs/
├── guide/
│   └── overview.md              # 导学：认识 RoboCup 3D 与四阶段学习路线
├── environment/
│   ├── linux-overview.md        # Linux 环境选型与装机前检查
│   ├── ubuntu-dual-boot.md      # Ubuntu 24.04 双系统图文安装教程
│   └── server-from-source.md    # 从源码安装 rcssservermj
├── basics/
│   ├── linux-shell.md           # Linux 与 Shell 入门
│   ├── git-github.md            # Git 与 GitHub 协作（SSH / lazygit）
│   └── python-oop.md            # Python 与面向对象编程（CS61A）
├── project/
│   ├── quick-start.md           # 快速启动仿真与底层代码
│   ├── codebase-guide.md        # 底层代码架构与读码指南（含交互式球场坐标图）
│   └── troubleshooting.md       # 常见问题与排错手册
├── tasks/
│   ├── task-list.md             # 3D 仿真实战任务（含本地自测与进度追踪）
│   └── oop-homework.md          # OOP 专项练习：CS61A（Lab06 & Ants 本地自测）
├── public/                      # 徽标、favicon 与 robots.txt
├── assets/images/               # 教程 WebP 截图资源
└── .vitepress/                  # VitePress 配置、定制主题与交互 Vue 组件
```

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
4. 自定义 Vue 组件内的站内跳转链接请使用 `withBase('/path')` 包裹，确保部署到 GitHub Pages 子路径时链接正常。
5. 推送至 `main` 分支后，GitHub Actions（`.github/workflows/pages.yml`）会自动构建并部署到 GitHub Pages。
