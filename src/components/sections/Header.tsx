import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Container from "../layout/Container";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Our Services",
    dropdown: [
      {
        label: "Support Coordination",
        href: "/services/support-coordination",
      },
      {
        label: "Specialised Support Coordination",
        href: "/services/specialised-support-coordination",
      },
      {
        label: "Psychosocial Recovery Coaching",
        href: "/services/psychosocial-recovery-coaching",
      },
    ],
  },
  { label: "Referrals", href: "/referrals" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-50 border-b border-[#EEE8EF] bg-[#FFFDFB]/95 backdrop-blur">
      <Container>

        <div className="flex min-h-[78px] items-center justify-between gap-6">

          {/* LOGO */}

          <a href="/" aria-label="AINIM Support Services home">
            <img
              src="/images/ainim-logo-header.png"
              alt="AINIM Support Services"
              className="h-auto w-[170px] sm:w-[190px]"
            />
          </a>


          {/* DESKTOP NAV */}

          <nav className="hidden items-center gap-7 lg:flex">

            {navigation.map((item) =>
              item.dropdown ? (
                <div
                  key={item.label}
                  className="group relative"
                >

                  <button
                    type="button"
                    className="flex items-center gap-2 text-sm font-medium text-[#4B474F] transition hover:text-[#6D4A91]"
                  >
                    {item.label}

                    <span className="text-xs transition-transform duration-200 group-hover:rotate-180">
                      ↓
                    </span>
                  </button>


                  <div className="pointer-events-none invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-4 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">

                    <div className="rounded-2xl border border-[#E9E0ED] bg-white p-2 shadow-[0_20px_50px_rgba(60,35,80,0.12)]">

                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem.label}
                          href={dropdownItem.href}
                          className="block rounded-xl px-4 py-3.5 text-sm font-medium leading-5 text-[#4B474F] transition hover:bg-[#F6F1F8] hover:text-[#6D4A91]"
                        >
                          {dropdownItem.label}
                        </a>
                      ))}

                    </div>

                  </div>

                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-[#4B474F] transition hover:text-[#6D4A91]"
                >
                  {item.label}
                </a>
              )
            )}


            {/* GET SUPPORT */}

            <a
              href="/contact?type=referral"
              className="rounded-full bg-[#6D4A91] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#67962F]"
            >
              Get Support →
            </a>

          </nav>


          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DDD6E1] text-[#29272D] lg:hidden"
          >
            {isOpen ? <FaTimes size={17} /> : <FaBars size={17} />}
          </button>

        </div>


        {/* MOBILE NAV */}

        {isOpen && (
          <nav className="border-t border-[#EEE8EF] py-5 lg:hidden">

            <div className="flex flex-col">

              {navigation.map((item) =>
                item.dropdown ? (
                  <div
                    key={item.label}
                    className="border-b border-[#F0EBF1] py-4"
                  >

                    <p className="text-base font-medium text-[#4B474F]">
                      {item.label}
                    </p>

                    <div className="mt-2 flex flex-col pl-4">

                      {item.dropdown.map((dropdownItem) => (
                        <a
                          key={dropdownItem.label}
                          href={dropdownItem.href}
                          onClick={() => setIsOpen(false)}
                          className="py-2.5 text-sm leading-5 text-[#6D6670] transition hover:text-[#6D4A91]"
                        >
                          {dropdownItem.label}
                        </a>
                      ))}

                    </div>

                  </div>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="border-b border-[#F0EBF1] py-4 text-base font-medium text-[#4B474F]"
                  >
                    {item.label}
                  </a>
                )
              )}


              {/* MOBILE GET SUPPORT */}

              <a
                href="/contact?type=referral"
                onClick={() => setIsOpen(false)}
                className="mt-5 inline-flex justify-center rounded-full bg-[#6D4A91] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#67962F]"
              >
                Get Support →
              </a>

            </div>

          </nav>
        )}

      </Container>
    </header>
  );
}