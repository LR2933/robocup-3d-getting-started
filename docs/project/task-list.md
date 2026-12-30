---
title: 3D 仿真实战任务清单
description: 面向 2026 新版 BahiaRT-MujOCo-base 的 7v7 实战任务清单：含双轨进度追踪、修复依赖 Bug、开球双阵型、守门员防守、消除蜂群抢球、比赛状态机与二进制对战验收
stage: 双轨汇合 · 仿真实战
platform: 仅 Ubuntu
duration: 按个人节奏推进
level: 实战练习
goal: 基于 2026 新版底层代码独立完成 1.1–1.6 改造，打包并与原始底版踢一场 7v7 对抗赛验收
prerequisites:
  - text: 跑起第一场机器人足球
    link: /project/quick-start
  - text: 底层代码架构与读码指南
    link: /project/codebase-guide
---

# 3D 仿真实战任务清单

这是一套完全对照 **2026 新版 `BahiaRT-MujOCo-base`（7v7、`55 × 36 m` `fifa7vs7` 球场）** 重新设计的渐进式实战清单。**没有截止时间，也不需要上交**——你可以用下面的追踪器勾选进度（自动保存在本地浏览器），每个任务都附带 **涉及真实文件路径**、**前置知识点回查**、**本地自测方式** 和 **折叠思考提示**。

::: info 新版底版已经帮我们做好了什么？
最新版 `BahiaRT-MujOCo-base` 已经内置了：
- 默认启动 7 名球员的 `start.sh`（支持传 `[host] [port] [team_name]`）；
- `55 × 36 m` 比赛球场 `FIFA7vs7Field`（默认加载 `fifa7vs7`）；
- 一套基础的 7 人 `BEAM_POSES` 坐标。

所以我们不再重复“手写 `start_7v7.sh` 和建球场”，而是直接从 **修复真实依赖 Bug → 解决底版真正缺失的战术与状态机问题 → 打包对战验收** 开始！
:::

<OnboardingChecklist />

## 动手前的 3 条小叮嘱

::: tip 自学建议
- **尽量自己动手写代码**：可以让 DeepSeek / Antigravity / ChatGPT 解释报错或讲解概念，不要让它们直接把你的整段任务替你改完。
- **每次只改一小步，用 Git 勤存档**：写清楚 **改了什么、为什么改**，实验跑崩时用 `git restore` 随时能回退。
- **卡住就翻工具箱**：查词去 [零基础术语白话词典](../reference/glossary.md)，看报错去 [常见问题与排错手册](../reference/troubleshooting.md)。
:::

---

## 一、底层代码改造实战（1.1–1.6）

### 1.1 修复 `pyproject.toml` 依赖 Bug 并跑通 7v7 仿真

- **对应前置知识**：[跑起第一场机器人足球](./quick-start.md)（虚拟环境与 `uv`）
- **涉及文件**：`pyproject.toml`、`start.sh`
- **练习目标**：
  1. 打开仓库根目录的 `pyproject.toml`，找到**第 14 行**的 `"logging (>=0.4.9.6,<0.5.0.0)",` 并删除。（`logging` 已经是 Python 3 自带的标准库，PyPI 上那个 `0.4.9.6` 是 Python 2 时代的废弃包，不删除会让 `uv sync` 直接报错。）
  2. 运行 `uv sync` 成功创建 `.venv` 并安装全部依赖（`pyproject.toml` 要求 Python 3.13，`uv` 会自动帮你处理）。
  3. 通读 `start.sh`，用带自定义队名的命令启动 7 名球员并核对入场：
     ```bash
     uv run ./start.sh localhost 60000 AUST
     ```
- **本地自测方式**：
  1. `uv sync` 全程零报错结束。
  2. 服务器终端恰好打印 **7 条** `Player ... joined the game`，编号为 `1`–`7` 无重复、无漏号，且队名为你传入的英文队名（如 `AUST`）。
  3. 调试完运行 `./kill.sh`，再用 `ps aux | grep run_player` 确认没有残留进程。
- **参考存档说明**：`fix: 移除 pyproject.toml 第 14 行错误的 logging 依赖并验证 7v7 启动`

