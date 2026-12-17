import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  ArrowRight,
  Play,
  Heart,
  Building2,
  Cake,
  Glasses,
  PanelsTopLeft,
  MoreHorizontal,
  Sparkles,
} from "lucide-react";

import eventlogo from "../../assets/eventlogo.png";
import herobg from "../../assets/herobg.png";

import "./Hero.css";
import "./HeroResponsive.css";

import {
  containerVariants,
  wordVariants,
  contentVariants,
  imageVariants,
  categoryVariants,
  statsVariants,
} from "./HeroAnimations";

/* =========================================
   EVENT CATEGORIES
========================================= */

const eventCategories = [
  { title: "Weddings", icon: Heart },
  { title: "Corporate Events", icon: Building2 },
  { title: "Birthday Parties", icon: Cake },
  { title: "Private Celebrations", icon: Glasses },
  { title: "Stage & Decor", icon: PanelsTopLeft },
  { title: "& More", icon: MoreHorizontal },
];

/* =========================================
   STATISTICS
========================================= */

const statistics = [
  { number: "6+", label: "Years of Experience" },
  { number: "150+", label: "Events Executed" },
  { number: "100+", label: "Happy Clients" },
];

/* =========================================
   DREAM EVENT LETTER ANIMATION
========================================= */

const waveContainerVariants = {
  hidden: {},
  visible: (delay) => ({
    transition: {
      delayChildren: delay,
      staggerChildren: 0.085,
    },
  }),
};

const waveLetterVariants = {
  hidden: {
    opacity: 0,
    y: 65,
    rotateX: -90,
    scale: 0.65,
    filter: "blur(8px)",
  },

  visible: {
    opacity: 1,
    y: [65, 0, -12, 0],
    rotateX: [-90, 0, 0, 0],
    scale: [0.65, 1.12, 1],
    filter: "blur(0px)",

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      times: [0, 0.55, 0.78, 1],
    },
  },
};

/* =========================================
   INDIVIDUAL LETTER COMPONENT
========================================= */

const WaveWord = ({
  word,
  className = "",
  delay = 0,
  shouldReduceMotion = false,
}) => {
  return (
    <motion.div
      className={`hero-wave-word ${className}`}
      aria-label={word}
      role="text"
      initial="hidden"
      animate="visible"
      custom={delay}
      variants={waveContainerVariants}
    >
      {word.split("").map((letter, index) => (
        <motion.div
          key={`${word}-${index}`}
          className="hero-wave-letter"
          aria-hidden="true"
          variants={
            shouldReduceMotion
              ? {
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 },
                }
              : waveLetterVariants
          }
        >
          {letter}
        </motion.div>
      ))}
    </motion.div>
  );
};

/* =========================================
   MAIN HERO COMPONENT
========================================= */

const Hero = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      className="event-hero"
      id="home"
      style={{
        "--hero-background": `url(${herobg})`,
      }}
    >
      {/* BACKGROUND OVERLAYS */}

      <div className="event-hero-overlay" />

      <div className="event-hero-glow event-hero-glow-one" />

      <div className="event-hero-glow event-hero-glow-two" />

      {/* MAIN CONTAINER */}

      <div className="event-hero-container">
        {/* =====================================
            LEFT CONTENT
        ===================================== */}

        <div className="event-hero-content">
          {/* LOGO 

          <motion.div
            className="hero-brand"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <img
              src={eventlogo}
              alt="Aesthetic Event Nagpur"
            />
          </motion.div>

          {/* EYEBROW */}

          <motion.div
            className="hero-eyebrow"
            initial="hidden"
            animate="visible"
            variants={contentVariants}
            custom={1}
          >
            <span className="hero-eyebrow-line" />

            <span>EVENT PLANNER</span>

            <span className="hero-eyebrow-line" />
          </motion.div>

          {/* MAIN HEADING */}

          <motion.div
            className="hero-heading"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* PLAN YOUR */}

            <motion.div
              className="hero-heading-line hero-heading-first"
              variants={wordVariants}
            >
              <div className="hero-heading-word">Plan</div>

              <div className="hero-heading-word">Your</div>
            </motion.div>

            {/* DREAM EVENT - EACH LETTER SEPARATE */}

            <div className="hero-dream-line">
              <WaveWord
                word="aesthetic .
