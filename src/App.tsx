import { useState, useEffect, useCallback, useRef } from "react";
import CoverSlide from "@/slides/CoverSlide";
import TocSlide from "@/slides/TocSlide";
import AboutSlide from "@/slides/AboutSlide";
import VisionMissionSlide from "@/slides/VisionMissionSlide";
import ServicesSlide from "@/slides/ServicesSlide";
import ValuesSlide from "@/slides/ValuesSlide";
import ErpSlide from "@/slides/ErpSlide";
import TechSlide from "@/slides/TechSlide";
import MethodologySlide from "@/slides/MethodologySlide";
import WhyUsSlide from "@/slides/WhyUsSlide";
import ClientsSlide from "@/slides/ClientsSlide";
import CaseStudiesSlide from "@/slides/CaseStudiesSlide";

const TOTAL_SLIDES = 12;
const SLIDE_W = 1280;
const SLIDE_H = 720;
const ACCENT = "#6C63FF";
const CYAN = "#00D4FF";

export default function App() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [exporting, setExporting] = useState<"pdf" | "pptx" | null>(null);
  const [exportProgress, setExportProgress] = useState(0);
  const [winSize, setWinSize] = useState({ w: window.innerWidth, h: window.innerHeight });
  const touchStartY = useRef(0);
  const touchStartX = useRef(0);
  const slideContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => setWinSize({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const scale = Math.min(winSize.w / SLIDE_W, winSize.h / SLIDE_H);
  const offsetX = (winSize.w - SLIDE_W * scale) / 2;
  const offsetY = (winSize.h - SLIDE_H * scale) / 2;

  const goTo = useCallback((index: number) => {
    if (isAnimating) return;
    const next = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    if (next === current) return;
    setIsAnimating(true);
    setCurrent(next);
    setTimeout(() => setIsAnimating(false), 700);
  }, [current, isAnimating]);

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (exporting) return;
      if (["ArrowDown","ArrowLeft"," ","PageDown"].includes(e.key)) { e.preventDefault(); next(); }
      if (["ArrowUp","ArrowRight","PageUp"].includes(e.key)) { e.preventDefault(); prev(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, exporting]);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (exporting) return;
      e.preventDefault();
      if (e.deltaY > 30) next();
      else if (e.deltaY < -30) prev();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [next, prev, exporting]);

  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      touchStartY.current = e.touches[0].clientY;
      touchStartX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (exporting) return;
      const dy = touchStartY.current - e.changedTouches[0].clientY;
      const dx = touchStartX.current - e.changedTouches[0].clientX;
      if (Math.abs(dy) > Math.abs(dx)) { if (dy > 40) next(); else if (dy < -40) prev(); }
      else { if (dx > 40) next(); else if (dx < -40) prev(); }
    };
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [next, prev, exporting]);

  const captureSlides = useCallback(async (onCapture: (canvas: HTMLCanvasElement, i: number) => Promise<void>) => {
    const { default: html2canvas } = await import("html2canvas");
    const origCurrent = current;
    const container = slideContainerRef.current;
    if (!container) return;

    // Pin container at top-left with no transform so html2canvas captures it cleanly
    const savedStyle = {
      position: container.style.position,
      top: container.style.top,
      left: container.style.left,
      transform: container.style.transform,
      transformOrigin: container.style.transformOrigin,
      boxShadow: container.style.boxShadow,
    };
    container.style.position = "fixed";
    container.style.top = "0px";
    container.style.left = "0px";
    container.style.transform = "none";
    container.style.transformOrigin = "top left";
    container.style.boxShadow = "none";

    try {
      for (let i = 0; i < TOTAL_SLIDES; i++) {
        setExportProgress(Math.round((i / TOTAL_SLIDES) * 100));
        setCurrent(i);
        await new Promise(r => setTimeout(r, 1000));
        // Ensure all fonts (Zain + Font Awesome) are fully loaded before capture
        await document.fonts.ready;
        const canvas = await html2canvas(container, {
          scale: 2,
          width: SLIDE_W,
          height: SLIDE_H,
          windowWidth: SLIDE_W,
          windowHeight: SLIDE_H,
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#030C1A",
          logging: false,
          x: 0,
          y: 0,
          scrollX: 0,
          scrollY: 0,
        });
        await onCapture(canvas, i);
      }
    } finally {
      // Always restore original styles
      container.style.position = savedStyle.position;
      container.style.top = savedStyle.top;
      container.style.left = savedStyle.left;
      container.style.transform = savedStyle.transform;
      container.style.transformOrigin = savedStyle.transformOrigin;
      container.style.boxShadow = savedStyle.boxShadow;
    }

    setExportProgress(100);
    await new Promise(r => setTimeout(r, 300));
    setCurrent(origCurrent);
  }, [current]);

  const exportToPDF = useCallback(async () => {
    if (exporting) return;
    setExporting("pdf"); setExportProgress(0);
    try {
      const { default: jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [SLIDE_W, SLIDE_H], compress: true });
      let first = true;
      await captureSlides(async (canvas) => {
        const imgData = canvas.toDataURL("image/jpeg", 0.92);
        if (!first) pdf.addPage([SLIDE_W, SLIDE_H], "landscape");
        pdf.addImage(imgData, "JPEG", 0, 0, SLIDE_W, SLIDE_H);
        first = false;
      });
      pdf.save("صرح-التقني-الملف-التعريفي.pdf");
    } catch (err) { console.error(err); }
    finally { setExporting(null); setExportProgress(0); }
  }, [exporting, captureSlides]);

  const exportToPPTX = useCallback(async () => {
    if (exporting) return;
    setExporting("pptx"); setExportProgress(0);
    try {
      const { default: PptxGenJS } = await import("pptxgenjs");
      const pptx = new PptxGenJS();
      pptx.layout = "LAYOUT_WIDE";
      await captureSlides(async (canvas) => {
        const imgData = canvas.toDataURL("image/jpeg", 0.92);
        const slide = pptx.addSlide();
        slide.addImage({ data: imgData, x: 0, y: 0, w: "100%", h: "100%" });
      });
      await pptx.writeFile({ fileName: "صرح-التقني-الملف-التعريفي.pptx" });
    } catch (err) { console.error(err); }
    finally { setExporting(null); setExportProgress(0); }
  }, [exporting, captureSlides]);

  const slides = [
    CoverSlide, TocSlide, AboutSlide, VisionMissionSlide,
    ServicesSlide, ValuesSlide, ErpSlide, TechSlide,
    MethodologySlide, WhyUsSlide, ClientsSlide, CaseStudiesSlide,
  ];

  const progress = (current / (TOTAL_SLIDES - 1)) * 100;

  return (
    <div style={{ width: "100vw", height: "100vh", background: "#010810", position: "relative", overflow: "hidden" }}>
      {/* Progress bar */}
      <div style={{
        position: "fixed", top: 0, right: 0, height: "3px", zIndex: 200,
        background: `linear-gradient(to left, ${ACCENT}, ${CYAN})`,
        width: `${progress}%`, transition: "width 0.7s cubic-bezier(0.4,0,0.2,1)",
        borderRadius: "0 2px 2px 0",
      }} />

      {/* 16:9 scaled slide canvas */}
      <div
        ref={slideContainerRef}
        style={{
          position: "absolute",
          width: SLIDE_W,
          height: SLIDE_H,
          top: offsetY,
          left: offsetX,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          overflow: "hidden",
          boxShadow: "0 0 80px rgba(0,0,0,0.8)",
        }}
      >
        {slides.map((SlideComponent, i) => {
          let state: "active" | "passed" | "next" = "next";
          if (i === current) state = "active";
          else if (i < current) state = "passed";
          return (
            <SlideComponent key={i} state={state} slideNumber={i} onNext={next} onPrev={prev} goTo={goTo} />
          );
        })}
      </div>

      {/* Dot navigation */}
      <div style={{
        position: "fixed", bottom: 16, left: "50%", transform: "translateX(-50%)",
        display: "flex", gap: "6px", zIndex: 100,
      }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i)} style={{
            width: i === current ? "20px" : "6px", height: "6px", borderRadius: "3px",
            background: i === current ? ACCENT : "rgba(255,255,255,0.2)",
            border: "none", cursor: "pointer", transition: "all 0.3s ease", padding: 0,
          }} />
        ))}
      </div>

      {/* Nav arrows */}
      <button onClick={prev} disabled={current === 0 || !!exporting} style={{
        position: "fixed", right: 16, top: "50%", transform: "translateY(-50%)",
        width: 36, height: 36, borderRadius: "50%",
        background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
        color: "rgba(255,255,255,0.6)", cursor: current === 0 ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16, zIndex: 100, opacity: current === 0 ? 0.3 : 1,
      }}>›</button>
      <button onClick={next} disabled={current === TOTAL_SLIDES - 1 || !!exporting} style={{
        position: "fixed", left: 16, top: "50%", transform: "translateY(-50%)",
        width: 36, height: 36, borderRadius: "50%",
        background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)",
        color: "rgba(255,255,255,0.6)", cursor: current === TOTAL_SLIDES - 1 ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16, zIndex: 100, opacity: current === TOTAL_SLIDES - 1 ? 0.3 : 1,
      }}>‹</button>

      {/* Export buttons */}
      <div style={{ position: "fixed", top: 14, left: 14, zIndex: 200, display: "flex", gap: 8 }}>
        <button onClick={exportToPPTX} disabled={!!exporting} title="تحميل PowerPoint" style={{
          display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10,
          background: "linear-gradient(135deg,#C53D09,#F97316)", border: "none", color: "white",
          fontFamily: "'Zain',sans-serif", fontSize: 13, fontWeight: 700,
          cursor: exporting ? "not-allowed" : "pointer", opacity: exporting ? 0.5 : 1,
          boxShadow: "0 4px 14px rgba(249,115,22,0.4)", transition: "all 0.3s",
        }}>
          <i className="fas fa-file-powerpoint" /> PPTX
        </button>
        <button onClick={exportToPDF} disabled={!!exporting} title="تحميل PDF" style={{
          display: "flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 10,
          background: `linear-gradient(135deg,${ACCENT},#9F8FFF)`, border: "none", color: "white",
          fontFamily: "'Zain',sans-serif", fontSize: 13, fontWeight: 700,
          cursor: exporting ? "not-allowed" : "pointer", opacity: exporting ? 0.5 : 1,
          boxShadow: `0 4px 14px rgba(108,99,255,0.4)`, transition: "all 0.3s",
        }}>
          <i className="fas fa-file-pdf" /> PDF
        </button>
      </div>

      {/* Export overlay */}
      {exporting && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 300,
          background: "rgba(3,12,26,0.85)", backdropFilter: "blur(8px)",
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20,
        }}>
          <div style={{ fontSize: 52 }}>{exporting === "pptx" ? "📊" : "📄"}</div>
          <div style={{ fontFamily: "'Zain',sans-serif", color: "white", fontSize: 22, fontWeight: 700, direction: "rtl" }}>
            {exporting === "pptx" ? "جارٍ إنشاء ملف PowerPoint..." : "جارٍ إنشاء ملف PDF..."}
          </div>
          <div style={{ width: 320, height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 3, transition: "width 0.4s ease",
              background: exporting === "pptx" ? "linear-gradient(to left,#C53D09,#F97316)" : `linear-gradient(to left,${ACCENT},${CYAN})`,
              width: `${exportProgress}%`,
            }} />
          </div>
          <div style={{ fontFamily: "'Zain',sans-serif", color: "rgba(255,255,255,0.4)", fontSize: 15, direction: "rtl" }}>
            الشريحة {Math.min(Math.round((exportProgress / 100) * TOTAL_SLIDES) + 1, TOTAL_SLIDES)} من {TOTAL_SLIDES}
          </div>
        </div>
      )}
    </div>
  );
}
