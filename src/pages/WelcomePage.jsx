import { Link } from "react-router";
import { ArrowUpRight, Sparkles } from "lucide-react";
import GrapeSvg from "../components/GrapeSvg";

const WelcomePage = () => {
  return (
    <main className="min-h-screen bg-[#edf1e5] px-6 text-[#354b32]">
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-20 pb-6 lg:grid-cols-2 lg:gap-16">
        {/* left section */}
        <div className="flex flex-col items-start">
          <div className="mb-8 flex items-center gap-2 rounded-full border border-[#d5deca] bg-[#e3e9d9] px-5 py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#71845b]">
            <Sparkles size={14} />a little new year's tradition
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
            twelve grapes,
            <span className="mt-2 block text-[#91a078]">twelve wishes.</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-[#727f68] sm:text-lg">
            twelve grapes, twelve midnight wishes, and a little hope for the
            year ahead. follow the tradition, catch your grapes, and let the
            universe handle the rest.
          </p>

          <p className="mt-8 text-xs font-medium uppercase tracking-[0.2em] text-[#8b9980]">
            make a wish. eat a grape. repeat twelve times.
          </p>
        </div>

        {/* right section */}
        <div className="flex flex-col items-center justify-center">
          <div className="mb-8">
            <GrapeSvg />
          </div>

          <Link
            to="/game"
            className="group flex items-center gap-3 rounded-full bg-[#526b45] px-9 py-4 text-sm font-semibold text-[#fffdf5] shadow-[0_8px_25px_rgba(53,75,50,0.12)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#354b32] hover:shadow-lg"
          >
            get to the game
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default WelcomePage;
