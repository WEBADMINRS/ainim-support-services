import Container from "../../components/layout/Container";
import specialisedSupportHero from "../../assets/services/specialised-support-coordination-hero.png";
import Reveal from "../../components/Reveal";

export default function SpecialisedSupportCoordination() {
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
                    SPECIALISED SUPPORT COORDINATION
                  </p>

                  <h1 className="mt-6 max-w-[560px] text-5xl font-bold leading-[0.9] tracking-[-0.065em] text-[#3F2370] sm:text-6xl lg:text-[5.25rem]">
                    When things
                    <br />
                    are more
                    <br />
                    <span className="text-[#572692]">
                      complex.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-[500px] text-lg leading-8 text-[#625E65] sm:text-xl sm:leading-9">
                    Specialised Support Coordination provides a higher level of
                    coordination for people whose circumstances, support needs
                    or service systems are more complex.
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
                    src={specialisedSupportHero}
                    alt=""
                    className="h-full w-full object-cover object-center"
                  />

                </div>

              </div>

            </div>

          </Container>


          <div className="relative -mt-35 h-[420px] overflow-hidden sm:h-[500px] lg:hidden">

            <img
              src={specialisedSupportHero}
              alt="Specialised Support Coordination"
              className="h-full w-full object-cover"
            />

          </div>

        </Reveal>

      </section>


      {/* =========================================================
          02. UNDERSTANDING THE SERVICE
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#F1EAF5] py-20 sm:py-24 lg:py-28">

        <Reveal>

          <div
            className="pointer-events-none absolute -right-56 -top-48 h-[650px] w-[650px] rounded-full border border-[#D8CBE1]/70"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -right-32 top-16 h-[420px] w-[420px] rounded-full bg-white/35 blur-[2px]"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -bottom-40 left-[42%] h-[420px] w-[420px] rounded-full bg-[#E9DDF0]/60"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-24">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  UNDERSTANDING SPECIALISED SUPPORT COORDINATION
                </p>

                <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  When support
                  <br />
                  needs to be
                  <br />
                  <span className="text-[#572692]">
                    more connected.
                  </span>
                </h2>

              </div>


              <div className="border-l border-[#D7C9DF] pl-7 sm:pl-10 lg:pl-12">

                <div className="max-w-2xl">

                  <p className="text-lg font-medium leading-8 tracking-[-0.015em] text-[#514C55] sm:text-xl sm:leading-9">
                    Some situations involve more moving parts. Different
                    providers, changing circumstances, complex support needs
                    or systems that do not always work together easily.
                  </p>

                  <p className="mt-7 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                    Specialised Support Coordination can provide more intensive
                    coordination and problem solving when a situation requires
                    greater involvement, advocacy and collaboration.
                  </p>

                  <p className="mt-6 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                    We work alongside you and the people involved in your
                    support to help identify barriers, coordinate services and
                    work towards practical solutions that reflect your goals.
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
                  More support
                  <br />
                  when things
                  <br />
                  <span className="text-[#572692]">
                    get complicated.
                  </span>
                </h2>

              </div>

              <div className="max-w-2xl lg:translate-x-10 lg:pb-2">

                <p className="text-lg leading-8 text-[#514C55] sm:text-xl sm:leading-9">
                  When different people, services or circumstances need to
                  come together, we help make sense of what is happening and
                  work out what needs to happen next.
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
                        Navigate complex situations
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can help make sense of complicated circumstances and
                      identify practical ways forward when multiple issues are
                      affecting your support.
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
                        BRING PEOPLE TOGETHER
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Coordinate multiple supports
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can help bring providers, professionals and other
                      people involved in your support together around a clearer
                      plan.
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
                        KEEP YOUR VOICE
                      </p>

                      <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                        Advocate for your needs
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      We can help you communicate your needs, understand your
                      options and work through barriers affecting your supports.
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
                        Work through changes
                      </h3>

                    </div>

                    <p className="text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      When circumstances change, we can help coordinate the
                      next steps and keep the people involved moving in the
                      same direction.
                    </p>

                  </div>

                </div>

              </div>

            </div>


            {/* CLOSING STATEMENT */}
            <div className="mt-10 flex items-center gap-4 rounded-[1.5rem] bg-[#572692] px-6 py-5 sm:px-8">

              <p className="text-base font-medium leading-7 text-white sm:text-lg lg:translate-x-25">
                The goal is not to add more complexity. It is to help make your
                support easier to understand and easier to navigate.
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
                A coordinated
                <br />
                approach to
                <br />
                <span className="text-[#572692]">
                  complex support.
                </span>
              </h2>

              <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-[#6F6874] sm:text-lg sm:leading-8">
                When situations are more complex, effective support often
                depends on people working together, communicating clearly and
                finding practical ways forward.
              </p>

            </div>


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
                  WORKING TOGETHER
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Collaboration
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A]">
                  We work with you and, where appropriate, the people and
                  professionals involved in your support.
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
                    <path d="M4 5.5h16v10H9l-5 4v-4H4z" />
                    <path d="M8 10h8" />
                    <path d="M8 13h5" />
                  </svg>

                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#9A8FA2]">
                  YOUR VOICE
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Advocacy
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A]">
                  We can help you communicate your needs, understand your
                  options and work through barriers while keeping your choices
                  and goals at the centre.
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
                  FINDING A WAY FORWARD
                </p>

                <h3 className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#29272D] sm:text-3xl">
                  Problem solving
                </h3>

                <p className="mt-4 text-base leading-7 text-[#77717A]">
                  We look at what is getting in the way and work towards
                  practical solutions with the people involved.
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

            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  WHO THIS SERVICE MAY SUIT
                </p>

                <h2 className="mt-5 max-w-lg text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  When your
                  <br />
                  situation needs
                  <br />
                  <span className="text-[#572692]">
                    more coordination.
                  </span>
                </h2>

              </div>


              <div className="max-w-2xl">

                <p className="text-xl font-medium leading-8 tracking-[-0.02em] translate-y-0 text-[#514C55] sm:translate-y-25 sm:text-2xl sm:leading-9">
                  Specialised Support Coordination may be suitable when you
                  have more complex support needs, multiple services involved
                  or circumstances that make coordinating your supports more
                  difficult.
                </p>

                <p className="mt-7 -translate-y-3 text-base leading-7 text-[#77717A] sm:translate-y-25 sm:text-lg sm:leading-8">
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
                    SPECIALISED SUPPORT COORDINATION
                  </p>

                  <h2 className="mt-4 text-3xl font-bold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                    Need more support to navigate what is happening?
                  </h2>

                  <p className="mt-4 text-base leading-7 text-white/75 sm:text-lg">
                    Get in touch with AINIM to discuss your circumstances and
                    explore whether Specialised Support Coordination may be
                    right for you.
                  </p>

                </div>

                <a
                  href="/contact"
                  className="group inline-flex min-h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9"
                >
                  Talk to us
                  <span className="ml-3 text-lg">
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