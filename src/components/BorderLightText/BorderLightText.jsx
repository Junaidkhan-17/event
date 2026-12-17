
import React from "react";
import "./BorderLightText.css";

const BorderLightText = ({
  children,
  className = "",
  speed = 5,
  color = "#ffffffff",
  strokeWidth = 1.5,
  glow = true,
}) => {
  const text = String(children);

  const animationStyle = {
    "--border-light-speed": `${speed}s`,
    "--border-light-color": color,
    "--border-light-width": `${strokeWidth}px`,
  };

  return (
    <span
      className={`border-light-text ${className}`}
      style={animationStyle}
      role="img"
      aria-label={text}
    >
      <svg
        className={`border-light-svg ${glow ? "has-glow" : ""}`}
        viewBox="0 0 1200 180"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <filter
            id="border-light-blur"
            x="-30%"
            y="-50%"
            width="160%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>

        {/* Base letter outline */}

        <text
          x="600"
          y="90"
          textAnchor="middle"
          dominantBaseline="middle"
          className="border-light-base"
        >
          {text}
        </text>

        {/* Soft glowing travelling ray */}

        {glow && (
          <text
            x="600"
            y="90"
            textAnchor="middle"
            dominantBaseline="middle"
            className="border-light-ray border-light-ray-glow"
            filter="url(#border-light-blur)"
          >
            {text}
          </text>
        )}

        {/* Bright travelling ray */}

        <text
          x="600"
          y="90"
          textAnchor="middle"
          dominantBaseline="middle"
          className="border-light-ray"
        >
          {text}
        </text>
      </svg>

      {/* Accessible text alternative */}
      <span className="border-light-accessible">
        {text}
      </span>
    </span>
  );
};

export default BorderLightText;
