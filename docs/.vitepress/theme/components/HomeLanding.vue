<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { withBase } from 'vitepress'
import LearningTrackDiagram from './LearningTrackDiagram.vue'

interface HeroPlayer {
  unum: number
  label: string
  coords: string
  x: number
  y: number
  isGk?: boolean
}

const HERO_PLAYERS: HeroPlayer[] = [
  { unum: 1, label: '守门员', coords: '(-25.8, 0.0)', x: 64, y: 165, isGk: true },
  { unum: 2, label: '左后卫', coords: '(-17.6, +7.9)', x: 136, y: 102 },
  { unum: 3, label: '右后卫', coords: '(-17.6, -7.9)', x: 136, y: 228 },
  { unum: 4, label: '后腰', coords: '(-12.1, 0.0)', x: 184, y: 165 },
  { unum: 5, label: '左边锋', coords: '(-5.5, +10.4)', x: 234, y: 84 },
  { unum: 6, label: '右边锋', coords: '(-5.5, -10.4)', x: 234, y: 246 },
  { unum: 7, label: '前锋', coords: '(-2.2, 0.0)', x: 266, y: 165 }
]

const PATHFINDERS = [
  {
    audience: '完全零基础，还没装 Ubuntu',
    summary: '先看起步导读与电脑通识，用现有 Windows 电脑就能学 VS Code 和 Python。',
    actionText: '从起步导读开始',
    link: '/start/overview'
  },
  {
    audience: '刚参加完装机 / 已有 Ubuntu',
    summary: '先完成装完 Ubuntu 后的第一小时配置，再按需补基础或启动仿真。',
    actionText: '查看装后配置',
    link: '/environment/ubuntu-post-install'
  },
  {
    audience: '准备搭建 Linux 环境',
    summary: '先看环境选型并用 Windows 11 WSL2 无痛体验 Ubuntu，后续再按需装双系统。',
    actionText: '开始搭建环境',
    link: '/environment/linux-overview'
  },
  {
    audience: '环境就绪，直接跑仿真',
    summary: '熟悉终端与 Python，直接部署仿真服务器与底层球队代码。',
    actionText: '启动第一场仿真',
    link: '/project/quick-start'
  }
]

const TOOLBOX_ITEMS = [
  {
    title: '零基础术语白话词典',
    desc: '遇到路径、环境变量、SSH、API Key 等陌生词？支持实时搜索与生活类比，一查就懂。',
    actionText: '打开词典',
    link: '/reference/glossary'
  },
  {
    title: '大模型与 AI Agent 指南',
    desc: '看懂 LLM 与 Agent 的区别，了解 DeepSeek Harness、Google Antigravity 与 ChatGPT App 的安装与安全用法。',
    actionText: '了解 AI 工具',
    link: '/start/ai-and-agents'
  },
  {
    title: '常见问题与排错手册',
    desc: '汇总零基础语法报错、双系统时间差、校园网 SSH、端口占用与渲染问题排查方案。',
    actionText: '查找解决办法',
    link: '/reference/troubleshooting'
  },
  {
    title: '实战任务与进度追踪',
    desc: '勾出你的每一步学习成果，本地自动保存进度，按节奏推进 7v7 底层代码改造。',
    actionText: '打开任务清单',
    link: '/project/task-list'
  }
]

const activeUnum = shallowRef<number>(1)

const activePlayer = computed(
  () => HERO_PLAYERS.find((player) => player.unum === activeUnum.value) ?? HERO_PLAYERS[0]
)
</script>

