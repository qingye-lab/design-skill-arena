# Claude Sonnet 5.6 · Muse Showcase 生成记录

> 这份文件只记录事实：用了什么、读了什么、没做什么、检查到了什么。不含评分、排名或优劣结论。

## 1. 基本信息

| 项 | 值 |
| --- | --- |
| 展示名（页面、路由、目录、截图路径） | `Claude Sonnet 5.6`（slug `claude-sonnet-5.6`） |
| 实际生成模型 | `claude-sonnet-5-5`（运行时自报的模型 ID，见 `meta.ts` 的 `MODEL_ID`） |
| effort | `xhigh` |
| 生成日期 | 2026-12-15 |
| 基线提交 | `babf93a feat(ui): upgrade yanqing.li personal site seal entry`（仓库 HEAD，工作区还有他人的未提交改动，与本目录无关） |
| 产品 | Muse · AI Campaign Studio，创意总监为新品发布生成 A/B/C 三个创意方向 |
| 页面数 | 10（精简正交矩阵） |

「Claude Sonnet 5.6」是 Arena 里的展示名，不代表底层模型；实际模型以上表为准。

## 2. 生成顺序与接触过的材料（如实）

1. 先读任务书与 Arena 展示约定，再看了 `opus-5.5` 目录里的 `index.ts`、`meta.ts`、`PROVENANCE.md`、`core.ts` 开头约 60 行，以及它的 `balanced-chain.tsx`、`design-impeccable.tsx` 开头（import、字体、spec、顶部 `<style>`），和路由模板 `app/model-showcase/opus-5.5/[showcaseId]/page.tsx`。**这些发生在 01 之前**，目的是对齐目录结构和导出形状，不是借用视觉。我没有读其它模型的页面源码，也没有看过其它模型的截图。
2. **01 `raw-baseline` 在读任何设计 skill 之前完成。** 它没有用任何 skill，只用平实的默认写法。
3. 之后每个组合只在需要时读对应的 skill 源文件，没有把一个组合的规则带进另一个组合。
4. 全程没有用 `Skill` 工具加载 skill，只读下表路径。没有运行 `next build`、`pnpm build:static`、截图脚本；这些留给主代理。
5. ui-ux-pro-max 的检索脚本从临时目录运行，没有 `--persist`，没有往仓库写任何文件。

## 3. Skill 源文件与 SHA-256

> 本表所有哈希在收尾时用 `shasum -a 256` 对磁盘上的文件重新计算并逐条核对过，与下表一致。

