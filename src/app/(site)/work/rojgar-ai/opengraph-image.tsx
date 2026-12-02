import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { projects } from "@/content/profile";
import { OG_SIZE } from "@/lib/og";

/**
 * Share card for the Rojgar AI case study, in the product's own look: indigo on
 * cool neutrals, Manrope headings, DM Sans text, the AI gradient, and the real
 * screens (the applicant list on desktop, applying on a phone).
 */

const p = projects.find((x) => x.slug === "rojgar-ai")!;

export const alt = `${p.title}: hiring for every kind of job in Nepal`;
export const size = OG_SIZE;
export const contentType = "image/png";

const C = {
  bg: "#f6f7fb",
  surface: "#ffffff",
  ink: "#141a2e",
  soft: "#3b4256",
  muted: "#5b6478",
  line: "#e3e6ef",
  primary: "#4338ca",
  primarySoft: "#eef0ff",
  ai: "linear-gradient(90deg, #4338ca, #3b82f6, #06b6d4, #14b8a6)",
};

// Literal paths so the files are traced into the serverless bundle.
const dataUrl = async (file: Promise<string>, type: string) => `data:${type};base64,${await file}`;

export default async function Image() {
  const [manrope800, manrope700, dm400, dm500, mark, desktop, phone] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Manrope-ExtraBold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Manrope-Bold.ttf")),
    readFile(join(process.cwd(), "assets/fonts/DMSans-Regular.ttf")),
    readFile(join(process.cwd(), "assets/fonts/DMSans-Medium.ttf")),
    dataUrl(readFile(join(process.cwd(), "public/work/rojgar-ai/rojgar-ai-mark.svg"), "base64"), "image/svg+xml"),
    dataUrl(readFile(join(process.cwd(), "public/work/rojgar-ai/08-job-applicants.jpg"), "base64"), "image/jpeg"),
    dataUrl(readFile(join(process.cwd(), "public/work/rojgar-ai/03-apply-mobile.jpg"), "base64"), "image/jpeg"),
  ]);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: C.bg, color: C.ink, fontFamily: "DM Sans" }}>
      {/* soft indigo glow behind the screens */}
      <div style={{ position: "absolute", right: -160, top: -120, width: 760, height: 760, borderRadius: 999, background: "radial-gradient(circle, rgba(67,56,202,0.16), rgba(6,182,212,0.06) 55%, rgba(246,247,251,0) 72%)" }} />

      {/* desktop screen, bleeding off the right edge */}
      <div style={{ position: "absolute", left: 600, top: 92, width: 720, display: "flex", flexDirection: "column", borderRadius: 18, overflow: "hidden", background: C.surface, border: `1px solid ${C.line}`, boxShadow: "0 30px 70px rgba(20,26,46,0.16), 0 4px 14px rgba(20,26,46,0.06)" }}>
        <div style={{ height: 28, display: "flex", alignItems: "center", gap: 7, paddingLeft: 14, borderBottom: `1px solid ${C.line}` }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: 5, background: c }} />
          ))}
        </div>
        <img src={desktop} alt="" width={720} height={500} style={{ width: 720, height: 500, objectFit: "cover", objectPosition: "top left" }} />
      </div>

      {/* phone, overlapping the desktop's lower-left corner */}
      <div style={{ position: "absolute", left: 548, top: 246, width: 196, height: 424, display: "flex", padding: 8, borderRadius: 34, background: C.ink, boxShadow: "0 30px 60px rgba(20,26,46,0.28)" }}>
        <img src={phone} alt="" width={180} height={408} style={{ width: 180, height: 408, borderRadius: 27, objectFit: "cover", objectPosition: "top" }} />
      </div>

      {/* copy */}
      <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", width: 540, padding: "64px 0 60px 72px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src={mark} alt="" width={52} height={52} />
          <div style={{ fontFamily: "Manrope", fontWeight: 800, fontSize: 30, letterSpacing: -0.8 }}>{p.title}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Manrope", fontWeight: 800, fontSize: 56, lineHeight: 1.04, letterSpacing: -2 }}>Hiring for every kind of job in Nepal</div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 24, lineHeight: 1.4, color: C.soft }}>One apply link. Apply from a phone. AI reads every CV and shows its proof.</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", padding: 2, borderRadius: 999, backgroundImage: C.ai }}>
            <div style={{ display: "flex", alignItems: "center", padding: "10px 20px", borderRadius: 999, background: C.surface, fontFamily: "Manrope", fontWeight: 700, fontSize: 20, color: C.primary }}>AI assists. You decide.</div>
          </div>
          <div style={{ display: "flex", fontSize: 19, fontWeight: 500, color: C.muted }}>Open source</div>
        </div>
      </div>

      {/* AI gradient rule along the bottom */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 8, backgroundImage: C.ai }} />
    </div>,
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manrope800, weight: 800, style: "normal" },
        { name: "Manrope", data: manrope700, weight: 700, style: "normal" },
        { name: "DM Sans", data: dm400, weight: 400, style: "normal" },
        { name: "DM Sans", data: dm500, weight: 500, style: "normal" },
      ],
    },
  );
}
