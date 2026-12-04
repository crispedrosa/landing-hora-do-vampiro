import type { ReactNode } from "react";

type SectionTitleProps = {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
};

export default function SectionTitle({ id, title, lead, align = "start" }: SectionTitleProps) {
  return (
    <div className={`section-title section-title--${align}`} data-reveal>
      <h2 id={id}>{title}</h2>
      {lead && <p className="section-title__lead">{lead}</p>}
    </div>
  );
}
