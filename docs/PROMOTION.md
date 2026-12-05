# 4Link 推广文案与发布计划

> 目标：在 SignPath Foundation 复审前拿到 **50+ stars、300+ 下载**，同时为项目积累第一批真实玩家。
> 所有文案可直接复制，替换括号内的占位内容即可。

## 一、事实卡（写任何文案都用这一版）

| 项 | 内容 |
| --- | --- |
| 名称 | 4Link · 四连引力 |
| 一句话（中文） | 像俄罗斯方块一样砸落的四子棋：选一列，棋子从顶上匀速落下，砸到底再连线 |
| 一句话（英文） | Four-in-a-row with Tetris-style drops — and a mode where the whole board rotates 90° after every move |
| 网址 | <https://adlambxd.github.io/4link/> |
| 仓库 | <https://github.com/AdLambXD/4link> |
| 下载 | <https://github.com/AdLambXD/4link/releases/latest> |
| 体积 | APK 3.4 MB · portable EXE 106 MB · setup EXE 117 MB |
| 许可 | MIT |
| 主视觉 | 棋子从棋盘顶部之外匀速砸下、落地压扁 + 棋盘轻震；旋转模式塌落时逐列错开，像方块一排排砸下来 |
| 亮点 | 俄罗斯方块式落子动画、6×6→16×16 四种盘、2–6 人同屏、三档 AI、12 道残局、6 节教程、无尽模式、**每步旋转 90° 的旋转模式**、联机 1v1、10 种语言、6 种格线、4 套主题 |

> 唯一的开场钩子：**"这不是四子棋，是会用俄罗斯方块方式砸落的四子棋。"**
> 所有平台的第一句、封面和视频前 3 秒都围绕「下落」+「旋转」这两件事，其余功能只做补充。

## 二、素材

| 文件 | 用途 |
| --- | --- |
| `docs/screenshots/menu.png` | 封面 / 首图 |
| `docs/screenshots/board-washi.png` | 对局展示（浅色） |
| `docs/screenshots/board-neon.png` | 对局展示（暗色，视觉冲击强，优先用作封面） |
| `docs/screenshots/settings-board-styles.png` | 6 种格线，功能展示 |
| `docs/screenshots/settings-themes.png` | 4 套主题 + 10 种语言 |
| `docs/screenshots/drop.gif`（待补） | 落子 + 旋转塌落的循环动图，所有平台首图 |

> 建议：手机端截图另拍一张竖图（浏览器开发者工具切 390×844 再截），小红书 / B 站封面用竖图效果更好。
>
> **必须补一条动态素材**：截屏或录屏一段 3–5 秒的落子 + 旋转塌落，做成 GIF / MP4。
> 静态图说明不了「俄罗斯方块式下落」，这条素材是本次推广的核心，优先于任何文案。
> 最低要求：一子从顶部落到底（约 0.4s）+ 一次旋转后的逐列塌落（约 1s），循环播放。

---

## 三、各平台文案

### 1. Hacker News（Show HN）

标题（不超过 80 字符，不要带感叹号）：

```
Show HN: 4Link – four-in-a-row with Tetris-style drops and a rotating board
```

正文：

```
Hi HN,

4Link is four-in-a-row played on square Go-style boards, but the stones don't fade in:
you pick a column and the stone drops in from above the board at constant speed,
squashes on impact and shakes the board a little — a deliberate nod to Tetris.

That falling feel is the whole game. There is also a rotation mode: after every move the
board turns 90° and the stones re-settle, column by column, so a line you were building can
become your opponent's winning line. Lines formed during the rotation count too.

Things that might be interesting to this crowd:

- The drop is one CSS keyframe driven by a shared timing module: `90ms + 52ms per cell`,
  capped at 640ms. The UI schedules the rotate and settle phases from the same numbers, so
  the board never starts rotating before the stone has actually landed.
- The rules engine is framework-free TypeScript and shared by the UI, the AI worker and the
  online host, so all three agree on legality.
- The AI runs in a Web Worker with a depth limit scaled to board size. 6x6 is a solved game
  (second player wins), so "hard" is a strong heuristic, not a solver.
- Rotation mode breaks static evaluation, so the AI simulates rotate-and-fall at every ply.
- Endless mode is a defence-only variant: the AI always moves first and you score by
  surviving.
- One codebase ships as a static site, an Android APK (Capacitor) and a Windows app
  (Electron). Everything works offline; online play is WebRTC with an optional WebSocket
  relay.

Play in the browser: https://adlambxd.github.io/4link/
Source (MIT): https://github.com/AdLambXD/4link

Feedback on the rules balance, the drop feel and the AI would be very welcome.
```

