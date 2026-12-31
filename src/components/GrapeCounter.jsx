import { Clock3, Grape } from "lucide-react";

const GrapeCounter = ({ caughtCount = 0, timeLeft = 15 }) => {
  const progress = (caughtCount / 12) * 100;

  return (
    <div className="w-full rounded-2xl border border-[#d5dfcc] bg-[#f5f7ef] p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-[#727f68]">
            grapes collected
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#354b32]">
            {caughtCount}
            <span className="text-lg font-medium text-[#91a078]"> / 12</span>
          </h2>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#e3e9d9] px-4 py-3 text-[#526b45]">
          <Clock3 size={20} />
          <span className="text-xl font-bold tabular-nums">
            00:{String(timeLeft).padStart(2, "0")}
          </span>
        </div>
      </div>

      <div className="h-2.5 overflow-hidden rounded-full bg-[#dce5d2]">
        <div
          className="h-full rounded-full bg-[#71845b] transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-3 flex items-center justify-between text-xs font-medium text-[#727f68]">
        <span className="flex items-center gap-1.5">
          <Grape size={14} />
          catch all 12 grapes
        </span>
        <span>{Math.round(progress)}% completed</span>
      </div>
    </div>
  );
};

export default GrapeCounter;