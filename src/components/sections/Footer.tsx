import australianFlag from "../../assets/australian.svg";
import aboriginalFlag from "../../assets/aboriginal.svg";
import torresStraitFlag from "../../assets/torres-strait.svg";
import Container from "../layout/Container";
import footerImage from "../../assets/footer/footer-image.png";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#FFF9FA]">

      {/* Soft organic background shapes */}
      <div
        className="pointer-events-none absolute -bottom-40 -left-40 h-[420px] w-[420px] rounded-full bg-[#E9DDF0]/60"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-[#EEF5DE]/70"
        aria-hidden="true"
      />

      <Container className="relative z-10">

        {/* MAIN FOOTER */}
        <div className="border-t border-[#E7DEE9] pt-14 pb-10 sm:pt-16 sm:pb-10 lg:pt-20 lg:pb-12">

          <div className="grid gap-12 lg:grid-cols-[1.1fr_1.15fr_0.8fr_1.35fr] lg:gap-12">

            {/* BRAND */}
            <div className="max-w-sm mx-auto mb-[-16px] lg:mb-0 lg:mx-0 text-center">

 <a
  href="/"
  aria-label="Ainim Support Services home"
  className="inline-flex"
>
  <img
    src={footerImage}
    alt="Ainim Support Services"
    className="mx-auto h-auto w-[280px] translate-x-0 lg:mx-0 lg:translate-x-2"
  />
</a>

<p className="mx-auto mt-7 max-w-sm -translate-y-13 text-center text-base leading-7 text-[#514C55]">                Providing personalised NDIS support that promotes
                independence, inclusion and wellbeing. Our team walks
                alongside you every step of the way.
              </p>

              {/* SOCIAL / CONTACT ICONS */}
              <div className="mt-7 flex items-center justify-center translate-x-0 -translate-y-9 gap-3 lg:justify-start lg:translate-x-6">

                {/* Facebook */}
                <a
                  href="#"
                  aria-label="Facebook"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E4D8E8] text-[#527F7D] transition-all duration-300 hover:-translate-y-1 hover:border-[#572692] hover:bg-[#572692] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M14 8h3V4.5c-.5-.1-1.7-.2-3.1-.2-3.1 0-5.2 1.9-5.2 5.4V12H5v4h3.7v8h4.5v-8h3.7l.6-4h-4.3V10c0-1.2.3-2 1.8-2z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="#"
                  aria-label="Instagram"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E4D8E8] text-[#527F7D] transition-all duration-300 hover:-translate-y-1 hover:border-[#572692] hover:bg-[#572692] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="17.3"
                      cy="6.7"
                      r="1"
                      fill="currentColor"
                    />
                  </svg>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@ainimsupportservices.com.au"
                  aria-label="Email"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E4D8E8] text-[#527F7D] transition-all duration-300 hover:-translate-y-1 hover:border-[#572692] hover:bg-[#572692] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M4 7l8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

                {/* Phone */}
                <a
                  href="tel:1800560694"
                  aria-label="Call Ainim Support Services"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E4D8E8] text-[#527F7D] transition-all duration-300 hover:-translate-y-1 hover:border-[#572692] hover:bg-[#572692] hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path
                      d="M6.5 3.5l3 2.5-2 3.5c1.2 2.5 3 4.3 5.5 5.5l3.5-2 2.5 3c.5.7.4 1.7-.2 2.2l-1.7 1.4c-.7.6-1.7.7-2.5.3C8.3 17.2 6.8 15.7 4.3 9.4c-.4-.8-.3-1.8.3-2.5L6 5.2c.5-.6 1.5-.7 2.2-.2z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>

              </div>
            </div>


            {/* CONTACT */}
            <div className="text-center lg:text-left">

              <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-[#DDA7B5]">
                CONTACT
              </p>

              <div className="mt-7 space-y-5">

                {/* Phone */}
                <a
                  href="tel:1800560694"
                  className="flex items-start justify-center gap-4 translate-x-[-5%] text-base leading-6 text-[#527F7D] lg:translate-x-0 lg:justify-start"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DDA7B5]"
                    aria-hidden="true"
                  >
                    <path
                      d="M6.5 3.5l3 2.5-2 3.5c1.2 2.5 3 4.3 5.5 5.5l3.5-2 2.5 3c.5.7.4 1.7-.2 2.2l-1.7 1.4c-.7.6-1.7.7-2.5.3C8.3 17.2 6.8 15.7 4.3 9.4c-.4-.8-.3-1.8.3-2.5L6 5.2c.5-.6 1.5-.7 2.2-.2z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span>1800 560 694</span>
                </a>

                {/* Email */}
                <a
                  href="mailto:info@ainimsupportservices.com.au"
                  className="flex items-start justify-center gap-4 translate-x-[-1%] text-base leading-6 text-[#527F7D] lg:translate-x-0 lg:justify-start"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DDA7B5]"
                    aria-hidden="true"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M4 7l8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span className="whitespace-nowrap text-sm sm:text-base">
  info@ainimsupportservices.com.au
