import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/sections/Header";
import Footer from "./components/sections/Footer";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Participants from "./pages/Participants";
import Referrals from "./pages/Referrals";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";

import SpecialisedSupportCoordination from "./pages/services/SpecialisedSupportCoordination";
import PsychosocialRecoveryCoaching from "./pages/services/PsychosocialRecoveryCoaching";
import SupportCoordination from "./pages/services/SupportCoordination";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="min-h-screen bg-[#FFF9FA]">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/services" element={<Services />} />

          <Route
            path="/services/specialised-support-coordination"
            element={<SpecialisedSupportCoordination />}
          />

          <Route
            path="/services/psychosocial-recovery-coaching"
            element={<PsychosocialRecoveryCoaching />}
          />

          <Route
            path="/services/support-coordination"
            element={<SupportCoordination />}
          />

          <Route path="/participants" element={<Participants />} />

          <Route path="/referrals" element={<Referrals />} />

          <Route path="/careers" element={<Careers />} />

          <Route path="/contact" element={<Contact />} />

          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          <Route path="/terms" element={<Terms />} />

          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}