import Container from "../../components/layout/Container";
import psychosocialRecoveryCoachHero from "../../assets/services/psychosocial-recovery-coach-hero.png";
import Reveal from "../../components/Reveal";

export default function PsychosocialRecoveryCoaching() {
  return (
    <main className="bg-[#FFF9FA]">

      {/* =========================================================
          01. HERO
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA]">

        <Reveal>

          {/* Soft lavender shape */}
          <div
            className="pointer-events-none absolute right-[-180px] top-[-220px] h-[700px] w-[700px] rounded-full bg-[#E9DDF0]/55 lg:h-[900px] lg:w-[900px]"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="relative min-h-[680px] lg:min-h-[820px]">

              {/* TEXT */}
              <div className="relative z-20 flex min-h-[680px] items-center lg:min-h-[820px]">

                <div className="max-w-[560px] pb-10 lg:pb-16">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                    PSYCHOSOCIAL RECOVERY COACHING
                  </p>

                  <h1 className="mt-6 max-w-[560px] text-5xl font-bold leading-[0.9] tracking-[-0.065em] text-[#3F2370] sm:text-6xl lg:text-[5.25rem]">
                    Support that
                    <br />
                    helps you build
                    <br />
                    confidence and
                    <br />
                    <span className="text-[#572692]">
                      move forward.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-[500px] text-lg leading-8 text-[#625E65] sm:text-xl sm:leading-9">
                    Psychosocial Recovery Coaching can provide practical,
                    person-centred support to help you build confidence,
                    strengthen independence and work towards your recovery goals.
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
                    src={psychosocialRecoveryCoachHero}
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />

                </div>

              </div>

            </div>

          </Container>


          {/* MOBILE IMAGE */}
          <div className="relative -mt-30 h-[420px] overflow-hidden sm:h-[500px] lg:hidden">

            <img
              src={psychosocialRecoveryCoachHero}
              alt="Psychosocial Recovery Coaching"
              className="h-full w-full object-cover"
            />

          </div>

        </Reveal>

      </section>


      {/* =========================================================
          02. WHAT IT IS
      ========================================================= */}

      <section className="bg-[#F1EAF5] py-20 sm:py-24 lg:py-28">

        <Reveal>

          <Container>

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-24">

              {/* LEFT */}
              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  UNDERSTANDING PSYCHOSOCIAL RECOVERY COACHING
                </p>

                <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Recovery is
                  <br />
                  not about
                  <br />
                  <span className="text-[#572692]">
                    doing it alone.
                  </span>
                </h2>

              </div>


              {/* RIGHT */}
              <div className="border-l border-[#D7C9DF] pl-7 sm:pl-10 lg:pl-12">

                <div className="max-w-2xl">

                  <p className="text-lg font-medium leading-8 tracking-[-0.015em] text-[#514C55] sm:text-xl sm:leading-9">
                    Everyone's recovery journey is different. Sometimes having
                    the right person alongside you can make it easier to build
                    confidence, understand your options and work towards the
                    things that matter to you.
                  </p>

                  <p className="mt-7 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                    Psychosocial Recovery Coaching focuses on your strengths,
                    goals and lived experience. We work alongside you to develop
                    practical strategies, build skills and strengthen your
                    confidence in managing everyday challenges.
                  </p>

                  <p className="mt-6 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                    Your recovery is personal to you. Our role is to support
                    your choices, encourage your independence and help you take
                    steps towards the life you want to build.
                  </p>

                </div>

              </div>

            </div>

          </Container>

        </Reveal>

      </section>


      {/* =========================================================
          03. HOW WE CAN HELP
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-32">

        <Reveal>

          {/* Soft background shapes */}
          <div
            className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#F1EAF5]/70"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-48 bottom-[-180px] h-[600px] w-[600px] rounded-full border border-[#E5DCE9]"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            {/* INTRO */}
            <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-24">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  HOW WE CAN HELP
                </p>

                <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Practical
                  <br />
                  support for
                  <br />
                  <span className="text-[#572692]">
                    your recovery.
                  </span>
                </h2>

              </div>

              <div className="max-w-2xl lg:ml-auto lg:pb-2">

                <p className="text-lg leading-8 text-[#514C55] sm:translate-x-6 sm:text-xl sm:leading-9">
                  Recovery can involve small steps, new routines, difficult
                  decisions and changes over time. We work alongside you to
                  turn your goals into practical next steps.
                </p>

              </div>

            </div>


            {/* HELP PATHWAY */}
            <div className="relative mt-14 lg:mt-20">

              {/* Connecting line */}
              <div
                className="pointer-events-none absolute left-[2rem] top-8 hidden h-[calc(100%-4rem)] w-px bg-[#D9CCDF] lg:block"
                aria-hidden="true"
              />

              <div className="space-y-5">


                {/* 01 */}
                <div className="group relative rounded-[2rem] border border-[#E4DCE7] bg-white p-6 shadow-[0_15px_45px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C4DE] hover:shadow-[0_20px_55px_rgba(63,35,112,0.08)] sm:p-8 lg:pl-24">

                  <div className="absolute left-6 top-8 hidden h-10 w-10 items-center justify-center rounded-full bg-[#F1EAF5] text-sm font-bold text-[#572692] lg:flex">
                    01
                  </div>

                  <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10">

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A095A7]">
                        BUILD CONFIDENCE
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Strengthen your confidence
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can work with you to recognise your strengths, build
                      confidence and develop greater trust in your own ability
                      to manage challenges.
                    </p>

                  </div>

                </div>


                {/* 02 */}
                <div className="group relative rounded-[2rem] border border-[#E4DCE7] bg-white p-6 shadow-[0_15px_45px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C4DE] hover:shadow-[0_20px_55px_rgba(63,35,112,0.08)] sm:p-8 lg:pl-24">

                  <div className="absolute left-6 top-8 hidden h-10 w-10 items-center justify-center rounded-full bg-[#F1EAF5] text-sm font-bold text-[#572692] lg:flex">
                    02
                  </div>

                  <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10">

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A095A7]">
                        WORK TOWARDS YOUR GOALS
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Turn goals into steps
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can help break larger goals into practical steps that
                      feel manageable and meaningful to you.
                    </p>

                  </div>

                </div>


                {/* 03 */}
                <div className="group relative rounded-[2rem] border border-[#E4DCE7] bg-white p-6 shadow-[0_15px_45px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C4DE] hover:shadow-[0_20px_55px_rgba(63,35,112,0.08)] sm:p-8 lg:pl-24">

                  <div className="absolute left-6 top-8 hidden h-10 w-10 items-center justify-center rounded-full bg-[#E8F0D8] text-sm font-bold text-[#668C39] lg:flex">
                    03
                  </div>

                  <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10">

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A095A7]">
                        BUILD SKILLS
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Develop practical strategies
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can explore strategies and routines that may help you
                      manage everyday situations and work towards greater
                      independence.
                    </p>

                  </div>

                </div>


                {/* 04 */}
                <div className="group relative rounded-[2rem] border border-[#E4DCE7] bg-white p-6 shadow-[0_15px_45px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C4DE] hover:shadow-[0_20px_55px_rgba(63,35,112,0.08)] sm:p-8 lg:pl-24">

                  <div className="absolute left-6 top-8 hidden h-10 w-10 items-center justify-center rounded-full bg-[#F1EAF5] text-sm font-bold text-[#572692] lg:flex">
                    04
                  </div>

                  <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10">

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A095A7]">
                        KEEP MOVING
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Work through setbacks
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      When things do not go to plan, we can work through what
                      happened, look at your options and identify the next step.
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* CLOSING STATEMENT */}
            <div className="mt-10 flex items-center gap-4 rounded-[1.5rem] bg-[#572692] px-6 py-5 sm:px-8">

              <p className="text-base font-medium -translate-x-0 leading-7 text-white sm:text-lg lg:translate-x-25">
                Recovery looks different for everyone. Your goals, choices and
                pace remain at the centre of the support we provide.
              </p>

            </div>

          </Container>

        </Reveal>

      </section>


      {/* =========================================================
          04. WHAT YOU CAN EXPECT
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#F1EAF5] py-20 sm:py-24 lg:py-32">

        <Reveal>

          {/* Background decoration */}
          <div
            className="pointer-events-none absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full border border-[#D2C1DC]/70"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-10 top-20 h-[390px] w-[390px] rounded-full bg-white/30"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -bottom-52 left-[8%] h-[500px] w-[500px] rounded-full bg-[#E9DDF0]/60"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            {/* CENTRED INTRO */}
            <div className="mx-auto max-w-3xl text-center">

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                WHAT YOU CAN EXPECT
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.75rem]">
                Support built around
                <br />
                <span className="text-[#572692]">
                  your recovery.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-[#6F6874] sm:text-lg sm:leading-8">
                Your support should reflect your goals, strengths and
                circumstances, with space to work at a pace that feels right
                for you.
              </p>

            </div>


            {/* FEATURE CARDS */}
            <div className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20 lg:gap-7">


              {/* CARD 01 */}
              <div className="group rounded-[2rem] border border-[#DDD0E5] bg-white/75 p-7 shadow-[0_20px_60px_rgba(63,35,112,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:p-8">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1EAF5] text-[#572692]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <circle cx="9" cy="8" r="3" />
                    <circle cx="17" cy="9" r="2.5" />
                    <path d="M3.5 19c.7-3.2 2.6-5 5.5-5s4.8 1.8 5.5 5" />
                    <path d="M14.5 15c.8-.9 1.8-1.4 3-1.4 2 0 3.3 1.2 3.8 3.4" />
                  </svg>

                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#9A8FA2]">
                  YOUR SUPPORT
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Person-centred
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A]">
                  Your goals, strengths, preferences and lived experience
                  inform the way we work with you.
                </p>

              </div>


              {/* CARD 02 */}
              <div className="group rounded-[2rem] border border-[#DDD0E5] bg-white/75 p-7 shadow-[0_20px_60px_rgba(63,35,112,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:p-8">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F0D8] text-[#668C39]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <path d="M12 3v18" />
                    <path d="M5 9h14" />
                    <path d="M6 9l-3 5h6L6 9z" />
                    <path d="M18 9l-3 5h6l-3-5z" />
                  </svg>

                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#9A8FA2]">
                  YOUR CHOICES
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Choice and control
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A]">
                  You remain involved in decisions about your support and the
                  direction you want your recovery to take.
                </p>

              </div>


              {/* CARD 03 */}
              <div className="group rounded-[2rem] border border-[#DDD0E5] bg-white/75 p-7 shadow-[0_20px_60px_rgba(63,35,112,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:p-8">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F1EAF5] text-[#572692]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8.5" />
                    <path d="M12 7v5l3 2" />
                    <path d="M17.5 5.5l1.5-1.5" />
                    <path d="M6.5 5.5L5 4" />
                  </svg>

                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#9A8FA2]">
                  YOUR PACE
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Practical and flexible
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A]">
                  We focus on practical steps that fit your circumstances,
                  priorities and current capacity.
                </p>

              </div>

            </div>

          </Container>

        </Reveal>

      </section>


      {/* =========================================================
          05. WHO THIS SERVICE MAY SUIT
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-28">

        <Reveal>

          <div
            className="pointer-events-none absolute -right-32 top-[-160px] h-[520px] w-[520px] rounded-full border border-[#DDE7C7]"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute right-[-20px] top-[-60px] h-[380px] w-[380px] rounded-full bg-[#F0F5E2]/70"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  WHO THIS SERVICE MAY SUIT
                </p>

                <h2 className="mt-5 max-w-lg text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  When you want
                  <br />
                  support to
                  <br />
                  <span className="text-[#572692]">
                    move forward.
                  </span>
                </h2>

              </div>


              <div className="max-w-2xl">

                <p className="text-xl font-medium leading-8 tracking-[-0.02em] translate-y-0 sm:translate-y-10 text-[#514C55] sm:text-2xl sm:leading-9">
                  Psychosocial Recovery Coaching may be useful if you want
                  practical support to build confidence, develop skills,
                  strengthen independence or work towards personal recovery
                  goals.
                </p>

                <p className="mt-7 -translate-y-3 text-base leading-7 text-[#77717A] sm:translate-y-8 sm:text-lg sm:leading-8">
                  The type and level of support will depend on your individual
                  circumstances, goals, preferences and NDIS plan.
                </p>

              </div>

            </div>

          </Container>

        </Reveal>

      </section>


      {/* =========================================================
          06. CTA
      ========================================================= */}

      <section className="bg-[#FFF9FA] pb-20 sm:pb-24 lg:pb-28">

        <Reveal>

          <Container>

            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#572692] px-7 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">

              <div
                className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-white/10"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute -bottom-32 left-[35%] h-72 w-72 rounded-full bg-[#7BA34A]/20"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                <div className="max-w-2xl">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D8E9AE]">
                    PSYCHOSOCIAL RECOVERY COACHING
                  </p>

                  <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                    Ready to take the next step?
                  </h2>

                  <p className="mt-4 text-base leading-7 text-white/75 sm:text-lg">
                    Get in touch with AINIM to discuss your circumstances and
                    explore whether Psychosocial Recovery Coaching may be right
                    for you.
                  </p>

                </div>

                <a
                  href="/contact"
                  className="group inline-flex min-h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9"
                >
                  Talk to us
                  <span className="ml-3 text-lg">→</span>
                </a>

              </div>

            </div>

          </Container>

        </Reveal>

      </section>

    </main>
  );
}