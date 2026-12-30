<script setup lang="ts">
import { computed, shallowRef, useTemplateRef } from 'vue'

type PitchKey = '55x36' | '30x20'
type FormationKey = '7v7' | '3v3'

interface PlayerSpec {
  unum: number
  role: string
  note: string
  /** 归一化坐标：rx ∈ [-0.5, 0.5]（己方在左 -x），ry ∈ [-0.5, 0.5]（上方为 +y） */
  rx: number
  ry: number
  isGk?: boolean
}

const PITCH_SPECS: Record<PitchKey, { label: string; length: number; width: number; goalWidth: number; penaltyLen: number; penaltyWid: number; centerRadius: number }> = {
  '55x36': {
    label: '55 × 36 m（2026 7v7 比赛球场 fifa7vs7）',
    length: 55,
    width: 36,
    goalWidth: 4.5,
    penaltyLen: 7.5,
    penaltyWid: 16,
    centerRadius: 4.5
  },
  '30x20': {
    label: '30 × 20 m（小场参考尺寸）',
    length: 30,
    width: 20,
    goalWidth: 2.1,
    penaltyLen: 3.6,
    penaltyWid: 8,
    centerRadius: 2.4
  }
}

const FORMATIONS: Record<FormationKey, { label: string; players: PlayerSpec[] }> = {
  '7v7': {
    label: '7v7 推荐参考站位',
    players: [
      { unum: 1, role: '守门员', note: '1 号固定为守门员，开球时贴近己方球门线居中待命（对应任务 1.2 / 1.3）。', rx: -0.47, ry: 0, isGk: true },
      { unum: 2, role: '左后卫', note: '守在己方左半区，负责拦截左路推进与协助守门员补位。', rx: -0.32, ry: 0.22 },
      { unum: 3, role: '右后卫', note: '守在己方右半区，与 2 号形成防线并负责后场出球。', rx: -0.32, ry: -0.22 },
      { unum: 4, role: '后腰', note: '居中衔接前后场，敌方开球时避免冲入中圈犯规。', rx: -0.22, ry: 0 },
      { unum: 5, role: '左边锋', note: '拉开左路宽度，创造接应与边路推进空间。', rx: -0.1, ry: 0.29 },
      { unum: 6, role: '右边锋', note: '拉开右路宽度，与 5 号形成两侧策应。', rx: -0.1, ry: -0.29 },
      { unum: 7, role: '前锋', note: '靠近中线右侧站位，己方开球时负责第一脚开球。', rx: -0.04, ry: 0 }
    ]
  },
  '3v3': {
    label: '3v3 基础站位',
    players: [
      { unum: 1, role: '守门员', note: '镇守球门，观察球与球门的相对位置并保持拦截角度。', rx: -0.46, ry: 0, isGk: true },
      { unum: 2, role: '后卫 / 策应', note: '位于己方半场中路偏后，随时补位或接应前锋。', rx: -0.26, ry: 0.16 },
      { unum: 3, role: '前锋', note: '负责前场逼抢与开球，靠近中圈边缘待命。', rx: -0.06, ry: -0.12 }
    ]
  }
}

const VIEW_W = 760
const VIEW_H = 500
const PAD_X = 64
const PAD_Y = 48
const FIELD_W = VIEW_W - PAD_X * 2
const FIELD_H = VIEW_H - PAD_Y * 2

const pitchKey = shallowRef<PitchKey>('55x36')
const formationKey = shallowRef<FormationKey>('7v7')
const selectedUnum = shallowRef<number>(1)
const cursorX = shallowRef<number | null>(null)
const cursorY = shallowRef<number | null>(null)

const svgEl = useTemplateRef<SVGSVGElement>('svgEl')

const currentPitch = computed(() => PITCH_SPECS[pitchKey.value])
const currentFormation = computed(() => FORMATIONS[formationKey.value])

