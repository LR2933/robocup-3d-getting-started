import { defineConfig } from 'vitepress'
import taskLists from 'markdown-it-task-lists'

export default defineConfig({
  lang: 'zh-CN',
  title: 'RoboCup 3D 仿真入门指南',
  description: '安徽理工大学 RoboCup 实验室 3D 仿真组入门指南、环境搭建与任务文档',
  base: '/robocup-3d-getting-started/',
  cleanUrls: true,
  lastUpdated: true,

  markdown: {
    image: {
      lazyLoading: true
    },
    config(md) {
      md.use(taskLists)
    }
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '环境搭建', link: '/environment/linux-overview', activeMatch: '/environment/' },
      { text: '必备基础', link: '/basics/linux-shell', activeMatch: '/basics/' },
      { text: '项目实战', link: '/project/quick-start', activeMatch: '/project/' },
      { text: '任务与作业', link: '/tasks/task-list', activeMatch: '/tasks/' }
    ],

    sidebar: [
      {
        text: '环境搭建',
        items: [
          { text: 'Linux 环境选型', link: '/environment/linux-overview' },
          { text: 'Ubuntu 双系统安装教程', link: '/environment/ubuntu-dual-boot' },
          { text: '从源码安装服务器', link: '/environment/server-from-source' }
        ]
      },
      {
        text: '必备基础',
        items: [
          { text: 'Linux 与 Shell 入门', link: '/basics/linux-shell' },
          { text: 'Git 与 GitHub 协作', link: '/basics/git-github' },
          { text: 'Python 与面向对象编程', link: '/basics/python-oop' }
        ]
      },
      {
        text: '项目实战',
        items: [
          { text: '快速启动仿真与底层代码', link: '/project/quick-start' }
        ]
      },
      {
        text: '任务与作业',
        items: [
          { text: '3D 组任务清单', link: '/tasks/task-list' },
          { text: '暑期作业：OOP', link: '/tasks/oop-homework' }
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
      label: '页面导航'
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    lastUpdated: {
      text: '最后更新于'
    },

    editLink: {
      pattern: 'https://github.com/LR2933/robocup-3d-getting-started/edit/main/docs/:path',
      text: '在 GitHub 上编辑此页面'
    },

    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',

    socialLinks: [
      { icon: 'github', link: 'https://github.com/LR2933/robocup-3d-getting-started' }
    ],

    footer: {
      message: '安徽理工大学 RoboCup 实验室 3D 仿真组',
      copyright: 'Copyright © 安徽理工大学 RoboCup 实验室'
    }
  }
})
