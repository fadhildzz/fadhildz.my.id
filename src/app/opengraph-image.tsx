import { ImageResponse } from "next/og";
import { hero, profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${hero.eyebrow}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#09090B",
          padding: "48px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "1px solid #27272A",
            padding: "56px 64px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                width: "64px",
                height: "4px",
                backgroundColor: "#3B82F6",
                marginBottom: "36px",
              }}
            />
            <div
              style={{
                fontSize: "76px",
                fontWeight: 600,
                color: "#F4F4F5",
                lineHeight: 1.05,
              }}
            >
              {profile.name}
            </div>
            <div
              style={{
                fontSize: "30px",
                color: "#A1A1AA",
                marginTop: "18px",
              }}
            >
              {hero.eyebrow}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "24px",
              color: "#A1A1AA",
            }}
          >
            fadhildz.my.id
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
