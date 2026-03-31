import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Contact from './components/Contact';

// Home sections
import AboutSociety from './pages/Home/AboutSociety';
import GlimpsesSection from './pages/Home/Glimpsessection';
import MembershipSection from './pages/Home/Membershipsection';
import ResourcesSection from './pages/Home/Resourcessection';
import HeroSection from './pages/Home/HeroSection';

// Other pages
import AimsObjective from './pages/Home/AimsObjective';
import VisionMission from './pages/Home/VisionMission';
import GoverningCouncil from './pages/Home/GoverningCouncil';
import INCOLD from './pages/Home/INCOLD';

// Membership
import JoinIncold from './pages/Membership/JoinIncold';
import BenefitsOfMembership from './pages/Membership/BenefitsOfMembership';
import InstitutionalMembershipForm from './pages/Membership/Institutional Membership Form';
import IndividualMembershipForm from './pages/Membership/Individual Membership Form';

// Publications
import IncoldPublications from './pages/Publications/Incoldpublication';
import Journals from './pages/Publications/Journals';

// Committees
import TechnicalCommittees from './pages/Committees/TechnicalCommittees';

// Events
import Forthcoming from './pages/Events/Forthcoming';

import PhotoGallery from './pages/Events/PhotoGallery';
import PastEvents from './pages/Events/PastEvents'; 

// YPF
import Reports from './pages/Incold ypf/Reports';
import Background from './pages/Incold ypf/Background';
import GoverningBody from './pages/Incold ypf/GoverningBody';
import ThemesEventsActivities from './pages/Incold ypf/ThemesEventsActivities';
import TermsOfReference from './pages/Incold ypf/Termsofreference';
import IncoldYpf from './pages/Incold ypf/Incoldypf';


const ScrollToTopHandler = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};


const HomePage = () => (
  <>
    <HeroSection />
    <div className="container">
      <AboutSociety />
      <div className="section-gap" />
      <GlimpsesSection />
      <div className="section-gap" />
      <MembershipSection />
      <div className="section-gap" />
      <ResourcesSection />
    </div>
  </>
);

const PageLayout = ({ children }) => (
  <main className="page-wrapper">
    {children}
  </main>
);


const MainLayout = ({ children }) => (
  <>
    <Header />
    {children}
    <Footer />
  </>
);

const App = () => {
  return (
    <Router>
      <ScrollToTopHandler />
      <div className="app-root">
        <Routes>
          <Route
            path="/*"
            element={
              <MainLayout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/contact-us" element={<PageLayout><Contact /></PageLayout>} />
                  <Route path="/aims-objectives" element={<PageLayout><AimsObjective /></PageLayout>} />
                  <Route path="/vision-mission" element={<PageLayout><VisionMission /></PageLayout>} />
                  <Route path="/governing-council" element={<PageLayout><GoverningCouncil /></PageLayout>} />
                  <Route path="/incold" element={<PageLayout><INCOLD /></PageLayout>} />

                  <Route path="/join-incold" element={<PageLayout><JoinIncold /></PageLayout>} />
                  <Route path="/benefits" element={<PageLayout><BenefitsOfMembership /></PageLayout>} />
                  <Route path="/institutional-membership" element={<PageLayout><InstitutionalMembershipForm /></PageLayout>} />
                  <Route path="/individual-membership" element={<PageLayout><IndividualMembershipForm /></PageLayout>} />

                  <Route path="/publications" element={<PageLayout><IncoldPublications /></PageLayout>} />
                  <Route path="/journals" element={<PageLayout><Journals /></PageLayout>} />

                  <Route path="/technical-committees" element={<PageLayout><TechnicalCommittees /></PageLayout>} />
                  <Route path="/forthcoming-events" element={<PageLayout><Forthcoming /></PageLayout>} />
                  <Route path="/photo-gallery" element={<PageLayout><PhotoGallery /></PageLayout>} />
                  <Route path="/past-events" element={<PageLayout><PastEvents /></PageLayout>} />

                  <Route path="/ypf-reports" element={<PageLayout><Reports /></PageLayout>} />
                  <Route path="/ypf-background" element={<PageLayout><Background /></PageLayout>} />
                  <Route path="/ypf-governing-body" element={<PageLayout><GoverningBody /></PageLayout>} />
                  <Route path="/ypf-activities" element={<PageLayout><ThemesEventsActivities /></PageLayout>} />
                  <Route path="/ypf-terms" element={<PageLayout><TermsOfReference /></PageLayout>} />
                  <Route path="/ypf-in-icold" element={<PageLayout><IncoldYpf /></PageLayout>} />
                </Routes>
              </MainLayout>
            }
          />

        </Routes>
      </div>
    </Router>
  );
};

export default App;
