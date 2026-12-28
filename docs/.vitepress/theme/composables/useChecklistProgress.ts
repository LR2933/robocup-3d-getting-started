import { computed, onMounted, readonly, ref, watch } from 'vue'

const STORAGE_KEY = 'rc3d-onboarding-progress-v2'
const LEGACY_KEY = 'rc3d-onboarding-progress-v1'

function parseValidMap(raw: string | null, taskIds: readonly string[]): Record<string, boolean> {
  if (!raw) return {}
  const parsed = JSON.parse(raw) as unknown
  if (!parsed || typeof parsed !== 'object') return {}
  const valid: Record<string, boolean> = {}
  for (const id of taskIds) {
    if ((parsed as Record<string, unknown>)[id] === true) {
      valid[id] = true
    }
  }
  return valid
}

export function useChecklistProgress(taskIds: readonly string[]) {
  const checkedMap = ref<Record<string, boolean>>({})
  const hydrated = ref(false)

  onMounted(() => {
    try {
      const currentRaw = window.localStorage.getItem(STORAGE_KEY)
      if (currentRaw) {
        checkedMap.value = parseValidMap(currentRaw, taskIds)
      } else {
        const legacyRaw = window.localStorage.getItem(LEGACY_KEY)
        if (legacyRaw) {
          const migrated = parseValidMap(legacyRaw, taskIds)
          checkedMap.value = migrated
          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated))
          } catch {
            // 隐私模式或存储配额已满时静默忽略
          }
        }
      }
    } catch {
      checkedMap.value = {}
    } finally {
      hydrated.value = true
    }
  })

  watch(
    checkedMap,
    (value) => {
      if (!hydrated.value) return
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } catch {
        // 隐私模式或存储配额已满时静默忽略
      }
    },
    { deep: true }
  )

  const completedCount = computed(() =>
    taskIds.reduce((sum, id) => sum + (checkedMap.value[id] ? 1 : 0), 0)
  )

  const totalCount = computed(() => taskIds.length)

  const progressPercent = computed(() => {
    if (totalCount.value === 0) return 0
    return Math.round((completedCount.value / totalCount.value) * 100)
  })

  function isChecked(id: string): boolean {
    return Boolean(checkedMap.value[id])
  }

  function toggle(id: string) {
    checkedMap.value = {
      ...checkedMap.value,
      [id]: !checkedMap.value[id]
    }
  }

  function resetAll() {
    checkedMap.value = {}
  }

  return {
    checkedMap: readonly(checkedMap),
    hydrated: readonly(hydrated),
    completedCount,
    totalCount,
    progressPercent,
    isChecked,
    toggle,
    resetAll
  }
}