</span>
                </a>

                {/* Thomastown */}
                <div className="flex items-start justify-center gap-4 translate-x-[-3%] text-base leading-6 text-[#527F7D] lg:translate-x-0 lg:justify-start">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DDA7B5]"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="9"
                      r="2.3"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>

                  <span>
                    268 Level 1, Settlement Rd
                    <br />
                    Thomastown VIC 3074
                  </span>
                </div>

                {/* WA */}
                <div className="flex items-start justify-center gap-4 translate-x-[-3%] text-base leading-6 text-[#527F7D] lg:translate-x-0 lg:justify-start">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DDA7B5]"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="9"
                      r="2.3"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>

                  <span>
                    314b Walter Road West
                    <br />
                    Morley WA 6062
                  </span>
                </div>

                {/* Hours */}
                <div className="flex items-start justify-center gap-4 translate-x-[-4%] text-base leading-6 text-[#527F7D] lg:translate-x-0 lg:justify-start">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#DDA7B5]"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="8.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M12 7v5l3.5 2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>

                  <span>
                    Monday – Friday
                    <br />
                    9:00AM – 05:00PM
                  </span>
                </div>

              </div>
            </div>


            {/* COMPANY */}
            <div>

              <p className="text-center text-xs font-bold uppercase tracking-[0.3em] text-[#DDA7B5]">
                COMPANY
              </p>

              <nav className="mt-7 flex items-center flex-col gap-4">

<Link
  to="/about"
  className="translate-x-[-3%] text-base text-[#527F7D] transition-colors duration-300 hover:text-[#572692] lg:translate-x-0"
>
  About
</Link>

<Link
  to="/services"
  className="text-base text-[#527F7D] transition-colors duration-300 hover:text-[#572692]"
>
  Our Services
</Link>

<Link
  to="/referrals"
  className="text-base text-[#527F7D] transition-colors duration-300 hover:text-[#572692]"
>
  Referrals
</Link>

<Link
  to="/contact"
  className="text-base text-[#527F7D] transition-colors duration-300 hover:text-[#572692]"
>
  Contact
</Link>

              </nav>
            </div>


            {/* ACKNOWLEDGEMENT */}
            <div>

              <p className="text-center text-xs font-bold uppercase leading-7 -translate-y-2 tracking-[0.3em] text-[#DDA7B5]">
                ACKNOWLEDGEMENT OF
                <br />
                COUNTRY
              </p>

              <p className="mt-7 text-center text-base leading-8 -translate-y-6 text-[#527F7D] lg:text-left">
                AINIM Support Services acknowledges the Traditional Custodians
                of Country throughout Autralia and recognises their continuing
                connection to land, waters and community. We pay our respects
                to Elders past and present and extend that respect to all
                Aboriginal and Torres Strait Islander peoples today.
              </p>

            </div>

          </div>
        </div>


        {/* BOTTOM BAR */}
        <div className="border-t border-[#E7DEE9] py-6 sm:py-7">

          <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">

            <div className="text-sm text-[#8A8490]">
              © 2026 Ainim Support Services. All rights reserved.
            </div>

            {/* FLAGS */}
            <div className="flex items-center gap-4">

              <img
                src={australianFlag}
                alt="Australian flag"
                className="h-9 w-auto sm:h-10"
              />

              <img
                src={aboriginalFlag}
                alt="Aboriginal flag"
                className="h-9 w-auto sm:h-10"
              />

              <img
                src={torresStraitFlag}
                alt="Torres Strait Islander flag"
                className="h-9 w-auto sm:h-10"
              />

            </div>

          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-[#8A8490] sm:justify-start">

            <a
              href="/privacy-policy"
              className="transition-colors duration-300 hover:text-[#572692]"
            >
              Privacy Policy
            </a>

            <a
              href="/terms"
              className="transition-colors duration-300 hover:text-[#572692]"
            >
              Terms & Conditions
            </a>

          </div>

        </div>

      </Container>
    </footer>
  );
}