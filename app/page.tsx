import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ChapterBridge } from "@/components/motion/ChapterBridge";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Timeline } from "@/components/sections/Timeline";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { chapters } from "@/lib/chapters";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="story-main relative">
        <Hero />
        <ChapterBridge
          from={chapters.prologue.label}
          to={chapters.about.label}
        />
        <About />
        <ChapterBridge
          from={chapters.about.label}
          to={chapters.journey.label}
        />
        <Timeline />
        <ChapterBridge
          from={chapters.journey.label}
          to={chapters.projects.label}
        />
        <Projects />
        <ChapterBridge
          from={chapters.projects.label}
          to={chapters.skills.label}
        />
        <Skills />
        <ChapterBridge
          from={chapters.skills.label}
          to={chapters.contact.label}
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
