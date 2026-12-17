
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Star } from "lucide-react";

import "./ExperienceBadge.css";

const ExperienceBadge = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="experience-badge"
      initial={
        shouldReduceMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.55, rotate: -20 }
      }
      whileInView={{
        opacity: 1,
        scale: 1,
        rotate: 0,
      }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{
        duration: 1.1,
        delay: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={
        shouldReduceMotion
          ? {}
          : { scale: 1.06, rotate: 4 }
      }
    >
      <div className="experience-badge-stars">
        <Star size={9} fill="currentColor" />
        <Star size={13} fill="currentColor" />
        <Star size={9} fill="currentColor" />
      </div>

      <div className="experience-badge-wreath">
        <span className="experience-wreath-left">❧</span>
        <span className="experience-wreath-right">❧</span>
      </div>

      <strong className="experience-number">6+</strong>

      <span className="experience-label">
        Years of
        <br />
        Experience
      </span>

      <div className="experience-badge-bottom">
        <span />
        <Star size={10} fill="currentColor" />
        <span />
      </div>
    </motion.div>
  );
};

export default ExperienceBadge;