::: details 展开查看思考提示（先自己试，卡住再看）
1. 删完第 14 行后，确认第 13 行和新的第 14 行结尾依然都有英文逗号 `,`，不要误删其他依赖。
2. 如果笔记本性能偏弱导致机器人抖动或画面卡顿，启动服务器时可以加上 `--sync --no-realtime` 参数（详见 [跑起第一场机器人足球](./quick-start.md)）。
:::

### 1.2 区分我方与敌方开球阵型（`ACTIVE_BEAM` vs `PASSIVE_BEAM`）

- **对应前置知识**：[Python（二）判断、循环与列表字典](../learn/python-2-control.md)（字典与 `if` 分支）
- **涉及文件**：`mujococodebase/decision_maker.py`、`mujococodebase/world/play_mode.py`
- **练习目标**：
  1. 阅读 `mujococodebase/decision_maker.py` 中的 `BEAM_POSES[FIFA7vs7Field]`（己方半场为 `x < 0`），以及 `mujococodebase/world/play_mode.py` 中 `PlayModeGroupEnum.ACTIVE_BEAM`（我方开球）和 `PASSIVE_BEAM`（敌方开球）的分组逻辑。
  2. 当前底版在两种开球状态下**共用同一套站位**。请将 `FIFA7vs7Field` 的站位拆分为两套更合理的 7v7 开球阵型：
     - **我方开球（`ACTIVE_BEAM`）**：1 号守门员稳居球门正前方，7 号前锋贴近中圈准备第一时间开球，其余队友合理前压策应；
     - **敌方开球（`PASSIVE_BEAM`）**：全员退守己方半场且**全部站在中圈外**（保持 `x < -9.8` 等规则安全距离），彼此不重叠碰撞。
- **本地自测方式**：
  1. 分别在 `BeforeKickOff`（我方作为左队开球 vs 作为右队防守）以及进球重新开球后，观察 MuJoCo 窗口里的两套站位是否正确切换。
  2. 核对 7 名球员全部在己方半场内、无出界、无互相碰撞摔倒，且 **1 号球员固定站在己方球门正前方**。
- **参考存档说明**：`feat: 为 FIFA7vs7Field 区分我方与敌方开球双阵型`

