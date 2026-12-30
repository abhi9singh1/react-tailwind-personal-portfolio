
import {
  Code2,
  Cpu,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Problem Solving",
    description:
      "Strengthening logical thinking through Data Structures, Algorithms, and regular coding practice.",
  },
  {
    icon: Cpu,
    title: "Computer Systems",
    description:
      "Exploring computer architecture, operating systems, memory management, and low-level programming.",
  },
  {
    icon: GraduationCap,
    title: "Academic Journey",
    description:
      "Pursuing M.Tech in Computer Science and Engineering at NIT Rourkela, with an interest in Information Security.",
  },
  {
    icon: Lightbulb,
    title: "Hands-on Development",
    description:
      "Applying computer science concepts through projects using Java, C, Python, and web technologies.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Curious about technology,
              <span className="font-serif italic font-normal text-white">
                {" "}focused on building and learning.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I'm Abhinav Singh, currently pursuing M.Tech in
                Computer Science and Engineering at NIT Rourkela.
                My academic interests include Information Security,
                Machine Learning, and Computer Systems.
              </p>

              <p>
                I enjoy working with Data Structures and Algorithms
                and exploring how computers work at a deeper level,
                particularly operating systems, computer architecture,
                and memory management.
              </p>

              <p>
                I believe in learning by building. Projects like
                CacheLab, a CPU cache simulator, and MiniShell,
                a Unix-like shell written in C, allow me to turn
                theoretical concepts into practical implementations.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "Strong fundamentals. Practical implementation.
                Continuous improvement."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={item.title}
                className="glass p-6 rounded-2xl animate-fade-in hover:border-primary/40 transition-all duration-300"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>

                <h3 className="text-lg font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
