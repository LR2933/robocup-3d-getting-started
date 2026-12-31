---
title: 常见问题与排错手册
description: 汇总零基础常见报错、Ubuntu 双系统、GitHub SSH、uv/Node.js 环境、端口占用与 MuJoCo 渲染等高频排查方案
stage: 工具与进阶
platform: 随时查阅
duration: 按需查阅
level: 工具手册
goal: 遇到常见红字报错时，能按清单快速自己定位并修复
---

# 常见问题与排错手册

遇到报错先别慌——绝大多数问题别人都已经踩过一次了！先按下面的分类找找看，如果没覆盖到，再去文末看怎么向 AI 或群里高效求助。

## 零、零基础入门高频卡点

### 1. Python 报 `SyntaxError: invalid character`（语法错误）
九成是混进了**中文全角标点**，比如中文括号 `（）`、中文引号 `“”`、中文冒号 `：`。切换成英文输入法重写报错那一行标点，按 <kbd>Ctrl</kbd>+<kbd>S</kbd> 保存后再运行。

### 2. Python 报 `IndentationError`（缩进错误）
Python 靠缩进（4 个空格）区分哪些代码归 `if`、`for`、`def` 管辖。检查报错行上下是否多敲/少敲了空格，或者混用了 Tab 与空格。

### 3. Windows 提示 `'python' 不是内部或外部命令`
安装 Python 时漏勾了 **`Add python.exe to PATH`**。重新双击 Python 安装包选择 Modify（或卸载重装），把底部那个勾打上，然后**完全关闭并重开 VS Code** 再试。

### 4. Ubuntu 输入 `sudo` 密码时，屏幕上一个字都不显示
**完全正常！** Linux 为了防旁人偷看密码长度，输密码时故意不显示任何星号 `*`。只管盲打完你的开机密码，直接按回车就行。

### 5. 提示 `git: command not found` 或 `curl: command not found`
全新的 Ubuntu 系统默认可能没装这两个工具。执行一次即可补齐：

```bash
sudo apt update && sudo apt install -y git curl
```

