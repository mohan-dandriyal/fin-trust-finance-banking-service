"use client";

import SectionHeader from "@/components/common/SectionHeader";

import Image from "next/image";
import { useRef, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  CircleDot,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  A11y,
  Keyboard,
} from "swiper/modules";

import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import Container from "@/components/common/Container";
import { ServicesData } from "@/types/template.type";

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

export default function ServicesSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    services,
  } = ServicesData;

  const swiperRef = useRef<SwiperType | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const reduceMotion = useReducedMotion();

  const canLoop = services.length >= 5;

  const updateSlider = (swiper: SwiperType) => {
    setActiveIndex(swiper.realIndex);
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
    setIsLocked(swiper.isLocked);
  };

  if (!services.length) return null;

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="relative isolate overflow-hidden
      bg-white"
    >
      <Container>

        {/* ============================= */}
        {/* SECTION HEADER                */}
        {/* ============================= */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <SectionHeader
            id="services-title"
            eyebrow={subtitle}
            title={title1}
            accent={title2}
            description={description}
            layout="split"
            descriptionClassName="max-w-[440px]"
            variants={itemVariants}
          />
        </motion.div>

        {/* ============================= */}
        {/* SERVICES SWIPER SLIDER        */}
        {/* ============================= */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 35 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Swiper
            modules={[A11y, Keyboard]}
            a11y={{ prevSlideMessage: ServicesData.previousLabel, nextSlideMessage: ServicesData.nextLabel }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateSlider(swiper);
            }}
            onSlideChange={updateSlider}
            onResize={updateSlider}
            onBreakpoint={updateSlider}
            onLock={updateSlider}
            onUnlock={updateSlider}
            slidesPerView={1}
            spaceBetween={20}
            speed={reduceMotion ? 0 : 850}
            loop={canLoop}
            grabCursor
            watchOverflow
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            breakpoints={{
              480: {
                slidesPerView: 1.5,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 22,
              },
              1280: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
            }}
            className="w-full [&_.swiper-wrapper]:items-stretch"
          >
            {services.map((item, index) => {
              const isActive = activeIndex === index;

              return (
                <SwiperSlide
                  key={item.id}
                  className="!h-auto"
                >
                  <article
                    className={`group relative flex
                    h-full flex-col overflow-hidden
                    rounded-[24px] border bg-linear-to-br
                    transition-colors duration-500
                    ${isActive
                        ? "border-[#07543D] from-[#043D30] to-[#08704D] text-white"
                        : "border-primary/20 from-white to-[#DDF2E8] text-dark"
                      }
                    `}
                  >

                    {/* ===================== */}
                    {/* CARD CONTENT          */}
                    {/* ===================== */}

                    <div
                      className="flex flex-1 flex-col px-3.5
                      pb-4 pt-3 xl:px-4"
                    >

                      {/* Category Badges */}
                      <div
                        className="mb-3 flex
                        items-center justify-between
                        gap-2"
                      >
                        <div
                          className="flex flex-wrap
                          items-center gap-1.5"
                        >
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full
                              bg-white/80 px-3 py-1.5
                              text-[10px] font-semibold
                              text-dark"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Active Indicator */}
                        <motion.div
                          animate={{
                            rotate:
                              isActive && !reduceMotion
                                ? 180
                                : 0,
                            scale:
                              isActive && !reduceMotion
                                ? 1.1
                                : 1,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.5,
                          }}
                          className={`shrink-0
                          transition-colors duration-500
                          ${isActive
                              ? "text-secondary"
                              : "text-primary/70"
                            }`}
                        >
                          <CircleDot
                            size={17}
                            strokeWidth={3}
                          />
                        </motion.div>
                      </div>

                      {/* Service Title */}
                      <h3
                        className="mb-2 font-[family-name:var(--font-display)] text-[20px]
                        font-semibold leading-[1.1]
                        tracking-[0.05em]
                        xl:text-[20px]"
                      >
                        {item.title}
                      </h3>

                      {/* Service Description */}
                      <p
                        className={`text-[13px] sm:text-sm leading-[1.75]
                        ${isActive ? "text-white/85" : "text-dark/80"}`}
                      >
                        {item.description}
                      </p>
                    </div>

                    {/* ===================== */}
                    {/* SERVICE IMAGE         */}
                    {/* ===================== */}
                    <a
                      href={item.url}
                      aria-label={`${ServicesData.exploreLabel} ${item.title}`}
                      className="relative block aspect-[4/3] w-full
                      overflow-hidden rounded-[18px]
                      focus-visible:outline-2 focus-visible:-outline-offset-4
                      focus-visible:outline-white"
                    >
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(max-width: 640px) 90vw,
                        (max-width: 1024px) 50vw,
                        (max-width: 1280px) 33vw, 25vw"
                        className="object-cover
                        object-center
                        transition-transform
                        duration-1000
                        motion-safe:group-hover:scale-105"
                      />
                    </a>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* ============================= */}
          {/* CUSTOM SLIDER NAVIGATION      */}
          {/* ============================= */}

          <div
            className="mt-9 flex flex-wrap
            items-center justify-between gap-5
            lg:mt-12"
          >

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center mx-auto gap-3">

              {/* Previous */}
              <motion.button
                type="button"
                aria-label={ServicesData.previousLabel}
                onClick={() =>
                  swiperRef.current?.slidePrev()
                }
                disabled={
                  isLocked || (!canLoop && isBeginning)
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.92 }
                }
                className="grid size-12
                shrink-0 cursor-pointer
                place-items-center rounded-full
                border border-[#DCE5DF]
                bg-white text-[#17252F]
                transition-colors duration-300
                hover:border-primary
                hover:bg-primary hover:text-white
                disabled:cursor-not-allowed
                disabled:opacity-40
                sm:size-12"
              >
                <ArrowLeft size={21} />
              </motion.button>

              {/* Next */}
              <motion.button
                type="button"
                aria-label={ServicesData.nextLabel}
                onClick={() =>
                  swiperRef.current?.slideNext()
                }
                disabled={
                  isLocked || (!canLoop && isEnd)
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.92 }
                }
                className="grid size-12
                shrink-0 cursor-pointer
                place-items-center rounded-full
                border border-[#DCE5DF] bg-white text-[#17252F]
                transition-colors duration-300
                hover:border-primary hover:bg-primary hover:text-white
                disabled:cursor-not-allowed
                disabled:opacity-40
                sm:size-12"
              >
                <ArrowRight size={21} />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
