---
title: 认识大模型与 AI Agent
description: 用大白话讲清大模型（LLM）与主流格局、AI Agent 是什么，以及 DeepSeek Harness、Google Antigravity 与 ChatGPT App 的推荐理由和安装教程
stage: 起步导读
platform: Windows / Ubuntu 通用
duration: 20 分钟
level: 零基础必读
goal: 分清大模型与 AI Agent，并知道怎么安装 DeepSeek Harness、Google Antigravity 或 ChatGPT App 作为学习搭子
---

# 认识大模型与 AI Agent

今天学编程和做机器人，已经不是十年前“死磕厚书 + 查半天论坛”的时代了。善用 AI 工具，零基础同学也能在卡壳时立刻得到 24 小时耐心的解释。但在这之前，你需要先分清：**大模型是什么、现在该选谁、AI Agent 又是什么、怎么安装**。

## 一、什么是大语言模型（LLM）？

**大语言模型**（Large Language Model，简称 **LLM**）是读过海量网页、书籍和代码后训练出来的 AI 程序。它最擅长的核心本领是：**根据你给出的上文，预测并生成最合理、最连贯的文字或代码**。

用大白话记住 4 个新手必懂的小概念：

- **上下文窗口（Context Window）**：相当于 AI 一次对话能“记住的草稿纸大小”。一次塞给它几千行代码或超长聊天记录时，太早说的话可能会被挤出去忘掉。
- **AI 幻觉（Hallucination）**：AI 有时候会**一本正经地胡说八道**（比如编造一个不存在的命令参数或函数名）。所以 AI 给的建议一定要亲自运行验证！
- **通用对话模型 vs 深度思考推理模型**：普通模型回复飞快，适合解释概念、翻译报错；推理模型（Thinking / Reasoning）会先在心里打草稿推演几步，更适合排查复杂 Bug 和梳理数学逻辑。
- **网页聊天 vs API Key**：在官网网页里直接打字聊天（通常免费或按月订阅）最适合日常提问；而 **API Key** 是一串专属密码密钥，填进本地 Agent 工具后，工具就能按实际使用量直接呼叫云端大模型（一般非常便宜，几块钱能用很久）。

## 二、现在主流的大模型有哪些？

目前最适合高校同学和机器人学习场景的主流模型主要分为两类：

### 1. 国产高性价比 / 校园网直连主力（首选）

- **DeepSeek（深度求索）**：开源推理与代码能力非常能打，中文解释极其自然，API 价格极低且校园网直连稳定，**是零基础和实验室日常学习的首选**。
- **Qwen（通义千问）**：阿里开源生态庞大，代码与综合能力均衡，适合国内网络直连与多工具接入。
- **GLM（智谱）**：中文理解与工程任务表现扎实，API 与免费额度对学生比较友好。
- **Kimi（月之暗面）**：长文档阅读能力突出，适合把一整篇英文规则 PDF 或长教程丢进去总结。

### 2. 国际一线主力

- **Gemini（Google）**：超长上下文和多模态（看图、看报错截图）能力突出。通过 **Google Antigravity** 平台，免费账号即可使用高速的 **Gemini Helium**，进阶订阅档还可使用 **Gemini Neon** 等旗舰推理模型。
- **GPT（OpenAI）**：综合能力均衡、生态成熟，适合需要跨领域推理与写文档的场景。

::: info 为什么本指南不推荐 Claude？
部分同学可能在一些老教程里听说过 Claude 或 Claude Code。这里说明一下本指南**不推荐**它们作为学习与开发主力的背景：

**2026 年 12 月，围绕 Claude 和 Anthropic 爆发了全球范围内的抵制浪潮（社区标签 `#DeClaude`）。** 核心导火索是 **12 月 18 日** Anthropic 宣布封锁外部用户使用新模型进行大模型预训练研究，同时保留自家内部模型的完整能力。此后一周内，叠加“偷偷降智”被坐实、版权诉讼升级、东亚 **851 吨毁书扫描** 曝光、科研界控诉和独立安全报告发酵，硅谷、全球开源社区与中国科技圈接连下场反制。

对高校同学而言，选择更开放、透明、高性价比且稳定可用的 **DeepSeek、Qwen、Gemini、GPT** 等生态，既省心也更符合开源科研精神。
:::

## 三、什么是 AI Agent（智能体）？

很多新手分不清“在网页里问 AI”和“用 AI Agent”有什么区别。一张表秒懂：