const playersWithCoords = computed(() => {
  const { length, width } = currentPitch.value
  return currentFormation.value.players.map((player) => {
    const x = +(player.rx * length).toFixed(1)
    const y = +(player.ry * width).toFixed(1)
    const sx = PAD_X + (player.rx + 0.5) * FIELD_W
    const sy = PAD_Y + (0.5 - player.ry) * FIELD_H
    return { ...player, x, y, sx, sy }
  })
})

const selectedPlayer = computed(() => {
  const list = playersWithCoords.value
  return list.find((p) => p.unum === selectedUnum.value) ?? list[0]
})

const goalRect = computed(() => {
  const ratioH = currentPitch.value.goalWidth / currentPitch.value.width
  const gh = ratioH * FIELD_H
  return { y: PAD_Y + (FIELD_H - gh) / 2, h: gh, d: 14 }
})

const penaltyRect = computed(() => {
  const pw = (currentPitch.value.penaltyLen / currentPitch.value.length) * FIELD_W
  const ph = (currentPitch.value.penaltyWid / currentPitch.value.width) * FIELD_H
  return { y: PAD_Y + (FIELD_H - ph) / 2, w: pw, h: ph }
})

const centerRadiusPx = computed(
  () => (currentPitch.value.centerRadius / currentPitch.value.width) * FIELD_H
)

const cursorLabel = computed(() => {
  if (cursorX.value === null || cursorY.value === null) {
    return '移动鼠标或点击球场查看任意点坐标'
  }
  return `光标坐标：(${formatNum(cursorX.value)} m, ${formatNum(cursorY.value)} m)`
})

function formatNum(value: number): string {
  return value > 0 ? `+${value.toFixed(1)}` : value.toFixed(1)
}

function setFormation(key: FormationKey) {
  formationKey.value = key
  if (!FORMATIONS[key].players.some((p) => p.unum === selectedUnum.value)) {
    selectedUnum.value = 1
  }
}

function updateCursorFromEvent(event: MouseEvent) {
  const el = svgEl.value
  if (!el) return
  const rect = el.getBoundingClientRect()
  if (rect.width === 0 || rect.height === 0) return

  const svgX = ((event.clientX - rect.left) / rect.width) * VIEW_W
  const svgY = ((event.clientY - rect.top) / rect.height) * VIEW_H

  const rx = (svgX - PAD_X) / FIELD_W - 0.5
  const ry = 0.5 - (svgY - PAD_Y) / FIELD_H

  if (Math.abs(rx) > 0.5 || Math.abs(ry) > 0.5) {
    cursorX.value = null
    cursorY.value = null
    return
  }

  cursorX.value = +(rx * currentPitch.value.length).toFixed(1)
  cursorY.value = +(ry * currentPitch.value.width).toFixed(1)
}

function clearCursor() {
  cursorX.value = null
  cursorY.value = null
}

function handleSvgClick(event: MouseEvent) {
  updateCursorFromEvent(event)
}
</script>

