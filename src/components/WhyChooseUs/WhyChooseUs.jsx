
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Crown,
  Gem,
  Heart,
  ShieldCheck,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react";

import "./WhyChooseUs.css";
import "./WhyChooseUsResponsive.css";
import servicesbg from "../../assets/servicebg.jpg";
//import whyChooseBg from "../../assets/why-choose-us/why-choose-bg.jpg";
import chooseusimage from "../../assets/chooseusimage.png";

const reasons = [
  {
    id: "creative-concepts",
    icon: Sparkles,
    title: "Creative Concepts",
    description: "Unique ideas tailored to your vision",
  },
  {
    id: "end-to-end-planning",
    icon: CalendarDays,
    title: "End-to-End Planning",
    description: "From planning to perfect execution",
  },
  {
    id: "experienced-team",
    icon: UsersRound,
    title: "Experienced Team",
    description: "A skilled and professional event crew",
  },
  {
    id: "premium-decor",
    icon: Gem,
    title: "Premium Decor",
    description: "Elegant, theme-based setups and styling",
  },
  {
    id: "on-time-delivery",
    icon: ShieldCheck,
    title: "On-Time Delivery",
    description: "Seamless coordination and timely execution",
  },
  {
    id: "client-centric",
    icon: Heart,
    title: "Client-Centric Approach",
    description: "Your happiness is our top priority",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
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
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const WhyChooseUs = () => {
  const prefersReducedMotion = useReducedMotion();

  const motionProps = (variants) =>
    prefersReducedMotion
      ? {}
      : {
          variants,
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, amount: 0.2 },
        };

  return (
    <section
      className="why-choose-section"
      style={{
        "--why-choose-background": `url(${servicesbg})`,
      }}
      aria-labelledby="why-choose-heading"
    >
      <div className="why-choose-overlay" />

      {/* Decorative light effects */}
      <div className="why-gold-glow why-gold-glow-one" />
      <div className="why-gold-glow why-gold-glow-two" />

      <div className="why-choose-container">
        {/* Section heading */}
        <motion.header
          className="why-choose-heading"
          {...motionProps(revealUp)}
        >
          <div className="why-choose-eyebrow">
            <span className="why-eyebrow-line" />
            <Sparkles size={15} />
            <span>WHY CHOOSE US</span>
            <Sparkles size={15} />
            <span className="why-eyebrow-line" />
          </div>

          <h2 id="why-choose-heading" className="why-choose-title">
            Creating Extraordinary
            <span className="why-choose-script">
              Events, Every Time
            </span>
          </h2>

          <p className="why-choose-description">
            From concept to celebration, we bring creativity, precision
            and passion to make your events truly unforgettable.
          </p>
        </motion.header>

        {/* Main content */}
        <div className="why-choose-content">
          {/* Left side - feature cards */}
          <motion.div
            className="why-choose-features"
            variants={containerVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
          >
            {reasons.map((reason) => {
              const Icon = reason.icon;

              return (
                <motion.article
                  key={reason.id}
                  className="why-feature-card"
                  variants={revealUp}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -7,
                          transition: { duration: 0.35 },
                        }
                  }
                >
                  <div className="why-feature-icon">
                    <Icon size={43} strokeWidth={1.55} />
                  </div>

                  <h3>{reason.title}</h3>

                  <p>{reason.description}</p>

                  <span className="why-feature-corner" />
                </motion.article>
              );
            })}

            {/* CTA */}
            <motion.a
              href="#contact"
              className="why-choose-cta"
              variants={revealUp}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: 1.035,
                      transition: { duration: 0.3 },
                    }
              }
              whileTap={{ scale: 0.97 }}
            >
              <span>Plan Your Event With Us</span>
              <ArrowRight size={22} strokeWidth={2} />
            </motion.a>
          </motion.div>

          {/* Right side - your own event image */}
          <motion.div
            className="why-choose-visual"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, x: 55, scale: 0.96 }
            }
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 1.15,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.2,
            }}
          >
            <div className="why-image-frame">
              <img
                src={chooseusimage}
                alt="Elegant event decoration and celebration setup"
                className="why-event-image"
                loading="lazy"
              />

              <div className="why-image-shade" />

              <div className="why-image-caption">
                <span className="why-caption-line" />
                <p>Every Detail, A Beautiful Memory</p>
                <span className="why-caption-line" />
              </div>
            </div>

            {/* Trusted badge */}
            <motion.div
              className="why-trust-badge"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, scale: 0.7, rotate: -12 }
              }
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.9,
                delay: 0.65,
                ease: "backOut",
              }}
            >
              <div className="why-badge-inner">
                <Crown size={31} strokeWidth={1.5} />

                <p>
                  Trusted
                  <br />
                  Event Partner
                  <br />
                  in Nagpur
                </p>

                <div className="why-badge-stars" aria-label="Five stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star
                      key={index}
                      size={12}
                      fill="currentColor"
                      strokeWidth={1}
                    />
                  ))}
                </div>
              </div>

              <div className="why-badge-laurel why-badge-laurel-left">
                ❧
              </div>
              <div className="why-badge-laurel why-badge-laurel-right">
                ❧
              </div>
            </motion.div>

            <div className="why-image-bottom-glow" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