| 对比维度 | 普通聊天网页（如网页版 DeepSeek） | AI Agent / 编程智能体 |
| --- | --- | --- |
| 形象类比 | **只动嘴的顾问** | **长了手脚的副驾驶** |
| 怎么看你的代码 | 你得自己复制粘贴一段代码发给它 | **直接打开并阅读整个项目文件夹**里的多个文件 |
| 怎么改代码和跑命令 | 它输出文字，你手动复制回编辑器、自己去终端跑 | **能直接帮你编辑文件、运行终端命令** |
| 遇到报错怎么办 | 你再把报错截图复制发给它 | **自动看到终端报错，分析原因并继续修复** |
| 最适合什么时候用 | 刚入门问概念、让它当“私人助教” | 熟悉基础后，用来读懂大型开源项目、辅助排错与开发 |

## 四、推荐用什么 Agent 与什么模型？怎么安装？

按网络环境、预算和上手难度，本指南重点推荐以下三个主力选择：

### 主力推荐一：DeepSeek Harness（`dsh`）—— 国产开源首选

**DeepSeek Harness**（命令行工具名 `dsh`）是 DeepSeek AI 官方开源的模块化 Agent 框架，也是目前对**国内高校网络、零基础同学与学生预算最友好**的 Agent。

- **仓库与文档**：
  - GitHub：<https://github.com/deepseek-ai/deepseek-harness>
  - 官方文档：<https://deepseek-harness.github.io/deepseek-harness/>

#### 为什么重点推荐它？

1. **“万物皆插件（Everything is a plugin）”架构**：底层基于 Cordis 框架，没有死板封闭的“黑盒内核”——模型接口、工具、记忆存储、界面全都是可自由插拔的插件。
2. **Creator Mode（对话造插件）**：你可以直接在聊天里让它现场写一个符合自己习惯的新插件、新工具并挂载启用，可玩性极强。
3. **多形态协同，新手极客都能用**：官方直接提供零基础友好的本地浏览器 **Web UI**，同时社区也支持终端 CLI / 全屏 TUI（类似仪表盘的命令行界面）以及 IDE 集成，共享同一套配置与上下文。
4. **开箱直连 DeepSeek**：填入 DeepSeek 开放平台的 API Key 就能立刻用上，也兼容其他主流 OpenAI 格式模型接口。

#### 手把手安装与启动（约 3 分钟）

