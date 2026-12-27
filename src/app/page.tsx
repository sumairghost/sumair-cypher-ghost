import { Navbar } from "@/components/chrome/Navbar";
import { Footer } from "@/components/chrome/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { TheGhost } from "@/components/sections/TheGhost";
import { LabsIndex } from "@/components/sections/LabsIndex";
import { PhysicalLab } from "@/components/sections/PhysicalLab";
import { DigitalLab } from "@/components/sections/DigitalLab";
import { AiLab } from "@/components/sections/AiLab";
import { AgentCypher } from "@/components/sections/AgentCypher";
import { VisualOps } from "@/components/sections/VisualOps";
import { AerialTech } from "@/components/sections/AerialTech";
import { MusicSection } from "@/components/sections/MusicSection";
import { CurrentlyBuilding } from "@/components/sections/CurrentlyBuilding";
import { Approach } from "@/components/sections/Approach";
import { Connect } from "@/components/sections/Connect";
import { SITE, CONNECT } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sumair",
  alternateName: "Cypher Ghost",
  description: SITE.seo.description,
  email: "mailto:cypherghost456@gmail.com",
  jobTitle: SITE.roles.join(" · "),
  sameAs: CONNECT.links.filter((l) => l.external).map((l) => l.href),
};

export default function Home() {
  return (
    <div className="flex min-h-svh flex-col overflow-x-clip bg-ink text-ivory">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <TheGhost />
        <LabsIndex />
        <PhysicalLab />
        <DigitalLab />
        <AiLab />
        <AgentCypher />
        <VisualOps />
        <AerialTech />
        <MusicSection />
        <CurrentlyBuilding />
        <Approach />
        <Connect />
      </main>
      <Footer />
    </div>
  );
}
