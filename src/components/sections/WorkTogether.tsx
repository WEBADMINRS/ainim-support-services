import Container from "../layout/Container";
import Reveal from "../Reveal";
import { Link } from "react-router-dom";

export default function WorkTogether() {
  return (
    <section
      id="work-together"
      className="relative overflow-hidden bg-[#FFF9FA] py-14 sm:py-18 lg:py-20"
    >
      <Reveal>
        {/* Organic background forms */}
        <div
          className="pointer-events-none absolute -left-40 top-[-80px] h-[320px] w-[420px] rotate-[-20deg] rounded-[50%] bg-[#E9DDF0] opacity-60"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -right-40 bottom-[-100px] h-[360px] w-[460px] rotate-[18deg] rounded-[50%] bg-[#EEF5DE] opacity-70"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          {/* INTRO */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
              LET'S WORK TOGETHER
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-[0.96] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
              Support starts with
              <br />
              <span className="text-[#572692]">being heard.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
              Whether you are looking for support or referring someone to us,
              we are here to make the next step simple.
            </p>
          </div>

          {/* TWO PATHWAYS */}
          <div className="relative mt-9 grid gap-5 lg:mt-12 lg:grid-cols-2 lg:gap-7">

            {/* PARTICIPANTS */}
            <div className="group relative overflow-hidden rounded-[2.5rem] bg-white px-7 py-8 shadow-[0_20px_60px_rgba(60,35,80,0.08)] ring-1 ring-[#E9E0ED] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(60,35,80,0.12)] sm:px-9 sm:py-10 lg:px-11 lg:py-12">

              {/* Organic accent */}
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#E9DDF0] opacity-80 transition-transform duration-500 group-hover:scale-110"
                aria-hidden="true"
              />

              <div className="relative z-10">

                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center rounded-[1.35rem] bg-[#EDE2F2] text-[#6D3B99]">
                  <svg
                    viewBox="0 0 64 64"
                    fill="none"
                    className="h-9 w-9"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="20"
                      r="8"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M16 52c0-9 6.5-15 16-15s16 6 16 15"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M47 28v12M41 34h12"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#8B65A8]">
                  FOR PARTICIPANTS
                </p>

                <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                  Looking for support?
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-6 text-[#625E65] sm:text-base sm:leading-7">
                  Get the support you need to work towards your goals, build
                  independence and take the next step with confidence.
                </p>

<Link
  to="/contact?type=enquiry"
  className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-[#572692] px-7 text-base font-bold text-white shadow-[0_12px_30px_rgba(87,38,146,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] sm:px-9 mt-6 lg:mt-6 "
>
  Get Support
  <span className="ml-3 text-xl">
    →
  </span>
</Link>

              </div>
            </div>

            {/* REFERRERS */}
            <div className="group relative overflow-hidden rounded-[2.5rem] bg-white px-7 py-8 shadow-[0_20px_60px_rgba(60,35,80,0.08)] ring-1 ring-[#E9E0ED] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(60,35,80,0.12)] px-7 py-7
sm:px-9 sm:py-8
lg:px-10 lg:py-9">

              {/* Organic accent */}
              <div
                className="pointer-events-none absolute -bottom-20 -right-10 h-52 w-52 rounded-full bg-[#EEF5DE] opacity-90 transition-transform duration-500 group-hover:scale-110"
                aria-hidden="true"
              />

              <div className="relative z-10">

                {/* Icon */}
                <div className="flex h-16 w-16 items-center justify-center rounded-[1.35rem] bg-[#EDF4DE] text-[#67962F]">
                  <svg
                    viewBox="0 0 64 64"
                    fill="none"
                    className="h-9 w-9"
                    aria-hidden="true"
                  >
                    <circle
                      cx="32"
                      cy="18"
                      r="7"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="15"
                      cy="29"
                      r="5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="49"
                      cy="29"
                      r="5"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M20 50c0-7 4.8-12 12-12s12 5 12 12"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M8 48c0-5 2.5-8 7-8 2.2 0 4 .7 5.5 2.2M56 48c0-5-2.5-8-7-8-2.2 0-4 .7-5.5 2.2"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.25em] text-[#7BA34A]">
                  FOR REFERRERS
                </p>

                <h3 className="mt-2 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
                  Referring someone to us?
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-6 text-[#625E65] sm:text-base sm:leading-7">
                  We make referrals straightforward and collaborative, with a
                  focus on understanding the person and what they need.
                </p>

 <Link
  to="/contact?type=referral"
  className="inline-flex min-h-14 items-center justify-center rounded-2xl border-2 border-[#7BA34A] bg-transparent px-7 text-base font-bold text-[#67962F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9 mt-6 lg:mt-6"
>
  Make a Referral
  <span className="ml-3 text-xl">
    →
  </span>
</Link>
              </div>
            </div>
          </div>

          {/* SMALL CLOSING LINE */}
<div className="mt-10 flex justify-center px-6 sm:mt-12">
  <p className="max-w-2xl text-center text-base font-medium leading-7 text-[#625E65] sm:text-lg sm:leading-8">
    A person-centred approach, from the first conversation onwards.
  </p>
</div>
        </Container>
      </Reveal>
    </section>
  );
}