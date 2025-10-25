import { TECH_STACK_DATA, SKILLS_LANG_DATA } from "@/app/data";
import { GlassCard } from "@/components/ui/GlassCard";

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Two column grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Tech Stack Section */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              My Tech Stack
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {TECH_STACK_DATA.map(({ name, icon: Icon }) => (
                <GlassCard
                  key={name}
                  className="flex flex-col items-center justify-center p-4 hover:scale-105 transition-transform duration-300"
                >
                  <Icon className="w-12 h-12 mb-3" />
                  <span className="text-sm font-medium text-gray-200">{name}</span>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Skills/Languages Section */}
          <div>
            <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-green-400 to-teal-600 bg-clip-text text-transparent">
              Skills & Languages
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {SKILLS_LANG_DATA.map(({ name, icon: Icon }) => (
                <GlassCard
                  key={name}
                  className="flex flex-col items-center justify-center p-4 hover:scale-105 transition-transform duration-300"
                >
                  <Icon className="w-12 h-12 mb-3" />
                  <span className="text-sm font-medium text-gray-200">{name}</span>
                </GlassCard>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
