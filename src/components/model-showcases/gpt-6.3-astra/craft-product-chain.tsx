"use client"

import { Field } from "@base-ui/react/field"
import { memo } from "react"
import { Check, ChevronDown, Download, FileText, History, LoaderCircle, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const almanac: Campaign = {
  product: "花信 · 二十四节气台历",
  brief: "「花信」收录 24 幅节气花木画，每一页都能撕下作明信片。为新年首印版挑一个送礼理由，邀请读者预订。",
  audiences: ["手帐爱好者", "植物爱好者", "节日送礼人"],
  concepts: {
    A: ["赏花", "把春天立在桌上", "送给爱花的人。一年二十四次花开，从书桌的这一角开始。", "翻看全年花谱"],
    B: ["记事", "在花下写一行", "翻过夏至这一页，在背面记下今年第一次闻到栀子花的日子。", "查看书写样张"],
    C: ["寄情", "寄一枝秋天", "沿着虚线撕下这枝桂花，把没说出口的想念写在背面。", "预订赠礼装"],
  },
  variations: {
    A: { titles:["桃花开到桌上了！", "案头有春", "送你一桌春天"], copy:["把台历翻到春分，桌上的桃花比窗外早开了几天。", "沿着二十四个节气，陪爱花的人看完一年的花。"] },
    B: { titles:["夏天，值得记一笔！", "夏至手记", "留一页给你写"], copy:["在栀子花的背面留一句话，明年夏天再拆开看。", "从夏至开始，记下窗前第一朵花开的时间。"] },
    C: { titles:["桂花开了，快来信！", "秋日来信", "寄给远方的你"], copy:["今年桂花开得好。撕下秋分这一页，寄给想家的人。", "折下一页秋色，贴枚邮票，让桂花替你敲门。"] },
  },
}

const plates = [
  { month:3, term:"春分", flower:"桃花", ground:"#f1d7cb", edge:"#c0293b", petal:"#ff9288", leaf:"#435834", count:5 },
  { month:6, term:"夏至", flower:"栀子", ground:"#a2b9a3", edge:"#eedcac", petal:"#fffef6", leaf:"#113d31", count:7 },
  { month:9, term:"秋分", flower:"金桂", ground:"#f6e2b3", edge:"#cc4e12", petal:"#ffb324", leaf:"#354a2e", count:4 },
]
const number = new Intl.NumberFormat("zh-CN", { minimumIntegerDigits:2 })
const year = 2027

function BotanicalPlate({ index }: { index: number }) {
  const { term, flower, ground, edge, petal, leaf, count } = plates[index]
  const branches = [
    "M431 402 Q355 306 251 224 T122 30",
    "M343 320 Q241 272 150 304 L-8 255",
    "M263 233 Q280 90 398 42",
    "M180 142 Q97 126 39 56",
    "M224 199 Q247 139 200 84",
    "M295 128 Q364 163 427 110",
  ]
  const leaves = [[346,326,40,1.4],[329,306,101,.98],[315,297,-107,1.54],[278,237,64,1.21],[249,219,-67,1.42],[205,292,-36,1.04],[156,303,-118,1.23],[124,295,-68,1.16],[89,283,-17,.88],[165,121,-10,1.2],[127,126,-78,1.28],[114,112,-18,.76],[295,129,-26,1.2],[307,133,60,.74],[352,143,36,1.31],[360,63,-6,.96],[218,117,28,1.33]]
  const flowers = [[92,226,-27,.84],[183,313,8,.6],[218,176,-22,1.13],[122,64,4,.56],[330,82,18,.88],[364,175,62,.58],[284,274,-16,.68]]
  return (
    <svg viewBox="0 0 430 395" role="img" aria-label={`${term}的${flower}花枝`} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="hx-ink" cx=".5" cy=".9" r=".86">
          <stop stopColor={edge}/><stop offset=".78" stopColor={petal}/><stop offset="1" stopColor={petal}/>
        </radialGradient>
        <filter id="hx-paper"><feTurbulence type="fractalNoise" baseFrequency=".49" numOctaves="3" seed="18" stitchTiles="stitch"/></filter>
        <g id="hx-leaf">
          <path d="M0 0C-17 -24 -34 -66 5 -114C9 -92 45 -42 0 0" fill={leaf}/>
          <path d="M0 0Q-5 -63 5 -114C9 -92 45 -42 0 0" fill="#16150c" opacity=".19"/>
          <path d="M0 0Q-5 -67 5 -114M-1 -27Q5 -41 16 -46M-1 -45Q-6 -60 -18 -68M-1 -61L12 -81" fill="none" stroke="#f8e8bb" strokeWidth="1.25" opacity=".75"/>
        </g>
        <g id="hx-bloom">
          {Array.from({length:count},(_,i) => (
            <g key={i} transform={`rotate(${i*360/count}) scale(${i%2?.91:1})`}>
              <path fill="url(#hx-ink)" stroke={edge} strokeWidth=".6" d={index===1
                ? "M0 0C-54 -26 -26 -94 31 -69C-4 -48 46 -34 0 0"
                : "M0 0C-58 -37 -38 -93 -3 -72Q3 -65 9 -74C47 -89 60 -27 0 0"}/>
              {[-24,-12,2,17,26].map(x => <path key={x} d={`M0 -2 Q${x/2} -24 ${x} ${-58+Math.abs(x)/2}`} stroke={edge} opacity=".7" fill="none"/>)}
            </g>
          ))}
          <circle r="11" fill="#82371c"/>
          {Array.from({length:21},(_,i) =>
            <g key={i} transform={`rotate(${i*360/21})`}>
              <path d={`M0 0L4 -${13+i%4*4}`} stroke="#f9d378" strokeWidth="1.1"/>
              <circle cx="4" cy={-13-i%4*4} r="2.2" fill="#ffd660" stroke="#913a18" strokeWidth=".6"/>
            </g>)}
        </g>
      </defs>
      <rect width="430" height="395" fill={ground}/>
      {branches.map((d,i) => <path key={d} d={d} stroke="#523b29" strokeLinecap="round" strokeWidth={i===0?9:4} fill="none"/>)}
      {leaves.map(([x,y,a,s],i) => <use key={i} href="#hx-leaf" transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}/>)}
      {flowers.map(([x,y,a,s],i) =>
        <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
          {index === 2 ? [[-38,-35],[5,-52],[50,-22],[-16,2],[32,23],[-29,51],[11,65]].map(([dx,dy],j) =>
            <use key={j} href="#hx-bloom" transform={`translate(${dx} ${dy}) scale(.35) rotate(${j*21})`}/>) : <use href="#hx-bloom"/>}
        </g>)}
      <rect width="430" height="395" filter="url(#hx-paper)" opacity=".19"/>
    </svg>
  )
}

