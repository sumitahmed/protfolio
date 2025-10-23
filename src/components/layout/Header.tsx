"use client";

import { useEffect, useState, useRef } from "react";
import { NAV_LINKS } from "@/app/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    observer.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0px -70% 0px" }
    );

    const sections = NAV_LINKS.map(({ href }) => document.querySelector(href)).filter(Boolean);
    sections.forEach((section) => observer.current?.observe(section!));

    return () => {
      sections.forEach((section) => observer.current?.unobserve(section!));
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed md:top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-2xl z-50 transition-all duration-300",
        "bottom-4 md:bottom-auto",
        isScrolled ? "md:top-4" : "md:top-6"
      )}
    >
      <nav className="bg-background/40 backdrop-blur-lg border border-white/10 rounded-full px-4 py-2">
        <ul className="flex justify-around items-center">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors duration-300",
                  activeSection === href.substring(1)
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {label}
                {activeSection === href.substring(1) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-4 bg-primary rounded-full" />
                )}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
