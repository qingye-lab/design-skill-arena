"use client"

import { useEffect, useRef } from "react"
import type { CSSProperties } from "react"
import { Sora } from "next/font/google"
import { AlertCircle, CheckCircle2, CircleDashed, Download, LoaderCircle, RotateCcw, Save } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

import { BRIEF_MAX, CONTROL_KEYS, CONTROL_LABELS, VARIANT_IDS, useStudio, type Studio, type StudioSpec, type VariantId } from "./core"

/*
 * craft-product-chain = design-craft (decisions, flows, Chinese type) -> shadcn-best-practices
 * (composition) -> web-interface-guidelines (audit of the finished code; findings in PROVENANCE.md).
 *
 * design-craft: this surface is about doing, not just comparing, so the centre is the creative and the
 *   thing that leads the eye next is the state of the work. A left rail names the four steps (Brief,
 *   Generate, Save, Export) with a plain-words state for each: not yet / in progress / failed with input
 *   kept / done / out of date. Pending, confirmed and "settings changed since" are different words.
 *   The preview is a sunrise (the product is a sunrise lamp): sun height encodes the direction's mood,
 *   not data. Chinese: 1.75 leading, balanced headlines, no tracking on Han characters, units with
 *   non-breaking spaces. Forecast is transposed (rows = metrics, columns = directions) so each metric
 *   is read across the same row on one scale.
 * shadcn: composed from components/ui (Card, Tabs, Select, Textarea, Button, Badge, Progress, Skeleton,
 *   Separator, Table) with semantic tokens re-themed on the page root; no file under components/ui changed.
 */

const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", variable: "--cpc-num" })
const CJK = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",system-ui,sans-serif'

const THEME = {
  "--background": "#F2EEF1",
  "--foreground": "#22171F",
  "--card": "#FFFFFF",
  "--card-foreground": "#22171F",
  "--popover": "#FFFFFF",
  "--popover-foreground": "#22171F",
  "--primary": "#4A2145",
  "--primary-foreground": "#FFFFFF",
  "--secondary": "#EAE3E8",
  "--secondary-foreground": "#3A2037",
  "--muted": "#EFE9ED",
  "--muted-foreground": "#645560",
  "--accent": "#F7DFA8",
  "--accent-foreground": "#4A2E00",
  "--border": "#DDD2DA",
  "--input": "#BBA9B5",
  "--ring": "#A8660F",
  "--destructive": "#B3261E",
  "--radius": "0.875rem",
  colorScheme: "light",
} as CSSProperties

const spec: StudioSpec = {
  showcaseId: "craft-product-chain",
  product: "晨曦 日出唤醒灯",
  tagline: "用 30 分钟的渐亮，代替一声闹铃",
  launch: "3 月 25 日发售",
  brief:
    "「晨曦」是一盏日出唤醒灯：起床前 30 分钟从 1 勒克斯渐亮到 250 勒克斯，色温从 1800K 升到 4500K，模拟日出；内置 8 种自然白噪音，触摸贪睡，USB-C 供电。3 月 25 日发售，459 元。想让起床这件事，从被吵醒变成被唤醒。",
  audiences: [
    { id: "shift", label: "轮班与早起上班族", hint: "天亮前出门", size: 330000, lift: { ctr: 1.08, conversion: 1.18 } },
    { id: "sleepy", label: "起床困难户", hint: "闹钟按掉三次", size: 520000, lift: { ctr: 1.12, conversion: 0.98 } },
    { id: "parents", label: "有婴幼儿的家长", hint: "作息难规律", size: 180000, lift: { ctr: 1, conversion: 1.2 } },
  ],
  variants: [
    {
      id: "A",
      name: "被唤醒，不是被吵醒",
      strategy: "功能理性：渐亮、白噪音、触摸贪睡",
      kicker: "3 月 25 日发售",
      headline: "起床，不该从一声尖叫开始。",
      body: "起床前 30 分钟，光从 1 勒克斯慢慢升到 250 勒克斯，色温从 1800K 升到 4500K。{audience}醒来的第一秒，心跳不必再加速。",
      cta: "3 月 25 日发售，459 元",
      proof: ["30 分钟渐亮，模拟日出", "8 种自然白噪音", "触摸贪睡，USB-C 供电"],
      lift: {},
    },
    {
      id: "B",
      name: "冬天的早晨",
      strategy: "季节场景：天还黑着的 7 点",
      kicker: "冬季首发",
      headline: "冬天 7 点还是黑的，让灯先醒。",
      body: "北方的冬天，起床时窗外还是夜里。让灯先亮起来，身体自己会跟上。在{channel}留下你的起床时间，抽冬季首发礼盒。",
      cta: "留下起床时间",
      proof: ["工作日与周末两套时间", "断电自动保存设置", "首批 5,000 台附定制灯罩"],
      lift: { reach: 1.2, ctr: 1.13, conversion: 0.88 },
    },
    {
      id: "C",
      name: "给家人的安心",
      strategy: "亲子场景：作息与夜灯",
      kicker: "亲子作息方案",
      headline: "孩子睡得好，大人才能睡得好。",
      body: "夜灯模式最低 0.5 勒克斯，不刺眼；日出模式陪孩子建立作息。{tone}的礼物，送给刚做爸妈的朋友。",
      cta: "查看亲子作息方案",
      proof: ["夜灯模式最低 0.5 勒克斯", "亲子作息模板 3 套", "儿童安全材质，已通过检测"],
      lift: { reach: 0.84, ctr: 0.95, conversion: 1.3 },
    },
  ],
  recent: ["Brief 已导入：晨曦日出唤醒灯", "光照曲线与色温参数已整理", "渠道排期草稿：小红书与微信"],
}

