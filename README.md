# 4Link · 四连引力

**简体中文** | [English](README.en.md)

> 像俄罗斯方块一样落子，像四子棋一样连线 —— **Drop. Stack. Link.**

方形围棋盘上，轮流选一列落子，棋子会落到该列最底部的交叉点。横、竖、两条斜线，任意方向连成指定数量即胜。

<p align="center">
  <img src="docs/screenshots/menu.png" width="32%" alt="主菜单" />
  <img src="docs/screenshots/board-washi.png" width="32%" alt="和纸主题对局" />
  <img src="docs/screenshots/board-neon.png" width="32%" alt="蓝染主题 + 霓虹格线" />
</p>

<p align="center">
  <img src="docs/screenshots/settings-board-styles.png" width="49%" alt="6 种棋盘格线" />
  <img src="docs/screenshots/settings-themes.png" width="49%" alt="4 套主题与 10 种语言" />
</p>

## 特性

- 6×6 / 8×8 / 12×12 / 16×16 四种方形棋盘（6、8 盘连 4，12、16 盘连 5）
- 本地 2–6 人轮流对战（hot-seat），棋子颜色随人数增加
- 联机 1v1：房间码 / 分享链接，可选 WebRTC 直连或 WebSocket 中继，房主权威同步
- 人机对战三档（简单 / 普通 / 困难，仅 1v1）
- 无尽防守模式（6×6 / 8×8，固定困难）：AI 固定先手，玩家连四不算胜，挡住 AI 撑过更多手数
- 旋转模式（6×6 / 8×8，人机 / 本地双人）：每落一子棋盘顺时针旋转 90° 并重新塌落，旋转或塌落形成的四连同样算胜
- AI 在 Web Worker 中搜索，按棋盘尺寸自动限深
- 12 道残局谜题（1–3 步杀，6×6 / 8×8）：玩家固定先手，AI 最优防守，限步取胜
- 6 节新手教程：重力、横 / 竖 / 斜线、封堵与「先赢再挡」，逐步引导并记录进度
- 10 种界面语言：简体中文 / 繁體中文 / English / 日本語 / Español / Français / Deutsch / Русский / हिन्दी / العربية，默认跟随浏览器，可手动切换并记住选择
- 围棋式交叉点网格、星位、木框与行列坐标；棋子落在交叉点上
- 4 套可扩展**整站主题**：和纸 / 榧木 / 青瓷 / 蓝染（暗色），纸张、墨色、控件与棋盘一起切换
- 设置面板：整站主题、棋盘格线 / 底色 / 背景、1–6 号棋子自定义颜色与图片，修改即时生效并持久化
- 棋盘格线 **6 种样式**：规整 / 手绘 / 点阵 / 蓝图 / 霓虹 / 极简；全部只改变画法，不改变交叉点与落子判定
- 上传图片自动居中裁切、压缩后保存在本机（棋子 256×256，棋盘背景 1024×1024 WebP / PNG）
- **俄罗斯方块式落子**：棋子从棋盘顶部匀速砸下，落地压扁 + 轻微震屏；旋转模式的塌落同样逐列错开砸落，画面与音效都在真正落底那一刻触发
- 获胜连线高亮、悬停列提示与落点幽灵
- 悔棋、重开、提示、音效开关
- 键盘 `1`–`0` 落子，`Esc` 悔棋，`R` 重开
- 本场胜局记分；双人战绩、残局进度与教程进度持久化（localStorage）
- 同一套代码打包为 **Android APK** 与 **Windows EXE**（portable + 安装版），离线可玩

## 快速开始

需要 Node.js **22.12+**（Vite 8 / Vitest 5 的要求，推荐 24 LTS）。

```bash
npm install
npm run dev      # 开发
npm run build    # 类型检查 + 生产构建
npm run preview  # 预览构建产物
npm test         # 规则、AI、残局、教程、外观与多语言测试
```

## 一键启动

| 系统 | 文件 | 用法 |
| --- | --- | --- |
| Windows | `start-windows.bat` | 双击运行 |
| Linux / macOS | `start-linux.sh` | `chmod +x start-linux.sh && ./start-linux.sh` |

脚本会检查 Node.js 版本，首次运行时自动 `npm install`，然后启动开发服务器并打开浏览器。关闭窗口或按 `Ctrl+C` 停止。

如果脚本在 Linux 上提示权限不足：

