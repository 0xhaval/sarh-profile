import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const values = [
  { icon:"fa-rocket", title:"التميز المطلق", desc:"نضع أعلى معايير الجودة في كل سطر كود وكل حل نبنيه" },
  { icon:"fa-handshake", title:"النزاهة والأمانة", desc:"شفافية كاملة في تعاملاتنا وأمانة في كل التزاماتنا" },
  { icon:"fa-lightbulb", title:"الابتكار المستمر", desc:"نتبنى أحدث تقنيات AI والأتمتة ونبحث دائماً عن الحل الأذكى" },
  { icon:"fa-users", title:"قوة الفريق", desc:"نؤمن بالعمل الجماعي وبناء فرق متكاملة تحقق المستحيل" },
  { icon:"fa-infinity", title:"الاستدامة الرقمية", desc:"حلول تنمو مع أعمالكم وتتكيف مع المستقبل دون إعادة بناء" },
  { icon:"fa-heart", title:"العميل في المقدمة", desc:"رضا عميلنا هو مقياسنا الأول لنجاح كل مشروع ننفذه" },
];

export default function ValuesSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"44px 60px 44px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>قيمنا</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:24 }}>المبادئ التي تُعرّفنا وتُميّزنا في عالم التقنية</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:14 }}>
        {values.map((v, i) => (
          <Reveal key={i} active={active} delay={0.35 + i * 0.07}>
            <div style={{
              textAlign:"center", padding:"20px 12px", borderRadius:14,
              background:C.offWhite, border:`1px solid ${C.border}`, transition:"all 0.3s ease",
            }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.background=C.accentGlow; el.style.borderColor="rgba(108,99,255,0.3)"; el.style.transform="translateY(-3px)"; el.style.boxShadow=C.cardHoverShadow; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.background=C.offWhite; el.style.borderColor=C.border; el.style.transform="none"; el.style.boxShadow="none"; }}
            >
              <i className={`fas ${v.icon}`} style={{ fontSize:30, color:C.accent, marginBottom:10, display:"block" }} />
              <h4 style={{ fontSize:15, fontWeight:700, color:C.textDark, marginBottom:6 }}>{v.title}</h4>
              <p style={{ fontSize:12, fontWeight:300, color:C.textMuted, lineHeight:1.6 }}>{v.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal active={active} delay={0.9}>
        <div style={{
          marginTop:22, padding:"18px 28px", borderRadius:14,
          background:`linear-gradient(145deg,${C.primaryDark},${C.primaryLight})`,
          border:"1px solid rgba(108,99,255,0.2)", position:"relative", overflow:"hidden",
        }}>
          <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle,rgba(108,99,255,0.04) 1px,transparent 1px)", backgroundSize:"24px 24px" }} />
          <p style={{ position:"relative", zIndex:1, fontSize:17, fontWeight:300, color:"rgba(255,255,255,0.85)", lineHeight:1.7, textAlign:"center" }}>
            "لسنا مجرد شركة برمجة — نحن شركاء في بناء مستقبلكم الرقمي. نؤمن بأن الأتمتة والذكاء الاصطناعي ليسا رفاهية بل ضرورة حتمية لكل مؤسسة تريد البقاء في الصدارة"
          </p>
        </div>
      </Reveal>
      <SlideFooter page="06" />
    </SlideBase>
  );
}
