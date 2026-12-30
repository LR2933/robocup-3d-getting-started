<script setup lang="ts">
import { computed, shallowRef, watch } from 'vue'

interface TokenSpec {
  text: string
  role: '命令主体' | '子命令' | '选项开关' | '操作目标' | '搜索关键词'
  meaning: string
  replaceable: string
}

interface CommandExample {
  id: string
  label: string
  summary: string
  tokens: TokenSpec[]
}

const props = withDefaults(defineProps<{ preset?: 'shell' | 'git' }>(), {
  preset: 'shell'
})

const PRESETS: Record<'shell' | 'git', CommandExample[]> = {
  shell: [
    {
      id: 'ls',
      label: '查看文件夹内容',
      summary: '把 ~/practice 目录里的所有文件（含隐藏文件）详细列出来',
      tokens: [
        {
          text: 'ls',
          role: '命令主体',
          meaning: 'list（列出）的缩写，用来查看目录里有哪些文件和子文件夹。',
          replaceable: '不能乱改，改了系统就不认识你要干嘛。'
        },
        {
          text: '-la',
          role: '选项开关',
          meaning: '两个短选项合写：-l 显示详细信息（权限/大小/时间），-a 连隐藏文件（如 .git）也显示出来。',
          replaceable: '可省略或只写 -l，直接输 ls 只会列出普通文件名。'
        },
        {
          text: '~/practice',
          role: '操作目标',
          meaning: '要查看的文件夹路径。~ 代表你的家目录（如 /home/你的用户名）。',
          replaceable: '可以换成任何存在的目录，省略时默认查看“当前所在目录”。'
        }
      ]
    },
    {
      id: 'cd',
      label: '退回上一级',
      summary: '就像在文件管理器里点击“向上/返回”按钮',
      tokens: [
        {
          text: 'cd',
          role: '命令主体',
          meaning: 'change directory（切换目录）的缩写，用来走进或走出文件夹。',
          replaceable: '固定命令名。'
        },
        {
          text: '..',
          role: '操作目标',
          meaning: '两个英文句点在 Linux/Windows 终端里都代表“当前目录的上一级文件夹”。',
          replaceable: '可换成子文件夹名、~（回家目录）或完整路径。'
        }
      ]
    },
    {
      id: 'chmod',
      label: '赋予运行权限',
      summary: '允许一个 .sh 脚本被当成程序直接运行',
      tokens: [
        {
          text: 'chmod',
          role: '命令主体',
          meaning: 'change mode（修改权限）的缩写，管理文件的读、写、执行权限。',
          replaceable: '固定命令名。'
        },
        {
          text: '+x',
          role: '选项开关',
          meaning: '+ 表示“添加”，x 代表 eXecute（可执行）。合起来就是“给它打开运行开关”。',
          replaceable: '如果以后想收回执行权限，可以改成 -x。'
        },
        {
          text: 'build_binary.sh',
          role: '操作目标',
          meaning: '你要授权的脚本文件名。如果不在当前目录，需要加上路径。',
          replaceable: '换成你自己新建的脚本名，例如 hello.sh 或 start.sh。'
        }
      ]
    },
    {
      id: 'grep',
      label: '在代码里搜词',
      summary: '在 mujococodebase 文件夹里递归搜索所有包含 field 的代码行',
      tokens: [
        {
          text: 'grep',
          role: '命令主体',
          meaning: '文本搜索神器，相当于终端版的全局搜索（Ctrl+Shift+F）。',
          replaceable: '固定命令名。'
        },
        {
          text: '-rn',
          role: '选项开关',
          meaning: '-r（recursive）会翻遍所有子文件夹；-n（line number）会在结果前显示第几行。',
          replaceable: '建议固定带着，查代码非常顺手。'
        },
        {
          text: '"field"',
          role: '搜索关键词',
          meaning: '你想找的文字或变量名，用英文双引号包起来更稳妥（尤其关键词带空格时）。',
          replaceable: '换成任何想找的函数名、变量名或报错文字。'
        },
        {
          text: 'mujococodebase/',
          role: '操作目标',
          meaning: '限定搜索范围在哪个文件夹（或单个文件）里。',
          replaceable: '换成 . 表示搜索当前目录全部文件，或换成 run_player.py 只搜单个文件。'
        }
      ]
    }
  ],
  git: [
    {
      id: 'commit',
      label: '保存本地存档',
      summary: '把暂存区里的改动正式存成一个历史版本，并附带一句说明',
      tokens: [
        {
          text: 'git',
          role: '命令主体',
          meaning: '告诉电脑接下来要用 Git 这个版本管理工具。所有 Git 命令都以它开头。',
          replaceable: '固定命令名。'
        },
        {
          text: 'commit',
          role: '子命令',
          meaning: '“提交”，也就是拍一张快照、存一个本地存档点。',
          replaceable: '换成 status、add、log 等就是做别的 Git 操作。'
        },
        {
          text: '-m',
          role: '选项开关',
          meaning: 'message 的缩写，表示“我要直接把存档说明写在后面”。',
          replaceable: '省略后会弹出文本编辑器让你写说明，新手容易懵，建议总带着 -m。'
        },
        {
          text: '"新增守门员防守逻辑"',
          role: '操作目标',
          meaning: '写给未来自己和队友看的存档备注，说明这次改了什么。必须用英文引号包起来。',
          replaceable: '一定要按你的实际改动来写，比如 "fix: 调整 1 号守门员站位"。'
        }
      ]
    },
    {
      id: 'clone',
      label: '下载网上项目',
      summary: '把 GitLab/GitHub 上的整个项目连同历史记录下载到当前文件夹',
      tokens: [
        {
          text: 'git',
          role: '命令主体',
          meaning: '调用 Git 工具。',
          replaceable: '固定命令名。'
        },
        {
          text: 'clone',
          role: '子命令',
          meaning: '“克隆”，把远程网页上的代码仓库完整复制到本地电脑。',
          replaceable: '固定子命令。'
        },
        {
          text: 'https://gitlab.com/bahiart/BahiaRT-MujOCo-base.git',
          role: '操作目标',
          meaning: '远程仓库的克隆地址，通常可以直接在网页上的 Code / Clone 按钮旁复制。',
          replaceable: '换成你要下载的任何 Git 仓库地址。'
        }
      ]
    },
    {
      id: 'restore',
      label: '撤销改乱的文件',
      summary: '还没存档时把代码改崩了，一键恢复成上一次存档时的干净样子',
      tokens: [
        {
          text: 'git',
          role: '命令主体',
          meaning: '调用 Git 工具。',
          replaceable: '固定命令名。'
        },
        {
          text: 'restore',
          role: '子命令',
          meaning: '“还原”，丢弃某个文件里未提交的新改动，退回上一次 commit 的状态。',
          replaceable: '注意：此操作不可撤销刚删掉的未存档修改，执行前确认不要那些改动。'
        },
        {
          text: 'decision_maker.py',
          role: '操作目标',
          meaning: '你想恢复原状的文件名（也可以带上相对路径）。',
          replaceable: '换成你改乱的那个文件，例如 start.sh。'
        }
      ]
    },
    {
      id: 'push',
      label: '同步到 GitHub',
      summary: '把本地新存的档上传到你的 GitHub 远程仓库',
      tokens: [
        {
          text: 'git',
          role: '命令主体',
          meaning: '调用 Git 工具。',
          replaceable: '固定命令名。'
        },
        {
          text: 'push',
          role: '子命令',
          meaning: '“推送”，把本地仓库里的新存档上传到云端远程仓库。',
          replaceable: '如果想把云端改动下载下来，换成 pull。'
        },
        {
          text: '-u',
          role: '选项开关',
          meaning: '首次推送时用它“记住”本地分支和远程分支的对应关系，以后直接输 git push 就行。',
          replaceable: '首次绑定后，日常推送可以省略 -u origin main。'
        },
        {
          text: 'origin',
          role: '操作目标',
          meaning: '远程仓库的默认别名（指向你的 GitHub 仓库地址）。',
          replaceable: '一般保持默认 origin。'
        },
        {
          text: 'main',
          role: '操作目标',
          meaning: '你要推送的分支名称，大多数新仓库的主分支叫 main。',
          replaceable: '如果你在新分支开发（如 feat-gk），就换成对应分支名。'
        }
      ]
    }
  ]
}

