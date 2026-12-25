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
    id: 'prep',
    title: '前置准备',
    tasks: [
      {
        id: 'prep-linux',
        label: '搭建 Linux 系统环境（推荐双系统）',
        hint: '双系统 > WSL2 > 虚拟机',
        link: '/environment/ubuntu-dual-boot',
        linkText: '双系统教程'
      },
      {
        id: 'prep-git',
        label: '配置 SSH 连接 GitHub 并推送个人仓库',
        hint: '使用 Ed25519 密钥完成认证与首次推送',
        link: '/basics/git-github',
        linkText: 'Git 教程'
      },
      {
        id: 'prep-run',
        label: '跑通 rcssservermj 与底层代码',
        hint: 'MuJoCo 窗口中看到 BeforeKickOff 与球员上场',
        link: '/project/quick-start',
        linkText: '快速启动'
      }
    ]
  },
  {
    id: 'project',
    title: '一、底层代码改造练习（建议分步存档）',
    tasks: [
      {
        id: 'task-1-1',
        label: '1.1 编写 start_7v7.sh 启动 7 名球员',
        hint: '参考 start.sh 组织启动与退出逻辑'
      },
      {
        id: 'task-1-2',
        label: '1.2 新增 36 × 55 球场类并完成参数透传',
        hint: '涉及 field.py、run_player.py 与 world.py',
        link: '/project/codebase-guide',
        linkText: '坐标探索器'
      },
      {
        id: 'task-1-3',
        label: '1.3 设计 7v7 初始站位（1 号必须为守门员）',
        hint: '在 decision_maker.py 中按号位分配初始坐标'
      },
      {
        id: 'task-1-4',
        label: '1.4 编写守门员球门防守逻辑',
        hint: '控制守门员在球门附近跟踪并保护球门'
      },
      {
        id: 'task-1-5',
        label: '1.5 完善不同比赛状态下的球员行为',
        hint: '例如敌方开球时不越界抢球，减少犯规'
      }
    ]
  },
  {
    id: 'basics',
    title: '二、基础巩固',
    tasks: [
      {
        id: 'basics-oop',
        label: '补齐 Python / OOP 并完成本地自测练习',
        hint: 'CS61A Lab06（Q1–Q3）与 Ants（至 Problem 12）',
        link: '/tasks/oop-homework',
        linkText: 'OOP 练习'
      },
      {
        id: 'basics-shell-git',
        label: '熟练使用终端 Shell 与 Git 日常操作',
        hint: '掌握常用命令、lazygit 与清晰的存档说明',
        link: '/basics/linux-shell',
        linkText: 'Shell 入门'
      }
    ]
  },
  {
    id: 'advanced',
    title: '三 / 四、进阶探索（选做）',
    tasks: [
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
