import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

export default function VisionMissionSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"44px 60px 44px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>رؤيتنا ورسالتنا</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:20 }}>نقود مستقبل الأتمتة والذكاء الاصطناعي في المنطقة العربية</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:18 }}>
        <Reveal active={active} delay={0.35}>
          <div style={{
            padding:"24px 28px", borderRadius:16,
            background:`linear-gradient(145deg,${C.primaryDark},${C.primaryLight})`,
            border:"1px solid rgba(108,99,255,0.2)", position:"relative", overflow:"hidden",
          }}>
            <div style={{ position:"absolute", top:0, right:0, width:100, height:100, background:"radial-gradient(circle,rgba(108,99,255,0.15) 0%,transparent 70%)" }} />
            <div style={{ fontSize:12, fontWeight:700, color:C.accentBright, letterSpacing:"2px", marginBottom:10, display:"flex", alignItems:"center", gap:8 }}>
              <i className="fas fa-eye" style={{ color:C.cyan }} /> رؤيتنا
            </div>
            <p style={{ fontSize:17, fontWeight:300, lineHeight:1.8, color:"rgba(255,255,255,0.85)" }}>
              أن نكون المرجع التقني الأول في العراق والوطن العربي لحلول الأتمتة والذكاء الاصطناعي — نحول المستحيل التقني إلى واقع، ونضع شركاتنا في مقدمة السباق العالمي نحو التحول الرقمي الكامل.
            </p>
          </div>
        </Reveal>
        <Reveal active={active} delay={0.45}>
          <div style={{ padding:"24px 28px", borderRadius:16, background:C.offWhite, border:`1px solid ${C.border}` }}>
            <div style={{ fontSize:12, fontWeight:700, color:C.accent, letterSpacing:"2px", marginBottom:10, display:"flex", alignItems:"center", gap:8 }}>
              <i className="fas fa-bullseye" style={{ color:C.accentDim }} /> رسالتنا
            </div>
            <p style={{ fontSize:17, fontWeight:300, lineHeight:1.8, color:C.textBody }}>
              تمكين المؤسسات من تحقيق قفزة نوعية عبر حلول تقنية مخصصة مبنية على الأتمتة الذكية والذكاء الاصطناعي — بخبرة استثنائية، واحترافية لا تُضاهى، والتزام راسخ بتحقيق نتائج قابلة للقياس.
            </p>
          </div>
        </Reveal>
      </div>
      <Reveal active={active} delay={0.55}>
        <h3 style={{ fontSize:20, fontWeight:700, color:C.textDark, marginBottom:14 }}>أهدافنا الاستراتيجية</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12 }}>
          {[
            { icon:"fa-robot", title:"قيادة الأتمتة", desc:"تحويل 100% من عمليات عملائنا لأتمتة كاملة بحلول 2026" },
            { icon:"fa-globe", title:"التوسع الإقليمي", desc:"حضور فعّال في 10 دول عربية بحلول 2027" },
            { icon:"fa-brain", title:"الذكاء الاصطناعي", desc:"دمج AI في كل حل نقدمه بشكل مخصص وقابل للتطور" },
            { icon:"fa-chart-line", title:"نمو لا حدود له", desc:"مضاعفة قدراتنا التقنية وفريقنا كل عامين" },
          ].map((g, i) => (
            <div key={i} style={{
              textAlign:"center", padding:"16px 12px", borderRadius:12,
              background:C.offWhite, border:`1px solid ${C.border}`, transition:"all 0.3s ease",
            }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.background=C.accentGlow; el.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.background=C.offWhite; el.style.transform="none"; }}
            >
              <i className={`fas ${g.icon}`} style={{ fontSize:26, color:C.accent, marginBottom:8, display:"block" }} />
              <h4 style={{ fontSize:15, fontWeight:700, color:C.textDark, marginBottom:5 }}>{g.title}</h4>
              <p style={{ fontSize:12, fontWeight:300, color:C.textMuted, lineHeight:1.5 }}>{g.desc}</p>
            </div>
          ))}
        </div>
      </Reveal>
      <SlideFooter page="04" />
    </SlideBase>
  );
}
