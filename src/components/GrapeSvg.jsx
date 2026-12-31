import { useId } from "react";

const GrapeSvg = () => {
  const id = useId().replace(/:/g, "");

  const grapes = [
    { cx: 65, cy: 145, r: 24, rotate: -18 },
    { cx: 112, cy: 112, r: 27, rotate: 12 },
    { cx: 164, cy: 145, r: 23, rotate: -12 },
    { cx: 105, cy: 185, r: 25, rotate: 18 },
    { cx: 178, cy: 205, r: 20, rotate: -20 },
    { cx: 49, cy: 207, r: 19, rotate: 15 },
  ];

  return (
    <svg
      viewBox="0 0 250 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-72 w-64"
    >
      <defs>
        <radialGradient id={`${id}-body`} cx="32%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#F0FFC9" />
          <stop offset="25%" stopColor="#CBEA8C" />
          <stop offset="55%" stopColor="#9DC65C" />
          <stop offset="85%" stopColor="#6F963D" />
          <stop offset="100%" stopColor="#45672C" />
        </radialGradient>

        <radialGradient id={`${id}-body-alt`} cx="32%" cy="25%" r="80%">
          <stop offset="0%" stopColor="#F4FFD8" />
          <stop offset="25%" stopColor="#D5ECA4" />
          <stop offset="55%" stopColor="#AAC875" />
          <stop offset="85%" stopColor="#7D9D50" />
          <stop offset="100%" stopColor="#506D36" />
        </radialGradient>

        <linearGradient id={`${id}-leaf`} x1="20" y1="5" x2="65" y2="35">
          <stop offset="0%" stopColor="#B9D88E" />
          <stop offset="100%" stopColor="#557A3C" />
        </linearGradient>

        <filter id={`${id}-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      {/* delicate fallen vine */}
      <path
        d="M40 95C65 62 100 70 116 49C128 33 119 23 107 29"
        stroke="#718B60"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* little leaf */}
      <path
        d="M108 50C85 22 59 30 66 50C72 65 93 62 108 50Z"
        fill={`url(#${id}-leaf)`}
        stroke="#536B45"
        strokeWidth="1.2"
      />

      <path
        d="M72 46C83 48 94 50 104 49"
        stroke="#DCEBBE"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* fallen grapes */}
      {grapes.map(({ cx, cy, r, rotate }, index) => {
        const body = index % 2 === 0 ? "body" : "body-alt";

        return (
          <g key={index}>
            {/* soft glow */}
            <ellipse
              cx={cx}
              cy={cy}
              rx={r + 5}
              ry={r + 5}
              fill="#C9E98F"
              opacity="0.3"
              filter={`url(#${id}-glow)`}
            />

            {/* grape body */}
            <g transform={`rotate(${rotate} ${cx} ${cy})`}>
              <path
                d={`M${cx} ${cy - r}
                  C${cx + r * 0.85} ${cy - r}
                  ${cx + r * 1.05} ${cy - r * 0.1}
                  ${cx + r * 0.85} ${cy + r * 0.55}
                  C${cx + r * 0.65} ${cy + r * 1.1}
                  ${cx - r * 0.65} ${cy + r * 1.1}
                  ${cx - r * 0.85} ${cy + r * 0.55}
                  C${cx - r * 1.05} ${cy - r * 0.1}
                  ${cx - r * 0.85} ${cy - r}
                  ${cx} ${cy - r}Z`}
                fill={`url(#${id}-${body})`}
                stroke="#62833C"
                strokeWidth="1.5"
              />

              {/* inner shading */}
              <path
                d={`M${cx + r * 0.45} ${cy - r * 0.65}
                  C${cx + r * 1.05} ${cy - r * 0.1}
                  ${cx + r * 0.8} ${cy + r * 0.8}
                  ${cx + r * 0.2} ${cy + r * 0.85}
                  C${cx + r * 0.75} ${cy + r * 0.25}
                  ${cx + r * 0.7} ${cy - r * 0.3}
                  ${cx + r * 0.45} ${cy - r * 0.65}Z`}
                fill="#365B2B"
                opacity="0.17"
              />

              {/* large glossy reflection */}
              <ellipse
                cx={cx - r * 0.38}
                cy={cy - r * 0.42}
                rx={r * 0.19}
                ry={r * 0.36}
                transform={`rotate(28 ${cx - r * 0.38} ${cy - r * 0.42})`}
                fill="#FFFFFF"
                opacity="0.85"
              />

              {/* tiny light reflection */}
              <circle
                cx={cx - r * 0.58}
                cy={cy + r * 0.1}
                r={r * 0.07}
                fill="#FFFFFF"
                opacity="0.9"
              />

              {/* secondary shine */}
              <ellipse
                cx={cx + r * 0.4}
                cy={cy + r * 0.42}
                rx={r * 0.11}
                ry={r * 0.2}
                transform={`rotate(35 ${cx + r * 0.4} ${cy + r * 0.42})`}
                fill="#E8F8BF"
                opacity="0.4"
              />
            </g>
          </g>
        );
      })}

      {/* tiny decorative sparkles */}
      <g fill="#FFFDF5">
        <path d="M190 65L194 76L205 80L194 84L190 95L186 84L175 80L186 76Z" />
        <path d="M38 120L41 127L48 130L41 133L38 140L35 133L28 130L35 127Z" />
        <path d="M213 174L216 181L223 184L216 187L213 194L210 187L203 184L210 181Z" />
        <circle cx="145" cy="49" r="2.5" />
        <circle cx="26" cy="177" r="2" />
      </g>
    </svg>
  );
};

export default GrapeSvg;
