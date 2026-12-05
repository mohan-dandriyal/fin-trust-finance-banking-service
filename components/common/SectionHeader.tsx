"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "motion/react";

import { sectionDescriptionClass, sectionTitleClass } from "./sectionTypography";

type SectionHeaderProps = {
  id: string;
  title: string;
  accent: ReactNode;
  description: ReactNode;
  eyebrow?: string;
  layout?: "left" | "center" | "split";
  as?: "h1" | "h2";
  dark?: boolean;
  titleDecoration?: ReactNode;
  descriptionClassName?: string;
  variants?: Variants;
};

export default function SectionHeader({
  id,
  title,
  accent,
  description,
  eyebrow,
  layout = "left",
  as = "h2",
  dark = false,
  titleDecoration,
  descriptionClassName = "",
  variants,
}: SectionHeaderProps) {
  const Heading = as === "h1" ? motion.h1 : motion.h2;
  const centered = layout === "center";

  const heading = (
    <>
      {eyebrow && (
        <motion.p
          variants={variants}
          className={`mb-4 flex items-center gap-3 text-xs font-bold uppercase
            tracking-[0.16em] ${centered ? "justify-center" : ""}
            ${dark ? "text-[#BCEB99]" : "text-[#04583D]"}`}
        >
          <span aria-hidden="true" className={`h-px w-8 ${centered ? "bg-[#D4B66B]" : "bg-primary"}`} />
          {eyebrow}
          {centered && <span aria-hidden="true" className="h-px w-8 bg-[#D4B66B]" />}
        </motion.p>
      )}
      <Heading id={id} variants={variants} className={`${sectionTitleClass} ${dark ? "text-white" : "text-[#17252F]"}`}>
        {as === "h1" ? <span className="block">{title}</span> : title}{" "}
        <span className={dark ? "relative mt-2 inline-block" : "text-primary"}>{accent}</span>
      </Heading>
      {titleDecoration && (
        <div aria-hidden="true" className="relative h-0">{titleDecoration}</div>
      )}
    </>
  );

  const descriptionProps = {
    variants,
    className: `${sectionDescriptionClass} mt-6 ${layout === "split" ? "lg:mt-0" : ""}
      ${dark ? "text-white/85" : "text-dark/85"} ${descriptionClassName}`,
  };

  const copy = typeof description === "string"
    ? <motion.p {...descriptionProps}>{description}</motion.p>
    : <motion.div {...descriptionProps}>{description}</motion.div>;

  return (
    <div className={`mb-8 lg:mb-10 ${layout === "split" ? "lg:flex lg:items-end lg:justify-between lg:gap-6" : ""}`}>
      {layout === "split" ? <div className="max-w-[700px]">{heading}</div> : heading}
      {copy}
    </div>
  );
}
