"use client"

import { memo } from "react"
import { Check, ChevronDown, Download, FileText, History, LoaderCircle, Save } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { fields, labels, letters, useCampaign, type Campaign, type Direction } from "./core"

const scent: Campaign = {
  product: "闻屿 · 雨后茶园",
  brief: "4 月 16 日，闻屿首支淡香精「雨后茶园」上市。从白茶、雪松和夜露中选一味，邀请读者预约试香。",
  audiences: ["茶香爱好者", "初次试香者", "礼赠人群"],
  concepts: {
    A: ["白茶", "雾散，茶醒", "山雾还没散尽，指尖先沾上了新茶的青气。", "预约试香"],
    B: ["雪松", "木香入盏", "一盏茶渐渐凉了，雪松的暖意还留在袖口。", "探索香调"],
    C: ["夜露", "月下拾露", "夜雨初停，佛手柑的叶尖还悬着一滴水。", "申领试香笺"],
  },
  variations: {
    A: { titles:["第一杯春茶，醒了！", "雾中的白茶", "来闻一闻春天"], copy:["拈一片雨后新芽，掌心里是整座茶山。", "清晨的白茶，带着山里的潮气落在衣领上。"] },
    B: { titles:["留住这一盏暖香！", "雪松入茶", "给你留一盏茶"], copy:["新茶略苦，雪松回甘。木香留得比茶更久。", "等杯底凉透，一缕浅浅的木香才慢慢浮上来。"] },
    C: { titles:["把这一夜的清凉带走！", "夜露微凉", "一起等雨停"], copy:["一颗水珠滑过叶脉，留下一线清苦的柑橘香。", "从暮色到月升，柑橘的清凉慢慢落进茶里。"] },
  },
}

const light = {
  A: ["#eef0da", "#9daf92", "#344d35", "#c3bf73"],
  B: ["#fff0d9", "#cf9e72", "#723c24", "#c47931"],
  C: ["#e8f2f1", "#92aebc", "#2e495b", "#a7b391"],
}

