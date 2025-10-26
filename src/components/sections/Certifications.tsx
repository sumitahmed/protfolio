// components/sections/Certifications.tsx
"use client";

import { CERTIFICATIONS_DATA } from "@/app/data";
import { GlassCard } from "@/components/ui/GlassCard";
import { ExternalLink } from "lucide-react";

export function Certifications() {
  return (
    <section id="certifications" className="py-16 scroll-mt-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-semibold mb-8">Certifications</h2>

        <div className="grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS_DATA.map((c) => (
            <GlassCard key={c.title} className="p-5 flex items-start gap-4">
              <div className="shrink-0 rounded-md bg-white/10 p-3">
                <c.icon className="h-8 w-8" />
              </div>

              <div className="flex-1">
                <h3 className="text-xl font-medium">{c.title}</h3>
                <p className="text-sm text-neutral-400 mt-1">
                  {c.issuer} • {c.issueDate}
                </p>
                {c.credentialId && (
                  <p className="text-sm mt-1">Credential ID: {c.credentialId}</p>
                )}

                {c.verificationUrl && (
                  <a
                    href={c.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm mt-3 text-cyan-400 hover:underline"
                  >
                    <ExternalLink size={14} />
                    View Certificate
                  </a>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
