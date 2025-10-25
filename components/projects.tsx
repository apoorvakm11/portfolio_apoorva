export default function Projects() {
  const projects = [
    {
      title: "OS CPU Scheduler",
      description: "Java-based graphical simulator for visualizing CPU scheduling algorithms",
      tech: ["Java", "Swing", "Algorithms"],
      period: "Jun 2024 – Aug 2024",
      icon: "⚙️",
    },
    {
      title: "BlinkBox",
      description: "Peer-to-peer file sharing application with secure invite code system",
      tech: ["Java", "Next.js", "Docker"],
      period: "Jan 2024 – Mar 2024",
      icon: "📦",
    },
    {
      title: "VibeCode Playground",
      description: "Web platform for visualizing OS algorithms including memory allocation",
      tech: ["Next.js", "Ollama", "MongoDB", "Node.js"],
      period: "Nov 2023 – Dec 2023",
      icon: "🎮",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="glass p-6 rounded-xl hover:glow-accent transition-all duration-300 hover:scale-105 cursor-pointer group"
            >
              <div className="text-4xl mb-4">{project.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-primary group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="text-foreground/70 mb-4 text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-xs px-3 py-1 bg-primary/20 text-primary rounded-full">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-xs text-foreground/50">{project.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
