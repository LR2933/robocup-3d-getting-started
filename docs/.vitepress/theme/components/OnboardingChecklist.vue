<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { withBase } from 'vitepress'
import { useChecklistProgress } from '../composables/useChecklistProgress'

interface ChecklistTask {
  id: string
  label: string
  hint: string
  link?: string
  linkText?: string
}

interface ChecklistGroup {
  id: string
  title: string
  tasks: ChecklistTask[]
}

const GROUPS: ChecklistGroup[] = [
  {
    id: 'start',
    title: '起步与通识',
    tasks: [
      {
        id: 'start-overview',
        label: '读完欢迎页与双轨学习地图',
        hint: '搞清楚先走轨道 A 还是轨道 B，不用盲目死磕装机',
        link: '/start/overview',
        linkText: '双轨地图'
      },
      {
        id: 'start-computer',
        label: '建立电脑通识（系统、后缀名、路径与代码）',
        hint: 'Windows 开启显示文件扩展名，认识 .py / .sh / .yaml',
        link: '/start/computer-basics',
        linkText: '电脑通识'
      },
      {
        id: 'start-ai',
        label: '了解大模型与 AI Agent，并学会正确提问',
        hint: '重点了解 DeepSeek Harness、Google Antigravity 与 ChatGPT App',
        link: '/start/ai-and-agents',
        linkText: 'AI 与 Agent'
      }
    ]
  },
  {
    id: 'track-a',
    title: '轨道 A · 编程与工具入门（Windows / Ubuntu 通用）',
    tasks: [
      {
        id: 'learn-vscode',
        label: '安装并熟悉 VS Code 与必装插件',
        hint: '汉化、Python 插件、内置终端与全局搜索',
        link: '/learn/vscode-setup',
        linkText: 'VS Code 教程'
      },
      {
        id: 'learn-python',
        label: '学完站内 Python 三课（变量 → 控制流 → 函数与 OOP）',
        hint: '完成每课的足球主题动手小练习',
        link: '/learn/python-1-basics',
        linkText: 'Python 第一课'
      },
      {
        id: 'learn-terminal',
        label: '掌握终端常用命令与安全练习',
        hint: '学会 pwd / ls / cd / grep / chmod，牢记 rm 安全红线',
        link: '/learn/terminal-basics',
        linkText: '终端入门'
      },
      {
        id: 'prep-git',
        label: '学会 Git 本地存档，并配置 SSH 连接 GitHub',
        hint: '掌握 status / add / commit / restore 与首次推送',
        link: '/learn/git-basics',
        linkText: 'Git 入门'
      }
    ]
  },
  {
    id: 'track-b',
    title: '轨道 B · Ubuntu 环境搭建',
    tasks: [
      {
        id: 'env-wsl2',
        label: '在 Windows 11 安装并体验 WSL2（推荐第一步）',
        hint: '免分区体验 Ubuntu 24.04 终端、Git 与 VS Code 远程开发',
        link: '/environment/wsl2-guide',
        linkText: 'WSL2 教程'
      },
      {
        id: 'prep-linux',
        label: '按需安装 Ubuntu 双系统（进阶原生性能）',
        hint: '熟悉 Linux 且准备长期跑 3D 仿真或训练时安装，也可等线下装机',
        link: '/environment/ubuntu-dual-boot',
        linkText: '双系统教程'
      },
      {
        id: 'env-post-install',
        label: '完成装完 Ubuntu 后的第一小时配置',
        hint: '修 8 小时时差、装 git / curl / 输入法 / 显卡驱动 / VS Code',
        link: '/environment/ubuntu-post-install',
        linkText: '装后配置'
      },
      {
        id: 'env-neovim-bonus',
        label: '[选学 Bonus] 体验 Neovim 的模式编辑与 Tutor',
        hint: '纯兴趣拓展，不影响主线学习',
        link: '/environment/bonus-neovim',
        linkText: '认识 Neovim'
      },
      {
        id: 'env-tools-bonus',
        label: '[选学 Bonus] 认识实用终端工具（lazygit / yazi / tmux）',
        hint: '可视化 Git、终端文件浏览与分屏后台运行',
        link: '/environment/bonus-terminal-tools',
        linkText: '终端工具'
      }
    ]
  },
  {
    id: 'converge',
    title: '双轨汇合 · 启动与热身',
    tasks: [
      {
        id: 'prep-run',
        label: '跑通 rcssservermj 与 BahiaRT-MujOCo-base',
        hint: 'MuJoCo 窗口中看到 BeforeKickOff 与球员上场',
        link: '/project/quick-start',
        linkText: '快速启动'
      },
      {
        id: 'proj-first-change',
        label: '完成“5 分钟第一次改代码”热身闭环',
        hint: '改一处可见内容 → 重跑验证 → git diff 与 git restore 还原',
        link: '/project/first-code-change',
        linkText: '热身实战'
      }
    ]
  },
  {
    id: 'project',
    title: '核心实战任务（底层代码改造 1.1–1.6）',
    tasks: [
      {
        id: 'task-1-1',
        label: '1.1 删除 pyproject.toml 第 14 行错误依赖并跑通 7v7',
        hint: '删除错误的 logging 依赖，运行 uv sync 与 uv run ./start.sh'
      },
      {
        id: 'task-1-2',
        label: '1.2 区分我方与敌方开球双阵型（ACTIVE_BEAM / PASSIVE_BEAM）',
        hint: '在 decision_maker.py 中为 FIFA7vs7Field 拆分两套开球站位',
        link: '/project/codebase-guide',
        linkText: '坐标探索器'
      },
      {
        id: 'task-1-3',
        label: '1.3 编写 1 号守门员球门区域防守逻辑',
        hint: '将 1 号从 carry_ball() 分离，随球横向封堵且不冲出禁区'
      },
      {
        id: 'task-1-4',
        label: '1.4 消除 7 人蜂群抢球，实现基础角色分工',
        hint: '离球最近的主抢去控球，其余队友维持阵型接应与协防'
      },
      {
        id: 'task-1-5',
        label: '1.5 完善比赛状态机（处理 OUR_KICK 与 THEIR_KICK）',
        hint: '替换 else: self.carry_ball()，敌方定位球保持安全距离防犯规'
      },
      {
        id: 'proj-build-binary',
        label: '1.6 编译打包二进制球队并与原始底版 7v7 对战验收',
        hint: '用 uv run ./build_binary.sh 打包 .tar.gz，解压独立运行对战测试',
        link: '/project/build-binary',
        linkText: '编译指南'
      }
    ]
  },
  {
    id: 'advanced',
    title: '进阶选修',
    tasks: [
      {
        id: 'adv-cs61a',
        label: '选修 CS61A Lab06（Q1–Q3）与 Ants（至 Problem 12）',
        hint: '使用 python3 ok --local 离线自测巩固 OOP',
        link: '/reference/advanced-resources',
        linkText: '进阶资源'
      },
      {
        id: 'adv-rl',
        label: '入门强化学习与 MuJoCo 仿真训练',
        hint: '了解 PPO、MuJoCo、stable_baseline3 与 Hugging Face 课程'
      },
      {
        id: 'adv-match',
        label: '选定一个自选方向并与往届强队二进制对战测试',
        hint: '攻防策略、找球、通信、起身/踢球关键帧或走路训练'
      }
    ]
  }
]

