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
    <div className={`mx-auto ${fullWidth ? "w-full" : "max-w-[clamp(20rem,90vw,1280px)]"} ${className}`}>
      {children}
    </div>
  );
}
