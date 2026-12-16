"use client"

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react"

export const MODEL_NAME = "Gemini 4 Neon"
export const MODEL_SLUG = "gemini-4-neon"

export type DirectionKey = "A" | "B" | "C"

export type AudienceOption =
  | "都市通勤轻科技人群"
  | "新锐设计师与内容创作者"
  | "高净值生活方式体验者"
  | "高校极客与早鸟尝鲜者"

export type ChannelOption =
  | "小红书 + 抖音短视频矩阵"
  | "微信公众号 + 视频号首销"
  | "B站深度测评 + 播客冠名"
  | "线下快闪 + 微博开屏联动"

export type ToneOption =
  | "克制高端 · 建筑感"
  | "鲜活锐利 · 街头社交"
  | "温暖人文 · 场景共鸣"
  | "先锋实验 · 科技叙事"

export type VisualStyleOption =
  | "冷调影棚光影"
  | "暖光胶片纪实"
  | "高反差海报拼贴"
  | "极简器物静物"

export interface CampaignInput {
  brief: string
  audience: AudienceOption
  channel: ChannelOption
  tone: ToneOption
  visualStyle: VisualStyleOption
}

export interface ForecastMetrics {
  reach: string
  reachRaw: number
  reachDelta: string
  ctr: string
  ctrRaw: number
  ctrDelta: string
  conversion: string
  conversionRaw: number
  conversionDelta: string
  confidence: string
  channelBreakdown: Array<{ label: string; share: number }>
  simulationNote: string
}

export interface CreativeDirection {
  key: DirectionKey
  code: string
  title: string
  angle: string
  headline: string
  subheadline: string
  tagline: string
  heroSceneTitle: string
  heroSceneDescription: string
  visualCues: string[]
  deliverables: {
    hook: string
    body: string
    cta: string
    format: string
    schedule: string
  }
  storyboard: Array<{ beat: string; visual: string; duration: string }>
  metrics: ForecastMetrics
}

export interface SavedCampaignRecord {
  id: string
  title: string
  savedAtLabel: string
  direction: DirectionKey
  audience: AudienceOption
  channel: ChannelOption
  tone: ToneOption
  visualStyle: VisualStyleOption
  brief: string
  reach: string
  ctr: string
  conversion: string
  revision: number
}

export type GenerationStatus = "idle" | "loading" | "success" | "error"

export const AUDIENCE_OPTIONS: AudienceOption[] = [
  "都市通勤轻科技人群",
  "新锐设计师与内容创作者",
  "高净值生活方式体验者",
  "高校极客与早鸟尝鲜者",
]

export const CHANNEL_OPTIONS: ChannelOption[] = [
  "小红书 + 抖音短视频矩阵",
  "微信公众号 + 视频号首销",
  "B站深度测评 + 播客冠名",
  "线下快闪 + 微博开屏联动",
]

export const TONE_OPTIONS: ToneOption[] = [
  "克制高端 · 建筑感",
  "鲜活锐利 · 街头社交",
  "温暖人文 · 场景共鸣",
  "先锋实验 · 科技叙事",
]

export const VISUAL_STYLE_OPTIONS: VisualStyleOption[] = [
  "冷调影棚光影",
  "暖光胶片纪实",
  "高反差海报拼贴",
  "极简器物静物",
]

export const DEFAULT_CAMPAIGN_INPUT: CampaignInput = {
  brief:
    "Lumen Air 3 开放式声学耳机春季新品发布：主打 6.8g 全天候无感佩戴、48 小时复合续航与城市通勤定向声场，面向一二线城市年轻科技与生活方式人群，4 月 18 日全渠道开启首发预售。",
  audience: "都市通勤轻科技人群",
  channel: "小红书 + 抖音短视频矩阵",
  tone: "克制高端 · 建筑感",
  visualStyle: "冷调影棚光影",
}

