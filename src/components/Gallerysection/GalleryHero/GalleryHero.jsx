
import React from "react";
import { motion } from "framer-motion";
import { Camera, Image as ImageIcon, ArrowRight } from "lucide-react";
import galtopleft from "../../../assets/galtopleft.png";
import galtopcenter from "../../../assets/galtopcenter.png";
import galtopright from "../../../assets/galtopright.png";
import galbottomleft from "../../../assets/galbottomleft.png";
import BorderLightText from "../../BorderLightText/BorderLightText";
import event4 from "../../../assets/event4.jpg";
import event5 from "../../../assets/event5.png";

import "./GalleryHero.css";
import "./GalleryHeroResponsive.css";

const revealContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.15,
    },
  },
};

const revealItem = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageReveal = {
  hidden: {
    opacity: 0,
    y: 45,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Renders every character separately so each outline-light animation
// can run independently.


const LightHeading = ({ text, color, className }) => {
  return (
    <span className={className}>
      <BorderLightText
        color={color}
        speed={2}
        fontSize="inherit"
      >
        {text}
      </BorderLightText>
    </span>
  );
};



const GalleryHero = ({
  galleryImages = {
    left: null,
    center: null,
    right: null,
  },

  decorations = {
    topLeft: null,
    topCenter: null,
    topRight: null,
    bottomLeft: null,
  },
}) => {
  const decorationItems = [
    {
      position: "top-left",
      image: galtopleft,
      alt: "Top left floral decoration",
    },
    {
      position: "top-center",
      image: galtopcenter,
      alt: "Top center decorative element",
    },
    {
      position: "top-right",
      image: galtopright,
      alt: "Top right floral decoration",
    },
    {
      position: "bottom-left",
      image: galbottomleft,
      alt: "Bottom left floral decoration",
    },
  ];

  const photoItems = [
    {
      position: "left",
      image: event4,
      alt: "Event table and floral decoration",
    },
    {
      position: "center",
      image: event5,
      alt: "Luxury wedding stage and reception",
    },
    {
      position: "right",
      image: event4,
      alt: "Event stage lighting and celebration",
    },
  ];

  return (
    <section className="gallery-hero" id="gallery-home">

      {/* BACKGROUND EFFECTS */}
      <div className="gallery-hero-background" />

      <div className="gallery-hero-glow gallery-glow-one" />
      <div className="gallery-hero-glow gallery-glow-two" />

      {/* USER-IMPORTED CORNER DECORATIONS */}
      <div className="gallery-hero-decorations">
        {decorationItems.map((item) => (
          item.image && (
            <motion.img
              key={item.position}
              src={item.image}
              alt={item.alt}
              className={`gallery-decoration gallery-decoration-${item.position}`}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1.3,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          )
        ))}
      </div>

      <div className="gallery-hero-container">

        {/* LEFT CONTENT */}
        <motion.div
          className="gallery-hero-content"
          variants={revealContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="gallery-hero-eyebrow"
            variants={revealItem}
          >
            <span className="gallery-eyebrow-line" />
            <span>AESTHETIC EVENT NAGPUR</span>
            <span className="gallery-eyebrow-line" />
          </motion.div>

          {/* MAIN HEADING */}
          <motion.div
            className="gallery-hero-heading"
            variants={revealItem}
          >
            {/*
            <div className="gallery-heading-first-row">
              <motion.div
                className="gallery-heading-camera"
                animate={{
                  rotate: [0, -7, 7, 0],
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Camera size={58} strokeWidth={1.3} />
                <span className="camera-spark camera-spark-one" />
                <span className="camera-spark camera-spark-two" />
              </motion.div>
            </div>
          */}
            <LightHeading
              text="Gallery"
              color="#ffffffff"
              className="gallery-heading-script"
            />

            <span className="gallery-heading-underline" />
          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            className="gallery-hero-description"
            variants={revealItem}
          >
            A visual journey through the memorable
            events we’ve planned and executed.
          </motion.p>

          {/* CTA */}
          <motion.div
            className="gallery-hero-actions"
            variants={revealItem}
          >
            <a
              href="#gallery-content"
              className="gallery-explore-button"
            >
              <ImageIcon size={23} strokeWidth={1.6} />

              <span>Explore Gallery</span>

              <ArrowRight
                size={23}
                className="gallery-button-arrow"
              />
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT PHOTO COLLAGE */}
        <motion.div
          className="gallery-hero-visual"
          variants={revealContainer}
          initial="hidden"
          animate="visible"
        >
          <div className="gallery-collage-orbit" />

          <motion.div
            className="gallery-photo-frame gallery-photo-left"
            variants={imageReveal}
          >
            {photoItems[0].image && (
              <img
                src={photoItems[0].image}
                alt={photoItems[0].alt}
              />
            )}
          </motion.div>

          <motion.div
            className="gallery-photo-frame gallery-photo-right"
            variants={imageReveal}
          >
            {photoItems[2].image && (
              <img
                src={photoItems[2].image}
                alt={photoItems[2].alt}
              />
            )}
          </motion.div>

          <motion.div
            className="gallery-photo-frame gallery-photo-center"
            variants={imageReveal}
          >
            {photoItems[1].image && (
              <img
                src={photoItems[1].image}
                alt={photoItems[1].alt}
              />
            )}

            <span className="gallery-photo-corner top-left" />
            <span className="gallery-photo-corner bottom-right" />
          </motion.div>

          <div className="gallery-collage-gold-line" />
        </motion.div>

      </div>

      {/* BOTTOM DECORATIVE GOLD WAVE */}
      <div className="gallery-hero-bottom-wave">
        <svg
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 130 C260 15 440 20 690 95 S1120 175 1440 25"
            fill="none"
            stroke="rgba(221,174,104,0.42)"
            strokeWidth="1.5"
          />
          <path
            d="M0 165 C300 45 490 65 740 125 S1180 170 1440 75"
            fill="none"
            stroke="rgba(221,174,104,0.2)"
            strokeWidth="1"
          />
        </svg>
      </div>

    </section>
  );
};

export default GalleryHero;
