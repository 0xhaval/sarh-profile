import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const items = [
  { num:"01", title:"من نحن", page:"03", icon:"fa-building" },
  { num:"02", title:"رؤيتنا ورسالتنا", page:"04", icon:"fa-eye" },
  { num:"03", title:"خدماتنا", page:"05", icon:"fa-gear" },
  { num:"04", title:"قيمنا", page:"06", icon:"fa-star" },
  { num:"05", title:"نظام ERP المتكامل", page:"07", icon:"fa-layer-group" },
  { num:"06", title:"المكدس التقني", page:"08", icon:"fa-laptop-code" },
  { num:"07", title:"منهجية العمل", page:"09", icon:"fa-list-check" },
  { num:"08", title:"لماذا تختارنا", page:"10", icon:"fa-trophy" },
  { num:"09", title:"عملاؤنا وشركاؤنا", page:"11", icon:"fa-handshake" },
  { num:"10", title:"دراسات الحالة", page:"12", icon:"fa-chart-bar" },
];

export default function TocSlide({ state, goTo }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding: "44px 60px 44px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>فهرس المحتويات</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:24 }}>نظرة شاملة على محتويات هذا الملف التعريفي</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"0 80px" }}>
        {items.map((item, i) => (
          <Reveal key={i} active={active} delay={0.33 + i * 0.05}>
            <div onClick={() => goTo(i + 2)} style={{
              display:"flex", alignItems:"center", gap:18,
              padding:"12px 0", borderBottom:`1px solid ${C.border}`,
              cursor:"pointer", transition:"all 0.25s ease",
            }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.paddingRight="10px"; (el.querySelector(".toc-title") as HTMLElement).style.color=C.accentDim; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.paddingRight="0"; (el.querySelector(".toc-title") as HTMLElement).style.color=C.textDark; }}
            >
              <span style={{ fontSize:30, fontWeight:900, background:`linear-gradient(135deg,${C.accent},${C.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", minWidth:48 }}>
                {item.num}
              </span>
              <i className={`fas ${item.icon}`} style={{ color:C.textMuted, fontSize:16, width:20, textAlign:"center" }} />
              <span className="toc-title" style={{ fontSize:19, fontWeight:700, color:C.textDark, flex:1, transition:"color 0.25s ease" }}>{item.title}</span>
              <span style={{ fontSize:14, fontWeight:300, color:C.textMuted }}>{item.page}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <SlideFooter page="02" />
    </SlideBase>
  );
}
