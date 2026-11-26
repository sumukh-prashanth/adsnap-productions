import { ContactExperience } from "@/components/contact";
import { CircularGallerySection } from "@/components/portfolio";
import {
  HeroSection,
  ProcessSection,
  TeamSection,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProcessSection />
      <CircularGallerySection />
      <TeamSection />
      <ContactExperience embedded />
    </>
  );
}
