import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import { nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import mediumZoom, { type Zoom } from 'medium-zoom'
import Layout from './Layout.vue'
import HomeLanding from './components/HomeLanding.vue'
import PitchExplorer from './components/PitchExplorer.vue'
import OnboardingChecklist from './components/OnboardingChecklist.vue'
import SimArchDiagram from './components/SimArchDiagram.vue'
import AgentLoopDiagram from './components/AgentLoopDiagram.vue'
import GitWorkflowDiagram from './components/GitWorkflowDiagram.vue'
import LearningTrackDiagram from './components/LearningTrackDiagram.vue'
import CommandAnatomy from './components/CommandAnatomy.vue'
import GlossaryExplorer from './components/GlossaryExplorer.vue'
import './custom.css'

const theme: Theme = {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('HomeLanding', HomeLanding)
    app.component('PitchExplorer', PitchExplorer)
    app.component('OnboardingChecklist', OnboardingChecklist)
    app.component('SimArchDiagram', SimArchDiagram)
    app.component('AgentLoopDiagram', AgentLoopDiagram)
    app.component('GitWorkflowDiagram', GitWorkflowDiagram)
    app.component('LearningTrackDiagram', LearningTrackDiagram)
    app.component('CommandAnatomy', CommandAnatomy)
    app.component('GlossaryExplorer', GlossaryExplorer)
  },
  setup() {
    const route = useRoute()
    let zoomInstance: Zoom | null = null

    const initZoom = () => {
      if (zoomInstance) {
        zoomInstance.detach()
        zoomInstance = null
      }
      const images = document.querySelectorAll('.vp-doc img:not(.no-zoom)')
      if (images.length > 0) {
        zoomInstance = mediumZoom(images, {
          background: 'var(--vp-c-bg)',
          margin: 24
        })
      }
    }

    onMounted(() => {
      initZoom()
    })

    watch(
      () => route.path,
      () => {
        nextTick(() => initZoom())
      }
    )

    onUnmounted(() => {
      if (zoomInstance) {
        zoomInstance.detach()
        zoomInstance = null
      }
    })
  }
}

export default theme
