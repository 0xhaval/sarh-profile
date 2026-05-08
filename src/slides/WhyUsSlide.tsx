import { SlideBase, SlideProps, C, Reveal, SlideFooter } from "./SlideBase";

const reasons = [
  { icon:"fa-robot", title:"خبراء الأتمتة الأول", desc:"الفريق الأول في العراق المتخصص في أتمتة العمليات والذكاء الاصطناعي بعمق تقني لا مثيل له" },
  { icon:"fa-medal", title:"سجل حافل بالإنجازات", desc:"أكثر من 350 مشروعاً ناجحاً عبر قطاعات الصحة والتعليم والصناعة والخدمات" },
  { icon:"fa-puzzle-piece", title:"حلول مخصصة 100%", desc:"لا نقدم قوالب جاهزة — نبني كل حل من الصفر ليناسب طبيعة أعمالكم بالضبط" },
  { icon:"fa-bolt", title:"تنفيذ فائق السرعة", desc:"منهجية Agile تضمن تسليم مشاريعكم في الوقت المحدد وبجودة استثنائية" },
  { icon:"fa-clock", title:"دعم فني 24/7/365", desc:"فريق دعم متخصص متاح على مدار الساعة طوال أيام السنة بدون استثناء" },
  { icon:"fa-chart-line", title:"عائد استثمار مضمون", desc:"حلولنا تحقق عائداً قابلاً للقياس — متوسط توفير 40% في التكاليف التشغيلية" },
  { icon:"fa-globe", title:"خبرة بالمعايير العالمية", desc:"فريق يحمل شهادات عالمية معتمدة ويواكب أحدث المعايير التقنية العالمية" },
  { icon:"fa-shield-halved", title:"أمان وامتثال كامل", desc:"التزام راسخ بمعايير الأمان والخصوصية المحلية والدولية في كل مشروع" },
];

export default function WhyUsSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} dark style={{ padding:"44px 60px 44px" }}>
      <div style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(circle,rgba(108,99,255,0.05) 1px,transparent 1px)", backgroundSize:"36px 36px", pointerEvents:"none" }} />
      <div style={{ position:"absolute", top:-100, right:-100, width:400, height:400, background:"radial-gradient(circle,rgba(108,99,255,0.12) 0%,transparent 60%)", pointerEvents:"none" }} />
      <div style={{ position:"absolute", bottom:-80, left:-80, width:300, height:300, background:`radial-gradient(circle,rgba(0,212,255,0.08) 0%,transparent 60%)`, pointerEvents:"none" }} />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.white, marginBottom:6 }}>لماذا تختار صرح التقني؟</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:"rgba(255,255,255,0.5)", marginBottom:22 }}>لأننا لسنا مجرد شركة برمجة — نحن شريك تقني استراتيجي يصنع الفارق</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14 }}>
        {reasons.map((r, i) => (
          <Reveal key={i} active={active} delay={0.35 + i * 0.06}>
            <div style={{
              padding:"18px 16px", background:"rgba(255,255,255,0.04)",
              borderRadius:14, textAlign:"center",
              border:"1px solid rgba(108,99,255,0.15)",
              borderBottom:"3px solid rgba(108,99,255,0.25)",
              transition:"all 0.3s ease",
            }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.borderBottomColor=C.accent; el.style.boxShadow=C.cardHoverShadow; el.style.transform="translateY(-3px)"; el.style.background="rgba(108,99,255,0.1)"; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor="rgba(108,99,255,0.15)"; el.style.borderBottomColor="rgba(108,99,255,0.25)"; el.style.boxShadow="none"; el.style.transform="none"; el.style.background="rgba(255,255,255,0.04)"; }}
            >
              <div style={{ width:46, height:46, borderRadius:12, background:`linear-gradient(135deg,${C.accent},${C.accentBright})`, color:C.white, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, margin:"0 auto 12px", boxShadow:`0 4px 16px rgba(108,99,255,0.3)` }}>
                <i className={`fas ${r.icon}`} />
              </div>
              <h4 style={{ fontSize:14, fontWeight:700, color:C.white, marginBottom:6, lineHeight:1.3 }}>{r.title}</h4>
              <p style={{ fontSize:12, fontWeight:300, color:"rgba(255,255,255,0.45)", lineHeight:1.5 }}>{r.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <SlideFooter page="10" dark />
    </SlideBase>
  );
}