<template>
  <div class="home-wrap">
    <!-- Hero：非对称双栏 -->
    <section class="hero-section">
      <div class="hero-copy">
        <p class="hero-org">安徽理工大学 RoboCup 实验室 · 3D 仿真组</p>
        <h1 class="hero-title">不会编程也能上手，从零写出你的第一支 3D 仿真足球队</h1>
        <p class="hero-lead">
          写给完全没有计算机基础的同学——不用焊电路，也不用进组前会写代码。先把基础概念、VS Code、Python 与 AI 工具练顺手，再和 Ubuntu 仿真环境汇合，一步步让 7 名人形机器人在虚拟球场上踢起比赛。
        </p>
        <div class="hero-actions">
          <a class="cta-primary" :href="withBase('/start/overview')">我是零基础，从头开始</a>
          <a class="cta-secondary" :href="withBase('/project/quick-start')">老手直达：快速启动仿真</a>
        </div>
      </div>

      <div class="hero-visual" aria-label="交互式 7v7 仿真球场示意">
        <svg class="hero-pitch" viewBox="0 0 540 330" role="img" aria-label="RoboCup 3D 7v7 球场坐标系示意">
          <rect x="0" y="0" width="540" height="330" rx="14" class="hp-outer" />
          <rect x="34" y="34" width="472" height="262" class="hp-turf" />
          <rect v-for="i in 5" :key="i" :x="34 + (i - 1) * 94.4" y="34" width="47.2" height="262" class="hp-stripe" />

          <!-- 边线、中线、中圈与禁区 -->
          <rect x="34" y="34" width="472" height="262" class="hp-line" />
          <line x1="270" y1="34" x2="270" y2="296" class="hp-line" />
          <circle cx="270" cy="165" r="42" class="hp-line" />
          <circle cx="270" cy="165" r="3" class="hp-dot" />
          <rect x="34" y="96" width="66" height="138" class="hp-line" />
          <rect x="440" y="96" width="66" height="138" class="hp-line" />
          <rect x="22" y="138" width="12" height="54" class="hp-goal" />
          <rect x="506" y="138" width="12" height="54" class="hp-goal" />

          <!-- 坐标指示 -->
          <text x="270" y="22" text-anchor="middle" class="hp-label">7v7 仿真球场示意 · 点击圆点查看球员位置</text>
          <text x="48" y="314" text-anchor="start" class="hp-label">己方半场</text>
          <text x="492" y="314" text-anchor="end" class="hp-label">敌方半场</text>

          <!-- 球员节点 -->
          <g
            v-for="player in HERO_PLAYERS"
            :key="player.unum"
            class="hp-node"
            :class="{ 'is-gk': player.isGk, 'is-active': activeUnum === player.unum }"
            role="button"
            tabindex="0"
            :aria-label="`${player.unum} 号 ${player.label}，坐标 ${player.coords}`"
            @mouseenter="activeUnum = player.unum"
            @focus="activeUnum = player.unum"
            @click="activeUnum = player.unum"
            @keydown.enter.prevent="activeUnum = player.unum"
            @keydown.space.prevent="activeUnum = player.unum"
          >
            <circle v-if="activeUnum === player.unum" :cx="player.x" :cy="player.y" r="18" class="hp-ring" />
            <circle :cx="player.x" :cy="player.y" r="12" class="hp-player" />
            <text :x="player.x" :y="player.y + 4" text-anchor="middle" class="hp-num">{{ player.unum }}</text>
          </g>
        </svg>

        <div class="hero-pitch-bar" aria-live="polite">
          <span class="hp-bar-role" :class="{ 'is-gk': activePlayer.isGk }">
            #{{ activePlayer.unum }} {{ activePlayer.label }}
          </span>
          <span class="hp-bar-coord">{{ activePlayer.coords }} m</span>
          <a class="hp-bar-link" :href="withBase('/project/codebase-guide')">打开完整坐标图</a>
        </div>
      </div>
    </section>

    <!-- 四情景精准分流 -->
    <section class="pathfinder-section" aria-label="按当前情况选择起点">
      <div class="pathfinder-grid">
        <a
          v-for="item in PATHFINDERS"
          :key="item.link"
          class="pathfinder-item"
          :href="withBase(item.link)"
        >
          <span class="pf-audience">{{ item.audience }}</span>
          <span class="pf-summary">{{ item.summary }}</span>
          <span class="pf-action">{{ item.actionText }}</span>
        </a>
      </div>
    </section>

    <!-- 双轨解耦学习路线 -->
    <section class="curriculum-section" aria-labelledby="curriculum-title">
      <div class="section-head">
        <h2 id="curriculum-title" class="section-title">双轨解耦学习路线</h2>
        <p class="section-desc">不用一上来就折腾硬盘分区：编程入门与 Linux 环境拆成两条独立轨道，先用 WSL2 体验，再按需装双系统。</p>
      </div>
      <LearningTrackDiagram />
    </section>

    <!-- 新手常用工具箱 -->
    <section class="toolbox-section" aria-labelledby="toolbox-title">
      <div class="section-head">
        <h2 id="toolbox-title" class="section-title">随时能用的新手工具箱</h2>
        <p class="section-desc">学习途中卡壳了、遇到陌生词了，或者想看看 AI 助手怎么装，直接点这里。</p>
      </div>

      <div class="toolbox-grid">
        <a
          v-for="item in TOOLBOX_ITEMS"
          :key="item.link"
          class="toolbox-card"
          :href="withBase(item.link)"
        >
          <h3 class="tb-title">{{ item.title }}</h3>
          <p class="tb-desc">{{ item.desc }}</p>
          <span class="tb-action">{{ item.actionText }}</span>
        </a>
      </div>
    </section>

    <!-- 编写说明与协作收尾 -->
    <section class="contrib-section" aria-labelledby="contrib-title">
      <div class="ai-notice" role="note" aria-label="编写说明">
        <strong class="ai-notice-title">编写说明</strong>
        <p class="ai-notice-text">
          本教程在编写过程中大量使用了 AI 辅助生成，可能存在疏漏或与最新版本有出入的地方。遇到任何不确定的内容，欢迎随时在实验室群里提问，或直接私信学长确认。
        </p>
      </div>

      <div class="contrib-body">
        <div>
          <h2 id="contrib-title" class="contrib-title">发现哪里没看懂，或有更好的踩坑经验？</h2>
          <p class="contrib-desc">
            文档源码托管于 GitHub，欢迎实验室同学在入门后提交 Pull Request 补充截图、通俗解释或排错方案。
          </p>
        </div>
        <div class="contrib-actions">
          <a
            class="cta-secondary"
            href="https://github.com/LR2933/robocup-3d-getting-started"
            target="_blank"
            rel="noopener noreferrer"
          >
            访问 GitHub 仓库
          </a>
          <a class="cta-text" :href="withBase('/reference/troubleshooting')">查看排错手册</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-wrap {
  max-width: 1152px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
}

