<script setup lang="ts">
import { nextTick, provide } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import LessonMeta from './components/LessonMeta.vue'

const { Layout } = DefaultTheme
const { isDark } = useData()

provide('toggle-appearance', async () => {
  if (typeof document === 'undefined') {
    isDark.value = !isDark.value
    return
  }

  const root = document.documentElement
  root.classList.add('theme-switching')
  isDark.value = !isDark.value
  await nextTick()
  void window.getComputedStyle(root).color
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      root.classList.remove('theme-switching')
    })
  })
})
</script>

<template>
  <Layout>
    <template #doc-before>
      <LessonMeta />
    </template>
  </Layout>
</template>
