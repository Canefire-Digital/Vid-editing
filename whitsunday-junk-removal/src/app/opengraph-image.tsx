import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Whitsunday Junk Removal — local rubbish removal, fixed load pricing";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Share preview for Facebook, Messenger, iMessage, LinkedIn, etc.
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo-light.svg"));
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
          background: "radial-gradient(circle at 15% 10%, #0f766e 0%, #081426 45%, #050d1a 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <img src={`data:image/svg+xml;base64,${logo.toString("base64")}`} width={530} height={100} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 86, fontWeight: 800, lineHeight: 1.02 }}>Junk gone.</span>
          <span style={{ fontSize: 86, fontWeight: 800, lineHeight: 1.02, color: "#5eead4" }}>Without lifting a finger.</span>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 30, color: "rgba(255,255,255,0.8)" }}>
          <span>Airlie Beach · Cannonvale · Proserpine</span>
          <span style={{ color: "#5eead4" }}>· Free quotes</span>
        </div>
      </div>
    ),
    size,
  );
}