### 6. 运行 `npx @deepseek-ai/dsh web` 提示 `npx: command not found`
说明还没安装 **Node.js**（推荐使用 **Node.js 24+**）。前往 [Node.js 官网](https://nodejs.org/) 下载安装，重开终端后用 `node -v` 验证即可。

---

## 一、环境与双系统

### 7. 装完双系统切回 Windows，发现时间慢了 8 小时
原因是 Windows 把主板时间当本地时间，Ubuntu 把它当 UTC 时间。在 Ubuntu 终端运行一次即可修复：

```bash
sudo timedatectl set-local-rtc 1 --adjust-system-clock
```

### 8. 重启调整分区后出现 BitLocker 蓝屏索要恢复密钥
这是 Windows 出厂默认开启“设备加密”导致的。用手机登录你绑定这台电脑的微软账号，在微软账户“设备”页面查找 48 位 BitLocker 恢复密钥解锁，进入系统后建议先关闭设备加密再继续装机。

### 9. U 盘做完启动盘，开机启动菜单里看不到它
1. 确认 Rufus 中**分区方案**选的是 **GPT**。
2. 确认 BIOS 中 **Secure Boot（安全启动）** 已关闭。
3. 换一个主板直连的 USB 接口（尽量不用扩展坞）。
4. 若仍无法引导，重新用 Rufus 制作启动盘，弹窗时改选 **写入 DD 映像模式**。

### 10. Ubuntu 安装界面黑屏或卡死
双显卡笔记本常见原因。重启进 BIOS 将显卡模式临时改成 **混合模式**，再重新选择 **Try or Install Ubuntu**；装完进桌面后去“软件和更新 → 附加驱动”安装专有驱动。

> 如果你是在 Windows 11 上使用 **WSL2** 遇到安装报错（如 `0x80370102`）、代理未镜像、忘记 `sudo` 密码或跨盘读写卡顿，请直接查阅 [在 Windows 11 上安装与使用 WSL2](../environment/wsl2-guide.md)。

---

## 二、网络与 Git

### 11. `ssh -T git@github.com` 一直超时
很多校园网屏蔽了 SSH 默认的 22 端口。在 `~/.ssh/config` 中写入以下配置，改走 443 端口：

```text
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
```

然后重新运行 `ssh -T git@github.com` 验证。

### 12. `uv sync` 或 `uv tool install` 下载依赖极慢或超时
临时切到国内 PyPI 镜像源重试：

```bash
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv sync
# 安装仿真服务器同理：
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv tool install rcsssmj
```

### 13. Git 推送时提示 `Permission denied (publickey)`
1. 检查是否执行过 `cat ~/.ssh/id_ed25519.pub` 并完整粘贴到 GitHub 的 **SSH and GPG keys** 中。
2. 检查远程仓库地址是不是 SSH 格式（`git@github.com:...`）而不是 HTTPS 格式（用 `git remote -v` 查看）。
3. 用 `ssh -T git@github.com` 确认认证是否成功。

---

## 三、服务器与底层代码

### 14. 输入 `rcssservermj` 或 `uv` 提示 `command not found`
刚装完工具，当前终端的 `PATH` 环境变量还没刷新。依次检查：

- 先**完全关闭并重新打开一个终端**再试。
- 若 `uv tool install` 装的 `rcssservermj` 找不到，执行一次 `uv tool update-shell` 并重开终端。
- 若 `uv` 仍找不到，执行 `source $HOME/.local/bin/env`（或检查 `~/.bashrc` 中是否包含 `~/.local/bin`）。

### 15. 启动服务器提示端口 `60000` / `60001` 已被占用
说明上次的 `rcssservermj` 没有关干净。检查并结束残留进程：

```bash
# 查看占用端口的进程
ps aux | grep rcssservermj

# 结束残留服务器进程
pkill -f rcssservermj
```

如果是球员进程没有退出干净，在 `BahiaRT-MujOCo-base` 目录下执行：

```bash
./kill.sh
```

### 16. 启动 `uv run ./start.sh` 提示 `Permission denied`
脚本没有可执行权限，加上权限后再运行：

```bash
chmod +x start.sh
# 编译打包脚本同理：
chmod +x build_binary.sh
```

### 17. `uv sync` 报错无法拉取 `logging`（如 `logging==0.4.9.6`）
`BahiaRT-MujOCo-base` 的 `pyproject.toml` **第 14 行**误把 Python 3 内置标准库 `logging` 写成了第三方依赖（`"logging (>=0.4.9.6,<0.5.0.0)",`）。用 VS Code 或编辑器打开 `pyproject.toml`，**整行删除第 14 行并保存**，再重新运行 `uv sync` 即可。

### 18. 球员启动了，但终端一直提示连接服务器失败
1. 检查另一个终端里的 `rcssservermj` 是否已经成功启动并正在监听 `127.0.0.1:60000`。
2. 不要在同一时间运行两个 `rcssservermj` 服务器实例（会抢占 `60000` 和 `60001` 端口）。
3. 确认先启动服务器，等看到 `Starting Simulation loop.` 后再启动 `./start.sh`。

### 19. 两个终端各自正常，但 MuJoCo 窗口黑屏或帧率极低
- 确认你是在**原生双系统**中运行（WSL2 / 虚拟机图形渲染性能普遍偏低）。
- 笔记本用户确认电源已插上（电池模式会限制独显性能），并确认已安装对应显卡驱动。
- 若因电脑性能不足导致机器人动作抖动/物理不稳定，启动服务器时可改用同步模式：`rcssservermj --sync --no-realtime`。

---

## 还没解决？向 AI 或实验室群求助！

上面的清单没覆盖到你的报错时，强烈建议先看看 [如何正确用 AI 学习与提问](../start/ai-and-asking.md)：里面有 **3 套可以直接复制套用的 AI 排错提问模板**，以及在实验室群里一次给齐 **4 样关键信息**（哪一步、完整命令、完整报错截图、环境与已试操作）的方法。
