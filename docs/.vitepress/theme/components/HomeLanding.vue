<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { withBase } from 'vitepress'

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
    audience: '零基础新生',
    summary: '刚加入实验室，还没有 Linux 环境或 Git / Python 经验。',
    actionText: '从导学与环境选型开始',
    link: '/guide/overview'
  },
  {
    audience: '已有 Linux 环境',
    summary: '机器上已经装好 Ubuntu，希望直接配置 uv 并跑起仿真。',
    actionText: '进入快速启动教程',
    link: '/project/quick-start'
  },
  {
    audience: '已跑通底层代码',
    summary: 'MuJoCo 画面已正常显示，准备理解架构并着手改球队代码。',
    actionText: '打开架构导读与实战任务',
    link: '/tasks/task-list'
  }
]

const STAGES = [
  {
    num: '01',
    title: '环境搭建',
    duration: '约 2–4 小时',
    goal: '在原生硬件性能上装好 Ubuntu 24.04 双系统，并了解源码编译服务器的方法。',
    lessons: [
      { text: 'Linux 环境选型', link: '/environment/linux-overview' },
      { text: 'Ubuntu 双系统安装教程', link: '/environment/ubuntu-dual-boot' },
      { text: '从源码安装服务器', link: '/environment/server-from-source' }
    ]
  },
  {
    num: '02',
    title: '必备基础',
    duration: '约 1–2 周',
    goal: '能独立在终端操作文件与进程，用 Git 管理每一次改动，并掌握面向对象思维。',
    lessons: [
      { text: 'Linux 与 Shell 入门', link: '/basics/linux-shell' },
      { text: 'Git 与 GitHub 协作', link: '/basics/git-github' },
      { text: 'Python 与面向对象编程', link: '/basics/python-oop' }
    ]
  },
  {
    num: '03',
    title: '项目实战',
    duration: '约 2–3 小时',
    goal: '用 pipx 与 uv 启动 rcssservermj 服务器，读懂底层代码的感知-决策闭环。',
    lessons: [
      { text: '快速启动仿真与底层代码', link: '/project/quick-start' },
      { text: '底层代码架构与读码指南', link: '/project/codebase-guide' },
      { text: '常见问题与排错手册', link: '/project/troubleshooting' }
    ]
  },
  {
    num: '04',
    title: '实战与练习',
    duration: '按个人节奏推进',
    goal: '从 7v7 启动脚本、球场与站位改起，通过本地自测巩固 OOP 并向强化学习方向延伸。',
    lessons: [
      { text: '3D 仿真实战任务', link: '/tasks/task-list' },
      { text: 'OOP 专项练习：CS61A', link: '/tasks/oop-homework' }
    ]
  }
]

const STACK_ITEMS = [
  { name: 'Ubuntu 24.04', role: '比赛与开发环境' },
  { name: 'uv / pipx', role: 'Python 环境与工具' },
  { name: 'Git / lazygit', role: '版本控制与协作' },
  { name: 'rcssservermj', role: 'MuJoCo 仿真服务器' },
  { name: 'BahiaRT Base', role: '底层球员代码框架' },
  { name: 'PPO / RL', role: '进阶动作训练' }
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
        <h1 class="hero-title">从零搭建环境，写下你的第一支仿真球队</h1>
        <p class="hero-lead">
          这份入门手册带你按顺序走完 Linux 双系统搭建、Shell / Git / Python 基础、
          <code>rcssservermj</code> 仿真部署与 <code>BahiaRT-MujOCo-base</code> 底层代码改造，直到独立完成第一轮 7v7 比赛任务。
        </p>
        <div class="hero-actions">
          <a class="cta-primary" :href="withBase('/guide/overview')">开始学习路线</a>
          <a class="cta-secondary" :href="withBase('/project/quick-start')">快速启动仿真</a>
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
          <text x="270" y="22" text-anchor="middle" class="hp-label">55 × 36 m · x ∈ [-27.5, +27.5]</text>
          <text x="48" y="314" text-anchor="start" class="hp-label">己方 (-X)</text>
          <text x="492" y="314" text-anchor="end" class="hp-label">敌方 (+X)</text>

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

    <!-- 三入口分流条 -->
    <section class="pathfinder-section" aria-label="按当前基础选择起点">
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

    <!-- 四阶段顺序学习路线 -->
    <section class="curriculum-section" aria-labelledby="curriculum-title">
      <div class="section-head">
        <h2 id="curriculum-title" class="section-title">四阶段入门路线</h2>
        <p class="section-desc">推荐按顺序推进；其中 Python / OOP 与项目实战可并行学习。</p>
      </div>

      <ol class="stage-list">
        <li v-for="stage in STAGES" :key="stage.num" class="stage-row">
          <div class="stage-meta">
            <span class="stage-num">{{ stage.num }}</span>
            <h3 class="stage-title">{{ stage.title }}</h3>
            <span class="stage-duration">{{ stage.duration }}</span>
          </div>
          <p class="stage-goal">{{ stage.goal }}</p>
          <ul class="stage-lessons">
            <li v-for="lesson in stage.lessons" :key="lesson.link" class="stage-lesson-item">
              <a class="stage-lesson-link" :href="withBase(lesson.link)">{{ lesson.text }}</a>
            </li>
          </ul>
        </li>
      </ol>
    </section>

    <!-- 运行架构与工具链 -->
    <section class="arch-section" aria-labelledby="arch-title">
      <div class="section-head">
        <h2 id="arch-title" class="section-title">仿真运行架构与工具链</h2>
        <p class="section-desc">本组基于 MuJoCo 新一代仿真服务器，将物理仿真与球员决策彻底解耦。</p>
      </div>

      <div class="arch-diagram" role="img" aria-label="rcssservermj 与底层代码的通信端口示意">
        <div class="arch-box arch-server">
          <span class="arch-box-name">rcssservermj</span>
          <span class="arch-box-sub">MuJoCo 物理与裁判服务器</span>
          <div class="arch-ports">
            <span class="port-tag">TCP 60000 · 球员控制</span>
            <span class="port-tag">TCP 60001 · 画面监视</span>
          </div>
        </div>

        <div class="arch-bridge" aria-hidden="true">
          <span class="bridge-line" />
          <span class="bridge-label">实时状态与动作</span>
          <span class="bridge-line" />
        </div>

        <div class="arch-box arch-agent">
          <span class="arch-box-name">BahiaRT-MujOCo-base</span>
          <span class="arch-box-sub">多进程球员决策代码</span>
          <div class="arch-ports">
            <span class="port-tag">world / field · 世界模型</span>
            <span class="port-tag">decision_maker · 战术决策</span>
          </div>
        </div>
      </div>

      <dl class="stack-grid">
        <div v-for="item in STACK_ITEMS" :key="item.name" class="stack-item">
          <dt class="stack-name">{{ item.name }}</dt>
          <dd class="stack-role">{{ item.role }}</dd>
        </div>
      </dl>
    </section>

    <!-- 协作收尾 -->
    <section class="contrib-section" aria-labelledby="contrib-title">
      <div class="contrib-body">
        <div>
          <h2 id="contrib-title" class="contrib-title">发现问题或有更好的经验？</h2>
          <p class="contrib-desc">
            文档源码托管于 GitHub，欢迎实验室同学在踩坑后提交 Pull Request 补充截图、排错方案或学习笔记。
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
          <a class="cta-text" :href="withBase('/project/troubleshooting')">查看排错手册</a>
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
  font-size: clamp(2rem, 3.6vw, 2.85rem);
  font-weight: 800;
  line-height: 1.18;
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

.hero-lead code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.88em;
  padding: 0.12em 0.38em;
  border-radius: 5px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
  white-space: nowrap;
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
  fill: rgba(235, 248, 242, 0.82);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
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

/* Pathfinder strip */
.pathfinder-section {
  border-top: 1px solid var(--vp-c-divider);
  border-bottom: 1px solid var(--vp-c-divider);
  padding: 1.9rem 0;
}

.pathfinder-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem 2rem;
}