export const INITIAL_RECENT_CAMPAIGNS: SavedCampaignRecord[] = [
  {
    id: "seed-lumen-spring",
    title: "Lumen Air 3 · 城市静音舱首销",
    savedAtLabel: "04-14 16:40",
    direction: "A",
    audience: "都市通勤轻科技人群",
    channel: "小红书 + 抖音短视频矩阵",
    tone: "克制高端 · 建筑感",
    visualStyle: "冷调影棚光影",
    brief:
      "Lumen Air 3 开放式声学耳机春季新品发布：主打 6.8g 全天候无感佩戴、48 小时复合续航与城市通勤定向声场。",
    reach: "312.4万",
    ctr: "4.68%",
    conversion: "2.86%",
    revision: 1,
  },
  {
    id: "seed-solis-lamp",
    title: "Solis Desk One · 自然光谱桌面灯",
    savedAtLabel: "04-12 11:15",
    direction: "B",
    audience: "新锐设计师与内容创作者",
    channel: "B站深度测评 + 播客冠名",
    tone: "温暖人文 · 场景共鸣",
    visualStyle: "暖光胶片纪实",
    brief:
      "Solis Desk One 桌面自然光谱护眼灯新品发布，面向夜间伏案创作人群，强调 Ra98 显色与手势无极调光。",
    reach: "194.8万",
    ctr: "5.24%",
    conversion: "3.41%",
    revision: 1,
  },
  {
    id: "seed-kuro-brew",
    title: "Kuro Mini · 便携冷萃萃取机首发",
    savedAtLabel: "04-09 19:05",
    direction: "C",
    audience: "高净值生活方式体验者",
    channel: "线下快闪 + 微博开屏联动",
    tone: "鲜活锐利 · 街头社交",
    visualStyle: "极简器物静物",
    brief:
      "Kuro Mini 三分钟极速冷萃咖啡机初夏首发，主打铝合金一体机身与露营/办公双场景即萃体验。",
    reach: "248.2万",
    ctr: "4.15%",
    conversion: "2.58%",
    revision: 1,
  },
]

export function detectCampaignConstraintFailure(brief: string): string | null {
  const normalized = brief.trim()
  if (/无预算|零预算|0\s*预算|0\s*元预算/i.test(normalized)) {
    return "Brief 含「零预算」限制，当前付费渠道模型无法估算触达。"
  }
  if (/禁投|全网封禁|无法投放|禁止发布/i.test(normalized)) {
    return "Brief 含渠道禁投限制，所选投放矩阵暂无可用排期。"
  }
  if (/超时|网络异常|模拟失败|异常测试|通道中断/i.test(normalized)) {
    return "推演通道响应超时，草稿与当前选中方向已完整保留。"
  }
  return null
}

export function validateCampaignBrief(brief: string): string | null {
  const trimmed = brief.trim()
  if (!trimmed) {
    return "请输入新品发布 Brief（包含产品卖点、核心人群或发布节点）。"
  }
  if (trimmed.length < 12) {
    return "Brief 内容过短，请至少输入 12 个字符以生成可用的创意方向。"
  }
  if (trimmed.length > 500) {
    return "Brief 请控制在 500 字以内，保持核心主张聚焦。"
  }
  return null
}

function hashString(input: string): number {
  let hash = 2166136261
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return Math.abs(hash)
}

export function extractProductName(brief: string): string {
  const cleaned = brief.trim()
  if (!cleaned) return "Lumen Air 3"
  const colonIdx = cleaned.search(/[：:，,。]/)
  const head = colonIdx > 0 ? cleaned.slice(0, colonIdx) : cleaned.slice(0, 18)
  return head.length > 20 ? `${head.slice(0, 20)}…` : head
}

function formatReach(tenThousands: number): string {
  return `${tenThousands.toFixed(1)}万`
}

const AUDIENCE_MODIFIER: Record<
  AudienceOption,
  { reachFactor: number; ctrFactor: number; convFactor: number; insight: string }
> = {
  都市通勤轻科技人群: {
    reachFactor: 1.12,
    ctrFactor: 1.04,
    convFactor: 1.0,
    insight: "通勤地铁、步行换乘与开放办公区是核心种草触点",
  },
  新锐设计师与内容创作者: {
    reachFactor: 0.88,
    ctrFactor: 1.16,
    convFactor: 1.14,
    insight: "看重工业设计细节、佩戴轮廓与长时间剪辑舒适度",
  },
  高净值生活方式体验者: {
    reachFactor: 0.94,
    ctrFactor: 0.96,
    convFactor: 1.22,
    insight: "偏好材质质感、克制叙事与礼赠级开箱仪式",
  },
  高校极客与早鸟尝鲜者: {
    reachFactor: 1.06,
    ctrFactor: 1.18,
    convFactor: 0.94,
    insight: "重视声学参数实测、续航对比与首批权益稀缺感",
  },
}

const CHANNEL_MODIFIER: Record<
  ChannelOption,
  {
    reachFactor: number
    ctrFactor: number
    convFactor: number
    formatA: string
    formatB: string
    formatC: string
    breakdown: Array<{ label: string; share: number }>
  }
