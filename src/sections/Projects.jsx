
import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "CacheLab – CPU Cache Simulator",
    description:
      "A Java-based CPU cache simulator implementing FIFO and LRU replacement policies. Tracks cache hits, misses, evictions, and hit/miss ratios, with workload generation and simplified AMAT calculation.",
    image: "/cachelab.png",
    tags: ["Java", "OOP", "Computer Architecture", "LRU", "FIFO"],
    github: "https://github.com/abhi9singh1/CacheLab",
    status: "Completed",
  },
  {
    title: "MiniShell – Unix-like Shell",
    description:
      "A command-line shell written in C that executes external commands using fork(), execvp(), and waitpid(). Includes built-in cd and exit commands with basic command parsing.",
    image: "/minishell.png",
    tags: ["C", "Linux", "System Calls", "Process Management"],
    github: null,
    status: "Under Construction",
  },
  {
    title: "Kite – Zerodha Clone",
    description:
      "A stock trading dashboard inspired by Zerodha, built using the MERN stack. Includes a React frontend, Express APIs, and MongoDB-based data persistence.",
    image: "/kite.png",
    tags: ["React", "Node.js", "Express.js", "MongoDB"],
    github: null,
    status: "Completed",
  },
  {
    title: "COVID-19 Data Visualization",
    description:
      "A Python data analysis project using Pandas and Matplotlib to explore and visualize COVID-19 statistics through graphical representations.",
    image: "/covid19.png",
    tags: ["Python", "Pandas", "Matplotlib", "Data Analysis"],
    github: null,
    status: "Completed",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects I've
            <span className="font-serif italic font-normal text-white">
              {" "}built and explored.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A collection of projects through which I apply computer science
            fundamentals and develop practical software.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className="group glass rounded-2xl overflow-hidden animate-fade-in"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-60" />

                {/* GitHub Link */}
                {project.github && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                      className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <ArrowUpRight className="w-5 h-5 flex-shrink-0 text-muted-foreground group-hover:text-primary transition-all" />
                </div>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-muted-foreground">
                    {project.status}
                  </span>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary hover:underline flex items-center gap-1"
                    >
                      GitHub <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <a
            href="https://github.com/abhi9singh1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AnimatedBorderButton>
              View GitHub Profile
              <ArrowUpRight className="w-5 h-5" />
            </AnimatedBorderButton>
          </a>
        </div>
      </div>
    </section>
  );
};
