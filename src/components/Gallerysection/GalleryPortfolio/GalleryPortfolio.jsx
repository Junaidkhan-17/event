
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Heart,
  Building2,
  Cake,
  Users,
  Clapperboard,
  CalendarDays,
  Trophy,
  Star,
  ArrowUpRight,
  ArrowRight,
  Play,
  Camera,
} from "lucide-react";
import porttopleft from "../../../assets/porttopleft.png";
import portbottomright from "../../../assets/portbottomright.png";

import event1 from "../../../assets/event1.png";
import event2 from "../../../assets/event2.png";
import event3 from "../../../assets/event3.jpg";
import event4 from "../../../assets/event4.jpg";
import event5 from "../../../assets/event5.png";
import eventvideo from "../../../assets/video/eventvideo.mp4";

import "./GalleryPortfolio.css";
import "./GalleryPortfolioResponsive.css";

const categories = [
  { label: "All Projects", value: "all", icon: LayoutGrid },
  { label: "Weddings", value: "wedding", icon: Heart },
  { label: "Corporate", value: "corporate", icon: Building2 },
  { label: "Birthdays", value: "birthday", icon: Cake },
  { label: "Private Events", value: "private", icon: Users },
  { label: "Stage & Decor", value: "stage", icon: Clapperboard },
];

const defaultStats = [
  {
    id: "events",
    value: "250+",
    label: "Events Executed",
    icon: CalendarDays,
  },
  {
    id: "guests",
    value: "12K+",
    label: "Happy Guests",
    icon: Users,
  },
  {
    id: "corporate",
    value: "50+",
    label: "Corporate Events",
    icon: Trophy,
  },
  {
    id: "rating",
    value: "4.9",
    label: "Client Rating",
    icon: Star,
  },
];

const galleryItems = [
  {
    _id: "event-001",
    title: "Grand Wedding Celebration",
    category: "wedding",
    categoryLabel: "Wedding",
    mediaType: "image",
    src: event1,
    alt: "Luxury wedding stage with floral decoration",
    location: "Nagpur",
    featured: true,
    href: "/gallery/grand-wedding",
  },
  {
    _id: "event-002",
    title: "Corporate Summit",
    category: "corporate",
    categoryLabel: "Corporate",
    mediaType: "video",
    videoSrc: eventvideo,
    poster: event1,
    location: "Nagpur",
    href: "/gallery/corporate-summit",
  },
  {
    _id: "event-003",
    title: "Birthday Celebration",
    category: "birthday",
    categoryLabel: "Birthday",
    mediaType: "image",
    src: event2,
    alt: "Premium birthday celebration decoration",
    location: "Nagpur",
    href: "/gallery/birthday",
  },
  {
    _id: "event-004",
    title: "Private Gathering",
    category: "private",
    categoryLabel: "Private Event",
    mediaType: "image",
    src: event3,
    alt: "Elegant private outdoor gathering",
    location: "Nagpur",
    href: "/gallery/private-gathering",
  },
  {
    _id: "event-005",
    title: "Stage & Decor",
    category: "stage",
    categoryLabel: "Stage & Decor",
    mediaType: "image",
    src: event4,
    alt: "Professional event stage lighting and decor",
    location: "Nagpur",
    href: "/gallery/stage-decor",
  },
    {
    _id: "event-005",
    title: "Stage & Decor",
    category: "stage",
    categoryLabel: "Stage & Decor",
    mediaType: "image",
    src: event5,
    alt: "Professional event stage lighting and decor",
    location: "Nagpur",
    href: "/gallery/stage-decor",
  },
];


const headingReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 55,
    scale: 0.96,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      delay: index * 0.13,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const statReveal = {
  hidden: {
    opacity: 0,
    y: 22,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      delay: index * 0.16,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const GalleryPortfolio = () => {
const topLeftImage = porttopleft;
const bottomRightImage = portbottomright;
const stats = defaultStats;
const fullGalleryLink = "/gallery";
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") {
      return galleryItems;
    }

    return galleryItems.filter(
      (item) => item.category === activeCategory
    );
  }, [galleryItems, activeCategory]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
  };

  return (
    <section className="gallery-portfolio-section">

      {/* DECORATIVE BACKGROUND */}
      <div className="portfolio-background" />

      {topLeftImage && (
        <motion.img
          src={topLeftImage}
          alt=""
          aria-hidden="true"
          className="portfolio-decoration portfolio-decoration-left"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
        />
      )}

      {bottomRightImage && (
        <motion.img
          src={bottomRightImage}
          alt=""
          aria-hidden="true"
          className="portfolio-decoration portfolio-decoration-right"
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
        />
      )}

      <div className="portfolio-container">

        {/* SECTION HEADER */}
        <div className="portfolio-header">

          <motion.div
            className="portfolio-eyebrow"
            variants={headingReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <span />
            <span>OUR PORTFOLIO</span>
            <span />
          </motion.div>

          <motion.h2
            className="portfolio-heading"
            variants={headingReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            Our <em>Work</em>
          </motion.h2>

          <motion.p
            className="portfolio-description"
            variants={headingReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: 0.12 }}
          >
            A glimpse of the unforgettable events thoughtfully
            planned and flawlessly executed by us.
          </motion.p>

        </div>

        {/* CATEGORY FILTERS */}
        <motion.div
          className="portfolio-filters"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.09,
              },
            },
          }}
          role="group"
          aria-label="Filter portfolio by event category"
        >
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = activeCategory === category.value;

            return (
              <motion.button
                key={category.value}
                type="button"
                className={`portfolio-filter ${
                  isActive ? "portfolio-filter-active" : ""
                }`}
                onClick={() =>
                  handleCategoryChange(category.value)
                }
                aria-pressed={isActive}
                variants={headingReveal}
              >
                <Icon size={19} strokeWidth={1.7} />
                <span>{category.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* PROJECT COUNT */}
        <div className="portfolio-result-info">
          <span>
            <Camera size={15} />
            {filteredItems.length} Projects
          </span>

          <span className="portfolio-result-line" />
        </div>

        {/* PROJECT CARDS */}
        {filteredItems.length > 0 ? (
          <motion.div
            className="portfolio-grid"
            layout
          >
            {filteredItems.map((item, index) => {
              const isVideo = item.mediaType === "video";
              const isFeatured = item.featured === true;

              return (
                <motion.article
                  key={item._id}
                  className={`portfolio-card ${
                    isVideo
                      ? "portfolio-card-horizontal"
                      : "portfolio-card-vertical"
                  } ${
                    isFeatured
                      ? "portfolio-card-featured"
                      : ""
                  }`}
                  layout
                  custom={index}
                  variants={cardReveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  whileHover={{
                    y: -7,
                    transition: { duration: 0.3 },
                  }}
                >
                  <div className="portfolio-card-media">

                    {isVideo ? (
                      <video
                        className="portfolio-card-video"
                        src={item.videoSrc}
                        poster={item.poster || item.src}
                        controls
                        preload="metadata"
                        playsInline
                        aria-label={item.title}
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.alt || item.title}
                        loading="lazy"
                      />
                    )}

                    <div className="portfolio-card-overlay" />

                    {isFeatured && (
                      <div className="portfolio-featured-badge">
                        <Star size={15} fill="currentColor" />
                        <span>Featured Work</span>
                      </div>
                    )}

                    {isVideo && (
                      <span className="portfolio-video-badge">
                        <Play size={13} fill="currentColor" />
                        Event Film
                      </span>
                    )}

                    <div className="portfolio-card-content">
                      <div className="portfolio-card-text">
                        <span className="portfolio-card-category">
                          {item.categoryLabel}
                        </span>

                        <h3>{item.title}</h3>

                        {item.location && (
                          <p>{item.location}</p>
                        )}

                        <span className="portfolio-card-underline" />
                      </div>

                      {item.href && (
                        <a
                          href={item.href}
                          className="portfolio-card-arrow"
                          aria-label={`View ${item.title}`}
                        >
                          <ArrowUpRight size={23} />
                        </a>
                      )}
                    </div>

                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            className="portfolio-empty-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Camera size={38} strokeWidth={1.3} />

            <h3>No projects found</h3>

            <p>
              There are currently no projects in this category.
            </p>

            <button
              type="button"
              onClick={() => setActiveCategory("all")}
            >
              View All Projects
              <ArrowRight size={17} />
            </button>
          </motion.div>
        )}

        {/* STATISTICS BAR */}
        <motion.div
          className="portfolio-stats-bar"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="portfolio-stats-list">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  className="portfolio-stat-item"
                  key={stat.id}
                  custom={index}
                  variants={statReveal}
                >
                  <Icon
                    className="portfolio-stat-icon"
                    size={43}
                    strokeWidth={1.5}
                  />

                  <div className="portfolio-stat-content">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.a
            href={fullGalleryLink}
            className="portfolio-full-gallery-button"
            variants={headingReveal}
          >
            <span>View Full Gallery</span>
            <ArrowRight size={21} />
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default GalleryPortfolio;
