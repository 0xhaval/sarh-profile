import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const steps = [
  { icon:"fa-search", title:"تحليل المتطلبات", desc:"فهم عميق لاحتياجات العملاء وأهداف المشروع" },
  { icon:"fa-compass-drafting", title:"التخطيط والتصميم", desc:"وضع خطة تنفيذية وتصميم الحل الأمثل" },
  { icon:"fa-laptop-code", title:"التطوير والتنفيذ", desc:"بناء الحل بأساليب تطوير رشيقة ومتكررة" },
  { icon:"fa-vial", title:"الاختبار والجودة", desc:"اختبارات شاملة لضمان خلو النظام من العيوب" },
  { icon:"fa-robot", title:"الأتمتة والتكامل", desc:"أتمتة العمليات وتكامل النظام مع البيئة التشغيلية" },
  { icon:"fa-rocket", title:"النشر والإطلاق", desc:"إطلاق النظام بسلاسة وبدون توقف للعمل" },
  { icon:"fa-headset", title:"الدعم المستمر", desc:"صيانة وتطوير مستمر لضمان الأداء الأمثل دائماً" },
];

export default function MethodologySlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"44px 60px 44px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>منهجية العمل</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:28 }}>دورة حياة مشروع متكاملة تضمن أعلى مستويات الجودة مدعومة بالأتمتة</p>
      </Reveal>
      <Reveal active={active} delay={0.35}>
        <div style={{ position:"relative", paddingTop:28 }}>
          <div style={{ position:"absolute", top:48, right:"4%", left:"4%", height:2, background:C.border }} />
          <div style={{ position:"absolute", top:48, right:"4%", height:2, background:`linear-gradient(to left,${C.accent},${C.cyan})`, width:active?"92%":"0%", transition:"width 1.5s ease 0.8s", borderRadius:2 }} />
          <div style={{ display:"flex", justifyContent:"space-between", position:"relative" }}>
            {steps.map((step, i) => (
              <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", width:`${100/steps.length}%`, textAlign:"center", opacity:active?1:0, transition:`opacity 0.5s ease ${0.5+i*0.15}s` }}>
                <div style={{
                  width:44, height:44, borderRadius:"50%", background:C.white,
                  border:`2px solid ${C.accent}`, color:C.accent,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:15, marginBottom:12, position:"relative", zIndex:2,
                  transition:"all 0.3s ease", boxShadow:`0 0 0 4px rgba(108,99,255,0.08)`,
                }}
                  onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.background=`linear-gradient(135deg,${C.accent},${C.accentBright})`; el.style.color=C.white; el.style.boxShadow=`0 4px 20px rgba(108,99,255,0.4)`; }}
                  onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.background=C.white; el.style.color=C.accent; el.style.boxShadow=`0 0 0 4px rgba(108,99,255,0.08)`; }}
                >
                  <i className={`fas ${step.icon}`} style={{ fontSize:"0.75em" }} />
                </div>
                <div style={{ fontSize:14, fontWeight:700, color:C.textDark, marginBottom:4, lineHeight:1.3 }}>{step.title}</div>
                <div style={{ fontSize:11, fontWeight:300, color:C.textMuted, lineHeight:1.4 }}>{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal active={active} delay={1.2}>
        <div style={{ marginTop:28, display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14 }}>
          {[
            { icon:"fa-bolt", title:"تسليم أسرع بـ 35%", desc:"منهجية Agile المتطورة تضمن تسليم مشاريعكم أسرع من المعيار الصناعي" },
            { icon:"fa-robot", title:"أتمتة بنسبة 80%+", desc:"نؤتمت ما يزيد على 80% من المهام المتكررة لتحرير فريقكم للعمل الإبداعي" },
            { icon:"fa-circle-check", title:"جودة 99.5%", desc:"معدل اكتشاف الأخطاء يتجاوز 99.5% قبل التسليم النهائي للنظام" },
          ].map((card, i) => (
            <div key={i} style={{
              background:C.offWhite, borderRadius:12, padding:"16px 20px",
              display:"flex", alignItems:"flex-start", gap:14,
              border:`1px solid ${C.border}`, transition:"all 0.3s ease",
            }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.boxShadow=C.cardHoverShadow; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.boxShadow="none"; }}
            >
              <div style={{ width:40, height:40, minWidth:40, borderRadius:10, background:`linear-gradient(135deg,${C.accent},${C.accentBright})`, display:"flex", alignItems:"center", justifyContent:"center", color:"white", fontSize:16 }}>
                <i className={`fas ${card.icon}`} />
              </div>
              <div>
                <h4 style={{ fontSize:15, fontWeight:700, color:C.textDark, marginBottom:4 }}>{card.title}</h4>
                <p style={{ fontSize:13, fontWeight:300, color:C.textMuted, lineHeight:1.5 }}>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
      <SlideFooter page="09" />
    </SlideBase>
  );
}
