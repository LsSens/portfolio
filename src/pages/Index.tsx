import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ChatSection from "@/components/ChatSection";
import ContactSection from "@/components/ContactSection";

const Index = () => (
  <>
    <Navigation />
    <main>
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <ChatSection />
      <ContactSection />
    </main>
    <footer className="wrap pb-10 text-tinta-suave">
      <p>Lucas Sens, {new Date().getFullYear()}. Santos, SP.</p>
    </footer>
  </>
);

export default Index;
