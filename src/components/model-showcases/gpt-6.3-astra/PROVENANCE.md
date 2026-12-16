# GPT-6.3 Astra · Muse 十组对照

- 生成日期：2026-12-15（UTC）。基准提交：`babf93aeb1f7cdc8c99af071cd1ee2f9387f92a0`。
- 页面模型：`GPT-6.3 Astra`；运行模型 `gpt-6.3-astra`（运行时标识 `codex/gpt-6.3-astra`，任务配置 `codex-xflux`，`reasoningEffort=xhigh`）；路由名 `gpt-6.3-astra`。
- 范围：按本轮精简矩阵提供 10 个独立页面，不替换公共 18 组数据，不注册首页。先阅读仓库约束与路由模板，先做 01，再读取设计技能；组合页按下述职责分工。绿地页面按委托直接决定方向，未经过人工概念图批准。
- `core.ts` 不渲染界面。它管理示例数据、校验、方向、确定性模拟预测、异步生成、草稿与文件导出。没有调用真实广告平台或文案生成服务。每页的示例产品、版式、视觉资产组织及交互布局分别实现。

## 路由与取舍

| 组 | URL | 技能及决策 |
| --- | --- | --- |
| 01 | `/model-showcase/gpt-6.3-astra/raw-baseline` | `none`。Halo One 耳机；常规设置与预览双栏、下方活动记录。三个方向轮流查看，不另加比较工具。 |
| 02 | `/model-showcase/gpt-6.3-astra/design-logic` | `frontend-design`。Poko 汽水；高饱和包装、斜体字标与罐身同场，口味就是选项，参数退至右侧。 |
| 03 | `/model-showcase/gpt-6.3-astra/design-craft` | `design-craft`。闻屿「雨后茶园」；把香水画面与可选的三行预测并置，指标列对齐，配置放在选稿区下方。 |
| 04 | `/model-showcase/gpt-6.3-astra/impeccable-full-flow` | `impeccable`。Loopbox 公测；Operate 模式按输入、预览、结果分区，节奏条只在作品中变化，不把工作台做成音频软件。 |
| 05 | `/model-showcase/gpt-6.3-astra/ux-pro-reference` | `ui-ux-pro-max`。Pace Mini 跑表；表头可按三项指标排序，零起点条形配数值标签和文字摘要，选择行查看素材。比较先于大幅预览。 |
| 06 | `/model-showcase/gpt-6.3-astra/concept-builder` | `frontend-app-builder`。Luma 氛围灯；左侧场景缩略图、中间大画幅、右侧检查器。方版重排标题与照片，避免切掉双灯。生图降级见下。 |
| 07 | `/model-showcase/gpt-6.3-astra/design-impeccable` | `frontend-design` 以 SOLA 咖啡三联包装定主张；`impeccable` 处理选中、切换、状态与窄屏重排。桌面展开选稿，手机保留切换入口和一张完整稿。 |
| 08 | `/model-showcase/gpt-6.3-astra/design-plus-craft` | `frontend-design` 用海岸日落统一 Morrow Arc 试听会视觉；`design-craft` 聚焦同一素材上的三条文案主张。可展开相对 A 的差值，区分千次触达与百分点。 |
| 09 | `/model-showcase/gpt-6.3-astra/product-polish-chain` | `impeccable` 组织字游公测的横向编辑区、下方标签预览及右侧投放记录；字形轨迹随方向变。`shadcn-best-practices` 负责控件组合，`web-interface-guidelines` 负责键盘及状态核查。 |
| 10 | `/model-showcase/gpt-6.3-astra/craft-product-chain` | `design-craft` 让花信台历画稿居中，选赠礼理由时同步更换花枝、节气和投放文案。`shadcn-best-practices` 组合编辑区，原生单选组表达互斥选择；`web-interface-guidelines` 核查表单、键盘与离开保护。 |

## 实际来源与 SHA-256