> 发布时间：美东时间 **周二至周四 08:00–10:00**（北京时间 20:00–22:00）。
> 当天留出 3 小时回复评论，HN 的排名很大程度看前两小时的互动。

---

### 2. Reddit

**r/WebGames**

```
[Game] 4Link – four-in-a-row where the stones drop like Tetris pieces, plus a mode that rotates the board 90° every move

I made a browser game where you drop stones into columns on a square Go-style board.
Each stone falls in from above the board at constant speed and squashes on impact —
I spent way too long making the drop feel like a Tetris piece rather than a fading-in disc.

4 in a row on 6x6/8x8, 5 in a row on 12x12/16x16.

The mode I ended up playing most is Rotation: after every move the whole board turns
90° clockwise, the stones re-settle column by column, so a line you were building can
become a line for your opponent. It makes the game feel completely different.

Also has: three AI levels, 12 limited-move puzzles, an interactive tutorial, endless
defence mode, local 2–6 player hot-seat, and online 1v1 via room codes.

No install, no account: https://adlambxd.github.io/4link/
```

**r/AndroidGaming**

```
[Dev] 4Link – offline four-in-a-row on a Go board, 3.4 MB APK, no ads, no IAP

Released v1.0 of my open-source puzzle/strategy game. It is a Connect Four variant
played on square Go-style boards (6x6 up to 16x16).

- 3.4 MB APK, works fully offline
- No ads, no in-app purchases, no accounts, no analytics
- Stones fall in Tetris-style — constant-speed drop, squash on landing, slight board shake
- 3 AI levels, 12 puzzles, tutorial, endless mode, rotation mode
- Local hot-seat for 2–6 players, online 1v1 with a room code
- 10 languages, 6 board grid styles, 4 themes

APK: https://github.com/AdLambXD/4link/releases/latest
Source (MIT): https://github.com/AdLambXD/4link
```

**r/coolgithubprojects**

```
4Link – four-in-a-row with Tetris-style stone drops, shipped to web, Android and Windows from one codebase

MIT-licensed React + TypeScript game. The drop animation is a single CSS keyframe driven by
a shared timing module (`90ms + 52ms per cell`, capped at 640ms) so the rotate and settle
phases never start before the stone has landed. Rules engine is framework-free and shared by
the UI, the AI Web Worker and the online host. CI builds the Pages site, the Capacitor APK
and the Electron installers in one workflow and attaches all three to a GitHub Release.

Repo: https://github.com/AdLambXD/4link
Play: https://adlambxd.github.io/4link/
```

**r/opensource**（强调工程结构，不谈游戏手感）

```
4Link: a small MIT game project where the same rules engine drives the UI, the AI worker and the online host

Posting because the structure may be useful to others: a framework-free rules module,
a worker-based search, a host-authoritative network layer on top of the same rules, and
a CI workflow that produces a static site, an Android APK and Windows installers from one
tag. No backend, no accounts.

https://github.com/AdLambXD/4link
```

> Reddit 注意事项：每个账号同一游戏**最多发 2–3 个版块，间隔 24 小时以上**；
> 先在自己有历史的版块发（比如 r/WebGames），再考虑其它。发帖后 1 小时内回复所有评论。

---

### 3. V2EX（分享创造节点）

标题：

```
[分享创造] 4Link 四连引力：像俄罗斯方块一样砸落的四子棋，还有每步旋转 90° 的模式
```

正文：

