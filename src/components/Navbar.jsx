import { NavLink } from "react-router";
import { Grape } from "lucide-react";

const Navbar = () => {
  return (
    <header className="bg-[#edf1e5] px-5 pt-5">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-[#d5dfcc] bg-[#f5f7ef] px-7 py-3.5 shadow-[0_4px_20px_rgba(53,75,50,0.06)]">
        <NavLink to="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e5ebdc] transition-transform duration-300 group-hover:rotate-12">
            <Grape size={23} strokeWidth={1.5} className="text-[#536b42]" />
          </div>

          <div className="flex flex-col">
            <h1 className="font-sans text-2xl font-bold tracking-[-0.06em] text-[#354b32]">
              grape ritual<span className="text-[#91a078]">.</span>
            </h1>

            <span className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#899779]">
              twelve grapes · twelve wishes
            </span>
          </div>
        </NavLink>

        <div className="flex items-center gap-8">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `relative py-2 text-sm font-semibold transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-[#526b45] after:transition-all after:duration-300 ${
                isActive
                  ? "text-[#354b32] after:w-full"
                  : "text-[#899779] after:w-0 hover:text-[#526b45]"
              }`
            }
          >
            home
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `relative py-2 text-sm font-semibold transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-[#526b45] after:transition-all after:duration-300 ${
                isActive
                  ? "text-[#354b32] after:w-full"
                  : "text-[#899779] after:w-0 hover:text-[#526b45]"
              }`
            }
          >
            about
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
