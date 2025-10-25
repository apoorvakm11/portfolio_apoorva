export default function About() {
  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed">
              I'm a passionate full-stack developer with a strong foundation in Java Spring Boot. Currently pursuing my B.Engineering. degree while actively working on innovative projects that blend
              creativity with technical excellence.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              My journey spans from Java backend development to modern React frontends, with hands-on experience in
              cloud technologies, Docker, and AI/ML implementations. I thrive on solving complex problems and creating
              seamless user experiences.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              I'm always eager to
              collaborate and contribute to projects that make a real impact.
            </p>
          </div>

          <div className="glass p-8 rounded-xl space-y-4">
            <div className="space-y-2">
              <h3 className="text-primary font-semibold">Education</h3>
              <p className="text-foreground/80">B.E. Electronics & Communication Engineering</p>
              <p className="text-sm text-foreground/60">G M Institute of Technology, Davangere</p>
              <p className="text-sm text-foreground/60">CGPA: 7.56</p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <h3 className="text-primary font-semibold mb-2">Certifications</h3>
              <ul className="space-y-1 text-sm text-foreground/80">
                <li>• Full Stack Web Development</li>
                <li>• Docker Foundations Professional</li>
                <li>• MongoDB Certified</li>
                <li>• Generative AI</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