"
                className="hero-dream"
                delay={0.65}
                shouldReduceMotion={shouldReduceMotion}
              />

              <WaveWord
                word="Events"
                className="hero-event"
                delay={1.25}
                shouldReduceMotion={shouldReduceMotion}
              />
            </div>

            {/* WITH US 

            <motion.div
              className="hero-heading-line hero-heading-last"
              variants={wordVariants}
            >
              <div className="hero-heading-word">
                With
              </div>

              <div className="hero-heading-word">
                Us
              </div>

              <motion.span
                className="hero-heading-heart"
                initial={{
                  opacity: 0,
                  scale: 0,
                  rotate: -45,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: 0,
                }}
                transition={{
                  delay: 1.65,
                  duration: 0.7,
                }}
              >
                <Heart
                  size={47}
                  strokeWidth={1.5}
                />
              </motion.span>
            </motion.div>
*/}
          </motion.div>

          {/* DESCRIPTION 

          <motion.p
            className="hero-description"
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            From intimate celebrations to grand occasions, we design,
            plan, and execute unforgettable experiences with creativity,
            elegance and perfection.
          </motion.p>

          {/* EVENT CATEGORIES */}

          <motion.div
            className="hero-categories"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            {eventCategories.map((category, index) => {
              const Icon = category.icon;

              return (
                <motion.a
                  key={category.title}
                  href="#services"
                  className="hero-category-card"
                  variants={categoryVariants}
                  custom={index}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : {
                          y: -8,
                          scale: 1.04,
                        }
                  }
                  whileTap={{ scale: 0.96 }}
                >
                  <Icon size={29} strokeWidth={1.5} />

                  <span>{category.title}</span>
                </motion.a>
              );
            })}
          </motion.div>
          {/* CTA BUTTONS */}

        <motion.div
          className="hero-actions"
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          custom={3}
        >
          <a href="#contact" className="hero-btn hero-btn-primary">
            <CalendarDays size={21} />

            <span>Book a Consultation</span>

            <ArrowRight size={20} className="hero-btn-arrow" />
          </a>

          <a href="#gallery" className="hero-btn hero-btn-outline">
            <span className="hero-play-icon">
              <Play size={15} fill="currentColor" />
            </span>

            <span>Watch Our Work</span>
          </a>
        </motion.div>

          {/* STATISTICS 

          <motion.div
            className="hero-statistics"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {statistics.map((stat, index) => (
              <motion.div
                className="hero-stat-item"
                key={stat.label}
                variants={statsVariants}
                custom={index}
              >
                <strong>{stat.number}</strong>

                <span>{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
          */}
        </div>

        {/* =====================================
            RIGHT IMAGE COLLAGE
        ===================================== */}

        <div className="event-hero-visual">
          {/* MAIN IMAGE */}

          <motion.div
            className="hero-image-frame hero-image-main"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            custom={0}
          >
            <img src={herobg} alt="Luxury wedding event decoration" />

            <div className="hero-image-shine" />
          </motion.div>

          {/* TOP RIGHT IMAGE */}

          <motion.div
            className="hero-image-frame hero-image-secondary"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <img src={herobg} alt="Luxury event stage decoration" />
          </motion.div>

          {/* BOTTOM RIGHT IMAGE */}

          <motion.div
            className="hero-image-frame hero-image-tertiary"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            custom={2}
          >
            <img src={herobg} alt="Outdoor wedding event arrangement" />
          </motion.div>

          {/* DECORATIVE FLOATING ACCENT 

          <motion.div
            className="hero-visual-accent"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    y: [0, -12, 0],
                    rotate: [0, 4, 0],
                  }
            }
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Sparkles size={26} />
          </motion.div>
          */}
        </div>
      </div>
    </section>
  );
};

export default Hero;
