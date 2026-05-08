import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

export default function ContactSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"4.5vh 5vw 5vh" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:"40px", height:"3px", background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:"2px", marginBottom:"8px" }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:"clamp(22px,3.8vh,42px)", fontWeight:900, color:C.textDark, marginBottom:"6px" }}>تواصل معنا</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:"clamp(11px,1.6vh,17px)", fontWeight:300, color:C.textMuted, marginBottom:"2.5vh" }}>
          نحن شركاؤكم في رحلة التحول الرقمي — تواصلوا معنا لبدء مشروعكم التقني اليوم
        </p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"clamp(20px,4vw,60px)" }}>
        <Reveal active={active} delay={0.35}>
          <div style={{ display:"flex", flexDirection:"column", gap:"clamp(10px,1.5vh,20px)" }}>
            <div style={{
              background:C.offWhite, borderRadius:"16px",
              padding:"clamp(16px,2.5vh,28px)", border:`1px solid ${C.border}`,
            }}>
              <h3 style={{ fontSize:"clamp(13px,1.8vh,20px)", fontWeight:700, color:C.textDark, marginBottom:"1.5vh", display:"flex", alignItems:"center", gap:"10px" }}>
                <i className="fas fa-location-dot" style={{ color:C.accent }} />
                موقعنا
              </h3>
              <p style={{ fontSize:"clamp(11px,1.5vh,17px)", fontWeight:300, color:C.textBody, lineHeight:1.7 }}>
                العراق، بغداد<br />
                منطقة المنصور
              </p>
            </div>
            <div style={{
              background:C.offWhite, borderRadius:"16px",
              padding:"clamp(16px,2.5vh,28px)", border:`1px solid ${C.border}`,
            }}>
              <h3 style={{ fontSize:"clamp(13px,1.8vh,20px)", fontWeight:700, color:C.textDark, marginBottom:"1.5vh", display:"flex", alignItems:"center", gap:"10px" }}>
                <i className="fas fa-envelope" style={{ color:C.accent }} />
                البريد الإلكتروني
              </h3>
              <p style={{ fontSize:"clamp(11px,1.5vh,17px)", fontWeight:300, color:C.textBody, lineHeight:1.7 }}>
                info@sarh-tech.iq<br />
                <span style={{ color:C.textMuted, fontSize:"0.9em" }}>للاستفسارات والمشاريع الجديدة</span>
              </p>
            </div>
            <div style={{
              background:C.offWhite, borderRadius:"16px",
              padding:"clamp(16px,2.5vh,28px)", border:`1px solid ${C.border}`,
            }}>
              <h3 style={{ fontSize:"clamp(13px,1.8vh,20px)", fontWeight:700, color:C.textDark, marginBottom:"1.5vh" }}>
                تابعنا على منصات التواصل
              </h3>
              <div style={{ display:"flex", gap:"10px" }}>
                {[
                  { icon:"fab fa-linkedin-in" },
                  { icon:"fab fa-x-twitter" },
                  { icon:"fab fa-instagram" },
                  { icon:"fab fa-youtube" },
                ].map((s, i) => (
                  <div key={i} style={{
                    width:"42px", height:"42px", borderRadius:"12px",
                    background:C.accentGlow, color:C.accent,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:"16px", transition:"all 0.3s ease", cursor:"pointer",
                    border:`1px solid rgba(108,99,255,0.2)`,
                  }}
                    onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.background=`linear-gradient(135deg,${C.accent},${C.accentBright})`; el.style.color=C.white; el.style.boxShadow=`0 4px 16px rgba(108,99,255,0.35)`; el.style.transform="translateY(-2px)"; }}
                    onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.background=C.accentGlow; el.style.color=C.accent; el.style.boxShadow="none"; el.style.transform="none"; }}
                  >
                    <i className={s.icon} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal active={active} delay={0.45}>
          <div style={{
            background:`linear-gradient(145deg, ${C.primaryDark}, ${C.primaryLight})`,
            borderRadius:"18px", display:"flex", flexDirection:"column",
            alignItems:"center", justifyContent:"center",
            padding:"clamp(24px,3.5vh,48px) clamp(20px,2.5vw,36px)",
            position:"relative", overflow:"hidden",
            height:"100%", border:"1px solid rgba(108,99,255,0.2)",
            boxShadow:"0 8px 40px rgba(3,12,26,0.3)",
          }}>
            <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle, rgba(108,99,255,0.05) 1px, transparent 1px)", backgroundSize:"28px 28px" }} />
            <div style={{ position:"absolute", top:"-60px", right:"-60px", width:"200px", height:"200px", background:`radial-gradient(circle, rgba(108,99,255,0.15) 0%, transparent 60%)` }} />
            <div style={{ position:"absolute", bottom:"-40px", left:"-40px", width:"160px", height:"160px", background:`radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 60%)` }} />
            <div style={{ position:"relative", zIndex:1, textAlign:"center", width:"100%" }}>
              <div style={{ fontSize:"clamp(36px,5vh,60px)", marginBottom:"1.5vh" }}>🚀</div>
              <h3 style={{ fontSize:"clamp(18px,2.8vh,34px)", fontWeight:900, color:C.white, marginBottom:"1vh", lineHeight:1.3 }}>
                ابدأ رحلتك<br />
                <span style={{ background:`linear-gradient(135deg,${C.accentBright},${C.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                  الرقمية معنا
                </span>
              </h3>
              <p style={{ fontSize:"clamp(10px,1.4vh,16px)", fontWeight:300, color:"rgba(255,255,255,0.5)", marginBottom:"2.5vh", lineHeight:1.6 }}>
                فريقنا جاهز لمناقشة مشروعكم وتقديم الحل التقني المثالي الذي يناسب أهدافكم وميزانيتكم
              </p>
              <div style={{ display:"flex", flexDirection:"column", gap:"10px", width:"100%" }}>
                <div style={{
                  padding:"clamp(10px,1.5vh,16px)", borderRadius:"12px",
                  background:`linear-gradient(135deg, ${C.accent}, ${C.accentBright})`,
                  fontSize:"clamp(12px,1.7vh,18px)", fontWeight:700, color:C.white,
                  cursor:"pointer", transition:"all 0.3s ease",
                  boxShadow:`0 6px 24px rgba(108,99,255,0.4)`,
                }}
                  onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.transform="translateY(-2px)"; el.style.boxShadow=`0 10px 32px rgba(108,99,255,0.5)`; }}
                  onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.transform="none"; el.style.boxShadow=`0 6px 24px rgba(108,99,255,0.4)`; }}
                >
                  احصل على استشارة مجانية
                </div>
                <div style={{
                  padding:"clamp(10px,1.5vh,16px)", borderRadius:"12px",
                  border:`1px solid rgba(108,99,255,0.3)`,
                  fontSize:"clamp(12px,1.7vh,18px)", fontWeight:400, color:"rgba(255,255,255,0.7)",
                  cursor:"pointer", transition:"all 0.3s ease",
                }}
                  onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.color=C.white; el.style.background="rgba(108,99,255,0.1)"; }}
                  onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor="rgba(108,99,255,0.3)"; el.style.color="rgba(255,255,255,0.7)"; el.style.background="transparent"; }}
                >
                  www.sarh-tech.iq
                </div>
              </div>
              <p style={{ marginTop:"1.5vh", fontSize:"clamp(9px,1.1vh,13px)", color:"rgba(255,255,255,0.25)" }}>
                نرد على جميع الطلبات خلال 24 ساعة
              </p>
            </div>
          </div>
        </Reveal>
      </div>
      <SlideFooter page="13" />
    </SlideBase>
  );
}
