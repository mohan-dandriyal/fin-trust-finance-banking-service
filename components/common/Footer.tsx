"use client";

import Image from "next/image";
import Brand from "./Brand";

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
import { FooterData } from "@/types/template.type";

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
    y: 18,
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

export default function Footer() {
  const {
    logoImage,
    logoAlt,
    description,
    backgroundImage,
    quickLinks,
    socialLinks,
    copyrightText,
    copyrightCredit,
  } = FooterData;

  const reduceMotion = useReducedMotion();

  return (
    <footer
      className="relative isolate overflow-hidden
        bg-[#043D30] text-white"
    >
      {/* Background Image */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark Green Overlay */}

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10
          bg-linear-to-r from-[#032D24]/75
          via-[#043D30]/85 to-[#032D24]/75"
      />

      {/* Decorative Center Glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
          left-1/2 top-0 -z-10 h-[280px]
          w-[500px] -translate-x-1/2
          rounded-full bg-[#008657]/10
          blur-[100px]"
      />

      <Container>
        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative flex flex-col
            items-center px-2 pb-6 pt-12
            text-center lg:pt-16"
        >
          {/* Center Logo */}

          <motion.div variants={itemVariants}>
            <Brand
              linkTo="#home"
              src={logoImage}
              alt={logoAlt}
              sizes="(min-width: 40rem) 260px, 220px"
              className="flex h-[75px] items-center sm:h-[90px]"
              imageClassName="w-[220px] sm:w-[260px]"
            />
          </motion.div>

          {/* Brand Description */}

          <motion.p
            variants={itemVariants}
            className="mt-3 text-xs font-medium
              tracking-[0.08em] text-[#D4B66B]
              sm:text-sm"
          >
            {description}
          </motion.p>

          {/* Footer Navigation */}

          <motion.nav
            variants={itemVariants}
            aria-label="Footer navigation"
            className="mt-7"
          >
            <ul
              className="flex flex-wrap items-center
                justify-center gap-x-7 gap-y-4
                lg:gap-x-9"
            >
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    className="group relative inline-block
                      pb-1 text-sm font-medium
                      text-white/85 transition-colors
                      duration-300 hover:text-[#D4B66B]"
                  >
                    {item.label}

                    <span
                      aria-hidden="true"
                      className="absolute bottom-0
                        left-1/2 h-px w-0
                        -translate-x-1/2 bg-[#D4B66B]
                        transition-all duration-300
                        group-hover:w-full"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Social Media Icons */}

          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-wrap
              items-center justify-center gap-3"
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
                    socialLabels[item.icon] || item.icon
                  }
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4, scale: 1.08 }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.95 }
                  }
                  className="grid size-11
                    place-items-center rounded-full
                    border border-[#D4B66B]/50
                    bg-white/5 text-white
                    transition-colors duration-300
                    hover:border-[#D4B66B]
                    hover:bg-[#D4B66B]
                    hover:text-[#043D30]"
                >
                  <Icon size={16} />
                </motion.a>
              );
            })}
          </motion.div>

          {/* Copyright Section */}

          <motion.div
            variants={itemVariants}
            className="mt-9 flex w-full
              items-center justify-center gap-5
              lg:gap-8"
          >
            {/* Left Gold Line */}

            <span
              aria-hidden="true"
              className="hidden h-px flex-1
                bg-linear-to-r from-transparent
                to-[#D4B66B]/60 md:block"
            />

            {/* Copyright + Clickable Credit */}

            <p
              className="text-center text-xs
                leading-[1.9] text-white/70
                sm:text-[13px]"
            >
              {copyrightText}

              <span className="mx-2 hidden sm:inline">
                |
              </span>

              <span className="block sm:inline">
                Powered By{" "}

                <a
                  href={copyrightCredit.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold
                    text-[#D4B66B]
                    transition-colors duration-300
                    hover:text-white hover:underline
                    underline-offset-4"
                >
                  {copyrightCredit.label}
                </a>
              </span>
            </p>

            {/* Right Gold Line */}

            <span
              aria-hidden="true"
              className="hidden h-px flex-1
                bg-linear-to-l from-transparent
                to-[#D4B66B]/60 md:block"
            />
          </motion.div>
        </motion.div>
      </Container>
    </footer>
  );
}
