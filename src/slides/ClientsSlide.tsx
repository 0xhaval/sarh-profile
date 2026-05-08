import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const partners = [
  { icon:"fab fa-microsoft", name:"Microsoft" },
  { icon:"fab fa-aws", name:"AWS" },
  { icon:"fab fa-google", name:"Google Cloud" },
  { icon:"fas fa-database", name:"Oracle" },
  { icon:"fas fa-layer-group", name:"SAP" },
];

const sectors = [
  { icon:"fa-building", label:"العقارات والمقاولات", clients:["رؤيا الحداثة — تطوير عقاري","زهرة توليب — مقاولات كهربائية"], color:C.accent },
  { icon:"fa-hospital", label:"الرعاية الصحية", clients:["مستشفى الدهوي — نظام طبي متكامل","مستشفى الضرغام — إدارة مرضى"], color:"#06B6D4" },
  { icon:"fa-graduation-cap", label:"التعليم والتدريب", clients:["معهد كامبريج — إدارة لغات","جامعة بغداد — إدارة كلية الزراعة"], color:"#8B5CF6" },
  { icon:"fa-spa", label:"التجميل والعناية", clients:["مركز بي يو","مركز علي فيصل","مركز كلوريا","لوفيرا — مستحضرات"], color:"#EC4899" },
  { icon:"fa-scale-balanced", label:"القانون والاستشارات", clients:["ظل العدالة — مكتب محاماة متكامل"], color:"#F59E0B" },
  { icon:"fa-tooth", label:"الصناعة والتصنيع", clients:["فيرتكس — مصنع ومختبر أسنان"], color:"#10B981" },
];

const impact = [
  { value:"120+", label:"عميل ممتن", icon:"fa-users" },
  { value:"350+", label:"مشروع مُنجز", icon:"fa-check-circle" },
  { value:"80%+", label:"توفير في الوقت", icon:"fa-clock" },
  { value:"40%", label:"تخفيض التكاليف", icon:"fa-arrow-trend-down" },
  { value:"99%", label:"معدل الرضا", icon:"fa-heart" },
  { value:"24/7", label:"دعم مستمر", icon:"fa-headset" },
];

export default function ClientsSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"38px 60px 38px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:6 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:4 }}>عملاؤنا وشركاؤنا</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:14 }}>ثقة أكثر من 120 مؤسسة في العراق — عبر أكثر من 6 قطاعات متنوعة</p>
      </Reveal>
      <Reveal active={active} delay={0.33}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
          <div style={{ fontSize:14, fontWeight:700, color:C.textDark, whiteSpace:"nowrap" }}>شركاؤنا التقنيون</div>
          <div style={{ flex:1, height:1, background:C.border }} />
          <div style={{ display:"flex", gap:8 }}>
            {partners.map((p, i) => (
              <div key={i} style={{ padding:"6px 14px", background:C.offWhite, borderRadius:8, border:`1px dashed ${C.border}`, display:"flex", alignItems:"center", gap:6, fontSize:13, color:C.textMuted, transition:"all 0.3s ease" }}
                onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.color=C.accentDim; }}
                onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.color=C.textMuted; }}
              >
                <i className={p.icon} style={{ fontSize:"1.2em" }} /> {p.name}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal active={active} delay={0.38}>
        <div style={{ fontSize:14, fontWeight:700, color:C.textDark, marginBottom:10 }}>عملاؤنا حسب القطاع</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:10, marginBottom:14 }}>
          {sectors.map((sec, i) => (
            <div key={i} style={{ background:C.offWhite, borderRadius:10, border:`1px solid ${C.border}`, padding:"12px 8px", display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", gap:6, transition:"all 0.3s ease" }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=sec.color; el.style.boxShadow=`0 4px 18px ${sec.color}22`; el.style.transform="translateY(-2px)"; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.boxShadow="none"; el.style.transform="none"; }}
            >
              <div style={{ width:34, height:34, borderRadius:10, background:`${sec.color}18`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <i className={`fas ${sec.icon}`} style={{ fontSize:14, color:sec.color }} />
              </div>
              <div style={{ fontSize:12, fontWeight:700, color:C.textDark, lineHeight:1.3 }}>{sec.label}</div>
              {sec.clients.map((c, j) => <div key={j} style={{ fontSize:10, fontWeight:300, color:C.textMuted, lineHeight:1.3 }}>{c}</div>)}
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal active={active} delay={0.55}>
        <div style={{ fontSize:14, fontWeight:700, color:C.textDark, marginBottom:10 }}>الأثر القابل للقياس</div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", gap:10 }}>
          {impact.map((item, i) => (
            <div key={i} style={{ background:`linear-gradient(145deg,${C.primaryDark},${C.primaryLight})`, borderRadius:10, padding:"12px 6px", textAlign:"center", border:"1px solid rgba(108,99,255,0.15)", transition:"all 0.3s ease" }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.boxShadow=`0 4px 18px rgba(108,99,255,0.2)`; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor="rgba(108,99,255,0.15)"; el.style.boxShadow="none"; }}
            >
              <i className={`fas ${item.icon}`} style={{ fontSize:18, color:C.cyan, display:"block", marginBottom:5 }} />
              <div style={{ fontSize:24, fontWeight:900, background:`linear-gradient(135deg,${C.accentBright},${C.cyan})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", lineHeight:1.1 }}>{item.value}</div>
              <div style={{ fontSize:11, fontWeight:300, color:"rgba(255,255,255,0.45)", marginTop:4 }}>{item.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
      <SlideFooter page="11" />
    </SlideBase>
  );
}
