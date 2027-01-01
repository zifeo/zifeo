import fs from "node:fs/promises";
import { ImageResponse } from "next/og";

export async function ogImage(title: string, description: string) {
  const picture = await fs.readFile("public/images/teo.jpg", "base64");

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: 80,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "white",
        color: "black",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 72, lineHeight: 1.1 }}>{title}</div>
        <div style={{ fontSize: 34, lineHeight: 1.4, color: "#52525b" }}>
          {description}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        {/* biome-ignore lint/performance/noImgElement: next/image cannot render inside ImageResponse */}
        <img
          src={`data:image/jpeg;base64,${picture}`}
          alt=""
          width={96}
          height={96}
          style={{ borderRadius: 48 }}
        />
        <div style={{ fontSize: 34 }}>Teo Stocco</div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
