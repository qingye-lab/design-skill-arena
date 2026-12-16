# Provenance · Gemini 4 Neon (Muse · AI Campaign Studio)

## Run Metadata

- **Generation Date**: `2026-12-15` (`2026-12-15 19:34 CST`)
- **Model Display Name**: `Gemini 4 Neon`
- **Model Slug**: `gemini-4-neon`
- **Runtime Model Identifier**: `gemini-4-neon` (`provider: antigravity`, `thought_level: xhigh`)
- **Base Commit**: `babf93aeb1f7cdc8c99af071cd1ee2f9387f92a0`
- **Write Scope**:
  - `src/components/model-showcases/gemini-4-neon/`
  - `src/app/model-showcase/gemini-4-neon/[showcaseId]/page.tsx`

## Context Isolation & Execution Order

1. `core.ts` (headless campaign state, deterministic mock generator, isolated `localStorage` external store, real file download exporter) and `01. raw-baseline` (`raw-baseline.tsx`) were designed and implemented **before reading any design skill file**.
2. Subsequent skills were loaded strictly sequentially by group (`frontend-design` → `design-craft` → `impeccable` → `ui-ux-pro-max` → `frontend-app-builder` → `shadcn-best-practices` + `web-interface-guidelines`), ensuring earlier paradigms were not contaminated by later skills.
3. The dynamic App Router entry `src/app/model-showcase/gemini-4-neon/[showcaseId]/page.tsx` was created only after all 10 page components and `index.ts` were finalized.

## Skill Sources, SHA-256 Checksums & Degradation Notes

