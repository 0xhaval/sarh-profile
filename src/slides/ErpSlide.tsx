import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const modules = [
  { icon:"fa-boxes-stacked", text:"إدارة المخزون والمستودعات" },
  { icon:"fa-calculator", text:"الحسابات والمالية" },
  { icon:"fa-cart-shopping", text:"المبيعات والتوزيع" },
  { icon:"fa-truck", text:"إدارة المشتريات والموردين" },
  { icon:"fa-users-gear", text:"الموارد البشرية والرواتب" },
  { icon:"fa-industry", text:"تخطيط وإدارة الإنتاج" },
  { icon:"fa-wrench", text:"إدارة الصيانة والأصول" },
  { icon:"fa-chart-pie", text:"التقارير والتحليلات الذكية" },
  { icon:"fa-store", text:"إدارة نقاط البيع" },
  { icon:"fa-building-columns", text:"إدارة المشاريع والعقود" },
];

const industries = ["التجزئة والسوبرماركت","التصنيع والصناعة","الرعاية الصحية","التعليم والتدريب","المقاولات والتشييد","الفنادق والضيافة","الخدمات اللوجستية","القطاع الحكومي","العقارات والاستثمار","التوزيع والاستيراد"];

export default function ErpSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"44px 60px 44px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>نظام ERP المتكامل</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:20 }}>حل مؤسسي شامل مدعوم بالأتمتة الذكية يناسب جميع القطاعات</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"1.2fr 0.8fr", gap:40 }}>
        <Reveal active={active} delay={0.35}>
          <div>
            <h3 style={{ fontSize:18, fontWeight:700, color:C.textDark, marginBottom:12 }}>وحدات النظام</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
              {modules.map((m, i) => (
                <div key={i} style={{
                  display:"flex", alignItems:"center", gap:14,
                  padding:"9px 16px", borderRadius:10, background:C.offWhite,
                  fontSize:15, fontWeight:400, color:C.textBody, transition:"all 0.25s ease",
                  border:"1px solid transparent",
                }}
                  onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.background=C.accentGlow; el.style.borderColor="rgba(108,99,255,0.2)"; el.style.paddingRight="24px"; }}
                  onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.background=C.offWhite; el.style.borderColor="transparent"; el.style.paddingRight="16px"; }}
                >
                  <i className={`fas ${m.icon}`} style={{ color:C.accent, fontSize:14, width:18, textAlign:"center" }} />
                  {m.text}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal active={active} delay={0.45}>
          <div>
            <h3 style={{ fontSize:18, fontWeight:700, color:C.textDark, marginBottom:12 }}>القطاعات المدعومة</h3>
            <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:18 }}>
              {industries.map((ind, i) => (
                <span key={i} style={{
                  padding:"6px 14px", background:C.offWhite, borderRadius:20,
                  fontSize:13, fontWeight:400, color:C.textBody, border:`1px solid ${C.border}`,
                  transition:"all 0.25s ease", cursor:"default",
                }}
                  onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.color=C.accentDim; el.style.background=C.accentGlow; }}
                  onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.color=C.textBody; el.style.background=C.offWhite; }}
                >{ind}</span>
              ))}
            </div>
            <div style={{ background:`linear-gradient(145deg,${C.primaryDark},${C.primaryLight})`, borderRadius:14, padding:"16px 20px", border:"1px solid rgba(108,99,255,0.2)" }}>
              <div style={{ fontSize:12, color:C.cyan, fontWeight:700, letterSpacing:"1px", marginBottom:10 }}>ميزة الأتمتة الذكية</div>
              {["أتمتة كاملة للمهام المتكررة","تقارير تحليلية فورية بالذكاء الاصطناعي","تكامل مع أي نظام خارجي عبر API","تنبيهات ذكية وقرارات مدعومة بالبيانات"].map((f, i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:7, fontSize:14, color:"rgba(255,255,255,0.75)", fontWeight:300 }}>
                  <i className="fas fa-check-circle" style={{ color:C.cyan, fontSize:11 }} /> {f}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
      <SlideFooter page="07" />
    </SlideBase>
  );
}
