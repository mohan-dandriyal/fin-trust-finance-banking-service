import type { ReactNode } from "react";

export default function Container({
  children,
  className = "",
  fullWidth = false,
}: {
  children: ReactNode;
  className?: string;
  fullWidth?: boolean;
}) {
  return (
    <div className={`mx-auto [--content-container-width:clamp(20rem,90vw,1280px)]
      ${fullWidth ? "w-full" : "max-w-[var(--content-container-width)]"} ${className}`}>
      {children}
    </div>
  );
}
