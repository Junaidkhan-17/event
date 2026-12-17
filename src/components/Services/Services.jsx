import React, { useState, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

import {
  Heart,
  Glasses,
  Cake,
  CalendarDays,
  Flower2,
  Music2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Sparkles,
} from "lucide-react";
import servicesbg from "../../assets/servicebg.jpg";
import topflower from "../../assets/topflower.png";
import bottomflower from "../../assets/bottomflower.png";
import event1 from "../../assets/event1.png";
import event2 from "../../assets/event2.png";
import event3 from "../../assets/event3.jpg";
import event4 from "../../assets/event4.jpg";
import event5 from "../../assets/event5.png";

import "./Services.css";
import "./ServicesResponsive.css";

// =========================================
// EVENT SERVICES DATA
// =========================================

const services = [
  {
    title: "Weddings",
    subtitle: "& Receptions",
    icon: Heart,
  },
  {
    title: "Corporate",
    subtitle: "Events",
    icon: Glasses,
  },
  {
    title: "Birthday",
    subtitle: "Celebrations",
    icon: Cake,
  },
  {
    title: "Private",
    subtitle: "Gatherings",
    icon: CalendarDays,
  },
  {
    title: "Stage &",
    subtitle: "Decor",
    icon: Flower2,
  },
  {
    title: "Entertainment",
    subtitle: "& Experiences",
    icon: Music2,
  },
];

const serviceMedia = [
  {
    id: "event-1",
    type: "image",
    src: event1,
    title: "Luxury Wedding",
    alt: "Luxury wedding decoration",
  },
  {
    id: "event-2",
    type: "image",
    src: event2,
    title: "Wedding Reception",
  },
  {
    id: "event-3",
    type: "image",
    src: event4,
    title: "Our Event Highlights",
  },
  {
    id: "event-4",
    type: "image",
    src: event3,
    title: "Grand Celebration",
  },
  {
    id: "event-5",
    type: "image",
    src: event5,
    title: "Stage Decoration",
  },
];

// Replace these with your actual imported image/video assets.
// Supply the items through the mediaItems prop.
const Services = ({ mediaItems = serviceMedia }) => {
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);

  const hasMedia = mediaItems.length > 0;

  const getIndex = useCallback(
    (index) => {
      if (!mediaItems.length) return 0;

      return (index + mediaItems.length) % mediaItems.length;
    },
    [mediaItems.length],
  );

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => getIndex(prev + 1));
  }, [getIndex]);

  const previousSlide = useCallback(() => {
    setActiveIndex((prev) => getIndex(prev - 1));
  }, [getIndex]);

  const selectSlide = useCallback(
    (index) => {
      setActiveIndex(getIndex(index));
    },
    [getIndex],
  );

  const cardOffsets = [-3, -2, -1, 0, 1, 2, 3];

  const getMedia = (offset) => {
    return mediaItems[getIndex(activeIndex + offset)];
  };

  const revealVariants = {
    hidden: {
      opacity: 0,
      y: 35,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const staggerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.13,
        delayChildren: 0.15,
      },
    },
  };

  return (
    <section
      className="event-services"
      id="services"
      style={{
        "--services-background": `url("${servicesbg}")`,
      }}
    >
      {/* Background overlay */}

      <div className="services-background-overlay" />

      {/* Decorative flowers */}

      {topflower && (
        <motion.img
          src={topflower}
          alt=""
          aria-hidden="true"
          className="services-flower services-flower-top"
          initial={{ opacity: 0, rotate: -12 }}
          whileInView={{ opacity: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />
      )}

      {bottomflower && (
        <motion.img
          src={bottomflower}
          alt=""
          aria-hidden="true"
          className="services-flower services-flower-bottom"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />
      )}

      <div className="services-container">
        {/* =================================
            LEFT CONTENT
        ================================= */}

        <div className="services-content">
          {/* Eyebrow */}

          <motion.div
            className="services-eyebrow"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="services-eyebrow-line" />
            <span>OUR SERVICES</span>
            <Sparkles size={23} />
          </motion.div>

          {/* Main heading */}

          <motion.h2
            className="services-heading"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.15 }}
          >
            We Plan, Design &
            <br />
            Execute Memorable
            <br />
            <span className="services-heading-script">Events</span>
          </motion.h2>

          {/* Description */}

          <motion.p
            className="services-description"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.25 }}
          >
            From intimate celebrations to grand occasions, we bring your vision
            to life with creativity, precision, and a personal touch.
          </motion.p>

          {/* Service categories */}

          <motion.div
            className="services-grid"
            variants={staggerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <motion.a
                  key={service.title}
                  href="#contact"
                  className="services-grid-item"
                  variants={revealVariants}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -7,
                          scale: 1.04,
                        }
                  }
                  whileTap={{ scale: 0.97 }}
                >
                  <div className="services-icon-box">
                    <Icon size={31} strokeWidth={1.35} />
                  </div>

                  <span>{service.title}</span>
                  <span>{service.subtitle}</span>
                </motion.a>
              );
            })}
          </motion.div>

          {/* Explore button */}

          <motion.a
            href="#contact"
            className="services-explore-btn"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={shouldReduceMotion ? {} : { y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <span>Explore Our Services</span>
            <ArrowRight size={21} />
          </motion.a>
        </div>

        {/* =================================
            RIGHT MEDIA SHOWCASE
        ================================= */}

        <motion.div
          className="services-showcase"
          initial={
            shouldReduceMotion ? false : { opacity: 0, x: 90, scale: 0.94 }
          }
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 1.3,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="services-showcase-orbit" />

          {/* Layered media cards */}

          <div className="services-carousel-stage">
            {mediaItems.map((item, index) => {
              let offset = index - activeIndex;

              if (offset > mediaItems.length / 2) {
                offset -= mediaItems.length;
              }

              if (offset < -mediaItems.length / 2) {
                offset += mediaItems.length;
              }

              if (Math.abs(offset) > 3) return null;

              const isActive = offset === 0;

              const preview = item.type === "video" ? item.poster : item.src;

              return (
                <motion.div
                  key={item.id || index}
                  className={`services-media-card ${
                    isActive ? "services-media-active" : "services-media-side"
                  }`}
                  style={{
                    "--slot-x": `${offset * 17}%`,
                    zIndex: 10 - Math.abs(offset),
                  }}
                  animate={{
                    opacity: 1 - Math.abs(offset) * 0.14,
                    scale: isActive ? 1 : 0.91 - Math.abs(offset) * 0.045,
                  }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 1.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => {
                    if (!isActive) selectSlide(index);
                  }}
                  role={!isActive ? "button" : undefined}
                  tabIndex={!isActive && Math.abs(offset) <= 2 ? 0 : -1}
                  aria-label={`${isActive ? "Active" : "Show"} ${item.title || "event media"}`}
                  onKeyDown={(event) => {
                    if (
                      !isActive &&
                      (event.key === "Enter" || event.key === " ")
                    ) {
                      event.preventDefault();
                      selectSlide(index);
                    }
                  }}
                >
                  {isActive && item.type === "video" ? (
                    <video
                      className="services-media-element"
                      src={item.src}
                      poster={item.poster}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={item.title || "Event video"}
                    />
                  ) : preview ? (
                    <img
                      className="services-media-element"
                      src={preview}
                      alt={item.alt || item.title || "Event showcase"}
                      draggable="false"
                    />
                  ) : (
                    <div className="services-media-fallback">
                      <Sparkles size={30} />
                    </div>
                  )}

                  {isActive && item.type === "image" && (
                    <div className="services-media-caption">
                      {item.title || "Event Showcase"}
                    </div>
                  )}

                  {isActive && <div className="services-media-shine" />}
                </motion.div>
              );
            })}
          </div>

          {/* Carousel controls */}

          <div className="services-carousel-controls">
            <button
              type="button"
              className="services-carousel-arrow"
              onClick={previousSlide}
              disabled={!hasMedia || mediaItems.length < 2}
              aria-label="Previous event"
            >
              <ChevronLeft size={27} />
            </button>

            <div
              className="services-carousel-dots"
              aria-label="Choose event media"
            >
              {mediaItems.map((item, index) => (
                <button
                  key={item.id || index}
                  type="button"
                  className={`services-carousel-dot ${
                    index === activeIndex ? "active" : ""
                  }`}
                  onClick={() => selectSlide(index)}
                  aria-label={`Go to event ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                />
              ))}
            </div>

            <button
              type="button"
              className="services-carousel-arrow"
              onClick={nextSlide}
              disabled={!hasMedia || mediaItems.length < 2}
              aria-label="Next event"
            >
              <ChevronRight size={27} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