```
最近把一个小项目做到了 1.0，纯前端，MIT 开源。

玩法：方形围棋盘，轮流选列落子，棋子从棋盘顶部之外匀速砸下来，落地会压扁一下、
棋盘轻微震一下，然后落到该列最底部交叉点，横竖斜连成 4 子（6×6 / 8×8）
或 5 子（12×12 / 16×16）获胜。

落子动画是特意照着俄罗斯方块做的：匀速、不减速、硬着陆，音效卡在真正落底那一帧，
而不是点下去就响。

自己最常玩的是「旋转模式」：每落一子整块棋盘顺时针转 90°，棋子逐列重新塌落
（从左到右每列错开 28ms，像方块一排排砸下来），旋转过程中形成的四连也算赢。
本来在给自己搭的线，可能一转就成对手的线了，策略和普通四子棋完全是两套。

其它：三档 AI、12 道限步残局、6 节新手教程、无尽防守模式、2–6 人同屏、
房间码联机（WebRTC 直连或自建中继）、10 种语言、4 套主题、6 种格线样式。

网页直接玩：https://adlambxd.github.io/4link/
源码：https://github.com/AdLambXD/4link
APK / EXE：https://github.com/AdLambXD/4link/releases/latest

技术上比较想聊的两点：
1. 规则引擎是纯 TS，UI、AI Worker、联机房主三方共用同一份，联机时房主用同一套校验后再广播。
2. 旋转模式里 AI 每层都要完整模拟「落子 → 判胜 → 旋转 → 塌落 → 全场判胜」，
   静态评估完全失效，搜索成本比普通模式高不少。
   下落和旋转的排期也共用一份时间函数（src/lib/motion.ts），否则棋子还没落到底棋盘就开始转。
```

---

### 4. 知乎

问题选择：「有哪些好玩的免费开源小游戏？」「如何评价自己独立开发的游戏？」

回答开头：

```
分享一个自己写的开源小游戏：4Link 四连引力。

它是四子棋的变体，但棋盘用的是围棋盘——19 路那种交叉点网格。
所以你落子的不是格子，是交叉点；连线的方向也不只是横竖，两条斜线同样算。

棋子不是「出现」的，而是从棋盘上方匀速砸下来，落地压扁、棋盘轻震一下。
下落手感专门照着俄罗斯方块调过：不减速、不弹跳、音效卡在真正落底那一帧。

（中间插 board-neon.png，最好配一段落子 + 旋转的 GIF）

做出 1.0 之后我自己最常开的是旋转模式：每落一子，整块棋盘顺时针转 90°，
棋子按新的重力方向逐列重新塌落。这一步会把双方原本的布局全部打乱，
有时候你搭的三连转完就变成对手的四连。

其它功能：三档 AI、12 道残局、教程、无尽模式、2–6 人同屏、联机、10 种语言。

网页版免安装：https://adlambxd.github.io/4link/
代码（MIT）：https://github.com/AdLambXD/4link
```

---

### 5. 小红书

标题（选一个）：

```
像俄罗斯方块一样砸下来的四子棋，还有「每步转 90°」的模式
棋子是真的掉下来：匀速、压扁、震屏，手感魔性
不用下载的免费小游戏，摸鱼刚好
安卓 3.4MB 的离线棋类小游戏，无广告无内购
```

正文：

```
最近在玩自己写的一个小游戏，4Link 四连引力 🔴🔵

规则很好懂：选一列落子，棋子掉到最下面，连成 4 个就赢。
但它不是「叮」一下出现——棋子从棋盘顶上匀速砸下来，落地压扁一下、棋盘震一下，
手感是照着俄罗斯方块调的，越点越上瘾。

最上头的是旋转模式——
每走一步，整个棋盘顺时针转 90°，棋子从左边一列列重新砸下去。
你搭好的三连，转完可能是对手的四连😵

📱 网页打开就能玩，不用下载
🤖 安卓 3.4MB，完全离线，无广告无内购
💻 Windows 也有免安装版
🌍 支持 10 种语言，6 种棋盘格线，4 套主题

搜索「4Link 四连引力」，或者评论区找我拿链接～

#独立游戏 #小游戏推荐 #摸鱼神器 #开源 #棋类游戏 #四子棋 #俄罗斯方块
```

> 小红书不能直接放外链，用「主页链接」或在评论区回复；封面用 `board-neon.png` 竖版裁切。
> **首图必须是动态**：发 GIF 或用「动图封面」，前 3 秒就放落子 + 旋转塌落。静态首图在这个平台几乎没有完播率。

