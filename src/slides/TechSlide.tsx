import { SlideBase, SlideProps, C, Reveal, AccentBar, SlideFooter } from "./SlideBase";

const categories = [
  { icon:"fa-laptop-code", title:"لغات البرمجة", items:[".NET / C#","Java","Python","JavaScript","TypeScript","PHP"] },
  { icon:"fa-layer-group", title:"أطر العمل", items:["React","Angular","Node.js","Laravel","ASP.NET","Vue.js"] },
  { icon:"fa-database", title:"قواعد البيانات", items:["SQL Server","Oracle","PostgreSQL","MongoDB","Redis","MySQL"] },
  { icon:"fa-cloud-arrow-up", title:"منصات السحابة", items:["AWS","Microsoft Azure","Google Cloud","Oracle Cloud"] },
  { icon:"fa-mobile-screen", title:"تطوير الجوال", items:["iOS (Swift)","Android (Kotlin)","Flutter","React Native"] },
  { icon:"fa-robot", title:"الذكاء الاصطناعي", items:["LangChain","OpenAI API","TensorFlow","scikit-learn","Hugging Face"] },
  { icon:"fa-gears", title:"أدوات DevOps", items:["Docker","Kubernetes","Jenkins","Git / GitHub","Terraform"] },
  { icon:"fa-arrows-spin", title:"الأتمتة (RPA)", items:["UiPath","Power Automate","Zapier","n8n","Custom RPA"] },
  { icon:"fa-chart-bar", title:"تحليل البيانات", items:["Power BI","Tableau","Apache Spark","Pandas","ETL Pipelines"] },
];

export default function TechSlide({ state }: SlideProps) {
  const active = state === "active";
  return (
    <SlideBase state={state} style={{ padding:"40px 60px 40px" }}>
      <AccentBar />
      <Reveal active={active} delay={0.1}>
        <div style={{ display:"inline-block", width:44, height:3, background:`linear-gradient(to left,${C.accent},${C.cyan})`, borderRadius:2, marginBottom:8 }} />
      </Reveal>
      <Reveal active={active} delay={0.2}>
        <h2 style={{ fontSize:44, fontWeight:900, color:C.textDark, marginBottom:6 }}>المكدس التقني</h2>
      </Reveal>
      <Reveal active={active} delay={0.3}>
        <p style={{ fontSize:18, fontWeight:300, color:C.textMuted, marginBottom:18 }}>أحدث تقنيات الأتمتة والذكاء الاصطناعي وتطوير البرمجيات</p>
      </Reveal>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12 }}>
        {categories.map((cat, i) => (
          <Reveal key={i} active={active} delay={0.33 + i * 0.05}>
            <div style={{
              background:C.offWhite, borderRadius:12, padding:"14px 16px",
              border:`1px solid ${C.border}`, transition:"all 0.3s ease",
            }}
              onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.boxShadow=C.cardHoverShadow; el.style.background=`linear-gradient(160deg,rgba(108,99,255,0.04) 0%,white 100%)`; }}
              onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.boxShadow="none"; el.style.background=C.offWhite; }}
            >
              <h4 style={{ fontSize:15, fontWeight:700, color:C.textDark, marginBottom:10, display:"flex", alignItems:"center", gap:8 }}>
                <i className={`fas ${cat.icon}`} style={{ color:C.accent, fontSize:15 }} /> {cat.title}
              </h4>
              <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                {cat.items.map((item, j) => (
                  <span key={j} style={{
                    padding:"4px 10px", background:C.white, borderRadius:6,
                    fontSize:12, fontWeight:400, color:C.textBody, border:`1px solid ${C.border}`,
                    transition:"all 0.2s ease", cursor:"default",
                  }}
                    onMouseEnter={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.accent; el.style.color=C.accentDim; }}
                    onMouseLeave={e => { const el=e.currentTarget as HTMLElement; el.style.borderColor=C.border; el.style.color=C.textBody; }}
                  >{item}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <SlideFooter page="08" />
    </SlideBase>
  );
}
