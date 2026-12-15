import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { Work } from "@/components/sections/Work";
import { Lab } from "@/components/sections/Lab";
import { Stack } from "@/components/sections/Stack";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { VelocityMarquee } from "@/components/ui/VelocityMarquee";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <VelocityMarquee
        items={["Full Stack", "Agentic AI", "Machine Learning", "Odoo ERP", "Cyber Security", "DevOps", "3D Web"]}
        className="border-y border-line py-6 text-[clamp(2.5rem,7vw,6rem)] font-semibold tracking-[-0.04em]"
      />
      <About />
      <Expertise />
      <Work />
      <Lab />
      <Stack />
      <Journey />
      <Contact />
    </main>
  );
}
