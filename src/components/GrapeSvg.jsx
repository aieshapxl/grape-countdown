import React from 'react'

const GrapeSvg = () => {
  return (
    <svg
      viewBox="0 0 220 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-64 w-52"
    >
      {/* stem */}
      <path
        d="M108 55 C105 38 115 22 130 15"
        stroke="#536b42"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* leaves */}
      <path
        d="M108 55 C75 12 35 30 48 62 C60 83 89 76 108 55Z"
        fill="#91A878"
      />
      <path
        d="M108 55 C125 10 174 12 169 45 C165 69 133 72 108 55Z"
        fill="#718B60"
      />
      <path
        d="M108 55 L65 42 M108 55 L151 36"
        stroke="#526B45"
        strokeWidth="1.5"
      />

      {/* grapes */}
      {[
        [110, 83],
        [82, 105],
        [138, 105],
        [55, 132],
        [110, 132],
        [165, 132],
        [76, 161],
        [138, 161],
        [105, 190],
        [110, 220],
      ].map(([cx, cy], index) => (
        <circle
          key={index}
          cx={cx}
          cy={cy}
          r="24"
          fill={index % 2 === 0 ? "#789263" : "#8FA77A"}
          stroke="#526B45"
          strokeWidth="1"
        />
      ))}

      {/* highlights */}
      <g fill="#DCE8CE" opacity="0.75">
        <circle cx="103" cy="77" r="4" />
        <circle cx="75" cy="99" r="4" />
        <circle cx="131" cy="99" r="4" />
        <circle cx="48" cy="126" r="4" />
        <circle cx="103" cy="126" r="4" />
        <circle cx="158" cy="126" r="4" />
        <circle cx="69" cy="155" r="4" />
        <circle cx="131" cy="155" r="4" />
        <circle cx="98" cy="184" r="4" />
        <circle cx="103" cy="214" r="4" />
      </g>
    </svg>
  );
};

export default GrapeSvg;

