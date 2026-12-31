import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import CameraFeed from "./CameraFeed";
import Grape from "./Grape";
import Basket from "./Basket";

const TOTAL_GRAPES = 12;
const GRAPE_SIZE = 76;

const GameArea = ({ isPlaying, onCatch, caughtCount = 0 }) => {
  const areaRef = useRef(null);
  const basketRef = useRef(null);
  const grapeRefs = useRef({});
  const animatedIds = useRef(new Set());
  const caughtIds = useRef(new Set());
  const onCatchRef = useRef(onCatch);
  const spawnCountRef = useRef(0);

  const [grapes, setGrapes] = useState([]);
  const [basketPosition, setBasketPosition] = useState(0);

  useEffect(() => {
    onCatchRef.current = onCatch;
  }, [onCatch]);

  // position basket in the centre initially
  useEffect(() => {
    const updatePosition = () => {
      if (areaRef.current) {
        setBasketPosition(areaRef.current.clientWidth / 2);
      }
    };

    updatePosition();

    window.addEventListener("resize", updatePosition);

    return () => window.removeEventListener("resize", updatePosition);
  }, []);

  // move basket with mouse or touch
  const moveBasket = (event) => {
    if (!isPlaying || !areaRef.current) return;

    const rect = areaRef.current.getBoundingClientRect();
    const position = event.clientX - rect.left;
    const halfBasket = 50;

    setBasketPosition(
      Math.max(halfBasket, Math.min(position, rect.width - halfBasket)),
    );
  };

  // spawn exactly 12 grapes
  useEffect(() => {
    if (!isPlaying) {
      spawnCountRef.current = 0;
      return;
    }

    spawnCountRef.current = 0;

    const interval = setInterval(() => {
      if (spawnCountRef.current >= TOTAL_GRAPES) {
        clearInterval(interval);
        return;
      }

      const id = crypto.randomUUID();

      spawnCountRef.current += 1;

      setGrapes((previous) => [
        ...previous,
        {
          id,
          left: Math.random() * 75 + 12,
        },
      ]);

      if (spawnCountRef.current >= TOTAL_GRAPES) {
        clearInterval(interval);
      }
    }, 350);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // animate grapes and detect basket collisions
  useEffect(() => {
    if (!isPlaying) return;

    grapes.forEach((grape) => {
      if (animatedIds.current.has(grape.id)) return;

      const element = grapeRefs.current[grape.id];
      const area = areaRef.current;
      const basket = basketRef.current;

      if (!element || !area || !basket) return;

      animatedIds.current.add(grape.id);

      gsap.to(element, {
        y: area.clientHeight + GRAPE_SIZE,
        duration: gsap.utils.random(1.8, 2.5),
        ease: "none",

        onUpdate: () => {
          if (caughtIds.current.has(grape.id)) return;

          const grapeRect = element.getBoundingClientRect();
          const basketRect = basket.getBoundingClientRect();

          const basketOpening = basketRect.top + 12;

          const horizontalCollision =
            grapeRect.right > basketRect.left + 12 &&
            grapeRect.left < basketRect.right - 12;

          const verticalCollision =
            grapeRect.bottom >= basketOpening &&
            grapeRect.top <= basketRect.bottom;

          if (horizontalCollision && verticalCollision) {
            caughtIds.current.add(grape.id);

            gsap.killTweensOf(element);

            onCatchRef.current?.();

            setGrapes((previous) =>
              previous.filter((item) => item.id !== grape.id),
            );
          }
        },

        onComplete: () => {
          setGrapes((previous) =>
            previous.filter((item) => item.id !== grape.id),
          );
        },
      });
    });
  }, [grapes, isPlaying]);

  // clean up animations when game stops
  useEffect(() => {
    if (!isPlaying) {
      Object.values(grapeRefs.current).forEach((element) => {
        if (element) gsap.killTweensOf(element);
      });

      setGrapes([]);
      animatedIds.current.clear();
      caughtIds.current.clear();
      spawnCountRef.current = 0;
    }
  }, [isPlaying]);

  return (
    <div
      ref={areaRef}
      onPointerMove={moveBasket}
      className="relative mx-auto max-w-4xl touch-none overflow-hidden rounded-[2rem] border border-[#d5dfcc] bg-[#dce5d2] shadow-[0_15px_50px_rgba(53,75,50,0.08)]"
    >
      <CameraFeed />

      {/* falling grapes */}
      {isPlaying &&
        grapes.map((grape) => (
          <div
            key={grape.id}
            ref={(element) => {
              grapeRefs.current[grape.id] = element;
            }}
            className="pointer-events-none absolute top-0 z-10"
            style={{
              left: `${grape.left}%`,
              transform: "translate(-50%, -90px)",
            }}
          >
            <Grape size={GRAPE_SIZE} />
          </div>
        ))}

      {/* movable basket */}
      <div
        ref={basketRef}
        className="pointer-events-none absolute bottom-4 z-20"
        style={{
          left: `${basketPosition}px`,
          transform: "translateX(-50%)",
        }}
      >
        <Basket />
      </div>

      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#354b32]/10">
          <p className="rounded-full bg-[#f5f7ef]/90 px-5 py-3 text-sm font-medium text-[#354b32] backdrop-blur-md">
            your basket is ready.
          </p>
        </div>
      )}
    </div>
  );
};

export default GameArea;