.pathfinder-item {
  display: flex;
  flex-direction: column;
  gap: 0.42rem;
  text-decoration: none;
  padding: 0.25rem 0;
  border-radius: 6px;
  transition: color 0.16s ease;
}

.pf-audience {
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.pf-summary {
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.pf-action {
  margin-top: 0.2rem;
  font-size: 0.88rem;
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

/* Curriculum rail */
.curriculum-section,
.arch-section {
  padding-top: 3.5rem;
}

.section-head {
  margin-bottom: 1.75rem;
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

.stage-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--vp-c-divider);
}

.stage-row {
  display: grid;
  grid-template-columns: 200px minmax(0, 1.2fr) minmax(0, 1fr);
  align-items: start;
  gap: 1rem 2rem;
  padding: 1.45rem 0;
  border-bottom: 1px solid var(--vp-c-divider);
}

.stage-meta {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.stage-num {
  font-family: var(--vp-font-family-mono);
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
}

.stage-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.stage-duration {
  font-size: 0.82rem;
  color: var(--vp-c-text-3);
}

.stage-goal {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.stage-lessons {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.stage-lesson-link {
  display: inline-block;
  font-size: 0.9rem;
  font-weight: 550;
  color: var(--vp-c-text-1);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: var(--vp-c-border);
  transition: color 0.15s ease, text-decoration-color 0.15s ease;
}

.stage-lesson-link:hover {
  color: var(--vp-c-brand-1);
  text-decoration-color: var(--vp-c-brand-1);
}

/* Architecture diagram */
.arch-diagram {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 150px minmax(0, 1fr);
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  border: 1px solid var(--rc-card-border);
  border-radius: 12px;
  background-color: var(--rc-surface-card);
}

.arch-box {
  padding: 1.1rem 1.2rem;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.arch-server {
  border-left: 4px solid var(--vp-c-brand-1);
}

.arch-agent {
  border-left: 4px solid var(--rc-accent);
}

.arch-box-name {
  font-family: var(--vp-font-family-mono);
  font-size: 1rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.arch-box-sub {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.arch-ports {
  margin-top: 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.port-tag {
  font-family: var(--vp-font-family-mono);
  font-size: 0.78rem;
  padding: 0.18rem 0.52rem;
  border-radius: 6px;
  background-color: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.arch-bridge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  text-align: center;
}

.bridge-line {
  width: 100%;
  height: 1px;
  background-color: var(--vp-c-border);
}

.bridge-label {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  white-space: nowrap;
}

.stack-grid {
  margin: 1.25rem 0 0;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 0.9rem;
}

.stack-item {
  padding: 0.75rem 0.85rem;
  border-top: 2px solid var(--vp-c-divider);
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.stack-name {
  font-family: var(--vp-font-family-mono);
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.stack-role {
  margin: 0;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}

/* Contribution footer band */
.contrib-section {
  margin-top: 3.75rem;
  padding-top: 2rem;
  border-top: 1px solid var(--vp-c-divider);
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
    grid-template-columns: 1fr;
    gap: 1.15rem;
  }

  .stage-row {
    grid-template-columns: 1fr;
    gap: 0.65rem;
  }

  .arch-diagram {
    grid-template-columns: 1fr;
  }

  .arch-bridge {
    flex-direction: row;
  }

  .stack-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .home-wrap {
    padding: 1.5rem 1.1rem 3rem;
  }

  .stack-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .hp-bar-link {
    margin-left: 0;
  }
}
</style>
