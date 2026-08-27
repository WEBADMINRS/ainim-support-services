import philosophyLeaves from "../../assets/ainim-philosophy-leaves.svg";
import Container from "../layout/Container";

function BotanicalAccent() {
  return (
    <svg
      viewBox="0 0 120 190"
      fill="none"
      className="h-44 w-28"
      aria-hidden="true"
    >
      <path
        d="M24 190C25 142 38 86 77 28"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <ellipse
        cx="28"
        cy="143"
        rx="13"
        ry="31"
        transform="rotate(-42 28 143)"
        fill="currentColor"
        opacity="0.55"
      />

      <ellipse
        cx="41"
        cy="111"
        rx="13"
        ry="31"
        transform="rotate(38 41 111)"
        fill="currentColor"
        opacity="0.65"
      />

      <ellipse
        cx="55"
        cy="79"
        rx="13"
        ry="31"
        transform="rotate(-42 55 79)"
        fill="currentColor"
        opacity="0.55"
      />

      <ellipse
        cx="70"
        cy="49"
        rx="11"
        ry="27"
        transform="rotate(35 70 49)"
        fill="currentColor"
        opacity="0.7"
      />
    </svg>
  );
}

export default function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9FA] py-14 sm:py-18 lg:py-20">

      {/* LARGE ORGANIC BACKGROUND FORMS */}
      <div
        className="pointer-events-none absolute -left-[180px] top-[8%] h-[620px] w-[430px] rotate-[-12deg] rounded-[48%_52%_58%_42%/45%_50%_50%_55%] bg-[#EEE3F3] opacity-75"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -left-[100px] bottom-[-100px] h-[380px] w-[320px] rotate-[18deg] rounded-[55%_45%_45%_55%] bg-[#E4D4EC] opacity-45"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-[-180px] top-[18%] h-[520px] w-[360px] rotate-[16deg] rounded-[50%_50%_42%_58%] bg-[#EEF5DE] opacity-50"
        aria-hidden="true"
      />

      {/* LEFT BOTANICAL SILHOUETTE */}
      <img
        src={philosophyLeaves}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[-8px] top-[10%] z-0 hidden w-[190px] opacity-75 sm:block lg:w-[220px]"
      />

      {/* SMALL FLOATING ORGANIC DETAILS */}
      <div
        className="pointer-events-none absolute left-[18%] top-[18%] hidden h-10 w-16 rotate-[-25deg] rounded-[70%_30%_70%_30%] bg-[#D9C4E5] opacity-50 sm:block"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-[7%] top-[10%] hidden h-12 w-20 rotate-[25deg] rounded-[30%_70%_30%_70%] bg-[#BFD395] opacity-40 sm:block"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="relative grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

          {/* LEFT CONTENT */}
          <div className="relative z-10">

            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#7BA34A] sm:text-sm">
              OUR PHILOSOPHY
            </p>

            <h2 className="mt-4 max-w-xl text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4rem]">
              All I Need
              <br />
              <span className="text-[#572692]">Is Me.</span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-7 text-[#514C55] sm:text-lg sm:leading-8">
              At AINIM, we believe your support starts with the individual.
              <span className="font-semibold text-[#3F2370]">
                {" "}When we focus on you, your strengths, your choices and your goals,
              </span>{" "}
              anything is possible.
            </p>

            {/* AINIM VALUES */}
            <div className="mt-8 max-w-xl space-y-1 sm:mt-9 sm:space-y-2">

              <div className="group flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-all duration-300 hover:translate-x-1 hover:bg-white/60 sm:px-3 sm:py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#572692] text-sm font-bold text-white shadow-[0_10px_24px_rgba(87,38,146,0.16)] transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                  A
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#29272D] sm:text-base">
                    All
                  </h3>
                  <p className="mt-0.5 text-sm leading-5 text-[#625E65] sm:text-base sm:leading-6">
                    You are whole and valued.
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-all duration-300 hover:translate-x-1 hover:bg-white/60 sm:px-3 sm:py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7BA34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(123,163,74,0.16)] transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                  I
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#29272D] sm:text-base">
                    I
                  </h3>
                  <p className="mt-0.5 text-sm leading-5 text-[#625E65] sm:text-base sm:leading-6">
                    Your voice matters.
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-all duration-300 hover:translate-x-1 hover:bg-white/60 sm:px-3 sm:py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#572692] text-sm font-bold text-white shadow-[0_10px_24px_rgba(87,38,146,0.16)] transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                  N
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#29272D] sm:text-base">
                    Need
                  </h3>
                  <p className="mt-0.5 text-sm leading-5 text-[#625E65] sm:text-base sm:leading-6">
                    We understand what matters to you.
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-all duration-300 hover:translate-x-1 hover:bg-white/60 sm:px-3 sm:py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#7BA34A] text-sm font-bold text-white shadow-[0_10px_24px_rgba(123,163,74,0.16)] transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                  I
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#29272D] sm:text-base">
                    Is
                  </h3>
                  <p className="mt-0.5 text-sm leading-5 text-[#625E65] sm:text-base sm:leading-6">
                    We turn understanding into action.
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-4 rounded-2xl px-2 py-2.5 transition-all duration-300 hover:translate-x-1 hover:bg-white/60 sm:px-3 sm:py-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#572692] text-sm font-bold text-white shadow-[0_10px_24px_rgba(87,38,146,0.16)] transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                  M
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#29272D] sm:text-base">
                    Me
                  </h3>
                  <p className="mt-0.5 text-sm leading-5 text-[#625E65] sm:text-base sm:leading-6">
                    You are at the centre of everything we do.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT IMAGE COMPOSITION */}
          <div className="relative min-h-[390px] sm:min-h-[470px] lg:min-h-[520px]">

            {/* Large lavender organic backing */}
            <div
              className="pointer-events-none absolute
                -right-[17%] top-[4%]
                h-[91%] w-[108%]
                rotate-[3deg]
                rounded-[45%_55%_48%_52%/48%_42%_58%_52%]
                bg-[#D9C4E5]
                shadow-[0_30px_80px_rgba(87,38,146,0.08)]"
              aria-hidden="true"
            />

            {/* Secondary pale lavender layer */}
            <div
              className="pointer-events-none absolute
                -right-[5%] top-[10%]
                h-[84%] w-[101%]
                rotate-[-4deg]
                rounded-[52%_48%_55%_45%/44%_52%_48%_56%]
                bg-[#EEE3F3]"
              aria-hidden="true"
            />

            {/* Image */}
            <div
              className="
                relative z-10 mx-auto
                h-[370px] w-[94%]
                overflow-hidden
                rounded-[45%_55%_48%_52%/48%_42%_58%_52%]
                shadow-[0_25px_60px_rgba(60,35,80,0.12)]
                sm:h-[450px]
                sm:w-[92%]
                lg:ml-auto
                lg:mr-0
                lg:h-[510px]
                lg:w-[92%]
              "
            >
              <img
                src="/images/philosophy/ainim-philosophy.png"
                alt="AINIM Support Services participant enjoying time outdoors"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Green botanical accent */}
            <div
              className="pointer-events-none absolute bottom-[-5px] left-[2%] z-20 hidden text-[#9DBB69] sm:block"
              aria-hidden="true"
            >
              <BotanicalAccent />
            </div>

            {/* Small floating leaf */}
            <div
              className="pointer-events-none absolute bottom-[12%] right-[-2%] z-20 hidden h-12 w-20 rotate-[28deg] rounded-[70%_30%_70%_30%] bg-[#9DBB69] opacity-55 sm:block"
              aria-hidden="true"
            />

          </div>
        </div>
      </Container>

      {/* Bottom organic transition */}
      <div
        className="pointer-events-none absolute bottom-[-90px] left-1/2 h-[180px] w-[760px] -translate-x-1/2 rounded-[50%] bg-[#E9DDF0] opacity-45 blur-2xl"
        aria-hidden="true"
      />
    </section>
  );
}