> = {
  "小红书 + 抖音短视频矩阵": {
    reachFactor: 1.18,
    ctrFactor: 1.08,
    convFactor: 0.98,
    formatA: "15s 质感开箱短视频 + 小红书首图对比图文",
    formatB: "30s 通勤第一视角 POV 剧情短片 + 评论区置顶链接",
    formatC: "高辨识度封面三联卡 + 达人同框挑战赛切片",
    breakdown: [
      { label: "抖音信息流", share: 48 },
      { label: "小红书种草", share: 34 },
      { label: "搜索回流", share: 18 },
    ],
  },
  "微信公众号 + 视频号首销": {
    reachFactor: 0.92,
    ctrFactor: 1.02,
    convFactor: 1.18,
    formatA: "深度长图文视觉专题 + 视频号预约直播间卡片",
    formatB: "创始人/声学工程师访谈短片 + 社群裂变海报",
    formatC: "首发权益对比长图 + 微信小店直达按钮",
    breakdown: [
      { label: "视频号直播", share: 42 },
      { label: "公众号长文", share: 36 },
      { label: "私域转发", share: 22 },
    ],
  },
  "B站深度测评 + 播客冠名": {
    reachFactor: 0.89,
    ctrFactor: 1.15,
    convFactor: 1.16,
    formatA: "8 分钟实验室声学横评 + 弹幕互动口令",
    formatB: "科技播客 60s 场景口播 + 听友专属预售通道",
    formatC: "工业设计拆解图鉴 + 置顶测评时间轴",
    breakdown: [
      { label: "B站中长视频", share: 54 },
      { label: "播客口播", share: 28 },
      { label: "蓝链直购", share: 18 },
    ],
  },
  "线下快闪 + 微博开屏联动": {
    reachFactor: 1.24,
    ctrFactor: 0.95,
    convFactor: 1.04,
    formatA: "微博动态开屏 5s 视觉大片 + 城市快闪预约码",
    formatB: "线下声学体验亭打卡指南 + 话题热搜九宫格",
    formatC: "建筑投影装置预告海报 + 当日限定周边兑换",
    breakdown: [
      { label: "微博开屏", share: 46 },
      { label: "线下快闪", share: 31 },
      { label: "UGC二创", share: 23 },
    ],
  },
}

const TONE_CUE: Record<ToneOption, { voice: string; ctaStyle: string }> = {
  "克制高端 · 建筑感": {
    voice: "冷静、短句、留白，以材质与物理声学事实替代夸张形容词",
    ctaStyle: "立即预约首发席位",
  },
  "鲜活锐利 · 街头社交": {
    voice: "快节奏、强反问与强记忆点口号，适合前 3 秒抓停",
    ctaStyle: "抢先锁定早鸟配色",
  },
  "温暖人文 · 场景共鸣": {
    voice: "贴近日常呼吸与听觉松弛感，用具体生活瞬间建立信任",
    ctaStyle: "开启你的轻盈聆听体验",
  },
  "先锋实验 · 科技叙事": {
    voice: "突出结构创新、声场定向与未来器物秩序感",
    ctaStyle: "进入声学实验室预购",
  },
}

export interface DirectionVisualAsset {
  src: string
  width: number
  height: number
  alt: string
  plateCode: string
  lightingNote: string
  objectPosition: string
}

export const DIRECTION_VISUAL_ASSETS: Record<DirectionKey, DirectionVisualAsset> = {
  A: {
    src: "/model-assets/gemini-4-neon/lumen-studio-a.webp",
    width: 1400,
    height: 900,
    alt: "Lumen Air 3 开放式声学耳机棚拍微距：磨砂钛银声学腔体与浅灰硅胶开放式耳挂置于深色玄武岩石材台面",
    plateCode: "PLATE 01 · STUDIO MACRO",
    lightingNote: "玄武岩台面 · 90mm 微距硬朗轮廓逆光",
    objectPosition: "object-[68%_52%]",
  },
  B: {
    src: "/model-assets/gemini-4-neon/lumen-commute-b.webp",
    width: 1400,
    height: 900,
    alt: "Lumen Air 3 城市晨光通勤佩戴实拍：创意工作者立于落地玻璃幕墙旁，耳廓自然佩戴磨砂钛银开放式耳机",
    plateCode: "PLATE 02 · MORNING COMMUTE",
    lightingNote: "落地玻璃晨光 · 35mm f/2.0 纪实浅景深",
    objectPosition: "object-[66%_26%]",
  },
  C: {
    src: "/model-assets/gemini-4-neon/lumen-contrast-c.webp",
    width: 1400,
    height: 900,
    alt: "Lumen Air 3 极轻物理反差静物：极简黑铝黄铜精密天平左右托盘分别托起纯白羽毛与单只钛银开放式耳机",
    plateCode: "PLATE 03 · WEIGHT EQUILIBRIUM",
    lightingNote: "极简黄铜天平 · 纯白羽毛与 6.8g 物理反差",
    objectPosition: "object-[64%_50%]",
  },
}

