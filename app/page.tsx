"use client";

import { useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

const tech = [
  { name: "React", icon: "/icons/react.svg", link: "https://react.dev/" },
  { name: "Next.js", icon: "/icons/nextjs.svg", link: "https://nextjs.org/" },
  {
    name: "TypeScript",
    icon: "/icons/typescript.svg",
    link: "https://www.typescriptlang.org/",
  },
  {
    name: "Tailwind",
    icon: "/icons/tailwind.svg",
    link: "https://tailwindcss.com/",
  },
  { name: "ShadCN", icon: "/icons/shadcn.svg", link: "https://ui.shadcn.com/" },
  {
    name: "PostgreSQL",
    icon: "/icons/postgresql.svg",
    link: "https://www.postgresql.org/",
  },
  {
    name: "MongoDB",
    icon: "/icons/mongodb.svg",
    link: "https://www.mongodb.com/",
  },
  { name: "Vercel", icon: "/icons/vercel.svg", link: "https://vercel.com/" },
];

export default function Portfolio() {
  const parallaxRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = parallaxRef.current;
      const hero = heroRef.current;

      if (parallax) {
        parallax.style.transform = `translateY(-${scrolled * 0.8}px)`;
      }

      if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.3}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-950 text-white overflow-x-hidden">
      {/* Background Forest */}
      <div
        ref={parallaxRef}
        className="fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url('/wallpaper.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          borderBottom: "2px solid #000",
        }}
      />

      {/* Floating Mist Effect */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-400/10 rounded-full blur-2xl animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-emerald-400/10 rounded-full blur-2xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan-400/10 rounded-full blur-2xl animate-pulse delay-2000" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 max-md:hidden">
        <div className="max-w-6xl mx-auto">
          <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl px-6 py-3">
            <div className="flex justify-between items-center">
              <h1 className="text-xl font-serif">Yaroslav Karasevych</h1>
              <div className="hidden md:flex space-x-8">
                <button
                  onClick={() => scrollToSection("about")}
                  className="hover:text-emerald-300 transition-colors font-serif"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("skills")}
                  className="hover:text-emerald-300 transition-colors font-serif"
                >
                  Skills
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="hover:text-emerald-300 transition-colors font-serif"
                >
                  Projects
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-emerald-300 transition-colors font-serif"
                >
                  Contact
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-20 min-h-screen flex items-center justify-center px-6">
        <div ref={heroRef} className="text-center max-w-4xl mx-auto">
          <div className="mt-20">
            <h1 className="text-6xl sm:text-8xl leading-tight md:leading-40 md:text-9xl font-serif font-light tracking-wide mb-6 bg-gradient-to-b from-emerald-50 to-emerald-100 bg-clip-text text-transparent">
              Yaroslav Karasevych
            </h1>
            <p className="text-2xl md:text-3xl font-serif text-emerald-200">
              Full Stack Developer
            </p>
            <p className="text-base md:text-lg font-serif text-emerald-300">
              15 y.o.
            </p>
            <div className="flex justify-center items-center mt-20 mb-12 max-md:flex-col max-md:space-y-4 md:space-x-6">
              <Button
                onClick={() => scrollToSection("projects")}
                variant="default"
                size="lg"
              >
                View My Work
              </Button>
              <Button
                onClick={() => scrollToSection("contact")}
                variant="secondary"
                size="lg"
              >
                Get In Touch
              </Button>
            </div>
          </div>
          <div className="mt-12 animate-bounce">
            <ChevronDown className="w-8 h-8 mx-auto text-emerald-300" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-20 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-6 py-12 md:p-12 shadow-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12 text-center bg-gradient-to-r from-emerald-300 to-emerald-300 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="max-w-prose">
                <p className="text-lg font-serif leading-relaxed text-gray-300 mb-6">
                  I’m Yaroslav, a calm and focused developer passionate about
                  creating tools that improve lives. I learn quickly, think
                  deeply, and build rationally. My work is guided by a mission:
                  to create software that matters and walk a path of meaningful
                  progress.
                </p>
                <p className="text-lg font-serif leading-relaxed text-gray-300 mb-6">
                  I specialize in modern JavaScript frameworks, cloud
                  technologies, and creating scalable solutions that bridge the
                  gap between beautiful design and robust functionality.
                </p>
                <p className="text-lg font-serif leading-relaxed text-gray-300">
                  I also constantly learn and experiment with new technologies
                  and frameworks to stay up to date with the latest trends in
                  the industry.
                </p>
              </div>
              <div className="relative flex items-center justify-center">
                <span className="text-9xl">👨‍💻</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="expertise"
        className="relative z-10 w-full py-20 text-center"
      >
        <div className="relative z-10 container mx-auto px-4">
          <h2 className="font-serif text-4xl md:text-5xl mb-3 bg-gradient-to-r from-emerald-300 to-emerald-300 bg-clip-text text-transparent">
            Expertise
          </h2>
          <p className="text-base mb-12 text-gray-300">
            Technologies I use to craft fast, reliable, and thoughtful software.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {tech.map((t) => (
              <Link
                key={t.name}
                className="flex flex-col items-center bg-emerald-950/60 backdrop-blur-sm 
                         rounded-xl p-5 shadow-md hover:shadow-lg 
                         transition-transform duration-200 hover:-translate-y-1"
                href={t.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={t.icon}
                  alt={t.name}
                  width={36}
                  height={36}
                  className="mb-2"
                />
                <span className="text-base text-emerald-300">{t.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="relative z-20 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16 text-center bg-gradient-to-r from-emerald-300 to-emerald-300 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Frontend",
                skills: [
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Tailwind CSS",
                  "Shadcn UI",
                ],
              },
              {
                title: "Backend",
                skills: [
                  "Node.js",
                  "Python",
                  "PostgreSQL",
                  "MongoDB",
                  "REST APIs",
                ],
              },
              {
                title: "DevOps & Tools",
                skills: ["Docker", "AWS", "Git", "CI/CD", "Vercel"],
              },
            ].map((category, index) => (
              <Card
                key={index}
                className="backdrop-blur-lg bg-white/5 border border-white/10 shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <CardContent className="p-8">
                  <h3 className="text-2xl font-serif font-bold mb-6 text-emerald-300">
                    {category.title}
                  </h3>
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className="backdrop-blur-sm bg-white/5 rounded-lg px-4 py-2 border border-white/10"
                      >
                        <span className="font-serif text-gray-300">
                          {skill}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative z-20 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-16 text-center bg-gradient-to-r from-emerald-300 to-emerald-300 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "WikiEats",
                description:
                  "A full-stack recipe app built with Next.js, featuring a modern UI and a database of recipes.",
                tech: [
                  "Next.js",
                  "PostgreSQL",
                  "Lucia Auth",
                  "Tailwind CSS",
                  "TypeScript",
                ],
                image: "/wikieats.png",
                link: "https://wikieats.net",
                // github: "https://github.com/wikieats/wikieats",
              },
              {
                title: "Calculator App",
                description:
                  "A simple calculator app built with Express.js, Node.js, JavaScript, HTML, and CSS.",
                tech: ["Express.js", "Node.js", "JavaScript", "HTML", "CSS"],
                image: "/calculator.png",
                link: "https://pixtane.github.io/calculator/",
                github: "https://github.com/pixtane/calculator",
              },
              {
                title: "Weather App",
                description:
                  "A weather app built with React.js, featuring a modern UI using OpenWeather and GeoNames API.",
                tech: [
                  "React.js",
                  "GeoNames API",
                  "Axios",
                  "Vite",
                  "Tailwind CSS",
                ],
                image: "/weatherapp.png",
                link: "https://pixtane-weather.vercel.app/",
                github: "https://github.com/pixtane/weather-app",
              },
              {
                title: "2048 Game",
                description:
                  "A simple 2048 game built with JavaScript, featuring a minimalistic UI and a game logic.",
                tech: ["JavaScript", "HTML", "CSS"],
                image: "/2048.png",
                link: "https://pixtane.github.io/2048/",
                github: "https://github.com/pixtane/2048",
              },
              {
                title: "Dots Simulator Game",
                description:
                  "A simple dots simulator game built with JavaScript, featuring a minimalistic UI and a game logic.",
                tech: ["JavaScript", "HTML", "CSS"],
                image: "/dotssim.png",
                link: "https://pixtane.github.io/DotsSim/",
                github: "https://github.com/pixtane/DotsSim",
              },
            ].map((project, index) => (
              <Card
                key={index}
                className="backdrop-blur-lg bg-white/5 border border-white/10 shadow-2xl transition-all duration-300 group p-0"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <div
                      className="w-full h-48 bg-gradient-to-br from-emerald-600/30 to-emerald-600/30 group-hover:scale-110 transition-transform duration-500"
                      style={{
                        backgroundImage: project.image
                          ? `url(${project.image})`
                          : `url('/placeholder.svg?height=300&width=500')`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-serif font-bold mb-4 text-emerald-300">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 font-serif leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="backdrop-blur-sm bg-emerald-400/20 text-emerald-300 px-3 py-1 rounded-full text-sm font-serif border border-emerald-400/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex space-x-4">
                      {project.link && (
                        <Button variant="default" asChild>
                          <Link href={project.link} target="_blank">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Open
                          </Link>
                        </Button>
                      )}
                      {project.github && (
                        <Button variant="secondary" asChild>
                          <Link href={project.github} target="_blank">
                            <Github className="w-4 h-4 mr-2" />
                            Code
                          </Link>
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="relative z-20 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-3xl p-12 shadow-2xl text-center">
            <h2 className="text-4xl md:text-4xl leading-relaxed font-serif font-bold mb-8 bg-gradient-to-r from-emerald-300 to-emerald-300 bg-clip-text text-transparent">
              Let's Work Together
            </h2>
            <p className="text-xl font-serif text-gray-300 mb-12 leading-relaxed">
              I'm always interested in new opportunities and exciting projects.
              Let's discuss how we can bring your ideas to life.
            </p>
            <div className="flex justify-center space-x-8 mb-12">
              <Button
                className="bg-emerald-600/80 hover:bg-emerald-500/80 backdrop-blur-sm border border-emerald-400/30 px-8 py-4 text-lg font-serif transition-all duration-300 hover:scale-105"
                onClick={() =>
                  window.open("mailto:pixtanegithub@gmail.com", "_blank")
                }
              >
                <Mail className="w-5 h-5 mr-3" />
                pixtanegithub@gmail.com
              </Button>
            </div>
            <div className="flex justify-center space-x-6">
              <Button
                variant="secondary"
                size="icon"
                className="border-emerald-400/50 text-emerald-300 hover:bg-emerald-400/10 backdrop-blur-sm w-12 h-12 rounded-xl transition-all duration-300 hover:scale-110 bg-transparent"
                asChild
              >
                <Link href="https://github.com/pixtane">
                  <Github className="w-6 h-6" />
                </Link>
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="border-emerald-400/50 text-emerald-300 hover:bg-emerald-400/10 backdrop-blur-sm w-12 h-12 rounded-xl transition-all duration-300 hover:scale-110 bg-transparent"
                asChild
              >
                <Link href="https://www.linkedin.com/in/ярослав-карасевич-02b5972a7">
                  <Linkedin className="w-6 h-6" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-20 py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400 font-serif">
            © 2025 Yaroslav Karasevych. Let’s build something meaningful
            together.
          </p>
        </div>
      </footer>
    </div>
  );
}
