import { useLocation, useNavigate } from "react-router";
import { RotateCcw, Sparkles } from "lucide-react";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const grapesCaught = location.state?.grapesCaught ?? 0;
  const success = grapesCaught === 12;

  const handleReplay = () => {
    navigate("/game");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#edf1e5] px-6 py-12 text-[#354b32]">
      <section className="w-full max-w-xl rounded-[2rem] border border-[#d5dfcc] bg-[#f5f7ef] px-8 py-12 text-center shadow-[0_15px_50px_rgba(53,75,50,0.08)]">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#e3e9d9]">
          <Sparkles size={36} className="text-[#71845b]" />
        </div>

        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#899779]">
          {success ? "a wishful beginning" : "the midnight challenge"}
        </span>

        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
          {success ? "twelve wishes, twelve grapes!" : "the clock ran out."}
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#727f68]">
          {success
            ? "you caught all twelve grapes! may each one carry a wish into your new year."
            : `you caught ${grapesCaught} out of 12 grapes. every wish deserves another chance!`}
        </p>

        <div className="my-8 rounded-2xl bg-[#eaf0e3] px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#899779]">
            your final score
          </p>

          <p className="mt-2 text-4xl font-bold text-[#526b45]">
            {grapesCaught}
            <span className="text-xl text-[#91a078]"> / 12</span>
          </p>
        </div>

        <button
          onClick={handleReplay}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#526b45] px-7 py-3 text-sm font-semibold text-[#fffdf5] transition hover:bg-[#354b32]"
        >
          <RotateCcw size={16} />
          play again
        </button>
      </section>
    </main>
  );
};

export default ResultPage;