export const VISUAL_STYLE_PHOTO_FILTER: Record<VisualStyleOption, string> = {
  冷调影棚光影: "none",
  暖光胶片纪实: "sepia(0.09) saturate(1.06) contrast(0.98) brightness(1.02)",
  高反差海报拼贴: "contrast(1.1) saturate(1.08)",
  极简器物静物: "saturate(0.84) contrast(1.03) brightness(1.02)",
}

const VISUAL_STYLE_CUES: Record<VisualStyleOption, string[]> = {
  冷调影棚光影: ["硬朗轮廓逆光", "冷灰拉丝金属反射", "高精度微距声孔细节"],
  暖光胶片纪实: ["35mm 午后窗边柔光", "轻颗粒通勤街景", "低饱和肤色与织物纹理"],
  高反差海报拼贴: ["超大字号几何裁切", "撞色荧光标贴", "多景别分屏节奏"],
  极简器物静物: ["石膏与原木静物台", "1:1 居中悬浮留白", "克制阴影落差"],
}

export function buildCreativeDirections(
  input: CampaignInput,
  revision: number
): Record<DirectionKey, CreativeDirection> {
  const product = extractProductName(input.brief)
  const seed = hashString(
    `${input.brief}|${input.audience}|${input.channel}|${input.tone}|${input.visualStyle}|${revision}`
  )
  const aud = AUDIENCE_MODIFIER[input.audience]
  const ch = CHANNEL_MODIFIER[input.channel]
  const toneInfo = TONE_CUE[input.tone]
  const cues = VISUAL_STYLE_CUES[input.visualStyle]
  const jitter = ((seed % 15) - 7) * 0.01 // deterministic -0.07 .. +0.07
  const revBoost = Math.min(revision - 1, 5) * 0.025

  const makeMetrics = (
    baseReach: number,
    baseCtr: number,
    baseConv: number,
    deltaReach: string,
    deltaCtr: string,
    deltaConv: string,
    confidence: string
  ): ForecastMetrics => {
    const reachVal = Math.max(
      68,
      baseReach * aud.reachFactor * ch.reachFactor * (1 + jitter + revBoost)
    )
    const ctrVal = Math.max(
      1.8,
      baseCtr * aud.ctrFactor * ch.ctrFactor * (1 + jitter * 0.8 + revBoost * 0.6)
    )
    const convVal = Math.max(
      1.1,
      baseConv * aud.convFactor * ch.convFactor * (1 + jitter * 0.5 + revBoost * 0.7)
    )
    return {
      reach: formatReach(reachVal),
      reachRaw: Number(reachVal.toFixed(1)),
      reachDelta: deltaReach,
      ctr: `${ctrVal.toFixed(2)}%`,
      ctrRaw: Number(ctrVal.toFixed(2)),
      ctrDelta: deltaCtr,
      conversion: `${convVal.toFixed(2)}%`,
      conversionRaw: Number(convVal.toFixed(2)),
      conversionDelta: deltaConv,
      confidence,
      channelBreakdown: ch.breakdown,
      simulationNote: "模拟预测数据（基于渠道权重与受众系数估算，非真实投放回传）",
    }
  }

  const revTag = revision > 1 ? ` · 第 ${revision} 轮推演` : ""

  const dirA: CreativeDirection = {
    key: "A",
    code: "DIR-A",
    title: "器物感官 · 无感声场",
    angle: "工业设计质感 × 核心硬件突破",
    headline: `把喧嚣留在耳外，把声场戴在空气里`,
    subheadline: `${product} 以 6.8g 悬浮弧度与定向声学结构，为「${input.audience}」重塑全天候轻盈聆听体验。`,
    tagline: `轻若无物，声临其境${revTag}`,
    heroSceneTitle: `主视觉分镜：${input.visualStyle} · 悬浮器物微距`,
    heroSceneDescription: `以${cues[0]}勾勒机身曲率，画面左侧保持大面积呼吸留白承载主标题，右侧放大开放式出音孔与重量数字「6.8g」，用视觉密度差直接锚定高端工业质感。`,
    visualCues: [...cues, "6.8g 物理重量实测标注"],
    deliverables: {
      hook: "“戴满 8 小时后，你唯一记得的只有音乐本身。”",
      body: `面向${input.audience}，围绕${aud.insight}展开三段式叙事：开篇 3 秒给出佩戴重量与耳廓贴合微距，中段对比地铁人声与定向声场清晰度，尾段突出 48 小时续航与首发礼盒权益。语言风格坚持${toneInfo.voice}。`,
      cta: toneInfo.ctaStyle,
      format: ch.formatA,
      schedule: "T-7 预热悬念 → T-3 质感测评解锁 → 04.18 10:00 全渠道首发",
    },
    storyboard: [
      { beat: "01 视觉抓停", visual: `${cues[0]}下的耳挂悬浮旋转特写`, duration: "0–3s" },
      { beat: "02 痛点反转", visual: "传统入耳压迫感与 6.8g 开放式对比", duration: "3–9s" },
      { beat: "03 权益收口", visual: "48h 续航标尺与 04.18 首发预约卡", duration: "9–15s" },
    ],
    metrics: makeMetrics(
      274,
      4.45,
      2.82,
      "+14.2% 较品类均值",
      "+0.64pp 预估",
      "+0.38pp 预估",
      "高置信 · 均衡拉新与品牌溢价"
    ),
  }

  const dirB: CreativeDirection = {
    key: "B",
    code: "DIR-B",
    title: "通勤实景 · 听觉松弛",
    angle: "高频生活场景 × 第一视角共鸣",
    headline: `从早班地铁到深夜归途，双耳始终保持清醒自由`,
    subheadline: `听清报站与交谈，同时独享私人音乐厅——专为「${input.audience}」打磨的开放式通勤声学方案。`,
    tagline: `不断联世界，也不妥协音质${revTag}`,
    heroSceneTitle: `主视觉分镜：${input.visualStyle} · 城市晨光通勤现场`,
    heroSceneDescription: `镜头贴近城市玻璃幕墙与早高峰站台，通过浅景深突出佩戴者侧颜与自然神态；画面以双语时间轴标记「08:15 地铁 / 14:30 会议 / 21:00 夜跑」，强化全天 48 小时不断电陪伴。`,
    visualCues: [cues[1], "早中晚三时段场景切片", "自然环境音波形叠印", "真实人声不漏音演示"],
    deliverables: {
      hook: "“为什么换上开放式之后，我再也没摘过耳机？”",
      body: `切入${input.audience}最熟悉的三个高频时刻（通勤、协作、夜跑），以真实收音对比解决“开放式是否漏音”的疑虑，配合${input.channel}的评论区互动提问引导收藏转发。基调遵循${toneInfo.voice}。`,
      cta: `${toneInfo.ctaStyle} · 享 7 天无理由试听`,
      format: ch.formatB,
      schedule: "T-5 场景痛点种草 → T-1 实测答疑直播 → 04.18 限时首发加赠",
    },
    storyboard: [
      { beat: "01 场景代入", visual: "早高峰站台第一视角佩戴瞬间", duration: "0–5s" },
      { beat: "02 疑虑打消", visual: "办公桌旁 30cm 实测定向声场防漏音", duration: "5–18s" },
      { beat: "03 行动号召", visual: "三配色上耳实拍与首发直达入口", duration: "18–30s" },
    ],
    metrics: makeMetrics(
      242,
      5.12,
      3.34,
      "+8.6% 较品类均值",
      "+1.28pp 预估",
      "+0.89pp 预估",
      "高置信 · 最高转化效率方向"
    ),
  }

  const dirC: CreativeDirection = {
    key: "C",
    code: "DIR-C",
    title: "话题破圈 · 反差实验",
    angle: "强记忆视觉符号 × 社交裂变传播",
    headline: `6.8 克有多轻？比一张登机牌更轻，却装下 48 小时声浪`,
    subheadline: `用极致物理反差制造首图记忆锚点，在「${input.channel}」引爆关于「${product}」的对比讨论与二创传播。`,
    tagline: `轻到忘记存在，响到自带主场${revTag}`,
    heroSceneTitle: `主视觉分镜：${input.visualStyle} · 物理天平反差海报`,
    heroSceneDescription: `构图采用极强张力的物理对比：精密天平一端放置耳机，另一端放置羽毛或纸质登机牌，结合醒目大数字「6.8g / 48H」与荧光实验标签，确保在信息流缩略图中 0.5 秒被识别。`,
    visualCues: [cues[2], "天平称重视觉锚点", "超大比例数据字体", "强记忆裂变话题签"],
    deliverables: {
      hook: "“我们拿电子天平称了 5 副旗舰耳机，结果最轻的居然续航最长。”",
      body: `以可视化对比实验作为${input.channel}的破圈钩子，精准触发${input.audience}的转发欲与评论区参数辩论，同步释放首发早鸟盲盒色与联名收纳包制造紧迫感。语气采用${toneInfo.voice}。`,
      cta: `${toneInfo.ctaStyle} · 解锁早鸟限定色`,
      format: ch.formatC,
      schedule: "T-4 视觉悬念海报刷屏 → T-2 称重挑战赛 → 04.18 爆款冲榜",
    },
    storyboard: [
      { beat: "01 反差奇观", visual: "精密电子秤读数跳停 6.8g 特写", duration: "0–3s" },
      { beat: "02 数据连击", visual: "48h 续航与定向声场快切节奏", duration: "3–10s" },
      { beat: "03 社交裂变", visual: "早鸟配色票选贴纸与预售倒计时", duration: "10–15s" },
    ],
    metrics: makeMetrics(
      348,
      4.78,
      2.46,
      "+29.5% 较品类均值",
      "+0.92pp 预估",
      "+0.12pp 预估",
      "中高置信 · 爆发曝光首选方向"
    ),
  }

  return { A: dirA, B: dirB, C: dirC }
}

