import specialisedSupportImage from "../../assets/services/specialised-support-coordination.png";
import psychosocialRecoveryImage from "../../assets/services/psychosocial-recovery-coach.png";
import supportCoordinationImage from "../../assets/services/support-coordination.png";
import Container from "../layout/Container";
import Reveal from "../Reveal";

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
    <section
      id="services"
      className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-28"
    >
      {/* Soft organic background shapes */}

      <div
        className="pointer-events-none absolute -left-[170px] top-[350px] hidden h-[500px] w-[300px] rounded-[50%] bg-[#EDE2F3] lg:block"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-[180px] bottom-[120px] hidden h-[430px] w-[300px] rounded-[50%] bg-[#F0F5E2] lg:block"
        aria-hidden="true"
      />

      <Container>
        <Reveal>
          {/* SECTION INTRO */}

          <div className="relative z-10 grid gap-8 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                OUR SERVICES
              </p>

              <h2 className="mt-5 max-w-2xl text-5xl font-bold leading-[0.95] tracking-[-0.055em] text-[#3F2370] sm:text-6xl lg:text-[4.5rem]">
                Support that
                <br />
                <span className="text-[#572692]">moves with you.</span>
              </h2>
            </div>

            <p className="max-w-xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8 lg:ml-auto lg:pb-2">
              Every person has different goals, circumstances and priorities.
              Our approach is built around understanding what matters to you and
              helping you move towards it.
            </p>
          </div>

          {/* SERVICES */}

          <div className="relative z-10 mt-16 sm:mt-20 lg:mt-24">
            {services.map((service, index) => {
              const isPurple = service.colour === "purple";
              const isReversed = index % 2 === 1;

              return (
                <div
                  key={service.title}
                  className={`group ${
                    index !== services.length - 1
                      ? "border-b border-[#E5DCE9]"
                      : ""
                  }`}
                >
                  <a
                    href={service.href}
                    className="block py-10 sm:py-12 lg:py-14"
                  >
                    <div
                      className={`grid items-center gap-8 sm:gap-10 lg:grid-cols-[1.15fr_1.15fr_0.12fr] lg:gap-10 lg:rounded-[2rem] lg:px-6 lg:py-5 transition-colors duration-500 ${
                        isPurple
                          ? "lg:group-hover:bg-[#F3EBF8]"
                          : "lg:group-hover:bg-[#F1F6E7]"
                      }`}
                    >
                      {/* PHOTO */}

                      <div
                        className={`relative ${
                          isReversed ? "lg:col-start-2" : "lg:col-start-1"
                        }`}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] sm:aspect-[16/10] lg:aspect-[4/3]">
                          <img
                            src={service.image}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>

                      {/* CONTENT */}

                      <div
                        className={`${
                          isReversed
                            ? "lg:col-start-1 lg:row-start-1"
                            : "lg:col-start-2"
                        }`}
                      >
                        <div className="rounded-[1.5rem] px-1 py-1 lg:px-0 lg:py-0">
                          <h3 className="max-w-2xl text-3xl font-bold leading-[1.05] tracking-[-0.04em] text-[#29272D] sm:text-4xl lg:text-[2.8rem]">
                            {service.title}
                          </h3>

                          <p className="mt-5 max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8">
                            {service.description}
                          </p>
                        </div>
                      </div>

                      {/* ARROW */}

<div
  className={`flex ${
    isReversed
      ? "lg:col-start-3 lg:row-start-1"
      : "lg:col-start-3"
  } justify-end lg:justify-end`}
>
  <div
    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-300 group-hover:translate-x-1 ${
      isPurple
        ? "border-[#D7BDE7] text-[#6D3B99] group-hover:bg-[#6D3B99] group-hover:text-white"
        : "border-[#B9D58A] text-[#67962F] group-hover:bg-[#67962F] group-hover:text-white"
    }`}
  >
    <span className="text-xl leading-none">→</span>
  </div>
</div>
                    </div>
                  </a>
                </div>
              );
            })}
          </div>

         {/* CTA */}

<div className="relative z-10 mt-16 overflow-hidden bg-[#572692] px-7 py-12 sm:mt-20 sm:px-10 sm:py-14 lg:px-12 lg:py-16">

  <div
    className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-white/10"
    aria-hidden="true"
  />

  <div
    className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#7BA34A]/15"
    aria-hidden="true"
  />

  <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

    <div>
      <p className="text-2xl font-bold tracking-[-0.03em] text-white sm:text-3xl">
        Not sure what support you need?
      </p>

      <p className="mt-2 text-base leading-7 text-white/75 sm:text-lg">
        We can help you understand your options.
      </p>
    </div>

 <a
  href="/contact"
  className="group inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 text-sm font-medium tracking-[0.01em] text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#572692] sm:px-8"
>
  Talk to us
  <span className="ml-3 text-lg font-normal transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
</a>

  </div>

</div>
        </Reveal>
      </Container>
    </section>
  );
}