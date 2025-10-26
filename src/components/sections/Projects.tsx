// components/sections/Projects.tsx
import { PROJECTS_DATA } from "@/app/data";
import { GlassCard } from "@/components/ui/GlassCard";
import { Github, ExternalLink, Youtube } from "lucide-react";
import Image from "next/image";

export function Projects() {
  return (
    <section id="projects" className="py-16 scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8">Featured Projects</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {PROJECTS_DATA.map((project) => (
            <GlassCard key={project.id} className="overflow-hidden flex flex-col max-w-2xl mx-auto">
              {/* Project Image */}
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Project Content */}
              <div className="p-5 flex flex-col gap-3 flex-1">
                {/* Category Badge */}
                <span className="text-xs text-cyan-400 font-medium">
                  {project.category}
                </span>

                {/* Title */}
                <h3 className="text-xl font-semibold">{project.title}</h3>

                {/* Description */}
                <p className="text-sm text-neutral-300 line-clamp-3">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded bg-white/5 text-neutral-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links - Conditionally Rendered */}
                <div className="flex gap-3 mt-auto pt-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-sm hover:text-cyan-400 transition"
                    >
                      <Github size={16} />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-sm hover:text-cyan-400 transition"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}

                  {project.youtube && (
                    <a
                      href={project.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-sm hover:text-cyan-400 transition"
                    >
                      <Youtube size={16} />
                      YouTube
                    </a>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