::: details 展开查看思考提示
1. 先找到 `update_current_behavior()` 里调用 `self.agent.server.commit_beam(...)` 的位置，看看它是怎么从 `BEAM_POSES` 里查坐标的。
2. 规划坐标前可以先借助 [底层代码架构 · 球场坐标探索器](./codebase-guide.md#交互式球场坐标系与站位探索器) 直观查看 `(x, y)` 分布。
:::

### 1.3 编写 1 号守门员球门区域防守逻辑

- **对应前置知识**：[Python（二）判断、循环与列表字典](../learn/python-2-control.md)（条件判断与范围限制）
- **涉及文件**：`mujococodebase/decision_maker.py`、`mujococodebase/world/field.py`
- **练习目标**：
  - 新版底版中 1 号球员在比赛开始后和其他 6 人一样调用 `self.carry_ball()`，会直接冲出球门。请为 `self.agent.world.number == 1` 编写独立的 `goalkeeper_behavior()`：
    1. 用 `self.agent.world.field.get_our_goal_position()` 获取己方球门中心坐标，结合 `self.agent.world.ball_pos` 判断球的位置；
    2. 球在**敌方半场**时，守门员稳稳待在己方球门附近待命，绝不冲出禁区；
    3. 球进入**己方半场 / 禁区前方**时，守门员在球门前的安全范围内随球的 `y` 坐标横向移动封堵射门角度，并尽量面向足球。
- **本地自测方式**：
  1. 把球放到**敌方半场**：观察 1 号是否稳守球门，没有一路追出去。
  2. 把球沿己方禁区前方**左右移动**：观察 1 号是否能随球横向封堵角度，且始终不跑出球门防守区。
  3. 确认 2–7 号普通球员仍然按原本逻辑正常行动，没有被守门员分支误影响。
- **参考存档说明**：`feat: 为 1 号守门员新增球门区域防守逻辑`

::: details 展开查看思考提示
1. 可以用 `np.clip(ball_y, -limit_y, limit_y)` 限制守门员横向移动范围，把目标 `x` 固定在球门线前方（如 `-25.5`）。
2. 调用 `self.agent.skills_manager.execute("Walk", target_2d=..., is_target_absolute=True, orientation=...)` 让守门员平稳移动到目标防守点。
:::

### 1.4 消除“7 人蜂群抢球”：实现基础角色分工

- **对应前置知识**：[Python（二）判断、循环与列表字典](../learn/python-2-control.md) & [Python（三）函数、类与面向对象](../learn/python-3-functions-oop.md)
- **涉及文件**：`mujococodebase/decision_maker.py`、`mujococodebase/world/world.py`
- **练习目标**：
  - 新版底版在 `PLAY_ON` 状态下让全部球员无差别执行 `self.carry_ball()`，结果 7 个人一起围着球撞成一团。
  - 请为 2–7 号非守门员实现基础角色分工（结合自身坐标 `world.global_position`、球位置 `world.ball_pos` 以及队友列表 `world.our_team_players`）：
    1. **离球最近的 1 名主抢球员**去执行 `carry_ball()` 控球推进；
    2. **其余队友**回到各自阵型责任区，或随球位置做适度前插接应 / 回撤协防，拉开球场宽度与纵深。
- **本地自测方式**：
  1. 进入 `PLAY_ON` 后在 MuJoCo 窗口连续观察 30 秒以上。
  2. 确认不再出现 6–7 名己方球员扎堆撞在一起的情况，始终由明确的主抢球员去控球，其余后卫、中场和边锋保持基本阵型层次。
- **参考存档说明**：`feat: 实现非守门员角色分工，消除全队蜂群抢球`

::: details 展开查看思考提示
1. 使用 `world.our_team_players` 时要小心：视野里没看到过的队友，`last_seen_time` 可能是 `None` 或很久以前的值，计算距离前记得先查看 `mujococodebase/world/other_robot.py` 与 `world_parser.py` 做好有效过滤。
2. 入门版可以先用简单的“**自己离球最近，或球就在自己的责任区附近** → 追球；**否则** → 走到 `默认站位 + 随球小幅偏移`”，跑顺后再逐步优化。
:::

### 1.5 完善比赛状态机（处理 `OUR_KICK` 与 `THEIR_KICK` 避免犯规）

- **对应前置知识**：[Python（二）判断、循环与列表字典](../learn/python-2-control.md) & [底层代码架构与读码指南](./codebase-guide.md)
- **涉及文件**：`mujococodebase/decision_maker.py`、`mujococodebase/world/play_mode.py`
- **练习目标**：
  - `mujococodebase/world/play_mode.py` 已经贴心地把全部比赛状态归类为 `PlayModeGroupEnum`（`OUR_KICK`、`THEIR_KICK`、`ACTIVE_BEAM`、`PASSIVE_BEAM`、`OTHER`），但 `decision_maker.py` 里把所有未单独处理的状态统统丢给了粗暴的 `else: self.carry_ball()`。
  - 请替换掉这个 `else` 分支：
    1. **`THEIR_KICK`**（敌方开球、界外球、任意球、角球、球门球等）：全队与球保持规则允许的安全距离（例如敌方开球时留在己方半场中圈外），不要冲进去抢球犯规；
    2. **`OUR_KICK`**（我方开球、界外球、任意球等）：仅由离球最近的非守门员上前开球/发球，其余队友在合理站位接应。
- **本地自测方式**：
  1. 分别触发我方开球、敌方开球、正常比赛、界外球与进球后重开。
  2. 在 **敌方开球** 阶段盯紧前锋与中场，确认没有人提前闯入中圈抢球导致判罚或重置。
- **参考存档说明**：`feat: 补充 OUR_KICK 与 THEIR_KICK 状态分支减少犯规`

::: details 展开查看思考提示
1. 直接判断 `self.agent.world.playmode_group is PlayModeGroupEnum.THEIR_KICK` 可以一次性兜住所有敌方定位球状态，然后再针对 `THEIR_KICK_OFF` 等特殊状态微调。
2. 每次改完一个状态分支，只测那一个场景，比一整场乱跑更容易定位问题。
:::

### 1.6 编译打包二进制球队并与原始底版 7v7 对战验收

- **对应前置知识**：[编译与打包二进制球队](./build-binary.md)
- **涉及文件**：`build_binary.sh`
- **练习目标**：
  1. 使用 `uv run ./build_binary.sh AUST_New` 把你改造后的球队打包成 `./build/AUST_New.tar.gz`，并在完全脱离源码的新目录解压验证能独立启动 7 名球员。
  2. 把**未改造的原始底版**同样打包成 `Base_Old.tar.gz`，在同一个 `rcssservermj` 服务器上让 `AUST_New` 与 `Base_Old` 踢一场 7v7 对抗赛，直观检验你的改造效果！
- **本地自测方式**：
  1. 独立测试目录中**不加 `uv run`**，直接运行 `./start.sh 127.0.0.1 60000` 能稳定拉起 7 名球员且无 `FileNotFoundError`。
  2. 与 `Base_Old` 对战时，能明显观察到己方阵型有序、守门员稳守球门、不再蜂群挤球且场面占优。
- **参考存档说明**：`chore: 验证二进制打包并完成与原始底版的 7v7 对战验收`

::: details 展开查看思考提示
1. 新版 `run_player.py` 默认球场已经是 `fifa7vs7`，所以 `build_binary.sh` 生成的 `start.sh` 无需额外加 `-f` 就能直接跑 2026 7v7 球场。
2. 如果你之后新增了自己的 `.yaml` 关键帧或 `.onnx` 模型，记得同步在 `build_binary.sh` 里补上对应的 `--add-data` 参数。
:::

---

## 二、基础巩固与进阶选修

- **想把 OOP 练得更扎实**：去看看 [进阶选修：CS61A 与强化学习](../reference/advanced-resources.md)（包含 Lab06 与 Ants 策略游戏本地自测指南）。
- **想巩固终端与 Git**：随时回看 [命令行零基础入门](../learn/terminal-basics.md) 与 [Git 与 GitHub 零基础入门](../learn/git-basics.md)。
- **想挑战强化学习训练机器人**：同样在 [进阶选修：CS61A 与强化学习](../reference/advanced-resources.md) 中查看 PPO、MuJoCo 与 Hugging Face 免费实战课程。

---

## 三、自选探索方向与以赛代练

完成 1.1–1.6 后，可以挑自己最感兴趣的一两个方向深入打磨。最好的自测方式依然是 **以赛代练**：不断用 [编译与打包二进制球队](./build-binary.md) 打包新版本，与旧版本或往届其他高校队伍的二进制代码同场对打。

| 方向 | 研究切入点 | 新版代码位置 / 工具参考 | 推荐自测方式 |
| --- | --- | --- | --- |
| **找球与视野记忆** | 利用 `world.is_ball_pos_updated` 与 `world.server_time`，丢球超过阈值后转头（`he1`/`he2`）或原地旋转主动搜寻 | `mujococodebase/world/world.py` / `decision_maker.py` | 把球放到球员背后或视野外，观察能否稳定重新发现球 |
| **自定义关键帧技能（踢球 / 扑救）** | 参考 `get_up` 继承 `KeyframeSkill` 编写新 `.yaml` 与 `.py`，并注册到技能管理器（记得补 `--add-data`） | `mujococodebase/skills/keyframe/`、`skills_manager.py`、`build_binary.sh` | 多次测试踢球距离/方向偏差，或扑救成功率与起身耗时 |
| **传球、射门与进阶攻防** | 结合 `world.our_team_players` 与 `world.their_team_players` 识别空当并实现传跑配合 | `mujococodebase/decision_maker.py`、`world/world.py` | 与改动前版本或往届队伍连打几场，对比控球与比分 |
| **队友间信息交流** | 扩展通信收发，在队友间共享球位置与自身位置，减少局部视野盲区 | `mujococodebase/server.py`、`world_parser.py` | 在部分球员视线被遮挡时，确认仍能及时获知球的大致位置 |
| **强化学习训练走路 / 动作** | 使用 `booster_gym`、PPO、`stable_baseline3` 训练更稳更快的策略模型 | `mujococodebase/skills/walk/walk.py` 与 `walk.onnx` | 观察不同速度指令下的步态稳定性与摔倒频率 |
