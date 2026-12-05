"use client";

import SectionHeader from "@/components/common/SectionHeader";

import Image from "next/image";
import { useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "motion/react";

import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/a11y";
import "swiper/css/navigation";

import Container from "@/components/common/Container";
import { TestimonialData } from "@/types/template.type";

function ratingLabel(rating: number) {
  return TestimonialData.ratingLabel
    .replace("{rating}", String(rating))
    .replace("{maximum}", String(TestimonialData.maximumRating));
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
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

type TestimonialItem =
  (typeof TestimonialData.testimonials)[number];

export default function TestimonialsSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    testimonials,
  } = TestimonialData;

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const reduceMotion = useReducedMotion();

  const total = testimonials.length;

  if (!total) return null;

  const getTestimonial = (offset: number) => {
    return testimonials[
      (activeIndex + offset + total) % total
    ];
  };

  const activeTestimonial = getTestimonial(0);

  const leftTestimonials = [
    getTestimonial(-2),
    getTestimonial(-1),
  ];

  const rightTestimonials = [
    getTestimonial(1),
    getTestimonial(2),
  ];

  const handleNext = () => {
    setDirection(1);

    setActiveIndex((previous) =>
      (previous + 1) % total
    );
  };

  const handlePrevious = () => {
    setDirection(-1);

    setActiveIndex((previous) =>
      (previous - 1 + total) % total
    );
  };

  const selectTestimonial = (index: number) => {
    if (index === activeIndex) return;
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  // Smooth slide animation
  const slideVariants: Variants = {
    enter: (direction: number) => ({
      opacity: 0,
      x: reduceMotion ? 0 : direction * 25,
    }),

    center: {
      opacity: 1,
      x: 0,
    },

    exit: (direction: number) => ({
      opacity: 0,
      x: reduceMotion ? 0 : direction * -25,
    }),
  };

  // Small testimonial card
  const renderCard = (
    item: TestimonialItem,
    position: string
  ) => (
    <motion.article
      key={`${position}-${item.id}`}
      custom={direction}
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full
      min-h-[260px] flex-col overflow-hidden
      rounded-2xl border border-[#E5EBE7]
      bg-white p-6 transition-shadow duration-500
      hover:shadow-[0_12px_40px_rgba(4,61,48,0.07)]
      xl:p-7"
    >
      {/* Quote Icon */}
      <Quote
        size={34}
        strokeWidth={1.5}
        className="mb-5 rotate-180
        fill-[#043D30] text-[#043D30]"
      />

      {/* Testimonial Description */}
      <blockquote
        className="mb-6 flex-1 text-[15px]
        leading-[1.85] text-[#52615A]"
      >
        “{item.description}”
      </blockquote>

      {/* Client Information */}
      <div
        className="flex items-center justify-between
        gap-3 border-t border-[#E5EBE7] pt-5"
      >
        <div className="flex min-w-0 items-center gap-3">
          {/* Client Avatar */}
          <div
            className="relative size-12 shrink-0
            overflow-hidden rounded-full
            border-2 border-primary/15"
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>

          {/* Client Name */}
          <div className="min-w-0">
            <h3
              className="text-sm font-bold
              leading-snug text-[#17252F]"
            >
              {item.name}
            </h3>

            <p
              className="mt-1 text-xs
              leading-relaxed text-[#718078]"
            >
              {item.designation}
            </p>
          </div>
        </div>

        {/* Rating */}
        <div
          aria-label={ratingLabel(item.rating)}
          className="flex shrink-0 items-center gap-1"
        >
          <Star
            size={15}
            className="fill-[#D4B66B]
            text-[#D4B66B]"
          />

          <span
            className="text-xs font-semibold
            text-[#043D30]"
          >
            {item.rating}.0
          </span>
        </div>
      </div>
    </motion.article>
  );

  const renderPhotoCard = (item: TestimonialItem, sizes: string) => (
    <>
      {/* Large Featured Customer Image */}
      <motion.div
        initial={{
          scale: reduceMotion ? 1 : 1.06,
        }}
        animate={{ scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 1.2,
          ease: "easeOut",
        }}
        className="absolute inset-0"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      </motion.div>

      {/* Green Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0
        bg-linear-to-t
        from-[#032E2B]
        via-[#043D30]/65
        to-transparent"
      />

      {/* Decorative Shape */}
      <div
        aria-hidden="true"
        className="absolute -right-20
        -top-20 size-64 rounded-full
        border-[40px] border-white/5"
      />

      {/* Featured Testimonial Content */}
      <div
        className="absolute inset-x-0 bottom-0
        max-h-full overflow-y-auto
        p-6 text-white xl:p-7"
      >
        <Quote
          size={34}
          strokeWidth={1.5}
          className="mb-4 rotate-180
          fill-white text-white"
        />

        <blockquote
          className="text-[15px]
          leading-[1.85] text-white/90"
        >
          “{item.description}”
        </blockquote>

        {/* Star Ratings */}
        <div
          aria-label={ratingLabel(item.rating)}
          className="mt-4 flex items-center gap-1"
        >
          {Array.from(
            { length: TestimonialData.maximumRating },
            (_, index) => (
              <Star
                key={index}
                size={15}
                strokeWidth={1.5}
                className={
                  index < item.rating
                    ? "fill-[#D4B66B] text-[#D4B66B]"
                    : "text-white/40"
                }
              />
            )
          )}
        </div>

        {/* Featured Client Profile */}
        <div
          className="mt-5 flex items-center
          gap-3 border-t border-white/20 pt-5"
        >
          <div
            className="relative size-12
            shrink-0 overflow-hidden
            rounded-full border-2
            border-white/40"
          >
            <Image
              src={item.image}
              alt=""
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>

          <div>
            <h3
              className="text-base font-bold
              text-white"
            >
              {item.name}
            </h3>

            <p
              className="mt-1 text-xs
              text-white/65"
            >
              {item.designation}
            </p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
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
          className="mx-auto max-w-[800px] text-center"
        >
          <SectionHeader
            id="testimonials-title"
            eyebrow={subtitle}
            title={title1}
            accent={title2}
            description={description}
            layout="center"
            descriptionClassName="mx-auto max-w-[650px]"
            variants={itemVariants}
          />
        </motion.div>

        <Swiper
          modules={[A11y, Navigation]}
          a11y={{
            containerMessage: "Testimonials",
            prevSlideMessage: TestimonialData.previousLabel,
            nextSlideMessage: TestimonialData.nextLabel,
          }}
          navigation
          slidesPerView={1}
          spaceBetween={16}
          speed={reduceMotion ? 0 : 400}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
          }}
          className="testimonial-mobile-carousel lg:hidden!"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <article className="relative min-h-[440px] overflow-hidden rounded-2xl bg-[#043D30] sm:min-h-[460px]">
                {renderPhotoCard(item, "(min-width: 48rem) 33vw, (min-width: 40rem) 50vw, 90vw")}
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* ============================= */}
        {/* TESTIMONIAL GRID              */}
        {/* ============================= */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="hidden items-stretch gap-5
          lg:grid lg:grid-cols-[1fr_0.95fr_1fr]
          xl:gap-7"
        >
          {/* ============================= */}
          {/* LEFT SIDE TESTIMONIALS        */}
          {/* ============================= */}

          <motion.div
            variants={itemVariants}
            className="hidden gap-5 lg:order-1 lg:grid lg:grid-rows-2"
          >
            {total >= 5 &&
              leftTestimonials.map((item, index) => (
                <div
                  key={`left-slot-${index}`}
                  className="min-w-0"
                >
                  <AnimatePresence
                    mode="wait"
                    custom={direction}
                    initial={false}
                  >
                    {renderCard(item, `left-${index}`)}
                  </AnimatePresence>
                </div>
              ))}
          </motion.div>

          {/* ============================= */}
          {/* CENTER FEATURED TESTIMONIAL   */}
          {/* ============================= */}

          <motion.div
            variants={itemVariants}
            className="order-1 flex min-w-0
            flex-col gap-5 lg:order-2"
          >
            <div
              className="relative min-h-[480px]
              flex-1 overflow-hidden rounded-2xl
              bg-[#043D30] sm:min-h-[540px]
              lg:min-h-[500px]"
            >
              <AnimatePresence
                mode="wait"
                custom={direction}
                initial={false}
              >
                <motion.article
                  key={activeTestimonial.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group absolute inset-0
                  overflow-hidden"
                >
                  {renderPhotoCard(activeTestimonial, "33vw")}
                </motion.article>
              </AnimatePresence>
            </div>

            {/* ============================= */}
            {/* SLIDER NAVIGATION             */}
            {/* ============================= */}

            <div
              className="flex items-center
              justify-between gap-4 px-2"
            >
              {/* Previous Button */}
              <motion.button
                type="button"
                aria-label={TestimonialData.previousLabel}
                onClick={handlePrevious}
                disabled={total <= 1}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: 1.08 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.92 }
                }
                className="grid size-12 shrink-0
                cursor-pointer place-items-center
                rounded-full border border-[#E0E8E3]
                bg-white text-[#043D30]
                transition-colors duration-300
                hover:bg-[#043D30] hover:text-white
                disabled:cursor-not-allowed
                disabled:opacity-40"
              >
                <ChevronLeft size={22} />
              </motion.button>

              {total > 1 && (
                <div
                  role="group"
                  aria-label={TestimonialData.paginationLabel}
                  className="hidden flex-wrap items-center justify-center lg:flex"
                >
                  {testimonials.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={TestimonialData.showLabel.replace("{number}", String(index + 1)).replace("{name}", item.name)}
                      aria-current={index === activeIndex ? "true" : undefined}
                      onClick={() => selectTestimonial(index)}
                      className="group grid size-6 cursor-pointer place-items-center
                        rounded-full focus-visible:outline-2 focus-visible:outline-[#04583D]"
                    >
                      <span
                        aria-hidden="true"
                        className={`size-2.5 rounded-full transition-colors
                          ${index === activeIndex ? "bg-[#04583D]" : "bg-[#A2B8AB] group-hover:bg-[#04583D]"}`}
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Next Button */}
              <motion.button
                type="button"
                aria-label={TestimonialData.nextLabel}
                onClick={handleNext}
                disabled={total <= 1}
                whileHover={
                  reduceMotion
                    ? undefined
                    : { scale: 1.08 }
                }
                whileTap={
                  reduceMotion
                    ? undefined
                    : { scale: 0.92 }
                }
                className="grid size-12 shrink-0
                cursor-pointer place-items-center
                rounded-full border border-[#E0E8E3]
                bg-white text-[#043D30]
                transition-colors duration-300
                hover:bg-[#043D30] hover:text-white
                disabled:cursor-not-allowed
                disabled:opacity-40"
              >
                <ChevronRight size={22} />
              </motion.button>
            </div>

            <span
              aria-live="polite"
              className="sr-only"
            >
              {TestimonialData.positionLabel
                .replace("{current}", String(activeIndex + 1))
                .replace("{total}", String(total))}
            </span>
          </motion.div>

          {/* ============================= */}
          {/* RIGHT SIDE TESTIMONIALS       */}
          {/* ============================= */}

          <motion.div
            variants={itemVariants}
            className="hidden gap-5 lg:order-3 lg:grid lg:grid-rows-2"
          >
            {total >= 5 &&
              rightTestimonials.map((item, index) => (
                <div
                  key={`right-slot-${index}`}
                  className="min-w-0"
                >
                  <AnimatePresence
                    mode="wait"
                    custom={direction}
                    initial={false}
                  >
                    {renderCard(item, `right-${index}`)}
                  </AnimatePresence>
                </div>
              ))}
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
