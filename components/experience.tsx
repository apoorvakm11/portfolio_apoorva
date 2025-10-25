export default function Experience() {
  const experiences = [
    {
      title: "Software Developer Intern",
      company: "PranaChain",
      location: "Ontario, Canada",
      period: "Jun 2025 – Present",
      highlights: [
        "Designed creative UX solutions improving UI by 10%",
        "Orchestrated website redesign resulting in 25% sales increase",
        "Integrated third-party APIs and optimized performance",
      ],
    },
    {
      title: "Web Developer Intern",
      company: "RoughNote",
      location: "Negeri Sembian, Malaysia",
      period: "Feb 2025 – May 2025",
      highlights: [
        "Built 2 responsive web products using HTML, CSS, JavaScript",
        "Collaborated with backend developers for seamless integration",
        "Conducted cross-browser testing and debugging",
      ],
    },
    {
      title: "AI Intern",
      company: "Microsoft & SAP (AICTE)",
      location: "India",
      period: "May 2025 – Jun 2025",
      highlights: [
        "Researched and implemented NLP techniques for text classification",
        "Developed AI analytics tools using Python, TensorFlow, Streamlit",
        "Worked on data preprocessing and model training",
      ],
    },
    {
      title: "Java Developer Intern",
      company: "RineX",
      location: "India",
      period: "May 2024 – Jul 2024",
      highlights: [
        "Applied OOP principles for modular code design",
        "Worked with JDBC, multithreading, and exception management",
        "Developed robust Java applications",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div key={index} className="glass p-6 rounded-xl hover:bg-white/15 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-primary">{exp.title}</h3>
                  <p className="text-foreground/80">{exp.company}</p>
                  <p className="text-sm text-foreground/60">{exp.location}</p>
                </div>
                <p className="text-sm text-accent font-medium whitespace-nowrap">{exp.period}</p>
              </div>
              <ul className="space-y-2">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="text-foreground/70 flex gap-3">
                    <span className="text-primary mt-1">▸</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