---

### 6. B 站 / 视频脚本（60 秒）

| 时间 | 画面 | 旁白 |
| --- | --- | --- |
| 0–3s | 一子从棋盘顶部匀速砸到底，落地压扁 + 震屏（慢放到 0.5×） | 「四子棋你肯定玩过——但棋子是这样砸下来的。」 |
| 3–8s | 正常速度连下三子，落一个响一个 | 「匀速下落，硬着陆，音效卡在真正落底那一帧。」 |
| 8–16s | 旋转模式连下两手的录屏 | 「还有个模式：每走一步，整块棋盘转 90°。」 |
| 16–24s | 慢放一次旋转 + 逐列塌落 | 「棋子按新的重力方向，一列一列重新砸下来。」 |
| 24–32s | 展示一次「转出来的四连」 | 「最坑的是——旋转过程中连成的四连，也算赢。你搭的线，转完可能是对手的。」 |
| 32–42s | 快速切：残局、无尽、教程、2–6 人同屏 | 「三档 AI、12 道残局、无尽防守、6 人同屏，全都有。」 |
| 42–50s | 设置面板：6 种格线 + 4 套主题 + 10 语言 | 「6 种棋盘格线，4 套主题，10 种语言。」 |
| 50–60s | 手机 + 电脑 + 网页三画面 | 「网页、安卓、Windows 都能玩，完全离线。链接在简介。」 |

标题建议（选一个）：

```
棋子像俄罗斯方块一样砸下来的四子棋
把四子棋的棋盘每步转 90°，会发生什么？
```

---

### 7. X / Twitter

```
Made a four-in-a-row game where the stones drop like Tetris pieces.

Constant-speed fall from above the board, squash on impact, tiny board shake, sound timed
to the actual landing. Then a rotation mode: after every move the board turns 90° and the
stones re-settle column by column — so the line you were building can become your
opponent's winning line.

Free, open source, works offline on web, Android and Windows.
https://adlambxd.github.io/4link/
```

---

### 8. itch.io 页面文案

| 字段 | 内容 |
| --- | --- |
| Title | 4Link |
| Short description | Four-in-a-row with Tetris-style stone drops, plus a mode that rotates the board 90° after every move. |
| Classification | Game |
| Kind of project | HTML5 (also downloadable for Android / Windows) |
| Genre | Puzzle / Strategy |
| Tags | `connect-four`, `board-game`, `strategy`, `puzzle`, `2-player`, `local-multiplayer`, `singleplayer`, `html5` |
| Pricing | No payments |

长描述用 README.en.md 的 Features + Customisation 两段即可。

---

## 四、发布节奏

| 天 | 动作 |
| --- | --- |
| D0 | 确认 GitHub 仓库描述与 Topics 已设置；README 截图正常显示 |
| D1（周二） | V2EX 分享创造 + 小红书首帖 |
| D2（周三） | Reddit r/WebGames |
| D3（周四 北京时间 20:00） | Hacker News Show HN |
| D4 | 知乎回答 + itch.io 上架 |
| D5 | Reddit r/AndroidGaming（隔 24h） |
| D6 | B 站短视频 + X |
| D7 | 统计 stars / 下载量，决定是否补充 SignPath 复审 |

**不要同一天全平台铺开**：一是容易被判定为刷量，二是你没法同时回复评论，而互动量直接决定推荐量。

## 五、追踪指标

| 指标 | 现在 | 目标 |
| --- | --- | --- |
| GitHub stars | 2 | ≥ 50 |
| Release 资产下载 | 34 | ≥ 300 |
| Pages 独立访客 / 14 天 | 3 | ≥ 200 |

查看命令：

```bash
gh api repos/AdLambXD/4link --jq '.stargazers_count'
gh api "repos/AdLambXD/4link/releases?per_page=100" --paginate --jq '[.[].assets[].download_count] | add'
```

## 六、SignPath 复审时机

拿到 50+ stars 和 300+ 下载后，把 Reputation 一栏改成：

```
Since the initial release, 4Link has been covered on [平台名] and has been downloaded
[N] times across [M] releases, with [S] stars on GitHub. Live web version:
https://adlambxd.github.io/4link/
```
