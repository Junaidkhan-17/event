{/*
import React from "react";
import "./MovingBorderText.css";

const MovingBorderText = ({
  children,
  className = "",
  as: Tag = "span",
}) => {
  return (
    <Tag className={`moving-border-text ${className}`}>
      {children}
    </Tag>
  );
};

export default MovingBorderText;
*/}


import React from "react";
import "./MovingBorderText.css";

const MovingBorderText = ({
  children,
  className = "",
}) => {
  return (
    <span className={`moving-outline-text ${className}`}>
      <svg
        className="moving-outline-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="movingBorderGradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="0%"
          >
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#c9a46e" />
            <stop offset="50%" stopColor="#fff8e8" />
            <stop offset="52%" stopColor="#c9a46e" />
            <stop offset="60%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#ffffff" />
            <animateTransform
              attributeName="gradientTransform"
              type="translate"
              from="-1 0"
              to="1 0"
              dur="4s"
              repeatCount="indefinite"
            />
          </linearGradient>
        </defs>

        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          className="moving-outline-svg-text"
        >
          {children}
        </text>
      </svg>

      <span className="moving-outline-content">
        {children}
      </span>
    </span>
  );
};

export default MovingBorderText;
