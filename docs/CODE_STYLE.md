# 代码风格与静态检查

本仓库的格式与静态检查由两件工具负责，配置都在根目录：

| 工具 | 版本 | 作用 | 配置 |
| --- | --- | --- | --- |
| Prettier | 3.10.2 | 格式化 | `.prettierrc.json`、`.prettierignore` |
| oxlint | 1.96.0 | 静态检查 | `.oxlintrc.json` |

编辑器缩进由 `.editorconfig` 统一：2 空格、LF、文件末尾留空行；`*.bat` / `*.cmd` 用 CRLF。

## 为什么不用 ESLint

本项目用 `typescript@7.0.2`，而 `typescript-eslint` 的解析器只支持 `>=4.8.4 <6.1.0`，加载时会直接报不支持 TS 7。oxlint 不依赖 TypeScript 编译器，原生支持 TS 7，因此选它。

## 命令

```bash
npm run format        # prettier --write .（只写 src 与根配置，见 .prettierignore）
npm run format:check  # 只检查，不改文件
npm run lint          # oxlint
npm run check         # format:check + lint + tsc --noEmit + vitest run
```

提交前跑 `npm run check`。CI 目前只跑 `npm test` 与 `npm run build`，没有 lint 步骤。

## 格式约定

Prettier 只覆盖 `src/**`、`index.html`、`vite.config.ts`、`tsconfig.json`、`capacitor.config.json`、`package.json`；其余目录（`android/`、`electron/`、`server/`、`scripts/`、`docs/`、`release/` 等）在 `.prettierignore` 里忽略。

- `printWidth: 90`：在 80 / 90 / 100 三个候选里换行量最小。
- 单引号字符串、JSX 属性双引号、语句末尾分号、多行结构带尾逗号。
- `endOfLine: "lf"`：索引里本来存的就是 LF，统一后不再有 CRLF 噪声。

Prettier 不会拆字符串字面量，所以 i18n 里的长文案和 CSS 里的 `url("data:...")` 会保持原样。

## oxlint 规则

只启用 `correctness` 类别（全部按 `error`），另外显式启用 `eslint/no-shadow`。`suspicious` 类别**不启用**：其中都是写法偏好（例如把 `onmessage` 改成 `addEventListener`），不是缺陷。

以下四条规则按文件类型豁免，理由写在 `.oxlintrc.json` 旁边：

| 规则 | 范围 | 理由 |
| --- | --- | --- |
| `react/react-in-jsx-scope` | `src/**/*.tsx` | React 19 + `jsx: "react-jsx"`，规则已过时 |
| `react/refs` | `src/**/*.{ts,tsx}` | React Compiler 专用规则，本项目未启用编译器 |
| `react/set-state-in-effect` | `src/**/*.{ts,tsx}` | 同上 |
| `unicorn/no-new-array` | `src/**/*.{ts,tsx}` | `new Array<number>(n).fill(0)` 是刻意写法 |

其余 `correctness` 规则一律改代码修掉，不用 `eslint-disable` / `oxlint-disable` 注释。

`react-hooks/exhaustive-deps` 按 `error` 处理：依赖数组必须写全。确实需要稳定回调身份时，用 `useRef` 保存最新值并在回调里读取，而不是把易变的值放进依赖数组。

## 约定

- 注释用中文；格式化不会改动注释内容。
- 规则层（`src/game/`）保持纯函数与不可变数据，UI 与 AI 共用。
- 新增界面文案要同时补齐 10 种语言，否则 `tsc` 会失败。
