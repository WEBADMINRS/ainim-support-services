import Container from "../../components/layout/Container";
import supportCoordinationHero from "../../assets/services/support-coordination-hero.png";
import Reveal from "../../components/Reveal";

export default function SupportCoordination() {
  return (
    <main className="bg-[#FFF9FA]">

      {/* =========================================================
          01. HERO
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA]">

        <Reveal>

          <div
            className="pointer-events-none absolute right-[-180px] top-[-220px] h-[700px] w-[700px] rounded-full bg-[#E9DDF0]/55 lg:h-[900px] lg:w-[900px]"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="relative min-h-[680px] lg:min-h-[820px]">

              <div className="relative z-20 flex min-h-[680px] items-center lg:min-h-[820px]">

                <div className="max-w-[560px] pb-10 lg:pb-16">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                    SUPPORT COORDINATION
                  </p>

                  <h1 className="mt-6 max-w-[560px] text-5xl font-bold leading-[0.9] tracking-[-0.065em] text-[#3F2370] sm:text-6xl lg:text-[5.25rem]">
                    Support that
                    <br />
                    helps you make
                    <br />
                    sense of what
                    <br />
                    <span className="text-[#572692]">
                      comes next.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-[500px] text-lg leading-8 text-[#625E65] sm:text-xl sm:leading-9">
                    Support Coordination can help you understand your NDIS
                    plan, connect with the right supports and make informed
                    decisions about the direction you want to take.
                  </p>

                </div>

              </div>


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
                    src={supportCoordinationHero}
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />

                </div>

              </div>

            </div>

          </Container>


          <div className="relative -mt-30 h-[420px] overflow-hidden sm:h-[500px] lg:hidden">

            <img
              src={supportCoordinationHero}
              alt="Support Coordination"
              className="h-full w-full object-cover"
            />

          </div>

        </Reveal>

      </section>


      {/* =========================================================
          02. WHAT IT IS
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#F1EAF5] py-20 sm:py-24 lg:py-32">

        <Reveal>

          <div
            className="pointer-events-none absolute -right-[260px] -top-[260px] h-[760px] w-[760px] rounded-full border border-[#D8C9E1]/80"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-[80px] top-[80px] h-[430px] w-[430px] rounded-full bg-white/30"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -left-[300px] bottom-[-360px] h-[600px] w-[600px] rounded-full bg-[#7BA34A]/[0.035]"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-24">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  UNDERSTANDING SUPPORT COORDINATION
                </p>

                <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Your plan is
                  <br />
                  the starting
                  <br />
                  <span className="text-[#572692]">
                    point.
                  </span>
                </h2>

              </div>


              <div className="relative">

                <div className="max-w-2xl">

                  <p className="text-lg font-medium leading-8 tracking-[-0.015em] text-[#514C55] sm:text-xl sm:leading-9">
                    Having an NDIS plan is one thing. Knowing how to use it,
                    understand your options and coordinate the right supports
                    can be another.
                  </p>

                  <p className="mt-7 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                    Support Coordination is about helping you navigate those
                    decisions with greater clarity and confidence. We work
                    alongside you to understand your plan, identify suitable
                    supports and build connections that reflect your goals.
                  </p>

                  <p className="mt-6 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                    Our role is to support your decision making, not make
                    decisions for you. You remain at the centre of the process,
                    with the freedom to make informed choices about your
                    supports.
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

          <div
            className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#F1EAF5]/70"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-48 bottom-[-180px] h-[600px] w-[600px] rounded-full border border-[#E5DCE9]"
            aria-hidden="true"
          />

          <Container className="relative z-10">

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
                    your goals.
                  </span>
                </h2>

              </div>


              <div className="max-w-2xl lg:ml-auto lg:pb-2">

                <p className="text-lg leading-8 text-[#514C55] -ml-6 translate-x-6 sm:text-xl sm:leading-9">
                  Support can look different for everyone. We work alongside
                  you to help make your plan easier to understand and your
                  supports easier to navigate.
                </p>

              </div>

            </div>


            <div className="relative mt-14 lg:mt-20">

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
                        START HERE
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Understand your plan
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can help you understand what your plan means, what
                      supports are available and how your funding may be used.
                    </p>

                  </div>

                </div>


                {/* 02 */}

                <div className="group relative rounded-[2rem] border border-[#E4DCE7] bg-white p-6 shadow-[0_15px_45px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C4DE] hover:shadow-[0_20px_55px_rgba(63,35,112,0.08)] sm:p-8 lg:pl-24">

                  <div className="absolute left-6 top-8 hidden h-10 w-10 items-center justify-center rounded-full bg-[#E8F0D8] text-sm font-bold text-[#668C39] lg:flex">
                    02
                  </div>

                  <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10">

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A095A7]">
                        BRING PEOPLE TOGETHER
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Connect with supports
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can help you identify and connect with providers and
                      services that align with your needs, preferences and
                      goals.
                    </p>

                  </div>

                </div>


                {/* 03 */}

                <div className="group relative rounded-[2rem] border border-[#E4DCE7] bg-white p-6 shadow-[0_15px_45px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C4DE] hover:shadow-[0_20px_55px_rgba(63,35,112,0.08)] sm:p-8 lg:pl-24">

                  <div className="absolute left-6 top-8 hidden h-10 w-10 items-center justify-center rounded-full bg-[#F1EAF5] text-sm font-bold text-[#572692] lg:flex">
                    03
                  </div>

                  <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10">

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A095A7]">
                        BRING IT TOGETHER
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Coordinate your supports
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can help bring the different parts of your support
                      network together and keep things moving in the right
                      direction.
                    </p>

                  </div>

                </div>


                {/* 04 */}

                <div className="group relative rounded-[2rem] border border-[#E4DCE7] bg-white p-6 shadow-[0_15px_45px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5C4DE] hover:shadow-[0_20px_55px_rgba(63,35,112,0.08)] sm:p-8 lg:pl-24">

                  <div className="absolute left-6 top-8 hidden h-10 w-10 items-center justify-center rounded-full bg-[#E8F0D8] text-sm font-bold text-[#668C39] lg:flex">
                    04
                  </div>

                  <div className="grid gap-5 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:gap-10">

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#A095A7]">
                        KEEP MOVING
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Work through changes
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      When circumstances change, we can help you review your
                      options and work through the next steps.
                    </p>

                  </div>

                </div>

              </div>

            </div>


            <div className="mt-10 flex items-center gap-4 rounded-[1.5rem] bg-[#572692] px-6 py-5 sm:px-8">

              <p className="text-base font-medium leading-7 text-white sm:text-lg lg:translate-x-25">
                The goal is not to add more complexity. It is to help make
                your support easier to understand and easier to navigate.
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

            <div className="mx-auto max-w-3xl text-center">

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                WHAT YOU CAN EXPECT
              </p>

              <h2 className="mt-5 text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.75rem]">
                Support that
                <br />
                stays centred
                <br />
                <span className="text-[#572692]">
                  around you.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-[#6F6874] sm:text-lg sm:leading-8">
                The way we work matters just as much as the support itself.
                We focus on keeping you informed, involved and at the centre
                of decisions about your supports.
              </p>

            </div>


            <div className="mt-14 grid gap-5 md:grid-cols-3 lg:mt-20 lg:gap-7">


              {/* CHOICE */}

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
                    <path d="M12 3v18" />
                    <path d="M5 9h14" />
                    <path d="M6 9l-3 5h6L6 9z" />
                    <path d="M18 9l-3 5h6l-3-5z" />
                  </svg>

                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#9A8FA2]">
                  YOUR DECISIONS
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Choice
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                  You remain in control of your decisions and the supports
                  you choose.
                </p>

              </div>


              {/* CLARITY */}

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
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                    <path d="M8 11h6" />
                    <path d="M11 8v6" />
                  </svg>

                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#9A8FA2]">
                  UNDERSTANDING
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Clarity
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                  We explain options clearly and help you understand what
                  different pathways may look like.
                </p>

              </div>


              {/* COLLABORATION */}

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
                  WORKING TOGETHER
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Collaboration
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                  We work alongside you and, where appropriate, the people
                  and professionals involved in your support.
                </p>

              </div>

            </div>

          </Container>

        </Reveal>

      </section>


      {/* =========================================================
          05. WHO THIS SERVICE MAY SUIT
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-32">

        <Reveal>

          <div
            className="pointer-events-none absolute -right-48 -top-64 h-[720px] w-[720px] rounded-full border border-[#DDE8C8]/80"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute right-[-180px] top-[-80px] h-[520px] w-[520px] rounded-full bg-[#E8F0D8]/45"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -bottom-48 right-[20%] h-[360px] w-[360px] rounded-full bg-[#E9DDF0]/25"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  WHO THIS SERVICE MAY SUIT
                </p>

                <h2 className="mt-5 max-w-lg text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  When you need
                  <br />
                  someone to
                  <br />
                  <span className="text-[#572692]">
                    help navigate.
                  </span>
                </h2>

              </div>


              <div className="max-w-2xl">

                <p className="text-xl font-medium leading-8 tracking-[-0.02em] translate-y-0 text-[#514C55] sm:translate-y-10 sm:text-2xl sm:leading-9">
                  Support Coordination may be useful if you want help
                  understanding your plan, coordinating multiple supports or
                  working through changes in your circumstances.
                </p>

                <p className="mt-7 -translate-y-3 text-base leading-7 text-[#77717A] sm:translate-y-6 sm:text-lg sm:leading-8">
                  The level and type of support will depend on your individual
                  circumstances, goals and NDIS plan.
                </p>

              </div>

            </div>

          </Container>

        </Reveal>

      </section>


      {/* =========================================================
          06. CTA
      ========================================================= */}

      <section className="bg-[#FFF9FA] pb-20 sm:pb-24 lg:pb-32">

        <Reveal>

          <Container>

            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#572692] px-7 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">

              <div
                className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-white/[0.08]"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute -bottom-48 left-[25%] h-[500px] w-[500px] rounded-full bg-[#7BA34A]/[0.16]"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute -left-20 bottom-[-180px] h-[320px] w-[320px] rounded-full border border-white/[0.08]"
                aria-hidden="true"
              />

              <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">

                <div className="max-w-2xl">

                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#D8E9AE] sm:text-sm">
                    SUPPORT COORDINATION
                  </p>

                  <h2 className="mt-5 max-w-xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl lg:text-[4rem]">
                    Ready to talk about
                    <br />
                    your support?
                  </h2>

                  <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                    Get in touch with AINIM to discuss your circumstances and
                    explore whether Support Coordination may be right for you.
                  </p>

                </div>


                <a
                  href="/contact"
                  className="group inline-flex min-h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9"
                >
                  Talk to us
                  <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

              </div>

            </div>

          </Container>

        </Reveal>

      </section>

    </main>
  );
}