"use client"

import { useState } from "react"
import Link from "next/link"
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  Clock,
  Download,
  Film,
  History,
  LayoutGrid,
  Loader2,
  RefreshCw,
  Save,
  Sparkles,
  Table as TableIcon,
  Trash2,
} from "lucide-react"

import {
  AUDIENCE_OPTIONS,
  CHANNEL_OPTIONS,
  MODEL_NAME,
  TONE_OPTIONS,
  VISUAL_STYLE_OPTIONS,
  type AudienceOption,
  type ChannelOption,
  type DirectionKey,
  type ToneOption,
  type VisualStyleOption,
  useMuseStudioController,
} from "./core"

const DIRECTION_KEYS: DirectionKey[] = ["A", "B", "C"]

const DIRECTION_BAR_STYLE: Record<
  DirectionKey,
  { fill: string; badge: string; patternLabel: string }
> = {
  A: {
    fill: "bg-[#0F766E]",
    badge: "bg-[#CCFBF1] text-[#115E59]",
    patternLabel: "实心深青",
  },
  B: {
    fill: "bg-[#C2410C]",
    badge: "bg-[#FFEDD5] text-[#9A3412]",
    patternLabel: "高转化橙",
  },
  C: {
    fill: "bg-[#334155]",
    badge: "bg-[#E2E8F0] text-[#1E293B]",
    patternLabel: "广触达灰蓝",
  },
}