```bash
chmod +x start-linux.sh
```

## 安装包（Android APK / Windows EXE）

v1.0 起，每次推送到 `main` 都会在 GitHub Release 里同时附上网页包和安装包：

| 平台 | 文件 | 说明 |
| --- | --- | --- |
| Android | `4Link-<版本>-android.apk` | Android 7.0（API 24）及以上，直接安装 |
| Windows | `4Link-<版本>-portable.exe` | 免安装便携版，双击即用 |
| Windows | `4Link-<版本>-setup.exe` | NSIS 安装版，可选安装目录、创建快捷方式 |
| Web | `4link-dist.zip` | 静态站点压缩包，可放到任意静态托管 |

安装包内置完整的网页资源，**断网也能玩**；人机、本地对战、残局和教程都不需要网络，联机仍使用 WebRTC / 中继。

### Android

1. 在手机上打开 Release 页面，下载 `4Link-<版本>-android.apk`。
2. 首次安装时允许浏览器或文件管理器「安装未知来源应用」。
3. 若之前装过用其它签名密钥打出的旧版本，系统会提示签名冲突；先卸载旧版再安装即可覆盖升级。

APK 以仓库 Secrets 里的固定密钥库签名，同一密钥打出的版本可以互相覆盖升级。密钥的生成、备份与轮换流程见 [`docs/SIGNING.md`](docs/SIGNING.md)。

| Secret | 内容 |
| --- | --- |
| `ANDROID_KEYSTORE_BASE64` | 签名库文件的 Base64（`base64 -w0 release.jks`） |
| `ANDROID_KEYSTORE_PASSWORD` | 签名库密码 |
| `ANDROID_KEY_ALIAS` | 密钥别名 |
| `ANDROID_KEY_PASSWORD` | 密钥密码 |

### Windows

