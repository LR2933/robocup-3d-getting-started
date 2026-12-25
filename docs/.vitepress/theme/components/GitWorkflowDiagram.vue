<script setup lang="ts">
interface GitZone {
  title: string
  desc: string
  cmdToNext?: string
  accent?: boolean
}

const ZONES: GitZone[] = [
  {
    title: '工作区',
    desc: '本地正在编辑的文件',
    cmdToNext: 'git add'
  },
  {
    title: '暂存区',
    desc: '准备写入存档的改动',
    cmdToNext: 'git commit'
  },
  {
    title: '本地仓库',
    desc: '本机保存的历史存档',
    cmdToNext: 'git push'
  },
  {
    title: 'GitHub 远程仓库',
    desc: '云端备份与团队协作',
    accent: true
  }
]
</script>

<template>
  <figure class="git-flow" aria-label="Git 工作区、暂存区、本地仓库与 GitHub 远程仓库的流转图">
    <div class="flow-track">
      <div v-for="zone in ZONES" :key="zone.title" class="flow-slot">
        <div class="zone-card" :class="{ 'is-remote': zone.accent }">
          <strong class="zone-title">{{ zone.title }}</strong>
          <p class="zone-desc">{{ zone.desc }}</p>
        </div>

        <div v-if="zone.cmdToNext" class="flow-arrow" aria-hidden="true">
          <code class="arrow-cmd">{{ zone.cmdToNext }}</code>
          <svg class="arr-h" viewBox="0 0 58 14" fill="none">
            <line x1="2" y1="7" x2="54" y2="7" stroke="currentColor" stroke-width="1.8" />
            <path d="M49 2.5L55 7L49 11.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <svg class="arr-v" viewBox="0 0 14 24" fill="none">
            <line x1="7" y1="2" x2="7" y2="20" stroke="currentColor" stroke-width="1.8" />
            <path d="M2.5 15.5L7 21.5L11.5 15.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>
    </div>

    <div class="flow-pull">
      <svg class="pull-icon" viewBox="0 0 20 14" fill="none" aria-hidden="true">
        <line x1="18" y1="7" x2="4" y2="7" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 2.5" />
        <path d="M8.5 2.5L2.5 7L8.5 11.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>反向同步：执行 <code>git pull</code> 可将 GitHub 远程仓库的最新改动拉回本地</span>
    </div>
  </figure>
</template>

<style scoped>
.git-flow {
  margin: 1.5rem 0;
  padding: 1.2rem;
  border: 1px solid var(--rc-card-border);
  border-radius: 12px;
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
}

.flow-track {
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 0.35rem;
}

.flow-slot {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  flex: 1;
  min-width: 0;
}

.flow-slot:last-child {
  flex: 0.92;
}

.zone-card {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0.85rem 0.72rem;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.25rem;
  text-align: center;
}

.zone-card.is-remote {
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-brand-soft);
}

.zone-title {
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

.zone-desc {
  margin: 0;
  font-size: 0.74rem;
  line-height: 1.45;
  color: var(--vp-c-text-2);
}

.flow-arrow {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.18rem;
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
}

.arrow-cmd {
  font-family: var(--vp-font-family-mono);
  font-size: 0.68rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  white-space: nowrap;
  background: transparent;
  padding: 0;
}

.arr-h {
  width: 50px;
  height: 14px;
}

.arr-v {
  display: none;
  width: 14px;
  height: 22px;
}

.flow-pull {
  margin-top: 0.9rem;
  padding: 0.56rem 0.85rem;
  border-radius: 8px;
  border: 1px dashed var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  text-align: center;
}

.flow-pull code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.86em;
  padding: 0.08em 0.34em;
  border-radius: 4px;
  background-color: var(--vp-code-bg);
  color: var(--vp-code-color);
}

.pull-icon {
  width: 20px;
  height: 14px;
  flex-shrink: 0;
  color: var(--vp-c-text-3);
}

@media (max-width: 720px) {
  .git-flow {
    padding: 1rem;
  }

  .flow-track {
    flex-direction: column;
    gap: 0.25rem;
  }

  .flow-slot,
  .flow-slot:last-child {
    flex-direction: column;
    flex: none;
  }

  .zone-card {
    width: 100%;
    text-align: left;
  }

  .flow-arrow {
    flex-direction: row-reverse;
    gap: 0.45rem;
    padding: 0.1rem 0;
  }

  .arr-h {
    display: none;
  }

  .arr-v {
    display: block;
  }

  .flow-pull {
    text-align: left;
    justify-content: flex-start;
  }
}
</style>