function Calendar({ index }: { index: number }) {
  const { month, term, flower } = plates[index]
  const start = new Date(Date.UTC(year,month-1,1)).getUTCDay()
  const days = new Date(Date.UTC(year,month,0)).getUTCDate()
  return (
    <div className="hx-sheet">
      <div className="hx-wire" aria-hidden="true">{Array.from({length:18},(_,i) => <i key={i}/>)}</div>
      <div className="hx-dates">
        <div className="hx-signature">花信 <span>{year}</span></div>
        <div className="hx-month"><strong>{number.format(month)}</strong><span>{term}<br/>{flower}</span></div>
        <div className="hx-grid" aria-hidden="true">
          {Array.from("日一二三四五六").map(d => <b key={d}>{d}</b>)}
          {Array.from({length:days},(_,i) => <span key={i} data-sunday={(start+i)%7===0} style={{ gridColumnStart:i===0?start+1:undefined }}>{i+1}</span>)}
        </div>
      </div>
      <BotanicalPlate index={index}/>
    </div>
  )
}

const CalendarProof = memo(Calendar)

export default function CraftProductChain() {
  const edition = useCampaign("craft-product-chain", almanac, { checkBrief:true, linkDirection:true, warnOnLeave:true })
  return (
    <div className="huaxin bg-background text-foreground" lang="zh-CN">
      <a href="#hx-layout" className="sr-only focus:not-sr-only">跳到选稿区</a>
      <header>
        <div className="hx-brand" translate="no"><strong>Muse</strong><span>AI Campaign Studio</span></div>
        <div className="hx-tools">
          <span aria-live="polite">{edition.toolStatus || `第 ${edition.version} 版${edition.dirty ? " · 未保存" : ""}`}</span>
          <Button variant="ghost" disabled={edition.busy} onClick={edition.save} aria-label="保存 Save">
            <Save aria-hidden="true" data-icon="inline-start"/>保存
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger disabled={edition.busy} render={<Button variant="ghost" aria-label="导出 Export"/>}>
              导出<ChevronDown data-icon="inline-end" aria-hidden="true"/>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 overscroll-contain motion-reduce:animate-none!">
              <DropdownMenuGroup>
                <DropdownMenuItem className="min-h-11" onClick={edition.download}><Download aria-hidden="true"/>全部方案 JSON</DropdownMenuItem>
                <DropdownMenuItem className="min-h-11" onClick={edition.downloadText}><FileText aria-hidden="true"/>发布文案 TXT</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <Separator/>
      <main id="hx-layout" tabIndex={-1}>
        <section className="hx-press">
          <h1>花信 <span>二十四节气台历</span></h1>
          <figure>
            <div className="hx-light" style={{filter:edition.filter}}><CalendarProof index={edition.index}/></div>
            <figcaption className="sr-only" aria-live="polite">{year} 年 {plates[edition.index].month} 月，{plates[edition.index].term}，{plates[edition.index].flower}</figcaption>
          </figure>
          <fieldset>
            <legend className="sr-only">选择赠礼主题</legend>
            <div className="hx-choices">
              {letters.map((letter,i) => (
                <label key={letter}>
                  <input type="radio" name="direction" autoComplete="off" value={letter} checked={edition.direction===letter} onChange={() => edition.select(letter)}/>
                  <span>{letter}　{almanac.concepts[letter][0]}{edition.direction===letter && <Check aria-hidden="true"/>}</span>
                  <small>{plates[i].term} · {plates[i].flower}</small>
                </label>
              ))}
            </div>
          </fieldset>
        </section>
        <section className="hx-edition" aria-label="发布稿">
          <article aria-live="polite">
            <h2>{edition.title}</h2>
            <p>{edition.caption}</p>
            <span>{edition.settings.渠道}　·　{edition.action}</span>
          </article>
          <div className="hx-results">
            <h3>模拟预估{edition.organic && " · 自然触达"}</h3>
            <dl aria-live="polite" aria-atomic="true">
              {labels.map((label,i) => <div key={label}><dt translate="no">{label}</dt><dd>{edition.metrics[i]}</dd></div>)}
            </dl>
          </div>
          <Separator/>
          <form onSubmit={event => {event.preventDefault(); edition.generate()}}>
            <Field.Root data-invalid={edition.invalid || undefined}>
              <div className="hx-label">
                <label htmlFor="hx-brief">创意 Brief</label>
                <span>{edition.brief.length} / 280</span>
              </div>
              <Textarea {...edition.briefProps} id="hx-brief" name="brief" autoComplete="off" rows={3} placeholder="例如，为新年台历写一句赠言…"/>
              {edition.invalid && <p id="brief-error" role="alert" className="text-destructive">{edition.error}</p>}
            </Field.Root>
            <fieldset className="hx-fields" disabled={edition.busy}>
              <legend className="sr-only">投放设置</legend>
              {fields.map(field => (
                <Field.Root key={field} disabled={edition.busy} data-disabled={edition.busy || undefined} className="hx-field">
                  <label id={`hx-label-${field}`} htmlFor={`hx-${field}`}>{field}</label>
                  <Select name={field} autoComplete="off" value={edition.settings[field]} disabled={edition.busy} onValueChange={value => { if (value) edition.change(field,value) }}>
                    <SelectTrigger id={`hx-${field}`} aria-labelledby={`hx-label-${field} hx-value-${field}`} className="w-full">
                      <SelectValue id={`hx-value-${field}`}/>
                    </SelectTrigger>
                    <SelectContent className="overscroll-contain motion-reduce:animate-none!" alignItemWithTrigger={false}>
                      <SelectGroup>{edition.options[field].map(value => <SelectItem className="min-h-11" key={value} value={value}>{value}</SelectItem>)}</SelectGroup>
                    </SelectContent>
                  </Select>
                </Field.Root>
              ))}
            </fieldset>
            <div className="hx-submit">
              <Button type="submit" size="lg" focusableWhenDisabled disabled={edition.busy} aria-busy={edition.busy}>
                {edition.busy && <LoaderCircle aria-hidden="true" data-icon="inline-start" className="motion-safe:animate-spin"/>}
                {edition.generateText}
              </Button>
              <p role="status" aria-live="polite" data-failed={edition.failed}>{edition.feedback}</p>
            </div>
          </form>
        </section>
      </main>
      <footer>
        <details>
          <summary><History aria-hidden="true"/>最近活动<ChevronDown aria-hidden="true"/></summary>
          <ol>{edition.events.map((entry,i) => <li key={i}>{entry}</li>)}</ol>
        </details>
        <span translate="no">GPT-6.3 Astra</span>
      </footer>
      <style>{`
        .huaxin{--background:#f3f3f1;--foreground:#252825;--muted:#ebebe8;--muted-foreground:#595e59;--border:#dbddda;--primary:#283c33;--primary-foreground:#fff;--destructive:#a12b20;--ring:#28654c;--input:transparent;--radius:.48rem;--serif:"Songti SC",STSong,"Noto Serif CJK SC",serif;--pad:max(4%,(100% - 1260px)/2,env(safe-area-inset-left),env(safe-area-inset-right));min-height:100dvh;container-type:inline-size;font:400 .94rem/1.45 var(--font-ui);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;color-scheme:light;-webkit-tap-highlight-color:#344d3d29}
        .huaxin :where(header,footer,.hx-brand,.hx-tools,.hx-label,.hx-submit,summary){display:flex;flex-wrap:wrap;align-items:center;gap:.65rem}
        .huaxin :where(header,footer,.hx-label){justify-content:space-between}
        .huaxin header{padding:1rem var(--pad);background:white}.hx-brand strong{font:700 1.6rem/1.1 Georgia,serif;letter-spacing:-.05em}
        .hx-brand span,.hx-tools span,.huaxin footer,.hx-label span,.hx-submit p,.huaxin article span{font-size:.84rem;color:var(--muted-foreground)}
        .huaxin :is(button,summary,a,.hx-choices label){cursor:pointer;touch-action:manipulation}.huaxin button,.huaxin textarea{transition-property:opacity,transform}
        .huaxin :is(button,textarea,summary,a):focus-visible,.hx-choices label:has(:focus-visible){outline:3px solid var(--ring);outline-offset:3px}
        .huaxin a:focus-visible{display:block;padding:.8rem var(--pad);outline-offset:-3px;background:white}
        .huaxin :is(button:disabled,[aria-disabled=true]){cursor:wait}
        .huaxin main{display:grid;grid-template-columns:minmax(0,1.22fr) minmax(0,1fr);align-items:start;gap:4%;margin:clamp(1.75rem,3cqw,3.5rem) var(--pad) 1.25rem;scroll-margin-top:1rem}
        .huaxin :is(fieldset,section,form,.hx-field){min-width:0}.huaxin :is(h1,h2,h3){text-wrap:balance;scroll-margin-top:1rem}
        .huaxin h1{font:600 2.05rem/1.4 var(--serif);margin-bottom:1.3rem}.huaxin h1 span{font:500 1.04rem/1.4 var(--font-ui);margin-left:.65rem}
        .huaxin figure{container-type:inline-size;overflow:hidden;border-radius:.55rem;background:#dcded8}
        .hx-light{padding:13% 10% 15%;background:linear-gradient(125deg,#caccc6,#e1e4df 20%,#efefeb 34%,#daddd7 64%,#c9cec6);position:relative;isolation:isolate}
        .hx-light:before{content:"";position:absolute;inset:-10%;background:linear-gradient(120deg,transparent 46%,#ffffff52 46% 53%,transparent 53% 59%,#ffffff52 59% 72%,transparent 72%);filter:blur(8px);z-index:-1}
        .hx-sheet{position:relative;display:grid;align-items:stretch;grid-template-columns:38% 62%;background:#fffdf5;color:#302922;transform:perspective(155cqw) rotateY(-8deg) rotateX(7deg) rotateZ(-3deg);box-shadow:0 .3cqw #c2beb3,0 .55cqw #fffdf0,0 .84cqw #c2bfb1,0 1.1cqw #fffdf4,0 1.9cqw #51493e,1cqw 4.3cqw 3.5cqw -1.7cqw #34312580}
        .hx-sheet:after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(#30291d33,transparent 7%,transparent 97%,#231f170c)}
        .hx-sheet>svg{width:100%;height:auto}.hx-wire{position:absolute;inset:-3% 5% auto;display:flex;justify-content:space-between}
        .hx-wire i{position:relative;width:.98cqw;height:4.6cqw;background:linear-gradient(90deg,#372c20,#ae976c 22%,#fffce3 45%,#75654a 80%,#453820);border-radius:1cqw;box-shadow:.32cqw .32cqw .2cqw #403b2975}
        .hx-wire i:before{content:"";position:absolute;width:1.65cqw;aspect-ratio:1;background:#483f2f;left:-.32cqw;bottom:-.38cqw;border-radius:50%;z-index:-1}
        .hx-dates{display:flex;flex-direction:column;justify-content:space-between;padding:17% 12% 12%}
        .hx-signature,.hx-month{display:flex;align-items:baseline;justify-content:space-between;font:600 3.35cqw/1.1 var(--serif)}
        .hx-signature span{font:400 1.8cqw Georgia,serif}.hx-month strong{font:400 10.8cqw/.94 Georgia,serif;letter-spacing:-.07em}
        .hx-month span{font-size:2.18cqw;line-height:1.5;align-self:center}.hx-grid{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font:400 1.57cqw/1.62 Georgia,serif}
        .hx-grid b{font:500 1.35cqw/2.2 var(--font-ui)}.hx-grid b:first-child,.hx-grid [data-sunday=true]{color:#953022}
        .hx-choices{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4%;margin-top:1.1rem}
        .hx-choices label{position:relative;min-width:0;padding:.65rem .25rem .8rem;border-bottom:2px solid var(--border)}
        .hx-choices input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;touch-action:manipulation}
        .hx-choices label:hover{border-color:#858982}.hx-choices label:has(:checked){border-color:var(--primary);color:var(--primary)}
        .hx-choices span{display:flex;justify-content:space-between;flex-wrap:wrap;font-weight:600;align-items:center;font-size:1rem}
        .hx-choices svg,.huaxin summary svg{width:1.05rem;height:1.05rem;stroke-width:1.8}
        .hx-choices small{display:block;margin-top:.38rem;font-size:.83rem;color:var(--muted-foreground)}
        .hx-edition{background:white;border-radius:.75rem;padding:clamp(1.25rem,2.6cqw,2.5rem)}
        .hx-edition h2{font:600 clamp(1.5rem,2cqw,2.1rem)/1.35 var(--serif)}
        .hx-edition article p{max-width:36em;line-height:1.75;margin:.5rem 0;text-wrap:pretty}
        .hx-results{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;margin:1.55rem 0}
        .hx-results h3,.hx-label label{font-size:.94rem;font-weight:600}
        .hx-results dl{display:grid;flex:1 1 17rem;grid-template-columns:repeat(auto-fit,minmax(min(100%,5rem),1fr));gap:.55rem;text-align:right}
        .hx-results dt{font-size:.8rem;color:var(--muted-foreground)}.hx-results dd{font-size:1.25rem;font-weight:600}
        .hx-edition form{margin-top:1.4rem}.hx-edition textarea{field-sizing:fixed;margin:.5rem 0;line-height:1.75;resize:vertical;background:#f6f6f4;min-height:6.3rem;max-width:40em}
        .hx-fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,10.8rem),1fr));gap:.65rem 1.65rem;margin:1rem 0 1.35rem}
        .hx-field{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;border-bottom:1px solid var(--border);gap:.25rem}
        .hx-field label{font-size:.84rem;color:var(--muted-foreground)}.hx-field [data-slot=select-trigger]{width:auto;max-width:100%;min-height:2.5rem;padding-inline:.35rem;gap:.35rem}
        .hx-field [data-slot=select-trigger]:hover,.hx-field [aria-expanded=true]{background:var(--muted)}.hx-field [data-slot=select-value]{min-width:0}
        .hx-submit button{min-height:2.8rem;padding-inline:1.5rem}.hx-submit p{max-width:100%;line-height:1.65}
        .hx-submit [data-failed=true]{color:var(--destructive)}.hx-edition [role=alert]{font-size:.88rem}
        .huaxin footer{margin:0 var(--pad);padding-bottom:max(2rem,env(safe-area-inset-bottom));align-items:baseline}
        .huaxin summary{min-height:2.25rem;list-style:none}.huaxin summary::-webkit-details-marker{display:none}
        .huaxin summary:hover{color:var(--foreground)}.huaxin details[open] summary svg:last-child{transform:rotate(180deg)}.huaxin li{line-height:1.8}
        @container (max-width:74rem){.huaxin main{grid-template-columns:minmax(0,1fr) minmax(25rem,1fr);gap:3%}.hx-results dl{text-align:left}}
        @container (max-width:56rem){.huaxin main{grid-template-columns:minmax(0,1fr);gap:1.5rem;margin-top:1.3rem}.hx-press,.hx-edition{width:min(100%,40rem);margin-inline:auto}.huaxin h1{font-size:1.7rem;margin-bottom:.9rem}.hx-choices{margin-top:.5rem}.hx-edition textarea{font-size:1rem}.huaxin :is(button,summary){min-height:44px}.hx-submit button{width:100%}.hx-results{margin:1rem 0}.hx-fields{grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr))}.hx-field{display:block}.hx-field [data-slot=select-trigger]{width:100%;padding-inline:0;min-height:44px}}
        @container (max-width:33rem){.hx-brand span{display:none}.huaxin header{padding-block:.5rem;gap:.3rem}.hx-tools{gap:.1rem}.hx-tools>span{font-size:.75rem}.huaxin h1 span{font-size:.94rem}.hx-choices span{font-size:.9rem}.hx-choices small{font-size:.78rem}.hx-choices label{padding-inline:0}.hx-edition{padding:1.15rem}.hx-fields{column-gap:1rem}}
        @media(pointer:coarse){.huaxin :is(button,summary),.hx-field [data-slot=select-trigger]{min-height:44px}}
        @media(prefers-reduced-motion:reduce){.huaxin *{animation:none!important;transition:none!important}}
      `}</style>
    </div>
  )
}