// LocalStorage external store with referentially stable snapshots (hydration-safe, no setState-in-effect)
const storageListeners = new Map<string, Set<() => void>>()
const storageCache = new Map<string, { raw: string | null; parsed: SavedCampaignRecord[] }>()

function emitStorageChange(key: string) {
  const listeners = storageListeners.get(key)
  if (!listeners) return
  listeners.forEach((fn) => fn())
}

function readRecordsFromStorage(
  key: string,
  fallback: SavedCampaignRecord[]
): SavedCampaignRecord[] {
  if (typeof window === "undefined") {
    return fallback
  }
  try {
    const raw = window.localStorage.getItem(key)
    const cached = storageCache.get(key)
    if (cached && cached.raw === raw) {
      return cached.parsed
    }
    if (!raw) {
      storageCache.set(key, { raw: null, parsed: fallback })
      return fallback
    }
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed)) {
      const valid = parsed.filter(
        (item): item is SavedCampaignRecord =>
          Boolean(item && typeof item.id === "string" && typeof item.brief === "string")
      )
      const result = valid.length > 0 ? valid : fallback
      storageCache.set(key, { raw, parsed: result })
      return result
    }
  } catch {
    // ignore storage parse failures
  }
  storageCache.set(key, { raw: null, parsed: fallback })
  return fallback
}

