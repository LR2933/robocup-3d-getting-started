<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

interface PrerequisiteLink {
  text: string
  link: string
}

const { frontmatter } = useData()

const stage = computed(() => (frontmatter.value.stage as string | undefined) ?? '')
const platform = computed(() => (frontmatter.value.platform as string | undefined) ?? '')
const duration = computed(() => (frontmatter.value.duration as string | undefined) ?? '')
const level = computed(() => (frontmatter.value.level as string | undefined) ?? '')
const goal = computed(() => (frontmatter.value.goal as string | undefined) ?? '')
const prerequisites = computed<PrerequisiteLink[]>(() => {
  const raw = frontmatter.value.prerequisites
  return Array.isArray(raw) ? (raw as PrerequisiteLink[]) : []
})

const hasMeta = computed(() =>
  Boolean(
    stage.value ||
      platform.value ||
      duration.value ||
      level.value ||
      goal.value ||
      prerequisites.value.length > 0
  )
)
</script>

<template>
  <aside v-if="hasMeta" class="lesson-meta" aria-label="课程信息">
    <div class="lesson-meta-row">
      <span v-if="stage" class="lesson-chip lesson-chip-stage">{{ stage }}</span>
      <span v-if="platform" class="lesson-chip lesson-chip-platform">{{ platform }}</span>
      <span v-if="duration" class="lesson-item">
        <span class="lesson-label">预计用时</span>
        <span class="lesson-value">{{ duration }}</span>
      </span>
      <span v-if="level" class="lesson-item">
        <span class="lesson-label">难度</span>
        <span class="lesson-value">{{ level }}</span>
      </span>
    </div>

    <div v-if="goal" class="lesson-goal">
      <span class="lesson-label">学完收获</span>
      <span class="lesson-goal-text">{{ goal }}</span>
    </div>

    <div v-if="prerequisites.length > 0" class="lesson-prereqs">
      <span class="lesson-label">建议前置</span>
      <ul class="lesson-prereq-list">
        <li v-for="item in prerequisites" :key="item.link" class="lesson-prereq-item">
          <a class="lesson-prereq-link" :href="withBase(item.link)">{{ item.text }}</a>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.lesson-meta {
  margin-bottom: 1.5rem;
  padding: 0.8rem 1.05rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background-color: var(--vp-c-bg-soft);
  font-size: 0.875rem;
  line-height: 1.55;
  display: flex;
  flex-direction: column;
  gap: 0.52rem;
}

.lesson-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem 1.05rem;
}

.lesson-chip {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.62rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  white-space: nowrap;
}

.lesson-chip-stage {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.lesson-chip-platform {
  background-color: var(--rc-accent-soft);
  color: var(--rc-accent);
}

.lesson-item {
  display: inline-flex;
  align-items: baseline;
  gap: 0.38rem;
}

.lesson-label {
  color: var(--vp-c-text-3);
  font-size: 0.8125rem;
  flex-shrink: 0;
}

.lesson-value {
  color: var(--vp-c-text-1);
  font-weight: 550;
  font-variant-numeric: tabular-nums;
}

.lesson-goal {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  padding-top: 0.45rem;
  border-top: 1px dashed var(--vp-c-divider);
}

.lesson-goal-text {
  color: var(--vp-c-text-1);
  font-weight: 500;
}

.lesson-prereqs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.75rem;
  padding-top: 0.45rem;
  border-top: 1px dashed var(--vp-c-divider);
}

.lesson-prereq-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem 0.85rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.lesson-prereq-item {
  margin: 0;
}

.lesson-prereq-link {
  color: var(--vp-c-brand-1);
  font-weight: 500;
  text-decoration: underline;
  text-underline-offset: 3px;
  text-decoration-color: rgba(9, 105, 218, 0.32);
  transition: color 0.16s ease, text-decoration-color 0.16s ease;
}

.dark .lesson-prereq-link {
  text-decoration-color: rgba(88, 166, 255, 0.38);
}

.lesson-prereq-link:hover {
  color: var(--vp-c-brand-2);
  text-decoration-color: currentColor;
}

@media (max-width: 560px) {
  .lesson-goal {
    flex-direction: column;
    gap: 0.15rem;
  }
}
</style>