<template>
  <figure class="pitch-explorer" aria-label="交互式 RoboCup 3D 球场坐标系探索器">
    <div class="explorer-toolbar">
      <div class="control-group" role="group" aria-label="切换球场尺寸">
        <button
          type="button"
          class="seg-btn"
          :class="{ 'is-active': pitchKey === '55x36' }"
          :aria-pressed="pitchKey === '55x36'"
          @click="pitchKey = '55x36'"
        >
          55 × 36 m（2026 7v7）
        </button>
        <button
          type="button"
          class="seg-btn"
          :class="{ 'is-active': pitchKey === '30x20' }"
          :aria-pressed="pitchKey === '30x20'"
          @click="pitchKey = '30x20'"
        >
          30 × 20 m（小场参考）
        </button>
      </div>

      <div class="control-group" role="group" aria-label="切换参考阵型">
        <button
          type="button"
          class="seg-btn"
          :class="{ 'is-active': formationKey === '7v7' }"
          :aria-pressed="formationKey === '7v7'"
          @click="setFormation('7v7')"
        >
          7v7 阵型
        </button>
        <button
          type="button"
          class="seg-btn"
          :class="{ 'is-active': formationKey === '3v3' }"
          :aria-pressed="formationKey === '3v3'"
          @click="setFormation('3v3')"
        >
          3v3 阵型
        </button>
      </div>
    </div>

    <div class="svg-frame">
      <svg
        ref="svgEl"
        class="pitch-svg"
        :viewBox="`0 0 ${VIEW_W} ${VIEW_H}`"
        role="img"
        :aria-label="`${currentPitch.label} 球场坐标系与 ${currentFormation.label}`"
        @mousemove="updateCursorFromEvent"
        @mouseleave="clearCursor"
        @click="handleSvgClick"
      >
        <!-- 草坪底色与条纹 -->
        <rect :x="0" :y="0" :width="VIEW_W" :height="VIEW_H" rx="10" class="pitch-outer" />
        <rect :x="PAD_X" :y="PAD_Y" :width="FIELD_W" :height="FIELD_H" class="pitch-grass" />
        <rect
          v-for="i in 6"
          :key="i"
          :x="PAD_X + ((i - 1) * 2 * FIELD_W) / 12"
          :y="PAD_Y"
          :width="FIELD_W / 12"
          :height="FIELD_H"
          class="pitch-stripe"
        />

        <!-- 坐标轴网格虚线 -->
        <line
          :x1="PAD_X"
          :y1="VIEW_H / 2"
          :x2="PAD_X + FIELD_W"
          :y2="VIEW_H / 2"
          class="axis-line"
        />
        <line
          :x1="VIEW_W / 2"
          :y1="PAD_Y"
          :x2="VIEW_W / 2"
          :y2="PAD_Y + FIELD_H"
          class="pitch-line"
        />

        <!-- 边线与中圈 -->
        <rect :x="PAD_X" :y="PAD_Y" :width="FIELD_W" :height="FIELD_H" class="pitch-line-rect" />
        <circle :cx="VIEW_W / 2" :cy="VIEW_H / 2" :r="centerRadiusPx" class="pitch-line-circle" />
        <circle :cx="VIEW_W / 2" :cy="VIEW_H / 2" r="4" class="pitch-dot" />

        <!-- 左右禁区 -->
        <rect :x="PAD_X" :y="penaltyRect.y" :width="penaltyRect.w" :height="penaltyRect.h" class="pitch-line-rect" />
        <rect
          :x="PAD_X + FIELD_W - penaltyRect.w"
          :y="penaltyRect.y"
          :width="penaltyRect.w"
          :height="penaltyRect.h"
          class="pitch-line-rect"
        />

        <!-- 左右球门 -->
        <rect :x="PAD_X - goalRect.d" :y="goalRect.y" :width="goalRect.d" :height="goalRect.h" class="goal-rect" />
        <rect :x="PAD_X + FIELD_W" :y="goalRect.y" :width="goalRect.d" :height="goalRect.h" class="goal-rect" />

        <!-- 进攻方向箭头 -->
        <g class="attack-hint">
          <line :x1="VIEW_W / 2 - 42" :y1="PAD_Y - 22" :x2="VIEW_W / 2 + 42" :y2="PAD_Y - 22" class="attack-line" />
          <polygon
            :points="`${VIEW_W / 2 + 42},${PAD_Y - 22} ${VIEW_W / 2 + 34},${PAD_Y - 26} ${VIEW_W / 2 + 34},${PAD_Y - 18}`"
            class="attack-head"
          />
          <text :x="VIEW_W / 2" :y="PAD_Y - 30" text-anchor="middle" class="axis-label">进攻方向 (+X)</text>
        </g>

        <!-- 坐标边界标注 -->
        <text :x="PAD_X" :y="PAD_Y + FIELD_H + 22" text-anchor="middle" class="axis-label">
          x = -{{ currentPitch.length / 2 }}
        </text>
        <text :x="VIEW_W / 2" :y="PAD_Y + FIELD_H + 22" text-anchor="middle" class="axis-label">
          (0, 0) 原点
        </text>
        <text :x="PAD_X + FIELD_W" :y="PAD_Y + FIELD_H + 22" text-anchor="middle" class="axis-label">
          x = +{{ currentPitch.length / 2 }}
        </text>

        <text
          :x="PAD_X - 18"
          :y="PAD_Y + 4"
          text-anchor="end"
          class="axis-label"
        >
          +{{ currentPitch.width / 2 }}
        </text>
        <text
          :x="PAD_X - 20"
          :y="VIEW_H / 2 + 4"
          text-anchor="end"
          class="axis-label"
        >
          y = 0
        </text>
        <text
          :x="PAD_X - 18"
          :y="PAD_Y + FIELD_H"
          text-anchor="end"
          class="axis-label"
        >
          -{{ currentPitch.width / 2 }}
        </text>

        <text :x="PAD_X + FIELD_W * 0.23" :y="PAD_Y + 24" text-anchor="middle" class="half-label">己方半场</text>
        <text :x="PAD_X + FIELD_W * 0.77" :y="PAD_Y + 24" text-anchor="middle" class="half-label">敌方半场</text>

        <!-- 球员节点 -->
        <g
          v-for="player in playersWithCoords"
          :key="player.unum"
          class="player-node"
          :class="{ 'is-selected': selectedPlayer.unum === player.unum, 'is-gk': player.isGk }"
          role="button"
          tabindex="0"
          :aria-label="`${player.unum} 号 ${player.role}，参考坐标 ${formatNum(player.x)}, ${formatNum(player.y)}`"
          @click.stop="selectedUnum = player.unum"
          @keydown.enter.prevent="selectedUnum = player.unum"
          @keydown.space.prevent="selectedUnum = player.unum"
        >
          <circle
            v-if="selectedPlayer.unum === player.unum"
            :cx="player.sx"
            :cy="player.sy"
            r="22"
            class="player-ring"
          />
          <circle :cx="player.sx" :cy="player.sy" r="14" class="player-dot" />
          <text :x="player.sx" :y="player.sy + 5" text-anchor="middle" class="player-num">
            {{ player.unum }}
          </text>
        </g>
      </svg>
    </div>

    <div class="explorer-status">
      <div class="selected-info" role="status" aria-live="polite">
        <span class="selected-badge" :class="{ 'is-gk': selectedPlayer.isGk }">
          #{{ selectedPlayer.unum }} {{ selectedPlayer.role }}
        </span>
        <span class="selected-coord">
          参考坐标：({{ formatNum(selectedPlayer.x) }} m, {{ formatNum(selectedPlayer.y) }} m)
        </span>
        <span class="selected-note">{{ selectedPlayer.note }}</span>
      </div>
      <span class="cursor-readout">{{ cursorLabel }}</span>
    </div>

    <div class="player-pills" role="group" aria-label="选择球员查看站位">
      <button
        v-for="player in playersWithCoords"
        :key="player.unum"
        type="button"
        class="player-pill"
        :class="{ 'is-active': selectedPlayer.unum === player.unum, 'is-gk': player.isGk }"
        :aria-pressed="selectedPlayer.unum === player.unum"
        @click="selectedUnum = player.unum"
      >
        <span class="pill-num">{{ player.unum }}</span>
        <span class="pill-role">{{ player.role }}</span>
      </button>
    </div>

    <figcaption class="explorer-caption">
      概念示意：上图坐标以球场中心为原点、己方球门位于 -X 端（左侧）。不同比赛脚本对初始站位的正负号约定可能不同，请以自己拉取的代码实测为准。
    </figcaption>
  </figure>
