import { ImageResponse } from "next/og";

// `force-static` is required for the GH_PAGES export build to collect this route
// (see next.config.ts / ADR 0169).
export const dynamic = "force-static";

export const alt = "Bar Moshe, for Aimee";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Aimee's card language: their blue canvas, white display type, and the accent
// full stop at the end of the line. Satori renders Latin only, so this stays
// Latin regardless of the page language.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "88px",
          background:
            "linear-gradient(152deg, #57557a 0%, #08319d 54%, #0a309d 100%)",
          color: "#ffffff",
          fontSize: 76,
          fontWeight: 700,
          letterSpacing: "-2px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: "3px",
            color: "#e88858",
          }}
        >
          BAR MOSHE
        </div>
        <div style={{ display: "flex", marginTop: 22 }}>
          Built for Aimee
          <span style={{ color: "#e88858" }}>.</span>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 30,
            fontWeight: 400,
            letterSpacing: "0px",
            color: "#c2cff0",
          }}
        >
          The orchestration layer, and the checks that catch a wrong answer.
        </div>
      </div>
    ),
    { ...size },
  );
}
