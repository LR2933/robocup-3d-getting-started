<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { withBase } from 'vitepress'

type CategoryKey = 'all' | 'system' | 'programming' | 'tools' | 'ai_sim'

interface GlossaryTerm {
  id: string
  term: string
  english: string
  category: Exclude<CategoryKey, 'all'>
  aliases: string
  plain: string
  analogy: string
  link: string
  linkText: string
}

const CATEGORIES: { key: CategoryKey; label: string }[] = [
  { key: 'all', label: '全部词条' },
  { key: 'system', label: '电脑与系统' },
  { key: 'programming', label: '编程与 Python' },
  { key: 'tools', label: '终端与 Git' },
  { key: 'ai_sim', label: 'AI 与 3D 仿真' }
]

const TERMS: GlossaryTerm[] = [
  // 电脑与系统
  {
    id: 'os',
    term: '操作系统',
    english: 'Operating System (OS)',
    category: 'system',
    aliases: 'Windows Ubuntu 系统',
    plain: '管理电脑硬件（CPU、内存、硬盘、屏幕）并让其他软件能跑起来的大管家。',
    analogy: '就像一栋大楼的物业总管，没有它，任何软件都不知道该住哪间房。',
    link: '/start/computer-basics',
    linkText: '零基础电脑通识'
  },
  {
    id: 'linux-ubuntu',
    term: 'Linux / Ubuntu',
    english: 'Linux Distribution',
    category: 'system',
    aliases: '乌班图 发行版',
    plain: 'Linux 是一套开源免费的系统内核，Ubuntu 是最流行、对新手最友好的“精装版”系统。',
    analogy: 'Linux 像发动机，Ubuntu 像装好座椅和空调、拿到就能开的整车。',
    link: '/environment/linux-overview',
    linkText: 'Linux 环境选型'
  },
  {
    id: 'dual-boot',
    term: '双系统',
    english: 'Dual Boot',
    category: 'system',
    aliases: 'Windows Ubuntu 共存',
    plain: '在一台电脑硬盘里划分独立空间，同时安装两套互不干扰的系统，开机时二选一进入。',
    analogy: '同一套房子里隔出两间独立卧室，一间打游戏办公，一间专门跑机器人仿真。',
    link: '/environment/ubuntu-dual-boot',
    linkText: 'Ubuntu 双系统安装'
  },
  {
    id: 'wsl2',
    term: 'WSL2',
    english: 'Windows Subsystem for Linux 2',
    category: 'system',
    aliases: 'Windows 子系统 Ubuntu 虚拟化',
    plain: 'Windows 官方提供的内置 Linux 子系统，不用给硬盘分区或重启，就能在 Windows 里直接运行完整的 Ubuntu 终端和命令行工具。',
    analogy: '就像在 Windows 这套大房子里无缝嵌进了一间迷你 Linux 工作室，随开随用，但跑重型 3D 渲染还是不如独立双系统。',
    link: '/environment/wsl2-guide',
    linkText: 'Windows 11 WSL2 教程'
  },
  {
    id: 'bios-uefi',
    term: 'BIOS / UEFI',
    english: 'Firmware Settings',
    category: 'system',
    aliases: '开机按F2 启动菜单 F12',
    plain: '电脑按下电源键、还没进入 Windows 之前最先醒来的底层设置界面，用来决定从硬盘还是 U 盘启动。',
    analogy: '就像汽车刚拧钥匙时的仪表自检菜单，平时不用动，装系统时进来改一下。',
    link: '/environment/ubuntu-dual-boot',
    linkText: 'Ubuntu 双系统安装'
  },
  {
    id: 'secure-boot',
    term: '安全启动',
    english: 'Secure Boot',
    category: 'system',
    aliases: 'BIOS 关闭验证',
    plain: '主板出厂的安全锁，防止未经认证的系统启动。安装 Ubuntu 双系统前通常需要暂时关闭它。',
    analogy: '像小区的门禁白名单，装新系统时要先暂时允许 U 盘这个“新访客”进来。',
    link: '/environment/ubuntu-dual-boot',
    linkText: 'Ubuntu 双系统安装'
  },
  {
    id: 'file-path',
    term: '文件路径',
    english: 'Absolute / Relative Path',
    category: 'system',
    aliases: '绝对路径 相对路径 目录',
    plain: '描述文件放在哪里的地址。绝对路径从最顶层写起（如 /home/lr/a.py）；相对路径从当前位置出发（如 ./start.sh）。',
    analogy: '绝对路径像“中国安徽省……XX室”，相对路径像“出门左转第三间”。',
    link: '/start/computer-basics',
    linkText: '零基础电脑通识'
  },
  {
    id: 'file-ext',
    term: '文件扩展名（后缀）',
    english: 'File Extension',
    category: 'system',
    aliases: '.py .sh .yaml .md .txt',
    plain: '文件名最后圆点后面的几个字母，用来告诉电脑这个文件是什么类型、该用什么软件打开。',
    analogy: '就像信封上贴的标签，“.py”表示 Python 代码，“.yaml”表示配置文件。',
    link: '/start/computer-basics',
    linkText: '零基础电脑通识'
  },

  // 编程与 Python
  {
    id: 'source-code',
    term: '源代码',
    english: 'Source Code',
    category: 'programming',
    aliases: '代码 纯文本',
    plain: '程序员用英语关键字和符号写给电脑看的指令说明书，本质上就是纯文本文件。',
    analogy: '就像写得非常严谨、没有任何模糊词的菜谱，电脑会严格照着执行。',
    link: '/start/computer-basics',
    linkText: '零基础电脑通识'
  },
  {
    id: 'vscode',
    term: '代码编辑器 / VS Code',
    english: 'Code Editor / IDE',
    category: 'programming',
    aliases: 'Visual Studio Code 写代码软件',
    plain: '专门用来写和看代码的软件，提供语法高亮、自动补全、报错提示和内置终端，千万别用 Word 写代码。',
    analogy: '记事本像白纸铅笔，VS Code 像带尺子、字典和查错灯的智能写字台。',
    link: '/learn/vscode-setup',
    linkText: '安装与使用 VS Code'
  },
  {
    id: 'interpreter',
    term: '解释器',
    english: 'Python Interpreter',
    category: 'programming',
    aliases: 'python python3 运行',
    plain: '负责把你写的 Python 代码一行行翻译成电脑听得懂的指令并执行出来的程序。',
    analogy: '就像一位随身同声传译，把人类好读的 Python 翻给只会 0 和 1 的电脑听。',
    link: '/learn/python-1-basics',
    linkText: 'Python 第一课'
  },
  {
    id: 'variable-type',
    term: '变量与数据类型',
    english: 'Variable & Data Type',
    category: 'programming',
    aliases: 'int float str bool 整数 小数 字符串 布尔',
    plain: '变量是用来存数据的带名字容器；数据类型决定里面装的是整数、小数、文字还是真/假。',
    analogy: '贴着“球号”“队名”标签的收纳盒，里面放着数字或纸条，随时可以取出来用或换掉。',
    link: '/learn/python-1-basics',
    linkText: 'Python 第一课'
  },
  {
    id: 'function',
    term: '函数',
    english: 'Function (def)',
    category: 'programming',
    aliases: '参数 返回值 return',
    plain: '把一段经常重复用的代码打包并起个名字，以后需要时只要喊它的名字并喂进参数就能得到结果。',
    analogy: '就像微波炉上的“热牛奶”按钮，不用每次重新调火力和秒数。',
    link: '/learn/python-3-functions-oop',
    linkText: 'Python 函数与 OOP'
  },
  {
    id: 'oop',
    term: '面向对象（类与对象）',
    english: 'OOP (Class & Object)',
    category: 'programming',
    aliases: 'class __init__ self 继承 方法 属性',
    plain: '用“类（class）”定义一类事物的共同数据和本领，再用它批量造出具体的“对象”（例如 7 名球员）。',
    analogy: '类是“球员设计图纸”，对象是图纸造出来的 1 号守门员、7 号前锋。',
    link: '/learn/python-3-functions-oop',
    linkText: 'Python 函数与 OOP'
  },
  {
    id: 'traceback',
    term: 'Traceback 报错',
    english: 'Stack Trace / Error Log',
    category: 'programming',
    aliases: '报错 异常 KeyError AttributeError SyntaxError',
    plain: '程序出错时 Python 打印的“破案报告”。看报错要从最底下往上读：最后一行是死因，往上一两行是出事文件与行号。',
    analogy: '就像快递物流单，先看最底下的“签收异常原因”，再往上追是在哪一站卡住的。',
    link: '/learn/python-3-functions-oop',
    linkText: 'Python 函数与 OOP'
  },
  {
    id: 'venv-uv',
    term: '虚拟环境与 uv',
    english: 'Virtual Environment (.venv) & uv',
    category: 'programming',
    aliases: 'uv sync uv run uv tool install 依赖包 沙盒',
    plain: '虚拟环境给每个项目划一个独立的 .venv 文件夹装 Python 依赖包，避免不同项目版本冲突。uv 是实验室统一推荐的高速管理工具，一站式负责 uv sync、uv run 与 uv tool install。',
    analogy: '给不同课程准备各自独立的书包，避免把数学笔记和实验器材混成一团。',
    link: '/project/quick-start',
    linkText: '跑起第一场机器人足球'
  },

  // 终端与 Git
  {
    id: 'terminal-shell',
    term: '终端 / Shell',
    english: 'Terminal / Bash',
    category: 'tools',
    aliases: '黑框框 命令行 CLI',
    plain: '用打字给电脑发指令的窗口。终端是“窗口外壳”，Shell（常见叫 Bash）是真正听懂并执行命令的程序。',
    analogy: '终端像微信聊天窗口，Shell 是对面那个秒回、手脚利索的电脑助理。',
    link: '/learn/terminal-basics',
    linkText: '命令行零基础入门'
  },
  {
    id: 'path-env',
    term: '环境变量 PATH',
    english: 'Environment Variable PATH',
    category: 'tools',
    aliases: 'command not found source bashrc',
    plain: '一份记录“去哪些文件夹找可执行程序”的清单。遇到 command not found，通常是刚装的工具还没加进这份清单或没重开终端。',
    analogy: '像通讯录里的快捷搜索范围，名字不在通讯录里，直接喊它系统就找不到。',
    link: '/learn/terminal-basics',
    linkText: '命令行零基础入门'
  },
  {
    id: 'sudo',
    term: 'sudo 与权限',
    english: 'Superuser Do / chmod',
    category: 'tools',
    aliases: '管理员 密码不显示 Permission denied',
    plain: 'sudo 表示“临时用管理员身份执行一次危险或系统级操作”。输密码时屏幕不会出现任何星号，是正常的安全保护。',
    analogy: '就像进机房要刷一次主管工卡，并且输密码时旁边人看不见你按了几位。',
    link: '/learn/terminal-basics',
    linkText: '命令行零基础入门'
  },
  {
    id: 'git-repo',
    term: 'Git 与仓库',
    english: 'Git & Repository (Repo)',
    category: 'tools',
    aliases: '版本控制 .git',
    plain: 'Git 是记录代码每次修改历史的本地工具；一个被 Git 管理的项目文件夹就叫“仓库”。',
    analogy: '就像给整个项目装了一台“时光机”，每次改代码都能留档、对比、后悔撤回。',
    link: '/learn/git-basics',
    linkText: 'Git 与 GitHub 入门'
  },
  {
    id: 'commit',
    term: 'Commit（提交）',
    english: 'Git Commit',
    category: 'tools',
    aliases: '存档 git add',
    plain: '把当前确认好的一批改动拍成一张永久快照并写一句说明，正式存进本地 Git 历史。',
    analogy: '玩单机游戏打 Boss 前手动按的那一次“保存进度”。',
    link: '/learn/git-basics',
    linkText: 'Git 与 GitHub 入门'
  },
  {
    id: 'github-ssh',
    term: 'GitHub 与 SSH Key',
    english: 'GitHub & SSH Key',
    category: 'tools',
    aliases: '远程仓库 git push 公钥 私钥',
    plain: 'GitHub 是放代码仓库的云端网站；SSH Key 是一对加密钥匙（公钥贴到网页，私钥留在本机），让你不用每次输密码就能安全上传代码。',
    analogy: 'GitHub 像云盘，SSH Key 像一把只有你这台电脑才有的专属门禁钥匙。',
    link: '/learn/git-basics',
    linkText: 'Git 与 GitHub 入门'
  },
  {
    id: 'neovim',
    term: 'Neovim 与模式编辑',
    english: 'Neovim / Modal Editing',
    category: 'tools',
    aliases: 'nvim vim LazyVim Bonus',
    plain: '运行在终端里的超轻量现代编辑器，区分“浏览指挥（普通模式）”和“打字（插入模式）”，配合快捷键和 LazyVim 插件极快且适合远程服务器。',
    analogy: '普通编辑器一直都在打字；Neovim 给键盘加了一套像打游戏一样的快捷连招系统。',
    link: '/environment/bonus-neovim',
    linkText: 'Bonus：认识 Neovim'
  },
  {
    id: 'terminal-tools',
    term: '终端效率工具',
    english: 'lazygit / yazi / tmux',
    category: 'tools',
    aliases: '分屏 后台运行 文件管理器 可视化Git Bonus',
    plain: '终端三件套：lazygit 可视化操作 Git，yazi 在终端里三栏浏览与预览文件，tmux 负责终端分屏和断网后继续后台跑训练。',
    analogy: '分别相当于终端里的 Git 仪表盘、极速资源管理器，以及不怕断电的云端多开桌面。',
    link: '/environment/bonus-terminal-tools',
    linkText: 'Bonus：实用终端工具'
  },

  // AI 与 3D 仿真
  {
    id: 'llm',
    term: '大语言模型',
    english: 'Large Language Model (LLM)',
    category: 'ai_sim',
    aliases: 'AI DeepSeek Gemini GPT Qwen GLM Kimi',
    plain: '读过海量文字和代码后学会“预测下一步最合理内容”的神经网络程序，擅长解释概念、写代码草稿、翻译报错。',
    analogy: '像一位读过整座图书馆、记忆力极强但偶尔会一本正经胡说（幻觉）的学霸。',
    link: '/start/ai-and-agents',
    linkText: '认识大模型与 AI Agent'
  },
  {
    id: 'ai-agent',
    term: 'AI Agent（智能体）',
    english: 'Coding Agent',
    category: 'ai_sim',
    aliases: 'DeepSeek Harness dsh Antigravity agy ChatGPT App Codex OpenCode',
    plain: '给大模型装上“手脚”后变成的智能助手：它不只陪你聊天，还能自己打开项目文件、修改代码、运行命令并看报错继续修。',
    analogy: '普通聊天网页是“只动嘴的顾问”，AI Agent 是“能帮你翻资料、敲命令的副驾驶”。',
    link: '/start/ai-and-agents',
    linkText: '认识大模型与 AI Agent'
  },
  {
    id: 'api-key',
    term: 'API Key',
    english: 'API Key / Token',
    category: 'ai_sim',
    aliases: '密钥 DeepSeek开放平台',
    plain: '一串用来证明“你是谁、该扣谁的额度”的专属密码字符串，填进 DeepSeek Harness 等工具后就能调用云端大模型。',
    analogy: '像你名下的水电卡/饭卡编号，绝对不能发到群里或推送到公开 GitHub 仓库。',
    link: '/start/ai-and-agents',
    linkText: '认识大模型与 AI Agent'
  },
  {
    id: 'client-server',
    term: '客户端-服务器架构',
    english: 'Client-Server',
    category: 'ai_sim',
    aliases: 'C/S 架构 解耦',
    plain: '把系统拆成两部分：服务端统一管规则和物理计算，客户端作为球员各自连上来收发数据。',
    analogy: '就像球场和裁判（服务端）与场上两支球队的球员大脑（客户端）分开工作。',
    link: '/start/overview',
    linkText: '欢迎与双轨学习地图'
  },
  {
    id: 'port',
    term: '端口（60000 / 60001）',
    english: 'TCP Port',
    category: 'ai_sim',
    aliases: '127.0.0.1 端口占用',
    plain: '电脑本机（127.0.0.1）上用来区分不同通信通道的门牌号：60000 负责球员发动作，60001 负责画面监视。',
    analogy: '就像同一栋大楼里的 60000 号窗口办球员入场，60001 号窗口看比赛直播。',
    link: '/reference/troubleshooting',
    linkText: '常见问题与排错手册'
  },
  {
    id: 'process',
    term: '进程',
    english: 'Process',
    category: 'ai_sim',
    aliases: 'ps pkill 残留进程',
    plain: '每一个正在运行中的程序实例。在 7v7 比赛中，服务器上会同时有 1 个仿真进程和 7 个独立运行的球员进程。',
    analogy: '一份代码文件是菜谱，每运行一次就是一个正在炒菜的厨师。',
    link: '/learn/terminal-basics',
    linkText: '命令行零基础入门'
  },
  {
    id: 'rcssservermj',
    term: 'rcssservermj',
    english: 'MuJoCo Soccer Server',
    category: 'ai_sim',
    aliases: '仿真服务器 MuJoCo rcsssmj',
    plain: 'RoboCup 3D 新一代官方仿真服务器，基于 MuJoCo 物理引擎计算重力、碰撞、比赛计时与裁判规则。',
    analogy: '就是整场机器人足球赛的“虚拟体育场 + 主裁判”。',
    link: '/project/quick-start',
    linkText: '跑起第一场机器人足球'
  },
  {
    id: 'bahiart-base',
    term: 'BahiaRT-MujOCo-base',
    english: 'Base Team Code',
    category: 'ai_sim',
    aliases: '底层代码 底层框架',
    plain: '实验室入门使用的 Python 开源球员代码框架，里面已经写好了走路、连接服务器等基础功能，你主要在这里改站位和策略。',
    analogy: '别人搭好毛坯房和水电，你直接进来做装修、安排战术阵型。',
    link: '/project/codebase-guide',
    linkText: '底层代码架构与读码指南'
  },
  {
    id: 'pitch-coords',
    term: '球场坐标系 (x, y)',
    english: 'Pitch Coordinates',
    category: 'ai_sim',
    aliases: '原点 半场 坐标',
    plain: '以球场正中心开球点为 (0, 0)，用一对数字 (x, y) 精确表示球和每位球员在球场上的物理位置（单位：米）。',
    analogy: '就像教室座位表“第几排第几列”，只不过原点搬到了正中央。',
    link: '/project/codebase-guide',
    linkText: '底层代码架构与读码指南'
  },
  {
    id: 'yaml-keyframe',
    term: 'YAML 关键帧',
    english: 'YAML Keyframe',
    category: 'ai_sim',
    aliases: '.yaml 动作 起身 踢球',
    plain: '用缩进整齐的纯文本文件记录机器人某个动作每一刻的关节角度，例如摔倒起身动作就保存在 get_up_back.yaml 里。',
    analogy: '就像翻页小动画的每一张关键姿态草图，机器人按顺序播放就能站起来。',
    link: '/project/codebase-guide',
    linkText: '底层代码架构与读码指南'
  },
  {
    id: 'binary-pyinstaller',
    term: '编译与二进制包（PyInstaller）',
    english: 'Binary Executable / PyInstaller',
    category: 'ai_sim',
    aliases: 'build_binary.sh tar.gz 打包 可执行文件 --onefile',
    plain: '把 Python 代码、解释器、依赖库以及关键帧/模型资源一起封装成独立可执行文件，让比赛裁判机无需安装 Python 环境即可直接运行球队。',
    analogy: '就像把菜谱、厨师和全套食材装进一个自带餐具的便携礼盒，走到哪台电脑打开就能直接开火。',
    link: '/project/build-binary',
    linkText: '编译与打包二进制球队'
  }
]

