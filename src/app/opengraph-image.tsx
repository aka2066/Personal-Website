import { ImageResponse } from "next/og";

// Link-preview image used when the site is shared on LinkedIn, Slack, etc.
export const alt = "Ryan Rahrooh, Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(160deg, #0b2a22 0%, #09090b 55%)",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#a1a1aa" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#34d399" }} />
          Software Engineer · Orlando, FL
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, fontWeight: 700, letterSpacing: -3 }}>Ryan Rahrooh</div>
          <div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 16, maxWidth: 980 }}>
            AI products and the data platforms behind them: LLM agents, RAG, AWS pipelines and dashboards.
          </div>
        </div>
        <div style={{ display: "flex", gap: 48, fontSize: 28 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#fafafa", fontWeight: 700 }}>2,000+</span>
            <span style={{ color: "#71717a", fontSize: 22 }}>commits since 2025</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#fafafa", fontWeight: 700 }}>10,000+</span>
            <span style={{ color: "#71717a", fontSize: 22 }}>users on CoAuthor.ai</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#fafafa", fontWeight: 700 }}>178s → 1.6s</span>
            <span style={{ color: "#71717a", fontSize: 22 }}>query speedup</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