/* Hero */
.hero-section {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: 3rem;
  padding: 2rem 0 3.25rem;
}

.hero-org {
  margin: 0 0 0.85rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.hero-title {
  margin: 0;
  font-size: clamp(1.95rem, 3.4vw, 2.75rem);
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.025em;
  color: var(--vp-c-text-1);
  text-wrap: balance;
}

.hero-lead {
  margin: 1.15rem 0 0;
  font-size: 1.02rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
  max-width: 54ch;
}

.hero-actions {
  margin-top: 1.8rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.cta-primary,
.cta-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.68rem 1.35rem;
  border-radius: 8px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.16s ease, border-color 0.16s ease, color 0.16s ease;
}

.cta-primary {
  background-color: var(--rc-btn-primary-bg);
  color: var(--rc-btn-primary-text);
  border: 1px solid var(--rc-btn-primary-bg);
}

.cta-primary:hover {
  background-color: var(--rc-btn-primary-hover);
  border-color: var(--rc-btn-primary-hover);
  color: var(--rc-btn-primary-text);
}

.cta-secondary {
  background-color: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-border);
}

.cta-secondary:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cta-text {
  display: inline-flex;
  align-items: center;
  padding: 0.68rem 0.6rem;
  font-size: 0.93rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.cta-text:hover {
  color: var(--vp-c-brand-2);
}

/* Hero visual pitch */
.hero-visual {
  border: 1px solid var(--rc-card-border);
  border-radius: 14px;
  overflow: hidden;
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-img);
}

.hero-pitch {
  display: block;
  width: 100%;
  height: auto;
}

.hp-outer {
  fill: var(--rc-pitch-border);
}

.hp-turf {
  fill: var(--rc-pitch-surface);
}

.hp-stripe {
  fill: var(--rc-pitch-stripe);
}

.hp-line {
  fill: none;
  stroke: var(--rc-pitch-line);
  stroke-width: 1.8;
}

.hp-dot {
  fill: var(--rc-pitch-line);
}

.hp-goal {
  fill: rgba(255, 255, 255, 0.14);
  stroke: var(--rc-pitch-line);
  stroke-width: 1.6;
}

.hp-label {
  fill: rgba(235, 248, 242, 0.86);
  font-family: var(--vp-font-family-base);
  font-size: 11px;
}

.hp-node {
  cursor: pointer;
  outline: none;
}