const SUN: Record<VariantId, number> = { A: 128, B: 176, C: 96 }

const nf = new Intl.NumberFormat("zh-CN")
const compact = new Intl.NumberFormat("zh-CN", { notation: "compact", maximumFractionDigits: 1 })
const pct = new Intl.NumberFormat("zh-CN", { style: "percent", minimumFractionDigits: 2, maximumFractionDigits: 2 })
const delta = new Intl.NumberFormat("zh-CN", { style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: "exceptZero" })

type StepState = { title: string; state: string; tone: "todo" | "doing" | "done" | "bad" | "stale"; hint: string }

function steps(m: Studio): StepState[] {
  const exported = m.log.some((e) => e.kind === "export")
  return [
    m.briefError
      ? { title: "Brief", state: "需要修改", tone: "bad", hint: "按提示补全后再生成" }
      : m.briefIssue
        ? { title: "Brief", state: "待检查", tone: "todo", hint: "写完 Brief，离开输入框时检查" }
        : { title: "Brief", state: "已通过校验", tone: "done", hint: "可以生成" },
    m.loading
      ? { title: "Generate", state: `进行中，第 ${m.stage + 1} 步，共 ${m.stages.length} 步`, tone: "doing", hint: "上一稿继续显示，写完后替换" }
      : m.phase === "error"
        ? { title: "Generate", state: "失败，输入已保留", tone: "bad", hint: "点击「重试」，当前仍是第 " + m.run + " 稿" }
        : m.run === 0
          ? { title: "Generate", state: "尚未运行", tone: "todo", hint: "点击 Generate 生成第 1 稿" }
          : m.stale
            ? { title: "Generate", state: `第 ${m.run} 稿已过期`, tone: "stale", hint: "设置已改动，重新生成才会更新" }
            : { title: "Generate", state: `第 ${m.run} 稿已生成`, tone: "done", hint: "可以保存或导出" },
    m.saveStatus === "saved"
      ? { title: "Save", state: "已保存到本机", tone: "done", hint: "刷新后会恢复这一稿" }
      : m.saveStatus === "dirty"
        ? { title: "Save", state: "有未保存的修改", tone: "stale", hint: "再次点击 Save 覆盖旧稿" }
        : { title: "Save", state: "尚未保存", tone: "todo", hint: "保存到本机浏览器" },
    exported
      ? { title: "Export", state: "已导出文件", tone: "done", hint: "可再次导出最新一稿" }
      : { title: "Export", state: "尚未导出", tone: "todo", hint: "下载 Markdown 活动包" },
  ]
}

