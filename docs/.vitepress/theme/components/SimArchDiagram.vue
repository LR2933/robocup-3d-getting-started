<script setup lang="ts">
</script>

<template>
  <figure class="sim-arch" aria-label="rcssservermj 与底层代码、监视器的通信架构图">
    <div class="arch-grid">
      <!-- 左侧：仿真服务器 -->
      <div class="node-card node-server">
        <span class="node-tag">服务端 · 本机进程</span>
        <strong class="node-name">rcssservermj</strong>
        <p class="node-desc">MuJoCo 物理引擎与裁判系统，负责碰撞计算、比赛计时、规则判罚与球场状态广播。</p>
        <div class="node-ports">
          <span class="port-chip">127.0.0.1:60000</span>
          <span class="port-chip">127.0.0.1:60001</span>
        </div>
      </div>

      <!-- 中间上：60000 双向通道 -->
      <div class="channel channel-player">
        <div class="channel-head">
          <span class="channel-port">TCP 60000</span>
          <span class="channel-label">球员控制（双向）</span>
        </div>
        <svg class="arrow-h" viewBox="0 0 120 18" fill="none" aria-hidden="true">
          <line x1="8" y1="9" x2="112" y2="9" stroke="currentColor" stroke-width="1.8" />
          <path d="M13 4L6 9L13 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M107 4L114 9L107 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <svg class="arrow-v" viewBox="0 0 18 32" fill="none" aria-hidden="true">
          <line x1="9" y1="4" x2="9" y2="28" stroke="currentColor" stroke-width="1.8" />
          <path d="M4 9L9 3L14 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M4 23L9 29L14 23" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="channel-sub">感知数据 ⇄ 动作指令</span>
      </div>

      <!-- 右上：底层球员代码 -->
      <div class="node-card node-agent">
        <span class="node-tag node-tag-accent">客户端 · 多进程球员</span>
        <strong class="node-name">BahiaRT-MujOCo-base</strong>
        <p class="node-desc">1 号守门员与 2–7 号球员独立连接服务器，循环执行感知 → 世界模型 → 决策 → 动作。</p>
      </div>

      <!-- 中间下：60001 单向通道 -->
      <div class="channel channel-monitor">
        <div class="channel-head">
          <span class="channel-port">TCP 60001</span>
          <span class="channel-label">画面监视（单向）</span>
        </div>
        <svg class="arrow-h" viewBox="0 0 120 18" fill="none" aria-hidden="true">
          <line x1="6" y1="9" x2="112" y2="9" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3" />
          <path d="M107 4L114 9L107 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <svg class="arrow-v" viewBox="0 0 18 32" fill="none" aria-hidden="true">
          <line x1="9" y1="3" x2="9" y2="27" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3" />
          <path d="M4 23L9 29L14 23" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <span class="channel-sub">仅推送实时赛况</span>
      </div>

      <!-- 右下：监视器 / 观战端 -->
      <div class="node-card node-monitor">
        <span class="node-tag node-tag-muted">可选接入</span>
        <strong class="node-name">监视器 / 观战端</strong>
        <p class="node-desc">用于实时查看球场画面、比分与比赛状态，不向服务器发送球员控制指令。</p>
      </div>
    </div>

    <figcaption class="arch-caption">
      通俗理解：把 <code>rcssservermj</code> 想象成虚拟球场和裁判，把 <code>BahiaRT-MujOCo-base</code> 想象成场上球员的大脑。日常改球队策略只需要改右侧代码，两者通过本机 TCP 端口解耦通信。
    </figcaption>
  </figure>
</template>

<style scoped>
.sim-arch {
  margin: 1.5rem 0;
  padding: 1.25rem;
  border: 1px solid var(--rc-card-border);
  border-radius: 12px;
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
}

.arch-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) 156px minmax(0, 1.15fr);
  grid-template-rows: auto auto;
  gap: 0.9rem 0.65rem;
  align-items: stretch;
}

.node-card {
  padding: 0.95rem 1rem;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}

.node-server {
  grid-column: 1;
  grid-row: 1 / 3;
  justify-content: center;
  border-left: 3.5px solid var(--vp-c-brand-1);
}

.node-agent {
  grid-column: 3;
  grid-row: 1;
  border-left: 3.5px solid var(--rc-accent);
}

.node-monitor {
  grid-column: 3;
  grid-row: 2;
  border-left: 3.5px solid var(--vp-c-text-3);
}

.node-tag {
  font-size: 0.74rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  line-height: 1.3;
}

.node-tag-accent {
  color: var(--rc-accent);
}

.node-tag-muted {
  color: var(--vp-c-text-3);
}

.node-name {
  font-family: var(--vp-font-family-mono);
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.node-monitor .node-name {
  font-family: var(--vp-font-family-base);
}

.node-desc {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.node-ports {
  margin-top: 0.35rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.port-chip {
  font-family: var(--vp-font-family-mono);
  font-size: 0.73rem;
  padding: 0.14rem 0.45rem;
  border-radius: 5px;
  background-color: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-variant-numeric: tabular-nums;
}

.channel {
  grid-column: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  text-align: center;
  min-width: 0;
}

.channel-player {
  grid-row: 1;
  color: var(--vp-c-brand-1);
}

.channel-monitor {
  grid-row: 2;
  color: var(--vp-c-text-3);
}

.channel-head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
}

.channel-port {
  font-family: var(--vp-font-family-mono);
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.channel-label {
  font-size: 0.72rem;
  font-weight: 500;
  color: var(--vp-c-text-2);
  line-height: 1.3;
  white-space: nowrap;
}

.channel-sub {
  font-size: 0.72rem;
  color: var(--vp-c-text-3);
  line-height: 1.3;
  white-space: nowrap;
}

.arrow-h {
  width: 100%;
  max-width: 132px;
  height: 18px;
}

.arrow-v {
  display: none;
  width: 18px;
  height: 30px;
}

.arch-caption {
  margin-top: 0.85rem;
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--vp-c-text-3);
  text-align: center;
}

@media (max-width: 720px) {
  .sim-arch {
    padding: 1rem;
  }

  .arch-grid {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto;
    gap: 0.45rem;
  }

  .node-server,
  .node-agent,
  .node-monitor,
  .channel-player,
  .channel-monitor {
    grid-column: 1;
    grid-row: auto;
  }

  .channel {
    flex-direction: row;
    justify-content: center;
    gap: 0.65rem;
    padding: 0.2rem 0;
  }

  .channel-head {
    align-items: flex-end;
    min-width: 112px;
  }

  .channel-sub {
    min-width: 112px;
    text-align: left;
  }

  .arrow-h {
    display: none;
  }

  .arrow-v {
    display: block;
    flex-shrink: 0;
  }
}
</style>
