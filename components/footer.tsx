export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-foreground/60 text-sm">
          <p>© {currentYear} Apoorva K M. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a href="mailto:apoorvakm2004@gmail.com" className="hover:text-primary transition-colors">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