| Skill | 实际读取的来源 | SHA-256 | 降级 / 说明 |
| --- | --- | --- | --- |
| frontend-design | `~/.claude/skills/frontend-design/SKILL.md` | `d91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3` | 本地原文，已读。 |
| design-craft | `/Volumes/SUNSANG 1/Codex/design-craft/SKILL.md` | `98593a5447de355788189d456114f293125fc246bf625d85327c04c0db6b69a5` | 已读。 |
| design-craft · references | 同目录 `references/` | art-direction `337c7aec88db7e2115d3430fddfef4a25c78d5e266e2685e26ff57fb7cbb0e23`；craft-and-cjk `b7af328e27f61e81f4f8bd08fdb3812da9adc84cf5b439f590f68c4985fd005e`；states-and-flows `d6441cac6c76b05f1b06fad88670fc83685c86433c59c6cc4e42958fc8522f8b`；motion-and-feel `2a9490021c3725b65d3804dfa870c9854b86a49d9058647d055649ea4a59c12a`；platform-web `5ac26996285ab92ea867e4e589b8de10390fe552fd10271cb5afb36f3d0f3701` | 以上五份已读。另外四份**只算了哈希、没读**（本任务是新建页面，不涉及评审、既有产品或苹果 / 小程序平台）：critique-protocol `04b68c952e40f2098f9a02062afbd865c8cf0416005e415c8a64fda4708cec68`；existing-product `9aac4fd37d2d1c8a520a0a888ff65f1bf0aaf3c0bba63d9dfa3849f0b2a4bfa9`；platform-miniapp `df691dfa456f2cdc28a4df0b4d9c936e18baa182bb0d90ad4d48bc327e2f46b2`；platforms-apple `a8d6f824772d5530ef36247dae952e3f32a3544c9a453e8f8a115fdd9a6b7143`。 |
| impeccable（v4.5.2） | `~/.claude/skills/impeccable/SKILL.md` | `796f28079c5d6760cf3782ee922b8ba158f9ebc1ac392d3670da3bd2a082dcbb` | 已读。 |
| impeccable · references | 同目录 `reference/` | mode-operate `7a52dd7a94ee75f6ae89542c86a1b6e1d306812b16e0d9dbf12d4acad44d148b`；operate `a9d2203acd45ca33a13d5c68b02b23ed512425ac15f0e8438318ed124b43729d`；craft-floor `e802e4f7bdc89050a9c0f2ca506e1d493a2316e6e810c0336c57aa073717ef3e`；polish `03b30331c176a248a3b3bd17abdff1a1fd658f09ffb2a412b36ae9627dd3f33b` | 以上四份已读。`new-work.md`（`656198d3bc2fc358dd084c4c63cbd8dd6dd57bf9503b9787d6122849a1650878`，59 KB）**没读**。**降级**：`impeccable context` CLI、concept-seed、critique 存档都没运行——它们会读取或依赖 Arena 的 `PRODUCT.md` / `DESIGN.md`（本任务禁止触碰），还可能下载二进制；所以 Operate 的"上下文加载"这一步由任务书里的产品描述代替。 |
| ui-ux-pro-max | `/Users/tangyuan/.codex/skills/ui-ux-pro-max/SKILL.md` | `ea087c341bfb5b23195c7302027268ede86da802554c18a5c4896a6017b439f9` | 已读。 |
| ui-ux-pro-max · quick-reference | 同目录 `references/quick-reference.md` | `0609bc7c89dacb40472465d8fc14257b56b2c43439660fc8d6fa3b8c022e1876` | 用 `rg` 按需取规则，**未通读**；`pro-rules.md` 没读。检索：第一次 design-system 查询返回 Scroll-Triggered Storytelling + Brutalism，与"创意工作台"不合，**改写查询**为 `creative studio productivity dashboard tool`（density 7 / variance 4 / motion 3）得到 Flat Design；另跑了 `--domain ux "form validation error loading feedback"` 与 `--domain chart "forecast comparison bar"`。 |
| frontend-app-builder | `https://raw.githubusercontent.com/openai/plugins/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md`（存临时目录 `scratchpad/skills/frontend-app-builder.md`） | `9273de02827b29534be28fb2b37154c1571ac38b4e20d3ef5482b7e22af67394` | 通读。**降级**：Claude 运行时本身没有内置 `image_gen`（也没有 @imagegen 与 `view_image`），所以"先生成概念图、再对照实现"的步骤**没做**，没有任何伪造的概念图；用页面文件头部的一段文字规格代替。**事后补充**：页面写完后，由主代理经 Nano Banana（Antigravity `image-generator`）生成了 3 张产品摄影并接入（见 §5.1）；这是产品视觉素材，不是全屏设计稿，**没有**做设计稿与最终页面的逐像素对照。 |
| shadcn-best-practices | `https://raw.githubusercontent.com/openai/plugins/main/plugins/build-web-apps/skills/shadcn-best-practices/SKILL.md`（存 `scratchpad/skills/shadcn-best-practices.md`） | `7678f5168d4ee6f3ae3ce4d3d41c654f0aebc7b88cbc392a9504822dec0dff28` | SKILL.md 已读。**降级**：它链接的 `rules/*.md`、`cli.md`、`customization.md` 没抓取；shadcn CLI 没运行（不允许改 `components/ui`、`package.json`）。仓库里缺 Field / FieldGroup / Alert / ToggleGroup / Spinner / Empty / Label，在 09、10 里用原生 `<label>`、`data-invalid` + `aria-invalid`、`role="alert"` 的局部组合代替，未新增到 `components/ui`。 |
| web-interface-guidelines | `~/.claude/skills/web-design-guidelines/SKILL.md` | `f4647ca866a3accf763777f83e7682954f0187cd6bea7eea0399796652414e8f` | 它指向的 `references/command.md` **本地不存在**。**降级**：改取 `https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md`（存 `scratchpad/skills/web-interface-command.md`），SHA-256 `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234`，通读，据此做 §6 的审计。 |

## 4. 共享骨架（不是视觉共享）

