import Container from "../components/layout/Container";
import aboutHero from "../assets/about/ainim-about-hero.png";
import lavenderBlob from "../assets/about/lavender-blob.png";
import aboutCommitment from "../assets/about/about-commitment.png";
import Reveal from "../components/Reveal";


export default function About() {
  return (
    <main className="bg-[#FFF9FA]">

      {/* =========================================================
          01. ABOUT HERO
      ========================================================= */}
      {/* =========================================================
          01. HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#FFF9FA]">

        {/* Soft lavender shape */}
        <div
          className="pointer-events-none absolute right-[-180px] top-[-220px] h-[700px] w-[700px] rounded-full bg-[#E9DDF0]/55 lg:h-[900px] lg:w-[900px]"
          aria-hidden="true"
        />

        <Container className="relative z-10">

          <Reveal>
            <div className="relative lg:min-h-[820px]">

              {/* TEXT */}
              <div className="relative z-20 flex min-h-[680px] items-center lg:min-h-[820px]">

                <div className="max-w-[560px] pb-10 lg:pb-16">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                    ABOUT AINIM
                  </p>

                  <h1 className="mt-6 max-w-[560px] text-5xl font-bold leading-[0.9] tracking-[-0.065em] text-[#3F2370] sm:text-6xl lg:text-[5.25rem]">
                    Support that
                    <br />
                    <span className="text-[#572692]">
                      sees the person.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-[500px] text-lg leading-8 text-[#625E65] sm:text-xl sm:leading-9">
                    At AINIM Support Services, we believe support starts with
                    understanding the person behind the plan.
                  </p>

                  <p className="mt-5 max-w-[500px] text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                    Our approach is centred around listening to what matters to
                    you, understanding your goals and working alongside you to
                    support the life you want to live.
                  </p>

                </div>

              </div>


              {/* IMAGE */}
              <div
                className="absolute right-[-12%] top-0 hidden h-full w-[66%] lg:block"
                aria-hidden="true"
              >

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    borderRadius: "58% 0 0 42% / 38% 0 0 62%",
                  }}
                >
                  <img
                    src={aboutHero}
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />
                </div>

              </div>

            </div>
          </Reveal>

        </Container>


        {/* MOBILE IMAGE */}
        <Reveal>
          <div className="relative -mt-30 h-[420px] overflow-hidden sm:h-[500px] lg:hidden">

            <img
              src={aboutHero}
              alt="Person receiving personalised support"
              className="h-full w-full object-cover"
            />

          </div>
        </Reveal>

      </section>


      {/* =========================================================
          02. WHO WE ARE
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#FFF9FA] py-6 sm:py-24 lg:py-28">

        <div
          className="pointer-events-none absolute -right-44 top-[-150px] h-[430px] w-[430px] rounded-full bg-[#EEF5DE]/55"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -left-48 bottom-[-230px] h-[460px] w-[460px] rounded-full bg-[#E9DDF0]/45"
          aria-hidden="true"
        />

        <Container className="relative z-10">

          {/* INTRO */}
          <Reveal>
            <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-24">

              {/* LEFT */}
              <div className="max-w-3xl">

                <p className="max-w-2xl text-lg leading-8 text-[#57525C] sm:text-xl sm:leading-9">
                  At AINIM, we believe meaningful support starts with understanding the person, not simply responding to their plan.
                </p>

                <p className="mt-8 max-w-2xl text-[1rem] leading-7 text-[#77717A] sm:text-[1.05rem] sm:leading-8">
                  We understand that no two people have the same goals, circumstances or priorities. That is why we take the time to listen, understand what matters to you and work alongside you in a way that respects your choices and individuality.
                </p>

                <p className="mt-7 max-w-2xl text-[1rem] leading-7 text-[#77717A] sm:text-[1.05rem] sm:leading-8">
                  Our role is not to tell you what your life should look like. It is to provide the right support, connection and encouragement to help you move towards the life you want.
                </p>

              </div>


              {/* RIGHT */}
              <div className="mt-10 border-t border-[#DED5E2] pt-8 lg:mt-0 lg:border-t-0 lg:pt-1">

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  WHO WE ARE
                </p>

                <h2 className="mt-5 max-w-lg text-5xl font-bold leading-[0.9] tracking-[-0.06em] text-[#3F2370] sm:text-6xl lg:text-[5rem]">
                  Support built
                  <br />
                  around <span className="text-[#572692]">you.</span>
                </h2>

              </div>

            </div>
          </Reveal>


          {/* PRINCIPLES */}

          <Reveal>
            <div className="mt-16 border-t border-[#DED5E2] sm:mt-20 lg:mt-24">

              <div className="grid lg:grid-cols-3">

                {/* 01 */}
                <div className="border-b border-[#DED5E2] py-8 lg:border-b-0 lg:border-r lg:pr-12 lg:py-10">

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDE2F2] text-[#572692]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="8" r="3" />
                      <path d="M5 20c.8-3.5 3.2-5.5 7-5.5s6.2 2 7 5.5" />
                    </svg>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                    Person centred
                  </h3>

                  <p className="mt-4 max-w-sm text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                    Your goals, choices and priorities guide the support we provide.
                  </p>

                </div>


                {/* 02 */}
                <div className="border-b border-[#DED5E2] py-8 lg:border-b-0 lg:border-r lg:px-12 lg:py-10">

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF5DE] text-[#67962F]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 8v8M8 12h8" />
                    </svg>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                    Individual
                  </h3>

                  <p className="mt-4 max-w-sm text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                    We recognise that everyone has different needs, circumstances
                    and goals.
                  </p>

                </div>


                {/* 03 */}
                <div className="py-8 lg:pl-12 lg:py-10">

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDE2F2] text-[#572692]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="8" r="3" />
                      <circle cx="16" cy="10" r="2.5" />
                      <path d="M3.5 19c.6-3.2 2.5-5 5.5-5s4.9 1.8 5.5 5" />
                      <path d="M14 15c2.5.2 4.2 1.5 4.8 4" />
                    </svg>
                  </div>

                  <h3 className="mt-5 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                    Collaborative
                  </h3>

                  <p className="mt-4 max-w-sm text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                    We work alongside you and the people who support your journey.
                  </p>

                </div>

              </div>

            </div>
          </Reveal>

        </Container>

      </section>


      {/* =========================================================
          03. OUR APPROACH
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#F1EAF5] py-16 sm:py-20 lg:py-24">

        <Container>

          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

              {/* LEFT */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A]">
                  OUR APPROACH
                </p>

                <h2 className="mt-4 max-w-md text-4xl font-bold leading-[0.92] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Support that
                  <br />
                  <span className="text-[#572692]">
                    moves with you.
                  </span>
                </h2>
              </div>


              {/* RIGHT */}
              <div>

                <p className="max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                  Good support starts with understanding. We take the time to
                  understand where you are, what matters to you and where you want
                  to go.
                </p>

                <div className="mt-10 grid gap-0 border-t border-[#D7C9DF]">

                  {/* 01 */}
                  <div className="grid gap-4 border-b border-[#D7C9DF] py-6 sm:grid-cols-[70px_0.7fr_1fr] sm:items-center">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE2F2] text-[#572692]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4 13.5a8 8 0 1 1 15.3 3.3M4 13.5V11a8 8 0 0 1 16 0v2.5M7 13v3a2 2 0 0 0 2 2h1M17 13v3a2 2 0 0 1-2 2h-1"
                        />
                      </svg>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.025em] text-[#29272D]">
                      We listen.
                    </h3>

                    <p className="text-sm leading-6 text-[#625E65]">
                      We take the time to understand your experiences, priorities
                      and goals.
                    </p>

                  </div>

                  {/* 02 */}
                  <div className="grid gap-4 border-b border-[#D7C9DF] py-6 sm:grid-cols-[70px_0.7fr_1fr] sm:items-center">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF5DE] text-[#67962F]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"
                        />
                        <circle cx="12" cy="12" r="2.5" />
                      </svg>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.025em] text-[#29272D]">
                      We understand.
                    </h3>

                    <p className="text-sm leading-6 text-[#625E65]">
                      We consider the bigger picture and the people, circumstances
                      and supports around you.
                    </p>

                  </div>

                  {/* 03 */}
                  <div className="grid gap-4 py-6 sm:grid-cols-[70px_0.7fr_1fr] sm:items-center">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDE2F2] text-[#572692]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 12h13M13 6l6 6-6 6"
                        />
                      </svg>
                    </div>

                    <h3 className="text-xl font-bold tracking-[-0.025em] text-[#29272D]">
                      We move forward.
                    </h3>

                    <p className="text-sm leading-6 text-[#625E65]">
                      We turn understanding into practical next steps that reflect
                      the direction you want your life to take.
                    </p>

                  </div>

                </div>

              </div>

            </div>
          </Reveal>

        </Container>
      </section>


      {/* =========================================================
          04. OUR PHILOSOPHY
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#FFF9FA] py-24 sm:py-28 lg:py-36">

        {/* Soft organic background */}
        <div
          className="pointer-events-none absolute -right-48 top-[-140px] h-[500px] w-[500px] rounded-full bg-[#EEF5DE]/60"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -left-56 bottom-[-220px] h-[480px] w-[480px] rounded-full bg-[#E9DDF0]/45"
          aria-hidden="true"
        />

        <Container className="relative z-10">

          <Reveal>
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-24">

              {/* LEFT: CORE PHILOSOPHY */}
              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  OUR PHILOSOPHY
                </p>

                <h2 className="mt-6 max-w-xl text-6xl font-bold leading-[0.84] tracking-[-0.065em] text-[#3F2370] sm:text-7xl lg:text-[7rem]">
                  All I Need
                  <br />
                  <span className="text-[#572692]">
                    Is Me.
                  </span>
                </h2>

              </div>


              {/* RIGHT: MEANING */}
              <div className="max-w-2xl lg:pt-12">

                <h3 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-[#29272D] sm:text-3xl">
                  The person is never secondary to the support.
                </h3>

                <p className="mt-7 text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                  You are more than your NDIS plan, your support needs or the
                  circumstances that brought you here.
                </p>

                <p className="mt-6 text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                  Your voice, your choices, your strengths, your relationships,
                  your interests and your goals all form part of who you are.
                </p>

                <p className="mt-6 text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                  That is why our approach is not about fitting a person into a
                  service. It is about understanding the person first and building
                  support around them.
                </p>

                {/* Closing statement */}
                <div className="mt-10 border-l-4 border-[#7BA34A] pl-6">

                  <p className="text-xl font-bold leading-tight tracking-[-0.025em] text-[#572692] sm:text-2xl">
                    Support should fit around your life,
                    <br className="hidden sm:block" />
                    not the other way around.
                  </p>

                </div>

              </div>

            </div>
          </Reveal>

        </Container>
      </section>


      {/* =========================================================
          05. WHAT YOU CAN EXPECT
      ========================================================= */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-28">

        <Container>

          {/* HEADER */}
          <Reveal>
            <div className="grid items-end gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

              {/* LEFT */}
              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  WHAT YOU CAN EXPECT
                </p>

                <h2 className="mt-5 max-w-lg text-5xl font-bold leading-[0.9] tracking-[-0.06em] text-[#3F2370] sm:text-6xl lg:text-[5.25rem]">
                  What support
                  <br />
                  should feel like
                  <br />
                  <span className="text-[#572692]">

                  </span>
                </h2>

              </div>


              {/* INTRO */}
              <div className="pb-2 lg:pb-4 lg:pl-27">

                <p className="max-w-2xl text-lg leading-8 text-[#625E65] sm:text-xl sm:leading-9">
                  From your first conversation with us, you should feel listened to,
                  respected and involved in the direction your support takes.
                </p>

              </div>

            </div>
          </Reveal>


          {/* EXPECTATIONS */}
          <Reveal>
            <div className="mt-16 border-t border-[#DED5E2] sm:mt-20">

              {/* 01 */}
              <div className="grid items-center gap-6 border-b border-[#DED5E2] py-8 sm:grid-cols-[90px_0.8fr_1fr] sm:gap-10 sm:py-10 lg:grid-cols-[120px_0.8fr_1fr] lg:gap-14">

                <span className="text-5xl font-bold leading-none tracking-[-0.06em] text-[#E9DDF0] sm:text-6xl lg:text-7xl">
                  01
                </span>

                <h3 className="text-2xl font-bold leading-tight tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                  To be heard.
                </h3>

                <p className="max-w-xl text-base leading-7 text-[#625E65] sm:text-base sm:leading-7">
                  Your perspective matters. We take the time to understand your
                  experiences, preferences, priorities and what matters most to you.
                </p>

              </div>


              {/* 02 */}
              <div className="grid items-center gap-6 border-b border-[#DED5E2] py-8 sm:grid-cols-[90px_0.8fr_1fr] sm:gap-10 sm:py-10 lg:grid-cols-[120px_0.8fr_1fr] lg:gap-14">

                <span className="text-5xl font-bold leading-none tracking-[-0.06em] text-[#EEF5DE] sm:text-6xl lg:text-7xl">
                  02
                </span>

                <h3 className="text-2xl font-bold leading-tight tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                  To have choice.
                </h3>

                <p className="max-w-xl text-base leading-7 text-[#625E65] sm:text-base sm:leading-7">
                  We respect your right to make informed decisions about your support
                  and the direction you want your life to take.
                </p>

              </div>


              {/* 03 */}
              <div className="grid items-center gap-6 border-b border-[#DED5E2] py-8 sm:grid-cols-[90px_0.8fr_1fr] sm:gap-10 sm:py-10 lg:grid-cols-[120px_0.8fr_1fr] lg:gap-14">

                <span className="text-5xl font-bold leading-none tracking-[-0.06em] text-[#E9DDF0] sm:text-6xl lg:text-7xl">
                  03
                </span>

                <h3 className="text-2xl font-bold leading-tight tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                  To be respected.
                </h3>

                <p className="max-w-xl text-base leading-7 text-[#625E65] sm:text-base sm:leading-7">
                  We recognise your individuality, dignity, strengths and right to
                  be treated with respect throughout your support journey.
                </p>

              </div>


              {/* 04 */}
              <div className="grid items-center gap-6 border-b border-[#DED5E2] py-8 sm:grid-cols-[90px_0.8fr_1fr] sm:gap-10 sm:py-10 lg:grid-cols-[120px_0.8fr_1fr] lg:gap-14">

                <span className="text-5xl font-bold leading-none tracking-[-0.06em] text-[#EEF5DE] sm:text-6xl lg:text-7xl">
                  04
                </span>

                <h3 className="text-2xl font-bold leading-tight tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                  To move forward.
                </h3>

                <p className="max-w-xl text-base leading-7 text-[#625E65] sm:text-base sm:leading-7">
                  We work towards practical next steps that reflect your goals,
                  circumstances and the direction you want to take.
                </p>

              </div>

            </div>
          </Reveal>


          {/* CLOSING STATEMENT */}
          <Reveal>
            <div className="mt-14 border-t border-[#DED5E2] pt-10 sm:mt-16 sm:pt-12">

              <div className="flex justify-end">

                <p className="max-w-3xl text-right text-xl font-medium leading-8 tracking-[-0.02em] text-[#514C55] sm:text-2xl sm:leading-9">
                  The aim is simple:{" "}
                  <span className="font-bold text-[#572692]">
                    support that feels like it belongs to you.
                  </span>
                </p>

              </div>

            </div>
          </Reveal>

        </Container>

      </section>


      {/* =========================================================
          06. OUR COMMITMENT
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#FFF9FA] pt-16 pb-6 sm:pt-20 sm:pb-8 lg:py-24">

        <div
          className="pointer-events-none absolute -left-40 top-[-100px] h-[380px] w-[380px] rounded-full bg-[#E9DDF0]/55"
          aria-hidden="true"
        />

        <Container className="relative z-10">

          <Reveal>
            <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">

              {/* CONTENT */}
              <div className="max-w-xl">

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  OUR COMMITMENT
                </p>

                <h2 className="mt-5 text-4xl font-bold leading-[0.96] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Creating support
                  <br />
                  that feels
                  <br />
                  <span className="text-[#572692]">
                    meaningful.
                  </span>
                </h2>

                <p className="mt-7 text-lg leading-8 text-[#514C55]">
                  We believe meaningful support is built through understanding,
                  consistency and genuine collaboration.
                </p>

                <p className="mt-5 text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                  Our commitment is to keep the person at the centre of the
                  conversation and work towards support that makes sense within
                  their life.
                </p>

                <div className="mt-10 space-y-5">

                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDE2F2] text-sm font-bold text-[#572692]">
                      ✓
                    </span>

                    <p className="text-lg font-semibold leading-7 text-[#514C55] sm:text-xl">
                      Personalised support
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EEF5DE] text-sm font-bold text-[#67962F]">
                      ✓
                    </span>

                    <p className="text-lg font-semibold leading-7 text-[#514C55] sm:text-xl">
                      Goal focused support
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDE2F2] text-sm font-bold text-[#572692]">
                      ✓
                    </span>

                    <p className="text-lg font-semibold leading-7 text-[#514C55] sm:text-xl">
                      Practical and collaborative approach
                    </p>
                  </div>

                </div>

              </div>


              {/* COMMITMENT IMAGE - DESKTOP ONLY */}
              <div
                className="absolute right-[-8%] top-0 hidden h-full w-[52%] lg:block"
                aria-hidden="true"
              >
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{
                    borderRadius: "58% 0 0 42% / 38% 0 0 62%",
                  }}
                >
                  <img
                    src={aboutCommitment}
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>



            </div>
          </Reveal>

        </Container>
        {/* COMMITMENT IMAGE - MOBILE ONLY */}
<Reveal>
  <div className="relative mt-8 h-[420px] w-full overflow-hidden sm:mt-10 sm:h-[500px] lg:hidden">
    <img
      src={aboutCommitment}
      alt=""
      className="h-full w-full object-cover object-center"
    />
  </div>
</Reveal>
      </section>


      {/* =========================================================
    07. CTA
========================================================= */}
<section className="relative overflow-hidden bg-[#572692] py-16 sm:py-20 lg:py-24">

  <div
    className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-white/[0.08]"
    aria-hidden="true"
  />

  <div
    className="pointer-events-none absolute -bottom-48 left-[30%] h-[500px] w-[500px] rounded-full bg-[#7BA34A]/[0.16]"
    aria-hidden="true"
  />

  <Container>

    <Reveal>
      <div className="relative z-10">

        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-20">

          <div className="max-w-3xl">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D8E9AE] sm:text-sm">
              LET'S TALK
            </p>

            <h2 className="mt-5 text-4xl font-bold leading-[0.92] tracking-[-0.055em] text-white sm:text-5xl lg:text-[5rem]">
              Support starts
              <br />
              with a conversation.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              If you are looking for support or want to understand your
              options, get in touch with our team.
            </p>

          </div>

          <div className="lg:pb-2">

            <a
              href="/contact"
              className="group inline-flex min-h-14 items-center justify-center rounded-full bg-white px-8 text-base font-bold text-[#572692] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-10"
            >
              Talk to us
              <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

          </div>

        </div>

        <div className="mt-12 h-px w-full bg-white/15" />

        <p className="mt-6 text-sm text-white/50">
          AINIM Support Services
        </p>

      </div>
    </Reveal>

  </Container>

</section>
    </main>
  );
}