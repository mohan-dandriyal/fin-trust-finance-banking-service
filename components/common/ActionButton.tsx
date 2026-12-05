"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

type ActionButtonProps = {
  children: ReactNode;
  className?: string;
  labelClassName?: string;
  ariaLabel?: string;
  compact?: boolean;
  icon?: LucideIcon;
  variants?: Variants;
} & (
  | { href: string; type?: never }
  | { href?: never; type?: "button" | "submit" }
);

export default function ActionButton({
  children,
  className = "",
  labelClassName,
  ariaLabel,
  compact = false,
  icon: Icon = ArrowUpRight,
  variants,
  href,
  type = "button",
}: ActionButtonProps) {
  const reduceMotion = useReducedMotion();
  const props = {
    variants,
    "aria-label": ariaLabel,
    whileHover: reduceMotion ? undefined : { y: -4 },
    whileTap: reduceMotion ? undefined : { scale: 0.97 },
    className: `group relative isolate inline-flex max-w-full cursor-pointer
      items-center justify-center overflow-hidden rounded-md bg-[#007C55]
      ${compact ? "min-h-10 min-w-10 gap-2 px-2.5 py-2 md:px-4" : "min-h-14 gap-4 px-7 py-4"}
      text-center text-sm font-semibold text-white
      shadow-[0_8px_30px_rgba(0,159,112,0.2)] transition-shadow duration-300
      hover:shadow-[0_12px_40px_rgba(0,159,112,0.4)]
      focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary
      ${className}`,
  };

  const content = (
    <>
      <span aria-hidden="true" className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[#005E40] group-hover:scale-x-100 motion-safe:transition-transform motion-safe:duration-500" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-linear-to-r from-transparent via-white/25 to-transparent motion-safe:transition-all motion-safe:duration-700 motion-safe:group-hover:left-[150%]" />
      <span className={labelClassName}>{children}</span>
      <Icon aria-hidden="true" size={compact ? 18 : 20} strokeWidth={1.8} className="shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1" />
    </>
  );

  return href !== undefined
    ? <motion.a {...props} href={href}>{content}</motion.a>
    : <motion.button {...props} type={type}>{content}</motion.button>;
}