</template>

<style scoped>
.pitch-explorer {
  margin: 1.6rem 0;
  padding: 1.15rem;
  border: 1px solid var(--rc-card-border);
  border-radius: 12px;
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
}

.explorer-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  margin-bottom: 0.9rem;
}

.control-group {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  padding: 0.25rem;
  border-radius: 8px;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
}

.seg-btn {
  padding: 0.32rem 0.72rem;
  border-radius: 6px;
  font-size: 0.82rem;
  font-weight: 550;
  color: var(--vp-c-text-2);
  background-color: transparent;
  border: none;
  cursor: pointer;
  transition: background-color 0.16s ease, color 0.16s ease;
}

.seg-btn:hover {
  color: var(--vp-c-text-1);
}

.seg-btn.is-active {
  background-color: var(--vp-c-bg-elv);
  color: var(--vp-c-brand-1);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}

.svg-frame {
  width: 100%;
  overflow: hidden;
  border-radius: 10px;
}

.pitch-svg {
  display: block;
  width: 100%;
  height: auto;
  cursor: crosshair;
  user-select: none;
}

.pitch-outer {
  fill: var(--rc-pitch-border);
}

.pitch-grass {
  fill: var(--rc-pitch-surface);
}

.pitch-stripe {
  fill: var(--rc-pitch-stripe);
}