- `meta.ts`：**任务清单之外多加的文件**，纯常量（无 `"use client"`），供服务端路由读取 `showcaseIds`、标题、skill 链、`isClaudeSonnet56ShowcaseId`，并给出每页独立的 `storageKey(id)` = `muse:claude-sonnet-5.6:{id}`。
- `core.ts`（`"use client"`）：无界面的 `useStudio(spec)` 状态机——Brief 校验（24–360 字）、受众/渠道/语气/视觉风格设置、A/B/C 方向、预测值计算、Generate（idle → loading 三段各 560 ms → success / error）、可确定触发的"下次 Generate 模拟失败"（只消耗一次，输入保留）、Save（localStorage）、Export（真实下载 .md / .json Blob）、最近活动。
- 预览与预测都渲染**最近一次生成的快照**；改控件后标记"已过期"，点 Generate 才更新。
- 首帧确定性：渲染期不读时间、不用随机数；时间戳只在事件处理和定时器回调里取；localStorage 恢复和 `?v=` 恢复都放在挂载后的定时器里派发。
- 每页自带版式、字体和视觉语言；共享的只有逻辑、文案规格（A/B/C 的结构）和校验规则。每页**产品内容不同**（见 §5 场景），避免只换皮肤。
- 没有 `iframe`，没有新增依赖；字体只用 `next/font/google` 的拉丁字重，中文走系统字体栈（苹方 / 宋体等）。

## 5. 10 个页面

路由：`/model-showcase/claude-sonnet-5.6/{showcaseId}`。所有页面都标明 Reach / CTR / Conversion 为模拟数据。

| # | showcaseId | Skill 链 | 场景 | 核心设计决定 |
| --- | --- | --- | --- | --- |
| 01 | `raw-baseline` | 无 | 澜山茶事·冷泡乌龙气泡茶 | 读 skill 前写的对照基线：灰蓝 slate + 靛蓝的两栏仪表盘，原生 `<select>`，A/B/C 标签页。不做任何额外的版式或字体决定。 |
| 02 | `design-logic` | frontend-design | 夜航 N1 智能骑行尾灯 | 公路龙门标志牌隐喻：A/B/C 是绿色标志板上的"出口"，标志板配色随视觉风格切换；Reach / CTR / Conversion 是蓝色信息牌，下方用车道条对比；Barlow Condensed 数字 + 系统中文；成功后只有一次扫光。 |
| 03 | `design-craft` | design-craft | 「一盏」青花旅行盖碗 | "一个中心，没有偶然"：青花钴蓝海报（SVG 盖碗线圈，花瓣随方向变化）居中领衔，其下是三列"同一把尺"对比表（进度条从 0 起算、共用基线）；控件用单选列表；导出格式可选 .md / .json；只用系统字体。 |
| 04 | `impeccable-full-flow` | impeccable（Operate + craft-floor / polish） | 极昼·三层防水冲锋衣 | 云杉绿侧栏 + 吸顶工具条，带 Brief / Generate / Save / Export 流程步骤；发丝线边框面板；可排序预测表（行用单选）；8 天 Reach 折线；骨架屏；等高线 SVG 作为签名图形；IBM Plex Sans。 |
| 05 | `ux-pro-reference` | ui-ux-pro-max | 鲜序「一人食」周配盒 | 检索得出的 Flat Design（青绿 #0D9488 + 橙色 CTA #EA580C，Plus Jakarta Sans）；1/2/3 编号步骤；无效 Generate 后聚焦错误汇总并链接到 `#ux-brief`；KPI 卡 + 直接标注的分组条；带置信带的折线 + 可见数据表。 |
| 06 | `concept-builder` | frontend-app-builder（降级，见 §3） | 拾光·无线夜灯 | 纯白留白、无卡片的开放版式，Manrope 细字重；中心是按方向切换的真实产品摄影（A 床头 / B 阳台 / C 深夜书桌，素材见 §5.1），照片外的琥珀色光晕大小映射模拟 Reach（生成时光晕收拢、照片压暗）；视觉风格只改照片外框（圆角、衬边、投影），不改照片；选项用下划线选中；整页只有一个主按钮。 |
| 07 | `design-impeccable` | frontend-design + impeccable（Operate） | 环线·通勤双肩包 | 地铁线路图语汇：A / B / C 为橙 #E8590C / 蓝 #0057B8 / 绿 #007A3D 三条线，卖点是沿线站点；预测画成"线路图"（站点 = 日）并附表格；设置 / 预览 / 线路图+活动三区工作台；Schibsted Grotesk；Operate 级的状态、骨架、选区与光标主题。 |
| 08 | `design-plus-craft` | frontend-design + design-craft | 「四时」钢笔墨水礼盒 | 墨色三联屏：三块通高色板（蓝黑 #1B2A47 / 朱砂 #B3261E / 青玉 #1F6F63），选中的一块展开（flex-grow 过渡，`aria-pressed` 头部按钮 + 方向键漫游），收窄的色板用竖排中文标题；三块共用同一条指标基线和统一刻度；成功后一次"墨晕"裁切动画；Spectral 数字 + 宋体。 |
| 09 | `product-polish-chain` | impeccable + shadcn-best-practices + web-interface-guidelines | 栖木·桌面收纳三件套 | 直接组合仓库的 `@/components/ui/*`（Card、Tabs、Select、Textarea、Button、Badge、Progress、Skeleton、Separator、Table），在页面根节点用 CSS 变量重设语义色（胡桃棕 #4A3326、黄铜焦点环 #B8862F、沙色辅色），不改 `globals.css`；预览是带标尺刻度的"尺寸图"，卖点放在图签区；右侧吸顶 Brief 卡，Generate / Save / Export 在卡片底部；Hanken Grotesk。 |
| 10 | `craft-product-chain` | design-craft + shadcn-best-practices + web-interface-guidelines | 晨曦·日出唤醒灯 | 以"做事的状态"为先：左侧窄栏用白话列出 Brief / Generate / Save / Export 四步各自的状态（尚未运行、进行中第几步、失败且输入保留、已过期、已保存），把"待办 / 已确认 / 已过期"分成不同的词；中间是创意预览（日出 SVG 的太阳高度随方向变化，加载时落到地平线下）；下方 Brief 行与转置的预测表（行 = 指标，列 = 方向，同一行共用一把尺）；梅紫 #4A2145 + 朝阳金；Sora 数字 + 系统中文；同样用仓库 shadcn 组件重设页面级变量。 |

