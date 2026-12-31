import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Seltrax: where sellers run their online stores without any hassle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ink = "#242424";
const muted = "#717681";
const line = "#e5e7eb";
const sunken = "#f3f4f6";
const inset = { display: "flex", height: 67, borderRadius: 16, overflow: "hidden", position: "relative" } as const;

/* The homepage headline as a share image. next/og reads neither woff2 nor
   variable fonts, so app/fonts has two static cuts of Cal Sans just for this. */
export default async function OpengraphImage() {
  const read = (path: string) => readFile(join(process.cwd(), path));
  const [regular, semiBold, photo] = await Promise.all([
    read("app/fonts/CalSans-Regular.ttf"),
    read("app/fonts/CalSans-SemiBold.ttf"),
    read("public/photos/shop.jpg"),
  ]);
  const shop = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 52,
          backgroundColor: "#fff",
          color: ink,
          fontFamily: "Cal Sans",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 42, fontWeight: 600 }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#2B7FFF" stroke="#2B7FFF" strokeWidth="2" strokeLinejoin="round">
            <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
          </svg>
          Seltrax
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2, marginTop: 40, fontSize: 72, fontWeight: 600, lineHeight: 1.08 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span>Where</span>
            <div style={{ ...inset, width: 118 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={shop} alt="" width={246} height={164} style={{ position: "absolute", left: -60, top: -35 }} />
            </div>
            <span>sellers run their online</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <span>stores without any</span>
            <div style={{ ...inset, width: 148, flexDirection: "column", justifyContent: "center", gap: 5, padding: "0 10px", border: `1px solid ${line}`, backgroundColor: sunken, fontSize: 15, lineHeight: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>New order</span>
                <span style={{ padding: "3px 6px", borderRadius: 5, backgroundColor: line, fontSize: 13 }}>COD</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 5, height: 26, padding: "0 8px", border: `1px solid ${line}`, borderRadius: 7, backgroundColor: "#fff", color: "#1565e5" }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#1565e5" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Confirmed</span>
              </div>
            </div>
            <span>hassle</span>
          </div>
        </div>

        <span style={{ marginTop: 22, fontSize: 31, color: muted }}>Your own online store, with cash on delivery and couriers built in.</span>

        <div style={{ display: "flex", justifyContent: "center", position: "relative", overflow: "hidden", width: 1040, height: 224, marginTop: 42, paddingTop: 38, borderRadius: "28px 28px 0 0" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={shop} alt="" width={1040} height={694} style={{ position: "absolute", left: 0, top: -170 }} />
          <div style={{ display: "flex", position: "absolute", left: 0, top: 0, width: 1040, height: 224, backgroundColor: "rgba(214, 215, 210, 0.7)" }} />
          <div style={{ display: "flex", justifyContent: "center", width: 760, height: 186, paddingTop: 26, borderRadius: "20px 20px 0 0", backgroundColor: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, height: 62, padding: "0 32px", borderRadius: 31, backgroundColor: sunken, fontSize: 31 }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={muted} strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" />
              </svg>
              yourshop.seltrax.com
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cal Sans", data: regular, weight: 400 },
        { name: "Cal Sans", data: semiBold, weight: 600 },
      ],
    }
  );
}
