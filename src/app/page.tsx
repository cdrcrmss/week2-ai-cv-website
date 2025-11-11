import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Github, Linkedin, Facebook } from "lucide-react"
import { EmailButton } from "@/components/email-button"

const skills = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js",
  "Tailwind CSS", "Python", "SQL", "Git", "Docker"
]

export default function Home() {
  return (
    <div className="container py-8 md:py-16">
      {/* Hero Section */}
      <section className="flex flex-col items-center text-center mb-16 md:mb-24">
        <div className="relative w-40 h-40 rounded-full overflow-hidden mb-6 border-4 border-primary/20 mx-auto">
          <Image
            src="/profile.png"
            alt="Lord Cedric D. Ramos"
            width={160}
            height={160}
            className="object-cover w-full h-full"
            priority
          />
        </div>
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-center">Lord Cedric D. Ramos</h1>
        <h2 className="text-xl text-muted-foreground mb-8 text-center">
          Full Stack Developer
        </h2>
        <div className="flex gap-4">
          <Button asChild>
            <Link href="/contact">Contact Me</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Download CV
            </Link>
          </Button>
        </div>
      </section>

      {/* Skills Section */}
      <section className="mb-16 md:mb-24 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6 text-center">Skills & Expertise</h2>
        <div className="flex flex-wrap gap-2 justify-center">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary" className="text-sm">
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="mb-16 md:mb-24 max-w-3xl mx-auto text-center">
        <h2 className="text-2xl font-semibold mb-6">About Me</h2>
        <div className="prose dark:prose-invert mx-auto">
          <p className="mb-4">
            I'm Lord Cedric D. Ramos, a 20-year-old aspiring Full Stack Developer from Cauayan City, Philippines. 
            I'm deeply passionate about web development and continuously exploring the world of modern JavaScript 
            frameworks, frontend design, and backend technologies.
          </p>
          <p className="mb-4">
            I enjoy creating user-friendly and visually appealing web applications while learning new tools and 
            best practices that enhance both performance and user experience. My goal is to grow as a developer 
            who builds meaningful and impactful digital solutions.
          </p>
          <p>
            When I'm not coding, you can find me experimenting with new technologies, contributing to projects, 
            or enjoying outdoor adventures.
          </p>
        </div>
      </section>

      {/* Social Links */}
      <section className="flex justify-center gap-6 flex-wrap">
        <a
          href="https://github.com/cdrcrmss"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="GitHub"
        >
          <Github className="h-6 w-6" />
        </a>
        <a
          href="https://www.linkedin.com/in/cedric-ramos-548971286/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="LinkedIn"
        >
          <Linkedin className="h-6 w-6" />
        </a>
        <a
          href="https://www.facebook.com/cdrcrmss"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Facebook"
        >
          <Facebook className="h-6 w-6" />
        </a>
        <EmailButton />
      </section>
    </div>
  );
}