补充：
- 09 / 10 支持 `?v=A|B|C` 深链（挂载后读取，选中方向变化时 `history.replaceState` 回写），首帧不受影响。
- 所有页面的 Save 键彼此独立，不会串稿。

### 5.1 06 `concept-builder` 的产品摄影素材（如实记录）

**来源**：3 张 1200×900 WebP 产品摄影，由主代理经 Nano Banana（Antigravity `image-generator`）生成并放入仓库，无内嵌文字、无水印。**不是** Claude 运行时生成的：Claude 运行时本身没有内置 `image_gen`，我（实际模型 `claude-sonnet-5-5`）没有生成、修改或重新压缩过这些文件，只读取了它们并接入页面。

| 方向 | 场景 | 文件（`public/model-assets/claude-sonnet-5.6/`） | URL | 字节数 | SHA-256 |
| --- | --- | --- | --- | --- | --- |
| A 刚刚好的亮 | 睡前，洞石床头 | `shiguang-bedside.webp` | `/model-assets/claude-sonnet-5.6/shiguang-bedside.webp` | 45,472 | `157184bcfa91b554eaca8a037d1d6d826a7425331adda225c10a82b082db787f` |
| B 拿着走的灯 | 暮色，木质阳台 | `shiguang-portable.webp` | `/model-assets/claude-sonnet-5.6/shiguang-portable.webp` | 56,250 | `538dd67a0644d7cca2908f4d3f44aaa394ad0888ceaf79533b95a3f4c380b82d` |
| C 给夜晚留一盏 | 深夜，书卷与茶 | `shiguang-night.webp` | `/model-assets/claude-sonnet-5.6/shiguang-night.webp` | 43,376 | `ca4c870f25fa1208bf5d26c59f2f89bfcede7592dee7e26cde8d105ed400a8dc` |

核对：接入前用 `shasum -a 256` 对磁盘文件重算，三个哈希与主代理给出的值逐条一致；用 `sips` / `file` 确认三张均为 `1200×900`、`VP8` 编码的 WebP。

接入方式（只改了 `concept-builder.tsx` 与本文件）：

