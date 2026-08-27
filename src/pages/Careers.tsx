import Container from "../components/layout/Container";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const opportunities = [
  {
    number: "01",
    title: "Make a difference",
    text: "Work alongside people to support their goals, independence and participation in everyday life.",
    colour: "purple",
  },
  {
    number: "02",
    title: "Be part of a team",
    text: "Join a team that values respectful relationships, person centred practice and quality support.",
    colour: "green",
  },
  {
    number: "03",
    title: "Grow with us",
    text: "Build your experience while contributing to a growing support organisation focused on the people we serve.",
    colour: "purple",
  },
];

export default function Careers() {
  return (
    <main className="relative overflow-hidden bg-[#FFF9FA]">

      {/* BACKGROUND SHAPES */}

      <div
        className="pointer-events-none absolute -left-[180px] top-[180px] h-[520px] w-[330px] rotate-[-14deg] rounded-[50%] bg-[#EEE3F3] opacity-70"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-[180px] top-[520px] h-[500px] w-[320px] rotate-[15deg] rounded-[50%] bg-[#EEF5DE] opacity-60"
        aria-hidden="true"
      />

      {/* =========================================================
          01. HERO
      ========================================================= */}

      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <Reveal>
          <Container>

            <div className="relative z-10 max-w-4xl">

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                CAREERS AT AINIM
              </p>

              <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-6xl lg:text-[5rem]">
                Do work that
                <br />
                <span className="text-[#572692]">
                  matters.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                Join AINIM Support Services and help people work towards
                greater independence, inclusion and wellbeing through
                personalised NDIS support.
              </p>

            </div>

          </Container>
        </Reveal>
      </section>


      {/* =========================================================
          02. INTRODUCTION
      ========================================================= */}

      <section className="relative pb-16 sm:pb-20 lg:pb-24">
        <Reveal>
          <Container>

            <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8B65A8]">
                  WORK WITH US
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-[1] tracking-[-0.045em] text-[#29272D] sm:text-4xl lg:text-[3.2rem]">
                  People are at the
                  <br />
                  <span className="text-[#572692]">
                    centre of what we do.
                  </span>
                </h2>

              </div>

              <div className="max-w-2xl">

                <p className="text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                  At AINIM, we believe good support starts with understanding
                  the person. Our approach is grounded in respect, choice and
                  person centred practice.
                </p>

                <p className="mt-5 text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                  We are interested in people who share that approach and want
                  to contribute to meaningful outcomes for NDIS participants,
                  families and communities.
                </p>

              </div>

            </div>

          </Container>
        </Reveal>
      </section>


      {/* =========================================================
          03. WHY AINIM
      ========================================================= */}

      <section className="relative pb-20 sm:pb-24 lg:pb-28">
        <Reveal>
          <Container>

            <div className="relative z-10 grid gap-6 lg:grid-cols-3">

              {opportunities.map((opportunity) => {
                const isPurple = opportunity.colour === "purple";

                return (
                  <article
                    key={opportunity.number}
                    className="group relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-[0_20px_60px_rgba(60,35,80,0.08)] ring-1 ring-[#E9E0ED] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(60,35,80,0.12)] sm:p-9"
                  >

                    <div
                      className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full ${
                        isPurple ? "bg-[#E9DDF0]" : "bg-[#EEF5DE]"
                      } opacity-80 transition-transform duration-500 group-hover:scale-110`}
                      aria-hidden="true"
                    />

                    <div className="relative z-10">

                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white ${
                          isPurple ? "bg-[#572692]" : "bg-[#7BA34A]"
                        }`}
                      >
                        {opportunity.number}
                      </div>

                      <h3 className="mt-7 text-2xl font-bold leading-[1.05] tracking-[-0.035em] text-[#29272D]">
                        {opportunity.title}
                      </h3>

                      <p className="mt-4 text-base leading-7 text-[#625E65]">
                        {opportunity.text}
                      </p>

                    </div>

                  </article>
                );
              })}

            </div>

          </Container>
        </Reveal>
      </section>


      {/* =========================================================
          04. WHO WE ARE LOOKING FOR
      ========================================================= */}

      <section className="relative pb-20 sm:pb-24 lg:pb-28">
        <Reveal>
          <Container>

            <div className="relative z-10 overflow-hidden rounded-[2.5rem] bg-white px-7 py-9 shadow-[0_20px_60px_rgba(60,35,80,0.08)] ring-1 ring-[#E9E0ED] sm:px-10 sm:py-11 lg:px-14 lg:py-14">

              <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

                <div>

                  <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#7BA34A]">
                    WHO WE ARE LOOKING FOR
                  </p>

                  <h2 className="mt-4 text-3xl font-bold leading-[1] tracking-[-0.04em] text-[#3F2370] sm:text-4xl">
                    People who care about
                    <br />
                    <span className="text-[#572692]">
                      people.
                    </span>
                  </h2>

                </div>

                <div className="max-w-2xl">

                  <p className="text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                    We value people who are respectful, reliable,
                    compassionate and committed to providing quality support.
                  </p>

                  <div className="mt-7 grid gap-3 sm:grid-cols-2">

                    <div className="rounded-2xl bg-[#F6F1F8] px-5 py-4">
                      <p className="text-sm font-semibold text-[#3F2370]">
                        Person centred
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F3F7E9] px-5 py-4">
                      <p className="text-sm font-semibold text-[#67962F]">
                        Respectful
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F6F1F8] px-5 py-4">
                      <p className="text-sm font-semibold text-[#3F2370]">
                        Reliable
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#F3F7E9] px-5 py-4">
                      <p className="text-sm font-semibold text-[#67962F]">
                        Compassionate
                      </p>
                    </div>

                  </div>

                </div>

              </div>

            </div>

          </Container>
        </Reveal>
      </section>


      {/* =========================================================
          05. CTA
      ========================================================= */}

      <section className="relative pb-20 sm:pb-24 lg:pb-28">
        <Reveal>
          <Container>

            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#572692] px-7 py-10 shadow-[0_20px_60px_rgba(87,38,146,0.18)] sm:px-10 sm:py-12 lg:px-14 lg:py-14">

              <div
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#7BA34A]/15"
                aria-hidden="true"
              />

              <div className="relative z-10 max-w-3xl">

                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#BFD395]">
                  JOIN THE TEAM
                </p>

                <h2 className="mt-4 text-3xl font-bold leading-[1] tracking-[-0.04em] text-white sm:text-4xl lg:text-[3.4rem]">
                  Interested in working
                  <br />
                  <span className="text-[#D9E8B8]">
                    with AINIM?
                  </span>
                </h2>

                <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                  Get in touch with our team to find out about current
                  opportunities and how you can become part of AINIM.
                </p>

                <Link
                  to="/contact"
                  className="mt-7 inline-flex min-h-14 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9"
                >
                  Contact Us
                  <span className="ml-3 text-xl">
                    →
                  </span>
                </Link>

              </div>

            </div>

          </Container>
        </Reveal>
      </section>

    </main>
  );
}