
export const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

export const wordVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const letterVariants = {
  hidden: {
    opacity: 0,
    y: 55,
    rotateX: -80,
    filter: "blur(8px)",
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const contentVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: delay * 0.2,
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export const categoryVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.9,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: 1.65 + index * 0.12,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 0.72,
    y: 70,
    rotate: 8,
    filter: "blur(12px)",
  },
  visible: (index) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: index === 0 ? -5 : index === 1 ? 5 : -4,
    filter: "blur(0px)",
    transition: {
      delay: 0.5 + index * 0.3,
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

export const statsVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 2.5 + index * 0.18,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};
