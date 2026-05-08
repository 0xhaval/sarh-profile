import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const services = [
  { icon:"fa-robot", title:"أتمتة العمليات الذكية", desc:"أتمتة كاملة للعمليات المتكررة بـ RPA والذكاء الاصطناعي — توفير آلاف ساعات العمل سنوياً", hot:true },
  { icon:"fa-brain", title:"حلول الذكاء الاصطناعي", desc:"نماذج AI مخصصة — تحليل بيانات، تنبؤ الطلب، معالجة اللغة الطبيعية، وتوليد المحتوى", hot:true },
  { icon:"fa-layer-group", title:"أنظمة ERP المتكاملة", desc:"حلول تخطيط موارد المؤسسات تربط المالية والمخزون والموارد البشرية في منظومة واحدة" },
  { icon:"fa-mobile-screen", title:"تطبيقات الهاتف", desc:"تطبيقات iOS وAndroid والهجينة (Flutter & React Native) بتجربة مستخدم استثنائية" },
  { icon:"fa-server", title:"السيرفرات والبنية التحتية", desc:"إعداد وإدارة السيرفرات المحلية والسحابية — Linux، Windows Server، VMware" },
  { icon:"fa-hospital", title:"نظام إدارة المستشفيات", desc:"منظومة طبية متكاملة للسجلات الإلكترونية وإدارة المرضى والأدوية والجدولة" },
  { icon:"fa-graduation-cap", title:"نظام إدارة التعليم", desc:"بوابات أكاديمية شاملة تُؤتمت القبول والتسجيل وإدارة الدرجات والجداول" },
  { icon:"fa-cloud", title:"الحوسبة السحابية", desc:"نقل وإدارة البنية التحتية على AWS وAzure وGoogle Cloud مع أعلى معايير الأمان" },
  { icon:"fa-shield-halved", title:"الأمن السيبراني", desc:"حماية شاملة — اختبار الاختراق، الامتثال التنظيمي، ومراقبة التهديدات 24/7" },
  { icon:"fa-network-wired", title:"الشبكات والاتصالات", desc:"تصميم وتركيب وإدارة شبكات المؤسسات — LAN/WAN، VPN، وحلول SDN" },
];

export default function ServicesSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"40px 60px 40px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>خدماتنا</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:18 }}>من الأتمتة والذكاء الاصطناعي إلى السيرفرات وتطبيقات الهاتف — نُنفِّذ أي مشروع تقني بجودة عالمية</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12 }}>
        {services.map((s, i) => (
          <Reveal key={i} active={active} delay={0.33 + i * 0.04}>
            <div style={{
              borderRadius:12, padding:"16px 14px", transition:"all 0.3s ease",
              border:`1px solid ${s.hot ? "rgba(108,99,255,0.25)" : C.border}`,
              background: s.hot ? `linear-gradient(160deg,rgba(108,99,255,0.07) 0%,rgba(0,212,255,0.03) 100%)` : C.offWhite,
              position:"relative",
            }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.boxShadow=C.cardHoverShadow; el.style.transform="translateY(-3px)"; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=s.hot?"rgba(108,99,255,0.25)":C.border; el.style.boxShadow="none"; el.style.transform="none"; }}
            >
              {s.hot && <div style={{ position:"absolute", top:8, left:8, background:`linear-gradient(135deg,${C.accent},${C.cyan})`, borderRadius:5, padding:"1px 7px", fontSize:9, color:"white", fontWeight:700, letterSpacing:"1px" }}>AI</div>}
              <div style={{ width:44, height:44, borderRadius:12, background:s.hot?`linear-gradient(135deg,rgba(108,99,255,0.15),rgba(0,212,255,0.1))`:C.accentGlow, color:C.accent, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, margin:"0 auto 10px", border:s.hot?`1px solid rgba(108,99,255,0.2)`:"none" }}>
                <i className={`fas ${s.icon}`} />
              </div>
              <h3 style={{ fontSize:14, fontWeight:700, color:C.textDark, marginBottom:6, textAlign:"center", lineHeight:1.3 }}>{s.title}</h3>
              <p style={{ fontSize:12, fontWeight:300, color:C.textMuted, lineHeight:1.55, textAlign:"center" }}>{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <SlideFooter page="05" />
    </SlideBase>
  );
}
