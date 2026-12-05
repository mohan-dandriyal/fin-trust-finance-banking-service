"use client";

import ActionButton from "@/components/common/ActionButton";
import SectionHeader from "@/components/common/SectionHeader";

import { useState } from "react";
import Image from "next/image";

import {
  LayoutGrid,
  Landmark,
  ShieldCheck,
  ChartNoAxesCombined,
  Plus,
  Minus,
  type LucideIcon,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "motion/react";

import Container from "@/components/common/Container";
import { FaqData } from "@/types/template.type";

const iconMap: Record<string, LucideIcon> = {
  LayoutGrid,
  Landmark,
  ShieldCheck,
  ChartNoAxesCombined,
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function FAQSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    images,
    button,
    categories,
    faqs,
  } = FaqData;

  const reduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] =
    useState("general");

  const [activeFAQ, setActiveFAQ] =
    useState<string | null>(faqs[0]?.id ?? null);

  const filteredFAQs =
    activeCategory === "general"
      ? faqs
      : faqs.filter(
          (item) => item.category === activeCategory
        );

  const handleCategoryChange = (category: string) => {
    const items =
      category === "general"
        ? faqs
        : faqs.filter(
            (item) => item.category === category
          );

    setActiveCategory(category);
    setActiveFAQ(items[0]?.id ?? null);
  };

  const handleFAQ = (id: string) => {
    setActiveFAQ((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-clip
        bg-white"
    >
      {/* Background Decoration */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -bottom-40 -left-40 size-[450px]
          rounded-full bg-primary/5 blur-[100px]"
      />

      <Container>
        <div
          className="relative grid items-start
            gap-10 lg:grid-cols-[0.85fr_1.65fr]
            lg:gap-12 xl:gap-16"
        >
          {/* ================================= */}
          {/* LEFT SIDE: SECTION CONTENT        */}
          {/* ================================= */}

          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:sticky lg:top-0 xl:top-[88px]"
          >
            <SectionHeader
              id="faq-title"
              eyebrow={subtitle}
              title={title1}
              accent={title2}
              description={description}
              descriptionClassName="max-w-[350px]"
              variants={itemVariants}
            />

            <motion.div variants={itemVariants} className="flex items-center -space-x-3">
              {images.map((item, index) => (
                <motion.div
                  key={item.id}
                  whileHover={reduceMotion ? undefined : { y: -6, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  style={{ zIndex: images.length - index }}
                  className="relative size-[66px] shrink-0 overflow-hidden
                    rounded-full border-[3px] border-[#F8F7F1] bg-[#E8E4D9] sm:size-[76px]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="76px"
                    className="object-cover"
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* Support Text */}

            <motion.p
              variants={itemVariants}
              className="mt-4 text-xs font-medium
                text-[#68756E]"
            >
              Our team is here to help you.
            </motion.p>

            <ActionButton href={button.url} className="mt-6" variants={itemVariants}>
              {button.text}
            </ActionButton>
          </motion.div>

          {/* ================================= */}
          {/* RIGHT SIDE: FILTERS + ACCORDION    */}
          {/* ================================= */}

          <div
            className="grid min-w-0 items-start
              gap-6 lg:border-l lg:border-[#DEDCD2]
              lg:pl-8
              xl:gap-7 xl:pl-10"
          >
            {/* ============================= */}
            {/* CATEGORY FILTER TABS          */}
            {/* ============================= */}

            <motion.div
              variants={containerVariants}
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              role="group"
              aria-label="Filter frequently asked questions"
              className="flex flex-wrap gap-2.5"
            >
              {categories.map((item) => {
                const Icon =
                  iconMap[item.icon] || LayoutGrid;

                const isActive =
                  activeCategory === item.id;

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    variants={itemVariants}
                    aria-pressed={isActive}
                    onClick={() =>
                      handleCategoryChange(item.id)
                    }
                    whileTap={
                      reduceMotion
                        ? undefined
                        : { scale: 0.97 }
                    }
                    className={`group relative isolate
                      flex cursor-pointer items-center
                      gap-3 overflow-hidden rounded-lg
                      px-4 py-3.5 text-left
                      text-sm font-semibold
                      transition-colors duration-300
                      ${
                        isActive
                          ? "text-white"
                          : "bg-[#EFEBE1] text-[#17252F] hover:bg-[#E8E2D3]"
                      }`}
                  >
                    {/* Animated Active Background */}

                    {isActive && (
                      <motion.span
                        layoutId="fintrust-faq-category"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 350,
                                damping: 32,
                              }
                        }
                        className="absolute inset-0
                          -z-10 rounded-lg bg-[#043D30]"
                      />
                    )}

                    <Icon
                      size={20}
                      strokeWidth={1.7}
                      className={`shrink-0
                        transition-colors duration-300
                        ${
                          isActive
                            ? "text-[#D4B66B]"
                            : "text-[#A68B46]"
                        }`}
                    />

                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* ============================= */}
            {/* DYNAMIC FAQ ACCORDION         */}
            {/* ============================= */}

            <div className="min-w-0">
              <AnimatePresence
                mode="wait"
                initial={false}
              >
                <motion.div
                  key={activeCategory}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 12 }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={
                    reduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -8 }
                  }
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                    ease: "easeInOut",
                  }}
                  className="space-y-3"
                >
                  {filteredFAQs.map((item) => {
                    const isOpen =
                      activeFAQ === item.id;

                    return (
                      <article
                        key={item.id}
                        className={`overflow-hidden
                          rounded-xl border bg-white
                          transition-colors duration-300
                          ${
                            isOpen
                              ? "border-[#B79A52]"
                              : "border-[#E8E5DC] hover:border-[#B79A52]/50"
                          }`}
                      >
                        {/* FAQ Question */}

                        <h3>
                          <button
                            id={`faq-button-${item.id}`}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`faq-answer-${item.id}`}
                            onClick={() =>
                              handleFAQ(item.id)
                            }
                            className="flex w-full
                              cursor-pointer items-center
                              justify-between gap-4
                              px-5 py-5 text-left
                              sm:px-6"
                          >
                            <span
                              className={`font-serif
                                text-base font-bold
                                leading-snug
                                transition-colors
                                duration-300
                                sm:text-lg
                                ${
                                  isOpen
                                    ? "text-[#043D30]"
                                    : "text-[#17252F]"
                                }`}
                            >
                              {item.question}
                            </span>

                            {/* Plus / Minus Icon */}

                            <motion.span
                              animate={{
                                rotate:
                                  isOpen && !reduceMotion
                                    ? 180
                                    : 0,
                              }}
                              transition={{
                                duration: reduceMotion
                                  ? 0
                                  : 0.3,
                              }}
                              className={`grid size-7
                                shrink-0 place-items-center
                                rounded-full
                                transition-colors
                                duration-300
                                ${
                                  isOpen
                                    ? "bg-[#B79A52]/10 text-[#A68B46]"
                                    : "text-[#B79A52]"
                                }`}
                            >
                              {isOpen ? (
                                <Minus
                                  size={19}
                                  strokeWidth={2}
                                />
                              ) : (
                                <Plus
                                  size={19}
                                  strokeWidth={2}
                                />
                              )}
                            </motion.span>
                          </button>
                        </h3>

                        {/* Animated Answer */}

                        <div
                          id={`faq-answer-${item.id}`}
                          aria-labelledby={`faq-button-${item.id}`}
                        >
                          <AnimatePresence
                            initial={false}
                          >
                            {isOpen && (
                              <motion.div
                                initial={
                                  reduceMotion
                                    ? false
                                    : {
                                        height: 0,
                                        opacity: 0,
                                      }
                                }
                                animate={{
                                  height: "auto",
                                  opacity: 1,
                                }}
                                exit={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                transition={{
                                  duration: reduceMotion
                                    ? 0
                                    : 0.4,
                                  ease: [
                                    0.22,
                                    1,
                                    0.36,
                                    1,
                                  ],
                                }}
                                className="overflow-hidden"
                              >
                                <div
                                  className="px-5 pb-5
                                    sm:px-6 sm:pb-6"
                                >
                                  <p
                                    className="text-sm
                                      leading-[1.85]
                                      text-[#68756E]"
                                  >
                                    {item.answer}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </article>
                    );
                  })}

                  {/* Empty State */}

                  {filteredFAQs.length === 0 && (
                    <div
                      className="rounded-xl border
                        border-[#E8E5DC] bg-white
                        p-8 text-center text-sm
                        text-[#68756E]"
                    >
                      No questions available in this
                      category.
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