export default function CraftProductChain() {
  const m = useStudio(spec)

  // Invalid Brief on Generate: let the hook log the check, then move focus to the field that needs fixing.
  const submit = () => {
    if (m.briefIssue) document.getElementById("cpc-brief")?.focus()
    m.generate()
  }

  // `ready` flips inside the same post-mount timer that reads the URL, so React Strict Mode's
  // double-invoked effects can never write the default variant back before it has been read.
  const ready = useRef(false)
  useEffect(() => {
    const id = window.setTimeout(() => {
      ready.current = true
      const v = new URLSearchParams(window.location.search).get("v")
      if (v === "A" || v === "B" || v === "C") m.setVariant(v)
    }, 0)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    if (!ready.current) return
    const url = new URL(window.location.href)
    url.searchParams.set("v", m.variant)
    window.history.replaceState(null, "", url)
  }, [m.variant])

  const failed = hasFailed(m)
  return (
    <div className={`${sora.variable} cpc-root min-h-screen bg-background text-foreground`} style={{ ...THEME, fontFamily: `${CJK}` }}>
      <style>{`
        .cpc-root button, .cpc-root [role="tab"], .cpc-root [role="combobox"], .cpc-root label { touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
        .cpc-root ::selection { background: #4A2145; color: #fff; }
        .cpc-root { scrollbar-color: #BBA9B5 transparent; scrollbar-width: thin; }
        .cpc-num { font-family: var(--cpc-num), ${CJK}; font-variant-numeric: tabular-nums; }
        .cpc-balance { text-wrap: balance; }
        .cpc-pretty { text-wrap: pretty; }
        .cpc-sun { transition: transform 600ms cubic-bezier(.22,1,.36,1); }
        .cpc-rise { animation: cpc-rise 700ms cubic-bezier(.22,1,.36,1) both; transform-box: fill-box; transform-origin: center; }
        .cpc-in { animation: cpc-in 220ms ease-out both; }
        @keyframes cpc-rise { from { transform: translateY(26px); opacity: 0.2; } to { transform: none; opacity: 1; } }
        @keyframes cpc-in { from { opacity: 0; } to { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .cpc-rise, .cpc-in { animation: none; } .cpc-sun { transition: none; } .cpc-root [data-slot="skeleton"] { animation: none; } }
      `}</style>

      <a href="#cpc-main" className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3">跳到主要内容</a>

      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
          <p className="text-base font-semibold" translate="no">Muse <span className="text-sm font-normal text-muted-foreground">AI Campaign Studio</span></p>
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge translate="no">{m.modelName}</Badge>
            <span translate="no">{m.chain}</span>
          </p>
        </div>
      </header>

      <main id="cpc-main" className="mx-auto flex max-w-[1360px] flex-col gap-6 px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="min-w-0">
            <h1 className="cpc-balance scroll-mt-20 text-2xl font-bold leading-tight sm:text-[2rem]">{spec.product}</h1>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{spec.launch}，{spec.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="lg" className="h-11 px-5" onClick={submit} disabled={m.loading}>
              {m.loading ? <LoaderCircle data-icon="inline-start" className="motion-safe:animate-spin" aria-hidden /> : failed ? <RotateCcw data-icon="inline-start" aria-hidden /> : null}
              {m.loading ? "生成中…" : failed ? "重试" : "Generate"}
            </Button>
            <Button type="button" variant="outline" size="lg" className="h-11 px-5" onClick={m.save} disabled={m.loading}>
              <Save data-icon="inline-start" aria-hidden /> Save
            </Button>
            <Button type="button" variant="outline" size="lg" className="h-11 px-5" onClick={() => m.exportPack("md")} disabled={m.loading}>
              <Download data-icon="inline-start" aria-hidden /> Export
            </Button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <StepRail m={m} />
          <PreviewCard m={m} />
        </div>

        <BriefCard m={m} />
        <ForecastCard m={m} />
        <ActivityCard m={m} />
      </main>
    </div>
  )
}

function StepRail({ m }: { m: Studio }) {
  const list = steps(m)
  const next = list.find((s) => s.tone === "bad" || s.tone === "todo" || s.tone === "stale" || s.tone === "doing")
  return (
    <Card size="sm" className="min-w-0 self-start">
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>工作状态</CardTitle>
        <CardDescription className="leading-6" aria-live="polite">{next ? `接下来：${next.hint}。` : "四步都已完成。"}</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="flex flex-col" aria-label="四个步骤的状态">
          {list.map((s, i) => (
            <li key={s.title} className="min-w-0">
              {i > 0 ? <Separator className="my-2.5" /> : null}
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 shrink-0" aria-hidden>
                  {s.tone === "done" ? <CheckCircle2 className="size-[18px] text-primary" /> : s.tone === "doing" ? <LoaderCircle className="size-[18px] text-ring motion-safe:animate-spin" /> : s.tone === "bad" ? <AlertCircle className="size-[18px] text-destructive" /> : s.tone === "stale" ? <CircleDashed className="size-[18px] text-ring" /> : <CircleDashed className="size-[18px] text-muted-foreground" />}
                </span>
                <div className="min-w-0 text-sm leading-6">
                  <p className="font-semibold">{s.title}</p>
                  <p className={`break-words ${s.tone === "bad" ? "text-destructive" : s.tone === "done" ? "text-foreground" : "text-muted-foreground"}`}>{s.state}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  )
}

function PreviewCard({ m }: { m: Studio }) {
  const r = m.rendered
  const style = r.style.id
  const sky =
    style === "pop"
      ? "linear-gradient(180deg,#4A2145 0%,#7E2F55 55%,#A8472F 100%)"
      : style === "soft"
        ? "linear-gradient(180deg,#EBDDF0 0%,#F8E3D6 60%,#FBE9B5 100%)"
        : style === "editorial"
          ? "linear-gradient(180deg,#E8E3EE 0%,#F4EFEA 100%)"
          : "#FFFFFF"
  const dark = style === "pop"
  const sunY = m.loading ? 270 : SUN[m.variant]
  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>创意预览</CardTitle>
        <CardDescription className="leading-6">
          方向 {m.variant}，{r.variant.strategy}。{r.channel.label}，{r.channel.detail}。
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Tabs value={m.variant} onValueChange={(v) => m.setVariant(v as VariantId)}>
          <TabsList variant="line" aria-label="创意方向" className="h-auto w-full justify-start overflow-x-auto">
            {VARIANT_IDS.map((id) => (
              <TabsTrigger key={id} value={id} className="h-auto min-h-11 flex-1 flex-col gap-0.5 px-2 py-1.5 text-center whitespace-normal sm:flex-row sm:gap-2 sm:px-3">
                <span className="cpc-num font-semibold" aria-hidden>{id}</span>
                <span>{spec.variants.find((v) => v.id === id)?.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={m.variant} aria-busy={m.loading}>
            {hasFailed(m) ? (
              <div role="alert" className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm leading-6 text-destructive">
                <p className="flex min-w-0 flex-1 basis-56 items-start gap-2"><AlertCircle className="mt-1 size-4 shrink-0" aria-hidden /><span className="min-w-0 break-words"><strong>没有生成新稿。</strong>{m.error}当前显示的仍是第&nbsp;{m.run}&nbsp;稿。</span></p>
                <Button type="button" variant="outline" size="lg" className="h-11" onClick={m.retry}><RotateCcw data-icon="inline-start" aria-hidden /> 重试</Button>
              </div>
            ) : null}
            <div className="relative grid min-h-[27rem] overflow-hidden rounded-lg border md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" style={{ background: sky, color: dark ? "#fff" : "#22171F" }} aria-label={`第 ${m.run} 稿预览`} role="group">
              <div key={`${m.variant}-${m.run}-${style}`} className={`cpc-in flex min-w-0 flex-col gap-4 p-6 sm:p-9 ${m.loading ? "opacity-55" : ""}`}>
                <h3 className="cpc-balance max-w-[14em] break-words text-[1.95rem] font-bold leading-[1.28] sm:text-[2.55rem]">{r.headline}</h3>
                <p className="cpc-pretty max-w-[34em] break-words text-[15px] leading-[1.8] opacity-90">{r.body}</p>
                <ul className="flex flex-col gap-1 text-sm leading-6">
                  {r.proof.map((p) => (
                    <li key={p} className="min-w-0 break-words">{p}</li>
                  ))}
                </ul>
                <p className={`mt-auto inline-flex w-fit max-w-full break-words rounded-lg px-4 py-2.5 text-sm font-bold ${dark ? "bg-white text-[#4A2145]" : "bg-primary text-primary-foreground"}`}>{r.cta}</p>
                <p className="break-words text-xs leading-5 opacity-80">{r.kicker}。受众：{r.audience.label}。第&nbsp;{m.run}&nbsp;稿。{m.stale ? "设置已改动，点击 Generate 更新。" : ""}</p>
              </div>
              <div className="relative min-h-[14rem]" aria-hidden>
                <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full">
                  <defs>
                    <clipPath id="cpc-sky"><rect x="0" y="0" width="400" height="200" /></clipPath>
                  </defs>
                  <g clipPath="url(#cpc-sky)">
                    <g className="cpc-sun" style={{ transform: `translateY(${sunY - 128}px)` }}>
                      <g className="cpc-rise" key={m.run}>
                        {[92, 70, 52].map((rad, i) => (
                          <circle key={rad} cx="200" cy="128" r={rad} fill="#F2A93B" opacity={0.12 + i * 0.1} />
                        ))}
                        <circle cx="200" cy="128" r="34" fill="#F2A93B" />
                        {Array.from({ length: 12 }, (_, i) => (
                          <line key={i} x1="200" y1="76" x2="200" y2="64" stroke="#F2A93B" strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 30} 200 128)`} />
                        ))}
                      </g>
                    </g>
                  </g>
                  <rect x="0" y="200" width="400" height="60" fill={dark ? "#2B1228" : "#4A2145"} />
                  <line x1="0" y1="200" x2="400" y2="200" stroke="#F2A93B" strokeWidth="2" />
                </svg>
              </div>
            </div>
            {m.loading ? (
              <div className="mt-3 flex flex-col gap-2" role="status">
                <Progress value={((m.stage + 1) / m.stages.length) * 100} aria-label="生成进度">
                  <span className="text-sm font-medium">{m.stages[m.stage]}…</span>
                </Progress>
                <Skeleton className="h-3 w-2/3" />
              </div>
            ) : null}
          </TabsContent>
        </Tabs>
        <div aria-live="polite" className="min-h-6 text-sm leading-6">
          {m.notice && !hasFailed(m) ? (
            <p className={`flex items-start gap-1.5 ${m.notice.tone === "error" ? "text-destructive" : ""}`}>
              {m.notice.tone === "success" ? <CheckCircle2 className="mt-1 size-4 shrink-0 text-primary" aria-hidden /> : null}
              <span className="min-w-0 break-words">{m.notice.text}</span>
            </p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  )
}

function hasFailed(m: Studio) {
  return m.phase === "error" && Boolean(m.error)
}

function BriefCard({ m }: { m: Studio }) {
  const bad = Boolean(m.briefError)
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>Brief 与设置</CardTitle>
        <CardDescription>产品、受众、上线日期。改动后点击 Generate 才会更新预览。</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-1.5" data-invalid={bad ? "" : undefined}>
          <label htmlFor="cpc-brief" className="text-sm font-medium">Brief</label>
          <Textarea
            id="cpc-brief"
            name="brief"
            autoComplete="off"
            rows={7}
            value={m.settings.brief}
            onChange={(e) => m.setField("brief", e.target.value)}
            onBlur={m.touchBrief}
            aria-invalid={bad}
            aria-describedby="cpc-brief-note"
            placeholder="例如：产品卖点、目标人群、上线日期…"
            className="min-h-40 resize-y leading-[1.75]"
          />
          <div id="cpc-brief-note" className="flex items-start justify-between gap-3 text-xs leading-5">
            {bad ? <p role="alert" className="min-w-0 break-words text-destructive">{m.briefError}</p> : <p className="text-muted-foreground">离开输入框时检查。</p>}
            <span className={`cpc-num shrink-0 ${bad ? "text-destructive" : "text-muted-foreground"}`}>{nf.format(m.briefCount)}&nbsp;/&nbsp;{nf.format(BRIEF_MAX)}</span>
          </div>
        </div>
        <div className="grid min-w-0 content-start gap-4 sm:grid-cols-2">
          {CONTROL_KEYS.map((key) => {
            const items = Object.fromEntries(m.options[key].map((o) => [o.id, o.label]))
            const labelId = `cpc-${key}-label`
            return (
              <div key={key} className="flex min-w-0 flex-col gap-1.5">
                <label id={labelId} htmlFor={`cpc-${key}`} className="text-sm font-medium">{CONTROL_LABELS[key]}</label>
                <Select items={items} value={m.settings[key]} onValueChange={(v) => v && m.setField(key, v)} name={key}>
                  <SelectTrigger id={`cpc-${key}`} aria-labelledby={labelId} className="h-11 w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {m.options[key].map((o) => (
                        <SelectItem key={o.id} value={o.id}>{o.label}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            )
          })}
          <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-6 text-muted-foreground sm:col-span-2">
            <input type="checkbox" name="fail-next" checked={m.failNext} onChange={(e) => m.setFailNext(e.target.checked)} className="mt-1 size-4 accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring" />
            <span>下次 Generate 模拟失败，查看错误与重试，输入会保留。</span>
          </label>
        </div>
      </CardContent>
    </Card>
  )
}

function ForecastCard({ m }: { m: Studio }) {
  const rows = [
    { key: "reach" as const, name: "Reach", fmt: (n: number) => compact.format(n) },
    { key: "ctr" as const, name: "CTR", fmt: (n: number) => pct.format(n) },
    { key: "conversion" as const, name: "Conversion", fmt: (n: number) => pct.format(n) },
  ]
  return (
    <Card>
      <CardHeader>
        <CardTitle role="heading" aria-level={2}>预测对比</CardTitle>
        <CardDescription>模拟数据，非真实投放结果。每一行共用一把尺，进度条从 0 起算；涨跌幅相对方向 A。</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableCaption className="text-left">方向 {m.variant} 的 Reach 模拟区间 {compact.format(m.forecast.reachRange[0])} 至 {compact.format(m.forecast.reachRange[1])}</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead scope="col" className="w-28">指标</TableHead>
              {VARIANT_IDS.map((id) => (
                <TableHead key={id} scope="col" className={id === m.variant ? "text-foreground" : ""}>
                  <button type="button" onClick={() => m.setVariant(id)} aria-pressed={id === m.variant} aria-label={`方向 ${id}，${spec.variants.find((v) => v.id === id)?.name}`} className="-mx-1 inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 text-left font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <span className="cpc-num font-semibold">{id}</span>
                    <span className="hidden sm:inline">{spec.variants.find((v) => v.id === id)?.name}</span>
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => {
              const max = Math.max(...VARIANT_IDS.map((id) => m.forecasts[id][row.key]))
              return (
                <TableRow key={row.key}>
                  <TableHead scope="row" className="font-medium">{row.name}</TableHead>
                  {VARIANT_IDS.map((id) => {
                    const v = m.forecasts[id][row.key]
                    const on = id === m.variant
                    return (
                      <TableCell key={id} className="min-w-[5.5rem] align-top">
                        <p className={`cpc-num text-base leading-6 ${on ? "font-bold" : "text-muted-foreground"}`}>{row.fmt(v)}</p>
                        <Progress value={(v / max) * 100} aria-label={`方向 ${id}，${row.name}，占最大值 ${Math.round((v / max) * 100)}%`} className="mt-1" />
                        <p className="cpc-num mt-1 text-xs leading-4 text-muted-foreground">{id === "A" ? "基准" : delta.format(v / m.forecasts.A[row.key] - 1)}</p>
                      </TableCell>
                    )
                  })}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

function ActivityCard({ m }: { m: Studio }) {
  return (
    <Card>
      <CardHeader><CardTitle role="heading" aria-level={2}>最近活动</CardTitle></CardHeader>
      <CardContent>
        <ul className="flex max-w-2xl flex-col">
          {m.log.map((e, i) => (
            <li key={e.id} className="min-w-0">
              {i > 0 ? <Separator /> : null}
              <p className="flex items-start justify-between gap-4 py-2.5 text-sm leading-6">
                <span className={`min-w-0 break-words ${e.kind === "error" || e.kind === "check" ? "text-destructive" : ""}`}>{e.text}</span>
                <span className="cpc-num shrink-0 text-muted-foreground">{e.at}</span>
              </p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