- 用真实 `<img>`，显式 `width={1200} height={900}`，容器 `aspect-[4/3]`，不会产生布局偏移；`images.unoptimized: true` 与 `NEXT_OUTPUT=export` 下直接引用 `/model-assets/...` 根路径，和 `gpt-6-sol`、`gpt-6-luna` 的写法一致，没有走 `assetUrl()`（R2 上是否有这批素材我没核实）。每个 `<img>` 前有带理由的 `eslint-disable-next-line @next/next/no-img-element`。
- 三张图同时挂载、叠放，用 `opacity`（560 ms）加 `transform: scale(1.025 → 1)`（900 ms）做交叉淡入；未选中的图 `aria-hidden`，选中的 `alt` 描述画面（不含任何夹带文字）。A 图 `fetchPriority="high"`，其余默认。没有用 `onLoad` 控制可见性（避免水合前已加载完的图永远不显示），加载前由 `floor` 色底板垫着。
- 生成中：照片上的暗幕 `opacity` 到 0.52，光晕缩到 0.5 倍并几乎消失；文案"灯暗下来，写完会重新亮起"与此一致。
- 视觉风格只改照片外框：极简（10 px 圆角 + 柔和投影）、编辑排印（2 px 圆角 + 1 px 墨线衬边）、波普（直角 + 10 px 硬投影）、柔和质感（28 px 圆角 + 暖色散投影）。预览仍然渲染最近一次生成的快照，所以风格在点 Generate 之后才换；在此之前，图注会写"生成后换为「…」"。
- 图注如实标明"AI 生成的产品摄影，仅作概念展示"；页面没有把它们说成实拍。
- 全部动效只用 `opacity` / `transform`（外框的 `border-radius` / `box-shadow` / 底色过渡仅在风格切换时触发一次）；`prefers-reduced-motion: reduce` 下全部过渡与入场动画关闭。
- 布局：`xl`（≥1280 px）起照片在左、文案在右（`1.15fr / 0.85fr`）；更窄时照片在上、文案在下，照片最大 34 rem 居中。

**未验证**：这次改动只过了 `pnpm exec eslint` 与 `pnpm exec tsc --noEmit`；没有运行 `next build`，没有在浏览器里渲染过，所以 1440×900 / 390×844 下有无横向溢出、水合告警、图像实际观感、光晕被舞台裁切的程度，都**待主代理统一实测**。下文"统一构建、Playwright 实测与截图核验"那一节写于素材接入之前，其中 06 的结果与截图对应旧版 SVG 夜灯，需要重新跑、重新截图。

## 6. 09 / 10 的 web-interface-guidelines 真实审计

方法：用 §3 的 `command.md` 规则逐条对照 `product-polish-chain.tsx`、`craft-product-chain.tsx` 的源码；另用 `rg` 扫了本目录所有文件的反模式（`outline-none`、`outline: none`、`transition: all` / `transition-all`、ASCII `...` 当省略号、`autoFocus`、`user-scalable`、`preventDefault`、`<img>`，以及跨行匹配 `<div|span|tr|td|li|p|g|svg|section|article … onClick`）。

扫描结果：
- 本目录没有 `outline-none`、`transition: all`、`autoFocus`、`onPaste` 拦截；`...` 的命中全是展开运算符，不是文案。扫描当时也没有 `<img>`；**之后** 06 接入了 3 张产品摄影，现在 `concept-builder.tsx` 有一处 `<img>`（见 §5.1），不在 09 / 10 的审计范围内。
- 09 / 10 在修复后，没有任何挂着点击处理的非交互元素。
- **01–08 不在本次 WIG 审计范围，未修改**，但扫描发现 3 处"只有鼠标能点"的便利处理：`design-impeccable.tsx:401` 的 `<tr onClick>`、`impeccable-full-flow.tsx:441` 的 `<tr onClick>`、`design-plus-craft.tsx:224-227` 的色板 `<div onClick>`。三处的键盘路径都在别处：07 的 `role="tablist"` 方向标签与行内单选、04 的 `role="tablist"` 标签与行内单选（`aria-label` 命名）、08 的 `aria-pressed` 头部按钮。

### 6.1 审计发现并已修复

