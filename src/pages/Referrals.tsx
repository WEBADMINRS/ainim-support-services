import Container from "../components/layout/Container";
import referralsHero from "../assets/referrals/referrals-hero.png";

export default function Referrals() {
  return (
    <main className="bg-[#FFF9FA]">

      {/* =========================================================
          01. REFERRALS HERO
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#FFF9FA]">

        {/* Soft lavender background shape */}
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
                  REFERRALS
                </p>

                <h1 className="mt-6 max-w-[560px] text-5xl font-bold leading-[0.9] tracking-[-0.065em] text-[#3F2370] sm:text-6xl lg:text-[5.25rem]">
                  Making the
                  <br />
                  next step
                  <br />
                  <span className="text-[#572692]">
                    easier to navigate.
                  </span>
                </h1>

                <p className="mt-8 max-w-[500px] text-lg leading-8 text-[#625E65] sm:text-xl sm:leading-9">
                  Whether you are a participant, family member, support
                  coordinator or professional, you can refer to AINIM when
                  you believe our supports may be appropriate.
                </p>

              </div>

            </div>


            {/* IMAGE */}
            <div
              className="absolute right-[-10%] top-0 hidden h-full w-[66%] lg:block"
              aria-hidden="true"
            >

              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  borderRadius: "58% 0 0 42% / 38% 0 0 62%",
                }}
              >
                <img
                  src={referralsHero}
                  alt=""
                  className="h-full w-full object-cover object-center"
                />
              </div>

            </div>

          </div>

        </Container>

        {/* MOBILE IMAGE */}
