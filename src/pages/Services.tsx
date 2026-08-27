import specialisedSupportImage from "../assets/services/specialised-support-coordination.png";
import psychosocialRecoveryImage from "../assets/services/psychosocial-recovery-coach.png";
import supportCoordinationImage from "../assets/services/support-coordination.png";
import Container from "../components/layout/Container";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Support Coordination",
    description:
      "Helping you understand your NDIS plan, connect with suitable supports and make informed choices about your care.",
    image: supportCoordinationImage,
    colour: "purple",
    href: "/services/support-coordination",
  },
  {
    title: "Specialised Support Coordination",
    description:
      "For people with more complex support needs who need thoughtful coordination, stronger advocacy and a clear path forward.",
    image: specialisedSupportImage,
    colour: "green",
    href: "/services/specialised-support-coordination",
  },
  {
    title: "Psychosocial Recovery Coaching",
    description:
      "Practical, person-centred support to build confidence, strengthen independence and work towards your recovery goals.",
    image: psychosocialRecoveryImage,
    colour: "purple",
    href: "/services/psychosocial-recovery-coaching",
  },
];

export default function Services() {
  return (
    <main className="relative overflow-hidden bg-[#FFF9FA]">

      {/* BACKGROUND SHAPES */}

      <div
        className="pointer-events-none absolute -left-[180px] top-[250px] h-[520px] w-[320px] rotate-[-12deg] rounded-[50%] bg-[#EEE3F3] opacity-70"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-[180px] top-[600px] h-[500px] w-[320px] rotate-[14deg] rounded-[50%] bg-[#EEF5DE] opacity-60"
        aria-hidden="true"
      />

      {/* HERO */}

      <section className="relative pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-40 lg:pb-24">
        <Container>
          <div className="relative z-10 max-w-4xl">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
              OUR SERVICES
            </p>

            <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-6xl lg:text-[5rem]">
              Support that
              <br />
              <span className="text-[#572692]">moves with you.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
              Our services are designed around the person, not just the plan.
              We work alongside you to understand what matters, connect you
              with the right supports and help you move towards your goals.
            </p>

          </div>
        </Container>
      </section>

      {/* SERVICES */}

      <section className="relative pb-20 sm:pb-24 lg:pb-28">
        <Container>

          <div className="relative z-10 space-y-8 lg:space-y-10">

            {services.map((service, index) => {
              const isPurple = service.colour === "purple";
              const isReversed = index % 2 === 1;

              return (
                <article
                  key={service.title}
                  className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_60px_rgba(60,35,80,0.08)] ring-1 ring-[#E9E0ED]"
                >
                  <div
                    className={`grid lg:grid-cols-2 ${
                      isReversed ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >

                    {/* IMAGE */}

                    <div className="relative min-h-[280px] overflow-hidden sm:min-h-[360px] lg:min-h-[430px]">
                      <img
                        src={service.image}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />

                      <div
                        className={`pointer-events-none absolute inset-0 ${
                          isPurple
                            ? "bg-gradient-to-t from-[#3F2370]/20 to-transparent"
                            : "bg-gradient-to-t from-[#67962F]/20 to-transparent"
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    {/* CONTENT */}

                    <div className="flex items-center px-7 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14">

                      <div className="max-w-xl">

                        <p
                          className={`text-xs font-bold uppercase tracking-[0.28em] ${
                            isPurple
                              ? "text-[#8B65A8]"
                              : "text-[#7BA34A]"
                          }`}
                        >
                          0{index + 1}
                        </p>

                        <h2 className="mt-4 text-3xl font-bold leading-[1.02] tracking-[-0.045em] text-[#29272D] sm:text-4xl lg:text-[3rem]">
                          {service.title}
                        </h2>

                        <p className="mt-5 text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                          {service.description}
                        </p>

                        <Link
                          to={service.href}
                          className={`mt-7 inline-flex min-h-12 items-center justify-center rounded-xl px-6 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 ${
                            isPurple
                              ? "bg-[#572692] text-white hover:bg-[#462078]"
                              : "bg-[#7BA34A] text-white hover:bg-[#67962F]"
                          }`}
                        >
                          Learn More
                          <span className="ml-3 text-lg">→</span>
                        </Link>

                      </div>
                    </div>

                  </div>
                </article>
              );
            })}

          </div>

          {/* CTA */}

          <div className="relative z-10 mt-12 overflow-hidden rounded-[2rem] bg-[#572692] px-7 py-9 shadow-[0_20px_50px_rgba(87,38,146,0.18)] sm:px-10 sm:py-11 lg:mt-16 lg:px-12">

            <div
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#7BA34A]/15"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h2 className="text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
                  Not sure what support you need?
                </h2>

                <p className="mt-2 text-base leading-7 text-white/75 sm:text-lg">
                  We can help you understand your options.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9"
              >
                Talk to us
                <span className="ml-3 text-xl">→</span>
              </Link>

            </div>
          </div>

        </Container>
      </section>

    </main>
  );
}