function writeRecordsToStorage(key: string, records: SavedCampaignRecord[]) {
  if (typeof window === "undefined") return
  try {
    const raw = JSON.stringify(records)
    window.localStorage.setItem(key, raw)
    storageCache.set(key, { raw, parsed: records })
    emitStorageChange(key)
  } catch {
    // ignore quota errors
  }
}

export function useSavedCampaigns(storageKey: string) {
  const subscribe = useCallback(
    (callback: () => void) => {
      let set = storageListeners.get(storageKey)
      if (!set) {
        set = new Set()
        storageListeners.set(storageKey, set)
      }
      set.add(callback)

      const onStorage = (event: StorageEvent) => {
        if (event.key === storageKey) {
          storageCache.delete(storageKey)
          callback()
        }
      }
      window.addEventListener("storage", onStorage)

      return () => {
        set?.delete(callback)
        window.removeEventListener("storage", onStorage)
      }
    },
    [storageKey]
  )

  const getSnapshot = useCallback(
    () => readRecordsFromStorage(storageKey, INITIAL_RECENT_CAMPAIGNS),
    [storageKey]
  )

  const getServerSnapshot = useCallback(() => INITIAL_RECENT_CAMPAIGNS, [])

  const records = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const saveRecord = useCallback(
    (record: SavedCampaignRecord) => {
      const current = readRecordsFromStorage(storageKey, INITIAL_RECENT_CAMPAIGNS)
      const next = [record, ...current.filter((item) => item.id !== record.id)].slice(0, 8)
      writeRecordsToStorage(storageKey, next)
    },
    [storageKey]
  )

  const removeRecord = useCallback(
    (id: string) => {
      const current = readRecordsFromStorage(storageKey, INITIAL_RECENT_CAMPAIGNS)
      const next = current.filter((item) => item.id !== id)
      writeRecordsToStorage(storageKey, next)
    },
    [storageKey]
  )

  return { records, saveRecord, removeRecord }
}

export function formatClientTimestamp(): string {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  const hours = String(now.getHours()).padStart(2, "0")
  const minutes = String(now.getMinutes()).padStart(2, "0")
  return `${month}-${day} ${hours}:${minutes}`
}

