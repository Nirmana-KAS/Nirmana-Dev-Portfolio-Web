import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 80% 30%, rgba(167,139,250,.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(34,211,238,.25), transparent 45%), #05060a",
          color: "#e8ecf4",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, color: "#8a93a8", letterSpacing: 4 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: "linear-gradient(135deg,#a78bfa,#22d3ee)", display: "flex", alignItems: "center", justifyContent: "center", color: "#05060a", fontWeight: 700, fontSize: 22, letterSpacing: 0 }}>
            SN
          </div>
          SOFTWARE ENGINEER · SRI LANKA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>Shehan Nirmana</div>
          <div style={{ fontSize: 36, marginTop: 24, color: "#8a93a8" }}>Full Stack · AI / ML · Agentic AI · ERP · DevSecOps</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#4a5168" }}>
          <span>BSc (Hons) Computer Science · NSBM</span>
          <span style={{ color: "#22d3ee" }}>github.com/Nirmana-KAS</span>
        </div>
      </div>
    ),
    size,
  );
}
