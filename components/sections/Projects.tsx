"use client";

import { useRef } from "react";
import { ChapterSection } from "@/components/ui/ChapterSection";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectScene } from "@/components/sections/projects/ProjectScene";
import { ProjectTimeline } from "@/components/sections/projects/ProjectTimeline";
import { projects } from "@/lib/data";
import { chapters } from "@/lib/chapters";

export function Projects() {
  const showcaseRef = useRef<HTMLDivElement>(null);

  return (
    <ChapterSection id="projects" chapter={chapters.projects}>
      <SectionHeader
        label="Projects"
        title="Cinematic case studies"
        description="Three projects — each revealed like a scene. Scroll through the timeline or explore each act below."
      />

      <div ref={showcaseRef} className="grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
        <ProjectTimeline items={projects} containerRef={showcaseRef} />

        <div className="flex flex-col gap-20 md:gap-28 lg:gap-32">
          {projects.map((project, i) => (
            <ProjectScene
              key={project.index}
              project={project}
              sceneNumber={i + 1}
              totalScenes={projects.length}
            />
          ))}
        </div>
      </div>
    </ChapterSection>
  );
}
