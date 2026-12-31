import { useId } from "react";

const Grape = ({ size = 86, className = "", style = {} }) => {
  const id = useId().replace(/:/g, "");

  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 100 115"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="32%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#F0FFC9" />
          <stop offset="25%" stopColor="#CBEA8C" />
          <stop offset="55%" stopColor="#9DC65C" />
          <stop offset="85%" stopColor="#6F963D" />
          <stop offset="100%" stopColor="#45672C" />
        </radialGradient>

        <linearGradient id={`${id}-leaf`} x1="20" y1="5" x2="65" y2="35">
          <stop offset="0%" stopColor="#B9D88E" />
          <stop offset="100%" stopColor="#557A3C" />
        </linearGradient>

        <linearGradient id={`${id}-stem`} x1="40" y1="10" x2="55" y2="30">
          <stop offset="0%" stopColor="#B88A56" />
          <stop offset="100%" stopColor="#765132" />
        </linearGradient>

        <filter id={`${id}-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* subtle shadow */}
      <ellipse
        cx="50"
        cy="106"
        rx="23"
        ry="4"
        fill="#354B32"
        opacity="0.16"
      />

      {/* stem */}
      <path
        d="M49 27C47 19 49 12 56 7"
        stroke={`url(#${id}-stem)`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      {/* leaf */}
      <path
        d="M49 23C34 7 17 10 14 24C12 34 27 40 40 32L49 23Z"
        fill={`url(#${id}-leaf)`}
        stroke="#536B45"
        strokeWidth="1.2"
      />

      <path
        d="M17 25C28 26 37 27 46 25"
        stroke="#DCEBBE"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.75"
      />

      {/* soft outer glow */}
      <path
        d="M50 29C69 29 84 43 85 63C86 82 73 101 51 103C29 105 14 88 15 65C15 44 29 29 50 29Z"
        fill="#C9E98F"
        opacity="0.35"
        filter={`url(#${id}-glow)`}
      />

      {/* grape body - elongated oval with tapered bottom */}
      <path
        d="M50 29C69 29 84 43 85 63C86 82 73 101 51 103C29 105 14 88 15 65C15 44 29 29 50 29Z"
        fill={`url(#${id}-body)`}
        stroke="#62833C"
        strokeWidth="1.5"
      />

      {/* soft inner shading */}
      <path
        d="M65 42C80 56 77 83 60 94C73 91 83 76 81 60C80 51 74 44 65 42Z"
        fill="#365B2B"
        opacity="0.17"
      />

      {/* large glossy reflection */}
      <ellipse
        cx="34"
        cy="49"
        rx="9"
        ry="17"
        transform="rotate(28 34 49)"
        fill="#FFFFFF"
        opacity="0.8"
      />

      {/* tiny light reflection */}
      <circle
        cx="27"
        cy="69"
        r="3.5"
        fill="#FFFFFF"
        opacity="0.85"
      />

      {/* secondary shine */}
      <ellipse
        cx="68"
        cy="85"
        rx="5"
        ry="9"
        transform="rotate(35 68 85)"
        fill="#E8F8BF"
        opacity="0.4"
      />
    </svg>
  );
};

export default Grape;