export function exportCampaignFile(params: {
  showcaseId: string
  skillCombo: string
  input: CampaignInput
  direction: CreativeDirection
  revision: number
  format?: "md" | "json"
}) {
  const { showcaseId, skillCombo, input, direction, revision, format = "md" } = params
  const filename = `muse-${MODEL_SLUG}-${showcaseId}-dir-${direction.key.toLowerCase()}-r${revision}.${format}`

  let content: string
  let mime: string

  if (format === "json") {
    content = JSON.stringify(
      {
        studio: "Muse · AI Campaign Studio",
        model: MODEL_NAME,
        showcaseId,
        skillCombo,
        revision,
        input,
        selectedDirection: direction,
      },
      null,
      2
    )
    mime = "application/json;charset=utf-8"
  } else {
    content = [
      `# Muse · AI Campaign Studio 营销活动提案`,
      ``,
      `- 生成模型：${MODEL_NAME}`,
      `- 技能组合：${skillCombo}`,
      `- 方案版本：方向 ${direction.key}（${direction.title}）· 第 ${revision} 轮`,
      ``,
      `## 一、Brief 与投放设定`,
      `- Brief：${input.brief}`,
      `- 目标受众：${input.audience}`,
      `- 核心渠道：${input.channel}`,
      `- 传播语气：${input.tone}`,
      `- 视觉风格：${input.visualStyle}`,
      ``,
      `## 二、核心创意内容`,
      `- 主标题：${direction.headline}`,
      `- 副标题：${direction.subheadline}`,
      `- 核心口号：${direction.tagline}`,
      `- 主视觉场景：${direction.heroSceneTitle}`,
      `- 视觉描述：${direction.heroSceneDescription}`,
      `- 开篇钩子：${direction.deliverables.hook}`,
      `- 正文策略：${direction.deliverables.body}`,
      `- 行动号召：${direction.deliverables.cta}`,
      `- 交付形态：${direction.deliverables.format}`,
      `- 节奏排期：${direction.deliverables.schedule}`,
      ``,
      `## 三、模拟预测指标（非真实投放数据）`,
      `- Reach（预估触达）：${direction.metrics.reach}（${direction.metrics.reachDelta}）`,
      `- CTR（预估点击率）：${direction.metrics.ctr}（${direction.metrics.ctrDelta}）`,
      `- Conversion（预估转化率）：${direction.metrics.conversion}（${direction.metrics.conversionDelta}）`,
      `- 置信评估：${direction.metrics.confidence}`,
      `- 说明：${direction.metrics.simulationNote}`,
    ].join("\n")
    mime = "text/markdown;charset=utf-8"
  }

  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  return filename
}

export interface MuseStudioControllerOptions {
  showcaseId: string
  skillCombo: string
  initialDirection?: DirectionKey
  initialInput?: Partial<CampaignInput>
  naturalFailureDetection?: boolean
}

