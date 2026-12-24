import { Hero } from "@/components/hero";
import { HomeMotion } from "@/components/home-motion";
import { Introduction } from "@/components/introduction";
import { SelectedProjects } from "@/components/selected-projects";
import { ContactSection, Services, Stack } from "@/components/sections";
import "@/components/editorial.css";

export default function Home() {
  return (
    <HomeMotion>
      <div className="editorial-stage">
        <div className="editorial-stage__curtain">
          <div className="editorial-stage__mask"><Hero /></div>
          <div className="editorial-stage__edge diagonal-edge" aria-hidden="true" />
        </div>
        <Introduction />
      </div>
      <SelectedProjects />
      <Stack />
      <Services />
      <ContactSection />
    </HomeMotion>
  );
}
