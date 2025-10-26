// components/sections/About.tsx
"use client";

import { EDUCATION_DATA } from "@/app/data";
import { GlassCard } from "@/components/ui/GlassCard";

export function About() {
  return (
    <section id="about" className="py-16 scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-6">About</h2>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Intro */}
          <div className="space-y-5">
            <p className="text-neutral-300">
              Electronics & Communication Engineering student and full‑stack developer focused on building practical web applications.
            </p>

            <p className="text-neutral-300">
              Working with React, Node.js/Express, FastAPI, and MongoDB on projects including AgriSense AI for crop monitoring.
            </p>

            <ul className="list-disc pl-5 space-y-2 text-neutral-300">
              <li>Stack: React, Node.js/Express, FastAPI, MongoDB.</li>
              <li>Interests: clean UI, API design, building real world applications, and data‑driven features.</li>
            </ul>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xl font-medium mb-4">Education</h3>
            <div className="space-y-4">
              {EDUCATION_DATA.map((edu) => (
                <GlassCard key={`${edu.institution}-${edu.years}`}>
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-lg font-semibold">{edu.institution}</h4>
                        <p className="text-neutral-300">{edu.degree}</p>
                      </div>
                      <span className="text-sm text-neutral-400">{edu.years}</span>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