// All three proofs share the same lens, bottle and baseline. Only the set and light change.
function StillLife({ letter }: { letter: Direction }) {
  const [sky, ground, shade, juice] = light[letter]
  const id = (name: string) => `scent-${letter}-${name}`
  const fill = (name: string) => `url(#${id(name)})`
  return (
    <svg viewBox="0 0 320 364" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={id("wall")} x1="0" y1="0" x2="1" y2=".74">
          <stop stopColor={ground}/><stop offset=".43" stopColor={sky}/><stop offset="1" stopColor={ground}/>
        </linearGradient>
        <linearGradient id={id("glass")}>
          {["#fff9","#fff","#fff4","#fff9","#fff1","#fff5","#fff1","#433c2e55","#fff9","#fff3"].map((c,i) =>
            <stop key={i} stopColor={c} offset={[0,.015,.043,.08,.24,.42,.7,.93,.97,1][i]}/>)}
        </linearGradient>
        <linearGradient id={id("cap")}>
          {["#171713","#393831","#565448","#403e38","#1b1a16","#0d0e0c","#282723"].map((c,i) =>
            <stop key={i} stopColor={c} offset={[0,.06,.19,.26,.48,.94,1][i]}/>)}
        </linearGradient>
        <linearGradient id={id("gold")}>
          {["#6c4d2b","#fff6cb","#be9758","#78512e","#ecd098","#987944"].map((c,i) => <stop key={i} offset={i/5} stopColor={c}/>)}
        </linearGradient>
        <linearGradient id={id("liquid")} x2="0" y2="1">
          <stop stopColor="#fef9e9"/><stop offset=".05" stopColor={juice}/><stop offset=".86" stopColor={juice}/>
          <stop offset=".97" stopColor={shade}/><stop offset="1" stopColor="#fffdda"/>
        </linearGradient>
        <linearGradient id={id("leaf")} x2="1" y2=".3">
          <stop stopColor="#152b15"/><stop offset=".64" stopColor="#40552d"/><stop offset="1" stopColor="#819250"/>
        </linearGradient>
        <g id={id("sprig")}>
          <path d="M0 0Q42 -49 111 -18Q76 20 0 0" fill={fill("leaf")}/>
          <path d="M0 0Q42 -9 111 -18Q76 20 0 0" fill="#091905" opacity=".32"/>
          <path d="M0 0Q42 -9 111 -18" fill="none" stroke="#d2cd8b" strokeOpacity=".64"/>
          {Array.from({length:8},(_,i) => <path key={i} d="M0 0q10 -4 16 -12M0 0q8 3 20 9" transform={`translate(${12+9*i} ${-2-1.5*i})`} fill="none" stroke="#d1d68c" strokeOpacity=".22" strokeWidth=".55"/>)}
        </g>
        <filter id={id("blur")} x="-45%" y="-45%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
        <filter id={id("grain")}><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" seed="5" stitchTiles="stitch"/></filter>
      </defs>
      <rect width="320" height="364" fill={fill("wall")}/>
      <g filter={fill("blur")} fill={shade} opacity=".4">
        <path d="M-30 175 220 -30H370L-23 276Z" opacity=".4"/>
        <path d="M-30 212Q65 180 76 68Q7 132 -30 212M-30 161Q21 65 162 20Q73 102 -30 161M-30 112Q11 20 85 -25H-30" />
        <path d="M248 -24Q250 91 352 144V-24Z"/>
      </g>
      <path d="M-15 239 333 211V384H-15Z" fill={sky} opacity=".42"/>
      {letter === "A" && <g>
        <path d="M347 -25 Q305 113 178 130M282 72 259 22M247 102 324 110" stroke="#483e21" strokeWidth="3" fill="none"/>
        {[[306,39,172],[311,27,121],[282,71,83],[279,62,209],[250,101,114],[303,107,105]].map(([x,y,a],i) =>
          <use key={i} href={`#${id("sprig")}`} transform={`translate(${x} ${y}) rotate(${a}) scale(${i===2?1.18:.94})`}/>)}
      </g>}
      {letter === "B" && <g transform="translate(340 192) rotate(-19)">
        <ellipse rx="100" ry="165" fill="#915631"/>
        <ellipse rx="89" ry="157" fill="#d2935e"/>
        {Array.from({length:45},(_,i) => <ellipse key={i} rx={2+i*1.95} ry={4+i*3.42} cx={i%3} cy={i%5} stroke={i%3 ? "#994d26" : "#f6cd92"} strokeWidth={i%4===1?1.8:.85} opacity=".7" fill="none"/>)}
        <path d="M0 2 -40 -100 -25 -53 -8 -34Z M0 10 -62 114 -32 68Z" fill="#582f19"/>
      </g>}
      {letter === "C" && <g>
        <circle cx="225" cy="93" r="67" fill="#f8fbef" opacity=".85"/>
        {Array.from({length:17},(_,i) => <ellipse key={i} cx="107" cy="292" rx={98+15*i} ry={22+3*i+i*i*.24} stroke={i%2?"#fff":"#527281"} strokeWidth={i%3 ? 1 : 2} opacity=".48" fill="none"/>)}
        {[[261,165,7],[283,136,4],[277,194,11],[58,250,17],[80,218,6],[58,182,3]].map(([x,y,r],i) =>
          <g key={i}><circle cx={x} cy={y} r={r} fill={fill("glass")} stroke="#fff8"/><circle cx={x-r*.37} cy={y-r*.42} r={r*.18} fill="white"/></g>)}
      </g>}
      <path d="M87 296 250 223 344 247 226 305Z" fill={shade} opacity=".52" filter={fill("blur")}/>
      <ellipse cx="166" cy="303" rx="83" ry="8" fill="#291e12" opacity=".65" filter={fill("blur")}/>
      <path d="M94 301 20 350 150 306 182 346 228 304Z" fill="#fffeda" opacity=".76" filter={fill("blur")}/>
      <rect x="137" y="110" width="46" height="30" rx="4" fill={fill("gold")}/>
      <rect x="114" y="58" width="92" height="62" rx="9" fill={fill("cap")}/>
      <path d="M120 60Q143 56 199 60" fill="none" stroke="#fff8"/>
      <rect x="83" y="132" width="154" height="172" rx="24" fill="#fff3" stroke="#fff9" strokeWidth="2"/>
      <rect x="92" y="145" width="136" height="145" rx="15" fill={fill("liquid")} opacity=".85" stroke={shade} strokeOpacity=".45"/>
      <path d="M91 154H229M94 294Q152 303 226 294" stroke="white" strokeWidth="3" opacity=".68" fill="none"/>
      <rect x="83" y="132" width="154" height="172" rx="24" fill={fill("glass")}/>
      <path d="M89 253V157Q89 137 109 137H209" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".85"/>
      <rect x="105" y="172" width="110" height="92" fill="#63552c" opacity=".24"/>
      <rect x="105" y="170" width="110" height="92" fill="#faf8ef"/>
      <g fill="#312e24" textAnchor="middle" fontFamily="Songti SC, STSong, serif">
        <text x="160" y="204" fontSize="23">闻 屿</text>
        <text x="160" y="228" fontSize="11">雨 后 茶 园</text>
        <text x="160" y="248" fontSize="8" fontFamily="Georgia, serif">EAU DE PARFUM　50 mL</text>
      </g>
      {letter === "A" && <g><use href={`#${id("sprig")}`} transform="translate(-4 328) rotate(-21)"/><use href={`#${id("sprig")}`} transform="translate(-8 324) rotate(12) scale(1.3)"/></g>}
      <rect width="320" height="364" filter={fill("grain")} opacity=".095"/>
    </svg>
  )
}

