
import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  LayoutGrid,
  Heart,
  Building2,
  Cake,
  Glasses,
  PanelsTopLeft,
  CalendarDays,
  Users,
  Trophy,
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Play,
  Sparkles,
} from "lucide-react";

import "./Gallery.css";
import "./GalleryResponsive.css";

// ==========================================
// ASSET IMPORTS
// ==========================================
import servicesbg from "../../assets/servicebg.jpg";
import topflower from "../../assets/topflower.png";
import bottomflower from "../../assets/bottomflower.png";
import event1 from "../../assets/event1.png";
import event2 from "../../assets/event2.png";
import event3 from "../../assets/event3.jpg";
import event4 from "../../assets/event4.jpg";
import event5 from "../../assets/event5.png";
import eventvideo from "../../assets/video/eventvideo.mp4";

// ==========================================
// GALLERY CATEGORIES
// ==========================================

const categories = [
  { label: "All Events", value: "all", icon: LayoutGrid },
  { label: "Weddings", value: "wedding", icon: Heart },
  { label: "Corporate", value: "corporate", icon: Building2 },
  { label: "Birthdays", value: "birthday", icon: Cake },
  { label: "Private Events", value: "private", icon: Glasses },
  { label: "Stage & Decor", value: "stage", icon: PanelsTopLeft },
];

// ==========================================
// GALLERY MEDIA DATA
// ==========================================

const galleryItems = [
  {
    id: "corporate-001",
    title: "Corporate Summit",
    category: "corporate",
    location: "Nagpur",
    type: "image",
    src: event1,
    alt: "Corporate event stage and lighting",
  },
  {
    id: "birthday-001",
    title: "Birthday Celebration",
    category: "birthday",
    location: "Nagpur",
    type: "image",
    src: event2,
    alt: "Luxury birthday celebration decoration",
  },
  {
    id: "wedding-001",
    title: "Grand Wedding Celebration",
    category: "wedding",
    location: "Nagpur",
    type: "image",
    src: event3,
    alt: "Grand wedding floral mandap decoration",
  },
  {
    id: "private-001",
    title: "Private Gathering",
    category: "private",
    location: "Nagpur",
    type: "image",
    src: event4,
    alt: "Private luxury event dining arrangement",
  },
  {
    id: "stage-001",
    title: "Product Launch",
    category: "stage",
    location: "Nagpur",
    type: "image",
    src: event5,
    alt: "Premium product launch stage",
  },
  {
    id: "wedding-video-001",
    title: "Wedding Highlights",
    category: "wedding",
    location: "Nagpur",
    type: "video",
    src: eventvideo,
    poster: "/images/gallery/wedding-video-poster.jpg",
    alt: "Wedding event highlights video",
  },
];

// ==========================================
// STATISTICS
// ==========================================

const galleryStats = [
  {
    number: "250+",
    label: "Events Executed",
    icon: CalendarDays,
  },
  {
    number: "12K+",
    label: "Happy Guests",
    icon: Users,
  },
  {
    number: "50+",
    label: "Corporate Events",
    icon: Trophy,
  },
  {
    number: "4.9",
    label: "Client Rating",
    icon: Star,
  },
];

// ==========================================
// ANIMATION VARIANTS
// ==========================================

const headingContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
    },
  },
};

const revealUp = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const categoryContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const categoryReveal = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

// ==========================================
// GALLERY COMPONENT
// ==========================================

