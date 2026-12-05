"use client";

import ActionButton from "@/components/common/ActionButton";
import Container from "@/components/common/Container";
import SectionHeader from "@/components/common/SectionHeader";
import SecondaryActionLink from "@/components/common/SecondaryActionLink";

import Image from "next/image";

import {
  ShieldCheck,
  ArrowDown,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  useTransform,
  useScroll,
  type Variants,
} from "motion/react";

import { useRef } from "react";
import { HeaderData, HeroData } from "@/types/template.type";

const ease = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease,
    },
  },
};

export default function HeroSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    image1,
    imageAlt,
    servicesAction,
    scrollAction,
    trustTitle,
    trustDescription,
    imageCaption,
  } = HeroData;

  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  // Scroll Animation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 45]
  );

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.85],
    [1, 0.4]
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden
        bg-dark text-white"
    >
      <Container
        fullWidth
        className="relative grid
          lg:min-h-[620px]
          lg:grid-cols-[55%_45%]
          xl:min-h-[700px]"
      >
        {/* ===================================== */}
        {/* LEFT CONTENT                          */}
        {/* ===================================== */}

        <div
          className="relative flex items-center
            overflow-hidden px-6 py-16
            sm:px-12 sm:py-20
            lg:px-16 xl:px-24 xl:py-24"
        >
          {/* Background Gradient */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              inset-0 bg-linear-to-br
              from-primary/10 via-transparent
              to-black/20"
          />

          {/* Animated Background Glow */}

          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? undefined
                : {
                    x: [0, 45, 0],
                    y: [0, -35, 0],
                    opacity: [0.12, 0.24, 0.12],
                  }
            }
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute
              -left-40 -top-40 size-[450px]
              rounded-full bg-primary/20
              blur-[110px]"
          />

          {/* Animated Dot Pattern */}

          <motion.div
            aria-hidden="true"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: -20 }
            }
            animate={
              reduceMotion
                ? { opacity: 0.3 }
                : {
                    opacity: [0.2, 0.45, 0.2],
                    y: [0, -12, 0],
                  }
            }
            transition={{
              duration: 5,
              repeat: reduceMotion ? 0 : Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute
              right-8 top-10 h-24 w-24
              lg:right-14 lg:top-14"
            style={{
              backgroundImage:
                "radial-gradient(#009F70 2px, transparent 2px)",
              backgroundSize: "12px 12px",
            }}
          />

          {/* Decorative Circular Lines */}

          <motion.div
            aria-hidden="true"
            initial={
              reduceMotion
                ? false
                : { scale: 0.7, opacity: 0 }
            }
            animate={{
              scale: 1,
              opacity: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.5,
              ease,
            }}
            className="pointer-events-none absolute
              -bottom-52 -left-52 size-[480px]
              rounded-full border border-primary/15"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -bottom-44 -left-44 size-[400px]
              rounded-full border border-white/5"
          />

          {/* Animated Bottom Shape */}

          <motion.div
            aria-hidden="true"
            initial={
              reduceMotion
                ? false
                : { y: 60, opacity: 0 }
            }
            animate={{
              y: 0,
              opacity: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              delay: reduceMotion ? 0 : 0.4,
              ease,
            }}
            className="pointer-events-none absolute
              -bottom-20 left-10 size-40
              rotate-45 border-[12px]
              border-primary/60"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              -bottom-24 left-16 size-28
              rotate-45 border-[7px]
              border-white/10"
          />

          {/* ===================================== */}
          {/* HERO CONTENT                          */}
          {/* ===================================== */}

          <motion.div
            style={{
              y: reduceMotion ? 0 : contentY,
              opacity: reduceMotion ? 1 : contentOpacity,
            }}
            className="relative z-10 w-full
              max-w-[650px]"
          >
            <motion.div
              variants={
                reduceMotion
                  ? undefined
                  : containerVariants
              }
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
            >
              <SectionHeader
                id="hero-title"
                as="h1"
                dark
                eyebrow={subtitle}
                title={title1}
                accent={
                  <span className="relative inline-block">
                    {title2}

                    {/* Animated Underline */}

                    <motion.svg
                      viewBox="0 0 500 18"
                      preserveAspectRatio="none"
                      className="pointer-events-none
                        absolute -bottom-3 left-0
                        h-3 w-full text-primary"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M 3 12 Q 250 -3 497 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeLinecap="round"
                        initial={{
                          pathLength: reduceMotion ? 1 : 0,
                        }}
                        animate={{
                          pathLength: 1,
                        }}
                        transition={{
                          duration: reduceMotion ? 0 : 1.3,
                          delay: reduceMotion ? 0 : 0.8,
                          ease,
                        }}
                      />
                    </motion.svg>
                  </span>
                }
                description={description}
                descriptionClassName="max-w-[520px]"
                variants={
                  reduceMotion
                    ? undefined
                    : contentVariants
                }
              />

              {/* ================================= */}
              {/* CTA BUTTONS                       */}
              {/* ================================= */}

              <motion.div
                variants={
                  reduceMotion
                    ? undefined
                    : contentVariants
                }
                className="mt-7 flex flex-wrap
                  items-center gap-5 sm:gap-7"
              >
                <ActionButton href={servicesAction.url}>{servicesAction.label}</ActionButton>
                <SecondaryActionLink href={HeaderData.contactButton.url} dark>{HeaderData.contactButton.text}</SecondaryActionLink>
              </motion.div>

              {/* ================================= */}
              {/* TRUST MESSAGE                     */}
              {/* ================================= */}

              <motion.div
                variants={
                  reduceMotion
                    ? undefined
                    : contentVariants
                }
                className="mt-9 flex items-center
                  gap-4 border-t border-white/10
                  pt-6 sm:mt-12"
              >
                <motion.div
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { rotate: -8, scale: 1.08 }
                  }
                  className="grid size-12 shrink-0
                    place-items-center rounded-full
                    border border-primary/30
                    bg-primary/10 text-primary"
                >
                  <ShieldCheck
                    size={25}
                    strokeWidth={1.7}
                  />
                </motion.div>

                <div>
                  <p
                    className="text-sm font-semibold
                      text-white"
                  >
                    {trustTitle}
                  </p>

                  <p
                    className="mt-1 text-xs
                      text-white/60 sm:text-sm"
                  >
                    {trustDescription}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* ===================================== */}
        {/* RIGHT HERO IMAGE                      */}
        {/* ===================================== */}

        <div
          className="relative min-h-[320px]
            overflow-hidden sm:min-h-[450px]
            lg:min-h-full"
        >
          {/* Cinematic Image Reveal */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    clipPath:
                      "inset(0% 100% 0% 0%)",
                  }
            }
            animate={{
              clipPath: "inset(0% 0% 0% 0%)",
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.4,
              delay: reduceMotion ? 0 : 0.1,
              ease,
            }}
            className="absolute inset-0"
          >
            <motion.div
              initial={reduceMotion ? false : { scale: 1.08 }}
              animate={{ scale: 1 }}
              transition={{ duration: reduceMotion ? 0 : 2.2, ease }}
              className="absolute inset-0 origin-top"
            >
              <Image
                src={image1}
                alt={imageAlt}
                fill
                preload
                sizes="(min-width: 64rem) 45vw, 100vw"
                className="object-cover object-top"
              />
            </motion.div>
          </motion.div>

          {/* Image Overlay */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              inset-0 bg-linear-to-t
              from-dark/70 via-transparent
              to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              inset-0 bg-linear-to-r
              from-dark/15 to-transparent"
          />

          {/* ================================= */}
          {/* FLOATING IMAGE CARD               */}
          {/* ================================= */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 30,
                    scale: 0.95,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 1.3,
              ease,
            }}
            className="absolute bottom-6 left-6
              right-6 z-10 sm:bottom-10
              sm:left-10 sm:right-auto"
          >
            <div
              className="flex w-fit items-center
                gap-4 rounded-xl border border-white/20
                bg-white/10 p-4
                shadow-xl backdrop-blur-xl
                sm:px-6 sm:py-5"
            >
              <div
                className="grid size-12 shrink-0
                  place-items-center rounded-full
                  bg-primary text-white"
              >
                <ShieldCheck
                  size={26}
                  strokeWidth={1.8}
                />
              </div>

              <div>
                <p className="text-xs text-white/70">
                  {imageCaption.title}
                </p>

                <p
                  className="mt-1 text-sm
                    font-semibold text-white
                    sm:text-base"
                >
                  {imageCaption.description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* ===================================== */}
      {/* CENTER ANIMATED SHIELD                */}
      {/* ===================================== */}

      <div
        aria-hidden="true"
        className="absolute left-[55%] top-1/2
          z-20 hidden -translate-x-1/2
          -translate-y-1/2 lg:block"
      >
        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  scale: 0,
                  opacity: 0,
                  rotate: -30,
                }
          }
          animate={{
            scale: 1,
            opacity: 1,
            rotate: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.9,
            ease,
          }}
          className="relative grid size-[82px]
            place-items-center"
        >
          {/* Pulse Ring One */}

          {!reduceMotion && (
            <>
              <motion.span
                animate={{
                  scale: [1, 1.8],
                  opacity: [0.5, 0],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="absolute inset-0
                  rounded-full border-2
                  border-primary"
              />

              {/* Pulse Ring Two */}

              <motion.span
                animate={{
                  scale: [1, 1.8],
                  opacity: [0.4, 0],
                }}
                transition={{
                  duration: 2.8,
                  delay: 1.4,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="absolute inset-0
                  rounded-full border-2
                  border-white/60"
              />
            </>
          )}

          {/* Center Icon */}

          <div
            className="relative grid size-[82px]
              place-items-center rounded-full
              border-[8px] border-white/20
              bg-white bg-clip-padding
              text-primary
              shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
          >
            <ShieldCheck
              size={34}
              strokeWidth={1.8}
            />
          </div>
        </motion.div>
      </div>

      {/* ===================================== */}
      {/* SCROLL DOWN INDICATOR                 */}
      {/* ===================================== */}

      <motion.a
        href={scrollAction.url}
        aria-label={scrollAction.label}
        initial={
          reduceMotion
            ? false
            : { opacity: 0, y: -15 }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.7,
          delay: reduceMotion ? 0 : 1.6,
        }}
        className="group absolute bottom-7
          left-1/2 z-20 hidden
          -translate-x-1/2 items-center
          gap-3 text-white/60
          transition-colors hover:text-white
          xl:flex"
      >
        <motion.span
          animate={
            reduceMotion
              ? undefined
              : { y: [0, 5, 0] }
          }
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="grid size-9 place-items-center
            rounded-full border border-white/20
            transition-colors
            group-hover:border-primary
            group-hover:bg-primary"
        >
          <ArrowDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
}
