const Basket = ({ className = "", style = {}, ...props }) => {
  return (
    <svg
      width="100"
      height="75"
      viewBox="0 0 120 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      {...props}
    >
      {/* basket handle */}
      <path
        d="M27 39C27 8 93 8 93 39"
        stroke="#9B754C"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* basket body */}
      <path
        d="M12 36H108L97 77C95 83 90 86 84 86H36C30 86 25 83 23 77L12 36Z"
        fill="#B98E5F"
        stroke="#896541"
        strokeWidth="3"
        strokeLinejoin="round"
      />

      {/* woven pattern */}
      <g stroke="#896541" strokeWidth="3" opacity="0.85">
        <path d="M24 49H100" />
        <path d="M27 62H97" />
        <path d="M31 75H93" />
        <path d="M38 39L43 83" />
        <path d="M57 39V85" />
        <path d="M76 39L71 83" />
        <path d="M93 39L84 81" />
      </g>

      {/* basket rim */}
      <path
        d="M10 36C10 31 110 31 110 36C110 42 10 42 10 36Z"
        fill="#D4B184"
        stroke="#896541"
        strokeWidth="3"
      />
    </svg>
  );
};

export default Basket;
