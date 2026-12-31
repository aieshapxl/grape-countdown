import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-[#edf1e5] px-8 pb-6 pt-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-[#d5dfcc] pt-5 sm:flex-row">
        <Link
          to="/"
          className="text-lg font-bold tracking-[-0.05em] text-[#354b32]"
        >
          grape ritual<span className="text-[#91a078]">.</span>
        </Link>

        <p className="text-xs tracking-wide text-[#899779]">
          © {new Date().getFullYear()} grape ritual. all rights reserved.
        </p>

        <p className="text-xs font-medium tracking-wide text-[#71845b]">
          twelve grapes · twelve wishes
        </p>
      </div>
    </footer>
  );
};

export default Footer;
