import type { FC } from "react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ProjectFeedback } from "./ProjectFeedback";

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  imageId: string;
};

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: FC<ProjectCardProps> = ({ project }) => {
  const projectImage = PlaceHolderImages.find((p) => p.id === project.imageId);

  return (
    <GlassCard className="flex flex-col overflow-hidden">
      {projectImage && (
        <div className="aspect-video bg-muted overflow-hidden">
          <Image
            src={projectImage.imageUrl}
            alt={project.title}
            width={600}
            height={400}
            data-ai-hint={projectImage.imageHint}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-xl font-bold font-headline">{project.title}</h3>
        <p className="text-sm text-primary mb-2">{project.category}</p>
        <p className="text-muted-foreground text-sm flex-1 my-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tech.map((t) => (
            <Badge key={t} variant="secondary" className="font-code">
              {t}
            </Badge>
          ))}
        </div>
        <ProjectFeedback project={project} />
      </div>
    </GlassCard>
  );
};
