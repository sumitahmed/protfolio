import { Github, Linkedin, Twitter } from "lucide-react";

const socialLinks = [
  {
    href: "https://www.linkedin.com/in/sk-sumit-ahmed",
    icon: Linkedin,
    label: "LinkedIn",
  },
  {
    href: "https://github.com/sksumitahmed",
    icon: Github,
    label: "GitHub",
  },
  {
    href: "https://twitter.com/sksumitahmed",
    icon: Twitter,
    label: "Twitter",
  },
];

export function Footer() {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="container mx-auto px-4 text-center">
        {/* Social Links - Bigger and More Prominent */}
        <div className="flex justify-center gap-6 mb-8">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group w-14 h-14 flex items-center justify-center rounded-full bg-card border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 hover:scale-110"
            >
              <Icon className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Sk Sumit Ahmed. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