const activeCategory = shallowRef<CategoryKey>('all')
const query = shallowRef('')

const categoryCounts = computed(() => {
  const counts: Record<CategoryKey, number> = {
    all: TERMS.length,
    system: 0,
    programming: 0,
    tools: 0,
    ai_sim: 0
  }
  for (const item of TERMS) {
    counts[item.category] += 1
  }
  return counts
})

const filteredTerms = computed(() => {
  const q = query.value.trim().toLowerCase()
  return TERMS.filter((item) => {
    const matchCategory = activeCategory.value === 'all' || item.category === activeCategory.value
    if (!matchCategory) return false
    if (!q) return true
    const haystack = `${item.term} ${item.english} ${item.aliases} ${item.plain} ${item.analogy}`.toLowerCase()
    return haystack.includes(q)
  })
})

function categoryLabel(key: Exclude<CategoryKey, 'all'>): string {
  return CATEGORIES.find((c) => c.key === key)?.label ?? ''
}

function resetFilters() {
  activeCategory.value = 'all'
  query.value = ''
}
</script>

<template>
  <section class="glossary-wrap" aria-label="零基础术语白话词典">
    <form class="glossary-search-form" role="search" @submit.prevent>
      <label class="sr-only" for="glossary-search-input">搜索术语</label>
      <input
        id="glossary-search-input"
        v-model="query"
        type="search"
        class="glossary-input"
        placeholder="输入中文、英文或报错词搜索，例如：SSH、路径、Agent、60000……"
        autocomplete="off"
      />
      <button
        v-if="query || activeCategory !== 'all'"
        type="button"
        class="glossary-reset-btn"
        @click="resetFilters"
      >
        清空筛选
      </button>
    </form>

    <div class="glossary-cats" role="group" aria-label="按分类筛选术语">
      <button
        v-for="cat in CATEGORIES"
        :key="cat.key"
        type="button"
        class="cat-pill"
        :class="{ 'is-active': activeCategory === cat.key }"
        :aria-pressed="activeCategory === cat.key"
        @click="activeCategory = cat.key"
      >
        <span>{{ cat.label }}</span>
        <span class="cat-count">{{ categoryCounts[cat.key] }}</span>
      </button>
    </div>

    <p class="glossary-status" role="status" aria-live="polite">
      共显示 <strong>{{ filteredTerms.length }}</strong> 条词条
      <span v-if="query.trim()">（关键词：“{{ query.trim() }}”）</span>
    </p>

    <div v-if="filteredTerms.length > 0" class="glossary-grid">
      <article v-for="item in filteredTerms" :key="item.id" class="term-card">
        <div class="term-head">
          <div class="term-title-group">
            <h3 class="term-title">{{ item.term }}</h3>
            <span class="term-en">{{ item.english }}</span>
          </div>
          <span class="term-cat">{{ categoryLabel(item.category) }}</span>
        </div>
        <p class="term-plain">{{ item.plain }}</p>
        <p class="term-analogy"><strong>生活类比：</strong>{{ item.analogy }}</p>
        <div class="term-foot">
          <span class="term-where">相关章节：</span>
          <a class="term-link" :href="withBase(item.link)">{{ item.linkText }}</a>
        </div>
      </article>
    </div>

    <div v-else class="glossary-empty">
      <p class="empty-title">没有找到匹配的术语</p>
      <p class="empty-desc">可以换个更短的词试试，或者直接把陌生词丢给 AI 问一句“请用大白话解释一下”。</p>
      <button type="button" class="glossary-reset-btn" @click="resetFilters">恢复显示全部词条</button>
    </div>
  </section>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.glossary-wrap {
  margin: 1.5rem 0 2rem;
}

