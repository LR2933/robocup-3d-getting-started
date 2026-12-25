---
title: 常见问题与排错手册
description: 汇总 Ubuntu 双系统、GitHub SSH、pipx/uv 环境、端口占用与 MuJoCo 渲染等高频问题的排查步骤
stage: 阶段三 · 项目实战
duration: 按需查阅
level: 工具手册
---

# 常见问题与排错手册

遇到报错先别慌，下面汇总了实验室同学在入门阶段最容易踩到的坑和对应的排查步骤。

## 一、环境与双系统

### 1. 装完双系统切回 Windows，发现时间慢了 8 小时
原因是 Windows 把主板时间当本地时间，Ubuntu 把它当 UTC 时间。在 Ubuntu 终端运行一次即可修复：

```bash
sudo timedatectl set-local-rtc 1 --adjust-system-clock
```

### 2. 重启调整分区后出现 BitLocker 蓝屏索要恢复密钥
这是 Windows 出厂默认开启“设备加密”导致的。用手机登录你绑定这台电脑的微软账号，在微软账户“设备”页面查找 48 位 BitLocker 恢复密钥解锁，进入系统后建议先关闭设备加密再继续装机。

### 3. U 盘做完启动盘，开机启动菜单里看不到它
1. 确认 Rufus 中**分区方案**选的是 **GPT**。
2. 确认 BIOS 中 **Secure Boot（安全启动）** 已关闭。
3. 换一个主板直连的 USB 接口（尽量不用扩展坞）。
4. 若仍无法引导，重新用 Rufus 制作启动盘，弹窗时改选 **写入 DD 映像模式**。

### 4. Ubuntu 安装界面黑屏或卡死
双显卡笔记本常见原因。重启进 BIOS 将显卡模式临时改成 **混合模式**，再重新选择 **Try or Install Ubuntu**；装完进桌面后去“软件和更新 → 附加驱动”安装专有驱动。

---

## 二、网络与 Git

### 5. `ssh -T git@github.com` 一直超时
很多校园网屏蔽了 SSH 默认的 22 端口。在 `~/.ssh/config` 中写入以下配置，改走 443 端口：

```text
Host github.com
  Hostname ssh.github.com
  Port 443
  User git
```

然后重新运行 `ssh -T git@github.com` 验证。

### 6. `uv sync` 下载依赖极慢或超时
临时切到国内 PyPI 镜像源重试：

```bash
UV_DEFAULT_INDEX=https://pypi.tuna.tsinghua.edu.cn/simple uv sync
```

### 7. Git 推送时提示 `Permission denied (publickey)`
1. 检查是否执行过 `cat ~/.ssh/id_ed25519.pub` 并完整粘贴到 GitHub 的 **SSH and GPG keys** 中。
2. 检查远程仓库地址是不是 SSH 格式（`git@github.com:...`）而不是 HTTPS 格式（用 `git remote -v` 查看）。
3. 用 `ssh -T git@github.com` 确认认证是否成功。

---

## 三、服务器与底层代码

### 8. 输入 `rcssservermj` 或 `uv` 提示 `command not found`
刚装完工具，当前终端的 `PATH` 环境变量还没刷新。依次检查：

- 先**完全关闭并重新打开一个终端**再试。
- 若 `pipx` 装的命令仍找不到，执行一次 `pipx ensurepath` 并重开终端。
- 若 `uv` 仍找不到，执行 `source $HOME/.local/bin/env`（或检查 `~/.bashrc` 中是否包含 `~/.local/bin`）。

### 9. 启动服务器提示端口 `60000` / `60001` 已被占用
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

### 10. 启动 `uv run ./start.sh` 提示 `Permission denied`
脚本没有可执行权限，加上权限后再运行：

```bash
chmod +x start.sh
# 如果是自己新建的 start_7v7.sh，同样需要：
chmod +x start_7v7.sh
```

### 11. 球员启动了，但终端一直提示连接服务器失败
1. 检查另一个终端里的 `rcssservermj` 是否已经成功启动并正在监听 `127.0.0.1:60000`。
2. 不要在同一时间运行两个服务器实例（例如既跑了 `pipx` 版的 `rcssservermj` 又跑了源码版的 `rcss`）。
3. 确认先启动服务器，等看到 `Starting Simulation loop.` 后再启动 `./start.sh`。

### 12. 两个终端各自正常，但 MuJoCo 窗口黑屏或帧率极低
- 确认你是在**原生双系统**中运行（WSL2 / 虚拟机图形渲染性能普遍偏低）。
- 笔记本用户确认电源已插上（电池模式会限制独显性能），并确认已安装对应显卡驱动。

---

## 如何在实验室群里高效提问？

上面的清单没覆盖到你的问题时，在群里提问请尽量一次给齐这四样信息，学长和队友能最快帮你定位：

1. **我正在做哪一步**：例如“快速启动 · 第 4 步 `uv run ./start.sh`”。
2. **我执行的完整命令**：直接复制终端里输入的那一行。
3. **完整的报错截图或文字**：不要只发“报错了”“打不开”，也不要截掉最下面那几行关键报错。
4. **我的环境与已经尝试过的操作**：例如“Ubuntu 24.04 双系统，已试过 `./kill.sh` 和重开终端”。
