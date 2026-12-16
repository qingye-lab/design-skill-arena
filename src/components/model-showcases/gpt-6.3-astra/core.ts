import { useEffect, useMemo, useRef, useState } from "react"

export const letters = ["A", "B", "C"] as const
export const labels = ["Reach", "CTR", "Conversion"] as const
export const fields = ["受众", "渠道", "语气", "视觉风格"] as const
export type Field = (typeof fields)[number]
export type Direction = (typeof letters)[number]
export type Campaign = {
  product: string
  brief: string
  audiences: string[]
  concepts: Record<Direction, [name: string, title: string, detail: string, action: string]>
  variations?: Record<Direction, {
    titles: [热烈: string, 克制: string, 亲切: string]
    copy: [string, string]
  }>
}

type Draft = { brief: string; direction: Direction; settings: Record<Field, string>; version: number }

const generationError = "模拟生成失败，输入已保留。请重试。"

export function useCampaign(id: string, campaign: Campaign, { linkDirection = false, warnOnLeave = false, checkBrief = false } = {}) {
  const storageKey = `muse:gpt-6.3-astra:${id}:v1`
  const options = useMemo(() => ({
    受众: campaign.audiences,
    渠道: ["小红书", "微信朋友圈", "抖音", "品牌官网"],
    语气: ["自然", "热烈", "克制", "亲切"],
    视觉风格: ["品牌原色", "复古胶片", "高对比", "黑白"],
  }), [campaign])
  const [draft, setDraft] = useState<Draft>({
    brief: campaign.brief,
    direction: "A",
    settings: { 受众: options.受众[0], 渠道: options.渠道[0], 语气: options.语气[0], 视觉风格: options.视觉风格[0] },
    version: 1,
  })
  const [events, setEvents] = useState(checkBrief ? [`已载入${campaign.product} · 第 1 版`] : ["已载入新品发布示例", "已准备三个创意方向"])
  const [message, setMessage] = useState("")
  const [toolStatus, setToolStatus] = useState("")
  const [invalid, setInvalid] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failNext, setFailNext] = useState(false)
  const [failure, setFailure] = useState("")
  const failed = Boolean(failure)
  const [dirty, setDirty] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const input = useRef<HTMLTextAreaElement>(null)
  const { direction, settings, brief, version } = draft
  const index = letters.indexOf(direction)
  const [name, , , action] = campaign.concepts[direction]
  const channel = options.渠道.indexOf(settings.渠道)
  const audience = options.受众.indexOf(settings.受众)
  const tone = options.语气.indexOf(settings.语气)
  const filter = ["none", "sepia(.5) contrast(.9)", "contrast(1.32) saturate(1.15)", "grayscale(1)"][options.视觉风格.indexOf(settings.视觉风格)]
  const summary = brief.trim().replace(/\s+/g, " ")
  const organic = checkBrief && /零预算|预算\s*[为是：:]?\s*[零0０](?![.\d０-９])/.test(summary)
  const chars = Array.from(summary)
  const excerpt = chars.length > 42 ? `${chars.slice(0, 42).join("")}…` : summary
  // Keep private instructions out of the ad. Only carry over quoted copy or a launch date.
  const cue = summary !== campaign.brief && checkBrief
    ? summary.match(/「[^」]{1,24}」|“[^”]{1,24}”|\d{1,2}\s*月\s*\d{1,2}\s*日/u)?.[0]
    : undefined

  function creative(letter: Direction) {
    const [, headline, detail, callToAction] = campaign.concepts[letter]
    const variation = campaign.variations?.[letter]
    const title = variation?.titles[tone - 1] ?? [headline, `${headline}！`, headline.replace(/[，。？！]/g, " ").trim(), `一起${headline}`][tone]
    const revisions = variation?.copy ?? [`${settings.受众}，${detail}`, `${detail} · ${callToAction}`]
    const copy = [detail, ...revisions][(version - 1) % 3]
    const caption = checkBrief
      ? cue ? `${cue}　${copy}` : copy
      : summary && summary !== campaign.brief ? `${copy} — ${excerpt}` : copy
    return { title, caption }
  }
  const { title, caption } = creative(direction)

  function forecast(letter: Direction) {
    const position = letters.indexOf(letter)
    const offset = (version * 7 + audience * 12 + channel * 9 + tone * 2 + campaign.product.length) % 35
    return [
      `${(([126, 94, 108][position] + offset) * (organic ? .18 : 1)).toFixed(0)}K`,
      `${([4.2, 6.1, 5.3][position] + offset / 50).toFixed(2)}%`,
      `${([2.1, 2.8, 3.6][position] + offset / 100).toFixed(2)}%`,
    ]
  }

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      try {
        const stored = localStorage.getItem(storageKey)
        if (stored) {
          const saved: Draft = JSON.parse(stored)
          if (typeof saved.brief !== "string" || saved.brief.length > 280 || !letters.includes(saved.direction)
            || !Number.isSafeInteger(saved.version) || saved.version < 1
            || !fields.every(field => options[field].includes(saved.settings[field]))) throw new Error()
          setDraft(saved)
          setEvents([`已恢复方向 ${saved.direction} 的本地草稿`])
          if (checkBrief) setToolStatus("已恢复本地草稿")
          else setMessage("已恢复本地草稿")
        }
      } catch {
        if (checkBrief) setToolStatus("本地草稿读取失败")
        else setMessage("无法读取本地草稿，已保留初始示例。")
      }
      if (linkDirection) {
        const query = new URLSearchParams(window.location.search).get("direction")
        const linked = letters.find(letter => letter === query)
        if (linked) setDraft(previous => ({ ...previous, direction: linked }))
      }
    })
    return () => { active = false; window.clearTimeout(timer.current) }
  }, [storageKey, options, linkDirection, checkBrief])

  useEffect(() => {
    if (!warnOnLeave || !dirty) return
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault()
      event.returnValue = true
    }
    window.addEventListener("beforeunload", warn)
    return () => window.removeEventListener("beforeunload", warn)
  }, [warnOnLeave, dirty])

  function record(text: string, source: "tools" | "selection" | "generation" = "generation") {
    setEvents(previous => [text, ...previous].slice(0, 4))
    if (checkBrief && source === "tools") setToolStatus(text)
    else if (!checkBrief || source === "generation") setMessage(text)
  }

  function edit(changes: Partial<Draft>) {
    setDraft(previous => ({ ...previous, ...changes }))
    setDirty(true)
    setMessage("")
    setToolStatus("")
    if (changes.brief !== undefined) {
      setInvalid(false)
      if (checkBrief) setFailure("")
    }
  }

  function select(letter: Direction) {
    if (direction === letter) return
    if (linkDirection) {
      // A public link can identify a variant, never the private Brief or other inputs.
      try {
        const url = new URL(window.location.href)
        url.searchParams.set("direction", letter)
        window.history.replaceState(window.history.state, "", url)
      } catch {
        // An embedded browser may forbid history updates; selection still works.
      }
    }
    edit({ direction: letter })
    record(`已切换至 ${letter} · ${campaign.concepts[letter][0]}`, "selection")
  }

  function change(field: Field, value: string) {
    edit({ settings: { ...settings, [field]: value } })
  }

  function generate() {
    if (busy || timer.current !== undefined) return
    setToolStatus("")
    if (chars.length < 6) {
      setInvalid(true)
      setMessage("")
      input.current?.focus()
      return
    }
    // Only a retry of the same Brief may recover without another initial attempt.
    let problem = ""
    if (checkBrief && !failed) {
      if (organic) problem = "零预算，重试仅估算自然触达。"
      else if (/超时|异常|冲突/.test(summary)) problem = "渠道预估超时，请重试。"
    }
    setBusy(true)
    setFailure("")
    setMessage("正在生成三个创意方向…")
    setFailNext(false)
    timer.current = window.setTimeout(() => {
      timer.current = undefined
      setBusy(false)
      if (problem || failNext) {
        setFailure(problem || generationError)
        record(problem || generationError)
        return
      }
      edit({ version: version + 1 })
      record(`已生成三个方向 · 第 ${version + 1} 版`)
    }, 850)
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(draft))
      setDirty(false)
      record(`已保存方向 ${direction} 到本机`, "tools")
    } catch {
      record("保存失败，请检查浏览器存储权限或导出文件。", "tools")
    }
  }

  function exportFile(format: "json" | "txt") {
    const rows = letters.map(letter => ({
      direction: letter, concept: campaign.concepts[letter],
      ...(checkBrief && creative(letter)),
      simulated: Object.fromEntries(labels.map((label, position) => [label, forecast(letter)[position]])),
    }))
    try {
      const data = { product: campaign.product, ...draft, title, caption, action, directions: rows, ...(organic && { traffic: "自然触达" }) }
      const file = format === "json"
        ? new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
        : new Blob([[campaign.product, settings.渠道, "", title, caption, action].join("\n")], { type: "text/plain;charset=utf-8" })
      const url = URL.createObjectURL(file)
      const link = document.createElement("a")
      link.href = url
      link.download = `Muse-${id}-${direction}-v${version}.${format}`
      link.click()
      window.setTimeout(() => URL.revokeObjectURL(url), 30000)
      record(`已发起下载 · 方向 ${direction} / ${format.toUpperCase()}`, "tools")
    } catch {
      record("导出失败，请重试或保存到本机。", "tools")
    }
  }

  return {
    ...draft, index, name, title, caption, action, filter, options, forecast, metrics: forecast(direction),
    events, busy, failed, failNext, dirty, message, invalid, generate, save, select, change, toolStatus,
    download: () => exportFile("json"), downloadText: () => exportFile("txt"), organic,
    feedback: busy ? "正在生成三个创意方向…" : failed && message !== failure ? `${message} ${failure}`.trim() : message,
    error: invalid ? "请填写至少 6 个字符的 Brief。" : "",
    generateText: busy ? "生成中…" : failed ? "重试 Generate" : "生成 Generate",
    failureToggle: { type: "checkbox", checked: failNext, disabled: busy, onChange: () => setFailNext(!failNext) },
    briefProps: {
      ref: input, value: brief, maxLength: 280, readOnly: busy, "aria-invalid": invalid,
      "aria-describedby": invalid ? "brief-error" : undefined,
      ...(checkBrief && {
        "aria-keyshortcuts": "Control+Enter Meta+Enter",
        onKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
          if (event.nativeEvent.isComposing || event.keyCode === 229) return
          if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
            event.preventDefault()
            generate()
          }
        },
      }),
      onChange: (event: React.ChangeEvent<HTMLTextAreaElement>) => edit({ brief: event.target.value }),
    },
  }
}
