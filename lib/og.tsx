import { ImageResponse } from "next/og";

export const OG_SIZE = { width: 1200, height: 630 };

/** The picture shown when a page is shared on LinkedIn, WhatsApp and similar. */
export function ogImage({ title, note, background, color }: {
  title: string;
  note: string;
  background: string;
  color: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background,
          color,
        }}
      >
        <div style={{ fontSize: 34 }}>Muhammad Waris</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, lineHeight: 1.1, letterSpacing: -2 }}>{title}</div>
          <div style={{ fontSize: 34, marginTop: 28, opacity: 0.75 }}>{note}</div>
        </div>
        <div style={{ fontSize: 30 }}>waris.dev</div>
      </div>
    ),
    OG_SIZE,
  );
}
