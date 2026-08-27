import Container from "../components/layout/Container";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";

const pathways = [
  {
    number: "01",
    title: "I have an NDIS plan",
    text: "If you have an NDIS plan and are looking for support, we can help you understand your options and connect you with the right service.",
    href: "/contact?type=referral",
    colour: "purple",
  },
  {
    number: "02",
    title: "I am new to the NDIS",
    text: "If you are just starting out, we can help you understand where our services may fit within your supports and what the next step looks like.",
    href: "/contact",
    colour: "green",
  },
  {
    number: "03",
    title: "Someone is supporting me",
    text: "Families, carers, support coordinators and other professionals can contact us to discuss a person's support needs and make a referral.",
    href: "/referrals",
    colour: "purple",
  },
];

export default function Participants() {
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

      {/* HERO */}

      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <Reveal>
        <Container>
  
    <div className="relative z-10 max-w-4xl">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
              FOR PARTICIPANTS
            </p>

            <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-6xl lg:text-[5rem]">
              Your support.
              <br />
              <span className="text-[#572692]">Your way.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
              At AINIM, we believe support should start with you. Your goals,
              your choices, your circumstances and what matters most in your
              everyday life.
            </p>

          </div>
            
        </Container>
        </Reveal>
      </section>

      {/* INTRO */}


      <section className="relative pb-16 sm:pb-20 lg:pb-24">
        <Reveal>
        <Container>
          <div className="relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#8B65A8]">
                STARTING WITH YOU
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-[1] tracking-[-0.045em] text-[#29272D] sm:text-4xl lg:text-[3.2rem]">
                Support should fit
                <br />
                <span className="text-[#572692]">your life.</span>
              </h2>
            </div>

            <div className="max-w-2xl">
              <p className="text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                Everyone's circumstances are different. We take the time to
                understand where you are now, what you want to achieve and
                what kind of support will work for you.
              </p>

              <p className="mt-5 text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                Whether you are looking for support coordination, specialised
                support coordination or psychosocial recovery coaching, our
                approach remains person centred from the first conversation
                onwards.
              </p>
            </div>
          </div>
        </Container>
        </Reveal>
      </section>

      {/* PATHWAYS */}

      <section className="relative pb-20 sm:pb-24 lg:pb-28">
        <Reveal>
        <Container>


          <div className="relative z-10 grid gap-6 lg:grid-cols-3">

            {pathways.map((pathway) => {
              const isPurple = pathway.colour === "purple";

              return (
                <article
                  key={pathway.number}
                  className="group relative overflow-hidden rounded-[2rem] bg-white p-7 shadow-[0_20px_60px_rgba(60,35,80,0.08)] ring-1 ring-[#E9E0ED] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(60,35,80,0.12)] sm:p-9"
                >

                  <div
                    className={`absolute -right-16 -top-16 h-40 w-40 rounded-full ${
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
                      {pathway.number}
                    </div>

                    <h3 className="mt-7 text-2xl font-bold leading-[1.05] tracking-[-0.035em] text-[#29272D]">
                      {pathway.title}
                    </h3>

                    <p className="mt-4 text-base leading-7 text-[#625E65]">
                      {pathway.text}
                    </p>

                    <Link
                      to={pathway.href}
                      className={`mt-7 inline-flex min-h-11 items-center justify-center rounded-xl px-5 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                        isPurple
                          ? "bg-[#572692] text-white hover:bg-[#462078]"
                          : "bg-[#7BA34A] text-white hover:bg-[#67962F]"
                      }`}
                    >
                      Take the next step
                      <span className="ml-3 text-lg">→</span>
                    </Link>

                  </div>
                </article>
              );
            })}

          </div>

        </Container>
        </Reveal>
      </section>

      {/* CLOSING CTA */}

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
                READY WHEN YOU ARE
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-[1] tracking-[-0.04em] text-white sm:text-4xl lg:text-[3.4rem]">
                Let's start with
                <br />
                <span className="text-[#D9E8B8]">a conversation.</span>
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                You do not have to work everything out before reaching out.
                Talk to our team about what you need and we can discuss the
                next step together.
              </p>

              <Link
                to="/contact?type=referral"
                className="mt-7 inline-flex min-h-14 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9"
              >
                Get Support
                <span className="ml-3 text-xl">→</span>
              </Link>

            </div>
          </div>

        </Container>
        </Reveal>
      </section>

    </main>
  );
}