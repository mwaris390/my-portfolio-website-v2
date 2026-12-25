import Image from "next/image";
import type { Project } from "@/lib/projects";

/** Screenshot inside a phone or laptop frame. */
export default function Device({
  kind,
  shot,
  alt,
  className = "",
}: {
  kind: Project["device"];
  shot: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`device device-${kind} ${className}`}>
      <div className="device-screen">
        <Image src={shot} alt={alt} fill sizes={kind === "phone" ? "300px" : "(max-width: 860px) 90vw, 700px"} />
      </div>
    </div>
  );
}
