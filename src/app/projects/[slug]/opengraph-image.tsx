import { ImageResponse } from "next/og";
import { flagshipProjects, profile } from "@/data/portfolio";

export function generateStaticParams() {
  return flagshipProjects.map((project) => ({ slug: project.slug }));
}

export const alt = `${profile.name} — ${profile.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = flagshipProjects.find((item) => item.slug === slug);
  const projectTitle = project?.title ?? profile.name;
  const projectSubtitle = project?.subtitle ?? profile.role;
  const metrics = project?.metrics ?? [];
  const titleSize = projectTitle.length > 42 ? "52px" : "68px";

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
                marginBottom: "36px",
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
                {project?.category ?? "Portfolio"}
              </div>
            </div>
            <div
              style={{
                fontSize: titleSize,
                fontWeight: 600,
                color: "#F4F4F5",
                lineHeight: 1.08,
              }}
            >
              {projectTitle}
            </div>
            <div
              style={{
                fontSize: "29px",
                color: "#A1A1AA",
                marginTop: "18px",
                lineHeight: 1.3,
              }}
            >
              {projectSubtitle}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {metrics.length > 0 ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  borderTop: "1px solid #27272A",
                  paddingTop: "28px",
                  marginBottom: "24px",
                }}
              >
                {metrics.map((metric) => (
                  <div
                    key={metric}
                    style={{
                      display: "flex",
                      border: "1px solid #27272A",
                      padding: "10px 18px",
                      marginRight: "12px",
                      fontSize: "21px",
                      color: "#F4F4F5",
                    }}
                  >
                    {metric}
                  </div>
                ))}
              </div>
            ) : null}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "20px",
                color: "#A1A1AA",
              }}
            >
              <div>{profile.name}</div>
              <div>fadhildz.my.id</div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
