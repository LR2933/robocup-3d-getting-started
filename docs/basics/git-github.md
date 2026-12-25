# Git 与 GitHub 协作

## Git 有什么用？

有了 Git 以后，你再也不用担心把代码改坏了，你可以像游戏一样拥有存档点，可以随时回到任意一个存档。搭配 GitHub，你可以把你的代码上传到远程仓库，实现队伍里的协同合作。

Git 不仅可以创建存档，还可以创建平行世界，你在你的平行世界里修改代码不会影响你队友的代码；当代码确定无误了之后，可以把你的平行世界里的代码同步到主世界里。

刚开始学习 Git 可能会觉得很难、很不理解，这是正常的，上手了之后就离不开它了。这里推荐一个工具 **lazygit**，可以大大降低上手难度：

- **lazygit**：<https://github.com/jesseduffield/lazygit>

推荐学习资源：

- [Missing Semester - 版本控制（Git）](https://missing-semester-cn.github.io/2020/version-control/)
- [Pro Git 中文版](https://git-scm.com/book/zh/v2)
- [Learn Git Branching（Git 闯关游戏）](https://learngitbranching.js.org/)

![lazygit 界面截图](../assets/images/guide/lazygit.webp)

<p class="img-caption">lazygit 界面截图</p>

---

## 通过 SSH 连接 GitHub

如果没有 GitHub 账号，请先注册一个 GitHub 账号。以下操作均在 Linux 终端中进行。

### 1. 生成 SSH Key

在终端中输入以下命令，生成 SSH Key：

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

在后面的提示中一路回车即可，生成的公钥在 `~/.ssh/id_ed25519.pub` 中。

### 2. 将 SSH Key 添加到 GitHub

在 GitHub 中，点击右上角的头像，选择 **Settings**，在左侧选择 **SSH and GPG keys**，点击 **New SSH key**，将 `~/.ssh/id_ed25519.pub` 中的内容复制到 **Key** 中，Title 可以随便写，最后点击 **Add SSH key** 即可。

### 3. 测试 SSH 连接

在终端中输入以下命令，测试 SSH 连接是否成功：

```bash
ssh -T git@github.com
```

如果你看到类似 `Hi [your-username]! You've successfully authenticated...` 的提示，说明配置成功。

---

## 推送你的项目到 GitHub

### 1. 在 GitHub 创建一个新的仓库

在 GitHub 中，点击右上角的加号，选择 **New repository**，在 **Repository name** 下填写仓库名称，选择 Public 或 Private，最后点击 **Create repository** 即可。

### 2. 将本地代码推送到 GitHub

在终端中进入你的项目目录，把原本的 Git 仓库（`.git` 目录）删除后重新初始化并关联你的远程仓库。注意将 `your_username` 和 `your_repository_name` 替换为你自己的 GitHub 用户名和仓库名：

```bash
git remote add origin git@github.com:your_username/your_repository_name.git
git branch -M main
git push -u origin main
```

::: tip 下一步
配置好 Git 与 GitHub 后，可以继续学习 [Python 与面向对象编程](./python-oop.md)，或者直接前往 [3D 组任务清单](../tasks/task-list.md) 开始修改项目代码。
:::
