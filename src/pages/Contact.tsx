import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Container from "../components/layout/Container";
import Reveal from "../components/Reveal";

export default function Contact() {
  const [searchParams] = useSearchParams();

  const [type, setType] = useState<"enquiry" | "referral">(
    searchParams.get("type") === "referral" ? "referral" : "enquiry"
  );

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    organisation: "",
    participantName: "",
    participantDob: "",
    ndisNumber: "",
    diagnosis: "",
    serviceRequired: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      setStatus("error");
      return;
    }

    if (type === "referral") {
      if (
        !formData.organisation.trim() ||
        !formData.participantName.trim() ||
        !formData.serviceRequired.trim()
      ) {
        setStatus("error");
        return;
      }
    }

    setStatus("sending");

    try {
      const form = new FormData();

      form.append("type", type);
      form.append("firstName", formData.firstName);
      form.append("lastName", formData.lastName);
      form.append("name", `${formData.firstName} ${formData.lastName}`);
      form.append("email", formData.email);
      form.append("phone", formData.phone);
      form.append("organisation", formData.organisation);
      form.append("participantName", formData.participantName);
      form.append("participantDob", formData.participantDob);
      form.append("ndisNumber", formData.ndisNumber);
      form.append("diagnosis", formData.diagnosis);
      form.append("serviceRequired", formData.serviceRequired);
      form.append("message", formData.message);

      const response = await fetch("/contact-handler.php", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Submission failed");
      }

      setStatus("success");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        organisation: "",
        participantName: "",
        participantDob: "",
        ndisNumber: "",
        diagnosis: "",
        serviceRequired: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <main className="bg-[#FFF9FA]">

      {/* =========================================================
          01. CONTACT HERO
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-28">
        <Reveal>

          <div
            className="pointer-events-none absolute -right-[220px] -top-[220px] h-[620px] w-[620px] rounded-full bg-[#E9DDF0]/55"
            aria-hidden="true"
          />

          <div
            className="pointer-events-none absolute -left-[180px] bottom-[-240px] h-[500px] w-[500px] rounded-full bg-[#EEF5DE]/55"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-24">

              {/* LEFT */}

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  GET IN TOUCH
                </p>

                <h1 className="mt-5 max-w-xl text-5xl font-bold leading-[0.9] tracking-[-0.06em] text-[#3F2370] sm:text-6xl lg:text-[5.5rem]">
                  Let’s start
                  <br />
                  with a
                  <br />
                  <span className="text-[#572692]">
                    conversation.
                  </span>
                </h1>

              </div>

              {/* RIGHT */}

              <div className="relative">

                <div className="max-w-2xl">

                  <p className="text-xl font-medium leading-8 tracking-[-0.02em] text-[#514C55] sm:text-2xl sm:leading-9">
                    Whether you are looking for support, making a referral or
                    simply want to understand your options, we are here to
                    listen.
                  </p>

                  <p className="mt-7 text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                    Get in touch with AINIM and tell us a little about what
                    you need. We can help you understand the next step and
                    work out where to go from there.
                  </p>

                  <div className="mt-10 h-px w-20 bg-[#7BA34A]" />

                  <p className="mt-6 text-sm leading-6 text-[#77717A] sm:text-base">
                    You do not need to have everything figured out before
                    contacting us.
                  </p>

                </div>

              </div>

            </div>

          </Container>

        </Reveal>
      </section>

      {/* =========================================================
          02. SEND AN ENQUIRY
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-28">
        <Reveal>

          <div
            className="pointer-events-none absolute -left-[260px] top-[80px] h-[520px] w-[520px] rounded-full bg-[#EEF5DE]/50"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

              {/* LEFT */}

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  SEND AN ENQUIRY
                </p>

                <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.92] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Tell us what
                  <br />
                  you need
                  <br />
                  <span className="text-[#572692]">
                    help with.
                  </span>
                </h2>

                <p className="mt-7 max-w-md text-base leading-7 text-[#77717A] sm:text-lg sm:leading-8">
                  You can use the form to send us a general enquiry. If you
                  are making a referral, our referral pathway may be more
                  suitable.
                </p>

              </div>

              {/* FORM */}

              <div className="rounded-[2.5rem] border border-[#E3D9E7] bg-white p-7 shadow-[0_20px_55px_rgba(63,35,112,0.06)] sm:p-9 lg:p-10">

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A]">
                  I WOULD LIKE TO
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">

                  <button
                    type="button"
                    onClick={() => {
                      setType("enquiry");
                      setStatus("idle");
                    }}
                    className={`
                      rounded-xl
                      border
                      px-5
                      py-4
                      text-sm
                      font-bold
                      transition-all
                      duration-300
                      ${
                        type === "enquiry"
                          ? "border-[#572692] bg-[#572692] text-white shadow-[0_8px_20px_rgba(87,38,146,0.16)]"
                          : "border-[#D8CEDD] bg-white text-[#29272D] hover:border-[#7BA34A] hover:bg-[#EEF5DE]/40"
                      }
                    `}
                  >
                    Make an Enquiry
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setType("referral");
                      setStatus("idle");
                    }}
                    className={`
                      rounded-xl
                      border
                      px-5
                      py-4
                      text-sm
                      font-bold
                      transition-all
                      duration-300
                      ${
                        type === "referral"
                          ? "border-[#572692] bg-[#572692] text-white shadow-[0_8px_20px_rgba(87,38,146,0.16)]"
                          : "border-[#D8CEDD] bg-white text-[#29272D] hover:border-[#7BA34A] hover:bg-[#EEF5DE]/40"
                      }
                    `}
                  >
                    Make a Referral
                  </button>

                </div>

                {/* SUCCESS */}

                {status === "success" && (
                  <div className="mt-8 rounded-2xl bg-[#EEF5DE] px-5 py-4 text-sm leading-6 text-[#3F5F27]">
                    Thank you. Your submission has been received and our team
                    will be in touch shortly.
                  </div>
                )}

                {/* ERROR */}

                {status === "error" && (
                  <div className="mt-8 rounded-2xl bg-red-50 px-5 py-4 text-sm leading-6 text-red-700">
                    Something went wrong. Please check the required fields and
                    try again.
                  </div>
                )}

                <form
                  noValidate
                  onSubmit={handleSubmit}
                  className="mt-8 grid gap-5"
                >

                  {/* NAME */}

                  <div className="grid gap-5 sm:grid-cols-2">

                    <div>

                      <label
                        htmlFor="firstName"
                        className="text-sm font-bold text-[#29272D]"
                      >
                        First name
                      </label>

                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        value={formData.firstName}
                        onChange={handleChange}
                        className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                      />

                    </div>

                    <div>

                      <label
                        htmlFor="lastName"
                        className="text-sm font-bold text-[#29272D]"
                      >
                        Last name
                      </label>

                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        value={formData.lastName}
                        onChange={handleChange}
                        className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                      />

                    </div>

                  </div>

                  {/* EMAIL */}

                  <div>

                    <label
                      htmlFor="email"
                      className="text-sm font-bold text-[#29272D]"
                    >
                      Email address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                    />

                  </div>

                  {/* PHONE */}

                  <div>

                    <label
                      htmlFor="phone"
                      className="text-sm font-bold text-[#29272D]"
                    >
                      Phone number
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                    />

                  </div>

                  {/* REFERRAL FIELDS */}

                  {type === "referral" && (
                    <>

                      {/* ORGANISATION */}

                      <div>

                        <label
                          htmlFor="organisation"
                          className="text-sm font-bold text-[#29272D]"
                        >
                          Organisation
                        </label>

                        <input
                          id="organisation"
                          name="organisation"
                          type="text"
                          value={formData.organisation}
                          onChange={handleChange}
                          className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                        />

                      </div>

                      {/* PARTICIPANT NAME */}

                      <div>

                        <label
                          htmlFor="participantName"
                          className="text-sm font-bold text-[#29272D]"
                        >
                          Participant name
                        </label>

                        <input
                          id="participantName"
                          name="participantName"
                          type="text"
                          value={formData.participantName}
                          onChange={handleChange}
                          className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                        />

                      </div>

                      {/* DATE OF BIRTH + NDIS NUMBER */}

                      <div className="grid gap-5 sm:grid-cols-2">

                        <div>

                          <label
                            htmlFor="participantDob"
                            className="text-sm font-bold text-[#29272D]"
                          >
                            Date of birth
                          </label>

                          <input
                            id="participantDob"
                            name="participantDob"
                            type="date"
                            value={formData.participantDob}
                            onChange={handleChange}
                            className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                          />

                        </div>

                        <div>

                          <label
                            htmlFor="ndisNumber"
                            className="text-sm font-bold text-[#29272D]"
                          >
                            NDIS number
                          </label>

                          <input
                            id="ndisNumber"
                            name="ndisNumber"
                            type="text"
                            value={formData.ndisNumber}
                            onChange={handleChange}
                            placeholder="NDIS number"
                            className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                          />

                        </div>

                      </div>

                      {/* DIAGNOSIS */}

                      <div>

                        <label
                          htmlFor="diagnosis"
                          className="text-sm font-bold text-[#29272D]"
                        >
                          Diagnosis
                        </label>

                        <textarea
                          id="diagnosis"
                          name="diagnosis"
                          value={formData.diagnosis}
                          onChange={handleChange}
                          rows={3}
                          placeholder="Primary diagnosis or relevant information"
                          className="mt-2 w-full resize-none rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 py-3 text-sm leading-6 text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                        />

                      </div>

                      {/* SERVICE REQUIRED */}

                      <div>

                        <label
                          htmlFor="serviceRequired"
                          className="text-sm font-bold text-[#29272D]"
                        >
                          Service required
                        </label>

                        <input
                          id="serviceRequired"
                          name="serviceRequired"
                          type="text"
                          value={formData.serviceRequired}
                          onChange={handleChange}
                          className="mt-2 h-12 w-full rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 text-sm text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                        />

                      </div>

                    </>
                  )}

                  {/* MESSAGE */}

                  <div>

                    <label
                      htmlFor="message"
                      className="text-sm font-bold text-[#29272D]"
                    >
                      {type === "referral"
                        ? "Brief referral information"
                        : "How can we help?"}
                    </label>

                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="mt-2 w-full resize-none rounded-xl border border-[#DDD4E1] bg-[#FFF9FA] px-4 py-3 text-sm leading-6 text-[#29272D] outline-none transition placeholder:text-[#938C96] focus:border-[#7A4CA8] focus:ring-2 focus:ring-[#E9DDF0]"
                    />

                  </div>

                  {/* SUBMIT */}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group mt-2 inline-flex min-h-14 w-full items-center justify-center rounded-2xl bg-[#572692] px-7 text-base font-bold text-white shadow-[0_12px_30px_rgba(87,38,146,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#67962F] hover:shadow-[0_16px_35px_rgba(103,150,47,0.2)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending"
                      ? "Sending..."
                      : type === "referral"
                      ? "Submit Referral"
                      : "Send Enquiry"}

                    <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>

                </form>

              </div>

            </div>

          </Container>

        </Reveal>
      </section>

      {/* =========================================================
          03. CONTACT OPTIONS
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#F1EAF5] py-16 sm:py-20 lg:py-24">
        <Reveal>

          <div
            className="pointer-events-none absolute -right-[220px] -top-[240px] h-[620px] w-[620px] rounded-full border border-[#D8C9E1]/80"
            aria-hidden="true"
          />

          <Container className="relative z-10">

            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

              {/* LEFT */}

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  CONTACT AINIM
                </p>

                <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.92] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Choose the
                  <br />
                  way that
                  <br />
                  <span className="text-[#572692]">
                    works for you.
                  </span>
                </h2>

              </div>

              {/* RIGHT */}

              <div className="space-y-4 -translate-x-3 lg:translate-x-0">

                {/* PHONE */}

                <a
                  href="tel:1800560694"
                  className="group flex min-w-0 items-center justify-between rounded-[1.75rem] border border-[#DED1E5] bg-white/80 px-6 py-6 shadow-[0_12px_35px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#CDB5DC] hover:shadow-[0_18px_45px_rgba(63,35,112,0.08)] sm:px-8 sm:py-7"
                >

                  <div className="flex min-w-0 items-center gap-4 sm:gap-5">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EDE2F2] text-[#572692]">

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 4h3l2 5-2 2c1 2.2 2.8 4 5 5l2-2 5 2v3c0 1-1 2-2 2C10.3 21 3 13.7 3 5c0-1 1-2 2-2Z"
                        />
                      </svg>

                    </div>

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7BA34A]">
                        CALL US
                      </p>

                      <p className="mt-1 text-xl font-bold tracking-[-0.025em] text-[#29272D] sm:text-2xl">
                        1800 560 694
                      </p>

                    </div>

                  </div>

                  <span className="text-xl text-[#572692] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>

                </a>

                {/* EMAIL */}

                <a
                  href="mailto:info@ainimsupportservices.com.au"
                  className="group flex min-w-0 items-center justify-between rounded-[1.75rem] border border-[#DEDCCF] bg-white/80 px-6 py-6 shadow-[0_12px_35px_rgba(63,35,112,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D2DDBA] hover:shadow-[0_18px_45px_rgba(63,35,112,0.08)] sm:px-8 sm:py-7"
                >

                  <div className="flex min-w-0 items-center gap-5">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EEF5DE] text-[#67962F]">

                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                      >
                        <rect
                          x="3"
                          y="5"
                          width="18"
                          height="14"
                          rx="2"
                        />
                        <path d="m4 7 8 6 8-6" />
                      </svg>

                    </div>

                    <div>

                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7BA34A]">
                        EMAIL US
                      </p>

                      <p className="mt-1 text-base font-bold leading-6 tracking-[-0.025em] text-[#29272D] sm:text-xl">
                        info@ainimsupportservices.com.au
                      </p>

                    </div>

                  </div>

                  <span className="ml-3 shrink-0 text-xl text-[#67962F] transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>

                </a>

                {/* HOURS */}

                <div className="flex items-center gap-5 rounded-[1.75rem] border border-[#DED1E5] bg-white/55 px-6 py-6 sm:px-8 sm:py-7">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EDE2F2] text-[#572692]">

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                    >
                      <circle cx="12" cy="12" r="8.5" />
                      <path
                        strokeLinecap="round"
                        d="M12 7v5l3 2"
                      />
                    </svg>

                  </div>

                  <div>

                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#7BA34A]">
                      OFFICE HOURS
                    </p>

                    <p className="mt-1 text-lg font-bold tracking-[-0.025em] text-[#29272D] sm:text-xl">
                      Monday – Friday
                    </p>

                    <p className="mt-1 text-sm leading-6 text-[#77717A] sm:text-base">
                      9:00 am – 5:00 pm
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </Container>

        </Reveal>
      </section>

      {/* =========================================================
          04. LOCATIONS
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA] py-20 sm:py-24 lg:py-28">
        <Reveal>

          <Container>

            <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

              {/* LEFT */}

              <div>

                <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#7BA34A] sm:text-sm">
                  WHERE TO FIND US
                </p>

                <h2 className="mt-5 max-w-md text-4xl font-bold leading-[0.92] tracking-[-0.055em] text-[#3F2370] sm:text-5xl lg:text-[4.25rem]">
                  Two locations,
                  <br />
                  <span className="text-[#572692]">
                    one team.
                  </span>
                </h2>

              </div>

              {/* RIGHT */}

              <div className="grid gap-5 sm:grid-cols-2">

                <div className="rounded-[2rem] border border-[#E3D9E7] bg-white p-7 shadow-[0_12px_35px_rgba(63,35,112,0.04)] sm:p-8">

                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#7BA34A]">
                    VICTORIA
                  </p>

                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.035em] text-[#29272D]">
                    Thomastown
                  </h3>

                  <p className="mt-3 text-base leading-7 text-[#77717A]">
                    268 Level 1, Settlement Rd
                    <br />
                    Thomastown VIC 3074
                  </p>

                </div>

                <div className="rounded-[2rem] border border-[#E3D9E7] bg-white p-7 shadow-[0_12px_35px_rgba(63,35,112,0.04)] sm:p-8">

                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#7BA34A]">
                    WESTERN AUSTRALIA
                  </p>

                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.035em] text-[#29272D]">
                    Morley
                  </h3>

                  <p className="mt-3 text-base leading-7 text-[#77717A]">
                    314b Walter Road West
                    <br />
                    Morley WA 6062
                  </p>

                </div>

              </div>

            </div>

          </Container>

        </Reveal>
      </section>

      {/* =========================================================
          06. FINAL CTA
      ========================================================= */}

      <section className="relative overflow-hidden bg-[#FFF9FA] pb-12 sm:pb-16 lg:pb-20">
        <Reveal>

          <Container>

            <div className="relative overflow-hidden rounded-[2.5rem] bg-[#572692] px-7 py-12 shadow-[0_25px_70px_rgba(87,38,146,0.16)] sm:px-10 sm:py-14 lg:px-16 lg:py-16">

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
                    AINIM SUPPORT SERVICES
                  </p>

                  <h2 className="mt-5 max-w-xl text-4xl font-bold leading-[0.95] tracking-[-0.05em] text-white sm:text-5xl lg:text-[4rem]">
                    Sometimes the
                    <br />
                    first step is simply
                    <br />
                    <span className="text-[#D8E9AE]">
                      reaching out.
                    </span>
                  </h2>

                  <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                    Tell us what is happening and we can help you work out
                    where to go from here.
                  </p>

                </div>

                <a
                  href="tel:1800560694"
                  className="group inline-flex min-h-14 shrink-0 items-center justify-center rounded-2xl bg-white px-7 text-base font-bold text-[#572692] shadow-[0_12px_30px_rgba(35,15,60,0.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#67962F] hover:text-white sm:px-9"
                >
                  Call AINIM
                  <span className="ml-3 text-xl transition-transform duration-300 group-hover:translate-x-1">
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