export function useMuseStudioController(options: MuseStudioControllerOptions) {
  const {
    showcaseId,
    skillCombo,
    initialDirection = "A",
    initialInput,
    naturalFailureDetection = false,
  } = options
  const storageKey = `muse:${MODEL_SLUG}:${showcaseId}:v1`

  const [input, setInput] = useState<CampaignInput>(() => ({
    ...DEFAULT_CAMPAIGN_INPUT,
    ...initialInput,
  }))
  const [appliedInput, setAppliedInput] = useState<CampaignInput>(() => ({
    ...DEFAULT_CAMPAIGN_INPUT,
    ...initialInput,
  }))
  const [activeDirection, setActiveDirection] = useState<DirectionKey>(initialDirection)
  const [revision, setRevision] = useState<number>(1)
  const [status, setStatus] = useState<GenerationStatus>("idle")
  const [validationError, setValidationError] = useState<string | null>(null)
  const [generationError, setGenerationError] = useState<string | null>(null)
  const [simulateFailure, setSimulateFailure] = useState<boolean>(false)
  const [actionFeedback, setActionFeedback] = useState<string | null>(null)

  const timerRef = useRef<number | null>(null)
  const feedbackTimerRef = useRef<number | null>(null)
  const requestIdRef = useRef<number>(0)

  const { records, saveRecord, removeRecord } = useSavedCampaigns(storageKey)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      if (feedbackTimerRef.current !== null) window.clearTimeout(feedbackTimerRef.current)
    }
  }, [])

  const showFeedback = useCallback((message: string) => {
    setActionFeedback(message)
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current)
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      setActionFeedback(null)
    }, 3600)
  }, [])

  const directions = buildCreativeDirections(appliedInput, revision)
  const currentDirection = directions[activeDirection]

  const updateField = useCallback(
    <K extends keyof CampaignInput>(field: K, value: CampaignInput[K]) => {
      setInput((prev) => ({ ...prev, [field]: value }))
      if (field === "brief") {
        setValidationError(null)
        if (naturalFailureDetection) {
          setGenerationError(null)
        }
      }
      if (field !== "brief") {
        setAppliedInput((prev) => ({ ...prev, [field]: value }))
      }
    },
    [naturalFailureDetection]
  )

  const runGenerate = useCallback(
    (forceSuccess?: boolean) => {
      const err = validateCampaignBrief(input.brief)
      if (err) {
        setValidationError(err)
        setGenerationError(null)
        return false
      }

      setValidationError(null)
      setGenerationError(null)
      setStatus("loading")

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }

      requestIdRef.current += 1
      const currentRequestId = requestIdRef.current
      const snapshotInput = { ...input }

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const delay = prefersReduced ? 160 : 540
      const naturalReason =
        naturalFailureDetection && forceSuccess !== true
          ? detectCampaignConstraintFailure(snapshotInput.brief)
          : null
      const shouldFail =
        forceSuccess === true ? false : Boolean(naturalReason) || simulateFailure

      timerRef.current = window.setTimeout(() => {
        if (requestIdRef.current !== currentRequestId) return
        if (shouldFail) {
          setStatus("error")
          setGenerationError(
            naturalReason ??
              "模拟生成通道超时（已保留当前 Brief 与全部参数设置，可直接点击重试）。"
          )
          return
        }
        setAppliedInput(snapshotInput)
        setRevision((prev) => prev + 1)
        setStatus("success")
        showFeedback("已同步最新 Brief，更新 A / B / C 三套方向。")
      }, delay)

      return true
    },
    [input, naturalFailureDetection, simulateFailure, showFeedback]
  )

  const retryGenerate = useCallback(() => {
    setSimulateFailure(false)
    runGenerate(true)
  }, [runGenerate])

  const resetDraft = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }
    requestIdRef.current += 1
    const defaults: CampaignInput = {
      ...DEFAULT_CAMPAIGN_INPUT,
      ...initialInput,
    }
    setInput(defaults)
    setAppliedInput(defaults)
    setActiveDirection(initialDirection)
    setRevision(1)
    setValidationError(null)
    setGenerationError(null)
    setStatus("idle")
    showFeedback("已恢复默认 Lumen Air 3 初始方案。")
  }, [initialDirection, initialInput, showFeedback])

  const handleSave = useCallback(() => {
    const err = validateCampaignBrief(input.brief)
    if (err) {
      setValidationError(err)
      return false
    }
    const nowLabel = formatClientTimestamp()
    const product = extractProductName(input.brief)
    const id = `saved-${Date.now()}-${activeDirection}`
    const record: SavedCampaignRecord = {
      id,
      title: `${product} · 方向 ${activeDirection}`,
      savedAtLabel: nowLabel,
      direction: activeDirection,
      audience: input.audience,
      channel: input.channel,
      tone: input.tone,
      visualStyle: input.visualStyle,
      brief: input.brief.trim(),
      reach: currentDirection.metrics.reach,
      ctr: currentDirection.metrics.ctr,
      conversion: currentDirection.metrics.conversion,
      revision,
    }
    saveRecord(record)
    showFeedback(`已将「${record.title}」保存至本页本地记录。`)
    return true
  }, [activeDirection, currentDirection, input, revision, saveRecord, showFeedback])

  const handleExport = useCallback(
    (format: "md" | "json" = "md") => {
      const filename = exportCampaignFile({
        showcaseId,
        skillCombo,
        input: appliedInput,
        direction: currentDirection,
        revision,
        format,
      })
      showFeedback(`已导出提案文件：${filename}`)
      return filename
    },
    [appliedInput, currentDirection, revision, showcaseId, showFeedback, skillCombo]
  )

  const loadRecord = useCallback(
    (record: SavedCampaignRecord) => {
      const nextInput: CampaignInput = {
        brief: record.brief,
        audience: record.audience,
        channel: record.channel,
        tone: record.tone,
        visualStyle: record.visualStyle,
      }
      setInput(nextInput)
      setAppliedInput(nextInput)
      setActiveDirection(record.direction)
      setRevision(record.revision)
      setValidationError(null)
      setGenerationError(null)
      setStatus("idle")
      showFeedback(`已载入历史方案「${record.title}」。`)
    },
    [showFeedback]
  )

  const restoreRecord = useCallback(
    (record: SavedCampaignRecord) => {
      saveRecord(record)
      showFeedback(`已恢复历史记录「${record.title}」。`)
    },
    [saveRecord, showFeedback]
  )

  return {
    input,
    appliedInput,
    activeDirection,
    setActiveDirection,
    revision,
    status,
    validationError,
    generationError,
    simulateFailure,
    setSimulateFailure,
    actionFeedback,
    directions,
    currentDirection,
    records,
    updateField,
    runGenerate,
    retryGenerate,
    handleSave,
    handleExport,
    loadRecord,
    removeRecord,
    restoreRecord,
    resetDraft,
  }
}
