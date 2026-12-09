import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import HeroSection from './sections/HeroSection';
import HighlightsSection from './sections/HighlightsSection';
import ProjectsSection from './sections/ProjectsSection';
import ServicesSection from './sections/ServicesSection';
import WorkSection from './sections/WorkSection';

export default function App() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <WorkSection />
        <ServicesSection />
        <HighlightsSection />
      </main>
      <ContactSection />
    </>
  );
}