const Gallery = () => {
  const shouldReduceMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState(0);

  // Filter gallery items
  const filteredItems = useMemo(() => {
    if (activeCategory === "all") {
      return galleryItems;
    }

    return galleryItems.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const activeItem = filteredItems[activeIndex];

  // ========================================
  // CATEGORY FILTER
  // ========================================

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActiveIndex(0);
  };

  // ========================================
  // CAROUSEL NAVIGATION
  // ========================================

  const handleNext = () => {
    setActiveIndex((current) =>
      (current + 1) % filteredItems.length
    );
  };

  const handlePrevious = () => {
    setActiveIndex((current) =>
      (current - 1 + filteredItems.length) %
      filteredItems.length
    );
  };

  const selectSlide = (index) => {
    setActiveIndex(index);
  };

  // ========================================
  // VISIBLE CAROUSEL OFFSET
  // ========================================

  const getOffset = (index) => {
    const total = filteredItems.length;

    let offset = index - activeIndex;

    if (offset > total / 2) {
      offset -= total;
    }

    if (offset < -total / 2) {
      offset += total;
    }

    return offset;
  };

  // ========================================
  // KEYBOARD NAVIGATION
  // ========================================

  const handleCarouselKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      handleNext();
    }

    if (event.key === "ArrowLeft") {
      handlePrevious();
    }
  };

  return (
    <section
      className="event-gallery"
      id="gallery"
      style={{
        "--gallery-background": `url("${servicesbg}")`,
      }}
      aria-label="Our event portfolio"
    >
      {/* Background overlay */}
      <div className="gallery-overlay" />

      {/* Decorative flowers */}
      <motion.img
        src={topflower}
        alt=""
        aria-hidden="true"
        className="gallery-flower gallery-flower-top"
        initial={{ opacity: 0, x: 35, y: -20 }}
        whileInView={{ opacity: 0.85, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6 }}
      />

      <motion.img
        src={bottomflower}
        alt=""
        aria-hidden="true"
        className="gallery-flower gallery-flower-bottom"
        initial={{ opacity: 0, x: -35, y: 20 }}
        whileInView={{ opacity: 0.85, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6 }}
      />

      {/* ====================================
          SECTION CONTENT
      ==================================== */}

      <div className="gallery-container">

        {/* HEADING */}
        <motion.div
          className="gallery-header"
          variants={headingContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div
            className="gallery-eyebrow"
            variants={revealUp}
          >
            <span className="gallery-eyebrow-line" />
            <Sparkles size={14} />
            <span>OUR WORK</span>
            <Sparkles size={14} />
            <span className="gallery-eyebrow-line" />
          </motion.div>

          <motion.h2
            className="gallery-heading"
            variants={revealUp}
          >
            Recent <span>Events</span>
          </motion.h2>

          <motion.p
            className="gallery-description"
            variants={revealUp}
          >
            A glimpse into the celebrations we've brought to life.
          </motion.p>
        </motion.div>

        {/* ====================================
            CATEGORY FILTERS
        ==================================== */}

        <motion.div
          className="gallery-categories"
          variants={categoryContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {categories.map((category) => {
            const Icon = category.icon;

            const isActive =
              activeCategory === category.value;

            return (
              <motion.button
                key={category.value}
                type="button"
                className={`gallery-filter ${
                  isActive ? "gallery-filter-active" : ""
                }`}
                variants={categoryReveal}
                onClick={() =>
                  handleCategoryChange(category.value)
                }
                aria-pressed={isActive}
              >
                <Icon size={18} strokeWidth={1.7} />
                <span>{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* ====================================
            CAROUSEL
        ==================================== */}

        <div
          className="gallery-carousel-wrapper"
          onKeyDown={handleCarouselKeyDown}
          tabIndex={0}
          aria-label="Event gallery carousel. Use arrow keys to navigate."
        >
          {/* Previous */}
          <button
            type="button"
            className="gallery-arrow gallery-arrow-left"
            onClick={handlePrevious}
            aria-label="Previous event"
            disabled={filteredItems.length <= 1}
          >
            <ChevronLeft size={27} />
          </button>

          {/* Carousel stage */}
          <div className="gallery-carousel-stage">

            {filteredItems.map((item, index) => {
              const offset = getOffset(index);
              const isActive = offset === 0;

              if (Math.abs(offset) > 2) return null;

              const isVideo = item.type === "video";

              const cardPosition = `${50 + offset * 18}%`;

              const CardElement = isActive
                ? motion.article
                : motion.div;

              return (
                <CardElement
  key={item.id}
  className={`gallery-media-card ${
    isActive
      ? "gallery-media-active"
      : "gallery-media-side"
  }`}
  role={!isActive ? "button" : undefined}
  tabIndex={!isActive ? 0 : undefined}
  aria-label={`View ${item.title}`}
  aria-pressed={!isActive ? false : undefined}
  style={{
    left: cardPosition,
    marginLeft: "-16%",
    zIndex: 10 - Math.abs(offset),
  }}
  animate={{
    opacity: 1 - Math.abs(offset) * 0.16,
    scale: isActive
      ? 1
      : 0.91 - Math.abs(offset) * 0.045,
    y: isActive ? 0 : 13 * Math.abs(offset),
    rotate: isActive ? 0 : offset < 0 ? -2 : 2,
  }}
  transition={{
    duration: shouldReduceMotion ? 0 : 1.25,
    ease: [0.22, 1, 0.36, 1],
  }}
  onClick={!isActive ? () => selectSlide(index) : undefined}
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
                  {/* Media */}
                  {isActive && isVideo ? (
                    <video
                      className="gallery-media-element"
                      src={item.src}
                      poster={item.poster}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={item.title}
                    />
                  ) : (
                    <img
                      className="gallery-media-element"
                      src={
                        isVideo ? item.poster : item.src
                      }
                      alt={item.alt || item.title}
                      loading="lazy"
                      draggable="false"
                    />
                  )}

                  {/* Gradient */}
                  <div className="gallery-card-gradient" />

                  {/* Card details */}
                  <div className="gallery-card-details">
                    <h3>{item.title}</h3>

                    <span>
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </div>

                  {/* Play indicator */}
                  {isActive && isVideo && (
                    <div className="gallery-video-indicator">
                      <Play size={20} fill="currentColor" />
                    </div>
                  )}

                  {/* Active image play decoration */}
                  {isActive && !isVideo && (
                    <div className="gallery-image-indicator">
                      <Play size={19} fill="currentColor" />
                    </div>
                  )}

                  {/* Gold border shine */}
                  {isActive && (
                    <div className="gallery-card-shine" />
                  )}
                </CardElement>
              );
            })}

            {/* Empty state */}
            {filteredItems.length === 0 && (
              <div className="gallery-empty-state">
                <Sparkles size={32} />
                <h3>No events found</h3>
                <p>Try selecting another category.</p>
              </div>
            )}
          </div>

          {/* Next */}
          <button
            type="button"
            className="gallery-arrow gallery-arrow-right"
            onClick={handleNext}
            aria-label="Next event"
            disabled={filteredItems.length <= 1}
          >
            <ChevronRight size={27} />
          </button>
        </div>

        {/* ====================================
            CAROUSEL PAGINATION
        ==================================== */}

        <div
          className="gallery-pagination"
          aria-label="Choose an event"
        >
          {filteredItems.map((item, index) => (
            <button
              type="button"
              key={item.id}
              className={`gallery-pagination-dot ${
                index === activeIndex
                  ? "gallery-pagination-active"
                  : ""
              }`}
              onClick={() => selectSlide(index)}
              aria-label={`Go to ${item.title}`}
              aria-current={
                index === activeIndex ? "true" : undefined
              }
            />
          ))}
        </div>

        {/* ====================================
            STATISTICS
        ==================================== */}

        <motion.div
          className="gallery-bottom"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={headingContainer}
        >
          <div className="gallery-statistics">
            {galleryStats.map((stat) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  className="gallery-stat-item"
                  key={stat.label}
                  variants={revealUp}
                >
                  <Icon
                    className="gallery-stat-icon"
                    size={40}
                    strokeWidth={1.5}
                  />

                  <div className="gallery-stat-content">
                    <strong>{stat.number}</strong>
                    <span>{stat.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Gallery CTA */}
          <motion.a
            href="/gallery"
            className="gallery-view-button"
            variants={revealUp}
            whileHover={
              shouldReduceMotion
                ? {}
                : { y: -5, scale: 1.03 }
            }
            whileTap={{ scale: 0.97 }}
          >
            <span>View Full Gallery</span>
            <ArrowRight size={20} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
