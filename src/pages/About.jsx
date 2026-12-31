import { Grape, Sparkles, Clock3, Heart } from "lucide-react";

const About = () => {
  return (
    <main className="min-h-screen bg-[#edf1e5] px-6 py-16 text-[#354b32]">
      <section className="mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#899779]">
            a little tradition, a little magic
          </span>

          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-6xl">
            about grape ritual
            <span className="text-[#91a078]">.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-[#727f68]">
            twelve grapes, twelve wishes, and twelve little chances to welcome
            a beautiful new beginning.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[2rem] border border-[#d5dfcc] bg-[#f5f7ef] p-8 sm:p-10">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e3e9d9]">
              <Grape size={23} className="text-[#71845b]" />
            </div>

            <h2 className="text-2xl font-bold">the tradition</h2>

            <p className="mt-4 text-sm leading-8 text-[#727f68]">
              the twelve grapes tradition, known as las doce uvas de la suerte,
              originates in spain. at midnight on new year's eve, people eat
              twelve grapes, one with each clock chime. each grape represents
              good luck for one month of the coming year.
            </p>
          </div>

          <div className="rounded-[2rem] border border-[#d5dfcc] bg-[#f5f7ef] p-8 sm:p-10">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e3e9d9]">
              <Sparkles size={23} className="text-[#71845b]" />
            </div>

            <h2 className="text-2xl font-bold">the ritual</h2>

            <p className="mt-4 text-sm leading-8 text-[#727f68]">
              grape ritual brings a playful twist to this tradition. instead
              of simply eating the grapes, your challenge is to catch all
              twelve before the ten-second countdown ends. each grape is a
              little wish for the year ahead.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[2rem] border border-[#d5dfcc] bg-[#e3e9d9] p-8 text-center sm:p-12">
          <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5f7ef]">
            <Clock3 size={23} className="text-[#71845b]" />
          </div>

          <h2 className="text-2xl font-bold sm:text-3xl">
            twelve grapes. ten seconds. endless wishes.
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-8 text-[#727f68]">
            whether you catch every grape or not, the idea is simple: leave
            room for hope, welcome new beginnings, and make a wish for
            yourself.
          </p>
        </div>

        <div className="mt-12 flex items-center justify-center gap-2 text-sm font-medium text-[#899779]">
          <Heart size={15} />
          made for a little new year's magic.
        </div>
      </section>
    </main>
  );
};

export default About;
