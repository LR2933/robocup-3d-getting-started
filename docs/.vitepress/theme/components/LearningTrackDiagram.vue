<script setup lang="ts">
import { withBase } from 'vitepress'

const REF_LINKS = [
  { text: '零基础术语白话词典', link: '/reference/glossary' },
  { text: '常见问题与排错手册', link: '/reference/troubleshooting' },
  { text: '进阶选修：CS61A 与强化学习', link: '/reference/advanced-resources' }
]
</script>

<template>
  <figure class="track-diagram" aria-label="RoboCup 3D 双轨解耦学习路线图">
    <!-- 第一步：起步导读 -->
    <a class="td-card td-entry" :href="withBase('/start/overview')">
      <div class="td-card-head">
        <span class="td-badge td-badge-blue">起步导读</span>
        <span class="td-time">约 45 分钟 · 无需提前装环境</span>
      </div>
      <strong class="td-title">建立认知，不踩第一道坑</strong>
      <p class="td-desc">欢迎与双轨地图 → 零基础电脑通识 → 认识大模型与 AI Agent → 如何正确用 AI 提问</p>
    </a>

    <!-- 向下分叉提示 -->
    <div class="td-fork" aria-hidden="true">
      <span class="td-fork-line" />
      <span class="td-fork-pill">两条轨道自由决定先后，互不阻塞</span>
      <span class="td-fork-line" />
    </div>

    <!-- 第二步：双轨并行 -->
    <div class="td-tracks">
      <a class="td-card td-track-a" :href="withBase('/learn/vscode-setup')">
        <div class="td-card-head">
          <span class="td-badge td-badge-green">轨道 A · 编程与工具入门</span>
          <span class="td-platform">Windows / Ubuntu 通用</span>
        </div>
        <strong class="td-title">先在现有电脑把代码练顺手</strong>
        <ul class="td-steps">
          <li>安装与使用 VS Code</li>
          <li>Python（一）第一行代码与变量</li>
          <li>Python（二）判断、循环与列表字典</li>
          <li>Python（三）函数、类与面向对象</li>
          <li>命令行（终端）与 Git 零基础入门</li>
        </ul>
        <span class="td-meta">约 1–2 周 · 零基础推荐先走这条</span>
      </a>

      <a class="td-card td-track-b" :href="withBase('/environment/linux-overview')">
        <div class="td-card-head">
          <span class="td-badge td-badge-amber">轨道 B · Ubuntu 环境搭建</span>
          <span class="td-platform">适配自学或线下装机</span>
        </div>
        <strong class="td-title">先用 WSL2 体验，再按需装双系统</strong>
        <ul class="td-steps">
          <li>Linux 环境选型与装前检查</li>
          <li>在 Windows 11 上安装与使用 WSL2（推荐先体验）</li>
          <li>Ubuntu 双系统安装与装后第一小时（进阶原生性能）</li>
          <li>Bonus（选学）：Neovim 与实用终端工具</li>
        </ul>
        <span class="td-meta">约 2–4 小时 · 可等线下集中装机时完成</span>
      </a>
    </div>

    <!-- 向下汇合箭头 -->
    <div class="td-merge" aria-hidden="true">
      <svg viewBox="0 0 24 20" fill="none" class="td-arrow">
        <line x1="12" y1="1" x2="12" y2="16" stroke="currentColor" stroke-width="1.8" />
        <path d="M6 11L12 17L18 11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span class="td-merge-text">两条轨道都完成后，在这里汇合</span>
    </div>

    <!-- 第三步：双轨汇合 -->
    <a class="td-card td-converge" :href="withBase('/project/quick-start')">
      <div class="td-card-head">
        <span class="td-badge td-badge-blue">双轨汇合 · 仿真实战</span>
        <span class="td-time">仅 Ubuntu · 循序渐进</span>
      </div>
      <strong class="td-title">跑起机器人足球，亲手改出你的第一支球队</strong>
      <p class="td-desc">跑起第一场机器人足球 → 热身：5 分钟完成第一次改代码 → 底层代码架构与读码指南 → 3D 仿真实战任务清单（1.1–1.6） → 编译与打包二进制球队</p>
    </a>

    <!-- 底部常驻工具strip -->
    <div class="td-refs">
      <span class="td-refs-label">随时查阅</span>
      <div class="td-refs-links">
        <a
          v-for="item in REF_LINKS"
          :key="item.link"
          class="td-ref-link"
          :href="withBase(item.link)"
        >
          {{ item.text }}
        </a>
      </div>
    </div>
  </figure>
</template>

<style scoped>
.track-diagram {
  margin: 1.5rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.td-card {
  display: flex;
  flex-direction: column;
  gap: 0.48rem;
  padding: 1.15rem 1.25rem;
  border-radius: 12px;
  border: 1px solid var(--rc-card-border);
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
  text-decoration: none;
  color: inherit;
  transition: border-color 0.16s ease, background-color 0.16s ease;
}

.td-card:hover {
  border-color: var(--vp-c-brand-1);
}

.td-card-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem 0.75rem;
}

.td-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.58rem;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
}

.td-badge-blue {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.td-badge-green {
  background-color: rgba(15, 92, 65, 0.12);
  color: #0f5c41;
}

.dark .td-badge-green {
  background-color: rgba(63, 185, 132, 0.16);
  color: #56d39c;
}

.td-badge-amber {
  background-color: var(--rc-accent-soft);
  color: var(--rc-accent);
}

.td-time,
.td-platform {
  font-size: 0.78rem;
  color: var(--vp-c-text-3);
}

.td-title {
  font-size: 1.03rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.38;
}

.td-desc {
  margin: 0 !important;
  font-size: 0.875rem;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.td-entry,
.td-converge {
  border-left: 4px solid var(--vp-c-brand-1);
}

.td-track-a {
  border-left: 4px solid #0f5c41;
}

.dark .td-track-a {
  border-left-color: #3fb984;
}

.td-track-b {
  border-left: 4px solid var(--rc-accent);
}

.td-tracks {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.9rem;
}

.td-steps {
  margin: 0.15rem 0 0 !important;
  padding-left: 1.15rem !important;
  font-size: 0.86rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.td-steps li {
  margin: 0.18rem 0 !important;
}

.td-meta {
  margin-top: auto;
  padding-top: 0.45rem;
  border-top: 1px dashed var(--vp-c-divider);
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-3);
}

.td-fork {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.1rem 0;
}

.td-fork-line {
  flex: 1;
  height: 1px;
  background-color: var(--vp-c-divider);
}

.td-fork-pill {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  padding: 0.16rem 0.75rem;
  white-space: nowrap;
}

.td-merge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  color: var(--vp-c-brand-1);
  padding: 0.05rem 0;
}

.td-arrow {
  width: 20px;
  height: 18px;
}

.td-merge-text {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--vp-c-text-2);
}

.td-refs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1rem;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  border: 1px dashed var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
}

.td-refs-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--vp-c-text-3);
  white-space: nowrap;
}

.td-refs-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 1.1rem;
}

.td-ref-link {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(9, 105, 218, 0.35);
}

.dark .td-ref-link {
  text-decoration-color: rgba(88, 166, 255, 0.4);
}

.td-ref-link:hover {
  color: var(--vp-c-brand-2);
  text-decoration-color: currentColor;
}

@media (max-width: 720px) {
  .td-tracks {
    grid-template-columns: 1fr;
  }

  .td-fork-pill {
    white-space: normal;
    text-align: center;
  }
}
</style>