const Proof = memo(StillLife)

export default function DesignCraft() {
  const tea = useCampaign("design-craft", scent, { checkBrief: true })
  return (
    <main className="wenyu" lang="zh-CN">
      <header>
        <div className="wy-brand" translate="no"><strong>Muse</strong><span>AI Campaign Studio</span></div>
        <span translate="no">GPT-6.3 Astra</span>
      </header>
      <div className="wy-heading">
        <h1>闻屿 <span>雨后茶园 · 淡香精首发</span></h1>
        <div className="wy-tools">
          <span aria-live="polite">{tea.toolStatus || `第 ${tea.version} 版${tea.dirty ? " · 未保存" : ""}`}</span>
          <button onClick={tea.save} disabled={tea.busy} aria-label="保存 Save"><Save aria-hidden="true"/>保存</button>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="导出 Export" disabled={tea.busy}>导出<ChevronDown aria-hidden="true"/></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 motion-reduce:animate-none!">
              <DropdownMenuGroup>
                <DropdownMenuItem className="min-h-11" onClick={tea.download}><Download aria-hidden="true"/>全部方案 JSON</DropdownMenuItem>
                <DropdownMenuItem className="min-h-11" onClick={tea.downloadText}><FileText aria-hidden="true"/>当前文案 TXT</DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="wy-desk">
        <section aria-label="创意校样">
          <div className="wy-proofs" role="group" aria-label="创意方向">
            {letters.map(letter => (
              <button key={letter} aria-pressed={letter === tea.direction} onClick={() => tea.select(letter)}>
                <span className="wy-image" style={{filter:tea.filter}}><Proof letter={letter}/></span>
                <span className="wy-name">{letter}　{scent.concepts[letter][0]}{letter === tea.direction && <Check aria-hidden="true"/>}</span>
              </button>
            ))}
          </div>
          <div className="wy-review">
            <article aria-live="polite">
              <h2>{tea.title}</h2>
              <p>{tea.caption}</p>
              <span>{tea.settings.渠道}　·　{tea.action}</span>
            </article>
            <table>
              <caption>{tea.direction} · 模拟预估{tea.organic && " · 自然触达"}</caption>
              <thead><tr><th scope="col">方向</th>{labels.map(label => <th scope="col" key={label} translate="no">{label}</th>)}</tr></thead>
              <tbody>{letters.map(letter => (
                <tr key={letter} aria-current={tea.direction === letter ? "true" : undefined}>
                  <th scope="row">{letter}</th>
                  {tea.forecast(letter).map((value, i) => <td key={labels[i]}>{value}</td>)}
                </tr>
              ))}</tbody>
            </table>
            <span className="sr-only" aria-live="polite">{tea.direction}，模拟预估 {tea.metrics.join("，")}</span>
          </div>
        </section>
        <aside>
          <form onSubmit={event => { event.preventDefault(); tea.generate() }}>
            <div className="wy-label"><label htmlFor="wy-brief">创意 Brief</label><span>{tea.brief.length} / 280</span></div>
            <textarea id="wy-brief" name="brief" autoComplete="off" rows={4} placeholder="例如，邀请读者预约春茶试香…" {...tea.briefProps}/>
            {tea.invalid && <p role="alert" id="brief-error">{tea.error}</p>}
            <fieldset disabled={tea.busy}>
              <legend className="sr-only">创意与投放</legend>
              {fields.map(field => (
                <label key={field}>{field}
                  <span><select name={field} autoComplete="off" value={tea.settings[field]} onChange={event => tea.change(field, event.target.value)}>
                    {tea.options[field].map(value => <option key={value}>{value}</option>)}
                  </select><ChevronDown aria-hidden="true"/></span>
                </label>
              ))}
            </fieldset>
            <button type="submit" aria-disabled={tea.busy} aria-busy={tea.busy}>
              {tea.busy && <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin"/>}{tea.generateText}
            </button>
            <p role="status" data-failed={tea.failed}>{tea.feedback}</p>
          </form>
          <details>
            <summary><History aria-hidden="true"/>最近活动<ChevronDown aria-hidden="true"/></summary>
            <ol>{tea.events.map((event, i) => <li key={i}>{event}</li>)}</ol>
          </details>
        </aside>
      </div>
      <style>{`
        .wenyu{--ink:#202722;--dim:#5d655f;--rule:#d9ddd8;--green:#234d3a;--serif:"Songti SC",STSong,"Noto Serif CJK SC",serif;container-type:inline-size;min-height:100dvh;padding:0 max(4%,(100% - 1260px)/2) max(32px,env(safe-area-inset-bottom));background:#f4f5f2;color:var(--ink);font:400 .94rem/1.45 var(--font-ui);font-variant-numeric:tabular-nums;overflow-wrap:anywhere;color-scheme:light}
        .wenyu :where(header,.wy-brand,.wy-heading,.wy-tools,.wy-label,summary,fieldset label,button){display:flex;align-items:center;flex-wrap:wrap;gap:.6rem}
        .wenyu :is(header,.wy-heading,.wy-label,fieldset label){justify-content:space-between}
        .wenyu header{padding:1.15rem 0;border-bottom:1px solid var(--rule);color:var(--dim);font-size:.83rem}
        .wy-brand strong{font:700 1.65rem/1 Georgia,serif;letter-spacing:-.05em;color:var(--ink)}
        .wy-heading{padding:1.7rem 0 1.35rem}.wenyu h1{font:600 2rem/1.3 var(--serif);text-wrap:balance}
        .wenyu h1 span{font:500 1rem/1.45 var(--font-ui);margin-left:.5rem}
        .wy-tools>span,.wy-label span,.wenyu article span,.wenyu [role=status],.wenyu details,.wenyu caption{color:var(--dim);font-size:.84rem}
        .wenyu :is(button,select,summary){touch-action:manipulation;cursor:pointer;min-height:2.25rem}
        .wenyu button{justify-content:center;gap:.4rem;font-size:.91rem;font-weight:500}
        .wenyu :is(button,summary,fieldset label)>svg,.wenyu fieldset svg,.wenyu .wy-name svg{width:1.05rem;height:1.05rem;stroke-width:1.7}
        .wy-tools button{padding:0 .6rem;border-radius:.4rem}.wy-tools button:is(:hover,[aria-expanded=true]),.wenyu fieldset label:hover,.wenyu summary:hover{background:#e6eae4;color:var(--ink)}
        .wenyu :focus-visible{outline:3px solid #24654b;outline-offset:3px}.wenyu :is(:disabled,[aria-disabled=true]){cursor:wait}
        .wy-desk{display:grid;grid-template-columns:minmax(0,2.38fr) minmax(18.75rem,1fr);gap:3.4%;align-items:start}
        .wy-desk>section{padding:clamp(1rem,2cqw,2rem);background:white;border-radius:.9rem;min-width:0;container-type:inline-size}
        .wy-proofs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2%}
        .wy-proofs button{display:block;min-width:0;text-align:left;border-bottom:2px solid #e8ebe7}
        .wy-proofs button:hover{border-color:#829188}.wy-proofs button[aria-pressed=true]{border-color:var(--green);color:var(--green);font-weight:650}
        .wy-image{display:block;background:#eaece7;border-radius:.32rem;overflow:hidden}.wy-image svg{display:block;width:100%;height:auto}
        .wy-name{display:flex;align-items:center;justify-content:space-between;min-height:3.2rem;padding-inline:.2rem;flex-wrap:wrap}
        .wy-review{display:grid;grid-template-columns:minmax(0,1fr) minmax(18rem,45%);gap:1.65rem;padding:2rem 0 .5rem;align-items:start}
        .wenyu h2{font:600 clamp(1.6rem,4.4cqw,2.35rem)/1.35 var(--serif);text-wrap:balance}
        .wenyu article p{line-height:1.8;max-width:36em;margin:.6rem 0 1rem}
        .wenyu table{width:100%;font-size:.91rem;color:var(--dim);text-align:right}
        .wenyu caption{text-align:left;color:var(--ink);font-weight:600;margin-bottom:.32rem}
        .wenyu :is(th,td){padding:.3rem .28rem;font-weight:inherit}.wenyu th:first-child{text-align:left}
        .wenyu thead{font-size:.79rem}.wenyu [aria-current=true]{font-weight:650;color:var(--green);background:#edf2ed}
        .wenyu aside{min-width:0;padding-top:.65rem}.wy-label label{font-weight:600;font-size:1rem}
        .wenyu textarea{display:block;resize:vertical;background:white;border-radius:.55rem;width:100%;max-width:38em;min-height:8.4rem;line-height:1.75;padding:.8rem 1rem;margin:.8rem 0 .4rem}
        .wenyu fieldset{margin:.8rem 0 1.4rem;min-width:0}.wenyu fieldset label{min-height:3.2rem;border-bottom:1px solid var(--rule);color:var(--dim);font-size:.88rem}
        .wenyu fieldset span{display:flex;position:relative;align-items:center;max-width:100%}
        .wenyu select{appearance:none;background:transparent;color:var(--ink);text-align:right;font-weight:500;padding:0 1.7rem 0 .5rem;max-width:100%}
        .wenyu fieldset svg{position:absolute;right:.1rem;pointer-events:none}.wenyu option{color:var(--ink);background:white}
        .wenyu [type=submit]{width:100%;min-height:2.85rem;color:white;background:var(--green);border-radius:.5rem;font-size:.95rem}
        .wenyu [type=submit]:hover{background:#153d2d}.wenyu [role=status]{min-height:2.2rem;padding-top:.5rem}
        .wenyu [data-failed=true],.wenyu [role=alert]{color:#9c3228;font-size:.85rem}
        .wenyu summary{list-style:none;padding:.3rem 0}.wenyu summary::-webkit-details-marker{display:none}.wenyu summary svg:last-child{margin-left:auto}
        .wenyu details[open] svg:last-child{transform:rotate(180deg)}.wenyu li{padding:.26rem 0}
        @container (max-width:42rem){.wy-review{grid-template-columns:minmax(0,1fr);gap:1.15rem;padding-top:1.2rem}.wy-name{font-size:.85rem;min-height:2.8rem;padding:0}.wy-name svg{flex-shrink:0}}
        @container (max-width:57rem){.wy-desk{grid-template-columns:minmax(0,1fr);gap:1.25rem}.wenyu aside{padding:0 .25rem}.wenyu textarea,.wenyu select{font-size:1rem}.wenyu textarea{min-height:7rem}.wy-heading{padding:1rem 0}.wy-tools{gap:.35rem}.wy-tools>span{margin-right:auto}.wy-brand span{display:none}.wenyu :is(button,select,summary){min-height:44px}}
        @container (max-width:32rem){.wy-tools{width:100%}.wenyu h1{font-size:1.65rem}.wenyu h1 span{font-size:.925rem}.wenyu header{padding:.95rem 0}.wy-desk>section{padding:.85rem}.wenyu :is(th,td){padding-inline:.125rem}.wenyu table{font-size:.82rem}}
        @media(pointer:coarse){.wenyu :is(button,select,summary){min-height:44px}}
        @media(prefers-reduced-motion:reduce){.wenyu *{transition:none;animation:none}}
      `}</style>
    </main>
  )
}
