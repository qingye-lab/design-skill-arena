"use client"

import Image from "next/image"
import { AudioLines, Bookmark, Check, ChevronDown, Download, FileText, History, LoaderCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const coast: Campaign = {
  product: "Morrow Arc 便携音箱",
  brief: "为 Morrow Arc 户外音箱的海岸试听会写一封邀请。沿用日落时分的礁石照片，从旅行、音色和好友聚会切入。",
  audiences: ["周末旅行者", "独立乐迷", "露营社群"],
  concepts: {
    A: ["旅途", "带着歌去看海", "把 Arc 挂上背包。今天这段沿海公路，听你的歌单。", "预约海边试听"],
    B: ["音色", "听见潮汐之间", "两次浪涌之间，连指尖滑过吉他弦的声音也听得清。", "试听现场录音"],
    C: ["共聚", "今晚在海边见", "带一个朋友，挑一首歌。今晚的海边，我们轮流当 DJ。", "报名双人场"],
  },
  variations: {
    A: { titles:["去海边放歌！", "沿海听歌", "陪你去看海"], copy:["沿海公路的最后一站，把耳机里的歌放给大海听。", "从山路走到沙滩，背包上的 Arc 还在唱。"] },
    B: { titles:["听浪花弹琴！", "潮起弦落", "听听这段琴声"], copy:["一拨弦，一阵潮。海风里，木吉他的尾音还在。", "拧小音量，让海浪给这段独奏打拍子。"] },
    C: { titles:["海边开场啦！", "海边合奏", "来交换歌单吧"], copy:["你挑开场曲，朋友选最后一首。日落前，到海滩集合。", "坐成一圈，把最近单曲循环的歌放给彼此听。"] },
  },
}

const grooves = [
  [3,6,9,4,7,11,16,20,12,7,11,6,3,5,9,12,17,8,13,18,24,15,10,6,9,4,3,6,12,8,4,3],
  [3,5,6,8,11,15,21,24,20,16,12,8,6,4,3,3,5,7,10,13,17,20,16,13,10,8,6,4,3,2,2,2],
  [4,10,7,17,11,22,14,8,5,10,14,9,17,14,23,16,21,12,8,3,7,13,17,10,23,14,10,5,6,10,6,3],
]

function Soundprint({ track }: { track: number }) {
  return <svg aria-hidden="true" viewBox="0 0 126 26" fill="currentColor">
    {grooves[track].map((height, i) => <rect key={i} x={4*i} y={13-height/2} width="2" height={height} rx="1"/>)}
  </svg>
}

export default function DesignPlusCraft() {
  const arc = useCampaign("design-plus-craft", coast, { checkBrief: true })
  const baseline = arc.forecast("A")
  function delta(value: string, position: number) {
    const difference = parseFloat(value) - parseFloat(baseline[position])
    return `${difference > 0 ? "+" : "−"}${Math.abs(difference).toFixed(position === 0 ? 0 : 2)}${position === 0 ? "K" : " 个百分点"}`
  }

  return (
    <main lang="zh-CN" className="morrow">
      <div className="arc-console">
        <header>
          <div className="arc-logo" translate="no"><AudioLines aria-hidden="true"/><b>Muse</b><span>AI Campaign Studio</span></div>
          <h1><span translate="no">Morrow Arc</span>　海岸试听会</h1>
          <div className="arc-tools">
            <button onClick={arc.save} disabled={arc.busy} aria-label="保存 Save"><Bookmark aria-hidden="true"/>保存</button>
            <DropdownMenu>
              <DropdownMenuTrigger aria-label="导出 Export" disabled={arc.busy}>导出<ChevronDown aria-hidden="true"/></DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 motion-reduce:animate-none!">
                <DropdownMenuGroup>
                  <DropdownMenuItem className="min-h-11" onClick={arc.download}><Download aria-hidden="true"/>全部方案 JSON</DropdownMenuItem>
                  <DropdownMenuItem className="min-h-11" onClick={arc.downloadText}><FileText aria-hidden="true"/>邀请文案 TXT</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <div className="arc-stage">
          <div className="arc-frame">
            <article>
              <Image unoptimized fetchPriority="high" loading="eager" width={1600} height={900}
                src="/model-assets/gpt-6.3-astra/morrow-arc-coast.webp" alt="海岸落日下，黑色编织的 Morrow Arc 音箱置于礁石上"
                style={{filter:arc.filter,transform:`scale(${[1,1.13,1.045][arc.index]})`}}/>
              <div className="arc-lockup">
                <div translate="no">Morrow<span>Arc</span></div>
                <h2 aria-live="polite">{arc.title}</h2>
                <span>{arc.action}</span>
              </div>
              <svg className="arc-tide" viewBox="0 0 800 160" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
                {Array.from({length:12},(_,i) =>
                  <path key={i} strokeWidth="1.25" d={`M-4 ${122+i*2}C160 ${166-i*5} 227 ${37+i*12} 372 ${80+i*5}S586 ${184-i*6} 805 ${8+i*8}`}/>)}
              </svg>
            </article>
          </div>
          <section className="arc-tracks" aria-label="试听会创意">
            <div className="arc-meta"><h2>邀请主张</h2><span aria-live="polite">{arc.toolStatus || `第 ${arc.version} 版${arc.dirty ? " · 未保存" : ""}`}</span></div>
            <div className="arc-choices" role="group" aria-label="创意方向">
              {letters.map((letter,i) => (
                <button key={letter} aria-pressed={arc.direction===letter} onClick={() => arc.select(letter)}>
                  <span>{letter}</span><b>{coast.concepts[letter][0]}</b><Soundprint track={i}/>
                  {letter===arc.direction && <Check aria-hidden="true"/>}
                </button>
              ))}
            </div>
            <p className="arc-copy" aria-live="polite">{arc.caption}</p>
            <div className="arc-forecast" aria-live="polite" aria-atomic="true">
              <div className="arc-meta">
                <h2>{arc.settings.渠道} · 模拟预估{arc.organic && " · 自然触达"}</h2>
                <span>{arc.direction === "A" ? "基准 A" : `${arc.direction} 相比 A`}</span>
              </div>
              <dl>
                {labels.map((label,i) => (
                  <div key={label}>
                    <dt translate="no">{label}</dt>
                    <dd>{arc.metrics[i]}{arc.direction !== "A" && <small>{delta(arc.metrics[i],i)}</small>}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </div>
      </div>
      <form onSubmit={event => { event.preventDefault(); arc.generate() }}>
        <div className="arc-note">
          <div className="arc-meta"><label htmlFor="arc-note">创意 Brief</label><span>{arc.brief.length} / 280</span></div>
          <textarea {...arc.briefProps} name="brief" autoComplete="off" id="arc-note" rows={3} placeholder="例如，邀请乐迷参加海岸试听会…"/>
          {arc.invalid && <p role="alert" id="brief-error">{arc.error}</p>}
        </div>
        <fieldset disabled={arc.busy}>
          <legend className="sr-only">投放设置</legend>
          {fields.map(field => <label key={field}>
            {field}
            <span>
              <select name={field} autoComplete="off" value={arc.settings[field]} onChange={event => arc.change(field,event.target.value)}>
                {arc.options[field].map(option => <option key={option}>{option}</option>)}
              </select>
              <ChevronDown aria-hidden="true"/>
            </span>
          </label>)}
        </fieldset>
        <div className="arc-commit">
          <button type="submit" aria-disabled={arc.busy} aria-busy={arc.busy}>
            {arc.busy && <LoaderCircle className="motion-safe:animate-spin" aria-hidden="true"/>}{arc.generateText}
          </button>
          <p role="status" data-error={arc.failed}>{arc.feedback}</p>
        </div>
      </form>
      <footer>
        <details>
          <summary><History aria-hidden="true"/>最近活动<ChevronDown aria-hidden="true"/></summary>
          <ol>{arc.events.map((event,i) => <li key={i}>{event}</li>)}</ol>
        </details>
        <span translate="no">GPT-6.3 Astra</span>
      </footer>
      <style>{`
        .morrow{--shell:#202221;--text:#fafbf7;--sub:#bdc2bf;--sand:#ffda91;--steel:#eff0ed;--dim:#555b58;--pad:max(4%,(100% - 1300px)/2,env(safe-area-inset-left),env(safe-area-inset-right));min-height:100dvh;container-type:inline-size;background:var(--steel);color:var(--shell);font:400 .94rem/1.45 "Helvetica Neue","PingFang SC","Microsoft YaHei",sans-serif;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;color-scheme:light}
        .arc-console{background:var(--shell);color:var(--text);padding:0 var(--pad) clamp(1.4rem,2.75cqw,3rem)}
        .morrow :where(header,.arc-logo,.arc-tools,button,.arc-meta,footer,summary){display:flex;align-items:center;flex-wrap:wrap;gap:.55rem}
        .morrow :is(header,.arc-meta,footer){justify-content:space-between}
        .morrow header{padding:1.1rem 0 1.35rem;gap:.75rem 1.5rem}
        .arc-logo{font-size:.82rem;color:var(--sub)}.arc-logo b{font-size:1.48rem;letter-spacing:-.055em;color:var(--text)}.arc-logo svg{color:var(--sand)}
        .morrow h1{font-size:.94rem;font-weight:500;text-wrap:balance}
        .morrow :is(button,select,summary){cursor:pointer;touch-action:manipulation;min-height:2.25rem}
        .morrow :focus-visible{outline:3px solid #315d88;outline-offset:3px}.arc-console :focus-visible{outline-color:var(--sand)}
        .morrow :is(:disabled,[aria-disabled=true]){cursor:wait}
        .arc-tools button{font-size:.875rem;padding:0 .5rem;gap:.35rem;border-radius:.4rem}
        .arc-tools button:is(:hover,[aria-expanded=true]),.arc-choices button:hover{background:#303331}
        .morrow :is(.arc-tools,form,summary) svg,.arc-choices .lucide{width:1.05rem;height:1.05rem;stroke-width:1.7}
        .arc-stage{display:grid;grid-template-columns:minmax(0,2.12fr) minmax(22rem,1fr);gap:3.6%;align-items:stretch}
        .arc-frame{container-type:inline-size;min-width:0;display:grid}
        .morrow article{isolation:isolate;position:relative;overflow:hidden;min-height:55cqw;background:#302c26;color:#fff}
        .morrow article img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:66% 56%;z-index:-2;transform-origin:72% 58%;transition:transform .32s cubic-bezier(.22,1,.36,1)}
        .morrow article:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#0e1010b8,#0e10109e 39%,transparent 68%)}
        .arc-lockup{display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:3.2cqw;min-height:100%;padding:5cqw 0 8.2cqw 5cqw}
        .arc-lockup div{font-size:3.1cqw;letter-spacing:-.07em;font-weight:650;line-height:1}.arc-lockup div span{font-weight:350;margin-left:.16em}
        .arc-lockup h2{font-size:8.85cqw;font-weight:720;line-height:1.08;max-width:4em;text-wrap:balance;letter-spacing:0;line-break:strict}
        .arc-lockup>span{font-size:clamp(.82rem,2cqw,1.1rem);line-height:1.4;max-width:43%}
        .arc-tide{position:absolute;bottom:-3.6%;left:0;width:100%;height:20%;pointer-events:none;color:var(--sand)}
        .arc-tracks{min-width:0;display:flex;flex-direction:column;justify-content:space-between;padding-block:.35rem}
        .arc-meta{font-size:.84rem;color:var(--sub)}.arc-meta h2,.arc-note label{font-size:.96rem;font-weight:550;color:var(--text)}
        .arc-choices{margin-top:.65rem}.arc-choices button{width:100%;display:grid;grid-template-columns:1.5rem 3em minmax(0,1fr) 1.4rem;gap:1rem;min-height:clamp(3.35rem,4.45cqw,4.25rem);border-bottom:1px solid #414441;text-align:left;color:var(--sub)}
        .arc-choices button[aria-pressed=true]{color:var(--sand);border-bottom:2px solid currentColor}.arc-choices b{font-weight:550;font-size:1.15rem}.arc-choices button span{font-size:1.35rem;font-weight:500}
        .arc-choices svg:not(.lucide){width:min(100%,10rem);max-height:2.1rem;opacity:.55}.arc-choices [aria-pressed=true] svg{opacity:1}
        .arc-copy{padding-block:1.2rem;max-width:36em;line-height:1.75;min-height:6rem;font-size:1rem;text-wrap:pretty}
        .arc-forecast{margin-top:auto}.arc-forecast h2{font-size:.86rem;font-weight:500}
        .morrow dl{display:grid;grid-template-columns:.85fr 1fr 1.1fr;gap:.45rem;margin-top:.8rem;min-height:5.8rem}
        .morrow dt,.morrow dd small{font-size:.8rem;color:var(--sub)}.morrow dd{font-size:clamp(1.35rem,2.25cqw,2rem);font-weight:550;letter-spacing:-.035em}
        .morrow dd small{display:block;font-size:.76rem;letter-spacing:0;font-weight:400;color:var(--sand)}
        .morrow form{display:grid;margin:0 var(--pad);padding:clamp(1.5rem,2.5cqw,2.5rem) 0 1.5rem;grid-template-columns:minmax(0,1.3fr) minmax(20rem,1fr) minmax(12rem,.55fr);gap:4%;align-items:start}
        .arc-note .arc-meta{color:var(--dim)}.arc-note label{color:var(--shell)}.arc-note textarea{display:block;width:100%;max-width:39em;min-height:6.2rem;resize:vertical;margin-top:.65rem;line-height:1.75;padding:.6rem .85rem;background:#fff;border-radius:.3rem}
        .morrow fieldset{min-width:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem 1.6rem}
        .morrow fieldset label{font-size:.84rem;color:var(--dim)}.morrow fieldset span{display:flex;position:relative;align-items:center;border-bottom:1px solid #818580}
        .morrow select{appearance:none;width:100%;min-width:0;padding-right:1.2rem;font:500 .94rem/1.4 var(--font-ui);color:var(--shell);background:var(--steel)}
        .morrow select:hover{background:#e3e5e0}.morrow fieldset svg{position:absolute;right:0;pointer-events:none;color:var(--shell)}
        .arc-commit{padding-top:2rem}.arc-commit button{justify-content:center;min-height:3rem;border-radius:.3rem;background:var(--shell);color:white;width:100%;font-size:1rem;font-weight:550}
        .arc-commit button:hover{background:#383b39}.morrow [role=status],.morrow [role=alert]{font-size:.84rem;margin-top:.6rem;color:var(--dim);min-height:1.4rem}
        .morrow [role=alert],.morrow [data-error=true]{color:#9b2a22}
        .morrow footer{margin-inline:var(--pad);padding:1rem 0 max(1.4rem,env(safe-area-inset-bottom));align-items:baseline;border-top:1px solid #d2d5d1;color:var(--dim);font-size:.83rem}
        .morrow summary{list-style:none}.morrow summary::-webkit-details-marker{display:none}.morrow details[open] summary svg:last-child{transform:rotate(180deg)}
        .morrow summary:hover{color:var(--shell)}.morrow li{line-height:1.8}
        @container (max-width:64rem){
          .arc-stage{grid-template-columns:minmax(0,1fr);gap:1.5rem}.arc-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4%}
          .arc-choices button{grid-template-columns:auto auto minmax(0,1fr);gap:.6rem}.arc-choices [aria-pressed=true]{border-color:currentColor}.arc-choices .lucide{display:none}
          .arc-copy{min-height:0}.morrow dl{min-height:4.85rem}.morrow form{grid-template-columns:1fr 1fr;gap:1.35rem 4%}
          .arc-commit{padding:0;grid-column:1/-1;display:flex;flex-wrap:wrap;gap:1rem;align-items:center}.arc-commit button{width:min(100%,15rem)}
        }
        @container (max-width:47rem){
          .morrow header{gap:.5rem 1rem;padding:.8rem 0 1rem}.arc-logo span{display:none}.morrow h1{order:1;flex-basis:100%;font-size:.9rem;color:var(--sub)}
          .arc-tools{gap:.1rem}.morrow :is(button,select,summary){min-height:44px}.arc-stage{gap:1rem}.arc-lockup div{font-size:4.7cqw}.morrow article{min-height:65cqw}
          .arc-choices{gap:.1rem 4%}.arc-choices button{gap:.4rem}.arc-choices button span,.arc-choices button b{font-size:.98rem}
          .arc-copy{padding-block:.85rem 1.1rem;font-size:.94rem}.morrow dl{margin-top:.5rem}.morrow dd small{font-size:.73rem}
          .morrow form{grid-template-columns:minmax(0,1fr);gap:1.25rem;padding:1.35rem 0 1rem}.morrow :is(textarea,select){font-size:1rem}
          .morrow fieldset{gap:.7rem 1.2rem}.arc-commit{gap:0}.arc-commit button{width:100%}
        }
        @container (max-width:23rem){.arc-choices svg:not(.lucide){display:none}.arc-choices button{display:flex;gap:.25rem}.morrow dl{grid-template-columns:repeat(auto-fit,minmax(min(100%,5.3rem),1fr))}.morrow fieldset{grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr))}}
        @media(pointer:coarse){.morrow :is(button,select,summary){min-height:44px}}
        @media(prefers-reduced-motion:reduce){.morrow *,.morrow article img{transition:none;animation:none}}
      `}</style>
    </main>
  )
}
