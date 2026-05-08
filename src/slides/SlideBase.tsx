import { ReactNode, CSSProperties } from "react";

export interface SlideProps {
  state: "active" | "passed" | "next";
  slideNumber: number;
  onNext: () => void;
  onPrev: () => void;
  goTo: (index: number) => void;
}

interface SlideBaseProps {
  state: "active" | "passed" | "next";
  dark?: boolean;
  children: ReactNode;
  style?: CSSProperties;
}

export const C = {
  primaryDark: "#030C1A",
  primary: "#09162E",
  primaryLight: "#112440",
  accent: "#6C63FF",
  accentBright: "#9F8FFF",
  accentDim: "#5249D0",
  accentGlow: "rgba(108, 99, 255, 0.12)",
  cyan: "#00D4FF",
  cyanGlow: "rgba(0, 212, 255, 0.10)",
  white: "#FFFFFF",
  offWhite: "#F0F4FF",
  textDark: "#0A0F1E",
  textBody: "#2D3748",
  textMuted: "#64748B",
  border: "#E2E8F6",
  cardShadow: "0 2px 20px rgba(3,12,26,0.08)",
  cardHoverShadow: "0 8px 32px rgba(108,99,255,0.2)",
};

export function SlideBase({ state, dark = false, children, style }: SlideBaseProps) {
  const isActive = state === "active";
  const isPassed = state === "passed";
  return (
    <div style={{
      position: "absolute", inset: 0,
      display: "flex", flexDirection: "column", justifyContent: "center",
      background: dark ? C.primaryDark : C.white,
      opacity: isActive ? 1 : 0,
      transform: isActive ? "translateX(0)" : isPassed ? "translateX(-60px)" : "translateX(60px)",
      transition: "opacity 0.65s cubic-bezier(0.4,0,0.2,1), transform 0.65s cubic-bezier(0.4,0,0.2,1)",
      pointerEvents: isActive ? "auto" : "none",
      overflow: "hidden",
      fontFamily: "'Zain', sans-serif",
      direction: "rtl",
      ...style,
    }}>
      {children}
    </div>
  );
}

interface RevealProps {
  active: boolean;
  delay?: number;
  children: ReactNode;
  style?: CSSProperties;
}

export function Reveal({ active, delay = 0, children, style }: RevealProps) {
  return (
    <div style={{
      opacity: active ? 1 : 0,
      transform: active ? "translateY(0)" : "translateY(16px)",
      transition: `opacity 0.55s ease ${delay}s, transform 0.55s ease ${delay}s`,
      ...style,
    }}>
      {children}
    </div>
  );
}

interface SlideFooterProps { page: string | number; dark?: boolean; }
export function SlideFooter({ page, dark }: SlideFooterProps) {
  return (
    <div style={{
      position: "absolute", bottom: 0, right: 0, left: 0, height: 30,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 40px",
      borderTop: dark ? "1px solid rgba(108,99,255,0.15)" : `1px solid ${C.border}`,
      fontSize: 12, color: dark ? "rgba(255,255,255,0.3)" : C.textMuted,
    }}>
      <span style={{ fontWeight: 700, color: dark ? C.accentBright : C.accent }}>صرح التقني</span>
      <span>الملف التعريفي للشركة</span>
      <span>{page}</span>
    </div>
  );
}

export function AccentBar() {
  return (
    <div style={{
      position: "absolute", top: 0, right: 0, left: 0, height: 3,
      background: `linear-gradient(to left, ${C.accent}, ${C.cyan}, transparent)`,
    }} />
  );
}
