"use client";

import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useEffect, useState } from "react";

import { FooterData, HeaderData } from "@/types/template.type";
import ActionButton from "./ActionButton";
import Brand from "./Brand";
import Container from "./Container";

const navLinks = FooterData.quickLinks;
const { homeUrl } = HeaderData;

const menuVariants: Variants = {
  hidden: {
    opacity: 0,
    height: 0,
  },
  visible: {
    opacity: 1,
    height: "auto",
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.06,
      delayChildren: 0.08,
    },
  },
  exit: {
    opacity: 0,
    height: 0,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

const linkVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -15,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.35,
    },
  },
};

export default function Header() {
  const { logo, logoAlt, contactInfo } = HeaderData;

  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState(homeUrl);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const reduceMotion = useReducedMotion();

  // Scroll-based active navigation
  useEffect(() => {
    let frame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20);

        const sections = navLinks
          .filter(({ url }) => url.startsWith("#"))
          .map(({ url }) => ({
            url,
            element: document.getElementById(url.slice(1)),
          }))
          .filter(({ element }) => element !== null)
          .sort(
            (a, b) =>
              a.element!.getBoundingClientRect().top -
              b.element!.getBoundingClientRect().top
          );

        let current = homeUrl;

        sections.forEach(({ url, element }) => {
          if (element!.getBoundingClientRect().top <= 150) {
            current = url;
          }
        });

        if (
          window.scrollY > 0 &&
          window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 5
        ) {
          current = sections.at(-1)?.url ?? current;
        }

        setActiveTab(current);
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1280px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setIsMenuOpen(false);
      }
    };

    handleResize();

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  // Close menu when pressing Escape
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleNavClick = (url: string) => {
    setActiveTab(url);
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white
        transition-shadow duration-300
        ${scrolled ? "shadow-md" : "shadow-sm"}`}
    >
      <Container className="relative flex items-center justify-between">
        {/* ================================= */}
        {/* LOGO SECTION                      */}
        {/* ================================= */}

        <div
          className="relative flex h-[70px] w-[190px]
            shrink-0 items-center sm:h-[78px]
            sm:w-[250px] xl:h-[88px]
            xl:w-[290px] 2xl:w-[330px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-full
              w-[max(0px,calc((100vw_-_var(--content-container-width))/2))]
              bg-[#054436]"
          />

          {/* Gold Border Shape */}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#D4B66B]"
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 87% 100%, 0 100%)",
            }}
          />

          {/* Dark Green Background */}

          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0
              right-[6px] bg-linear-to-r
              from-[#043D30] via-[#07543D] to-[#08704D]"
            style={{
              clipPath:
                "polygon(0 0, 100% 0, 87% 100%, 0 100%)",
            }}
          />

          {/* Decorative Background */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute
              inset-y-0 left-0 w-3/4
              bg-linear-to-br from-white/5
              to-transparent"
          />

          <Brand
            linkTo={homeUrl}
            src={logo}
            alt={logoAlt}
            preload
            sizes="(min-width: 96rem) 240px,
              (min-width: 80rem) 215px,
              (min-width: 40rem) 190px, 140px"
            className="relative z-10 flex h-full
              items-center pl-4 pr-8 sm:pl-7
              xl:pl-8"
            imageClassName="w-[140px] sm:w-[190px]
              xl:w-[215px] 2xl:w-[240px]"
          />
        </div>

        {/* ================================= */}
        {/* DESKTOP NAVIGATION                */}
        {/* ================================= */}

        <nav
          aria-label={HeaderData.navigationLabel}
          className="hidden items-center justify-center
            gap-x-5 xl:flex 2xl:gap-x-7"
        >
          {navLinks.map((item) => {
            const isActive = activeTab === item.url;

            return (
              <a
                key={item.id}
                href={item.url}
                aria-current={
                  isActive ? "location" : undefined
                }
                onClick={() => handleNavClick(item.url)}
                className={`relative whitespace-nowrap
                  py-3 text-sm font-semibold
                  transition-colors duration-300
                  ${
                    isActive
                      ? "text-[#008657]"
                      : "text-[#182620] hover:text-[#008657]"
                  }`}
              >
                {item.label}

                {isActive && (
                  <motion.span
                    layoutId="fintrust-active-nav"
                    className="absolute inset-x-0
                      bottom-1 h-0.5 rounded-full
                      bg-[#008657]"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }
                    }
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* ================================= */}
        {/* PHONE & MOBILE TOGGLE             */}
        {/* ================================= */}

        <div
          className="flex shrink-0 items-center gap-2 sm:gap-3"
        >
          {/* Contact Button */}

          <ActionButton
            href={contactInfo.phoneLink}
            ariaLabel={`${HeaderData.phoneLabel} ${contactInfo.phone}`}
            icon={Phone}
            compact
            labelClassName="hidden whitespace-nowrap md:inline py-1.5"
          >
            {contactInfo.phone}
          </ActionButton>

          {/* Mobile Toggle Button */}

          <motion.button
            type="button"
            aria-label={
              isMenuOpen ? HeaderData.closeMenuLabel : HeaderData.openMenuLabel
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            whileTap={
              reduceMotion ? undefined : { scale: 0.92 }
            }
            className={`relative grid size-10
              shrink-0 cursor-pointer place-items-center
              overflow-hidden rounded-lg border
              transition-colors duration-300 xl:hidden
              ${
                isMenuOpen
                  ? "border-[#043D30] bg-[#043D30] text-white"
                  : "border-[#DCE8E0] bg-white text-[#043D30] hover:bg-[#E4F5EC]"
              }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isMenuOpen ? "close" : "menu"}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        rotate: -90,
                        scale: 0.6,
                      }
                }
                animate={{
                  opacity: 1,
                  rotate: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  rotate: reduceMotion ? 0 : 90,
                  scale: reduceMotion ? 1 : 0.6,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                }}
              >
                {isMenuOpen ? (
                  <X size={24} strokeWidth={1.8} />
                ) : (
                  <Menu size={24} strokeWidth={1.8} />
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </Container>

      {/* ================================= */}
      {/* MOBILE BACKDROP                   */}
      {/* ================================= */}

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-x-0 bottom-0
              top-[70px] -z-10 bg-[#032D24]/40
              backdrop-blur-[2px]
              sm:top-[78px] xl:hidden"
          />
        )}
      </AnimatePresence>

      {/* ================================= */}
      {/* MOBILE NAVIGATION                 */}
      {/* ================================= */}

      <AnimatePresence initial={false}>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            variants={menuVariants}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            exit="exit"
            transition={
              reduceMotion ? { duration: 0 } : undefined
            }
            className="absolute left-0 right-0 top-full
              z-20 overflow-hidden border-t
              border-[#E1EAE3] bg-white
              shadow-[0_15px_40px_rgba(4,61,48,0.12)]
              xl:hidden"
          >
            <div
              className="max-h-[calc(100dvh-78px)]
                overflow-y-auto px-4 py-5
                sm:px-7 sm:py-6"
            >
              {/* Mobile Menu Heading */}

              <motion.div
                variants={linkVariants}
                className="mb-4 flex items-center gap-3 px-2"
              >
                <span className="h-px w-7 bg-[#B79A52]" />

                <span
                  className="text-[11px] font-semibold
                    uppercase tracking-[0.2em]
                    text-[#A68B46]"
                >
                  {HeaderData.mobileHeading}
                </span>
              </motion.div>

              {/* Mobile Menu Links */}

              <nav aria-label={HeaderData.mobileNavigationLabel}>
                <ul className="space-y-1.5">
                  {navLinks.map((item) => {
                    const isActive =
                      activeTab === item.url;

                    return (
                      <motion.li
                        key={item.id}
                        variants={linkVariants}
                      >
                        <a
                          href={item.url}
                          onClick={() =>
                            handleNavClick(item.url)
                          }
                          aria-current={
                            isActive
                              ? "location"
                              : undefined
                          }
                          className={`group relative isolate
                            flex items-center
                            justify-between gap-4
                            overflow-hidden rounded-lg
                            px-4 py-3.5 text-sm
                            font-semibold
                            transition-colors duration-300
                            ${
                              isActive
                                ? "text-white"
                                : "text-[#182620] hover:bg-[#EAF5EF] hover:text-[#008657]"
                            }`}
                        >
                          {/* Animated Active Background */}

                          {isActive && (
                            <motion.span
                              layoutId="mobile-active-nav"
                              className="absolute inset-0
                                -z-10 rounded-lg
                                bg-[#043D30]"
                              transition={
                                reduceMotion
                                  ? { duration: 0 }
                                  : {
                                      type: "spring",
                                      stiffness: 350,
                                      damping: 30,
                                    }
                              }
                            />
                          )}

                          <div className="flex items-center gap-4">
                           
                            <span>{item.label}</span>
                          </div>

                          <ArrowUpRight
                            size={17}
                            strokeWidth={1.7}
                            className={`transition-transform
                              duration-300
                              motion-safe:group-hover:-translate-y-0.5
                              motion-safe:group-hover:translate-x-0.5
                              ${
                                isActive
                                  ? "text-[#D4B66B]"
                                  : "text-[#008657]"
                              }`}
                          />
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              {/* Mobile Contact Information */}

              <motion.div
                variants={linkVariants}
                className="mt-6 border-t
                  border-[#E1EAE3] pt-5"
              >
                <ActionButton
                  href={contactInfo.phoneLink}
                  ariaLabel={`${HeaderData.phoneLabel} ${contactInfo.phone}`}
                  icon={Phone}
                  className="w-full"
                >
                  {contactInfo.phone}
                </ActionButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