const allTaskIds = GROUPS.flatMap((group) => group.tasks.map((task) => task.id))

const { completedCount, totalCount, progressPercent, isChecked, toggle, resetAll } =
  useChecklistProgress(allTaskIds)

const confirmingReset = shallowRef(false)

const statusMessage = computed(() => {
  if (completedCount.value === 0) return '勾选已完成的任务，进度会自动保存在当前浏览器。'
  if (completedCount.value === totalCount.value) return '全部任务已完成，准备迎接比赛实战。'
  return `已完成 ${completedCount.value} / ${totalCount.value} 项（${progressPercent.value}%）。`
})

function handleResetClick() {
  if (!confirmingReset.value) {
    confirmingReset.value = true
    return
  }
  resetAll()
  confirmingReset.value = false
}

function cancelReset() {
  confirmingReset.value = false
}

function groupDoneCount(group: ChecklistGroup): number {
  return group.tasks.reduce((sum, task) => sum + (isChecked(task.id) ? 1 : 0), 0)
}
</script>

<template>
  <section class="checklist-card" aria-labelledby="checklist-heading">
    <div class="checklist-header">
      <div class="checklist-heading-group">
        <h2 id="checklist-heading" class="checklist-title">学习进度追踪</h2>
        <p class="checklist-status" role="status" aria-live="polite">{{ statusMessage }}</p>
      </div>
      <div class="checklist-counter" aria-hidden="true">
        <span class="counter-done">{{ completedCount }}</span>
        <span class="counter-sep">/</span>
        <span class="counter-total">{{ totalCount }}</span>
      </div>
    </div>

    <div
      class="progress-track"
      role="progressbar"
      :aria-valuenow="progressPercent"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="学习任务完成进度"
    >
      <div class="progress-fill" :style="{ width: `${progressPercent}%` }" />
    </div>

    <div class="group-list">
      <div v-for="group in GROUPS" :key="group.id" class="group-block">
        <div class="group-head">
          <span class="group-title">{{ group.title }}</span>
          <span class="group-count">{{ groupDoneCount(group) }}/{{ group.tasks.length }}</span>
        </div>
        <ul class="task-list">
          <li v-for="task in group.tasks" :key="task.id" class="task-row">
            <label class="task-label" :class="{ 'is-done': isChecked(task.id) }">
              <input
                type="checkbox"
                class="task-checkbox"
                :checked="isChecked(task.id)"
                @change="toggle(task.id)"
              />
              <span class="task-content">
                <span class="task-text">{{ task.label }}</span>
                <span class="task-hint">{{ task.hint }}</span>
              </span>
            </label>
            <a
              v-if="task.link"
              class="task-link"
              :href="withBase(task.link)"
            >
              {{ task.linkText ?? '查看文档' }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="checklist-footer">
      <span class="storage-note">进度仅存储在本地浏览器（localStorage），更换设备不会同步。</span>
      <div class="reset-controls">
        <template v-if="confirmingReset">
          <span class="confirm-prompt">确定清空所有勾选？</span>
          <button type="button" class="btn-danger" @click="handleResetClick">确认重置</button>
          <button type="button" class="btn-ghost" @click="cancelReset">取消</button>
        </template>
        <button
          v-else
          type="button"
          class="btn-ghost"
          :disabled="completedCount === 0"
          @click="handleResetClick"
        >
          重置进度
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.checklist-card {
  margin: 1.5rem 0 2rem;
  padding: 1.35rem 1.4rem;
  border: 1px solid var(--rc-card-border);
  border-radius: 12px;
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
}

.checklist-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
}

