import { defineConfig } from 'vitepress'
import taskLists from 'markdown-it-task-lists'

export default defineConfig({
  lang: 'zh-CN',
  title: 'RoboCup 3D 仿真入门指南',
  description: '安徽理工大学 RoboCup 实验室 3D 仿真组入门指南、环境搭建、底层架构导读与任务文档',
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
    ['meta', { property: 'og:description', content: '安徽理工大学 RoboCup 实验室 3D 仿真组入门指南、环境搭建、底层架构导读与任务文档' }]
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
      { text: '导学', link: '/guide/overview', activeMatch: '/guide/' },
      { text: '环境搭建', link: '/environment/linux-overview', activeMatch: '/environment/' },
      { text: '必备基础', link: '/basics/linux-shell', activeMatch: '/basics/' },
      { text: '项目实战', link: '/project/quick-start', activeMatch: '/project/' },
      { text: '实战与练习', link: '/tasks/task-list', activeMatch: '/tasks/' }
    ],

    sidebar: [
      {
        text: '导学',
        items: [
          { text: '认识 RoboCup 3D 与学习路线', link: '/guide/overview' }
        ]
      },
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
          { text: '快速启动仿真与底层代码', link: '/project/quick-start' },
          { text: '底层代码架构与读码指南', link: '/project/codebase-guide' },
          { text: '常见问题与排错手册', link: '/project/troubleshooting' }
        ]
      },
      {
        text: '实战与练习',
        items: [
          { text: '3D 仿真实战任务', link: '/tasks/task-list' },
          { text: 'OOP 专项练习：CS61A', link: '/tasks/oop-homework' }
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
