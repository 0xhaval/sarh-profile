import { SlideBase, SlideProps, C, Reveal } from "./SlideBase";

export default function CoverSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} dark style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      <style>{`
        @keyframes gridPulse { 0%,100%{opacity:0.3} 50%{opacity:0.7} }
        @keyframes geoFloat { 0%,100%{transform:translateY(0) rotate(var(--r,45deg));opacity:0.25} 50%{transform:translateY(-16px) rotate(var(--r,45deg));opacity:0.6} }
        @keyframes neonPulse { 0%,100%{opacity:0.5} 50%{opacity:1} }
      `}</style>
      <div style={{ position:"absolute",inset:0, backgroundImage:"radial-gradient(circle, rgba(108,99,255,0.06) 1px, transparent 1px)", backgroundSize:"40px 40px", animation:"gridPulse 6s ease-in-out infinite" }} />
      <div style={{ position:"absolute", width:480, height:480, background:"radial-gradient(circle, rgba(108,99,255,0.14) 0%, rgba(0,212,255,0.04) 40%, transparent 70%)", top:"50%", left:"50%", transform:"translate(-50%,-50%)", animation:"neonPulse 4s ease-in-out infinite" }} />
      {[
        { w:60,h:60,top:"10%",right:"7%",r:"45deg",dur:"7s",delay:"0s" },
        { w:35,h:35,bottom:"20%",left:"10%",r:"30deg",dur:"9s",delay:"1s",br:"50%" },
        { w:50,h:50,top:"22%",left:"5%",r:"60deg",dur:"8s",delay:"2s" },
        { w:25,h:25,bottom:"32%",right:"14%",r:"15deg",dur:"6s",delay:"0.5s",br:"4px" },
        { w:40,h:40,top:"65%",left:"18%",r:"45deg",dur:"10s",delay:"3s" },
      ].map((g, i) => (
        <div key={i} style={{
          position:"absolute", border:"1.5px solid rgba(108,99,255,0.2)",
          width:g.w, height:g.h, top:(g as any).top, bottom:(g as any).bottom,
          right:(g as any).right, left:(g as any).left, borderRadius:(g as any).br,
          "--r":g.r, animation:`geoFloat ${g.dur} ${g.delay} ease-in-out infinite`, pointerEvents:"none",
        } as any} />
      ))}
      <div style={{ position:"relative", zIndex:2 }}>
        <Reveal active={active} delay={0.1}>
          <div style={{
            width:84, height:84, margin:"0 auto 20px",
            background:`linear-gradient(135deg, ${C.accent}, ${C.cyan})`,
            borderRadius:22, display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:36, color:C.white, boxShadow:`0 8px 40px rgba(108,99,255,0.4)`,
          }}>
            <i className="fas fa-microchip" />
          </div>
        </Reveal>
        <Reveal active={active} delay={0.15}>
          <div style={{ fontSize:13, fontWeight:400, color:C.cyan, letterSpacing:"5px", marginBottom:12, display:"flex", alignItems:"center", justifyContent:"center", gap:14 }}>
            <span style={{ display:"inline-block", width:30, height:1, background:C.cyan, opacity:0.5 }} />
            COMPANY PROFILE
            <span style={{ display:"inline-block", width:30, height:1, background:C.cyan, opacity:0.5 }} />
          </div>
        </Reveal>
        <Reveal active={active} delay={0.2}>
          <h1 style={{ fontSize:100, fontWeight:900, color:C.white, lineHeight:1.0, marginBottom:14, textShadow:`0 0 40px rgba(108,99,255,0.3)` }}>
            صرح التقني
          </h1>
        </Reveal>
        <Reveal active={active} delay={0.3}>
          <p style={{ fontSize:22, fontWeight:300, color:"rgba(255,255,255,0.65)", marginBottom:16, lineHeight:1.5 }}>
            رواد الأتمتة والذكاء الاصطناعي في العراق والوطن العربي
          </p>
        </Reveal>
        <Reveal active={active} delay={0.38}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:28, flexWrap:"wrap" }}>
            {["الأتمتة الذكية","الذكاء الاصطناعي","التحول الرقمي","حلول المؤسسات"].map((tag, i) => (
              <span key={i} style={{
                padding:"5px 16px", borderRadius:20,
                border:"1px solid rgba(108,99,255,0.35)", background:"rgba(108,99,255,0.08)",
                fontSize:14, color:"rgba(255,255,255,0.7)", fontWeight:300,
              }}>{tag}</span>
            ))}
          </div>
        </Reveal>
        <Reveal active={active} delay={0.45}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:16 }}>
            <div style={{ width:60, height:1, background:`linear-gradient(to right, transparent, ${C.accent})` }} />
            <div style={{ fontSize:14, fontWeight:300, color:"rgba(255,255,255,0.3)" }}>2025 — الملف التعريفي للشركة</div>
            <div style={{ width:60, height:1, background:`linear-gradient(to left, transparent, ${C.accent})` }} />
          </div>
        </Reveal>
      </div>
    </SlideBase>
  );
}
