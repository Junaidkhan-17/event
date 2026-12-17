
import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Quote,
  Star,
} from "lucide-react";

import "./Testimonials.css";
import "./TestimonialsResponsive.css";

import servicesbg from "../../assets/servicebg.jpg";
import testleft from "../../assets/testleft.png";
import testright from "../../assets/testright.png";
import testlamp from "../../assets/testlamp.png";

//import rohitImage from "../../assets/testimonials/client-rohit.jpg";
//import aditiImage from "../../assets/testimonials/client-aditi.jpg";
//import snehaImage from "../../assets/testimonials/client-sneha.jpg";

const testimonials = [
  {
    id: "testimonial-1",
    name: "Rohit Mehta",
    event: "Corporate Event",
    image: testlamp,
    rating: 5,
    review:
      "Amazing experience! The event was perfectly organized, stylish, and completely stress-free. Every detail was handled with so much care.",
  },
  {
    id: "testimonial-2",
    name: "Aditi Sharma",
    event: "Wedding Celebration",
    image: testlamp,
    rating: 5,
    review:
      "Our wedding was an absolute dream! The team handled everything so beautifully — from planning to execution. Truly professional and super creative!",
  },
  {
    id: "testimonial-3",
    name: "Sneha Kulkarni",
    event: "Birthday Celebration",
    image: testlamp,
    rating: 5,
    review:
      "A fantastic team with creative ideas and impeccable execution. They turned our celebration into something truly memorable. Highly recommended!",
  },
];

const AUTOPLAY_DELAY = 5000;

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const total = testimonials.length;

  const getIndex = (index) => (index + total) % total;

  const goNext = useCallback(() => {
    setActiveIndex((current) => getIndex(current + 1));
  }, [total]);

  const goPrevious = useCallback(() => {
    setActiveIndex((current) => getIndex(current - 1));
  }, [total]);

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return undefined;

    const timer = window.setInterval(goNext, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [goNext, isPaused, prefersReducedMotion]);

  const visibleTestimonials = [
    {
      item: testimonials[getIndex(activeIndex - 1)],
      position: "previous",
    },
    {
      item: testimonials[activeIndex],
      position: "active",
    },
    {
      item: testimonials[getIndex(activeIndex + 1)],
      position: "next",
    },
  ];

  const reveal = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      className="testimonials-section"
      style={{ "--testimonials-bg": `url(${servicesbg})` }}
      aria-label="Client testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Background overlay */}
      <div className="testimonials-background-overlay" />

      {/* Decorative images */}
      <motion.img
        src={testleft}
        alt=""
        aria-hidden="true"
        className="testimonial-decoration testimonial-flower-top-left"
        initial={prefersReducedMotion ? false : { opacity: 0, x: -35, y: -20 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      <motion.img
        src={testlamp}
        alt=""
        aria-hidden="true"
        className="testimonial-decoration testimonial-lantern-bottom-left"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      <motion.img
        src={testright}
        alt=""
        aria-hidden="true"
        className="testimonial-decoration testimonial-flower-bottom-right"
        initial={prefersReducedMotion ? false : { opacity: 0, x: 35, y: 25 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      <div className="testimonials-container">
        {/* Section heading */}
        <motion.header
          className="testimonials-heading"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="testimonials-eyebrow">
            <span className="eyebrow-line" />
            <span>CLIENT TESTIMONIALS</span>
            <span className="eyebrow-line" />
          </div>

          <h2 className="testimonials-title">
            Hear From Our Happy
            <span className="testimonials-script">Clients</span>
          </h2>

          <p className="testimonials-description">
            Real stories from people who trusted us to bring their
            <br className="desktop-break" /> special occasions to life.
          </p>

          <div className="testimonials-ornament" aria-hidden="true">
            <span />
            <div className="ornament-infinity">∞</div>
            <span />
          </div>
        </motion.header>

        {/* Carousel */}
        <motion.div
          className="testimonials-carousel"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
        >
          <button
            type="button"
            className="testimonial-arrow testimonial-arrow-left"
            onClick={goPrevious}
            aria-label="Previous testimonial"
          >
            <ArrowLeft size={25} strokeWidth={1.8} />
          </button>

          <div
            className="testimonials-track"
            aria-live="off"
          >
            <AnimatePresence initial={false}>
              {visibleTestimonials.map(({ item, position }) => (
                <motion.article
                  key={item.id}
                  layout
                  className={`testimonial-card testimonial-card-${position}`}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { opacity: 0, scale: 0.92, y: 18 }
                  }
                  animate={{
                    opacity: position === "active" ? 1 : 0.96,
                    scale: position === "active" ? 1 : 0.94,
                    y: position === "active" ? 0 : 20,
                  }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.9, y: 25 }
                  }
                  transition={{
                    layout: {
                      duration: 0.85,
                      ease: [0.22, 1, 0.36, 1],
                    },
                    opacity: { duration: 0.65 },
                    scale: { duration: 0.85, ease: "easeInOut" },
                    y: { duration: 0.85, ease: "easeInOut" },
                  }}
                  aria-label={`${item.name}'s testimonial`}
                  aria-current={position === "active" ? "true" : undefined}
                >
                  <div className="testimonial-avatar-wrap">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="testimonial-avatar"
                      loading="lazy"
                    />
                  </div>

                  <div className="testimonial-card-content">
                    <div className="testimonial-rating" aria-label={`${item.rating} out of 5 stars`}>
                      {Array.from({ length: item.rating }, (_, index) => (
                        <Star
                          key={index}
                          size={25}
                          fill="currentColor"
                          strokeWidth={1.2}
                        />
                      ))}
                    </div>

                    <div className="testimonial-review-wrap">
                      <Quote
                        className="testimonial-quote testimonial-quote-open"
                        size={34}
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />

                      <p className="testimonial-review">{item.review}</p>

                      <Quote
                        className="testimonial-quote testimonial-quote-close"
                        size={34}
                        fill="currentColor"
                        strokeWidth={0}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="testimonial-divider">
                      <span />
                      <i />
                      <span />
                    </div>

                    <h3 className="testimonial-client-name">{item.name}</h3>

                    <div className="testimonial-event">
                      <CalendarDays size={19} strokeWidth={1.8} />
                      <span>{item.event}</span>
                    </div>
                  </div>

                  {position === "active" && (
                    <div className="testimonial-card-laurel" aria-hidden="true">
                      <span>❧</span>
                      <span>❧</span>
                    </div>
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          </div>

          <button
            type="button"
            className="testimonial-arrow testimonial-arrow-right"
            onClick={goNext}
            aria-label="Next testimonial"
          >
            <ArrowRight size={25} strokeWidth={1.8} />
          </button>
        </motion.div>

        {/* Pagination */}
        <div className="testimonials-pagination" aria-label="Choose a testimonial">
          {testimonials.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={`testimonial-dot ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => goToSlide(index)}
              aria-label={`Show testimonial ${index + 1}`}
              aria-pressed={activeIndex === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
