import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const cases = [
  {
    industry:"قطاع التجزئة والتوزيع",
    title:"أتمتة سلسلة متاجر متعددة الفروع",
    challenge:"تبعثر البيانات بين الفروع وصعوبة الرؤية التشغيلية الشاملة مما أعاق اتخاذ القرارات الاستراتيجية بشكل فوري",
    solution:"نظام ERP مركزي مع لوحة تحكم ذكية مدعومة بالذكاء الاصطناعي لتحليل الأداء وأتمتة طلبات الشراء تلقائياً",
    results:[
      { val:"30%", desc:"تخفيض في التكاليف التشغيلية" },
      { val:"120+", desc:"ساعة عمل موفرة أسبوعياً" },
      { val:"45%", desc:"تحسن في دوران المخزون" },
    ],
    icon:"fa-store",
  },
  {
    industry:"قطاع الرعاية الصحية",
    title:"تحول رقمي شامل لمنظومة مستشفى",
    challenge:"الاعتماد الكلي على السجلات الورقية وبطء استرجاع الملفات الطبية وأخطاء متكررة تؤثر على جودة الرعاية الصحية",
    solution:"منظومة إدارة مستشفى متكاملة تشمل السجلات الإلكترونية وأتمتة الجدولة والمخزون الدوائي ونظام التنبيه الذكي",
    results:[
      { val:"60%", desc:"تقليل الأخطاء الطبية" },
      { val:"85%", desc:"تسريع استرجاع السجلات" },
      { val:"200+", desc:"عملية يومية تُؤتمَت" },
    ],
    icon:"fa-hospital",
  },
  {
    industry:"قطاع التعليم العالي",
    title:"نظام إدارة أكاديمي لكلية جامعية",
    challenge:"عمليات قبول وتسجيل ودرجات وجداول يدوية بالكامل تستنزف وقت الطاقم الأكاديمي وتسبب أخطاء في السجلات",
    solution:"بوابة أكاديمية متكاملة تُؤتمت القبول والتسجيل وإدارة الجداول والدرجات مع تقارير إدارية آنية ومؤشرات الأداء",
    results:[
      { val:"90%", desc:"أتمتة العمليات الإدارية" },
      { val:"60+", desc:"ساعة عمل موفرة أسبوعياً" },
      { val:"99%", desc:"دقة في السجلات الطلابية" },
    ],
    icon:"fa-graduation-cap",
  },
];

export default function CaseStudiesSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"44px 60px 44px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>دراسات الحالة</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:22 }}>نتائج حقيقية وقابلة للقياس — كيف تُحوِّل حلولنا العمليات إلى منظومة ذكية</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
        {cases.map((c, i) => (
          <Reveal key={i} active={active} delay={0.35 + i * 0.1}>
            <div style={{ background:C.offWhite, borderRadius:16, overflow:"hidden", border:`1px solid ${C.border}`, transition:"all 0.3s ease", display:"flex", flexDirection:"column" }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.boxShadow=C.cardHoverShadow; el.style.transform="translateY(-4px)"; el.style.borderColor=C.accent; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.boxShadow="none"; el.style.transform="none"; el.style.borderColor=C.border; }}
            >
              <div style={{ padding:"18px 22px", background:`linear-gradient(145deg,${C.primaryDark},${C.primaryLight})`, color:C.white, position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:0, right:0, width:80, height:80, background:"radial-gradient(circle,rgba(108,99,255,0.2) 0%,transparent 70%)" }} />
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:6 }}>
                  <i className={`fas ${c.icon}`} style={{ color:C.cyan, fontSize:15 }} />
                  <span style={{ fontSize:12, fontWeight:400, color:C.cyan }}>{c.industry}</span>
                </div>
                <h4 style={{ fontSize:18, fontWeight:700, position:"relative", zIndex:1, lineHeight:1.4 }}>{c.title}</h4>
              </div>
              <div style={{ padding:"18px 22px", flex:1, display:"flex", flexDirection:"column" }}>
                <div style={{ marginBottom:12 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#DC2626", marginBottom:4, display:"flex", alignItems:"center", gap:5 }}>
                    <i className="fas fa-triangle-exclamation" style={{ fontSize:10 }} /> التحدي
                  </div>
                  <p style={{ fontSize:13, fontWeight:300, color:C.textBody, lineHeight:1.6 }}>{c.challenge}</p>
                </div>
                <div style={{ marginBottom:12 }}>
                  <div style={{ fontSize:11, fontWeight:700, color:C.accentDim, marginBottom:4, display:"flex", alignItems:"center", gap:5 }}>
                    <i className="fas fa-robot" style={{ fontSize:10 }} /> الحل الذكي
                  </div>
                  <p style={{ fontSize:13, fontWeight:300, color:C.textBody, lineHeight:1.6 }}>{c.solution}</p>
                </div>
                <div style={{ marginTop:"auto", paddingTop:12, borderTop:`1px solid ${C.border}` }}>
                  <div style={{ fontSize:11, fontWeight:700, color:"#059669", marginBottom:8 }}>
                    <i className="fas fa-arrow-trend-up" style={{ marginLeft:4 }} /> النتائج المحققة
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:5 }}>
                    {c.results.map((r, j) => (
                      <div key={j} style={{ display:"flex", alignItems:"center", gap:10, background:"rgba(5,150,105,0.06)", borderRadius:7, padding:"5px 10px" }}>
                        <span style={{ fontSize:18, fontWeight:900, color:"#059669", minWidth:38 }}>{r.val}</span>
                        <span style={{ fontSize:12, fontWeight:300, color:C.textMuted }}>{r.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <SlideFooter page="12" />
    </SlideBase>
  );
}