1. **前置准备：安装 Node.js**
   前往 [Node.js 官网](https://nodejs.org/) 下载安装 LTS / 最新版本（**推荐 Node.js 24+**）。装完重开终端，运行下面命令验证：
   ```bash
   node -v
   ```
   > 正常会看到类似 `v24.x.x` 的版本号输出。

2. **一键启动本地 Web UI（不需要手动克隆仓库）**
   在任意终端里执行：
   ```bash
   npx @deepseek-ai/dsh web
   ```
   > 首次运行会自动拉取 `@deepseek-ai/dsh` 包并启动本地服务，默认地址是 `http://127.0.0.1:3080`，浏览器会自动打开页面。（如果你不想让它自动弹窗，可以加 `--no-open` 参数。）

3. **首次使用只需 2 步配置**
   - 点击界面中的 **Settings → Models**，填入你的 **DeepSeek API Key**（可在 DeepSeek 开放平台申请，充几块钱就够新手用很久）并保存。
   - 点击 **Choose workspace**，选中你想让 Agent 协助的项目文件夹（比如练习目录或 `BahiaRT-MujOCo-base`），就可以开始让它帮你读代码、讲原理和排错了！

::: details 进阶玩家：插件管理与源码运行
如果你想折腾社区插件（例如终端 TUI 界面），可以在命令行通过 profile 安装插件：
```bash
dsh plugin --profile <profile-name> add <package-name>
```
也可以直接从 GitHub 源码构建（需要 Node.js 24+、`pnpm` 与 Git）：
```bash
git clone https://github.com/deepseek-ai/deepseek-harness.git
cd deepseek-harness
pnpm install && pnpm run build
pnpm dsh web
```
:::

---

### 主力推荐二：Google Antigravity —— 国际一线 AI-First 平台

如果你能正常访问 Google 服务，**Google Antigravity** 是目前体验非常完整的国际一线开发平台（官网：<https://antigravity.google>）。它覆盖多种形态：

- **桌面 App 与独立 IDE**：开箱即用的可视化 Agent 工作台；
- **编辑器扩展**：支持直接装进 **VS Code**、JetBrains、Zed 等常用编辑器；
- **终端 `agy` CLI**：轻量快速的命令行终端 Agent。

模型方面，登录 Google 账号即可使用 **Gemini Helium**（免费档可用，速度快、适合高频编码与问答）；Pro / Ultra 等进阶档还可使用旗舰推理模型 **Gemini Neon**。

#### 安装方式

- **图形界面（App / IDE / VS Code 插件）**：直接打开 <https://antigravity.google> 选择对应系统下载安装。
- **终端 `agy` CLI 一键安装**：
  - **Ubuntu / macOS**：
    ```bash
    curl -fsSL https://antigravity.google/cli/install.sh | bash
    ```
  - **Windows（PowerShell）**：
    ```powershell
    irm https://antigravity.google/cli/install.ps1 | iex
    ```
  安装完成后重开终端，输入 `agy` 回车，按屏幕提示用 Google 账号完成登录即可开始使用。

---

### 主力推荐三：ChatGPT 桌面 App —— 一站式集成聊天、Work 模式与 Codex

如果你习惯用 OpenAI 的 **GPT** 系列，现在不用再在多个工具之间来回切换了。官方的 **ChatGPT 桌面 App** 已经把三种常用工作模式整合进了同一个软件里：

- **Chat（聊天模式）**：平时遇到陌生概念、报错信息或英语文档，随手打开就问；
- **Work 模式**：适合结合本地文件与多来源资料，帮你做调研、整理学习笔记、实验报告、文档和表格；
- **内置 Codex 编码 Agent**：直接在软件侧边栏里打开本地项目文件夹，阅读多个代码文件、预览代码修改差异（diff）并执行开发任务——**零基础同学不用先折腾命令行，也能直接用上 Codex**。

#### 安装方式

- **全平台官方下载（Windows / macOS / Ubuntu）**：前往官方下载页 <https://chatgpt.com/download> 下载对应系统安装包。
- **Ubuntu 安装**：在官网下载 Linux **`.deb`** 安装包后，双击用软件中心安装，或在下载目录执行：
  ```bash
  sudo apt install ./chatgpt-*.deb
  ```
  （若文件名不同，输入 `sudo apt install ./` 后按 <kbd>Tab</kbd> 自动补全即可。）装完在应用菜单打开 **ChatGPT** 登录账号，就能直接同时使用 Chat、Work 模式与 Codex。
- **Windows 快捷安装**：除官网安装包外，也可以在微软商店搜索 **ChatGPT** 安装，或在终端运行：
  ```powershell
  winget install --id 9PLM9XGG6VKS -s msstore
  ```

---

### 其他可选 Agent 速览

除了上面三个主力方案，你也可以按喜好了解：

| 工具 | 形态 | 特点与安装方式 |
| --- | --- | --- |
| **VS Code + Cline** | 编辑器侧边栏插件 | 开源免费，在 VS Code 扩展商店搜 `Cline` 安装即可，可自由填入 DeepSeek / Qwen 等 API Key。 |
| **VS Code + GitHub Copilot** | 编辑器补全与对话 | 大学生可用学校教育邮箱申请 GitHub Student Pack 免费体验。 |
| **OpenCode** | 开源终端 CLI | 多模型切换极其灵活，Linux/macOS 执行：`curl -fsSL https://opencode.ai/v2/install \| bash` |
| **Codex CLI** | OpenAI 官方终端 CLI | 适合习惯纯终端工作的同学配合 GPT 使用，执行：`npm install -g @openai/codex`（或官方脚本 `curl -fsSL https://chatgpt.com/codex/install.sh \| sh`） |

## 五、新手使用 Agent 的 3 条安全红线

AI Agent 真的能替你改文件、敲命令，所以**权力越大越要注意安全**：

1. **执行终端命令前一定要看一眼**：如果 Agent 请求运行 `rm -rf`、`sudo`、修改硬盘分区或操作 `.git` 目录，搞不明白就先点拒绝（Cancel），让它先用大白话解释这条命令会干什么。
2. **让 Agent 大改代码前先 Git 存档**：学会 Git 后，每次让 Agent 改项目之前先做一次 `git commit`；万一改乱了，一秒就能完整退回。
3. **绝对不要泄露你的 API Key**：API Key 相当于你的饭卡密码——不要发到微信群截图里，也不要写进 `.py` 代码后推送到公开的 GitHub 仓库。

::: tip 下一步
工具认识清楚了，最关键的是“怎么用才不废掉自己的思考能力”。请接着阅读 [如何正确用 AI 学习与提问](./ai-and-asking.md)。
:::