| Skill | Actual Source Read | SHA-256 | Execution / Degradation Notes |
| --- | --- | --- | --- |
| `none` | N/A | N/A | Completed first before loading any skill file. |
| `frontend-design` | `https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md` | `d91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3` | Full two-pass anti-cliché planning applied directly. |
| `design-craft` | `/Volumes/SUNSANG 1/Codex/design-craft/SKILL.md` | `98593a5447de355788189d456114f293125fc246bf625d85327c04c0db6b69a5` | Full skill + 5 references read directly. Live browser visual verification deferred to coordinator's unified Playwright pass. |
| `design-craft` (`art-direction.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/art-direction.md` | `337c7aec88db7e2115d3430fddfef4a25c78d5e266e2685e26ff57fb7cbb0e23` | Read and applied. |
| `design-craft` (`craft-and-cjk.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/craft-and-cjk.md` | `b7af328e27f61e81f4f8bd08fdb3812da9adc84cf5b439f590f68c4985fd005e` | Read and applied (30–40 full-width char measure, 1.75–1.8 line-height, no Han letter-spacing). |
| `design-craft` (`states-and-flows.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/states-and-flows.md` | `d6441cac6c76b05f1b06fad88670fc83685c86433c59c6cc4e42958fc8522f8b` | Read and applied (unsynced draft cue, retain prior proof during refresh, preserve input + restore previous Brief on failure). |
| `design-craft` (`motion-and-feel.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/motion-and-feel.md` | `2a9490021c3725b65d3804dfa870c9854b86a49d9058647d055649ea4a59c12a` | Read and applied (140–150ms tonal response, no skeleton flash on refresh, reduced-motion safe). |
| `design-craft` (`platform-web.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/platform-web.md` | `5ac26996285ab92ea867e4e589b8de10390fe552fd10271cb5afb36f3d0f3701` | Read and applied (arrow-key tab navigation, IME `isComposing` guard, `min-w-0` / `minmax(0,1fr)` reflow). |
| `impeccable` (`SKILL.md`) | `https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/SKILL.md` | `13a9adb502237d409e1341df034d020df6206bd44f6879d80b4ded48d751d20b` | **Degradation**: Local `.agents/skills/impeccable/scripts/impeccable` CLI (`context` / `shot` / `measure align` / `font-fetch`) is not installed in the workspace and concurrent builds/browser runs are delegated to the coordinator. Followed the skill's "Launcher unavailable" fallback path and applied Operate + Craft Floor + Polish rules directly. |
| `impeccable` (`reference/operate.md`) | `https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/reference/operate.md` | `66db3c97508195074f8dbaee1bf964dc69424c99d3d0ac2b65bc8ceac966e37f` | Read and applied. |
| `impeccable` (`reference/craft-floor.md`) | `https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/reference/craft-floor.md` | `af89bf8e7209a4b35dec426ccab416cab543bd84740b729c42c10e309a6999bc` | Read and applied (strict bans on eyebrows/kickers, nested cards, one-sided box accent stripes, decorative motion). |
| `impeccable` (`reference/polish.md`) | `https://raw.githubusercontent.com/pbakaus/impeccable/main/.agents/skills/impeccable/reference/polish.md` | `e5f14064b59379f7c1fe1939485806342108b055f79c1fd1eda49516f8f4389c` | Read and applied. |
| `ui-ux-pro-max` | `/Users/tangyuan/.codex/skills/ui-ux-pro-max/SKILL.md` | `ea087c341bfb5b23195c7302027268ede86da802554c18a5c4896a6017b439f9` | Ran `scripts/search.py` read-only (no `--persist` writes) across `--design-system`, `--domain ux`, `--domain chart`, and `--domain style` (`bento-box-grid`, Teal + Burnt Orange CTA palette, grouped bar comparison + accessible table fallback, inline `aria-describedby` error placement). |
| `frontend-app-builder` | `https://raw.githubusercontent.com/openai/plugins/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md` | `9273de02827b29534be28fb2b37154c1571ac38b4e20d3ef5482b7e22af67394` | **Degradation**: Under single-agent greenfield & concurrent-repo rules, Image Gen (`@imagegen` / `image-generator` subagent) concept generation and live browser `view_image` side-by-side fidelity inspection were not run. Applied its full code-level design spec directly: pure white `#FFFFFF` color lock, airy open horizontal bands without card/bento clutter, zero hero eyebrows/pills, minimal header chrome, and modular sub-component decomposition. |
| `shadcn-best-practices` | `https://raw.githubusercontent.com/openai/plugins/main/plugins/build-web-apps/skills/shadcn-best-practices/SKILL.md` | `7678f5168d4ee6f3ae3ce4d3d41c654f0aebc7b88cbc392a9504822dec0dff28` | Composed strictly from existing repo primitives in `src/components/ui/*` (`Button`, `Card*`, `Tabs*`, `Badge`, `Select*` with `SelectGroup`, `Textarea`, `Separator`, `Skeleton`, `Progress*`, `Table*`) without modifying shared UI files or `globals.css`. Enforced `flex gap-*` (zero `space-y-*`), `size-*`, `data-icon`, semantic tokens, and `cn()`. |
| `web-interface-guidelines` | `https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md` | `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` | Applied post-implementation audit and fixes on `09` and `10`: skip links, hierarchical `<h1>`→`<h2>`→`<h3>` headings, `scroll-mt-20`, focus-first-error on validation failure, `beforeunload` guard on unsynced edits, `Undo` recovery window for destructive record deletion (and fixed stale closure by adding `restoreRecord` in `core.ts`), URL `?dir=` reflection on tab change, `Intl.NumberFormat("zh-CN")`, `translate="no"`, `touch-manipulation`, `…` ellipsis & curly quotes, zero `transition-all`. |

## Showcase Pages & Core Design Trade-offs (10 Routes)

| # | Showcase ID & Route | Skill Chain | Core Design Decisions & Trade-offs |
| --- | --- | --- | --- |
| 01 | `/model-showcase/gemini-4-neon/raw-baseline` | `none` | Unopinionated React/Tailwind light slate-and-indigo 4+8 two-column workbench built prior to reading any skill; clean functional baseline with standard cards, tabs, and inline feedback. |
| 02 | `/model-showcase/gemini-4-neon/design-logic` | `frontend-design` | Two-pass anti-cliché plan rejecting cream/terracotta, dark/acid-green, broadsheet, and SaaS card soup. Uses cool studio chalk `#F5F6F8` + single bold focal centerpiece (deep cobalt `#17327A` acoustic proof stage), sans/serif semantic split between UI chrome and creative proof copy, unboxed quiet controls, and active-voice copy without eyebrows or middle-dot strings. |
| 03 | `/model-showcase/gemini-4-neon/design-craft` | `design-craft` | Organized around one central relationship ("一处为主"): shared zero-based scale comparison across A / B / C directly bridged into the live proof sheet. Warm stone + deep forest green `#1C5442` role ramp; retains prior proof during generation refresh instead of flashing skeletons; IME-safe `Ctrl/Cmd+Enter`, arrow-key tab navigation, CJK 30–40 full-width char prose measure (`leading-[1.78]`), and direct brief-restore recovery on failure. |
| 04 | `/model-showcase/gemini-4-neon/impeccable-full-flow` | `impeccable` | Strict Operate-mode 3-pane pro app shell (sticky toolbar + `#F3F5F8` left brief inspector + `#FFFFFF` center proof canvas + `#F7F8FA` right telemetry & history rail). Fixed rem scale, single cerulean `#0E6BA8` functional accent, geometry-matched skeleton loading, instructive empty state when history is cleared, themed text selection/caret, zero eyebrows, zero nested cards, zero decorative entrance motion. |
| 05 | `/model-showcase/gemini-4-neon/ux-pro-reference` | `ui-ux-pro-max` | Directly grounded in `scripts/search.py` results: 12-column asymmetric Bento Box Grid (`#F5F5F7` canvas, `22px` white tiles), verified high-contrast Teal `#0F766E` + Burnt Orange `#C2410C` CTA system, grouped multi-direction bar comparison paired with an accessible Data Table toggle, `cursor-pointer` + 44px touch targets, and inline `aria-describedby` form validation. |
| 06 | `/model-showcase/gemini-4-neon/concept-builder` | `frontend-app-builder` | True white `#FFFFFF` background lock with alternating `#F8F9FB` full-bleed editorial bands and deep plum `#5B234A` accent. Minimal single-action header, zero hero eyebrows/pills, open hairline rails instead of card/bento grids, airy first-viewport proof canvas with underline direction switcher, and modular top-level subcomponents. |
| 07 | `/model-showcase/gemini-4-neon/design-impeccable` | `frontend-design` + `impeccable` | `frontend-design` establishes a distinctive darkroom-to-daylight viewing booth (`#131A24` dark studio console + warm brass `#D4A14A` framing a `#F9FAFB` daylight campaign proof sheet); `impeccable` Operate mode + Craft Floor govern crisp 1px elevation, geometry-matched skeletons, complete interactive state coverage, empty-state guidance, and zero nested cards or eyebrows. |
| 08 | `/model-showcase/gemini-4-neon/design-plus-craft` | `frontend-design` + `design-craft` | `frontend-design` drives a cool alabaster `#F4F5F7` + deep oxblood `#5C1725` exhibition monograph aesthetic with one dramatic specimen proof stage; `design-craft` anchors a vertical shared-scale A/B/C trade-off rail directly beside the specimen, maintains proof continuity during refresh, enforces CJK typography measure/leading, arrow-key navigation, IME safety, and concrete failure recovery. |
| 09 | `/model-showcase/gemini-4-neon/product-polish-chain` | `impeccable` + `shadcn-best-practices` + `web-interface-guidelines` | Operate-mode enterprise product studio built cleanly with existing repo `src/components/ui/*` primitives (`Card*`, `Tabs`, `Select` + `SelectGroup`, `Button` + `data-icon`, `Badge`, `Skeleton`, `Progress`, `Table`) under page-scoped semantic OKLCH CSS variables. Audited and hardened against WIG: skip link, hierarchical `h1`–`h3`, focus-first-error, `beforeunload`, Undo window on delete, `?dir=` URL sync, `Intl.NumberFormat("zh-CN")`, `translate="no"`, zero `space-y-*` / `transition-all`. |
| 10 | `/model-showcase/gemini-4-neon/craft-product-chain` | `design-craft` + `shadcn-best-practices` + `web-interface-guidelines` | `design-craft` centerpiece (full-width shared-scale A/B/C comparison `Tabs` + continuous non-skeleton refresh proof + warm paper/cedar-sage OKLCH semantic tokens + CJK prose rhythm) implemented strictly via repo `src/components/ui/*` composition rules and hardened with the full WIG accessibility/interaction audit (skip link, Undo delete restoration, focus-first-error, IME-safe shortcut, `beforeunload`, `?dir=` URL sync, `Intl.NumberFormat`). |

## Verification Status

- **ESLint** (`pnpm exec eslint src/components/model-showcases/gemini-4-neon src/app/model-showcase/gemini-4-neon`): **PASS** (0 errors, 0 warnings).
- **TypeScript** (`pnpm exec tsc --noEmit`): **PASS** (0 errors across the repository, including zero errors in `gemini-4-neon`).
- **SSR / Hydration Static Audit**: **PASS** — Zero `Math.random()`, zero `<iframe>`, and `new Date()` / `Date.now()` exist only inside user-triggered `handleSave` click handlers (never in SSR or initial render). `useSyncExternalStore` with referentially cached `localStorage` snapshots guarantees hydration consistency and zero `react-hooks/set-state-in-effect` violations.
- **Static Build (`pnpm build:static`), Playwright Interactive QA, and `1440×900` / `390×844` Screenshot Capture**: **Pending unified execution by coordinator** (intentionally not run in parallel to avoid `.next/` / `out/` / port contention with sibling model agents).


## 统一构建、Playwright 实测与截图核验（主代理汇总 · 2026-12-15）

- 缺陷修复：首轮静态导出实测发现 `index.ts` 从带 `"use client"` 的 `core.ts` 转发 `MODEL_NAME` 导致 Next.js 16 `generateMetadata()` 渲染出 client-reference 代理函数字符串；主代理已将 `MODEL_NAME` / `MODEL_SLUG` 改为在 `index.ts` 中直接常量导出并重新构建，10/10 页面 `<title>` 全部恢复正常。
- 全仓检查：`pnpm typecheck` 通过（0 报错）；`pnpm exec eslint src/components/model-showcases/gemini-4-neon src/app/model-showcase/gemini-4-neon` 通过（0 报错 0 警告）；`pnpm test` 34/34 通过。
- 静态构建：`NEXT_OUTPUT=export pnpm exec next build` 通过，全部 10 条 `/model-showcase/gemini-4-neon/{showcaseId}` 静态路由导出完成，未修改 `src/data/screenshot-asset-versions.ts` 及任何共享/首页文件。
- 浏览器实测（本地 Google Chrome Headless via Playwright，清洁初始 `localStorage`）：
  - **10 / 10** 路由桌面（`1440×900`）与手机（`390×844`）均返回 HTTP 200，**0 横向溢出**，**0 console/pageerror**，**0 React hydration 警告**，**0 iframe**，页面均可见 `Gemini 4 Neon` 模型标识；
  - **10 / 10** 路由实测通过：A → B 方向切换引发预览与指标同步变更、短 Brief 校验报错、有效 Brief 生成流转、Save 写入独立 `localStorage` key、Export 触发真实 `.md` 下载、Tab 键盘焦点移动。
- 截图落盘：`public/model-screenshots/gemini-4-neon/{showcaseId}/desktop.png` 与 `desktop.webp`（`sharp` quality 82，10 张 WebP 共 856 KB）全部生成并抽检确认。

## AI 商业视觉素材补齐与页面视觉升级（2026-12-15）

- **生图工具**：Antigravity 内置 `image-generator` 子代理（Nano Banana）。
- **统一工业设计一致性流程**：先生成并目视验形 **方向 A（棚拍器物微距）**，锁定 Lumen Air 3 的磨砂钛银椭圆形声学腔体、CNC 抛光倒角与浅灰硅胶开放式 C 形耳挂工业设计语言；随后将方向 A 成图作为硬件参考图，并行生成 **方向 B（城市晨光通勤佩戴）** 与 **方向 C（黑铝黄铜精密天平羽毛反差静物）**，再经仓库 `sharp`（`0.34.5`）统一裁切压缩为 `1400×900` WebP（`quality: 84`, `effort: 5`）。
- **目视核查结论**：3 张原始成图及 3 张最终 WebP 均通过 `read_file` 逐一人工目视检查——三图耳机工业设计高度一致，无畸形或物理错位，无文字、数字、乱码 Logo 或水印，且左侧/上方留出干净负空间与良好明暗对比。

### WebP 资产清单与 SHA-256

| 方向 | WebP 资产路径 | 尺寸与体积 | SHA-256 |
| --- | --- | --- | --- |
| 方向 A（器物感官 · 无感声场） | `public/model-assets/gemini-4-neon/lumen-studio-a.webp` | `1400×900` · `59.4 KB` (`60,780 B`) | `a0a98ba34a160bc7fa9a68baf78beb492c5ca513cca769f2e06e2a63eef3b6cb` |
| 方向 B（通勤实景 · 听觉松弛） | `public/model-assets/gemini-4-neon/lumen-commute-b.webp` | `1400×900` · `88.1 KB` (`90,164 B`) | `c09ece14c1bab3e107dbd7eb16385fc19aadf4870da4fbbe275f81f1559ee418` |
| 方向 C（话题破圈 · 反差实验） | `public/model-assets/gemini-4-neon/lumen-contrast-c.webp` | `1400×900` · `54.0 KB` (`55,306 B`) | `14171af38cb892746bbbce32a00a2d75eb02faaa7eab097113b61c39ef78507c` |

### 接入页面与差异化构图处理

- **共享资产清单**：在 `core.ts` 新增 `DIRECTION_VISUAL_ASSETS` 与 `VISUAL_STYLE_PHOTO_FILTER`（切换 A / B / C 同步切换对应实拍图与焦点对齐，切换四种视觉风格同步微调影调滤镜）。
- **升级的 5 个视觉主导页面**（均采用 `next/image` 配合 `unoptimized` + `preload` 及显式 `1400×900` 比例锁定，适配 `NEXT_OUTPUT=export` 静态导出与零 CLS）：
  1. `06 concept-builder.tsx`（`frontend-app-builder`）：解除了首轮无法调用生图的降级说明限制；将首屏右侧改造为开放式纯白画幅主视觉摄影工作台（5+7 栏比例），移除原紫黑文字分镜框与 SVG 同心圆，底部以极细发丝线排布镜头说明与口号。
  2. `02 design-logic.tsx`（`frontend-design`）：冷白画廊纸 + 深钴蓝体系下，将焦点画布升级为上幅全出血商业工业摄影板 + 下幅钴蓝宋体衬线展览海报底座，移除装饰同心圆。
  3. `03 design-craft.tsx`（`design-craft`）：严格落实 `art-direction.md`，将原深绿黑框文字与标签墙替换为实拍器物印张 `<figure>` 与暖石纸图注，保留顶部同尺度 A/B/C 权衡轨、中文 36–38 字精排与刷新期连续可见态。
  4. `07 design-impeccable.tsx`（`frontend-design + impeccable`）：暗室控制台 + 日光审稿台内将原黑底文字框升级为 7+5 分栏暗室摄影灯箱（左侧满幅实拍、右侧黄铜技术校样单，零嵌套卡、几何匹配加载骨架）。
  5. `08 design-plus-craft.tsx`（`frontend-design + design-craft`）：深绯红博物馆器物图册移除同心圆与黑框占位，改为左文右图装裱式图册展开，与左侧纵向同尺度 A/B/C 权衡列形成视觉平衡。
- **未改动页面**：严守基线隔离，`01 raw-baseline.tsx` 零改动；`04`/`05`/`09`/`10` 保持各自 Operate / Bento / Shadcn 结构形态以维持 10 页显著区分度；`index.ts` 继续直接常量导出 `MODEL_NAME` 与 `MODEL_SLUG`。

### 升级后自检结论

- **ESLint**（`pnpm exec eslint src/components/model-showcases/gemini-4-neon src/app/model-showcase/gemini-4-neon`）：**PASS**（0 errors, 0 warnings）。
- **TypeScript**（`pnpm exec tsc --noEmit`）：**PASS**（0 errors）。
- **静态构建与 Playwright 复测**：按协调要求未并发执行 `next build`，留待主代理统一构建、复测与重截。

- 二次复测（2026-12-15）：`02`/`03`/`06`/`07`/`08` 共 5 页接入 Lumen Air 3 实拍 WebP 后全部通过静态导出与 Playwright 双端核验（全部 `broken=0/0`、桌面 `1440×900` 与手机 `390×844` 零横向溢出、零报错与零水合警告、A→B 切换/保存/导出均通过），对应 5 组 `desktop.png` / `desktop.webp` 已覆盖更新。

---

## `$design-craft` v3.0.0（commit `c956f01`）彻底重做记录（2026-12-16）

### 1. 读取的最新版技能源文件与 SHA-256

| 技能 / 参考文档 | 实际读取源 | SHA-256 |
| --- | --- | --- |
| `design-craft` v3.0.0 (`SKILL.md`, commit `c956f01`) | `/Volumes/SUNSANG 1/Codex/design-craft/SKILL.md` | `b4a693a8b358d1f51fb0c1209ae2be367c5cc472fc4a7ad0810a561015847bf0` |
| `design-craft` (`references/visual-craft.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/visual-craft.md` | `5d13d2a703ba3801029cbf6337f3a3102ba41b33b9ca392e74bc0ae61d090aad` |
| `design-craft` (`references/states-and-interactions.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/states-and-interactions.md` | `8d78968fad374960a20cf8657715108455614e10fb389b0d9de29dc9269508c4` |
| `design-craft` (`references/platform-web.md`) | `/Volumes/SUNSANG 1/Codex/design-craft/references/platform-web.md` | `94c554df76e45719d655b6e926a88ab6eedc9b7fd922c7bb05dc443102fdb467` |
| `frontend-design` (`SKILL.md`, 用于 `08`) | `capability-hub` MCP `get_skill("frontend-design")` | `d91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3` |
| `shadcn-best-practices` (`SKILL.md`, 用于 `10`) | GitHub API (`openai/plugins` `shadcn-best-practices/SKILL.md`) | `7678f5168d4ee6f3ae3ce4d3d41c654f0aebc7b88cbc392a9504822dec0dff28` |
| `web-interface-guidelines` (`command.md`, 用于 `10`) | GitHub API (`vercel-labs/web-interface-guidelines` `command.md`) | `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` |

### 2. 重做产出文件清单与 SHA-256

| 文件路径 | 变更说明 | SHA-256 |
| --- | --- | --- |
| `src/components/model-showcases/gemini-4-neon/core.ts` | 100% 向后兼容增量扩展：新增 `detectCampaignConstraintFailure`、可选 `naturalFailureDetection`、`requestIdRef` 竞态防覆盖与 `resetDraft`（未改动其他 7 页默认行为） | `fdcc314bd0af3290c70588fa660018e8d34088e7e14df0a632c9fe248a52b5eb` |
| `src/components/model-showcases/gemini-4-neon/design-craft.tsx` | `03. design-craft` 彻底重做（v3.0.0 安静色阶校样台） | `172af4e49f4876e51f90ad5ccd00539065549f373ab637048be3806157850a77` |
| `src/components/model-showcases/gemini-4-neon/design-plus-craft.tsx` | `08. design-plus-craft` 彻底重做（`frontend-design` 全幅暗曜石实拍舞台 + v3.0.0 日光编辑台因果同屏） | `634f9506e10355a144bd356c0b33546f1c2766ed9b47f0c07316cd70bc749d7d` |
| `src/components/model-showcases/gemini-4-neon/craft-product-chain.tsx` | `10. craft-product-chain` 彻底重做（v3.0.0 + `src/components/ui/*` + WIG 审计修复 + 接入 Lumen Air 3 实拍图版） | `5d24f23d3318f229dae06334f497be2b11fb595eeb554150e8204f8535cdda22` |

### 3. 三页各自的 4-Line Design Brief 与可证伪检查

#### `03. design-craft`（`design-craft` v3.0.0）
- **User & Core Loop:** 创意总监在新品发布评审中迭代 Brief 与受众/渠道/语气/视觉风格，在同一比例尺下权衡 `A / B / C` 三方向的 Reach / CTR / Conversion 取舍并定稿保存或导出；彻底排除界面说教文案、开发者失败复选框与虚构 AI 总结。
- **Resting View → Post-Click View:** 首屏直接进入双层色阶校样台——左侧沉降 `#F3F3F1` 壳体承接无框 Brief 与参数输入（因），右侧纯白 `#FFFFFF` 画布顶部以去框化同尺度发丝线轨直接衔接实拍校样与交付稿（果），全程因果同屏无需切 Tab；历史保存记录收纳进按需滑出抽屉（`记录 N`，开启时背景 `inert`、`Esc` 归位触发焦点），`.json` 导出与重置默认 Brief 收纳进 `•••` 溢出菜单。
- **Visual & Control Stance:** Operate + Read/Compare 混合驱动；90%+ 无彩色暖石与石墨中性色板（`#F3F3F1` 壳体 / `#FFFFFF` 画布 / `#171918` 墨黑主提交按钮），克制松针绿 `#1F5E4B` 严控 ≤ 10% 面积用于选中顶线与增幅标尺；仅 `Generate` 为实心主按钮，`Save` / `Export` / `记录` / `•••` 全部降级为无框幽灵控件；去框化分镜与指标行、中文 34–38 全角字行宽（`leading-[1.78]`）、`tabular-nums`、IME 安全快捷键。
- **Falsifiable Check:** `1440×900` 首屏同时容纳左侧 Brief/参数、右侧同尺度 A/B/C 对比轨与 Lumen Air 3 实拍校样，全页零卡片墙、零重复行胶囊阵、零旁白说教段落、零开发者失败复选框。

#### `08. design-plus-craft`（`frontend-design` + `design-craft` v3.0.0）
- **User & Core Loop:** 品牌创意总监围绕声学旗舰硬件 Lumen Air 3 打磨发布主张，实时修改 Brief 与参数并检视展览级视觉主稿在 `A / B / C` 三个方向的叙事与量化取舍，锁定并保存/导出定稿；零中点串联/全大写装饰标签/开发者开关。
- **Resting View → Post-Click View:** 顶部唯一大胆焦点为全幅 `#121417` 暗曜石声学展览舞台（左侧宋体大标题 + 舞台内嵌 `A / B / C` 发丝线同尺度切换轨，右侧无框实拍图版），紧接下方 `#FFFFFF` 日光编辑与审稿工作台，在 `1440×900` 单屏内同时容纳舞台（果）与 Brief/参数/Generate 提交（因）；`.json` 导出与重置收纳进 `•••` 弹出菜单，历史档案以无框石膏灰发丝线台账置于底部并支持删除撤销。
- **Visual & Control Stance:** Persuade/Experience + Read/Compare 混合驱动；冷石膏 `#F6F6F4` 与纯白 `#FFFFFF` 衬托单一暗曜石 `#121417` 舞台，深漆绯红 `#8A1C2C`（面积 ≤ 8%）仅赋予唯一实心 `Generate` 按钮与激活标尺线；宋体衬线主标题/钩子与无衬线 UI/数字严格分职，全面清除中点串联与卡片盒框，中文行高 `1.82`、行宽 `36em`。
- **Falsifiable Check:** `1440×900` 首屏无需滚动即可同屏看到顶部暗曜石实拍舞台、内嵌 A/B/C 对比轨与下方日光 Brief 输入及 `Generate` 主按钮，切换方向实时联动图版与发丝线指标，且全页零 SaaS 卡片、零中点装饰与零开发者复选框。

#### `10. craft-product-chain`（`design-craft` v3.0.0 + `shadcn-best-practices` + `web-interface-guidelines`）
- **User & Core Loop:** 增长与产品营销负责人验证新品上线准备度，在右侧参数工作台调整 Brief 与受众/渠道/语气/视觉风格，于左侧主画布同时核对三方向量化对比矩阵与 Lumen Air 3 实拍图版/渠道交付稿，保存快照（带删除撤销保护）并导出提案。
- **Resting View → Post-Click View:** 首屏采用与 `03` 镜像的右检视器布局——左侧纯白主画布整合下划线 `Tabs`、去框化 3 行同尺度对比 `Table` 与实拍校样（果），右侧 `Card` 承载 Brief 与 4 组 `Select` + `SelectGroup` 参数（因），因果同屏；历史记录通过 shadcn `Sheet` 抽屉按需滑出（带 Undo 撤销），次级 `.json` 导出与重置收纳在 shadcn `DropdownMenu`（`•••`）。
- **Visual & Control Stance:** Operate 优先产品级精度，100% 复用仓库既有 `src/components/ui/*`（Base UI `render` 属性、`SelectGroup`、`DropdownMenuGroup`、`Progress`、`Sheet`、`Tabs`、`Table`、`Card*`、`Button` + `data-icon`），通过页面作用域 OKLCH 语义令牌构建冷雾灰壳体 + 纯白画布 + 炭靛蓝单一实心主按钮（`≤ 10%` 强调面积），并补齐实拍图版；零 `space-y-*`、零原始色值类、完整 WIG 无障碍加固。
- **Falsifiable Check:** `1440×900` 首屏左右因果同屏运作且左侧接入 Lumen Air 3 实拍图版，源码零 `space-y-*` / 零 `transition-all` / 零开发复选框，具备跳至主内容链接、`h1`–`h3` 严谨层级、`scroll-mt-20`、校验聚焦首个错误、`beforeunload`、`?dir=` URL 同步、`Intl.NumberFormat("zh-CN")`、`translate="no"` 与删除 Undo 恢复。

### 4. 清除的旧版（v2.1.0）核心缺陷与返工修复项

- **彻底移除开发者复选框与演示免责条**：删除三页全部 `"下次 Generate 模拟请求中断"` `<input type="checkbox">`、预置红框大卡片与长篇模拟免责说明；改为 `core.ts` `naturalFailureDetection` 自然触发可恢复失败（空/过短/超长 Brief 字段就近行内报错；含「零预算 / 禁投 / 超时」冲突限制时提交后在动作处呈现单行内联失败条与直接 `忽略限制重试` / `还原上轮`），保留草稿、选中方向与焦点。
- **彻底清除 UI 说教文案与胶囊墙**：删除“调整条件会实时重算…”、“点击或使用左右方向键切换…”、“支持快捷键…”等旁白段落；去除顶栏徽章墙、表格边框按钮、分镜灰底时长胶囊与通道占比边框标签。
- **修复旧版因果割裂与首屏高度溢出**：旧 `08` 与旧 `10` 将 Brief 表单压在首屏折叠线下方导致改参数看不到主舞台；重做后三页在 `1440×900` 均实现“因与果”同屏可见。返工自查中精确核算 `08` 首屏高度并收紧舞台图幅（`max-h-[312px]`）与左侧 Brief 密度，确保 `Generate` 按钮完整落入 `900px` 首屏内；同时为 `03` 滑出抽屉补全背景 `inert` 与触发源焦点精确归位、为 `10` 窄屏对比表隐藏次要切入点列以避免 `390px` 内部横向滚动，并将 `scroll-mt-20` 精准落到带 `id` 的标题与 `<main>` 锚点上。

### 5. 验证结论（诚实记录已测与待统一核验项）

- **ESLint**（`pnpm exec eslint src/components/model-showcases/gemini-4-neon src/app/model-showcase/gemini-4-neon`）：**PASS**（0 errors, 0 warnings）。
- **TypeScript**（`pnpm exec tsc --noEmit`）：`gemini-4-neon` 目录与路由 **0 errors**（注：检查时同仓兄弟模型 `gpt-6.3-astra/craft-product-chain.tsx` 正处并行编辑中存在 2 处未闭合 JSX 报错，与本任务写入范围完全无关）。
- **静态代码审计**：三页均确认零 `simulateFailure` / 零 `type="checkbox"` / 零 `<iframe>` / 零 `Math.random()` / 零 `transition-all` / 零 ASCII `...` 省略号；`craft-product-chain.tsx` 确认零 `space-x-*` / `space-y-*`；`01`/`02`/`04`/`05`/`06`/`07`/`09` 与 `index.ts` 保持零改动。
- **静态构建与浏览器实测（`next build` / Playwright `1440×900` & `390×844` 渲染与截图）**：按并发隔离要求未运行 `next build`，留待主代理统一构建、双端交互实测与视觉截屏核验。

### 6. 主代理统一构建、Playwright 实测与本地接入验收（2026-12-16）

- **静态检查与单测**：`pnpm typecheck` 0 报错；`pnpm exec eslint` 0 报错 0 警告；`pnpm test` 35/35 全通。
- **Playwright 浏览器实测（Google Chrome Headless，静态导出 `out/`）**：
  - `03 design-craft`、`08 design-plus-craft`、`10 craft-product-chain` 全部 **3/3 PASS**：桌面 `1440×900` 与手机 `390×844` 均 HTTP 200、0 横向溢出、0 破图、0 控制台/水合报错、0 开发者复选框；
  - 交互路径全通：切换方向 B 触发实拍图版与预估同步更新；短 Brief 校验拦截；输入含「超时」自然触发可恢复失败且保留原输入，点击重试恢复生成；Save 写入独立 `localStorage` 键；Export 触发真实 `.md` 下载。
- **截图与静态导出**：3 张重做页面均已重截并覆盖 `public/model-screenshots/gemini-4-neon/{design-craft,design-plus-craft,craft-product-chain}/desktop.{png,webp}` 并通过目视检查；随后运行 `pnpm build:static` 刷新 390 份截图版本清单并导出 400/400 静态页面；本地首页 `/`、`/skills/` 与 `/?model=gemini-4-neon` 均已实测接入。