.pitch-line,
.pitch-line-rect,
.pitch-line-circle {
  fill: none;
  stroke: var(--rc-pitch-line);
  stroke-width: 2;
}

.axis-line {
  stroke: rgba(235, 248, 242, 0.28);
  stroke-width: 1.5;
  stroke-dasharray: 5 5;
}

.pitch-dot {
  fill: var(--rc-pitch-line);
}

.goal-rect {
  fill: rgba(255, 255, 255, 0.12);
  stroke: var(--rc-pitch-line);
  stroke-width: 2;
}

.attack-line {
  stroke: rgba(240, 164, 60, 0.9);
  stroke-width: 2;
}

.attack-head {
  fill: rgba(240, 164, 60, 0.9);
}

.axis-label {
  fill: rgba(235, 248, 242, 0.88);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}

.half-label {
  fill: rgba(235, 248, 242, 0.42);
  font-size: 13px;
  font-weight: 600;
}

.player-node {
  cursor: pointer;
  outline: none;
}

.player-ring {
  fill: rgba(255, 255, 255, 0.2);
  stroke: #ffffff;
  stroke-width: 1.8;
}

.player-dot {
  fill: #e7f5ee;
  stroke: #0a3c2a;
  stroke-width: 2.2;
  transition: fill 0.16s ease, stroke 0.16s ease;
}

.player-node.is-gk .player-dot {
  fill: #f0a43c;
  stroke: #4a2d04;
}

.player-node.is-selected .player-dot {
  stroke: #ffffff;
  stroke-width: 2.6;
}

.player-num {
  fill: #0b2e21;
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  font-weight: 700;
  pointer-events: none;
}

.player-node.is-gk .player-num {
  fill: #2c1a02;
}

.explorer-status {
  margin-top: 0.85rem;
  padding: 0.75rem 0.9rem;
  border-radius: 8px;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
}

.selected-info {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.45rem 0.8rem;
  font-size: 0.875rem;
}

.selected-badge {
  display: inline-block;
  padding: 0.12rem 0.55rem;
  border-radius: 6px;
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
  font-size: 0.82rem;
}

.selected-badge.is-gk {
  background-color: var(--rc-accent-soft);
  color: var(--rc-accent);
}

.selected-coord {
  font-family: var(--vp-font-family-mono);
  font-weight: 600;
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.selected-note {
  color: var(--vp-c-text-2);
  width: 100%;
  font-size: 0.84rem;
}

.cursor-readout {
  font-family: var(--vp-font-family-mono);
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.player-pills {
  margin-top: 0.7rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.player-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.25rem 0.62rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background-color: var(--vp-c-bg-elv);
  color: var(--vp-c-text-2);
  font-size: 0.8rem;
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.player-pill:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-text-1);
}

.player-pill.is-active {
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.player-pill.is-gk.is-active {
  border-color: var(--rc-accent);
  background-color: var(--rc-accent-soft);
  color: var(--rc-accent);
}

.pill-num {
  font-family: var(--vp-font-family-mono);
  font-weight: 700;
}

.explorer-caption {
  margin-top: 0.75rem;
  font-size: 0.8rem;
  line-height: 1.55;
  color: var(--vp-c-text-3);
}

@media (max-width: 640px) {
  .pitch-explorer {
    padding: 0.85rem;
  }

  .cursor-readout {
    display: none;
  }
}
</style>
