import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  UsersRound,
  Lightbulb,
  CalendarCheck,
  Gem,
  ArrowRight,
  Star,
} from "lucide-react";

import BorderLightText from "../../components/BorderLightText/BorderLightText";
//import MovingBorderText from "../../components/Aboutmovingborder/MovingBorderText";
import aboutmainimage from "../../assets/aboutmainimage.png";
import topflower from "../../assets/topflower.png";
import bottomflower from "../../assets/bottomflower.png";
import small1 from "../../assets/small1.png";
import small2 from "../../assets/small2.png";

import ExperienceBadge from "./ExperienceBadge/ExperienceBadge";

import "./About.css";
import "./AboutResponsive.css";

const features = [
  {
    icon: UsersRound,
    title: "Professional Team",
  },
  {
    icon: Lightbulb,
    title: "Creative Concepts",
  },
  {
    icon: CalendarCheck,
    title: "End-to-End Planning",
  },
  {
    icon: Gem,
    title: "Premium Execution",
  },
];

const statistics = [
  {
    number: "150+",
    label: "Events Executed",
  },
  {
    number: "100+",
    label: "Happy Clients",
  },
  {
    number: "5★",
    label: "Client Ratings",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.17,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(5px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.88,
    x: -45,
    rotate: -3,
  },
  visible: {
    opacity: 1,
    scale: 1,
    x: 0,
    rotate: 0,
    transition: {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const About = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="aesthetic-about" id="about">
      {/* BACKGROUND DECORATIONS */}

      <div className="about-dark-glow about-dark-glow-one" />
      <div className="about-dark-glow about-dark-glow-two" />

      <div className="about-bottom-wave" />

      {/* TOP RIGHT FLOWER */}

      <motion.img
        src={topflower}
        alt=""
        aria-hidden="true"
        className="about-flower about-flower-top"
        initial={
          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 35, y: -20 }
        }
        whileInView={{ opacity: 0.9, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* BOTTOM LEFT FLOWER */}

      <motion.img
        src={bottomflower}
        alt=""
        aria-hidden="true"
        className="about-flower about-flower-bottom"
        initial={
          shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -35, y: 25 }
        }
        whileInView={{ opacity: 0.9, x: 0, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
      />

      <div className="about-main-container">
        {/* LEFT IMAGE SECTION */}

        <div className="about-image-section">
          <motion.div
            className="about-image-arc"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }
            }
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.3 }}
          />

          <motion.div
            className="about-main-image-frame"
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <img
              src={aboutmainimage}
              alt="Beautifully designed wedding mandap by Aesthetic Event Nagpur"
              className="about-main-image"
            />

            <div className="about-image-shade" />

            <div className="about-image-overlay-text">
              <span>EVERY DETAIL MATTERS</span>
              <strong>Every Moment, Beautifully Planned.</strong>
            </div>
          </motion.div>

          {/* TOP RIGHT SMALL IMAGE */}

          <motion.div
            className="about-small-image about-small-image-top"
            initial={{ opacity: 0, x: 45, y: -25, rotate: 8 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: 5 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1.2,
              delay: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <img src={small1} alt="Luxury wedding chandelier decoration" />
          </motion.div>

          {/* BOTTOM RIGHT SMALL IMAGE */}

          <motion.div
            className="about-small-image about-small-image-bottom"
            initial={{ opacity: 0, x: 45, y: 30, rotate: -8 }}
            whileInView={{ opacity: 1, x: 0, y: 0, rotate: -4 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1.2,
              delay: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <img
              src={small2}
              alt="Elegant wedding reception dining arrangement"
            />
          </motion.div>

          {/* EXPERIENCE BADGE - INDEPENDENT COMPONENT */}

          <ExperienceBadge />

          {/* IMAGE DECORATIVE STAR */}

          <motion.div
            className="about-image-star"
            animate={
              shouldReduceMotion
                ? {}
                : {
                    rotate: [0, 20, -20, 0],
                    scale: [1, 1.15, 1],
                  }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Star size={28} fill="currentColor" />
          </motion.div>
        </div>

        {/* RIGHT CONTENT SECTION */}

        <div className="about-right-content">
          {/* SECTION LABEL */}

          <motion.div
            className="about-section-label"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
          >
            <span />
            <p>ABOUT US</p>
            <span />
          </motion.div>

          {/* HEADING */}

          <motion.div
            className="about-heading-area"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >

            <motion.div variants={revealVariants}>
              <BorderLightText
                className="about-moving-heading"
                speed={3}
                color="#ffffffff"
                strokeWidth={1.3}
                glow={true}
              >
                Aesthetic Event
              </BorderLightText>
            </motion.div>

            <motion.div className="about-city-label" variants={revealVariants}>
              <span />
              <p>NAGPUR</p>
              <span />
            </motion.div>
          </motion.div>

          {/* DESCRIPTION */}

          <motion.p
            className="about-description-text"
            variants={revealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
          >
            At Aesthetic Event Nagpur, we turn your special moments into
            unforgettable experiences. With a passion for creativity and a
            commitment to perfection, we design, plan, and execute events that
            reflect your vision, style, and emotions.
          </motion.p>

          {/* FEATURES */}

          <motion.div
            className="about-feature-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  className="about-feature-item"
                  key={feature.title}
                  variants={revealVariants}
                  whileHover={shouldReduceMotion ? {} : { y: -6 }}
                >
                  <div className="about-feature-icon">
                    <Icon size={27} strokeWidth={1.4} />
                  </div>

                  <p>{feature.title}</p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* STATISTICS */}

          <motion.div
            className="about-statistics"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {statistics.map((stat) => (
              <motion.div
                className="about-stat-item"
                key={stat.label}
                variants={revealVariants}
              >
                <strong>{stat.number}</strong>
                <span>{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}

          <motion.div
            className="about-cta-wrapper"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <a href="#contact" className="about-know-more-btn">
              <span>Know More About Us</span>

              <ArrowRight size={21} className="about-cta-arrow" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
