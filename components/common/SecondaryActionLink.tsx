"use client";

import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export default function SecondaryActionLink({
  href,
  children,
  dark = false,
}: {
  href: string;
  children: ReactNode;
  dark?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      whileTap={reduceMotion ? undefined : { scale: 0.97 }}
      className={`group relative inline-flex min-h-14 items-center gap-3 text-sm
        font-semibold transition-colors duration-300 hover:text-[#008657]
        focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary
        ${dark ? "text-white" : "text-[#043D30]"}`}
    >
      <span>{children}</span>
      <span className={`grid size-9 shrink-0 place-items-center rounded-full border
        transition-colors duration-300 group-hover:border-primary group-hover:bg-primary
        group-hover:text-white ${dark ? "border-white/20" : "border-[#04583D]/30"}`}>
        <ChevronRight
          aria-hidden="true"
          size={18}
          className="motion-safe:transition-transform motion-safe:duration-300
            motion-safe:group-hover:translate-x-0.5"
        />
      </span>
    </motion.a>
  );
}