| # | 文件:行（修复后） | 规则 | 发现 | 修复 |
| --- | --- | --- | --- | --- |
| 1 | `product-polish-chain.tsx:205,280,326,355`；`craft-product-chain.tsx:247,288,377,442,491` | 标题层级 | `CardTitle` 渲染成 `div`，页面只有 h1 → 创意标题 h2，各区块没有标题，结构断层 | 区块标题加 `role="heading" aria-level={2}`；预览里的创意标题降为 `<h3>`（`product-polish-chain.tsx:237`、`craft-product-chain.tsx:312`） |
| 2 | `product-polish-chain.tsx:302` | 键盘 / 语义 | 预测表 `<TableRow onClick>` 只有鼠标能切换方向 | 去掉行点击，行首单元格放真实 `<button aria-pressed>`（≥44 px 命中区，`hover:` 与 `focus-visible` 样式齐全） |
| 3 | `product-polish-chain.tsx:385`；`craft-product-chain.tsx:407` | 表单标签可点击 | 下拉的名字是 `<span>` + `aria-labelledby`，点文字没反应 | 改 `<label htmlFor>`（保留 `aria-labelledby`） |
| 4 | `product-polish-chain.tsx:348`；`craft-product-chain.tsx:154` | 提交后聚焦第一个错误 | Brief 不合格时 Generate 只记日志，焦点仍在按钮上 | 新增 `submit`：有 Brief 问题时先聚焦 `#…-brief`，再调用 `generate` |
| 5 | `product-polish-chain.tsx:118`；`craft-product-chain.tsx:118` | 数字用 `Intl.*` | 涨跌幅用 core 里手写的 `toFixed` 拼接 | 页面内改用 `Intl.NumberFormat("zh-CN", { style: "percent", signDisplay: "exceptZero" })`；Reach 用 `notation: "compact"`，CTR / Conversion 用百分比，计数用 `nf` |
| 6 | `product-polish-chain.tsx:173`；`craft-product-chain.tsx:208` | 安全区 | 底部没有安全区内边距 | `pb-[max(1.5rem,env(safe-area-inset-bottom))]` |
| 7 | `craft-product-chain.tsx:277` | 对比度（可读性） | 预览的 "pop" 风格渐变终点是 #F2A93B，压在其上的白色 12 px 说明文字对比度约 2:1 | 终点改为 #A8472F（白字约 5.8:1） |
| 8 | `craft-product-chain.tsx:188,328` | 动画 | 太阳的上升动画末帧 `transform: none` 配合 `fill-mode: both`，会盖掉行内 `translateY`，三个方向的太阳高度永远一样；行内 `transition` 也不受 `prefers-reduced-motion` 管；`transform-origin` 取 viewBox 百分比不对 | 拆成外层 `.cpc-sun`（高度 + transition，减少动态时 `transition: none`）和内层 `.cpc-rise`（`transform-box: fill-box; transform-origin: center`，按 `run` 重挂载）；入场淡入 `cpc-in` 与 `key` 只放在左侧文字列，SVG 列常驻，所以切方向时太阳是平滑位移，只有重新生成才重播上升 |
| 9 | `craft-product-chain.tsx:453` | 图标 / 缩写按钮需要可访问名称 | 窄屏隐藏方向名后，表头按钮的可访问名只剩 "A" | 加 `aria-label="方向 A，方向名称"` |
| 10 | `craft-product-chain.tsx`（`StepRail`） | ARIA 用法 | `<Card aria-label>` 落在无角色的 `div` 上 | 去掉，改给 `<ol aria-label="四个步骤的状态">` |
| 11 | `craft-product-chain.tsx:178,368` | 可读性（自查） | 模块级函数 `failed` 与组件内同名常量遮蔽 | 函数改名 `hasFailed` |
| 12 | 09 / 10 的方向 `TabsTrigger` | 内容处理 / 小屏 | 三个标签 `flex-none` + `whitespace-nowrap`，390 宽下需要在标签条内横向滚动 | 改 `flex-1`、`whitespace-normal`、手机上图标字母与名称上下排、≥`sm` 再并排；`TabsList` 保留 `overflow-x-auto` 作兜底 |
| 13 | `craft-product-chain.tsx` 顶部两栏 | 内容处理 | 手机上 `StepRail`、`PreviewCard` 是隐式 `auto` 列的 grid 子项，没有 `min-w-0`，长内容可能撑宽（09 的对应位置已有） | 两张 `Card` 加 `min-w-0` |
| 14 | `product-polish-chain.tsx`（右侧 `aside`） | 安全 / 布局 | 吸顶的 Brief 卡高度估计超过一屏，Save / Export 可能被钉在视口外 | `rows` 8 → 6（`min-h-32`），并在 `lg` 下给 `aside` 加 `max-h-[calc(100dvh-2rem)] overflow-y-auto` 作兜底 |
| 15 | 09 / 10 的 `?v=` 回写 | 导航与状态 | 开发模式 StrictMode 重复执行 effect 时，会先把默认 `v=A` 写回 URL，再读到 A，深链失效 | 新增 `ready` ref，在"读取 URL"的同一个挂载后定时器里置位，回写 effect 在未就绪时直接返回 |