<div className="relative -mt-30 h-[420px] overflow-hidden sm:-mt-12 sm:h-[500px] lg:hidden">

          <img
            src={referralsHero}
            alt="Referral conversation with AINIM Support Services"
            className="h-full w-full object-cover"
          />

        </div>

      </section>


      {/* =========================================================
          02. HOW REFERRALS WORK
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#F1EAF5] py-14 sm:py-18 lg:py-20">

        {/* Background artwork */}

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

            {/* LEFT */}

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                HOW REFERRALS WORK
              </p>

              <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                Starting with
                <br />
                a simple
                <br />
                <span className="text-[#572692]">
                  conversation.
                </span>
              </h2>

            </div>


            {/* RIGHT */}

            <div className="max-w-2xl">

              <p className="text-lg font-medium leading-8 tracking-[-0.015em] text-[#514C55] sm:text-xl sm:leading-9">
                A referral does not need to be complicated. It is simply a
                way for us to understand who is seeking support, what they
                may need and whether AINIM may be able to assist.
              </p>

              <p className="mt-7 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                Once we receive a referral, we can review the information
                provided and discuss the next steps with the participant or
                referring person.
              </p>

              <p className="mt-6 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                Where appropriate, we can then work through availability,
                support needs and the most suitable way to begin.
              </p>

            </div>

          </div>

        </Container>

      </section>


      {/* =========================================================
          03. WHO CAN REFER
      ========================================================= */}
      <section className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-32">

        <div
          className="pointer-events-none absolute -left-[220px] top-[180px] h-[500px] w-[500px] rounded-full bg-[#F0F5E2]/70"
          aria-hidden="true"
        />

        <Container className="relative z-10">

          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

            {/* LEFT */}

            <div>

              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                WHO CAN REFER
              </p>

              <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.94] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                You can start
                <br />
                the process
                <br />
                <span className="text-[#572692]">
                  for yourself.
                </span>
              </h2>

              <div className="mt-8 hidden h-px w-20 bg-[#7BA34A] lg:block" />

              <p className="mt-7 max-w-sm text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                Referrals may come from participants themselves or from
                people and professionals involved in their support.
              </p>

            </div>


            {/* RIGHT */}

            <div className="space-y-4">

              {/* 01 */}
              <div className="group rounded-[1.75rem] border border-[#E5DCE9] bg-white px-6 py-7 shadow-[0_10px_35px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D7C2E4] hover:shadow-[0_18px_45px_rgba(63,35,112,0.08)] sm:px-8 sm:py-8">

                <div className="flex gap-6">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F1EAF5] text-sm font-bold text-[#572692]">
                    01
                  </div>

                  <div>

                    <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
                      Participants
                    </h3>

                    <p className="mt-3 max-w-xl text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      You can contact us directly if you are looking for
                      support and would like to explore whether our services
                      may be suitable for you.
                    </p>

                  </div>

                </div>

              </div>


              {/* 02 */}
              <div className="group rounded-[1.75rem] border border-[#E5DCE9] bg-white px-6 py-7 shadow-[0_10px_35px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D7C2E4] hover:shadow-[0_18px_45px_rgba(63,35,112,0.08)] sm:px-8 sm:py-8">

                <div className="flex gap-6">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0F5E2] text-sm font-bold text-[#67962F]">
                    02
                  </div>

                  <div>

                    <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
                      Families and carers
                    </h3>

                    <p className="mt-3 max-w-xl text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      Families and carers can get in touch when they believe
                      additional support may be helpful.
                    </p>

                  </div>

                </div>

              </div>


              {/* 03 */}
              <div className="group rounded-[1.75rem] border border-[#E5DCE9] bg-white px-6 py-7 shadow-[0_10px_35px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D7C2E4] hover:shadow-[0_18px_45px_rgba(63,35,112,0.08)] sm:px-8 sm:py-8">

                <div className="flex gap-6">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F1EAF5] text-sm font-bold text-[#572692]">
                    03
                  </div>

                  <div>

                    <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
                      Support Coordinators
                    </h3>

                    <p className="mt-3 max-w-xl text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      Support Coordinators can refer participants when AINIM
                      may be able to provide an appropriate support.
                    </p>

                  </div>

                </div>

              </div>


              {/* 04 */}
              <div className="group rounded-[1.75rem] border border-[#E5DCE9] bg-white px-6 py-7 shadow-[0_10px_35px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D7C2E4] hover:shadow-[0_18px_45px_rgba(63,35,112,0.08)] sm:px-8 sm:py-8">

                <div className="flex gap-6">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0F5E2] text-sm font-bold text-[#67962F]">
                    04
                  </div>

                  <div>

                    <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
                      Professionals and providers
                    </h3>

                    <p className="mt-3 max-w-xl text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                      Allied health professionals, service providers and
                      other professionals can contact us to discuss a
                      potential referral.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </Container>

      </section>


      {/* =========================================================
    04. WHAT YOU CAN EXPECT
========================================================= */}
<section className="relative overflow-hidden bg-[#F1EAF5] py-20 sm:py-24 lg:py-32">

  {/* BACKGROUND ARTWORK */}

  <div
    className="pointer-events-none absolute -right-[240px] -top-[240px] h-[650px] w-[650px] rounded-full border border-[#D8C9E1]/80"
    aria-hidden="true"
  />

  <div
    className="pointer-events-none absolute -left-[180px] bottom-[-220px] h-[500px] w-[500px] rounded-full bg-[#7BA34A]/[0.045]"
    aria-hidden="true"
  />

  <Container className="relative z-10">

    {/* HEADER */}

    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">

      <div>

        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
          WHAT YOU CAN EXPECT
        </p>

        <h2 className="mt-5 max-w-lg text-4xl font-bold leading-[0.92] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.5rem]">
          Clear from
          <br />
          the first
          <br />
          <span className="text-[#572692]">
            conversation.
          </span>
        </h2>

      </div>

      <p className="max-w-2xl text-base leading-7 text-[#625E65] sm:text-lg sm:leading-8 lg:pb-2">
        Once we receive a referral, our focus is on understanding the
        situation first and making the next step clear.
      </p>

    </div>


    {/* PROCESS */}

    <div className="relative mt-10 lg:mt-14">

      {/* CONNECTING LINE */}

      <div
        className="pointer-events-none absolute left-[2.25rem] top-10 hidden h-px w-[calc(100%-4.5rem)] bg-[#D4C5DD] lg:block"
        aria-hidden="true"
      />

      <div className="grid gap-5 lg:grid-cols-3">

        {/* STEP 01 */}

        <div className="relative rounded-[2rem] border border-[#DED1E5] bg-white/75 p-6 shadow-[0_18px_45px_rgba(63,35,112,0.06)] backdrop-blur-sm sm:p-7">

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#572692] text-lg font-bold text-white shadow-[0_8px_20px_rgba(87,38,146,0.2)]">
            01
          </div>

          <div className="mt-7">

            <p className="text-xs font-bold uppercase tracking-[0.25em] translate-y-4 text-[#7BA34A]">
              FIRST
            </p>

            <h3 className="mt-3 text-2xl translate-y-4 font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
              We review the referral.
            </h3>

            <p className="mt-4 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
              We look at the information provided to understand the
              participant, their circumstances and the support being
              considered.
            </p>

          </div>

        </div>


        {/* STEP 02 */}

        <div className="relative rounded-[2rem] border border-[#DEDCCF] bg-white/75 p-7 shadow-[0_18px_45px_rgba(63,35,112,0.06)] backdrop-blur-sm sm:p-8">

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#7BA34A] text-lg font-bold text-white shadow-[0_8px_20px_rgba(103,150,47,0.2)]">
            02
          </div>

          <div className="mt-10">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#7BA34A]">
              NEXT
            </p>

            <h3 className="mt-3 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
              We have a conversation.
            </h3>

            <p className="mt-4 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
              Where appropriate, we can talk through the participant's
              needs, goals and circumstances and answer any questions.
            </p>

          </div>

        </div>


        {/* STEP 03 */}

        <div className="relative rounded-[2rem] border border-[#DED1E5] bg-white/75 p-7 shadow-[0_18px_45px_rgba(63,35,112,0.06)] backdrop-blur-sm sm:p-8">

          <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-[#572692] text-lg font-bold text-white shadow-[0_8px_20px_rgba(87,38,146,0.2)]">
            03
          </div>

          <div className="mt-10">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#7BA34A]">
              THEN
            </p>

            <h3 className="mt-3 text-2xl font-bold tracking-[-0.035em] text-[#29272D] sm:text-3xl">
              We work out what's next.
            </h3>

            <p className="mt-4 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
              If the referral is suitable, we can discuss availability and
              the practical steps involved in getting support started.
            </p>

          </div>

        </div>

      </div>

    </div>


    {/* CLOSING STATEMENT */}

<div className="mt-8 flex justify-end lg:mt-10">

  <div className="relative max-w-2xl translate-y-6 border-l-4 border-[#7BA34A] pl-6 sm:pl-8">

    <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#7BA34A]">
      THE AIM
    </p>

    <p className="mt-3 text-xl font-medium leading-8 tracking-[-0.02em] text-[#514C55] sm:text-2xl sm:leading-9">
      A clear starting point, a straightforward conversation and a better
      understanding of what happens next.
    </p>

  </div>

</div>

  </Container>

</section>


    {/* =========================================================
    05. INFORMATION TO INCLUDE
========================================================= */}
<section className="relative overflow-hidden bg-[#FFF9FA] py-16 sm:py-20 lg:py-24">

  {/* BACKGROUND DETAIL */}

  <div
    className="pointer-events-none absolute -right-[260px] top-[-180px] h-[620px] w-[620px] rounded-full bg-[#EEF5DE]/65"
    aria-hidden="true"
  />

  <div
    className="pointer-events-none absolute right-[80px] top-[80px] h-[470px] w-[470px] rounded-full border border-[#DDE8C8]"
    aria-hidden="true"
  />

  <Container className="relative z-10">

    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

      {/* LEFT */}

      <div>

        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
          BEFORE YOU REFER
        </p>

        <h2 className="mt-5 max-w-lg text-4xl font-bold leading-[0.92] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.5rem]">
          The more we
          <br />
          understand,
          <br />
          <span className="text-[#572692]">
            the better.
          </span>
        </h2>

        <div className="mt-8 h-px w-20 bg-[#7BA34A]" />

        <p className="mt-7 max-w-md text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
          A little context can help us understand the participant and
          approach the referral with the right information from the start.
        </p>

      </div>


      {/* RIGHT */}

      <div>

        <p className="max-w-2xl text-lg font-medium leading-8 text-[#514C55] sm:text-xl sm:leading-9">
          Helpful referral information can give us a clearer picture of the
          participant and the support they may be looking for.
        </p>


        <div className="mt-10 space-y-0 border-t border-[#DED5E2]">

          {/* 01 */}

          <div className="group grid gap-5 border-b border-[#DED5E2] py-7 sm:grid-cols-[64px_0.75fr_1fr] sm:items-center sm:gap-8">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDE2F2] text-sm font-bold text-[#572692] transition-transform duration-300 group-hover:scale-110">
              01
            </div>

            <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
              Participant details
            </h3>

            <p className="text-base leading-7 text-[#77717A]">
              Basic information and preferred contact details.
            </p>

          </div>


          {/* 02 */}

          <div className="group grid gap-5 border-b border-[#DED5E2] py-7 sm:grid-cols-[64px_0.75fr_1fr] sm:items-center sm:gap-8">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF5DE] text-sm font-bold text-[#67962F] transition-transform duration-300 group-hover:scale-110">
              02
            </div>

            <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
              Support needs
            </h3>

            <p className="text-base leading-7 text-[#77717A]">
              What support is being considered and why.
            </p>

          </div>


          {/* 03 */}

          <div className="group grid gap-5 border-b border-[#DED5E2] py-7 sm:grid-cols-[64px_0.75fr_1fr] sm:items-center sm:gap-8">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EDE2F2] text-sm font-bold text-[#572692] transition-transform duration-300 group-hover:scale-110">
              03
            </div>

            <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
              Goals and priorities
            </h3>

            <p className="text-base leading-7 text-[#77717A]">
              What the participant wants to work towards.
            </p>

          </div>


          {/* 04 */}

          <div className="group grid gap-5 border-b border-[#DED5E2] py-7 sm:grid-cols-[64px_0.75fr_1fr] sm:items-center sm:gap-8">

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EEF5DE] text-sm font-bold text-[#67962F] transition-transform duration-300 group-hover:scale-110">
              04
            </div>

            <h3 className="text-xl font-bold tracking-[-0.03em] text-[#29272D] sm:text-2xl">
              Relevant context
            </h3>

            <p className="text-base leading-7 text-[#77717A]">
              Anything important for us to understand before making contact.
            </p>

          </div>

        </div>


        {/* SMALL CLOSING NOTE */}

        <div className="mt-8 flex items-start gap-4">

          <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#7BA34A]" />

          <p className="max-w-xl text-sm leading-6 text-[#77717A] sm:text-base">
            You do not need to have every detail before making a referral.
            The information available at the time can simply give us a
            starting point.
          </p>

        </div>

      </div>

    </div>

  </Container>

</section>


      {/* =========================================================
          06. CTA
      ========================================================= */}
      <section className="bg-[#FFF9FA] pb-20 sm:pb-24 lg:pb-32">

        <Container>

          <div className="relative overflow-hidden rounded-[2.5rem] bg-[#572692] px-7 py-12 sm:px-10 sm:py-14 lg:px-16 lg:py-16">

            {/* Organic background shapes */}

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
                  MAKE A REFERRAL
                </p>

                <h2 className="mt-5 max-w-xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl lg:text-[4rem]">
                  Ready to start
                  <br />
                  the conversation?
                </h2>

                <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                  Send us a referral and our team can review the information
                  provided and discuss the next steps with you.
                </p>

              </div>


              <a
                href="/contact"
                className="group inline-flex min-h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#7BA34A] hover:text-white sm:px-9"
              >
                Make a referral
                <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

            </div>

          </div>

        </Container>

      </section>

    </main>
  );
}