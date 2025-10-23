import { PROJECTS_DATA } from "@/app/data";
import { GlassCard } from "@/components/ui/GlassCard";
import { Github, ExternalLink, Youtube } from "lucide-react";
import Image from "next/image";



export function Projects() {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-3xl font-bold font-headline tracking-tight text-center mb-12">
        Featured Projects
      </h2>



      <div className="grid md:grid-cols-2 gap-8">
        {PROJECTS_DATA.map((project) => (
          <GlassCard key={project.id} className="overflow-hidden group">
            {/* Project Image */}
            <div className="relative h-48 bg-card overflow-hidden rounded-t-lg">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>



            {/* Project Content */}
            <div className="p-6 space-y-4">
              {/* Category Badge */}
              <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                {project.category}
              </span>



              {/* Title */}
              <h3 className="text-2xl font-bold">{project.title}</h3>



              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>



              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs bg-card border border-border rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>



              {/* Links - Conditionally Rendered */}
              <div className="flex gap-4 pt-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-card hover:bg-primary/10 border border-border hover:border-primary rounded-lg transition-all group/btn"
                  >
                    <Github className="w-4 h-4 group-hover/btn:text-primary transition-colors" />
                    <span className="text-sm font-medium">GitHub</span>
                  </a>
                )}
                
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 rounded-lg transition-all group/btn"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                )}

                {project.youtube && (
                  <a
                    href={project.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all group/btn"
                  >
                    <Youtube className="w-4 h-4" />
                    <span className="text-sm font-medium">YouTube</span>
                  </a>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