.checklist-heading-group {
  min-width: 0;
}

.checklist-title {
  margin: 0 !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.checklist-status {
  margin: 0.3rem 0 0 !important;
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
}

.checklist-counter {
  font-family: var(--vp-font-family-mono);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  display: inline-flex;
  align-items: baseline;
  gap: 0.15rem;
  padding: 0.25rem 0.65rem;
  border-radius: 8px;
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.counter-done {
  font-size: 1.2rem;
  font-weight: 700;
}

.counter-sep,
.counter-total {
  font-size: 0.9rem;
  opacity: 0.82;
}

.progress-track {
  margin-top: 0.95rem;
  height: 8px;
  width: 100%;
  border-radius: 999px;
  background-color: var(--vp-c-bg-soft);
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background-color: var(--vp-c-brand-1);
  transition: width 0.24s ease;
}

.group-list {
  margin-top: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.group-block {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 0.9rem;
}

.group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.55rem;
}

.group-title {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.group-count {
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
}

.task-list {
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.task-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin: 0 !important;
  padding: 0.35rem 0.55rem;
  border-radius: 8px;
  transition: background-color 0.15s ease;
}

.task-row:hover {
  background-color: var(--vp-c-bg-soft);
}

.task-label {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  cursor: pointer;
}

.task-checkbox {
  margin-top: 0.25rem;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.task-content {
  display: flex;
  flex-direction: column;
  gap: 0.12rem;
  min-width: 0;
}

.task-text {
  font-size: 0.925rem;
  font-weight: 500;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.task-label.is-done .task-text {
  color: var(--vp-c-text-3);
  text-decoration: line-through;
}

.task-hint {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  line-height: 1.4;
}

.task-link {
  flex-shrink: 0;
  font-size: 0.8125rem;
  font-weight: 550;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
  white-space: nowrap;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.task-link:hover {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-2);
}

.checklist-footer {
  margin-top: 1.25rem;
  padding-top: 0.9rem;
  border-top: 1px solid var(--vp-c-divider);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem 1rem;
}

.storage-note {
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}

.reset-controls {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
}

.confirm-prompt {
  font-size: 0.82rem;
  color: var(--rc-accent);
  font-weight: 550;
}

.btn-ghost,
.btn-danger {
  padding: 0.3rem 0.72rem;
  border-radius: 6px;
  font-size: 0.8125rem;
  font-weight: 550;
  cursor: pointer;
  border: 1px solid var(--vp-c-border);
  background-color: transparent;
  color: var(--vp-c-text-2);
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.btn-ghost:hover:not(:disabled) {
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.btn-ghost:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.btn-danger {
  border-color: var(--rc-accent);
  background-color: var(--rc-accent-soft);
  color: var(--rc-accent);
}

.btn-danger:hover {
  border-color: var(--rc-accent);
  background-color: var(--rc-accent);
  color: var(--rc-btn-accent-text);
}

@media (max-width: 600px) {
  .checklist-card {
    padding: 1.05rem;
  }

  .task-row {
    flex-direction: column;
    align-items: flex-start;
  }

  .task-link {
    margin-left: 1.65rem;
  }
}
</style>
