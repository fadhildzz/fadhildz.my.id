import { ImageResponse } from "next/og";
import { hero, profile, proofHighlights } from "@/data/portfolio";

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
            padding: "52px 60px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "34px",
              }}
            >
              <div
                style={{
                  width: "64px",
                  height: "4px",
                  backgroundColor: "#3B82F6",
                }}
              />
              <div style={{ fontSize: "20px", color: "#A1A1AA" }}>
                fadhildz.my.id
              </div>
            </div>
            <div
              style={{
                fontSize: "78px",
                fontWeight: 600,
                color: "#F4F4F5",
                lineHeight: 1.02,
              }}
            >
              {profile.name}
            </div>
            <div
              style={{
                fontSize: "31px",
                color: "#A1A1AA",
                marginTop: "16px",
              }}
            >
              {profile.role}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderTop: "1px solid #27272A",
                paddingTop: "28px",
              }}
            >
              {proofHighlights.map((proof) => (
                <div
                  key={proof.slug}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "320px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "18px",
                      color: "#3B82F6",
                      marginBottom: "8px",
                    }}
                  >
                    {proof.title}
                  </div>
                  <div style={{ fontSize: "21px", color: "#F4F4F5" }}>
                    {proof.summary}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