export function UxProReferenceShowcase() {
  const studio = useMuseStudioController({
    showcaseId: "ux-pro-reference",
    skillCombo: "ui-ux-pro-max",
  })

  const [chartView, setChartView] = useState<"bars" | "table">("bars")

  const {
    input,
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
  } = studio

  const maxReach = Math.max(
    directions.A.metrics.reachRaw,
    directions.B.metrics.reachRaw,
    directions.C.metrics.reachRaw,
    1
  )
  const maxCtr = Math.max(
    directions.A.metrics.ctrRaw,
    directions.B.metrics.ctrRaw,
    directions.C.metrics.ctrRaw,
    1
  )
  const maxConv = Math.max(
    directions.A.metrics.conversionRaw,
    directions.B.metrics.conversionRaw,
    directions.C.metrics.conversionRaw,
    1
  )

  return (
    <div
      className="min-h-screen w-full overflow-x-clip bg-[#F5F5F7] text-[#0F172A]"
      style={{
        fontFamily:
          '"Inter", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", sans-serif',
      }}
    >
      <div className="mx-auto max-w-[1400px] px-4 py-4 sm:px-6 sm:py-6">
        {/* 顶部 Bento 导航胶囊栏 */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#E2E8F0] bg-white px-5 py-3.5 shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F766E] text-white">
              <LayoutGrid className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className="truncate text-base font-bold text-[#0F172A] sm:text-lg">
                Muse · AI Campaign Studio
              </h1>
              <p className="text-xs text-[#475569]">
                Bento 决策工作台 · 第 {revision} 轮推演
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-semibold text-[#1E293B]">
              {MODEL_NAME}
            </span>
            <span className="rounded-full bg-[#CCFBF1] px-3 py-1 text-xs font-semibold text-[#115E59]">
              ui-ux-pro-max
            </span>

            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
            >
              <Save className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <span>Save</span>
            </button>

            <button
              type="button"
              onClick={() => handleExport("md")}
              className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white px-3.5 text-xs font-semibold text-[#0F172A] transition-colors duration-200 hover:bg-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
            >
              <Download className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
              <span>Export</span>
            </button>

            <Link
              href="/"
              className="inline-flex min-h-10 cursor-pointer items-center rounded-xl bg-[#0F172A] px-3.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#1E293B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
            >
              返回画廊
            </Link>
          </div>
        </header>

        {/* 操作结果通知 */}
        {actionFeedback && (
          <div
            role="status"
            aria-live="polite"
            className="mt-4 flex items-center gap-2 rounded-2xl border border-[#99F6E4] bg-[#F0FDFA] px-4 py-3 text-sm font-medium text-[#115E59]"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{actionFeedback}</span>
          </div>
        )}

        {/* 非对称 12 列 Bento Box Grid 主体 */}
        <main className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Bento Tile 1 (7 cols)：主创意预览与 A / B / C 切换器 */}
          <section
            aria-labelledby="uxpro-preview-heading"
            className="flex flex-col justify-between rounded-[22px] border border-[#E2E8F0] bg-white p-5 shadow-[0_4px_12px_rgba(15,23,42,0.04)] sm:p-6 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F0FDFA] px-3 py-1 text-xs font-semibold text-[#115E59]">
                  主创意预览 · 方向 {currentDirection.key}
                </span>

                {/* A / B / C 方向胶囊切换 */}
                <div
                  role="tablist"
                  aria-label="切换 A B C 创意方向"
                  className="inline-flex rounded-xl bg-[#F1F5F9] p-1"
                >
                  {DIRECTION_KEYS.map((key) => {
                    const selected = activeDirection === key
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveDirection(key)}
                        className={`min-h-9 cursor-pointer rounded-lg px-3.5 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                          selected
                            ? "bg-[#0F766E] text-white shadow-xs"
                            : "text-[#475569] hover:text-[#0F172A]"
                        }`}
                      >
                        方向 {key}
                      </button>
                    )
                  })}
                </div>
              </div>

              {status === "loading" ? (
                <div
                  aria-busy="true"
                  className="mt-5 space-y-4 rounded-2xl bg-[#F8FAFC] p-6"
                >
                  <div className="flex items-center gap-2 text-sm font-medium text-[#0F766E]">
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>正在根据最新 Brief 生成 A / B / C 创意资产…</span>
                  </div>
                  <div className="h-7 w-4/5 animate-pulse rounded-lg bg-[#E2E8F0]" />
                  <div className="h-4 w-2/3 animate-pulse rounded-lg bg-[#E2E8F0]" />
                  <div className="h-32 w-full animate-pulse rounded-xl bg-[#E2E8F0]" />
                </div>
              ) : (
                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#475569]">
                      <span className="rounded-md bg-[#FFEDD5] px-2 py-0.5 font-semibold text-[#9A3412]">
                        {currentDirection.title}
                      </span>
                      <span>{currentDirection.angle}</span>
                    </div>
                    <h2
                      id="uxpro-preview-heading"
                      className="mt-2.5 text-2xl font-bold leading-snug text-[#0F172A] sm:text-[28px]"
                    >
                      {currentDirection.headline}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {currentDirection.subheadline}
                    </p>
                  </div>

                  {/* 视觉画板卡 */}
                  <div className="rounded-2xl bg-[#0F2928] p-5 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-[#99F6E4]">
                        {currentDirection.heroSceneTitle}
                      </p>
                      <span className="rounded-full bg-white/12 px-2.5 py-0.5 text-xs text-[#CCFBF1]">
                        {currentDirection.tagline}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#E2F5F2]">
                      {currentDirection.heroSceneDescription}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {currentDirection.visualCues.map((cue) => (
                        <span
                          key={cue}
                          className="rounded-lg bg-white/12 px-2.5 py-1 text-xs font-medium text-white"
                        >
                          {cue}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 底部单行当前方向 KPI 速览条 */}
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#E2E8F0] pt-4">
              <div className="rounded-xl bg-[#F0FDFA] p-3">
                <p className="text-xs font-medium text-[#115E59]">Reach（模拟）</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[#0F172A] sm:text-xl">
                  {currentDirection.metrics.reach}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#0F766E]">
                  {currentDirection.metrics.reachDelta}
                </p>
              </div>
              <div className="rounded-xl bg-[#FFF7ED] p-3">
                <p className="text-xs font-medium text-[#9A3412]">CTR（模拟）</p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[#0F172A] sm:text-xl">
                  {currentDirection.metrics.ctr}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#C2410C]">
                  {currentDirection.metrics.ctrDelta}
                </p>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3">
                <p className="text-xs font-medium text-[#334155]">
                  Conversion（模拟）
                </p>
                <p className="mt-1 text-lg font-bold tabular-nums text-[#0F172A] sm:text-xl">
                  {currentDirection.metrics.conversion}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#475569]">
                  {currentDirection.metrics.conversionDelta}
                </p>
              </div>
            </div>
          </section>

          {/* Bento Tile 2 (5 cols)：多方向分组横向对比柱状图 + 可访问数据表切换（遵循 charts.csv 指南） */}
          <section
            aria-labelledby="uxpro-chart-heading"
            className="flex flex-col justify-between rounded-[22px] border border-[#E2E8F0] bg-white p-5 shadow-[0_4px_12px_rgba(15,23,42,0.04)] sm:p-6 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BarChart3
                    className="h-4 w-4 text-[#0F766E]"
                    aria-hidden="true"
                  />
                  <h2
                    id="uxpro-chart-heading"
                    className="text-sm font-bold text-[#0F172A]"
                  >
                    A / B / C 模拟指标多维对比
                  </h2>
                </div>

                <div className="inline-flex rounded-lg bg-[#F1F5F9] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setChartView("bars")}
                    aria-pressed={chartView === "bars"}
                    className={`inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      chartView === "bars"
                        ? "bg-white text-[#0F172A] shadow-xs"
                        : "text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>图表</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartView("table")}
                    aria-pressed={chartView === "table"}
                    className={`inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                      chartView === "table"
                        ? "bg-white text-[#0F172A] shadow-xs"
                        : "text-[#475569] hover:text-[#0F172A]"
                    }`}
                  >
                    <TableIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>数据表</span>
                  </button>
                </div>
              </div>

              {/* 明确模拟数据声明与图例（不依赖单一颜色编码，附带方向字符与选中徽标） */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]">
                <span className="font-semibold">模拟预测数据 · 仅供横向对比</span>
                <span>点击条目可直接切换主预览</span>
              </div>

              {chartView === "bars" ? (
                <div className="mt-4 space-y-4">
                  {/* Reach 分组对比 */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#334155]">
                      Reach · 预估触达规模
                    </p>
                    {DIRECTION_KEYS.map((key) => {
                      const d = directions[key]
                      const selected = activeDirection === key
                      const pct = Math.round((d.metrics.reachRaw / maxReach) * 100)
                      return (
                        <button
                          key={`reach-${key}`}
                          type="button"
                          onClick={() => setActiveDirection(key)}
                          className={`block w-full cursor-pointer rounded-lg p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                            selected ? "bg-[#F0FDFA] ring-1 ring-[#0F766E]" : "hover:bg-[#F8FAFC]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[#0F172A]">
                              方向 {key} · {d.title}
                              {selected ? "（当前）" : ""}
                            </span>
                            <span className="font-bold tabular-nums text-[#0F172A]">
                              {d.metrics.reach}
                            </span>
                          </div>
                          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                            <div
                              className={`h-full rounded-full transition-[width] duration-200 ${DIRECTION_BAR_STYLE[key].fill}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* CTR 分组对比 */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#334155]">
                      CTR · 预估点击率
                    </p>
                    {DIRECTION_KEYS.map((key) => {
                      const d = directions[key]
                      const selected = activeDirection === key
                      const pct = Math.round((d.metrics.ctrRaw / maxCtr) * 100)
                      return (
                        <button
                          key={`ctr-${key}`}
                          type="button"
                          onClick={() => setActiveDirection(key)}
                          className={`block w-full cursor-pointer rounded-lg p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                            selected ? "bg-[#FFF7ED] ring-1 ring-[#C2410C]" : "hover:bg-[#F8FAFC]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#334155]">
                              方向 {key}
                            </span>
                            <span className="font-bold tabular-nums text-[#0F172A]">
                              {d.metrics.ctr}
                            </span>
                          </div>
                          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                            <div
                              className={`h-full rounded-full transition-[width] duration-200 ${DIRECTION_BAR_STYLE[key].fill}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      )
                    })}
                  </div>

                  {/* Conversion 分组对比 */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#334155]">
                      Conversion · 预估转化率
                    </p>
                    {DIRECTION_KEYS.map((key) => {
                      const d = directions[key]
                      const selected = activeDirection === key
                      const pct = Math.round((d.metrics.conversionRaw / maxConv) * 100)
                      return (
                        <button
                          key={`conv-${key}`}
                          type="button"
                          onClick={() => setActiveDirection(key)}
                          className={`block w-full cursor-pointer rounded-lg p-1.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                            selected ? "bg-[#F1F5F9] ring-1 ring-[#334155]" : "hover:bg-[#F8FAFC]"
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-[#334155]">
                              方向 {key}
                            </span>
                            <span className="font-bold tabular-nums text-[#0F172A]">
                              {d.metrics.conversion}
                            </span>
                          </div>
                          <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                            <div
                              className={`h-full rounded-full transition-[width] duration-200 ${DIRECTION_BAR_STYLE[key].fill}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : (
                /* 图表无障碍数据表回退视图 */
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[#475569]">
                        <th scope="col" className="py-2 pr-2 font-semibold">
                          方向
                        </th>
                        <th scope="col" className="px-2 py-2 text-right font-semibold">
                          Reach
                        </th>
                        <th scope="col" className="px-2 py-2 text-right font-semibold">
                          CTR
                        </th>
                        <th scope="col" className="py-2 pl-2 text-right font-semibold">
                          Conversion
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {DIRECTION_KEYS.map((key) => {
                        const d = directions[key]
                        const selected = activeDirection === key
                        return (
                          <tr
                            key={key}
                            className={selected ? "bg-[#F0FDFA]" : "bg-white"}
                          >
                            <td className="py-2.5 pr-2">
                              <button
                                type="button"
                                onClick={() => setActiveDirection(key)}
                                className="cursor-pointer font-semibold text-[#0F766E] underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                              >
                                方向 {key} · {d.title}
                              </button>
                            </td>
                            <td className="px-2 py-2.5 text-right tabular-nums font-medium">
                              {d.metrics.reach}
                            </td>
                            <td className="px-2 py-2.5 text-right tabular-nums font-medium">
                              {d.metrics.ctr}
                            </td>
                            <td className="py-2.5 pl-2 text-right tabular-nums font-medium">
                              {d.metrics.conversion}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <p className="mt-4 border-t border-[#E2E8F0] pt-3 text-xs text-[#475569]">
              {currentDirection.metrics.simulationNote} ·{" "}
              {currentDirection.metrics.confidence}
            </p>
          </section>

          {/* Bento Tile 3 (5 cols)：Brief 编辑器与参数配置卡（行内就近校验 + 焦橙色主 CTA） */}
          <section
            aria-labelledby="uxpro-form-heading"
            className="rounded-[22px] border border-[#E2E8F0] bg-white p-5 shadow-[0_4px_12px_rgba(15,23,42,0.04)] sm:p-6 lg:col-span-5"
          >
            <div className="mb-4">
              <h2
                id="uxpro-form-heading"
                className="text-sm font-bold text-[#0F172A]"
              >
                Campaign Brief 与投放参数
              </h2>
              <p className="mt-1 text-xs text-[#475569]">
                所有字段均可即时编辑；修改后点击主操作按钮刷新三套创意方向。
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="uxpro-brief"
                    className="text-xs font-semibold text-[#1E293B]"
                  >
                    新品发布 Brief（必填）
                  </label>
                  <span className="text-xs tabular-nums text-[#64748B]">
                    {input.brief.trim().length} / 500
                  </span>
                </div>
                <textarea
                  id="uxpro-brief"
                  rows={4}
                  value={input.brief}
                  onChange={(e) => updateField("brief", e.target.value)}
                  aria-invalid={Boolean(validationError)}
                  aria-describedby={
                    validationError ? "uxpro-brief-error" : "uxpro-brief-help"
                  }
                  placeholder="请输入产品名称、核心卖点、受众特征与首销日期"
                  className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#0F172A] placeholder:text-[#64748B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                    validationError ? "border-[#DC2626] bg-[#FEF2F2]" : "border-[#CBD5E1]"
                  }`}
                />
                {validationError ? (
                  <p
                    id="uxpro-brief-error"
                    role="alert"
                    className="flex items-start gap-1.5 text-xs font-medium text-[#B91C1C]"
                  >
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{validationError}</span>
                  </p>
                ) : (
                  <p id="uxpro-brief-help" className="text-xs text-[#475569]">
                    建议写明硬件参数、目标人群与发售日期（至少 12 字）。
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="uxpro-audience"
                    className="block text-xs font-semibold text-[#1E293B]"
                  >
                    受众群体
                  </label>
                  <select
                    id="uxpro-audience"
                    value={input.audience}
                    onChange={(e) =>
                      updateField("audience", e.target.value as AudienceOption)
                    }
                    className="min-h-11 w-full cursor-pointer rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-medium text-[#0F172A] focus-visible:border-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    {AUDIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="uxpro-channel"
                    className="block text-xs font-semibold text-[#1E293B]"
                  >
                    传播渠道
                  </label>
                  <select
                    id="uxpro-channel"
                    value={input.channel}
                    onChange={(e) =>
                      updateField("channel", e.target.value as ChannelOption)
                    }
                    className="min-h-11 w-full cursor-pointer rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-medium text-[#0F172A] focus-visible:border-[#0F766E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    {CHANNEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <fieldset className="space-y-1.5">
                  <legend className="text-xs font-semibold text-[#1E293B]">
                    传播语气
                  </legend>
                  <div className="space-y-1.5">
                    {TONE_OPTIONS.map((opt) => {
                      const active = input.tone === opt
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => updateField("tone", opt as ToneOption)}
                          aria-pressed={active}
                          className={`min-h-9 w-full cursor-pointer rounded-xl border px-3 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                            active
                              ? "border-[#0F766E] bg-[#F0FDFA] text-[#115E59]"
                              : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8]"
                          }`}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>

                <fieldset className="space-y-1.5">
                  <legend className="text-xs font-semibold text-[#1E293B]">
                    视觉风格
                  </legend>
                  <div className="space-y-1.5">
                    {VISUAL_STYLE_OPTIONS.map((opt) => {
                      const active = input.visualStyle === opt
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() =>
                            updateField("visualStyle", opt as VisualStyleOption)
                          }
                          aria-pressed={active}
                          className={`min-h-9 w-full cursor-pointer rounded-xl border px-3 text-left text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                            active
                              ? "border-[#0F766E] bg-[#0F766E] text-white"
                              : "border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#94A3B8]"
                          }`}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>
                </fieldset>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#F8FAFC] px-3 py-2.5 text-xs text-[#334155]">
                <input
                  type="checkbox"
                  checked={simulateFailure}
                  onChange={(e) => setSimulateFailure(e.target.checked)}
                  className="h-4 w-4 rounded border-[#94A3B8] accent-[#C2410C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]"
                />
                <span>下次 Generate 模拟异常失败（验证保留输入与重试恢复）</span>
              </label>

              <button
                type="button"
                onClick={() => runGenerate()}
                disabled={status === "loading"}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#9A3412] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C] focus-visible:ring-offset-2"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>正在生成方案…</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Generate 生成三套创意方向</span>
                  </>
                )}
              </button>

              {generationError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3.5 text-xs text-[#991B1B]"
                >
                  <p className="font-semibold">生成通道返回异常</p>
                  <p className="mt-1 leading-relaxed">{generationError}</p>
                  <button
                    type="button"
                    onClick={retryGenerate}
                    className="mt-2.5 inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-[#DC2626] px-3 font-semibold text-white hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>保留 Brief 并立即重试</span>
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Bento Tile 4 (4 cols)：投放脚本与分镜节奏 */}
          <section
            aria-labelledby="uxpro-deliverables-heading"
            className="flex flex-col justify-between rounded-[22px] border border-[#E2E8F0] bg-white p-5 shadow-[0_4px_12px_rgba(15,23,42,0.04)] sm:p-6 lg:col-span-4"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Film className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                <h2
                  id="uxpro-deliverables-heading"
                  className="text-sm font-bold text-[#0F172A]"
                >
                  传播文案与分镜清单
                </h2>
              </div>

              <div className="rounded-xl bg-[#F8FAFC] p-3.5">
                <p className="text-xs font-semibold text-[#0F766E]">
                  开篇 3 秒钩子
                </p>
                <p className="mt-1 text-sm font-semibold text-[#0F172A]">
                  {currentDirection.deliverables.hook}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                  {currentDirection.deliverables.body}
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold text-[#334155]">
                  核心分镜节点
                </p>
                <ol className="space-y-2">
                  {currentDirection.storyboard.map((step) => (
                    <li
                      key={step.beat}
                      className="flex items-start justify-between gap-2 rounded-xl border border-[#E2E8F0] px-3 py-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#0F172A]">{step.beat}</p>
                        <p className="mt-0.5 text-[#475569]">{step.visual}</p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F1F5F9] px-2 py-0.5 tabular-nums font-medium text-[#334155]">
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        {step.duration}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-4 space-y-1.5 border-t border-[#E2E8F0] pt-3.5 text-xs text-[#334155]">
              <p>
                <span className="font-semibold text-[#0F172A]">核心 CTA：</span>
                {currentDirection.deliverables.cta}
              </p>
              <p>
                <span className="font-semibold text-[#0F172A]">首发排期：</span>
                {currentDirection.deliverables.schedule}
              </p>
            </div>
          </section>

          {/* Bento Tile 5 (3 cols)：本地活动保存记录 */}
          <section
            aria-labelledby="uxpro-history-heading"
            className="flex flex-col rounded-[22px] border border-[#E2E8F0] bg-white p-5 shadow-[0_4px_12px_rgba(15,23,42,0.04)] sm:p-6 lg:col-span-3"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                <h2
                  id="uxpro-history-heading"
                  className="text-sm font-bold text-[#0F172A]"
                >
                  最近活动记录
                </h2>
              </div>
              <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[#334155]">
                {records.length}
              </span>
            </div>

            <ul className="flex-1 space-y-2.5">
              {records.map((rec) => (
                <li
                  key={rec.id}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 transition-colors duration-150 hover:border-[#94A3B8]"
                >
                  <p className="truncate text-xs font-bold text-[#0F172A]">
                    {rec.title}
                  </p>
                  <p className="mt-1 text-[11px] text-[#475569]">
                    {rec.savedAtLabel} · 方向 {rec.direction}
                  </p>
                  <p className="mt-1 text-[11px] tabular-nums text-[#334155]">
                    {rec.reach} / {rec.ctr} / {rec.conversion}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => loadRecord(rec)}
                      className="min-h-8 flex-1 cursor-pointer rounded-lg bg-white px-2.5 text-xs font-semibold text-[#0F766E] ring-1 ring-[#CBD5E1] transition-colors hover:bg-[#F0FDFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                    >
                      载入方案
                    </button>
                    <button
                      type="button"
                      onClick={() => removeRecord(rec.id)}
                      aria-label={`删除 ${rec.title}`}
                      className="inline-flex min-h-8 min-w-8 cursor-pointer items-center justify-center rounded-lg text-[#475569] transition-colors hover:bg-[#FEF2F2] hover:text-[#DC2626] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  )
}
