# RoboCup 3D 仿真入门指南

安徽理工大学 RoboCup 实验室 3D 仿真组**零基础友好型**入门教程、双轨学习路线、AI 工具与 Agent 引导、底层架构导读与任务文档仓库，基于 **VitePress** 构建并通过 **GitHub Pages** 自动部署。

- **在线文档**：<https://lr2933.github.io/robocup-3d-getting-started/>
- **仓库地址**：<https://github.com/LR2933/robocup-3d-getting-started>

> [!NOTE]
> **编写说明**：本教程在编写过程中大量使用了 AI 辅助生成，可能存在疏漏或随软件版本更新产生的差异。有不确定的内容欢迎在实验室群里提问、私信学长确认，也欢迎提交 PR 一起勘误完善。

## 内容结构（5 大板块 · 23 篇文档）

```text
docs/
├── start/                        # 起步导读（无需装环境）
│   ├── overview.md               # 欢迎加入与双轨学习地图
│   ├── computer-basics.md        # 零基础电脑通识
│   ├── ai-and-agents.md          # 认识大模型与 AI Agent（DeepSeek Harness / Antigravity）
│   └── ai-and-asking.md          # 如何正确用 AI 学习与提问
├── learn/                        # 轨道 A · 编程与工具入门（Windows / Ubuntu 通用）
│   ├── vscode-setup.md           # 安装与使用 VS Code
│   ├── python-1-basics.md        # Python（一）第一行代码与变量
│   ├── python-2-control.md       # Python（二）判断、循环与列表字典
│   ├── python-3-functions-oop.md # Python（三）函数、类与面向对象
│   ├── terminal-basics.md        # 命令行（终端）零基础入门（含命令拆解器）
│   └── git-basics.md             # Git 与 GitHub 零基础入门
├── environment/                  # 轨道 B · Ubuntu 环境搭建
│   ├── linux-overview.md         # Linux 环境选型与装前准备
│   ├── ubuntu-dual-boot.md       # Ubuntu 双系统图文安装教程
│   ├── ubuntu-post-install.md    # 装完 Ubuntu 后的第一小时
│   ├── bonus-neovim.md           # Bonus（选学）：认识 Neovim（含实机截图）
│   └── bonus-terminal-tools.md   # Bonus（选学）：实用终端工具（lazygit / yazi / tmux）
├── project/                      # 双轨汇合 · 仿真实战
│   ├── quick-start.md            # 跑起第一场机器人足球
│   ├── first-code-change.md      # 热身：5 分钟完成第一次改代码
│   ├── codebase-guide.md         # 底层代码架构与读码指南（含交互式球场坐标图）
│   ├── task-list.md              # 3D 仿真实战任务清单（含双轨进度追踪）
│   └── build-binary.md           # 编译与打包二进制球队（PyInstaller / build_binary.sh）
├── reference/                    # 工具与进阶
│   ├── glossary.md               # 零基础术语白话词典（实时搜索 + 分类筛选）
│   ├── troubleshooting.md        # 常见问题与排错手册
│   └── advanced-resources.md     # 进阶选修：CS61A 与强化学习
├── public/                       # 徽标、favicon 与 robots.txt
├── assets/images/                # 教程 WebP 截图资源
└── .vitepress/                   # VitePress 配置、定制主题与交互 Vue 组件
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
