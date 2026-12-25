<script setup lang="ts">
interface LoopStep {
  num: string
  title: string
  file: string
  desc: string
}

const STEPS: LoopStep[] = [
  {
    num: '01',
    title: '接收感知数据',
    file: 'server.py',
    desc: '读取视觉、关节与比赛状态消息'
  },
  {
    num: '02',
    title: '更新世界模型',
    file: 'world.py / field.py',
    desc: '整理球场边界、球和球员位置'
  },
  {
    num: '03',
    title: '战术角色决策',
    file: 'decision_maker.py',
    desc: '按号位与比赛状态决定当前动作'
  },
  {
    num: '04',
    title: '执行技能指令',
    file: 'skills/',
    desc: '生成行走、踢球或起身关节指令'
  }
]
</script>

<template>
  <figure class="loop-diagram" aria-label="单个球员进程的单周期闭环流程图">
    <div class="loop-steps">
      <div v-for="(step, idx) in STEPS" :key="step.num" class="step-slot">
        <div class="step-card">
          <div class="step-head">
            <span class="step-num">{{ step.num }}</span>
            <strong class="step-title">{{ step.title }}</strong>
          </div>
          <code class="step-file">{{ step.file }}</code>
          <p class="step-desc">{{ step.desc }}</p>
        </div>

        <div v-if="idx < STEPS.length - 1" class="step-connector" aria-hidden="true">
          <svg class="conn-v" viewBox="0 0 18 22" fill="none">
            <line x1="9" y1="2" x2="9" y2="18" stroke="currentColor" stroke-width="1.8" />
            <path d="M4 13L9 19L14 13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </div>
      </div>
    </div>

    <div class="loop-return">
      <svg class="return-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M16 10a6 6 0 1 1-1.76-4.24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        <path d="M16 3.5V6.5H13" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
      <span>通过 <code>server.py</code> 将动作指令发回 <code>127.0.0.1:60000</code>，接收下一帧状态并持续循环</span>
    </div>
  </figure>
</template>

<style scoped>
.loop-diagram {
  margin: 1.5rem 0;
  padding: 1.25rem;
  border: 1px solid var(--rc-card-border);
  border-radius: 12px;
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
}

.loop-steps {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.step-slot {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.step-card {
  flex: 1;
  min-width: 0;
  padding: 0.9rem 1rem;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  border-top: 3px solid var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 0.36rem;
}

.step-head {
  display: flex;
  align-items: baseline;
  gap: 0.45rem;
}

.step-num {
  font-family: var(--vp-font-family-mono);
  font-size: 0.76rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  font-variant-numeric: tabular-nums;
}

.step-title {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.35;
}

.step-file {
  align-self: flex-start;
  font-family: var(--vp-font-family-mono);
  font-size: 0.75rem;
  padding: 0.12rem 0.42rem;
  border-radius: 5px;
  background-color: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  white-space: nowrap;
  line-height: 1.35;
}

.step-desc {
  margin: 0.08rem 0 0;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
}

.step-connector {
  display: none;
  align-items: center;
  justify-content: center;
  color: var(--vp-c-brand-1);
}

.conn-v {
  width: 16px;
  height: 20px;
}

.loop-return {
  margin-top: 0.9rem;
  padding: 0.6rem 0.9rem;
  border-radius: 8px;
  border: 1px dashed var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-size: 0.82rem;
  line-height: 1.5;
  color: var(--vp-c-text-2);
  text-align: center;
}

.loop-return code {
  font-family: var(--vp-font-family-mono);
  font-size: 0.86em;
  padding: 0.08em 0.34em;
  border-radius: 4px;
  background-color: var(--vp-code-bg);
  color: var(--vp-code-color);
}

.return-icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
}

@media (max-width: 560px) {
  .loop-diagram {
    padding: 1rem;
  }

  .loop-steps {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.28rem;
  }

  .step-slot {
    gap: 0.18rem;
  }

  .step-connector {
    display: flex;
  }

  .loop-return {
    text-align: left;
    justify-content: flex-start;
  }
}
</style>
