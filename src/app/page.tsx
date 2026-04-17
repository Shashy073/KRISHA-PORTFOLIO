import Hero from "@/components/sections/Hero";
import TrustMarquee from "@/components/sections/TrustMarquee";
import PortfolioGallery from "@/components/sections/PortfolioGallery";
import SkillSet from "@/components/sections/SkillSet";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustMarquee />
      <PortfolioGallery />
      <SkillSet />
      <About />
      <Contact />
    </main>
  );
}