下载 `portable.exe` 直接运行，或下载 `setup.exe` 安装后从开始菜单启动。Windows 10 / 11 即可，无需安装 Node.js。Windows 安装包使用 [SignPath Foundation](https://signpath.org/) 提供的免费开源代码签名（free code signing provided by SignPath.org）；尚未完成签名的版本会被 SmartScreen 提示「未知发布者」，选择「更多信息 → 仍要运行」即可。

### 本地打包

```bash
npm run build:app     # 生成相对路径的 dist（桌面与 Capacitor 共用）
npm run cap:sync      # 构建并同步到 android/
npm run electron:build # 构建并生成 release/ 下的 portable 与 setup
```

- APK：`npm run cap:sync` 后进入 `android/` 执行 `./gradlew assembleRelease`，需要 JDK 21 与 Android SDK 36（`ANDROID_HOME`）。
- EXE：`npm run electron:build` 需要 Electron 与 NSIS 的下载权限，产物在 `release/`。
- 图标与启动图由 `scripts/make-icons.ps1` 生成；换图后重跑脚本即可。

## GitHub Pages 部署

仓库已附带 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：推送到 `main` 后会自动安装依赖、跑测试、构建并发布到 GitHub Pages；同时并行构建 Android APK 与 Windows EXE，最后创建一个 GitHub Release，附带 `4link-dist.zip`、APK 与两个 EXE。Release 标签格式为 `v<版本号>-build.<运行序号>`（例如 `v1.0.0-build.17`），每次推送到 `main` 生成一个。

1. 打开仓库的 **Settings → Pages**。
2. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
3. 推送代码到 `main`，或在 **Actions → Deploy to GitHub Pages** 手动运行。
4. 部署完成后访问 `https://<用户名>.github.io/<仓库名>/`。

默认地址是 `https://<用户名>.github.io/<仓库名>/`。如果账号的用户站（`<用户名>.github.io`）配置了自定义域名，项目站会继承为 `https://<自定义域名>/<仓库名>/`。

构建时的资源前缀会自动从仓库名推导，因此仓库改名或 fork 后无需改代码。只有**给当前仓库单独设置自定义域名**（站点位于域名根路径 `/`）时，才需要在 **Settings → Secrets and variables → Actions → Variables** 添加 `BASE_PATH=/`；继承用户站域名时保持留空。

## 玩法

1. 棋盘是正方形。列标从左到右为 `A`–`Q`（跳过 `I`），行号从下往上为 `1`–`16`。
2. 2–6 位玩家按 `1 → 2 → … → N → 1` 轮流选一列落子，棋子落到该列最底部的空交叉点。
3. 横、竖、`↗`、`↘` 任一方向连续同色棋子达到目标数即胜：
   - 6×6、8×8：**4 连**
   - 12×12、16×16：**5 连**
4. 棋盘填满且无人达标，判和棋。
5. 人机模式固定 1v1；3 人以上只支持本地轮流，且不显示提示按钮。

### 残局谜题

- 从菜单进入「残局谜题」，选择 12 道预设残局之一；玩家固定执先手，AI 执后手。
- 每道题给出一个未完成的盘面，在限定步数内连成目标数即胜；步数只计算玩家的落子。
- AI 会用精确求解器选择最优防守；「提示」给出当前仍可强制取胜的一手。
- 解开后记录本关最佳步数；进度和最佳步数保存在本机 `localStorage`。

### 无尽模式

- 从菜单进入「无尽模式」，固定困难难度，只开放 6×6 / 8×8。
- **AI 固定先手**并持续进攻；玩家执防守方，**自己连成四子不算胜利**，只有 AI 连成四子才会结束本局。
- 棋盘填满时整体上移一行：顶行棋子被移出，其余棋子位置不变，对局继续。
- AI 只计算自己的进攻，不会为玩家的四连浪费步数。
- 按玩家自己的落子手数计分；每个尺寸的最佳成绩保存在本机 `localStorage['4link.endless.v1']`。
- 无尽模式下关闭悔棋和提示，重开与音效仍然可用。

### 旋转模式

- 从菜单进入「旋转模式」，可选人机对战（简单 / 普通 / 困难）或本地双人，只开放 6×6 / 8×8。
- 每落一子，棋盘**顺时针旋转 90°**，棋子朝新的下方逐列压实；列标保持屏幕方向，不跟着旋转。
- 旋转或塌落之后形成的四连**任何一方都算胜利**；双方同时成线时，刚落子的一方优先。
- 落子瞬间就直接成四、或棋盘正好填满时不再旋转，直接结算。
- 对局按「落子 → 棋盘旋转 90° → 棋子落到新底部」三阶段播放动画；旋转时整块棋盘稍微缩小，列标保持屏幕方向不动。
- 旋转模式保留悔棋（人机退 2 步、本地退 1 步）与提示；提示使用旋转感知的困难档 AI。
- AI 每层都完整模拟「落子 → 判胜 → 旋转 → 塌落 → 全场判胜」，不会按普通棋盘的静态直觉走。

完整规则、示例对局、盘面结构分析和 AI 设计见 **[docs/GAME_DESIGN.md](docs/GAME_DESIGN.md)**。

### 6×6 的三个实用结论

- 中心 C、D 两列各参与 **48 条**胜利线，边列只有 24 条 —— 开局先抢中间。
- 斜线是主战场：竖四基本靠对手漏防，横四常要叠在对手棋子上。
- 6×6 四子棋已被求解：**后手必胜**，完美对局会在第 36 手（满盘）结束。所以本项目的「困难」是强启发式搜索，不是完美解。8×8 以上没有做求解。

## 联机对战

1v1 联机：房主创建房间后把 5 位房间码或分享链接发给对手，两台设备直接对弈，棋步不经过应用服务器。联机面板里可以自己选连接方式：

| 方式 | 原理 | 适合 |
| --- | --- | --- |
| **直连** | WebRTC（Trystero + nostr 公共信令） | 同一 Wi-Fi、普通 NAT，延迟最低 |
| **中继** | WebSocket 转发（`server/relay/`） | 对称 NAT、CGNAT、公司网络，几乎都能连 |

- 房主执先手，棋盘尺寸由房主选择；访客加入后自动开局。
- 房主是唯一权威：访客只上报落子列，房主用同一套 `rules.ts` 校验后广播完整局面，两端不会分叉；校验失败会自动重发快照。
- 联机下禁用悔棋与提示；「再来一局」需要双方各点一次。
- 对手掉线后房间保留，用同一房间码重新加入即可续局；房间已有对手时，新连接会被拒绝。
- 连上对手但还没拿到局面时显示「正在同步棋局…」，访客会自动重发同步请求；长时间无响应可点「重新同步」。
- 直连的信令走 Trystero 的 nostr 公共中继，只交换 SDP / ICE；严格 NAT 下会连不上，换中继即可。
- 中继掉线后客户端按 0.5s→8s 退避自动重连，连回来重新同步局面，棋局不丢。
- 分享链接会带上 `?room=` 与 `?relay=`，对手打开后自动用同一种方式。

中继服务器有两种实现，客户端都只认 `wss://<host>/ws`：

- **Cloudflare Workers + Durable Objects**（推荐，免运维）：见 [`server/relay/cloudflare/`](server/relay/cloudflare/)。
- **自建 VPS**（单文件 Node、零依赖）：见 [`server/relay/node/`](server/relay/node/)。

站点可以内置一个默认中继：构建时设置 `VITE_RELAY_URL=wss://relay.example.com/ws`（GitHub Actions 里用仓库变量 `RELAY_URL`），玩家点「中继」就能直接用；也可以自己填地址，或用 `?relay=` 链接覆盖。完整部署与协议说明在 [`server/relay/README.md`](server/relay/README.md)。

本机调试（同一浏览器开两个标签页，不经过 WebRTC）：

```bash
npm run dev -- --host
# 房主：http://localhost:5173/?net=local
# 访客：http://localhost:5173/?net=local&room=<房间码>
```

`?net=local` 只在开发环境生效，用 BroadcastChannel 模拟房间，方便验证同步、重连和再来一局；正式构建始终走直连或中继。

当前限制：只支持 1v1；没有观战、计时和断线判负；联机战绩不写入本地双人战绩。

## 外观与设置

点击菜单报头或对局顶部的设置按钮打开「设置」。它控制的是**整站外观**，不只棋盘：

- **整站主题**：和纸 / 榧木 / 青瓷 / 蓝染。每套主题同时定义页面纸张、墨色、规则线、强调色、棋盘面子和 1–6 号默认棋子颜色；蓝染为暗色主题。
- **棋盘样式**：格线可选「规整 / 手绘 / 点阵 / 蓝图 / 霓虹 / 极简」六种。手绘版用固定种子为每条线单独生成粗细、倾斜、间距与弯度，外框双描边，星位画成不规则墨点；点阵只保留交叉点；蓝图加内框与十字刻度；霓虹用主题强调色发光；极简只留外框。所有样式都不改变交叉点位置与落子判定。
- **棋盘背景**：可覆盖棋盘底色，或上传 PNG / JPG / WebP（最大 12 MB）作为背景图。图片会居中裁成正方形、压缩到 1024×1024；「背景蒙版」滑杆控制主题底色覆盖强度，保证格线与棋子仍然清楚。
- **棋子颜色**：1–6 号玩家可分别覆盖主题色，未自定义的玩家继续跟随主题；可随时「跟随主题」恢复。
- **棋子图片**：为任意玩家上传 PNG / JPG / WebP（最大 8 MB）。图片会居中裁成正方形、压缩到 256×256，再以 data URL 保存在本机；棋盘、结算面板和菜单预览会同步显示。
- 设置修改立即生效。「全部恢复主题」可一次清除所有棋子自定义；「恢复默认棋盘」清除格线、底色与背景图。

主题与自定义保存在 `localStorage`：主题使用 `4link.skin.v1`，棋子使用 `4link.pieces.v1`，棋盘使用 `4link.board.v1`。存储损坏或超出配额时，外观仍会在当前页面生效。

| ID | 名称 | 气质 |
| --- | --- | --- |
| `washi` | 和纸 | 米色纸面 + 墨线 + 朱红 / 墨绿 |
| `kaya` | 榧木 | 蜂蜜色纸面与木盘 + 深褐格线 |
| `celadon` | 青瓷 | 灰绿釉面 + 青灰格线 |
| `indigo` | 蓝染 | 深蓝暗色主题 + 浅蓝格线，配高亮棋子 |

实现上，主题只是一组 CSS 变量（`src/skins.ts`），玩家覆盖再写到 `--p1`…`--p6` 与 `--p1-image`…`--p6-image`；棋盘覆盖写到 `--board-face` / `--board-bg-image` / `--board-bg-veil`，并通过 `data-board-style` 切换格线。新增主题只需在 `SKINS` 数组里追加一个对象，不需要改组件或样式表。

## 多语言

界面支持 **简体中文（zh-CN）**、**繁體中文（zh-TW）**、**English（en）**、**日本語（ja）**、**Español（es）**、**Français（fr）**、**Deutsch（de）**、**Русский（ru）**、**हिन्दी（hi）** 和 **العربية（ar）**。首次访问跟随浏览器语言：`zh-TW` / `zh-HK` / `zh-Hant` 使用繁體，其它中文使用简体，其余不支持的语言回退到英文。报头右侧的紧凑语言菜单和设置面板顶部的完整网格可以随时切换，立即生效，无需刷新。

- 手动选择保存在 `localStorage['4link.lang.v1']`；值无效时重新跟随浏览器。
- 切换语言会同步更新 `<html lang>`、页面标题和 meta description。
- 文案集中在 `src/i18n/messages.ts`：`zh-CN` 是源字典，`zh-TW` 与 `en` 内联，其余 7 种语言在 `src/i18n/locales/` 下独立成文件；全部用 `satisfies Messages` 约束，缺键或占位符不一致会直接编译失败。
- 复数形式按 `Intl.PluralRules` 选择 `zero / one / two / few / many / other`；日语、西班牙语、法语、德语使用 `one / other`，俄语提供 `few / many`，阿拉伯语提供全部六种形式。
- 残局与教程的标题、提示和步骤文案写成 `LocalizedText`，和盘面、步骤结构放在一起，避免翻译与关卡错位。
- 联机房间的状态、错误与提示存的是键（`src/net/labels.ts`），文案在 `online.*` 下，连接过程中切换语言也会立即生效。
- 语言名称始终以各语言的原生名称显示；阿拉伯语只翻译文字，界面方向仍保持 LTR，不做镜像。

## 项目结构

```
.github/
└─ workflows/deploy.yml  # GitHub Pages + Android APK + Windows EXE + Release
start-windows.bat        # Windows 一键启动
start-linux.sh           # Linux / macOS 一键启动
vite.config.ts           # Vite 配置（Pages 子路径 / 安装包相对路径）
capacitor.config.json    # Capacitor（Android）配置
electron/main.cjs        # Electron 主进程
build/icon.png           # 桌面应用与安装包图标
scripts/make-icons.ps1   # 生成桌面 / Android 图标与启动图
android/                 # Capacitor 生成的 Android Studio 工程
src/
├─ game/
│  ├─ rules.ts          # 纯函数规则：尺寸/人数配置、落子、判胜、和棋、悔棋 reducer
│  ├─ rules.test.ts     # perft + 四方向判胜 + 多人轮转 + 载入残局
│  ├─ puzzle.ts         # 预设盘面校验、精确求解器、12 道残局
│  ├─ puzzle.test.ts    # 残局合法性、限步强制胜、首着唯一性
│  ├─ tutorial.ts       # 6 节新手教程的盘面、步骤与完成判定
│  ├─ tutorial.test.ts  # 教程步骤可走通、重力与胜负结果
│  ├─ endless.ts        # 无尽模式：忽略防守方成四、满盘上移一行
│  ├─ endless.test.ts   # 玩家成四被忽略、AI 胜利优先、上移与重力
│  ├─ rotation.ts       # 旋转模式：顺时针 90°、重新塌落、双方判胜
│  └─ rotation.test.ts  # 旋转 / 塌落、同时成线优先级、终局不旋转
├─ ai/
│  ├─ engine.ts         # 按尺寸参数化的 negamax + α-β + Zobrist + 迭代加深
│  ├─ engine.test.ts    # 赢棋 / 挡棋 / 合法性 / 大棋盘 / 无尽忽略成四
│  ├─ rotation.ts       # 旋转感知 AI：每层完整模拟旋转与塌落
│  ├─ rotation.test.ts  # 旋转 AI 的胜着、挡着与合法性
│  └─ worker.ts         # Web Worker 入口
├─ hooks/
│  ├─ useAiEngine.ts    # Worker 请求封装
│  ├─ useAppearance.ts  # 整站主题、棋子与棋盘覆盖注入、持久化
│  ├─ useOnlineGame.ts  # 联机房间状态机：房主权威、同步、重连、再来一局
│  ├─ useEndlessBest.ts # 无尽模式 6×6 / 8×8 最佳防守手数持久化
│  ├─ usePuzzleProgress.ts # 残局进度与最佳步数持久化
│  ├─ useTutorialProgress.ts # 教程完成进度持久化
│  └─ useStats.ts       # 双人战绩持久化
├─ components/
│  ├─ Board.tsx         # 围棋式网格棋盘、交叉点棋子、落子动画
│  ├─ Menu.tsx          # 模式 / 人数 / 尺寸 / 难度 / 先手 / 外观入口 / 残局 / 教程 / 无尽 / 旋转
│  ├─ OnlinePanel.tsx   # 联机建房、房间码、分享链接与连接状态
│  ├─ Settings.tsx      # 整站主题、棋盘样式 / 背景、棋子颜色与图片设置面板
│  ├─ Controls.tsx      # 悔棋 / 重开 / 提示 / 音效
│  ├─ TutorialCoach.tsx # 教程步骤、提示与点错反馈
│  ├─ TutorialPanel.tsx # 教程完成 / 下一课结算
│  ├─ PuzzlePanel.tsx   # 残局成功 / 失败 / 下一题结算
│  ├─ EndlessPanel.tsx  # 无尽模式防守结束与最佳成绩
│  ├─ ResultPanel.tsx   # N 人结算面板
│  └─ LanguageSwitch.tsx # 报头 / 设置里的语言切换
├─ i18n/
│  ├─ types.ts          # Locale、LocalizedText、lt() 十语言参数与取值
│  ├─ messages.ts       # zh-CN / zh-TW / en 字典与全部语言的键约束
│  ├─ languages.ts      # 语言顺序、原生名称与报头短标签
│  ├─ locales/          # ja / es / fr / de / ru / hi / ar 独立字典
│  ├─ core.ts           # 插值、复数、浏览器语言检测
│  ├─ I18nProvider.tsx  # Provider、useI18n、document.title / lang 同步
│  └─ i18n.test.ts      # 键对齐、占位符、复数与语言选择
├─ skins.ts             # 整站主题注册表
├─ pieces.ts            # 棋子自定义校验、清洗与颜色 / 图片解析
├─ pieces.test.ts       # 自定义校验与主题变量完整性
├─ board.ts             # 棋盘样式 / 底色 / 背景图 / 蒙版的校验与清洗
├─ board.test.ts        # 棋盘自定义校验、范围夹紧与损坏数据回退
├─ lib/
│  ├─ pieceImage.ts     # 图片校验、居中裁切与压缩（棋子 / 棋盘）
│  └─ sound.ts          # WebAudio 音效
├─ net/
│  ├─ protocol.ts       # 联机消息、房间码、局面校验与摘要
│  ├─ protocol.test.ts  # 房间码、恶意局面、消息解码
│  ├─ transport.ts      # 传输层接口（直连 / 中继 / 本机调试）
│  ├─ labels.ts         # 联机提示 / 错误码到 i18n 键的映射
│  ├─ trystero.ts       # WebRTC（nostr 公共信令）实现
│  ├─ relay.ts          # WebSocket 中继实现（退避重连、消息缓存）
│  ├─ relay.test.ts     # 中继地址、线上信封与分享链接
│  └─ local.ts          # 开发环境 BroadcastChannel 调试实现
├─ App.tsx
├─ main.tsx
└─ styles.css
server/
└─ relay/
   ├─ README.md         # 协议、部署与验证说明
   ├─ cloudflare/       # Workers + Durable Objects 实现（wrangler.toml）
   └─ node/             # 单文件 Node 实现，零依赖
```

## 设计取舍

- **规则层不可变**：`drop()` 返回新状态，UI 与测试都好推理；配置随状态保存，悔棋不会丢棋盘规格。
- **AI 层可变**：`Uint8Array` 棋盘 + 模块级缓存，避免深搜时产生大量对象；换尺寸时重建缓存。
- **AI 按尺寸限深**：6×6 深 14、8×8 深 9、12×12 深 6、16×16 深 5，时间预算同步收紧。
- **多人不接 AI**：现有 negamax 是两人博弈模型；3 人以上只做本地轮流。
- **残局单独求解**：常规 AI 是带时间预算的启发式搜索；谜题提示与防守改用短深度精确求解器，保证限步内的强制胜和最优拖延。
- **教程不靠求解器**：教程盘面与步骤全部人工编排，玩家点错列不会落子，只给纠正提示；完成判定与残局共用同一套 `createPositionState()` 校验。
- **不用外部状态库**：一局棋用 `useReducer` 足够。
- **AI 放 Worker**：困难档最长约 1.4s，避免阻塞主线程；残局求解深度浅，直接在主线程计算。
- **自研轻量 i18n**：不引入运行时依赖；字典用 TypeScript 约束键与占位符，游戏内容用 `LocalizedText` 跟随关卡定义，语言切换即时生效。
- **连接分级兜底**：直连最快、中继最稳；两种方式共用同一套房间状态机与协议，只替换 `Transport` 实现，分享链接里的 `?relay=` 保证双方走同一条路。

## 已知限制

- 困难档不是完美解；真正的完美解需要预计算查表（6×6 约 690 亿局面）。
- 3–6 人模式没有 AI，也没有联机（联机只做 1v1）。
- 中继需要自备服务器：Cloudflare Workers 免费额度或一台 VPS；没有配置中继时只能直连。
- 16×16 的 AI 会主动限深，强度低于小盘。
- 残局目前是 12 道固定关卡，没有关卡编辑器；新增关卡需在 `src/game/puzzle.ts` 写盘面并跑测试验证。
- 教程目前是 6 节固定课程，步骤与对手应手都写死在 `src/game/tutorial.ts`；暂不支持自定义课程或自由练习模式，教程中也不能悔棋。
- 棋盘背景一次只支持一张图片；棋子与棋盘图片都存放在 `localStorage`，浏览器配额不足时可能无法持久化。
- APK 使用仓库 Secrets 中的固定密钥库签名，可跨版本覆盖升级；密钥管理与轮换流程见 [`docs/SIGNING.md`](docs/SIGNING.md)。
- Windows 安装包通过 SignPath 开源计划做云端签名；未配置对应凭证时发布会退回未签名包，SmartScreen 会提示未知发布者。
- 暂无棋谱复盘（见路线图）。

## Roadmap

- [x] v0.1 经典 6×6、双人 + AI 三档
- [x] v0.2 方形围棋盘、4 套皮肤、2–6 人本地对战、8/12/16 大棋盘
- [x] v0.3 残局谜题模式：7 道限步杀、AI 最优防守、提示与进度
- [x] v0.4 整站主题、设置面板、棋子自定义颜色与图片
- [x] v0.5 新手教程：6 节逐步引导、点错纠正、完成进度
- [x] v0.6 残局扩充：12 道关卡，新增双线听牌、先封后杀与 8×8 三手杀
- [x] v0.7 棋盘自定义：手绘格线、棋盘底色与背景图、背景蒙版
- [x] v0.7.1 手绘格线加强：不等宽、微倾斜、格距抖动与双描边外框
- [x] v0.8 多语言：简体中文 / 繁體中文 / English，跟随浏览器并记住手动选择
- [x] v0.9 联机对战：1v1 房间码 / 分享链接、WebRTC P2P、房主权威同步与掉线续局
- [x] v0.10 连接方式可选：WebSocket 中继（Cloudflare / 自建 VPS）、自动重连与三语文案
- [x] v0.11 无尽模式：玩家只防守、AI 持续进攻，满盘上移一行继续，按防守手数计分
- [x] v0.12 旋转模式：每下一子顺时针 90° 并重新塌落，新增法 / 德 / 印 / 俄 / 日 / 西 / 阿七种语言
- [x] v1.0 正式版：棋盘格线扩到 6 种样式，Android APK 与 Windows EXE 打包，CI 同时发布网页、APK、EXE
- [ ] 棋谱复盘

## 更多文档

- **[docs/GAME_DESIGN.md](docs/GAME_DESIGN.md)** —— 完整规则、示例对局、盘面结构分析与 AI 设计
- **[docs/CODE_STYLE.md](docs/CODE_STYLE.md)** —— 格式化与静态检查（Prettier + oxlint）、规则豁免与提交前检查
- **[docs/SIGNING.md](docs/SIGNING.md)** —— Android 密钥库与 Windows SignPath 签名流程
- **[docs/PROMOTION.md](docs/PROMOTION.md)** —— 推广文案、截图素材与发布计划
- **[docs/PRIVACY.md](docs/PRIVACY.md)** —— 隐私政策（中英对照）
- **[server/relay/README.md](server/relay/README.md)** —— 中继服务器的协议、部署与验证

## 参考

- [Christophe Steininger · c4 solver](https://github.com/ChristopheSteininger/c4)
- [John Tromp · Connect Four Playground](https://tromp.github.io/c4/c4.html)
- [Wikipedia · Connect Four](https://en.wikipedia.org/wiki/Connect_Four)

## License

MIT
