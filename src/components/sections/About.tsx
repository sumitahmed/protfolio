import { EDUCATION_DATA } from "@/app/data";
import { GlassCard } from "@/components/ui/GlassCard";
import { GraduationCap } from "lucide-react";


export function About() {
  return (
    <section id="about" className="py-20">
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold font-headline tracking-tight">About Me</h2>
          <p className="text-muted-foreground leading-relaxed">
            I am a passionate Full Stack Developer and Electronics & Communication Engineering student 
            building scalable web applications. Currently exploring DevOps and Cloud technologies while 
            continuously learning modern development practices.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            From concept to deployment, I enjoy working across the entire tech stack and creating 
            impactful solutions. Always eager to learn and contribute to innovative projects.
          </p>
        </div>

        <div>
          <GlassCard>
            <h3 className="flex items-center gap-3 text-xl font-bold mb-6">
              <GraduationCap className="text-primary" /> Education
            </h3>
            <div className="space-y-4">
              {EDUCATION_DATA.map((edu, index) => (
                <div key={index} className="pb-4 last:pb-0 border-b last:border-b-0 border-border/50">
                  <p className="font-semibold text-foreground">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground mt-1">{edu.degree}</p>
                  <p className="text-xs text-muted-foreground/80 mt-1">{edu.years}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
