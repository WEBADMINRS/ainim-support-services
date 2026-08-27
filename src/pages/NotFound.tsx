import Container from "../components/layout/Container";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[70vh] items-center overflow-hidden bg-[#FFF9FA]">

      {/* BACKGROUND SHAPES */}

      <div
        className="pointer-events-none absolute -right-[220px] -top-[220px] h-[620px] w-[620px] rounded-full bg-[#E9DDF0]/55"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-[220px] -left-[180px] h-[500px] w-[500px] rounded-full bg-[#EEF5DE]/55"
        aria-hidden="true"
      />

      <Container className="relative z-10 w-full">

        <div className="mx-auto max-w-3xl py-24 text-center sm:py-32">

          <p className="text-sm font-bold uppercase tracking-[0.35em] text-[#7BA34A]">
            404
          </p>

          <h1 className="mt-5 text-5xl font-bold leading-[0.92] tracking-[-0.06em] text-[#3F2370] sm:text-6xl lg:text-7xl">
            We can't find
            <br />
            <span className="text-[#572692]">
              that page.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
            The page you are looking for may have moved, been removed, or
            the address may be incorrect.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <a
              href="/"
              className="group inline-flex min-h-14 items-center justify-center rounded-2xl bg-[#572692] px-8 text-base font-bold text-white shadow-[0_12px_30px_rgba(87,38,146,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#67962F] hover:shadow-[0_16px_35px_rgba(103,150,47,0.2)]"
            >
              Back to home
              <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href="/contact"
              className="group inline-flex min-h-14 items-center justify-center rounded-2xl border border-[#D8CEDD] bg-white px-8 text-base font-bold text-[#572692] transition-all duration-300 hover:-translate-y-1 hover:border-[#7BA34A] hover:bg-[#EEF5DE]/50"
            >
              Contact AINIM
              <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

          </div>

        </div>

      </Container>

    </main>
  );
}