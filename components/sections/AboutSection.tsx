"use client";

import ActionButton from "@/components/common/ActionButton";
import SectionHeader from "@/components/common/SectionHeader";

import Image from "next/image";

import {
  CircleCheck,
  Handshake,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import type { IconType } from "react-icons";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

import Container from "@/components/common/Container";

import {
  AboutData,
  FooterData,
} from "@/types/template.type";

const socialIcons: Record<string, IconType> = {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
};

const socialLabels: Record<string, string> = {
  FaFacebookF: "Facebook",
  FaInstagram: "Instagram",
  FaLinkedinIn: "LinkedIn",
  FaYoutube: "YouTube",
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
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function AboutSection() {
  const {
    subtitle,
    title1,
    title2,
    description1,
    description2,
    imageMain,
    imageSmall,
    features,
    supportCard,
    button,
  } = AboutData;

  const { socialLinks } = FooterData;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden
      bg-white"
    >
      <Container>
        <div
          className="grid items-center gap-12
          lg:grid-cols-[0.95fr_1.05fr]
          lg:gap-16 xl:gap-24"
        >
          {/* ============================= */}
          {/* LEFT SIDE: OVERLAPPING IMAGES */}
          {/* ============================= */}

          <div
            className="relative mx-auto w-full
            max-w-[560px] pb-7 pl-[10%]
            sm:pb-9 sm:pl-[12%]"
          >
            {/* Background Decorative Shape */}
            <motion.div
              aria-hidden="true"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, scale: 0.8 }
              }
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1,
              }}
              className="absolute right-[-12px]
              top-[-12px] h-[85%] w-[75%]
              rounded-lg border-2 border-primary/15"
            />

            {/* Main Image */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                    opacity: 0,
                    x: -40,
                    scale: 0.96,
                  }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative aspect-[4/4.5]
              overflow-hidden rounded-md
              sm:aspect-[4/4.4]"
            >
              <Image
                src={imageMain}
                alt="Father and daughter laughing together on a sofa"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-center
                transition-transform duration-1000
                motion-safe:group-hover:scale-105"
              />
            </motion.div>

            {/* Small Overlapping Image */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                    opacity: 0,
                    x: -45,
                    y: 20,
                  }
              }
              whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group absolute left-0 top-[11%]
              z-10 aspect-[4/4.7] w-[45%]
              overflow-hidden rounded-md
              border-4 border-white
              shadow-[0_15px_40px_rgba(0,0,0,0.12)]"
            >
              <Image
                src={imageSmall}
                alt="Mother and child reading a picture book by a window"
                fill
                sizes="(max-width: 640px) 45vw, 250px"
                className="object-cover
                transition-transform duration-700
                motion-safe:group-hover:scale-110"
              />
            </motion.div>

            {/* Floating Support Card */}
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                    opacity: 0,
                    y: 35,
                  }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
                delay: reduceMotion ? 0 : 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute bottom-0 left-0
              z-20 max-w-[90%]"
            >
              <motion.div
                animate={
                  reduceMotion
                    ? { y: 0 }
                    : { y: [0, -7, 0] }
                }
                transition={{
                  duration: 4,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center gap-3
                rounded-md border-l-4 border-primary
                bg-white px-4 py-5
                shadow-[0_15px_40px_rgba(0,0,0,0.08)]
                sm:gap-5 sm:px-7 sm:py-6"
              >
                <div
                  className="grid size-12 shrink-0
                  place-items-center rounded-full
                  bg-primary/10 text-primary
                  sm:size-16"
                >
                  <Handshake
                    size={32}
                    strokeWidth={1.5}
                  />
                </div>

                <div>
                  <p
                    className="text-sm font-bold
                    leading-snug text-[#17252F]
                    sm:text-lg"
                  >
                    {supportCard.title}
                  </p>

                  <p
                    className="text-sm font-bold
                    text-[#17252F] sm:text-lg"
                  >
                    {supportCard.subtitle}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* ============================= */}
          {/* RIGHT SIDE: ABOUT CONTENT     */}
          {/* ============================= */}

          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
          >
            <SectionHeader
              id="about-title"
              eyebrow={subtitle}
              title={title1}
              accent={title2}
              description={<><p>{description1}</p><p>{description2}</p></>}
              descriptionClassName="space-y-3"
              variants={itemVariants}
            />

            {/* Dynamic Features */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1
              gap-6 sm:grid-cols-2 sm:gap-0"
            >
              {features.map((item, index) => (
                <div
                  key={item.id}
                  className={`group relative ${index !== 0
                      ? `sm:border-l sm:border-primary/15
                         sm:pl-6`
                      : "sm:pr-6"
                    }`}
                >
                  {/* Feature Heading */}
                  <div
                    className="flex items-center gap-2.5"
                  >
                    <motion.div
                      whileHover={
                        reduceMotion
                          ? undefined
                          : { scale: 1.15 }
                      }
                      className="shrink-0 text-primary"
                    >
                      <CircleCheck
                        size={22}
                        strokeWidth={2}
                      />
                    </motion.div>

                    <h3
                      className="text-base font-bold
                      leading-snug text-[#17252F] 
                      transition-colors duration-300
                      group-hover:text-primary"
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* Feature Description */}
                  <p
                    className="mt-3 text-sm
                    leading-[1.85] text-dark/85 font-medium"
                  >
                    {item.description}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* CTA & Social Media */}
            <motion.div
              variants={itemVariants}
              className="mt-9 flex flex-wrap
              items-center gap-5"
            >
              <ActionButton href={button.url}>{button.text}</ActionButton>

              {/* Dynamic Social Icons */}
              <div
                className="flex flex-wrap
                items-center gap-2.5"
              >
                {socialLinks.map((item) => {
                  const Icon = socialIcons[item.icon];

                  if (!Icon) return null;

                  return (
                    <motion.a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={
                        socialLabels[item.icon] ||
                        item.icon
                      }
                      whileHover={
                        reduceMotion
                          ? undefined
                          : {
                            y: -4,
                            scale: 1.08,
                          }
                      }
                      whileTap={
                        reduceMotion
                          ? undefined
                          : { scale: 0.95 }
                      }
                      className="grid size-10
                      place-items-center rounded-full
                      bg-[#1C2B36] text-white
                      transition-colors duration-300
                      hover:bg-primary"
                    >
                      <Icon size={15} />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
