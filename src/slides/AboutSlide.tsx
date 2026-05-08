import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const stats = [
  { value:"15+", label:"سنة خبرة" },
  { value:"350+", label:"مشروع منجز" },
  { value:"120+", label:"عميل راضٍ" },
  { value:"200+", label:"متخصص تقني" },
];

export default function AboutSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"44px 60px 44px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>من نحن</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:20 }}>شركة تقنية رائدة في الأتمتة والذكاء الاصطناعي — نُحوِّل العمليات إلى أنظمة ذكية</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"1.3fr 0.7fr", gap:48 }}>
        <Reveal active={active} delay={0.35}>
          <div>
            <p style={{ fontSize:16, fontWeight:300, color:C.textBody, lineHeight:1.85, marginBottom:12 }}>
              <strong style={{ color:C.accent, fontWeight:700 }}>صرح التقني</strong> شركة متخصصة في تصميم وتطوير الأنظمة البرمجية المؤسسية المدعومة بالأتمتة الذكية والذكاء الاصطناعي. نُعدّ المرجع التقني الأول في العراق لمن يسعى إلى التحول الرقمي الكامل وتحقيق نتائج قابلة للقياس.
            </p>
            <p style={{ fontSize:16, fontWeight:300, color:C.textBody, lineHeight:1.85, marginBottom:12 }}>
              نمتلك خبرة عميقة في بناء المشاريع الكبرى — من أنظمة ERP الضخمة وإدارة المستشفيات والجامعات، إلى حلول الأتمتة الكاملة وتطبيقات الذكاء الاصطناعي التوليدي وبنية السيرفرات المؤسسية.
            </p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginTop:16 }}>
              {stats.map((s, i) => (
                <div key={i} style={{
                  background:C.offWhite, borderRadius:12, padding:"14px 16px", textAlign:"center",
                  border:`1px solid ${C.border}`, transition:"all 0.3s ease",
                }}
                  onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.boxShadow=C.cardHoverShadow; }}
                  onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.boxShadow="none"; }}
                >
                  <div style={{ fontSize:40, fontWeight:900, background:`linear-gradient(135deg,${C.accent},${C.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1.1 }}>{s.value}</div>
                  <div style={{ fontSize:14, fontWeight:300, color:C.textMuted, marginTop:4 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal active={active} delay={0.45}>
          <div style={{
            background:`linear-gradient(160deg,${C.primaryDark},${C.primaryLight})`,
            borderRadius:18, padding:"20px 22px",
            border:"1px solid rgba(108,99,255,0.15)",
            boxShadow:"0 8px 40px rgba(3,12,26,0.3)",
          }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.cyan, letterSpacing:"2px", marginBottom:10 }}>قدراتنا الأساسية</div>
            {[
              { icon:"fa-robot", text:"أتمتة العمليات الذكية (RPA & AI)" },
              { icon:"fa-brain", text:"الذكاء الاصطناعي التوليدي" },
              { icon:"fa-layer-group", text:"أنظمة ERP الضخمة والمتكاملة" },
              { icon:"fa-mobile-screen", text:"تطبيقات الهاتف (iOS, Android, Flutter)" },
              { icon:"fa-server", text:"السيرفرات والبنية التحتية" },
              { icon:"fa-hospital", text:"أنظمة إدارة المستشفيات والصحة" },
              { icon:"fa-graduation-cap", text:"أنظمة إدارة التعليم والجامعات" },
              { icon:"fa-shield-halved", text:"الأمن السيبراني والامتثال" },
            ].map((item, i) => (
              <div key={i} style={{
                display:"flex", alignItems:"center", gap:10,
                padding:"8px 12px", borderRadius:10, marginBottom:5,
                background:"rgba(108,99,255,0.08)", border:"1px solid rgba(108,99,255,0.12)",
                transition:"all 0.25s ease",
              }}
                onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.background="rgba(108,99,255,0.18)"; }}
                onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.background="rgba(108,99,255,0.08)"; }}
              >
                <i className={`fas ${item.icon}`} style={{ color:C.accentBright, fontSize:13, width:16, textAlign:"center" }} />
                <span style={{ color:"rgba(255,255,255,0.85)", fontSize:14, fontWeight:300 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <SlideFooter page="03" />
    </SlideBase>
  );
}