### 6.2 已满足（首轮即符合，列要点）

- 装饰图标 `aria-hidden`，图标按钮旁有文字，纯图标控件无遗漏；SVG 预览外层 `aria-hidden`。
- 所有控件有 `<label>`；输入有 `name`；非账号字段 `autocomplete="off"`；placeholder 以 `…` 结尾并给出示例；不拦截粘贴；复选框与文字共用一个点击区。
- 异步更新放进 `aria-live="polite"`；错误条 `role="alert"` 并带下一步（重试）；加载文案以 `…` 结尾（"生成中…"）。
- 跳转链接 + `scroll-margin-top`；没有吸顶元素遮挡焦点；自定义控件都有 `focus-visible` 轮廓，没有去掉轮廓而无替代。
- `prefers-reduced-motion` 关闭入场动画、骨架脉冲和 `animate-spin`（用 `motion-safe:`）；自写动画只动 `transform` / `opacity`；自写 transition 都列出具体属性。
- `tabular-nums`、`text-wrap: balance / pretty`、`break-words` + `min-w-0`、`&nbsp;` 粘连"第 N 稿"与计数；品牌、模型名、链名加 `translate="no"`；`touch-action: manipulation`、`-webkit-tap-highlight-color` 有意设置；触控目标 ≥44 px。
- 无 `autoFocus`、无 `user-scalable`；09 / 10 无 `<img>`（06 有，见 §5.1）；列表都很短，无需虚拟化；渲染期不读布局。

### 6.3 有意不做 / 不适用（如实记录）

- **未做 `beforeunload` 未保存提醒**：它会让自动化导航弹确认框而中断主代理的 Playwright 检查；折中做法是预览卡上的"有未保存的修改"徽标（09）与步骤栏的 Save 状态（10）。
- **共享 `Button` 用了 `transition-all`**（`components/ui/button.tsx`）：属于被禁止修改的共享文件，本目录自己写的样式没有此问题。
- **`<meta name="theme-color">`**：路由与布局由 10 个页面共用且不在写入范围内，没法按页设置，不适用。
- **URL 只同步了方向**：Brief 全文和各控件值不放进 URL（太长也不适合分享）；它们靠 Save 保存。
- **标题 Title Case** 适用于英文界面；本产品中文优先，按钮保留任务书指定的 Generate / Save / Export。
- **没有模态层 / 抽屉**，`overscroll-behavior` 不适用；下拉浮层来自 base-ui。
- 12–15 条是审计之后又做的结构调整，只过了 eslint / tsc，没有在浏览器里看过（见 §8）。
- `Intl.NumberFormat("zh-CN", { notation: "compact" })` 在服务端与浏览器的输出可能因 ICU 版本略有差异（Node 24 本机输出 `18.4万`）；真正的水合结果需主代理在浏览器里确认。

## 7. 自查结果

