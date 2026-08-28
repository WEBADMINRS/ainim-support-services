import Container from "../../components/layout/Container";
import Reveal from "../Reveal";

const values = [
  {
    letter: "A",
    word: "All",
    meaning: "You are whole and valued.",
    colour: "purple",
  },
  {
    letter: "I",
    word: "I",
    meaning: "Your voice matters.",
    colour: "green",
  },
  {
    letter: "N",
    word: "Need",
    meaning: "We understand what matters to you.",
    colour: "purple",
  },
  {
    letter: "I",
    word: "Is",
    meaning: "We turn understanding into action.",
    colour: "green",
  },
  {
    letter: "M",
    word: "Me",
    meaning: "You are at the centre of everything we do.",
    colour: "purple",
  },
];

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9FA] py-14 sm:py-18 lg:py-20">

      {/* =========================================================
          BACKGROUND SHAPES
      ========================================================= */}

      <div
        className="pointer-events-none absolute -left-64 top-[-180px] h-[560px] w-[560px] rounded-full bg-[#EEE3F3]/70"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-64 bottom-[-220px] h-[520px] w-[520px] rounded-full bg-[#EEF5DE]/60"
        aria-hidden="true"
      />


      <Container className="relative z-10">

        {/* =========================================================
            INTRO
        ========================================================= */}

        <Reveal>
          <div className="mx-auto max-w-3xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
              OUR PHILOSOPHY
            </p>

            <h2 className="mt-4 text-5xl font-bold leading-[0.9] tracking-[-0.065em] text-[#3F2370] sm:text-6xl lg:text-[5rem]">
              All I Need
              <br />
              <span className="text-[#572692]">
                Is Me.
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
              The name AINIM reflects how we see support. It starts with the
              individual, their voice, their needs and the person they are.
            </p>

          </div>
        </Reveal>


        {/* =========================================================
            AINIM BREAKDOWN
        ========================================================= */}

        <div className="relative mt-10 sm:mt-12 lg:mt-14">

          {/* =======================================================
              DESKTOP
          ======================================================= */}

          <Reveal>
            <div className="relative hidden lg:block">

              {/* Connecting line */}

              <div
                className="pointer-events-none absolute left-[10%] right-[10%] top-9 border-t border-dashed border-[#D5C9DB]"
                aria-hidden="true"
              />

              <div className="grid grid-cols-5 gap-4">

                {values.map((item, index) => {
                  const isPurple = item.colour === "purple";

                  return (
                    <div
                      key={`${item.letter}-${index}`}
                      className="group"
                    >

                      <div
                        className={`relative z-10 h-full rounded-[1.5rem] border bg-white/85 px-5 py-6 text-center backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-1 ${
                          isPurple
                            ? "border-[#E4D7EA] group-hover:border-[#C9AEDD] group-hover:shadow-[0_15px_35px_rgba(87,38,146,0.09)]"
                            : "border-[#E2E8D5] group-hover:border-[#BFD395] group-hover:shadow-[0_15px_35px_rgba(103,150,47,0.09)]"
                        }`}
                      >

                        {/* LETTER */}

                        <div
                          className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white shadow-[0_8px_20px_rgba(40,30,50,0.10)] ${
                            isPurple
                              ? "bg-[#572692]"
                              : "bg-[#7BA34A]"
                          }`}
                        >
                          {item.letter}
                        </div>


                        {/* WORD */}

                        <p
                          className={`mt-5 text-xs font-bold uppercase tracking-[0.25em] ${
                            isPurple
                              ? "text-[#572692]"
                              : "text-[#67962F]"
                          }`}
                        >
                          {item.word}
                        </p>


                        {/* MEANING */}

                        <p className="mx-auto mt-3 max-w-[190px] text-base leading-7 text-[#625E65]">
                          {item.meaning}
                        </p>

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>
          </Reveal>


          {/* =======================================================
              MOBILE / TABLET
          ======================================================= */}

          <Reveal>
            <div className="relative lg:hidden">

              {/* Vertical connecting line */}

              <div
                className="pointer-events-none absolute left-[27px] top-7 bottom-7 w-px bg-[#D9CFDF]"
                aria-hidden="true"
              />

              <div className="relative space-y-1">

                {values.map((item, index) => {
                  const isPurple = item.colour === "purple";

                  return (
                    <div
                      key={`${item.letter}-${index}`}
                      className="relative flex items-center gap-5 py-3"
                    >

                      {/* LETTER */}

                      <div
                        className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white shadow-[0_8px_20px_rgba(40,30,50,0.10)] ${
                          isPurple
                            ? "bg-[#572692]"
                            : "bg-[#7BA34A]"
                        }`}
                      >
                        {item.letter}
                      </div>


                      {/* MEANING */}

                      <div className="min-w-0">

                        <p
                          className={`text-[11px] font-bold uppercase tracking-[0.25em] ${
                            isPurple
                              ? "text-[#572692]"
                              : "text-[#67962F]"
                          }`}
                        >
                          {item.word}
                        </p>

                        <p className="mt-1 text-[15px] leading-6 text-[#625E65] sm:text-base sm:leading-7">
                          {item.meaning}
                        </p>

                      </div>

                    </div>
                  );
                })}

              </div>

            </div>
          </Reveal>

        </div>


        {/* =========================================================
            EXPLANATION
        ========================================================= */}

        <Reveal>
          <div className="mx-auto mt-8 max-w-4xl sm:mt-10">

            <div className="rounded-[1.5rem] bg-[#F1EAF5] px-5 py-5 sm:px-8 sm:py-6">

              <div className="flex items-start gap-4">

                {/* PERSON ICON */}

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#572692] text-white">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="8"
                      r="3.2"
                    />

                    <path
                      d="M5.5 20c.8-3.8 3-6 6.5-6s5.7 2.2 6.5 6"
                      strokeLinecap="round"
                    />
                  </svg>

                </div>


                {/* TEXT */}

                <p className="text-sm leading-6 text-[#514C55] sm:text-base sm:leading-7">

                  <span className="font-bold text-[#572692]">
                    AINIM
                  </span>{" "}
                  is more than a name. It represents the way we approach
                  support: understanding the whole person and building support
                  around what matters to them.

                </p>

              </div>

            </div>

          </div>
        </Reveal>


        {/* =========================================================
            CLOSING STATEMENT
        ========================================================= */}

        <Reveal>
          <div className="mx-auto mt-8 max-w-3xl text-center sm:mt-10">

            <p className="text-lg leading-7 tracking-[-0.02em] text-[#514C55] sm:text-xl sm:leading-8">

              Because support should never define the person.

              <br />

              <span className="font-bold text-[#572692]">
                The person should define the support.
              </span>

            </p>

          </div>
        </Reveal>

      </Container>

    </section>
  );
}