.glossary-search-form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.glossary-input {
  flex: 1;
  min-width: 240px;
  padding: 0.65rem 0.9rem;
  border-radius: 9px;
  border: 1px solid var(--vp-c-border);
  background-color: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  font-size: 0.92rem;
  line-height: 1.4;
  transition: border-color 0.15s ease;
}

.glossary-input:focus {
  border-color: var(--vp-c-brand-1);
  outline: 2px solid var(--vp-c-brand-soft);
  outline-offset: 0;
}

.glossary-reset-btn {
  padding: 0.5rem 0.95rem;
  border-radius: 9px;
  border: 1px solid var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease;
}

.glossary-reset-btn:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.glossary-cats {
  margin-top: 0.9rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.cat-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.72rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.82rem;
  font-weight: 550;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.cat-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cat-pill.is-active {
  background-color: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cat-count {
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
  opacity: 0.8;
  font-variant-numeric: tabular-nums;
}

.glossary-status {
  margin: 0.85rem 0 1rem !important;
  font-size: 0.84rem;
  color: var(--vp-c-text-3);
}

.glossary-status strong {
  color: var(--vp-c-text-1);
}

.glossary-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.term-card {
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
  padding: 1rem 1.1rem;
  border-radius: 11px;
  border: 1px solid var(--rc-card-border);
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
}

.term-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.5rem;
}

.term-title-group {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}

.term-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

.term-en {
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
  color: var(--vp-c-text-3);
  overflow-wrap: anywhere;
}

.term-cat {
  flex-shrink: 0;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.14rem 0.5rem;
  border-radius: 999px;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.term-plain,
.term-analogy {
  margin: 0 !important;
  font-size: 0.87rem;
  line-height: 1.58;
  color: var(--vp-c-text-2);
}

.term-analogy strong {
  color: var(--vp-c-text-1);
}

.term-foot {
  margin-top: auto;
  padding-top: 0.48rem;
  border-top: 1px dashed var(--vp-c-divider);
  font-size: 0.8125rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem;
}

.term-where {
  color: var(--vp-c-text-3);
}

.term-link {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(9, 105, 218, 0.35);
}

.dark .term-link {
  text-decoration-color: rgba(88, 166, 255, 0.4);
}

.term-link:hover {
  color: var(--vp-c-brand-2);
  text-decoration-color: currentColor;
}

.glossary-empty {
  padding: 2rem 1.25rem;
  border-radius: 11px;
  border: 1px dashed var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  text-align: center;
}

.empty-title {
  margin: 0 !important;
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.empty-desc {
  margin: 0.4rem 0 1rem !important;
  font-size: 0.88rem;
  color: var(--vp-c-text-2);
}

@media (max-width: 720px) {
  .glossary-grid {
    grid-template-columns: 1fr;
  }
}
</style>