.hp-ring {
  fill: rgba(255, 255, 255, 0.22);
  stroke: #ffffff;
  stroke-width: 1.6;
}

.hp-player {
  fill: #e7f5ee;
  stroke: #0a3c2a;
  stroke-width: 2;
}

.hp-node.is-gk .hp-player {
  fill: #f0a43c;
  stroke: #4a2d04;
}

.hp-num {
  fill: #0b2e21;
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-weight: 700;
  pointer-events: none;
}

.hp-node.is-gk .hp-num {
  fill: #2c1a02;
}

.hero-pitch-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 0.9rem;
  padding: 0.65rem 0.95rem;
  background-color: var(--vp-c-bg-soft);
  border-top: 1px solid var(--vp-c-divider);
  font-size: 0.84rem;
}

.hp-bar-role {
  font-weight: 700;
  color: var(--vp-c-brand-1);
}

.hp-bar-role.is-gk {
  color: var(--rc-accent);
}

.hp-bar-coord {
  font-family: var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
}

.hp-bar-link {
  color: var(--vp-c-brand-1);
  font-weight: 600;
  text-decoration: none;
  margin-left: auto;
}

.hp-bar-link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* 4-way Pathfinder strip */
.pathfinder-section {
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 1.9rem 0;
}

.pathfinder-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.35rem 1.65rem;
}

.pathfinder-item {
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
  text-decoration: none;
  padding: 0.25rem 0;
  border-radius: 6px;
}

.pf-audience {
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.pf-summary {
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.pf-action {
  margin-top: auto;
  padding-top: 0.25rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(9, 105, 218, 0.32);
}

.dark .pf-action {
  text-decoration-color: rgba(88, 166, 255, 0.38);
}

.pathfinder-item:hover .pf-action {
  color: var(--vp-c-brand-2);
  text-decoration-color: currentColor;
}

/* Curriculum & Toolbox sections */
.curriculum-section,
.toolbox-section {
  padding-top: 3.5rem;
}

.section-head {
  margin-bottom: 1.5rem;
}

.section-title {
  margin: 0;
  font-size: 1.55rem;
  font-weight: 750;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.section-desc {
  margin: 0.45rem 0 0;
  font-size: 0.96rem;
  color: var(--vp-c-text-2);
}

.toolbox-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.toolbox-card {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  padding: 1.2rem 1.3rem;
  border-radius: 12px;
  border: 1px solid var(--rc-card-border);
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.16s ease;
}

.toolbox-card:hover {
  border-color: var(--vp-c-brand-1);
}

.tb-title {
  margin: 0;
  font-size: 1.04rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.tb-desc {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.62;
  color: var(--vp-c-text-2);
}

.tb-action {
  margin-top: auto;
  padding-top: 0.35rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(9, 105, 218, 0.32);
}

.dark .tb-action {
  text-decoration-color: rgba(88, 166, 255, 0.38);
}

.toolbox-card:hover .tb-action {
  color: var(--vp-c-brand-2);
  text-decoration-color: currentColor;
}

/* Contribution footer band */
.contrib-section {
  margin-top: 3.75rem;
  padding-top: 2rem;
  border-top: 1px solid var(--vp-c-divider);
}

.ai-notice {
  margin-bottom: 1.5rem;
  padding: 0.9rem 1.15rem;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  border-left: 4px solid var(--vp-custom-block-warning-border);
  background-color: var(--vp-custom-block-warning-bg);
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
}

.ai-notice-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-custom-block-warning-text);
}

.ai-notice-text {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--vp-c-text-1);
}

.contrib-body {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem 2rem;
}

.contrib-title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.contrib-desc {
  margin: 0.4rem 0 0;
  font-size: 0.94rem;
  color: var(--vp-c-text-2);
  max-width: 58ch;
}

.contrib-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}

/* Responsive */
@media (max-width: 960px) {
  .hero-section {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding: 1.25rem 0 2.5rem;
  }

  .pathfinder-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem 1.5rem;
  }
}

@media (max-width: 600px) {
  .home-wrap {
    padding: 1.5rem 1.1rem 3rem;
  }

  .pathfinder-grid,
  .toolbox-grid {
    grid-template-columns: 1fr;
  }

  .hp-bar-link {
    margin-left: 0;
  }
}
</style>
