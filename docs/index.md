---
layout: home

hero:
  name: RoboCup 3D 仿真入门指南
  text: 安徽理工大学 RoboCup 实验室
  tagline: 从 Linux 双系统搭建、Shell / Git / Python 基础，到启动仿真服务器与底层代码的完整入门路线
  actions:
    - theme: brand
      text: 开始阅读
      link: /environment/linux-overview
    - theme: alt
      text: 快速启动项目
      link: /project/quick-start
    - theme: alt
      text: 3D 组任务清单
      link: /tasks/task-list

features:
  - icon: 💻
    title: 一、环境搭建
    details: 对比虚拟机、WSL2 与双系统，手把手安装 Ubuntu 24.04 双系统，并了解如何从源码安装最新版仿真服务器。
    link: /environment/linux-overview
  - icon: 🛠️
    title: 二、必备基础
    details: 掌握终端 Shell 的基本使用、Git 与 lazygit 版本控制、SSH 连接 GitHub 以及 Python 面向对象编程课程。
    link: /basics/linux-shell
  - icon: 🚀
    title: 三、项目实战
    details: 安装 pipx 和 uv，部署 rcssservermj 仿真服务器，拉取并启动 BahiaRT-MujOCo-base 底层代码。
    link: /project/quick-start
  - icon: 🏁
    title: 四、任务与作业
    details: 从修改启动脚本与球场配置开始上手球队代码，完成 OOP 暑期作业，并探索强化学习等进阶方向。
    link: /tasks/task-list
---

::: tip 阅读建议
建议先完成**环境搭建**与 **Linux / Git 基础**，**Python / OOP** 和**项目实战**可以同时进行；如果有基础，甚至可以直接开始[快速启动仿真与底层代码](/project/quick-start)。
:::

## 源码与贡献

本入门指南的源码托管在 <https://github.com/LR2933/robocup-3d-getting-started>。

欢迎 **Star** 和 **PR**！如果你在学习过程中发现问题或有更好的经验补充，欢迎直接提交 Pull Request 一起完善文档。