| 检查 | 结果 |
| --- | --- |
| `pnpm exec eslint src/components/model-showcases/claude-sonnet-5.6 src/app/model-showcase/claude-sonnet-5.6` | 退出码 0，无问题 |
| `pnpm exec tsc --noEmit`（全仓） | 退出码 0，`error TS` 计数为 0；本目录与同时在写的兄弟目录（`gpt-6.3-astra`、`gemini-4-neon`）当时均无报错 |
| 静态构建（`pnpm build:static`） | **待主代理统一执行**，我没有运行 |
| 桌面 1440×900 / 手机 390×844 截图与横向溢出检查 | **待主代理统一执行**，我没有运行 |
| Playwright 交互检查（Generate 成功 / 模拟失败 + 重试、Save 刷新恢复、Export 下载、A/B/C 切换） | **待主代理统一执行** |
| 写入范围 | 首轮只新增 `src/components/model-showcases/claude-sonnet-5.6/` 与 `src/app/model-showcase/claude-sonnet-5.6/[showcaseId]/page.tsx`；`git status` 显示 `src` 下没有 tracked 文件被改。06 素材接入轮只改了 `concept-builder.tsx` 与本文件；3 张 WebP 在 `public/model-assets/claude-sonnet-5.6/`，由主代理放入 |
| 06 素材接入后的自查 | `pnpm exec eslint src/components/model-showcases/claude-sonnet-5.6/concept-builder.tsx` 退出码 0、无警告；`pnpm exec tsc --noEmit`（全仓）退出码 0，`error TS` 计数 0，没有 `claude-sonnet-5.6` 的报错。其余检查仍待主代理（见 §5.1 末尾） |

## 8. 已知限制

- 09 的吸顶侧栏在 1440×900 下实际高度未量；已加 `max-h` 内部滚动兜底，请主代理截图时确认 Generate / Save / Export 是否同屏可见。
- 没有在浏览器里实际渲染过任何页面（按任务书由主代理验证），所以视觉细节、横向溢出、水合告警、`label htmlFor` 点击 base-ui 下拉触发器的实际行为都属于**未实测**。
- 06 缺全屏概念图（Claude 运行时没有内置 `image_gen`）：产品摄影是事后由主代理经 Nano Banana 生成并接入的（§5.1），不能当作"设计稿与成品的逐像素对照"；04 / 07 缺 `impeccable` CLI 的上下文加载与评审存档；这些降级已在 §3 写明。
- 预测数值是确定性的模拟公式（受众 / 渠道 / 语气 / 风格系数 × 方向系数），不代表任何真实投放结果。


## 统一构建、Playwright 实测与截图核验（主代理汇总 · 2026-12-15）

- 全仓检查：`pnpm typecheck` 通过（0 报错）；`pnpm exec eslint src/components/model-showcases/claude-sonnet-5.6 src/app/model-showcase/claude-sonnet-5.6` 通过（0 报错 0 警告）；`pnpm test` 34/34 通过。
- 静态构建：`NEXT_OUTPUT=export pnpm exec next build` 通过，全部 10 条 `/model-showcase/claude-sonnet-5.6/{showcaseId}` 静态路由导出完成，未修改 `src/data/screenshot-asset-versions.ts` 及任何共享/首页文件。
- 浏览器实测（本地 Google Chrome Headless via Playwright，清洁初始 `localStorage`）：
  - **10 / 10** 路由桌面（`1440×900`）与手机（`390×844`）均返回 HTTP 200，**0 横向溢出**，**0 console/pageerror**，**0 React hydration 警告**（含 `Intl` 数字格式水合一致），**0 iframe**，页面均可见 `Claude Sonnet 5.6` 标注名称；
  - **10 / 10** 路由实测通过：A → B 方向切换引发预览与指标同步变更、短 Brief 校验报错、有效 Brief 生成流转、Save 写入独立 `localStorage` key、Export 触发真实 `.md` 下载、Tab 键盘焦点移动；
  - 专项复核确认：`09 product-polish-chain` 在 `1440×900` 首屏内 `Generate`（y=778–822）、`Save`（y=834–878）、`Export`（y=834–878）全部同屏可见；`10 craft-product-chain` 在 `390×844` 零横向溢出（`scrollWidth = 390`）。
- 截图落盘：`public/model-screenshots/claude-sonnet-5.6/{showcaseId}/desktop.png` 与 `desktop.webp`（`sharp` quality 82，10 张 WebP 共 647 KB）全部生成并抽检确认。

- 二次复测（2026-12-15）：`06 concept-builder` 接入 3 张「拾光」WebP 后已通过静态导出与 Playwright 双端核验（`imgs=3`、`broken=0/0`、桌面 `1440×900` 与手机 `390×844` 零横向溢出、零报错与零水合警告、A→B 切换/保存/导出均通过），对应 `desktop.png` / `desktop.webp` 已覆盖更新。
