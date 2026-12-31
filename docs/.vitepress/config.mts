import { defineConfig } from 'vitepress'
import taskLists from 'markdown-it-task-lists'

export default defineConfig({
  lang: 'zh-CN',
  title: 'RoboCup 3D 仿真入门指南',
  description: '面向零基础同学的安徽理工大学 RoboCup 实验室 3D 仿真入门指南：双轨解耦、VS Code、Python、AI Agent、WSL2 与 Ubuntu 双系统、实战任务',
  base: '/robocup-3d-getting-started/',
  cleanUrls: true,
  lastUpdated: true,

  sitemap: {
    hostname: 'https://lr2933.github.io/robocup-3d-getting-started/'
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/robocup-3d-getting-started/favicon.svg' }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: light)', content: '#ffffff' }],
    ['meta', { name: 'theme-color', media: '(prefers-color-scheme: dark)', content: '#0d1117' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:title', content: 'RoboCup 3D 仿真入门指南' }],
    ['meta', { property: 'og:description', content: '面向零基础同学的安徽理工大学 RoboCup 实验室 3D 仿真入门指南：双轨解耦、VS Code、Python、AI Agent、WSL2 与 Ubuntu 双系统、实战任务' }]
  ],

  markdown: {
    image: {
      lazyLoading: true
    },
    container: {
      tipLabel: '提示',
      warningLabel: '注意',
      dangerLabel: '警告',
      infoLabel: '说明',
      detailsLabel: '展开查看'
    },
    config(md) {
      md.use(taskLists)
    }
  },

  themeConfig: {
    logo: {
      light: '/logo.svg',
      dark: '/logo-white.svg',
      alt: 'RoboCup 3D 指南'
    },
    siteTitle: 'RoboCup 3D 指南',

    nav: [
      { text: '起步导读', link: '/start/overview', activeMatch: '/start/' },
      { text: '编程入门', link: '/learn/vscode-setup', activeMatch: '/learn/' },
      { text: 'Ubuntu 环境', link: '/environment/linux-overview', activeMatch: '/environment/' },
      { text: '仿真实战', link: '/project/quick-start', activeMatch: '/project/' },
      { text: '工具与进阶', link: '/reference/glossary', activeMatch: '/reference/' }
    ],

    sidebar: [
      {
        text: '起步导读',
        items: [
          { text: '欢迎加入与双轨学习地图', link: '/start/overview' },
          { text: '零基础电脑通识', link: '/start/computer-basics' },
          { text: '认识大模型与 AI Agent', link: '/start/ai-and-agents' },
          { text: '如何正确用 AI 学习与提问', link: '/start/ai-and-asking' }
        ]
      },
      {
        text: '轨道 A · 编程入门（不限系统）',
        items: [
          { text: '安装与使用 VS Code', link: '/learn/vscode-setup' },
          { text: 'Python（一）第一行代码与变量', link: '/learn/python-1-basics' },
          { text: 'Python（二）判断、循环与列表字典', link: '/learn/python-2-control' },
          { text: 'Python（三）函数、类与面向对象', link: '/learn/python-3-functions-oop' },
          { text: '命令行（终端）零基础入门', link: '/learn/terminal-basics' },
          { text: 'Git 与 GitHub 零基础入门', link: '/learn/git-basics' }
        ]
      },
      {
        text: '轨道 B · Ubuntu 环境搭建',
        items: [
          { text: 'Linux 环境选型与装前准备', link: '/environment/linux-overview' },
          { text: '在 Windows 11 上安装与使用 WSL2', link: '/environment/wsl2-guide' },
          { text: 'Ubuntu 双系统安装教程', link: '/environment/ubuntu-dual-boot' },
          { text: '装完 Ubuntu 后的第一小时', link: '/environment/ubuntu-post-install' },
          { text: 'Bonus：认识 Neovim', link: '/environment/bonus-neovim' },
          { text: 'Bonus：实用终端工具', link: '/environment/bonus-terminal-tools' }
        ]
      },
      {
        text: '双轨汇合 · 仿真实战',
        items: [
          { text: '跑起第一场机器人足球', link: '/project/quick-start' },
          { text: '热身：5 分钟完成第一次改代码', link: '/project/first-code-change' },
          { text: '底层代码架构与读码指南', link: '/project/codebase-guide' },
          { text: '3D 仿真实战任务清单', link: '/project/task-list' },
          { text: '编译与打包二进制球队', link: '/project/build-binary' }
        ]
      },
      {
        text: '工具与进阶',
        items: [
          { text: '零基础术语白话词典', link: '/reference/glossary' },
          { text: '常见问题与排错手册', link: '/reference/troubleshooting' },
          { text: '进阶选修：CS61A 与强化学习', link: '/reference/advanced-resources' }
        ]
      }
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: '搜索文档',
            buttonAriaLabel: '搜索文档'
          },
          modal: {
            noResultsText: '无法找到相关结果',
            resetButtonTitle: '清除查询条件',
            displayDetails: '显示详细列表',
            backButtonTitle: '关闭搜索',
            footer: {
              selectText: '选择',
              selectKeyAriaLabel: '回车键',
              navigateText: '切换',
              navigateUpKeyAriaLabel: '向上箭头',
              navigateDownKeyAriaLabel: '向下箭头',
              closeText: '关闭',
              closeKeyAriaLabel: '退出键'
            }
          }
        }
      }
    },

    outline: {
      level: [2, 3],
      label: '本页目录'
    },

    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'medium'
      }
    },

    editLink: {
      pattern: 'https://github.com/LR2933/robocup-3d-getting-started/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页面'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/LR2933/robocup-3d-getting-started' }
    ],

    footer: {
      message: '安徽理工大学 RoboCup 实验室 · 3D 仿真组',
      copyright: 'Copyright © 安徽理工大学 RoboCup 实验室'
    }
  }
})
