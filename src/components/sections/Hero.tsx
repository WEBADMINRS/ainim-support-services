import { motion } from "framer-motion";
import heroImage from "../../assets/hero.png";
import Container from "../layout/Container";

const values = [
  {
    title: "Person Centred",
    text: "Your goals, your choices, your way.",
    colour: "purple",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8">
        <circle
          cx="22"
          cy="15"
          r="6"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M10 37c0-7 4.8-12 12-12s12 5 12 12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M32 22c1.2-2 3-3 5.2-3 3.1 0 5.3 2.2 5.3 5.1 0 4.2-4.3 5.7-7.3 9-3-3.3-7.3-4.8-7.3-9"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Quality Support",
    text: "Compassionate, reliable and professional.",
    colour: "green",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8">
        <path
          d="M24 30c-5.5-7-12-8.4-12-14.2C12 12.6 15.5 10 19 10c2.2 0 4 1.1 5 3 1-1.9 2.8-3 5-3 3.5 0 7 2.6 7 5.8C36 21.6 29.5 23 24 30Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 35c4-2.5 8.5-3 13-1.5 4.5 1.5 8.5 1.5 12 0 3.5-1.5 6.5-1 9 1.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Community Focused",
    text: "Building connections and belonging.",
    colour: "purple",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8">
        <circle
          cx="24"
          cy="14"
          r="5"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle
          cx="11"
          cy="20"
          r="4"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <circle
          cx="37"
          cy="20"
          r="4"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <path
          d="M15 36c0-6 3.8-10 9-10s9 4 9 10"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M4 35c0-5 2.7-8 7-8 2.1 0 3.8.7 5 2.1M44 35c0-5-2.7-8-7-8-2.1 0-3.8.7-5 2.1"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Safety First",
    text: "Your safety and wellbeing are our priority.",
    colour: "green",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8">
        <path
          d="M24 6 38 11v10c0 9-5.7 16.1-14 21-8.3-4.9-14-12-14-21V11l14-5Z"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="m17 24 5 5 10-11"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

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

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9FA]">

      {/* =========================================================
          SOFT BACKGROUND COLOUR
      ========================================================= */}

      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute -left-48 top-20 h-[500px] w-[500px] rounded-full bg-[#F0E6F6] opacity-70 blur-3xl" />

        <div className="absolute -right-48 top-[-100px] h-[520px] w-[520px] rounded-full bg-[#EEF4DD] opacity-70 blur-3xl" />
      </div>


      <Container>

        {/* =======================================================
            HERO GRID
        ======================================================= */}

        <div className="relative grid items-center lg:min-h-[650px] lg:grid-cols-[0.9fr_1.1fr]">

          {/* =====================================================
              FULL WIDTH LAVENDER WAVE
              IMPORTANT:
              This is attached to the ENTIRE GRID, not the image
              column. It therefore scales with the viewport.
          ===================================================== */}

          <div
            className="
              pointer-events-none
              absolute
              bottom-[-24px]
              left-1/2
              z-0
              h-[300px]
              w-screen
              -translate-x-1/2

              sm:h-[330px]

              lg:bottom-[-24px]
              lg:h-[400px]
            "
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 1600 500"
              preserveAspectRatio="none"
              className="block h-full w-full"
            >
              <path
                d="
                  M0 300
                  C180 225 360 185 560 220
                  C760 255 850 340 1050 320
                  C1250 300 1370 180 1600 105
                  L1600 500
                  L0 500
                  Z
                "
                fill="#D9C4E5"
              />
            </svg>
          </div>


          {/* =====================================================
              HERO COPY
          ===================================================== */}

          <motion.div
            className="relative z-20 py-16 sm:py-20 lg:py-24"
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#5D8B32] sm:text-sm">
              NDIS SUPPORT YOU CAN TRUST
            </p>

            <div className="mt-6">

              <h1 className="text-[2.65rem] font-bold leading-[1.02] tracking-[-0.045em] sm:text-5xl lg:text-[4.25rem]">
                Support that helps
                <br />
                you live life to
              </h1>


              {/* Decorative handwritten phrase */}

              <div className="relative mt-1 w-full max-w-[520px]">

                <img
                  src="/images/hero/ainim-hero-decorations.png"
                  alt="the fullest"
                  className="block h-auto w-[min(100%,520px)]"
                />

              </div>

            </div>


            <p className="mt-10 max-w-xl text-base leading-7 text-[#514C55] sm:text-lg sm:leading-8">
              We provide personalised NDIS support that promotes independence,
              inclusion and wellbeing. Our team walks alongside you every step
              of the way.
            </p>


            {/* DESKTOP BUTTONS */}

            <div className="mt-8 hidden flex-col gap-3 sm:flex-row lg:flex">

              <a
                href="#services"
                className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#572692] px-7 text-sm font-semibold text-white transition hover:bg-[#462078]"
              >
                Our Services
                <span className="ml-3 text-lg">→</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border-2 border-[#7A4CA8] bg-white/80 px-7 text-sm font-semibold text-[#572692] transition hover:bg-[#F5EFF8]"
              >
                Contact Us
                <span className="ml-3 text-lg">→</span>
              </a>

            </div>

          </motion.div>


          {/* =====================================================
              HERO IMAGE
          ===================================================== */}

          <div className="relative z-10 min-h-[320px] sm:min-h-[400px] lg:min-h-[650px]">

            <div
              className="
                relative
                min-h-[320px]
                overflow-hidden
                rounded-[2rem]

                sm:min-h-[400px]

                lg:min-h-[650px]
                lg:rounded-none
                lg:rounded-bl-[7rem]
                lg:rounded-tl-[5rem]
              "
            >

              <img
                src={heroImage}
                alt="AINIM Support Services providing personalised support"
                className="absolute inset-0 h-full w-full object-cover"
              />

            </div>

          </div>

        </div>


        {/* =======================================================
            MOBILE HERO BUTTONS
        ======================================================= */}

        <div className="relative z-30 mt-5 flex flex-col gap-3 lg:hidden">

          <a
            href="#services"
            className="flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#572692] px-6 text-base font-semibold text-white shadow-[0_10px_25px_rgba(87,38,146,0.22)] transition hover:bg-[#462078]"
          >
            Our Services
            <span className="ml-3 text-lg">→</span>
          </a>

          <a
            href="#contact"
            className="flex min-h-14 w-full items-center justify-center rounded-2xl border-2 border-[#7A4CA8] bg-white px-6 text-base font-semibold text-[#572692] shadow-[0_6px_18px_rgba(87,38,146,0.08)] transition hover:bg-[#F5EFF8]"
          >
            Contact Us
            <span className="ml-3 text-lg">→</span>
          </a>

        </div>

      </Container>


      {/* =========================================================
          BOTANICAL DECORATION
      ========================================================= */}

      <div
        className="pointer-events-none absolute bottom-[-12px] left-[-8px] hidden text-[#9DBB69] sm:block"
        aria-hidden="true"
      >
        <BotanicalAccent />
      </div>


      {/* =========================================================
          VALUES BAR
      ========================================================= */}

      <Container className="relative z-30">

        <div className="relative -mb-8 mt-6 overflow-hidden rounded-[2rem] border border-white/80 bg-white/95 shadow-[0_20px_60px_rgba(60,35,80,0.12)] backdrop-blur sm:-mb-20 sm:-mt-10">

          <div className="grid grid-cols-2 lg:grid-cols-4">

            {values.map((value, index) => (

              <div
                key={value.title}
                className={`
                  flex
                  flex-col
                  items-center
                  gap-3
                  px-4
                  py-6
                  text-center

                  sm:px-6
                  sm:py-7

                  lg:flex-row
                  lg:items-center
                  lg:gap-4
                  lg:px-7
                  lg:text-left

                  ${
                    index !== values.length - 1
                      ? "border-b border-[#E8E1EA]"
                      : ""
                  }

                  ${
                    index % 2 === 0
                      ? "border-r border-[#E8E1EA] lg:border-r"
                      : ""
                  }

                  lg:border-b-0

                  max-sm:border-r-0
                `}
              >

                <div
                  className={`
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full

                    ${
                      value.colour === "purple"
                        ? "bg-[#F0E7F6] text-[#6D3B99]"
                        : "bg-[#EEF5DE] text-[#67962F]"
                    }
                  `}
                >
                  {value.icon}
                </div>


                <div>

                  <h2 className="text-sm font-bold text-[#29272D]">
                    {value.title}
                  </h2>

                  <p className="mt-1 text-xs leading-5 text-[#625E65] sm:text-sm">
                    {value.text}
                  </p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </Container>


      {/* =========================================================
          BOTTOM BREATHING SPACE
      ========================================================= */}

      <div className="h-24 bg-[#FFF9FA]" />

    </section>
  );
}