export default function Skills() {
  const skillCategories = [
    {
      category: "Languages",
      skills: ["JavaScript", "TypeScript", "Python", "Java", "C++", "SQL"],
    },
    {
      category: "Frontend",
      skills: ["React", "Next.js", "HTML/CSS", "Tailwind CSS", "Responsive Design"],
    },
    {
      category: "Backend",
      skills: ["Node.js", "Spring Boot", "MongoDB", "MySQL", "REST APIs"],
    },
    {
      category: "Tools & Tech",
      skills: ["Docker", "Git", "VS Code", "CI/CD", "AWS", "TensorFlow"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills & Technologies</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, index) => (
            <div key={index} className="glass p-6 rounded-xl">
              <h3 className="text-lg font-semibold text-primary mb-4">{cat.category}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-gradient-to-r from-primary/30 to-accent/30 rounded-lg text-sm font-medium hover:from-primary/50 hover:to-accent/50 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
