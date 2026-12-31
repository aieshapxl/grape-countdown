import { useEffect, useState } from "react";
import { Camera, Clock3, Grape, RotateCcw } from "lucide-react";
import GameArea from "../components/GameArea";
import { useNavigate } from "react-router";

const GamePage = () => {
  const navigate = useNavigate()
  const [grapesCaught, setGrapesCaught] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (!gameStarted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishGame(grapesCaught)
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStarted, grapesCaught]);

  const handleCatch = () => {
    setGrapesCaught((prev) => {
      const updated = Math.min(prev + 1, 12);

      if (updated === 12) {
        finishGame(updated);
      }

      return updated;
    });
  };

  const startGame = () => {
    setGrapesCaught(0);
    setTimeLeft(10);
    setGameOver(false);
    setGameStarted(true);
  };

  const resetGame = () => {
    setGrapesCaught(0);
    setTimeLeft(10);
    setGameStarted(false);
    setGameOver(false);
  };

  const finishGame = (score) => {
    setGameStarted(false)
    setGameOver(true)

    navigate("/result", {
      state: {grapesCaught: score}
    })
  }

  return (
    <main className="min-h-screen bg-[#edf1e5] px-6 py-12 text-[#354b32]">
      <section className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#899779]">
            the midnight tradition
          </span>

          <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
            the twelve grapes challenge
            <span className="text-[#91a078">.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#727f68]">
            get ready to catch your twelve grapes. make twelve wishes and
            welcome the new year with a little magic.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-center gap-4">
          <div className="flex items-center gap-3 rounded-2xl border border-[#d5dfcc] bg-[#f5f7ef] px-6 py-3">
            <Grape size={20} className="text-[#71845b]" />

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#899779]">
                grapes caught
              </p>
              <p className="text-lg font-bold">{grapesCaught} / 12</p>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-[#d5dfcc] bg-[#f5f7ef] px-6 py-3">
            <Clock3 size={20} className="text-[#71845b]" />

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-[#899779]">
                time remaining
              </p>
              <p className="text-lg font-bold tabular-nums">
                00:{String(timeLeft).padStart(2, "0")}
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-[#d5dfcc] bg-[#dce5d2] shadow-[0_15px_50px_rgba(53,75,50,0.08)]">
          {!gameStarted ? (
            <div className="flex aspect-video flex-col items-center justify-center gap-5">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#edf1e5]">
                <Camera
                  size={35}
                  strokeWidth={1.3}
                  className="text-[#71845b]"
                />
              </div>

              <div className="text-center">
                <h2 className="text-xl font-semibold">
                  {gameOver
                    ? grapesCaught === 12
                      ? "twelve wishes, twelve grapes!"
                      : "the clock ran out!"
                    : "ready for the challenge?"}
                </h2>

                <p className="mt-2 text-sm text-[#7a886d]">
                  {gameOver
                    ? grapesCaught === 12
                      ? "you caught every grape! may all twelve wishes come true."
                      : `you caught ${grapesCaught} out of 12 grapes. better luck next time!`
                    : "move your basket, catch the grapes and make your wishes."}
                </p>
              </div>

              <button
                onClick={startGame}
                className="mt-2 rounded-full bg-[#526b45] px-8 py-3 text-sm font-semibold text-[#fffdf5] transition hover:bg-[#354b32]"
              >
                {gameOver ? "play again" : "start challenge"}
              </button>
            </div>
          ) : (
            <GameArea
              isPlaying={gameStarted}
              caughtCount={grapesCaught}
              onCatch={handleCatch}
            />
          )}
        </div>

        <div className="mt-7 flex justify-center">
          <button
            onClick={resetGame}
            className="flex items-center gap-2 text-sm font-medium text-[#899779] transition hover:text-[#354b32]"
          >
            <RotateCcw size={15} />
            reset challenge
          </button>
        </div>
      </section>
    </main>
  );
};

export default GamePage;