import { SKILLS_DATA } from "@/app/data";
import { GlassCard } from "@/components/ui/GlassCard";

export function Skills() {
  return (
    <section id="skills" className="py-20">
      <h2 className="text-3xl font-bold font-headline tracking-tight text-center mb-12">
        My Tech Stack & Skills
      </h2>
      
      <GlassCard>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {SKILLS_DATA.map(({ name, icon: Icon }) => (
            <div key={name} className="flex flex-col items-center gap-3 group cursor-pointer">
              <div className="w-20 h-20 bg-background/50 rounded-2xl flex items-center justify-center border-2 border-border group-hover:border-primary transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/20">
                <Icon className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <p className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {name}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}
