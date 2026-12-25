import { ogImage, OG_SIZE } from "@/lib/og";
import { PROJECTS } from "@/lib/projects";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Project by Muhammad Waris";

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return ogImage({
    title: p?.name ?? "Projects",
    note: p?.line ?? "Full Stack Developer",
    background: p?.tint ?? "#0b0b0e",
    color: p ? "#0b0b0c" : "#f4f3f0",
  });
}
