"use client";

import ActionButton from "@/components/common/ActionButton";
import SecondaryActionLink from "@/components/common/SecondaryActionLink";
import SectionHeader from "@/components/common/SectionHeader";

import Image from "next/image";

import {
  TrendingUp,
  Users,
  ShieldCheck,
  Target,
  Headset,
  Wallet,
  BadgeCheck,
  ChartNoAxesCombined,
  type LucideIcon,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

import Container from "@/components/common/Container";
import { WhatWeDoData } from "@/types/template.type";

const iconMap: Record<string, LucideIcon> = {
  TrendingUp,
  Users,
  ShieldCheck,
  Target,
  Headset,
  Wallet,
  BadgeCheck,
  ChartNoAxesCombined,
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhyChooseUsSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    features,
    stats,
    buttons,
  } = WhatWeDoData;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-title"
      className="relative isolate overflow-hidden
        bg-white"
    >
      {/* Background Decoration */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -left-40 -top-40 size-[400px]
          rounded-full border border-[#B79A52]/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          -bottom-40 -right-40 size-[400px]
          rounded-full bg-primary/5 blur-[100px]"
      />

      <Container>
        <div
          className="relative grid items-center gap-12
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-14 xl:gap-20"
        >
          {/* LEFT SIDE CONTENT */}

          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            <SectionHeader
              id="why-choose-title"
              eyebrow={subtitle}
              title={title1}
              accent={title2}
              description={description}
              titleDecoration={
                <motion.div
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.8,
                    delay: reduceMotion ? 0 : 0.3,
                  }}
                  className="absolute top-3 left-0 h-[3px] w-16 origin-left bg-[#B79A52]"
                />
              }
              descriptionClassName="max-w-[540px]"
              variants={itemVariants}
            />

            {/* DYNAMIC FEATURE LIST */}

            <motion.div
              variants={containerVariants}
              className="border-t
                border-[#B79A52]/20"
            >
              {features.map((item) => (
                <motion.article
                  key={item.id}
                  variants={itemVariants}
                  className="group relative grid
                    items-center gap-x-4 gap-y-2
                    border-b border-[#B79A52]/20
                    py-4 transition-colors duration-300
                    hover:bg-[#B79A52]/5
                    sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]
                    sm:gap-4 xl:py-5"
                >
                  {/* Feature Title */}

                  <h3
                    className="font-serif text-base
                      font-bold leading-snug
                      text-[#17252F]
                      transition-colors duration-300
                      group-hover:text-primary
                      xl:text-lg"
                  >
                    {item.title}
                  </h3>

                  {/* Feature Description */}

                  <p
                    className="text-base leading-relaxed text-[#68756E]"
                  >
                    {item.description}
                  </p>
                </motion.article>
              ))}
            </motion.div>

            {/* CTA BUTTONS */}

            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap
                items-center gap-4"
            >
              {buttons.map((button) => (
                button.url === "#contact" ? (
                  <SecondaryActionLink key={button.id} href={button.url}>
                    {button.text}
                  </SecondaryActionLink>
                ) : (
                  <ActionButton key={button.id} href={button.url}>
                    {button.text}
                  </ActionButton>
                )
              ))}
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE IMAGE */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 45 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full
              max-w-[650px]"
          >
            {/* Decorative Border */}

            <div
              aria-hidden="true"
              className="absolute -bottom-3 -right-3
                h-[85%] w-[85%] rounded-[28px]
                border border-[#B79A52]/40"
            />

            {/* Main Portrait */}

            <div
              className="group relative aspect-[4/5]
                overflow-hidden rounded-[24px]
                bg-[#E8E4D9] sm:aspect-[5/5.5]
                lg:aspect-[4/5]"
            >
              <Image
                src={image}
                alt="FinTrust professional financial advisor"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover object-center
                  transition-transform duration-1000
                  motion-safe:group-hover:scale-105"
              />

              {/* Image Gradient */}

              <div
                aria-hidden="true"
                className="absolute inset-0
                  bg-linear-to-t from-[#043D30]/20
                  via-transparent to-transparent"
              />

              {/* FLOATING INFORMATION CARDS */}

              <div
                className="absolute right-3 top-1/2
                  flex w-[125px] -translate-y-1/2
                  flex-col gap-3 sm:right-6
                  sm:w-[175px] sm:gap-5
                  xl:right-7 xl:w-[190px]"
              >
                {stats.map((item, index) => {
                  const Icon =
                    iconMap[item.icon] || TrendingUp;

                  return (
                    <motion.div
                      key={item.id}
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,
                              x: 25,
                              scale: 0.95,
                            }
                      }
                      whileInView={{
                        opacity: 1,
                        x: 0,
                        scale: 1,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.7,
                        delay: reduceMotion
                          ? 0
                          : 0.3 + index * 0.2,
                      }}
                    >
                      <motion.div
                        whileHover={
                          reduceMotion
                            ? undefined
                            : { y: -5 }
                        }
                        className="relative overflow-hidden
                          rounded-xl border
                          border-white/60
                          bg-[#FFFCF5]/95 p-3
                          shadow-[0_10px_35px_rgba(0,0,0,0.1)]
                          backdrop-blur-md
                          sm:rounded-2xl sm:p-5"
                      >
                        {/* Card Decoration */}

                        <div
                          aria-hidden="true"
                          className="absolute -right-8
                            -top-8 size-24 rounded-full
                            border-[15px]
                            border-[#B79A52]/5"
                        />

                        {/* Stat Icon */}

                        <Icon
                          size={30}
                          strokeWidth={1.6}
                          className="relative mb-3
                            text-[#B79A52]"
                        />

                        {/* Stat Value */}

                        <p
                          className="relative font-serif
                            text-xl font-bold
                            leading-tight text-[#043D30]
                            sm:text-[27px]"
                        >
                          {item.number}

                          <span>{item.suffix}</span>
                        </p>

                        {/* Stat Description */}

                        <p
                          className="relative mt-2
                            text-[11px] leading-relaxed
                            text-[#68756E] sm:text-xs"
                        >
                          {item.text}
                        </p>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
