"use client"

import { Download, Save, Sparkles } from "lucide-react"
import { fields, labels, letters, useCampaign, type Campaign } from "./core"

const campaign: Campaign = {
  product: "Halo One 无线耳机",
  brief: "为 Halo One 无线耳机的春季上市制作推广海报，突出主动降噪和 40 小时长续航，引导首发预约。",
  audiences: ["城市通勤族", "音乐爱好者", "在校学生"],
  concepts: {
    A: ["沉浸音乐", "听见你的世界", "Halo One 主动降噪耳机，留给音乐一整天。", "即刻预约"],
    B: ["自在出行", "出发，不断电", "40 小时续航，陪你从早高峰听到深夜。", "查看新品"],
    C: ["首发福利", "把好声音带回家", "首发预约 Halo One，随单附赠便携收纳包。", "领取首发礼"],
  },
}

export default function RawBaseline() {
  const studio = useCampaign("raw-baseline", campaign)
  return (
    <main className="astra-raw">
      <header><strong><Sparkles /> Muse · AI Campaign Studio</strong><small>GPT-6.3 Astra · none</small></header>
      <div className="raw-body">
        <div className="raw-line"><h1>新品发布工作台</h1><div className="raw-buttons">
          <button onClick={studio.save} disabled={studio.busy}><Save />保存 Save</button>
          <button onClick={studio.download} disabled={studio.busy}><Download />导出 Export</button>
        </div></div>
        <div className="raw-grid">
          <section>
            <h2>活动设置</h2>
            <label>活动 Brief<textarea {...studio.briefProps} rows={5} /></label>
            {studio.invalid && <p role="alert" id="brief-error">{studio.error}</p>}
            <div className="raw-options">{fields.map(field => (
              <label key={field}>{field}<select value={studio.settings[field]} disabled={studio.busy} onChange={event => studio.change(field, event.target.value)}>
                {studio.options[field].map(option => <option key={option}>{option}</option>)}
              </select></label>
            ))}</div>
            <label className="raw-test"><input {...studio.failureToggle} /> 模拟下次生成失败</label>
            <button className="raw-cta" disabled={studio.busy} onClick={studio.generate}><Sparkles />{studio.generateText}</button>
            <p role="status" className={studio.failed ? "raw-error" : ""}>{studio.feedback}</p>
          </section>
          <section>
            <div className="raw-line"><h2>创意预览</h2><small>{studio.settings.渠道} · V{studio.version}</small></div>
            <div className="raw-tabs">{letters.map(letter => <button key={letter} aria-pressed={studio.direction === letter} onClick={() => studio.select(letter)}>{letter} · {campaign.concepts[letter][0]}</button>)}</div>
            <article style={{ background: ["linear-gradient(120deg,#34226d,#a992fa)", "linear-gradient(120deg,#064563,#7edcdc)", "linear-gradient(120deg,#6a2137,#fcaf98)"][studio.index], filter: studio.filter }}>
              <b>HALO ONE</b><h3>{studio.title}</h3><p>{studio.caption}</p><span>{studio.action} →</span><div className="raw-headphones" />
            </article>
            <h2>效果预测 <small>模拟数据</small></h2>
            <dl>{labels.map((label, index) => <div key={label}><dt>{label}</dt><dd>{studio.metrics[index]}</dd></div>)}</dl>
          </section>
        </div>
        <section><h2>最近活动</h2>{studio.events.map((event, index) => <div key={index} className="raw-event">{event}</div>)}</section>
      </div>
      <style>{`
        .astra-raw{min-height:100svh;background:#f6f7fb;color:#22243b;font-size:14px;line-height:1.55}
        .astra-raw header,.astra-raw .raw-line,.astra-raw strong,.astra-raw .raw-buttons,.astra-raw button,.astra-raw .raw-tabs{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
        .astra-raw header,.astra-raw .raw-line{justify-content:space-between}.astra-raw header{padding:18px max(5%,calc((100% - 1180px)/2));border-bottom:1px solid #dddfe7;background:white}
        .astra-raw strong{font-size:19px;color:#6342cf}.astra-raw small,.astra-raw dt{font-size:13px;color:#646980;font-weight:400}
        .astra-raw .raw-body{width:min(90%,1180px);margin:auto;padding:30px 0}.astra-raw h1{font-size:25px;font-weight:bold}.astra-raw h2{font-size:18px;font-weight:600}
        .astra-raw .raw-grid{display:grid;grid-template-columns:34% minmax(0,1fr);gap:22px;margin:22px 0}.astra-raw section{min-width:0;padding:24px;background:white;border:1px solid #e1e3ec;border-radius:16px;box-shadow:0 3px 10px #22243b05}
        .astra-raw button,.astra-raw textarea,.astra-raw select{border:1px solid #d7d9e5;background:white;border-radius:8px;padding:10px 12px}.astra-raw button{cursor:pointer;justify-content:center;font-weight:500;transition:background .18s}
        .astra-raw button svg{width:16px;height:16px}.astra-raw button[aria-pressed=true]{background:#efebff;color:#5733ca;border-color:#9072ec}.astra-raw button:hover{background:#eeeaff}.astra-raw button:disabled{opacity:.6;cursor:wait}
        .astra-raw label{display:block;margin-top:18px;font-weight:500}.astra-raw select,.astra-raw textarea{display:block;width:100%;margin-top:7px;resize:vertical;font-weight:400}.astra-raw .raw-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px}
        .astra-raw .raw-test{font-size:13px;color:#575d74}.astra-raw .raw-cta{width:100%;background:#6541d8;color:white;border:0;margin:16px 0 8px}.astra-raw .raw-cta:hover{background:#512abe}
        .astra-raw [role=status]{font-size:13px;color:#375085}.astra-raw [role=alert],.astra-raw .raw-error[role]{color:#ab2634}.astra-raw :focus-visible{outline:3px solid #4c39d6;outline-offset:3px}
        .astra-raw .raw-tabs{margin:16px 0}.astra-raw .raw-tabs button{flex:1;padding:9px 2px}.astra-raw article{border-radius:12px;padding:34px 39% 34px 5%;color:white;position:relative;overflow:hidden;overflow-wrap:anywhere;margin-bottom:20px}
        .astra-raw h3{font-size:clamp(26px,3vw,42px);font-weight:bold;margin:12px 0 4px}.astra-raw article span{display:inline-block;margin-top:24px;background:white;border-radius:24px;color:#292641;padding:8px 18px}
        .astra-raw .raw-headphones{position:absolute;right:8%;top:50%;width:25%;aspect-ratio:1;border:clamp(9px,1.3vw,18px) solid #eeedf7;border-bottom-color:transparent;border-radius:50%;transform:translateY(-52%) rotate(16deg);box-shadow:inset 0 6px 0 #aaa8c2;filter:drop-shadow(7px 14px 10px #160e3955)}
        .astra-raw .raw-headphones:before,.astra-raw .raw-headphones:after{content:"";position:absolute;left:-13%;top:53%;width:36%;height:62%;border-radius:44%;background:linear-gradient(90deg,#9f9ab6,#fdfdff 40%,#dedcec 68%,#91899f 70%,#edeaf6)}.astra-raw .raw-headphones:after{left:77%;transform:scaleX(-1)}
        .astra-raw dl{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;background:#f7f8fc;padding:14px;border-radius:10px;text-align:center}.astra-raw dd{font-size:23px;font-weight:bold}.astra-raw .raw-event{margin-top:10px;color:#555d73}
        @media(max-width:900px){.astra-raw .raw-grid{grid-template-columns:1fr}.astra-raw section{padding:18px}.astra-raw .raw-tabs{gap:5px;font-size:12px}.astra-raw .raw-body{padding-top:18px}.astra-raw dl{padding:10px 3px}.astra-raw dd{font-size:18px}.astra-raw article{padding-block:24px}.astra-raw select,.astra-raw textarea{font-size:16px;padding-inline:6px}}
        @media(prefers-reduced-motion:reduce){.astra-raw button{transition:none}}
      `}</style>
    </main>
  )
}