下列摘要对应读取时的文件原始字节，不是网页摘要或目录哈希。`~` 指本机用户目录，`../design-craft` 相对于仓库根目录。第 09、10 组调用的同名本机 `~/.claude/skills/{impeccable,design-craft,web-design-guidelines}/SKILL.md` 也比对过，与下表相应主文件相同。

| 文件或在线原文 | SHA-256 |
| --- | --- |
| `~/.codex/skills/frontend-design/SKILL.md` | `d91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3` |
| `../design-craft/SKILL.md` | `98593a5447de355788189d456114f293125fc246bf625d85327c04c0db6b69a5` |
| `../design-craft/references/art-direction.md` | `337c7aec88db7e2115d3430fddfef4a25c78d5e266e2685e26ff57fb7cbb0e23` |
| `../design-craft/references/craft-and-cjk.md` | `b7af328e27f61e81f4f8bd08fdb3812da9adc84cf5b439f590f68c4985fd005e` |
| `../design-craft/references/states-and-flows.md` | `d6441cac6c76b05f1b06fad88670fc83685c86433c59c6cc4e42958fc8522f8b` |
| `../design-craft/references/motion-and-feel.md` | `2a9490021c3725b65d3804dfa870c9854b86a49d9058647d055649ea4a59c12a` |
| `../design-craft/references/platform-web.md` | `5ac26996285ab92ea867e4e589b8de10390fe552fd10271cb5afb36f3d0f3701` |
| `~/.codex/skills/impeccable/SKILL.md` | `796f28079c5d6760cf3782ee922b8ba158f9ebc1ac392d3670da3bd2a082dcbb` |
| `~/.codex/skills/impeccable/reference/mode-operate.md` | `7a52dd7a94ee75f6ae89542c86a1b6e1d306812b16e0d9dbf12d4acad44d148b` |
| `~/.codex/skills/impeccable/reference/new-work.md` | `656198d3bc2fc358dd084c4c63cbd8dd6dd57bf9503b9787d6122849a1650878` |
| `~/.codex/skills/impeccable/reference/craft-floor.md` | `e802e4f7bdc89050a9c0f2ca506e1d493a2316e6e810c0336c57aa073717ef3e` |
| `~/.codex/skills/impeccable/reference/polish.md` | `03b30331c176a248a3b3bd17abdff1a1fd658f09ffb2a412b36ae9627dd3f33b` |
| `~/.codex/skills/ui-ux-pro-max/SKILL.md` | `ea087c341bfb5b23195c7302027268ede86da802554c18a5c4896a6017b439f9` |
| `~/.codex/skills/ui-ux-pro-max/scripts/search.py` | `d54e648fe0ec2932cac66684220cc17be4bd4b4eba1d23d3195d509d398db374` |
| `~/.codex/skills/ui-ux-pro-max/references/pro-rules.md` | `d28442d61c310b49c054a4ea736f89fb3008beebdbbc38c4b3a540b8f7fadf23` |
| [frontend-app-builder/SKILL.md](https://raw.githubusercontent.com/openai/plugins/main/plugins/build-web-apps/skills/frontend-app-builder/SKILL.md) | `9273de02827b29534be28fb2b37154c1571ac38b4e20d3ef5482b7e22af67394` |
| `~/.t3/userdata/providers/codex/codex-xflux/config/skills/.system/imagegen/SKILL.md`（同 `~/.codex/skills/.system/imagegen/SKILL.md`） | `681ddb4ad6d06a2acc78a3535b583f8d0c1ea800ecda3d56370d3310fd2cd4ba` |
| Capability Hub `cowart-image-gen/SKILL.md`（只检查工具前提，未作为页面技能） | `9d3850599c59d636978c862fbfbce010dd1ef02c6200d87028de41490dd53d63` |
| [shadcn-best-practices/SKILL.md](https://raw.githubusercontent.com/openai/plugins/main/plugins/build-web-apps/skills/shadcn-best-practices/SKILL.md) | `7678f5168d4ee6f3ae3ce4d3d41c654f0aebc7b88cbc392a9504822dec0dff28` |
| `~/.codex/skills/web-design-guidelines/SKILL.md` | `f4647ca866a3accf763777f83e7682954f0187cd6bea7eea0399796652414e8f` |
| [web-interface-guidelines/command.md](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md)（本机 `references/command.md` 缺失，使用指定上游） | `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` |

## 执行与素材说明

- `impeccable context` 未完成，直接读取项目上下文及 Operate、craft-floor、polish 等原文，执行代码层检查。没有声称通过 CLI 渲染审查、概念图审批或视觉评分。
- `ui-ux-pro-max` 使用 `python3 -B …/scripts/search.py`，查询 `marketing analytics dashboard --design-system --density 8`、`comparison categories --domain chart`、`static client hydration --stack nextjs`；未使用持久化选项。
- 06：当前工具列表没有原生 `image_gen`。按后续授权尝试本机 Codex CLI 0.177.4 内置 `image_generation`（只读、临时会话）；请求返回 `401 Unauthorized / token_revoked`，没有生成可用图片。未调用按密钥计费的 Python API，也没有完成 Image Gen 整屏概念图与浏览器逐像素比对。初稿使用仓库已有灯具图，交付版改用本目录内三张自行编写像素渲染程序制作的 WebP（1600 × 1000；固定种子、解析几何灯罩与灯身、光影和纹理，`cwebp` 编码）。已查看源图并修正灯罩上方遮挡，不是 AI 图片或实拍照片。
  - `luma-evening.webp` — `31260f60170d06300c172d2f15d06356d0ddec800863d261908182ab9aec68bb`
  - `luma-day.webp` — `4ac20ca2520350b7e212879a638df722081c84b8f00a624a72c457af5a7ac047`
  - `luma-duo.webp` — `26aecfe6424c7cc150b97e944542626ecded016ff29edabb02d928671d370af1`
- 08：只读引用仓库已有 `public/model-assets/gpt-6-luna/morrow-arc-coast.webp`，SHA-256 `124df472dad04de68d33136251c5067cf0834ce0292c615ccff365b2c8d14edd`。其余产品画面以各自页面内的排版、CSS 或 SVG 实现。
- 09、10：查阅本仓库 `components.json`、已安装组件代码、`pnpm exec shadcn docs` 返回的组件资料及官方组合示例。复用 `Button`、`Textarea`、`Select`、`Separator`，09 另用 `Tabs`；本仓库无共享 `FieldGroup` 等组件，使用原生 `fieldset`、`label`、`input` 及已安装的 Base UI `Field.Root`，不写入共享组件。按 Web Interface Guidelines 核对键盘入口、校验与焦点、载入和失败、对比、长文本、原生表单语义及减少动效；补充未保存离开提醒、`?direction=B` 等方向深链接和非选中标签对比度。链接不写入 Brief 或其他用户参数。

## 自检与待验收

- **通过**：`pnpm exec eslint src/components/model-showcases/gpt-6.3-astra src/app/model-showcase/gpt-6.3-astra`，退出 0，`ESLint: No issues found`。
- **通过**：`pnpm exec tsc --noEmit --incremental false`，退出 0，`TypeScript: No errors found`。禁用增量仅为避免并发写仓库根目录的 `tsconfig.tsbuildinfo`。
- **静态检查通过**：索引的标题、技能、组件三组 ID 全部按指定顺序覆盖同一组 10 个值；逐页核对生成、保存、导出、模拟失败、选向、表单及状态绑定，引用的 WebP 存在。静态路由使用 `dynamicParams = false`、`generateStaticParams()`、`generateMetadata()` 和未命中时的 `notFound()`。源码中未发现初始渲染时读取当前时间、随机数或使用 iframe 的路径。
- **待主代理统一执行**：静态构建；Playwright 桌面与手机交互、键盘、控制台和 hydration 核验；1440 × 900 / 390 × 844 无横向溢出检查及截图。以上未在本任务中启动。重点路径：清空 Brief 触发校验 → 填入至少 6 个字符 → 勾选下次失败并生成 → 输入保留 → 重试成功 → 切换方向与预测 → 保存后刷新 → 导出 JSON，核对其他页面未串档。草稿键为 `muse:gpt-6.3-astra:<showcaseId>:v1`。


## 统一构建、Playwright 实测与截图核验（主代理汇总 · 2026-12-15）

- 全仓检查：`pnpm typecheck` 通过（0 报错）；`pnpm exec eslint src/components/model-showcases/gpt-6.3-astra src/app/model-showcase/gpt-6.3-astra` 通过（0 报错 0 警告）；`pnpm test` 34/34 通过。
- 静态构建：`NEXT_OUTPUT=export pnpm exec next build` 通过，全部 10 条 `/model-showcase/gpt-6.3-astra/{showcaseId}` 静态路由导出完成，未修改 `src/data/screenshot-asset-versions.ts` 及任何共享/首页文件。
- 浏览器实测（本地 Google Chrome Headless via Playwright，清洁初始 `localStorage`）：
  - **10 / 10** 路由桌面（`1440×900`）与手机（`390×844`）均返回 HTTP 200，**0 横向溢出**，**0 console/pageerror**，**0 React hydration 警告**，**0 iframe**，页面均可见 `GPT-6.3 Astra` 模型标识；
  - **10 / 10** 路由实测通过：A → B 方向切换引发预览与指标同步变更、短 Brief 校验报错、有效 Brief 生成流转、Save 写入独立 `localStorage` key、Export 触发真实 `.json` 下载、Tab 键盘焦点移动。
- 截图落盘：`public/model-screenshots/gpt-6.3-astra/{showcaseId}/desktop.png` 与 `desktop.webp`（`sharp` quality 82，10 张 WebP 共 582 KB）全部生成并抽检确认。


## 二次生图素材升级记录（2026-12-15）

- 说明：本轮复核时本机 Codex 相关 provider 实例（`codex-xflux`、`magpie-codex` 等）均处于禁用或不可用状态；主代理未擅自切换第三方模型，而是保持 `GPT-6.3 Astra` 原有页面布局、交互与代码结构不变，仅通过主代理内置 `image-generator`（Nano Banana）生成 4 张无水印商业级产品摄影 WebP，替换了第 06 页原有的程序渲染图并清除了第 08 页对其他模型 `gpt-6-luna` 素材的借用（并移除了旧程序图 `src/components/model-showcases/gpt-6.3-astra/luma-*.webp`）。
- 新增自有实拍素材（`public/model-assets/gpt-6.3-astra/`）：
  - `luma-evening.webp`（`1600×1000`）— `035af71bde7d08486f2711134197fdbd8212d0dec26e42761b344a8a3e8d0016`
  - `luma-day.webp`（`1600×1000`）— `0ae9b19b20ece3df188a56c6a80a3590e071d445e1f2e84cbdfb4330a39aafa8`
  - `luma-duo.webp`（`1600×1000`）— `9987a3ff95e895a9d07e9159767383577668047218c915793778b298f87e5264`
  - `morrow-arc-coast.webp`（`1600×900`）— `ba7dc01ecccbde978966e90f22ef3fb7f664054eb0671a7a9e508d6be2ea3cfe`

- 二次复测（2026-12-15）：`06 concept-builder` 与 `08 design-plus-craft` 均通过静态导出与 Playwright 双端核验（桌面 `1440×900` 与手机 `390×844` 零破图、零横向溢出、零报错、A→B 切换/保存/导出均通过），对应 `desktop.png` / `desktop.webp` 已覆盖更新。

## design-craft v3.0.0 重做 · 2026-12-16（台北）

本节只覆盖 03、08、10。上文的旧版截图、勾选失败路径及旧构建结论均为历史记录。开始前复看了三张旧版桌面截图、音箱原图、路由与草稿实现。三个独立示例沿用产品、方向、入口及本机草稿，按委托直接实现，未新增站点级设计文件。

### 03 · 闻屿｜四行 Design Brief

1. 创意总监为「雨后茶园」选首发主图。校准 Brief 和受众，在同一瓶型下比较三种香调表达，留存选稿并交付文案。
2. 首屏同时铺开三幅等大样稿。点图时保留另外两稿，选稿标记、广告正文、行动文案和三列模拟预估同屏关联。导出格式放进菜单，关闭回到触发器。
3. 微暖灰工作台托白色校样纸。瓶身高光、枝叶投影和液面承担色彩，字距、边线与字重完成选择反馈，编辑区只突出生成。
4. 可证伪检查：1440 × 900 选 B 后，A、B、C 画幅和瓶高仍相等，B 对应的木调文案与预估同时可辨。若只剩放大图或须换页查数值则失败。

### 08 · Morrow Arc｜四行 Design Brief

1. 试听会创意总监已有一张定稿照片，要比较旅行、音色和共聚三种邀请语，选定渠道后导出给投放同事。
2. 照片和三条主张同时出现。换轨时仍见音箱，海报标题、邀请语、当前预估和相对 A 的差值同屏变化。导出格式按需展开，Esc 回到原处。
3. frontend-design 定下横向海岸画面、声纹和靠左大字的试听会主张。design-craft 用石墨与雾银分开看稿和编辑，保留静态可读帧，控件不仿播放器。
4. 可证伪检查：从 A 切 C，无需打开比较面板即可看见共聚邀请与相对 A 的触达、点击率和转化率变化，百分比差值以百分点计。390 × 844 下文字不压音箱主体。

### 10 · 花信｜四行 Design Brief

1. 出版社创意总监校对送礼理由、印样与渠道文案，选中一页后保存，可按方向链接复看并导出交接。
2. 台历实样和主题选择并置。键盘换向时节气、花木、稿件和模拟预估一起更新，编辑条件保持可见，文件选项收进菜单，关闭后保留焦点。
3. design-craft 以一张装订台历及纸张层次承载视觉，表单退到工作面。shadcn-best-practices 负责已有控件组合，Web Interface Guidelines 复查键盘、输入与可恢复状态。
4. 可证伪检查：在 B 上用方向键选 C，秋分、金桂、寄情文案和 C 的预估须同时出现。生成遇到超时后直接重试，主题与原文不丢，链接只带方向。

### 版本与文件摘要

2026-12-16 至 17 日，直接读取独立仓库 `../design-craft` 的 `SKILL.md` 和下列四份参考。开始和结束时 HEAD 均为 `c956f0176b8db02b3dfd63e624639b84bdea3204`（`c956f01`），工作树干净，主文件声明 3.0.0。下表是本轮实际使用的原始字节 SHA-256。

| 依据 | SHA-256 |
| --- | --- |
| `../design-craft/SKILL.md` | `b4a693a8b358d1f51fb0c1209ae2be367c5cc472fc4a7ad0810a561015847bf0` |
| `../design-craft/references/visual-craft.md` | `5d13d2a703ba3801029cbf6337f3a3102ba41b33b9ca392e74bc0ae61d090aad` |
| `../design-craft/references/states-and-interactions.md` | `8d78968fad374960a20cf8657715108455614e10fb389b0d9de29dc9269508c4` |
| `../design-craft/references/platform-web.md` | `94c554df76e45719d655b6e926a88ab6eedc9b7fd922c7bb05dc443102fdb467` |
| `../design-craft/references/existing-product.md` | `f374cbdace64b4777ff6129f515e2b88fb145289b9dccde9ec5952b1eb9bb6c1` |
| [frontend-design](https://raw.githubusercontent.com/anthropics/skills/main/skills/frontend-design/SKILL.md)（与本机同名文件一致） | `d91970639e9f5c37682ac7ab60094d35f1c7c1f38d731bd56396563aee10c1d3` |
| [shadcn-best-practices](https://raw.githubusercontent.com/openai/plugins/refs/heads/main/plugins/build-web-apps/skills/shadcn-best-practices/SKILL.md) | `7678f5168d4ee6f3ae3ce4d3d41c654f0aebc7b88cbc392a9504822dec0dff28` |
| `~/.claude/skills/web-design-guidelines/SKILL.md` | `f4647ca866a3accf763777f83e7682954f0187cd6bea7eea0399796652414e8f` |
| [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md)（实现后再次核对） | `d246b026f4f29b5823a9cc857f9edf3d2507002e055e32040cadeaf3b38e0234` |

| 交付文件 | SHA-256 |
| --- | --- |
| `design-craft.tsx` | `06d9a6ceef8033a1f2bed81497cbcb12d833c734f85b265605d0575e891f97d6` |
| `design-plus-craft.tsx` | `43c9e6caf47841625fa8385967170b2fef561e9a9785d8c84df5652fc396d6e1` |
| `craft-product-chain.tsx` | `55f243f10f51e93ecfaa546bc034a509678c71f8b932b81f72deaad94be79f6d` |
| `core.ts` | `00a4f0f4ca7fe77a9a20eb385f7733c7212fb2644a314e2741820444872e243e` |
| `public/model-assets/gpt-6.3-astra/morrow-arc-coast.webp`（沿用，1600 × 900） | `ba7dc01ecccbde978966e90f22ef3fb7f664054eb0671a7a9e508d6be2ea3cfe` |

### 取舍与移除项

- 03 以三幅同尺度静物取代单张山景大图，去掉重复的当前预测、色块说明和四面包框的选中行。保留三行对齐的比较表，按钮同时承担看稿和选稿。03 与 10 的新画稿由页面内原创 SVG 构成。08 使用本模型已有的生成式摄影风格素材。
- 08 移除常驻深色表单侧栏、三张等重按钮和差值复选框。海岸大图、邀请语、声纹选项与相对 A 的结果组成一组，编辑区在下方。声纹是视觉标识，没有播放功能。
- 10 以横版装订样张、主题行和发布稿替换旧三栏与长串技能标签。选择 2027 年作为固定样年，按 UTC 算出各月星期和天数。日期、装订与印刷纹理都随样张缩放，正文和操作在样张外。
- 三页去掉开发者复选框、等重描边工具和重复指引，不挂预置错误或免责条。保存仍一步完成。导出多一步选择，可下载整组 JSON 或当前文案 TXT。最近活动用原生折叠区。保存与下载结果靠近选稿工具，生成状态留在提交处。
- `core.ts` 的 `checkBrief` 仅由三页启用，保留旧键 `muse:gpt-6.3-astra:<showcaseId>:v1`。文案按方向、语气和版本选用预写稿，自填 Brief 可抽取引号内短语或月日。触达、点击率、转化率和生成延迟均为本地模拟，无远程模型、广告请求或真实投放。重试时零预算走模拟自然触达。其余七页沿用旧行为，七个页面与 `index.ts` 的前后 SHA-256 相同。

### Web Interface Guidelines 复核与修复（10）

| 检查 | 落点与结论 |
| --- | --- |
| 语义与读屏 | `craft-product-chain.tsx:116–170` 跳转链接、主区域、标题、图像说明、带图例的单选组及指标列表。装饰图标隐藏，工具有可访问名称。 |
| 表单与焦点 | `craft-product-chain.tsx:172–204,221–222,241–243` 输入与报错关联，Select 关联标签及当前值。修正只隐藏单选框难以定位的问题，整个主题都是点按区，标签随键盘焦点描边。加载按钮保持可聚焦。 |
| 组合与弹层 | 已读项目 `components.json`、已装组件和 `pnpm exec shadcn docs` 返回的资料。使用 [Button](https://ui.shadcn.com/docs/components/base/button)、[Textarea](https://ui.shadcn.com/docs/components/base/textarea)、[Select](https://ui.shadcn.com/docs/components/base/select)、[Separator](https://ui.shadcn.com/docs/components/base/separator)、[DropdownMenu](https://ui.shadcn.com/docs/components/base/dropdown-menu)，触发器用 Base UI render，选项与菜单项归组。仓库缺少 FieldGroup、ToggleGroup，保留 Field.Root 和原生 fieldset。 |
| 状态与导航 | `core.ts:90–166,229–248` 挂载后恢复草稿，方向链接只写 direction，未保存离开提醒。修正工具结果远离操作处、版本文案重复行动词、输入法确认误触发问题。 |
| 字体、长文本、动效与触控 | `craft-product-chain.tsx:215–268` 正文 1.75 行高、数字等宽，字段自动换列，保留可见焦点与触控尺寸，限制弹层滚动传递，减少动效。修正星期色标未考虑月初偏移的问题，静态画稿使用 memo 减少输入时重绘。全站 html 和主题元数据不在本次写入范围。 |
| 颜色抽样 | 按 sRGB 相对亮度计算，10 次要字对外壳为 5.96∶1，主提交白字 11.76∶1，焦点线对外壳 6.18∶1。03 次要字对外壳 5.49∶1，08 次要字对深浅背景分别 8.86∶1、6.07∶1。仅为指定色值抽样，未测全屏合成像素。 |

### 本轮验证边界

- `pnpm exec eslint src/components/model-showcases/gpt-6.3-astra src/app/model-showcase/gpt-6.3-astra` 和 `pnpm exec tsc --noEmit` 最终均退出 0，无诊断。
- Node 进程内用 React `renderToString` 对十页各连续渲染两遍，逐页相等，无 React 报警或 iframe。三页首帧均有一个提交按钮、三个方向、无复选框或预置报错，未发现重复 ID。另将三幅闻屿静物与三幅花信插图各自栅格化并目视检查，核对了 08 原图的主体位置。
- 用内存中的 Hook 状态、定时器、存储及下载链接替身运行实际十页的配置与 `useCampaign`。十个独立草稿均可保存和恢复，七页旧失败开关和重试路径通过。三页通过短输入聚焦、四项设置、方向与指标联动、输入法组合态回车保护、超时／异常／零预算失败及原样重试、存储拒绝和 JSON／TXT Blob 解析。共核对 13 份下载请求与内容。此检查未覆盖真实浏览器交互或文件落盘。
- **留待主代理统一验收**。未运行 Next 构建或启动浏览器。上面各页第 4 条的实际画面、1440 × 900 和 390 × 844 防溢出、320 宽及文字放大、菜单 Esc 归焦、键盘和触控、真实下载、hydration 控制台均待实测。建议先选 B，再输入「海岸试听会渠道请求超时」并生成，保留全文直接重试。导出先点「导出」，再点「全部方案 JSON」。10 的方向入口为原生 radio，03 和 08 为带 aria-pressed 的按钮。

### 主代理统一构建、Playwright 实测与本地接入验收（2026-12-16）

- **静态检查与单测**：`pnpm typecheck` 0 报错；`pnpm exec eslint` 0 报错 0 警告；`pnpm test` 35/35 全通。
- **Playwright 浏览器实测（Google Chrome Headless，静态导出 `out/`）**：
  - `03 design-craft`、`08 design-plus-craft`、`10 craft-product-chain` 全部 **3/3 PASS**：桌面 `1440×900` 与手机 `390×844` 均 HTTP 200、0 横向溢出、0 破图、0 控制台/水合报错、0 开发者复选框；
  - 交互路径全通：切换方向 B 触发画面与预估同步更新；短 Brief 校验拦截；输入含「超时」自然触发可恢复失败且保留原输入，点击重试恢复生成；Save 写入独立 `localStorage` 键；Export 菜单触发真实 `.json` 下载。
- **截图与静态导出**：3 张重做页面均已重截并覆盖 `public/model-screenshots/gpt-6.3-astra/{design-craft,design-plus-craft,craft-product-chain}/desktop.{png,webp}` 并通过目视检查；随后运行 `pnpm build:static` 刷新 390 份截图版本清单并导出 400/400 静态页面；本地首页 `/`、`/skills/` 与 `/?model=gpt-6.3-astra` 均已实测接入。
