import { ogImage, OG_SIZE } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Muhammad Waris, Full Stack Developer (Angular and React)";

export default function Image() {
  return ogImage({
    title: "I build software that businesses use every day.",
    note: "Full Stack Developer · Angular and React",
    background: "#0b0b0e",
    color: "#f4f3f0",
  });
}