const examples = computed(() => PRESETS[props.preset])
const activeCmdIndex = shallowRef(0)
const activeTokenIndex = shallowRef(0)

watch(
  () => props.preset,
  () => {
    activeCmdIndex.value = 0
    activeTokenIndex.value = 0
  }
)

const currentCmd = computed(() => examples.value[activeCmdIndex.value] ?? examples.value[0])
const currentToken = computed(
  () => currentCmd.value.tokens[activeTokenIndex.value] ?? currentCmd.value.tokens[0]
)

function selectCommand(index: number) {
  activeCmdIndex.value = index
  activeTokenIndex.value = 0
}

function roleClass(role: TokenSpec['role']): string {
  if (role === '命令主体') return 'role-cmd'
  if (role === '子命令') return 'role-sub'
  if (role === '选项开关') return 'role-flag'
  if (role === '搜索关键词') return 'role-arg'
  return 'role-target'
}
</script>

<template>
  <figure class="anatomy-card" aria-label="交互式命令结构拆解器">
    <div class="anatomy-top">
      <span class="anatomy-eyebrow">
        {{ preset === 'git' ? '互动拆解：Git 命令到底在说什么？' : '互动拆解：点击命令的每一段看含义' }}
      </span>
      <div class="cmd-tabs" role="tablist" aria-label="选择示例命令">
        <button
          v-for="(cmd, idx) in examples"
          :key="cmd.id"
          type="button"
          role="tab"
          class="cmd-tab"
          :class="{ 'is-active': idx === activeCmdIndex }"
          :aria-selected="idx === activeCmdIndex"
          @click="selectCommand(idx)"
        >
          {{ cmd.label }}
        </button>
      </div>
    </div>

    <div class="cmd-stage" role="group" aria-label="命令分词按钮">
      <span class="cmd-prompt" aria-hidden="true">$</span>
      <button
        v-for="(token, idx) in currentCmd.tokens"
        :key="`${currentCmd.id}-${idx}`"
        type="button"
        class="cmd-token"
        :class="[roleClass(token.role), { 'is-selected': idx === activeTokenIndex }]"
        @click="activeTokenIndex = idx"
        @focus="activeTokenIndex = idx"
      >
        {{ token.text }}
      </button>
    </div>

    <p class="cmd-summary">整句话的意思：{{ currentCmd.summary }}</p>

    <div class="token-detail" aria-live="polite">
      <div class="detail-head">
        <code class="detail-token">{{ currentToken.text }}</code>
        <span class="detail-role" :class="roleClass(currentToken.role)">{{ currentToken.role }}</span>
      </div>
      <p class="detail-meaning">{{ currentToken.meaning }}</p>
      <p class="detail-replace"><strong>能不能改成别的？</strong>{{ currentToken.replaceable }}</p>
    </div>
  </figure>
