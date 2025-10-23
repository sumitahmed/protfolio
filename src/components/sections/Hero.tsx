import { Button } from "@/components/ui/button";
import { Download, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";



const contactDetails = [
  {
    icon: Mail,
    text: "sksumitahmed007@gmail.com",
    href: "mailto:sksumitahmed007@gmail.com",
  },
  {
    icon: Phone,
    text: "+91 8910252234",
    href: "tel:+918910252234",
  },
  {
    icon: Linkedin,
    text: "linkedin.com/in/sk-sumit-ahmed",
    href: "https://www.linkedin.com/in/sk-sumit-ahmed-67a30227b/",
  },
  {
    icon: MapPin,
    text: "Kolkata, India",
    href: "https://www.google.com/maps/place/Barrackpore,+Kolkata,+West+Bengal,+India",
  },
];



export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative -mt-20 md:-mt-28">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground/80 px-3 py-1 rounded-full text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Open to work
          </div>
          <h1 className="text-5xl md:text-7xl font-black font-headline tracking-tighter">
            Sk Sumit Ahmed
          </h1>
          <p className="text-xl md:text-2xl text-primary font-medium">
            Full Stack Developer & DevOps Enthusiast
          </p>



          <div className="space-y-3 pt-4">
            {contactDetails.map(({ icon: Icon, text, href }) => (
              <a
                key={text}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors justify-center md:justify-start"
              >
                <Icon className="w-5 h-5 text-primary" />
                <span>{text}</span>
              </a>
            ))}
          </div>



          <Button asChild size="lg" className="mt-8 group bg-primary hover:bg-accent hover:text-accent-foreground text-primary-foreground">
            <a href="/sumitAhmed.pdf" download="sumitAhmed.pdf">
              Download Resume <Download className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>



        </div>
        <div className="relative flex justify-center items-center">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary rounded-full blur-2xl opacity-5"></div>
            <Image
              src="/profile.jpg"
              alt="Sk Sumit Ahmed - Full Stack Developer"
              width={400}
              height={400}
              priority
              className="rounded-full object-cover w-full h-full border-4 border-white/10 shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
