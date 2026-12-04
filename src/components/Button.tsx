import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  size?: "default" | "small";
  external?: boolean;
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "default",
  external = false,
}: ButtonProps) {
  const className = `btn btn--${variant}${size === "small" ? " btn--small" : ""}`;

  if (href) {
    return (
      <a
        className={className}
        href={href}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}