</template>

<style scoped>
.anatomy-card {
  margin: 1.4rem 0;
  padding: 1.15rem 1.2rem;
  border: 1px solid var(--rc-card-border);
  border-radius: 12px;
  background-color: var(--rc-surface-card);
  box-shadow: var(--rc-shadow-soft);
}

.anatomy-top {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.anatomy-eyebrow {
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.cmd-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.cmd-tab {
  padding: 0.3rem 0.72rem;
  border-radius: 999px;
  border: 1px solid var(--vp-c-border);
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 0.8125rem;
  font-weight: 550;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.cmd-tab:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cmd-tab.is-active {
  background-color: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.cmd-stage {
  margin-top: 0.95rem;
  padding: 0.9rem 1rem;
  border-radius: 10px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
  overflow-x: auto;
}

.cmd-prompt {
  font-family: var(--vp-font-family-mono);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--vp-c-text-3);
  margin-right: 0.2rem;
  user-select: none;
}

.cmd-token {
  font-family: var(--vp-font-family-mono);
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.28rem 0.6rem;
  border-radius: 6px;
  border: 1.5px solid transparent;
  background-color: var(--vp-c-bg-elv);
  color: var(--vp-c-text-1);
  cursor: pointer;
  word-break: break-all;
  text-align: left;
  transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.12s ease;
}

.cmd-token:hover {
  border-color: var(--vp-c-border);
}

.cmd-token.role-cmd {
  border-bottom: 2.5px solid var(--vp-c-brand-1);
}

.cmd-token.role-sub {
  border-bottom: 2.5px solid #0f5c41;
}

.dark .cmd-token.role-sub {
  border-bottom-color: #3fb984;
}

.cmd-token.role-flag {
  border-bottom: 2.5px solid var(--rc-accent);
}

.cmd-token.role-arg,
.cmd-token.role-target {
  border-bottom: 2.5px solid var(--vp-c-text-3);
}

.cmd-token.is-selected {
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-text-1);
}

.cmd-summary {
  margin: 0.7rem 0 0 !important;
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.token-detail {
  margin-top: 0.8rem;
  padding: 0.85rem 1rem;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  border-left: 3.5px solid var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-elv);
  display: flex;
  flex-direction: column;
  gap: 0.38rem;
}

.detail-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
}

.detail-token {
  font-family: var(--vp-font-family-mono);
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  word-break: break-all;
}

.detail-role {
  font-size: 0.75rem;
  font-weight: 700;
  padding: 0.12rem 0.52rem;
  border-radius: 999px;
  background-color: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}

.detail-role.role-cmd {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.detail-role.role-sub {
  background-color: rgba(15, 92, 65, 0.12);
  color: #0f5c41;
}

.dark .detail-role.role-sub {
  background-color: rgba(63, 185, 132, 0.16);
  color: #56d39c;
}

.detail-role.role-flag {
  background-color: var(--rc-accent-soft);
  color: var(--rc-accent);
}

.detail-meaning,
.detail-replace {
  margin: 0 !important;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.detail-replace strong {
  color: var(--vp-c-text-1);
}
</style>
