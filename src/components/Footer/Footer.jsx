
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useForm } from "react-hook-form";
import {
  ArrowRight,
  Cake,
  ChevronRight,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  UsersRound,
  Heart,
  Flower2,
} from "lucide-react";

import "./Footer.css";
import "./FooterResponsive.css";

import servicebg from "../../assets/servicebg.jpg";
//import topLeftFlower from "../../assets/footer/footer-top-left.png";
import footerleftflower from "../../assets/footerleftflower.png";
import footerrightflower from "../../assets/footerrightflower.png";
import bottomcenterimage from "../../assets/bottomcenterimage.png";

import { subscribeToNewsletter } from "../../services/newsletterService";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Work", href: "#gallery" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Contact Us", href: "#contact" },
];

const services = [
  {
    label: "Wedding Planning",
    href: "#services",
    icon: Heart,
  },
  {
    label: "Corporate Events",
    href: "#services",
    icon: UsersRound,
  },
  {
    label: "Birthday Celebrations",
    href: "#services",
    icon: Cake,
  },
  {
    label: "Private Gatherings",
    href: "#services",
    icon: Flower2,
  },
  {
    label: "Stage & Decor",
    href: "#services",
    icon: Flower2,
  },
];

const socialLinks = [

  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    icon: Heart,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: Heart,
  },
];

const revealUp = {
  hidden: {
    opacity: 0,
    y: 28,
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

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.12,
    },
  },
};

const Footer = () => {
  const prefersReducedMotion = useReducedMotion();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
    },
  });

  const [subscribeStatus, setSubscribeStatus] = React.useState({
    type: "",
    message: "",
  });

  const onSubscribe = async (formData) => {
    setSubscribeStatus({
      type: "",
      message: "",
    });

    try {
      await subscribeToNewsletter(formData.email);

      setSubscribeStatus({
        type: "success",
        message: "Thank you! Your subscription has been received.",
      });

      reset();
    } catch (error) {
      setSubscribeStatus({
        type: "error",
        message:
          error.message ||
          "Unable to subscribe right now. Please try again later.",
      });
    }
  };

  const motionSettings = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: "hidden",
          whileInView: "visible",
          viewport: {
            once: true,
            amount: 0.15,
          },
          variants: revealUp,
          transition: { delay },
        };

  return (
    <footer
      className="aesthetic-footer"
      style={{
        "--footer-background": `url(${servicebg})`,
      }}
    >
      {/* Background overlay */}
      <div className="footer-background-overlay" />

      {/* Decorative images - individually replaceable */}
      <img
        src={footerleftflower}
        alt=""
        aria-hidden="true"
        className="footer-decoration footer-top-left"
      />

      <img
        src={footerleftflower}
        alt=""
        aria-hidden="true"
        className="footer-decoration footer-bottom-left"
      />

      <img
        src={footerrightflower}
        alt=""
        aria-hidden="true"
        className="footer-decoration footer-bottom-right"
      />

      <img
        src={bottomcenterimage}
        alt=""
        aria-hidden="true"
        className="footer-decoration footer-bottom-center"
      />

      <div className="footer-container">
        {/* Main footer columns */}
        <motion.div
          className="footer-main"
          variants={staggerContainer}
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {/* Brand column */}
          <motion.div
            className="footer-brand-column"
            variants={revealUp}
          >
            <a href="#home" className="footer-brand" aria-label="Aesthetic Event home">
              <div className="footer-brand-symbol">
                <span>A</span>
                <Flower2 size={31} strokeWidth={1.2} />
              </div>

              <span className="footer-brand-name">
                AESTHETIC EVENT
              </span>

              <span className="footer-brand-location">
                <span />
                NAGPUR
                <span />
              </span>
            </a>

            <p className="footer-brand-description">
              Creating memorable celebrations with creativity,
              precision and a personal touch.
            </p>

            <div className="footer-social-links">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="footer-social-link"
                  >
                    <Icon size={19} strokeWidth={1.7} />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Quick links */}
          <motion.div
            className="footer-column footer-quick-column"
            variants={revealUp}
          >
            <h3 className="footer-column-heading">
              Quick Links
            </h3>

            <span className="footer-heading-underline" />

            <ul className="footer-link-list">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    <ChevronRight size={17} />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            className="footer-column footer-services-column"
            variants={revealUp}
          >
            <h3 className="footer-column-heading">
              Our Services
            </h3>

            <span className="footer-heading-underline" />

            <ul className="footer-service-list">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <li key={service.label}>
                    <a href={service.href}>
                      <span className="footer-service-icon">
                        <Icon size={20} strokeWidth={1.6} />
                      </span>

                      <span>{service.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            className="footer-column footer-contact-column"
            variants={revealUp}
          >
            <h3 className="footer-column-heading">
              Get in Touch
            </h3>

            <span className="footer-heading-underline" />

            <ul className="footer-contact-list">
              <li>
                <span className="footer-contact-icon">
                  <MapPin size={20} />
                </span>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Nagpur%2C+Maharashtra%2C+India"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Nagpur, Maharashtra, India
                </a>
              </li>

              <li>
                <span className="footer-contact-icon">
                  <Phone size={20} />
                </span>

                <a href="tel:+919876543210">
                  +91 98765 43210
                </a>
              </li>

              <li>
                <span className="footer-contact-icon">
                  <Mail size={20} />
                </span>

                <a href="mailto:info@aestheticeventnagpur.in">
                  info@aestheticeventnagpur.in
                </a>
              </li>

              <li>
                <span className="footer-contact-icon">
                  <Globe size={20} />
                </span>

                <a
                  href="https://www.aestheticeventnagpur.in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  www.aestheticeventnagpur.in
                </a>
              </li>
            </ul>
          </motion.div>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          className="footer-newsletter"
          {...motionSettings(0.15)}
        >
          <div className="footer-newsletter-icon">
            <Send size={39} strokeWidth={1.35} />
          </div>

          <div className="footer-newsletter-content">
            <h3>Subscribe to Our Newsletter</h3>
            <p>
              Get event ideas, planning tips & exclusive updates.
            </p>
          </div>

          <form
            className="footer-newsletter-form"
            onSubmit={handleSubmit(onSubscribe)}
            noValidate
          >
            <div className="footer-newsletter-input-wrap">
              <input
                type="email"
                placeholder="Enter your email address"
                aria-label="Email address"
                aria-invalid={Boolean(errors.email)}
                {...register("email", {
                  required: "Please enter your email address.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address.",
                  },
                })}
              />

              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <span className="footer-submit-loader" />
                ) : (
                  <ArrowRight size={25} strokeWidth={2} />
                )}
              </button>
            </div>

            {errors.email && (
              <p className="footer-form-message footer-form-error">
                {errors.email.message}
              </p>
            )}

            {subscribeStatus.message && (
              <p
                className={`footer-form-message footer-form-${subscribeStatus.type}`}
                role="status"
                aria-live="polite"
              >
                {subscribeStatus.message}
              </p>
            )}
          </form>
        </motion.div>

        {/* Copyright */}
        <motion.div
          className="footer-bottom"
          {...motionSettings(0.25)}
        >
          <p>
            © {new Date().getFullYear()} Aesthetic Event Nagpur.
            All Rights Reserved.
          </p>

          <div className="footer-legal-links">
            <a href="/privacy-policy">Privacy Policy</a>
            <span />
            <a href="/terms-and-conditions">
              Terms & Conditions
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
